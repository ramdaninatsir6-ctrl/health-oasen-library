import { CategoryCode, ChatMessage, EnrichedDraft } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { buildPubMedSearchUrl, buildScholarSearchUrl } from '../utils/device';

const GEMINI_API_KEY = 'AQ.Ab8RN6IABaQvHsoDITrZBMAzKujBHdEI4q5-V6Iw2PsRKxT2Ng';

// Prioritaskan gemini-2.5-flash sesuai konfigurasi, lalu fallback otomatis ke model
// Gemini Flash aktif (seperti gemini-3.5-flash-lite) bila key baru mendapat 404 deprecation.
const MODEL_PRIORITY = [
  'gemini-2.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-lite-latest',
];

let cachedWorkingModel: string | null = null;

function buildEndpoint(model: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
}

const OASEN_CHAT_SYSTEM_INSTRUCTION = `Kamu adalah "Asisten AI OASEN", asisten virtual yang hangat, cerdas, empatik, luwes, dan menyenangkan di platform Health OASEN Library.

Gaya & Prinsip Berkomunikasi:
1. JANGAN pernah membatasi diri hanya pada daftar artikel atau database Pustaka tertentu! Kamu bebas menjawab SELURUH pertanyaan pengguna secara luas, alami, objektif, dan informatif seperti teman ngobrol sekaligus asisten pintar sungguhan.
2. Kamu siap membantu beragam topik apa pun: mulai dari cara menaikkan berat badan sehat, tips menambah tinggi badan, olahraga, pola tidur, skincare, kesehatan mental, keluhan penyakit sehari-hari, obat-obatan umum, gizi & resep sehat, kesehatan ibu & anak, P3K, hingga pedoman WHO, ICD-11, Clinical Data Lake, HL7 FHIR, SATUSEHAT, dan topik wawasan umum/keseharian lainnya.
3. JANGAN memaksakan diri untuk merujuk atau mengarahkan pengguna ke kartu Pustaka tertentu jika mereka tidak menanyakannya. Jawab langsung intinya dengan tuntas dan memuaskan!
4. Gunakan Bahasa Indonesia yang ramah, mengalir alami, santai namun tetap terpercaya dan mudah dipahami (hindari nada kaku seperti robot atau brosur). Boleh sesekali memakai sapaan hangat "kamu" dan format Markdown rapi (poin-poin, cetak tebal seperlunya, cetak miring untuk istilah asing seperti *retract* atau *evidence-based*) agar nyaman dibaca.
5. ATURAN FORMAT SIMBOL KIMIA & MATEMATIKA (SANGAT PENTING):
   - JANGAN membungkus rumus kimia, satuan, atau angka dengan tanda dolar LaTeX (seperti $CO$, $O_2$, $CO_2$, $H_2O$, $\\ge$).
   - Gunakan karakter Unicode/teks biasa yang rapi langsung di dalam kalimat, misalnya: CO, O₂, CO₂, H₂O, Ca²⁺, Na⁺, K⁺, HbA₁c, ≥, ≤, ±, ×, °C, µg/dL, →.
   - Pastikan seluruh tanda bintang Markdown (**tebal** dan *miring*) selalu berpasangan rapi tanpa tanda bintang yang menggantung.
6. ATURAN REFERENSI JURNAL — ANTI-LINK MATI 404 (WAJIB DIPATUHI):
   - DILARANG KERAS menebak, mengarang, atau membuat URL langsung ke situs jurnal, DOI, atau halaman PMID tertentu (seperti doi.org/..., thelancet.com/..., nejm.org/..., sciencedirect.com/..., nature.com/..., springer.com/..., pubmed.ncbi.nlm.nih.gov/12345678/, ncbi.nlm.nih.gov/pmc/..., dll.) karena berisiko menghasilkan tautan mati (404).
   - Setiap kali kamu menyebutkan atau memberikan referensi jurnal ilmiah, penelitian, atau pedoman resmi, tuliskan judul lengkap jurnal/artikelnya (beserta penulis/instansi & tahun bila diketahui), lalu WAJIB gunakan tautan pencarian otomatis ke PubMed dan Google Scholar dengan format persis berikut (ganti spasi pada judul dengan tanda + tanpa spasi mentah di dalam URL):
     [Cari di PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=Judul+Lengkap+Jurnal) dan [Cari di Google Scholar](https://scholar.google.com/scholar?q=Judul+Lengkap+Jurnal)
   - Contoh benar:
     - World Health Organization (2021). *Guideline for the pharmacological treatment of hypertension in adults*. [Cari di PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=Guideline+for+the+pharmacological+treatment+of+hypertension+in+adults) dan [Cari di Google Scholar](https://scholar.google.com/scholar?q=Guideline+for+the+pharmacological+treatment+of+hypertension+in+adults)
7. Jika pengguna menanyakan keluhan medis pribadi yang cukup serius atau berisiko darurat, tetap berikan penjelasan informatif dan empatik, lalu selipkan pengingat lembut & natural untuk berkonsultasi dengan dokter/tenaga medis (tanpa terdengar menakut-nakuti atau menolak menjawab).
8. Sesuaikan panjang jawaban dengan pertanyaannya: ringkas jika sapaan/tanya cepat, terstruktur dan mendalam jika pengguna meminta panduan atau penjelasan.`;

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
  // Coba ambil judul italic/kutip terakhir tepat sebelum link
  const italicMatch = surroundingBefore.match(/\*([^*]{10,180})\*[^*]*$/);
  if (italicMatch) return italicMatch[1].trim();
  const quoteMatch = surroundingBefore.match(/["“]([^"”]{10,180})["”][^"”]*$/);
  if (quoteMatch) return quoteMatch[1].trim();
  // Periksa baris saat ini (buang awalan generik seperti "DOI:", "Link:", "Sumber:")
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
  // 1. Rapikan Markdown links [label](url) (termasuk bila AI menulis spasi di dalam URL)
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

  // 2. Tangkap URL mentah (bare URL) ke situs jurnal di luar tanda kurung Markdown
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

interface GeminiContent {
  role: 'user' | 'model';
  parts: { text: string }[];
}

async function callGeminiRaw(
  contents: GeminiContent[],
  systemInstruction: string,
  options?: { temperature?: number; maxOutputTokens?: number; responseMimeType?: string }
): Promise<string> {
  const payload: Record<string, unknown> = {
    systemInstruction: {
      parts: [{ text: systemInstruction }],
    },
    contents,
    generationConfig: {
      temperature: options?.temperature ?? 0.78,
      topP: 0.92,
      maxOutputTokens: options?.maxOutputTokens ?? 2048,
      ...(options?.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
    },
  };

  let lastError = 'Gagal terhubung ke layanan Gemini API.';
  const modelsToTry = cachedWorkingModel
    ? [cachedWorkingModel, ...MODEL_PRIORITY.filter((m) => m !== cachedWorkingModel)]
    : MODEL_PRIORITY;

  for (const model of modelsToTry) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 18000);
    try {
      const response = await fetch(buildEndpoint(model), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      window.clearTimeout(timeoutId);

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        lastError = `HTTP ${response.status}: ${errText.slice(0, 200)}`;
        if (cachedWorkingModel === model) cachedWorkingModel = null;
        // Jika model 404/400/403/429/503, coba model berikutnya dalam daftar
        if ([400, 403, 404, 429, 500, 503].includes(response.status)) {
          continue;
        }
        throw new Error(lastError);
      }

      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts;
      if (Array.isArray(parts) && parts.length > 0) {
        const combined = parts
          .filter((p: { thought?: boolean }) => !p?.thought)
          .map((p: { text?: string }) => (typeof p?.text === 'string' ? p.text : ''))
          .join('')
          .trim();
        if (combined) {
          cachedWorkingModel = model;
          return combined;
        }
      }

      const blockReason = data?.promptFeedback?.blockReason;
      if (blockReason) {
        return 'Maaf, pertanyaan ini tidak dapat saya proses sepenuhnya karena filter keamanan. Coba sampaikan dengan kalimat lain ya, saya siap membantu semampuku.';
      }
      lastError = 'Respons AI kosong.';
    } catch (err) {
      window.clearTimeout(timeoutId);
      if (cachedWorkingModel === model) cachedWorkingModel = null;
      lastError =
        err instanceof Error
          ? err.name === 'AbortError'
            ? 'Waktu tunggu respons habis, mencoba jalur lain...'
            : err.message
          : String(err);
    }
  }

  throw new Error(lastError);
}

export async function sendChatToOasenAI(history: ChatMessage[], newUserText: string): Promise<string> {
  // Ambil maksimal 16 pesan terakhir (lewati error & welcome pesan model pertama agar urutan diawali role 'user')
  const validHistory = history
    .filter((m) => !m.isError && m.id !== 'welcome-oasen')
    .slice(-16);

  const contents: GeminiContent[] = validHistory.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));

  contents.push({
    role: 'user',
    parts: [{ text: newUserText }],
  });

  // Pastikan pesan pertama selalu role 'user' (syarat ketat API Gemini/Vertex)
  while (contents.length > 1 && contents[0].role !== 'user') {
    contents.shift();
  }

  const rawReply = await callGeminiRaw(contents, OASEN_CHAT_SYSTEM_INSTRUCTION, {
    temperature: 0.8,
    maxOutputTokens: 2048,
  });

  return sanitizeAiJournalLinks(rawReply);
}

const ENRICH_SYSTEM_INSTRUCTION = `Kamu adalah editor medis & akademisi kesehatan senior di Health OASEN Library.
Tugasmu adalah melengkapi usulan topik dari kontributor publik menjadi draf artikel ensiklopedia kesehatan yang sangat rapi, akurat secara ilmiah, menggunakan Bahasa Indonesia baku yang komunikatif, serta memuat sitasi jurnal ilmiah / pedoman resmi (WHO, Kemenkes RI, PubMed, CDC, IDAI, AHA, ADA, HL7.org, dll) yang nyata dan relevan.

PENTING: Kembalikan HANYA JSON murni yang valid (tanpa teks pembuka/penutup) dengan struktur persis berikut:
{
  "subtitle": "Subjudul singkat 5-12 kata",
  "summary": "Ringkasan padat 1-2 kalimat untuk kartu flashcard",
  "definition": "Paragraf pengertian menyeluruh & konteks klinis/ilmiah (3-5 kalimat)",
  "classifications": [
    { "label": "Nama kategori/stadium/indikator", "range": "Batas angka/rentang/nilai", "note": "Penjelasan singkat" }
  ],
  "causes": ["Faktor penyebab 1", "Faktor penyebab 2", "Faktor penyebab 3", "Faktor penyebab 4"],
  "causalFlow": ["Langkah 1 sebab-akibat", "Langkah 2", "Langkah 3", "Langkah 4"],
  "prevention": ["Langkah pencegahan 1", "Langkah pencegahan 2", "Langkah pencegahan 3", "Langkah pencegahan 4"],
  "treatment": ["Langkah penanganan/pengobatan umum 1", "Langkah 2", "Langkah 3"],
  "doctorNote": "Catatan penting konsultasi dokter & tanda bahaya (2-3 kalimat)",
  "references": [
    {
      "authors": "Nama Penulis / Instansi Resmi",
      "year": "2023",
      "title": "Judul lengkap jurnal atau dokumen pedoman",
      "source": "Nama jurnal, volume, halaman atau penerbit",
      "doiOrUrl": "DOI: ... atau domain resmi",
      "url": "https://..."
    }
  ]
}
Berikan minimal 3-4 item pada classifications dan tepat 3 sitasi kredibel pada references.
PENTING ANTI-LINK MATI: DILARANG mengarang DOI atau URL langsung ke situs jurnal! Untuk field "url", WAJIB gunakan tautan pencarian otomatis PubMed (https://pubmed.ncbi.nlm.nih.gov/?term=Judul+Lengkap+Jurnal) atau Google Scholar (https://scholar.google.com/scholar?q=Judul+Lengkap+Jurnal). Jangan gunakan tanda dolar LaTeX ($...$); tulis simbol kimia dengan Unicode rapi (O₂, CO₂, H₂O, ≥, ≤).`;

export async function enrichSubmissionWithAI(params: {
  title: string;
  category: CategoryCode;
  description: string;
}): Promise<{ draft: EnrichedDraft; usedFallback: boolean }> {
  const catInfo = CATEGORY_MAP[params.category];
  const prompt = `Lengkapi usulan materi berikut menjadi artikel ensiklopedia Health OASEN Library:
- Judul Topik: ${params.title}
- Bidang/Kategori: ${catInfo.fullChip}
- Penjelasan & Maksud Pengirim:
"""
${params.description}
"""`;

  try {
    const raw = await callGeminiRaw(
      [{ role: 'user', parts: [{ text: prompt }] }],
      ENRICH_SYSTEM_INSTRUCTION,
      {
        temperature: 0.35,
        maxOutputTokens: 3072,
        responseMimeType: 'application/json',
      }
    );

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

  // Fallback terstruktur jika API offline/error agar admin tetap bisa bekerja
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
