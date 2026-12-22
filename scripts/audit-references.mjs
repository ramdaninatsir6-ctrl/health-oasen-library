#!/usr/bin/env node
/**
 * Health OASEN Library — Audit Referensi Ilmiah & Keaktifan Tautan
 *
 * Fitur:
 * 1. Memindai seluruh kartu & referensi di src/data/flashcardsPart1.ts & flashcardsPart2.ts
 * 2. Mengecek keaktifan URL (HEAD lalu fallback GET jika perlu)
 * 3. Memvalidasi DOI melalui Crossref REST API (status + kecocokan judul & tahun)
 * 4. Memeriksa ketersediaan artikel biomedis via PubMed E-utilities API
 * 5. Menandai kartu yang tanggal kurasinya (`updatedAt`) melewati ambang batas usia
 * 6. Menghasilkan laporan Markdown terstruktur
 *
 * Penggunaan:
 *   node scripts/audit-references.mjs
 *   node scripts/audit-references.mjs --skip-network
 *   node scripts/audit-references.mjs --limit=5 --max-age-years=2 --out=reports/reference-audit-report.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DATA_FILES = [
  'src/data/flashcardsPart1.ts',
  'src/data/flashcardsPart2.ts',
];

const USER_AGENT =
  'HealthOASEN-RefAudit/1.0 (+https://pubmed.ncbi.nlm.nih.gov/; health literacy verification script)';

function parseArgs(argv) {
  const opts = {
    out: 'reports/reference-audit-report.md',
    maxAgeYears: 2,
    skipNetwork: false,
    limit: Infinity,
    concurrency: 3,
    timeoutMs: 10000,
    pubmedDelayMs: 360,
  };

  for (const arg of argv) {
    if (arg === '--skip-network') opts.skipNetwork = true;
    else if (arg.startsWith('--out=')) opts.out = arg.slice(6).trim();
    else if (arg.startsWith('--max-age-years=')) {
      const n = Number(arg.slice(16));
      if (Number.isFinite(n) && n > 0) opts.maxAgeYears = n;
    } else if (arg.startsWith('--limit=')) {
      const n = Number(arg.slice(8));
      if (Number.isFinite(n) && n > 0) opts.limit = Math.floor(n);
    } else if (arg.startsWith('--concurrency=')) {
      const n = Number(arg.slice(14));
      if (Number.isFinite(n) && n >= 1 && n <= 8) opts.concurrency = Math.floor(n);
    } else if (arg.startsWith('--timeout-ms=')) {
      const n = Number(arg.slice(13));
      if (Number.isFinite(n) && n >= 2000) opts.timeoutMs = Math.floor(n);
    }
  }
  return opts;
}

/* ========================================================================= */
/* 1. Parser Aman Literal Array TypeScript (Tanpa eval / vm)                 */
/* ========================================================================= */

function readStringLiteral(src, startIdx) {
  const quote = src[startIdx];
  let i = startIdx + 1;
  let value = '';
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      const next = src[i + 1];
      if (next === 'n') value += '\n';
      else if (next === 'r') value += '\r';
      else if (next === 't') value += '\t';
      else if (next === '\\') value += '\\';
      else if (next === "'") value += "'";
      else if (next === '"') value += '"';
      else if (next === '`') value += '`';
      else if (next === 'u' && /^[0-9a-fA-F]{4}$/.test(src.slice(i + 2, i + 6))) {
        value += String.fromCharCode(parseInt(src.slice(i + 2, i + 6), 16));
        i += 4;
      } else {
        value += next ?? '';
      }
      i += 2;
      continue;
    }
    if (ch === quote) {
      return { value, nextIdx: i + 1 };
    }
    value += ch;
    i += 1;
  }
  return { value, nextIdx: src.length };
}

function skipWsAndComments(src, idx) {
  let i = idx;
  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (/\s/.test(ch)) {
      i += 1;
    } else if (ch === '/' && next === '/') {
      i += 2;
      while (i < src.length && src[i] !== '\n') i += 1;
    } else if (ch === '/' && next === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i += 1;
      i += 2;
    } else {
      break;
    }
  }
  return i;
}

function parseValue(src, idx) {
  let i = skipWsAndComments(src, idx);
  const ch = src[i];

  if (ch === "'" || ch === '"' || ch === '`') {
    return readStringLiteral(src, i);
  }

  if (ch === '[') {
    const arr = [];
    i += 1;
    while (i < src.length) {
      i = skipWsAndComments(src, i);
      if (src[i] === ']') return { value: arr, nextIdx: i + 1 };
      const item = parseValue(src, i);
      arr.push(item.value);
      i = skipWsAndComments(src, item.nextIdx);
      if (src[i] === ',') i += 1;
    }
    return { value: arr, nextIdx: i };
  }

  if (ch === '{') {
    const obj = {};
    i += 1;
    while (i < src.length) {
      i = skipWsAndComments(src, i);
      if (src[i] === '}') return { value: obj, nextIdx: i + 1 };

      let key = '';
      if (src[i] === "'" || src[i] === '"') {
        const keyRes = readStringLiteral(src, i);
        key = keyRes.value;
        i = keyRes.nextIdx;
      } else {
        const start = i;
        while (i < src.length && /[A-Za-z0-9_$]/.test(src[i])) i += 1;
        key = src.slice(start, i);
      }

      i = skipWsAndComments(src, i);
      if (src[i] !== ':') {
        // Safety guard: skip unexpected token
        i += 1;
        continue;
      }
      i += 1;
      const valRes = parseValue(src, i);
      if (key) obj[key] = valRes.value;
      i = skipWsAndComments(src, valRes.nextIdx);
      if (src[i] === ',') i += 1;
    }
    return { value: obj, nextIdx: i };
  }

  // Primitive literals: true, false, null, numbers
  const match = src.slice(i).match(/^(true|false|null|-?\d+(?:\.\d+)?)/);
  if (match) {
    const raw = match[1];
    const value =
      raw === 'true' ? true : raw === 'false' ? false : raw === 'null' ? null : Number(raw);
    return { value, nextIdx: i + raw.length };
  }

  throw new Error(`Token tidak dikenali pada indeks ${i}: "${src.slice(i, i + 25)}"`);
}

function loadFlashcardsFromFile(relPath) {
  const absPath = path.join(ROOT_DIR, relPath);
  const content = fs.readFileSync(absPath, 'utf8');
  const exportMatch = content.match(/export\s+const\s+\w+\s*(?::[^=]+)?=\s*\[/);
  if (!exportMatch || exportMatch.index === undefined) {
    throw new Error(`Tidak menemukan array flashcard di ${relPath}`);
  }
  const arrayStart = exportMatch.index + exportMatch[0].length - 1;
  const { value } = parseValue(content, arrayStart);
  if (!Array.isArray(value)) {
    throw new Error(`Hasil parsing ${relPath} bukan array.`);
  }
  return value.map((card) => ({
    sourceFile: relPath,
    id: String(card.id ?? ''),
    code: String(card.code ?? ''),
    category: String(card.category ?? ''),
    title: String(card.title ?? ''),
    updatedAt: card.updatedAt ? String(card.updatedAt) : null,
    references: Array.isArray(card.references)
      ? card.references.map((r) => ({
          authors: String(r.authors ?? ''),
          year: String(r.year ?? ''),
          title: String(r.title ?? ''),
          source: String(r.source ?? ''),
          doiOrUrl: String(r.doiOrUrl ?? ''),
          url: String(r.url ?? ''),
        }))
      : [],
  }));
}

/* ========================================================================= */
/* 2. Helper Normalisasi, Ekstraksi DOI & Kemiripan Judul                    */
/* ========================================================================= */

function extractDoi(ref) {
  const doiRegex = /\b(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+)/i;
  for (const field of [ref.doiOrUrl, ref.url]) {
    const match = field.match(doiRegex);
    if (match) {
      return match[1].replace(/[.,;)\]]+$/, '');
    }
  }
  return null;
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'into', 'that', 'this', 'your', 'about',
  'dan', 'yang', 'untuk', 'pada', 'dari', 'dengan', 'dalam', 'atau', 'oleh',
  'of', 'in', 'on', 'to', 'a', 'an', 'as', 'is', 'are', 'at', 'by', 'or',
]);

function tokenizeTitle(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

function titleSimilarity(a, b) {
  const setA = new Set(tokenizeTitle(a));
  const setB = new Set(tokenizeTitle(b));
  if (setA.size === 0 || setB.size === 0) return 0;

  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  const jaccard = union > 0 ? intersection / union : 0;
  const containment = intersection / Math.min(setA.size, setB.size);
  return Math.max(jaccard, containment * 0.85);
}

function isLikelyStale(updatedAt, maxAgeYears) {
  if (!updatedAt) return { stale: true, ageMonths: null, note: 'updatedAt belum diisi' };
  const m = updatedAt.match(/^(\d{4})-(\d{2})/);
  if (!m) return { stale: false, ageMonths: null, note: `format tidak standar: ${updatedAt}` };
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const now = new Date();
  const ageMonths = (now.getFullYear() - year) * 12 + (now.getMonth() - month);
  const threshold = Math.round(maxAgeYears * 12);
  return {
    stale: ageMonths > threshold,
    ageMonths,
    note: `${ageMonths} bulan`,
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(url, init, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        ...(init?.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

/* ========================================================================= */
/* 3. Pemeriksaan Jaringan: URL, Crossref DOI, & PubMed E-utilities          */
/* ========================================================================= */

async function checkUrl(rawUrl, timeoutMs) {
  const url = rawUrl.trim();
  if (!/^https?:\/\//i.test(url)) {
    return { status: 'INVALID_URL', httpCode: null, finalUrl: url, note: 'URL tidak diawali http/https' };
  }

  const classify = (code, finalUrl) => {
    if (code >= 200 && code < 400) return { status: 'OK', httpCode: code, finalUrl, note: 'Aktif' };
    if (code === 401 || code === 403 || code === 429) {
      return {
        status: 'RESTRICTED',
        httpCode: code,
        finalUrl,
        note: 'Dibatasi bot/WAF — cek manual di browser',
      };
    }
    return { status: 'BROKEN', httpCode: code, finalUrl, note: `HTTP ${code}` };
  };

  try {
    const headRes = await fetchWithTimeout(url, { method: 'HEAD' }, timeoutMs);
    if (headRes.status >= 200 && headRes.status < 400) {
      return classify(headRes.status, headRes.url);
    }
    // Fallback ke GET bila server menolak HEAD
    if ([400, 403, 405, 501].includes(headRes.status)) {
      const getRes = await fetchWithTimeout(
        url,
        { method: 'GET', headers: { Range: 'bytes=0-1024' } },
        timeoutMs
      );
      getRes.body?.cancel?.().catch(() => {});
      return classify(getRes.status, getRes.url);
    }
    return classify(headRes.status, headRes.url);
  } catch (err) {
    // Beberapa server memutus koneksi HEAD — coba GET sekali lagi
    try {
      const getRes = await fetchWithTimeout(
        url,
        { method: 'GET', headers: { Range: 'bytes=0-1024' } },
        timeoutMs
      );
      getRes.body?.cancel?.().catch(() => {});
      return classify(getRes.status, getRes.url);
    } catch (err2) {
      const msg = err2 instanceof Error ? (err2.name === 'AbortError' ? 'Timeout' : err2.message) : String(err ?? err2);
      return { status: 'ERROR', httpCode: null, finalUrl: url, note: msg.slice(0, 80) };
    }
  }
}

async function checkCrossrefDoi(doi, expectedTitle, expectedYear, timeoutMs) {
  if (!doi) {
    return { status: 'NO_DOI', doi: null, score: null, apiYear: null, note: 'Tanpa DOI' };
  }

  const endpoint = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
  try {
    const res = await fetchWithTimeout(endpoint, { method: 'GET' }, timeoutMs);
    if (res.status === 404) {
      return { status: 'NOT_FOUND', doi, score: 0, apiYear: null, note: 'DOI tidak ditemukan di Crossref' };
    }
    if (!res.ok) {
      return { status: 'ERROR', doi, score: null, apiYear: null, note: `Crossref HTTP ${res.status}` };
    }

    const data = await res.json();
    const message = data?.message ?? {};
    const apiTitle = Array.isArray(message.title) ? String(message.title[0] ?? '') : '';
    const dateParts =
      message['published-print']?.['date-parts']?.[0] ??
      message['published-online']?.['date-parts']?.[0] ??
      message.issued?.['date-parts']?.[0] ??
      message.created?.['date-parts']?.[0];
    const apiYear = Array.isArray(dateParts) && dateParts[0] ? String(dateParts[0]) : null;
    const score = titleSimilarity(expectedTitle, apiTitle);
    const yearMatch = !expectedYear || !apiYear || expectedYear === apiYear;

    if (score >= 0.55 && yearMatch) {
      return {
        status: 'VALID',
        doi,
        score,
        apiYear,
        note: `Cocok (${Math.round(score * 100)}%, tahun ${apiYear ?? '?'})`,
      };
    }

    return {
      status: 'MISMATCH',
      doi,
      score,
      apiYear,
      note: `Perlu cek (judul ${Math.round(score * 100)}%, Crossref: ${apiYear ?? '?'} vs lokal: ${expectedYear || '?'})`,
    };
  } catch (err) {
    const msg = err instanceof Error ? (err.name === 'AbortError' ? 'Timeout' : err.message) : String(err);
    return { status: 'ERROR', doi, score: null, apiYear: null, note: msg.slice(0, 80) };
  }
}

async function checkPubMed(ref, doi, timeoutMs) {
  const cleanTitle = ref.title
    .replace(/—.*$/, '')
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const query = doi ? `${doi}[DOI]` : `${cleanTitle.slice(0, 140)}[Title]`;
  const searchUrl =
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=3&term=${encodeURIComponent(query)}`;

  try {
    const sRes = await fetchWithTimeout(searchUrl, { method: 'GET' }, timeoutMs);
    if (!sRes.ok) {
      return { status: 'ERROR', pmid: null, score: null, note: `PubMed HTTP ${sRes.status}` };
    }
    const sData = await sRes.json();
    const ids = Array.isArray(sData?.esearchresult?.idlist) ? sData.esearchresult.idlist : [];
    if (ids.length === 0) {
      return { status: 'NOT_FOUND', pmid: null, score: 0, note: 'Tidak terindeks di PubMed' };
    }

    const sumUrl =
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${encodeURIComponent(ids.join(','))}`;
    const sumRes = await fetchWithTimeout(sumUrl, { method: 'GET' }, timeoutMs);
    if (!sumRes.ok) {
      return { status: 'FOUND', pmid: ids[0], score: null, note: `PMID ${ids[0]} (ringkasan HTTP ${sumRes.status})` };
    }
    const sumData = await sumRes.json();
    const resultMap = sumData?.result ?? {};

    let best = { pmid: ids[0], score: 0, pubYear: null };
    for (const id of ids) {
      const rec = resultMap[id];
      const apiTitle = typeof rec?.title === 'string' ? rec.title : '';
      const sim = titleSimilarity(ref.title, apiTitle);
      const yrMatch = typeof rec?.pubdate === 'string' ? rec.pubdate.match(/\b(\d{4})\b/) : null;
      if (sim >= best.score) {
        best = { pmid: id, score: sim, pubYear: yrMatch ? yrMatch[1] : null };
      }
    }

    if (best.score >= 0.6 || (doi && ids.length > 0)) {
      return {
        status: 'FOUND',
        pmid: best.pmid,
        score: best.score,
        note: `PMID ${best.pmid} (${Math.round(best.score * 100)}%${best.pubYear ? `, ${best.pubYear}` : ''})`,
      };
    }
    if (best.score >= 0.35) {
      return {
        status: 'PARTIAL',
        pmid: best.pmid,
        score: best.score,
        note: `Mirip sebagian PMID ${best.pmid} (${Math.round(best.score * 100)}%)`,
      };
    }
    return { status: 'NOT_FOUND', pmid: null, score: best.score, note: 'Tidak ada kecocokan kuat' };
  } catch (err) {
    const msg = err instanceof Error ? (err.name === 'AbortError' ? 'Timeout' : err.message) : String(err);
    return { status: 'ERROR', pmid: null, score: null, note: msg.slice(0, 80) };
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

/* ========================================================================= */
/* 4. Generator Laporan Markdown                                             */
/* ========================================================================= */

function escMd(text) {
  return String(text ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function generateMarkdownReport({ generatedAt, opts, cards, results, staleCards }) {
  const count = (pred) => results.filter(pred).length;

  const urlOk = count((r) => r.urlCheck.status === 'OK');
  const urlRestricted = count((r) => r.urlCheck.status === 'RESTRICTED');
  const urlBroken = count((r) => r.urlCheck.status === 'BROKEN' || r.urlCheck.status === 'INVALID_URL');
  const urlError = count((r) => r.urlCheck.status === 'ERROR');
  const urlSkipped = count((r) => r.urlCheck.status === 'SKIPPED');

  const doiValid = count((r) => r.doiCheck.status === 'VALID');
  const doiMismatch = count((r) => r.doiCheck.status === 'MISMATCH');
  const doiNotFound = count((r) => r.doiCheck.status === 'NOT_FOUND');
  const doiNone = count((r) => r.doiCheck.status === 'NO_DOI');

  const pmFound = count((r) => r.pubmedCheck.status === 'FOUND');
  const pmPartial = count((r) => r.pubmedCheck.status === 'PARTIAL');
  const pmNotFound = count((r) => r.pubmedCheck.status === 'NOT_FOUND');

  const priorityIssues = results.filter(
    (r) =>
      r.urlCheck.status === 'BROKEN' ||
      r.urlCheck.status === 'INVALID_URL' ||
      r.urlCheck.status === 'ERROR' ||
      r.doiCheck.status === 'NOT_FOUND' ||
      r.doiCheck.status === 'MISMATCH'
  );

  const lines = [
    '# Laporan Audit Referensi — Health OASEN Library',
    '',
    `- **Waktu Audit:** ${generatedAt}`,
    `- **Mode:** ${opts.skipNetwork ? 'Offline (`--skip-network`, parsing & audit lokal)' : 'Online (URL + Crossref + PubMed)'}`,
    `- **Ambang Kebaruan Materi:** ${opts.maxAgeYears} tahun`,
    `- **Total Kartu Dipindai:** ${cards.length}`,
    `- **Total Referensi Diaudit:** ${results.length}`,
    '',
    '## Ringkasan Statistik',
    '',
    '| Kategori | Jumlah |',
    '| :--- | ---: |',
    `| URL Aktif (` + '`OK`' + `) | ${urlOk} |`,
    `| URL Dibatasi Bot/WAF (` + '`RESTRICTED`' + `) | ${urlRestricted} |`,
    `| URL Rusak / Tidak Valid (` + '`BROKEN`' + `) | ${urlBroken} |`,
    `| URL Timeout / Error Jaringan (` + '`ERROR`' + `) | ${urlError} |`,
    `| URL Dilewati (` + '`SKIPPED`' + `) | ${urlSkipped} |`,
    `| DOI Valid di Crossref (` + '`VALID`' + `) | ${doiValid} |`,
    `| DOI Perlu Dicek (` + '`MISMATCH`' + `) | ${doiMismatch} |`,
    `| DOI Tidak Ditemukan (` + '`NOT_FOUND`' + `) | ${doiNotFound} |`,
    `| Referensi Tanpa DOI (pedoman/regulasi/situs resmi) | ${doiNone} |`,
    `| PubMed Cocok (` + '`FOUND`' + `) | ${pmFound} |`,
    `| PubMed Cocok Sebagian (` + '`PARTIAL`' + `) | ${pmPartial} |`,
    `| Tidak Terindeks di PubMed (` + '`NOT_FOUND`' + `) | ${pmNotFound} |`,
    `| Kartu Perlu Tinjau Ulang (` + '`updatedAt`' + ` > ${opts.maxAgeYears} th / kosong) | ${staleCards.length} |`,
    '',
  ];

  lines.push('## Temuan Prioritas');
  lines.push('');
  if (priorityIssues.length === 0) {
    lines.push(
      opts.skipNetwork
        ? '_Mode `--skip-network`: tidak ada URL tidak valid secara sintaks. Jalankan tanpa `--skip-network` untuk memverifikasi status HTTP, DOI Crossref, dan PubMed._'
        : '_Tidak ditemukan tautan rusak atau DOI bermasalah pada pemeriksaan kali ini._'
    );
  } else {
    lines.push('| Kartu | Judul Referensi | Status URL | Status DOI | Catatan |');
    lines.push('| :--- | :--- | :--- | :--- | :--- |');
    for (const r of priorityIssues) {
      const notes = [r.urlCheck.note, r.doiCheck.status !== 'NO_DOI' ? r.doiCheck.note : null]
        .filter(Boolean)
        .join(' · ');
      lines.push(
        `| \`${r.cardCode}\` | ${escMd(r.ref.title)} | \`${r.urlCheck.status}\` | \`${r.doiCheck.status}\` | ${escMd(notes)} |`
      );
    }
  }
  lines.push('');

  lines.push('## Kartu yang Perlu Tinjauan Kebaruan');
  lines.push('');
  if (staleCards.length === 0) {
    lines.push(`_Seluruh ${cards.length} kartu masih berada dalam rentang kurasi ≤ ${opts.maxAgeYears} tahun._`);
  } else {
    lines.push('| Kode | Judul Materi | `updatedAt` | Usia | File |');
    lines.push('| :--- | :--- | :--- | :--- | :--- |');
    for (const c of staleCards) {
      lines.push(
        `| \`${c.code}\` | ${escMd(c.title)} | \`${c.updatedAt ?? '-'}\` | ${c.freshness.note} | \`${c.sourceFile}\` |`
      );
    }
  }
  lines.push('');

  lines.push('## Detail Lengkap Seluruh Referensi');
  lines.push('');
  lines.push('| Kode | Tahun | Judul Referensi | DOI | URL | Crossref | PubMed |');
  lines.push('| :--- | :---: | :--- | :--- | :--- | :--- | :--- |');
  for (const r of results) {
    const doiLabel = r.doi ? `\`${r.doi}\`` : '—';
    const urlLabel = `\`${r.urlCheck.status}\`${r.urlCheck.httpCode ? ` (${r.urlCheck.httpCode})` : ''}`;
    const doiStatus = `\`${r.doiCheck.status}\``;
    const pmStatus = r.pubmedCheck.pmid
      ? `\`${r.pubmedCheck.status}\` ([${r.pubmedCheck.pmid}](https://pubmed.ncbi.nlm.nih.gov/${r.pubmedCheck.pmid}/))`
      : `\`${r.pubmedCheck.status}\``;
    lines.push(
      `| \`${r.cardCode}\` | ${escMd(r.ref.year)} | ${escMd(r.ref.title)} | ${doiLabel} | ${urlLabel} | ${doiStatus} | ${pmStatus} |`
    );
  }
  lines.push('');

  return lines.join('\n');
}

/* ========================================================================= */
/* 5. Main                                                                   */
/* ========================================================================= */

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const cards = DATA_FILES.flatMap((relPath) => loadFlashcardsFromFile(relPath));

  const staleCards = cards
    .map((c) => ({ ...c, freshness: isLikelyStale(c.updatedAt, opts.maxAgeYears) }))
    .filter((c) => c.freshness.stale);

  const flatRefs = [];
  for (const card of cards) {
    for (const ref of card.references) {
      flatRefs.push({
        cardCode: card.code,
        cardTitle: card.title,
        sourceFile: card.sourceFile,
        ref,
        doi: extractDoi(ref),
      });
    }
  }

  const targetRefs = Number.isFinite(opts.limit) ? flatRefs.slice(0, opts.limit) : flatRefs;
  console.log(
    `Memindai ${cards.length} kartu (${targetRefs.length}/${flatRefs.length} referensi)...`
  );

  let results;
  if (opts.skipNetwork) {
    results = targetRefs.map((entry) => {
      const validSyntax = /^https?:\/\//i.test(entry.ref.url.trim());
      return {
        ...entry,
        urlCheck: validSyntax
          ? { status: 'SKIPPED', httpCode: null, finalUrl: entry.ref.url, note: 'Mode offline' }
          : { status: 'INVALID_URL', httpCode: null, finalUrl: entry.ref.url, note: 'URL tidak diawali http/https' },
        doiCheck: entry.doi
          ? { status: 'SKIPPED', doi: entry.doi, score: null, apiYear: null, note: 'Mode offline' }
          : { status: 'NO_DOI', doi: null, score: null, apiYear: null, note: 'Tanpa DOI' },
        pubmedCheck: { status: 'SKIPPED', pmid: null, score: null, note: 'Mode offline' },
      };
    });
  } else {
    // 1. Cek URL & Crossref secara paralel terkendali
    const urlAndDoiResults = await runPool(targetRefs, opts.concurrency, async (entry, idx) => {
      const [urlCheck, doiCheck] = await Promise.all([
        checkUrl(entry.ref.url, opts.timeoutMs),
        checkCrossrefDoi(entry.doi, entry.ref.title, entry.ref.year, opts.timeoutMs),
      ]);
      process.stdout.write(`  [${idx + 1}/${targetRefs.length}] ${entry.cardCode} — URL:${urlCheck.status} DOI:${doiCheck.status}\n`);
      return { ...entry, urlCheck, doiCheck };
    });

    // 2. Cek PubMed secara berurutan agar patuh rate-limit NCBI (~3 req/detik)
    results = [];
    for (let i = 0; i < urlAndDoiResults.length; i += 1) {
      const entry = urlAndDoiResults[i];
      const pubmedCheck = await checkPubMed(entry.ref, entry.doi, opts.timeoutMs);
      results.push({ ...entry, pubmedCheck });
      if (i < urlAndDoiResults.length - 1) {
        await sleep(opts.pubmedDelayMs);
      }
    }
  }

  const outPath = path.resolve(ROOT_DIR, opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const markdown = generateMarkdownReport({
    generatedAt: new Date().toISOString(),
    opts,
    cards,
    results,
    staleCards,
  });
  fs.writeFileSync(outPath, markdown, 'utf8');

  console.log(`\nSelesai! Laporan tersimpan di: ${path.relative(ROOT_DIR, outPath)}`);
}

main().catch((err) => {
  console.error('Gagal menjalankan audit referensi:', err);
  process.exit(1);
});
