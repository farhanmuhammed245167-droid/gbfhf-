import React, { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, Check, RefreshCw, Share2 } from 'lucide-react';
import { HadithRecord, fetchDailyHadith } from '../../services/hadithApi';

interface DailyHadithSpotlightProps {
  isBookmarked: (uid: string) => boolean;
  onToggleBookmark: (hadith: HadithRecord) => void;
  onOpenHadithLibrary: () => void;
}

export const DailyHadithSpotlight: React.FC<DailyHadithSpotlightProps> = ({
  isBookmarked,
  onToggleBookmark,
  onOpenHadithLibrary,
}) => {
  const [hadith, setHadith] = useState<HadithRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchDailyHadith(controller.signal)
      .then((record) => {
        setHadith(record);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError('Unable to load Daily Hadith right now.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadNonce]);

  const handleShare = async () => {
    if (!hadith) return;
    const text = `${hadith.arabicText}\n\n${hadith.malayalamText ?? ''}\n\n${hadith.englishText}\n\n— ${hadith.sourceReference}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Daily Hadith · NOORSPACE', text });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section
      aria-label="Daily Hadith"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
    >
      <div className="rounded-2xl border border-[#B48327]/30 dark:border-[#D4AF37]/30 bg-white dark:bg-[#0B1F17] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-950/10 dark:border-emerald-200/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6F1E] dark:text-[#E5C158]">
              Daily Hadith · ഇന്നത്തെ ഹദീസ്
            </p>
            <h2 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5] mt-0.5">
              Authentic Prophetic Narration
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {hadith && (
              <>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(hadith)}
                  aria-label="Bookmark Daily Hadith"
                  className={`w-10 h-10 inline-flex items-center justify-center rounded-lg border transition-colors ${
                    isBookmarked(hadith.uid)
                      ? 'border-[#B48327]/40 bg-[#B48327]/12 text-[#9A6F1E] dark:text-[#E5C158]'
                      : 'border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900/70 dark:text-emerald-200/70'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isBookmarked(hadith.uid) ? 'fill-current' : ''}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share Daily Hadith"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900/70 dark:text-emerald-200/70"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Share2 className="w-4 h-4" />}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onOpenHadithLibrary}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap"
            >
              <span>Hadith Library</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {loading && (
          <div className="py-6 space-y-3 animate-pulse">
            <div className="h-6 w-3/4 ml-auto rounded bg-emerald-950/10 dark:bg-emerald-200/10" />
            <div className="h-4 w-5/6 rounded bg-emerald-950/8 dark:bg-emerald-200/8" />
            <div className="h-4 w-2/3 rounded bg-emerald-950/8 dark:bg-emerald-200/8" />
          </div>
        )}

        {!loading && error && (
          <div className="py-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {!loading && !error && hadith && (
          <div className="pt-5 space-y-4">
            {hadith.arabicText && (
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-right text-xl sm:text-2xl leading-[2.1] text-emerald-950 dark:text-[#F6F9F7]"
              >
                {hadith.arabicText}
              </p>
            )}

            {hadith.malayalamText && (
              <p className="font-malayalam text-sm sm:text-base leading-[1.85] text-emerald-900 dark:text-emerald-100">
                {hadith.malayalamText}
              </p>
            )}

            {hadith.englishText && (
              <p className="text-xs sm:text-sm leading-relaxed text-emerald-950/75 dark:text-emerald-200/75">
                {hadith.englishText}
              </p>
            )}

            <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 pt-2">
              <strong>Grade:</strong> {hadith.gradeLabel} <span aria-hidden="true">·</span>{' '}
              <strong>Source:</strong> {hadith.sourceReference}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
