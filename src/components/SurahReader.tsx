import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Volume2,
  BookOpenCheck,
} from 'lucide-react';
import { getSurahMeta } from '../data/surahMeta';
import {
  AyahData,
  MALAYALAM_EDITIONS,
  MalayalamEditionId,
  RECITER_OPTIONS,
  ReciterId,
  SurahDetailData,
  fetchSurahDetail,
} from '../services/quranApi';
import { BookmarkItem, ContinueReadingState } from '../hooks/useQuranStore';
import { AyahNumberRosette, IslamicDivider } from './OrnamentalMotifs';

const ARABIC_SIZE_STEPS = [24, 28, 32, 36, 40, 44, 48] as const;

const ARABIC_SIZE_CLASSES: Record<number, string> = {
  24: 'text-[24px] leading-[2.3]',
  28: 'text-[28px] leading-[2.3]',
  32: 'text-[32px] leading-[2.35]',
  36: 'text-[36px] leading-[2.35]',
  40: 'text-[40px] leading-[2.4]',
  44: 'text-[44px] leading-[2.4]',
  48: 'text-[48px] leading-[2.45]',
};

function getArabicSizeClass(size: number): string {
  const closest = ARABIC_SIZE_STEPS.reduce((prev, curr) =>
    Math.abs(curr - size) < Math.abs(prev - size) ? curr : prev
  );
  return ARABIC_SIZE_CLASSES[closest] ?? 'text-[32px] leading-[2.35]';
}

interface SurahReaderProps {
  surahNumber: number;
  initialAyah?: number;
  arabicFontSize: number;
  onChangeFontSize: (size: number) => void;
  translationId: MalayalamEditionId;
  onChangeTranslation: (id: MalayalamEditionId) => void;
  reciterId: ReciterId;
  onChangeReciter: (id: ReciterId) => void;
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  onToggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  continueReading: ContinueReadingState | null;
  onUpdateContinueReading: (state: Omit<ContinueReadingState, 'updatedAt'>) => void;
  activeAudioSurah: number | null;
  activeAudioAyah: number | null;
  isAudioPlaying: boolean;
  onPlayAyah: (surahData: SurahDetailData, ayahNumber: number) => void;
  onTogglePlayPause: () => void;
  onSelectSurah: (surahNumber: number, ayahNumber?: number) => void;
  onBackHome: () => void;
}

export const SurahReader: React.FC<SurahReaderProps> = ({
  surahNumber,
  initialAyah,
  arabicFontSize,
  onChangeFontSize,
  translationId,
  onChangeTranslation,
  reciterId,
  onChangeReciter,
  isBookmarked,
  onToggleBookmark,
  continueReading,
  onUpdateContinueReading,
  activeAudioSurah,
  activeAudioAyah,
  isAudioPlaying,
  onPlayAyah,
  onTogglePlayPause,
  onSelectSurah,
  onBackHome,
}) => {
  const [surahData, setSurahData] = useState<SurahDetailData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [highlightedAyah, setHighlightedAyah] = useState<number | null>(initialAyah ?? null);

  const surahMeta = getSurahMeta(surahNumber);
  const prevSurahMeta = surahNumber > 1 ? getSurahMeta(surahNumber - 1) : undefined;
  const nextSurahMeta = surahNumber < 114 ? getSurahMeta(surahNumber + 1) : undefined;
  const scrolledRef = useRef<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchSurahDetail(surahNumber, translationId, reciterId, controller.signal)
      .then((data) => {
        setSurahData(data);
        setLoading(false);

        if (surahMeta) {
          onUpdateContinueReading({
            surahNumber,
            ayahNumber: initialAyah ?? 1,
            surahNameMl: surahMeta.malayalamName,
            surahNameEn: surahMeta.englishName,
            surahNameAr: surahMeta.arabicName,
            totalAyahs: surahMeta.ayahCount,
          });
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load this Surah right now. Please try again.'
        );
        setLoading(false);
      });

    return () => controller.abort();
  }, [surahNumber, translationId, reciterId, reloadNonce]);

  useEffect(() => {
    if (!loading && surahData && initialAyah && initialAyah > 1) {
      const targetKey = `${surahNumber}:${initialAyah}`;
      if (scrolledRef.current !== targetKey) {
        scrolledRef.current = targetKey;
        setHighlightedAyah(initialAyah);
        requestAnimationFrame(() => {
          const el = document.getElementById(`ayah-${initialAyah}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      }
    } else if (!initialAyah) {
      scrolledRef.current = null;
      setHighlightedAyah(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [loading, surahData, surahNumber, initialAyah]);

  const handleJumpToAyah = (ayahNum: number) => {
    setHighlightedAyah(ayahNum);
    const el = document.getElementById(`ayah-${ayahNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (surahMeta) {
      onUpdateContinueReading({
        surahNumber,
        ayahNumber: ayahNum,
        surahNameMl: surahMeta.malayalamName,
        surahNameEn: surahMeta.englishName,
        surahNameAr: surahMeta.arabicName,
        totalAyahs: surahMeta.ayahCount,
      });
    }
  };

  const handleCopyAyah = async (ayah: AyahData) => {
    const content = `${ayah.arabicText}\n\n${ayah.malayalamText}\n\n— Holy Quran ${surahNumber}:${ayah.numberInSurah} (${surahMeta?.englishName ?? ''})`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(`${surahNumber}:${ayah.numberInSurah}`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unsupported
    }
  };

  const handleStepFontSize = (direction: -1 | 1) => {
    const currentIdx = ARABIC_SIZE_STEPS.reduce((bestIdx, step, idx) =>
      Math.abs(step - arabicFontSize) < Math.abs(ARABIC_SIZE_STEPS[bestIdx] - arabicFontSize)
        ? idx
        : bestIdx
    , 0);
    const nextIdx = Math.min(ARABIC_SIZE_STEPS.length - 1, Math.max(0, currentIdx + direction));
    onChangeFontSize(ARABIC_SIZE_STEPS[nextIdx]);
  };

  const isPlayingCurrentSurah = activeAudioSurah === surahNumber && isAudioPlaying;
  const currentTranslationMeta = MALAYALAM_EDITIONS.find((e) => e.id === translationId);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Top Breadcrumb & Surah Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-200/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All 114 Surahs</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevSurahMeta}
            onClick={() => prevSurahMeta && onSelectSurah(prevSurahMeta.number)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-emerald-950/10 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/50 dark:hover:border-[#D4AF37]/50 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={!nextSurahMeta}
            onClick={() => nextSurahMeta && onSelectSurah(nextSurahMeta.number)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-emerald-950/10 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/50 dark:hover:border-[#D4AF37]/50 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Surah Header Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#03261A] via-[#063A29] to-[#041E15] text-white p-6 sm:p-10 border border-[#D4AF37]/30">
        <div className="absolute inset-0 islamic-lattice-pattern opacity-35" aria-hidden="true" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5C158] tabular-nums">
              Surah {surahNumber} of 114 <span aria-hidden="true">·</span>{' '}
              {surahMeta?.revelationType} ({surahMeta?.revelationMalayalam})
            </p>
            <h1 className="font-malayalam mt-2 text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {surahMeta?.malayalamName ?? surahData?.englishName}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-emerald-100/85">
              {surahMeta?.englishName} — {surahMeta?.englishMeaning}
              {surahMeta?.malayalamMeaning ? ` (${surahMeta.malayalamMeaning})` : ''}
            </p>
            <p className="font-malayalam mt-2 text-xs sm:text-sm text-emerald-100/75 tabular-nums">
              ആകെ ആയത്തുകൾ: {surahMeta?.ayahCount ?? surahData?.numberOfAyahs} Ayahs
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-4 shrink-0">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-title text-3xl sm:text-5xl text-[#F2D57E] leading-normal"
            >
              {surahMeta?.arabicName ?? surahData?.arabicName}
            </p>

            <button
              type="button"
              disabled={!surahData || loading}
              onClick={() => {
                if (!surahData) return;
                if (activeAudioSurah === surahNumber) {
                  onTogglePlayPause();
                } else {
                  onPlayAyah(surahData, 1);
                }
              }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#031B12] disabled:opacity-50 transition-colors whitespace-nowrap self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPlayingCurrentSurah ? (
                <>
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Pause Recitation</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>
                    {activeAudioSurah === surahNumber ? 'Resume Recitation' : 'Play Surah Audio'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Reading & Audio Controls Toolbar */}
      <section
        aria-label="Reading Preferences"
        className="mt-5 rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* Arabic Font Size */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65">
            Arabic Font Size
          </span>
          <div className="flex items-center justify-between gap-2 min-h-[40px] px-2 rounded-lg border border-emerald-950/10 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20]">
            <button
              type="button"
              onClick={() => handleStepFontSize(-1)}
              disabled={arabicFontSize <= ARABIC_SIZE_STEPS[0]}
              aria-label="Decrease Arabic font size"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/10 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold tabular-nums text-emerald-950 dark:text-emerald-50">
              {arabicFontSize}px
            </span>
            <button
              type="button"
              onClick={() => handleStepFontSize(1)}
              disabled={arabicFontSize >= ARABIC_SIZE_STEPS[ARABIC_SIZE_STEPS.length - 1]}
              aria-label="Increase Arabic font size"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/10 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Malayalam Translation Source */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="malayalam-edition-select"
            className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65"
          >
            Malayalam Translation
          </label>
          <select
            id="malayalam-edition-select"
            value={translationId}
            onChange={(e) => onChangeTranslation(e.target.value as MalayalamEditionId)}
            className="min-h-[40px] px-3 rounded-lg border border-emerald-950/10 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm font-malayalam text-emerald-950 dark:text-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-700 dark:focus:ring-[#D4AF37]"
          >
            {MALAYALAM_EDITIONS.map((ed) => (
              <option key={ed.id} value={ed.id}>
                {ed.nameMl}
              </option>
            ))}
          </select>
        </div>

        {/* Reciter Selection */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reciter-select"
            className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65"
          >
            Audio Reciter
          </label>
          <select
            id="reciter-select"
            value={reciterId}
            onChange={(e) => onChangeReciter(e.target.value as ReciterId)}
            className="min-h-[40px] px-3 rounded-lg border border-emerald-950/10 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm text-emerald-950 dark:text-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-700 dark:focus:ring-[#D4AF37]"
          >
            {RECITER_OPTIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Jump to Ayah */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="jump-ayah-select"
            className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65"
          >
            Jump to Ayah
          </label>
          <select
            id="jump-ayah-select"
            value={highlightedAyah ?? 1}
            disabled={!surahMeta}
            onChange={(e) => handleJumpToAyah(Number(e.target.value))}
            className="min-h-[40px] px-3 rounded-lg border border-emerald-950/10 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm tabular-nums text-emerald-950 dark:text-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-700 dark:focus:ring-[#D4AF37]"
          >
            {Array.from({ length: surahMeta?.ayahCount ?? 1 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                Ayah {num}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <div className="mt-8 space-y-6" aria-live="polite" aria-busy="true">
          {[1, 2, 3, 4].map((skeleton) => (
            <div
              key={skeleton}
              className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#0B1F17] p-6 sm:p-8 animate-pulse"
            >
              <div className="h-4 w-24 rounded bg-emerald-950/10 dark:bg-emerald-200/10 mb-6" />
              <div className="h-8 w-3/4 ml-auto rounded bg-emerald-950/10 dark:bg-emerald-200/10 mb-5" />
              <div className="h-5 w-5/6 rounded bg-emerald-950/8 dark:bg-emerald-200/8" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div
          role="alert"
          className="mt-8 rounded-2xl border border-red-900/20 dark:border-red-400/25 bg-white dark:bg-[#0B1F17] p-8 sm:p-10 text-center"
        >
          <p className="text-base sm:text-lg font-semibold text-red-800 dark:text-red-300">
            Could not load Surah {surahNumber}
          </p>
          <p className="mt-2 text-sm text-emerald-950/70 dark:text-emerald-100/70 max-w-md mx-auto">
            {error}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Retry Loading</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/20 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
            >
              <span>Return to Surahs</span>
            </button>
          </div>
        </div>
      )}

      {/* Surah Ayahs Reading Canvas */}
      {!loading && !error && surahData && (
        <article className="mt-8 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] overflow-hidden">
          {/* Sacred Bismillah Header (for Surahs 2..114 except Surah 9 At-Tawbah) */}
          {surahData.hasBismillahHeader && (
            <div className="px-6 py-8 sm:py-10 text-center border-b border-emerald-950/10 dark:border-emerald-200/10 bg-[#F7FAF8] dark:bg-[#0E261D]">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-2xl sm:text-3xl lg:text-4xl text-emerald-900 dark:text-[#E5C158] leading-relaxed"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
              <p className="font-malayalam mt-2 text-xs sm:text-sm text-emerald-900/65 dark:text-emerald-200/65">
                പരമകാരുണികനും കരുണാനിധിയുമായ അല്ലാഹുവിന്റെ നാമത്തിൽ
              </p>
            </div>
          )}

          {/* Every Ayah in Original Arabic & Malayalam Translation */}
          <div className="divide-y divide-emerald-950/10 dark:divide-emerald-200/10">
            {surahData.ayahs.map((ayah) => {
              const bookmarked = isBookmarked(surahNumber, ayah.numberInSurah);
              const isPlayingThis =
                activeAudioSurah === surahNumber &&
                activeAudioAyah === ayah.numberInSurah &&
                isAudioPlaying;
              const isSelectedAudio =
                activeAudioSurah === surahNumber && activeAudioAyah === ayah.numberInSurah;
              const isContinueMarker =
                continueReading?.surahNumber === surahNumber &&
                continueReading?.ayahNumber === ayah.numberInSurah;
              const isHighlighted = highlightedAyah === ayah.numberInSurah;
              const copied = copiedKey === `${surahNumber}:${ayah.numberInSurah}`;

              return (
                <section
                  key={ayah.numberInSurah}
                  id={`ayah-${ayah.numberInSurah}`}
                  aria-label={`Surah ${surahNumber} Ayah ${ayah.numberInSurah}`}
                  className={`px-5 sm:px-8 lg:px-10 py-7 sm:py-9 transition-colors duration-200 ${
                    isSelectedAudio
                      ? 'bg-emerald-900/[0.04] dark:bg-[#D4AF37]/[0.07]'
                      : isHighlighted
                        ? 'bg-[#B48327]/[0.04] dark:bg-[#D4AF37]/[0.05]'
                        : ''
                  }`}
                >
                  {/* Ayah Metadata & Controls Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-900/65 dark:text-emerald-200/70 tabular-nums">
                      <span className="font-semibold text-emerald-900 dark:text-[#E5C158]">
                        {surahNumber}:{ayah.numberInSurah}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Juz {ayah.juz}</span>
                      <span aria-hidden="true">·</span>
                      <span>Page {ayah.page}</span>
                      {ayah.sajda && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#9A6F1E] dark:text-[#E5C158]">
                            Sajdah Tilawah
                          </span>
                        </>
                      )}
                      {isSelectedAudio && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isPlayingThis ? 'Playing' : 'Paused'}</span>
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (isSelectedAudio) {
                            onTogglePlayPause();
                          } else {
                            onPlayAyah(surahData, ayah.numberInSurah);
                          }
                        }}
                        aria-label={
                          isPlayingThis
                            ? `Pause Ayah ${ayah.numberInSurah}`
                            : `Play Ayah ${ayah.numberInSurah}`
                        }
                        title={isPlayingThis ? 'Pause Ayah' : 'Play Ayah'}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                          isSelectedAudio
                            ? 'bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]'
                            : 'text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/6 dark:hover:bg-white/8 hover:text-emerald-950 dark:hover:text-white'
                        }`}
                      >
                        {isPlayingThis ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onToggleBookmark({
                            surahNumber,
                            ayahNumber: ayah.numberInSurah,
                            surahNameMl: surahMeta?.malayalamName ?? surahData.englishName,
                            surahNameEn: surahMeta?.englishName ?? surahData.englishName,
                            surahNameAr: surahMeta?.arabicName ?? surahData.arabicName,
                            arabicText: ayah.arabicText,
                            malayalamText: ayah.malayalamText,
                            translationName: currentTranslationMeta?.nameMl ?? '',
                          })
                        }
                        aria-label={
                          bookmarked
                            ? `Remove bookmark for Ayah ${ayah.numberInSurah}`
                            : `Bookmark Ayah ${ayah.numberInSurah}`
                        }
                        title={bookmarked ? 'Remove Bookmark' : 'Bookmark Ayah'}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                          bookmarked
                            ? 'text-[#9A6F1E] dark:text-[#E5C158] bg-[#B48327]/10 dark:bg-[#D4AF37]/15'
                            : 'text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/6 dark:hover:bg-white/8 hover:text-emerald-950 dark:hover:text-white'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (surahMeta) {
                            onUpdateContinueReading({
                              surahNumber,
                              ayahNumber: ayah.numberInSurah,
                              surahNameMl: surahMeta.malayalamName,
                              surahNameEn: surahMeta.englishName,
                              surahNameAr: surahMeta.arabicName,
                              totalAyahs: surahMeta.ayahCount,
                            });
                            setHighlightedAyah(ayah.numberInSurah);
                          }
                        }}
                        aria-label={`Mark Ayah ${ayah.numberInSurah} as last read`}
                        title={isContinueMarker ? 'Marked as Continue Reading' : 'Mark as Last Read'}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                          isContinueMarker
                            ? 'text-emerald-800 dark:text-emerald-300 bg-emerald-800/10 dark:bg-emerald-400/15'
                            : 'text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/6 dark:hover:bg-white/8 hover:text-emerald-950 dark:hover:text-white'
                        }`}
                      >
                        <BookOpenCheck className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyAyah(ayah)}
                        aria-label={`Copy Ayah ${ayah.numberInSurah}`}
                        title="Copy Arabic & Malayalam"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/6 dark:hover:bg-white/8 hover:text-emerald-950 dark:hover:text-white transition-colors"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Authentic Original Arabic Text */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`font-arabic text-right text-emerald-950 dark:text-[#F6F9F7] tracking-normal ${getArabicSizeClass(
                      arabicFontSize
                    )}`}
                  >
                    {ayah.arabicText}
                    <AyahNumberRosette number={ayah.numberInSurah} />
                  </p>

                  {/* Accurate Malayalam Translation */}
                  <p className="font-malayalam mt-6 text-base sm:text-[17px] leading-[1.85] text-emerald-950/85 dark:text-emerald-100/85 max-w-3xl">
                    {ayah.malayalamText}
                  </p>
                </section>
              );
            })}
          </div>
        </article>
      )}

      {/* Bottom Surah Navigation & Clear Attribution */}
      {!loading && !error && surahData && (
        <div className="mt-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {prevSurahMeta ? (
              <button
                type="button"
                onClick={() => onSelectSurah(prevSurahMeta.number)}
                className="flex-1 text-left rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/50 dark:hover:border-[#D4AF37]/50 p-4 sm:p-5 flex items-center gap-4 transition-colors"
              >
                <ArrowLeft
                  className="w-5 h-5 text-emerald-800 dark:text-[#E5C158] shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                    Previous Surah
                  </span>
                  <p className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate">
                    {prevSurahMeta.number}. {prevSurahMeta.malayalamName} ({prevSurahMeta.englishName})
                  </p>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block flex-1" />
            )}

            {nextSurahMeta ? (
              <button
                type="button"
                onClick={() => onSelectSurah(nextSurahMeta.number)}
                className="flex-1 text-right rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/50 dark:hover:border-[#D4AF37]/50 p-4 sm:p-5 flex items-center justify-end gap-4 transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                    Next Surah
                  </span>
                  <p className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate">
                    {nextSurahMeta.number}. {nextSurahMeta.malayalamName} ({nextSurahMeta.englishName})
                  </p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-emerald-800 dark:text-[#E5C158] shrink-0"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <div className="hidden sm:block flex-1" />
            )}
          </div>

          <IslamicDivider />

          {/* Source & Translation Attribution */}
          <aside
            aria-label="Quran Text and Translation Attribution"
            className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/10 bg-[#F4F8F5] dark:bg-[#091A13] p-5 text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/75 space-y-1.5"
          >
            <p className="font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              Source &amp; Translation Attribution
            </p>
            <p>
              Arabic Text: Authentic Quran Uthmani Script (Tanzil) via Al-Quran Cloud API.
            </p>
            <p>
              Malayalam Translation: {surahData.translationAttribution} ({currentTranslationMeta?.nameMl}).
            </p>
            <p>
              Audio Recitation: {RECITER_OPTIONS.find((r) => r.id === reciterId)?.name} via Islamic Network CDN.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
};
