import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpenText,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  History,
  LayoutGrid,
  Lock,
  MessageSquare,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { ChatHistoryEntry, LibraryViewMode, ReadHistoryItem } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { formatIndonesianDateTime } from '../utils/device';
import { MarkdownRenderer } from './MarkdownRenderer';

type HistorySubTab = 'chat' | 'read';

interface PrivateHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  chatHistory: ChatHistoryEntry[];
  readHistory: ReadHistoryItem[];
  onOpenCard: (cardId: string, mode: LibraryViewMode) => void;
  onReaskPrompt: (question: string) => void;
  onDeleteChatItem: (id: string) => void;
  onDeleteReadItem: (cardId: string) => void;
  onClearHistory: (scope: 'chat' | 'read' | 'all') => void;
}

export const PrivateHistoryModal: React.FC<PrivateHistoryModalProps> = ({
  isOpen,
  onClose,
  chatHistory,
  readHistory,
  onOpenCard,
  onReaskPrompt,
  onDeleteChatItem,
  onDeleteReadItem,
  onClearHistory,
}) => {
  const [subTab, setSubTab] = useState<HistorySubTab>('chat');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState<'none' | 'all' | 'tab'>('none');

  const handleClose = () => {
    setConfirmClear('none');
    onClose();
  };

  const totalCount = chatHistory.length + readHistory.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#06221e]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-history-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] rounded-[28px] overflow-hidden glass-panel-strong flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0c594f] via-[#147a6b] to-[#219883] px-5 sm:px-6 py-4 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/18 border border-white/25 flex items-center justify-center shrink-0">
                  <History className="w-5 h-5 text-emerald-100" />
                </div>
                <div className="min-w-0">
                  <h2 id="private-history-title" className="text-[16.5px] font-extrabold leading-tight">
                    Riwayat Saya
                  </h2>
                  <p className="text-[11.5px] text-emerald-100/90 truncate">
                    Catatan privat tanya jawab AI &amp; materi Pustaka yang terakhir dibaca
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup Riwayat Saya"
                className="p-1.5 rounded-xl bg-white/14 hover:bg-white/25 transition cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Banner Privasi */}
            <div className="px-5 sm:px-6 py-2.5 bg-teal-50/95 border-b border-teal-800/12 flex items-center gap-2 text-[11.5px] text-[#145046] shrink-0">
              <Lock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>
                <strong>100% Privat di perangkat ini.</strong> Disimpan lokal di <em>localStorage</em> browser Anda—tidak dapat dilihat orang lain maupun Admin.
              </span>
            </div>

            {/* Switcher Tab */}
            <div className="px-5 sm:px-6 pt-3.5 pb-2.5 bg-white/90 border-b border-teal-900/8 grid grid-cols-2 gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSubTab('chat');
                  setConfirmClear('none');
                }}
                className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-[12.5px] font-bold transition cursor-pointer ${
                  subTab === 'chat'
                    ? 'bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white shadow-sm'
                    : 'bg-[#eff8f4] hover:bg-[#e3f3ec] text-[#1c5248] border border-teal-800/10'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Tanya Jawab AI</span>
                <span
                  className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                    subTab === 'chat' ? 'bg-white/20 text-white' : 'bg-teal-700/12 text-teal-800'
                  }`}
                >
                  {chatHistory.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubTab('read');
                  setConfirmClear('none');
                }}
                className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-[12.5px] font-bold transition cursor-pointer ${
                  subTab === 'read'
                    ? 'bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white shadow-sm'
                    : 'bg-[#eff8f4] hover:bg-[#e3f3ec] text-[#1c5248] border border-teal-800/10'
                }`}
              >
                <BookOpenText className="w-4 h-4" />
                <span>Pustaka Dibaca</span>
                <span
                  className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                    subTab === 'read' ? 'bg-white/20 text-white' : 'bg-teal-700/12 text-teal-800'
                  }`}
                >
                  {readHistory.length}
                </span>
              </button>
            </div>

            {/* Konten Daftar Riwayat */}
            <div className="oasen-scroll flex-1 overflow-y-auto p-4 sm:p-6 bg-gradient-to-b from-[#f7fcfa] to-[#eef7f3] space-y-3">
              {subTab === 'chat' && (
                <>
                  {chatHistory.length === 0 ? (
                    <div className="rounded-2xl bg-white/85 border border-dashed border-teal-800/20 p-8 text-center space-y-2">
                      <MessageSquare className="w-8 h-8 text-teal-700/45 mx-auto" />
                      <p className="text-[14px] font-bold text-[#0e423a]">
                        Belum ada riwayat tanya jawab AI
                      </p>
                      <p className="text-[12.5px] text-[#457268] max-w-sm mx-auto">
                        Setiap percakapan dengan Asisten AI OASEN di tab Beranda akan tersimpan otomatis di sini secara privat.
                      </p>
                    </div>
                  ) : (
                    chatHistory.map((entry) => {
                      const isExpanded = expandedId === entry.id;
                      return (
                        <div
                          key={entry.id}
                          className="rounded-2xl bg-white border border-teal-800/12 overflow-hidden shadow-sm"
                        >
                          <div className="p-3.5 sm:p-4 flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                              className="flex-1 text-left min-w-0 cursor-pointer focus:outline-none"
                            >
                              <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#527e74] mb-1">
                                <Clock className="w-3 h-3" />
                                <span>{formatIndonesianDateTime(entry.timestamp)}</span>
                              </div>
                              <p className="text-[13.5px] font-bold text-[#0b3e37] leading-snug line-clamp-2">
                                {entry.question}
                              </p>
                              {!isExpanded && (
                                <p className="mt-1 text-[12px] text-[#447066] line-clamp-2">
                                  {entry.answer.replace(/[*#$`]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')}
                                </p>
                              )}
                            </button>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                                aria-label={isExpanded ? 'Ciutkan jawaban' : 'Lihat jawaban lengkap'}
                                className="p-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 cursor-pointer"
                              >
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteChatItem(entry.id)}
                                aria-label="Hapus item riwayat ini"
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="px-4 pb-4 pt-2 border-t border-teal-800/10 bg-[#f6fbf9] space-y-3">
                              <MarkdownRenderer content={entry.answer} />
                              <div className="flex justify-end pt-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onReaskPrompt(entry.question);
                                    handleClose();
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-[11.5px] font-semibold transition cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>Tanyakan Ulang di Chat</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </>
              )}

              {subTab === 'read' && (
                <>
                  {readHistory.length === 0 ? (
                    <div className="rounded-2xl bg-white/85 border border-dashed border-teal-800/20 p-8 text-center space-y-2">
                      <BookOpenText className="w-8 h-8 text-teal-700/45 mx-auto" />
                      <p className="text-[14px] font-bold text-[#0e423a]">
                        Belum ada materi Pustaka yang dibaca
                      </p>
                      <p className="text-[12.5px] text-[#457268] max-w-sm mx-auto">
                        Kartu flashcard yang Anda buka di tab Pustaka akan tercatat di sini agar mudah dibuka kembali kapan saja.
                      </p>
                    </div>
                  ) : (
                    readHistory.map((item) => {
                      const cat = CATEGORY_MAP[item.category];
                      return (
                        <div
                          key={`${item.cardId}-${item.readAt}`}
                          className="rounded-2xl bg-white border border-teal-800/12 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm hover:border-teal-600/30 transition"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-teal-700/10 text-teal-900">
                                [{item.code}]
                              </span>
                              <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border ${cat.surfaceTint}`}>
                                {cat.shortLabel}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#eef6f3] text-[#285a50]">
                                {item.viewMode === 'text' ? (
                                  <>
                                    <FileText className="w-2.5 h-2.5" /> Ringkas (Teks)
                                  </>
                                ) : (
                                  <>
                                    <LayoutGrid className="w-2.5 h-2.5" /> Full Visual
                                  </>
                                )}
                              </span>
                            </div>
                            <p className="text-[14px] font-bold text-[#0b3e37] truncate">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-[#557f75] flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Terakhir dibaca: {formatIndonesianDateTime(item.readAt)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onOpenCard(item.cardId, item.viewMode);
                                handleClose();
                              }}
                              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white text-[12px] font-bold hover:brightness-110 transition cursor-pointer"
                            >
                              Buka Materi
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteReadItem(item.cardId)}
                              aria-label={`Hapus ${item.title} dari riwayat`}
                              className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </>
              )}
            </div>

            {/* Footer: Tombol Hapus Riwayat */}
            <div className="px-5 sm:px-6 py-3.5 bg-white border-t border-teal-900/10 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              {totalCount > 0 ? (
                confirmClear === 'none' ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear('all')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[12px] font-bold transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Riwayat</span>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11.5px] font-bold text-rose-800 mr-1">
                      Hapus riwayat privat?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearHistory(subTab);
                        setConfirmClear('none');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-[11px] font-bold cursor-pointer"
                    >
                      Tab Ini Saja
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClearHistory('all');
                        setConfirmClear('none');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Semua Riwayat
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear('none')}
                      className="px-2.5 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                )
              ) : (
                <span className="text-[11.5px] text-[#5c867c]">Riwayat kosong</span>
              )}

              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl border border-teal-800/18 text-[#194e45] hover:bg-teal-50 text-[12.5px] font-bold transition cursor-pointer ml-auto"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
