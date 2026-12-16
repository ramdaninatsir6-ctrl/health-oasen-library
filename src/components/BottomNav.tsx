import React from 'react';
import { motion } from 'framer-motion';
import { BookOpenText, CalendarDays, FilePlus2, Home, Info } from 'lucide-react';
import { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
  libraryCount: number;
  eventCount: number;
  adminBadgeCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'pustaka', label: 'Pustaka', icon: BookOpenText },
  { id: 'event', label: 'Event & Collab', icon: CalendarDays },
  { id: 'kontribusi', label: 'Kontribusi', icon: FilePlus2 },
  { id: 'tentang', label: 'Tentang', icon: Info },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChange,
  libraryCount,
  eventCount,
  adminBadgeCount,
}) => {
  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-0 inset-x-0 z-40 pointer-events-none px-2.5 sm:px-6 pb-safe pt-2"
    >
      <div className="max-w-xl mx-auto pointer-events-auto glass-panel-strong rounded-[26px] p-1.5 grid grid-cols-5 gap-0.5 sm:gap-1 relative">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center py-2 px-0.5 sm:px-1 rounded-[20px] min-h-[56px] transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600/40 ${
                isActive ? 'text-white' : 'text-[#2c5d53] hover:text-[#0d4a40] hover:bg-teal-900/[0.04]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="oasen-bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-[#0e6257] via-[#157f6f] to-[#239d87] shadow-[0_10px_24px_-8px_rgba(14,98,87,0.65)]"
                />
              )}

              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  className={`w-[20px] h-[20px] transition-transform duration-200 ${
                    isActive ? 'scale-105 stroke-[2.25]' : 'stroke-[1.9]'
                  }`}
                />
                {item.id === 'pustaka' && (
                  <span
                    className={`absolute -top-1.5 -right-3 text-[8.5px] font-mono font-bold px-1 py-px rounded-full leading-tight ${
                      isActive
                        ? 'bg-emerald-200 text-teal-950'
                        : 'bg-teal-700/12 text-teal-800'
                    }`}
                  >
                    {libraryCount}
                  </span>
                )}
                {item.id === 'event' && eventCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 text-[8.5px] font-mono font-bold px-1 py-px rounded-full leading-tight ${
                      isActive
                        ? 'bg-emerald-200 text-teal-950'
                        : 'bg-teal-700/12 text-teal-800'
                    }`}
                  >
                    {eventCount}
                  </span>
                )}
                {item.id === 'tentang' && adminBadgeCount > 0 && (
                  <span className="absolute -top-1 -right-2 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white" />
                )}
              </span>

              <span
                className={`relative z-10 mt-1 text-[9.5px] min-[400px]:text-[10.5px] sm:text-[11px] leading-tight tracking-tight text-center whitespace-nowrap ${
                  isActive ? 'font-bold text-white' : 'font-semibold'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
