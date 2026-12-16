import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageSquareHeart,
  Send,
  X,
} from 'lucide-react';
import {
  DEVELOPER_EMAIL,
  FORMSUBMIT_AJAX_ENDPOINT,
  FORMSUBMIT_ENDPOINT,
} from '../data/defaults';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    senderName: string;
    topic: string;
    message: string;
    emailDelivered: boolean;
  }) => void;
}

const TOPICS = [
  'Desain & Tampilan',
  'Konten & Materi Pustaka',
  'Asisten AI OASEN',
  'Usulan Fitur Baru',
  'Laporan Kendala / Bug',
  'Lainnya',
];

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [senderName, setSenderName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'fallback'>('idle');
  const [statusDetail, setStatusDetail] = useState('');
  const [savedLocallyOnce, setSavedLocallyOnce] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);

  const resetAndClose = () => {
    setSubmitState('idle');
    setStatusDetail('');
    setSavedLocallyOnce(false);
    setIsSending(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim() || isSending) return;

    const cleanName = senderName.trim() || 'Pengunjung Anonim';
    const cleanEmail = replyEmail.trim();
    const cleanMessage = message.trim();

    setIsSending(true);
    setSubmitState('idle');
    setStatusDetail('');

    try {
      const formData = new FormData();
      formData.append('nama', cleanName);
      if (cleanEmail) {
        formData.append('email', cleanEmail);
      }
      formData.append('kategori', topic);
      formData.append('pesan', cleanMessage);
      formData.append('_subject', `[Health OASEN Library] Saran: ${topic}`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');

      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);
      const isOk =
        response.ok &&
        data &&
        (data.success === true || String(data.success).toLowerCase() === 'true');

      if (isOk) {
        if (!savedLocallyOnce) {
          onSubmit({
            senderName: cleanName,
            topic,
            message: cleanEmail ? `${cleanMessage}\n\n(Email balasan: ${cleanEmail})` : cleanMessage,
            emailDelivered: true,
          });
        }
        setSenderName('');
        setReplyEmail('');
        setTopic(TOPICS[0]);
        setMessage('');
        setSavedLocallyOnce(false);
        setSubmitState('success');
      } else {
        const serverMsg =
          typeof data?.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'Pengiriman otomatis belum dapat dikonfirmasi.';
        if (!savedLocallyOnce) {
          onSubmit({
            senderName: cleanName,
            topic,
            message: cleanEmail ? `${cleanMessage}\n\n(Email balasan: ${cleanEmail})` : cleanMessage,
            emailDelivered: false,
          });
          setSavedLocallyOnce(true);
        }
        setStatusDetail(
          /activat/i.test(serverMsg)
            ? `FormSubmit memerlukan aktivasi email pertama kali untuk ${DEVELOPER_EMAIL}. Klik tombol "Kirim Langsung via FormSubmit" di bawah agar halaman konfirmasi/aktivasi terbuka.`
            : `${serverMsg} Silakan gunakan tombol "Kirim Langsung via FormSubmit" di bawah agar pesan tetap terkirim ke ${DEVELOPER_EMAIL}.`
        );
        setSubmitState('fallback');
      }
    } catch {
      if (!savedLocallyOnce) {
        onSubmit({
          senderName: cleanName,
          topic,
          message: cleanEmail ? `${cleanMessage}\n\n(Email balasan: ${cleanEmail})` : cleanMessage,
          emailDelivered: false,
        });
        setSavedLocallyOnce(true);
      }
      setStatusDetail(
        `Koneksi AJAX ke FormSubmit sedang terhambat. Pesan tetap dapat dikirim langsung melalui tombol POST FormSubmit di bawah menuju ${DEVELOPER_EMAIL}.`
      );
      setSubmitState('fallback');
    } finally {
      setIsSending(false);
    }
  };

  const handleNativePost = () => {
    const form = formRef.current;
    if (!form) return;
    form.target = '_blank';
    form.submit();
    setSenderName('');
    setReplyEmail('');
    setTopic(TOPICS[0]);
    setMessage('');
    setSavedLocallyOnce(false);
    setSubmitState('success');
  };

  const mailtoHref = `mailto:${DEVELOPER_EMAIL}?subject=${encodeURIComponent(
    `[Health OASEN Library] Saran: ${topic}`
  )}&body=${encodeURIComponent(
    `Nama: ${senderName.trim() || 'Pengunjung Anonim'}\nKategori: ${topic}\n\nPesan:\n${message.trim()}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#06221e]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] overflow-hidden glass-panel-strong shadow-2xl max-h-[92vh] flex flex-col"
          >
            <div className="bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#229b85] px-6 py-4 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/18 flex items-center justify-center" aria-hidden="true">
                  <MessageSquareHeart className="w-5 h-5 text-emerald-100" />
                </div>
                <div>
                  <h2 id="feedback-modal-title" className="text-[16px] font-extrabold leading-tight">
                    Kirim Saran &amp; Masukan Web
                  </h2>
                  <p className="text-[11.5px] text-emerald-100/90">
                    Langsung terhubung ke email pengembang
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Tutup"
                className="p-1.5 rounded-xl bg-white/12 hover:bg-white/24 transition cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-white/95 overflow-y-auto oasen-scroll">
              {submitState === 'success' ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0b3e37]">
                    Masukanmu Sudah Terkirim!
                  </h3>
                  <p className="text-[13.5px] text-[#3a685e] max-w-sm mx-auto leading-relaxed">
                    Terima kasih sudah meluangkan waktu. Pesan kritik dan saran Anda telah diteruskan melalui FormSubmit ke{' '}
                    <strong className="text-[#0c453c]">{DEVELOPER_EMAIL}</strong> serta dicatat di kotak masuk Admin.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-[13px] font-bold transition cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  action={FORMSUBMIT_ENDPOINT}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Konfigurasi FormSubmit */}
                  <input
                    type="hidden"
                    name="_subject"
                    value={`[Health OASEN Library] Saran: ${topic}`}
                  />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="rounded-xl bg-teal-50/85 border border-teal-700/15 px-3.5 py-2.5 flex items-start gap-2 text-[12px] text-[#175248]">
                    <Mail className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Pesan dikirim langsung via FormSubmit ke{' '}
                      <strong className="font-semibold text-[#0b3e37]">{DEVELOPER_EMAIL}</strong>{' '}
                      dan bersifat privat.
                    </span>
                  </div>

                  {submitState === 'fallback' && (
                    <div className="rounded-xl bg-amber-50 border border-amber-300/80 p-3.5 space-y-2.5 text-[12px] text-amber-950">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">{statusDetail}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleNativePost}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11.5px] font-bold transition cursor-pointer"
                        >
                          <span>Kirim Langsung via FormSubmit</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 text-[11.5px] font-semibold transition"
                        >
                          <Mail className="w-3 h-3" />
                          <span>Buka Aplikasi Email</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="fb-name" className="block text-[12px] font-bold text-[#114a41] mb-1">
                        Nama (Opsional)
                      </label>
                      <input
                        id="fb-name"
                        name="nama"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Kosongkan untuk anonim"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[13.5px] text-[#0f3630] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fb-email" className="block text-[12px] font-bold text-[#114a41] mb-1">
                        Email Anda (Opsional)
                      </label>
                      <input
                        id="fb-email"
                        name="email"
                        type="email"
                        value={replyEmail}
                        onChange={(e) => setReplyEmail(e.target.value)}
                        placeholder="Agar bisa dibalas pengembang"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[13.5px] text-[#0f3630] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fb-topic" className="block text-[12px] font-bold text-[#114a41] mb-1">
                      Kategori Masukan
                    </label>
                    <select
                      id="fb-topic"
                      name="kategori"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[13px] text-[#0f3630] focus:outline-none cursor-pointer"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="fb-msg" className="block text-[12px] font-bold text-[#114a41] mb-1">
                      Pesan Kritik &amp; Saran <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="fb-msg"
                      name="pesan"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan saran perbaikan tampilan, request fitur, koreksi konten, atau kendala yang kamu temui..."
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/12 text-[13.5px] leading-relaxed text-[#0f3630] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      disabled={isSending}
                      className="px-4 py-2.5 rounded-xl border border-teal-800/15 text-[#2c5d53] hover:bg-teal-50 text-[13px] font-semibold transition cursor-pointer disabled:opacity-50"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={!message.trim() || isSending}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-md hover:brightness-110 disabled:opacity-45 transition cursor-pointer"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Mengirim...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Kirim Masukan</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
