import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  GraduationCap,
  Handshake,
  Info,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  MessageSquareHeart,
  ShieldAlert,
  Target,
  Users,
  X,
} from 'lucide-react';
import {
  AboutContent,
  CollaborationRequest,
  EnrichedDraft,
  EventItem,
  FeedbackItem,
  Flashcard,
  Submission,
  VisitorAccessLog,
} from '../types';
import { CREATOR_CREDIT } from '../data/defaults';
import { BrandLogo } from './BrandLogo';
import { AdminDashboard } from './AdminDashboard';

interface AboutTabProps {
  aboutContent: AboutContent;
  onUpdateAbout: (next: AboutContent) => void;
  isAdmin: boolean;
  onSetAdmin: (val: boolean) => void;
  onAdminLogout: () => Promise<void>;
  submissions: Submission[];
  onUpdateSubmissionDraft: (id: string, draft: EnrichedDraft) => void;
  onApproveSubmission: (submission: Submission, code: string, draft: EnrichedDraft) => void;
  onDeleteSubmission: (id: string) => void;
  flashcards: Flashcard[];
  onSaveFlashcard: (card: Flashcard) => void;
  onDeleteFlashcard: (id: string) => void;
  events: EventItem[];
  onSaveEvent: (event: EventItem) => void;
  onDeleteEvent: (id: string) => void;
  collaborations: CollaborationRequest[];
  onSetCollaborationStatus: (id: string, status: 'pending' | 'approved') => void;
  onDeleteCollaboration: (id: string) => void;
  feedbacks: FeedbackItem[];
  onToggleFeedbackRead: (id: string) => void;
  onDeleteFeedback: (id: string) => void;
  accessLogs: VisitorAccessLog[];
  onClearAccessLogs: () => void;
  onOpenFeedback: () => void;
  onOpenEvents: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({
  aboutContent,
  onUpdateAbout,
  isAdmin,
  onSetAdmin,
  onAdminLogout,
  submissions,
  onUpdateSubmissionDraft,
  onApproveSubmission,
  onDeleteSubmission,
  flashcards,
  onSaveFlashcard,
  onDeleteFlashcard,
  events,
  onSaveEvent,
  onDeleteEvent,
  collaborations,
  onSetCollaborationStatus,
  onDeleteCollaboration,
  feedbacks,
  onToggleFeedbackRead,
  onDeleteFeedback,
  accessLogs,
  onClearAccessLogs,
  onOpenFeedback,
  onOpenEvents,
  onNotify,
}) => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput || isVerifying) return;

    setIsVerifying(true);
    setAuthError('');

    try {
      const response = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ code: codeInput }),
      });

      const data = (await response.json().catch(() => null)) as {
        authenticated?: boolean;
        error?: string;
      } | null;

      if (response.ok && data?.authenticated) {
        onSetAdmin(true);
        setAuthModalOpen(false);
        setCodeInput('');
        setAuthError('');
        onNotify('success', 'Akses diterima! Selamat datang di Dasbor Pengelola (Admin).');
      } else {
        setAuthError(
          data?.error || 'Kode akses salah atau layanan autentikasi belum siap.'
        );
      }
    } catch {
      setAuthError(
        'Gagal terhubung ke server autentikasi (/api/admin-auth). Pastikan dijalankan melalui Vercel atau vercel dev.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Jika Admin sudah masuk, tampilkan Dasbor Admin Eksklusif di bagian atas agar langsung mudah dipakai */}
      {isAdmin && (
        <AdminDashboard
          aboutContent={aboutContent}
          onUpdateAbout={onUpdateAbout}
          submissions={submissions}
          onUpdateSubmissionDraft={onUpdateSubmissionDraft}
          onApproveSubmission={onApproveSubmission}
          onDeleteSubmission={onDeleteSubmission}
          flashcards={flashcards}
          onSaveFlashcard={onSaveFlashcard}
          onDeleteFlashcard={onDeleteFlashcard}
          events={events}
          onSaveEvent={onSaveEvent}
          onDeleteEvent={onDeleteEvent}
          collaborations={collaborations}
          onSetCollaborationStatus={onSetCollaborationStatus}
          onDeleteCollaboration={onDeleteCollaboration}
          feedbacks={feedbacks}
          onToggleFeedbackRead={onToggleFeedbackRead}
          onDeleteFeedback={onDeleteFeedback}
          accessLogs={accessLogs}
          onClearAccessLogs={onClearAccessLogs}
          onLogout={() => {
            void onAdminLogout();
          }}
          onNotify={onNotify}
        />
      )}

      {/* Hero Tentang Health OASEN Library */}
      <section className="relative overflow-hidden rounded-[28px] glass-teal p-6 sm:p-9 text-white">
        <div className="absolute inset-0 oasen-card-pattern opacity-40 pointer-events-none" />
        <div className="absolute -right-14 -bottom-16 w-60 h-60 rounded-full bg-emerald-200/18 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-5">
          <BrandLogo size="lg" className="ring-4 ring-white/20" />
          <div className="space-y-3 max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-emerald-100 text-[11px] font-bold uppercase tracking-wider">
              <Info className="w-3.5 h-3.5 text-emerald-200" aria-hidden="true" />
              <span>{aboutContent.heroTag}</span>
            </p>
            <h1 className="text-[23px] sm:text-[31px] font-extrabold leading-[1.2] tracking-tight">
              {aboutContent.heroTitle}
            </h1>
            <p className="text-[14px] sm:text-[15.5px] leading-[1.75] text-emerald-50/92">
              {aboutContent.intro}
            </p>
            <a
              href={`mailto:${aboutContent.contactEmail}`}
              className="pt-1 inline-flex items-center gap-2 text-[12.5px] font-semibold text-emerald-100 hover:text-white underline decoration-emerald-200/50 underline-offset-4 transition"
            >
              <Mail className="w-4 h-4 text-emerald-200" />
              <span>{aboutContent.contactEmail}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-5 glass-panel-strong rounded-[26px] p-6 space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-[19px] font-extrabold text-[#0b3e37]">Visi Kami</h2>
            <p className="font-serif italic text-[17.5px] leading-[1.6] text-[#14473f]">
              &ldquo;{aboutContent.vision}&rdquo;
            </p>
          </div>
          <div className="pt-4 border-t border-teal-900/10 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-[#eef8f3] border border-teal-800/10 p-3">
              <p className="font-mono text-[22px] font-extrabold text-teal-800">
                {flashcards.length}
              </p>
              <p className="text-[11px] font-semibold text-[#3f6d63]">Kartu Ensiklopedia</p>
            </div>
            <div className="rounded-2xl bg-[#eef8f3] border border-teal-800/10 p-3">
              <p className="font-mono text-[22px] font-extrabold text-teal-800">8</p>
              <p className="text-[11px] font-semibold text-[#3f6d63]">Domain Keilmuan</p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 glass-panel-strong rounded-[26px] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1b6d58] to-[#3a9d7f] text-white flex items-center justify-center shadow-sm shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-[19px] font-extrabold text-[#0b3e37]">Misi Utama</h2>
          </div>

          <ul className="space-y-2.5">
            {aboutContent.mission.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl bg-white/85 border border-teal-800/10 px-4 py-3 text-[14px] leading-relaxed text-[#154139]"
              >
                <CheckCircle2 className="w-4.5 h-4.5 text-teal-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Bagian Profil Tim Penyusun & Identitas Pencipta Resmi */}
      <section className="glass-panel-strong rounded-[26px] p-6 sm:p-8 relative overflow-hidden space-y-5">
        <div className="absolute inset-0 oasen-dot-pattern opacity-35 pointer-events-none" />
        <div className="relative z-10 flex items-center gap-2.5">
          <Users className="w-5 h-5 text-teal-700" />
          <h2 className="text-[18px] sm:text-[19px] font-extrabold text-[#0b3e37]">
            Tim Penyusun &amp; Peninjau Ahli
          </h2>
        </div>

        {/* Kartu Identitas Pencipta & Pengembang Utama */}
        <div className="relative z-10 rounded-2xl bg-gradient-to-br from-[#edf8f3] via-white to-[#e3f3eb] border border-teal-700/20 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-5">
          <div
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0c5c52] via-[#158373] to-[#26a18a] text-white font-extrabold text-[20px] flex items-center justify-center shrink-0 shadow-md ring-4 ring-teal-100"
            aria-hidden="true"
          >
            MNR
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
              <Award className="w-3.5 h-3.5 text-teal-600" />
              <span>Pencipta &amp; Pengembang Utama</span>
            </p>
            <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#0a3b34] leading-tight">
              Muhamad Natsir Ramdani
            </h3>
            <p className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#235c51]">
              <GraduationCap className="w-4 h-4 text-teal-700 shrink-0" />
              <span>Program Studi Ilmu Perpustakaan dan Informasi Islam</span>
            </p>
            <p className="pt-1.5 text-[12px] font-semibold text-[#134e44] leading-relaxed border-t border-teal-800/10 mt-2">
              {CREATOR_CREDIT}
            </p>
          </div>
        </div>

        {/* Informasi Peninjau Ahli Lintas Disiplin */}
        <div className="relative z-10 rounded-2xl border border-dashed border-teal-700/25 bg-white/75 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[13px] font-semibold text-[#285a50] leading-relaxed">
            Daftar peninjau ahli lintas disiplin (<em>peer reviewer</em>) sedang terus diperbarui dan terbuka bagi kolaborasi mahasiswa, tenaga kesehatan, ahli gizi, serta pengembang IT.
          </p>
          <button
            type="button"
            onClick={onOpenEvents}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-700/20 text-[#0d4e44] text-[12px] font-bold shrink-0 transition cursor-pointer"
          >
            <Handshake className="w-3.5 h-3.5 text-teal-700" />
            <span>Gabung Kolaborasi</span>
          </button>
        </div>
      </section>

      {/* Catatan Editorial / Disclaimer */}
      <section className="rounded-2xl bg-amber-50/85 border border-amber-300/65 p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-[13px] leading-relaxed text-amber-950/90">
          <span className="font-extrabold uppercase tracking-wide text-[11.5px] block mb-0.5 text-amber-900">
            Catatan Redaksi &amp; Penafian Medis
          </span>
          {aboutContent.editorialNote}
        </div>
      </section>

      {/* Kartu Aksi: Saran & Masukan Web + Akses Pengelola (Admin) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel rounded-[24px] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-teal-700/12 text-teal-700 flex items-center justify-center shrink-0">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#0b3e37]">
                Kotak Kritik &amp; Saran Website
              </h3>
              <p className="text-[12.5px] text-[#3d6b61] leading-relaxed mt-0.5">
                Beri masukan evaluasi untuk pengembangan fitur, desain, atau konten website. Pesan hanya dapat dibaca oleh Admin.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenFeedback}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-sm hover:brightness-110 transition cursor-pointer"
          >
            <MessageSquareHeart className="w-4 h-4" />
            <span>Kirim Saran &amp; Masukan Web</span>
          </button>
        </div>

        <div className="glass-panel rounded-[24px] p-5 flex flex-col justify-between gap-4 border border-teal-800/14">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#0e4e44]/10 text-[#0e4e44] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#0b3e37]">
                Area Pengelola Eksklusif
              </h3>
              <p className="text-[12.5px] text-[#3d6b61] leading-relaxed mt-0.5">
                Khusus editor &amp; pengelola resmi Health OASEN Library untuk moderasi kiriman, kelola kartu, dan membaca kotak masuk saran.
              </p>
            </div>
          </div>

          {isAdmin ? (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-100 hover:bg-emerald-200/80 text-teal-950 text-[13px] font-bold transition cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-teal-700" />
              <span>Dasbor Admin Terbuka (Gulir ke Atas)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setCodeInput('');
                setAuthModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-[#e8f5ef] border border-teal-800/20 text-[#0c453c] text-[13px] font-bold shadow-sm transition cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-teal-700" />
              <span>Akses Pengelola (Admin)</span>
            </button>
          )}
        </div>
      </div>

      {/* Modal Kode Akses Admin */}
      <AnimatePresence>
        {authModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#06221e]/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setAuthModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-auth-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-[26px] overflow-hidden glass-panel-strong shadow-2xl"
            >
              <div className="bg-gradient-to-r from-[#09443c] via-[#116357] to-[#1c8271] px-5 py-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Lock className="w-4.5 h-4.5 text-emerald-200" />
                  <h2 id="admin-auth-title" className="text-[15.5px] font-extrabold">
                    Akses Pengelola (Admin)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="p-1 rounded-lg bg-white/14 hover:bg-white/25 cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={(e) => void handleUnlock(e)} className="p-5 bg-white/95 space-y-4">
                <p className="text-[13px] text-[#356359] leading-relaxed">
                  Masukkan kode sandi pengelola untuk membuka Dasbor Admin eksklusif Health OASEN Library.
                </p>

                <div>
                  <label htmlFor="admin-code" className="block text-[12px] font-bold text-[#114a41] mb-1.5">
                    Kode Akses Admin
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="admin-code"
                      type={showCode ? 'text' : 'password'}
                      autoFocus
                      required
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value);
                        if (authError) setAuthError('');
                      }}
                      placeholder="Masukkan kode pengelola..."
                      className="w-full pl-3.5 pr-10 py-3 rounded-xl bg-white border border-teal-800/20 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 font-mono text-[14px] text-[#0b3831] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCode((v) => !v)}
                      aria-label={showCode ? 'Sembunyikan kode' : 'Tampilkan kode'}
                      className="absolute right-2.5 p-1.5 rounded-lg text-teal-800/60 hover:text-teal-950 cursor-pointer"
                    >
                      {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {authError && (
                    <p className="mt-1.5 text-[12px] font-semibold text-rose-600">{authError}</p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={isVerifying}
                    onClick={() => setAuthModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-teal-800/15 text-[#2c5d53] hover:bg-teal-50 text-[13px] font-semibold disabled:opacity-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isVerifying || !codeInput}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-md hover:brightness-110 disabled:opacity-55 cursor-pointer"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Memverifikasi...
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3.5 h-3.5" />
                        Buka Dasbor
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
