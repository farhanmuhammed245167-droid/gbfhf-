import React, { useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ContinueReadingState } from '../hooks/useQuranStore';
import { SurahNumberEmblem } from './OrnamentalMotifs';

interface HomeShowcaseHeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  continueReading: ContinueReadingState | null;
  onOpenSurah: (surahNumber: number, ayahNumber?: number) => void;
  onBrowseAllSurahs: () => void;
  onBrowseHadith: () => void;
}

const FEATURED_SURAHS = [
  { number: 1, titleEn: 'Al-Faatiha', titleMl: 'അൽ-ഫാതിഹ' },
  { number: 18, titleEn: 'Al-Kahf', titleMl: 'അൽ-കഹ്ഫ്' },
  { number: 36, titleEn: 'Yaseen', titleMl: 'യാസീൻ' },
  { number: 55, titleEn: 'Ar-Rahmaan', titleMl: 'അർ-റഹ്മാൻ' },
  { number: 67, titleEn: 'Al-Mulk', titleMl: 'അൽ-മുൽക്' },
];

export const HomeShowcaseHero: React.FC<HomeShowcaseHeroProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  continueReading,
  onOpenSurah,
  onBrowseAllSurahs,
  onBrowseHadith,
}) => {
  const [backdropErr, setBackdropErr] = useState(false);
  const [medallionErr, setMedallionErr] = useState(false);

  return (
    <section
      aria-label="NOOR SPACE Home"
      className="relative overflow-hidden border-b border-emerald-950/10 dark:border-emerald-200/10 bg-gradient-to-br from-[#D5EBE5] via-[#F2F5E8] to-[#F5E7C3] dark:from-[#06150F] dark:via-[#081F17] dark:to-[#04110C]"
    >
      {/* Serene painterly teal & warm cream wash backdrop */}
      {!backdropErr && (
        <img
          src="/src/assets/images/home_watercolor_backdrop_1797071562348.jpg"
          alt="Soft teal and warm cream watercolor manuscript backdrop"
          referrerPolicy="no-referrer"
          onError={() => setBackdropErr(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80 dark:opacity-15 pointer-events-none select-none"
        />
      )}
      <div
        className="absolute inset-0 islamic-lattice-pattern opacity-35 dark:opacity-45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAFBF9]/85 dark:from-[#06130E] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (7 cols): Primary NOOR SPACE Editorial Hero */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-2xl sm:text-3xl text-emerald-900 dark:text-[#E5C158] leading-relaxed"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#265D66] dark:text-[#E5C158]">
                Holy Quran &amp; Authentic Hadith Library
              </p>

              <h1 className="font-display mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-emerald-950 dark:text-[#F4F7F5] leading-[1.08] text-balance">
                NOOR SPACE
              </h1>

              <p className="mt-4 text-base sm:text-lg text-emerald-950/80 dark:text-emerald-100/85 max-w-xl leading-relaxed">
                Read, reflect, and understand the Noble Quran and authentic Hadith collections in
                original Arabic alongside verified Malayalam translations and audio recitation.
              </p>
            </div>

            {/* Search + Single Primary Action + Secondary Link */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearchSubmit();
              }}
              className="flex flex-col sm:flex-row items-stretch gap-3 max-w-xl"
            >
              <div className="relative flex-1 flex items-center">
                <label htmlFor="home-surah-search" className="sr-only">
                  Search Surahs by name or number
                </label>
                <Search
                  className="w-4 h-4 text-emerald-900/55 dark:text-emerald-200/55 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="home-surah-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Surah by name or number (1–114)..."
                  className="w-full min-h-[48px] pl-10 pr-9 rounded-xl bg-white/95 dark:bg-[#0B1F17]/95 text-sm sm:text-base text-emerald-950 dark:text-[#F4F7F5] placeholder:text-emerald-900/50 dark:placeholder:text-emerald-200/50 border border-emerald-950/15 dark:border-[#D4AF37]/30 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#265D66] dark:focus:ring-[#E5C158]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear Surah search"
                    className="absolute right-2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-emerald-900/60 dark:text-emerald-200/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onBrowseAllSurahs}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold bg-[#1E564F] hover:bg-[#16423D] text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>All 114 Surahs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Quick Surah Shortcuts + Hadith Library link */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {FEATURED_SURAHS.map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => onOpenSurah(s.number)}
                  className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium bg-white/85 dark:bg-[#0B1F17]/85 border border-emerald-950/10 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:border-[#B48327]/60 dark:hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap"
                >
                  {s.number}. {s.titleEn}
                </button>
              ))}
              <button
                type="button"
                onClick={onBrowseHadith}
                className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold text-[#1E564F] dark:text-[#E5C158] hover:underline whitespace-nowrap"
              >
                Open Hadith Library →
              </button>
            </div>
          </div>

          {/* Right Column (5 cols): Calm Illuminated Shamsa Medallion & Continue Reading */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/95 dark:bg-[#0B1F17]/95 border border-emerald-950/10 dark:border-[#D4AF37]/25 shadow-sm p-5 sm:p-6 space-y-5">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#E5EEE7] dark:bg-[#102920] border border-emerald-950/8 dark:border-[#D4AF37]/20 flex items-center justify-center">
                {!medallionErr ? (
                  <img
                    src="/src/assets/images/shamsa_emerald_medallion_1797071561819.jpg"
                    alt="Illuminated emerald and gold Islamic Shamsa rosette medallion"
                    referrerPolicy="no-referrer"
                    onError={() => setMedallionErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <SurahNumberEmblem number={1} className="w-24 h-24" />
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-1 border-t border-emerald-950/10 dark:border-emerald-200/10">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-900/8 dark:bg-[#133829] flex items-center justify-center shrink-0">
                    <BookOpen
                      className="w-4 h-4 text-emerald-800 dark:text-[#E5C158]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6F1E] dark:text-[#E5C158]">
                      {continueReading ? 'Continue Reading' : 'Start Reading'}
                    </p>
                    <p className="font-malayalam text-sm font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate">
                      {continueReading
                        ? `${continueReading.surahNumber}. ${continueReading.surahNameMl} · Ayah ${continueReading.ayahNumber}`
                        : '1. അൽ-ഫാതിഹ (Al-Faatiha)'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    continueReading
                      ? onOpenSurah(continueReading.surahNumber, continueReading.ayahNumber)
                      : onOpenSurah(1, 1)
                  }
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold bg-[#1E564F] hover:bg-[#16423D] text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{continueReading ? 'Resume' : 'Read'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
