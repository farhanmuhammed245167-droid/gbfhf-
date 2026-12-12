import React, { useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { IslamicDivider } from './OrnamentalMotifs';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onBrowseAllSurahs: () => void;
  onBrowseHadith: () => void;
  onSearchSubmit: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  onBrowseAllSurahs,
  onBrowseHadith,
  onSearchSubmit,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-emerald-950/10 dark:border-emerald-200/10 bg-[#03261A] text-white">
      {/* Fallback architectural gradient + lattice pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#022419] via-[#063A29] to-[#041B13]" />
      <div className="absolute inset-0 islamic-lattice-pattern opacity-40" />

      {/* Generated Mashrabiya Architectural Backdrop */}
      {!imageError && (
        <img
          src="/src/assets/images/islamic_emerald_arch_hero_1797069063997.jpg"
          alt="Emerald and gold Islamic geometric lattice arch illuminated by morning light"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 mix-blend-luminosity sm:mix-blend-normal sm:opacity-40"
        />
      )}

      {/* Measured contrast scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#021E14]/85 via-[#03291C]/80 to-[#031A12]/95"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 text-center">
        <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#E5C158] mb-3">
          NOORSPACE · Quran &amp; Hadith Library
        </p>

        {/* Sacred Bismillah Calligraphy */}
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-2xl sm:text-3xl lg:text-4xl text-[#F2D57E] tracking-wide leading-relaxed mb-5"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <IslamicDivider className="max-w-xs mx-auto mb-6" />

        <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-white tracking-tight leading-tight text-balance">
          The Holy Quran
        </h1>

        <p className="mt-4 text-base sm:text-xl text-emerald-100/90 max-w-xl mx-auto leading-relaxed">
          Read, reflect, and understand the Noble Quran and authentic Hadith collections.
        </p>

        {/* Search Surah Form + Primary CTAs */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row items-stretch gap-3"
        >
          <div className="relative flex-1 flex items-center">
            <label htmlFor="home-surah-search-input" className="sr-only">
              Search Surahs by name or number
            </label>
            <Search
              className="w-5 h-5 text-emerald-800/65 dark:text-emerald-200/75 absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home-surah-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Surah by name or number (1–114)..."
              className="w-full min-h-[48px] pl-12 pr-10 py-3 rounded-xl bg-white/95 dark:bg-[#0B231A]/95 text-emerald-950 dark:text-[#F4F7F5] placeholder:text-emerald-900/55 dark:placeholder:text-emerald-200/50 border border-[#D4AF37]/35 shadow-lg shadow-black/20 focus:outline-none focus:ring-2 focus:ring-[#E5C158] text-sm sm:text-base transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear Surah search"
                className="absolute right-2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-emerald-900/60 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onBrowseAllSurahs}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#031B12] shadow-lg shadow-black/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>All 114 Surahs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onBrowseHadith}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold bg-white/12 hover:bg-white/20 text-white border border-white/25 shadow-lg shadow-black/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BookOpen className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
            <span>Hadith Library</span>
          </button>
        </form>

        {/* Clean unboxed summary metadata */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-emerald-100/80 font-ui">
          <span>114 Surahs</span>
          <span aria-hidden="true" className="text-[#D4AF37]">·</span>
          <span>12 Classical Hadith Books</span>
          <span aria-hidden="true" className="text-[#D4AF37]">·</span>
          <span>Arabic, Malayalam &amp; English</span>
          <span aria-hidden="true" className="text-[#D4AF37]">·</span>
          <span>5 Master Qaris</span>
        </div>
      </div>
    </section>
  );
};
