import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { SURAH_LIST, SurahMeta } from '../data/surahMeta';
import { SurahNumberEmblem } from './OrnamentalMotifs';

interface SurahDirectoryProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onSelectSurah: (surahNumber: number) => void;
  onBackHome: () => void;
}

type RevelationFilter = 'all' | 'Meccan' | 'Medinan';

export const SurahDirectory: React.FC<SurahDirectoryProps> = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  onSelectSurah,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<RevelationFilter>('all');

  const filteredSurahs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SURAH_LIST.filter((surah) => {
      if (filter !== 'all' && surah.revelationType !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        String(surah.number) === q ||
        surah.englishName.toLowerCase().includes(q) ||
        surah.englishMeaning.toLowerCase().includes(q) ||
        surah.malayalamName.toLowerCase().includes(q) ||
        surah.malayalamMeaning.toLowerCase().includes(q) ||
        surah.arabicName.includes(searchQuery.trim())
      );
    });
  }, [searchQuery, filter]);

  return (
    <main
      id="surah-directory"
      aria-label="All 114 Surahs"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="mb-5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-200/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Directory Header, Search & Interactive Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
            All 114 Surahs of the Holy Quran
          </h1>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            അദ്ധ്യായങ്ങൾ — പൂർണ്ണമായ 114 സൂറത്തുകൾ അറബിയിലും മലയാളം പരിഭാഷയിലും
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-emerald-900/50 dark:text-emerald-200/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Surah name or 1–114..."
              aria-label="Search Surahs"
              className="w-full min-h-[42px] pl-10 pr-9 rounded-xl border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-sm text-emerald-950 dark:text-[#F4F7F5] focus:outline-none focus:ring-2 focus:ring-emerald-700 dark:focus:ring-[#D4AF37]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-emerald-900/60 dark:text-emerald-200/60"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter Surahs by revelation period"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-emerald-950/[0.05] dark:bg-[#0D251C] border border-emerald-950/10 dark:border-emerald-200/10 self-start sm:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All 114' },
                { id: 'Meccan', label: 'Meccan (86)' },
                { id: 'Medinan', label: 'Medinan (28)' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                      : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredSurahs.length === 0 ? (
        <div className="my-12 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#0B1F17] p-10 text-center">
          <p className="font-malayalam text-lg font-medium text-emerald-950 dark:text-[#F4F7F5]">
            “{searchQuery}” എന്ന തിരയലിൽ സൂറത്തുകളൊന്നും കണ്ടെത്തിയില്ല.
          </p>
          <p className="mt-2 text-sm text-emerald-900/65 dark:text-emerald-200/65">
            No Surahs matched your search. Try searching by Surah number (1–114), English name, or Malayalam title.
          </p>
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              setFilter('all');
            }}
            className="mt-5 inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors"
          >
            Show All 114 Surahs
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurahs.map((surah: SurahMeta) => (
            <button
              key={surah.number}
              type="button"
              onClick={() => onSelectSurah(surah.number)}
              className="group text-left rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/55 dark:hover:border-[#D4AF37]/55 hover:bg-[#F8FBF9] dark:hover:bg-[#102A20] p-5 flex items-center justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <SurahNumberEmblem number={surah.number} />

                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <h3 className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate group-hover:text-emerald-800 dark:group-hover:text-[#E5C158] transition-colors">
                      {surah.malayalamName}
                    </h3>
                  </div>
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
    </main>
  );
};
