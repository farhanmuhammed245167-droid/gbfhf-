import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DAILY_DUAS, DuaItem } from '../../data/islamicContent';

type DuaCategoryFilter = 'All' | DuaItem['category'];

export const DailyDuaSection: React.FC = () => {
  const [category, setCategory] = useState<DuaCategoryFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const duaOfTheDay = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return DAILY_DUAS[dayOfYear % DAILY_DUAS.length];
  }, []);

  const filteredDuas = useMemo(() => {
    if (category === 'All') return DAILY_DUAS;
    return DAILY_DUAS.filter((d) => d.category === category);
  }, [category]);

  const handleCopy = async (dua: DuaItem) => {
    const text = `${dua.arabic}\n\n${dua.transliteration}\n\n${dua.malayalam}\n\n— ${dua.reference}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(dua.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-8">
      {/* Dua of the Day Spotlight */}
      <article className="rounded-2xl bg-gradient-to-br from-[#03261A] via-[#063A29] to-[#041D15] text-white p-6 sm:p-8 border border-[#D4AF37]/30">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            Dua of the Day · ഇന്നത്തെ ദുആ
          </p>
          <span className="text-xs text-emerald-100/75">{duaOfTheDay.reference}</span>
        </div>

        <h2 className="font-malayalam text-lg sm:text-xl font-semibold text-white">
          {duaOfTheDay.titleMl}
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100/75 mt-0.5">{duaOfTheDay.titleEn}</p>

        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-right text-2xl sm:text-3xl leading-[2.2] text-[#F4D984] mt-6"
        >
          {duaOfTheDay.arabic}
        </p>

        <p className="mt-4 text-xs sm:text-sm italic text-emerald-100/80">
          {duaOfTheDay.transliteration}
        </p>

        <p className="font-malayalam mt-3 text-sm sm:text-base leading-relaxed text-white/95">
          {duaOfTheDay.malayalam}
        </p>
      </article>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
          Authentic Duas Collection
        </h3>

        <div
          role="tablist"
          aria-label="Filter Duas by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-emerald-950/[0.05] dark:bg-[#0D251C] border border-emerald-950/10 dark:border-emerald-200/10"
        >
          {(['All', 'Quranic', 'Daily', 'Protection', 'Ramadan'] as const).map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                  : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dua List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDuas.map((dua) => (
          <article
            key={dua.id}
            className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                    {dua.titleMl}
                  </h4>
                  <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-0.5">
                    {dua.titleEn} <span aria-hidden="true">·</span> {dua.reference}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(dua)}
                  aria-label={`Copy ${dua.titleEn}`}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-emerald-900/65 dark:text-emerald-200/65 hover:bg-emerald-950/5 dark:hover:bg-white/10 transition-colors shrink-0"
                >
                  {copiedId === dua.id ? (
                    <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-right text-xl sm:text-2xl leading-[2.2] text-emerald-950 dark:text-[#E5C158] mt-5"
              >
                {dua.arabic}
              </p>

              <p className="mt-3 text-xs italic text-emerald-900/65 dark:text-emerald-200/65">
                {dua.transliteration}
              </p>
            </div>

            <p className="font-malayalam text-sm leading-relaxed text-emerald-950/85 dark:text-emerald-100/85 pt-3 border-t border-emerald-950/8 dark:border-emerald-200/8">
              {dua.malayalam}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
