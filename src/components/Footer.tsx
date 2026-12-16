import React from 'react';
import { Mail } from 'lucide-react';
import { TabId } from '../types';
import { CREATOR_CREDIT, DEVELOPER_EMAIL } from '../data/defaults';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (tab: TabId) => void;
  onOpenFeedback: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenFeedback }) => {
  return (
    <footer className="w-full max-w-5xl mx-auto px-3 sm:px-6 pb-28 sm:pb-28 pt-2">
      <div className="glass-panel rounded-[24px] px-5 py-5 sm:px-7 sm:py-6 border border-teal-800/12 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('tentang')}
            className="inline-flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none w-fit"
            title="Lihat halaman Tentang & Profil Pencipta"
          >
            <BrandLogo size="sm" className="group-hover:scale-[1.03] transition-transform" />
            <div>
              <p className="font-extrabold text-[14px] text-[#0b3e37] leading-tight">
                Health <span className="text-teal-700">OASEN</span>{' '}
                <span className="font-serif italic font-medium text-teal-800/80">Library</span>
              </p>
              <p className="text-[11px] text-[#3c6b61] font-medium">
                Perpustakaan Digital Literasi Kesehatan &amp; Informatika Medis
              </p>
            </div>
          </button>

          <nav aria-label="Tautan Footer" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] font-semibold text-[#1e574c]">
            <button type="button" onClick={() => onNavigate('beranda')} className="hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Beranda
            </button>
            <button type="button" onClick={() => onNavigate('pustaka')} className="hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Pustaka
            </button>
            <button type="button" onClick={() => onNavigate('event')} className="hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Event &amp; Collab
            </button>
            <button type="button" onClick={() => onNavigate('kontribusi')} className="hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Kontribusi
            </button>
            <button type="button" onClick={() => onNavigate('tentang')} className="hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Tentang
            </button>
            <button type="button" onClick={onOpenFeedback} className="text-teal-700 hover:text-teal-950 hover:underline underline-offset-2 cursor-pointer">
              Saran Web
            </button>
          </nav>
        </div>

        <div className="pt-3.5 border-t border-teal-900/10 flex flex-col gap-2 text-[11.5px] sm:text-[12px] text-[#28594f] leading-relaxed">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <a
              href={`mailto:${DEVELOPER_EMAIL}`}
              className="inline-flex items-center gap-1.5 font-bold text-[#0c4d43] hover:text-teal-950 underline decoration-teal-500/60 underline-offset-4 w-fit transition"
            >
              <Mail className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
              <span>Hubungi Pengembang: {DEVELOPER_EMAIL}</span>
            </a>
            <span className="text-[11px] text-[#4f7c72]">
              Konten edukatif — bukan pengganti diagnosis dokter.
            </span>
          </div>
          <p className="font-semibold text-[#0d433b]">{CREATOR_CREDIT}</p>
        </div>
      </div>
    </footer>
  );
};
