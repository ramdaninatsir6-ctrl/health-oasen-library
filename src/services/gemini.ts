import { CategoryCode, ChatMessage, EnrichedDraft } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { buildPubMedSearchUrl, buildScholarSearchUrl } from '../utils/device';

const GEMINI_PROXY_ENDPOINT = '/api/gemini';

const DIRECT_JOURNAL_HOST_PATTERN =
  /(doi\.org|dx\.doi\.org|pubmed\.ncbi\.nlm\.nih\.gov\/\d|ncbi\.nlm\.nih\.gov\/|pmc\.ncbi\.nlm\.nih\.gov|sciencedirect\.com|springer\.com|link\.springer|thelancet\.com|nejm\.org|jamanetwork\.com|bmj\.com|nature\.com|onlinelibrary\.wiley\.com|wiley\.com|tandfonline\.com|frontiersin\.org|mdpi\.com|journals\.plos\.org|plos\.org|academic\.oup\.com|ahajournals\.org|diabetesjournals\.org|jmir\.org|researchgate\.net|cochranelibrary\.com|acpjournals\.org|annals\.org|journals\.lww\.com|cell\.com|elsevier\.com|sagepub\.com|who\.int\/publications|iris\.who\.int|cdc\.gov\/|kemkes\.go\.id\/|idai\.or\.id\/|karger\.com|biomedcentral\.com|bmc)/i;

function isSafeSearchUrl(url: string): boolean {
  return (
    /^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\?term=/i.test(url) ||
    /^https?:\/\/scholar\.google\.com\/scholar\?q=/i.test(url)
  );
}

function normalizeSearchUrl(url: string): string {
  try {
    const trimmed = url.trim().replace(/[.,;]+$/, '');
    const pubmedMatch = trimmed.match(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\?term=(.+)$/i);
    if (pubmedMatch) {
      const decoded = decodeURIComponent(pubmedMatch[1].replace(/\+/g, ' '));
      return buildPubMedSearchUrl(decoded);
    }
    const scholarMatch = trimmed.match(/^https?:\/\/scholar\.google\.com\/scholar\?q=(.+)$/i);
    if (scholarMatch) {
      const decoded = decodeURIComponent(scholarMatch[1].replace(/\+/g, ' '));
      return buildScholarSearchUrl(decoded);
    }
    return trimmed;
  } catch {
    return url.trim().replace(/\s+/g, '+');
  }
}

function extractFallbackQuery(label: string, surroundingBefore: string, fallbackUrl?: string): string {
  const genericLabel = /^(tautan|link|baca|di sini|klik|jurnal|artikel|sumber|pubmed|google scholar|scholar|doi|pdf|selengkapnya|view|read|source|url)$/i;
  const cleanLabel = label.replace(/[*_`]/g, '').trim();
  if (cleanLabel.length >= 10 && !genericLabel.test(cleanLabel) && !/^https?:\/\//i.test(cleanLabel)) {
    return cleanLabel;
  }
  const italicMatch = surroundingBefore.match(/\*([^*]{10,180})\*[^*]*$/);
  if (italicMatch) return italicMatch[1].trim();
  const quoteMatch = surroundingBefore.match(/["“]([^"”]{10,180})["”][^"”]*$/);
  if (quoteMatch) return quoteMatch[1].trim();

  const lines = surroundingBefore.split('\n').map((l) => l.trim()).filter(Boolean);
  for (let idx = lines.length - 1; idx >= Math.max(0, lines.length - 2); idx--) {
    const cleanedLine = lines[idx]
      .replace(/^[-*•\d.)\s]+/, '')
      .replace(/^(?:doi|url|link|tautan|sumber|referensi|lihat|baca|jurnal|artikel)(?:\s+mentah)?\s*:?\s*/i, '')
      .replace(/\[[^\]]+\]\([^)]+\)/g, '')
      .replace(/[*_`[\]():]+/g, ' ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleanedLine.length >= 10) {
      return cleanedLine.slice(-140).trim();
    }
  }
  if (fallbackUrl && /doi\.org\/(10\.\S+)/i.test(fallbackUrl)) {
    const doiMatch = fallbackUrl.match(/doi\.org\/(10\.\S+)/i);
    if (doiMatch) return doiMatch[1].replace(/[.,;]+$/, '');
  }
  return cleanLabel || 'clinical health journal';
}

/**
 * Pengaman tambahan agar balasan AI tidak pernah menampilkan link jurnal langsung
 * yang berpotensi 404 (selalu diarahkan ke pencarian PubMed & Google Scholar).
 */
export function sanitizeAiJournalLinks(markdown: string): string {
  let result = markdown.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\n]+)\)/g,
    (full, label: string, rawUrl: string, offset: number, source: string) => {
      const url = rawUrl.trim();
      if (isSafeSearchUrl(url)) {
        return `[${label.trim()}](${normalizeSearchUrl(url)})`;
      }
      if (DIRECT_JOURNAL_HOST_PATTERN.test(url)) {
        const before = source.slice(Math.max(0, offset - 260), offset);
        const query = extractFallbackQuery(label, before, url);
        return `[Cari di PubMed](${buildPubMedSearchUrl(query)}) dan [Cari di Google Scholar](${buildScholarSearchUrl(query)})`;
      }
      return full;
    }
  );

  result = result.replace(
    /(^|[\s(>])(https?:\/\/[^\s)<>]+)/gm,
    (full, prefix: string, rawUrl: string, offset: number, source: string) => {
      if (prefix === '(') return full;
      const url = rawUrl.replace(/[.,;]+$/, '');
      if (isSafeSearchUrl(url)) {
        const label = /pubmed/i.test(url) ? 'Cari di PubMed' : 'Cari di Google Scholar';
        return `${prefix}[${label}](${normalizeSearchUrl(url)})`;
      }
      if (DIRECT_JOURNAL_HOST_PATTERN.test(url)) {
        const before = source.slice(Math.max(0, offset - 240), offset);
        const query = extractFallbackQuery('', before, url);
        return `${prefix}[Cari di PubMed](${buildPubMedSearchUrl(query)}) dan [Cari di Google Scholar](${buildScholarSearchUrl(query)})`;
      }
      return full;
    }
  );

  return result;
}

async function callGeminiProxy(payload: Record<string, unknown>, timeoutMs = 45000): Promise<string> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(GEMINI_PROXY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'same-origin',
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as {
      text?: unknown;
      error?: unknown;
    } | null;

    if (!response.ok) {
      const msg =
        typeof data?.error === 'string' && data.error.trim()
          ? data.error.trim()
          : `Gagal terhubung ke server AI (HTTP ${response.status}).`;
      throw new Error(msg);
    }

    if (typeof data?.text === 'string' && data.text.trim()) {
      return data.text.trim();
    }

    throw new Error('Respons AI dari server kosong.');
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Waktu tunggu respons AI habis. Silakan coba lagi.');
    }
    throw err instanceof Error ? err : new Error('Gagal menghubungi layanan AI.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function sendChatToOasenAI(history: ChatMessage[], newUserText: string): Promise<string> {
  const validHistory = history
    .filter((m) => !m.isError && m.id !== 'welcome-oasen')
    .slice(-16)
    .map((m) => ({
      role: m.role,
      text: m.text,
    }));

  const rawReply = await callGeminiProxy({
    mode: 'chat',
    history: validHistory,
    newUserText,
  });

  return sanitizeAiJournalLinks(rawReply);
}

export async function enrichSubmissionWithAI(params: {
  title: string;
  category: CategoryCode;
  description: string;
}): Promise<{ draft: EnrichedDraft; usedFallback: boolean }> {
  const catInfo = CATEGORY_MAP[params.category];

  try {
    const raw = await callGeminiProxy({
      mode: 'enrich',
      title: params.title,
      category: params.category,
      description: params.description,
    });

    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const parsed = JSON.parse(cleaned) as Partial<EnrichedDraft>;
    if (
      parsed.definition &&
      Array.isArray(parsed.references) &&
      parsed.references.length >= 1
    ) {
      const normalized: EnrichedDraft = {
        subtitle: parsed.subtitle || `Tinjauan ilmiah ${catInfo.shortLabel}`,
        summary:
          parsed.summary ||
          params.description.slice(0, 160).trim() + (params.description.length > 160 ? '...' : ''),
        definition: parsed.definition,
        classifications:
          Array.isArray(parsed.classifications) && parsed.classifications.length > 0
            ? parsed.classifications
            : [
                {
                  label: 'Kategori Umum',
                  range: 'Sesuai pedoman klinis',
                  note: 'Perlu peninjauan lanjut oleh editor',
                },
              ],
        causes: Array.isArray(parsed.causes) && parsed.causes.length > 0 ? parsed.causes : [],
        causalFlow:
          Array.isArray(parsed.causalFlow) && parsed.causalFlow.length > 0 ? parsed.causalFlow : [],
        prevention:
          Array.isArray(parsed.prevention) && parsed.prevention.length > 0 ? parsed.prevention : [],
        treatment:
          Array.isArray(parsed.treatment) && parsed.treatment.length > 0 ? parsed.treatment : [],
        doctorNote:
          parsed.doctorNote ||
          'Informasi ini bersifat edukatif. Konsultasikan dengan dokter atau tenaga kesehatan profesional untuk penilaian dan penanganan yang sesuai kondisi masing-masing.',
        references: parsed.references.map((r) => {
          const refTitle = r.title || params.title;
          const candidateUrl = r.url?.trim() || '';
          const safeUrl = isSafeSearchUrl(candidateUrl)
            ? normalizeSearchUrl(candidateUrl)
            : buildPubMedSearchUrl(refTitle);
          return {
            authors: r.authors || 'Instansi Kesehatan Resmi',
            year: String(r.year || '2024'),
            title: refTitle,
            source: r.source || 'Pedoman & Literatur Ilmiah',
            doiOrUrl: 'Pencarian PubMed & Google Scholar',
            url: safeUrl,
          };
        }),
      };
      return { draft: normalized, usedFallback: false };
    }
  } catch (err) {
    console.warn('AI enrich fallback dipicu:', err);
  }

  return {
    usedFallback: true,
    draft: {
      subtitle: `Ringkasan edukatif bidang ${catInfo.shortLabel}`,
      summary:
        params.description.length > 170
          ? `${params.description.slice(0, 167).trim()}...`
          : params.description,
      definition: `${params.title} merupakan topik penting dalam ranah ${catInfo.label}. ${params.description} (Catatan: Draf ini disusun otomatis dalam mode cadangan karena koneksi AI sedang tidak terjangkau—silakan tinjau dan perbarui detail klinisnya sebelum ditayangkan.)`,
      classifications: [
        {
          label: 'Tingkat Risiko / Derajat Ringan',
          range: 'Fase awal / preventif',
          note: 'Dapat dikelola dengan edukasi & perbaikan gaya hidup terarah',
        },
        {
          label: 'Tingkat Sedang – Perlu Evaluasi',
          range: 'Gejala mulai menetap',
          note: 'Disarankan pemeriksaan ke fasilitas kesehatan primer',
        },
        {
          label: 'Tingkat Lanjut / Prioritas',
          range: 'Memerlukan tindak lanjut ahli',
          note: 'Rujuk sesuai pedoman klinis & standar operasional',
        },
      ],
      causes: [
        'Interaksi faktor perilaku, pola makan/gaya hidup harian, dan lingkungan sekitar.',
        'Kurangnya literasi atau penerapan langkah pencegahan sejak dini.',
        'Faktor biologis, usia, atau kondisi kesehatan penyerta (sesuaikan saat kurasi).',
      ],
      causalFlow: [
        'Paparan faktor risiko atau kebiasaan harian yang kurang seimbang secara berulang.',
        'Terjadi perubahan adaptif/fisiologis pada tubuh atau sistem terkait.',
        'Muncul tanda awal atau penurunan kualitas fungsi/kinerja.',
        'Intervensi edukasi dan penanganan dini memutus risiko komplikasi jangka panjang.',
      ],
      prevention: [
        'Terapkan pola hidup seimbang, aktivitas fisik rutin, dan istirahat cukup.',
        'Lakukan pemantauan berkala terhadap indikator kesehatan utama sesuai usia.',
        'Andalkan sumber informasi kesehatan resmi dan terverifikasi.',
      ],
      treatment: [
        'Identifikasi faktor pemicu utama dan lakukan penyesuaian bertahap yang realistis.',
        'Ikuti tata laksana non-farmakologis maupun medis sesuai anjuran tenaga kesehatan.',
        'Evaluasi perkembangan secara periodik.',
      ],
      doctorNote:
        'Materi ini merupakan draf edukasi literasi kesehatan. Mohon konsultasikan kondisi spesifik, diagnosis, serta pengobatan dengan dokter atau tenaga kesehatan profesional yang berkompeten.',
      references: [
        {
          authors: 'National Library of Medicine (PubMed)',
          year: '2024',
          title: `${params.title} — Peer-Reviewed Clinical Evidence`,
          source: 'PubMed / MEDLINE Database',
          doiOrUrl: 'pubmed.ncbi.nlm.nih.gov',
          url: buildPubMedSearchUrl(params.title),
        },
        {
          authors: 'Google Scholar Academic Index',
          year: '2024',
          title: `${params.title} — Literatur Ilmiah & Pedoman`,
          source: 'Google Scholar',
          doiOrUrl: 'scholar.google.com',
          url: buildScholarSearchUrl(params.title),
        },
        {
          authors: 'World Health Organization & Kemenkes RI',
          year: '2024',
          title: `WHO Guideline ${params.title}`,
          source: 'Pencarian Pedoman Resmi via Google Scholar',
          doiOrUrl: 'scholar.google.com',
          url: buildScholarSearchUrl(`WHO guideline ${params.title}`),
        },
      ],
    },
  };
}
