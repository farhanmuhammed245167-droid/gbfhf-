import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ASMA_UL_HUSNA } from '../../data/asmaUlHusna';

export const NamesOfAllahSection: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredNames = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASMA_UL_HUSNA;
    return ASMA_UL_HUSNA.filter(
      (n) =>
        String(n.number) === q ||
        n.transliteration.toLowerCase().includes(q) ||
        n.english.toLowerCase().includes(q) ||
        n.malayalam.toLowerCase().includes(q) ||
        n.arabic.includes(query.trim())
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            99 Names of Allah · അല്ലാഹുവിന്റെ 99 നാമങ്ങൾ
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            അസ്മാഉൽ ഹുസ്ന — അല്ലാഹുവിന്റെ സുന്ദര നാമങ്ങളും മലയാളം അർത്ഥങ്ങളും
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-emerald-900/50 dark:text-emerald-200/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by number or meaning..."
            aria-label="Search 99 Names of Allah"
            className="w-full min-h-[42px] pl-10 pr-9 rounded-xl border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-sm text-emerald-950 dark:text-[#F4F7F5] focus:outline-none focus:ring-2 focus:ring-emerald-700 dark:focus:ring-[#D4AF37]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-emerald-900/60 dark:text-emerald-200/60"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNames.map((item) => (
          <article
            key={item.number}
            className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 flex items-start justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold tabular-nums text-[#9A6F1E] dark:text-[#E5C158]">
                {String(item.number).padStart(2, '0')}
              </p>
              <h3 className="mt-1 text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                {item.transliteration}
              </h3>
              <p className="font-malayalam mt-1 text-sm font-medium text-emerald-800 dark:text-emerald-300">
                {item.malayalam}
              </p>
              <p className="mt-1 text-xs text-emerald-900/65 dark:text-emerald-200/65">
                {item.english}
              </p>
            </div>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-title text-2xl sm:text-3xl text-emerald-900 dark:text-[#E5C158] shrink-0 leading-normal"
            >
              {item.arabic}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
