import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dims =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  return (
    <div
      className={`relative ${dims} shrink-0 rounded-2xl bg-gradient-to-br from-[#0c5c52] via-[#158373] to-[#32ad94] p-[1px] shadow-[0_8px_22px_-6px_rgba(12,92,82,0.45)] ${className}`}
    >
      <div className="w-full h-full rounded-[15px] bg-gradient-to-br from-[#0e665b] via-[#147c6d] to-[#219c86] flex items-center justify-center relative overflow-hidden">
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-emerald-200/25 blur-sm" />
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[72%] h-[72%] relative z-10"
          aria-hidden="true"
        >
          {/* Daun/tetesan oase */}
          <path
            d="M20 4.5C20 4.5 9.5 13.8 9.5 22.8C9.5 28.98 14.2 34 20 34C25.8 34 30.5 28.98 30.5 22.8C30.5 13.8 20 4.5 20 4.5Z"
            fill="url(#oasenDrop)"
            fillOpacity="0.22"
            stroke="#D1FAE5"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Simpul buku / riak oase di bawah */}
          <path
            d="M14.2 28.4C16 26.8 18 26.8 20 28.1C22 26.8 24 26.8 25.8 28.4"
            stroke="#A7F3D0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Palang klinis + daun lembut */}
          <path
            d="M20 14.5V23.5M15.5 19H24.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Titik node data klinis */}
          <circle cx="29" cy="11" r="2.2" fill="#99F6E4" />
          <defs>
            <linearGradient id="oasenDrop" x1="10" y1="6" x2="30" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ECFDF5" />
              <stop offset="1" stopColor="#5EEAD4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};
