import React, { useState } from 'react';
import {
  Clock,
  Search,
  Bookmark,
  Compass,
  HelpCircle,
  Menu,
  X,
  RotateCcw,
  Sparkles,
  BookOpen,
  Map as MapIcon,
  Image as ImageIcon
} from 'lucide-react';
import type { ZoneId } from '../types/timeshift';
import { formatDecadeRange, PRESENT_DECADE } from '../utils/chrono';

interface NavbarProps {
  activeZone: ZoneId;
  activeDecade: number;
  bookmarkCount: number;
  onNavigateZone: (zone: ZoneId) => void;
  onJumpDecade: (decade: number, targetZone?: ZoneId) => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  onOpenQuiz: () => void;
  onOpenJourney: () => void;
}

const NAV_ITEMS: { id: ZoneId; label: string; short: string }[] = [
  { id: 'home', label: 'Portal', short: 'Portal' },
  { id: 'before-humanity', label: '01 · Before Us', short: 'Before Us' },
  { id: 'four-yugas', label: '02 · Four Yugas', short: 'Yugas' },
  { id: 'india-ages', label: '03 · Bharat Ages', short: 'Bharat' },
  { id: 'world-decade', label: '04 · Decade Engine', short: 'Decades' },
  { id: 'future-earth', label: '05 · Future 2300', short: 'Future' }
];

const TOOL_TABS: { id: ZoneId; label: string; icon: React.ReactNode }[] = [
  { id: 'maps', label: 'Maps', icon: <MapIcon className="h-3.5 w-3.5" /> },
  { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="h-3.5 w-3.5" /> },
  { id: 'vault', label: 'Source Vault', icon: <BookOpen className="h-3.5 w-3.5" /> }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeZone,
  activeDecade,
  bookmarkCount,
  onNavigateZone,
  onJumpDecade,
  onOpenSearch,
  onOpenBookmarks,
  onOpenQuiz,
  onOpenJourney
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070d]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigateZone('home')}
          className="group flex items-center gap-2.5 text-left"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-amber-400/45 bg-amber-500/10 shadow-[0_0_20px_rgba(212,175,55,0.22)]">
            <Clock className="h-4.5 w-4.5 text-amber-300 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div>
            <div className="font-display text-base font-bold tracking-[0.16em] text-white">
              TIMESHIFT
            </div>
            <div className="font-chrono text-[10px] tracking-widest text-sky-300/80">
              {formatDecadeRange(activeDecade)}
            </div>
          </div>
        </button>

        {/* Desktop Zone Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Zones">
          {NAV_ITEMS.map((item) => {
            const active = activeZone === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateZone(item.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border border-amber-400/50 bg-amber-500/15 text-amber-200 shadow-[0_0_16px_rgba(212,175,55,0.18)]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <span className="mx-1 h-4 w-px bg-white/10" />
          {TOOL_TABS.map((t) => {
            const active = activeZone === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigateZone(t.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border border-sky-400/50 bg-sky-500/15 text-sky-200'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search Through Time (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 transition hover:border-sky-400/45 hover:bg-sky-500/10"
          >
            <Search className="h-3.5 w-3.5 text-sky-300" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded bg-black/50 px-1 text-[10px] font-chrono text-slate-400 xl:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenJourney}
            title="Guided Time Travel Journey Mode"
            className="hidden items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20 sm:inline-flex"
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Journey</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuiz}
            title="Era Time Travel Quiz"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 transition hover:border-amber-400/40 hover:text-amber-200"
          >
            <HelpCircle className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden md:inline">Quiz</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookmarks}
            title="Saved Bookmarks"
            className="relative inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 transition hover:border-amber-400/40"
          >
            <Bookmark className="h-3.5 w-3.5 text-amber-300" />
            {bookmarkCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-black">
                {bookmarkCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onJumpDecade(PRESENT_DECADE, 'world-decade')}
            title="Return to Present (2026)"
            className="hidden items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20 xl:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>2026</span>
          </button>

          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070b15] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {[...NAV_ITEMS, ...TOOL_TABS.map((t) => ({ id: t.id, label: t.label, short: t.label }))].map(
              (item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigateZone(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                    activeZone === item.id
                      ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                      : 'border-white/10 bg-white/5 text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                onOpenJourney();
                setMobileOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Guided Journey Mode
            </button>
            <button
              type="button"
              onClick={() => {
                onJumpDecade(PRESENT_DECADE, 'world-decade');
                setMobileOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-2 text-xs font-medium text-sky-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Return to Present (2026)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
