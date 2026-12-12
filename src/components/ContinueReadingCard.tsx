import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ContinueReadingState } from '../hooks/useQuranStore';

interface ContinueReadingCardProps {
  continueReading: ContinueReadingState | null;
  onOpenSurah: (surahNumber: number, ayahNumber?: number) => void;
}

const FEATURED_SURAHS = [
  { number: 1, label: 'Al-Faatiha', ml: 'അൽ-ഫാതിഹ' },
  { number: 18, label: 'Al-Kahf', ml: 'അൽ-കഹ്ഫ്' },
  { number: 36, label: 'Yaseen', ml: 'യാസീൻ' },
  { number: 55, label: 'Ar-Rahmaan', ml: 'അർ-റഹ്മാൻ' },
  { number: 67, label: 'Al-Mulk', ml: 'അൽ-മുൽക്' },
];

export const ContinueReadingCard: React.FC<ContinueReadingCardProps> = ({
  continueReading,
  onOpenSurah,
}) => {
  const progressPercent = continueReading
    ? Math.min(100, Math.round((continueReading.ayahNumber / continueReading.totalAyahs) * 100))
    : 0;

  return (
    <section
      aria-label="Continue Reading and Quick Access"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2"
    >
      <div className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-900/8 dark:bg-[#133829] border border-emerald-900/10 dark:border-[#D4AF37]/25 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-emerald-800 dark:text-[#E5C158]" aria-hidden="true" />
          </div>

          {continueReading ? (
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide uppercase text-[#9A6F1E] dark:text-[#E5C158]">
                Continue Reading
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-malayalam text-lg sm:text-xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                  {continueReading.surahNumber}. {continueReading.surahNameMl}
                </h2>
                <span className="text-sm text-emerald-900/65 dark:text-emerald-200/70">
                  {continueReading.surahNameEn} · Ayah {continueReading.ayahNumber} of{' '}
                  {continueReading.totalAyahs}
                </span>
              </div>
              <div className="mt-2.5 w-full max-w-xs h-1.5 rounded-full bg-emerald-950/10 dark:bg-emerald-200/10 overflow-hidden">
                <div
                  className={`h-full bg-emerald-700 dark:bg-[#D4AF37] rounded-full transition-all duration-300 ${
                    progressPercent >= 95
                      ? 'w-full'
                      : progressPercent >= 80
                        ? 'w-5/6'
                        : progressPercent >= 65
                          ? 'w-2/3'
                          : progressPercent >= 50
                            ? 'w-1/2'
                            : progressPercent >= 30
                              ? 'w-1/3'
                              : progressPercent >= 15
                                ? 'w-1/5'
                                : 'w-1/12'
                  }`}
                />
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs font-medium tracking-wide uppercase text-[#9A6F1E] dark:text-[#E5C158]">
                Begin Reading
              </p>
              <h2 className="mt-1 font-malayalam text-lg sm:text-xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                അൽ-ഫാതിഹ മുതൽ ആരംഭിക്കാം
              </h2>
              <p className="text-sm text-emerald-900/65 dark:text-emerald-200/70">
                Your last read Surah and Ayah will be saved automatically on this device.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
          {/* Quick access segmented buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FEATURED_SURAHS.map((item) => (
              <button
                key={item.number}
                type="button"
                onClick={() => onOpenSurah(item.number)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/10 dark:border-emerald-200/15 bg-[#F4F7F5] dark:bg-[#102A20] text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/60 dark:hover:border-[#D4AF37]/60 hover:text-emerald-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              continueReading
                ? onOpenSurah(continueReading.surahNumber, continueReading.ayahNumber)
                : onOpenSurah(1, 1)
            }
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
          >
            <span>{continueReading ? 'Resume Surah' : 'Read Al-Faatiha'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
