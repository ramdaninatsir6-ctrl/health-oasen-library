import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      aria-live="polite"
      className="fixed top-20 inset-x-0 z-50 pointer-events-none flex flex-col items-center gap-2 px-4"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const styles =
            toast.type === 'success'
              ? 'bg-[#0e5c51] text-white border-emerald-300/40'
              : toast.type === 'error'
              ? 'bg-rose-700 text-white border-rose-300/40'
              : 'bg-[#174f54] text-white border-cyan-200/35';
          const Icon =
            toast.type === 'success'
              ? CheckCircle2
              : toast.type === 'error'
              ? AlertCircle
              : Info;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              className={`pointer-events-auto max-w-md w-full rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md flex items-center gap-2.5 text-[13px] font-semibold ${styles}`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0 opacity-95" />
              <span className="flex-1 leading-snug">{toast.text}</span>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Tutup notifikasi"
                className="p-1 rounded-lg hover:bg-white/15 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
