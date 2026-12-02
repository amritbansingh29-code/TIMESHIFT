import React from 'react';
import { Clock, Rocket, HelpCircle, BookOpen, Compass } from 'lucide-react';
import type { ZoneId } from '../types/timeshift';
import { PRESENT_DECADE } from '../utils/chrono';

interface ClosingManifestoProps {
  onNavigateZone: (zone: ZoneId, decade?: number) => void;
  onOpenQuiz: () => void;
  onOpenJourney: () => void;
}

export const ClosingManifesto: React.FC<ClosingManifestoProps> = ({
  onNavigateZone,
  onOpenQuiz,
  onOpenJourney
}) => {
  return (
    <div className="relative z-10 mt-16 border-t border-white/10">
      {/* Final Manifesto Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-amber-400/15 blur-3xl" />

          <span className="font-chrono text-xs uppercase tracking-[0.28em] text-amber-300">
            REFLECTION ACROSS 13.8 BILLION YEARS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            THE NEXT CHAPTER BELONGS TO US.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-serif-archive text-xl italic leading-relaxed text-slate-200">
            History is the faithful record of what humanity has done — carved in Ashokan stone, painted at Bhimbetka, woven into manuscripts, and verified by archives. The future, however, is shaped not by destiny alone, but by what humanity chooses to build today.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateZone('world-decade', PRESENT_DECADE)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <Clock className="h-4 w-4" />
              <span>Stand in the Present (2026)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateZone('future-earth')}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-5 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
            >
              <Rocket className="h-4 w-4" />
              <span>Explore Future 2300</span>
            </button>
            <button
              type="button"
              onClick={onOpenJourney}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/45"
            >
              <Compass className="h-4 w-4 text-amber-300" />
              <span>Launch Guided Journey</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/45"
            >
              <HelpCircle className="h-4 w-4 text-sky-300" />
              <span>Take Era Quiz</span>
            </button>
          </div>
        </div>
      </section>

      {/* Official Footer */}
      <footer className="border-t border-white/10 bg-[#04060c] px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-display text-lg font-bold tracking-[0.16em] text-white">
              TIMESHIFT — THE ULTIMATE TIME MACHINE
            </div>
            <p className="mt-1 font-serif-archive text-base italic text-amber-200/90">
              “Exploring yesterday. Understanding today. Imagining tomorrow.”
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Built for Code Canvas · AAGAZ 1.0 · Round 1 — TimeShift. Sources linked to ASI, National Archives of India, ISRO, UNESCO, NASA & Smithsonian.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {(
              [
                ['before-humanity', 'Before Us'],
                ['four-yugas', 'Four Yugas'],
                ['india-ages', 'Bharat Ages'],
                ['world-decade', 'Decade Engine'],
                ['future-earth', 'Future 2300'],
                ['maps', 'Maps'],
                ['gallery', 'Gallery'],
                ['vault', 'Source Vault']
              ] as [ZoneId, string][]
            ).map(([zone, label]) => (
              <button
                key={zone}
                type="button"
                onClick={() => onNavigateZone(zone)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200"
              >
                {zone === 'vault' && <BookOpen className="h-3 w-3" />}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
