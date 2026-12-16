import React from 'react';

/**
 * Koleksi 10 ilustrasi organ tubuh vektor (SVG) untuk materi klinis.
 * Ruang koordinat lokal di dalam papan infografis: x = 0..516, y = 0..190.
 */
export function renderClinicalOrganScene(code: string): React.ReactNode | null {
  switch (code) {
    /* ===================================================================== */
    /* MED-01: JANTUNG & PEMBULUH DARAH ARTERI (HIPERTENSI)                  */
    /* ===================================================================== */
    case 'MED-01':
      return (
        <g>
          {/* Kiri: Panel Jantung Anatomis Ramah */}
          <rect x="0" y="0" width="218" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="109" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Jantung &amp; Pompa Darah
          </text>

          {/* Lingkaran sorotan di belakang jantung */}
          <circle cx="106" cy="96" r="56" fill="#FFFFFF" stroke="#D1EAE0" strokeWidth="1.5" />
          <circle cx="106" cy="96" r="46" fill="#FDECE8" fillOpacity="0.65" />

          {/* Vena kava superior (biru-teal) */}
          <path d="M84 62 V44 C84 40 94 40 94 44 V64 Z" fill="#1E7B8C" stroke="#0F5461" strokeWidth="1.4" />
          {/* Lengkung Aorta (koral hangat) */}
          <path
            d="M99 68 C95 45 123 36 131 54 C134 61 131 69 127 72"
            fill="none"
            stroke="#D95D48"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* 3 cabang aorta kecil */}
          <g stroke="#D95D48" strokeWidth="4" strokeLinecap="round">
            <line x1="103" y1="44" x2="101" y2="37" />
            <line x1="112" y1="41" x2="112" y2="34" />
            <line x1="121" y1="43" x2="124" y2="36" />
          </g>
          {/* Arteri pulmonalis */}
          <path
            d="M106 72 C110 60 128 58 139 62"
            fill="none"
            stroke="#2B8F9E"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          {/* Badan Jantung anatomis ramah */}
          <path
            d="M84 72 C68 82 69 112 87 127 C99 138 114 143 122 141 C132 138 142 121 141 100 C140 82 130 70 116 69 C104 68 92 67 84 72 Z"
            fill="#E06651"
            stroke="#A83E2D"
            strokeWidth="1.8"
          />
          {/* Kilau & kontur bilik kiri */}
          <path
            d="M90 80 C80 88 80 107 90 119 C96 125 104 129 109 128"
            fill="none"
            stroke="#F49A8A"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Pembuluh koroner halus */}
          <path
            d="M107 79 C109 94 113 111 120 129 M111 99 C120 102 127 107 132 114 M110 105 C103 108 97 113 94 119"
            fill="none"
            stroke="#9B3222"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Label panah Aorta */}
          <line x1="133" y1="47" x2="156" y2="47" stroke="#0E5A50" strokeWidth="1.2" />
          <text x="160" y="50" fill="#0E5A50" fontSize="9.2" fontWeight="700">Aorta</text>

          {/* Garis EKG di bawah jantung */}
          <path
            d="M22 162 H66 L74 150 L82 172 L91 144 L99 162 H125 L133 152 L140 169 L147 148 L154 162 H196"
            fill="none"
            stroke="#137C6D"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="109" y="179" textAnchor="middle" fill="#326359" fontSize="9.5" fontWeight="600">
            Tekanan tinggi = jantung pompa ekstra
          </text>

          {/* Kanan: Perbandingan Pembuluh Darah + Skala */}
          <rect x="230" y="0" width="286" height="114" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="244" y="19" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Pembuluh Darah Arteri
          </text>

          {/* Normal */}
          <text x="244" y="39" fill="#146B5E" fontSize="10" fontWeight="700">
            Normal — lumen lebar, aliran lancar
          </text>
          <rect x="244" y="45" width="256" height="24" rx="12" fill="#DDF3EA" stroke="#1C8C78" strokeWidth="2.8" />
          <ellipse cx="278" cy="57" rx="7" ry="4.5" fill="#147C6D" />
          <ellipse cx="322" cy="53" rx="7" ry="4.5" fill="#219B85" />
          <ellipse cx="366" cy="60" rx="7" ry="4.5" fill="#147C6D" />
          <ellipse cx="412" cy="56" rx="7" ry="4.5" fill="#219B85" />
          <path d="M446 57 H484 M477 52 L484 57 L477 62" stroke="#0C5D52" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Menyempit */}
          <text x="244" y="83" fill="#9E3A28" fontSize="10" fontWeight="700">
            Hipertensi — dinding menebal &amp; menyempit
          </text>
          <rect x="244" y="89" width="256" height="20" rx="10" fill="#FDE6E0" stroke="#D15A44" strokeWidth="6.5" />
          <ellipse cx="288" cy="99" rx="5.5" ry="3" fill="#B8402B" />
          <ellipse cx="332" cy="99" rx="5.5" ry="3" fill="#B8402B" />
          <ellipse cx="376" cy="99" rx="5.5" ry="3" fill="#B8402B" />
          <path d="M412 99 H482 M476 95 L482 99 L476 103" stroke="#A63420" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Bawah Kanan: Skala angka klinis ramah awam */}
          <rect x="230" y="124" width="286" height="62" rx="14" fill="#EFF9F5" stroke="#BBE0D2" />
          <g transform="translate(242, 134)">
            <rect x="0" y="0" width="64" height="22" rx="6" fill="#1E9680" />
            <text x="32" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">&lt;120/80</text>
            <text x="32" y="34" textAnchor="middle" fill="#145D51" fontSize="8.8" fontWeight="700">Optimal</text>

            <rect x="68" y="0" width="66" height="22" rx="6" fill="#52AE96" />
            <text x="101" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">120–139</text>
            <text x="101" y="34" textAnchor="middle" fill="#145D51" fontSize="8.5" fontWeight="700">Normal–Tinggi</text>

            <rect x="138" y="0" width="60" height="22" rx="6" fill="#D9941E" />
            <text x="168" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">≥140/90</text>
            <text x="168" y="34" textAnchor="middle" fill="#8C5B0A" fontSize="8.8" fontWeight="700">Derajat 1</text>

            <rect x="202" y="0" width="60" height="22" rx="6" fill="#C9523D" />
            <text x="232" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">≥160/100</text>
            <text x="232" y="34" textAnchor="middle" fill="#9A3321" fontSize="8.8" fontWeight="700">Derajat 2–3</text>
          </g>
          <text x="373" y="180" textAnchor="middle" fill="#2A5E54" fontSize="8.8" fontWeight="600">
            Tips cepat: Batasi garam &lt; 1 sdt/hari • Rutin cek tensi
          </text>
        </g>
      );

    /* ===================================================================== */
    /* MED-02: PANKREAS, INSULIN & SEL (DIABETES TIPE 2)                     */
    /* ===================================================================== */
    case 'MED-02':
      return (
        <g>
          {/* Kiri: Organ Pankreas */}
          <rect x="0" y="0" width="204" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="102" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Pankreas &amp; Insulin
          </text>
          <circle cx="102" cy="86" r="50" fill="#FFFFFF" stroke="#D1EAE0" />
          {/* Bentuk Pankreas daun/memanjang kuning-amber hangat */}
          <path
            d="M52 106 C46 94 53 81 66 80 C82 78 103 70 128 60 C142 54 155 59 152 70 C148 80 128 92 104 102 C84 110 61 117 52 106 Z"
            fill="#E8B458"
            stroke="#A8741E"
            strokeWidth="1.8"
          />
          {/* Saluran pankreas & lobulus halus */}
          <path d="M64 97 Q104 86 142 66" fill="none" stroke="#FFF4DC" strokeWidth="2.4" strokeLinecap="round" />
          <g fill="#D59834" opacity="0.55">
            <circle cx="72" cy="89" r="3.5" />
            <circle cx="88" cy="84" r="3.5" />
            <circle cx="104" cy="78" r="3.5" />
            <circle cx="122" cy="70" r="3.2" />
            <circle cx="82" cy="100" r="3.2" />
            <circle cx="99" cy="95" r="3.2" />
          </g>
          {/* Ikon kunci insulin kecil */}
          <g transform="translate(80, 118)">
            <circle cx="8" cy="8" r="6" fill="none" stroke="#137C6D" strokeWidth="2.4" />
            <path d="M14 8 H32 M26 8 V13 M30 8 V12" stroke="#137C6D" strokeWidth="2.4" strokeLinecap="round" />
            <text x="39" y="11.5" fill="#0E5A50" fontSize="9.8" fontWeight="800">Insulin</text>
          </g>
          <text x="102" y="156" textAnchor="middle" fill="#2A5F54" fontSize="9.5" fontWeight="600">
            Sel beta pankreas melepas
          </text>
          <text x="102" y="169" textAnchor="middle" fill="#2A5F54" fontSize="9.5" fontWeight="600">
            insulin sebagai &ldquo;kunci&rdquo; sel
          </text>

          {/* Kanan: Sel Normal vs Resistensi */}
          <rect x="216" y="0" width="300" height="122" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="230" y="19" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Bagaimana Gula Masuk ke Sel?
          </text>
          {/* Normal */}
          <rect x="230" y="29" width="130" height="82" rx="10" fill="#EFF9F5" stroke="#B6DFD0" />
          <text x="295" y="44" textAnchor="middle" fill="#0F5F53" fontSize="10" fontWeight="800">Normal</text>
          <rect x="240" y="66" width="110" height="8" rx="4" fill="#177E6E" />
          <rect x="262" y="60" width="18" height="20" rx="5" fill="#249D87" />
          <rect x="308" y="60" width="22" height="20" rx="5" fill="#3BA097" />
          <circle cx="319" cy="54" r="4.5" fill="#E8A938" />
          <circle cx="319" cy="90" r="4.5" fill="#1C8C78" />
          <path d="M319 59 V84" stroke="#0E6257" strokeWidth="2" strokeDasharray="2 2" />
          <text x="295" y="105" textAnchor="middle" fill="#1B5C50" fontSize="8.8" fontWeight="700">Pintu terbuka → Energi</text>

          {/* Resistensi */}
          <rect x="372" y="29" width="130" height="82" rx="10" fill="#FDF3F0" stroke="#EBC6BC" />
          <text x="437" y="44" textAnchor="middle" fill="#9A3623" fontSize="10" fontWeight="800">Resistensi Insulin</text>
          <rect x="382" y="66" width="110" height="8" rx="4" fill="#B2513E" />
          <rect x="404" y="60" width="18" height="20" rx="5" fill="#D9941E" />
          <text x="413" y="73" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">✕</text>
          <rect x="450" y="60" width="22" height="20" rx="5" fill="#94A3B8" />
          <circle cx="430" cy="54" r="4" fill="#D15A44" />
          <circle cx="448" cy="52" r="4" fill="#D15A44" />
          <circle cx="466" cy="55" r="4" fill="#D15A44" />
          <circle cx="482" cy="53" r="4" fill="#D15A44" />
          <text x="437" y="96" textAnchor="middle" fill="#9A3623" fontSize="8.6" fontWeight="700">Pintu tertutup</text>
          <text x="437" y="106" textAnchor="middle" fill="#7C4337" fontSize="8.2">Gula menumpuk di darah</text>

          {/* Bawah Kanan: Ambang Batas */}
          <rect x="216" y="132" width="300" height="54" rx="14" fill="#0E6257" />
          <g transform="translate(230, 141)" fill="#FFFFFF">
            <text x="0" y="12" fontSize="10" fontWeight="700" fill="#A7F3D0">Normal</text>
            <text x="0" y="27" fontSize="10.8" fontWeight="800">GDP &lt;100</text>
            <text x="88" y="12" fontSize="10" fontWeight="700" fill="#FDE68A">Prediabetes</text>
            <text x="88" y="27" fontSize="10.8" fontWeight="800">100–125</text>
            <text x="178" y="12" fontSize="10" fontWeight="700" fill="#FECACA">Diabetes</text>
            <text x="178" y="27" fontSize="10.8" fontWeight="800">≥126 mg/dL</text>
          </g>
          <text x="366" y="180" textAnchor="middle" fill="#D1FAE5" fontSize="8.6" fontWeight="600">
            Atau HbA1c ≥ 6,5% • Target kontrol umum &lt; 7,0%
          </text>
        </g>
      );

    /* ===================================================================== */
    /* MED-03: SEL DARAH MERAH / ERITROSIT (ANEMIA DEFISIENSI BESI)          */
    /* ===================================================================== */
    case 'MED-03':
      return (
        <g>
          {/* Kiri: Perbandingan Eritrosit dalam Pembuluh */}
          <rect x="0" y="0" width="290" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="145" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Perbandingan Sel Darah Merah (Eritrosit)
          </text>

          {/* Normal */}
          <circle cx="80" cy="84" r="48" fill="#FFFFFF" stroke="#1E9680" strokeWidth="2.5" />
          {[
            [62, 68], [94, 65], [79, 86], [58, 99], [100, 96], [80, 111],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="11" fill="#D9534F" stroke="#A6322E" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="4.5" fill="#F08A86" opacity="0.65" />
            </g>
          ))}
          <text x="80" y="148" textAnchor="middle" fill="#0E5C51" fontSize="10.5" fontWeight="800">Normal</text>
          <text x="80" y="161" textAnchor="middle" fill="#35685D" fontSize="9">Padat, merah cerah,</text>
          <text x="80" y="172" textAnchor="middle" fill="#35685D" fontSize="9">kaya oksigen (O₂)</text>

          {/* Anemia */}
          <circle cx="210" cy="84" r="48" fill="#FFFFFF" stroke="#D15A44" strokeWidth="2.5" />
          {[
            [192, 72], [224, 70], [208, 92], [190, 102], [228, 100],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7.5" fill="#F3A6A0" stroke="#C96F69" strokeWidth="1.1" />
              <circle cx={cx} cy={cy} r="4" fill="#FFF2F1" />
            </g>
          ))}
          <text x="210" y="148" textAnchor="middle" fill="#9E3A28" fontSize="10.5" fontWeight="800">Anemia Besi</text>
          <text x="210" y="161" textAnchor="middle" fill="#7A443A" fontSize="9">Lebih kecil &amp; pucat,</text>
          <text x="210" y="172" textAnchor="middle" fill="#7A443A" fontSize="9">oksigen berkurang (5L)</text>

          {/* Kanan: Sinergi Fe + Vitamin C & Ambang Hb */}
          <rect x="302" y="0" width="214" height="106" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="409" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Kunci Penyerapan Zat Besi
          </text>
          <circle cx="348" cy="54" r="21" fill="#0F6B5E" />
          <text x="348" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">Fe²⁺</text>
          <text x="348" y="88" textAnchor="middle" fill="#2A5E54" fontSize="8.8" fontWeight="700">Zat Besi</text>

          <text x="387" y="60" textAnchor="middle" fill="#137C6D" fontSize="18" fontWeight="800">+</text>

          {/* Ikon irisan jeruk Vitamin C */}
          <circle cx="426" cy="54" r="21" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="426" cy="54" r="15" fill="#FEF3C7" />
          <g stroke="#F59E0B" strokeWidth="1.5">
            <line x1="426" y1="39" x2="426" y2="69" />
            <line x1="411" y1="54" x2="441" y2="54" />
            <line x1="415" y1="43" x2="437" y2="65" />
            <line x1="437" y1="43" x2="415" y2="65" />
          </g>
          <text x="426" y="88" textAnchor="middle" fill="#925408" fontSize="8.8" fontWeight="700">Vitamin C</text>

          <text x="478" y="51" textAnchor="middle" fill="#0E6257" fontSize="10" fontWeight="800">Serap</text>
          <text x="478" y="63" textAnchor="middle" fill="#0E6257" fontSize="10" fontWeight="800">Optimal!</text>
          <text x="409" y="100" textAnchor="middle" fill="#9A3623" fontSize="8.4" fontWeight="600">
            Jeda teh/kopi 1–2 jam setelah makan
          </text>

          <rect x="302" y="116" width="214" height="70" rx="14" fill="#EFF9F5" stroke="#BBE0D2" />
          <text x="316" y="135" fill="#0C4F46" fontSize="10.2" fontWeight="800">Batas Normal Hb (WHO)</text>
          <text x="316" y="152" fill="#18544A" fontSize="9.8" fontWeight="700">• Perempuan: ≥ 12,0 g/dL</text>
          <text x="316" y="166" fill="#18544A" fontSize="9.8" fontWeight="700">• Laki-laki ≥15 th: ≥ 13,0 g/dL</text>
          <text x="316" y="179" fill="#3B6E63" fontSize="8.6">Program: 1 TTD / minggu (remaja putri)</text>
        </g>
      );

    /* ===================================================================== */
    /* MED-04: ESOFAGUS & LAMBUNG (GERD VS GASTRITIS)                        */
    /* ===================================================================== */
    case 'MED-04':
      return (
        <g>
          {/* Kiri: Organ Esofagus & Lambung Anatomis */}
          <rect x="0" y="0" width="236" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="118" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Kerongkongan &amp; Lambung
          </text>
          <circle cx="116" cy="100" r="64" fill="#FFFFFF" stroke="#D1EAE0" />

          {/* Esofagus (tabung) */}
          <rect x="101" y="34" width="18" height="44" rx="5" fill="#F09A84" stroke="#B4513B" strokeWidth="1.6" />
          {/* Cincin katup LES */}
          <ellipse cx="110" cy="76" rx="13" ry="4.5" fill="#D9941E" stroke="#96620B" strokeWidth="1.2" />
          {/* Badan Lambung berbentuk J */}
          <path
            d="M100 78 C78 78 66 96 70 119 C75 144 102 156 128 148 C147 142 158 124 158 108 C158 98 150 93 142 98 C134 103 130 114 118 115 C106 116 105 103 119 88 L119 78 Z"
            fill="#F2A490"
            stroke="#B4513B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Cairan asam lambung di dasar */}
          <path
            d="M78 125 Q102 119 124 126 Q139 130 147 124 C142 138 128 146 112 146 C94 146 82 137 78 125 Z"
            fill="#E8B83A"
            opacity="0.72"
          />
          {/* Bercak radang gastritis */}
          <ellipse cx="89" cy="112" rx="8" ry="6" fill="#C9412C" opacity="0.75" />
          {/* Panah refluks asam naik (GERD) */}
          <path d="M110 100 V46 M105 53 L110 46 L115 53" fill="none" stroke="#C9412C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Callout label */}
          <line x1="120" y1="54" x2="152" y2="54" stroke="#A63420" strokeWidth="1.2" />
          <text x="155" y="57" fill="#A63420" fontSize="9" fontWeight="800">GERD ↑</text>
          <line x1="124" y1="76" x2="152" y2="76" stroke="#8C5B0A" strokeWidth="1.2" />
          <text x="155" y="79" fill="#8C5B0A" fontSize="8.8" fontWeight="700">Katup LES</text>
          <line x1="81" y1="112" x2="54" y2="112" stroke="#A63420" strokeWidth="1.2" />
          <text x="50" y="110" textAnchor="end" fill="#A63420" fontSize="8.6" fontWeight="800">Radang</text>
          <text x="50" y="120" textAnchor="end" fill="#A63420" fontSize="8.2">(Maag)</text>

          <text x="118" y="177" textAnchor="middle" fill="#326359" fontSize="9.2" fontWeight="600">
            Dua lokasi berbeda, pemicu saling terkait
          </text>

          {/* Kanan: Perbandingan Kartu GERD vs Gastritis */}
          <rect x="248" y="0" width="268" height="62" rx="12" fill="#FDF3F0" stroke="#EBC6BC" />
          <text x="262" y="19" fill="#9E3A28" fontSize="11.2" fontWeight="800">1. GERD (Refluks Asam)</text>
          <text x="262" y="36" fill="#5D3730" fontSize="9.8">Katup LES lemah → asam naik ke dada.</text>
          <text x="262" y="50" fill="#8A3424" fontSize="9.4" fontWeight="700">Gejala khas: dada panas (heartburn) &amp; pahit.</text>

          <rect x="248" y="70" width="268" height="62" rx="12" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="262" y="89" fill="#0C4F46" fontSize="11.2" fontWeight="800">2. Gastritis (Radang Lambung)</text>
          <text x="262" y="106" fill="#2A5E54" fontSize="9.8">Iritasi lapisan dinding dalam lambung.</text>
          <text x="262" y="120" fill="#0F6357" fontSize="9.4" fontWeight="700">Gejala khas: nyeri perih ulu hati &amp; kembung.</text>

          <rect x="248" y="140" width="268" height="46" rx="12" fill="#0E6257" />
          <text x="382" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">
            Aturan Emas: Jeda 2–3 Jam Sebelum Tidur
          </text>
          <text x="382" y="175" textAnchor="middle" fill="#D1FAE5" fontSize="9">
            Makan porsi kecil • Tidur miring kiri • Kurangi pemicu
          </text>
        </g>
      );

    /* ===================================================================== */
    /* KIA-01: ASI EKSKLUSIF & MPASI ADEKUAT                                 */
    /* ===================================================================== */
    case 'KIA-01':
      return (
        <g>
          {/* Kiri: Ilustrasi Ibu & Bayi Ramah */}
          <rect x="0" y="0" width="176" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <circle cx="88" cy="84" r="54" fill="#FFFFFF" stroke="#CBE7DC" />
          {/* Hati lembut */}
          <path d="M88 44 C82 36 69 40 71 49 C73 56 88 64 88 64 C88 64 103 56 105 49 C107 40 94 36 88 44 Z" fill="#E88B7D" />
          {/* Siluet ibu memeluk bayi */}
          <circle cx="72" cy="78" r="12" fill="#F3C5A2" stroke="#147C6D" strokeWidth="1.5" />
          <path d="M58 118 C58 98 66 90 80 90 C90 90 98 98 104 106 C100 120 82 128 58 118 Z" fill="#158373" />
          <circle cx="102" cy="96" r="9.5" fill="#F6CAA8" stroke="#1E9B85" strokeWidth="1.4" />
          <path d="M86 116 C92 104 114 102 120 114 C112 124 96 124 86 116 Z" fill="#82CBB4" />
          <text x="88" y="156" textAnchor="middle" fill="#0C4F46" fontSize="11" fontWeight="800">1.000 HPK Emas</text>
          <text x="88" y="170" textAnchor="middle" fill="#35685D" fontSize="9">Lanjutkan ASI hingga ≥2 th</text>

          {/* Kanan: 4 Tangga Usia MPASI */}
          <text x="190" y="16" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Tahapan Tekstur &amp; Porsi (WHO / IDAI)
          </text>
          {[
            { age: '0–6 Bln', title: 'ASI Eksklusif', desc: 'Hanya ASI (8–12×/hari)', h: 66, y: 120, fill: '#2B9A85' },
            { age: '6–8 Bln', title: 'Bubur Kental', desc: '½ mangkuk • 2–3×', h: 92, y: 94, fill: '#1F8874' },
            { age: '9–11 Bln', title: 'Cincang Halus', desc: '½–¾ mangkuk • 3–4×', h: 118, y: 68, fill: '#157564' },
            { age: '12–23 Bln', title: 'Menu Keluarga', desc: '¾–1 mangkuk • 3–4×', h: 144, y: 42, fill: '#0C5D50' },
          ].map((st, idx) => {
            const x = 190 + idx * 82;
            return (
              <g key={st.age}>
                <rect x={x} y={st.y} width="76" height={st.h} rx="12" fill={st.fill} />
                <text x={x + 38} y={st.y + 20} textAnchor="middle" fill="#A7F3D0" fontSize="9.5" fontWeight="800">
                  {st.age}
                </text>
                <text x={x + 38} y={st.y + 36} textAnchor="middle" fill="#FFFFFF" fontSize="9.3" fontWeight="800">
                  {st.title}
                </text>
                <text x={x + 38} y={st.y + 50} textAnchor="middle" fill="#E6FAF2" fontSize="7.8">
                  {st.desc}
                </text>
              </g>
            );
          })}
          {/* Badge 4 Syarat */}
          <rect x="190" y="24" width="234" height="14" rx="5" fill="none" />
          <text x="190" y="34" fill="#35685D" fontSize="9" fontWeight="700">
            4 Syarat: Tepat Waktu • Adekuat • Aman • Responsif
          </text>
        </g>
      );

    /* ===================================================================== */
    /* KIA-02: RAHIM (UTERUS) & SIKLUS HAID (DISMENORE)                      */
    /* ===================================================================== */
    case 'KIA-02':
      return (
        <g>
          {/* Kiri: Ilustrasi Rahim & Ovarium Ramah */}
          <rect x="0" y="0" width="246" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="123" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Organ Rahim &amp; Ovarium
          </text>
          <circle cx="123" cy="96" r="62" fill="#FFFFFF" stroke="#D1EAE0" />

          {/* Tuba falopi kiri & kanan */}
          <path
            d="M104 72 C82 62 66 72 64 88 M142 72 C164 62 180 72 182 88"
            fill="none"
            stroke="#E38B7E"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Ovarium kiri & kanan */}
          <ellipse cx="70" cy="98" rx="11" ry="8" fill="#1E9680" stroke="#0F6355" strokeWidth="1.4" />
          <ellipse cx="176" cy="98" rx="11" ry="8" fill="#1E9680" stroke="#0F6355" strokeWidth="1.4" />
          {/* Badan Rahim (Uterus) */}
          <path
            d="M98 70 C106 60 140 60 148 70 C152 84 140 106 131 118 L131 138 C131 142 115 142 115 138 L115 118 C106 106 94 84 98 70 Z"
            fill="#E9968A"
            stroke="#B45346"
            strokeWidth="1.8"
          />
          {/* Rongga endometrium */}
          <path d="M108 77 Q123 73 138 77 Q131 99 123 111 Q115 99 108 77 Z" fill="#FDE6E2" />
          {/* Garis gelombang kontraksi halus */}
          <path d="M88 86 Q83 94 88 102 M158 86 Q163 94 158 102" fill="none" stroke="#C9523D" strokeWidth="2.2" strokeLinecap="round" />

          <text x="123" y="156" textAnchor="middle" fill="#9E3A28" fontSize="9.2" fontWeight="700">
            Prostaglandin tinggi → otot berkontraksi
          </text>
          <text x="123" y="170" textAnchor="middle" fill="#35685D" fontSize="8.8">
            Ovarium (teal) • Rahim (koral)
          </text>

          {/* Kanan: Siklus Normal & Reda Nyeri */}
          <rect x="258" y="0" width="258" height="84" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="272" y="20" fill="#0C4F46" fontSize="11.2" fontWeight="800">Siklus Menstruasi Normal (FIGO)</text>
          <rect x="272" y="30" width="108" height="42" rx="10" fill="#EFF9F5" stroke="#BBE0D2" />
          <text x="326" y="49" textAnchor="middle" fill="#0D5D51" fontSize="13.5" fontWeight="800">24–38 Hari</text>
          <text x="326" y="63" textAnchor="middle" fill="#35685D" fontSize="8.5">Jarak antar haid</text>

          <rect x="392" y="30" width="108" height="42" rx="10" fill="#EFF9F5" stroke="#BBE0D2" />
          <text x="446" y="49" textAnchor="middle" fill="#0D5D51" fontSize="13.5" fontWeight="800">3–7 Hari</text>
          <text x="446" y="63" textAnchor="middle" fill="#35685D" fontSize="8.5">Durasi perdarahan</text>

          <rect x="258" y="94" width="258" height="92" rx="14" fill="#0E6257" />
          <text x="274" y="116" fill="#A7F3D0" fontSize="10.2" fontWeight="800">LANGKAH REDA NYERI AMAN</text>
          <text x="274" y="135" fill="#FFFFFF" fontSize="10.2" fontWeight="600">✓ Kompres hangat (~40°C) di perut bawah</text>
          <text x="274" y="152" fill="#FFFFFF" fontSize="10.2" fontWeight="600">✓ Peregangan / yoga ringan &amp; cukup tidur</text>
          <text x="274" y="169" fill="#FDE68A" fontSize="9.4" fontWeight="700">⚠ Nyeri sampai pingsan? Cek ke dokter Sp.OG</text>
        </g>
      );

    /* ===================================================================== */
    /* PSI-01: OTAK & RITME KORTISOL–MELATONIN (STRES & TIDUR)               */
    /* ===================================================================== */
    case 'PSI-01':
      return (
        <g>
          {/* Kiri: Ilustrasi Otak Ramah */}
          <rect x="0" y="0" width="224" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="112" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Otak &amp; Respons Stres
          </text>
          <circle cx="112" cy="96" r="58" fill="#FFFFFF" stroke="#D1EAE0" />

          {/* Batang otak */}
          <path d="M112 126 L108 144 C108 147 120 147 120 144 L124 126 Z" fill="#9BC8B9" stroke="#1E6B5E" strokeWidth="1.4" />
          {/* Serebelum */}
          <ellipse cx="136" cy="122" rx="15" ry="10" fill="#B6DFD0" stroke="#1E6B5E" strokeWidth="1.4" />
          {/* Korteks serebri (otak) */}
          <path
            d="M72 104 C62 100 60 83 70 74 C70 60 85 50 100 54 C112 45 133 49 140 62 C154 65 161 81 153 96 C158 109 147 122 132 120 C122 128 104 129 94 122 C80 124 69 116 72 104 Z"
            fill="#82CBB4"
            stroke="#136356"
            strokeWidth="1.8"
          />
          {/* Lipatan girus halus */}
          <path
            d="M84 74 Q96 68 106 78 M116 66 Q128 64 134 76 M80 96 Q94 90 104 100 M122 92 Q136 86 144 96"
            fill="none"
            stroke="#0F5449"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Sorotan Amigdala (alarm stres) */}
          <circle cx="109" cy="100" r="8" fill="#E07A5F" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="115" y1="95" x2="148" y2="56" stroke="#A63E28" strokeWidth="1.2" />
          <text x="150" y="54" fill="#A63E28" fontSize="8.8" fontWeight="800">Amigdala</text>

          <text x="112" y="168" textAnchor="middle" fill="#2A5E54" fontSize="9.2" fontWeight="600">
            Alarm stres memicu hormon kortisol
          </text>

          {/* Kanan: Kurva Kortisol (Siang) vs Melatonin (Malam) */}
          <rect x="236" y="0" width="280" height="118" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="250" y="19" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Ritme Tidur Sehat (24 Jam)
          </text>
          {/* Kurva */}
          <line x1="252" y1="92" x2="500" y2="92" stroke="#B6DFD0" strokeWidth="1.5" />
          {/* Kortisol (puncak pagi) */}
          <path d="M254 84 Q306 28 366 76 T498 86" fill="none" stroke="#E08B2E" strokeWidth="2.8" strokeLinecap="round" />
          {/* Melatonin (puncak malam) */}
          <path d="M254 88 Q326 90 388 76 Q442 28 498 62" fill="none" stroke="#137C6D" strokeWidth="2.8" strokeLinecap="round" />
          {/* Legenda */}
          <circle cx="262" cy="106" r="4" fill="#E08B2E" />
          <text x="270" y="109.5" fill="#8C5310" fontSize="8.8" fontWeight="700">Kortisol (Pagi/Siang)</text>
          <circle cx="382" cy="106" r="4" fill="#137C6D" />
          <text x="390" y="109.5" fill="#0E5A50" fontSize="8.8" fontWeight="700">Melatonin (Malam/Tidur)</text>

          {/* Kartu target tidur */}
          <rect x="236" y="128" width="134" height="58" rx="12" fill="#0E6257" />
          <text x="303" y="150" textAnchor="middle" fill="#A7F3D0" fontSize="9.2" fontWeight="700">Durasi Tidur Ideal</text>
          <text x="303" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">7–9 Jam</text>
          <text x="303" y="180" textAnchor="middle" fill="#D1FAE5" fontSize="8">Dewasa (Remaja 8–10 jam)</text>

          <rect x="382" y="128" width="134" height="58" rx="12" fill="#EFF9F5" stroke="#BBE0D2" />
          <text x="449" y="150" textAnchor="middle" fill="#18544A" fontSize="9.2" fontWeight="700">Napas Penenang</text>
          <text x="449" y="168" textAnchor="middle" fill="#0C4F46" fontSize="14" fontWeight="800">4 – 7 – 8</text>
          <text x="449" y="180" textAnchor="middle" fill="#3B6E63" fontSize="8">Tarik • Tahan • Hembus</text>
        </g>
      );

    /* ===================================================================== */
    /* KLINIK-01: PENAMPANG KULIT & FOLIKEL (JERAWAT & SKIN BARRIER)         */
    /* ===================================================================== */
    case 'KLINIK-01':
      return (
        <g>
          {/* Kiri: Penampang Kulit */}
          <rect x="0" y="0" width="290" height="186" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="145" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.5" fontWeight="800">
            Penampang Kulit &amp; Pori-Pori
          </text>

          {/* Panel Kulit Sehat */}
          <rect x="14" y="30" width="124" height="114" rx="12" fill="#FFFFFF" stroke="#1E9680" strokeWidth="2" />
          <rect x="20" y="64" width="112" height="18" rx="4" fill="#F5D3B8" stroke="#D29E76" />
          <rect x="20" y="82" width="112" height="54" rx="4" fill="#FCE5D4" />
          {/* Pola bata skin barrier rapat */}
          <g stroke="#B87F56" strokeWidth="1">
            <line x1="20" y1="73" x2="132" y2="73" />
            <line x1="42" y1="64" x2="42" y2="73" />
            <line x1="70" y1="64" x2="70" y2="73" />
            <line x1="98" y1="64" x2="98" y2="73" />
            <line x1="56" y1="73" x2="56" y2="82" />
            <line x1="84" y1="73" x2="84" y2="82" />
            <line x1="112" y1="73" x2="112" y2="82" />
          </g>
          {/* Perisai air / kelembapan */}
          <text x="76" y="49" textAnchor="middle" fill="#0E6257" fontSize="9.2" fontWeight="800">Skin Barrier Rapat</text>
          <text x="76" y="112" textAnchor="middle" fill="#18685B" fontSize="9" fontWeight="700">pH 4,5–5,5</text>
          <text x="76" y="160" textAnchor="middle" fill="#0E5C51" fontSize="10" fontWeight="800">Sehat &amp; Lembap</text>
          <text x="76" y="173" textAnchor="middle" fill="#35685D" fontSize="8.5">Pori bersih, iritan tertahan</text>

          {/* Panel Jerawat / Pori Tersumbat */}
          <rect x="152" y="30" width="124" height="114" rx="12" fill="#FFFFFF" stroke="#D15A44" strokeWidth="2" />
          <path d="M158 66 Q198 66 214 52 Q230 66 270 66 L270 136 L158 136 Z" fill="#FBE1D4" stroke="#C96D56" />
          {/* Folikel tersumbat */}
          <path d="M204 59 C202 88 200 108 214 122 C228 108 226 88 224 59 Z" fill="#E8A938" opacity="0.6" />
          <circle cx="214" cy="60" r="8" fill="#F2C94C" stroke="#B7791F" strokeWidth="1.4" />
          <circle cx="214" cy="74" r="14" fill="#D15A44" opacity="0.35" />
          <text x="214" y="45" textAnchor="middle" fill="#9E3A28" fontSize="9.2" fontWeight="800">Pori Tersumbat</text>
          <text x="214" y="160" textAnchor="middle" fill="#9E3A28" fontSize="10" fontWeight="800">Jerawat (Inflamasi)</text>
          <text x="214" y="173" textAnchor="middle" fill="#7A443A" fontSize="8.5">Sebum + sel mati + bakteri</text>

          {/* Kanan: 3 Langkah Basic Skincare */}
          <rect x="302" y="0" width="214" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="409" y="21" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Basic Skincare 3 Langkah
          </text>
          {[
            { n: '1', t: 'Gentle Cleanser', d: 'Cuci lembut 2×/hari (pH aman)' },
            { n: '2', t: 'Moisturizer', d: 'Ceramide / panthenol non-komedogenik' },
            { n: '3', t: 'Sunscreen SPF ≥30', d: 'Lindungi kulit setiap pagi' },
          ].map((s, i) => (
            <g key={s.n} transform={`translate(316, ${34 + i * 40})`}>
              <rect width="186" height="33" rx="10" fill="#EFF9F5" stroke="#BBE0D2" />
              <circle cx="17" cy="16.5" r="10" fill="#137C6D" />
              <text x="17" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{s.n}</text>
              <text x="34" y="14.5" fill="#0C4F46" fontSize="9.8" fontWeight="800">{s.t}</text>
              <text x="34" y="26" fill="#35685D" fontSize="8.2">{s.d}</text>
            </g>
          ))}
          <text x="409" y="173" textAnchor="middle" fill="#9A3623" fontSize="9" fontWeight="700">
            ✕ Jangan dipencet (cegah bekas bopeng)
          </text>
        </g>
      );

    /* ===================================================================== */
    /* KLINIK-02: BOLA MATA ANATOMIS (MIOPIA & MATA DIGITAL)                 */
    /* ===================================================================== */
    case 'KLINIK-02':
      return (
        <g>
          {/* Normal Eye */}
          <rect x="0" y="0" width="252" height="130" rx="14" fill="#F2FAF6" stroke="#CBE7DC" />
          <text x="126" y="19" textAnchor="middle" fill="#0C4F46" fontSize="11.2" fontWeight="800">
            Mata Normal (Emetropia)
          </text>
          {/* Saraf optik */}
          <rect x="210" y="62" width="26" height="16" rx="5" fill="#F2D0A9" stroke="#157F6F" strokeWidth="1.4" />
          <ellipse cx="158" cy="70" rx="56" ry="36" fill="#FFFFFF" stroke="#157F6F" strokeWidth="2.8" />
          {/* Iris & Lensa */}
          <ellipse cx="106" cy="70" rx="7" ry="19" fill="#82CBB4" stroke="#0E6257" strokeWidth="1.8" />
          {/* Retina highlight */}
          <path d="M196 42 A54 35 0 0 1 196 98" fill="none" stroke="#1E9680" strokeWidth="4" strokeLinecap="round" />
          {/* Berkas cahaya */}
          <path d="M24 56 L106 56 L212 70 M24 84 L106 84 L212 70" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <circle cx="212" cy="70" r="4.5" fill="#0B584E" />
          <text x="126" y="120" textAnchor="middle" fill="#146054" fontSize="9.5" fontWeight="700">
            Cahaya jatuh tepat di retina → Jelas
          </text>

          {/* Myopic Eye */}
          <rect x="264" y="0" width="252" height="130" rx="14" fill="#FDF3F0" stroke="#EBC6BC" />
          <text x="390" y="19" textAnchor="middle" fill="#9A3623" fontSize="11.2" fontWeight="800">
            Miopia (Bola Mata Memanjang)
          </text>
          <rect x="480" y="62" width="24" height="16" rx="5" fill="#F2D0A9" stroke="#C9523D" strokeWidth="1.4" />
          <ellipse cx="422" cy="70" rx="64" ry="36" fill="#FFFFFF" stroke="#C9523D" strokeWidth="2.8" />
          <ellipse cx="362" cy="70" rx="7" ry="19" fill="#F3B2A4" stroke="#A63A26" strokeWidth="1.8" />
          <path d="M466 42 A62 35 0 0 1 466 98" fill="none" stroke="#C9523D" strokeWidth="4" strokeLinecap="round" />
          <path d="M286 56 L362 56 L448 70 M286 84 L362 84 L448 70" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <circle cx="448" cy="70" r="4.5" fill="#A63420" />
          <text x="390" y="120" textAnchor="middle" fill="#9A3623" fontSize="9.5" fontWeight="700">
            Fokus di depan retina → Jauh buram
          </text>

          {/* Bawah: Aturan 20-20-20 & Outdoor */}
          <rect x="0" y="140" width="516" height="46" rx="12" fill="#0E6257" />
          <text x="258" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
            Aturan 20–20–20 &amp; Aktivitas Luar Ruang ≥ 2 Jam/Hari
          </text>
          <text x="258" y="175" textAnchor="middle" fill="#D1FAE5" fontSize="9.2">
            Tiap 20 menit layar → lihat objek sejauh 6 meter (20 kaki) selama 20 detik
          </text>
        </g>
      );

    /* ===================================================================== */
    /* KLINIK-03: TULANG BELAKANG & POSTUR (LOW BACK PAIN)                   */
    /* ===================================================================== */
    case 'KLINIK-03':
      return (
        <g>
          {/* Kiri: Duduk Membungkuk vs Tegak */}
          <rect x="0" y="0" width="164" height="186" rx="14" fill="#FDF3F0" stroke="#EBC6BC" />
          <text x="82" y="19" textAnchor="middle" fill="#9A3623" fontSize="10.8" fontWeight="800">
            ✕ Duduk Membungkuk
          </text>
          {/* Kursi */}
          <path d="M48 118 H108 M52 118 V152 M102 118 V152 M48 80 V118" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Siluet bungkuk */}
          <circle cx="102" cy="52" r="11" fill="#D15A44" />
          <path d="M96 63 C72 72 68 96 76 112 L114 112 L120 148" fill="none" stroke="#C9523D" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          {/* Titik nyeri merah di pinggang */}
          <circle cx="74" cy="106" r="11" fill="#EF4444" fillOpacity="0.28" stroke="#DC2626" strokeWidth="1.5" />
          <text x="82" y="170" textAnchor="middle" fill="#9A3623" fontSize="9.2" fontWeight="700">Beban diskus 1,5–2× lipat!</text>

          <rect x="176" y="0" width="164" height="186" rx="14" fill="#F2FAF6" stroke="#1E9680" strokeWidth="1.8" />
          <text x="258" y="19" textAnchor="middle" fill="#0C4F46" fontSize="10.8" fontWeight="800">
            ✓ Duduk Tegak Netral
          </text>
          <path d="M224 118 H284 M228 118 V152 M278 118 V152 M224 72 V118" stroke="#64A899" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Bantal penopang lumbar */}
          <ellipse cx="231" cy="100" rx="5" ry="12" fill="#F59E0B" />
          {/* Siluet tegak */}
          <circle cx="244" cy="48" r="11" fill="#137C6D" />
          <path d="M244 60 L242 112 L286 112 L286 148" fill="none" stroke="#158373" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <text x="258" y="170" textAnchor="middle" fill="#0E5C51" fontSize="9.2" fontWeight="700">Lutut 90° • Topang pinggang</text>

          {/* Kanan: Detail Vertebra & Diskus + Tips */}
          <rect x="352" y="0" width="164" height="186" rx="14" fill="#FFFFFF" stroke="#CBE7DC" />
          <text x="434" y="19" textAnchor="middle" fill="#0C4F46" fontSize="10.8" fontWeight="800">
            Ruas Tulang Belakang
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(402, ${32 + i * 24})`}>
              <rect width="50" height="14" rx="4" fill="#E6F4EE" stroke="#157F6F" strokeWidth="1.5" />
              <rect x="50" y="4" width="12" height="6" rx="2" fill="#BBE0D2" />
              {i < 3 && (
                <rect x="4" y="16" width="42" height="6" rx="3" fill={i === 2 ? '#D9941E' : '#249D87'} />
              )}
            </g>
          ))}
          <text x="434" y="142" textAnchor="middle" fill="#0E5C51" fontSize="9.2" fontWeight="800">
            Berdiri tiap 45–60 mnt
          </text>
          <text x="434" y="156" textAnchor="middle" fill="#35685D" fontSize="8.6">
            Tetap aktif bergerak ringan,
          </text>
          <text x="434" y="168" textAnchor="middle" fill="#35685D" fontSize="8.6">
            latih otot core 2–3×/minggu
          </text>
        </g>
      );

    default:
      return null;
  }
}
