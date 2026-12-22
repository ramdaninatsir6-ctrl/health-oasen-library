import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  HelpCircle,
  Loader2,
  MessageSquareText,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CredibilityReport, CredibilityVerdict, DiscernStatus } from '../types';
import { checkHealthInfoCredibility } from '../services/gemini';
import { buildPubMedSearchUrl, buildScholarSearchUrl } from '../utils/device';

interface CredibilityCheckerProps {
  onAskAI: (prompt: string) => void;
}

interface PresetExample {
  id: string;
  label: string;
  sourceHint: string;
  content: string;
}

const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: 'hoax-air-es',
    label: 'Broadcast WA: Air es picu kanker',
    sourceHint: 'Pesan berantai WhatsApp',
    content:
      'INFO PENTING!! Jangan minum air es setelah makan karena air dingin membekukan lemak di usus dan langsung menyebabkan kanker lambung serta serangan jantung mendadak! Sebarkan ke semua grup keluarga sekarang juga demi keselamatan bersama.',
  },
  {
    id: 'suplemen-ajaib',
    label: 'Iklan: Suplemen sembuhkan semua penyakit',
    sourceHint: 'Iklan media sosial',
    content:
      'Terobosan ajaib ekstrak herbal 100% alami tanpa efek samping, terbukti menyembuhkan diabetes, hipertensi, gagal ginjal, dan kanker stadium akhir dalam 7 hari! Lepas obat dokter sekarang juga sebelum kehabisan stok.',
  },
  {
    id: 'fakta-hpv',
    label: 'Edukasi: Vaksinasi HPV & kanker serviks',
    sourceHint: 'Ringkasan pedoman kesehatan',
    content:
      'Menurut rekomendasi WHO dan Kemenkes RI, vaksinasi HPV efektif menurunkan risiko infeksi Human Papillomavirus penyebab utama kanker serviks, terutama bila diberikan pada usia remaja sebelum paparan. Skrining berkala seperti tes IVA atau Pap smear tetap dianjurkan saat dewasa.',
  },
];

const VERDICT_STYLES: Record<
  CredibilityVerdict,
  {
    container: string;
    badge: string;
    bar: string;
    scoreText: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  credible: {
    container: 'bg-emerald-50/90 border-emerald-700/25 text-emerald-950',
    badge: 'bg-emerald-700 text-white',
    bar: 'from-emerald-600 to-teal-500',
    scoreText: 'text-emerald-800',
    icon: ShieldCheck,
  },
  caution: {
    container: 'bg-amber-50/90 border-amber-700/25 text-amber-950',
    badge: 'bg-amber-600 text-white',
    bar: 'from-amber-500 to-orange-500',
    scoreText: 'text-amber-800',
    icon: AlertTriangle,
  },
  misleading: {
    container: 'bg-rose-50/90 border-rose-700/25 text-rose-950',
    badge: 'bg-rose-700 text-white',
    bar: 'from-rose-600 to-red-500',
    scoreText: 'text-rose-800',
    icon: ShieldAlert,
  },
};

const DISCERN_STATUS_UI: Record<
  DiscernStatus,
  {
    label: string;
    pillClass: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  yes: {
    label: 'Terpenuhi',
    pillClass: 'bg-emerald-100 text-emerald-800 border-emerald-700/20',
    icon: CheckCircle2,
  },
  partial: {
    label: 'Sebagian',
    pillClass: 'bg-amber-100 text-amber-800 border-amber-700/20',
    icon: HelpCircle,
  },
  no: {
    label: 'Tidak Ada',
    pillClass: 'bg-rose-100 text-rose-800 border-rose-700/20',
    icon: XCircle,
  },
};

export const CredibilityChecker: React.FC<CredibilityCheckerProps> = ({ onAskAI }) => {
  const [content, setContent] = useState('');
  const [sourceHint, setSourceHint] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<CredibilityReport | null>(null);

  const trimmedLength = content.trim().length;
  const canSubmit = trimmedLength >= 15 && trimmedLength <= 4000 && !isLoading;

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!canSubmit) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await checkHealthInfoCredibility({
        content: content.trim(),
        sourceHint: sourceHint.trim(),
      });
      setReport(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menganalisis kredibilitas informasi.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPreset = (preset: PresetExample) => {
    setContent(preset.content);
    setSourceHint(preset.sourceHint);
    setError(null);
    setReport(null);
  };

  const handleReset = () => {
    setContent('');
    setSourceHint('');
    setError(null);
    setReport(null);
  };

  const verdictStyle = report ? VERDICT_STYLES[report.verdict] : null;
  const VerdictIcon = verdictStyle?.icon ?? ShieldCheck;

  return (
    <motion.section
      id="uji-kredibilitas"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.06 }}
      aria-labelledby="credibility-checker-heading"
      className="scroll-mt-24 rounded-[28px] overflow-hidden glass-panel-strong"
    >
      {/* Header Gradasi Teal */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0d5852] via-[#15786c] to-[#1e9382] px-4 sm:px-6 py-4 sm:py-5 text-white">
        <div className="absolute inset-0 oasen-card-pattern opacity-35 pointer-events-none" />
        <div className="absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-emerald-200/18 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-white/16 border border-white/25 flex items-center justify-center shrink-0">
              <FileSearch className="w-5 h-5 text-emerald-100" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="credibility-checker-heading"
                  className="text-[16px] sm:text-[18.5px] font-bold tracking-tight"
                >
                  Uji Kredibilitas Info Kesehatan
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-white/18 border border-white/25 text-[10.5px] font-semibold tracking-wide uppercase text-emerald-50">
                  CRAAP + DISCERN
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-emerald-100/90 mt-0.5">
                Tempel berita, pesan berantai, atau klaim kesehatan untuk diaudit kelayakan ilmiahnya secara objektif
              </p>
            </div>
          </div>

          {(content || report) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/14 hover:bg-white/24 border border-white/20 text-[12px] font-semibold text-white transition cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 bg-white/75 space-y-5">
        {/* Preset Contoh Cepat */}
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#2c6459] mb-2">
            Coba Contoh Cepat:
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESET_EXAMPLES.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef8f4] hover:bg-[#ddf1e8] border border-teal-700/18 text-[#105348] text-[12px] font-semibold transition cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-teal-600 shrink-0" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Input */}
        <form onSubmit={handleAnalyze} className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="credibility-content-input"
                className="text-[12.5px] font-bold text-[#0f483f]"
              >
                Teks Berita / Klaim / Pesan Kesehatan
              </label>
              <span
                className={`text-[11px] font-mono ${
                  trimmedLength > 4000
                    ? 'text-rose-700 font-bold'
                    : trimmedLength >= 15
                      ? 'text-teal-700'
                      : 'text-[#5b867c]'
                }`}
              >
                {trimmedLength} / 4.000
              </span>
            </div>
            <textarea
              id="credibility-content-input"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isLoading}
              placeholder="Tempelkan kutipan berita, pesan WhatsApp, klaim suplemen, atau ringkasan artikel kesehatan (minimal 15 karakter)..."
              className="w-full rounded-2xl bg-[#f3faf7] border border-teal-800/18 px-3.5 py-3 text-[13.5px] sm:text-[14px] text-[#0f352f] placeholder:text-[#5b867c] focus:outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 leading-relaxed resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1">
              <label
                htmlFor="credibility-source-input"
                className="block text-[12px] font-semibold text-[#2a5d53] mb-1"
              >
                Sumber / Platform Asal <span className="font-normal text-[#5b867c]">(Opsional)</span>
              </label>
              <input
                id="credibility-source-input"
                type="text"
                maxLength={200}
                value={sourceHint}
                onChange={(e) => setSourceHint(e.target.value)}
                disabled={isLoading}
                placeholder="Misal: Broadcast WA, TikTok, Portal Berita, atau situs resmi..."
                className="w-full rounded-xl bg-[#f3faf7] border border-teal-800/16 px-3.5 py-2.5 text-[13px] text-[#0f352f] placeholder:text-[#5b867c] focus:outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12"
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white font-bold text-[13.5px] shadow-[0_10px_22px_-10px_rgba(14,98,87,0.75)] hover:brightness-110 active:scale-[0.99] disabled:opacity-45 disabled:shadow-none transition cursor-pointer shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Mengaudit Rubrik...</span>
                </>
              ) : (
                <>
                  <FileSearch className="w-4 h-4" />
                  <span>Audit Kredibilitas</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error State */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              role="alert"
              className="rounded-2xl bg-rose-50 border border-rose-700/25 px-4 py-3 text-[13px] text-rose-900 flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4.5 h-4.5 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hasil Audit */}
        <AnimatePresence>
          {report && verdictStyle && (
            <motion.div
              key="credibility-result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-5 pt-2 border-t border-teal-800/12"
            >
              {/* Ringkasan Skor & Verdict */}
              <div className={`rounded-2xl border p-4 sm:p-5 ${verdictStyle.container}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold ${verdictStyle.badge}`}
                    >
                      <VerdictIcon className="w-3.5 h-3.5" />
                      <span>{report.verdictLabel}</span>
                    </span>
                    <p className="text-[13.5px] sm:text-[14px] leading-relaxed font-medium pt-1">
                      {report.summary}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 bg-white/75 rounded-2xl px-4 py-3 border border-black/5">
                    <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                      Skor CRAAP Total
                    </p>
                    <p className={`text-[28px] sm:text-[32px] font-extrabold font-mono leading-none mt-1 ${verdictStyle.scoreText}`}>
                      {report.overallScore}
                      <span className="text-[14px] font-semibold opacity-65">/100</span>
                    </p>
                  </div>
                </div>

                {/* Progress Bar Skor Total */}
                <div className="mt-3.5 h-2.5 w-full rounded-full bg-white/80 overflow-hidden border border-black/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${report.overallScore}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${verdictStyle.bar}`}
                  />
                </div>
              </div>

              {/* Breakdown Rubrik CRAAP */}
              <div>
                <h3 className="text-[14px] font-extrabold text-[#0b473e] mb-3 flex items-center gap-2">
                  <span>Evaluasi 5 Dimensi CRAAP</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {report.craap.map((item) => {
                    const pct = Math.round((item.score / 20) * 100);
                    return (
                      <div
                        key={item.key}
                        className="rounded-2xl bg-white/90 border border-teal-800/12 p-3.5 shadow-[0_6px_18px_-12px_rgba(11,72,63,0.22)] flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[12.5px] font-bold text-[#0e4f45]">
                              {item.label}
                            </span>
                            <span className="font-mono text-[12px] font-extrabold px-2 py-0.5 rounded-lg bg-[#e8f6f0] text-[#0c5c50]">
                              {item.score}/20
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-teal-900/10 overflow-hidden mb-2">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full rounded-full bg-gradient-to-r from-[#13796a] to-[#24a18d]"
                            />
                          </div>
                          <p className="text-[12px] text-[#28544c] leading-relaxed">
                            {item.reason}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Red Flags (jika ada) */}
              {report.redFlags.length > 0 && (
                <div className="rounded-2xl bg-rose-50/80 border border-rose-700/20 p-4">
                  <h3 className="text-[13px] font-extrabold text-rose-900 mb-2 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                    <span>Indikasi Tanda Bahaya (Red Flags)</span>
                  </h3>
                  <ul className="space-y-1.5 text-[12.5px] text-rose-950 list-disc pl-5">
                    {report.redFlags.map((flag, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Checklist DISCERN */}
              {report.discern.length > 0 && (
                <div>
                  <h3 className="text-[14px] font-extrabold text-[#0b473e] mb-2.5">
                    Checklist Kualitas Informasi Pasien (DISCERN)
                  </h3>
                  <div className="space-y-2">
                    {report.discern.map((item, idx) => {
                      const statusUi = DISCERN_STATUS_UI[item.status];
                      const StatusIcon = statusUi.icon;
                      return (
                        <div
                          key={idx}
                          className="rounded-xl bg-white/85 border border-teal-800/12 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-bold text-[#0f443b]">
                              {item.question}
                            </p>
                            <p className="text-[12px] text-[#356259] mt-0.5">{item.note}</p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-bold shrink-0 self-start sm:self-center ${statusUi.pillClass}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            <span>{statusUi.label}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Rekomendasi & Tautan Verifikasi Ilmiah Aman */}
              <div className="rounded-2xl bg-[#eef8f4] border border-teal-700/18 p-4 space-y-3">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0e584d]">
                    Saran Tindak Lanjut
                  </p>
                  <p className="text-[13px] text-[#11423a] leading-relaxed mt-1">
                    {report.recommendation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {report.verificationQueries.map((query, idx) => (
                    <React.Fragment key={idx}>
                      <a
                        href={buildPubMedSearchUrl(query)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-700/20 text-[#0f5147] text-[12px] font-semibold transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-teal-600" />
                        <span>PubMed: {query.length > 32 ? `${query.slice(0, 32)}…` : query}</span>
                      </a>
                      <a
                        href={buildScholarSearchUrl(query)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-700/20 text-[#0f5147] text-[12px] font-semibold transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-teal-600" />
                        <span>Scholar: {query.length > 32 ? `${query.slice(0, 32)}…` : query}</span>
                      </a>
                    </React.Fragment>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      onAskAI(
                        `Saya baru saja menguji kredibilitas informasi kesehatan berikut (skor CRAAP ${report.overallScore}/100 - ${report.verdictLabel}):\n"${content.trim().slice(0, 500)}"\n\nBisakah kamu jelaskan fakta medis yang benar secara ilmiah dan singkat?`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-[12px] font-bold transition cursor-pointer"
                  >
                    <MessageSquareText className="w-3.5 h-3.5" />
                    <span>Tanya Asisten AI OASEN</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
