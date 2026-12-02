import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  RotateCcw,
  Sparkles,
  Rocket,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import {
  decadeToSlider,
  formatDecadeRange,
  getEraThemeByYear,
  MAX_DECADE,
  MIN_DECADE,
  parseYearQuery,
  PRESENT_DECADE,
  sliderToDecade,
  snapToDecade
} from '../utils/chrono';
import { QUICK_JUMP_DECADES } from '../data/worldAndDecadesData';
import type { ZoneId } from '../types/timeshift';

interface TimeConsoleProps {
  activeDecade: number;
  isBookmarked: boolean;
  onSelectDecade: (decadeStart: number) => void;
  onNavigateZone: (zone: ZoneId) => void;
  onSelectYuga: (yugaId: 'satya' | 'treta' | 'dwapara' | 'kali') => void;
  onToggleBookmarkDecade: () => void;
}

export const TimeConsole: React.FC<TimeConsoleProps> = ({
  activeDecade,
  isBookmarked,
  onSelectDecade,
  onNavigateZone,
  onSelectYuga,
  onToggleBookmarkDecade
}) => {
  const [yearInput, setYearInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [yugaMenuOpen, setYugaMenuOpen] = useState(false);

  const eraTheme = getEraThemeByYear(activeDecade);
  const sliderVal = Math.round(decadeToSlider(activeDecade));

  const handleYearSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseYearQuery(yearInput);
    if (parsed === null) {
      setInputError('Enter a valid year like 1947, 250 BCE, -2500, or 2100');
      return;
    }
    setInputError('');
    const snapped = snapToDecade(parsed);
    onSelectDecade(snapped);
    setYearInput('');
  };

  return (
    <section
      aria-label="Time Machine Control Panel"
      className="glass-panel-gold relative z-20 rounded-2xl p-4 sm:p-6"
    >
      {/* Top Bar: Telemetry & Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-amber-400/35 bg-black/50 px-3.5 py-2">
            <SlidersHorizontal className="h-4 w-4 text-amber-300" />
            <div>
              <div className="text-[10px] font-chrono uppercase tracking-widest text-slate-400">
                Active Temporal Lock
              </div>
              <div className="font-chrono text-lg font-bold text-amber-200 sm:text-xl">
                {formatDecadeRange(activeDecade)}
              </div>
            </div>
          </div>

          <span className={`rounded-full border px-3 py-1 text-xs font-medium ${eraTheme.badgeBg}`}>
            {eraTheme.name}
          </span>
        </div>

        {/* Step Controls + Year Jump Form */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectDecade(Math.max(MIN_DECADE, activeDecade - 10))}
            disabled={activeDecade <= MIN_DECADE}
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-400/45 hover:bg-amber-500/10 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev Decade</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectDecade(Math.min(MAX_DECADE, activeDecade + 10))}
            disabled={activeDecade >= MAX_DECADE}
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-400/45 hover:bg-amber-500/10 disabled:opacity-40"
          >
            <span>Next Decade</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <form onSubmit={handleYearSubmit} className="flex items-center gap-1.5">
            <input
              type="text"
              value={yearInput}
              onChange={(e) => {
                setYearInput(e.target.value);
                if (inputError) setInputError('');
              }}
              placeholder="Year (e.g. 1947, 260 BCE)"
              aria-label="Enter any year from 10,000 BCE to 2300 CE"
              className="w-44 rounded-xl border border-white/15 bg-black/60 px-3 py-2 font-chrono text-xs text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none sm:w-48"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <span>Jump</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          <button
            type="button"
            onClick={onToggleBookmarkDecade}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
              isBookmarked
                ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                : 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400/50'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-300 text-amber-300' : ''}`} />
            <span>{isBookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>
      </div>

      {inputError && <p className="mt-2 text-xs text-rose-400">{inputError}</p>}

      {/* Draggable Multi-Band Slider */}
      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between font-chrono text-[11px] text-slate-400">
          <span>10,000 BCE</span>
          <span className="hidden sm:inline">2500 BCE</span>
          <span>1 CE</span>
          <span className="hidden sm:inline">1750 CE</span>
          <span className="text-amber-300">2026 CE (Present)</span>
          <span className="text-cyan-300">2300 CE</span>
        </div>
        <input
          type="range"
          min={0}
          max={1000}
          value={sliderVal}
          onChange={(e) => onSelectDecade(sliderToDecade(Number(e.target.value)))}
          aria-label="Draggable timeline slider from 10,000 BCE to 2300 CE"
          className="chrono-slider w-full"
        />
      </div>

      {/* Quick Era, Yuga, Future & Present Jumps */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_JUMP_DECADES.slice(0, 10).map((q) => (
            <button
              key={q.decadeStart}
              type="button"
              onClick={() => onSelectDecade(q.decadeStart)}
              className={`rounded-lg border px-2 py-1 text-[11px] transition ${
                activeDecade === q.decadeStart
                  ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="font-chrono">{q.label}</span>
              <span className="ml-1 hidden text-slate-400 xl:inline">· {q.tag}</span>
            </button>
          ))}
        </div>

        <div className="relative flex flex-wrap items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setYugaMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/40 bg-orange-500/10 px-2.5 py-1.5 text-xs font-medium text-orange-200 transition hover:bg-orange-500/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Jump to Yuga</span>
            </button>
            {yugaMenuOpen && (
              <div className="absolute right-0 top-full z-40 mt-1.5 w-44 rounded-xl border border-amber-400/35 bg-[#090e1c] p-1.5 shadow-2xl">
                {(['satya', 'treta', 'dwapara', 'kali'] as const).map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => {
                      onSelectYuga(y);
                      setYugaMenuOpen(false);
                    }}
                    className="block w-full rounded-lg px-3 py-1.5 text-left text-xs capitalize text-slate-200 hover:bg-amber-500/20 hover:text-amber-200"
                  >
                    {y} Yuga
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigateZone('future-earth')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Future 2300</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectDecade(PRESENT_DECADE)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/10 px-2.5 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Present (2026)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
