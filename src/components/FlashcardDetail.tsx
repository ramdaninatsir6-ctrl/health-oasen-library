import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  GitBranch,
  LayoutGrid,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { Flashcard, LibraryViewMode } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { buildPubMedSearchUrl, buildScholarSearchUrl } from '../utils/device';
import { MedicalIllustration } from './MedicalIllustration';

interface FlashcardDetailProps {
  card: Flashcard;
  viewMode: LibraryViewMode;
  onChangeViewMode: (mode: LibraryViewMode) => void;
  onBack: () => void;
  onAskAI: (prompt: string) => void;
}

function getPhaseLabel(idx: number, total: number): string {
  if (idx === 0) return 'Pemicu Awal';
  if (idx === total - 1) return 'Dampak / Hasil';
  if (idx === 1) return 'Mekanisme Primer';
  if (idx === total - 2 && total >= 4) return 'Respons Lanjutan';
  return `Tahap ${idx + 1}`;
}

function getMetricAccent(label: string, idx: number): {
  bar: string;
  badge: string;
  width: string;
} {
  const lower = label.toLowerCase();
  if (/optimal|normal(?! tinggi)|emetropia|ringan–rendah|bronze/.test(lower)) {
    return { bar: 'bg-emerald-500', badge: 'bg-emerald-500', width: 'w-1/3' };
  }
  if (/tinggi|derajat 3|krisis|berat|grade d|sekunder|kronis|radikuler/.test(lower)) {
    return { bar: 'bg-amber-600', badge: 'bg-amber-600', width: 'w-full' };
  }
  if (/sedang|derajat 2|grade c|pre|subakut|silver/.test(lower)) {
    return { bar: 'bg-amber-500', badge: 'bg-amber-500', width: 'w-3/4' };
  }
  const widths = ['w-2/5', 'w-3/5', 'w-4/5', 'w-full', 'w-3/4', 'w-1/2'];
  return {
    bar: 'bg-teal-600',
    badge: 'bg-teal-600',
    width: widths[idx % widths.length],
  };
}

export const FlashcardDetail: React.FC<FlashcardDetailProps> = ({
  card,
  viewMode,
  onChangeViewMode,
  onBack,
  onAskAI,
}) => {
  const cat = CATEGORY_MAP[card.category];
  const isTextMode = viewMode === 'text';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [card.id]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.26, ease: 'easeOut' }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Bar Atas: Kembali + Tanya AI */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/90 hover:bg-white border border-teal-800/15 text-[#0d4e44] text-[13px] font-bold shadow-sm transition hover:-translate-x-0.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-teal-700" />
          <span>Kembali ke Pustaka</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onAskAI(
              `Aku baru membaca materi "${card.title}". Bisa jelaskan ulang inti paling pentingnya secara santai dan beri contoh penerapannya sehari-hari?`
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[12px] font-semibold shadow-sm hover:brightness-110 transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
          <span className="hidden sm:inline">Diskusikan dengan AI OASEN</span>
          <span className="sm:hidden">Tanya AI</span>
        </button>
      </div>

      {/* Sakelar Pilihan Mode Tampilan (Versi Teks Saja vs. Versi Full Visual) */}
      <div
        className="rounded-2xl bg-white/90 border border-teal-800/15 p-1.5 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-1.5"
        role="group"
        aria-label="Pilih mode tampilan materi"
      >
        <button
          type="button"
          aria-pressed={isTextMode}
          onClick={() => onChangeViewMode('text')}
          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
            isTextMode
              ? 'bg-[#0e5f54] text-white shadow-sm'
              : 'bg-transparent hover:bg-teal-50/80 text-[#1b5046]'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              isTextMode ? 'bg-white/18 text-white' : 'bg-teal-700/10 text-teal-700'
            }`}
          >
            <FileText className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[12.5px] font-extrabold leading-tight">
              Versi Teks Saja
            </p>
            <p
              className={`text-[10.5px] leading-tight mt-0.5 truncate ${
                isTextMode ? 'text-emerald-100/90' : 'text-[#4f7c72]'
              }`}
            >
              Ringkas, cepat dibaca, hemat kuota tanpa ilustrasi/diagram
            </p>
          </div>
        </button>

        <button
          type="button"
          aria-pressed={!isTextMode}
          onClick={() => onChangeViewMode('visual')}
          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
            !isTextMode
              ? 'bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white shadow-sm'
              : 'bg-transparent hover:bg-teal-50/80 text-[#1b5046]'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              !isTextMode ? 'bg-white/18 text-white' : 'bg-teal-700/10 text-teal-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[12.5px] font-extrabold leading-tight">
              Versi Full Visual
            </p>
            <p
              className={`text-[10.5px] leading-tight mt-0.5 truncate ${
                !isTextMode ? 'text-emerald-100/90' : 'text-[#4f7c72]'
              }`}
            >
              Ilustrasi edukator medis, organ tubuh, papan infografis &amp; diagram
            </p>
          </div>
        </button>
      </div>

      {/* ================================================================= */}
      {/* MODE 1: VERSI RINGKAS (TEKS SAJA) — TANPA GAMBAR / DIAGRAM / SVG  */}
      {/* ================================================================= */}
      {isTextMode ? (
        <div className="rounded-[24px] bg-white border border-teal-900/15 shadow-sm p-5 sm:p-8 space-y-6 text-[#123832]">
          {/* Header Teks Ringkas */}
          <header className="pb-5 border-b border-teal-900/12 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
              <span className="font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#0e5f54] text-white">
                [{card.code}]
              </span>
              <span className="font-semibold text-teal-800">{cat.label}</span>
              <span className="text-teal-800/35">•</span>
              <span className="font-semibold text-[#3f6f64]">Versi Teks Saja • Hemat Kuota</span>
              {card.contributorName && (
                <>
                  <span className="text-teal-800/35">•</span>
                  <span className="font-semibold text-amber-800">
                    Kontributor: {card.contributorName}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-[22px] sm:text-[28px] font-extrabold tracking-tight leading-snug text-[#0a362f]">
              {card.title}
            </h1>
            <p className="text-[14px] sm:text-[15px] text-[#3a685e] font-medium">
              {card.subtitle}
            </p>
            <p className="mt-2 pl-3.5 py-2 border-l-3 border-teal-600 bg-[#f4faf7] text-[13.5px] leading-relaxed text-[#15423a]">
              <strong>Intisari Cepat:</strong> {card.summary}
            </p>
          </header>

          {/* A. Pengertian & Klasifikasi (Ringkas) */}
          <section className="space-y-3">
            <h2 className="text-[16px] sm:text-[17px] font-extrabold text-[#0b3e37] border-b border-teal-800/10 pb-1.5">
              A. Pengertian &amp; Klasifikasi
            </h2>
            <p className="text-[14px] leading-[1.72] text-[#174039]">{card.definition}</p>

            {card.classifications.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-teal-800/14">
                <table className="w-full text-left text-[13px] border-collapse">
                  <thead>
                    <tr className="bg-[#eff8f4] text-[#0c453c]">
                      <th className="px-3.5 py-2 font-bold border-b border-teal-800/12">Kategori / Indikator</th>
                      <th className="px-3.5 py-2 font-bold border-b border-teal-800/12">Batas Angka / Rentang</th>
                      <th className="px-3.5 py-2 font-bold border-b border-teal-800/12">Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {card.classifications.map((item, idx) => (
                      <tr key={idx} className="odd:bg-white even:bg-[#f8fcfa]">
                        <td className="px-3.5 py-2 font-semibold text-[#0e423a] border-b last:border-b-0 border-teal-800/8 align-top">
                          {item.label}
                        </td>
                        <td className="px-3.5 py-2 font-mono text-[12px] font-bold text-[#0a3c35] border-b last:border-b-0 border-teal-800/8 align-top whitespace-nowrap">
                          {item.range}
                        </td>
                        <td className="px-3.5 py-2 text-[#3a685e] border-b last:border-b-0 border-teal-800/8 align-top">
                          {item.note || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* B. Faktor Penyebab & Alur Sebab-Akibat (Teks) */}
          <section className="space-y-3">
            <h2 className="text-[16px] sm:text-[17px] font-extrabold text-[#0b3e37] border-b border-teal-800/10 pb-1.5">
              B. Faktor Penyebab &amp; Alur Sebab-Akibat
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <h3 className="text-[12.5px] font-bold uppercase tracking-wide text-teal-800 mb-2">
                  Faktor Penyebab Utama
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] leading-relaxed text-[#18433c]">
                  {card.causes.map((cause, idx) => (
                    <li key={idx}>{cause}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[12.5px] font-bold uppercase tracking-wide text-teal-800 mb-2">
                  Urutan Sebab-Akibat (Teks)
                </h3>
                <ol className="list-decimal pl-5 space-y-1.5 text-[13.5px] leading-relaxed text-[#18433c]">
                  {card.causalFlow.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* C & D */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-2.5">
              <h2 className="text-[16px] font-extrabold text-[#0b3e37] border-b border-teal-800/10 pb-1.5">
                C. Pencegahan &amp; Batasan Pola Hidup
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] leading-relaxed text-[#18433c]">
                {card.prevention.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-[16px] font-extrabold text-[#0b3e37] border-b border-teal-800/10 pb-1.5">
                D. Penanganan &amp; Pengobatan Umum
              </h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-[13.5px] leading-relaxed text-[#18433c]">
                {card.treatment.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            </section>
          </div>

          <div className="pl-4 py-2.5 border-l-3 border-amber-500 bg-amber-50/70 text-[13px] leading-relaxed text-amber-950">
            <strong className="uppercase text-[11.5px] tracking-wide block mb-0.5">
              Catatan Konsultasi Dokter
            </strong>
            {card.doctorNote}
          </div>

          {/* E. Daftar Pustaka */}
          <section className="space-y-2.5 pt-1">
            <h2 className="text-[16px] font-extrabold text-[#0b3e37] border-b border-teal-800/10 pb-1.5">
              E. Daftar Pustaka &amp; Referensi ({card.references.length})
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-[13px] leading-relaxed text-[#18433c]">
              {card.references.map((ref, idx) => (
                <li key={idx}>
                  <span className="font-semibold">{ref.authors}</span> ({ref.year}).{' '}
                  <em>{ref.title}</em>. {ref.source}.{' '}
                  <span className="font-mono text-[11.5px] text-teal-700">{ref.doiOrUrl}</span>{' '}
                  —{' '}
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 underline font-semibold hover:text-teal-950"
                  >
                    Tautan
                  </a>
                  {' | '}
                  <a
                    href={buildPubMedSearchUrl(ref.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 underline hover:text-teal-950"
                  >
                    PubMed
                  </a>
                  {' | '}
                  <a
                    href={buildScholarSearchUrl(ref.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline hover:text-emerald-950"
                  >
                    Google Scholar
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <div className="pt-3 border-t border-teal-900/10 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#457268]">
            <span>
              {card.updatedAt ? `Pembaruan kurasi: ${card.updatedAt}` : 'Mode hemat kuota aktif'}
            </span>
            <button
              type="button"
              onClick={() => onChangeViewMode('visual')}
              className="font-bold text-teal-700 hover:text-teal-950 underline underline-offset-2 cursor-pointer"
            >
              Ingin lihat ilustrasi edukator &amp; organ? Buka Versi Full Visual →
            </button>
          </div>
        </div>
      ) : (
        /* ================================================================= */
        /* MODE 2: VERSI LENGKAP (FULL VISUAL & DIAGRAM)                     */
        /* ================================================================= */
        <>
          {/* Hero Banner Kartu Hijau Estetik */}
          <header
            className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${cat.gradient} p-6 sm:p-8 text-white shadow-[0_22px_48px_-18px_rgba(9,64,56,0.48)]`}
          >
            <div className="absolute inset-0 oasen-card-pattern opacity-45 pointer-events-none" />
            <div className="absolute -right-12 -bottom-14 w-56 h-56 rounded-full bg-white/12 blur-2xl pointer-events-none" />
            <div className="absolute left-1/3 -top-16 w-48 h-48 rounded-full bg-emerald-200/15 blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[12px] tracking-wider px-3 py-1 rounded-xl bg-white text-[#0c4f46] shadow-sm">
                  [{card.code}]
                </span>
                <span
                  className={`text-[12px] font-semibold px-3 py-1 rounded-xl border backdrop-blur-sm ${cat.accentBadge}`}
                >
                  {cat.label}
                </span>
                {card.contributorName && (
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold px-3 py-1 rounded-xl bg-amber-200/25 border border-amber-200/45 text-amber-50">
                    <Award className="w-3.5 h-3.5 text-amber-200" />
                    Kontributor: {card.contributorName}
                  </span>
                )}
              </div>

              <h1 className="text-[24px] sm:text-[32px] font-extrabold leading-[1.2] tracking-tight max-w-3xl">
                {card.title}
              </h1>

              <p className="text-[14.5px] sm:text-[16px] text-emerald-50/90 font-medium max-w-2xl leading-relaxed">
                {card.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-emerald-100/85">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  {card.references.length} Referensi Jurnal &amp; Pedoman Resmi
                </span>
                {card.updatedAt && <span>Pembaruan kurasi: {card.updatedAt}</span>}
              </div>
            </div>
          </header>

          {/* Ilustrasi Medis / Informatika SVG Khusus */}
          <MedicalIllustration card={card} />

          {/* Gambar Opsional (jika diunggah kontributor/admin) */}
          {card.imageUrl && (
            <div className="glass-panel rounded-[24px] p-2.5 overflow-hidden">
              <img
                src={card.imageUrl}
                alt={`Ilustrasi ${card.title}`}
                className="w-full max-h-[380px] object-cover rounded-[18px]"
              />
            </div>
          )}

          {/* A. Pengertian & Kartu Angka Klinis */}
          <section className="glass-panel-strong rounded-[26px] p-5 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                  Bagian A
                </span>
                <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#0b3e37]">
                  Pengertian &amp; Klasifikasi
                </h2>
              </div>
            </div>

            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.78] text-[#174039]">
              {card.definition}
            </p>

            {card.classifications.length > 0 && (
              <div className="pt-1">
                <h3 className="text-[12.5px] font-bold uppercase tracking-wider text-[#2f6459] mb-3">
                  Kartu Angka Klinis / Stadium / Klasifikasi Kunci
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {card.classifications.map((item, idx) => {
                    const accent = getMetricAccent(item.label, idx);
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl bg-gradient-to-br from-[#f1faf6] to-[#e6f4ed] border border-teal-800/12 p-4 flex flex-col justify-between gap-2 shadow-[0_6px_16px_-10px_rgba(12,80,70,0.2)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-[#14554a]">
                            {item.label}
                          </span>
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${accent.badge}`} />
                        </div>
                        <span className="font-mono font-bold text-[14px] text-[#093c35] bg-white/90 border border-teal-700/14 px-2.5 py-1.5 rounded-xl w-fit shadow-xs">
                          {item.range}
                        </span>
                        <div className="h-1.5 w-full rounded-full bg-teal-900/10 overflow-hidden">
                          <div className={`h-full rounded-full ${accent.bar} ${accent.width}`} />
                        </div>
                        {item.note && (
                          <p className="text-[12px] text-[#3a695f] leading-snug">
                            {item.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* B. Faktor Penyebab & Bagan Diagram Alur Patofisiologi */}
          <section className="glass-panel-strong rounded-[26px] p-5 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#1b6d58] to-[#349678] text-white flex items-center justify-center shadow-sm shrink-0">
                <GitBranch className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                  Bagian B
                </span>
                <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#0b3e37]">
                  Faktor Penyebab &amp; Diagram Alur Patofisiologi
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Daftar Faktor Penyebab */}
              <div className="lg:col-span-5 rounded-2xl bg-white/85 border border-teal-800/12 p-4 sm:p-5 space-y-3">
                <h3 className="text-[12.5px] font-bold text-[#0f5046] uppercase tracking-wide flex items-center justify-between">
                  <span>Faktor Penyebab &amp; Risiko</span>
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-teal-700/10 text-teal-800">
                    {card.causes.length} pemicu
                  </span>
                </h3>
                <ul className="space-y-2.5">
                  {card.causes.map((cause, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-[#f3faf7] border border-teal-800/10 px-3 py-2.5 text-[13.5px] leading-relaxed text-[#18433c]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-lg bg-teal-700/14 text-teal-900 font-mono text-[10.5px] font-bold flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bagan Flowchart Patofisiologi Berpanah */}
              <div className="lg:col-span-7 rounded-2xl bg-gradient-to-b from-[#edf8f3] to-[#e1f2ea] border border-teal-800/14 p-4 sm:p-5 relative overflow-hidden">
                <div className="absolute inset-0 oasen-dot-pattern opacity-35 pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="text-[12.5px] font-bold text-[#0f5046] uppercase tracking-wide mb-4 flex items-center justify-between">
                    <span>Bagan Alur Sebab-Akibat (Flowchart)</span>
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-white/90 text-teal-800 border border-teal-700/15">
                      {card.causalFlow.length} tahapan
                    </span>
                  </h3>

                  <ol className="space-y-1.5">
                    {card.causalFlow.map((step, idx) => {
                      const isFirst = idx === 0;
                      const isLast = idx === card.causalFlow.length - 1;
                      return (
                        <li key={idx} className="flex flex-col items-center">
                          <div
                            className={`w-full rounded-2xl border p-3.5 shadow-xs flex items-start gap-3 ${
                              isFirst
                                ? 'bg-white border-teal-600/35'
                                : isLast
                                ? 'bg-gradient-to-r from-[#0e6257] to-[#1a8976] text-white border-transparent shadow-md'
                                : 'bg-white/92 border-teal-800/14'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-xl font-mono text-[11.5px] font-extrabold flex items-center justify-center shrink-0 ${
                                isLast
                                  ? 'bg-white/20 text-white'
                                  : 'bg-gradient-to-br from-teal-700 to-emerald-600 text-white'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <span
                                className={`inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1 ${
                                  isLast
                                    ? 'bg-emerald-200/25 text-emerald-50'
                                    : 'bg-teal-700/10 text-teal-800'
                                }`}
                              >
                                {getPhaseLabel(idx, card.causalFlow.length)}
                              </span>
                              <p
                                className={`text-[13.5px] leading-relaxed ${
                                  isLast ? 'text-white font-medium' : 'text-[#143e37]'
                                }`}
                              >
                                {step}
                              </p>
                            </div>
                          </div>

                          {!isLast && (
                            <div className="py-1 flex items-center justify-center text-teal-700/75" aria-hidden="true">
                              <ArrowDown className="w-4 h-4 stroke-[2.5]" />
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* C. Pencegahan & Batasan Pola Hidup + D. Penanganan & Pengobatan Umum */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="glass-panel-strong rounded-[26px] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#237455] to-[#46a17c] text-white flex items-center justify-center shadow-sm shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700">
                    Bagian C
                  </span>
                  <h2 className="text-[17px] sm:text-[19px] font-extrabold text-[#0b3e37]">
                    Pencegahan &amp; Batasan Pola Hidup
                  </h2>
                </div>
              </div>

              <ul className="space-y-2.5">
                {card.prevention.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-emerald-50/70 border border-emerald-800/10 px-3.5 py-2.5 text-[14px] leading-relaxed text-[#154139]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel-strong rounded-[26px] p-5 sm:p-6 space-y-4 flex flex-col">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0e5f61] to-[#208e8f] text-white flex items-center justify-center shadow-sm shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                    Bagian D
                  </span>
                  <h2 className="text-[17px] sm:text-[19px] font-extrabold text-[#0b3e37]">
                    Penanganan &amp; Pengobatan Umum
                  </h2>
                </div>
              </div>

              <ul className="space-y-2.5 flex-1">
                {card.treatment.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-white/85 border border-teal-800/10 px-3.5 py-2.5 text-[14px] leading-relaxed text-[#154139]"
                  >
                    <span className="mt-0.5 min-w-[20px] h-5 rounded-md bg-teal-700/12 text-teal-800 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Catatan Konsultasi Dokter */}
              <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/75 border border-amber-300/70 p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-wide text-amber-900 mb-0.5">
                    Catatan Konsultasi Dokter
                  </p>
                  <p className="text-[13px] leading-relaxed text-amber-950/90">
                    {card.doctorNote}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* E. Daftar Pustaka & Referensi Jurnal Ilmiah */}
          <section className="glass-panel-strong rounded-[26px] p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0c4a49] to-[#1a7b77] text-white flex items-center justify-center shadow-sm shrink-0">
                  <BookOpenCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                    Bagian E
                  </span>
                  <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#0b3e37]">
                    Daftar Pustaka &amp; Referensi Jurnal Ilmiah
                  </h2>
                </div>
              </div>
              <span className="text-[11.5px] font-semibold px-3 py-1 rounded-full bg-teal-700/10 text-teal-800">
                {card.references.length} Sumber Terverifikasi
              </span>
            </div>

            <ol className="space-y-3">
              {card.references.map((ref, idx) => (
                <li
                  key={idx}
                  className="rounded-2xl bg-white/90 border border-teal-800/12 p-4 hover:border-teal-600/35 transition space-y-2.5"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="font-mono text-[12px] font-bold text-teal-800 bg-teal-100/80 w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      [{idx + 1}]
                    </span>
                    <div className="text-[13.5px] leading-relaxed text-[#143d36] min-w-0 flex-1">
                      <span className="font-semibold text-[#0a362f]">{ref.authors}</span>{' '}
                      <span className="font-mono text-[12.5px] text-teal-800">({ref.year}).</span>{' '}
                      <span className="italic font-medium">&ldquo;{ref.title}.&rdquo;</span>{' '}
                      <span className="text-[#356359]">{ref.source}.</span>
                      <div className="mt-1 font-mono text-[11.5px] text-teal-700/90 break-all">
                        {ref.doiOrUrl}
                      </div>
                    </div>
                  </div>

                  <div className="pl-0 sm:pl-10 flex flex-wrap items-center gap-2">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-700/20 text-teal-900 text-[11.5px] font-semibold transition"
                    >
                      <span>Buka Tautan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={buildPubMedSearchUrl(ref.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-700/18 text-teal-800 text-[11.5px] font-semibold transition"
                    >
                      <Search className="w-3 h-3" />
                      <span>Cari di PubMed</span>
                    </a>
                    <a
                      href={buildScholarSearchUrl(ref.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-700/18 text-emerald-800 text-[11.5px] font-semibold transition"
                    >
                      <Search className="w-3 h-3" />
                      <span>Cari di Google Scholar</span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {/* Tombol Kembali Bawah */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white text-[13px] font-bold shadow-md hover:brightness-110 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Pustaka</span>
        </button>
      </div>
    </motion.article>
  );
};
