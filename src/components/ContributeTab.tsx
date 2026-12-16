import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Clock,
  FilePlus2,
  ImagePlus,
  MessageSquareHeart,
  Send,
  Trash2,
} from 'lucide-react';
import { CategoryCode, Submission } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';

interface ContributeTabProps {
  submissions: Submission[];
  onSubmit: (payload: {
    senderName: string;
    category: CategoryCode;
    title: string;
    description: string;
    imageUrl?: string;
  }) => void;
  onOpenFeedback: () => void;
  onOpenPublishedCode: (code: string) => void;
}

export const ContributeTab: React.FC<ContributeTabProps> = ({
  submissions,
  onSubmit,
  onOpenFeedback,
  onOpenPublishedCode,
}) => {
  const [senderName, setSenderName] = useState('');
  const [category, setCategory] = useState<CategoryCode>('MED');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [imageName, setImageName] = useState('');
  const [imageError, setImageError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const pendingList = submissions.filter((s) => s.status === 'pending');
  const approvedList = submissions.filter((s) => s.status === 'approved');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageError('Mohon pilih berkas gambar (JPG, PNG, atau WEBP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setImageError('Ukuran gambar maksimal 2 MB agar penyimpanan tetap lancar.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImageName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageUrl(undefined);
    setImageName('');
    setImageError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !title.trim() || description.trim().length < 20) return;

    onSubmit({
      senderName: senderName.trim(),
      category,
      title: title.trim(),
      description: description.trim(),
      imageUrl,
    });

    setSenderName('');
    setTitle('');
    setDescription('');
    setCategory('MED');
    clearImage();
    setJustSubmitted(true);
    window.setTimeout(() => setJustSubmitted(false), 6000);
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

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
        <div className="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-emerald-200/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-2.5">
          <p className="inline-flex items-center gap-1.5 text-emerald-100 text-[11px] font-bold uppercase tracking-wider">
            <FilePlus2 className="w-3.5 h-3.5 text-emerald-200" aria-hidden="true" />
            <span>Usulan Materi Publik</span>
          </p>
          <h1 className="text-[24px] sm:text-[30px] font-extrabold tracking-tight leading-tight">
            Usulkan Materi untuk Pustaka OASEN
          </h1>
          <p className="text-[14px] sm:text-[15px] text-emerald-50/90 leading-relaxed">
            Punya topik kesehatan, gizi, pengalaman edukatif, atau isu informatika medis yang ingin dibahas? Ceritakan secara bebas! Tim admin akan meninjau, melengkapi referensi jurnal ilmiahnya, lalu menayangkannya dengan mencantumkan namamu sebagai apresiasi.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Formulir Usulan Materi Bebas */}
        <section className="lg:col-span-7 glass-panel-strong rounded-[26px] p-5 sm:p-7">
          <h2 className="text-[18px] font-extrabold text-[#0b3e37] mb-1">
            Formulir Usulan Materi
          </h2>
          <p className="text-[13px] text-[#3c6b61] mb-5">
            Tulis dengan gaya bahasamu sendiri—tidak perlu kaku atau terikat format khusus.
          </p>

          {justSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-300/80 p-4 flex items-start gap-3 text-emerald-950"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-[13px] leading-relaxed">
                <p className="font-bold">Terima kasih! Usulanmu berhasil dikirim.</p>
                <p className="text-emerald-900/85 mt-0.5">
                  Kiriman telah masuk ke antrean <strong>Menunggu Konfirmasi Admin (Pending)</strong>. Setelah ditinjau dan dilengkapi jurnal referensinya, materimu akan tayang di tab Pustaka.
                </p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contrib-name"
                  className="block text-[12.5px] font-bold text-[#114a41] mb-1.5"
                >
                  Nama Pengirim <span className="text-rose-600">*</span>
                </label>
                <input
                  id="contrib-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Contoh: Aulia Rahma (Mahasiswa Farmasi)"
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] placeholder:text-[#699187] focus:outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contrib-cat"
                  className="block text-[12.5px] font-bold text-[#114a41] mb-1.5"
                >
                  Pilihan Bidang <span className="text-rose-600">*</span>
                </label>
                <select
                  id="contrib-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryCode)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white/90 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[13.5px] text-[#0f3630] focus:outline-none transition cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.code} value={cat.code}>
                      {cat.fullChip}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contrib-title"
                className="block text-[12.5px] font-bold text-[#114a41] mb-1.5"
              >
                Judul Topik <span className="text-rose-600">*</span>
              </label>
              <input
                id="contrib-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Mengenal Migrain vs Sakit Kepala Tegang (TTH)"
                className="w-full px-4 py-3 rounded-xl bg-white/90 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] text-[#0f3630] placeholder:text-[#699187] focus:outline-none transition"
              />
            </div>

            {/* SATU kotak teks panjang yang leluasa (TIDAK dibagi poin 1-2-3) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="contrib-desc"
                  className="block text-[12.5px] font-bold text-[#114a41]"
                >
                  Penjelasan &amp; Maksud Usulan Materi <span className="text-rose-600">*</span>
                </label>
                <span className="text-[11px] font-mono text-[#527d73]">
                  {description.length} karakter
                </span>
              </div>
              <textarea
                id="contrib-desc"
                required
                minLength={20}
                rows={7}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ceritakan secara bebas latar belakang, poin penting, alasan mengapa topik ini bermanfaat, pengalaman, atau catatan referensi awal yang ingin kamu bagikan..."
                className="w-full px-4 py-3.5 rounded-2xl bg-white/90 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[14px] leading-relaxed text-[#0f3630] placeholder:text-[#699187] focus:outline-none transition resize-y min-h-[175px]"
              />
              {description.length > 0 && description.trim().length < 20 && (
                <p className="mt-1 text-[11.5px] text-amber-700 font-medium">
                  Mohon tulis minimal 20 karakter agar admin memahami maksud usulanmu.
                </p>
              )}
            </div>

            {/* Unggah Gambar Opsional */}
            <div>
              <span className="block text-[12.5px] font-bold text-[#114a41] mb-1.5">
                Unggah Gambar Opsional{' '}
                <span className="font-normal text-[#568177]">(maks. 2 MB • JPG/PNG/WEBP)</span>
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="contrib-image-input"
              />
              {!imageUrl ? (
                <label
                  htmlFor="contrib-image-input"
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-teal-700/22 bg-[#f2faf6]/80 hover:bg-[#e8f5ef] px-4 py-5 cursor-pointer transition text-center sm:text-left"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-700/10 text-teal-700 flex items-center justify-center shrink-0">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#0f4f45]">
                      Klik untuk memilih gambar ilustrasi atau infografis
                    </p>
                    <p className="text-[11.5px] text-[#4d7a70]">
                      Opsional — membantu memperjelas topik saat ditayangkan
                    </p>
                  </div>
                </label>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-teal-800/15 bg-white p-2">
                  <img
                    src={imageUrl}
                    alt="Pratinjau lampiran"
                    className="w-full max-h-52 object-cover rounded-xl"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2 px-1">
                    <span className="text-[12px] font-medium text-[#2c5c52] truncate">
                      {imageName}
                    </span>
                    <button
                      type="button"
                      onClick={clearImage}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11.5px] font-semibold transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Hapus
                    </button>
                  </div>
                </div>
              )}
              {imageError && (
                <p className="mt-1.5 text-[12px] text-rose-600 font-medium">{imageError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!senderName.trim() || !title.trim() || description.trim().length < 20}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white font-bold text-[14px] shadow-[0_12px_26px_-10px_rgba(14,98,87,0.7)] hover:brightness-110 active:scale-[0.99] disabled:opacity-45 disabled:shadow-none transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Usulan ke Antrean Moderasi</span>
            </button>
          </form>
        </section>

        {/* Kolom Kanan: Antrean Pending & Kontribusi Tayang */}
        <div className="lg:col-span-5 space-y-5">
          <section className="glass-panel-strong rounded-[26px] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-amber-600" />
                <h2 className="text-[15.5px] font-extrabold text-[#0b3e37]">
                  Antrean Moderasi
                </h2>
              </div>
              <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300/60">
                {pendingList.length} Pending
              </span>
            </div>
            <p className="text-[12px] text-[#457268]">
              Daftar usulan publik yang sedang berstatus <strong>Menunggu Konfirmasi Admin (Pending)</strong>.
            </p>

            {pendingList.length === 0 ? (
              <div className="rounded-2xl bg-white/70 border border-dashed border-teal-800/18 p-5 text-center text-[12.5px] text-[#4e7a70]">
                Belum ada antrean usulan baru saat ini. Jadilah kontributor berikutnya!
              </div>
            ) : (
              <ul className="space-y-2.5 max-h-[340px] overflow-y-auto oasen-scroll pr-0.5">
                {pendingList.map((item) => {
                  const cat = CATEGORY_MAP[item.category];
                  return (
                    <li
                      key={item.id}
                      className="rounded-2xl bg-white/90 border border-teal-800/12 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-lg border ${cat.surfaceTint}`}>
                          [{item.category}] {cat.shortLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300/60">
                          <Clock className="w-3 h-3" />
                          Menunggu Konfirmasi Admin
                        </span>
                      </div>
                      <h3 className="text-[14px] font-bold text-[#0e4038] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[12px] text-[#3c695f] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-[#5c867c]">
                        <span className="font-semibold">Pengirim: {item.senderName}</span>
                        <span>{formatDate(item.createdAt)}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {approvedList.length > 0 && (
            <section className="glass-panel rounded-[26px] p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-4.5 h-4.5 text-teal-700" />
                <h2 className="text-[15px] font-extrabold text-[#0b3e37]">
                  Sudah Tayang di Pustaka
                </h2>
              </div>
              <ul className="space-y-2">
                {approvedList.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl bg-emerald-50/85 border border-emerald-700/15 p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#0e443b] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#35695d]">
                        Oleh {item.senderName} {item.publishedCode ? `• [${item.publishedCode}]` : ''}
                      </p>
                    </div>
                    {item.publishedCode && (
                      <button
                        type="button"
                        onClick={() => onOpenPublishedCode(item.publishedCode!)}
                        className="shrink-0 px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-semibold hover:bg-teal-800 transition cursor-pointer"
                      >
                        Lihat
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Kartu Feedback Box (Kirim Saran & Masukan Web) */}
          <section className="glass-panel rounded-[26px] p-5 bg-gradient-to-br from-white/85 to-[#e2f2ea]/85 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-700/12 text-teal-700 flex items-center justify-center shrink-0">
                <MessageSquareHeart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#0c4038]">
                  Punya Kritik atau Saran Website?
                </h3>
                <p className="text-[12px] text-[#3f6d63] leading-relaxed mt-0.5">
                  Sampaikan masukan desain, fitur, atau kendala secara privat—hanya bisa dibaca oleh Admin.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenFeedback}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-teal-50 border border-teal-700/20 text-[#0e4e44] text-[12.5px] font-bold shadow-sm transition cursor-pointer"
            >
              <MessageSquareHeart className="w-4 h-4 text-teal-600" />
              <span>Kirim Saran &amp; Masukan Web</span>
            </button>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
