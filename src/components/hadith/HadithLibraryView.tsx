import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookMarked, ChevronLeft, ChevronRight, RefreshCw, Search, X } from 'lucide-react';
import { HADITH_COLLECTIONS, HadithCollectionMeta, getHadithCollectionMeta } from '../../data/hadithCollections';
import {
  AuthenticityTier,
  HadithChapterOption,
  HadithCollectionId,
  HadithRecord,
  VerifiedMalayalamMatch,
  fetchAhmedBasetBook,
  fetchFawazChapterHadiths,
  fetchFawazChapters,
  fetchMalayalamCategories,
  fetchMalayalamChapterPage,
  fetchSingleHadeethEncById,
  findVerifiedMalayalamMatch,
  getCachedMalayalamMatch,
  lookupFawazByHadithNumber,
  searchEntireFawazCollection,
  searchMalayalamHadeethEnc,
} from '../../services/hadithApi';
import { HadithBookmarkItem } from '../../hooks/useQuranStore';
import { HadithCard } from './HadithCard';
import { DailyHadithSpotlight } from './DailyHadithSpotlight';

const PAGE_SIZE_LOCAL = 20;
const PAGE_SIZE_HADEETHENC = 12;

interface HadithLibraryViewProps {
  initialCollectionId?: HadithCollectionId;
  isHadithBookmarked: (uid: string) => boolean;
  onToggleHadithBookmark: (item: Omit<HadithBookmarkItem, 'savedAt'>) => void;
  onBackHome: () => void;
}

export const HadithLibraryView: React.FC<HadithLibraryViewProps> = ({
  initialCollectionId = 'malayalam-enc',
  isHadithBookmarked,
  onToggleHadithBookmark,
  onBackHome,
}) => {
  const [activeCollectionId, setActiveCollectionId] =
    useState<HadithCollectionId>(initialCollectionId);
  const [chapters, setChapters] = useState<HadithChapterOption[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [chaptersLoading, setChaptersLoading] = useState<boolean>(true);

  const [hadiths, setHadiths] = useState<HadithRecord[]>([]);
  const [allBookHadiths, setAllBookHadiths] = useState<HadithRecord[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [remoteTotalPages, setRemoteTotalPages] = useState<number>(1);
  const [remoteTotalItems, setRemoteTotalItems] = useState<number>(0);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fullSearchMode, setFullSearchMode] = useState<boolean>(false);
  const [fullSearchResults, setFullSearchResults] = useState<HadithRecord[] | null>(null);
  const [fullSearching, setFullSearching] = useState<boolean>(false);

  const [gradeFilter, setGradeFilter] = useState<'all' | AuthenticityTier>('all');
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [malayalamMatches, setMalayalamMatches] = useState<
    Record<string, VerifiedMalayalamMatch | null>
  >({});

  const activeMeta: HadithCollectionMeta = getHadithCollectionMeta(activeCollectionId);

  useEffect(() => {
    setChaptersLoading(true);
    setLoading(true);
    setSelectedChapterId('');
    setActiveCollectionId(initialCollectionId);
  }, [initialCollectionId]);

  // 1. Load Chapters whenever Collection changes
  useEffect(() => {
    const controller = new AbortController();
    setChaptersLoading(true);
    setLoading(true);
    setError(null);
    setHadiths([]);
    setAllBookHadiths(null);
    setFullSearchMode(false);
    setFullSearchResults(null);
    setSearchQuery('');
    setGradeFilter('all');
    setPage(1);

    const loadCollectionIndex = async () => {
      try {
        if (activeMeta.sourceProvider === 'hadeethenc') {
          const cats = await fetchMalayalamCategories(controller.signal);
          setChapters(cats);
          setSelectedChapterId(cats[0]?.id ?? '1');
        } else if (activeMeta.sourceProvider === 'fawazahmed0' && activeMeta.fawazKey) {
          const chaps = await fetchFawazChapters(
            activeMeta.id,
            activeMeta.fawazKey,
            controller.signal
          );
          setChapters(chaps);
          setSelectedChapterId(chaps[0]?.id ?? '1');
        } else if (activeMeta.sourceProvider === 'ahmedbaset' && activeMeta.ahmedPath) {
          const book = await fetchAhmedBasetBook(
            activeMeta.id,
            activeMeta.ahmedPath,
            controller.signal
          );
          setChapters(book.chapters);
          setAllBookHadiths(book.hadiths);
          setSelectedChapterId(book.chapters[0]?.id ?? '0');
        }
        setChaptersLoading(false);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : `Unable to load ${activeMeta.titleEn}. Please try again.`
        );
        setChaptersLoading(false);
        setLoading(false);
      }
    };

    loadCollectionIndex();
    return () => controller.abort();
  }, [activeCollectionId, reloadNonce]);

  // 2. Load Hadiths for active Chapter + Page (when not in full-collection search mode)
  useEffect(() => {
    if (chaptersLoading || !selectedChapterId || fullSearchMode) return;

    const controller = new AbortController();
    const selectedChap = chapters.find((c) => c.id === selectedChapterId);
    const chapterTitle = selectedChap?.titleEn ?? `Chapter ${selectedChapterId}`;

    const loadChapterItems = async () => {
      setLoading(true);
      setError(null);
      try {
        if (activeMeta.sourceProvider === 'hadeethenc') {
          const res = await fetchMalayalamChapterPage(
            selectedChapterId,
            chapterTitle,
            page,
            PAGE_SIZE_HADEETHENC,
            controller.signal
          );
          setHadiths(res.items);
          setRemoteTotalPages(res.totalPages);
          setRemoteTotalItems(res.totalItems);
        } else if (activeMeta.sourceProvider === 'fawazahmed0' && activeMeta.fawazKey) {
          const items = await fetchFawazChapterHadiths(
            activeMeta.id,
            activeMeta.fawazKey,
            selectedChapterId,
            chapterTitle,
            controller.signal
          );
          setHadiths(items);
        } else if (activeMeta.sourceProvider === 'ahmedbaset' && allBookHadiths) {
          const filtered = allBookHadiths.filter((h) => h.chapterNumber === selectedChapterId);
          setHadiths(filtered);
        }
        setLoading(false);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unable to load chapter Hadiths.');
        setLoading(false);
      }
    };

    loadChapterItems();
    return () => controller.abort();
  }, [
    chaptersLoading,
    selectedChapterId,
    page,
    activeCollectionId,
    fullSearchMode,
    allBookHadiths,
    reloadNonce,
  ]);

  const handleCollectionSelect = (id: HadithCollectionId) => {
    if (id === activeCollectionId) return;
    setChaptersLoading(true);
    setLoading(true);
    setSelectedChapterId('');
    setActiveCollectionId(id);
  };

  const handleFullCollectionSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      setFullSearchMode(false);
      setFullSearchResults(null);
      return;
    }

    setFullSearching(true);
    setError(null);
    setPage(1);

    try {
      if (activeMeta.sourceProvider === 'hadeethenc') {
        if (/^\d+$/.test(q)) {
          const direct = await fetchSingleHadeethEncById(q);
          setFullSearchResults([direct]);
          setFullSearchMode(true);
        } else {
          const results = await searchMalayalamHadeethEnc(q);
          setFullSearchResults(results);
          setFullSearchMode(true);
        }
      } else if (activeMeta.sourceProvider === 'fawazahmed0' && activeMeta.fawazKey) {
        if (/^\d+$/.test(q)) {
          const byNum = await lookupFawazByHadithNumber(
            activeMeta.id,
            activeMeta.fawazKey,
            Number(q)
          );
          if (byNum.length > 0) {
            setFullSearchResults(byNum);
            setFullSearchMode(true);
            setFullSearching(false);
            return;
          }
        }
        const results = await searchEntireFawazCollection(
          activeMeta.id,
          activeMeta.fawazKey,
          q
        );
        setFullSearchResults(results);
        setFullSearchMode(true);
      } else if (activeMeta.sourceProvider === 'ahmedbaset' && allBookHadiths) {
        const lower = q.toLowerCase();
        const results = allBookHadiths.filter(
          (h) =>
            String(h.hadithNumber) === lower ||
            h.englishText.toLowerCase().includes(lower) ||
            h.narrator.toLowerCase().includes(lower) ||
            h.arabicText.includes(q)
        );
        setFullSearchResults(results);
        setFullSearchMode(true);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Search failed. Please retry.');
    } finally {
      setFullSearching(false);
    }
  };

  // Client-side filtering (search inside current chapter + grade filter)
  const workingList = useMemo(() => {
    const base = fullSearchMode && fullSearchResults ? fullSearchResults : hadiths;
    const q = searchQuery.trim().toLowerCase();
    return base.filter((item) => {
      if (gradeFilter !== 'all' && item.gradeTier !== gradeFilter) {
        return false;
      }
      if (!q || fullSearchMode) return true;
      const resolvedMl = malayalamMatches[item.uid]?.malayalamText ?? item.malayalamText;
      return (
        String(item.hadithNumber) === q ||
        item.englishText.toLowerCase().includes(q) ||
        (resolvedMl && resolvedMl.toLowerCase().includes(q)) ||
        item.narrator.toLowerCase().includes(q) ||
        item.arabicText.includes(searchQuery.trim())
      );
    });
  }, [hadiths, fullSearchMode, fullSearchResults, searchQuery, gradeFilter, malayalamMatches]);

  const isRemotePaginated = activeMeta.sourceProvider === 'hadeethenc' && !fullSearchMode;
  const totalLocalPages = Math.max(1, Math.ceil(workingList.length / PAGE_SIZE_LOCAL));
  const totalPages = isRemotePaginated ? remoteTotalPages : totalLocalPages;

  const paginatedItems = useMemo(() => {
    if (isRemotePaginated) return workingList;
    const start = (page - 1) * PAGE_SIZE_LOCAL;
    return workingList.slice(start, start + PAGE_SIZE_LOCAL);
  }, [isRemotePaginated, workingList, page]);

  const paginatedUidsKey = useMemo(
    () => paginatedItems.map((item) => item.uid).join('|'),
    [paginatedItems]
  );

  // 3. Auto-enrich visible classical Hadiths with Verified Malayalam translations from HadeethEnc
  useEffect(() => {
    if (loading || fullSearching || error || paginatedItems.length === 0) return;

    const preCached: Record<string, VerifiedMalayalamMatch | null> = {};
    let hasPreCached = false;
    const pending: HadithRecord[] = [];

    for (const item of paginatedItems) {
      if (item.malayalamText) continue;
      const cached = getCachedMalayalamMatch(item.uid);
      if (cached !== undefined) {
        if (!(item.uid in malayalamMatches)) {
          preCached[item.uid] = cached;
          hasPreCached = true;
        }
      } else if (!(item.uid in malayalamMatches)) {
        pending.push(item);
      }
    }

    if (hasPreCached) {
      setMalayalamMatches((prev) => ({ ...prev, ...preCached }));
    }

    if (pending.length === 0) return;

    const controller = new AbortController();
    let cursor = 0;
    const concurrency = 3;

    const worker = async () => {
      while (cursor < pending.length && !controller.signal.aborted) {
        const item = pending[cursor++];
        if (!item) break;
        const result = await findVerifiedMalayalamMatch(item, controller.signal);
        if (controller.signal.aborted) break;
        setMalayalamMatches((prev) => ({ ...prev, [item.uid]: result }));
      }
    };

    Promise.all(
      Array.from({ length: Math.min(concurrency, pending.length) }, () => worker())
    ).catch(() => {});

    return () => controller.abort();
  }, [paginatedUidsKey, loading, fullSearching, error]);

  const enrichRecord = (record: HadithRecord): HadithRecord => {
    if (record.malayalamText) return record;
    const match = malayalamMatches[record.uid] ?? getCachedMalayalamMatch(record.uid);
    if (!match) return record;
    return {
      ...record,
      malayalamText: match.malayalamText,
      malayalamExplanation: match.malayalamExplanation,
      malayalamAttribution: match.malayalamAttribution,
    };
  };

  const handleBookmarkRecord = (record: HadithRecord) => {
    const resolved = enrichRecord(record);
    onToggleHadithBookmark({
      uid: resolved.uid,
      collectionId: resolved.collectionId,
      collectionName: resolved.collectionName,
      hadithNumber: resolved.hadithNumber,
      arabicText: resolved.arabicText,
      englishText: resolved.englishText,
      malayalamText: resolved.malayalamText,
      narrator: resolved.narrator,
      chapterTitle: resolved.chapterTitle,
      gradeTier: resolved.gradeTier,
      gradeLabel: resolved.gradeLabel,
      sourceReference: resolved.sourceReference,
    });
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-lg text-sm font-medium text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-200/10 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
            Islamic Hadith Library · ഹദീസ് ലൈബ്രറി
          </h1>
          <p className="mt-1 text-sm text-emerald-900/75 dark:text-emerald-200/75">
            Verified Prophetic narrations across 12 canonical books &amp; the Malayalam Hadith Encyclopedia.
          </p>
        </div>
      </div>

      {/* Daily Hadith Spotlight */}
      <DailyHadithSpotlight
        isBookmarked={isHadithBookmarked}
        onToggleBookmark={handleBookmarkRecord}
        onOpenHadithLibrary={() => handleCollectionSelect('malayalam-enc')}
      />

      {/* All Collections Selector Grid */}
      <section aria-label="Hadith Collections">
        <div className="pb-4 border-b border-emerald-950/10 dark:border-emerald-200/10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              Hadith Collections (12 Canonical Books + Malayalam Encyclopedia)
            </h2>
            <p className="text-xs sm:text-sm text-emerald-900/65 dark:text-emerald-200/65 mt-0.5">
              Select a collection to browse chapters, filter authenticity grades, and read authentic texts.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {HADITH_COLLECTIONS.map((col) => {
            const active = col.id === activeCollectionId;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => handleCollectionSelect(col.id)}
                className={`text-left rounded-xl border p-4 sm:p-5 flex items-start justify-between gap-3 transition-colors ${
                  active
                    ? 'border-emerald-700/70 dark:border-[#D4AF37]/70 bg-[#F3FAF6] dark:bg-[#0E261D]'
                    : 'border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/50'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] truncate">
                    {col.titleEn}
                  </p>
                  <p className="font-malayalam text-xs font-medium text-emerald-800 dark:text-[#E5C158] mt-0.5 truncate">
                    {col.titleMl}
                  </p>
                  <p className="text-[11px] text-emerald-900/60 dark:text-emerald-200/60 mt-1.5">
                    {col.approxCountLabel} <span aria-hidden="true">·</span> {col.languagesLabel}
                  </p>
                </div>

                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic-title text-lg sm:text-xl text-emerald-900 dark:text-[#E5C158] shrink-0"
                >
                  {col.titleAr}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Collection Workspace */}
      <section
        aria-label={`Reading ${activeMeta.titleEn}`}
        className="space-y-6 pt-4 border-t border-emerald-950/10 dark:border-emerald-200/10"
      >
        {/* Collection Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-[#03261A] via-[#063A29] to-[#041D15] text-white p-6 sm:p-8 border border-[#D4AF37]/30 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              {activeMeta.compiler}
            </p>
            <h2 className="font-display mt-1 text-2xl sm:text-3xl font-bold text-white">
              {activeMeta.titleEn}
            </h2>
            <p className="font-malayalam text-sm text-emerald-100/85 mt-1">{activeMeta.titleMl}</p>
            <p className="mt-2 text-xs sm:text-sm text-emerald-100/75 max-w-2xl">
              {activeMeta.description}
            </p>
          </div>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic-title text-3xl sm:text-4xl text-[#F2D57E] shrink-0"
          >
            {activeMeta.titleAr}
          </p>
        </div>

        {/* Search, Chapter Selector & Grade Filter Controls */}
        <div className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Chapter Selector */}
            <div className="lg:col-span-5 flex flex-col gap-1.5">
              <label
                htmlFor="hadith-chapter-select"
                className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65"
              >
                Browse by Book / Chapter ({chapters.length})
              </label>
              <select
                id="hadith-chapter-select"
                value={selectedChapterId}
                disabled={chaptersLoading || chapters.length === 0}
                onChange={(e) => {
                  setFullSearchMode(false);
                  setFullSearchResults(null);
                  setPage(1);
                  setSelectedChapterId(e.target.value);
                }}
                className="min-h-[42px] px-3 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm font-malayalam text-emerald-950 dark:text-emerald-50"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.number}. {ch.titleEn} {ch.countHint ? `(${ch.countHint})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <form
              onSubmit={handleFullCollectionSearch}
              className="lg:col-span-7 flex flex-col gap-1.5"
            >
              <label
                htmlFor="hadith-search-input"
                className="text-xs font-medium text-emerald-900/65 dark:text-emerald-200/65"
              >
                Search by Malayalam, Arabic, English, or Hadith Number
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-emerald-900/50 dark:text-emerald-200/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hadith-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPage(1);
                      if (!e.target.value.trim()) {
                        setFullSearchMode(false);
                        setFullSearchResults(null);
                      }
                    }}
                    placeholder="Enter text or Hadith # (e.g. 1, prayer, നമസ്കാരം, نية)..."
                    className="w-full min-h-[42px] pl-10 pr-9 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm text-emerald-950 dark:text-[#F4F7F5]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setFullSearchMode(false);
                        setFullSearchResults(null);
                        setPage(1);
                      }}
                      aria-label="Clear Hadith search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-emerald-900/60 dark:text-emerald-200/60"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={fullSearching || !searchQuery.trim()}
                  className="min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
                >
                  {fullSearching
                    ? 'Searching...'
                    : activeMeta.sourceProvider === 'hadeethenc'
                      ? 'Search Malayalam Library'
                      : 'Search Full Book'}
                </button>
              </div>
            </form>
          </div>

          {/* Authenticity Grade Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-emerald-950/8 dark:border-emerald-200/8">
            <div
              role="tablist"
              aria-label="Filter Hadiths by authenticity grade"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-emerald-950/[0.05] dark:bg-[#0D251C] border border-emerald-950/10 dark:border-emerald-200/10"
            >
              {(
                [
                  { id: 'all', label: 'All Grades' },
                  { id: 'sahih', label: 'Sahih' },
                  { id: 'hasan', label: 'Hasan' },
                  { id: 'daif', label: "Da'if" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={gradeFilter === tab.id}
                  type="button"
                  onClick={() => {
                    setGradeFilter(tab.id);
                    setPage(1);
                  }}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    gradeFilter === tab.id
                      ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                      : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 tabular-nums">
              {fullSearchMode
                ? `${workingList.length} matching results in ${activeMeta.titleEn}`
                : isRemotePaginated
                  ? `Showing page ${page} of ${totalPages} (${remoteTotalItems} records in category)`
                  : `${workingList.length} records in chapter`}
            </p>
          </div>
        </div>

        {/* Loading State */}
        {(loading || fullSearching) && (
          <div className="space-y-4" aria-live="polite" aria-busy="true">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#0B1F17] p-6 sm:p-8 animate-pulse space-y-4"
              >
                <div className="h-4 w-48 rounded bg-emerald-950/10 dark:bg-emerald-200/10" />
                <div className="h-7 w-4/5 ml-auto rounded bg-emerald-950/10 dark:bg-emerald-200/10" />
                <div className="h-4 w-full rounded bg-emerald-950/8 dark:bg-emerald-200/8" />
                <div className="h-4 w-3/4 rounded bg-emerald-950/8 dark:bg-emerald-200/8" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && !fullSearching && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-900/20 dark:border-red-400/25 bg-white dark:bg-[#0B1F17] p-8 text-center"
          >
            <p className="text-base font-semibold text-red-800 dark:text-red-300">
              Unable to load Hadith records
            </p>
            <p className="mt-1.5 text-sm text-emerald-950/70 dark:text-emerald-100/70">{error}</p>
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="mt-5 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !fullSearching && !error && paginatedItems.length === 0 && (
          <div className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-10 text-center space-y-3">
            <BookMarked
              className="w-7 h-7 mx-auto text-emerald-800 dark:text-[#E5C158]"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              No Hadiths matched your current filter or search.
            </p>
            <p className="text-sm text-emerald-900/65 dark:text-emerald-200/65">
              Try resetting the grade filter or searching the full collection.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setGradeFilter('all');
                  setSearchQuery('');
                  setFullSearchMode(false);
                  setFullSearchResults(null);
                  setPage(1);
                }}
                className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}

        {/* Hadith List */}
        {!loading && !fullSearching && !error && paginatedItems.length > 0 && (
          <div className="space-y-5">
            {paginatedItems.map((record) => {
              const resolvedRecord = enrichRecord(record);
              const lookupStatus = resolvedRecord.malayalamText
                ? 'done'
                : record.uid in malayalamMatches || getCachedMalayalamMatch(record.uid) !== undefined
                  ? 'done'
                  : 'checking';

              return (
                <HadithCard
                  key={record.uid}
                  hadith={resolvedRecord}
                  malayalamLookupStatus={lookupStatus}
                  isBookmarked={isHadithBookmarked(record.uid)}
                  onToggleBookmark={() => handleBookmarkRecord(record)}
                  onOpenMalayalamLibrary={
                    activeCollectionId !== 'malayalam-enc'
                      ? () => handleCollectionSelect('malayalam-enc')
                      : undefined
                  }
                />
              );
            })}
          </div>
        )}

        {/* Pagination Bar */}
        {!loading && !fullSearching && !error && totalPages > 1 && (
          <nav
            aria-label="Hadith Pagination"
            className="flex flex-wrap items-center justify-between gap-4 pt-4"
          >
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 320, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-emerald-950 dark:text-emerald-50 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Page</span>
            </button>

            <span className="text-xs sm:text-sm font-medium tabular-nums text-emerald-900/75 dark:text-emerald-200/75">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 320, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 bg-white dark:bg-[#0B1F17] text-emerald-950 dark:text-emerald-50 disabled:opacity-40 transition-colors"
            >
              <span>Next Page</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Integrity Disclaimer & Source Attribution */}
        <aside
          aria-label="Hadith Source Attribution and Verification Policy"
          className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/10 bg-[#F4F8F5] dark:bg-[#091A13] p-5 text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/75 space-y-2"
        >
          <p className="font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            Source Attribution &amp; Authenticity Policy
          </p>
          <p>
            All Hadith texts, narrators, references, grades, and Malayalam translations are fetched
            verbatim from verified scholarly archives. NOORSPACE does not invent Hadiths, fabricate
            gradings, or claim to hold every Hadith ever narrated.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li>
              <strong>Malayalam Translations, Commentary &amp; Grades:</strong> HadeethEnc.com
              (Encyclopedia of Translated Prophetic Hadiths).
            </li>
            <li>
              <strong>Canonical Collections &amp; Scholar Gradings:</strong> Sunnah.com digitized
              archives via Fawaz Ahmed Hadith API (Sahih al-Bukhari, Sahih Muslim, Abu Dawud,
              Tirmidhi, an-Nasa&apos;i, Ibn Majah, Muwatta Malik, 40 Hadith Nawawi) and AhmedBaset
              Hadith JSON (Musnad Ahmad, Riyad as-Salihin, Al-Adab Al-Mufrad, Mishkat al-Masabih).
              <br />
              <span className="font-malayalam">
                *ക്ലാസിക്കൽ ഹദീസ് ഗ്രന്ഥങ്ങളിലെ ഹദീസുകൾക്ക് HadeethEnc.com-ലെ ആധികാരിക മലയാളം പരിഭാഷയും വിവരണവും ലഭ്യമാകുന്നിടത്ത് സ്വയമേവ പ്രദർശിപ്പിക്കപ്പെടുന്നു.
              </span>
            </li>
          </ul>
        </aside>
      </section>
    </main>
  );
};
