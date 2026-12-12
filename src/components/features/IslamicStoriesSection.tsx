import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROPHET_STORIES } from '../../data/islamicContent';

interface IslamicStoriesSectionProps {
  onOpenSurah: (surahNumber: number) => void;
}

export const IslamicStoriesSection: React.FC<IslamicStoriesSectionProps> = ({ onOpenSurah }) => {
  const [selectedId, setSelectedId] = useState(PROPHET_STORIES[0].id);
  const activeStory = PROPHET_STORIES.find((s) => s.id === selectedId) ?? PROPHET_STORIES[0];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
          Islamic Stories · പ്രവാചകന്മാരുടെ ചരിത്രങ്ങൾ
        </h2>
        <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
          വിശുദ്ധ ഖുർആനിൽ പരാമർശിക്കപ്പെട്ട പ്രവാചകന്മാരുടെ ജീവിതവും പാഠങ്ങളും
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Story Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {PROPHET_STORIES.map((story) => {
            const active = story.id === activeStory.id;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => setSelectedId(story.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors ${
                  active
                    ? 'border-emerald-700/60 dark:border-[#D4AF37]/60 bg-[#F4FAF6] dark:bg-[#0E261D]'
                    : 'border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/45'
                }`}
              >
                <p className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                  {story.nameMl}
                </p>
                <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-0.5">
                  {story.nameEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Story Reader */}
        <article className="lg:col-span-8 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-950/10 dark:border-emerald-200/10">
            <div>
              <p className="text-xs font-medium text-[#9A6F1E] dark:text-[#E5C158]">
                {activeStory.nameEn}
              </p>
              <h3 className="font-malayalam mt-1 text-xl sm:text-2xl font-bold text-emerald-950 dark:text-[#F4F7F5]">
                {activeStory.nameMl} — {activeStory.titleMl}
              </h3>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-title text-2xl sm:text-3xl text-emerald-900 dark:text-[#E5C158] shrink-0"
            >
              {activeStory.arabicName}
            </p>
          </div>

          <p className="font-malayalam text-base leading-[1.9] text-emerald-950/85 dark:text-emerald-100/85">
            {activeStory.summaryMl}
          </p>

          <div className="rounded-xl bg-[#F7FAF8] dark:bg-[#0E261D] border border-emerald-950/8 dark:border-emerald-200/10 p-5 space-y-2.5">
            <h4 className="font-malayalam text-sm font-semibold text-emerald-950 dark:text-[#E5C158]">
              പ്രധാന പാഠങ്ങൾ (Key Lessons)
            </h4>
            <ul className="font-malayalam space-y-2 text-sm text-emerald-950/80 dark:text-emerald-100/80 list-disc pl-5">
              {activeStory.lessonsMl.map((lesson, idx) => (
                <li key={idx}>{lesson}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65">
              Quranic Reference: {activeStory.surahRefLabel}
            </p>

            <button
              type="button"
              onClick={() => onOpenSurah(activeStory.surahNumber)}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap"
            >
              <span>Read Related Surah</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
