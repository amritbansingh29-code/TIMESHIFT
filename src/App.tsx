import { useState, useEffect, useMemo, useCallback } from 'react';
import type { BookmarkItem, ZoneId } from './types/timeshift';
import { formatDecadeRange, PRESENT_DECADE, snapToDecade } from './utils/chrono';
import { CosmicCanvas } from './components/CosmicCanvas';
import { WarpOverlay } from './components/WarpOverlay';
import { Navbar } from './components/Navbar';
import { HeroLanding } from './components/HeroLanding';
import { ZoneBeforeHumanity } from './components/ZoneBeforeHumanity';
import { ZoneFourYugas } from './components/ZoneFourYugas';
import { ZoneIndiaAges } from './components/ZoneIndiaAges';
import { ZoneWorldDecade } from './components/ZoneWorldDecade';
import { ZoneFutureEarth } from './components/ZoneFutureEarth';
import { HistoricalMapExplorer } from './components/HistoricalMapExplorer';
import { ImageGallery } from './components/ImageGallery';
import { SourceVault } from './components/SourceVault';
import { SearchModal } from './components/SearchModal';
import { TimeQuiz } from './components/TimeQuiz';
import { JourneyModal } from './components/JourneyModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { ImageLightbox } from './components/ImageLightbox';
import { ClosingManifesto } from './components/ClosingManifesto';

const BOOKMARKS_KEY = 'timeshift_bookmarks_v1';

export function App() {
  const [activeZone, setActiveZone] = useState<ZoneId>('home');
  const [activeDecade, setActiveDecade] = useState<number>(PRESENT_DECADE);
  const [selectedYugaId, setSelectedYugaId] = useState<'satya' | 'treta' | 'dwapara' | 'kali'>(
    'satya'
  );
  const [mapEpochId, setMapEpochId] = useState<string>('map-maurya');

  const [searchOpen, setSearchOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [lightboxMediaId, setLightboxMediaId] = useState<string | null>(null);

  const [warpActive, setWarpActive] = useState(false);
  const [warpLabel, setWarpLabel] = useState('');

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  // Ctrl+K / Cmd+K global shortcut for Search Through Time
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setLightboxMediaId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerWarp = useCallback((label: string) => {
    setWarpLabel(label);
    setWarpActive(true);
    setTimeout(() => setWarpActive(false), 380);
  }, []);

  const navigateZone = useCallback(
    (zone: ZoneId, optionalDecade?: number) => {
      if (optionalDecade !== undefined) {
        setActiveDecade(snapToDecade(optionalDecade));
      }
      if (zone !== activeZone) {
        const zoneTitleMap: Record<ZoneId, string> = {
          home: 'Chronosphere Portal',
          'before-humanity': 'Zone 01 · Before Humanity',
          'four-yugas': 'Zone 02 · The Four Yugas',
          'india-ages': 'Zone 03 · Bharat Ages',
          'world-decade': formatDecadeRange(optionalDecade ?? activeDecade),
          'future-earth': 'Zone 05 · Future Earth 2300',
          vault: 'Historical Source Vault',
          gallery: 'Historical Image Gallery',
          maps: 'Historical Map Explorer'
        };
        triggerWarp(zoneTitleMap[zone]);
      }
      setActiveZone(zone);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeZone, activeDecade, triggerWarp]
  );

  const jumpDecade = useCallback(
    (decadeStart: number, targetZone: ZoneId = 'world-decade') => {
      const snapped = snapToDecade(decadeStart);
      setActiveDecade(snapped);
      triggerWarp(formatDecadeRange(snapped));
      setActiveZone(targetZone);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [triggerWarp]
  );

  const bookmarkedIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);

  const toggleBookmark = useCallback(
    (entry: Omit<BookmarkItem, 'savedAt'>) => {
      setBookmarks((prev) => {
        if (prev.some((b) => b.id === entry.id)) {
          return prev.filter((b) => b.id !== entry.id);
        }
        return [
          { ...entry, savedAt: new Date().toISOString() },
          ...prev
        ];
      });
    },
    []
  );

  const currentDecadeBookmarkId = `decade-${activeDecade}`;

  const quizEraDefault =
    activeZone === 'before-humanity'
      ? 'Before Humanity'
      : activeZone === 'four-yugas'
      ? 'Four Yugas'
      : activeZone === 'india-ages'
      ? 'India Through the Ages'
      : activeZone === 'world-decade'
      ? 'World Timeline'
      : activeZone === 'future-earth'
      ? 'Future Earth'
      : 'All';

  return (
    <div className="relative min-h-screen bg-[#05070d] text-slate-100">
      <CosmicCanvas />
      <WarpOverlay active={warpActive} targetLabel={warpLabel} />

      <Navbar
        activeZone={activeZone}
        activeDecade={activeDecade}
        bookmarkCount={bookmarks.length}
        onNavigateZone={(z) => navigateZone(z)}
        onJumpDecade={(d, z) => jumpDecade(d, z)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        onOpenJourney={() => setJourneyOpen(true)}
      />

      <main className="min-h-[75vh]">
        {activeZone === 'home' && (
          <HeroLanding
            activeDecade={activeDecade}
            onEnterMachine={(d) => jumpDecade(d, 'world-decade')}
            onExploreZone={(z) => navigateZone(z)}
            onStartGuidedJourney={() => setJourneyOpen(true)}
          />
        )}

        {activeZone === 'before-humanity' && (
          <ZoneBeforeHumanity
            onJumpDecade={(d) => jumpDecade(d, 'world-decade')}
            onBookmarkItem={(item) =>
              toggleBookmark({ ...item, type: 'prehistory', zone: 'before-humanity' })
            }
            bookmarkedIds={bookmarkedIds}
            onExpandImage={setLightboxMediaId}
          />
        )}

        {activeZone === 'four-yugas' && (
          <ZoneFourYugas
            selectedYugaId={selectedYugaId}
            onSelectYuga={setSelectedYugaId}
            onBookmarkItem={(item) =>
              toggleBookmark({ ...item, type: 'yuga', zone: 'four-yugas' })
            }
            bookmarkedIds={bookmarkedIds}
            onExpandImage={setLightboxMediaId}
          />
        )}

        {activeZone === 'india-ages' && (
          <ZoneIndiaAges
            onJumpDecade={(d) => jumpDecade(d, 'world-decade')}
            onBookmarkItem={(item) =>
              toggleBookmark({ ...item, type: 'event', zone: 'india-ages' })
            }
            bookmarkedIds={bookmarkedIds}
            onExpandImage={setLightboxMediaId}
          />
        )}

        {activeZone === 'world-decade' && (
          <ZoneWorldDecade
            activeDecade={activeDecade}
            isBookmarked={bookmarkedIds.has(currentDecadeBookmarkId)}
            onSelectDecade={(d) => setActiveDecade(snapToDecade(d))}
            onNavigateZone={(z) => navigateZone(z)}
            onSelectYuga={(yugaId) => {
              setSelectedYugaId(yugaId);
              navigateZone('four-yugas');
            }}
            onToggleBookmarkDecade={() =>
              toggleBookmark({
                id: currentDecadeBookmarkId,
                type: 'decade',
                title: `Decade Snapshot: ${formatDecadeRange(activeDecade)}`,
                dateLabel: formatDecadeRange(activeDecade),
                zone: 'world-decade',
                decadeStart: activeDecade
              })
            }
            onOpenQuizForEra={() => setQuizOpen(true)}
            onOpenMapsAtEpoch={(epochId) => {
              setMapEpochId(epochId);
              navigateZone('maps');
            }}
            onExpandImage={setLightboxMediaId}
          />
        )}

        {activeZone === 'future-earth' && (
          <ZoneFutureEarth
            onJumpDecade={(d) => jumpDecade(d, 'world-decade')}
            onBookmarkItem={(item) =>
              toggleBookmark({ ...item, type: 'future', zone: 'future-earth' })
            }
            bookmarkedIds={bookmarkedIds}
            onExpandImage={setLightboxMediaId}
          />
        )}

        {activeZone === 'maps' && <HistoricalMapExplorer key={mapEpochId} initialEpochId={mapEpochId} />}

        {activeZone === 'gallery' && <ImageGallery onExpandImage={setLightboxMediaId} />}

        {activeZone === 'vault' && (
          <SourceVault onNavigateZone={(z, d) => navigateZone(z, d)} />
        )}
      </main>

      <ClosingManifesto
        onNavigateZone={(z, d) => navigateZone(z, d)}
        onOpenQuiz={() => setQuizOpen(true)}
        onOpenJourney={() => setJourneyOpen(true)}
      />

      {/* Interactive Overlays */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateResult={({ zone, decade, yugaId }) => {
          if (yugaId) setSelectedYugaId(yugaId);
          navigateZone(zone, decade);
        }}
      />

      {quizOpen && (
        <TimeQuiz
          key={quizEraDefault}
          initialEraFilter={quizEraDefault}
          onClose={() => setQuizOpen(false)}
          onJumpRelatedDecade={(d) => jumpDecade(d, 'world-decade')}
        />
      )}

      <JourneyModal
        open={journeyOpen}
        onClose={() => setJourneyOpen(false)}
        onJumpToStop={(z, d) => navigateZone(z, d)}
      />

      <BookmarksDrawer
        open={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onRemove={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
        onClearAll={() => setBookmarks([])}
        onJumpBookmark={(z, d) => navigateZone(z, d)}
      />

      <ImageLightbox mediaId={lightboxMediaId} onClose={() => setLightboxMediaId(null)} />
    </div>
  );
}

export default App;
