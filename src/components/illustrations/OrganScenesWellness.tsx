import React from 'react';
import { CategoryCode, Flashcard } from '../../types';

/**
 * Koleksi 8 ilustrasi vektor (SVG) untuk Gizi, P3K, WHO, dan Informatika Kesehatan,
 * ditambah fallback visual untuk kartu baru dari kontribusi/admin.
 * Ruang koordinat lokal di dalam papan infografis: x = 0..516, y = 0..190.
 */
export function renderWellnessOrSystemScene(card: Flashcard): React.ReactNode {
  const code = card.code.toUpperCase();

  switch (code) {
    /* ===================================================================== */
    /* GIZ-01: NAIKKAN BERAT BADAN SEHAT (SURPLUS KALORI & OTOT)             */
    /* ===================================================================== */
    case 'GIZ-01':
      return (
        <g>
          {/* Kiri: Grafik Surplus Kalori */}
          <rect x="0" y="0" width="248" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="124" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Keseimbangan Surplus Kalori
          </text>
          {/* Bar TDEE vs Target */}
          <line x1="28" y1="138" x2="220" y2="138" stroke="#9ACBB9" strokeWidth="1.6" />
          {/* TDEE */}
          <rect x="46" y="72" width="56" height="66" rx="10" fill="#7CC4AC" />
          <text x="74" y="109" textAnchor="middle" fill="#083B33" fontSize="10" fontWeight="800">TDEE</text>
          <text x="74" y="152" textAnchor="middle" fill="#35685D" fontSize="9" fontWeight="700">Kebutuhan</text>
          <text x="74" y="163" textAnchor="middle" fill="#35685D" fontSize="8.5">Harian</text>

          {/* Surplus */}
          <rect x="136" y="72" width="56" height="66" rx="10" fill="#158373" />
          <rect x="136" y="38" width="56" height="32" rx="9" fill="#F59E0B" />
          <text x="164" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800">+300–500</text>
          <text x="164" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">TDEE</text>
          <text x="164" y="152" textAnchor="middle" fill="#0C4F46" fontSize="9" fontWeight="800">Target Surplus</text>
          <text x="164" y="163" textAnchor="middle" fill="#18685B" fontSize="8.5">±0,25–0,5 kg/mgg</text>

          {/* Kanan: 3 Pilar Padat Gizi & Otot */}
          <rect x="260" y="0" width="256" height="128" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="388" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            3 Pilar Naik Berat Badan Berotot
          </text>
          {/* 1. Protein / Telur */}
          <g transform="translate(274, 32)">
            <rect width="228" height="26" rx="8" fill="#EFF9F5" />
            <ellipse cx="14" cy="13" rx="6" ry="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
            <circle cx="14" cy="15" r="3" fill="#F59E0B" />
            <text x="28" y="16.5" fill="#0C4F46" fontSize="9.8" fontWeight="700">
              Protein: 1,4–1,8 g/kgBB (telur, ikan, susu)
            </text>
          </g>
          {/* 2. Latihan Beban / Dumbbell */}
          <g transform="translate(274, 63)">
            <rect width="228" height="26" rx="8" fill="#EFF9F5" />
            <rect x="7" y="9" width="4" height="8" rx="1.5" fill="#0E6257" />
            <rect x="19" y="9" width="4" height="8" rx="1.5" fill="#0E6257" />
            <line x1="11" y1="13" x2="19" y2="13" stroke="#0E6257" strokeWidth="2.4" />
            <text x="28" y="16.5" fill="#0C4F46" fontSize="9.8" fontWeight="700">
              Latihan beban: 3–4×/minggu (bentuk otot)
            </text>
          </g>
          {/* 3. Lemak Sehat / Alpukat */}
          <g transform="translate(274, 94)">
            <rect width="228" height="26" rx="8" fill="#EFF9F5" />
            <ellipse cx="14" cy="13" rx="6.5" ry="8" fill="#3FA17B" />
            <circle cx="14" cy="15" r="3.2" fill="#8C5310" />
            <text x="28" y="16.5" fill="#0C4F46" fontSize="9.8" fontWeight="700">
              3× makan + 2–3× camilan padat gizi
            </text>
          </g>

          <rect x="260" y="138" width="256" height="48" rx="12" fill="#0E6257" />
          <text x="388" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">
            Target IMT Normal Asia: 18,5–22,9 kg/m²
          </text>
          <text x="388" y="174" textAnchor="middle" fill="#D1FAE5" fontSize="8.8">
            Hindari &ldquo;dirty bulking&rdquo; (gorengan &amp; gula berlebih)
          </text>
        </g>
      );

    /* ===================================================================== */
    /* GIZ-02: TULANG & LEMPENG EPIFISIS (PERTUMBUHAN TINGGI BADAN)          */
    /* ===================================================================== */
    case 'GIZ-02':
      return (
        <g>
          {/* Kiri: Ilustrasi Tulang Panjang & Lempeng Epifisis + Penggaris */}
          <rect x="0" y="0" width="234" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="117" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Tulang &amp; Lempeng Tumbuh
          </text>
          {/* Penggaris tinggi di kiri */}
          <rect x="20" y="34" width="20" height="132" rx="5" fill="#137C6D" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={i}
              x1="28"
              y1={46 + i * 15}
              x2="40"
              y2={46 + i * 15}
              stroke="#FFFFFF"
              strokeWidth={i % 2 === 0 ? '2' : '1.2'}
            />
          ))}
          {/* Tulang panjang (femur) ramah */}
          <g transform="translate(88, 34)">
            <path
              d="M12 16 C2 16 0 4 10 2 C17 0 21 6 22 9 C24 6 28 0 35 2 C45 4 43 16 33 16 L30 112 C40 112 43 125 33 128 C27 130 23 124 22 120 C21 124 17 130 11 128 C1 125 4 112 14 112 Z"
              fill="#FFFFFF"
              stroke="#147C6D"
              strokeWidth="2.2"
            />
            {/* Sorotan Lempeng Epifisis atas */}
            <rect x="10" y="21" width="24" height="6.5" rx="3" fill="#F59E0B" />
            {/* Sorotan Lempeng Epifisis bawah */}
            <rect x="10" y="102" width="24" height="6.5" rx="3" fill="#F59E0B" />
            {/* Panah tumbuh ke atas */}
            <path d="M52 72 V24 M46 31 L52 24 L58 31" fill="none" stroke="#1E9680" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Callout Lempeng Epifisis */}
          <line x1="124" y1="58" x2="154" y2="58" stroke="#96620B" strokeWidth="1.2" />
          <text x="157" y="55" fill="#96620B" fontSize="8.8" fontWeight="800">Lempeng</text>
          <text x="157" y="65" fill="#96620B" fontSize="8.8" fontWeight="800">Epifisis</text>
          <text x="157" y="75" fill="#5A6E68" fontSize="7.6">(zona tumbuh)</text>

          <text x="117" y="178" textAnchor="middle" fill="#326359" fontSize="8.8" fontWeight="600">
            Menutup ± usia 15–17 th (P) / 17–20 th (L)
          </text>

          {/* Kanan: 4 Faktor Optimal */}
          <rect x="246" y="0" width="270" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="381" y="20" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Faktor Penentu (20–40% Bisa Dioptimalkan)
          </text>
          {[
            { t: 'Protein Hewani', v: '2–3 porsi/hari', d: 'Merangsang hormon IGF-1', c: '#0E6257' },
            { t: 'Kalsium Remaja', v: '1.200 mg/hari', d: 'Susu, ikan teri, tahu, sayur hijau', c: '#197F6F' },
            { t: 'Vit D & Matahari', v: '10–15 mnt pagi', d: 'Bantu mineralisasi tulang kuat', c: '#D9941E' },
            { t: 'Tidur Berkualitas', v: '8–10 jam/malam', d: 'Hormon tumbuh (GH) dilepas malam', c: '#268768' },
          ].map((item, i) => (
            <g key={item.t} transform={`translate(260, ${32 + i * 36})`}>
              <rect width="242" height="29" rx="9" fill="#F2FAF6" stroke="#CBE7DC" />
              <rect x="0" y="0" width="6" height="29" rx="3" fill={item.c} />
              <text x="14" y="13" fill="#0C4F46" fontSize="9.8" fontWeight="800">{item.t}</text>
              <text x="14" y="24" fill="#3A6A60" fontSize="8.2">{item.d}</text>
              <text x="232" y="17.5" textAnchor="end" fill={item.c} fontSize="9.4" fontWeight="800">{item.v}</text>
            </g>
          ))}
        </g>
      );

    /* ===================================================================== */
    /* GIZ-03: ISI PIRINGKU & HIDRASI                                        */
    /* ===================================================================== */
    case 'GIZ-03':
      return (
        <g>
          {/* Kiri: Piring Visual dengan ilustrasi makanan */}
          <rect x="0" y="0" width="234" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <g transform="translate(116, 93)">
            <circle r="78" fill="#FFFFFF" stroke="#9ED0BF" strokeWidth="5" />
            {/* Sayur */}
            <path d="M0 0 L0 -68 A68 68 0 0 0 -58.9 34 Z" fill="#1D8A6B" />
            <text x="-38" y="-12" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">Sayur</text>
            <text x="-38" y="2" textAnchor="middle" fill="#D1FAE5" fontSize="8.6">±33%</text>
            {/* Buah */}
            <path d="M0 0 L-58.9 34 A68 68 0 0 0 0 68 Z" fill="#56B58E" />
            <text x="-21" y="47" textAnchor="middle" fill="#06362C" fontSize="9.5" fontWeight="800">Buah</text>
            <text x="-21" y="58" textAnchor="middle" fill="#0B4A3D" fontSize="8">±17%</text>
            {/* Makanan Pokok */}
            <path d="M0 0 L0 68 A68 68 0 0 0 58.9 -34 Z" fill="#0E6257" />
            <text x="36" y="14" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="800">Pokok</text>
            <text x="36" y="27" textAnchor="middle" fill="#D1FAE5" fontSize="8.6">±33%</text>
            {/* Lauk Protein */}
            <path d="M0 0 L58.9 -34 A68 68 0 0 0 0 -68 Z" fill="#E09B2D" />
            <text x="23" y="-39" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Lauk</text>
            <text x="23" y="-28" textAnchor="middle" fill="#FEF3C7" fontSize="8">±17%</text>
            <circle r="11" fill="#FFFFFF" stroke="#CBE7DC" strokeWidth="2" />
          </g>

          {/* Kanan: G4-G1-L5 & Gelas Air */}
          <rect x="246" y="0" width="270" height="108" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="381" y="20" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Batas Harian G4 • G1 • L5
          </text>
          {[
            { k: 'G4', l: 'Gula ≤50 g', s: '4 sdm', x: 260 },
            { k: 'G1', l: 'Garam ≤5 g', s: '1 sdt', x: 342 },
            { k: 'L5', l: 'Lemak ≤67 g', s: '5 sdm', x: 424 },
          ].map((b) => (
            <g key={b.k} transform={`translate(${b.x}, 32)`}>
              <rect width="74" height="62" rx="11" fill="#EFF9F5" stroke="#BBE0D2" />
              <text x="37" y="24" textAnchor="middle" fill="#0C5D52" fontSize="14.5" fontWeight="800">{b.k}</text>
              <text x="37" y="40" textAnchor="middle" fill="#2A5E54" fontSize="8.8" fontWeight="700">{b.l}</text>
              <text x="37" y="52" textAnchor="middle" fill="#4D7E73" fontSize="8">({b.s})</text>
            </g>
          ))}

          {/* Hidrasi */}
          <rect x="246" y="118" width="270" height="68" rx="14" fill="#0E6257" />
          {/* Ikon gelas air */}
          <g transform="translate(264, 131)">
            <path d="M4 2 L28 2 L24 40 L8 40 Z" fill="#FFFFFF" />
            <path d="M6.5 15 L25.5 15 L23 38 L9 38 Z" fill="#38BDF8" />
          </g>
          <text x="308" y="144" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
            Air Putih: 2,0–2,5 L / hari
          </text>
          <text x="308" y="160" fill="#D1FAE5" fontSize="9.4">
            Setara 8–10 gelas (±30–35 mL/kgBB)
          </text>
          <text x="308" y="174" fill="#A7F3D0" fontSize="8.6">
            Cek warna urin: kuning pucat jernih = cukup air
          </text>
        </g>
      );

    /* ===================================================================== */
    /* P3K-01: LUKA BAKAR RINGAN & TERSEDAK                                  */
    /* ===================================================================== */
    case 'P3K-01':
      return (
        <g>
          {/* Kiri: Luka Bakar — Tangan di bawah keran air */}
          <rect x="0" y="0" width="252" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="126" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            1. Luka Bakar Ringan
          </text>
          {/* Keran & aliran air */}
          <rect x="18" y="34" width="216" height="80" rx="12" fill="#FFFFFF" stroke="#CBE7DC" />
          <path d="M48 44 H84 C90 44 92 48 92 54 V58" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <rect x="60" y="37" width="14" height="4" rx="2" fill="#0E6257" />
          {/* Tetesan air */}
          <path d="M88 64 Q86 78 88 90 M94 64 Q96 78 94 90" stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Tangan */}
          <rect x="66" y="92" width="52" height="14" rx="7" fill="#F3C5A2" stroke="#D19972" strokeWidth="1.2" />
          <text x="174" y="68" textAnchor="middle" fill="#0C5D52" fontSize="17" fontWeight="800">20 Mnt</text>
          <text x="174" y="83" textAnchor="middle" fill="#35685D" fontSize="9" fontWeight="700">Air mengalir</text>
          <text x="174" y="95" textAnchor="middle" fill="#35685D" fontSize="8.5">suhu ruang</text>

          <rect x="18" y="122" width="216" height="52" rx="10" fill="#FDF3F0" stroke="#EBC6BC" />
          <text x="126" y="140" textAnchor="middle" fill="#9A3623" fontSize="9.8" fontWeight="800">
            ✕ JANGAN oles pasta gigi / mentega / es!
          </text>
          <text x="126" y="155" textAnchor="middle" fill="#6E3B31" fontSize="8.8">
            Lepas cincin/jam • Tutup kasa steril longgar
          </text>
          <text x="126" y="167" textAnchor="middle" fill="#6E3B31" fontSize="8.5">
            Jangan pecahkan lepuhan kulit
          </text>

          {/* Kanan: Tersedak — Siklus 5 & 5 */}
          <rect x="264" y="0" width="252" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="390" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            2. Tersedak Berat (Siklus 5 &amp; 5)
          </text>
          <rect x="280" y="34" width="102" height="80" rx="12" fill="#0E6257" />
          <text x="331" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">5×</text>
          <text x="331" y="87" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">Tepuk Punggung</text>
          <text x="331" y="100" textAnchor="middle" fill="#A7F3D0" fontSize="8">Antar tulang belikat</text>

          <path d="M386 74 H396 M392 69 L396 74 L392 79" stroke="#0E6257" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          <rect x="400" y="34" width="100" height="80" rx="12" fill="#1E8E7A" />
          <text x="450" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">5×</text>
          <text x="450" y="87" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">Heimlich</text>
          <text x="450" y="100" textAnchor="middle" fill="#A7F3D0" fontSize="8">Tarik ke dalam-atas</text>

          <rect x="280" y="122" width="220" height="52" rx="10" fill="#EFF9F5" stroke="#BBE0D2" />
          <text x="390" y="140" textAnchor="middle" fill="#0C4F46" fontSize="9.6" fontWeight="800">
            Khusus Bayi &lt; 1 Tahun:
          </text>
          <text x="390" y="154" textAnchor="middle" fill="#2A5E54" fontSize="8.8">
            5 tepuk punggung + 5 kompresi dada (2 jari)
          </text>
          <text x="390" y="167" textAnchor="middle" fill="#9A3623" fontSize="8.4" fontWeight="700">
            Darurat / tidak sadar: hubungi 112 / 119!
          </text>
        </g>
      );

    /* ===================================================================== */
    /* WHO-01: ICD-11 & DETERMINAN SOSIAL KESEHATAN                          */
    /* ===================================================================== */
    case 'WHO-01':
      return (
        <g>
          {/* Kiri: Globe WHO + Orbit 5 Domain SDOH */}
          <rect x="0" y="0" width="226" height="186" rx="14" fill="#ECF7F8" stroke="#BDDDE0" />
          <circle cx="113" cy="92" r="68" fill="none" stroke="#7EBAC0" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="113" cy="92" r="42" fill="#0E5F68" />
          {/* Garis lintang/bujur globe */}
          <ellipse cx="113" cy="92" rx="20" ry="42" fill="none" stroke="#8AD8DF" strokeWidth="1.2" opacity="0.6" />
          <line x1="71" y1="92" x2="155" y2="92" stroke="#8AD8DF" strokeWidth="1.2" opacity="0.6" />
          <text x="113" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">ICD-11</text>
          <text x="113" y="103" textAnchor="middle" fill="#CFFAFE" fontSize="8.8" fontWeight="700">&amp; SDOH</text>
          {/* 5 titik domain */}
          {[
            [113, 24, 'Ekonomi'],
            [178, 70, 'Edukasi'],
            [154, 148, 'Sosial'],
            [72, 148, 'Lingkungan'],
            [48, 70, 'Akses'],
          ].map(([cx, cy, lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="10" fill="#FFFFFF" stroke="#0E5F68" strokeWidth="2" />
              <text x={Number(cx)} y={Number(cy) + 21} textAnchor="middle" fill="#0B474E" fontSize="8.2" fontWeight="800">
                {String(lbl)}
              </text>
            </g>
          ))}

          {/* Kanan: Ringkasan */}
          <rect x="238" y="0" width="278" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="252" y="21" fill="#0B4B52" fontSize="11.5" fontWeight="800">
            Bahasa Global Penyakit &amp; Faktor Sosial
          </text>
          {[
            { b: '26 Bab', t: '>17.000 kategori unik penyakit digital' },
            { b: 'BA00', t: 'Contoh kode: Hipertensi esensial' },
            { b: '5A11', t: 'Contoh kode: Diabetes melitus tipe 2' },
            { b: '30–55%', t: 'Kontribusi SDOH pada hasil kesehatan' },
          ].map((row, i) => (
            <g key={row.b} transform={`translate(252, ${34 + i * 35})`}>
              <rect width="250" height="28" rx="9" fill="#EDF8F8" stroke="#C5E3E6" />
              <rect x="4" y="4" width="54" height="20" rx="6" fill="#0E5F68" />
              <text x="31" y="17.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800">{row.b}</text>
              <text x="68" y="17.5" fill="#134A50" fontSize="9.5" fontWeight="700">{row.t}</text>
            </g>
          ))}
        </g>
      );

    /* ===================================================================== */
    /* WHO-02: STRATEGI GLOBAL KESEHATAN DIGITAL WHO                         */
    /* ===================================================================== */
    case 'WHO-02':
      return (
        <g>
          <rect x="0" y="0" width="516" height="186" rx="14" fill="#F1F9F9" stroke="#C1E1E3" />
          {/* Pusat: Manusia (People-Centered) */}
          <line x1="150" y1="60" x2="258" y2="93" stroke="#15727E" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="366" y1="60" x2="258" y2="93" stroke="#15727E" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="150" y1="132" x2="258" y2="93" stroke="#15727E" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="366" y1="132" x2="258" y2="93" stroke="#15727E" strokeWidth="2" strokeDasharray="4 3" />

          <circle cx="258" cy="93" r="46" fill="#0E5F68" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="258" cy="79" r="9" fill="#FFFFFF" />
          <path d="M244 102 C244 92 272 92 272 102" fill="#FFFFFF" />
          <text x="258" y="118" textAnchor="middle" fill="#A5F3FC" fontSize="8.2" fontWeight="800">PEOPLE-CENTERED</text>

          {[
            { x: 16, y: 20, n: '01', t: 'Kolaborasi Global', d: 'Transfer ilmu & Digital Public Goods' },
            { x: 320, y: 20, n: '02', t: 'Strategi Nasional', d: 'Arsitektur terpadu & SATUSEHAT' },
            { x: 16, y: 108, n: '03', t: 'Tata Kelola & Etika', d: 'Privasi, keamanan siber & AI etis' },
            { x: 320, y: 108, n: '04', t: 'Berpusat Manusia', d: 'Memberdayakan pasien & nakes' },
          ].map((g) => (
            <g key={g.n} transform={`translate(${g.x}, ${g.y})`}>
              <rect width="180" height="58" rx="12" fill="#FFFFFF" stroke="#B6DBDE" strokeWidth="1.5" />
              <rect x="8" y="10" width="28" height="22" rx="7" fill="#15727E" />
              <text x="22" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{g.n}</text>
              <text x="44" y="24" fill="#0B4B52" fontSize="10.2" fontWeight="800">{g.t}</text>
              <text x="10" y="45" fill="#35666B" fontSize="8.4" fontWeight="600">{g.d}</text>
            </g>
          ))}
        </g>
      );

    /* ===================================================================== */
    /* INF-01: CLINICAL DATA LAKE (MEDALLION ARCHITECTURE)                   */
    /* ===================================================================== */
    case 'INF-01':
      return (
        <g>
          {[
            { x: 0, w: 108, fill: '#E8F5EF', stroke: '#6FA18F', title: 'Sumber RS', sub: ['SIMRS / RME', 'LIS Lab', 'PACS DICOM', 'Sensor ICU'] },
            { x: 136, w: 108, fill: '#F8ECDC', stroke: '#C28238', title: 'Bronze Zone', sub: ['Data Mentah', 'Schema-on-Read', 'JSON / XML', 'Audit Trail'] },
            { x: 272, w: 108, fill: '#E3F2F3', stroke: '#197A7E', title: 'Silver Zone', sub: ['Tervalidasi', 'FHIR / OMOP', 'SNOMED / LOINC', 'De-identifikasi'] },
            { x: 408, w: 108, fill: '#0D5E53', stroke: '#09433B', title: 'Gold Zone', dark: true, sub: ['Dashboard KPI', 'Kohort Riset', 'AI / EWS', 'Siap Analitik'] },
          ].map((box, idx) => (
            <g key={box.title}>
              <rect x={box.x} y="12" width={box.w} height="162" rx="14" fill={box.fill} stroke={box.stroke} strokeWidth="2" />
              <text x={box.x + box.w / 2} y="38" textAnchor="middle" fill={box.dark ? '#FFFFFF' : '#0B3E37'} fontSize="11.2" fontWeight="800">
                {box.title}
              </text>
              <line
                x1={box.x + 14}
                y1="48"
                x2={box.x + box.w - 14}
                y2="48"
                stroke={box.dark ? 'rgba(255,255,255,0.28)' : 'rgba(13,94,83,0.18)'}
              />
              {box.sub.map((line, li) => (
                <text
                  key={li}
                  x={box.x + box.w / 2}
                  y={74 + li * 23}
                  textAnchor="middle"
                  fill={box.dark ? '#D1FAE5' : '#26574D'}
                  fontSize="9.4"
                  fontWeight="700"
                >
                  {line}
                </text>
              ))}
              {idx < 3 && (
                <path
                  d={`M ${box.x + box.w + 4} 93 H ${box.x + box.w + 24} M ${box.x + box.w + 18} 87 L ${box.x + box.w + 24} 93 L ${box.x + box.w + 18} 99`}
                  stroke="#0F766E"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </g>
          ))}
        </g>
      );

    /* ===================================================================== */
    /* INF-02: HL7 FHIR RESTFUL API                                          */
    /* ===================================================================== */
    case 'INF-02':
      return (
        <g>
          <rect x="0" y="28" width="128" height="130" rx="15" fill="#FFFFFF" stroke="#157F6F" strokeWidth="2" />
          <text x="64" y="58" textAnchor="middle" fill="#0B3E37" fontSize="11.5" fontWeight="800">SIMRS / Klinik</text>
          <text x="64" y="78" textAnchor="middle" fill="#35645A" fontSize="9.2">OAuth 2.0 Token</text>
          <rect x="14" y="96" width="100" height="40" rx="9" fill="#EAF6F0" />
          <text x="64" y="114" textAnchor="middle" fill="#0D5A4F" fontSize="9.2" fontWeight="800">GET / POST</text>
          <text x="64" y="127" textAnchor="middle" fill="#2A6257" fontSize="8.5">REST JSON</text>

          <rect x="160" y="12" width="196" height="162" rx="18" fill="#0D5F54" />
          <text x="258" y="37" textAnchor="middle" fill="#A7F3D0" fontSize="10.2" fontWeight="800">
            HL7 FHIR R4 RESOURCES
          </text>
          {['Patient', 'Encounter', 'Observation', 'Condition', 'Medication', 'Practitioner'].map((res, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            return (
              <g key={res} transform={`translate(${174 + col * 86}, ${52 + row * 36})`}>
                <rect width="78" height="27" rx="8" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" />
                <text x="39" y="17.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">{res}</text>
              </g>
            );
          })}

          <rect x="388" y="28" width="128" height="130" rx="15" fill="#FFFFFF" stroke="#157F6F" strokeWidth="2" />
          <text x="452" y="58" textAnchor="middle" fill="#0B3E37" fontSize="11.5" fontWeight="800">FHIR Server</text>
          <text x="452" y="78" textAnchor="middle" fill="#35645A" fontSize="9">SATUSEHAT / RS</text>
          <rect x="402" y="96" width="100" height="40" rx="9" fill="#E4F3F3" />
          <text x="452" y="114" textAnchor="middle" fill="#0E5861" fontSize="8.8" fontWeight="800">LOINC • ICD</text>
          <text x="452" y="127" textAnchor="middle" fill="#256269" fontSize="8.4">SNOMED CT</text>

          <path d="M132 93 H156 M150 87 L156 93 L150 99 M138 87 L132 93 L138 99" stroke="#0E6257" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M360 93 H384 M378 87 L384 93 L378 99 M366 87 L360 93 L366 99" stroke="#0E6257" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      );

    /* ===================================================================== */
    /* FALLBACK RAMAH UNTUK KARTU BARU KONTRIBUTOR / ADMIN                   */
    /* ===================================================================== */
    default: {
      const items = card.classifications.slice(0, 4);
      const count = Math.max(1, items.length);
      const rowH = count <= 2 ? 64 : 36;
      return (
        <g>
          {/* Kiri: Emblem organ/medis sesuai kategori */}
          <rect x="0" y="0" width="176" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <circle cx="88" cy="82" r="46" fill="#0E6257" />
          <circle cx="88" cy="82" r="36" fill="rgba(255,255,255,0.14)" />
          <path d="M88 64 V100 M70 82 H106" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <text x="88" y="148" textAnchor="middle" fill="#0C4F46" fontSize="10.8" fontWeight="800">
            [{card.code}]
          </text>
          <text x="88" y="164" textAnchor="middle" fill="#35685D" fontSize="8.8" fontWeight="600">
            {card.classifications.length} indikator • {card.causalFlow.length} tahap
          </text>

          {/* Kanan: Poin klasifikasi utama */}
          <rect x="188" y="0" width="328" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="202" y="21" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Ringkasan Parameter &amp; Poin Kunci
          </text>
          {items.map((b, idx) => {
            const label = b.label.length > 26 ? `${b.label.slice(0, 24)}…` : b.label;
            const range = b.range.length > 20 ? `${b.range.slice(0, 18)}…` : b.range;
            return (
              <g key={idx} transform={`translate(202, ${32 + idx * (rowH + 4)})`}>
                <rect width="300" height={rowH - 4} rx="9" fill="#F2FAF6" stroke="#CBE7DC" />
                <text x="12" y={rowH / 2 + 1} fill="#0C4F46" fontSize="9.6" fontWeight="800">{label}</text>
                <text x="288" y={rowH / 2 + 1} textAnchor="end" fill="#137C6D" fontSize="9.4" fontWeight="800">{range}</text>
              </g>
            );
          })}
        </g>
      );
    }
  }
}

/**
 * Lencana ikon vektor organ/topik mini (36x36) untuk memperkaya kartu materi
 * di halaman Pustaka saat pengguna memilih mode "Versi Full Visual".
 */
export const OrganMiniBadge: React.FC<{ code: string; category: CategoryCode }> = ({
  code,
  category,
}) => {
  const c = code.toUpperCase();

  const renderIcon = () => {
    if (c === 'MED-01') {
      // Jantung & pembuluh
      return (
        <g>
          <path d="M16 11 C14 7 9 8 9 13 C9 18 16 23 16 23 C16 23 23 18 23 13 C23 8 18 7 16 11 Z" fill="#FCA5A5" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M7 16 H12 L14 13 L16 19 L18 14 L20 16 H25" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    if (c === 'MED-02') {
      // Pankreas & tetes
      return (
        <g>
          <path d="M7 19 C7 15 11 13 16 12 C21 11 25 9 25 13 C25 17 20 20 14 21 C10 22 7 21 7 19 Z" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="22" cy="21" r="3" fill="#99F6E4" />
        </g>
      );
    }
    if (c === 'MED-03') {
      // Sel darah merah
      return (
        <g>
          <circle cx="13" cy="14" r="5" fill="#FCA5A5" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="13" cy="14" r="2" fill="#FFFFFF" opacity="0.6" />
          <circle cx="21" cy="19" r="4" fill="#F87171" stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      );
    }
    if (c === 'MED-04') {
      // Lambung
      return (
        <path d="M15 7 V12 C10 12 8 16 10 20 C12 24 18 25 22 22 C24 20 24 17 22 17 C19 17 18 19 16 18 C15 17 16 15 18 13 V7 Z" fill="#FDBA74" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
      );
    }
    if (c === 'GIZ-01' || c === 'GIZ-02' || c === 'GIZ-03' || category === 'GIZ') {
      // Piring / daun gizi
      return (
        <g>
          <circle cx="16" cy="16" r="8.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M16 7.5 A8.5 8.5 0 0 0 16 24.5 Z" fill="#A7F3D0" opacity="0.85" />
          <path d="M16 16 L24 13" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      );
    }
    if (c === 'KIA-02') {
      // Rahim
      return (
        <g>
          <path d="M11 12 C8 10 6 12 7 15 M21 12 C24 10 26 12 25 15" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M11 11 H21 C21 16 18 19 17 22 H15 C14 19 11 16 11 11 Z" fill="#FCA5A5" stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      );
    }
    if (c === 'KIA-01' || category === 'KIA') {
      // Ibu & bayi
      return (
        <g>
          <circle cx="13" cy="12" r="3" fill="#FFFFFF" />
          <circle cx="20" cy="15" r="2.3" fill="#A7F3D0" />
          <path d="M9 22 C9 17 13 15 17 17 C20 18 22 19 23 22 Z" fill="#FFFFFF" opacity="0.9" />
        </g>
      );
    }
    if (c === 'PSI-01' || category === 'PSI') {
      // Otak
      return (
        <path d="M11 19 C8 18 8 13 11 12 C12 9 16 8 18 10 C21 9 24 12 23 15 C24 18 21 21 18 20 C16 22 12 21 11 19 Z" fill="#A7F3D0" stroke="#FFFFFF" strokeWidth="1.4" />
      );
    }
    if (c === 'KLINIK-02') {
      // Mata
      return (
        <g>
          <path d="M6 16 Q16 8 26 16 Q16 24 6 16 Z" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="16" cy="16" r="3.6" fill="#0D5F54" />
          <circle cx="17" cy="15" r="1.2" fill="#FFFFFF" />
        </g>
      );
    }
    if (c === 'KLINIK-03') {
      // Tulang belakang
      return (
        <g fill="#FFFFFF">
          <rect x="12" y="7" width="8" height="3.2" rx="1.4" />
          <rect x="12" y="12" width="8" height="3.2" rx="1.4" />
          <rect x="12" y="17" width="8" height="3.2" rx="1.4" fill="#FDE68A" />
          <rect x="12" y="22" width="8" height="3.2" rx="1.4" />
        </g>
      );
    }
    if (c === 'P3K-01' || category === 'P3K') {
      // Palang P3K
      return (
        <g>
          <rect x="7" y="9" width="18" height="14" rx="3.5" fill="#FFFFFF" fillOpacity="0.92" />
          <path d="M16 12 V20 M12 16 H20" stroke="#0E6257" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    }
    if (category === 'WHO') {
      // Globe
      return (
        <g stroke="#FFFFFF" strokeWidth="1.5" fill="none">
          <circle cx="16" cy="16" r="8" fill="#A5F3FC" fillOpacity="0.25" />
          <ellipse cx="16" cy="16" rx="3.8" ry="8" />
          <line x1="8" y1="16" x2="24" y2="16" />
        </g>
      );
    }
    if (category === 'INF') {
      // Node data / FHIR
      return (
        <g>
          <line x1="10" y1="12" x2="22" y2="12" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="10" y1="12" x2="16" y2="21" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="22" y1="12" x2="16" y2="21" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="10" cy="12" r="3" fill="#99F6E4" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="22" cy="12" r="3" fill="#99F6E4" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="16" cy="21" r="3" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      );
    }
    // Default kulit / klinik / medis
    return (
      <g>
        <circle cx="16" cy="16" r="8" fill="#A7F3D0" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M16 11 V21 M11 16 H21" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <span
      className="w-9 h-9 rounded-xl bg-white/16 border border-white/28 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-xs"
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        {renderIcon()}
      </svg>
    </span>
  );
};
