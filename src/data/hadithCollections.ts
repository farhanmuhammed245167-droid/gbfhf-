import { HadithCollectionId } from '../services/hadithApi';

export interface HadithCollectionMeta {
  id: HadithCollectionId;
  titleEn: string;
  titleMl: string;
  titleAr: string;
  compiler: string;
  sourceProvider: 'hadeethenc' | 'fawazahmed0' | 'ahmedbaset';
  fawazKey?: string;
  ahmedPath?: string;
  approxCountLabel: string;
  languagesLabel: string;
  description: string;
  consensusGradeNote?: string;
}

export const HADITH_COLLECTIONS: HadithCollectionMeta[] = [
  {
    id: 'malayalam-enc',
    titleEn: 'Malayalam Hadith Encyclopedia',
    titleMl: 'മലയാളം ഹദീസ് വിജ്ഞാനകോശം',
    titleAr: 'موسوعة الحديث النبوي',
    compiler: 'HadeethEnc.com Scholars',
    sourceProvider: 'hadeethenc',
    approxCountLabel: '3,985+ Verified Entries',
    languagesLabel: 'Arabic · Malayalam · English',
    description:
      'Authentic Prophetic traditions translated into Malayalam with Arabic text, English translation, scholarly grading, and commentary.',
  },
  {
    id: 'bukhari',
    titleEn: 'Sahih al-Bukhari',
    titleMl: 'സ്വഹീഹുൽ ബുഖാരി',
    titleAr: 'صحيح البخاري',
    compiler: 'Imam Muhammad ibn Ismail al-Bukhari',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'bukhari',
    approxCountLabel: '7,563 Records · 97 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Compiled over 16 years with stringent chain criteria; recognized across Sunni scholarship as an authentic Hadith collection.',
    consensusGradeNote: 'Sahih (Agreed Authentic Collection)',
  },
  {
    id: 'muslim',
    titleEn: 'Sahih Muslim',
    titleMl: 'സ്വഹീഹുൽ മുസ്‌ലിം',
    titleAr: 'صحيح مسلم',
    compiler: 'Imam Muslim ibn al-Hajjaj',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'muslim',
    approxCountLabel: '7,563 Records · 56 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'One of the two most authentic collections of Prophetic narrations, prized for meticulous arrangement of chains.',
    consensusGradeNote: 'Sahih (Agreed Authentic Collection)',
  },
  {
    id: 'abudawud',
    titleEn: 'Sunan Abu Dawud',
    titleMl: 'സുനനു അബീദാവൂദ്',
    titleAr: 'سنن أبي داود',
    compiler: 'Imam Abu Dawud Sulayman as-Sijistani',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'abudawud',
    approxCountLabel: '5,274 Records · 43 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Renowned Sunan focused on legal rulings (Fiqh) with per-Hadith scholar authenticity gradings.',
  },
  {
    id: 'tirmidhi',
    titleEn: 'Jami at-Tirmidhi',
    titleMl: 'ജാമിഉത്തിർമിദി',
    titleAr: 'جامع الترمذي',
    compiler: 'Imam Abu Isa Muhammad at-Tirmidhi',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'tirmidhi',
    approxCountLabel: '3,956 Records · 49 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Comprehensive Jami recording juristic opinions alongside explicit Hadith grading notes.',
  },
  {
    id: 'nasai',
    titleEn: "Sunan an-Nasa'i",
    titleMl: 'സുനനുന്നസാഈ',
    titleAr: 'سنن النسائي',
    compiler: "Imam Ahmad ibn Shu'ayb an-Nasa'i",
    sourceProvider: 'fawazahmed0',
    fawazKey: 'nasai',
    approxCountLabel: '5,758 Records · 51 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Celebrated among the Six Books for strict narrator verification and ritual law chapters.',
  },
  {
    id: 'ibnmajah',
    titleEn: 'Sunan Ibn Majah',
    titleMl: 'സുനനു ഇബ്‌നി മാജ',
    titleAr: 'سنن ابن ماجه',
    compiler: 'Imam Muhammad ibn Yazid Ibn Majah',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'ibnmajah',
    approxCountLabel: '4,341 Records · 37 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'The sixth canonical Sunan collection covering worship, etiquette, and societal rulings with scholar gradings.',
  },
  {
    id: 'malik',
    titleEn: 'Muwatta Malik',
    titleMl: 'മുവത്വ മാലിക്',
    titleAr: 'موطأ مالك',
    compiler: 'Imam Malik ibn Anas',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'malik',
    approxCountLabel: '1,858 Records · 61 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'The earliest surviving written collection of Hadith and Madinan legal practice.',
  },
  {
    id: 'ahmed',
    titleEn: 'Musnad Ahmad',
    titleMl: 'മുസ്‌നദ് അഹ്‌മദ്',
    titleAr: 'مسند الإمام أحمد بن حنبل',
    compiler: 'Imam Ahmad ibn Hanbal',
    sourceProvider: 'ahmedbaset',
    ahmedPath: 'the_9_books/ahmed.json',
    approxCountLabel: '1,374 Digitized Records',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Musnad traditions organized by Companion narrators (digitized Sunnah.com archive edition).',
  },
  {
    id: 'riyad_assalihin',
    titleEn: 'Riyad as-Salihin',
    titleMl: 'രിയാളുസ്സ്വാലിഹീൻ',
    titleAr: 'رياض الصالحين',
    compiler: 'Imam Yahya ibn Sharaf an-Nawawi',
    sourceProvider: 'ahmedbaset',
    ahmedPath: 'other_books/riyad_assalihin.json',
    approxCountLabel: '1,896 Records · 20 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Beloved compilation on sincerity, character, worship, and ethics drawn from canonical collections.',
  },
  {
    id: 'aladab_almufrad',
    titleEn: 'Al-Adab Al-Mufrad',
    titleMl: 'അൽ-അദബുൽ മുഫ്‌റദ്',
    titleAr: 'الأدب المفرد',
    compiler: 'Imam Muhammad ibn Ismail al-Bukhari',
    sourceProvider: 'ahmedbaset',
    ahmedPath: 'other_books/aladab_almufrad.json',
    approxCountLabel: '1,322 Records · 57 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Imam al-Bukhari’s dedicated volume on Islamic manners, family ties, and social kindness.',
  },
  {
    id: 'nawawi40',
    titleEn: '40 Hadith Nawawi',
    titleMl: 'നവവി 40 ഹദീസുകൾ',
    titleAr: 'الأربعون النووية',
    compiler: 'Imam Yahya ibn Sharaf an-Nawawi',
    sourceProvider: 'fawazahmed0',
    fawazKey: 'nawawi',
    approxCountLabel: '42 Foundational Records',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Concise foundational Prophetic traditions encompassing the core pillars and principles of Islam.',
    consensusGradeNote: 'Foundational Compilation (Imam an-Nawawi)',
  },
  {
    id: 'mishkat_almasabih',
    titleEn: 'Mishkat al-Masabih',
    titleMl: 'മിശ്കാതുൽ മസ്വാബീഹ്',
    titleAr: 'مشكاة المصابيح',
    compiler: 'Imam Al-Khatib at-Tabrizi',
    sourceProvider: 'ahmedbaset',
    ahmedPath: 'other_books/mishkat_almasabih.json',
    approxCountLabel: '6,285+ Records · 30 Books',
    languagesLabel: 'Arabic · English · Malayalam*',
    description:
      'Expanded revision of Masabih as-Sunnah systematically arranged across faith, worship, and transactions.',
  },
];

export function getHadithCollectionMeta(id: HadithCollectionId): HadithCollectionMeta {
  return HADITH_COLLECTIONS.find((c) => c.id === id) ?? HADITH_COLLECTIONS[0];
}
