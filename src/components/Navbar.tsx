import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

export type ActiveView = 'home' | 'surahs' | 'surah' | 'hadith' | 'tools' | 'bookmarks' | 'about';

interface NavbarProps {
  activeView: ActiveView;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateHome: () => void;
  onNavigateSurahs: () => void;
  onNavigateHadith: () => void;
  onNavigateTools: () => void;
  onNavigateBookmarks: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  theme,
  onToggleTheme,
  onNavigateHome,
  onNavigateSurahs,
  onNavigateHadith,
  onNavigateTools,
  onNavigateBookmarks,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-950/10 dark:border-emerald-200/10 bg-[#FAFBF9]/95 dark:bg-[#06130E]/95 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(onNavigateHome);
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-emerald-950 dark:text-[#F4F7F5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37] rounded-sm"
        >
          NOOR SPACE
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-emerald-900/75 dark:text-emerald-100/75"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateHome);
            }}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activeView === 'home'
                ? 'border-emerald-800 dark:border-[#D4AF37] text-emerald-950 dark:text-white'
                : 'border-transparent hover:text-emerald-950 dark:hover:text-white hover:border-emerald-700/40 dark:hover:border-[#D4AF37]/40'
            }`}
          >
            Home
          </a>
          <a
            href="/surahs"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateSurahs);
            }}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activeView === 'surahs' || activeView === 'surah'
                ? 'border-emerald-800 dark:border-[#D4AF37] text-emerald-950 dark:text-white'
                : 'border-transparent hover:text-emerald-950 dark:hover:text-white hover:border-emerald-700/40 dark:hover:border-[#D4AF37]/40'
            }`}
          >
            Quran
          </a>
          <a
            href="/hadith"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateHadith);
            }}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activeView === 'hadith'
                ? 'border-emerald-800 dark:border-[#D4AF37] text-emerald-950 dark:text-white'
                : 'border-transparent hover:text-emerald-950 dark:hover:text-white hover:border-emerald-700/40 dark:hover:border-[#D4AF37]/40'
            }`}
          >
            Hadith
          </a>
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateTools);
            }}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activeView === 'tools'
                ? 'border-emerald-800 dark:border-[#D4AF37] text-emerald-950 dark:text-white'
                : 'border-transparent hover:text-emerald-950 dark:hover:text-white hover:border-emerald-700/40 dark:hover:border-[#D4AF37]/40'
            }`}
          >
            Explore
          </a>
          <a
            href="/bookmarks"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateBookmarks);
            }}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activeView === 'bookmarks'
                ? 'border-emerald-800 dark:border-[#D4AF37] text-emerald-950 dark:text-white'
                : 'border-transparent hover:text-emerald-950 dark:hover:text-white hover:border-emerald-700/40 dark:hover:border-[#D4AF37]/40'
            }`}
          >
            Bookmarks
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-emerald-900 hover:bg-emerald-950 text-white dark:bg-[#133829] dark:hover:bg-[#194734] dark:text-[#F4F7F5] border border-transparent dark:border-[#D4AF37]/30 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-100/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-emerald-950/10 dark:border-emerald-200/10 bg-[#FAFBF9] dark:bg-[#081A13] px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateHome)}
            className="w-full text-left min-h-[44px] px-3 rounded-lg text-sm font-medium text-emerald-950 dark:text-emerald-50 hover:bg-emerald-900/5 dark:hover:bg-emerald-200/10 transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateSurahs)}
            className="w-full text-left min-h-[44px] px-3 rounded-lg text-sm font-medium text-emerald-950 dark:text-emerald-50 hover:bg-emerald-900/5 dark:hover:bg-emerald-200/10 transition-colors"
          >
            Quran (114 Surahs)
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateHadith)}
            className="w-full text-left min-h-[44px] px-3 rounded-lg text-sm font-medium text-emerald-950 dark:text-emerald-50 hover:bg-emerald-900/5 dark:hover:bg-emerald-200/10 transition-colors"
          >
            Hadith Library
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateTools)}
            className="w-full text-left min-h-[44px] px-3 rounded-lg text-sm font-medium text-emerald-950 dark:text-emerald-50 hover:bg-emerald-900/5 dark:hover:bg-emerald-200/10 transition-colors"
          >
            Explore Tools
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateBookmarks)}
            className="w-full text-left min-h-[44px] px-3 rounded-lg text-sm font-medium text-emerald-950 dark:text-emerald-50 hover:bg-emerald-900/5 dark:hover:bg-emerald-200/10 transition-colors"
          >
            Bookmarks
          </button>
        </nav>
      )}
    </header>
  );
};
