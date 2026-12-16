import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Sparkles, X } from 'lucide-react';
import { CategoryCode, Flashcard } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import {
  EducatorInfographicScene,
  EducatorVariant,
} from './illustrations/EducatorCharacter';
import { renderClinicalOrganScene } from './illustrations/OrganScenesClinical';
import { renderWellnessOrSystemScene } from './illustrations/OrganScenesWellness';

interface MedicalIllustrationProps {
  card: Flashcard;
}

interface SceneMeta {
  variant: EducatorVariant;
  speech: string;
  boardTitle: string;
  boardSubtitle: string;
  caption: string;
  organTag: string;
}

function getSceneMeta(card: Flashcard): SceneMeta {
  const code = card.code.toUpperCase();
  const map: Record<string, SceneMeta> = {
    'MED-01': {
      variant: 'nurse-hijab',
      speech: 'Yuk kenali batas tensi!',
      boardTitle: 'Jantung, Arteri & Tekanan Darah',
      boardSubtitle: 'Mengapa tekanan darah tinggi membuat jantung bekerja lebih keras?',
      caption:
        'Saat dinding pembuluh darah arteri menebal dan menyempit, aliran darah terdorong lebih kuat. Jantung pun harus memompa ekstra. Membatasi garam (<1 sdt/hari) dan rutin cek tensi membantu melindungi jantung serta otak.',
      organTag: 'Jantung & Pembuluh Darah',
    },
    'MED-02': {
      variant: 'doctor-male',
      speech: 'Pahami peran insulin ya!',
      boardTitle: 'Pankreas, Insulin & Gula Darah',
      boardSubtitle: 'Perbandingan sel normal dengan kondisi resistensi insulin (DMT2)',
      caption:
        'Bayangkan insulin dari pankreas seperti kunci yang membuka pintu sel agar gula darah masuk menjadi energi. Pada resistensi insulin, pintu sel sulit terbuka sehingga gula menumpuk di aliran darah.',
      organTag: 'Pankreas & Sel Tubuh',
    },
    'MED-03': {
      variant: 'doctor-female',
      speech: 'Jaga kadar Hb & zat besi!',
      boardTitle: 'Sel Darah Merah & Zat Besi',
      boardSubtitle: 'Mengapa anemia membuat tubuh mudah lelah, pucat, dan sulit fokus?',
      caption:
        'Sel darah merah sehat berukuran padat dan kaya hemoglobin untuk membawa oksigen ke seluruh tubuh. Saat cadangan zat besi (Fe²⁺) kurang, sel menjadi lebih kecil dan pucat. Vitamin C membantu tubuh menyerap zat besi lebih baik.',
      organTag: 'Eritrosit (Sel Darah Merah)',
    },
    'MED-04': {
      variant: 'doctor-male',
      speech: 'Kenali beda GERD & maag!',
      boardTitle: 'Kerongkongan & Lambung (GERD vs Maag)',
      boardSubtitle: 'Perbedaan lokasi keluhan refluks asam dengan radang dinding lambung',
      caption:
        'Pada GERD, katup antara kerongkongan dan lambung (LES) melemah sehingga asam naik ke dada dan terasa panas. Pada gastritis (maag), peradangan terjadi langsung di dinding dalam lambung dan terasa perih di ulu hati.',
      organTag: 'Esofagus & Lambung',
    },
    'GIZ-01': {
      variant: 'nutritionist',
      speech: 'Surplus sehat + otot ya!',
      boardTitle: 'Strategi Surplus Kalori & Massa Otot',
      boardSubtitle: 'Menaikkan berat badan secara sehat tanpa menumpuk lemak berlebih',
      caption:
        'Menambah berat badan sehat dilakukan dengan makan sekitar 300–500 kkal di atas kebutuhan harian (TDEE), mencukupi protein, serta rutin latihan beban agar kenaikan berat badan terarah membentuk otot.',
      organTag: 'Metabolisme & Otot',
    },
    'GIZ-02': {
      variant: 'nutritionist',
      speech: 'Optimalkan masa tumbuh!',
      boardTitle: 'Tulang & Lempeng Pertumbuhan',
      boardSubtitle: 'Bagaimana tulang memanjang selama lempeng epifisis masih terbuka',
      caption:
        'Pertumbuhan tinggi badan terjadi di ujung tulang panjang yang disebut lempeng epifisis. Protein hewani, kalsium, vitamin D matahari pagi, olahraga lompat, dan tidur cukup membantu memaksimalkan potensi genetik.',
      organTag: 'Tulang Panjang (Femur)',
    },
    'GIZ-03': {
      variant: 'nurse-hijab',
      speech: 'Cek isi piring harianmu!',
      boardTitle: 'Panduan Visual "Isi Piringku" & Hidrasi',
      boardSubtitle: 'Proporsi sekali makan seimbang beserta batas gula, garam, dan lemak',
      caption:
        'Isi setengah piring dengan sayur dan buah, lalu setengah lainnya dengan makanan pokok dan lauk berprotein. Lengkapi dengan 8–10 gelas air putih sehari serta patuhi batas G4-G1-L5.',
      organTag: 'Nutrisi & Hidrasi Harian',
    },
    'KIA-01': {
      variant: 'nurse-hijab',
      speech: 'Dukung 1.000 HPK si kecil',
      boardTitle: 'ASI Eksklusif 6 Bulan & Tangga MPASI',
      boardSubtitle: 'Tahapan tekstur, frekuensi, dan porsi makan bayi 0–23 bulan',
      caption:
        'Selama 0–6 bulan pertama, ASI saja sudah memenuhi 100% kebutuhan gizi dan cairan bayi. Memasuki usia tepat 6 bulan, mulai MPASI bertahap kaya protein hewani dan lemak sehat untuk mencegah stunting.',
      organTag: 'Ibu & Tumbuh Kembang Bayi',
    },
    'KIA-02': {
      variant: 'doctor-female',
      speech: 'Catat siklus haidmu yuk!',
      boardTitle: 'Rahim, Ovarium & Siklus Menstruasi',
      boardSubtitle: 'Mengenal penyebab kram haid dan batas normal siklus remaja',
      caption:
        'Menjelang haid, penurunan hormon progesteron memicu zat prostaglandin yang membuat otot rahim berkontraksi untuk meluruhkan dindingnya. Kompres hangat dan gerak ringan dapat membantu meredakan kram.',
      organTag: 'Rahim & Ovarium',
    },
    'PSI-01': {
      variant: 'doctor-female',
      speech: 'Tenangkan pikiran & tidur',
      boardTitle: 'Otak, Stres & Ritme Tidur Harian',
      boardSubtitle: 'Hubungan amigdala, hormon kortisol, dan hormon tidur melatonin',
      caption:
        'Saat stres, bagian otak bernama amigdala menyalakan alarm tubuh dan menaikkan kortisol. Jika tetap tinggi di malam hari, melatonin (hormon kantuk) terhambat. Rutinitas tidur tenang dan napas 4-7-8 membantu memulihkannya.',
      organTag: 'Otak & Sistem Saraf',
    },
    'KLINIK-01': {
      variant: 'nurse-hijab',
      speech: 'Rawat skin barrier lembut',
      boardTitle: 'Lapisan Kulit & Folikel Jerawat',
      boardSubtitle: 'Menjaga pelindung kulit (skin barrier) sambil merawat jerawat',
      caption:
        'Skin barrier sehat tersusun rapat bagai bata dan semen pada pH 4,5–5,5. Jerawat muncul saat pori tersumbat minyak (sebum), sel kulit mati, dan bakteri. Hindari memencet jerawat agar tidak merusak pelindung kulit.',
      organTag: 'Kulit & Folikel Rambut',
    },
    'KLINIK-02': {
      variant: 'doctor-male',
      speech: 'Ingat aturan 20-20-20 ya!',
      boardTitle: 'Anatomi Mata Normal vs. Miopia',
      boardSubtitle: 'Mengapa benda jauh terlihat buram dan cara menjaga mata digital',
      caption:
        'Pada mata normal, cahaya jatuh tepat di retina. Pada miopia (rabun jauh), bola mata sedikit memanjang sehingga titik fokus jatuh di depan retina. Biasakan aturan 20-20-20 dan bermain/beraktivitas di luar ruangan.',
      organTag: 'Bola Mata & Retina',
    },
    'KLINIK-03': {
      variant: 'doctor-male',
      speech: 'Yuk jaga postur dudukmu!',
      boardTitle: 'Tulang Belakang & Ergonomi Duduk',
      boardSubtitle: 'Dampak posisi duduk membungkuk pada bantalan (diskus) pinggang',
      caption:
        'Duduk membungkuk lama menggandakan tekanan pada bantalan antar-ruas tulang belakang bawah. Gunakan penopang pinggang, atur lutut sekitar 90°, dan sempatkan berdiri atau meregangkan badan tiap 45–60 menit.',
      organTag: 'Tulang Belakang Lumbal',
    },
    'P3K-01': {
      variant: 'nurse-hijab',
      speech: '20 menit air mengalir!',
      boardTitle: 'P3K Cepat: Luka Bakar & Tersedak',
      boardSubtitle: 'Langkah pertolongan pertama berbasis bukti untuk rumah tangga',
      caption:
        'Dinginkan luka bakar ringan dengan air mengalir suhu ruang selama 20 menit—hindari pasta gigi, mentega, atau es batu. Untuk korban tersedak berat yang tidak bisa bersuara, lakukan 5 tepukan punggung bergantian dengan 5 hentakan.',
      organTag: 'Pertolongan Pertama',
    },
    'WHO-01': {
      variant: 'doctor-male',
      speech: 'Bahasa data medis global!',
      boardTitle: 'ICD-11 & Determinan Sosial Kesehatan',
      boardSubtitle: 'Standar kode penyakit WHO dan pengaruh faktor lingkungan hidup',
      caption:
        'ICD-11 membantu dokter dan negara mencatat penyakit dengan kode seragam yang sama di seluruh dunia. Selain layanan medis, 30–55% kesehatan seseorang turut dipengaruhi faktor sosial seperti pendidikan, lingkungan, dan ekonomi.',
      organTag: 'Kesehatan Global WHO',
    },
    'WHO-02': {
      variant: 'doctor-female',
      speech: 'Digital sehat & inklusif!',
      boardTitle: 'Strategi Global Kesehatan Digital WHO',
      boardSubtitle: 'Empat pilar transformasi layanan kesehatan yang berpusat pada manusia',
      caption:
        'WHO mendorong agar aplikasi kesehatan, rekam medis elektronik, telemedisin, dan AI saling terhubung secara aman, menghormati privasi pasien, dan mudah dijangkau semua lapisan masyarakat.',
      organTag: 'Ekosistem Kesehatan Digital',
    },
    'INF-01': {
      variant: 'doctor-male',
      speech: 'Alur data klinis terpadu!',
      boardTitle: 'Arsitektur Clinical Data Lakehouse',
      boardSubtitle: 'Perjalanan data rumah sakit dari mentah (Bronze) hingga siap riset (Gold)',
      caption:
        'Rumah sakit menyatukan data SIMRS, laboratorium, radiologi, dan ICU ke dalam lapisan Bronze (mentah), Silver (dibersihkan & distandarkan ke FHIR/OMOP), lalu Gold (siap untuk dasbor mutu dan penelitian).',
      organTag: 'Arsitektur Data Klinis',
    },
    'INF-02': {
      variant: 'doctor-female',
      speech: 'Standar API medis modern!',
      boardTitle: 'Interoperabilitas HL7 FHIR R4',
      boardSubtitle: 'Bagaimana SIMRS & SATUSEHAT bertukar data medis dengan aman',
      caption:
        'HL7 FHIR memecah data rekam medis menjadi blok modular kecil bernama Resource (seperti Patient, Observation, Condition) yang dikirim cepat lewat REST API berformat JSON dengan keamanan OAuth 2.0.',
      organTag: 'Interoperabilitas HL7 FHIR',
    },
  };

  if (map[code]) return map[code];

  const cat = CATEGORY_MAP[card.category];
  const fallbackVariant: Record<CategoryCode, EducatorVariant> = {
    MED: 'doctor-male',
    GIZ: 'nutritionist',
    KIA: 'nurse-hijab',
    PSI: 'doctor-female',
    KLINIK: 'nurse-hijab',
    P3K: 'nurse-hijab',
    WHO: 'doctor-male',
    INF: 'doctor-female',
  };
  const shortTitle = card.title.length > 44 ? `${card.title.slice(0, 42)}…` : card.title;
  return {
    variant: fallbackVariant[card.category],
    speech: 'Yuk pahami intinya dulu!',
    boardTitle: shortTitle,
    boardSubtitle: `Papan ringkasan visual — ${cat.label}`,
    caption: card.summary,
    organTag: cat.shortLabel,
  };
}

export const MedicalIllustration: React.FC<MedicalIllustrationProps> = ({ card }) => {
  const [zoomOpen, setZoomOpen] = useState(false);
  const code = card.code.toUpperCase();
  const meta = getSceneMeta(card);

  const boardContent = renderClinicalOrganScene(code) ?? renderWellnessOrSystemScene(card);

  const sceneElement = (
    <EducatorInfographicScene
      variant={meta.variant}
      speechText={meta.speech}
      boardBadge={card.code}
      boardTitle={meta.boardTitle}
      boardSubtitle={meta.boardSubtitle}
    >
      {boardContent}
    </EducatorInfographicScene>
  );

  return (
    <>
      <figure className="glass-panel-strong rounded-[26px] p-4 sm:p-6 space-y-3.5 border border-teal-800/14">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold uppercase tracking-wider text-teal-700">
                <Sparkles className="w-3 h-3 text-teal-600" />
                Ilustrasi Edukator &amp; Infografis Medis
              </span>
              <span className="px-2 py-0.5 rounded-full bg-teal-700/10 text-teal-800 text-[10.5px] font-bold">
                {meta.organTag}
              </span>
            </div>
            <h2 className="text-[16px] sm:text-[18px] font-extrabold text-[#0b3e37] mt-0.5 leading-snug">
              {meta.boardTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-teal-50 border border-teal-700/20 text-[#0e4f45] text-[11.5px] font-bold shadow-xs transition cursor-pointer shrink-0"
            title="Perbesar papan infografis"
          >
            <Maximize2 className="w-3.5 h-3.5 text-teal-700" />
            <span>Perbesar</span>
          </button>
        </div>

        {/* Kanvas Ilustrasi Vektor SVG */}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Perbesar ilustrasi ${meta.boardTitle}`}
          className="w-full block text-left rounded-[22px] overflow-hidden border border-teal-800/14 shadow-[0_12px_28px_-16px_rgba(10,74,66,0.3)] hover:shadow-[0_16px_34px_-16px_rgba(10,74,66,0.42)] transition cursor-zoom-in focus:outline-none focus:ring-4 focus:ring-teal-500/20"
        >
          {sceneElement}
        </button>

        {/* Penjelasan ramah orang awam */}
        <figcaption className="rounded-2xl bg-[#f1faf6] border border-teal-800/10 px-4 py-3 text-[12.5px] sm:text-[13px] text-[#215147] leading-relaxed">
          <strong className="text-[#0b433b]">Penjelasan Singkat:</strong> {meta.caption}
        </figcaption>
      </figure>

      {/* Modal Lightbox Perbesar Ilustrasi (nyaman di layar HP) */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-[#06221e]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau besar ${meta.boardTitle}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-[26px] bg-white p-3.5 sm:p-5 shadow-2xl space-y-3 max-h-[92vh] overflow-y-auto oasen-scroll"
            >
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] font-bold text-teal-700">
                    [{card.code}] • {meta.organTag}
                  </span>
                  <h3 className="text-[15.5px] sm:text-[17px] font-extrabold text-[#0b3e37] truncate">
                    {meta.boardTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Tutup pratinjau"
                  className="p-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 transition cursor-pointer shrink-0"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
              <div className="overflow-x-auto oasen-scroll rounded-[20px]">
                <div className="min-w-[660px]">{sceneElement}</div>
              </div>
              <p className="text-[12.5px] sm:text-[13px] text-[#28584e] leading-relaxed px-1">
                {meta.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
