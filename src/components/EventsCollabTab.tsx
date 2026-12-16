import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Handshake,
  Lock,
  MapPin,
  Mic,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { EventCategory, EventItem, PublicCollaboration } from '../types';
import { EXPERTISE_SUGGESTIONS } from '../data/defaults';

type EventSubTab = 'events' | 'collab';

interface EventsCollabTabProps {
  events: EventItem[];
  approvedCollaborations: PublicCollaboration[];
  pendingCollabCount: number;
  onSubmitCollaboration: (payload: {
    name: string;
    affiliation: string;
    expertise: string;
    contact: string;
    topic: string;
    idea: string;
  }) => void;
  onOpenFeedback: () => void;
}

const EVENT_CATEGORIES: ('Semua' | EventCategory)[] = [
  'Semua',
  'Webinar',
  'Seminar',
  'Lokakarya',
  'Diskusi',
];

function formatEventDate(dateStr: string): string {
  if (!dateStr) return 'Jadwal menyusul';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getSafeHref(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

export const EventsCollabTab: React.FC<EventsCollabTabProps> = ({
  events,
  approvedCollaborations,
  pendingCollabCount,
  onSubmitCollaboration,
  onOpenFeedback,
}) => {
  const [subTab, setSubTab] = useState<EventSubTab>('events');
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | EventCategory>('Semua');

  // Form Ruang Kolaborasi Multidisiplin
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [expertise, setExpertise] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('');
  const [idea, setIdea] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const sortedFilteredEvents = useMemo(() => {
    const list =
      categoryFilter === 'Semua'
        ? events
        : events.filter((e) => e.category === categoryFilter);
    return [...list].sort((a, b) => {
      if (a.status === 'Terbuka' && b.status !== 'Terbuka') return -1;
      if (a.status !== 'Terbuka' && b.status === 'Terbuka') return 1;
      return a.date.localeCompare(b.date);
    });
  }, [events, categoryFilter]);

  const canSubmit =
    name.trim().length > 0 &&
    affiliation.trim().length > 0 &&
    expertise.trim().length > 0 &&
    contact.trim().length > 0 &&
    topic.trim().length > 0 &&
    idea.trim().length >= 15;

  const handleCollabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmitCollaboration({
      name: name.trim(),
      affiliation: affiliation.trim(),
      expertise: expertise.trim(),
      contact: contact.trim(),
      topic: topic.trim(),
      idea: idea.trim(),
    });
    setName('');
    setAffiliation('');
    setExpertise('');
    setContact('');
    setTopic('');
    setIdea('');
    setJustSubmitted(true);
    window.setTimeout(() => setJustSubmitted(false), 7000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Banner Intro */}
      <section className="relative overflow-hidden rounded-[28px] glass-teal p-6 sm:p-8 text-white">
        <div className="absolute inset-0 oasen-card-pattern opacity-40 pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-emerald-200/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-2.5">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-100">
            <span className="w-2 h-2 rounded-full bg-emerald-300" aria-hidden="true" />
            <span>Kegiatan &amp; Jejaring Lintas Jurusan</span>
          </p>
          <h1 className="text-[24px] sm:text-[31px] font-extrabold tracking-tight leading-tight">
            Event &amp; Kolaborasi Multidisiplin
          </h1>
          <p className="text-[14px] sm:text-[15px] text-emerald-50/92 leading-relaxed">
            Ikuti jadwal webinar literasi kesehatan, seminar informatika medis, dan lokakarya lintas disiplin—atau ajak kolaborasi riset, peninjauan materi medis, maupun pengembangan fitur web bersama mahasiswa, tenaga kesehatan, ahli gizi, dan pengembang IT.
          </p>
        </div>
      </section>

      {/* Switcher 2 Tab Utama */}
      <div
        className="glass-panel-strong rounded-2xl p-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
        role="tablist"
        aria-label="Pilih bagian Event dan Kolaborasi"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'events'}
          onClick={() => setSubTab('events')}
          className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-[13px] font-extrabold transition cursor-pointer ${
            subTab === 'events'
              ? 'bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white shadow-sm'
              : 'text-[#1b5248] hover:bg-teal-900/[0.04]'
          }`}
        >
          <CalendarDays className="w-4.5 h-4.5 shrink-0" />
          <span>Info Event &amp; Webinar</span>
          <span
            className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${
              subTab === 'events' ? 'bg-white/20 text-white' : 'bg-teal-700/12 text-teal-800'
            }`}
          >
            {events.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'collab'}
          onClick={() => setSubTab('collab')}
          className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-[13px] font-extrabold transition cursor-pointer ${
            subTab === 'collab'
              ? 'bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white shadow-sm'
              : 'text-[#1b5248] hover:bg-teal-900/[0.04]'
          }`}
        >
          <Handshake className="w-4.5 h-4.5 shrink-0" />
          <span>Ruang Kolaborasi Multidisiplin</span>
          <span
            className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${
              subTab === 'collab' ? 'bg-white/20 text-white' : 'bg-teal-700/12 text-teal-800'
            }`}
          >
            {approvedCollaborations.length}
          </span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: INFO EVENT & WEBINAR */}
        {subTab === 'events' ? (
          <motion.section
            key="tab-events"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            {events.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {EVENT_CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                          : 'bg-white/85 hover:bg-white text-[#1e5248] border-teal-800/15'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}

            {events.length === 0 ? (
              <div className="glass-panel-strong rounded-[26px] px-6 py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-teal-700/10 text-teal-700 flex items-center justify-center mx-auto" aria-hidden="true">
                  <CalendarDays className="w-7 h-7" />
                </div>
                <h2 className="text-[18px] font-extrabold text-[#0b3e37]">
                  Belum Ada Jadwal Event &amp; Webinar
                </h2>
                <p className="text-[13.5px] text-[#3a685e] max-w-md mx-auto leading-relaxed">
                  Jadwal webinar literasi kesehatan, seminar informatika medis, atau lokakarya lintas disiplin belum tersedia saat ini. Kegiatan resmi akan tampil otomatis di sini setelah dipublikasikan oleh pengelola.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubTab('collab')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-[12.5px] font-bold transition cursor-pointer"
                  >
                    <Handshake className="w-4 h-4" />
                    <span>Ingin Mengusulkan Kegiatan Bersama?</span>
                  </button>
                </div>
              </div>
            ) : sortedFilteredEvents.length === 0 ? (
              <div className="glass-panel rounded-[24px] p-8 text-center space-y-2">
                <p className="text-[14.5px] font-bold text-[#0e423a]">
                  Tidak ada kegiatan di kategori &ldquo;{categoryFilter}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('Semua')}
                  className="text-[12.5px] font-bold text-teal-700 underline cursor-pointer"
                >
                  Tampilkan semua kegiatan
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sortedFilteredEvents.map((ev) => {
                  const safeUrl = getSafeHref(ev.registrationUrl);
                  const statusClass =
                    ev.status === 'Terbuka'
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-300/70'
                      : ev.status === 'Ditutup'
                      ? 'bg-amber-100 text-amber-900 border-amber-300/70'
                      : 'bg-slate-100 text-slate-700 border-slate-300/70';

                  return (
                    <article
                      key={ev.id}
                      className="glass-panel-strong rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-4 border border-teal-800/12"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                            <span className="px-2.5 py-0.5 rounded-md bg-teal-700/10 text-teal-900">
                              {ev.category}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#edf7f3] text-[#1f564b]">
                              <Globe className="w-3 h-3" />
                              {ev.format}
                            </span>
                          </div>
                          <span className={`text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full border ${statusClass}`}>
                            {ev.status === 'Terbuka' ? 'Pendaftaran Terbuka' : ev.status}
                          </span>
                        </div>

                        <h2 className="text-[17.5px] font-extrabold text-[#0b3e37] leading-snug">
                          {ev.title}
                        </h2>

                        <p className="text-[13px] text-[#316056] leading-relaxed">
                          {ev.description}
                        </p>

                        <dl className="pt-1 space-y-1.5 text-[12.5px] text-[#17463e]">
                          <div className="flex items-start gap-2">
                            <CalendarDays className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                            <dd className="font-semibold">{formatEventDate(ev.date)}</dd>
                          </div>
                          <div className="flex items-start gap-2">
                            <Clock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                            <dd>{ev.time}</dd>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                            <dd>{ev.location}</dd>
                          </div>
                          <div className="flex items-start gap-2">
                            <Building2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                            <dd>Penyelenggara: {ev.organizer}</dd>
                          </div>
                          {ev.speaker && (
                            <div className="flex items-start gap-2">
                              <Mic className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                              <dd>Narasumber: {ev.speaker}</dd>
                            </div>
                          )}
                        </dl>
                      </div>

                      <div className="pt-3 border-t border-teal-900/10">
                        {safeUrl && ev.status === 'Terbuka' ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-sm hover:brightness-110 transition"
                          >
                            <span>Daftar / Buka Tautan Kegiatan</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-700/20 text-[#0e4f45] text-[12.5px] font-bold transition"
                          >
                            <span>Lihat Detail Tautan</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <p className="text-center text-[12px] font-semibold text-[#4c796f] py-2">
                            {ev.status === 'Terbuka'
                              ? 'Tautan pendaftaran akan segera diperbarui pengelola.'
                              : `Kegiatan berstatus ${ev.status.toLowerCase()}.`}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </motion.section>
        ) : (
          /* TAB 2: RUANG KOLABORASI MULTIDISIPLIN */
          <motion.section
            key="tab-collab"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Formulir Ajakan Kolaborasi */}
            <div className="lg:col-span-7 glass-panel-strong rounded-[26px] p-5 sm:p-7">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-[18px] font-extrabold text-[#0b3e37]">
                    Formulir Ajakan Kolaborasi
                  </h2>
                  <p className="text-[13px] text-[#3a685e] mt-0.5">
                    Terbuka untuk mahasiswa, tenaga kesehatan, ahli gizi, maupun pengembang IT dari berbagai jurusan.
                  </p>
                </div>
              </div>

              {/* Jaminan Privasi Kontak */}
              <div className="mb-5 rounded-2xl bg-teal-50/90 border border-teal-700/18 p-3.5 flex items-start gap-2.5 text-[12px] text-[#114b42]">
                <ShieldCheck className="w-4.5 h-4.5 text-teal-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Perlindungan Privasi Kontak:</strong> Informasi Kontak/Email Anda <strong>HANYA</strong> dapat dilihat oleh Admin di Dasbor Moderasi dan <strong>tidak pernah</strong> ditampilkan di halaman publik. Halaman publik hanya menampilkan Nama, Asal Jurusan/Keahlian, dan Topik Kolaborasi setelah disetujui.
                </p>
              </div>

              {justSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-300/80 p-4 flex items-start gap-3 text-emerald-950"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-[13px] leading-relaxed">
                    <p className="font-bold">Ajakan kolaborasi berhasil dikirim!</p>
                    <p className="text-emerald-900/85 mt-0.5">
                      Kirimanmu masuk ke antrean peninjauan Admin. Kontakmu disimpan aman dan hanya dapat diakses pengelola untuk menindaklanjuti kolaborasi.
                    </p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleCollabSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="collab-name" className="block text-[12.5px] font-bold text-[#114a41] mb-1.5">
                      Nama Lengkap <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="collab-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="collab-aff" className="block text-[12.5px] font-bold text-[#114a41] mb-1.5">
                      Asal Jurusan / Instansi <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="collab-aff"
                      type="text"
                      required
                      value={affiliation}
                      onChange={(e) => setAffiliation(e.target.value)}
                      placeholder="Mis. Ilmu Gizi / Prodi IPII / RS / Komunitas"
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="collab-exp" className="block text-[12.5px] font-bold text-[#114a41] mb-1.5">
                      Bidang Keahlian <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="collab-exp"
                      type="text"
                      list="oasen-expertise-list"
                      required
                      value={expertise}
                      onChange={(e) => setExpertise(e.target.value)}
                      placeholder="Pilih atau ketik bidang keahlian"
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] focus:outline-none transition"
                    />
                    <datalist id="oasen-expertise-list">
                      {EXPERTISE_SUGGESTIONS.map((s) => (
                        <option key={s} value={s} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label htmlFor="collab-contact" className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#114a41] mb-1.5">
                      <span>Kontak / Email <span className="text-rose-600">*</span></span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-teal-700">
                        <Lock className="w-3 h-3" /> Privat
                      </span>
                    </label>
                    <input
                      id="collab-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="email@contoh.id atau no. WhatsApp"
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="collab-topic" className="block text-[12.5px] font-bold text-[#114a41] mb-1.5">
                    Topik Kolaborasi <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="collab-topic"
                    type="text"
                    required
                    maxLength={120}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Contoh: Review Materi Gizi Remaja / Riset Literasi Digital / Pengembangan Fitur"
                    className="w-full px-4 py-3 rounded-xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] focus:outline-none transition"
                  />
                  <p className="mt-1 text-[11px] text-[#527d73]">
                    Hindari mencantumkan email atau nomor HP pada kolom Topik karena bagian ini akan tampil di publik setelah disetujui.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label htmlFor="collab-idea" className="block text-[12.5px] font-bold text-[#114a41]">
                      Ide Kolaborasi <span className="text-rose-600">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-[#527d73]">
                      {idea.length} karakter
                    </span>
                  </div>
                  <textarea
                    id="collab-idea"
                    required
                    minLength={15}
                    rows={5}
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="Ceritakan rencana kolaborasi yang ingin dilakukan (misalnya riset bersama, kurasi/review materi medis, penyelenggaraan webinar, atau pengembangan fitur website)..."
                    className="w-full px-4 py-3 rounded-2xl bg-white/95 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] leading-relaxed text-[#0f3630] focus:outline-none transition resize-y"
                  />
                  {idea.length > 0 && idea.trim().length < 15 && (
                    <p className="mt-1 text-[11.5px] text-amber-700 font-medium">
                      Mohon tuliskan minimal 15 karakter agar pengelola memahami ide kolaborasimu.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white font-bold text-[14px] shadow-[0_12px_26px_-10px_rgba(14,98,87,0.7)] hover:brightness-110 active:scale-[0.99] disabled:opacity-45 disabled:shadow-none transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Ajakan Kolaborasi</span>
                </button>
              </form>
            </div>

            {/* Kanan: Papan Kolaborasi Publik (Disetujui Admin, TANPA Kontak) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="glass-panel-strong rounded-[26px] p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-4.5 h-4.5 text-teal-700" />
                    <h2 className="text-[15.5px] font-extrabold text-[#0b3e37]">
                      Daftar Kolaborasi Terbuka
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-700/10 text-teal-800">
                    {approvedCollaborations.length} Tayang
                  </span>
                </div>

                <p className="text-[12px] text-[#427066] leading-relaxed">
                  Hanya menampilkan <strong>Nama</strong>, <strong>Asal Jurusan/Keahlian</strong>, dan <strong>Topik Kolaborasi</strong> yang telah disetujui pengelola. Kontak/email disembunyikan demi privasi.
                </p>

                {pendingCollabCount > 0 && (
                  <p className="text-[11.5px] font-semibold text-amber-800 bg-amber-50/90 border border-amber-200/80 rounded-xl px-3 py-2">
                    Saat ini terdapat <span className="font-mono">{pendingCollabCount}</span> ajakan kolaborasi yang sedang menunggu peninjauan Admin.
                  </p>
                )}

                {approvedCollaborations.length === 0 ? (
                  <div className="rounded-2xl bg-white/80 border border-dashed border-teal-800/18 px-4 py-8 text-center space-y-1.5">
                    <Handshake className="w-7 h-7 text-teal-700/45 mx-auto" aria-hidden="true" />
                    <p className="text-[13.5px] font-bold text-[#0e423a]">
                      Belum ada ajakan kolaborasi yang tayang
                    </p>
                    <p className="text-[12px] text-[#4e7a70]">
                      Jadilah yang pertama mengajukan ide kolaborasi lintas disiplin melalui formulir di samping.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3 max-h-[460px] overflow-y-auto oasen-scroll pr-0.5">
                    {approvedCollaborations.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-2xl bg-white/95 border border-teal-800/12 p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14.5px] font-extrabold text-[#0b3e37] leading-snug">
                            {item.name}
                          </h3>
                          <span className="text-[10.5px] font-mono text-[#557f75] shrink-0">
                            {new Date(item.createdAt).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>

                        <div className="space-y-1 text-[12px] text-[#2c5d53]">
                          <p className="flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                            <span>{item.affiliation}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                            <span className="font-semibold text-[#134e44]">{item.expertise}</span>
                          </p>
                        </div>

                        <div className="pt-2 border-t border-teal-900/8">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-700 mb-0.5">
                            Topik Kolaborasi
                          </span>
                          <p className="text-[13px] font-bold text-[#0d433b] leading-snug">
                            {item.topic}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-2 border-t border-teal-900/8 flex items-center justify-between gap-2 text-[11.5px] text-[#457268]">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="w-3 h-3 text-teal-700" />
                    Ingin terhubung?
                  </span>
                  <button
                    type="button"
                    onClick={onOpenFeedback}
                    className="font-bold text-teal-700 hover:text-teal-950 underline underline-offset-2 cursor-pointer"
                  >
                    Hubungi Admin via pesan
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
