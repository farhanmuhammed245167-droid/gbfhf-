import { useState, useEffect, useCallback } from 'react';
import { Navbar, ActiveView } from './components/Navbar';
import { HomeShowcaseHero } from './components/HomeShowcaseHero';
import { QarisShowcase } from './components/QarisShowcase';
import { HomeIslamicFeaturesGrid, ExploreToolsView, IslamicToolTab } from './components/IslamicFeaturesHub';
import { HomeFeaturedSurahs } from './components/HomeFeaturedSurahs';
import { SurahDirectory } from './components/SurahDirectory';
import { SurahReader } from './components/SurahReader';
import { HadithLibraryView } from './components/hadith/HadithLibraryView';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { BookmarksView } from './components/BookmarksView';
import { AboutAttributionSection } from './components/AboutAttributionSection';
import { Footer } from './components/Footer';
import { useQuranPreferences } from './hooks/useQuranStore';
import { SurahDetailData } from './services/quranApi';
import { HadithCollectionId } from './services/hadithApi';
import { HADITH_COLLECTIONS } from './data/hadithCollections';

interface RouteState {
  view: ActiveView;
  surahNumber: number;
  ayahNumber?: number;
  toolTab: IslamicToolTab;
  hadithCollectionId: HadithCollectionId;
}

const VALID_TOOL_TABS: IslamicToolTab[] = [
  'dua',
  'tasbeeh',
  'prayer',
  'qibla',
  'names',
  'stories',
  'audio',
  'ramadan',
];

function parseRouteFromUrl(): RouteState {
  const path = window.location.pathname;
  const search = new URLSearchParams(window.location.search);
  const ayahParam = Number(search.get('ayah'));
  const ayahNumber = Number.isFinite(ayahParam) && ayahParam > 0 ? ayahParam : undefined;

  const surahMatch = path.match(/^\/surah\/(\d+)/);
  if (surahMatch) {
    const num = Number(surahMatch[1]);
    if (num >= 1 && num <= 114) {
      return {
        view: 'surah',
        surahNumber: num,
        ayahNumber,
        toolTab: 'dua',
        hadithCollectionId: 'malayalam-enc',
      };
    }
  }
  if (path === '/surahs') {
    return {
      view: 'surahs',
      surahNumber: 1,
      toolTab: 'dua',
      hadithCollectionId: 'malayalam-enc',
    };
  }
  const hadithMatch = path.match(/^\/hadith(?:\/([a-z0-9_-]+))?/);
  if (hadithMatch) {
    const colId = hadithMatch[1] as HadithCollectionId | undefined;
    const validCol =
      colId && HADITH_COLLECTIONS.some((c) => c.id === colId) ? colId : 'malayalam-enc';
    return {
      view: 'hadith',
      surahNumber: 1,
      toolTab: 'dua',
      hadithCollectionId: validCol,
    };
  }
  const toolMatch = path.match(/^\/tools(?:\/([a-z]+))?/);
  if (toolMatch) {
    const maybeTab = toolMatch[1] as IslamicToolTab | undefined;
    const toolTab = maybeTab && VALID_TOOL_TABS.includes(maybeTab) ? maybeTab : 'dua';
    return {
      view: 'tools',
      surahNumber: 1,
      toolTab,
      hadithCollectionId: 'malayalam-enc',
    };
  }
  if (path === '/bookmarks') {
    return {
      view: 'bookmarks',
      surahNumber: 1,
      toolTab: 'dua',
      hadithCollectionId: 'malayalam-enc',
    };
  }
  if (path === '/about') {
    return {
      view: 'about',
      surahNumber: 1,
      toolTab: 'dua',
      hadithCollectionId: 'malayalam-enc',
    };
  }
  return {
    view: 'home',
    surahNumber: 1,
    toolTab: 'dua',
    hadithCollectionId: 'malayalam-enc',
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromUrl());
  const [searchQuery, setSearchQuery] = useState('');

  // Audio player state
  const [audioSurahData, setAudioSurahData] = useState<SurahDetailData | null>(null);
  const [audioAyahNumber, setAudioAyahNumber] = useState<number>(1);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  const {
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
  } = useQuranPreferences();

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((next: RouteState) => {
    let url = '/';
    if (next.view === 'surahs') {
      url = '/surahs';
    } else if (next.view === 'surah') {
      url = next.ayahNumber
        ? `/surah/${next.surahNumber}?ayah=${next.ayahNumber}`
        : `/surah/${next.surahNumber}`;
    } else if (next.view === 'hadith') {
      url = `/hadith/${next.hadithCollectionId}`;
    } else if (next.view === 'tools') {
      url = `/tools/${next.toolTab}`;
    } else if (next.view === 'bookmarks') {
      url = '/bookmarks';
    } else if (next.view === 'about') {
      url = '/about';
    }
    window.history.pushState(null, '', url);
    setRoute(next);
    if (next.view !== 'surah' || !next.ayahNumber) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenSurah = useCallback(
    (surahNumber: number, ayahNumber?: number) => {
      navigateTo({
        view: 'surah',
        surahNumber,
        ayahNumber,
        toolTab: route.toolTab,
        hadithCollectionId: route.hadithCollectionId,
      });
    },
    [navigateTo, route.toolTab, route.hadithCollectionId]
  );

  const handleOpenHadithCollection = useCallback(
    (collectionId: HadithCollectionId) => {
      navigateTo({
        view: 'hadith',
        surahNumber: 1,
        toolTab: route.toolTab,
        hadithCollectionId: collectionId,
      });
    },
    [navigateTo, route.toolTab]
  );

  const handleOpenTool = useCallback(
    (tab: IslamicToolTab) => {
      navigateTo({
        view: 'tools',
        surahNumber: 1,
        toolTab: tab,
        hadithCollectionId: route.hadithCollectionId,
      });
    },
    [navigateTo, route.hadithCollectionId]
  );

  const handlePlayAyah = useCallback((surahData: SurahDetailData, ayahNumber: number) => {
    setAudioSurahData(surahData);
    setAudioAyahNumber(ayahNumber);
    setIsAudioPlaying(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#11221B] dark:bg-[#06130E] dark:text-[#F1F6F3] transition-colors duration-200">
      <Navbar
        activeView={route.view}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateHome={() =>
          navigateTo({
            view: 'home',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        onNavigateSurahs={() =>
          navigateTo({
            view: 'surahs',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        onNavigateHadith={() => handleOpenHadithCollection(route.hadithCollectionId)}
        onNavigateTools={() => handleOpenTool(route.toolTab)}
        onNavigateBookmarks={() =>
          navigateTo({
            view: 'bookmarks',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
      />

      <div className="flex-1">
        {route.view === 'home' && (
          <main>
            <HomeShowcaseHero
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSearchSubmit={() =>
                navigateTo({
                  view: 'surahs',
                  surahNumber: 1,
                  toolTab: 'dua',
                  hadithCollectionId: route.hadithCollectionId,
                })
              }
              continueReading={continueReading}
              onOpenSurah={handleOpenSurah}
              onBrowseAllSurahs={() =>
                navigateTo({
                  view: 'surahs',
                  surahNumber: 1,
                  toolTab: 'dua',
                  hadithCollectionId: route.hadithCollectionId,
                })
              }
              onBrowseHadith={() => handleOpenHadithCollection('malayalam-enc')}
            />
            {searchQuery.trim().length > 0 && (
              <HomeFeaturedSurahs
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onSelectSurah={(num) => handleOpenSurah(num)}
                onBrowseAllSurahs={() =>
                  navigateTo({
                    view: 'surahs',
                    surahNumber: 1,
                    toolTab: 'dua',
                    hadithCollectionId: route.hadithCollectionId,
                  })
                }
              />
            )}
            <QarisShowcase
              selectedReciterId={reciterId}
              translationId={translationId}
              activeAudioSurah={audioSurahData?.surahNumber ?? null}
              activeAudioReciterId={audioSurahData?.reciterId ?? null}
              isAudioPlaying={isAudioPlaying}
              onSelectReciter={setReciterId}
              onPlaySample={handlePlayAyah}
              onTogglePlayPause={() => setIsAudioPlaying((p) => !p)}
            />
            <HomeIslamicFeaturesGrid onOpenTool={handleOpenTool} />
          </main>
        )}

        {route.view === 'surahs' && (
          <SurahDirectory
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={() => setSearchQuery('')}
            onSelectSurah={(num) => handleOpenSurah(num)}
            onBackHome={() =>
              navigateTo({
                view: 'home',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
          />
        )}

        {route.view === 'hadith' && (
          <HadithLibraryView
            initialCollectionId={route.hadithCollectionId}
            isHadithBookmarked={isHadithBookmarked}
            onToggleHadithBookmark={toggleHadithBookmark}
            onBackHome={() =>
              navigateTo({
                view: 'home',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
          />
        )}

        {route.view === 'tools' && (
          <ExploreToolsView
            activeTab={route.toolTab}
            onChangeTab={(tab) => handleOpenTool(tab)}
            onBackHome={() =>
              navigateTo({
                view: 'home',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
            onOpenSurah={(num) => handleOpenSurah(num)}
            selectedReciterId={reciterId}
            translationId={translationId}
            onSelectReciter={setReciterId}
            activeAudioSurah={audioSurahData?.surahNumber ?? null}
            activeAudioReciterId={audioSurahData?.reciterId ?? null}
            isAudioPlaying={isAudioPlaying}
            onPlaySurah={handlePlayAyah}
            onTogglePlayPause={() => setIsAudioPlaying((p) => !p)}
          />
        )}

        {route.view === 'surah' && (
          <SurahReader
            surahNumber={route.surahNumber}
            initialAyah={route.ayahNumber}
            arabicFontSize={arabicFontSize}
            onChangeFontSize={setArabicFontSize}
            translationId={translationId}
            onChangeTranslation={setTranslationId}
            reciterId={reciterId}
            onChangeReciter={setReciterId}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
            continueReading={continueReading}
            onUpdateContinueReading={updateContinueReading}
            activeAudioSurah={audioSurahData?.surahNumber ?? null}
            activeAudioAyah={audioSurahData ? audioAyahNumber : null}
            isAudioPlaying={isAudioPlaying}
            onPlayAyah={handlePlayAyah}
            onTogglePlayPause={() => setIsAudioPlaying((p) => !p)}
            onSelectSurah={handleOpenSurah}
            onBackHome={() =>
              navigateTo({
                view: 'surahs',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
          />
        )}

        {route.view === 'bookmarks' && (
          <BookmarksView
            bookmarks={bookmarks}
            hadithBookmarks={hadithBookmarks}
            onOpenAyah={(s, a) => handleOpenSurah(s, a)}
            onRemoveBookmark={removeBookmark}
            onRemoveHadithBookmark={removeHadithBookmark}
            onOpenHadithLibrary={() => handleOpenHadithCollection('malayalam-enc')}
            onBackHome={() =>
              navigateTo({
                view: 'surahs',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
          />
        )}

        {route.view === 'about' && (
          <AboutAttributionSection
            onBackHome={() =>
              navigateTo({
                view: 'home',
                surahNumber: 1,
                toolTab: 'dua',
                hadithCollectionId: route.hadithCollectionId,
              })
            }
          />
        )}
      </div>

      <Footer
        onNavigateHome={() =>
          navigateTo({
            view: 'home',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        onNavigateSurahs={() =>
          navigateTo({
            view: 'surahs',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        onNavigateHadith={() => handleOpenHadithCollection(route.hadithCollectionId)}
        onNavigateTools={() => handleOpenTool(route.toolTab)}
        onNavigateBookmarks={() =>
          navigateTo({
            view: 'bookmarks',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        onNavigateAbout={() =>
          navigateTo({
            view: 'about',
            surahNumber: 1,
            toolTab: 'dua',
            hadithCollectionId: route.hadithCollectionId,
          })
        }
        hasActiveAudio={Boolean(audioSurahData)}
      />

      {audioSurahData && (
        <AudioPlayerBar
          surahData={audioSurahData}
          currentAyahNumber={audioAyahNumber}
          isPlaying={isAudioPlaying}
          onSetIsPlaying={setIsAudioPlaying}
          onChangeAyah={(ayahNum) => setAudioAyahNumber(ayahNum)}
          onClose={() => {
            setIsAudioPlaying(false);
            setAudioSurahData(null);
          }}
        />
      )}
    </div>
  );
}
