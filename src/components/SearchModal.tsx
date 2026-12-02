import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Clock, Sparkles } from 'lucide-react';
import type { ZoneId } from '../types/timeshift';
import { INDIA_HISTORICAL_EVENTS } from '../data/indiaHistoryData';
import { CURATED_DECADES } from '../data/worldAndDecadesData';
import { PREHISTORY_STAGES } from '../data/prehistoryData';
import { FOUR_YUGAS } from '../data/yugasData';
import { FUTURE_PERIODS } from '../data/futureData';
import { formatDecadeRange, parseYearQuery, snapToDecade } from '../utils/chrono';

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  zone: ZoneId;
  decade?: number;
  yugaId?: 'satya' | 'treta' | 'dwapara' | 'kali';
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateResult: (res: { zone: ZoneId; decade?: number; yugaId?: 'satya' | 'treta' | 'dwapara' | 'kali' }) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigateResult }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    // Direct Year Parsing match
    const parsedYear = parseYearQuery(query);
    if (parsedYear !== null) {
      const snapped = snapToDecade(parsedYear);
      list.push({
        id: `year-${snapped}`,
        title: `Time-Jump directly to ${formatDecadeRange(snapped)}`,
        subtitle: `Open synchronized India & World decade dashboard for ${formatDecadeRange(snapped)}`,
        tag: 'YEAR JUMP',
        zone: 'world-decade',
        decade: snapped
      });
    }

    // Curated Decades (India + World personalities, wars, inventions, events)
    for (const d of CURATED_DECADES) {
      const hay = [
        d.title,
        d.eraLabel,
        d.india.headline,
        d.india.summary,
        ...d.india.keyPersonalities,
        ...d.india.scienceAndTech,
        ...d.india.conflictsAndMovements,
        ...d.india.politicsAndRulers,
        d.world.headline,
        d.world.summary,
        ...d.world.keyPersonalities,
        ...d.world.scienceAndTech,
        ...d.world.conflictsAndMovements
      ]
        .join(' ')
        .toLowerCase();

      if (!q || hay.includes(q)) {
        list.push({
          id: `dec-${d.decadeStart}`,
          title: `${formatDecadeRange(d.decadeStart)} · ${d.title}`,
          subtitle: `${d.india.headline} | ${d.world.headline}`,
          tag: 'DECADE',
          zone: 'world-decade',
          decade: d.decadeStart
        });
      }
    }

    // India Historical Events
    for (const ev of INDIA_HISTORICAL_EVENTS) {
      const hay = [
        ev.title,
        ev.summary,
        ev.detailedExplanation,
        ...ev.keyPeople,
        ev.dateDisplay
      ]
        .join(' ')
        .toLowerCase();
      if (!q || hay.includes(q)) {
        list.push({
          id: ev.id,
          title: ev.title,
          subtitle: `${ev.dateDisplay} — ${ev.summary}`,
          tag: 'BHARAT',
          zone: 'india-ages',
          decade: ev.decadeAnchor
        });
      }
    }

    // Prehistory
    for (const p of PREHISTORY_STAGES) {
      const hay = `${p.title} ${p.approxDate} ${p.whatHappened} ${p.indiaConnection || ''}`.toLowerCase();
      if (q && hay.includes(q)) {
        list.push({
          id: p.id,
          title: p.title,
          subtitle: `${p.approxDate} — ${p.whatHappened}`,
          tag: 'PREHISTORY',
          zone: 'before-humanity'
        });
      }
    }

    // Four Yugas
    for (const y of FOUR_YUGAS) {
      const hay = `${y.name} ${y.theme} ${y.traditionalAccounts.join(' ')} ${y.keyTextsAndFigures
        .map((k) => k.title)
        .join(' ')}`.toLowerCase();
      if (!q || hay.includes(q)) {
        list.push({
          id: y.id,
          title: y.name,
          subtitle: y.theme,
          tag: 'YUGA',
          zone: 'four-yugas',
          yugaId: y.id
        });
      }
    }

    // Future Horizons
    for (const f of FUTURE_PERIODS) {
      const hay = `${f.label} ${f.headline} ${f.indiaSummary} ${f.worldSummary}`.toLowerCase();
      if (q && hay.includes(q)) {
        list.push({
          id: f.id,
          title: `Future Earth ${f.label}: ${f.headline}`,
          subtitle: f.indiaSummary,
          tag: 'FUTURE',
          zone: 'future-earth',
          decade: f.decadeStart
        });
      }
    }

    return list.slice(0, 14);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/80 px-4 pt-16 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel-gold w-full max-w-2xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-5 w-5 text-amber-300" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people, empires, wars, inventions, Yugas, or years (e.g. Ashoka, 1947, DNA, Chola)..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Search"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Suggested Chips */}
        {!query && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-black/30 px-4 py-2.5 text-xs">
            <span className="font-chrono text-[10px] text-slate-400">TRY:</span>
            {['1947', 'Ashoka', 'Chola', 'Chandrayaan', 'Bhagavad Gita', '2500 BCE', 'DNA', '2050'].map(
              (chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-amber-200 hover:border-amber-400/50"
                >
                  {chip}
                </button>
              )
            )}
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No matching timeline entries found for “{query}”. Try a year (e.g. 1857, 260 BCE) or keyword.
            </div>
          ) : (
            <div className="space-y-1.5">
              {results.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onNavigateResult({ zone: r.zone, decade: r.decade, yugaId: r.yugaId });
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-amber-400/35 hover:bg-white/[0.06]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded bg-amber-400/15 px-1.5 py-0.5 font-chrono text-[10px] font-semibold text-amber-300">
                        {r.tag === 'YEAR JUMP' ? <Clock className="h-2.5 w-2.5" /> : <Sparkles className="h-2.5 w-2.5" />}
                        {r.tag}
                      </span>
                      <span className="truncate font-display text-sm font-semibold text-white group-hover:text-amber-200">
                        {r.title}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{r.subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-amber-300" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
