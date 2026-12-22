import {
  readJsonBody,
  sendJson,
  type VercelReq,
  type VercelRes,
  verifyAdminSession,
} from './_lib/auth.js';

const MODEL_PRIORITY = [
  'gemini-2.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-lite-latest',
];

const CATEGORY_LABELS: Record<string, string> = {
  MED: 'Penyakit Dalam & Metabolik [MED]',
  GIZ: 'Gizi & Diet Klinis [GIZ]',
  KIA: 'Kesehatan Ibu, Anak & Reproduksi [KIA]',
  PSI: 'Kesehatan Mental & Saraf [PSI]',
  KLINIK: 'Kulit, Mata, Gigi & Ortopedi [KLINIK]',
  P3K: 'Kegawatdaruratan & P3K [P3K]',
  WHO: 'Standar Global WHO [WHO]',
  INF: 'Informatika Kesehatan & HL7 FHIR [INF]',
};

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

interface GeminiContent {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface IncomingHistoryItem {
  role?: unknown;
  text?: unknown;
}

interface GeminiProxyBody {
  mode?: unknown;
  history?: unknown;
  newUserText?: unknown;
  title?: unknown;
  category?: unknown;
  description?: unknown;
  content?: unknown;
  sourceHint?: unknown;
}

const CREDIBILITY_SYSTEM_INSTRUCTION = `Kamu adalah evaluator literasi kesehatan berbasis bukti ilmiah (evidence-based medicine) di Health OASEN Library.
Tugasmu adalah mengaudit kredibilitas suatu klaim, berita, pesan berantai, atau informasi kesehatan dari pengguna menggunakan rubrik CRAAP (Currency, Relevance, Authority, Accuracy, Purpose) dan indikator kualitas informasi pasien DISCERN.

PENTING: Kembalikan HANYA JSON murni yang valid (tanpa teks pembuka/penutup) dengan struktur persis berikut:
{
  "overallScore": 75,
  "verdict": "credible" | "caution" | "misleading",
  "verdictLabel": "Kredibel / Terpercaya" | "Perlu Verifikasi Lanjutan" | "Berisiko Misinformasi",
  "summary": "Ringkasan evaluasi objektif 2-3 kalimat dalam Bahasa Indonesia yang jelas dan empatik.",
  "craap": [
    { "key": "currency", "label": "Currency (Kebaruan)", "score": 15, "reason": "Penjelasan singkat berbasis teks yang diuji" },
    { "key": "relevance", "label": "Relevance (Relevansi)", "score": 16, "reason": "Penjelasan singkat" },
    { "key": "authority", "label": "Authority (Otoritas Sumber)", "score": 14, "reason": "Penjelasan singkat" },
    { "key": "accuracy", "label": "Accuracy (Akurasi Ilmiah)", "score": 15, "reason": "Penjelasan singkat dibanding konsensus medis/WHO/Kemenkes" },
    { "key": "purpose", "label": "Purpose (Tujuan & Bias)", "score": 15, "reason": "Penjelasan singkat apakah edukatif, promosi, atau sensasional" }
  ],
  "discern": [
    { "question": "Apakah tujuan informasi disampaikan dengan jelas dan objektif?", "status": "yes" | "partial" | "no", "note": "Alasan singkat" },
    { "question": "Apakah sumber bukti/referensi ilmiah disebutkan secara jelas?", "status": "yes" | "partial" | "no", "note": "Alasan singkat" },
    { "question": "Apakah manfaat dan risiko dijelaskan secara seimbang tanpa klaim berlebihan?", "status": "yes" | "partial" | "no", "note": "Alasan singkat" },
    { "question": "Apakah terdapat area ketidakpastian ilmiah atau batasan kondisi yang dijelaskan?", "status": "yes" | "partial" | "no", "note": "Alasan singkat" },
    { "question": "Apakah informasi mendorong diskusi atau konsultasi dengan tenaga medis profesional?", "status": "yes" | "partial" | "no", "note": "Alasan singkat" }
  ],
  "redFlags": ["Tanda bahaya/indikasi misinformasi jika ada; kosongkan array [] jika tidak ada"],
  "verificationQueries": ["Kata kunci pencarian ilmiah bahasa Inggris/Indonesia 1", "Kata kunci pencarian 2"],
  "recommendation": "Saran tindak lanjut praktis bagi pembaca (1-2 kalimat)."
}

Aturan Penilaian:
- Setiap skor CRAAP bernilai integer 0 hingga 20, dan "overallScore" adalah jumlah total kelimanya (0-100).
- Jika klaim berupa mitos/hoaks medis atau promosi obat/suplemen "menyembuhkan semua penyakit", turunkan skor Accuracy, Authority, dan Purpose secara tegas, beri verdict "misleading", dan tuliskan redFlags yang spesifik.
- Jika klaim benar secara ilmiah namun tanpa sumber/tahun jelas (misal potongan pesan singkat), beri skor moderat dan verdict "caution" agar pengguna tahu perlu mengecek sumber primer.
- DILARANG mengarang URL langsung ke jurnal atau DOI tertentu! Untuk "verificationQueries", berikan 2-3 frasa kata kunci pencarian yang bersih untuk dicari di PubMed/Google Scholar.
- Jangan gunakan tanda dolar LaTeX ($...$); gunakan Unicode rapi (O₂, CO₂, ≥, ≤).`;

let cachedWorkingModel: string | null = null;

function buildEndpoint(model: string, apiKey: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

async function callGeminiServer(
  apiKey: string,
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

  let lastStatus = 502;
  const modelsToTry = cachedWorkingModel
    ? [cachedWorkingModel, ...MODEL_PRIORITY.filter((m) => m !== cachedWorkingModel)]
    : MODEL_PRIORITY;

  for (const model of modelsToTry) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(buildEndpoint(model, apiKey), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        lastStatus = response.status;
        // Jangan reset cachedWorkingModel hanya karena rate-limit sementara (429)
        if (response.status !== 429 && cachedWorkingModel === model) {
          cachedWorkingModel = null;
        }
        if ([400, 403, 404, 429, 500, 503].includes(response.status)) {
          continue;
        }
        break;
      }

      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { thought?: boolean; text?: string }[] } }[];
        promptFeedback?: { blockReason?: string };
      };

      const parts = data?.candidates?.[0]?.content?.parts;
      if (Array.isArray(parts) && parts.length > 0) {
        const combined = parts
          .filter((p) => !p?.thought)
          .map((p) => (typeof p?.text === 'string' ? p.text : ''))
          .join('')
          .trim();
        if (combined) {
          cachedWorkingModel = model;
          return combined;
        }
      }

      if (data?.promptFeedback?.blockReason) {
        return 'Maaf, pertanyaan ini tidak dapat saya proses sepenuhnya karena filter keamanan. Coba sampaikan dengan kalimat lain ya, saya siap membantu semampuku.';
      }
    } catch {
      clearTimeout(timeoutId);
      if (cachedWorkingModel === model) cachedWorkingModel = null;
    }
  }

  throw new Error(`GEMINI_UPSTREAM_${lastStatus}`);
}

export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  if ((req.method ?? '').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Metode HTTP tidak diizinkan.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(res, 500, {
      error: 'Layanan AI belum dikonfigurasi di server (GEMINI_API_KEY belum tersedia).',
    });
    return;
  }

  const body = await readJsonBody<GeminiProxyBody>(req);
  const mode = body?.mode;

  if (mode === 'chat') {
    const newUserText = typeof body?.newUserText === 'string' ? body.newUserText.trim() : '';
    if (!newUserText || newUserText.length > 4000) {
      sendJson(res, 400, { error: 'Pertanyaan harus berisi 1 hingga 4.000 karakter.' });
      return;
    }

    const rawHistory = Array.isArray(body?.history)
      ? (body.history as IncomingHistoryItem[]).slice(-16)
      : [];

    const contents: GeminiContent[] = [];
    for (const item of rawHistory) {
      if ((item?.role === 'user' || item?.role === 'model') && typeof item?.text === 'string') {
        const text = item.text.trim();
        if (text) {
          contents.push({
            role: item.role,
            parts: [{ text: text.slice(0, 6000) }],
          });
        }
      }
    }

    contents.push({
      role: 'user',
      parts: [{ text: newUserText }],
    });

    while (contents.length > 1 && contents[0].role !== 'user') {
      contents.shift();
    }

    try {
      const text = await callGeminiServer(apiKey, contents, OASEN_CHAT_SYSTEM_INSTRUCTION, {
        temperature: 0.8,
        maxOutputTokens: 2048,
      });
      sendJson(res, 200, { text });
    } catch (err) {
      console.error('Gemini chat proxy error:', err instanceof Error ? err.message : err);
      sendJson(res, 502, {
        error: 'Layanan AI sedang sibuk atau tidak dapat dijangkau. Silakan coba beberapa saat lagi.',
      });
    }
    return;
  }

  if (mode === 'enrich') {
    // Endpoint pengayaan kurasi AI dikunci khusus Admin terautentikasi
    if (!verifyAdminSession(req)) {
      sendJson(res, 401, {
        error: 'Sesi Admin tidak valid atau telah berakhir. Silakan login ulang.',
      });
      return;
    }

    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    const category = typeof body?.category === 'string' ? body.category.trim().toUpperCase() : '';
    const description = typeof body?.description === 'string' ? body.description.trim() : '';

    if (!title || !description || !CATEGORY_LABELS[category]) {
      sendJson(res, 400, { error: 'Data usulan materi tidak lengkap atau kategori tidak valid.' });
      return;
    }

    const prompt = `Lengkapi usulan materi berikut menjadi artikel ensiklopedia Health OASEN Library:
- Judul Topik: ${title.slice(0, 200)}
- Bidang/Kategori: ${CATEGORY_LABELS[category]}
- Penjelasan & Maksud Pengirim:
"""
${description.slice(0, 4000)}
"""`;

    try {
      const text = await callGeminiServer(
        apiKey,
        [{ role: 'user', parts: [{ text: prompt }] }],
        ENRICH_SYSTEM_INSTRUCTION,
        {
          temperature: 0.35,
          maxOutputTokens: 3072,
          responseMimeType: 'application/json',
        }
      );
      sendJson(res, 200, { text });
    } catch (err) {
      console.error('Gemini enrich proxy error:', err instanceof Error ? err.message : err);
      sendJson(res, 502, {
        error: 'Gagal menghubungi layanan AI untuk pengayaan materi.',
      });
    }
    return;
  }

  if (mode === 'credibility') {
    const content = typeof body?.content === 'string' ? body.content.trim() : '';
    const sourceHint = typeof body?.sourceHint === 'string' ? body.sourceHint.trim() : '';

    if (content.length < 15 || content.length > 4000) {
      sendJson(res, 400, {
        error: 'Teks informasi kesehatan harus berisi 15 hingga 4.000 karakter.',
      });
      return;
    }

    const prompt = `Audit kredibilitas informasi kesehatan berikut berdasarkan rubrik CRAAP dan DISCERN:
- Petunjuk Sumber / Platform (opsional dari pengguna): ${sourceHint ? sourceHint.slice(0, 200) : '(Tidak disebutkan)'}
- Teks / Klaim / Kutipan Berita yang Diuji:
"""
${content}
"""`;

    try {
      const text = await callGeminiServer(
        apiKey,
        [{ role: 'user', parts: [{ text: prompt }] }],
        CREDIBILITY_SYSTEM_INSTRUCTION,
        {
          temperature: 0.25,
          maxOutputTokens: 2400,
          responseMimeType: 'application/json',
        }
      );
      sendJson(res, 200, { text });
    } catch (err) {
      console.error('Gemini credibility proxy error:', err instanceof Error ? err.message : err);
      sendJson(res, 502, {
        error: 'Gagal menghubungi layanan AI untuk mengaudit informasi. Silakan coba beberapa saat lagi.',
      });
    }
    return;
  }

  sendJson(res, 400, { error: 'Mode permintaan tidak valid. Gunakan "chat", "enrich", atau "credibility".' });
}
