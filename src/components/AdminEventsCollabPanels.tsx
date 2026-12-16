import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  ExternalLink,
  Handshake,
  Lock,
  Mail,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  CollaborationRequest,
  EventCategory,
  EventFormat,
  EventItem,
  EventStatus,
} from '../types';
import { formatIndonesianDateTime } from '../utils/device';

/* ========================================================================= */
/* 1. PANEL KELOLA EVENT & WEBINAR (ADMIN)                                   */
/* ========================================================================= */

interface AdminEventsPanelProps {
  events: EventItem[];
  onSaveEvent: (event: EventItem) => void;
  onDeleteEvent: (id: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

const CATEGORIES: EventCategory[] = ['Webinar', 'Seminar', 'Lokakarya', 'Diskusi'];
const FORMATS: EventFormat[] = ['Online', 'Offline', 'Hybrid'];
const STATUSES: EventStatus[] = ['Terbuka', 'Ditutup', 'Selesai'];

export const AdminEventsPanel: React.FC<AdminEventsPanelProps> = ({
  events,
  onSaveEvent,
  onDeleteEvent,
  onNotify,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('Webinar');
  const [format, setFormat] = useState<EventFormat>('Online');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [organizer, setOrganizer] = useState('Health OASEN Library');
  const [speaker, setSpeaker] = useState('');
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [status, setStatus] = useState<EventStatus>('Terbuka');
  const [description, setDescription] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Webinar');
    setFormat('Online');
    setDate('');
    setTime('');
    setLocation('');
    setOrganizer('Health OASEN Library');
    setSpeaker('');
    setRegistrationUrl('');
    setStatus('Terbuka');
    setDescription('');
  };

  const openCreate = () => {
    resetForm();
    setFormOpen(true);
  };

  const openEdit = (ev: EventItem) => {
    setEditingId(ev.id);
    setTitle(ev.title);
    setCategory(ev.category);
    setFormat(ev.format);
    setDate(ev.date);
    setTime(ev.time);
    setLocation(ev.location);
    setOrganizer(ev.organizer);
    setSpeaker(ev.speaker ?? '');
    setRegistrationUrl(ev.registrationUrl ?? '');
    setStatus(ev.status);
    setDescription(ev.description);
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || !time.trim() || !location.trim() || !description.trim()) return;
    const rawUrl = registrationUrl.trim();
    if (rawUrl && !/^https?:\/\//i.test(rawUrl)) {
      onNotify('error', 'Tautan pendaftaran harus diawali dengan https:// atau http://');
      return;
    }

    const existing = editingId ? events.find((ev) => ev.id === editingId) : undefined;
    const saved: EventItem = {
      id: editingId ?? `ev-${Date.now()}`,
      title: title.trim(),
      category,
      format,
      date,
      time: time.trim(),
      location: location.trim(),
      organizer: organizer.trim() || 'Health OASEN Library',
      speaker: speaker.trim() || undefined,
      registrationUrl: rawUrl || undefined,
      status,
      description: description.trim(),
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
    onSaveEvent(saved);
    onNotify(
      'success',
      editingId
        ? `Jadwal "${saved.title}" berhasil diperbarui.`
        : `Event baru "${saved.title}" berhasil ditayangkan di menu Event & Collab!`
    );
    resetForm();
    setFormOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
            Kelola Info Event &amp; Webinar
          </h3>
          <p className="text-[12.5px] text-[#3f6d63]">
            Tambahkan atau perbarui jadwal kegiatan yang langsung tampil di menu <strong>Event &amp; Collab</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (formOpen ? setFormOpen(false) : openCreate())}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[12.5px] font-bold shadow-sm hover:brightness-110 transition cursor-pointer"
        >
          {formOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{formOpen ? 'Tutup Formulir' : 'Tambah Event Baru'}</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#f3faf7] border border-teal-800/18 p-4 sm:p-5 space-y-3.5"
        >
          <h4 className="text-[14px] font-extrabold text-teal-900">
            {editingId ? 'Edit Jadwal Event / Webinar' : 'Formulir Tambah Event / Webinar Baru'}
          </h4>

          <div>
            <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
              Judul Kegiatan *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Webinar Literasi Kesehatan & Standar HL7 FHIR untuk Mahasiswa"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13.5px] focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Kategori *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Format *</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as EventFormat)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] cursor-pointer"
              >
                {FORMATS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Status *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EventStatus)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] cursor-pointer"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Tanggal *</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Waktu *</label>
              <input
                type="text"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="09.00 – 11.30 WIB"
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Lokasi / Platform *</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Zoom Meeting / Aula Kampus"
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Penyelenggara *</label>
              <input
                type="text"
                required
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">Narasumber (Opsional)</label>
              <input
                type="text"
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
                placeholder="Nama & bidang narasumber"
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
              Tautan Pendaftaran / Kegiatan (Opsional, awali https://)
            </label>
            <input
              type="url"
              value={registrationUrl}
              onChange={(e) => setRegistrationUrl(e.target.value)}
              placeholder="https://forms.gle/..."
              className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 font-mono text-[12.5px]"
            />
          </div>

          <div>
            <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
              Deskripsi Singkat *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan ringkas topik bahasan, sasaran peserta, dan manfaat kegiatan..."
              className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 text-[13px] leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setFormOpen(false);
              }}
              className="px-4 py-2 rounded-xl border border-teal-800/15 text-[#2c5d53] hover:bg-white text-[12.5px] font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[12.5px] font-bold shadow-sm hover:brightness-110 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{editingId ? 'Simpan Perubahan' : 'Tayangkan Event'}</span>
            </button>
          </div>
        </form>
      )}

      {events.length === 0 ? (
        <div className="rounded-2xl bg-[#f3faf7] border border-dashed border-teal-800/20 p-8 text-center space-y-2">
          <CalendarDays className="w-8 h-8 text-teal-700/50 mx-auto" />
          <p className="text-[14px] font-bold text-[#0e423a]">
            Belum ada event yang ditambahkan
          </p>
          <p className="text-[12.5px] text-[#457268]">
            Klik tombol <strong>Tambah Event Baru</strong> di atas untuk mempublikasikan jadwal webinar, seminar, atau lokakarya.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl bg-white border border-teal-800/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded-md bg-teal-700/10 text-teal-900">{ev.category}</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#eef7f3] text-[#1f564b]">{ev.format}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      ev.status === 'Terbuka'
                        ? 'bg-emerald-100 text-emerald-900'
                        : ev.status === 'Ditutup'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {ev.status}
                  </span>
                </div>
                <p className="text-[14.5px] font-extrabold text-[#0b3e37] leading-snug">{ev.title}</p>
                <p className="text-[12px] text-[#3a685e] flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-teal-700" /> {ev.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-teal-700" /> {ev.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-teal-700" /> {ev.location}
                  </span>
                </p>
                {ev.registrationUrl && (
                  <a
                    href={ev.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-teal-700 hover:underline"
                  >
                    <span>Cek tautan pendaftaran</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(ev)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-900 text-[12px] font-bold cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                {confirmDeleteId === ev.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteEvent(ev.id);
                        setConfirmDeleteId(null);
                        onNotify('info', `Event "${ev.title}" telah dihapus.`);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[11.5px] font-bold cursor-pointer"
                    >
                      Yakin Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-[11.5px] font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(ev.id)}
                    aria-label={`Hapus ${ev.title}`}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ========================================================================= */
/* 2. PANEL MODERASI KOLABORASI MULTIDISIPLIN (ADMIN — KONTAK PRIVAT)        */
/* ========================================================================= */

interface AdminCollaborationsPanelProps {
  collaborations: CollaborationRequest[];
  onSetStatus: (id: string, status: 'pending' | 'approved') => void;
  onDelete: (id: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const AdminCollaborationsPanel: React.FC<AdminCollaborationsPanelProps> = ({
  collaborations,
  onSetStatus,
  onDelete,
  onNotify,
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const pendingCount = collaborations.filter((c) => c.status === 'pending').length;
  const approvedCount = collaborations.filter((c) => c.status === 'approved').length;

  const filtered = collaborations.filter((c) => (filter === 'all' ? true : c.status === filter));

  const copyContact = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      onNotify('info', 'Kontak disalin ke clipboard.');
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify('error', 'Tidak dapat menyalin otomatis; silakan blok dan salin manual.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-extrabold text-[#0b3e37]">
            Moderasi Ruang Kolaborasi Multidisiplin
          </h3>
          <p className="text-[12.5px] text-[#3f6d63]">
            Tinjau ajakan kolaborasi yang masuk. <strong>Kontak/Email hanya terlihat di sini (khusus Admin)</strong> — saat disetujui, halaman publik hanya menampilkan Nama, Asal Jurusan/Keahlian, dan Topik Kolaborasi.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'all' as const, label: `Semua (${collaborations.length})` },
            { id: 'pending' as const, label: `Menunggu (${pendingCount})` },
            { id: 'approved' as const, label: `Disetujui (${approvedCount})` },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-3 py-1.5 rounded-xl text-[12px] font-bold border transition cursor-pointer ${
                filter === btn.id
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white hover:bg-teal-50 text-[#1d5349] border-teal-800/15'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#f3faf7] border border-dashed border-teal-800/20 p-8 text-center space-y-2">
          <Handshake className="w-8 h-8 text-teal-700/50 mx-auto" />
          <p className="text-[14px] font-bold text-[#0e423a]">
            {collaborations.length === 0
              ? 'Belum ada ajakan kolaborasi yang masuk'
              : 'Tidak ada data pada filter ini'}
          </p>
          <p className="text-[12.5px] text-[#457268]">
            Kiriman dari tab <strong>Ruang Kolaborasi Multidisiplin</strong> akan muncul di sini secara real-time.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => {
            const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.contact.trim());
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                  item.status === 'pending'
                    ? 'bg-gradient-to-b from-amber-50/45 to-white border-amber-300/70'
                    : 'bg-white border-teal-800/14'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          item.status === 'pending'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {item.status === 'pending' ? (
                          <>
                            <Clock className="w-3 h-3" /> Menunggu Peninjauan
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> Disetujui &amp; Tayang
                          </>
                        )}
                      </span>
                      <span className="text-[11px] font-mono text-[#527e74]">
                        {formatIndonesianDateTime(item.createdAt)}
                      </span>
                    </div>
                    <h4 className="text-[16px] font-extrabold text-[#0b3e37]">{item.name}</h4>
                    <p className="text-[12.5px] text-[#2d5f54] flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-teal-700" /> {item.affiliation}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Briefcase className="w-3.5 h-3.5 text-teal-700" /> {item.expertise}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onDelete(item.id);
                      onNotify('info', `Ajakan kolaborasi dari ${item.name} telah dihapus.`);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11.5px] font-bold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>

                {/* Kotak Kontak Privat — Eksklusif Admin */}
                <div className="rounded-xl bg-[#ebf6f2] border border-teal-700/22 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Lock className="w-3.5 h-3.5 text-teal-800 shrink-0" />
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-teal-800 shrink-0">
                      Kontak Privat (Khusus Admin):
                    </span>
                    {isEmail ? (
                      <a
                        href={`mailto:${item.contact.trim()}`}
                        className="inline-flex items-center gap-1 font-mono text-[12.5px] font-bold text-[#0a3f38] underline truncate"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        {item.contact}
                      </a>
                    ) : (
                      <span className="font-mono text-[12.5px] font-bold text-[#0a3f38] break-all">
                        {item.contact}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyContact(item.id, item.contact)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-teal-50 border border-teal-800/15 text-[11px] font-bold text-teal-900 cursor-pointer shrink-0"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Salin
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl bg-[#f7fcfa] border border-teal-800/10 p-3.5 space-y-1.5">
                  <p className="text-[12.5px] font-extrabold text-[#0c443c]">
                    Topik (tampil publik): {item.topic}
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4e7a70] pt-1">
                    Detail Ide Kolaborasi (Tinjauan Admin)
                  </p>
                  <p className="text-[13px] text-[#17413a] leading-relaxed whitespace-pre-wrap">
                    {item.idea}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  {item.status === 'pending' ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSetStatus(item.id, 'approved');
                        onNotify(
                          'success',
                          `Ajakan kolaborasi "${item.topic}" disetujui & tayang di publik (kontak tetap disembunyikan).`
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[12.5px] font-bold shadow-sm hover:brightness-110 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Setujui &amp; Tayangkan (Tanpa Kontak)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onSetStatus(item.id, 'pending');
                        onNotify('info', `Ajakan "${item.topic}" dikembalikan ke antrean menunggu.`);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 text-[12px] font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Tarik ke Pending</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
