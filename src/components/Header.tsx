import React from 'react';
import { History, Info, MessageSquareHeart, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TabId } from '../types';

interface HeaderProps {
  onOpenFeedback: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  onNavigate: (tab: TabId) => void;
  activeTab: TabId;
  isAdmin: boolean;
  adminBadgeCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenFeedback,
  onOpenHistory,
  historyCount,
  onNavigate,
  activeTab,
  isAdmin,
  adminBadgeCount,
}) => {
  return (
    <header className="sticky top-0 z-30 px-3 sm:px-6 pt-3 pb-2">
      <div className="max-w-5xl mx-auto glass-panel rounded-2xl sm:rounded-[22px] px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-3">
        {/* Tombol Logo & Identitas Brand — selalu dapat diklik menuju Beranda */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          title="Kembali ke Beranda Health OASEN Library"
          aria-label="Kembali ke Beranda Health OASEN Library"
          className="flex items-center gap-2.5 sm:gap-3 text-left group rounded-xl px-1.5 py-1 -my-0.5 hover:bg-teal-900/[0.05] active:scale-[0.99] transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/40 min-w-0"
        >
          <BrandLogo size="sm" className="group-hover:scale-[1.03] transition-transform" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-[14.5px] sm:text-[17px] tracking-tight text-[#0b3e37] truncate group-hover:text-teal-800 transition-colors">
                Health <span className="text-teal-700">OASEN</span>
              </span>
              <span className="hidden min-[400px]:inline-flex font-serif italic font-medium text-[14px] sm:text-[16px] text-teal-800/80">
                Library
              </span>
            </div>
            <p className="text-[10.5px] sm:text-[11.5px] text-[#3a685e] font-medium truncate">
              Perpustakaan Literasi Kesehatan Digital
            </p>
          </div>
        </button>

        {/* Seluruh elemen kotak/ikon di kanan adalah tombol aktif yang dapat diklik */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate('tentang')}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-700 text-white text-[11.5px] font-semibold shadow-sm hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
              title="Buka Dasbor Admin"
              aria-label="Buka Dasbor Pengelola Admin"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
              <span className="hidden lg:inline">Admin Aktif</span>
              {adminBadgeCount > 0 && (
                <span className="px-1.5 py-px rounded-full bg-amber-300 text-teal-950 text-[10px] font-bold leading-tight">
                  {adminBadgeCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('tentang')}
            title="Informasi tentang Health OASEN Library"
            aria-label="Informasi tentang Health OASEN Library"
            aria-current={activeTab === 'tentang' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3 rounded-xl border text-[12px] font-semibold transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
              activeTab === 'tentang'
                ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                : 'bg-white/85 hover:bg-teal-50 border-teal-700/15 text-[#0f5147] shadow-[0_2px_10px_-3px_rgba(12,86,76,0.14)]'
            }`}
          >
            <Info
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTab === 'tentang' ? 'text-emerald-100' : 'text-teal-600'
              }`}
            />
            <span className="hidden md:inline">Info Web</span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            title="Riwayat Saya (Privat di perangkat ini)"
            aria-label="Buka Riwayat Saya"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3 rounded-xl bg-white/85 hover:bg-teal-50 border border-teal-700/15 text-[#0f5147] text-[12px] font-semibold shadow-[0_2px_10px_-3px_rgba(12,86,76,0.16)] transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span className="hidden sm:inline">Riwayat</span>
            {historyCount > 0 && (
              <span className="font-mono text-[10px] font-bold px-1.5 py-px rounded-full bg-teal-700/12 text-teal-800 leading-tight">
                {historyCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenFeedback}
            title="Kirim Saran & Masukan Web"
            aria-label="Kirim Saran dan Masukan Web"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3.5 rounded-xl bg-white/85 hover:bg-teal-50 border border-teal-700/15 text-[#0f5147] text-[12px] font-semibold shadow-[0_2px_10px_-3px_rgba(12,86,76,0.18)] transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <MessageSquareHeart className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span className="hidden lg:inline">Saran &amp; Masukan</span>
            <span className="hidden sm:inline lg:hidden">Saran</span>
          </button>
        </div>
      </div>
    </header>
  );
};
