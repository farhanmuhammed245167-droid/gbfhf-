import React from 'react';
import { toArabicIndicDigits } from '../data/surahMeta';

export const SurahNumberEmblem: React.FC<{ number: number; className?: string }> = ({
  number,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-11 h-11 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 44 44"
        className="w-full h-full text-emerald-800/15 dark:text-emerald-400/20 transition-colors duration-200 group-hover:text-[#B48327]/35 dark:group-hover:text-[#D4AF37]/40"
        fill="none"
      >
        <rect
          x="9"
          y="9"
          width="26"
          height="26"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.25"
          className="fill-emerald-950/[0.03] dark:fill-emerald-300/[0.04]"
        />
        <rect
          x="9"
          y="9"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 22 22)"
          stroke="currentColor"
          strokeWidth="1.25"
          className="fill-emerald-950/[0.02] dark:fill-emerald-300/[0.03]"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold tabular-nums text-emerald-900 dark:text-emerald-200 group-hover:text-[#9A6F1E] dark:group-hover:text-[#E5C158] transition-colors">
        {number}
      </span>
    </div>
  );
};

export const AyahNumberRosette: React.FC<{ number: number }> = ({ number }) => {
  const arabicDigits = toArabicIndicDigits(number);
  return (
    <span
      className="inline-flex items-center justify-center align-middle mx-2 relative select-none"
      aria-label={`Ayah ${number}`}
      title={`Ayah ${number}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="w-8 h-8 sm:w-9 sm:h-9 text-[#B48327] dark:text-[#D4AF37]"
        fill="none"
      >
        <circle
          cx="20"
          cy="20"
          r="14"
          stroke="currentColor"
          strokeWidth="1.3"
          className="fill-[#B48327]/[0.07] dark:fill-[#D4AF37]/[0.09]"
        />
        <path
          d="M20 2.5 L23.4 7.4 L29.2 6.2 L29.8 12.1 L35.2 14.5 L33.1 20 L35.2 25.5 L29.8 27.9 L29.2 33.8 L23.4 32.6 L20 37.5 L16.6 32.6 L10.8 33.8 L10.2 27.9 L4.8 25.5 L6.9 20 L4.8 14.5 L10.2 12.1 L10.8 6.2 L16.6 7.4 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-arabic-title text-[13px] sm:text-[14px] font-bold text-emerald-950 dark:text-[#F8E7B2] leading-none pt-0.5"
        dir="rtl"
      >
        {arabicDigits}
      </span>
    </span>
  );
};

export const IslamicDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B48327]/35 to-[#B48327]/60 dark:via-[#D4AF37]/30 dark:to-[#D4AF37]/60" />
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#B48327] dark:text-[#D4AF37] shrink-0"
        fill="none"
      >
        <path
          d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          className="fill-[#B48327]/15 dark:fill-[#D4AF37]/20"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B48327]/35 to-[#B48327]/60 dark:via-[#D4AF37]/30 dark:to-[#D4AF37]/60" />
    </div>
  );
};
