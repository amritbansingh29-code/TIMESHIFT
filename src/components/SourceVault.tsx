import React, { useState } from 'react';
import { BookOpen, ExternalLink, Search, ArrowRight } from 'lucide-react';
import { VAULT_ENTRIES } from '../data/sourcesData';
import type { VaultEntry } from '../data/sourcesData';
import type { ZoneId } from '../types/timeshift';

interface SourceVaultProps {
  onNavigateZone: (zone: ZoneId, decade?: number) => void;
}

const CATEGORIES: ('All' | VaultEntry['category'])[] = [
  'All',
  'Inscription',
  'Manuscript',
  'Government Archive',
  'Archaeological Record',
  'Museum Collection',
  'Space & Science Agency',
  'Research Publication'
];

export const SourceVault: React.FC<SourceVaultProps> = ({ onNavigateZone }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | VaultEntry['category']>('All');
  const [focus, setFocus] = useState<'All' | 'India' | 'World'>('All');

  const filtered = VAULT_ENTRIES.filter((entry) => {
    if (category !== 'All' && entry.category !== category) return false;
    if (focus !== 'All' && entry.focus !== focus) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.institution.toLowerCase().includes(q) ||
      entry.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 border-b border-white/10 pb-8">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
          PRIMARY DOCUMENTS, INSCRIPTIONS & ARCHIVES
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          HISTORICAL SOURCE VAULT
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          Explore the foundational records behind TIMESHIFT — from Ashokan stone inscriptions and National Archives of India dispatches to ISRO flight records, UNESCO dossiers, NASA surveys, and Smithsonian research.
        </p>
      </div>

      {/* Filters */}
      <div className="glass-panel mb-8 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter inscriptions, manuscripts, ISRO, UNESCO, NASA..."
              className="w-full rounded-xl border border-white/15 bg-black/50 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex gap-2">
            {(['All', 'India', 'World'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFocus(f)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  focus === f
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-white/10 bg-white/5 text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                category === cat
                  ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vault Entries */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((entry) => (
          <article
            key={entry.id}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 font-chrono text-[10px] text-amber-200">
                  <BookOpen className="h-3 w-3" />
                  {entry.category}
                </span>
                <span className="font-chrono text-[11px] text-sky-300">{entry.focus} Archive</span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold text-white">{entry.title}</h2>
              <div className="mt-1 font-chrono text-xs text-slate-400">
                {entry.dateLabel} · <span className="text-amber-200">{entry.institution}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-200">{entry.description}</p>
              <p className="mt-2.5 rounded-xl border border-white/10 bg-black/35 p-3 text-xs text-slate-300">
                <strong className="text-emerald-300">Why It Matters: </strong>
                {entry.significance}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
              <a
                href={entry.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/20"
              >
                <span>Open Institution Record</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onNavigateZone(entry.relatedZone, entry.relatedDecade)}
                className="inline-flex items-center gap-1 rounded-xl bg-white/5 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/15"
              >
                <span>View Related Zone</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
