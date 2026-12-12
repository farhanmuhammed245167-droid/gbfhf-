import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward, Volume2, X, Loader2 } from 'lucide-react';
import { RECITER_OPTIONS, SurahDetailData } from '../services/quranApi';
import { getSurahMeta } from '../data/surahMeta';

interface AudioPlayerBarProps {
  surahData: SurahDetailData;
  currentAyahNumber: number;
  isPlaying: boolean;
  onSetIsPlaying: (playing: boolean) => void;
  onChangeAyah: (ayahNumber: number) => void;
  onClose: () => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  surahData,
  currentAyahNumber,
  isPlaying,
  onSetIsPlaying,
  onChangeAyah,
  onClose,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);

  const currentAyah = surahData.ayahs.find((a) => a.numberInSurah === currentAyahNumber);
  const surahMeta = getSurahMeta(surahData.surahNumber);
  const reciter = RECITER_OPTIONS.find((r) => r.id === surahData.reciterId);

  useEffect(() => {
    setUsedFallback(false);
    setAudioError(false);
  }, [surahData.surahNumber, currentAyahNumber, surahData.reciterId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentAyah) return;

    const src = usedFallback && currentAyah.audioSecondary[0]
      ? currentAyah.audioSecondary[0]
      : currentAyah.audioUrl;

    if (audio.src !== src) {
      audio.src = src;
      audio.load();
    }

    if (isPlaying) {
      setIsBuffering(true);
      audio
        .play()
        .then(() => setIsBuffering(false))
        .catch(() => {
          setIsBuffering(false);
        });
    } else {
      audio.pause();
    }
  }, [currentAyah, isPlaying, usedFallback]);

  const handleEnded = () => {
    if (autoAdvance && currentAyahNumber < surahData.numberOfAyahs) {
      const nextNum = currentAyahNumber + 1;
      onChangeAyah(nextNum);
      const nextEl = document.getElementById(`ayah-${nextNum}`);
      if (nextEl) {
        nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      onSetIsPlaying(false);
    }
  };

  const handleError = () => {
    if (!usedFallback && currentAyah?.audioSecondary?.[0]) {
      setUsedFallback(true);
    } else {
      setAudioError(true);
      setIsBuffering(false);
      onSetIsPlaying(false);
    }
  };

  if (!currentAyah) return null;

  return (
    <aside
      aria-label="Quran Audio Recitation Player"
      className="fixed bottom-0 inset-x-0 z-50 border-t border-emerald-950/15 dark:border-[#D4AF37]/30 bg-white/95 dark:bg-[#071912]/95 backdrop-blur-md shadow-2xl"
    >
      <audio
        ref={audioRef}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => setIsBuffering(false)}
        onEnded={handleEnded}
        onError={handleError}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Track Info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-emerald-900/10 dark:bg-[#133829] flex items-center justify-center shrink-0">
            <Volume2 className="w-4 h-4 text-emerald-800 dark:text-[#E5C158]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-malayalam text-xs sm:text-sm font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate">
              {surahMeta?.malayalamName ?? surahData.englishName} · Ayah{' '}
              <span className="tabular-nums">
                {currentAyahNumber}/{surahData.numberOfAyahs}
              </span>
            </p>
            <p className="text-[11px] sm:text-xs text-emerald-900/65 dark:text-emerald-200/70 truncate">
              {audioError ? 'Audio stream unavailable' : reciter?.name ?? 'Quran Recitation'}
            </p>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            disabled={currentAyahNumber <= 1}
            onClick={() => onChangeAyah(currentAyahNumber - 1)}
            aria-label="Previous Ayah"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/8 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSetIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors"
          >
            {isBuffering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            disabled={currentAyahNumber >= surahData.numberOfAyahs}
            onClick={() => onChangeAyah(currentAyahNumber + 1)}
            aria-label="Next Ayah"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/8 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Auto-advance & Close */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoAdvance((v) => !v)}
            className={`hidden sm:inline-flex items-center min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
              autoAdvance
                ? 'border-emerald-800/30 dark:border-[#D4AF37]/40 bg-emerald-900/10 dark:bg-[#D4AF37]/15 text-emerald-900 dark:text-[#E5C158]'
                : 'border-emerald-950/10 dark:border-emerald-200/15 text-emerald-900/60 dark:text-emerald-200/60'
            }`}
          >
            Auto-Next: {autoAdvance ? 'On' : 'Off'}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio player"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/8 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
