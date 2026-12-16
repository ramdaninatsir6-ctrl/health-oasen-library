import React, { useId } from 'react';

export type EducatorVariant = 'doctor-female' | 'doctor-male' | 'nurse-hijab' | 'nutritionist';

interface EducatorSceneProps {
  variant: EducatorVariant;
  speechText: string;
  boardBadge: string;
  boardTitle: string;
  boardSubtitle: string;
  children: React.ReactNode;
}

/**
 * Karakter tenaga kesehatan / edukator medis bergaya vektor editorial ramah,
 * berdiri di sisi kiri (x: 42..220) dan menunjuk papan infografis di x: 244.
 */
const EducatorFigure: React.FC<{ variant: EducatorVariant }> = ({ variant }) => {
  const palette = {
    'nurse-hijab': {
      skin: '#F3C5A2',
      skinShade: '#E2AC85',
      scrub: '#147D6E',
      scrubDark: '#0E5D52',
      hijab: '#1D9482',
      hijabShade: '#136B5E',
      hair: '#1F3A36',
      coat: '#FFFFFF',
      coatShade: '#E6F3EE',
      pants: '#0F4D44',
      glasses: false,
      hijabOn: true,
      male: false,
      badgeAccent: '#F59E0B',
    },
    'doctor-female': {
      skin: '#F6CAA8',
      skinShade: '#E3B08A',
      scrub: '#1F8E7D',
      scrubDark: '#14675A',
      hijab: '',
      hijabShade: '',
      hair: '#1D3330',
      coat: '#FFFFFF',
      coatShade: '#E7F4EF',
      pants: '#15544B',
      glasses: false,
      hijabOn: false,
      male: false,
      badgeAccent: '#14B8A6',
    },
    'doctor-male': {
      skin: '#EBB892',
      skinShade: '#D69E76',
      scrub: '#0F6B60',
      scrubDark: '#0A4E46',
      hijab: '',
      hijabShade: '',
      hair: '#1A2E2B',
      coat: '#FFFFFF',
      coatShade: '#E5F2ED',
      pants: '#12423B',
      glasses: true,
      hijabOn: false,
      male: true,
      badgeAccent: '#0EA5A4',
    },
    nutritionist: {
      skin: '#F4C6A3',
      skinShade: '#E1AB84',
      scrub: '#268768',
      scrubDark: '#1A624B',
      hijab: '#2A9A78',
      hijabShade: '#1B7056',
      hair: '#223A35',
      coat: '#FFFFFF',
      coatShade: '#E7F5EE',
      pants: '#184F3F',
      glasses: true,
      hijabOn: false,
      male: false,
      badgeAccent: '#10B981',
    },
  }[variant];

  return (
    <g>
      {/* Bayangan lembut di lantai */}
      <ellipse cx="122" cy="306" rx="54" ry="7.5" fill="#0B544A" fillOpacity="0.13" />

      {/* Kaki & Celana */}
      <path
        d="M100 242 L95 294 C95 297 109 297 110 294 L117 244 Z"
        fill={palette.pants}
      />
      <path
        d="M126 244 L132 294 C133 297 147 297 147 294 L143 242 Z"
        fill={palette.pants}
      />
      {/* Sepatu medis rapi */}
      <path
        d="M93 293 C91 293 83 296 83 301 C83 304 86 305 94 305 L109 305 C111 305 112 303 111 299 L110 293 Z"
        fill="#0D3D36"
      />
      <path d="M84 302.5 L111 302.5" stroke="#B7E4D5" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M131 293 L148 293 L150 298 C156 299 160 301 160 304 C160 305 158 305 150 305 L133 305 C131 305 130 303 130 300 Z"
        fill="#0D3D36"
      />
      <path d="M131 302.5 L159 302.5" stroke="#B7E4D5" strokeWidth="1.8" strokeLinecap="round" />

      {/* Lengan Kanan (menunjuk ke papan infografis di kanan) */}
      <path
        d="M148 158 C168 156 184 148 206 135"
        stroke={palette.coat}
        strokeWidth="19"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M148 158 C168 156 184 148 206 135"
        stroke="#C4E3D8"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* Manset scrub */}
      <path d="M198 139.5 L206 135" stroke={palette.scrub} strokeWidth="16" strokeLinecap="round" />
      {/* Tongkat penunjuk (pointer) mengarah ke papan */}
      <line
        x1="210"
        y1="133"
        x2="258"
        y2="112"
        stroke="#0E5C51"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="259" cy="111.5" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.4" />
      {/* Tangan kanan memegang pointer */}
      <circle cx="210" cy="133" r="8.5" fill={palette.skin} />
      <path d="M214 130 L220 127" stroke={palette.skinShade} strokeWidth="2.5" strokeLinecap="round" />

      {/* Rambut belakang (jika tidak berhijab & perempuan) */}
      {!palette.hijabOn && !palette.male && (
        <g>
          <circle cx="101" cy="96" r="14" fill={palette.hair} />
          <path
            d="M93 108 C90 126 95 140 105 144 L139 144 C147 139 151 124 148 106 Z"
            fill={palette.hair}
          />
        </g>
      )}

      {/* Hijab bagian belakang & bahu (jika berhijab) */}
      {palette.hijabOn && (
        <path
          d="M91 108 C88 129 90 148 100 158 C112 164 132 164 144 157 C153 147 154 128 150 108 C146 86 134 78 121 78 C105 78 94 88 91 108 Z"
          fill={palette.hijab}
        />
      )}

      {/* Badan dalam (Scrub teal/sage) */}
      <path
        d="M94 148 C94 141 105 137 121 137 C138 137 149 141 149 148 L153 248 L91 248 Z"
        fill={palette.scrub}
      />

      {/* Jas Dokter / Edukator Putih */}
      <path
        d="M92 146 C96 140 104 137 112 137 L121 174 L131 137 C139 137 147 140 151 146 L160 250 C160 255 156 258 150 258 L128 258 L126 196 L118 196 L116 258 L93 258 C87 258 83 255 83 250 Z"
        fill={palette.coat}
        stroke="#BFE0D5"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Bayangan sisi dalam jas */}
      <path d="M118 196 L116 257 L122 257 L122 196 Z" fill={palette.coatShade} />
      <path d="M122 196 L122 257 L127 257 L126 196 Z" fill={palette.coatShade} />
      {/* Kerah jas V */}
      <path d="M111 137 L104 158 L113 163 L121 176" fill={palette.coatShade} stroke="#B8DBD0" strokeWidth="1.1" />
      <path d="M132 137 L139 158 L130 163 L121 176" fill={palette.coatShade} stroke="#B8DBD0" strokeWidth="1.1" />
      {/* Kancing jas */}
      <circle cx="122" cy="186" r="2.2" fill="#9BC8B9" />
      <circle cx="122" cy="204" r="2.2" fill="#9BC8B9" />
      {/* Kantong jas & pulpen */}
      <rect x="92" y="212" width="18" height="22" rx="4" fill={palette.coatShade} stroke="#BEDFD4" strokeWidth="1" />
      <rect x="133" y="212" width="18" height="22" rx="4" fill={palette.coatShade} stroke="#BEDFD4" strokeWidth="1" />
      <line x1="138" y1="205" x2="138" y2="215" stroke={palette.scrub} strokeWidth="2.4" strokeLinecap="round" />
      {/* Name tag / ID badge */}
      <rect x="132" y="171" width="17" height="12" rx="2.5" fill="#F0FAF6" stroke="#9ACBB9" strokeWidth="1" />
      <rect x="134.5" y="174" width="4.5" height="6" rx="1" fill={palette.badgeAccent} />
      <line x1="141" y1="175.5" x2="146.5" y2="175.5" stroke="#155D52" strokeWidth="1.2" />
      <line x1="141" y1="178.5" x2="145" y2="178.5" stroke="#4D8A7E" strokeWidth="1.2" />

      {/* Stetoskop melingkar di leher */}
      <path
        d="M106 139 C100 156 101 178 111 186 C116 190 120 190 121 190 C125 190 131 186 135 178 C140 167 139 152 135 139"
        fill="none"
        stroke="#0C4A42"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="105" cy="176" r="6" fill="#D5EFE6" stroke="#0C4A42" strokeWidth="2.2" />
      <circle cx="105" cy="176" r="2.2" fill="#0C4A42" />
      <circle cx="136" cy="164" r="2.2" fill="#64B5A3" />

      {/* Leher */}
      <rect x="114" y="124" width="14" height="18" rx="6" fill={palette.skin} />
      <path d="M114 128 C118 133 125 133 128 128 L128 134 C124 137 118 137 114 134 Z" fill={palette.skinShade} opacity="0.55" />

      {/* Telinga (jika tidak berhijab) */}
      {!palette.hijabOn && (
        <>
          <circle cx="98" cy="107" r="4.5" fill={palette.skin} />
          <circle cx="144" cy="107" r="4.5" fill={palette.skin} />
        </>
      )}

      {/* Kepala / Wajah */}
      <rect x="99" y="83" width="44" height="48" rx="22" fill={palette.skin} />

      {/* Hijab bagian depan membingkai wajah */}
      {palette.hijabOn && (
        <g>
          <path
            d="M95 106 C95 86 106 78 121 78 C136 78 147 86 147 106 C145 96 136 89 121 89 C106 89 97 96 95 106 Z"
            fill={palette.hijabShade}
          />
          <path
            d="M96 104 C95 123 102 134 115 139 C125 142 139 140 146 128 C147 120 147 111 146 104 C144 121 135 131 121 131 C107 131 98 121 96 104 Z"
            fill={palette.hijab}
          />
          {/* Lipatan lembut hijab di dada */}
          <path
            d="M101 134 C112 149 131 149 142 135 C144 146 136 157 121 157 C106 157 98 147 101 134 Z"
            fill={palette.hijab}
            stroke={palette.hijabShade}
            strokeWidth="1"
          />
        </g>
      )}

      {/* Rambut depan (non-hijab) */}
      {!palette.hijabOn && palette.male && (
        <path
          d="M98 103 C97 84 107 76 121 76 C135 76 145 83 145 102 C141 93 135 89 127 89 C120 89 114 93 108 92 C103 91 100 96 98 103 Z"
          fill={palette.hair}
        />
      )}
      {!palette.hijabOn && !palette.male && (
        <path
          d="M98 106 C97 85 107 76 121 76 C136 76 145 85 144 105 C139 95 131 91 123 91 C116 96 106 98 98 106 Z"
          fill={palette.hair}
        />
      )}

      {/* Alis & Mata ramah */}
      <path d="M109 101 Q113 98.5 117 100.5" stroke="#1E3632" strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <path d="M126 100.5 Q130 98.5 134 101" stroke="#1E3632" strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <circle cx="113" cy="107" r="2.4" fill="#162C28" />
      <circle cx="130" cy="107" r="2.4" fill="#162C28" />
      <circle cx="113.8" cy="106.1" r="0.8" fill="#FFFFFF" />
      <circle cx="130.8" cy="106.1" r="0.8" fill="#FFFFFF" />

      {/* Kacamata tipis (jika ada) */}
      {palette.glasses && (
        <g stroke="#0E4D44" strokeWidth="1.6" fill="rgba(255,255,255,0.22)">
          <rect x="106" y="102" width="13.5" height="10" rx="4" />
          <rect x="123.5" y="102" width="13.5" height="10" rx="4" />
          <line x1="119.5" y1="106.5" x2="123.5" y2="106.5" />
        </g>
      )}

      {/* Pipi merona hangat */}
      <ellipse cx="107.5" cy="113" rx="3.8" ry="2.1" fill="#E88B7D" opacity="0.35" />
      <ellipse cx="135.5" cy="113" rx="3.8" ry="2.1" fill="#E88B7D" opacity="0.35" />

      {/* Hidung halus & Senyum hangat */}
      <path d="M121.5 107.5 L122.5 113 L120 113.8" stroke={palette.skinShade} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M114.5 117.5 Q121.5 124 128.5 117.5" stroke="#8C4A3E" strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Lengan Kiri memegang papan klip (clipboard) */}
      <path
        d="M94 156 C76 170 76 196 90 207"
        stroke={palette.coat}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M94 156 C76 170 76 196 90 207"
        stroke="#C4E3D8"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* Clipboard kecil */}
      <g transform="translate(68, 186) rotate(-14)">
        <rect x="0" y="0" width="28" height="36" rx="4.5" fill="#0E6257" stroke="#0A453D" strokeWidth="1.2" />
        <rect x="8" y="-3" width="12" height="6" rx="2" fill="#D99B26" />
        <rect x="4" y="6" width="20" height="25" rx="2" fill="#FFFFFF" />
        <line x1="7" y1="12" x2="21" y2="12" stroke="#4DAE93" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="7" y1="17" x2="19" y2="17" stroke="#9CCABB" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="22" x2="17" y2="22" stroke="#9CCABB" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Tangan kiri */}
      <circle cx="91" cy="207" r="7.8" fill={palette.skin} />
    </g>
  );
};

export const EducatorInfographicScene: React.FC<EducatorSceneProps> = ({
  variant,
  speechText,
  boardBadge,
  boardTitle,
  boardSubtitle,
  children,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `oasenBg-${uid}`;
  const headerId = `oasenHdr-${uid}`;
  const shadowId = `oasenShd-${uid}`;

  return (
    <svg
      viewBox="0 0 820 330"
      className="w-full h-auto block select-none"
      style={{ fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif' }}
      role="img"
      aria-label={`Ilustrasi edukator medis menjelaskan ${boardTitle}`}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="820" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6F5EE" />
          <stop offset="55%" stopColor="#F2FAF6" />
          <stop offset="100%" stopColor="#DEF1E8" />
        </linearGradient>
        <linearGradient id={headerId} x1="252" y1="26" x2="792" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C5D52" />
          <stop offset="60%" stopColor="#147C6D" />
          <stop offset="100%" stopColor="#219B85" />
        </linearGradient>
        <filter id={shadowId} x="-4%" y="-6%" width="108%" height="118%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0A4F45" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Latar klinik edukatif lembut */}
      <rect x="0" y="0" width="820" height="330" rx="22" fill={`url(#${bgId})`} />
      {/* Bentuk organik latar */}
      <circle cx="95" cy="95" r="82" fill="#BFE7D8" fillOpacity="0.38" />
      <circle cx="765" cy="265" r="72" fill="#A8DEC9" fillOpacity="0.28" />
      <path d="M0 245 Q110 218 230 250 L230 330 L0 330 Z" fill="#D2ECE1" fillOpacity="0.45" />

      {/* Simbol plus medis samar dekoratif */}
      <g stroke="#147C6D" strokeOpacity="0.16" strokeWidth="3.2" strokeLinecap="round">
        <path d="M40 50 V62 M34 56 H46" />
        <path d="M214 54 V64 M209 59 H219" />
        <path d="M206 238 V248 M201 243 H211" />
      </g>

      {/* Tanaman hias pot kecil di pojok kiri (suasana ramah) */}
      <g transform="translate(22, 234)">
        <path d="M18 46 C8 34 6 18 14 10 C22 18 22 34 20 46 Z" fill="#2A9377" />
        <path d="M22 46 C32 32 36 16 28 6 C20 16 19 32 20 46 Z" fill="#167666" />
        <path d="M16 46 C4 42 0 32 4 24 C12 28 16 38 18 46 Z" fill="#4DB395" />
        <path d="M8 46 L32 46 L28 70 L12 70 Z" fill="#0F5F54" stroke="#0A453D" strokeWidth="1" />
        <rect x="6" y="42" width="28" height="6" rx="2.5" fill="#197F6F" />
      </g>

      {/* Garis lantai */}
      <line x1="20" y1="305" x2="800" y2="305" stroke="#9ACBB9" strokeWidth="2" strokeLinecap="round" />

      {/* Kaki penyangga papan infografis (Easel) */}
      <line x1="340" y1="280" x2="322" y2="305" stroke="#0F5F54" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="704" y1="280" x2="722" y2="305" stroke="#0F5F54" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="522" y1="282" x2="522" y2="305" stroke="#18786A" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="522" cy="306" rx="215" ry="5" fill="#0B544A" fillOpacity="0.09" />

      {/* Papan Infografis Utama (x: 252..792, y: 24..284) */}
      <g filter={`url(#${shadowId})`}>
        <rect
          x="252"
          y="24"
          width="540"
          height="260"
          rx="20"
          fill="#FFFFFF"
          stroke="#9ED0BF"
          strokeWidth="2.5"
        />
      </g>

      {/* Header Papan Infografis */}
      <path
        d="M254 44 C254 33 262 26 272 26 L772 26 C782 26 790 33 790 44 L790 74 L254 74 Z"
        fill={`url(#${headerId})`}
      />
      {/* Badge kode di header papan */}
      <rect x="268" y="37" width="88" height="24" rx="8" fill="#FFFFFF" />
      <text
        x="312"
        y="53"
        textAnchor="middle"
        fill="#0B5349"
        fontSize="11"
        fontWeight="800"
        style={{ fontFamily: '"JetBrains Mono", monospace' }}
      >
        {boardBadge}
      </text>
      {/* Judul & subjudul papan */}
      <text x="368" y="49" fill="#FFFFFF" fontSize="13.8" fontWeight="800">
        {boardTitle}
      </text>
      <text x="368" y="64.5" fill="#D1FAE5" fontSize="10.3" fontWeight="600">
        {boardSubtitle}
      </text>

      {/* Baki spidol kecil di tepi bawah papan */}
      <rect x="466" y="279" width="112" height="7" rx="3.5" fill="#14796A" />
      <rect x="484" y="275.5" width="26" height="4" rx="2" fill="#F59E0B" />
      <rect x="518" y="275.5" width="26" height="4" rx="2" fill="#34D399" />

      {/* Area isi infografis papan (koordinat lokal x: 0..516, y: 0..192) */}
      <g transform="translate(264, 82)">{children}</g>

      {/* Gelembung ucapan ramah di atas karakter edukator */}
      <g transform="translate(20, 18)">
        <rect
          x="0"
          y="0"
          width="202"
          height="42"
          rx="14"
          fill="#FFFFFF"
          stroke="#9ED0BF"
          strokeWidth="1.6"
        />
        <path d="M96 42 L106 53 L114 42 Z" fill="#FFFFFF" />
        <path d="M96 42 L106 53 L114 42" fill="none" stroke="#9ED0BF" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="16" cy="21" r="5" fill="#158373" />
        <path d="M16 18 V24 M13 21 H19" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <text x="28" y="24.5" fill="#0B473F" fontSize="11.2" fontWeight="700">
          {speechText}
        </text>
      </g>

      {/* Karakter Edukator Medis */}
      <EducatorFigure variant={variant} />
    </svg>
  );
};
