import React, { useState } from 'react';
import { Check, Loader2, Pause, Play, Volume2 } from 'lucide-react';
import {
  MalayalamEditionId,
  RECITER_OPTIONS,
  ReciterId,
  ReciterInfo,
  SurahDetailData,
  fetchSurahDetail,
} from '../services/quranApi';

interface QarisShowcaseProps {
  selectedReciterId: ReciterId;
  translationId: MalayalamEditionId;
  activeAudioSurah: number | null;
  activeAudioReciterId: ReciterId | null;
  isAudioPlaying: boolean;
  onSelectReciter: (reciterId: ReciterId) => void;
  onPlaySample: (surahData: SurahDetailData, ayahNumber: number) => void;
  onTogglePlayPause: () => void;
}

export const QarisShowcase: React.FC<QarisShowcaseProps> = ({
  selectedReciterId,
  translationId,
  activeAudioSurah,
  activeAudioReciterId,
  isAudioPlaying,
  onSelectReciter,
  onPlaySample,
  onTogglePlayPause,
}) => {
  const [loadingReciterId, setLoadingReciterId] = useState<ReciterId | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);

  const handleListenSample = async (reciter: ReciterInfo) => {
    setSampleError(null);

    if (activeAudioSurah === 1 && activeAudioReciterId === reciter.id) {
      onTogglePlayPause();
      return;
    }

    onSelectReciter(reciter.id);
    setLoadingReciterId(reciter.id);
    try {
      const surah1 = await fetchSurahDetail(1, translationId, reciter.id);
      onPlaySample(surah1, 1);
    } catch {
      setSampleError(`Unable to stream ${reciter.name} right now. Please try again.`);
    } finally {
      setLoadingReciterId(null);
    }
  };

  return (
    <section
      id="qaris"
      aria-label="Master Quran Reciters"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
            ഖാരിഉകൾ · Master Quran Reciters
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            പ്രശസ്ത ഖാരിഉകളുടെ പാരായണം തിരഞ്ഞെടുത്ത് ശ്രവിക്കാം (Al-Husary, Al-Dosari, As-Sudais, Mishary Alafasy &amp; Abdul Basit)
          </p>
        </div>

        <p className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/70 shrink-0">
          Active Qari:{' '}
          <span className="font-semibold text-emerald-900 dark:text-[#E5C158]">
            {RECITER_OPTIONS.find((r) => r.id === selectedReciterId)?.name}
          </span>
        </p>
      </div>

      {sampleError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-900/20 dark:border-red-400/25 bg-red-50/70 dark:bg-red-950/30 px-4 py-3 text-xs sm:text-sm text-red-800 dark:text-red-300"
        >
          {sampleError}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {RECITER_OPTIONS.map((reciter) => {
          const isSelected = selectedReciterId === reciter.id;
          const isLoading = loadingReciterId === reciter.id;
          const isActiveAudio = activeAudioSurah === 1 && activeAudioReciterId === reciter.id;
          const isPlayingThis = isActiveAudio && isAudioPlaying;

          return (
            <article
              key={reciter.id}
              className={`rounded-xl border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-150 ${
                isSelected
                  ? 'border-emerald-700/60 dark:border-[#D4AF37]/60 bg-[#F4FAF6] dark:bg-[#0E261D]'
                  : 'border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic-title text-xl sm:text-2xl text-emerald-900 dark:text-[#E5C158] leading-snug"
                  >
                    {reciter.arabicName}
                  </p>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-[#E5C158] shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Selected</span>
                    </span>
                  )}
                </div>

                <h3 className="font-malayalam mt-3 text-base sm:text-lg font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                  {reciter.malayalamName}
                </h3>
                <p className="text-sm font-medium text-emerald-900/80 dark:text-emerald-200/85">
                  {reciter.name}
                </p>

                <p className="mt-2 text-xs text-emerald-900/60 dark:text-emerald-200/65">
                  {reciter.origin} <span aria-hidden="true">·</span> {reciter.styleDescription}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-emerald-950/8 dark:border-emerald-200/8">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleListenSample(reciter)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    isPlayingThis
                      ? 'bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]'
                      : 'bg-emerald-900/8 hover:bg-emerald-900/15 text-emerald-950 dark:bg-[#133829] dark:hover:bg-[#194734] dark:text-[#F4F7F5]'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      <span>Loading...</span>
                    </>
                  ) : isPlayingThis ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Pause Sample</span>
                    </>
                  ) : (
                    <>
                      {isActiveAudio ? (
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      )}
                      <span>Listen (Al-Faatiha)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectReciter(reciter.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-emerald-800/35 dark:border-[#D4AF37]/45 text-emerald-900 dark:text-[#E5C158] bg-white dark:bg-[#0B1F17]'
                      : 'border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900/80 dark:text-emerald-100/80 hover:border-emerald-800/40 dark:hover:border-[#D4AF37]/40'
                  }`}
                >
                  {isSelected ? 'Default Qari' : 'Set Default'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
