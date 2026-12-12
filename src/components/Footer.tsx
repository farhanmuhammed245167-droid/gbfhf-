import React from 'react';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateSurahs: () => void;
  onNavigateHadith: () => void;
  onNavigateTools: () => void;
  onNavigateBookmarks: () => void;
  onNavigateAbout: () => void;
  hasActiveAudio: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateSurahs,
  onNavigateHadith,
  onNavigateTools,
  onNavigateBookmarks,
  onNavigateAbout,
  hasActiveAudio,
}) => {
  return (
    <footer
      className={`border-t border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#05100C] transition-colors ${
        hasActiveAudio ? 'pb-20' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p className="font-medium text-emerald-950 dark:text-[#F4F7F5]">
          NOORSPACE | Quran &amp; Hadith Library
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm text-emerald-900/70 dark:text-emerald-200/70">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={onNavigateSurahs}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Quran (114 Surahs)
          </button>
          <button
            type="button"
            onClick={onNavigateHadith}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Hadith Library
          </button>
          <button
            type="button"
            onClick={onNavigateTools}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Islamic Tools
          </button>
          <button
            type="button"
            onClick={onNavigateBookmarks}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Bookmarks
          </button>
          <button
            type="button"
            onClick={onNavigateAbout}
            className="hover:text-emerald-950 dark:hover:text-white transition-colors"
          >
            Sources &amp; Attribution
          </button>
        </div>
      </div>
    </footer>
  );
};
