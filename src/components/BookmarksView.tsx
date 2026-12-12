import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { BookmarkItem, HadithBookmarkItem } from '../hooks/useQuranStore';

interface BookmarksViewProps {
  bookmarks: BookmarkItem[];
  hadithBookmarks: HadithBookmarkItem[];
  onOpenAyah: (surahNumber: number, ayahNumber: number) => void;
  onRemoveBookmark: (surahNumber: number, ayahNumber: number) => void;
  onRemoveHadithBookmark: (uid: string) => void;
  onOpenHadithLibrary: () => void;
  onBackHome: () => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  bookmarks,
  hadithBookmarks,
  onOpenAyah,
  onRemoveBookmark,
  onRemoveHadithBookmark,
  onOpenHadithLibrary,
  onBackHome,
}) => {
  const [tab, setTab] = useState<'quran' | 'hadith'>(
    bookmarks.length === 0 && hadithBookmarks.length > 0 ? 'hadith' : 'quran'
  );

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            Saved Bookmarks
          </h1>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            നിങ്ങൾ അടയാളപ്പെടുത്തിയ പ്രിയപ്പെട്ട ഖുർആൻ സൂക്തങ്ങളും ഹദീസുകളും
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/50 dark:hover:border-[#D4AF37]/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Browse All Surahs</span>
        </button>
      </div>

      {/* Segmented Tabs: Quran vs Hadith Bookmarks */}
      <div className="mt-6">
        <div
          role="tablist"
          aria-label="Bookmark Categories"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-emerald-950/[0.05] dark:bg-[#0D251C] border border-emerald-950/10 dark:border-emerald-200/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'quran'}
            onClick={() => setTab('quran')}
            className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium tabular-nums transition-colors ${
              tab === 'quran'
                ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
            }`}
          >
            Quran Ayahs ({bookmarks.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'hadith'}
            onClick={() => setTab('hadith')}
            className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium tabular-nums transition-colors ${
              tab === 'hadith'
                ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
            }`}
          >
            Favourite Hadiths ({hadithBookmarks.length})
          </button>
        </div>
      </div>

      {/* Quran Bookmarks Tab */}
      {tab === 'quran' &&
        (bookmarks.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-10 sm:p-14 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-900/8 dark:bg-[#133829] flex items-center justify-center mb-4">
              <Bookmark className="w-5 h-5 text-emerald-800 dark:text-[#E5C158]" aria-hidden="true" />
            </div>
            <h2 className="font-malayalam text-lg sm:text-xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              ഇതുവരെ ആയത്തുകളൊന്നും ബുക്ക്‌മാർക്ക് ചെയ്തിട്ടില്ല
            </h2>
            <p className="mt-2 text-sm text-emerald-900/65 dark:text-emerald-200/65 max-w-md mx-auto">
              Open any Surah and select the bookmark button beside an Ayah to save it here for quick reflection and reading.
            </p>
            <button
              type="button"
              onClick={onBackHome}
              className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors"
            >
              <span>Explore 114 Surahs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {bookmarks.map((item) => (
              <article
                key={`${item.surahNumber}:${item.ayahNumber}`}
                className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-950/8 dark:border-emerald-200/8">
                  <div>
                    <h2 className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                      {item.surahNumber}. {item.surahNameMl} — Ayah {item.ayahNumber}
                    </h2>
                    <p className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                      {item.surahNameEn} <span aria-hidden="true">·</span> {item.translationName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenAyah(item.surahNumber, item.ayahNumber)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#133829] dark:hover:bg-[#194734] dark:text-[#F4F7F5] transition-colors"
                    >
                      <span>Open in Surah</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(item.surahNumber, item.ayahNumber)}
                      aria-label={`Remove bookmark for Surah ${item.surahNumber} Ayah ${item.ayahNumber}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-emerald-900/65 dark:text-emerald-200/65 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-950/5 dark:hover:bg-red-400/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-right text-2xl sm:text-3xl leading-[2.2] text-emerald-950 dark:text-[#F6F9F7] mt-5"
                >
                  {item.arabicText}
                </p>

                <p className="font-malayalam mt-4 text-base leading-[1.8] text-emerald-950/85 dark:text-emerald-100/85">
                  {item.malayalamText}
                </p>
              </article>
            ))}
          </div>
        ))}

      {/* Hadith Bookmarks Tab */}
      {tab === 'hadith' &&
        (hadithBookmarks.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-10 sm:p-14 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-900/8 dark:bg-[#133829] flex items-center justify-center mb-4">
              <Bookmark className="w-5 h-5 text-emerald-800 dark:text-[#E5C158]" aria-hidden="true" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              No Saved Hadiths Yet
            </h2>
            <p className="mt-2 text-sm text-emerald-900/65 dark:text-emerald-200/65 max-w-md mx-auto">
              Browse the Hadith Library and select the bookmark button on any narration to save it here.
            </p>
            <button
              type="button"
              onClick={onOpenHadithLibrary}
              className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors"
            >
              <span>Open Hadith Library</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {hadithBookmarks.map((item) => (
              <article
                key={item.uid}
                className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-950/8 dark:border-emerald-200/8">
                  <div>
                    <h2 className="text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                      {item.collectionName} — Hadith #{item.hadithNumber}
                    </h2>
                    <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65">
                      {item.chapterTitle} <span aria-hidden="true">·</span> {item.gradeLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveHadithBookmark(item.uid)}
                    aria-label={`Remove saved Hadith ${item.hadithNumber}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-emerald-900/65 dark:text-emerald-200/65 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-950/5 dark:hover:bg-red-400/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {item.arabicText && (
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-right text-xl sm:text-2xl leading-[2.2] text-emerald-950 dark:text-[#F6F9F7]"
                  >
                    {item.arabicText}
                  </p>
                )}

                {item.malayalamText && (
                  <p className="font-malayalam text-sm sm:text-base leading-[1.8] text-emerald-900 dark:text-emerald-100">
                    {item.malayalamText}
                  </p>
                )}

                {item.englishText && (
                  <p className="text-sm leading-relaxed text-emerald-950/85 dark:text-emerald-100/85">
                    {item.englishText}
                  </p>
                )}

                <p className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                  Narrator: {item.narrator} <span aria-hidden="true">·</span> {item.sourceReference}
                </p>
              </article>
            ))}
          </div>
        ))}
    </main>
  );
};
