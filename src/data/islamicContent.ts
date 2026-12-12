export interface DuaItem {
  id: string;
  category: 'Daily' | 'Quranic' | 'Protection' | 'Ramadan';
  titleMl: string;
  titleEn: string;
  arabic: string;
  transliteration: string;
  malayalam: string;
  reference: string;
}

export const DAILY_DUAS: DuaItem[] = [
  {
    id: 'rabbana-hasanah',
    category: 'Quranic',
    titleMl: 'ഇഹപര നന്മയ്ക്കുള്ള പ്രാർത്ഥന',
    titleEn: 'Good in This World & the Hereafter',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbana aatina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-naar',
    malayalam: 'ഞങ്ങളുടെ നാഥാ, ഞങ്ങൾക്ക് ഇഹലോകത്ത് നന്മയും പരലോകത്ത് നന്മയും നൽകേണമേ. നരകശിക്ഷയിൽ നിന്ന് ഞങ്ങളെ കാത്തുരക്ഷിക്കുകയും ചെയ്യേണമേ.',
    reference: 'Al-Quran 2:201',
  },
  {
    id: 'knowledge-ilm',
    category: 'Quranic',
    titleMl: 'അറിവ് വർദ്ധിക്കാനുള്ള പ്രാർത്ഥന',
    titleEn: 'Increase in Beneficial Knowledge',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: 'Rabbi zidni ilma',
    malayalam: 'എന്റെ രക്ഷിതാവേ, എനിക്ക് നീ ജ്ഞാനം വർദ്ധിപ്പിച്ചു തരേണമേ.',
    reference: 'Al-Quran 20:114',
  },
  {
    id: 'parents-mercy',
    category: 'Quranic',
    titleMl: 'മാതാപിതാക്കൾക്കുള്ള പ്രാർത്ഥന',
    titleEn: 'Mercy for Parents',
    arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-hamhuma kama rabbayani sagheera',
    malayalam: 'എന്റെ രക്ഷിതാവേ, ചെറുപ്പത്തിൽ അവർ ഇരുവരും എന്നെ പോറ്റി വളർത്തിയത് പോലെ അവരോട് നീ കരുണ കാണിക്കേണമേ.',
    reference: 'Al-Quran 17:24',
  },
  {
    id: 'guidance-heart',
    category: 'Quranic',
    titleMl: 'ഹൃദയത്തിന് നേർവഴിയിൽ സ്ഥിരത ലഭിക്കാൻ',
    titleEn: 'Steadfastness of the Heart',
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ',
    transliteration: 'Rabbana la tuzigh quloobana ba’da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-Wahhab',
    malayalam: 'ഞങ്ങളുടെ നാഥാ, ഞങ്ങൾക്ക് സന്മാർഗ്ഗം കാണിച്ചു തന്നതിനു ശേഷം ഞങ്ങളുടെ ഹൃദയങ്ങളെ തെറ്റിക്കരുതേ. നിന്റെ പക്കൽ നിന്നുള്ള കാരുണ്യം ഞങ്ങൾക്ക് പ്രദാനം ചെയ്യേണമേ. തീർച്ചയായും നീ അത്യുദാരനാകുന്നു.',
    reference: 'Al-Quran 3:8',
  },
  {
    id: 'morning-protection',
    category: 'Protection',
    titleMl: 'രാവിലെയും വൈകുന്നേരവുമുള്ള സംരക്ഷണ ദുആ',
    titleEn: 'Protection in Morning & Evening',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahil-ladhi la yadurru ma’as-mihi shay’un fil-ardi wa la fis-samaa’i wa Huwas-Samee’ul-Aleem',
    malayalam: 'ഭൂമിയിലോ ആകാശത്തോ ഉള്ള യാതൊന്നിനും ഉപദ്രവമേൽപ്പിക്കാൻ സാധിക്കാത്ത അല്ലാഹുവിന്റെ നാമത്തിൽ. അവൻ എല്ലാം കേൾക്കുന്നവനും അറിയുന്നവനുമാകുന്നു.',
    reference: 'Sunan Abi Dawud 5088',
  },
  {
    id: 'istighfar-yunus',
    category: 'Quranic',
    titleMl: 'പ്രയാസങ്ങളിൽ നിന്നുള്ള മോചന പ്രാർത്ഥന',
    titleEn: 'Dua of Prophet Yunus (AS) in Distress',
    arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin',
    malayalam: 'നീയല്ലാതെ യാതൊരു ആരാധ്യനുമില്ല. നീ എത്രയോ പരിശുദ്ധൻ! തീർച്ചയായും ഞാൻ അക്രമികളിൽ പെട്ടുപോയിരിക്കുന്നു.',
    reference: 'Al-Quran 21:87',
  },
  {
    id: 'dhikr-help',
    category: 'Daily',
    titleMl: 'ദൈവസ്മരണയ്ക്കും ആരാധനയ്ക്കും സഹായം തേടൽ',
    titleEn: 'Help in Remembrance & Gratitude',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
    malayalam: 'അല്ലാഹുവേ, നിന്നെ സ്മരിക്കാനും നിനക്ക് നന്ദി കാണിക്കാനും നിന്നെ ഏറ്റവും നന്നായി ആരാധിക്കാനും എന്നെ നീ സഹായിക്കേണമേ.',
    reference: 'Sunan Abi Dawud 1522',
  },
  {
    id: 'laylatul-qadr',
    category: 'Ramadan',
    titleMl: 'ലൈലത്തുൽ ഖദ്റിലെ പ്രത്യേക ദുആ',
    titleEn: 'Dua for Laylatul Qadr',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: "Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni",
    malayalam: 'അല്ലാഹുവേ, തീർച്ചയായും നീ മാപ്പ് നൽകുന്നവനും മാപ്പ് ഇഷ്ടപ്പെടുന്നവനുമാണ്; അതിനാൽ എനിക്ക് നീ മാപ്പ് നൽകേണമേ.',
    reference: 'Jami` at-Tirmidhi 3513',
  },
  {
    id: 'iftar-dua',
    category: 'Ramadan',
    titleMl: 'നോമ്പ് തുറക്കുമ്പോഴുള്ള ദുആ',
    titleEn: 'Dua Upon Breaking the Fast (Iftar)',
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    transliteration: 'Dhahabadh-dhama’u wabtallatil-‘urooqu wa thabatal-ajru in sha’Allah',
    malayalam: 'ദാഹം ശമിച്ചു, ഞരമ്പുകൾ നനഞ്ഞു, അല്ലാഹു ഉദ്ദേശിച്ചാൽ പ്രതിഫലം സ്ഥിരപ്പെടുകയും ചെയ്തു.',
    reference: 'Sunan Abi Dawud 2357',
  },
];

export interface TasbeehPreset {
  id: string;
  arabic: string;
  transliteration: string;
  malayalam: string;
  defaultTarget: number;
}

export const TASBEEH_PRESETS: TasbeehPreset[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    malayalam: 'അല്ലാഹു എത്രയോ പരിശുദ്ധൻ',
    defaultTarget: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    malayalam: 'സർവ്വസ്തുതിയും അല്ലാഹുവിന്',
    defaultTarget: 33,
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    malayalam: 'അല്ലാഹു ഏറ്റവും വലിയവൻ',
    defaultTarget: 33,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    malayalam: 'അല്ലാഹുവിനോട് ഞാൻ പാപമോചനം തേടുന്നു',
    defaultTarget: 100,
  },
  {
    id: 'tahlil',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illAllah',
    malayalam: 'അല്ലാഹുവല്ലാതെ ആരാധ്യനില്ല',
    defaultTarget: 100,
  },
];

export interface ProphetStory {
  id: string;
  nameMl: string;
  nameEn: string;
  arabicName: string;
  titleMl: string;
  summaryMl: string;
  lessonsMl: string[];
  surahNumber: number;
  surahRefLabel: string;
}

export const PROPHET_STORIES: ProphetStory[] = [
  {
    id: 'adam',
    nameMl: 'ആദം നബി (അ)',
    nameEn: 'Prophet Adam (AS)',
    arabicName: 'آدَمُ عَلَيْهِ السَّلَامُ',
    titleMl: 'ആദ്യ മനുഷ്യനും ഭൂമിയിലെ ഖലീഫയും',
    summaryMl:
      'മനുഷ്യകുലത്തിന്റെ പിതാവായ ആദം നബി (അ) യെ അല്ലാഹു മണ്ണിൽ നിന്ന് സൃഷ്ടിക്കുകയും സകല വസ്തുക്കളുടെയും നാമങ്ങൾ പഠിപ്പിക്കുകയും ചെയ്തു. തെറ്റു പറ്റിയപ്പോൾ അല്ലാഹുവിലേക്ക് പശ്ചാത്തപിച്ചു മടങ്ങിയതിലൂടെ പാപമോചനത്തിന്റെ മാതൃക നമുക്ക് കാണിച്ചുതന്നു.',
    lessonsMl: [
      'അഹങ്കാരം നാശത്തിലേക്കും വിനയവും പശ്ചാത്താപവും അല്ലാഹുവിന്റെ കാരുണ്യത്തിലേക്കും നയിക്കുന്നു.',
      'മനുഷ്യന് അല്ലാഹു നൽകിയ ഏറ്റവും വലിയ അനുഗ്രഹമാണ് വിജ്ഞാനവും വിവേകവും.',
    ],
    surahNumber: 2,
    surahRefLabel: 'Surah Al-Baqara (2:30–37)',
  },
  {
    id: 'nuh',
    nameMl: 'നൂഹ് നബി (അ)',
    nameEn: 'Prophet Nuh (AS)',
    arabicName: 'نُوحٌ عَلَيْهِ السَّلَامُ',
    titleMl: 'ക്ഷമയുടെയും സത്യപ്രബോധനത്തിന്റെയും പ്രവാചകൻ',
    summaryMl:
      '950 വർഷക്കാലം തന്റെ ജനതയെ ഏകദൈവ വിശ്വാസത്തിലേക്ക് ക്ഷണിച്ച പ്രവാചകനാണ് നൂഹ് നബി (അ). കടുത്ത പരിഹാസങ്ങൾക്കിടയിലും തളരാതെ പ്രബോധനം തുടർന്നു. അല്ലാഹുവിന്റെ കൽപ്പനപ്രകാരം കപ്പൽ നിർമ്മിച്ച് വിശ്വാസികളെ മഹാപ്രളയത്തിൽ നിന്ന് രക്ഷപ്പെടുത്തി.',
    lessonsMl: [
      'സത്യമാർഗ്ഗത്തിൽ ക്ഷമയോടും സ്ഥിരതയോടും നിലകൊള്ളുക.',
      'ദുരിതങ്ങളിൽ വിശ്വാസികൾക്ക് അല്ലാഹുവിന്റെ സഹായം ഉറപ്പാണ്.',
    ],
    surahNumber: 71,
    surahRefLabel: 'Surah Nooh (71:1–28)',
  },
  {
    id: 'ibrahim',
    nameMl: 'ഇബ്റാഹീം നബി (അ)',
    nameEn: 'Prophet Ibrahim (AS)',
    arabicName: 'إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ',
    titleMl: 'ഖലീലുല്ലാഹ് — ഏകദൈവ വിശ്വാസത്തിന്റെ നേതാവ്',
    summaryMl:
      'വിഗ്രഹാരാധനയ്ക്കെതിരെ യുക്തിഭദ്രമായി നിലകൊള്ളുകയും അഗ്നികുണ്ഡത്തിലേക്ക് എറിയപ്പെട്ടപ്പോൾ അല്ലാഹുവിൽ പൂർണ്ണമായി ഭരമേൽപ്പിക്കുകയും ചെയ്ത പ്രവാചകനാണ് ഇബ്റാഹീം നബി (അ). മകൻ ഇസ്മാഈൽ (അ) നുമൊത്ത് പരിശുദ്ധ കഅ്ബയുടെ അടിത്തറ പുനർനിർമ്മിച്ചു.',
    lessonsMl: [
      'സമ്പൂർണ്ണ തവക്കുൽ (അല്ലാഹുവിൽ ഭരമേൽപ്പിക്കൽ) ഏത് പ്രതിസന്ധിയെയും തണുപ്പുള്ളതാക്കും.',
      'മക്കൾക്കും കുടുംബത്തിനും വേണ്ടി നന്മയ്ക്കും സന്മാർഗ്ഗത്തിനുമായി പ്രാർത്ഥിക്കുക.',
    ],
    surahNumber: 14,
    surahRefLabel: 'Surah Ibrahim (14:35–41)',
  },
  {
    id: 'yusuf',
    nameMl: 'യൂസുഫ് നബി (അ)',
    nameEn: 'Prophet Yusuf (AS)',
    arabicName: 'يُوسُفُ عَلَيْهِ السَّلَامُ',
    titleMl: 'സഹനത്തിന്റെയും മാപ്പിന്റെയും മനോഹര ചരിത്രം',
    summaryMl:
      'സഹോദരന്മാരാൽ കിണറ്റിൽ തള്ളപ്പെടുകയും അടിമയായി വിൽക്കപ്പെടുകയും നിരപരാധിയായി ജയിലിലടക്കപ്പെടുകയും ചെയ്ത യൂസുഫ് നബി (അ), ഒടുവിൽ ഈജിപ്തിന്റെ ഖജനാവ് മന്ത്രിയായി ഉയർത്തപ്പെട്ടു. തന്നെ ദ്രോഹിച്ച സഹോദരന്മാർക്ക് ഉദാരമായി മാപ്പ് നൽകി.',
    lessonsMl: [
      'ക്ഷമയും ആത്മസംയമനവും കഠിനമായ പരീക്ഷണങ്ങളെ വിജയത്തിലേക്ക് നയിക്കും.',
      'പ്രതികാരം ചെയ്യാൻ കഴിയുന്ന അവസ്ഥയിലും മാപ്പ് നൽകുന്നതാണ് ശ്രേഷ്ഠത.',
    ],
    surahNumber: 12,
    surahRefLabel: 'Surah Yusuf (12:1–111)',
  },
  {
    id: 'musa',
    nameMl: 'മൂസാ നബി (അ)',
    nameEn: 'Prophet Musa (AS)',
    arabicName: 'مُوسَىٰ عَلَيْهِ السَّلَامُ',
    titleMl: 'ഫിർഔനിന്റെ ക്രൂരതയിൽ നിന്ന് ഒരു ജനതയെ മോചിപ്പിച്ച പ്രവാചകൻ',
    summaryMl:
      'അഹങ്കാരിയായ ഫിർഔനിന്റെ കൊട്ടാരത്തിൽ വളർന്ന്, പിന്നീട് തൗറാത്ത് എന്ന വേദഗ്രന്ഥം ലഭിച്ച പ്രവാചകനാണ് മൂസാ നബി (അ). അടിച്ചമർത്തപ്പെട്ട ഇസ്രായേൽ സന്തതികളെ ചെങ്കടൽ പിളർത്തി അല്ലാഹുവിന്റെ സഹായത്താൽ രക്ഷപ്പെടുത്തി.',
    lessonsMl: [
      'സത്യം എത്ര ദുർബലമാണെന്ന് തോന്നിയാലും അല്ലാഹുവിന്റെ സഹായത്താൽ അത് അസത്യത്തെ ജയിക്കും.',
      'ഏത് അധികാരത്തേക്കാളും വലുതാണ് സ്രഷ്ടാവിന്റെ സംരക്ഷണം.',
    ],
    surahNumber: 20,
    surahRefLabel: 'Surah Taa-Haa (20:9–98)',
  },
  {
    id: 'muhammad',
    nameMl: 'മുഹമ്മദ് നബി (സ)',
    nameEn: 'Prophet Muhammad ﷺ',
    arabicName: 'مُحَمَّدٌ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    titleMl: 'സകല ലോകർക്കും കാരുണ്യമായി അയക്കപ്പെട്ട അന്ത്യപ്രവാചകൻ',
    summaryMl:
      'മക്കയിലെ ഹിറാ ഗുഹയിൽ വെച്ച് വിശുദ്ധ ഖുർആനിന്റെ ആദ്യ വചനങ്ങൾ ("വായിക്കുക") അവതരിക്കപ്പെട്ടതുമുതൽ, മദീനയിൽ നീതിയിലും കാരുണ്യത്തിലും അധിഷ്ഠിതമായ സമൂഹം കെട്ടിപ്പടുത്തതുവരെ മാനവരാശിക്ക് സമ്പൂർണ്ണ മാതൃക കാണിച്ചുതന്ന അന്ത്യപ്രവാചകൻ.',
    lessonsMl: [
      'കാരുണ്യവും സത്യസന്ധതയും വിനയവുമാണ് ഇസ്‌ലാമിന്റെ ജീവൻ.',
      'വിശുദ്ധ ഖുർആനും നബിചര്യയും മുറുകെ പിടിക്കുന്നവർ ഒരിക്കലും വഴിപിഴക്കുകയില്ല.',
    ],
    surahNumber: 96,
    surahRefLabel: 'Surah Al-Alaq (96:1–5) & Al-Anbiyaa (21:107)',
  },
];

export type LocationRegionGroup =
  | 'Kerala (All 14 Districts)'
  | 'Indian States & Union Territories'
  | 'GCC & Global Cities';

export interface CityPreset {
  label: string;
  city: string;
  state: string;
  country: string;
  region: LocationRegionGroup;
  lat: number;
  lon: number;
  method: number;
}

export const CITY_PRESETS: CityPreset[] = [
  // Kerala — All 14 Districts
  { label: 'Kozhikode, Kerala', city: 'Kozhikode', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 11.2588, lon: 75.7804, method: 1 },
  { label: 'Malappuram, Kerala', city: 'Malappuram', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 11.0510, lon: 76.0711, method: 1 },
  { label: 'Kasaragod, Kerala', city: 'Kasaragod', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 12.4996, lon: 74.9869, method: 1 },
  { label: 'Kannur, Kerala', city: 'Kannur', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 11.8745, lon: 75.3704, method: 1 },
  { label: 'Wayanad (Kalpetta), Kerala', city: 'Kalpetta', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 11.6103, lon: 76.0828, method: 1 },
  { label: 'Palakkad, Kerala', city: 'Palakkad', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 10.7867, lon: 76.6548, method: 1 },
  { label: 'Thrissur, Kerala', city: 'Thrissur', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 10.5276, lon: 76.2144, method: 1 },
  { label: 'Ernakulam (Kochi), Kerala', city: 'Kochi', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 9.9312, lon: 76.2673, method: 1 },
  { label: 'Idukki (Thodupuzha), Kerala', city: 'Thodupuzha', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 9.8959, lon: 76.7184, method: 1 },
  { label: 'Kottayam, Kerala', city: 'Kottayam', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 9.5916, lon: 76.5222, method: 1 },
  { label: 'Alappuzha, Kerala', city: 'Alappuzha', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 9.4981, lon: 76.3388, method: 1 },
  { label: 'Pathanamthitta, Kerala', city: 'Pathanamthitta', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 9.2648, lon: 76.7870, method: 1 },
  { label: 'Kollam, Kerala', city: 'Kollam', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 8.8932, lon: 76.6141, method: 1 },
  { label: 'Thiruvananthapuram, Kerala', city: 'Thiruvananthapuram', state: 'Kerala', country: 'India', region: 'Kerala (All 14 Districts)', lat: 8.5241, lon: 76.9366, method: 1 },

  // All Other Indian States & Union Territories
  { label: 'Tamil Nadu — Chennai', city: 'Chennai', state: 'Tamil Nadu', country: 'India', region: 'Indian States & Union Territories', lat: 13.0827, lon: 80.2707, method: 1 },
  { label: 'Karnataka — Bengaluru', city: 'Bengaluru', state: 'Karnataka', country: 'India', region: 'Indian States & Union Territories', lat: 12.9716, lon: 77.5946, method: 1 },
  { label: 'Karnataka — Mangaluru', city: 'Mangaluru', state: 'Karnataka', country: 'India', region: 'Indian States & Union Territories', lat: 12.9141, lon: 74.8560, method: 1 },
  { label: 'Telangana — Hyderabad', city: 'Hyderabad', state: 'Telangana', country: 'India', region: 'Indian States & Union Territories', lat: 17.3850, lon: 78.4867, method: 1 },
  { label: 'Andhra Pradesh — Visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', region: 'Indian States & Union Territories', lat: 17.6868, lon: 83.2185, method: 1 },
  { label: 'Maharashtra — Mumbai', city: 'Mumbai', state: 'Maharashtra', country: 'India', region: 'Indian States & Union Territories', lat: 19.0760, lon: 72.8777, method: 1 },
  { label: 'Maharashtra — Pune', city: 'Pune', state: 'Maharashtra', country: 'India', region: 'Indian States & Union Territories', lat: 18.5204, lon: 73.8567, method: 1 },
  { label: 'Delhi — New Delhi', city: 'New Delhi', state: 'Delhi', country: 'India', region: 'Indian States & Union Territories', lat: 28.6139, lon: 77.2090, method: 1 },
  { label: 'Uttar Pradesh — Lucknow', city: 'Lucknow', state: 'Uttar Pradesh', country: 'India', region: 'Indian States & Union Territories', lat: 26.8467, lon: 80.9462, method: 1 },
  { label: 'Bihar — Patna', city: 'Patna', state: 'Bihar', country: 'India', region: 'Indian States & Union Territories', lat: 25.5941, lon: 85.1376, method: 1 },
  { label: 'West Bengal — Kolkata', city: 'Kolkata', state: 'West Bengal', country: 'India', region: 'Indian States & Union Territories', lat: 22.5726, lon: 88.3639, method: 1 },
  { label: 'Gujarat — Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', country: 'India', region: 'Indian States & Union Territories', lat: 23.0225, lon: 72.5714, method: 1 },
  { label: 'Rajasthan — Jaipur', city: 'Jaipur', state: 'Rajasthan', country: 'India', region: 'Indian States & Union Territories', lat: 26.9124, lon: 75.7873, method: 1 },
  { label: 'Madhya Pradesh — Bhopal', city: 'Bhopal', state: 'Madhya Pradesh', country: 'India', region: 'Indian States & Union Territories', lat: 23.2599, lon: 77.4126, method: 1 },
  { label: 'Punjab — Chandigarh / Amritsar', city: 'Amritsar', state: 'Punjab', country: 'India', region: 'Indian States & Union Territories', lat: 31.6340, lon: 74.8723, method: 1 },
  { label: 'Haryana — Gurugram', city: 'Gurugram', state: 'Haryana', country: 'India', region: 'Indian States & Union Territories', lat: 28.4595, lon: 77.0266, method: 1 },
  { label: 'Jammu & Kashmir — Srinagar', city: 'Srinagar', state: 'Jammu & Kashmir', country: 'India', region: 'Indian States & Union Territories', lat: 34.0837, lon: 74.7973, method: 1 },
  { label: 'Ladakh — Leh', city: 'Leh', state: 'Ladakh', country: 'India', region: 'Indian States & Union Territories', lat: 34.1526, lon: 77.5771, method: 1 },
  { label: 'Himachal Pradesh — Shimla', city: 'Shimla', state: 'Himachal Pradesh', country: 'India', region: 'Indian States & Union Territories', lat: 31.1048, lon: 77.1734, method: 1 },
  { label: 'Uttarakhand — Dehradun', city: 'Dehradun', state: 'Uttarakhand', country: 'India', region: 'Indian States & Union Territories', lat: 30.3165, lon: 78.0322, method: 1 },
  { label: 'Odisha — Bhubaneswar', city: 'Bhubaneswar', state: 'Odisha', country: 'India', region: 'Indian States & Union Territories', lat: 20.2961, lon: 85.8245, method: 1 },
  { label: 'Jharkhand — Ranchi', city: 'Ranchi', state: 'Jharkhand', country: 'India', region: 'Indian States & Union Territories', lat: 23.3441, lon: 85.3096, method: 1 },
  { label: 'Chhattisgarh — Raipur', city: 'Raipur', state: 'Chhattisgarh', country: 'India', region: 'Indian States & Union Territories', lat: 21.2514, lon: 81.6296, method: 1 },
  { label: 'Assam — Guwahati', city: 'Guwahati', state: 'Assam', country: 'India', region: 'Indian States & Union Territories', lat: 26.1445, lon: 91.7362, method: 1 },
  { label: 'Goa — Panaji', city: 'Panaji', state: 'Goa', country: 'India', region: 'Indian States & Union Territories', lat: 15.4909, lon: 73.8278, method: 1 },
  { label: 'Tripura — Agartala', city: 'Agartala', state: 'Tripura', country: 'India', region: 'Indian States & Union Territories', lat: 23.8315, lon: 91.2868, method: 1 },
  { label: 'Meghalaya — Shillong', city: 'Shillong', state: 'Meghalaya', country: 'India', region: 'Indian States & Union Territories', lat: 25.5788, lon: 91.8933, method: 1 },
  { label: 'Manipur — Imphal', city: 'Imphal', state: 'Manipur', country: 'India', region: 'Indian States & Union Territories', lat: 24.8170, lon: 93.9368, method: 1 },
  { label: 'Nagaland — Kohima', city: 'Kohima', state: 'Nagaland', country: 'India', region: 'Indian States & Union Territories', lat: 25.6751, lon: 94.1086, method: 1 },
  { label: 'Mizoram — Aizawl', city: 'Aizawl', state: 'Mizoram', country: 'India', region: 'Indian States & Union Territories', lat: 23.7271, lon: 92.7176, method: 1 },
  { label: 'Arunachal Pradesh — Itanagar', city: 'Itanagar', state: 'Arunachal Pradesh', country: 'India', region: 'Indian States & Union Territories', lat: 27.0844, lon: 93.6053, method: 1 },
  { label: 'Sikkim — Gangtok', city: 'Gangtok', state: 'Sikkim', country: 'India', region: 'Indian States & Union Territories', lat: 27.3314, lon: 88.6138, method: 1 },
  { label: 'Lakshadweep — Kavaratti', city: 'Kavaratti', state: 'Lakshadweep', country: 'India', region: 'Indian States & Union Territories', lat: 10.5669, lon: 72.6420, method: 1 },
  { label: 'Puducherry', city: 'Puducherry', state: 'Puducherry', country: 'India', region: 'Indian States & Union Territories', lat: 11.9416, lon: 79.8083, method: 1 },
  { label: 'Andaman & Nicobar — Port Blair', city: 'Port Blair', state: 'Andaman & Nicobar', country: 'India', region: 'Indian States & Union Territories', lat: 11.6234, lon: 92.7265, method: 1 },

  // GCC & Global Cities
  { label: 'Makkah, Saudi Arabia', city: 'Mecca', state: 'Makkah', country: 'Saudi Arabia', region: 'GCC & Global Cities', lat: 21.4225, lon: 39.8262, method: 4 },
  { label: 'Madinah, Saudi Arabia', city: 'Medina', state: 'Madinah', country: 'Saudi Arabia', region: 'GCC & Global Cities', lat: 24.4672, lon: 39.6112, method: 4 },
  { label: 'Riyadh, Saudi Arabia', city: 'Riyadh', state: 'Riyadh', country: 'Saudi Arabia', region: 'GCC & Global Cities', lat: 24.7136, lon: 46.6753, method: 4 },
  { label: 'Jeddah, Saudi Arabia', city: 'Jeddah', state: 'Makkah', country: 'Saudi Arabia', region: 'GCC & Global Cities', lat: 21.4858, lon: 39.1925, method: 4 },
  { label: 'Dubai, UAE', city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', region: 'GCC & Global Cities', lat: 25.2048, lon: 55.2708, method: 8 },
  { label: 'Abu Dhabi, UAE', city: 'Abu Dhabi', state: 'Abu Dhabi', country: 'United Arab Emirates', region: 'GCC & Global Cities', lat: 24.4539, lon: 54.3773, method: 8 },
  { label: 'Sharjah, UAE', city: 'Sharjah', state: 'Sharjah', country: 'United Arab Emirates', region: 'GCC & Global Cities', lat: 25.3463, lon: 55.4209, method: 8 },
  { label: 'Doha, Qatar', city: 'Doha', state: 'Doha', country: 'Qatar', region: 'GCC & Global Cities', lat: 25.2854, lon: 51.5310, method: 10 },
  { label: 'Muscat, Oman', city: 'Muscat', state: 'Muscat', country: 'Oman', region: 'GCC & Global Cities', lat: 23.5880, lon: 58.3829, method: 4 },
  { label: 'Kuwait City, Kuwait', city: 'Kuwait City', state: 'Al Asimah', country: 'Kuwait', region: 'GCC & Global Cities', lat: 29.3759, lon: 47.9774, method: 9 },
  { label: 'Manama, Bahrain', city: 'Manama', state: 'Capital', country: 'Bahrain', region: 'GCC & Global Cities', lat: 26.2285, lon: 50.5860, method: 4 },
  { label: 'Singapore', city: 'Singapore', state: 'Singapore', country: 'Singapore', region: 'GCC & Global Cities', lat: 1.3521, lon: 103.8198, method: 11 },
  { label: 'Kuala Lumpur, Malaysia', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan', country: 'Malaysia', region: 'GCC & Global Cities', lat: 3.1390, lon: 101.6869, method: 11 },
  { label: 'London, UK', city: 'London', state: 'England', country: 'United Kingdom', region: 'GCC & Global Cities', lat: 51.5072, lon: -0.1276, method: 3 },
  { label: 'New York, USA', city: 'New York', state: 'New York', country: 'United States', region: 'GCC & Global Cities', lat: 40.7128, lon: -74.0060, method: 2 },
];

