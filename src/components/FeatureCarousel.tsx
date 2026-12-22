import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenText,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';

interface FeatureCarouselProps {
  libraryCount: number;
  eventCount: number;
  onExploreLibrary: () => void;
  onStartChat: () => void;
  onOpenEvents: () => void;
  onOpenCredibilityCheck: () => void;
}

interface SlideItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accentGradient: string;
  icon: React.ComponentType<{ className?: string }>;
  onAction: () => void;
  illustration: React.ReactNode;
}

export const FeatureCarousel: React.FC<FeatureCarouselProps> = ({
  libraryCount,
  eventCount,
  onExploreLibrary,
  onStartChat,
  onOpenEvents,
  onOpenCredibilityCheck,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [userStopped, setUserStopped] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides: SlideItem[] = [
    {
      id: 'pustaka',
      number: '01',
      eyebrow: 'Sorotan Fitur • 01 / 04',
      title: 'Katalog Pustaka Medis Terstandar',
      description:
        'Akses ensiklopedia kesehatan yang disusun ringkas, jernih, dan merujuk pada pedoman resmi WHO, Kemenkes RI, PubMed, serta standar informatika medis HL7 FHIR. Pilih mode "Versi Teks Saja" untuk hemat kuota atau "Versi Full Visual" dengan ilustrasi edukator dan organ tubuh.',
      highlights: [
        `${libraryCount} materi siap baca lintas 8 domain keilmuan`,
        'Dilengkapi batas angka klinis & diagram alur patofisiologi',
        'Setiap materi memuat daftar pustaka jurnal ilmiah resmi',
      ],
      ctaLabel: 'Buka Katalog Pustaka',
      accentGradient: 'from-[#0d5f54] via-[#147c6d] to-[#219b85]',
      icon: BookOpenText,
      onAction: onExploreLibrary,
      illustration: (
        <svg viewBox="0 0 280 200" className="w-full h-auto max-w-[260px] mx-auto" aria-hidden="true">
          <rect x="16" y="18" width="248" height="164" rx="22" fill="#E8F6F0" />
          {/* Rak / tumpukan dokumen terstandar */}
          <rect x="44" y="42" width="128" height="118" rx="14" fill="#FFFFFF" stroke="#B7DFD1" strokeWidth="2" />
          <rect x="58" y="58" width="52" height="14" rx="5" fill="#0E6257" />
          <rect x="64" y="63" width="40" height="4" rx="2" fill="#D1FAE5" />
          <rect x="58" y="82" width="100" height="7" rx="3.5" fill="#186D60" fillOpacity="0.35" />
          <rect x="58" y="96" width="88" height="6" rx="3" fill="#186D60" fillOpacity="0.2" />
          <rect x="58" y="109" width="76" height="6" rx="3" fill="#186D60" fillOpacity="0.2" />
          {/* Bar indikator angka klinis */}
          <rect x="58" y="128" width="28" height="16" rx="5" fill="#1E9680" />
          <rect x="92" y="128" width="28" height="16" rx="5" fill="#52AE96" />
          <rect x="126" y="128" width="28" height="16" rx="5" fill="#E09B2D" />
          {/* Kartu overlay kanan: ikon buku/jantung */}
          <rect x="148" y="60" width="90" height="92" rx="16" fill="#0F695C" />
          <circle cx="193" cy="96" r="21" fill="rgba(255,255,255,0.16)" />
          <path
            d="M193 90 C190 85 182 86 182 93 C182 100 193 107 193 107 C193 107 204 100 204 93 C204 86 196 85 193 90 Z"
            fill="#FDE68A"
          />
          <rect x="169" y="126" width="48" height="5" rx="2.5" fill="#A7F3D0" />
          <rect x="177" y="136" width="32" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
          {/* Lencana centang WHO/FHIR */}
          <circle cx="228" cy="54" r="14" fill="#1E9680" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M222 54 L226.5 58.5 L234.5 50" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'ai',
      number: '02',
      eyebrow: 'Sorotan Fitur • 02 / 04',
      title: 'Asisten Literasi Kesehatan AI Aman',
      description:
        'Punya pertanyaan kesehatan sehari-hari, istilah medis yang membingungkan, atau ingin tahu seputar gizi dan tidur? Ngobrol santai dengan Asisten AI OASEN dalam Bahasa Indonesia yang empatik, rapi, dan diarahkan pada pencarian jurnal ilmiah terpercaya tanpa tautan mati.',
      highlights: [
        'Tautan referensi otomatis ke PubMed & Google Scholar',
        'Simbol kimia (O₂, CO₂) dan teks terformat rapi & mudah dibaca',
        'Riwayat percakapan 100% privat di perangkat browser Anda',
      ],
      ctaLabel: 'Coba Asisten AI Sekarang',
      accentGradient: 'from-[#0f5c63] via-[#177b7e] to-[#289c99]',
      icon: ShieldCheck,
      onAction: onStartChat,
      illustration: (
        <svg viewBox="0 0 280 200" className="w-full h-auto max-w-[260px] mx-auto" aria-hidden="true">
          <rect x="16" y="18" width="248" height="164" rx="22" fill="#E6F4F4" />
          {/* Gelembung chat pengguna */}
          <rect x="96" y="38" width="144" height="36" rx="14" fill="#0E6257" />
          <rect x="112" y="50" width="96" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="112" y="60" width="64" height="4" rx="2" fill="#A7F3D0" fillOpacity="0.85" />
          {/* Gelembung chat AI */}
          <rect x="40" y="88" width="166" height="72" rx="16" fill="#FFFFFF" stroke="#B7DCDC" strokeWidth="2" />
          <circle cx="62" cy="112" r="12" fill="#177B7E" />
          <path d="M62 106 L64 110 L68 112 L64 114 L62 118 L60 114 L56 112 L60 110 Z" fill="#FFFFFF" />
          <rect x="82" y="105" width="104" height="5.5" rx="2.75" fill="#0E5A5F" fillOpacity="0.45" />
          <rect x="82" y="117" width="92" height="5" rx="2.5" fill="#0E5A5F" fillOpacity="0.25" />
          {/* Pil pencarian PubMed & Scholar ilustratif */}
          <rect x="54" y="135" width="60" height="14" rx="7" fill="#DDF3EA" />
          <rect x="120" y="135" width="68" height="14" rx="7" fill="#E2F4EE" />
          {/* Perisai aman */}
          <path
            d="M224 106 L246 114 V130 C246 144 236 155 224 160 C212 155 202 144 202 130 V114 Z"
            fill="#147C6D"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M216 132 L222 138 L233 126" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'event',
      number: '03',
      eyebrow: 'Sorotan Fitur • 03 / 04',
      title: 'Event & Kolaborasi Multidisiplin',
      description:
        'Temukan jadwal webinar literasi kesehatan, seminar informatika medis, dan lokakarya lintas jurusan. Mahasiswa, tenaga kesehatan, ahli gizi, hingga pengembang IT juga dapat mengajukan ajakan kolaborasi riset, peninjauan materi, atau pengembangan platform.',
      highlights: [
        eventCount > 0
          ? `${eventCount} jadwal kegiatan & webinar tersedia saat ini`
          : 'Pantau jadwal webinar, seminar & lokakarya terkurasi Admin',
        'Terbuka untuk seluruh jurusan, instansi & komunitas',
        'Kontak/email pengisi kolaborasi dijaga privat hanya untuk Admin',
      ],
      ctaLabel: 'Lihat Event & Collab',
      accentGradient: 'from-[#1a654f] via-[#268164] to-[#3ca17e]',
      icon: CalendarDays,
      onAction: onOpenEvents,
      illustration: (
        <svg viewBox="0 0 280 200" className="w-full h-auto max-w-[260px] mx-auto" aria-hidden="true">
          <rect x="16" y="18" width="248" height="164" rx="22" fill="#E7F5EE" />
          {/* Kartu kalender event */}
          <rect x="38" y="42" width="112" height="114" rx="16" fill="#FFFFFF" stroke="#B7DFCD" strokeWidth="2" />
          <path d="M38 58 C38 49 45 42 54 42 H134 C143 42 150 49 150 58 V70 H38 Z" fill="#1C7A5E" />
          <rect x="64" y="34" width="8" height="16" rx="4" fill="#0E4F3D" />
          <rect x="116" y="34" width="8" height="16" rx="4" fill="#0E4F3D" />
          {/* Grid tanggal */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const highlight = idx === 4;
            return (
              <rect
                key={idx}
                x={54 + col * 28}
                y={82 + row * 22}
                width="20"
                height="14"
                rx="4"
                fill={highlight ? '#E09B2D' : '#DFF1E8'}
              />
            );
          })}
          {/* Jaringan 3 kolaborator lintas disiplin */}
          <line x1="184" y1="84" x2="226" y2="72" stroke="#1C7A5E" strokeWidth="2.2" strokeDasharray="3 3" />
          <line x1="184" y1="84" x2="212" y2="128" stroke="#1C7A5E" strokeWidth="2.2" strokeDasharray="3 3" />
          <line x1="226" y1="72" x2="212" y2="128" stroke="#1C7A5E" strokeWidth="2.2" strokeDasharray="3 3" />
          {[
            [184, 84, '#0E6257'],
            [226, 72, '#289373'],
            [212, 128, '#197D7E'],
          ].map(([cx, cy, fill], i) => (
            <g key={i}>
              <circle cx={Number(cx)} cy={Number(cy)} r="19" fill={String(fill)} stroke="#FFFFFF" strokeWidth="3" />
              <circle cx={Number(cx)} cy={Number(cy) - 4} r="5" fill="#FFFFFF" />
              <path
                d={`M${Number(cx) - 8} ${Number(cy) + 8} C${Number(cx) - 8} ${Number(cy) + 2} ${Number(cx) + 8} ${Number(cy) + 2} ${Number(cx) + 8} ${Number(cy) + 8}`}
                fill="#FFFFFF"
              />
            </g>
          ))}
        </svg>
      ),
    },
    {
      id: 'credibility',
      number: '04',
      eyebrow: 'Sorotan Fitur • 04 / 04',
      title: 'Uji Kredibilitas Info Kesehatan',
      description:
        'Ragu dengan berita viral, broadcast WhatsApp, atau klaim suplemen ajaib? Tempel teksnya di alat audit berbasis rubrik CRAAP dan DISCERN untuk melihat skor kredibilitas, tanda bahaya misinformasi, dan tautan verifikasi PubMed/Google Scholar.',
      highlights: [
        'Penilaian 5 dimensi CRAAP (Currency, Relevance, Authority, Accuracy, Purpose)',
        'Checklist kualitas informasi pasien DISCERN & deteksi Red Flags',
        'Dilengkapi tautan verifikasi aman ke PubMed & Google Scholar',
      ],
      ctaLabel: 'Uji Info Kesehatan Sekarang',
      accentGradient: 'from-[#0d5852] via-[#15786c] to-[#1e9382]',
      icon: FileSearch,
      onAction: onOpenCredibilityCheck,
      illustration: (
        <svg viewBox="0 0 280 200" className="w-full h-auto max-w-[260px] mx-auto" aria-hidden="true">
          <rect x="16" y="18" width="248" height="164" rx="22" fill="#E6F5F0" />
          <rect x="40" y="38" width="140" height="124" rx="16" fill="#FFFFFF" stroke="#B7DFD1" strokeWidth="2" />
          <rect x="56" y="54" width="76" height="8" rx="4" fill="#0E6257" />
          <rect x="56" y="72" width="106" height="6" rx="3" fill="#186D60" fillOpacity="0.28" />
          <rect x="56" y="85" width="94" height="6" rx="3" fill="#186D60" fillOpacity="0.2" />
          <rect x="56" y="106" width="106" height="10" rx="5" fill="#DFF2EA" />
          <rect x="56" y="106" width="82" height="10" rx="5" fill="#15806F" />
          <rect x="56" y="126" width="52" height="18" rx="9" fill="#D1FAE5" />
          <rect x="114" y="126" width="48" height="18" rx="9" fill="#FEF3C7" />
          <circle cx="206" cy="98" r="34" fill="#0E6257" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M193 98 L202 107 L220 89" fill="none" stroke="#A7F3D0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const total = slides.length;

  const goTo = (nextIdx: number, dir?: 1 | -1) => {
    const wrapped = (nextIdx + total) % total;
    setDirection(dir ?? (wrapped >= activeIndex ? 1 : -1));
    setActiveIndex(wrapped);
  };

  useEffect(() => {
    if (isPaused || userStopped) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, userStopped, total]);

  const activeSlide = slides[activeIndex];
  const SlideIcon = activeSlide.icon;

  return (
    <section
      aria-label="Sorotan Fitur Utama Health OASEN Library"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 45) {
          goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1, delta < 0 ? 1 : -1);
        }
      }}
      className="glass-panel-strong rounded-[28px] overflow-hidden border border-teal-800/12"
    >
      {/* Bar Atas Ringkas: Label + Kontrol Navigasi */}
      <div className="px-5 sm:px-7 pt-4 pb-3 border-b border-teal-900/8 flex items-center justify-between gap-3 bg-white/60">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-teal-600 shrink-0" aria-hidden="true" />
          <h2 className="text-[12.5px] sm:text-[13px] font-extrabold uppercase tracking-wider text-[#14554a] truncate">
            Sorotan Fitur Utama
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setUserStopped((v) => !v)}
            aria-label={userStopped ? 'Putar otomatis slider' : 'Jeda putar otomatis slider'}
            title={userStopped ? 'Putar otomatis' : 'Jeda otomatis'}
            className="w-8 h-8 rounded-xl bg-white hover:bg-teal-50 border border-teal-800/14 text-[#1c564b] flex items-center justify-center transition cursor-pointer"
          >
            {userStopped ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1, -1)}
            aria-label="Slide sebelumnya"
            title="Sebelumnya"
            className="w-8 h-8 rounded-xl bg-white hover:bg-teal-50 border border-teal-800/14 text-[#0e4e44] flex items-center justify-center transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1, 1)}
            aria-label="Slide berikutnya"
            title="Berikutnya"
            className="w-8 h-8 rounded-xl bg-white hover:bg-teal-50 border border-teal-800/14 text-[#0e4e44] flex items-center justify-center transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Isi Slide */}
      <div className="relative px-5 py-6 sm:px-7 sm:py-7 bg-gradient-to-br from-white/90 via-[#f6fbf8]/85 to-[#eaf5ef]/85 min-h-[290px] flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-7 space-y-3.5">
              <div className="flex items-center gap-2 text-[11.5px] font-mono font-bold text-teal-700 uppercase tracking-wider">
                <SlideIcon className="w-4 h-4 text-teal-700 shrink-0" />
                <span>{activeSlide.eyebrow}</span>
              </div>

              <h3 className="text-[21px] sm:text-[25px] font-extrabold text-[#0a3c35] tracking-tight leading-snug">
                {activeSlide.title}
              </h3>

              <p className="text-[13.5px] sm:text-[14.5px] text-[#2c5d53] leading-relaxed">
                {activeSlide.description}
              </p>

              <ul className="space-y-1.5 pt-0.5">
                {activeSlide.highlights.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[13px] font-medium text-[#15453c]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={activeSlide.onAction}
                  className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-gradient-to-r ${activeSlide.accentGradient} text-white text-[13px] font-bold shadow-[0_10px_22px_-10px_rgba(12,92,82,0.65)] hover:brightness-110 active:scale-[0.98] transition group cursor-pointer`}
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex items-center justify-center">
              {activeSlide.illustration}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indikator Slide Bawah (3 Tab Cepat) */}
      <div
        className="px-4 sm:px-6 py-3 bg-white/75 border-t border-teal-900/8 grid grid-cols-3 gap-2"
        role="tablist"
        aria-label="Pilih sorotan fitur"
      >
        {slides.map((s, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => goTo(idx)}
              className={`text-left px-3 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 min-w-0 ${
                isCurrent
                  ? 'bg-[#e2f3eb] text-[#0a4038]'
                  : 'hover:bg-teal-900/[0.04] text-[#457268]'
              }`}
            >
              <span
                className={`h-1.5 rounded-full transition-all shrink-0 ${
                  isCurrent ? 'w-5 bg-teal-700' : 'w-2 bg-teal-700/30'
                }`}
              />
              <span className="text-[11px] sm:text-[12px] font-bold truncate">
                <span className="font-mono mr-1">{s.number}.</span>
                <span className="hidden sm:inline">{s.title}</span>
                <span className="sm:hidden">
                  {idx === 0 ? 'Pustaka' : idx === 1 ? 'Asisten AI' : 'Event & Collab'}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
