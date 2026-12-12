import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SURAH_LIST } from '../data/surahMeta';
import { SurahNumberEmblem } from './OrnamentalMotifs';

interface HomeFeaturedSurahsProps {
  searchQuery: string;
  onClearSearch: () => void;
  onSelectSurah: (surahNumber: number) => void;
  onBrowseAllSurahs: () => void;
}

const FEATURED_SURAH_NUMBERS = [1, 2, 18, 36, 55, 67];

export const HomeFeaturedSurahs: React.FC<HomeFeaturedSurahsProps> = ({
  searchQuery,
  onClearSearch,
  onSelectSurah,
  onBrowseAllSurahs,
}) => {
  const isSearching = searchQuery.trim().length > 0;

  const displayedSurahs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return SURAH_LIST.filter((s) => FEATURED_SURAH_NUMBERS.includes(s.number));
    }
    return SURAH_LIST.filter(
      (surah) =>
        String(surah.number) === q ||
        surah.englishName.toLowerCase().includes(q) ||
        surah.englishMeaning.toLowerCase().includes(q) ||
        surah.malayalamName.toLowerCase().includes(q) ||
        surah.malayalamMeaning.toLowerCase().includes(q) ||
        surah.arabicName.includes(searchQuery.trim())
    ).slice(0, 9);
  }, [searchQuery]);

  return (
    <section
      aria-label={isSearching ? 'Surah Search Results' : 'Featured Surahs'}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
            {isSearching ? `Search Results for “${searchQuery}”` : 'Featured Surahs'}
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            {isSearching
              ? 'തിരയലുമായി പൊരുത്തപ്പെടുന്ന സൂറത്തുകൾ'
              : 'പ്രധാന സൂറത്തുകൾ — 114 സൂറത്തുകളും വായിക്കാൻ All Surahs സന്ദർശിക്കുക'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {isSearching && (
            <button
              type="button"
              onClick={onClearSearch}
              className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900 dark:text-emerald-100"
            >
              Clear Search
            </button>
          )}
          <button
            type="button"
            onClick={onBrowseAllSurahs}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap"
          >
            <span>View All 114 Surahs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {displayedSurahs.length === 0 ? (
        <div className="mt-6 rounded-xl border border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#0B1F17] p-8 text-center">
          <p className="font-malayalam text-base text-emerald-950 dark:text-[#F4F7F5]">
            “{searchQuery}” എന്ന തിരയലിൽ സൂറത്തുകൾ കണ്ടെത്തിയില്ല.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 inline-flex items-center min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedSurahs.map((surah) => (
            <button
              key={surah.number}
              type="button"
              onClick={() => onSelectSurah(surah.number)}
              className="group text-left rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/55 dark:hover:border-[#D4AF37]/55 hover:bg-[#F8FBF9] dark:hover:bg-[#102A20] p-5 flex items-center justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <SurahNumberEmblem number={surah.number} />
                <div className="min-w-0">
                  <h3 className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate group-hover:text-emerald-800 dark:group-hover:text-[#E5C158] transition-colors">
                    {surah.malayalamName}
                  </h3>
                  <p className="text-xs font-medium text-emerald-900/75 dark:text-emerald-200/80 truncate mt-0.5">
                    {surah.englishName} · {surah.englishMeaning}
                  </p>
                  <p className="font-malayalam text-xs text-emerald-900/55 dark:text-emerald-200/55 mt-1 truncate">
                    {surah.revelationMalayalam} <span aria-hidden="true">·</span>{' '}
                    <span className="tabular-nums">{surah.ayahCount}</span> ആയത്തുകൾ
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 pl-2">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic-title text-xl sm:text-[22px] text-emerald-900 dark:text-[#E5C158] leading-snug"
                >
                  {surah.arabicName}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
