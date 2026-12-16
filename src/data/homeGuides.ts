export interface KeyFact {
  label: string;
  value: string;
}

export interface WhoDiseaseGuide {
  id: string;
  emoji: string;
  title: string;
  shortSubtitle: string;
  focusTag: string;
  summary: string;
  keyFacts: KeyFact[];
  recommendations: string[];
  avoidList: string[];
  warningSigns: string;
  sourceLabel: string;
  aiPrompt: string;
}

export interface DailyComplaintGuide {
  id: string;
  emoji: string;
  title: string;
  shortSubtitle: string;
  summary: string;
  quickTips: string[];
  avoidList: string[];
  whenToSeeDoctor: string;
  sourceLabel: string;
  aiPrompt: string;
}

export const WHO_MAJOR_DISEASES: WhoDiseaseGuide[] = [
  {
    id: 'hipertensi-jantung',
    emoji: '❤️',
    title: 'Hipertensi & Jantung',
    shortSubtitle: 'Gejala darah tinggi, faktor risiko & batas garam harian',
    focusTag: 'Kardiovaskular • WHO',
    summary:
      'Hipertensi (tekanan darah ≥140/90 mmHg) sering tidak bergejala (silent killer). Jika muncul, keluhan dapat berupa sakit kepala pagi hari, tengkuk terasa tegang, pusing, mudah lelah, atau jantung berdebar. Faktor risiko utamanya meliputi konsumsi garam berlebih, obesitas, kurang gerak, merokok, stres kronis, dan riwayat keluarga.',
    keyFacts: [
      { label: 'Tekanan Optimal', value: '< 120/80 mmHg' },
      { label: 'Ambang Hipertensi', value: '≥ 140/90 mmHg' },
      { label: 'Batas Garam Harian', value: '< 5 g (~1 sdt)' },
    ],
    recommendations: [
      'Batasi asupan garam dapur kurang dari 5 gram/hari (setara ±2.000 mg natrium atau ~1 sendok teh per hari).',
      'Perbanyak sayur, buah kaya kalium (pisang, bayam, alpukat), biji-bijian utuh, dan ikan (pola makan DASH).',
      'Lakukan aktivitas fisik aerobik sedang minimal 150 menit per minggu (misal jalan cepat 30 menit, 5 hari/minggu).',
      'Cek tekanan darah secara berkala dalam kondisi rileks serta jaga berat badan dan kualitas tidur (7–9 jam).',
      'Minum obat antihipertensi secara teratur bila sudah diresepkan dokter, meskipun tidak merasa ada keluhan.',
    ],
    avoidList: [
      'Makanan tinggi natrium: mie instan berkuah penuh, makanan kaleng, daging olahan, keripik asin, dan kecap/saus berlebih.',
      'Merokok, vape bernikotin, dan konsumsi alkohol yang mempercepat kekakuan pembuluh darah.',
      'Menghentikan atau mengubah dosis obat darah tinggi secara mendadak tanpa arahan dokter.',
      'Kebiasaan duduk terlalu lama dan membiarkan stres berlarut tanpa relaksasi.',
    ],
    warningSigns:
      'Segera ke IGD jika tekanan darah ≥180/120 mmHg disertai nyeri dada, sesak napas, sakit kepala hebat, pandangan kabur, bicara pelo, atau kelemahan separuh tubuh.',
    sourceLabel: 'WHO (2021) & Kemenkes RI',
    aiPrompt:
      'Tolong jelaskan lebih lanjut tentang hipertensi dan kesehatan jantung, mulai dari cara membaca hasil tensi, contoh menu rendah garam sehari-hari, hingga tips menjaga tekanan darah tetap stabil.',
  },
  {
    id: 'diabetes-gula-darah',
    emoji: '🩸',
    title: 'Diabetes (Gula Darah)',
    shortSubtitle: 'Tanda awal, kadar gula normal & batas gula harian',
    focusTag: 'Metabolik • WHO',
    summary:
      'Tanda awal diabetes melitus tipe 2 meliputi sering haus (polidipsia), sering buang air kecil terutama malam hari (poliuria), cepat lapar (polifagia), mudah lelah, luka lambat sembuh, dan kesemutan di tangan/kaki. Mengenali kadar gula normal sejak dini membantu mencegah komplikasi pada jantung, ginjal, mata, dan saraf.',
    keyFacts: [
      { label: 'Gula Darah Puasa Normal', value: '< 100 mg/dL' },
      { label: 'Ambang Diabetes (GDP)', value: '≥ 126 mg/dL' },
      { label: 'Batas Gula Harian', value: '≤ 50 g (4 sdm)' },
    ],
    recommendations: [
      'Batasi gula tambahan maksimal 50 g/hari (4 sdm, anjuran Kemenkes); WHO menyarankan ideal di bawah 25 g/hari (6 sdt).',
      'Pilih karbohidrat kompleks tinggi serat (nasi merah/campur, oat, ubi, kacang-kacangan) dan terapkan porsi Isi Piringku.',
      'Kombinasikan olahraga aerobik (150 menit/minggu) dan latihan otot 2–3×/minggu agar sel lebih peka terhadap insulin.',
      'Biasakan membaca label Informasi Nilai Gizi pada kemasan minuman/camilan untuk memantau total gula per sajian.',
      'Lakukan skrining gula darah puasa atau HbA1c (normal <5,7%) secara berkala, terutama bila ada riwayat keluarga.',
    ],
    avoidList: [
      'Minuman berpemanis kemasan: teh manis botol, boba, soda, kopi susu tinggi sirup, dan jus buah bergula tambahan.',
      'Pola makan tinggi tepung rafinasi, kue manis, dan gorengan berlebih yang memicu lonjakan gula darah cepat.',
      'Melewatkan makan lalu makan dalam porsi sangat besar sekaligus menjelang tidur.',
      'Mengonsumsi obat/herbal penurun gula dosis tinggi tanpa pemantauan dokter karena berisiko hipoglikemia (<70 mg/dL).',
    ],
    warningSigns:
      'Segera periksa medis bila muncul luka kaki yang bernanah/menghitam, penglihatan buram mendadak, atau tanda gula drop (gemetar, keringat dingin, lemas ekstrem, bingung).',
    sourceLabel: 'WHO, ADA (2024) & PERKENI',
    aiPrompt:
      'Tolong jelaskan lebih lanjut tentang diabetes dan cara mengontrol gula darah, termasuk beda prediabetes dan diabetes, arti HbA1c, serta cara praktis mengurangi gula tambahan harian.',
  },
  {
    id: 'kesehatan-pernapasan',
    emoji: '🫁',
    title: 'Kesehatan Pernapasan',
    shortSubtitle: 'Edukasi asma, infeksi saluran napas & pemicu alergi',
    focusTag: 'Respirasi • WHO',
    summary:
      'Gangguan pernapasan seperti asma dan infeksi saluran pernapasan akut (ISPA) dapat menimbulkan keluhan batuk berulang, dada terasa berat, napas pendek, atau bunyi mengi (wheezing). Pada asma, saluran napas menyempit dan sensitif terhadap pemicu lingkungan seperti debu tungau, asap rokok, polusi udara, bulu hewan, dan perubahan suhu mendadak.',
    keyFacts: [
      { label: 'Napas Dewasa Normal', value: '12–20 ×/menit' },
      { label: 'Saturasi O₂ Normal', value: '95–100%' },
      { label: 'Fokus Utama', value: 'Kendali Pemicu' },
    ],
    recommendations: [
      'Jaga ventilasi rumah tetap baik, buka jendela saat udara pagi segar, dan rutin bersihkan debu, AC, serta seprai.',
      'Gunakan masker (seperti KN95/medis) saat berada di area berpolusi tinggi, asap kendaraan tebal, atau ruangan berdebu.',
      'Cuci tangan pakai sabun secara teratur dan terapkan etika batuk (tutup dengan siku bagian dalam) untuk mencegah ISPA.',
      'Bagi penyandang asma, kenali pemicu pribadi, bawa inhaler pelega (reliever) ke mana pun, dan ikuti rencana kontrol dokter.',
      'Lengkapi imunisasi saluran napas yang dianjurkan (seperti vaksin influenza) bila termasuk kelompok rentan.',
    ],
    avoidList: [
      'Paparan asap rokok (aktif maupun pasif), asap bakar sampah, obat nyamuk bakar, dan parfum/semprotan berbau menyengat.',
      'Menumpuk boneka berbulu, karpet tebal berdebu, atau membiarkan ruangan lembap yang memicu jamur.',
      'Berolahraga di luar ruangan saat kualitas udara buruk/berkabut asap atau saat gejala sesak sedang kambuh.',
      'Menggunakan antibiotik sembarangan untuk batuk pilek biasa tanpa resep dokter (sebagian besar disebabkan virus).',
    ],
    warningSigns:
      'Segera ke IGD jika napas sangat sesak hingga sulit berbicara dalam kalimat utuh, bibir/kuku membiru, tarikan dinding dada dalam, saturasi O₂ <92%, atau inhaler pelega tidak membantu.',
    sourceLabel: 'WHO & GINA Global Asthma',
    aiPrompt:
      'Tolong jelaskan lebih lanjut tentang cara menjaga kesehatan paru-paru dan pernapasan, bagaimana mengenali pemicu asma serta alergi debu, dan langkah pencegahan infeksi saluran napas.',
  },
  {
    id: 'kesehatan-otot-tulang',
    emoji: '🦴',
    title: 'Kesehatan Otot & Tulang',
    shortSubtitle: 'Cegah nyeri punggung & leher akibat duduk terlalu lama',
    focusTag: 'Muskuloskeletal • WHO',
    summary:
      'Duduk membungkuk terlalu lama di depan laptop atau ponsel memberi tekanan 1,5–2× lebih besar pada bantalan tulang belakang dan otot leher (tech neck). Sebagian besar nyeri punggung bawah bersifat non-spesifik akibat otot tegang dan lemahnya otot inti (core), sehingga dapat dicegah dengan ergonomi yang baik dan rutin bergerak.',
    keyFacts: [
      { label: 'Jeda Duduk Ideal', value: 'Tiap 45–60 mnt' },
      { label: 'Posisi Layar', value: 'Sejajar Mata' },
      { label: 'Latihan Otot Inti', value: '2–3 ×/minggu' },
    ],
    recommendations: [
      'Terapkan jeda gerak aktif: berdiri, jalan santai, atau lakukan peregangan leher & bahu selama 2–3 menit setiap 45–60 menit duduk.',
      'Atur kursi ergonomis: telapak kaki menapak lantai, lutut ~90°, punggung bawah ditopang bantal tipis, dan layar sejajar garis mata.',
      'Latih kekuatan otot core, punggung, dan bokong 2–3×/minggu (misal jalan kaki, bird-dog, glute bridge, plank ringan).',
      'Saat mengangkat benda berat, tekuk lutut (jongkok), dekatkan beban ke badan, dan dorong dengan otot paha—bukan pinggang.',
      'Penuhi kebutuhan kalsium, protein, dan vitamin D (sinar matahari pagi 10–15 menit) untuk menjaga kepadatan tulang.',
    ],
    avoidList: [
      'Duduk statis berjam-jam tanpa jeda atau bekerja terlalu lama sambil menunduk/rebahan di atas kasur.',
      'Mengangkat barang berat sambil membungkukkan pinggang dan memutar tubuh secara tiba-tiba.',
      'Membawa tas ransel berat hanya pada satu sisi bahu secara terus-menerus.',
      'Tirah baring total terlalu lama (>1–2 hari) saat nyeri punggung ringan karena justru membuat otot makin kaku dan lemah.',
    ],
    warningSigns:
      'Segera ke IGD jika nyeri punggung disertai kesemutan/mati rasa di area selangkangan, tidak bisa menahan BAK/BAB, kelemahan kedua tungkai, demam tinggi, atau setelah jatuh/trauma keras.',
    sourceLabel: 'WHO (2023) & Kemenkes RI',
    aiPrompt:
      'Tolong berikan panduan praktis mencegah nyeri punggung dan leher akibat duduk terlalu lama di depan laptop, termasuk contoh gerakan peregangan 5 menit yang aman di meja kerja.',
  },
];

export const DAILY_COMPLAINTS: DailyComplaintGuide[] = [
  {
    id: 'sakit-kepala-mata-lelah',
    emoji: '🤕',
    title: 'Sakit Kepala & Mata Lelah',
    shortSubtitle: 'Aturan 20-20-20, peregangan leher & kapan waspada',
    summary:
      'Menatap layar ponsel/laptop berjam-jam menurunkan frekuensi berkedip dan memicu ketegangan otot mata serta leher yang sering berakhir menjadi sakit kepala tegang.',
    quickTips: [
      'Terapkan aturan 20-20-20: setiap 20 menit menatap layar, alihkan pandangan ke objek sejauh 20 kaki (±6 meter) selama 20 detik.',
      'Lakukan peregangan leher perlahan (miring kanan-kiri, putar bahu ke belakang) setiap 1 jam dan kompres hangat di tengkuk/dahi.',
      'Atur kecerahan layar setara pencahayaan ruangan, jaga jarak 50–70 cm dari monitor, dan cukupi minum air putih untuk mencegah dehidrasi.',
      'Bila mata terasa sangat kering, ingat berkedip penuh secara sadar atau gunakan tetes air mata buatan bebas pengawet.',
    ],
    avoidList: [
      'Menatap layar ponsel dalam ruangan gelap total sebelum tidur.',
      'Menahan rasa haus atau melewatkan makan yang sering memperparah sakit kepala.',
      'Mengonsumsi obat pereda nyeri hampir setiap hari tanpa konsultasi (risiko medication-overuse headache).',
    ],
    whenToSeeDoctor:
      'Segera periksa bila sakit kepala datang sangat hebat tiba-tiba (seperti disambar petir), disertai demam/kaku kuduk, pandangan ganda, muncul kilatan cahaya/tirai gelap di mata, atau muntah terus-menerus.',
    sourceLabel: 'WHO & AAO / BMJ Open Ophth.',
    aiPrompt:
      'Aku sering merasa sakit kepala dan mata lelah setelah lama menatap layar. Bisa jelaskan cara meredakannya dengan aturan 20-20-20, peregangan leher yang benar, dan kapan harus waspada?',
  },
  {
    id: 'flu-radang-tenggorokan',
    emoji: '🤧',
    title: 'Flu & Radang Tenggorokan Ringan',
    shortSubtitle: 'Perawatan mandiri di rumah, istirahat & tanda ke dokter',
    summary:
      'Sebagian besar flu dan radang tenggorokan ringan disebabkan infeksi virus yang umumnya membaik sendiri dalam 5–7 hari dengan dukungan istirahat dan cairan yang cukup.',
    quickTips: [
      'Perbanyak istirahat/tidur agar sistem imun fokus melawan infeksi, serta minum cukup air hangat, kuah sup, atau teh herbal tanpa kafein berlebih.',
      'Kumur air garam hangat (½ sdt garam dalam 1 gelas air hangat) 2–3 kali sehari untuk membantu meredakan rasa nyeri/gatal tenggorokan.',
      'Untuk dewasa & anak >1 tahun, 1 sendok teh madu dapat membantu menenangkan batuk dan tenggorokan; gunakan masker agar tidak menulari sekitar.',
      'Jaga kelembapan udara ruangan dan konsumsi makanan bergizi lunak bila menelan terasa kurang nyaman.',
    ],
    avoidList: [
      'Membeli dan meminum antibiotik sendiri tanpa resep dokter karena tidak efektif melawan virus.',
      'Memberikan madu pada bayi di bawah usia 1 tahun (risiko botulisme).',
      'Paparan asap rokok, minuman terlalu panas, makanan terlalu pedas/berminyak, serta begadang.',
    ],
    whenToSeeDoctor:
      'Periksa ke dokter bila demam tinggi (>38,5–39°C) menetap lebih dari 3 hari, nyeri menelan hebat hingga sulit minum, sesak napas, batuk tidak membaik >2 minggu, atau muncul bercak putih pada amandel.',
    sourceLabel: 'WHO & Kemenkes RI',
    aiPrompt:
      'Apa saja langkah perawatan mandiri di rumah yang aman dan efektif untuk flu dan radang tenggorokan ringan, serta tanda-tanda kapan sebaiknya periksa ke dokter?',
  },
  {
    id: 'kurang-tidur-kelelahan',
    emoji: '😴',
    title: 'Kurang Tidur & Kelelahan',
    shortSubtitle: 'Tips sleep hygiene & menjaga energi harian tetap stabil',
    summary:
      'Tidur kurang dari kebutuhan (7–9 jam untuk dewasa, 8–10 jam untuk remaja) mengganggu konsentrasi, suasana hati, daya tahan tubuh, serta kestabilan energi sepanjang hari.',
    quickTips: [
      'Terapkan sleep hygiene: jadwalkan jam tidur dan bangun yang konsisten setiap hari (termasuk akhir pekan) agar jam biologis stabil.',
      'Ciptakan suasana kamar yang gelap, sejuk, dan tenang; matikan notifikasi serta hentikan layar gawai 30–60 menit sebelum tidur.',
      'Dapatkan paparan sinar matahari pagi 10–15 menit dan lakukan aktivitas fisik ringan di siang hari untuk memperkuat sinyal kantuk malam.',
      'Bila sangat mengantuk siang hari, cukup lakukan power nap 15–20 menit sebelum pukul 15.00 agar tidak mengganggu tidur malam.',
    ],
    avoidList: [
      'Minum kopi, teh kental, atau minuman berenergi 8–10 jam sebelum waktu tidur (idealnya berhenti setelah pukul 14.00).',
      'Makan berat/berlemak tepat sebelum rebahan atau doomscrolling berita/media sosial di atas kasur.',
      'Mengonsumsi obat tidur atau suplemen penenang tanpa arahan dokter.',
    ],
    whenToSeeDoctor:
      'Konsultasikan ke dokter atau psikolog jika sulit tidur berlangsung ≥3 malam/minggu selama >3 bulan, disertai dengkuran keras/henti napas saat tidur, atau rasa lelah ekstrem menetap meski tidur sudah cukup.',
    sourceLabel: 'WHO & AASM Sleep Guidelines',
    aiPrompt:
      'Aku sering kurang tidur dan merasa cepat lelah di siang hari. Bisa bantu susunkan rutinitas sleep hygiene sederhana sebelum tidur dan cara menjaga energi harian tanpa bergantung pada kopi?',
  },
];
