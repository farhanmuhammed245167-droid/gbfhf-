export type MalayalamEditionId = 'ml.abdulhameed' | 'ml.karakunnu';
export type ReciterId =
  | 'ar.husary'
  | 'ar.yasseraldossari'
  | 'ar.abdurrahmaansudais'
  | 'ar.alafasy'
  | 'ar.abdulbasitmurattal';

export interface MalayalamEditionInfo {
  id: MalayalamEditionId;
  nameMl: string;
  nameEn: string;
  attribution: string;
}

export interface ReciterInfo {
  id: ReciterId;
  name: string;
  malayalamName: string;
  arabicName: string;
  origin: string;
  styleDescription: string;
}

export const MALAYALAM_EDITIONS: MalayalamEditionInfo[] = [
  {
    id: 'ml.abdulhameed',
    nameMl: 'അബ്ദുൽ ഹമീദ് & പറപ്പൂർ',
    nameEn: 'Abdul Hameed & Parappoor',
    attribution: 'Cheriyamundam Abdul Hameed Madani & Kunhi Mohammed Parappoor',
  },
  {
    id: 'ml.karakunnu',
    nameMl: 'കാരകുന്ന് & എളയാവൂർ',
    nameEn: 'Karakunnu & Elayavoor',
    attribution: 'Muhammad Karakunnu & Vanidas Elayavoor',
  },
];

export const RECITER_OPTIONS: ReciterInfo[] = [
  {
    id: 'ar.husary',
    name: 'Mahmoud Khalil Al-Husary',
    malayalamName: 'ശൈഖ് അൽ-ഹുസരി',
    arabicName: 'محمود خليل الحصري',
    origin: 'Egypt',
    styleDescription: 'Classic Tartil recitation renowned for precise Tajweed articulation.',
  },
  {
    id: 'ar.yasseraldossari',
    name: 'Yasser Al-Dosari',
    malayalamName: 'ശൈഖ് യാസിർ അദ്-ദോസരി',
    arabicName: 'ياسر الدوسري',
    origin: 'Makkah, Saudi Arabia',
    styleDescription: 'Imam of Masjid al-Haram known for deeply moving, melodious recitation.',
  },
  {
    id: 'ar.abdurrahmaansudais',
    name: 'Abdurrahmaan As-Sudais',
    malayalamName: 'ശൈഖ് അബ്ദുറഹ്മാൻ അസ്-സുദൈസ്',
    arabicName: 'عبد الرحمن السديس',
    origin: 'Makkah, Saudi Arabia',
    styleDescription: 'Chief Imam of the Grand Mosque in Makkah with unmistakable cadence.',
  },
  {
    id: 'ar.alafasy',
    name: 'Mishary Rashid Alafasy',
    malayalamName: 'ശൈഖ് മിശാരി അൽ-അഫാസി',
    arabicName: 'مشاري راشد العفاسي',
    origin: 'Kuwait',
    styleDescription: 'Grand Mosque of Kuwait reciter celebrated for crystal-clear tone.',
  },
  {
    id: 'ar.abdulbasitmurattal',
    name: "Abdul Basit 'Abd us-Samad",
    malayalamName: 'ശൈഖ് അബ്ദുൽ ബാസിത്',
    arabicName: 'عبد الباسط عبد الصمد',
    origin: 'Egypt',
    styleDescription: 'Legendary Murattal voice cherished across generations worldwide.',
  },
];

export interface AyahData {
  globalNumber: number;
  numberInSurah: number;
  arabicText: string;
  malayalamText: string;
  audioUrl: string;
  audioSecondary: string[];
  juz: number;
  page: number;
  ruku: number;
  sajda: boolean;
}

export interface SurahDetailData {
  surahNumber: number;
  arabicName: string;
  englishName: string;
  englishMeaning: string;
  revelationType: string;
  numberOfAyahs: number;
  hasBismillahHeader: boolean;
  translationId: MalayalamEditionId;
  translationAttribution: string;
  reciterId: ReciterId;
  ayahs: AyahData[];
}

interface RawApiAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  ruku: number;
  sajda: boolean | { id: number; recommended: boolean; obligatory: boolean };
  audio?: string;
  audioSecondary?: string[];
}

interface RawApiEditionData {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: RawApiAyah[];
  edition: {
    identifier: string;
    name: string;
    englishName: string;
  };
}

interface AlQuranMultiEditionResponse {
  code: number;
  status: string;
  data: RawApiEditionData[];
}

const BISMILLAH_UTHMANI = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

const surahCache = new Map<string, SurahDetailData>();

function cleanLeadingBom(text: string): string {
  return text.replace(/^\uFEFF/, '');
}

function stripSurahHeaderBismillah(surahNumber: number, rawFirstAyah: string): string {
  const cleaned = cleanLeadingBom(rawFirstAyah);
  if (surahNumber === 1 || surahNumber === 9) {
    return cleaned;
  }
  if (cleaned.startsWith(BISMILLAH_UTHMANI)) {
    const remainder = cleaned.slice(BISMILLAH_UTHMANI.length).trim();
    if (remainder.length > 0) {
      return remainder;
    }
  }
  return cleaned;
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

export async function fetchSurahDetail(
  surahNumber: number,
  translationId: MalayalamEditionId,
  reciterId: ReciterId,
  signal?: AbortSignal
): Promise<SurahDetailData> {
  const cacheKey = `${surahNumber}:${translationId}:${reciterId}`;
  const cached = surahCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const useEveryAyahDossari = reciterId === 'ar.yasseraldossari';
  const editionsQuery = useEveryAyahDossari
    ? `quran-uthmani,${translationId}`
    : `quran-uthmani,${translationId},${reciterId}`;

  const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/${editionsQuery}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Unable to fetch Surah ${surahNumber} (HTTP ${response.status}). Please check your internet connection and try again.`
    );
  }

  const json: AlQuranMultiEditionResponse = await response.json();
  const minEditions = useEveryAyahDossari ? 2 : 3;
  if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < minEditions) {
    throw new Error(`Unexpected response while loading Surah ${surahNumber}.`);
  }

  const arabicEdition =
    json.data.find((d) => d.edition.identifier === 'quran-uthmani') ?? json.data[0];
  const malayalamEdition =
    json.data.find((d) => d.edition.identifier === translationId) ?? json.data[1];
  const audioEdition = useEveryAyahDossari
    ? undefined
    : json.data.find((d) => d.edition.identifier === reciterId) ?? json.data[2];

  const editionMeta = MALAYALAM_EDITIONS.find((e) => e.id === translationId);

  const ayahs: AyahData[] = arabicEdition.ayahs.map((arAyah, idx) => {
    const mlAyah = malayalamEdition.ayahs[idx];
    const auAyah = audioEdition?.ayahs[idx];

    const arabicText =
      idx === 0
        ? stripSurahHeaderBismillah(surahNumber, arAyah.text)
        : cleanLeadingBom(arAyah.text);

    const dossariUrl = `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/${pad3(
      surahNumber
    )}${pad3(arAyah.numberInSurah)}.mp3`;

    return {
      globalNumber: arAyah.number,
      numberInSurah: arAyah.numberInSurah,
      arabicText,
      malayalamText: mlAyah ? cleanLeadingBom(mlAyah.text) : '',
      audioUrl: useEveryAyahDossari
        ? dossariUrl
        : auAyah?.audio ?? `https://cdn.islamic.network/quran/audio/128/${reciterId}/${arAyah.number}.mp3`,
      audioSecondary: useEveryAyahDossari
        ? []
        : auAyah?.audioSecondary ?? [
            `https://cdn.islamic.network/quran/audio/64/${reciterId}/${arAyah.number}.mp3`,
          ],
      juz: arAyah.juz,
      page: arAyah.page,
      ruku: arAyah.ruku,
      sajda: Boolean(arAyah.sajda),
    };
  });

  const detail: SurahDetailData = {
    surahNumber: arabicEdition.number,
    arabicName: arabicEdition.name,
    englishName: arabicEdition.englishName,
    englishMeaning: arabicEdition.englishNameTranslation,
    revelationType: arabicEdition.revelationType,
    numberOfAyahs: arabicEdition.numberOfAyahs,
    hasBismillahHeader: surahNumber !== 1 && surahNumber !== 9,
    translationId,
    translationAttribution: editionMeta?.attribution ?? malayalamEdition.edition.englishName,
    reciterId,
    ayahs,
  };

  surahCache.set(cacheKey, detail);
  return detail;
}
