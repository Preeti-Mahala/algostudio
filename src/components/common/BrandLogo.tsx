import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]' },
  md: { box: 'w-9 h-9', text: 'text-lg', sub: 'text-[10px]' },
  lg: { box: 'w-11 h-11', text: 'text-xl', sub: 'text-[10px]' },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showWordmark = true,
  showSubtitle = false,
  className = '',
}) => {
  const s = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${s.box} shrink-0 drop-shadow-sm transition-transform duration-300 group-hover:scale-105`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="as-brand-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="52%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="as-brand-surface" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#as-brand-grad)" />
        <rect x="5" y="5" width="54" height="54" rx="13" fill="url(#as-brand-surface)" />
        <path
          d="M18 44 L30 24 L46 20"
          stroke="url(#as-brand-grad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 44 L38 40 L46 20"
          stroke="#38BDF8"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="44" r="5" fill="#6366F1" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="30" cy="24" r="5" fill="#06B6D4" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="38" cy="40" r="3.5" fill="#38BDF8" />
        <circle cx="46" cy="20" r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`${s.text} font-extrabold tracking-tight text-slate-900 dark:text-white`}>
            Algo<span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Studio</span>
          </span>
          {showSubtitle && (
            <span className={`${s.sub} font-semibold text-slate-500 dark:text-slate-400 tracking-[0.14em] uppercase mt-0.5`}>
              AOA Lab
            </span>
          )}
        </span>
      )}
    </span>
  );
};
