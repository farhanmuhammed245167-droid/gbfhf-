import { HADITH_COLLECTIONS, getHadithCollectionMeta } from '../data/hadithCollections';

export type HadithCollectionId =
  | 'malayalam-enc'
  | 'bukhari'
  | 'muslim'
  | 'abudawud'
  | 'tirmidhi'
  | 'nasai'
  | 'ibnmajah'
  | 'malik'
  | 'ahmed'
  | 'riyad_assalihin'
  | 'aladab_almufrad'
  | 'nawawi40'
  | 'mishkat_almasabih';

export type AuthenticityTier = 'sahih' | 'hasan' | 'daif' | 'unspecified';

export interface HadithGradeEntry {
  scholar: string;
  grade: string;
}

export interface HadithChapterOption {
  id: string;
  number: string;
  titleEn: string;
  titleAr?: string;
  countHint?: string;
}

export interface HadithRecord {
  uid: string;
  collectionId: HadithCollectionId;
  collectionName: string;
  hadithNumber: number | string;
  arabicText: string;
  englishText: string;
  malayalamText?: string;
  malayalamExplanation?: string;
  malayalamAttribution?: string;
  narrator: string;
  bookName: string;
  chapterNumber: string;
  chapterTitle: string;
  chapterTitleAr?: string;
  gradeTier: AuthenticityTier;
  gradeLabel: string;
  gradeDetails: HadithGradeEntry[];
  sourceReference: string;
  attributionCredits: string;
}

export interface PaginatedHadithsResult {
  items: HadithRecord[];
  page: number;
  totalPages: number;
  totalItems: number;
}

// ---------------------------------------------------------------------------
// Grade Normalization (Never invents grades; only maps verified labels)
// ---------------------------------------------------------------------------
export function classifyGradeString(rawGrade: string): AuthenticityTier {
  const lower = rawGrade.toLowerCase();
  if (
    lower.includes('daif') ||
    lower.includes("da'if") ||
    lower.includes('weak') ||
    lower.includes('mawdu') ||
    lower.includes('munkar') ||
    rawGrade.includes('ضعيف') ||
    rawGrade.includes('موضوع')
  ) {
    return 'daif';
  }
  if (lower.includes('hasan') || rawGrade.includes('حسن')) {
    // Note: "Hasan Sahih" or "Hasan" -> if strictly "Sahih" without Hasan, sahih; else hasan
    if (lower.includes('sahih') && !lower.startsWith('hasan')) {
      return 'sahih';
    }
    return 'hasan';
  }
  if (
    lower.includes('sahih') ||
    lower.includes('authentic') ||
    rawGrade.includes('صحيح')
  ) {
    return 'sahih';
  }
  return 'unspecified';
}

export function formatGradeTierDisplay(tier: AuthenticityTier): string {
  switch (tier) {
    case 'sahih':
      return 'Sahih (Authentic)';
    case 'hasan':
      return 'Hasan (Good)';
    case 'daif':
      return "Da'if (Weak)";
    default:
      return 'Grade Not Specified';
  }
}

function extractEnglishNarrator(text: string): { narrator: string; body: string } {
  const cleaned = text.trim();
  // Match patterns like "Narrated Abu Huraira:" or "It was narrated from Aisha that:"
  const narratedMatch = cleaned.match(
    /^(Narrated\s+[^:]{2,90}?|It was narrated (?:that|from)\s+[^:]{2,90}?|It has been narrated on the authority of\s+[^:]{2,90}?):\s*([\s\S]+)$/i
  );
  if (narratedMatch) {
    const rawNarrator = narratedMatch[1]
      .replace(/^Narrated\s+/i, '')
      .replace(/^It was narrated (?:that|from)\s+/i, '')
      .replace(/^It has been narrated on the authority of\s+/i, '')
      .trim();
    return { narrator: rawNarrator, body: cleaned };
  }
  return { narrator: 'See Isnad / Hadith text', body: cleaned };
}

function extractMalayalamNarrator(text: string): string {
  const match = text.trim().match(/^([^:]{2,80}?)\s*(?:നിവേദനം|റിപ്പോർട്ട്)\s*:/);
  if (match) {
    return match[1].replace(/\s*-[^-]+-\s*/g, ' ').trim();
  }
  return 'ഹദീസ് നിവേദന പരമ്പര കാണുക';
}

// ---------------------------------------------------------------------------
// 1. HadeethEnc.com Verified Malayalam Library
// ---------------------------------------------------------------------------
interface HadeethEncCategory {
  id: string;
  title: string;
  hadeeths_count: string;
}

interface HadeethEncListResponse {
  data: Array<{ id: string; title: string; translations: string[] }>;
  meta: { current_page: string; last_page: number; total_items: number; per_page: string };
}

interface HadeethEncOneResponse {
  id: string;
  title: string;
  hadeeth: string;
  attribution: string;
  grade: string;
  explanation?: string;
  hadeeth_ar?: string;
  attribution_ar?: string;
  grade_ar?: string;
}

let mlCategoriesCache: HadithChapterOption[] | null = null;
const mlHadithPairCache = new Map<string, { ml: HadeethEncOneResponse; en?: HadeethEncOneResponse }>();

export async function fetchMalayalamCategories(signal?: AbortSignal): Promise<HadithChapterOption[]> {
  if (mlCategoriesCache) return mlCategoriesCache;

  const res = await fetch('https://hadeethenc.com/api/v1/categories/roots/?language=ml', { signal });
  if (!res.ok) {
    throw new Error(`Unable to load Malayalam Hadith chapters (HTTP ${res.status}).`);
  }
  const data: HadeethEncCategory[] = await res.json();
  mlCategoriesCache = data.map((c) => ({
    id: c.id,
    number: c.id,
    titleEn: c.title,
    countHint: `${c.hadeeths_count} Hadiths`,
  }));
  return mlCategoriesCache;
}

async function fetchHadeethEncDetailPair(
  id: string,
  signal?: AbortSignal
): Promise<{ ml: HadeethEncOneResponse; en?: HadeethEncOneResponse }> {
  const cached = mlHadithPairCache.get(id);
  if (cached) return cached;

  const [mlRes, enRes] = await Promise.all([
    fetch(`https://hadeethenc.com/api/v1/hadeeths/one/?language=ml&id=${id}`, { signal }),
    fetch(`https://hadeethenc.com/api/v1/hadeeths/one/?language=en&id=${id}`, { signal }).catch(
      () => null
    ),
  ]);

  if (!mlRes.ok) {
    throw new Error(`Failed to load Hadith #${id}`);
  }
  const ml: HadeethEncOneResponse = await mlRes.json();
  let en: HadeethEncOneResponse | undefined;
  if (enRes && enRes.ok) {
    en = (await enRes.json()) as HadeethEncOneResponse;
  }

  const pair = { ml, en };
  mlHadithPairCache.set(id, pair);
  return pair;
}

async function fetchHadeethEncMultiplePairs(
  ids: string[],
  signal?: AbortSignal
): Promise<Array<{ ml: HadeethEncOneResponse; en?: HadeethEncOneResponse }>> {
  const missingIds = ids.filter((id) => !mlHadithPairCache.has(id));

  if (missingIds.length > 0) {
    const joined = missingIds.join(',');
    const [mlRes, enRes] = await Promise.all([
      fetch(`https://hadeethenc.com/api/v1/hadeeths/multiple/?ids=${joined}&language=ml`, { signal }),
      fetch(`https://hadeethenc.com/api/v1/hadeeths/multiple/?ids=${joined}&language=en`, {
        signal,
      }).catch(() => null),
    ]);

    if (mlRes.ok) {
      const mlList = (await mlRes.json()) as HadeethEncOneResponse[];
      const enList: HadeethEncOneResponse[] =
        enRes && enRes.ok ? ((await enRes.json()) as HadeethEncOneResponse[]) : [];
      const enById = new Map<string, HadeethEncOneResponse>();
      if (Array.isArray(enList)) {
        for (const e of enList) {
          if (e?.id) enById.set(String(e.id), e);
        }
      }
      if (Array.isArray(mlList)) {
        for (const m of mlList) {
          if (m?.id && m?.hadeeth) {
            mlHadithPairCache.set(String(m.id), { ml: m, en: enById.get(String(m.id)) });
          }
        }
      }
    }
  }

  return ids
    .map((id) => mlHadithPairCache.get(id))
    .filter((x): x is { ml: HadeethEncOneResponse; en?: HadeethEncOneResponse } => Boolean(x));
}

function mapHadeethEncToRecord(
  id: string,
  chapterTitle: string,
  pair: { ml: HadeethEncOneResponse; en?: HadeethEncOneResponse }
): HadithRecord {
  const rawGrade = pair.en?.grade || pair.ml.grade || '';
  const tier = classifyGradeString(pair.ml.grade || rawGrade);
  const gradeDisplay = pair.en?.grade
    ? `${pair.en.grade}${pair.ml.grade ? ` (${pair.ml.grade})` : ''}`
    : pair.ml.grade || 'Grade Not Specified';

  const attribution = pair.en?.attribution || pair.ml.attribution || 'HadeethEnc.com';
  const narrator = extractMalayalamNarrator(pair.ml.hadeeth);

  return {
    uid: `ml-enc:${id}`,
    collectionId: 'malayalam-enc',
    collectionName: 'Malayalam Hadith Encyclopedia (HadeethEnc)',
    hadithNumber: id,
    arabicText: pair.ml.hadeeth_ar || '',
    englishText: pair.en?.hadeeth || '',
    malayalamText: pair.ml.hadeeth,
    malayalamExplanation: pair.ml.explanation,
    malayalamAttribution: `HadeethEnc.com #${id}`,
    narrator,
    bookName: 'HadeethEnc Malayalam Collection',
    chapterNumber: id,
    chapterTitle,
    gradeTier: tier,
    gradeLabel: gradeDisplay,
    gradeDetails: pair.ml.grade
      ? [{ scholar: 'HadeethEnc Verification', grade: gradeDisplay }]
      : [],
    sourceReference: `${attribution} · HadeethEnc #${id}`,
    attributionCredits: 'Arabic, Malayalam & English via HadeethEnc.com (Encyclopedia of Translated Prophetic Hadiths)',
  };
}

export async function fetchMalayalamChapterPage(
  categoryId: string,
  chapterTitle: string,
  page: number,
  perPage = 12,
  signal?: AbortSignal
): Promise<PaginatedHadithsResult> {
  const listRes = await fetch(
    `https://hadeethenc.com/api/v1/hadeeths/list/?language=ml&category_id=${categoryId}&page=${page}&per_page=${perPage}`,
    { signal }
  );
  if (!listRes.ok) {
    throw new Error(`Unable to load Hadiths (HTTP ${listRes.status}).`);
  }
  const listJson: HadeethEncListResponse = await listRes.json();
  const ids = listJson.data.map((entry) => String(entry.id));
  const pairs = await fetchHadeethEncMultiplePairs(ids, signal);

  return {
    items: pairs.map((pair) => mapHadeethEncToRecord(String(pair.ml.id), chapterTitle, pair)),
    page: Number(listJson.meta.current_page) || page,
    totalPages: listJson.meta.last_page || 1,
    totalItems: listJson.meta.total_items || listJson.data.length,
  };
}

export async function searchMalayalamHadeethEnc(
  query: string,
  signal?: AbortSignal
): Promise<HadithRecord[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  let searchLang: 'ml' | 'ar' | 'en' = 'en';
  if (/[\u0D00-\u0D7F]/.test(trimmed)) {
    searchLang = 'ml';
  } else if (/[\u0600-\u06FF]/.test(trimmed)) {
    searchLang = 'ar';
  }

  const res = await fetch(
    `https://hadeethenc.com/api/v1/hadeeths/search/?phrase=${encodeURIComponent(trimmed)}&language=${searchLang}`,
    { signal }
  );
  if (!res.ok) {
    throw new Error(`Unable to search Malayalam Hadiths (HTTP ${res.status}).`);
  }
  const raw = await res.json();
  if (!Array.isArray(raw) || raw.length === 0) {
    return [];
  }

  const ids = raw
    .slice(0, 24)
    .map((entry: { id?: string | number }) => String(entry.id ?? ''))
    .filter(Boolean);
  if (ids.length === 0) return [];

  const pairs = await fetchHadeethEncMultiplePairs(ids, signal);
  return pairs.map((pair) =>
    mapHadeethEncToRecord(String(pair.ml.id), `Search: "${trimmed}"`, pair)
  );
}

export async function fetchSingleHadeethEncById(
  id: string,
  signal?: AbortSignal
): Promise<HadithRecord> {
  const pair = await fetchHadeethEncDetailPair(id, signal);
  return mapHadeethEncToRecord(id, 'HadeethEnc Direct Entry', pair);
}

// ---------------------------------------------------------------------------
// Cross-Book Verified Malayalam Lookup (Strict Arabic Matn Verification)
// ---------------------------------------------------------------------------
export interface VerifiedMalayalamMatch {
  malayalamText: string;
  malayalamExplanation?: string;
  malayalamAttribution: string;
}

const verifiedMalayalamCache = new Map<string, VerifiedMalayalamMatch | null>();

function normalizeArabicForMatch(text: string): string {
  return (text || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripArabicHonorifics(cleanText: string): string {
  return cleanText
    .replace(/صلي الله عليه وسلم/g, '')
    .replace(/رضي الله عنهما|رضي الله عنهم|رضي الله عنها|رضي الله عنه/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function verifyArabicMatnMatch(sourceAr: string, candidateAr: string): boolean {
  const sClean = stripArabicHonorifics(normalizeArabicForMatch(sourceAr));
  const mClean = stripArabicHonorifics(normalizeArabicForMatch(candidateAr));
  const mWords = mClean.split(' ').filter(Boolean);
  const sWords = sClean.split(' ').filter(Boolean);
  if (mWords.length < 5 || sWords.length < 5) return false;

  let hasFiveGram = false;
  for (let i = 0; i <= mWords.length - 5; i++) {
    const gram = mWords.slice(i, i + 5).join(' ');
    if (/^(عن |قال رسول الله|سمعت رسول الله|ان رسول الله|رسول الله يقول)/.test(gram)) {
      continue;
    }
    if (sClean.includes(gram)) {
      hasFiveGram = true;
      break;
    }
  }
  if (!hasFiveGram) return false;

  const sSet = new Set(sWords);
  let overlap = 0;
  for (const w of mWords) {
    if (sSet.has(w)) overlap++;
  }
  const denom = Math.min(sWords.length, mWords.length);
  return overlap / denom >= 0.55;
}

function extractArabicSearchPhrases(arabicText: string): string[] {
  const clean = stripArabicHonorifics(normalizeArabicForMatch(arabicText));
  const words = clean.split(' ').filter((w) => w.length > 1);
  if (words.length < 5) return [];

  const phrases: string[] = [];
  if (words.length >= 8) {
    phrases.push(words.slice(words.length - 7, words.length - 1).join(' '));
  }
  const p60 = Math.floor(words.length * 0.6);
  phrases.push(words.slice(p60, Math.min(words.length, p60 + 6)).join(' '));
  const p35 = Math.floor(words.length * 0.35);
  phrases.push(words.slice(p35, Math.min(words.length, p35 + 6)).join(' '));

  return [...new Set(phrases)].filter((p) => p.split(' ').length >= 4);
}

export function getCachedMalayalamMatch(uid: string): VerifiedMalayalamMatch | null | undefined {
  return verifiedMalayalamCache.get(uid);
}

export async function findVerifiedMalayalamMatch(
  hadith: HadithRecord,
  signal?: AbortSignal
): Promise<VerifiedMalayalamMatch | null> {
  if (hadith.malayalamText) {
    return {
      malayalamText: hadith.malayalamText,
      malayalamExplanation: hadith.malayalamExplanation,
      malayalamAttribution: hadith.malayalamAttribution || 'HadeethEnc.com',
    };
  }

  if (verifiedMalayalamCache.has(hadith.uid)) {
    return verifiedMalayalamCache.get(hadith.uid) ?? null;
  }

  const phrases = extractArabicSearchPhrases(hadith.arabicText);
  if (phrases.length === 0) {
    verifiedMalayalamCache.set(hadith.uid, null);
    return null;
  }

  for (const phrase of phrases) {
    if (signal?.aborted) return null;
    try {
      const searchRes = await fetch(
        `https://hadeethenc.com/api/v1/hadeeths/search/?phrase=${encodeURIComponent(phrase)}&language=ar`,
        { signal }
      );
      if (!searchRes.ok) continue;
      const hits = await searchRes.json();
      if (!Array.isArray(hits) || hits.length === 0) continue;

      const candidateIds = hits
        .slice(0, 6)
        .map((h: { id?: string | number }) => String(h.id ?? ''))
        .filter(Boolean);
      if (candidateIds.length === 0) continue;

      const multiRes = await fetch(
        `https://hadeethenc.com/api/v1/hadeeths/multiple/?ids=${candidateIds.join(',')}&language=ml`,
        { signal }
      );
      if (!multiRes.ok) continue;
      const mlItems = (await multiRes.json()) as HadeethEncOneResponse[];
      if (!Array.isArray(mlItems)) continue;

      const exact = mlItems.find(
        (m) =>
          m &&
          Boolean(m.hadeeth) &&
          Boolean(m.hadeeth_ar) &&
          verifyArabicMatnMatch(hadith.arabicText, m.hadeeth_ar || '')
      );

      if (exact) {
        const result: VerifiedMalayalamMatch = {
          malayalamText: exact.hadeeth,
          malayalamExplanation: exact.explanation,
          malayalamAttribution: `HadeethEnc.com #${exact.id}`,
        };
        verifiedMalayalamCache.set(hadith.uid, result);
        return result;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return null;
    }
  }

  verifiedMalayalamCache.set(hadith.uid, null);
  return null;
}

let dailyHadithCache: { dateKey: string; record: HadithRecord } | null = null;

export async function fetchDailyHadith(signal?: AbortSignal): Promise<HadithRecord> {
  const today = new Date().toISOString().slice(0, 10);
  if (dailyHadithCache && dailyHadithCache.dateKey === today) {
    return dailyHadithCache.record;
  }

  const categories = await fetchMalayalamCategories(signal);
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const pickedCat = categories[dayOfYear % categories.length];

  const listRes = await fetch(
    `https://hadeethenc.com/api/v1/hadeeths/list/?language=ml&category_id=${pickedCat.id}&page=1&per_page=10`,
    { signal }
  );
  if (!listRes.ok) {
    throw new Error('Unable to load Daily Hadith right now.');
  }
  const listJson: HadeethEncListResponse = await listRes.json();
  const pickedEntry = listJson.data[dayOfYear % listJson.data.length] ?? listJson.data[0];
  const pair = await fetchHadeethEncDetailPair(pickedEntry.id, signal);
  const record = mapHadeethEncToRecord(pickedEntry.id, pickedCat.titleEn, pair);
  dailyHadithCache = { dateKey: today, record };
  return record;
}

// ---------------------------------------------------------------------------
// 2. Fawaz Ahmed Hadith API (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai, Ibn Majah, Malik, Nawawi)
// ---------------------------------------------------------------------------
interface FawazInfoBook {
  metadata: {
    name: string;
    sections: Record<string, string>;
    section_details: Record<
      string,
      { hadithnumber_first: number; hadithnumber_last: number }
    >;
  };
}

interface FawazRawHadith {
  hadithnumber: number | string;
  arabicnumber?: number | string;
  text: string;
  grades?: Array<{ name: string; grade: string }>;
  reference?: { book: number; hadith: number };
}

interface FawazSectionPayload {
  metadata: { name: string; section: Record<string, string> };
  hadiths: FawazRawHadith[];
}

let fawazInfoCache: Record<string, FawazInfoBook> | null = null;
const fawazSectionCache = new Map<string, HadithRecord[]>();
const fawazFullCollectionCache = new Map<string, HadithRecord[]>();

async function getFawazInfo(signal?: AbortSignal): Promise<Record<string, FawazInfoBook>> {
  if (fawazInfoCache) return fawazInfoCache;
  const res = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json', {
    signal,
  });
  if (!res.ok) {
    throw new Error(`Unable to fetch Hadith collection index (HTTP ${res.status}).`);
  }
  fawazInfoCache = (await res.json()) as Record<string, FawazInfoBook>;
  return fawazInfoCache;
}

function mapFawazHadith(
  collectionId: HadithCollectionId,
  bookTitle: string,
  chapterId: string,
  chapterTitle: string,
  enItem: FawazRawHadith,
  arItem?: FawazRawHadith
): HadithRecord {
  const meta = getHadithCollectionMeta(collectionId);
  const { narrator, body } = extractEnglishNarrator(enItem.text || '');
  const grades = (enItem.grades ?? []).map((g) => ({ scholar: g.name, grade: g.grade }));

  let gradeTier: AuthenticityTier = 'unspecified';
  let gradeLabel = 'Grade Not Specified';

  if (grades.length > 0) {
    gradeTier = classifyGradeString(grades[0].grade);
    gradeLabel = `${grades[0].grade} (${grades[0].scholar})`;
  } else if (meta.consensusGradeNote) {
    gradeTier = collectionId === 'bukhari' || collectionId === 'muslim' ? 'sahih' : 'unspecified';
    gradeLabel = meta.consensusGradeNote;
  }

  const refBook = enItem.reference?.book ?? chapterId;
  const refHadith = enItem.reference?.hadith ?? enItem.hadithnumber;

  return {
    uid: `${collectionId}:${enItem.hadithnumber}`,
    collectionId,
    collectionName: bookTitle,
    hadithNumber: enItem.hadithnumber,
    arabicText: arItem?.text || '',
    englishText: body,
    narrator,
    bookName: bookTitle,
    chapterNumber: chapterId,
    chapterTitle,
    gradeTier,
    gradeLabel,
    gradeDetails: grades,
    sourceReference: `${bookTitle}, Book ${refBook}, Hadith ${refHadith}`,
    attributionCredits: 'Arabic & English digitized Sunnah.com edition via fawazahmed0/hadith-api',
  };
}

export async function fetchFawazChapters(
  collectionId: HadithCollectionId,
  fawazKey: string,
  signal?: AbortSignal
): Promise<HadithChapterOption[]> {
  const info = await getFawazInfo(signal);
  const book = info[fawazKey];
  if (!book) {
    throw new Error(`Collection ${collectionId} metadata unavailable.`);
  }
  const sections = book.metadata.sections;
  const details = book.metadata.section_details || {};

  return Object.entries(sections)
    .filter(([id, title]) => id !== '0' && Boolean(title))
    .map(([id, title]) => {
      const det = details[id];
      const countHint =
        det && det.hadithnumber_last >= det.hadithnumber_first && det.hadithnumber_first > 0
          ? `#${det.hadithnumber_first}–${det.hadithnumber_last}`
          : undefined;
      return {
        id,
        number: id,
        titleEn: title,
        countHint,
      };
    });
}

export async function fetchFawazChapterHadiths(
  collectionId: HadithCollectionId,
  fawazKey: string,
  chapterId: string,
  chapterTitle: string,
  signal?: AbortSignal
): Promise<HadithRecord[]> {
  const cacheKey = `${fawazKey}:${chapterId}`;
  const cached = fawazSectionCache.get(cacheKey);
  if (cached) return cached;

  const [enRes, arRes] = await Promise.all([
    fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-${fawazKey}/sections/${chapterId}.min.json`,
      { signal }
    ),
    fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-${fawazKey}/sections/${chapterId}.min.json`,
      { signal }
    ),
  ]);

  if (!enRes.ok) {
    throw new Error(`Unable to load chapter ${chapterId} (HTTP ${enRes.status}).`);
  }

  const enData: FawazSectionPayload = await enRes.json();
  const arData: FawazSectionPayload | null = arRes.ok ? await arRes.json() : null;

  const arMap = new Map<string, FawazRawHadith>();
  if (arData?.hadiths) {
    for (const a of arData.hadiths) {
      arMap.set(String(a.hadithnumber), a);
    }
  }

  const meta = getHadithCollectionMeta(collectionId);
  const mapped = enData.hadiths.map((enItem) =>
    mapFawazHadith(
      collectionId,
      meta.titleEn,
      chapterId,
      chapterTitle,
      enItem,
      arMap.get(String(enItem.hadithnumber))
    )
  );

  fawazSectionCache.set(cacheKey, mapped);
  return mapped;
}

export async function lookupFawazByHadithNumber(
  collectionId: HadithCollectionId,
  fawazKey: string,
  targetNumber: number,
  signal?: AbortSignal
): Promise<HadithRecord[]> {
  const info = await getFawazInfo(signal);
  const book = info[fawazKey];
  if (!book) return [];

  const matchedSections = Object.entries(book.metadata.section_details || {}).filter(
    ([secId, det]) =>
      secId !== '0' &&
      targetNumber >= det.hadithnumber_first &&
      targetNumber <= det.hadithnumber_last
  );

  if (matchedSections.length === 0) return [];

  const results: HadithRecord[] = [];
  for (const [secId] of matchedSections) {
    const title = book.metadata.sections[secId] || `Book ${secId}`;
    const hadiths = await fetchFawazChapterHadiths(collectionId, fawazKey, secId, title, signal);
    results.push(...hadiths.filter((h) => Number(h.hadithNumber) === targetNumber));
  }
  return results;
}

export async function searchEntireFawazCollection(
  collectionId: HadithCollectionId,
  fawazKey: string,
  query: string,
  signal?: AbortSignal
): Promise<HadithRecord[]> {
  let allRecords = fawazFullCollectionCache.get(fawazKey);

  if (!allRecords) {
    const info = await getFawazInfo(signal);
    const book = info[fawazKey];
    const sections = book?.metadata.sections || {};
    const sectionDetails = book?.metadata.section_details || {};

    const [enRes, arRes] = await Promise.all([
      fetch(
        `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-${fawazKey}.min.json`,
        { signal }
      ),
      fetch(
        `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-${fawazKey}.min.json`,
        { signal }
      ),
    ]);

    if (!enRes.ok) {
      throw new Error(`Unable to load full ${collectionId} archive for search.`);
    }

    const enData: FawazSectionPayload = await enRes.json();
    const arData: FawazSectionPayload | null = arRes.ok ? await arRes.json() : null;
    const arMap = new Map<string, FawazRawHadith>();
    if (arData?.hadiths) {
      for (const a of arData.hadiths) {
        arMap.set(String(a.hadithnumber), a);
      }
    }

    const meta = getHadithCollectionMeta(collectionId);
    allRecords = enData.hadiths.map((enItem) => {
      const bookNum = String(enItem.reference?.book ?? '1');
      let chTitle = sections[bookNum] || '';
      if (!chTitle) {
        const numVal = Number(enItem.hadithnumber);
        const found = Object.entries(sectionDetails).find(
          ([sid, d]) => sid !== '0' && numVal >= d.hadithnumber_first && numVal <= d.hadithnumber_last
        );
        if (found) chTitle = sections[found[0]] || `Book ${found[0]}`;
      }
      return mapFawazHadith(
        collectionId,
        meta.titleEn,
        bookNum,
        chTitle || `Book ${bookNum}`,
        enItem,
        arMap.get(String(enItem.hadithnumber))
      );
    });

    fawazFullCollectionCache.set(fawazKey, allRecords);
  }

  const q = query.trim().toLowerCase();
  return allRecords.filter(
    (h) =>
      String(h.hadithNumber) === q ||
      h.englishText.toLowerCase().includes(q) ||
      h.narrator.toLowerCase().includes(q) ||
      h.arabicText.includes(query.trim())
  );
}

// ---------------------------------------------------------------------------
// 3. AhmedBaset Hadith JSON (Musnad Ahmad, Riyad as-Salihin, Al-Adab Al-Mufrad, Mishkat al-Masabih)
// ---------------------------------------------------------------------------
interface AhmedBasetBookPayload {
  metadata: {
    english: { title: string; author: string };
    arabic: { title: string };
  };
  chapters: Array<{ id: number; arabic: string; english: string }>;
  hadiths: Array<{
    id: number;
    idInBook: number;
    chapterId: number;
    arabic: string;
    english: { narrator?: string; text: string };
  }>;
}

const ahmedBookCache = new Map<
  string,
  { chapters: HadithChapterOption[]; hadiths: HadithRecord[] }
>();

export async function fetchAhmedBasetBook(
  collectionId: HadithCollectionId,
  ahmedPath: string,
  signal?: AbortSignal
): Promise<{ chapters: HadithChapterOption[]; hadiths: HadithRecord[] }> {
  const cached = ahmedBookCache.get(ahmedPath);
  if (cached) return cached;

  const res = await fetch(
    `https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/${ahmedPath}`,
    { signal }
  );
  if (!res.ok) {
    throw new Error(`Unable to load ${collectionId} archive (HTTP ${res.status}).`);
  }

  const payload: AhmedBasetBookPayload = await res.json();
  const meta = getHadithCollectionMeta(collectionId);
  const chapterMap = new Map<number, { english: string; arabic: string }>();

  for (const ch of payload.chapters) {
    chapterMap.set(ch.id, { english: ch.english, arabic: ch.arabic });
  }

  const chapters: HadithChapterOption[] = payload.chapters.map((ch) => ({
    id: String(ch.id),
    number: String(ch.id),
    titleEn: ch.english || `Chapter ${ch.id}`,
    titleAr: ch.arabic,
  }));

  // If a book (like Nawawi or unchaptered entries) has chapterId 0 not in chapters list, add fallback
  const hasChZero = payload.hadiths.some((h) => h.chapterId === 0) && !chapterMap.has(0);
  if (hasChZero) {
    chapters.unshift({
      id: '0',
      number: '0',
      titleEn: 'Opening Chapter',
    });
  }

  const hadiths: HadithRecord[] = payload.hadiths.map((h) => {
    const chInfo = chapterMap.get(h.chapterId);
    const chapterTitle = chInfo?.english || `Chapter ${h.chapterId}`;
    const rawNarrator = h.english?.narrator?.replace(/:\s*$/, '').trim();

    return {
      uid: `${collectionId}:${h.idInBook}:${h.id}`,
      collectionId,
      collectionName: meta.titleEn,
      hadithNumber: h.idInBook,
      arabicText: h.arabic || '',
      englishText: h.english?.text || '',
      narrator: rawNarrator && rawNarrator.length > 0 ? rawNarrator : 'See Isnad / Hadith text',
      bookName: meta.titleEn,
      chapterNumber: String(h.chapterId),
      chapterTitle,
      chapterTitleAr: chInfo?.arabic,
      gradeTier: 'unspecified',
      gradeLabel: 'Grade Not Specified in Archive',
      gradeDetails: [],
      sourceReference: `${meta.titleEn}, Hadith ${h.idInBook}`,
      attributionCredits: 'Arabic & English digitized archive via AhmedBaset/hadith-json (Sunnah.com)',
    };
  });

  const parsed = { chapters, hadiths };
  ahmedBookCache.set(ahmedPath, parsed);
  return parsed;
}

export { HADITH_COLLECTIONS };
