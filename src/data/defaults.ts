import {
  AboutContent,
  ChatMessage,
  CollaborationRequest,
  EventItem,
  FeedbackItem,
  Submission,
} from '../types';

export const CREATOR_CREDIT =
  '© 2026 Health OASEN Library — Diciptakan & Dikembangkan oleh Muhamad Natsir Ramdani (Program Studi Ilmu Perpustakaan dan Informasi Islam).';

export const DEVELOPER_EMAIL = 'ramdaninatsir6@gmail.com';
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${DEVELOPER_EMAIL}`;
export const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${DEVELOPER_EMAIL}`;

export const MEDICAL_DISCLAIMER =
  'Medical Disclaimer: Informasi ini bersifat edukasi umum dan tidak menggantikan konsultasi, diagnosis, atau penanganan dokter.';

export const EXPERTISE_SUGGESTIONS: string[] = [
  'Ilmu Perpustakaan & Informasi',
  'Kedokteran Umum / Klinis',
  'Keperawatan & Kebidanan',
  'Ilmu Gizi & Dietetika',
  'Farmasi & Farmakologi',
  'Kesehatan Masyarakat',
  'Psikologi & Kesehatan Mental',
  'Informatika Kesehatan / Rekam Medis',
  'Pengembangan Web / UI-UX / IT',
  'Desain Grafis & Komunikasi Kesehatan',
];

export const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  {
    label: 'Naikkan berat badan sehat',
    prompt: 'Bagaimana cara sehat menaikkan berat badan agar lebih berisi otot tanpa menumpuk lemak perut?',
  },
  {
    label: 'Tidur nyenyak saat cemas',
    prompt: 'Beri aku tips praktis agar bisa tidur lebih cepat dan nyenyak saat pikiran sedang cemas malam hari.',
  },
  {
    label: 'Beda GERD & maag biasa',
    prompt: 'Apa perbedaan utama antara GERD dan gastritis (maag biasa), serta makanan apa yang sebaiknya dihindari?',
  },
  {
    label: 'Pahami HL7 FHIR singkat',
    prompt: 'Tolong jelaskan apa itu HL7 FHIR dengan bahasa sederhana dan kenapa penting untuk sistem rumah sakit.',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-oasen',
    role: 'model',
    text: 'Halo, selamat datang di **Health OASEN Library**! Saya **Asisten AI OASEN**, teman ngobrol pintar seputar kesehatan, kebugaran, gizi, keluhan harian, hingga informatika kesehatan modern.\n\nKamu bebas bertanya apa saja dengan santai—mulai dari cara menaikkan berat badan, tips menambah tinggi badan, jadwal tidur sehat, memahami hasil lab, sampai standar HL7 FHIR. Ada yang sedang ingin kamu cari tahu atau obrolkan hari ini?',
    timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
  },
];

export const HEALTH_QUOTES: { quote: string; author: string; tag: string }[] = [
  {
    quote:
      'Literasi kesehatan adalah jembatan paling tenang antara ilmu medis yang rumit dan keputusan kecil yang menyelamatkan hidup setiap hari.',
    author: 'Health OASEN Editorial',
    tag: 'Literasi & Empati',
  },
  {
    quote:
      'Kesehatan bukan sekadar ketiadaan penyakit, melainkan harmoni utuh antara kesejahteraan fisik, mental, sosial, dan pengetahuan yang dapat dipercaya.',
    author: 'Terinspirasi dari Konstitusi WHO',
    tag: 'Kesehatan Holistik',
  },
  {
    quote:
      'Data klinis yang terstandar dan saling terhubung bukan tentang angka semata—melainkan tentang memastikan setiap pasien dirawat lebih cepat, aman, dan tepat.',
    author: 'Prinsip Informatika Kesehatan Modern',
    tag: 'Digital Health & FHIR',
  },
];

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  heroTag: 'Tentang Platform',
  heroTitle: 'Oase Pengetahuan Kesehatan yang Hangat, Terstruktur & Berbasis Bukti',
  intro:
    'Health OASEN Library hadir sebagai ruang literasi kesehatan terbuka yang memadukan ensiklopedia medis klinis populer, pedoman global World Health Organization (WHO), dan standar informatika kesehatan modern seperti ICD-11, Clinical Data Lake, serta HL7 FHIR. Kami percaya setiap orang—baik masyarakat umum, pelajar, mahasiswa kesehatan, maupun praktisi digital—berhak memahami informasi kesehatan dengan bahasa yang jernih, estetik, dan dapat ditelusuri referensi ilmiahnya.',
  vision:
    'Menjadi ekosistem perpustakaan literasi kesehatan digital terpercaya di Indonesia yang menjembatani pengetahuan klinis, kesadaran hidup sehat sehari-hari, dan transformasi informatika kesehatan modern.',
  mission: [
    'Menyajikan ensiklopedia kesehatan yang ringkas namun mendalam, lengkap dengan batas klasifikasi medis, alur sebab-akibat, serta daftar pustaka jurnal ilmiah asli.',
    'Menghadirkan pendampingan percakapan cerdas melalui Asisten AI OASEN yang empatik, luwes, dan mudah dipahami untuk menjawab rasa ingin tahu kesehatan sehari-hari.',
    'Membuka ruang kolaborasi publik agar kontributor dapat mengusulkan topik kesehatan baru melalui kurasi editorial dan pengayaan referensi yang bertanggung jawab.',
    'Memperkenalkan standar kesehatan digital global (WHO, ICD-11, HL7 FHIR) secara ramah bagi generasi pembelajar baru.',
  ],
  editorialNote:
    'Seluruh konten di Health OASEN Library disusun untuk tujuan edukasi dan peningkatan literasi kesehatan, bukan sebagai pengganti diagnosis, resep, atau konsultasi langsung dengan dokter maupun tenaga medis profesional.',
  contactEmail: DEVELOPER_EMAIL,
};

// Dimulai dari kosong tanpa data contoh/dummy bawaan
export const INITIAL_SUBMISSIONS: Submission[] = [];

export const INITIAL_FEEDBACKS: FeedbackItem[] = [];

export const INITIAL_EVENTS: EventItem[] = [];

export const INITIAL_COLLABORATIONS: CollaborationRequest[] = [];
