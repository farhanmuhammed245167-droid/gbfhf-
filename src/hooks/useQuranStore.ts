import { useState, useEffect, useCallback } from 'react';
import { MalayalamEditionId, ReciterId } from '../services/quranApi';
import { AuthenticityTier, HadithCollectionId } from '../services/hadithApi';

export interface BookmarkItem {
  surahNumber: number;
  ayahNumber: number;
  surahNameMl: string;
  surahNameEn: string;
  surahNameAr: string;
  arabicText: string;
  malayalamText: string;
  translationName: string;
  savedAt: string;
}

export interface HadithBookmarkItem {
  uid: string;
  collectionId: HadithCollectionId;
  collectionName: string;
  hadithNumber: number | string;
  arabicText: string;
  englishText: string;
  malayalamText?: string;
  narrator: string;
  chapterTitle: string;
  gradeTier: AuthenticityTier;
  gradeLabel: string;
  sourceReference: string;
  savedAt: string;
}

export interface ContinueReadingState {
  surahNumber: number;
  ayahNumber: number;
  surahNameMl: string;
  surahNameEn: string;
  surahNameAr: string;
  totalAyahs: number;
  updatedAt: string;
}

const KEYS = {
  THEME: 'hadees_corner_theme',
  FONT_SIZE: 'hadees_corner_arabic_font_size',
  TRANSLATION: 'hadees_corner_malayalam_edition',
  RECITER: 'hadees_corner_reciter',
  BOOKMARKS: 'hadees_corner_bookmarks',
  HADITH_BOOKMARKS: 'noorspace_hadith_bookmarks',
  CONTINUE: 'hadees_corner_continue_reading',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useQuranPreferences() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(KEYS.THEME);
      if (saved === 'dark' || saved === 'light') return saved;
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [arabicFontSize, setArabicFontSize] = useState<number>(() => {
    const saved = readStorage<number>(KEYS.FONT_SIZE, 32);
    return Math.min(48, Math.max(22, saved));
  });

  const [translationId, setTranslationId] = useState<MalayalamEditionId>(() => {
    const saved = readStorage<string>(KEYS.TRANSLATION, 'ml.abdulhameed');
    return saved === 'ml.karakunnu' ? 'ml.karakunnu' : 'ml.abdulhameed';
  });

  const [reciterId, setReciterId] = useState<ReciterId>(() => {
    const saved = readStorage<string>(KEYS.RECITER, 'ar.alafasy');
    if (
      saved === 'ar.abdulbasitmurattal' ||
      saved === 'ar.husary' ||
      saved === 'ar.yasseraldossari' ||
      saved === 'ar.abdurrahmaansudais'
    ) {
      return saved;
    }
    return 'ar.alafasy';
  });

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    readStorage<BookmarkItem[]>(KEYS.BOOKMARKS, [])
  );

  const [hadithBookmarks, setHadithBookmarks] = useState<HadithBookmarkItem[]>(() =>
    readStorage<HadithBookmarkItem[]>(KEYS.HADITH_BOOKMARKS, [])
  );

  const [continueReading, setContinueReading] = useState<ContinueReadingState | null>(() =>
    readStorage<ContinueReadingState | null>(KEYS.CONTINUE, null)
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(KEYS.THEME, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.FONT_SIZE, JSON.stringify(arabicFontSize));
    } catch {}
  }, [arabicFontSize]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.TRANSLATION, JSON.stringify(translationId));
    } catch {}
  }, [translationId]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.RECITER, JSON.stringify(reciterId));
    } catch {}
  }, [reciterId]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.HADITH_BOOKMARKS, JSON.stringify(hadithBookmarks));
    } catch {}
  }, [hadithBookmarks]);

  useEffect(() => {
    try {
      if (continueReading) {
        localStorage.setItem(KEYS.CONTINUE, JSON.stringify(continueReading));
      }
    } catch {}
  }, [continueReading]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'savedAt'>) => {
    setBookmarks((prev) => {
      const exists = prev.some(
        (b) => b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber
      );
      if (exists) {
        return prev.filter(
          (b) => !(b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber)
        );
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((surahNumber: number, ayahNumber: number) => {
    setBookmarks((prev) =>
      prev.filter((b) => !(b.surahNumber === surahNumber && b.ayahNumber === ayahNumber))
    );
  }, []);

  const isBookmarked = useCallback(
    (surahNumber: number, ayahNumber: number) =>
      bookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber),
    [bookmarks]
  );

  const toggleHadithBookmark = useCallback((item: Omit<HadithBookmarkItem, 'savedAt'>) => {
    setHadithBookmarks((prev) => {
      const exists = prev.some((h) => h.uid === item.uid);
      if (exists) {
        return prev.filter((h) => h.uid !== item.uid);
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const removeHadithBookmark = useCallback((uid: string) => {
    setHadithBookmarks((prev) => prev.filter((h) => h.uid !== uid));
  }, []);

  const isHadithBookmarked = useCallback(
    (uid: string) => hadithBookmarks.some((h) => h.uid === uid),
    [hadithBookmarks]
  );

  const updateContinueReading = useCallback((state: Omit<ContinueReadingState, 'updatedAt'>) => {
    setContinueReading({
      ...state,
      updatedAt: new Date().toISOString(),
    });
  }, []);

  return {
    theme,
    toggleTheme,
    arabicFontSize,
    setArabicFontSize,
    translationId,
    setTranslationId,
    reciterId,
    setReciterId,
    bookmarks,
    toggleBookmark,
    removeBookmark,
    isBookmarked,
    hadithBookmarks,
    toggleHadithBookmark,
    removeHadithBookmark,
    isHadithBookmarked,
    continueReading,
    updateContinueReading,
  };
}
