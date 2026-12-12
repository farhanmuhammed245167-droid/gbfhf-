import React, { useMemo, useState } from 'react';
import { Loader2, Pause, Play, Search } from 'lucide-react';
import { SURAH_LIST } from '../../data/surahMeta';
import {
  MalayalamEditionId,
  RECITER_OPTIONS,
  ReciterId,
  SurahDetailData,
  fetchSurahDetail,
} from '../../services/quranApi';

interface QuranAudioHubSectionProps {
  selectedReciterId: ReciterId;
  translationId: MalayalamEditionId;
  onSelectReciter: (reciterId: ReciterId) => void;
  activeAudioSurah: number | null;
  activeAudioReciterId: ReciterId | null;
  isAudioPlaying: boolean;
  onPlaySurah: (surahData: SurahDetailData, ayahNumber: number) => void;
  onTogglePlayPause: () => void;
  onOpenSurah: (surahNumber: number) => void;
}

export const QuranAudioHubSection: React.FC<QuranAudioHubSectionProps> = ({
  selectedReciterId,
  translationId,
  onSelectReciter,
  activeAudioSurah,
  activeAudioReciterId,
  isAudioPlaying,
  onPlaySurah,
  onTogglePlayPause,
  onOpenSurah,
}) => {
  const [query, setQuery] = useState('');
  const [loadingSurah, setLoadingSurah] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SURAH_LIST;
    return SURAH_LIST.filter(
      (s) =>
        String(s.number) === q ||
        s.englishName.toLowerCase().includes(q) ||
        s.malayalamName.toLowerCase().includes(q)
    );
  }, [query]);

  const handlePlaySurah = async (surahNumber: number) => {
    setErrorMsg(null);
    if (activeAudioSurah === surahNumber && activeAudioReciterId === selectedReciterId) {
      onTogglePlayPause();
      return;
    }

    setLoadingSurah(surahNumber);
    try {
      const detail = await fetchSurahDetail(surahNumber, translationId, selectedReciterId);
      onPlaySurah(detail, 1);
    } catch {
      setErrorMsg(`Could not load audio for Surah ${surahNumber}. Please try again.`);
    } finally {
      setLoadingSurah(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            Quran Audio · ഖുർആൻ പാരായണം
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            നിങ്ങൾക്കിഷ്ടമുള്ള ഖാരിഇനെ തിരഞ്ഞെടുത്ത് 114 സൂറത്തുകളും ശ്രവിക്കുക
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-emerald-900/50 dark:text-emerald-200/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Surah..."
            aria-label="Filter Surahs for audio playback"
            className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-sm text-emerald-950 dark:text-[#F4F7F5]"
          />
        </div>
      </div>

      {/* Qari Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {RECITER_OPTIONS.map((qari) => {
          const active = qari.id === selectedReciterId;
          return (
            <button
              key={qari.id}
              type="button"
              onClick={() => onSelectReciter(qari.id)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                active
                  ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-[#D4AF37] dark:text-[#04120C] dark:border-[#D4AF37]'
                  : 'bg-white dark:bg-[#0B1F17] border-emerald-950/12 dark:border-emerald-200/15 text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/50'
              }`}
            >
              {qari.name}
            </button>
          );
        })}
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {errorMsg}
        </p>
      )}

      {/* Audio List of Surahs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredSurahs.map((surah) => {
          const isLoading = loadingSurah === surah.number;
          const isThisPlaying =
            activeAudioSurah === surah.number &&
            activeAudioReciterId === selectedReciterId &&
            isAudioPlaying;

          return (
            <article
              key={surah.number}
              className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-4 flex items-center justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => onOpenSurah(surah.number)}
                className="min-w-0 text-left flex-1 group"
              >
                <p className="font-malayalam text-sm font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate group-hover:text-emerald-800 dark:group-hover:text-[#E5C158] transition-colors">
                  {surah.number}. {surah.malayalamName}
                </p>
                <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 truncate">
                  {surah.englishName} · {surah.ayahCount} Ayahs
                </p>
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handlePlaySurah(surah.number)}
                aria-label={isThisPlaying ? `Pause ${surah.englishName}` : `Play ${surah.englishName}`}
                className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                  isThisPlaying
                    ? 'bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]'
                    : 'bg-emerald-900/8 hover:bg-emerald-900/15 text-emerald-900 dark:bg-[#133829] dark:hover:bg-[#194734] dark:text-[#E5C158]'
                }`}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isThisPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
