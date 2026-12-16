import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpenCheck,
  FileText,
  LayoutGrid,
  Library,
  Search,
  X,
} from 'lucide-react';
import { CategoryCode, Flashcard, LibraryViewMode } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { FlashcardDetail } from './FlashcardDetail';
import { OrganMiniBadge } from './illustrations/OrganScenesWellness';

interface LibraryTabProps {
  flashcards: Flashcard[];
  selectedCardId: string | null;
  viewMode: LibraryViewMode;
  onChangeViewMode: (mode: LibraryViewMode) => void;
  onSelectCard: (id: string | null, preferredMode?: LibraryViewMode) => void;
  onAskAI: (prompt: string) => void;
}

export const LibraryTab: React.FC<LibraryTabProps> = ({
  flashcards,
  selectedCardId,
  viewMode,
  onChangeViewMode,
  onSelectCard,
  onAskAI,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'ALL' | CategoryCode>('ALL');

  const selectedCard = useMemo(
    () => flashcards.find((c) => c.id === selectedCardId) ?? null,
    [flashcards, selectedCardId]
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return flashcards.filter((card) => {
      const matchCat = activeCategory === 'ALL' || card.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const cat = CATEGORY_MAP[card.category];
      return (
        card.code.toLowerCase().includes(q) ||
        card.title.toLowerCase().includes(q) ||
        card.subtitle.toLowerCase().includes(q) ||
        card.summary.toLowerCase().includes(q) ||
        card.definition.toLowerCase().includes(q) ||
        cat.label.toLowerCase().includes(q) ||
        (card.contributorName?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [flashcards, searchQuery, activeCategory]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: flashcards.length };
    for (const c of flashcards) {
      map[c.category] = (map[c.category] ?? 0) + 1;
    }
    return map;
  }, [flashcards]);

  const isTextMode = viewMode === 'text';

  return (
    <AnimatePresence mode="wait">
      {selectedCard ? (
        <FlashcardDetail
          key={selectedCard.id}
          card={selectedCard}
          viewMode={viewMode}
          onChangeViewMode={onChangeViewMode}
          onBack={() => onSelectCard(null)}
          onAskAI={onAskAI}
        />
      ) : (
        <motion.div
          key="library-grid"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
          className="space-y-5"
        >
          {/* Banner Header Pustaka + Search Bar + Sakelar Mode Tampilan */}
          <section className="glass-panel-strong rounded-[28px] p-5 sm:p-7 relative overflow-hidden">
            {!isTextMode && (
              <div className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-teal-300/20 blur-2xl pointer-events-none" />
            )}
            <div className="relative z-10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-700/10 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-2">
                    <Library className="w-3.5 h-3.5" />
                    <span>Ensiklopedia Kesehatan &amp; Standar Digital</span>
                  </div>
                  <h1 className="text-[24px] sm:text-[28px] font-extrabold text-[#0b3e37] tracking-tight leading-tight">
                    Pustaka Health OASEN
                  </h1>
                  <p className="text-[13.5px] sm:text-[14.5px] text-[#35645a] mt-1 max-w-2xl">
                    Jelajahi {flashcards.length} flashcard medis klinis, pedoman WHO, dan standar informatika kesehatan HL7 FHIR lengkap dengan daftar pustaka jurnal resmi.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-br from-[#eaf6f0] to-[#dcefe6] border border-teal-700/15 self-start sm:self-auto">
                  <span className="font-mono text-[20px] font-extrabold text-teal-800 leading-none">
                    {filteredCards.length}
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#2d5f54] leading-tight">
                    dari {flashcards.length}
                    <br />
                    materi tampil
                  </span>
                </div>
              </div>

              {/* Search Bar Real-time */}
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-teal-700/65 absolute left-4 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kode (mis. MED-01, INF-02), penyakit, gizi, ICD-11, atau HL7 FHIR..."
                  aria-label="Cari materi di Pustaka"
                  className="w-full pl-12 pr-11 py-3.5 rounded-2xl bg-white/90 border border-teal-800/15 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/14 text-[14px] text-[#0f3630] placeholder:text-[#5c867c] shadow-sm focus:outline-none transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 p-1.5 rounded-xl text-teal-800/60 hover:text-teal-950 hover:bg-teal-900/8 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Pilihan Mode Tampilan Pustaka (Versi Teks Saja vs. Versi Full Visual) */}
              <div
                className="rounded-2xl bg-[#eef8f3]/90 border border-teal-800/12 p-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
                role="group"
                aria-label="Pilih mode tampilan default Pustaka"
              >
                <button
                  type="button"
                  aria-pressed={isTextMode}
                  onClick={() => onChangeViewMode('text')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
                    isTextMode
                      ? 'bg-[#0e5f54] text-white shadow-sm'
                      : 'bg-white/70 hover:bg-white text-[#1a5046]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isTextMode ? 'bg-white/18 text-white' : 'bg-teal-700/10 text-teal-700'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-extrabold leading-tight">
                      Versi Teks Saja
                    </p>
                    <p
                      className={`text-[10.5px] leading-tight mt-0.5 truncate ${
                        isTextMode ? 'text-emerald-100/90' : 'text-[#4c796f]'
                      }`}
                    >
                      Ringkas, cepat dibaca, dan hemat kuota tanpa ilustrasi
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  aria-pressed={!isTextMode}
                  onClick={() => onChangeViewMode('visual')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
                    !isTextMode
                      ? 'bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219c86] text-white shadow-sm'
                      : 'bg-white/70 hover:bg-white text-[#1a5046]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      !isTextMode ? 'bg-white/18 text-white' : 'bg-teal-700/10 text-teal-700'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-extrabold leading-tight">
                      Versi Full Visual
                    </p>
                    <p
                      className={`text-[10.5px] leading-tight mt-0.5 truncate ${
                        !isTextMode ? 'text-emerald-100/90' : 'text-[#4c796f]'
                      }`}
                    >
                      Dilengkapi ilustrasi edukator medis, organ tubuh &amp; infografis
                    </p>
                  </div>
                </button>
              </div>

              {/* Bilah Filter Kategori Horizontal (Scrollable Chips) */}
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
                role="tablist"
                aria-label="Filter kategori pustaka"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'ALL'}
                  onClick={() => setActiveCategory('ALL')}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition flex items-center gap-1.5 border cursor-pointer ${
                    activeCategory === 'ALL'
                      ? 'bg-gradient-to-r from-[#0e6257] to-[#1d917d] text-white border-transparent shadow-[0_8px_18px_-8px_rgba(14,98,87,0.65)]'
                      : 'bg-white/80 hover:bg-white text-[#1e5248] border-teal-800/15'
                  }`}
                >
                  <span>Semua</span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                      activeCategory === 'ALL'
                        ? 'bg-white/20 text-white'
                        : 'bg-teal-800/8 text-teal-800'
                    }`}
                  >
                    {categoryCounts.ALL ?? 0}
                  </span>
                </button>

                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.code;
                  return (
                    <button
                      key={cat.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.code)}
                      className={`shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition flex items-center gap-1.5 border cursor-pointer whitespace-nowrap ${
                        isActive
                          ? `bg-gradient-to-r ${cat.gradient} text-white border-transparent shadow-[0_8px_18px_-8px_rgba(14,98,87,0.65)]`
                          : 'bg-white/80 hover:bg-white text-[#1e5248] border-teal-800/15'
                      }`}
                    >
                      <span>{cat.fullChip}</span>
                      <span
                        className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-teal-800/8 text-teal-800'
                        }`}
                      >
                        {categoryCounts[cat.code] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Grid Kartu Flashcard Pustaka (TANPA Flip Card) */}
          {filteredCards.length === 0 ? (
            <div className="glass-panel rounded-[26px] p-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-700/10 text-teal-700 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h2 className="text-[17px] font-bold text-[#0e423a]">
                Materi tidak ditemukan
              </h2>
              <p className="text-[13.5px] text-[#3c6b61] max-w-md mx-auto">
                Tidak ada kartu flashcard yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo; pada kategori yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('ALL');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 text-white text-[12.5px] font-semibold hover:bg-teal-800 transition cursor-pointer"
              >
                Tampilkan Semua Materi
              </button>
            </div>
          ) : (
            <section
              aria-label="Daftar Flashcard Pustaka"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredCards.map((card, index) => {
                const cat = CATEGORY_MAP[card.category];

                if (isTextMode) {
                  // Kartu ringan hemat kuota (Teks Saja) tetap serasi dengan palet hijau teal
                  return (
                    <article
                      key={card.id}
                      className="rounded-[20px] bg-white border border-teal-800/16 p-4.5 flex flex-col justify-between gap-3.5 hover:border-teal-600/45 hover:shadow-md transition"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectCard(card.id, 'text')}
                        className="text-left space-y-2 focus:outline-none cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-bold text-[11px] px-2 py-0.5 rounded-md bg-[#0e5f54] text-white">
                            [{card.code}]
                          </span>
                          <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border truncate max-w-[65%] ${cat.surfaceTint}`}>
                            {cat.shortLabel}
                          </span>
                        </div>
                        <h2 className="text-[15.5px] font-extrabold leading-snug text-[#0b3e37] group-hover:text-teal-700 transition-colors">
                          {card.title}
                        </h2>
                        <p className="text-[12.5px] leading-relaxed text-[#38665c] line-clamp-3">
                          {card.summary}
                        </p>
                      </button>

                      <div className="pt-3 border-t border-teal-800/10 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#457268]">
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <BookOpenCheck className="w-3.5 h-3.5 text-teal-700" />
                            {card.references.length} Jurnal
                          </span>
                          {card.contributorName && (
                            <span className="truncate text-amber-800 font-medium">
                              Oleh: {card.contributorName}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4e7a70]">
                            Pilih mode baca:
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectCard(card.id, 'text')}
                              className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-[#0e5f54] hover:bg-[#0b4b42] text-white text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                              title="Buka dalam Versi Teks Saja"
                            >
                              <FileText className="w-3 h-3 shrink-0" />
                              <span>Versi Teks Saja</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectCard(card.id, 'visual')}
                              className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-700/20 text-[#0e4f45] text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                              title="Buka dalam Versi Full Visual"
                            >
                              <LayoutGrid className="w-3 h-3 shrink-0" />
                              <span>Versi Full Visual</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                }

                // Kartu hijau estetik berlapis (Mode Full Visual)
                return (
                  <motion.article
                    key={card.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.3) }}
                    className={`group relative overflow-hidden rounded-[24px] bg-gradient-to-br ${cat.gradient} p-5 text-white flex flex-col justify-between min-h-[252px] shadow-[0_14px_30px_-14px_rgba(9,64,56,0.45)] hover:shadow-[0_22px_40px_-14px_rgba(9,64,56,0.6)] hover:-translate-y-1 transition-all duration-300 border border-white/20`}
                  >
                    {/* Pola geometris & cahaya halus */}
                    <div className="absolute inset-0 oasen-card-pattern opacity-35 group-hover:opacity-50 transition-opacity pointer-events-none" />
                    <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/12 blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
                    <div className="absolute -left-10 -bottom-12 w-36 h-36 rounded-full bg-emerald-200/12 blur-2xl pointer-events-none" />

                    {/* Area klik utama kartu */}
                    <button
                      type="button"
                      onClick={() => onSelectCard(card.id, 'visual')}
                      className="relative z-10 text-left space-y-3 flex-1 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono font-bold text-[11px] tracking-wider px-2.5 py-1 rounded-xl bg-white text-[#0b4d44] shadow-sm shrink-0">
                            [{card.code}]
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-1 rounded-xl border backdrop-blur-sm truncate ${cat.accentBadge}`}
                          >
                            {cat.shortLabel}
                          </span>
                        </div>
                        <OrganMiniBadge code={card.code} category={card.category} />
                      </div>

                      <div>
                        <h2 className="text-[17px] font-extrabold leading-[1.3] tracking-tight text-white group-hover:text-emerald-50">
                          {card.title}
                        </h2>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-emerald-50/88 line-clamp-3">
                          {card.summary}
                        </p>
                      </div>
                    </button>

                    {/* Bawah: Info referensi + Pilihan Mode Tampilan per Kartu (Teks vs. Full Visual) */}
                    <div className="relative z-10 mt-4 pt-3 border-t border-white/18 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-100/95">
                          <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>{card.references.length} Jurnal &amp; Referensi</span>
                        </span>
                        {card.contributorName && (
                          <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-amber-100 truncate max-w-[50%]">
                            <Award className="w-3 h-3 shrink-0 text-amber-200" />
                            <span className="truncate">{card.contributorName}</span>
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-100/80">
                          Pilih mode baca:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectCard(card.id, 'text')}
                            className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-white/14 hover:bg-white/25 border border-white/25 text-white text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                            title="Buka dalam Versi Teks Saja"
                          >
                            <FileText className="w-3 h-3 shrink-0" />
                            <span>Versi Teks Saja</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectCard(card.id, 'visual')}
                            className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-white hover:bg-emerald-50 text-[#0b4d44] text-[11px] font-bold shadow-xs transition cursor-pointer whitespace-nowrap"
                            title="Buka dalam Versi Full Visual"
                          >
                            <LayoutGrid className="w-3 h-3 shrink-0" />
                            <span>Versi Full Visual</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </section>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
