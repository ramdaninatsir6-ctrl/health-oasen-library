import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { DAILY_COMPLAINTS, WHO_MAJOR_DISEASES } from '../data/homeGuides';
import { MEDICAL_DISCLAIMER } from '../data/defaults';

interface HomeHealthGuidesProps {
  onPrefillAI: (prompt: string) => void;
}

export const HomeHealthGuides: React.FC<HomeHealthGuidesProps> = ({
  onPrefillAI,
}) => {
  const [selectedWhoId, setSelectedWhoId] = useState<string | null>(null);
  const [selectedDailyId, setSelectedDailyId] = useState<string | null>(null);

  const whoDetailRef = useRef<HTMLDivElement | null>(null);
  const dailyDetailRef = useRef<HTMLDivElement | null>(null);

  const selectedWho = WHO_MAJOR_DISEASES.find((d) => d.id === selectedWhoId) ?? null;
  const selectedDaily = DAILY_COMPLAINTS.find((c) => c.id === selectedDailyId) ?? null;

  const handleToggleWho = (id: string) => {
    const next = selectedWhoId === id ? null : id;
    setSelectedWhoId(next);
    if (next) {
      window.setTimeout(() => {
        whoDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 120);
    }
  };

  const handleToggleDaily = (id: string) => {
    const next = selectedDailyId === id ? null : id;
    setSelectedDailyId(next);
    if (next) {
      window.setTimeout(() => {
        dailyDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 120);
    }
  };

  return (
    <div className="space-y-6">
      {/* ================================================================= */}
      {/* 1. MENU UTAMA BERBASIS IKON (FOKUS 4 PENYAKIT UTAMA GLOBAL WHO)   */}
      {/* ================================================================= */}
      <section
        aria-labelledby="who-focus-heading"
        className="glass-panel-strong rounded-[28px] p-5 sm:p-7 space-y-5 border border-teal-800/12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-700">
              <span className="w-2 h-2 rounded-full bg-teal-600 shrink-0" aria-hidden="true" />
              <span>Fokus 4 Penyakit Utama Global WHO</span>
            </p>
            <h2
              id="who-focus-heading"
              className="text-[20px] sm:text-[24px] font-extrabold text-[#0b3e37] tracking-tight leading-tight"
            >
              Panduan Cepat Kesehatan Utama
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[#35645a] max-w-2xl">
              Klik salah satu topik di bawah ini untuk membaca ringkasan gejala, batas aman harian, anjuran pencegahan (✅), dan hal yang perlu dihindari (❌).
            </p>
          </div>
          <span className="text-[11.5px] font-semibold text-[#47756b] shrink-0">
            Pilih kartu untuk membuka panduan
          </span>
        </div>

        {/* 4 Kartu Tombol Interaktif */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {WHO_MAJOR_DISEASES.map((item) => {
            const isActive = selectedWhoId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                aria-controls={`who-guide-panel-${item.id}`}
                onClick={() => handleToggleWho(item.id)}
                className={`group text-left rounded-[22px] p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all duration-200 border cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25 ${
                  isActive
                    ? 'bg-gradient-to-br from-[#0c5d52] via-[#147b6c] to-[#209983] text-white border-transparent shadow-[0_16px_32px_-14px_rgba(10,74,66,0.6)] -translate-y-0.5'
                    : 'bg-white/92 hover:bg-gradient-to-br hover:from-[#f3fbf7] hover:to-[#e6f5ee] text-[#0c3f38] border-teal-800/14 hover:border-teal-600/40 shadow-[0_6px_18px_-12px_rgba(10,70,62,0.22)] hover:-translate-y-0.5'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-[25px] leading-none shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isActive
                          ? 'bg-white/18'
                          : 'bg-[#eaf6f0] border border-teal-700/10'
                      }`}
                      role="img"
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wide pt-1 ${
                        isActive ? 'text-emerald-100/90' : 'text-teal-700/80'
                      }`}
                    >
                      WHO
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`text-[15.5px] font-extrabold leading-snug tracking-tight ${
                        isActive ? 'text-white' : 'text-[#0a3c35]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 text-[12px] leading-relaxed ${
                        isActive ? 'text-emerald-50/90' : 'text-[#3d6b61]'
                      }`}
                    >
                      {item.shortSubtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`pt-2.5 border-t flex items-center justify-between gap-2 text-[11.5px] font-bold ${
                    isActive
                      ? 'border-white/20 text-emerald-100'
                      : 'border-teal-900/10 text-teal-700 group-hover:text-teal-900'
                  }`}
                >
                  <span>{isActive ? 'Tutup panduan' : 'Buka panduan singkat'}</span>
                  {isActive ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Kartu Panduan Singkat WHO (Muncul saat salah satu kartu diklik) */}
        <div ref={whoDetailRef} className="scroll-mt-24">
          <AnimatePresence mode="wait">
            {selectedWho && (
              <motion.article
                key={selectedWho.id}
                id={`who-guide-panel-${selectedWho.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="rounded-[24px] overflow-hidden bg-white border border-teal-700/22 shadow-[0_18px_38px_-18px_rgba(9,64,56,0.28)]"
              >
                {/* Header Panel Panduan */}
                <div className="bg-gradient-to-r from-[#eaf6f0] via-[#f2faf6] to-[#e4f3ec] px-5 sm:px-6 py-4 border-b border-teal-800/12 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className="w-11 h-11 rounded-2xl bg-white border border-teal-700/15 flex items-center justify-center text-[22px] shrink-0 shadow-xs"
                      aria-hidden="true"
                    >
                      {selectedWho.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-teal-700">
                        {selectedWho.focusTag}
                      </p>
                      <h3 className="text-[18px] sm:text-[20px] font-extrabold text-[#0b3e37] leading-snug">
                        {selectedWho.title}
                      </h3>
                      <p className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#3f6f64] mt-0.5">
                        <BookOpenCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>Sumber: {selectedWho.sourceLabel}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedWhoId(null)}
                    aria-label="Tutup kartu panduan"
                    title="Tutup panduan"
                    className="p-2 rounded-xl bg-white/85 hover:bg-white border border-teal-800/12 text-[#2d5f54] hover:text-[#0b3e37] transition cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Isi Panel Panduan */}
                <div className="p-5 sm:p-6 space-y-5">
                  <p className="text-[13.5px] sm:text-[14.5px] leading-[1.7] text-[#17413a]">
                    {selectedWho.summary}
                  </p>

                  {/* 3 Fakta / Angka Kunci */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {selectedWho.keyFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="rounded-xl bg-[#f2faf6] border border-teal-800/10 px-3.5 py-2.5 flex sm:flex-col items-center sm:items-start justify-between gap-1"
                      >
                        <span className="text-[11px] font-semibold text-[#3f6d63]">
                          {fact.label}
                        </span>
                        <span className="font-mono text-[13.5px] font-extrabold text-[#0a453c]">
                          {fact.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Daftar Anjuran (✅) & Hal yang Perlu Dihindari (❌) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#eff9f4] border border-emerald-700/16 p-4 space-y-2.5">
                      <h4 className="text-[13px] font-extrabold text-[#0b4c3f] flex items-center gap-1.5">
                        <span aria-hidden="true">✅</span>
                        <span>Anjuran / Langkah Pencegahan</span>
                      </h4>
                      <ul className="space-y-2 text-[13px] leading-relaxed text-[#14433a]">
                        {selectedWho.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="shrink-0 text-[12px] mt-0.5" aria-hidden="true">✅</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#fdf6f4] border border-rose-700/16 p-4 space-y-2.5">
                      <h4 className="text-[13px] font-extrabold text-[#7d2c20] flex items-center gap-1.5">
                        <span aria-hidden="true">❌</span>
                        <span>Hal yang Perlu Dihindari</span>
                      </h4>
                      <ul className="space-y-2 text-[13px] leading-relaxed text-[#522720]">
                        {selectedWho.avoidList.map((avoid, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="shrink-0 text-[12px] mt-0.5" aria-hidden="true">❌</span>
                            <span>{avoid}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tanda Waspada */}
                  <div className="rounded-xl bg-amber-50/85 border border-amber-300/65 px-4 py-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong className="font-bold">Kapan harus segera waspada:</strong>{' '}
                      {selectedWho.warningSigns}
                    </p>
                  </div>

                  {/* Tombol Tanya AI Lebih Lanjut + Medical Disclaimer */}
                  <div className="pt-1 space-y-3">
                    <button
                      type="button"
                      onClick={() => onPrefillAI(selectedWho.aiPrompt)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white text-[13.5px] font-bold shadow-[0_10px_22px_-10px_rgba(12,92,82,0.7)] hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
                    >
                      <MessageSquareText className="w-4 h-4" />
                      <span>Tanya AI lebih lanjut tentang topik ini</span>
                    </button>

                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#4f7b71] pt-2 border-t border-teal-900/10">
                      <ShieldAlert className="w-3.5 h-3.5 text-teal-700/75 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{MEDICAL_DISCLAIMER}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Catatan Medical Disclaimer ringkas untuk bagian panduan WHO */}
        {!selectedWho && (
          <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#4f7b71] pt-1 border-t border-teal-900/8">
            <ShieldAlert className="w-3.5 h-3.5 text-teal-700/75 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{MEDICAL_DISCLAIMER}</span>
          </p>
        )}
      </section>

      {/* ================================================================= */}
      {/* 2. FITUR PELENGKAP: PANDUAN KELUHAN HARIAN UMUM                   */}
      {/* ================================================================= */}
      <section
        aria-labelledby="daily-complaints-heading"
        className="glass-panel rounded-[28px] p-5 sm:p-7 space-y-5 border border-teal-800/12"
      >
        <div className="space-y-1">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-700">
            <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
            <span>Perawatan Mandiri Ringan</span>
          </p>
          <h2
            id="daily-complaints-heading"
            className="text-[19px] sm:text-[23px] font-extrabold text-[#0b3e37] tracking-tight leading-tight"
          >
            Panduan Keluhan Harian Umum
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#35645a] max-w-2xl">
            Solusi praktis untuk masalah kesehatan sehari-hari yang paling sering dialami, lengkap dengan tombol cepat untuk berdiskusi bersama Asisten AI.
          </p>
        </div>

        {/* 3 Kartu Ikon Singkat */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DAILY_COMPLAINTS.map((item) => {
            const isOpen = selectedDailyId === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-[22px] p-4 sm:p-5 flex flex-col justify-between gap-3.5 border transition-all duration-200 ${
                  isOpen
                    ? 'bg-gradient-to-b from-[#edf8f3] to-white border-teal-600/45 shadow-[0_12px_26px_-14px_rgba(12,86,76,0.3)]'
                    : 'bg-white/92 border-teal-800/12 hover:border-teal-600/35 shadow-[0_6px_18px_-12px_rgba(10,70,62,0.16)]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-11 h-11 rounded-2xl bg-[#eaf6f0] border border-teal-700/12 flex items-center justify-center text-[23px] leading-none shrink-0"
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-extrabold text-[#0b3e37] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-teal-700 truncate mt-0.5">
                        {item.sourceLabel}
                      </p>
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-relaxed text-[#316056]">
                    {item.shortSubtitle}. {item.summary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-teal-900/10">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`daily-guide-panel-${item.id}`}
                      onClick={() => handleToggleDaily(item.id)}
                      className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl text-[11.5px] font-bold border transition cursor-pointer ${
                        isOpen
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-[#f2faf6] hover:bg-[#e3f3eb] text-[#0e4f45] border-teal-700/18'
                      }`}
                    >
                      <span>{isOpen ? 'Tutup Tips' : 'Lihat Panduan'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onPrefillAI(item.aiPrompt)}
                      className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] hover:brightness-110 text-white text-[11.5px] font-bold shadow-xs transition cursor-pointer"
                      title={`Isi pertanyaan tentang ${item.title} ke kolom Asisten AI`}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>Tanya AI</span>
                    </button>
                  </div>

                  <p className="text-[10px] leading-snug text-[#547f75]">
                    {MEDICAL_DISCLAIMER}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Panel Panduan Singkat Keluhan Harian (Muncul saat tombol Lihat Panduan diklik) */}
        <div ref={dailyDetailRef} className="scroll-mt-24">
          <AnimatePresence mode="wait">
            {selectedDaily && (
              <motion.article
                key={selectedDaily.id}
                id={`daily-guide-panel-${selectedDaily.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="rounded-[24px] overflow-hidden bg-white border border-teal-700/22 shadow-[0_16px_34px_-16px_rgba(9,64,56,0.24)]"
              >
                <div className="bg-gradient-to-r from-[#edf8f3] to-[#e4f3ec] px-5 sm:px-6 py-3.5 border-b border-teal-800/12 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-10 h-10 rounded-xl bg-white border border-teal-700/15 flex items-center justify-center text-[20px] shrink-0"
                      aria-hidden="true"
                    >
                      {selectedDaily.emoji}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[16.5px] sm:text-[18px] font-extrabold text-[#0b3e37] truncate">
                        {selectedDaily.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-teal-700">
                        Sumber: {selectedDaily.sourceLabel}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDailyId(null)}
                    aria-label="Tutup panduan keluhan harian"
                    className="p-1.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-800/12 text-[#2d5f54] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#eff9f4] border border-emerald-700/16 p-4 space-y-2">
                      <h4 className="text-[12.5px] font-extrabold text-[#0b4c3f] flex items-center gap-1.5">
                        <span aria-hidden="true">✅</span>
                        <span>Anjuran / Perawatan Mandiri</span>
                      </h4>
                      <ul className="space-y-1.5 text-[13px] leading-relaxed text-[#14433a]">
                        {selectedDaily.quickTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="shrink-0 text-[12px] mt-0.5" aria-hidden="true">✅</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#fdf6f4] border border-rose-700/16 p-4 space-y-2">
                      <h4 className="text-[12.5px] font-extrabold text-[#7d2c20] flex items-center gap-1.5">
                        <span aria-hidden="true">❌</span>
                        <span>Hal yang Perlu Dihindari</span>
                      </h4>
                      <ul className="space-y-1.5 text-[13px] leading-relaxed text-[#522720]">
                        {selectedDaily.avoidList.map((avoid, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="shrink-0 text-[12px] mt-0.5" aria-hidden="true">❌</span>
                            <span>{avoid}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-amber-50/85 border border-amber-300/65 px-4 py-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong className="font-bold">Kapan perlu ke dokter:</strong>{' '}
                      {selectedDaily.whenToSeeDoctor}
                    </p>
                  </div>

                  <div className="pt-1 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onPrefillAI(selectedDaily.aiPrompt)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white text-[13px] font-bold shadow-sm hover:brightness-110 transition cursor-pointer"
                    >
                      <MessageSquareText className="w-4 h-4" />
                      <span>Tanya AI lebih lanjut tentang topik ini</span>
                    </button>

                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#4f7b71] pt-2 border-t border-teal-900/10">
                      <ShieldAlert className="w-3.5 h-3.5 text-teal-700/75 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{MEDICAL_DISCLAIMER}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
