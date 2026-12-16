import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BookOpenCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  Handshake,
  Inbox,
  Library,
  Loader2,
  LogOut,
  MailOpen,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
} from 'lucide-react';
import {
  AboutContent,
  CollaborationRequest,
  DeviceCategory,
  EnrichedDraft,
  EventItem,
  FeedbackItem,
  Flashcard,
  Submission,
  VisitorAccessLog,
} from '../types';
import { CATEGORY_MAP, getNextCodeForCategory } from '../data/categories';
import { DEFAULT_ABOUT_CONTENT } from '../data/defaults';
import { enrichSubmissionWithAI } from '../services/gemini';
import {
  buildPubMedSearchUrl,
  buildScholarSearchUrl,
  formatIndonesianDateTime,
} from '../utils/device';
import { FlashcardEditorModal } from './FlashcardEditorModal';
import {
  AdminCollaborationsPanel,
  AdminEventsPanel,
} from './AdminEventsCollabPanels';

type AdminSubTab = 'moderasi' | 'kartu' | 'event' | 'kolaborasi' | 'tentang' | 'saran' | 'log';

interface AdminDashboardProps {
  aboutContent: AboutContent;
  onUpdateAbout: (next: AboutContent) => void;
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
  onLogout: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  aboutContent,
  onUpdateAbout,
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
  onLogout,
  onNotify,
}) => {
  const [subTab, setSubTab] = useState<AdminSubTab>('moderasi');
  const [logTypeFilter, setLogTypeFilter] = useState<'all' | 'tab' | 'materi'>('all');
  const [logDeviceFilter, setLogDeviceFilter] = useState<'all' | DeviceCategory>('all');
  const [confirmClearLogs, setConfirmClearLogs] = useState(false);

  // State edit halaman Tentang
  const [aboutDraft, setAboutDraft] = useState<AboutContent>(aboutContent);
  const [missionText, setMissionText] = useState(aboutContent.mission.join('\n'));

  useEffect(() => {
    setAboutDraft(aboutContent);
    setMissionText(aboutContent.mission.join('\n'));
  }, [aboutContent]);

  // State moderasi AI
  const [enrichingId, setEnrichingId] = useState<string | null>(null);

  // State kelola kartu
  const [cardSearch, setCardSearch] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null);
  const [confirmDeleteCardId, setConfirmDeleteCardId] = useState<string | null>(null);

  const pendingSubmissions = submissions.filter((s) => s.status === 'pending');
  const pendingCollabCount = collaborations.filter((c) => c.status === 'pending').length;
  const unreadFeedbacks = feedbacks.filter((f) => !f.isRead).length;
  const existingCodes = flashcards.map((f) => f.code);

  const handleEnrich = async (sub: Submission) => {
    setEnrichingId(sub.id);
    try {
      const { draft, usedFallback } = await enrichSubmissionWithAI({
        title: sub.title,
        category: sub.category,
        description: sub.description,
      });
      onUpdateSubmissionDraft(sub.id, draft);
      onNotify(
        usedFallback ? 'info' : 'success',
        usedFallback
          ? 'Draf jurnal cadangan berhasil disiapkan (koneksi AI sempat terganggu). Silakan tinjau sebelum menayangkan.'
          : 'AI OASEN berhasil melengkapi draf ilmiah & daftar pustaka jurnal!'
      );
    } catch {
      onNotify('error', 'Gagal memproses draf AI. Silakan coba lagi.');
    } finally {
      setEnrichingId(null);
    }
  };

  const handlePublishSubmission = (sub: Submission) => {
    const nextCode = getNextCodeForCategory(sub.category, existingCodes);
    const draft: EnrichedDraft = sub.enrichedDraft ?? {
      subtitle: `Kontribusi edukatif bidang ${CATEGORY_MAP[sub.category].shortLabel}`,
      summary:
        sub.description.length > 165
          ? `${sub.description.slice(0, 162).trim()}...`
          : sub.description,
      definition: sub.description,
      classifications: [
        {
          label: 'Ringkasan Utama',
          range: 'Materi Kontributor',
          note: 'Dapat diperkaya melalui menu Edit Kartu',
        },
      ],
      causes: ['Disampaikan berdasarkan usulan kontributor (dapat dilengkapi editor).'],
      causalFlow: ['Pengamatan/topik awal → edukasi literasi → penerapan pola hidup sehat.'],
      prevention: ['Terapkan edukasi kesehatan berbasis bukti dan pemantauan rutin.'],
      treatment: ['Sesuaikan penanganan dengan evaluasi tenaga kesehatan profesional.'],
      doctorNote:
        'Materi ini merupakan kontribusi edukasi publik yang telah ditinjau redaksi. Konsultasikan kondisi pribadi Anda dengan dokter.',
      references: [
        {
          authors: 'National Library of Medicine (PubMed)',
          year: '2024',
          title: `Literature Reference on ${sub.title}`,
          source: 'PubMed / MEDLINE',
          doiOrUrl: 'pubmed.ncbi.nlm.nih.gov',
          url: buildPubMedSearchUrl(sub.title),
        },
        {
          authors: 'Google Scholar Academic Index',
          year: '2024',
          title: `${sub.title}`,
          source: 'Google Scholar',
          doiOrUrl: 'scholar.google.com',
          url: buildScholarSearchUrl(sub.title),
        },
      ],
    };

    onApproveSubmission(sub, nextCode, draft);
    onNotify(
      'success',
      `"${sub.title}" tayang di Pustaka sebagai [${nextCode}] dengan kredit ${sub.senderName}!`
    );
  };

  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMissions = missionText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    onUpdateAbout({
      ...aboutDraft,
      mission: cleanedMissions.length > 0 ? cleanedMissions : DEFAULT_ABOUT_CONTENT.mission,
    });
    onNotify('success', 'Perubahan teks halaman Tentang berhasil disimpan.');
  };

  const filteredCards = flashcards.filter((c) => {
    const q = cardSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.code.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.contributorName?.toLowerCase().includes(q) ?? false)
    );
  });

  const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] overflow-hidden glass-panel-strong border-2 border-teal-700/25 shadow-[0_24px_54px_-20px_rgba(9,62,54,0.35)]"
    >
      {/* Header Dasbor Admin */}
      <div className="bg-gradient-to-r from-[#083f38] via-[#0f5e53] to-[#1a7e6e] px-5 sm:px-7 py-5 text-white relative overflow-hidden">
        <div className="absolute inset-0 oasen-card-pattern opacity-35 pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-300/20 border border-emerald-200/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[18px] sm:text-[20px] font-extrabold tracking-tight">
                  Dasbor Pengelola (Admin)
                </h2>
                <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-300 text-teal-950">
                  Terverifikasi
                </span>
              </div>
              <p className="text-[12.5px] text-emerald-100/90">
                Kelola moderasi kontribusi, lengkapi jurnal dengan AI, atur kartu Pustaka &amp; baca masukan web.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/14 hover:bg-rose-500/80 border border-white/25 text-white text-[12px] font-bold transition self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Kunci &amp; Keluar</span>
          </button>
        </div>

        {/* Ringkasan Statistik Cepat */}
        <div className="relative z-10 mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Usulan Pending</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {pendingSubmissions.length}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Kartu Pustaka</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {flashcards.length}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Event &amp; Webinar</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {events.length}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Collab Pending</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {pendingCollabCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Saran Baru</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {unreadFeedbacks}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 px-3 py-2.5">
            <p className="text-[10.5px] text-emerald-100/85 font-medium">Log Akses</p>
            <p className="font-mono text-[19px] font-extrabold leading-tight mt-0.5">
              {accessLogs.length}
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Tab Navigasi Admin */}
      <div className="px-4 sm:px-6 pt-4 pb-2 bg-[#edf7f2] border-b border-teal-900/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          {
            id: 'moderasi' as const,
            label: 'Moderasi Kiriman',
            icon: Clock,
            badge: pendingSubmissions.length,
          },
          {
            id: 'kartu' as const,
            label: 'Kelola Kartu Pustaka',
            icon: Library,
            badge: flashcards.length,
          },
          {
            id: 'event' as const,
            label: 'Kelola Event',
            icon: CalendarDays,
            badge: events.length,
          },
          {
            id: 'kolaborasi' as const,
            label: 'Kolaborasi',
            icon: Handshake,
            badge: pendingCollabCount,
          },
          {
            id: 'tentang' as const,
            label: 'Edit Halaman Tentang',
            icon: FileText,
            badge: 0,
          },
          {
            id: 'saran' as const,
            label: 'Saran & Masukan Web',
            icon: Inbox,
            badge: unreadFeedbacks,
          },
          {
            id: 'log' as const,
            label: 'Log Akses Pengunjung',
            icon: Activity,
            badge: accessLogs.length,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white shadow-sm'
                  : 'bg-white/75 hover:bg-white text-[#1e5248] border border-teal-800/12'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
              {t.badge > 0 && (
                <span
                  className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-teal-700/12 text-teal-800'
                  }`}
                >
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Isi Sub-Tab */}
      <div className="p-4 sm:p-6 bg-white/88">
        {/* B. MODERASI KIRIMAN PUBLIK */}
        {subTab === 'moderasi' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
                  Antrean Usulan Materi Publik
                </h3>
                <p className="text-[12.5px] text-[#3f6d63]">
                  Klik <strong>&ldquo;Lengkapi Jurnal Otomatis (AI)&rdquo;</strong> untuk menyusun struktur 5 bagian &amp; sitasi jurnal, lalu <strong>&ldquo;Setujui &amp; Tayangkan&rdquo;</strong>.
                </p>
              </div>
            </div>

            {pendingSubmissions.length === 0 ? (
              <div className="rounded-2xl bg-[#f3faf7] border border-dashed border-teal-800/20 p-8 text-center space-y-2">
                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                <p className="text-[14.5px] font-bold text-[#0e423a]">
                  Semua antrean moderasi sudah bersih!
                </p>
                <p className="text-[12.5px] text-[#457268]">
                  Kiriman baru dari pengunjung di tab Kontribusi akan langsung muncul di sini.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {pendingSubmissions.map((sub) => {
                  const cat = CATEGORY_MAP[sub.category];
                  const isBusy = enrichingId === sub.id;
                  const nextCode = getNextCodeForCategory(sub.category, existingCodes);
                  const draft = sub.enrichedDraft;

                  return (
                    <div
                      key={sub.id}
                      className="rounded-2xl border border-teal-800/15 bg-gradient-to-b from-white to-[#f4faf7] p-4 sm:p-5 space-y-4 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-lg border ${cat.surfaceTint}`}>
                              [{sub.category}] {cat.label}
                            </span>
                            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-teal-900/6 text-teal-800">
                              Calon kode: [{nextCode}]
                            </span>
                            <span className="text-[11px] text-[#568177]">
                              {formatDateTime(sub.createdAt)}
                            </span>
                          </div>
                          <h4 className="text-[17px] font-extrabold text-[#0b3e37]">
                            {sub.title}
                          </h4>
                          <p className="text-[12.5px] font-semibold text-teal-800">
                            Pengirim: {sub.senderName}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSubmission(sub.id);
                            onNotify('info', `Usulan "${sub.title}" dihapus dari antrean.`);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11.5px] font-bold transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Tolak / Hapus
                        </button>
                      </div>

                      <div className="rounded-xl bg-white border border-teal-800/10 p-3.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#4e7a70] mb-1">
                          Penjelasan &amp; Maksud Asli Pengirim
                        </p>
                        <p className="text-[13.5px] leading-relaxed text-[#17413a] whitespace-pre-wrap">
                          {sub.description}
                        </p>
                      </div>

                      {sub.imageUrl && (
                        <img
                          src={sub.imageUrl}
                          alt={`Lampiran ${sub.title}`}
                          className="max-h-48 rounded-xl border border-teal-800/12 object-cover"
                        />
                      )}

                      {/* Pratinjau Draf AI yang Bisa Diedit Ringkas */}
                      {draft && (
                        <div className="rounded-2xl bg-emerald-50/75 border border-emerald-700/20 p-4 space-y-3">
                          <div className="flex items-center gap-2 text-emerald-900">
                            <Sparkles className="w-4 h-4 text-teal-700" />
                            <span className="text-[12.5px] font-extrabold">
                              Draf Hasil Pengayaan AI Siap Ditinjau ({draft.references.length} Sitasi Jurnal)
                            </span>
                          </div>

                          <div className="space-y-2.5 text-[12.5px]">
                            <div>
                              <label className="block font-bold text-[#144c42] mb-0.5">
                                Pengertian &amp; Konteks (dapat diedit):
                              </label>
                              <textarea
                                rows={3}
                                value={draft.definition}
                                onChange={(e) =>
                                  onUpdateSubmissionDraft(sub.id, {
                                    ...draft,
                                    definition: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-800/15 text-[12.5px] leading-relaxed focus:outline-none focus:border-teal-600"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white/90 border border-emerald-800/12 p-3">
                                <p className="font-bold text-[#144c42] mb-1">
                                  Klasifikasi ({draft.classifications.length}):
                                </p>
                                <ul className="space-y-1 text-[11.5px] text-[#28584f]">
                                  {draft.classifications.map((c, i) => (
                                    <li key={i}>
                                      <strong>{c.label}:</strong>{' '}
                                      <span className="font-mono">{c.range}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="rounded-xl bg-white/90 border border-emerald-800/12 p-3">
                                <p className="font-bold text-[#144c42] mb-1">
                                  Ringkasan Poin:
                                </p>
                                <p className="text-[11.5px] text-[#28584f] leading-relaxed">
                                  Penyebab: {draft.causes.length} poin • Alur sebab-akibat:{' '}
                                  {draft.causalFlow.length} langkah • Pencegahan:{' '}
                                  {draft.prevention.length} poin • Penanganan:{' '}
                                  {draft.treatment.length} poin.
                                </p>
                              </div>
                            </div>

                            <div className="rounded-xl bg-white/90 border border-emerald-800/12 p-3 space-y-1.5">
                              <p className="font-bold text-[#144c42] flex items-center gap-1.5">
                                <BookOpenCheck className="w-3.5 h-3.5 text-teal-700" />
                                Daftar Pustaka Jurnal Otomatis:
                              </p>
                              <ul className="space-y-1.5 text-[11.5px] text-[#214f46]">
                                {draft.references.map((r, i) => (
                                  <li key={i} className="flex items-start justify-between gap-2">
                                    <span>
                                      [{i + 1}] <strong>{r.authors}</strong> ({r.year}).{' '}
                                      <em>{r.title}</em>. {r.source} —{' '}
                                      <span className="font-mono text-teal-700">{r.doiOrUrl}</span>
                                    </span>
                                    <a
                                      href={r.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-teal-700 shrink-0 hover:underline"
                                      title="Cek tautan"
                                    >
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tombol Aksi Moderasi */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleEnrich(sub)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-700/25 text-[#0d5046] text-[12.5px] font-bold shadow-sm transition disabled:opacity-60 cursor-pointer"
                        >
                          {isBusy ? (
                            <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                          ) : (
                            <Sparkles className="w-4 h-4 text-teal-600" />
                          )}
                          <span>
                            {isBusy
                              ? 'Menyusun Jurnal dengan AI...'
                              : draft
                              ? 'Perbarui Jurnal Otomatis (AI)'
                              : 'Lengkapi Jurnal Otomatis (AI)'}
                          </span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handlePublishSubmission(sub)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white text-[12.5px] font-bold shadow-md hover:brightness-110 transition disabled:opacity-50 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Setujui &amp; Tayangkan ke Pustaka</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* C. KELOLA KARTU PUSTAKA */}
        {subTab === 'kartu' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-teal-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={cardSearch}
                  onChange={(e) => setCardSearch(e.target.value)}
                  placeholder="Cari kode atau judul kartu..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] focus:outline-none focus:border-teal-600"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingCard(null);
                  setEditorOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-md hover:brightness-110 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kartu Baru</span>
              </button>
            </div>

            <div className="space-y-2 max-h-[480px] overflow-y-auto oasen-scroll pr-1">
              {filteredCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-xl bg-white border border-teal-800/12 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-teal-600/30 transition"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-teal-700/10 text-teal-900">
                        [{card.code}]
                      </span>
                      <span className="text-[11px] font-semibold text-[#47756b]">
                        {CATEGORY_MAP[card.category].shortLabel} • {card.references.length} ref
                      </span>
                      {card.contributorName && (
                        <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          Kontributor: {card.contributorName}
                        </span>
                      )}
                    </div>
                    <p className="text-[14px] font-bold text-[#0c3f38] truncate mt-0.5">
                      {card.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCard(card);
                        setEditorOpen(true);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-900 text-[12px] font-bold transition cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    {confirmDeleteCardId === card.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteFlashcard(card.id);
                            setConfirmDeleteCardId(null);
                            onNotify('info', `Kartu [${card.code}] dihapus.`);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[11.5px] font-bold cursor-pointer"
                        >
                          Yakin Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCardId(null)}
                          className="px-2 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-[11.5px] font-semibold cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteCardId(card.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[12px] font-bold transition cursor-pointer"
                        aria-label={`Hapus ${card.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* A. EDIT HALAMAN TENTANG */}
        {subTab === 'tentang' && (
          <form onSubmit={handleSaveAbout} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
                  Edit Teks Halaman &ldquo;Tentang&rdquo;
                </h3>
                <p className="text-[12.5px] text-[#3f6d63]">
                  Perubahan akan langsung memperbarui tampilan halaman Tentang bagi seluruh pengunjung.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAboutDraft(DEFAULT_ABOUT_CONTENT);
                  setMissionText(DEFAULT_ABOUT_CONTENT.mission.join('\n'));
                  onNotify('info', 'Form dikembalikan ke teks bawaan. Klik Simpan untuk menerapkan.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-teal-800/18 text-[#285a50] hover:bg-teal-50 text-[12px] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Default
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                  Label Tag Atas
                </label>
                <input
                  type="text"
                  value={aboutDraft.heroTag}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, heroTag: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                  Judul Utama
                </label>
                <input
                  type="text"
                  value={aboutDraft.heroTitle}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, heroTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13.5px] font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                Deskripsi Pengantar Platform
              </label>
              <textarea
                rows={4}
                value={aboutDraft.intro}
                onChange={(e) => setAboutDraft({ ...aboutDraft, intro: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13.5px] leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                Visi
              </label>
              <textarea
                rows={2}
                value={aboutDraft.vision}
                onChange={(e) => setAboutDraft({ ...aboutDraft, vision: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13.5px]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                Daftar Misi (1 poin per baris)
              </label>
              <textarea
                rows={5}
                value={missionText}
                onChange={(e) => setMissionText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                  Catatan Redaksi / Disclaimer Medis
                </label>
                <textarea
                  rows={2}
                  value={aboutDraft.editorialNote}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, editorialNote: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-teal-800/15 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                  Email Redaksi
                </label>
                <input
                  type="email"
                  value={aboutDraft.contactEmail}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, contactEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-md hover:brightness-110 transition cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Halaman Tentang</span>
              </button>
            </div>
          </form>
        )}

        {/* D. KOTAK MASUK SARAN & MASUKAN WEB */}
        {subTab === 'saran' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
                Kotak Masuk Saran &amp; Masukan Web (Privat)
              </h3>
              <p className="text-[12.5px] text-[#3f6d63]">
                Seluruh pesan evaluasi dari pengunjung hanya dapat dibaca melalui dasbor ini.
              </p>
            </div>

            {feedbacks.length === 0 ? (
              <div className="rounded-2xl bg-[#f3faf7] border border-dashed border-teal-800/20 p-8 text-center text-[13.5px] text-[#457268]">
                Kotak masuk masih kosong. Belum ada saran atau masukan yang dikirim.
              </div>
            ) : (
              <div className="space-y-3">
                {feedbacks.map((fb) => (
                  <div
                    key={fb.id}
                    className={`rounded-2xl border p-4 space-y-2 transition ${
                      fb.isRead
                        ? 'bg-white/80 border-teal-800/10'
                        : 'bg-gradient-to-br from-emerald-50/90 to-white border-teal-600/35 shadow-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {!fb.isRead && (
                          <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold uppercase">
                            Baru
                          </span>
                        )}
                        <span className="text-[13.5px] font-extrabold text-[#0c3f38]">
                          {fb.senderName}
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-700/10 text-teal-800">
                          {fb.topic}
                        </span>
                        <span className="text-[11px] text-[#5c867c]">
                          {formatDateTime(fb.createdAt)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleFeedbackRead(fb.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-teal-50 border border-teal-800/15 text-[#175147] text-[11.5px] font-semibold cursor-pointer"
                        >
                          {fb.isRead ? (
                            <>
                              <MailOpen className="w-3.5 h-3.5" /> Tandai Belum Dibaca
                            </>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" /> Tandai Dibaca
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteFeedback(fb.id);
                            onNotify('info', 'Pesan masukan telah dihapus.');
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                          aria-label="Hapus masukan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-[#18433c] whitespace-pre-wrap">
                      {fb.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* E. LOG AKSES PENGUNJUNG (REAL-TIME & ANONIM, TANPA DATA DUMMY) */}
        {subTab === 'log' && (() => {
          const desktopCount = accessLogs.filter((l) => l.deviceType === 'Desktop').length;
          const mobileCount = accessLogs.filter((l) => l.deviceType === 'Mobile').length;
          const tabletCount = accessLogs.filter((l) => l.deviceType === 'Tablet').length;
          const materiCount = accessLogs.filter((l) => l.pageType === 'materi').length;
          const filteredLogs = accessLogs.filter((l) => {
            if (logTypeFilter !== 'all' && l.pageType !== logTypeFilter) return false;
            if (logDeviceFilter !== 'all' && l.deviceType !== logDeviceFilter) return false;
            return true;
          });

          const renderDeviceIcon = (type: DeviceCategory) => {
            if (type === 'Mobile') return <Smartphone className="w-3.5 h-3.5 text-teal-700" />;
            if (type === 'Tablet') return <Tablet className="w-3.5 h-3.5 text-teal-700" />;
            return <Monitor className="w-3.5 h-3.5 text-teal-700" />;
          };

          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
                    Log Akses Pengunjung (Real-Time Anonim)
                  </h3>
                  <p className="text-[12.5px] text-[#3f6d63]">
                    Mencatat tanggal &amp; jam kunjungan, halaman/materi yang dibuka, dan jenis perangkat secara anonim tanpa nama/IP dan tanpa data dummy.
                  </p>
                </div>

                {accessLogs.length > 0 && (
                  confirmClearLogs ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClearAccessLogs();
                          setConfirmClearLogs(false);
                          onNotify('info', 'Seluruh log akses pengunjung telah dibersihkan.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11.5px] font-bold cursor-pointer"
                      >
                        Yakin Bersihkan
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearLogs(false)}
                        className="px-2.5 py-1.5 rounded-xl bg-gray-100 text-gray-700 text-[11.5px] font-semibold cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearLogs(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[12px] font-bold transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Bersihkan Log</span>
                    </button>
                  )
                )}
              </div>

              {/* Ringkasan perangkat & materi real-time */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl bg-[#f3faf7] border border-teal-800/12 px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#457268]">Desktop</p>
                    <p className="font-mono text-[18px] font-extrabold text-[#0b3e37]">{desktopCount}</p>
                  </div>
                  <Monitor className="w-5 h-5 text-teal-700/70" />
                </div>
                <div className="rounded-xl bg-[#f3faf7] border border-teal-800/12 px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#457268]">Mobile</p>
                    <p className="font-mono text-[18px] font-extrabold text-[#0b3e37]">{mobileCount}</p>
                  </div>
                  <Smartphone className="w-5 h-5 text-teal-700/70" />
                </div>
                <div className="rounded-xl bg-[#f3faf7] border border-teal-800/12 px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#457268]">Tablet</p>
                    <p className="font-mono text-[18px] font-extrabold text-[#0b3e37]">{tabletCount}</p>
                  </div>
                  <Tablet className="w-5 h-5 text-teal-700/70" />
                </div>
                <div className="rounded-xl bg-[#f3faf7] border border-teal-800/12 px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#457268]">Akses Materi</p>
                    <p className="font-mono text-[18px] font-extrabold text-[#0b3e37]">{materiCount}</p>
                  </div>
                  <Library className="w-5 h-5 text-teal-700/70" />
                </div>
              </div>

              {/* Filter tipe & perangkat */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={logTypeFilter}
                  onChange={(e) => setLogTypeFilter(e.target.value as 'all' | 'tab' | 'materi')}
                  aria-label="Filter jenis halaman"
                  className="px-3 py-2 rounded-xl bg-white border border-teal-800/15 text-[12px] font-semibold text-[#134a41] focus:outline-none focus:border-teal-600 cursor-pointer"
                >
                  <option value="all">Semua Aktivitas</option>
                  <option value="tab">Halaman / Menu Utama</option>
                  <option value="materi">Materi Pustaka Dibuka</option>
                </select>
                <select
                  value={logDeviceFilter}
                  onChange={(e) => setLogDeviceFilter(e.target.value as 'all' | DeviceCategory)}
                  aria-label="Filter jenis perangkat"
                  className="px-3 py-2 rounded-xl bg-white border border-teal-800/15 text-[12px] font-semibold text-[#134a41] focus:outline-none focus:border-teal-600 cursor-pointer"
                >
                  <option value="all">Semua Perangkat</option>
                  <option value="Desktop">Desktop</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Tablet">Tablet</option>
                </select>
                <span className="text-[11.5px] font-medium text-[#527e74] ml-auto">
                  Menampilkan {filteredLogs.length} dari {accessLogs.length} catatan
                </span>
              </div>

              {filteredLogs.length === 0 ? (
                <div className="rounded-2xl bg-[#f3faf7] border border-dashed border-teal-800/20 p-8 text-center text-[13px] text-[#457268]">
                  {accessLogs.length === 0
                    ? 'Belum ada log akses pengunjung yang tercatat. Setiap kunjungan halaman atau pembukaan materi akan direkam otomatis secara real-time.'
                    : 'Tidak ada catatan log yang sesuai dengan filter yang dipilih.'}
                </div>
              ) : (
                <>
                  {/* Tabel Desktop */}
                  <div className="hidden sm:block overflow-x-auto max-h-[420px] oasen-scroll rounded-2xl border border-teal-800/14">
                    <table className="w-full text-left text-[12.5px] border-collapse">
                      <thead className="sticky top-0 z-10 bg-[#eaf6f0] text-[#0c453c]">
                        <tr>
                          <th className="px-3.5 py-2.5 font-bold border-b border-teal-800/12">Tanggal &amp; Jam</th>
                          <th className="px-3.5 py-2.5 font-bold border-b border-teal-800/12">Halaman / Materi Dibuka</th>
                          <th className="px-3.5 py-2.5 font-bold border-b border-teal-800/12">Jenis Perangkat</th>
                          <th className="px-3.5 py-2.5 font-bold border-b border-teal-800/12">Sesi Anonim</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLogs.map((log) => (
                          <tr key={log.id} className="odd:bg-white even:bg-[#f8fcfa] hover:bg-teal-50/50 transition-colors">
                            <td className="px-3.5 py-2.5 font-mono text-[11.5px] text-[#285a50] border-b last:border-b-0 border-teal-800/8 whitespace-nowrap">
                              {formatIndonesianDateTime(log.visitedAt, true)}
                            </td>
                            <td className="px-3.5 py-2.5 border-b last:border-b-0 border-teal-800/8">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                                    log.pageType === 'materi'
                                      ? 'bg-teal-700/12 text-teal-900'
                                      : 'bg-emerald-100 text-emerald-900'
                                  }`}
                                >
                                  {log.pageType === 'materi' ? 'Materi' : 'Halaman'}
                                </span>
                                <span className="font-semibold text-[#0c3f38]">{log.page}</span>
                              </div>
                            </td>
                            <td className="px-3.5 py-2.5 border-b last:border-b-0 border-teal-800/8 whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5 text-[#184c43]">
                                {renderDeviceIcon(log.deviceType)}
                                <span className="font-bold">{log.deviceType}</span>
                                <span className="text-[11px] text-[#527e74]">({log.deviceDetail})</span>
                              </div>
                            </td>
                            <td className="px-3.5 py-2.5 font-mono text-[11px] text-[#527e74] border-b last:border-b-0 border-teal-800/8 whitespace-nowrap">
                              {log.sessionId}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Daftar Kartu Mobile */}
                  <div className="sm:hidden space-y-2 max-h-[420px] overflow-y-auto oasen-scroll">
                    {filteredLogs.map((log) => (
                      <div
                        key={log.id}
                        className="rounded-xl bg-white border border-teal-800/12 p-3 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                              log.pageType === 'materi'
                                ? 'bg-teal-700/12 text-teal-900'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                          >
                            {log.pageType === 'materi' ? 'Materi' : 'Halaman'}
                          </span>
                          <span className="font-mono text-[10.5px] text-[#527e74]">
                            {formatIndonesianDateTime(log.visitedAt, true)}
                          </span>
                        </div>
                        <p className="text-[13px] font-bold text-[#0c3f38] leading-snug">
                          {log.page}
                        </p>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#3a685e]">
                          <span className="inline-flex items-center gap-1 font-semibold">
                            {renderDeviceIcon(log.deviceType)}
                            {log.deviceType} • {log.deviceDetail}
                          </span>
                          <span className="font-mono text-[10px] text-[#5c867c]">{log.sessionId}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {/* F. KELOLA EVENT & WEBINAR */}
        {subTab === 'event' && (
          <AdminEventsPanel
            events={events}
            onSaveEvent={onSaveEvent}
            onDeleteEvent={onDeleteEvent}
            onNotify={onNotify}
          />
        )}

        {/* G. MODERASI KOLABORASI MULTIDISIPLIN (KONTAK PRIVAT) */}
        {subTab === 'kolaborasi' && (
          <AdminCollaborationsPanel
            collaborations={collaborations}
            onSetStatus={onSetCollaborationStatus}
            onDelete={onDeleteCollaboration}
            onNotify={onNotify}
          />
        )}
      </div>

      {/* Modal Tambah / Edit Kartu Flashcard */}
      <FlashcardEditorModal
        isOpen={editorOpen}
        initialCard={editingCard}
        existingCodes={existingCodes}
        onClose={() => {
          setEditorOpen(false);
          setEditingCard(null);
        }}
        onSave={(saved) => {
          onSaveFlashcard(saved);
          setEditorOpen(false);
          onNotify(
            'success',
            editingCard
              ? `Kartu [${saved.code}] berhasil diperbarui.`
              : `Kartu baru [${saved.code}] berhasil ditambahkan ke Pustaka!`
          );
          setEditingCard(null);
        }}
      />
    </motion.section>
  );
};
