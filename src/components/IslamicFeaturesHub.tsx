import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  Clock,
  Compass,
  Headphones,
  HeartHandshake,
  MoonStar,
  Repeat,
  Sparkles,
} from 'lucide-react';
import {
  MalayalamEditionId,
  ReciterId,
  SurahDetailData,
} from '../services/quranApi';
import { DailyDuaSection } from './features/DailyDuaSection';
import { DigitalTasbeehSection } from './features/DigitalTasbeehSection';
import { PrayerTimesSection } from './features/PrayerTimesSection';
import { QiblaCompassSection } from './features/QiblaCompassSection';
import { NamesOfAllahSection } from './features/NamesOfAllahSection';
import { IslamicStoriesSection } from './features/IslamicStoriesSection';
import { QuranAudioHubSection } from './features/QuranAudioHubSection';
import { RamadanCornerSection } from './features/RamadanCornerSection';

export type IslamicToolTab =
  | 'dua'
  | 'tasbeeh'
  | 'prayer'
  | 'qibla'
  | 'names'
  | 'stories'
  | 'audio'
  | 'ramadan';

export const ISLAMIC_FEATURE_CARDS: Array<{
  id: IslamicToolTab;
  titleEn: string;
  titleMl: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dua',
    titleEn: 'Daily Dua',
    titleMl: 'ദിവസവും പുതിയ ദുആ',
    description: 'Authentic Quranic and Prophetic supplications in Arabic and Malayalam.',
    icon: HeartHandshake,
  },
  {
    id: 'tasbeeh',
    titleEn: 'Digital Tasbeeh',
    titleMl: 'ഓൺലൈൻ തസ്ബീഹ് കൗണ്ടർ',
    description: 'Interactive dhikr counter with 33/99/100 targets and saved totals.',
    icon: Repeat,
  },
  {
    id: 'prayer',
    titleEn: 'Prayer Times',
    titleMl: 'അഞ്ച് നേരത്തെ നമസ്കാര സമയം',
    description: 'Live daily Salah timings for Kerala, Makkah, and your GPS location.',
    icon: Clock,
  },
  {
    id: 'qibla',
    titleEn: 'Qibla Compass',
    titleMl: 'ഖിബ്‌ല ദിശ',
    description: 'Exact direction and distance to the Ka’bah with compass dial.',
    icon: Compass,
  },
  {
    id: 'names',
    titleEn: '99 Names of Allah',
    titleMl: 'അല്ലാഹുവിന്റെ 99 നാമങ്ങളും അർത്ഥവും',
    description: 'Complete Asma ul Husna with Arabic calligraphy and Malayalam meanings.',
    icon: Sparkles,
  },
  {
    id: 'stories',
    titleEn: 'Islamic Stories',
    titleMl: 'പ്രവാചകന്മാരുടെ ചരിത്രങ്ങൾ',
    description: 'Quranic narratives and lessons from the lives of the Prophets.',
    icon: BookOpenText,
  },
  {
    id: 'audio',
    titleEn: 'Quran Audio',
    titleMl: 'ഖുർആൻ പാരായണം',
    description: 'Listen to all 114 Surahs recited by 5 renowned Qaris.',
    icon: Headphones,
  },
  {
    id: 'ramadan',
    titleEn: 'Ramadan Corner',
    titleMl: 'റമദാൻ പ്രത്യേക വിഭാഗം',
    description: 'Suhoor & Iftar timings, Ramadan Duas, and 30-Juz Khatam tracker.',
    icon: MoonStar,
  },
];

interface HomeIslamicFeaturesGridProps {
  onOpenTool: (tab: IslamicToolTab) => void;
}

export const HomeIslamicFeaturesGrid: React.FC<HomeIslamicFeaturesGridProps> = ({
  onOpenTool,
}) => {
  return (
    <section
      id="features"
      aria-label="Islamic Knowledge & Worship Tools"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
          Islamic Tools &amp; Knowledge
        </h2>
        <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
          ദൈനംദിന ആരാധനകൾക്കും ഇസ്‌ലാമിക വിജ്ഞാനത്തിനുമായി 8 പ്രത്യേക വിഭാഗങ്ങൾ
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ISLAMIC_FEATURE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenTool(card.id)}
              className="group text-left rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/55 dark:hover:border-[#D4AF37]/55 hover:bg-[#F8FBF9] dark:hover:bg-[#102A20] p-5 flex flex-col justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-900/8 dark:bg-[#133829] border border-emerald-900/10 dark:border-[#D4AF37]/20 flex items-center justify-center mb-4">
                  <Icon
                    className="w-5 h-5 text-emerald-800 dark:text-[#E5C158]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] group-hover:text-emerald-800 dark:group-hover:text-[#E5C158] transition-colors">
                  {card.titleEn}
                </h3>
                <p className="font-malayalam text-xs font-medium text-[#9A6F1E] dark:text-[#E5C158] mt-0.5">
                  {card.titleMl}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-emerald-900/65 dark:text-emerald-200/65">
                  {card.description}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 group-hover:translate-x-0.5 transition-transform">
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

interface ExploreToolsViewProps {
  activeTab: IslamicToolTab;
  onChangeTab: (tab: IslamicToolTab) => void;
  onBackHome: () => void;
  onOpenSurah: (surahNumber: number) => void;
  selectedReciterId: ReciterId;
  translationId: MalayalamEditionId;
  onSelectReciter: (id: ReciterId) => void;
  activeAudioSurah: number | null;
  activeAudioReciterId: ReciterId | null;
  isAudioPlaying: boolean;
  onPlaySurah: (surahData: SurahDetailData, ayahNumber: number) => void;
  onTogglePlayPause: () => void;
}

export const ExploreToolsView: React.FC<ExploreToolsViewProps> = ({
  activeTab,
  onChangeTab,
  onBackHome,
  onOpenSurah,
  selectedReciterId,
  translationId,
  onSelectReciter,
  activeAudioSurah,
  activeAudioReciterId,
  isAudioPlaying,
  onPlaySurah,
  onTogglePlayPause,
}) => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-200/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Horizontal Tool Switcher Tabs */}
      <nav
        aria-label="Islamic Tools Navigation"
        className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-emerald-950/10 dark:border-emerald-200/10"
      >
        {ISLAMIC_FEATURE_CARDS.map((card) => {
          const active = activeTab === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onChangeTab(card.id)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]'
                  : 'bg-white dark:bg-[#0B1F17] border border-emerald-950/10 dark:border-emerald-200/12 text-emerald-900 dark:text-emerald-100 hover:border-[#B48327]/50'
              }`}
            >
              {card.titleEn}
            </button>
          );
        })}
      </nav>

      {/* Active Feature Section */}
      <section aria-live="polite">
        {activeTab === 'dua' && <DailyDuaSection />}
        {activeTab === 'tasbeeh' && <DigitalTasbeehSection />}
        {activeTab === 'prayer' && <PrayerTimesSection />}
        {activeTab === 'qibla' && <QiblaCompassSection />}
        {activeTab === 'names' && <NamesOfAllahSection />}
        {activeTab === 'stories' && <IslamicStoriesSection onOpenSurah={onOpenSurah} />}
        {activeTab === 'audio' && (
          <QuranAudioHubSection
            selectedReciterId={selectedReciterId}
            translationId={translationId}
            onSelectReciter={onSelectReciter}
            activeAudioSurah={activeAudioSurah}
            activeAudioReciterId={activeAudioReciterId}
            isAudioPlaying={isAudioPlaying}
            onPlaySurah={onPlaySurah}
            onTogglePlayPause={onTogglePlayPause}
            onOpenSurah={onOpenSurah}
          />
        )}
        {activeTab === 'ramadan' && <RamadanCornerSection />}
      </section>
    </main>
  );
};
