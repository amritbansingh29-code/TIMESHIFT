import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Landmark,
  Users,
  FileText,
  ExternalLink,
  Bookmark,
  ArrowRight,
  Info
} from 'lucide-react';
import { INDIA_ERAS, INDIA_HISTORICAL_EVENTS } from '../data/indiaHistoryData';
import type { IndiaEraId } from '../types/timeshift';
import { BadgePill } from './BadgePill';
import { ImageCardWithCredit } from './ImageCardWithCredit';
import { HistoricalMapExplorer } from './HistoricalMapExplorer';

interface ZoneIndiaAgesProps {
  onJumpDecade: (decadeStart: number) => void;
  onBookmarkItem: (item: { id: string; title: string; dateLabel: string; decadeStart?: number }) => void;
  bookmarkedIds: Set<string>;
  onExpandImage: (mediaId: string) => void;
}

export const ZoneIndiaAges: React.FC<ZoneIndiaAgesProps> = ({
  onJumpDecade,
  onBookmarkItem,
  bookmarkedIds,
  onExpandImage
}) => {
  const [selectedEra, setSelectedEra] = useState<IndiaEraId | 'all'>('all');

  const activeEraMeta = INDIA_ERAS.find((e) => e.id === selectedEra);
  const filteredEvents =
    selectedEra === 'all'
      ? INDIA_HISTORICAL_EVENTS
      : INDIA_HISTORICAL_EVENTS.filter((e) => e.eraId === selectedEra);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 border-b border-white/10 pb-8">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
          ZONE 03 · PRIMARY CIVILISATIONAL FOCUS
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          BHARAT — THE JOURNEY OF A CIVILISATION
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          Explore five millennia of Indian history across prehistoric rock shelters, Harappan cities, Ashokan stone edicts, classical mathematics, southern maritime realms, Mughal-Maratha-Sikh transformations, freedom struggle sacrifices, and modern space exploration.
        </p>
      </div>

      {/* 5-Era Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedEra('all')}
          className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            selectedEra === 'all'
              ? 'border-amber-400 bg-amber-400/20 text-amber-200'
              : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
          }`}
        >
          All 5 Eras ({INDIA_HISTORICAL_EVENTS.length})
        </button>
        {INDIA_ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            onClick={() => setSelectedEra(era.id)}
            className={`rounded-xl border px-4 py-2 text-left text-xs transition ${
              selectedEra === era.id
                ? 'border-amber-400 bg-amber-400/20 text-amber-100'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
            }`}
          >
            <span className="font-chrono text-[10px] text-amber-300">{era.code} · </span>
            <span className="font-semibold">{era.name}</span>
          </button>
        ))}
      </div>

      {/* Active Era Banner */}
      {activeEraMeta && (
        <div className="glass-panel-gold mb-8 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-chrono text-xs text-amber-300">
              {activeEraMeta.code} · {activeEraMeta.span}
            </span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">{activeEraMeta.name}</h2>
          <p className="mt-1 font-serif-archive text-lg italic text-amber-100/90">
            {activeEraMeta.tagline}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeEraMeta.overview}</p>
        </div>
      )}

      {/* Chronological Event Cards */}
      <div className="space-y-8">
        {filteredEvents.map((ev, index) => {
          const isSaved = bookmarkedIds.has(ev.id);
          return (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-3xl p-5 sm:p-7"
            >
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 font-chrono text-xs font-semibold text-amber-200">
                        #{String(index + 1).padStart(2, '0')} · {ev.dateDisplay}
                      </span>
                      <BadgePill badge={ev.badge} />
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-sky-200/90">{ev.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {ev.detailedExplanation}
                    </p>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/35 p-4">
                      <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase tracking-wider text-amber-300">
                        <Landmark className="h-3.5 w-3.5" />
                        <span>Historical Importance</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                        {ev.historicalImportance}
                      </p>
                    </div>

                    {/* Key Personalities */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 inline-flex items-center gap-1 font-chrono text-[11px] text-slate-400">
                        <Users className="h-3.5 w-3.5 text-sky-300" />
                        Key People:
                      </span>
                      {ev.keyPeople.map((person) => (
                        <span
                          key={person}
                          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-200"
                        >
                          {person}
                        </span>
                      ))}
                    </div>

                    {ev.originalDocumentRef && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-950/20 p-3 text-xs text-emerald-200">
                        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          <strong>Primary Evidence / Record:</strong> {ev.originalDocumentRef}
                        </span>
                      </div>
                    )}

                    {ev.datingNote && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-sky-400/20 bg-sky-950/20 p-3 text-xs text-sky-200">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          <strong>Dating / Confidence Note:</strong> {ev.datingNote}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Footer */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {ev.sources.map((src) => (
                        <a
                          key={src.label}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-sky-300 transition hover:border-sky-400/45"
                        >
                          <span>{src.institution}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onBookmarkItem({
                            id: ev.id,
                            title: ev.title,
                            dateLabel: ev.dateDisplay,
                            decadeStart: ev.decadeAnchor
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs transition ${
                          isSaved
                            ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                            : 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400/40'
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-300' : ''}`} />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onJumpDecade(ev.decadeAnchor)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/90 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                      >
                        <span>Compare with World</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ImageCardWithCredit
                    mediaId={ev.mediaId}
                    aspectClass="aspect-[16/11]"
                    onExpand={onExpandImage}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Embedded Interactive Territorial Maps of Bharat */}
      <div className="mt-14">
        <HistoricalMapExplorer embedded />
      </div>
    </div>
  );
};
