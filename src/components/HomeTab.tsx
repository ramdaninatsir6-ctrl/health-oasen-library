import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpenText,
  Bot,
  FileSearch,
  MessageSquareText,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { ChatMessage } from '../types';
import { QUICK_PROMPTS } from '../data/defaults';
import { sendChatToOasenAI } from '../services/gemini';
import { MarkdownRenderer } from './MarkdownRenderer';
import { FeatureCarousel } from './FeatureCarousel';
import { HomeHealthGuides } from './HomeHealthGuides';
import { CredibilityChecker } from './CredibilityChecker';

const QUICK_PROMPTS_STORAGE_KEY = 'oasen_show_quick_prompts_v1';

interface HomeTabProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  onResetChat: () => void;
  onExploreLibrary: () => void;
  onOpenEvents: () => void;
  onOpenAbout: () => void;
  libraryCount: number;
  eventCount: number;
  queuedPrompt: string | null;
  onConsumeQueuedPrompt: () => void;
  onRecordChatPair: (question: string, answer: string) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  messages,
  setMessages,
  onResetChat,
  onExploreLibrary,
  onOpenEvents,
  onOpenAbout,
  libraryCount,
  eventCount,
  queuedPrompt,
  onConsumeQueuedPrompt,
  onRecordChatPair,
}) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prefilledNotice, setPrefilledNotice] = useState(false);
  const prefillTimerRef = useRef<number | null>(null);
  const [showQuickPrompts, setShowQuickPrompts] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(QUICK_PROMPTS_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const aiSectionRef = useRef<HTMLElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const toggleQuickPrompts = (next: boolean) => {
    setShowQuickPrompts(next);
    try {
      window.localStorage.setItem(QUICK_PROMPTS_STORAGE_KEY, String(next));
    } catch {
      // Abaikan bila storage penuh
    }
  };

  const scrollToAiChat = useCallback((focusInput = true) => {
    aiSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusInput) {
      window.setTimeout(() => {
        const ta = textareaRef.current;
        if (ta) {
          ta.focus({ preventScroll: true });
          const len = ta.value.length;
          ta.setSelectionRange(len, len);
        }
      }, 420);
    }
  }, []);

  const scrollToCredibilityChecker = useCallback(() => {
    const section = document.getElementById('uji-kredibilitas');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const inputEl = document.getElementById('credibility-content-input') as HTMLTextAreaElement | null;
      inputEl?.focus({ preventScroll: true });
    }, 450);
  }, []);

  const handlePrefillAI = useCallback(
    (prompt: string) => {
      setInput(prompt);
      setPrefilledNotice(true);
      if (prefillTimerRef.current !== null) {
        window.clearTimeout(prefillTimerRef.current);
      }
      prefillTimerRef.current = window.setTimeout(() => {
        setPrefilledNotice(false);
      }, 7000);
      scrollToAiChat(true);
    },
    [scrollToAiChat]
  );

  useEffect(() => {
    return () => {
      if (prefillTimerRef.current !== null) {
        window.clearTimeout(prefillTimerRef.current);
      }
    };
  }, []);

  const scrollToBottom = (smooth = true) => {
    const el = scrollAreaRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    scrollToBottom(messages.length > 1);
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`;
  }, [input]);

  const handleSend = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isLoading) return;

    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: nowTime,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput('');
    setPrefilledNotice(false);
    setIsLoading(true);

    try {
      const replyText = await sendChatToOasenAI(messages, trimmed);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, botMsg]);
      onRecordChatPair(trimmed, replyText);
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Koneksi terputus.';
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: `Maaf, Asisten AI OASEN sedang kesulitan terhubung ke server Gemini saat ini. Silakan periksa koneksi internetmu lalu coba kirim ulang pertanyaannya ya.\n\n*Detail teknis: ${detail}*`,
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        isError: true,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Tangani prompt kiriman dari halaman detail Pustaka atau Riwayat Saya
  useEffect(() => {
    if (queuedPrompt) {
      const promptToRun = queuedPrompt;
      onConsumeQueuedPrompt();
      window.setTimeout(() => scrollToAiChat(false), 100);
      void handleSend(promptToRun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedPrompt]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const retryLastUserMessage = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser || isLoading) return;
    setMessages((prev) => prev.filter((m) => !m.isError));
    void handleSend(lastUser.text);
  };

  return (
    <div className="space-y-6">
      {/* 1. HERO SECTION PENGANTAR (LANDING PAGE) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-labelledby="oasen-hero-title"
        className="relative overflow-hidden rounded-[28px] glass-teal px-5 py-7 sm:px-9 sm:py-10 text-white"
      >
        <div className="absolute inset-0 oasen-card-pattern opacity-40 pointer-events-none" />
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-200/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 -bottom-20 w-72 h-72 rounded-full bg-teal-300/14 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-8 space-y-4">
            {/* Label informasi statis (datar, bukan kotak tombol) */}
            <p className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold tracking-wider uppercase text-emerald-100/95">
              <span className="w-2 h-2 rounded-full bg-emerald-300 shrink-0" aria-hidden="true" />
              <span>Perpustakaan Digital Literasi Kesehatan</span>
            </p>

            <h1
              id="oasen-hero-title"
              className="text-[28px] sm:text-[38px] lg:text-[42px] font-extrabold tracking-tight leading-[1.14] text-white"
            >
              Health OASEN Library
            </h1>

            <p className="text-[14.5px] sm:text-[16px] leading-[1.7] text-emerald-50/92 max-w-2xl">
              Ruang belajar kesehatan yang ramah dan mudah dipahami untuk semua kalangan. Temukan panduan medis klinis, gizi, gaya hidup sehat, hingga standar informatika kesehatan yang merujuk pada sumber ilmiah terpercaya—atau langsung berdiskusi dengan Asisten AI kami kapan saja.
            </p>

            {/* Tombol Aksi Utama Hero */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToAiChat(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-emerald-50 text-[#0b4f45] text-[14px] font-extrabold shadow-[0_14px_28px_-12px_rgba(4,40,35,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition cursor-pointer"
              >
                <MessageSquareText className="w-4.5 h-4.5 text-teal-700" />
                <span>Mulai Tanya Asisten AI</span>
              </button>

              <button
                type="button"
                onClick={onExploreLibrary}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/14 hover:bg-white/24 border border-white/35 text-white text-[14px] font-bold backdrop-blur-sm hover:-translate-y-0.5 active:translate-y-0 transition cursor-pointer"
              >
                <BookOpenText className="w-4.5 h-4.5 text-emerald-100" />
                <span>Jelajahi Pustaka Medis</span>
              </button>

              <button
                type="button"
                onClick={scrollToCredibilityChecker}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-emerald-300/20 hover:bg-emerald-300/30 border border-emerald-200/40 text-emerald-50 text-[13.5px] font-bold backdrop-blur-sm hover:-translate-y-0.5 active:translate-y-0 transition cursor-pointer"
              >
                <FileSearch className="w-4.5 h-4.5 text-emerald-200" />
                <span>Uji Kredibilitas Info</span>
              </button>
            </div>

            {/* Ringkasan angka statis (tipografi datar, tanpa gaya tombol) */}
            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/16 text-[12px] sm:text-[12.5px] text-emerald-100/90">
              <span>
                <strong className="font-mono text-[14px] text-white">{libraryCount}</strong> Materi Terkurasi
              </span>
              <span aria-hidden="true" className="text-white/30">•</span>
              <span>
                <strong className="font-mono text-[14px] text-white">8</strong> Domain Ilmu &amp; WHO/FHIR
              </span>
              <span aria-hidden="true" className="text-white/30">•</span>
              <button
                type="button"
                onClick={onOpenAbout}
                className="underline decoration-emerald-200/60 underline-offset-4 hover:text-white font-semibold cursor-pointer"
              >
                Pelajari tentang platform ini
              </button>
            </div>
          </div>

          {/* Ilustrasi Vektor Editorial Statis di Sisi Kanan (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 260 220" className="w-full max-w-[250px] h-auto drop-shadow-md">
              <circle cx="130" cy="110" r="88" fill="rgba(255,255,255,0.10)" />
              <circle cx="130" cy="110" r="66" fill="rgba(255,255,255,0.12)" stroke="rgba(209,250,229,0.3)" strokeDasharray="4 5" />
              {/* Buku terbuka melambangkan perpustakaan digital */}
              <path
                d="M52 138 C76 126 106 126 130 140 L130 76 C106 62 76 62 52 74 Z"
                fill="#FFFFFF"
                fillOpacity="0.96"
              />
              <path
                d="M208 138 C184 126 154 126 130 140 L130 76 C154 62 184 62 208 74 Z"
                fill="#E6F6EF"
              />
              <line x1="130" y1="76" x2="130" y2="140" stroke="#137C6D" strokeWidth="2.5" />
              {/* Baris teks di halaman kiri */}
              <line x1="68" y1="90" x2="114" y2="96" stroke="#15806F" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
              <line x1="68" y1="104" x2="112" y2="110" stroke="#15806F" strokeWidth="2.8" strokeLinecap="round" opacity="0.35" />
              <line x1="68" y1="117" x2="104" y2="122" stroke="#15806F" strokeWidth="2.8" strokeLinecap="round" opacity="0.35" />
              {/* Palang medis & daun di halaman kanan */}
              <circle cx="168" cy="104" r="19" fill="#0E6257" />
              <path d="M168 95 V113 M159 104 H177" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
              {/* Daun & tetes oase mengambang lembut di atas buku */}
              <path
                d="M130 28 C130 28 112 44 112 58 C112 67 120 74 130 74 C140 74 148 67 148 58 C148 44 130 28 130 28 Z"
                fill="#A7F3D0"
                fillOpacity="0.9"
              />
              <path d="M130 40 V64 M130 54 L139 47" stroke="#0C5D52" strokeWidth="2.4" strokeLinecap="round" />
              {/* Garis detak jantung EKG halus di bawah buku */}
              <path
                d="M52 168 H96 L106 154 L118 180 L130 148 L142 168 H208"
                fill="none"
                stroke="#A7F3D0"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </motion.section>

      {/* 2 & 3. MENU UTAMA 4 PENYAKIT WHO + PANDUAN KELUHAN HARIAN UMUM */}
      <HomeHealthGuides onPrefillAI={handlePrefillAI} />

      {/* 4. ANTARMUKA CHAT ASISTEN AI OASEN */}
      <motion.section
        ref={aiSectionRef}
        id="asisten-ai-oasen"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        aria-labelledby="oasen-ai-heading"
        className="scroll-mt-24 rounded-[28px] overflow-hidden glass-panel-strong flex flex-col"
      >
        {/* Header Chat Gradasi Teal Kaya (tanpa kotak ikon/badge mirip tombol mati) */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0b584e] via-[#13796a] to-[#209680] px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="absolute inset-0 oasen-card-pattern opacity-35 pointer-events-none" />
          <div className="absolute -right-10 -top-12 w-44 h-44 rounded-full bg-emerald-200/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Avatar bulat statis (tidak menyerupai tombol) */}
              <div className="relative shrink-0" aria-hidden="true">
                <div className="w-11 h-11 rounded-full bg-white/18 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-emerald-100" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-300 ring-2 ring-[#117062]" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h2
                    id="oasen-ai-heading"
                    className="font-extrabold text-[17px] sm:text-[20px] tracking-tight leading-tight"
                  >
                    Asisten AI OASEN
                  </h2>
                  <span className="text-[11px] font-semibold text-emerald-100/90">
                    Online • Bebas Bertanya
                  </span>
                </div>
                <p className="text-[12.5px] sm:text-[13px] text-emerald-50/90 mt-0.5 truncate">
                  Teman ngobrol pintar seputar kesehatan, gizi, gaya hidup &amp; informatika medis
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetChat}
              disabled={isLoading}
              title="Mulai percakapan baru"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/14 hover:bg-white/24 border border-white/25 text-white text-[12px] font-semibold transition shrink-0 disabled:opacity-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Obrolan Baru</span>
            </button>
          </div>
        </div>

        {/* Area Pesan Chat */}
        <div
          ref={scrollAreaRef}
          className="oasen-scroll flex-1 min-h-[300px] max-h-[52vh] sm:max-h-[440px] overflow-y-auto px-3.5 sm:px-6 py-5 space-y-4 bg-gradient-to-b from-[#f5fbf8]/85 via-[#ffffff]/70 to-[#eef7f3]/80"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.24 }}
                className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-sm mb-1 ${
                      msg.isError
                        ? 'bg-amber-100 text-amber-700 border border-amber-200'
                        : 'bg-gradient-to-br from-teal-700 to-emerald-600 text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {msg.isError ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 shadow-sm ${
                    isUser
                      ? 'bg-gradient-to-br from-[#0e6257] via-[#157d6e] to-[#1e9480] text-white rounded-br-md shadow-[0_10px_22px_-12px_rgba(14,98,87,0.6)]'
                      : msg.isError
                      ? 'bg-amber-50/95 border border-amber-200/80 text-amber-950 rounded-bl-md'
                      : 'bg-white/95 border border-teal-800/10 text-[#133c35] rounded-bl-md shadow-[0_8px_22px_-12px_rgba(12,78,68,0.18)]'
                  }`}
                >
                  {isUser ? (
                    <p className="text-[14px] leading-relaxed whitespace-pre-wrap break-words">
                      {msg.text}
                    </p>
                  ) : (
                    <MarkdownRenderer content={msg.text} />
                  )}

                  <div
                    className={`mt-1.5 flex items-center justify-between gap-3 text-[10.5px] ${
                      isUser ? 'text-emerald-100/80' : 'text-teal-800/45'
                    }`}
                  >
                    <span>
                      {isUser ? 'Kamu' : 'AI OASEN'} • {msg.timestamp}
                    </span>
                    {msg.isError && (
                      <button
                        type="button"
                        onClick={retryLastUserMessage}
                        className="text-teal-700 font-semibold underline hover:text-teal-900 cursor-pointer"
                      >
                        Coba lagi
                      </button>
                    )}
                  </div>
                </div>

                {isUser && (
                  <div
                    className="w-8 h-8 rounded-full shrink-0 bg-sage-200/80 text-[#164a41] border border-white flex items-center justify-center shadow-sm mb-1"
                    aria-hidden="true"
                  >
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-2.5 justify-start"
            >
              <div
                className="w-8 h-8 rounded-full shrink-0 bg-gradient-to-br from-teal-700 to-emerald-600 text-white flex items-center justify-center shadow-sm mb-1"
                aria-hidden="true"
              >
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white/95 border border-teal-800/10 rounded-2xl rounded-bl-md px-4 py-3.5 shadow-sm flex items-center gap-2">
                <span className="text-[12.5px] font-medium text-teal-800/75 mr-1">
                  AI OASEN sedang mengetik
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:300ms]" />
                </span>
              </div>
            </motion.div>
          )}
        </div>

        {/* 4 Tombol Pertanyaan Cepat (Quick Prompts) yang bisa disembunyikan + Kolom Ketik */}
        <div className="border-t border-teal-900/8 bg-white/85 backdrop-blur-md px-3.5 sm:px-6 pt-3.5 pb-4">
          <AnimatePresence initial={false} mode="wait">
            {showQuickPrompts ? (
              <motion.div
                key="quick-prompts-open"
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 12 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="relative rounded-2xl bg-[#f4fbf8] border border-teal-800/12 p-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-[11.5px] font-semibold text-[#316358] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                      <span>Coba tanya cepat:</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleQuickPrompts(false)}
                      title="Sembunyikan saran pertanyaan"
                      aria-label="Tutup kotak saran pertanyaan Coba tanya cepat"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-lg text-[#457268] hover:text-[#0c3f38] hover:bg-teal-800/10 transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {QUICK_PROMPTS.map((qp) => (
                      <button
                        key={qp.label}
                        type="button"
                        disabled={isLoading}
                        onClick={() => void handleSend(qp.prompt)}
                        className="text-left px-3 py-2 rounded-xl bg-white hover:bg-[#e3f4ec] border border-teal-700/14 text-[#0f4f45] text-[12px] font-semibold leading-snug transition hover:-translate-y-0.5 hover:shadow-sm disabled:opacity-55 cursor-pointer flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                        <span className="truncate">{qp.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quick-prompts-closed"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mb-2.5 flex items-center justify-start"
              >
                <button
                  type="button"
                  onClick={() => toggleQuickPrompts(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef8f4] hover:bg-[#dff2ea] border border-teal-700/16 text-[#18594e] text-[11.5px] font-semibold transition cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-teal-600" />
                  <span>Tampilkan saran pertanyaan</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {prefilledNotice && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-700/20 text-[#0e5246] text-[12px] font-semibold flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Pertanyaan telah diisikan ke kolom chat — tekan <strong>Kirim</strong> atau ubah sesuai kebutuhanmu.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setPrefilledNotice(false)}
                  aria-label="Tutup pemberitahuan"
                  className="p-0.5 rounded-md hover:bg-emerald-900/10 cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className={`flex items-end gap-2.5 rounded-2xl bg-[#f3faf7] border p-2 transition ${
              prefilledNotice
                ? 'border-teal-600 ring-4 ring-teal-500/18'
                : 'border-teal-800/15 focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-500/12'
            }`}
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tanyakan apa saja... misal tips tinggi badan, keluhan harian, gizi, atau HL7 FHIR"
              disabled={isLoading}
              aria-label="Ketik pertanyaan untuk Asisten AI OASEN"
              className="flex-1 bg-transparent resize-none px-2.5 py-2 text-[14px] text-[#0f352f] placeholder:text-[#5b867c] focus:outline-none max-h-[140px] leading-relaxed"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Kirim pesan"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white font-semibold text-[13px] shadow-[0_8px_20px_-8px_rgba(14,98,87,0.7)] hover:brightness-110 active:scale-[0.98] disabled:opacity-45 disabled:shadow-none transition shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Kirim</span>
              <SendHorizontal className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-2 text-[10.5px] text-center text-[#557e74]">
            Asisten AI OASEN memberi informasi edukatif &amp; luwes berbasis Gemini AI — bukan pengganti diagnosis dokter langsung.
          </p>
        </div>
      </motion.section>

      {/* 5. UJI KREDIBILITAS INFO KESEHATAN (CRAAP + DISCERN) */}
      <CredibilityChecker onAskAI={handlePrefillAI} />

      {/* 6. Slider / Carousel Interaktif Sorotan Fitur Utama */}
      <FeatureCarousel
        libraryCount={libraryCount}
        eventCount={eventCount}
        onExploreLibrary={onExploreLibrary}
        onStartChat={() => scrollToAiChat(true)}
        onOpenEvents={onOpenEvents}
        onOpenCredibilityCheck={scrollToCredibilityChecker}
      />
    </div>
  );
};
