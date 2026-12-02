import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  Cpu,
  Globe2,
  Leaf,
  AlertTriangle,
  Sparkles,
  Landmark,
  ShieldCheck,
  ExternalLink,
  Bookmark,
  ChevronDown
} from 'lucide-react';
import { FUTURE_PERIODS } from '../data/futureData';
import { BadgePill } from './BadgePill';
import { ImageCardWithCredit } from './ImageCardWithCredit';

interface ZoneFutureEarthProps {
  onJumpDecade: (decadeStart: number) => void;
  onBookmarkItem: (item: { id: string; title: string; dateLabel: string; decadeStart?: number }) => void;
  bookmarkedIds: Set<string>;
  onExpandImage: (mediaId: string) => void;
}

export const ZoneFutureEarth: React.FC<ZoneFutureEarthProps> = ({
  onJumpDecade,
  onBookmarkItem,
  bookmarkedIds,
  onExpandImage
}) => {
  const [selectedId, setSelectedId] = useState(FUTURE_PERIODS[0].id);
  const [expandedAssumptions, setExpandedAssumptions] = useState<Record<string, boolean>>({});

  const period = FUTURE_PERIODS.find((p) => p.id === selectedId) || FUTURE_PERIODS[0];
  const isSaved = bookmarkedIds.has(period.id);

  const toggleAssumption = (key: string) => {
    setExpandedAssumptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 border-b border-white/10 pb-8">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-cyan-300">
          ZONE 05 · RESPONSIBLE FORESIGHT (2026–2300)
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          THE FUTURE IS NOT WRITTEN YET.
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          Explore possible futures for India and Planet Earth from 2026 through 2300 across AI, space, cities, clean grids, healthcare, and climate resilience.
        </p>

        {/* Mandatory Uncertainty Banner */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-cyan-400/40 bg-cyan-950/25 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
          <div className="text-xs leading-relaxed text-cyan-100/90 sm:text-sm">
            <strong className="text-cyan-200">Foresight Accuracy Standard: </strong>
            Future horizons are <strong>NEVER presented as established facts</strong>. Every projection below is explicitly tagged as an{' '}
            <span className="text-cyan-300">Evidence-based projection</span>,{' '}
            <span className="text-indigo-300">Plausible scenario</span>, or{' '}
            <span className="text-fuchsia-300">Speculative possibility</span> — complete with underlying assumptions and alternative outcomes. No future political leaders, wars, or discoveries are invented as certainties.
          </div>
        </div>
      </div>

      {/* Period Selector Tabs */}
      <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {FUTURE_PERIODS.map((p) => {
          const active = p.id === period.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                active
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_rgba(34,211,238,0.2)]'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25'
              }`}
            >
              <div className="font-chrono text-sm font-bold text-cyan-200">{p.label}</div>
              <div className="mt-1 line-clamp-2 text-[11px] text-slate-300">{p.headline}</div>
            </button>
          );
        })}
      </div>

      {/* Main Selected Future Period Dashboard */}
      <motion.div
        key={period.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="glass-panel-cyan mb-8 grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-cyan-500/20 px-3 py-1 font-chrono text-xs font-bold text-cyan-200">
                  HORIZON {period.label}
                </span>
                <button
                  type="button"
                  onClick={() => onJumpDecade(period.decadeStart >= 2030 ? period.decadeStart : 2030)}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-cyan-400/45"
                >
                  Open in 10-Yr Time Engine
                </button>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {period.headline}
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase text-cyan-300">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Technology Outlook</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{period.techOutlook}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Society & Lifestyle</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {period.societyAndLifestyle}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase text-emerald-300">
                    <Leaf className="h-3.5 w-3.5" />
                    <span>Environmental Outlook</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {period.environmentOutlook}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-rose-400/25 bg-rose-950/15 p-4">
                  <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>Possible Challenges & Risks</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                    {period.challenges.map((c, idx) => (
                      <li key={idx}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-emerald-400/25 bg-emerald-950/15 p-4">
                  <div className="flex items-center gap-1.5 font-chrono text-[11px] uppercase text-emerald-300">
                    <Rocket className="h-3.5 w-3.5" />
                    <span>Strategic Opportunities</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                    {period.opportunities.map((o, idx) => (
                      <li key={idx}>• {o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-2">
                {period.sources.map((src) => (
                  <a
                    key={src.label}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:underline"
                  >
                    <span>{src.institution}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  onBookmarkItem({
                    id: period.id,
                    title: `Future Horizon ${period.label}`,
                    dateLabel: period.label,
                    decadeStart: period.decadeStart
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition ${
                  isSaved
                    ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/45'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-cyan-300' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save Horizon'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImageCardWithCredit
              mediaId={period.mediaId}
              aspectClass="aspect-[16/11]"
              onExpand={onExpandImage}
            />
          </div>
        </div>

        {/* Side-by-Side FUTURE INDIA vs FUTURE WORLD */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Future India */}
          <section className="glass-panel-gold rounded-3xl p-6">
            <div className="flex items-center gap-2.5 border-b border-amber-400/25 pb-4">
              <Landmark className="h-5 w-5 text-amber-300" />
              <div>
                <div className="font-chrono text-[10px] uppercase tracking-widest text-amber-300">
                  PERSPECTIVE 01
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  FUTURE INDIA ({period.label})
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{period.indiaSummary}</p>

            <div className="mt-5 space-y-4">
              {period.indiaDevelopments.map((item, idx) => {
                const key = `in-${period.id}-${idx}`;
                const open = !!expandedAssumptions[key];
                return (
                  <div key={key} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-chrono text-[11px] uppercase text-amber-300">
                        {item.domain}
                      </span>
                      <BadgePill badge={item.confidence} />
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleAssumption(key)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                    >
                      <span>{open ? 'Hide' : 'Inspect'} Assumptions & Alternative Outcome</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {open && (
                      <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5 text-xs">
                        <p className="text-slate-300">
                          <strong className="text-amber-200">Key Assumptions:</strong> {item.assumptions}
                        </p>
                        <p className="text-slate-300">
                          <strong className="text-rose-300">Alternative Outcome:</strong>{' '}
                          {item.alternativeOutcome}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Future World */}
          <section className="glass-panel-cyan rounded-3xl p-6">
            <div className="flex items-center gap-2.5 border-b border-sky-400/25 pb-4">
              <Globe2 className="h-5 w-5 text-sky-300" />
              <div>
                <div className="font-chrono text-[10px] uppercase tracking-widest text-sky-300">
                  PERSPECTIVE 02
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  FUTURE WORLD ({period.label})
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{period.worldSummary}</p>

            <div className="mt-5 space-y-4">
              {period.worldDevelopments.map((item, idx) => {
                const key = `wd-${period.id}-${idx}`;
                const open = !!expandedAssumptions[key];
                return (
                  <div key={key} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-chrono text-[11px] uppercase text-sky-300">
                        {item.domain}
                      </span>
                      <BadgePill badge={item.confidence} />
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleAssumption(key)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                    >
                      <span>{open ? 'Hide' : 'Inspect'} Assumptions & Alternative Outcome</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {open && (
                      <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5 text-xs">
                        <p className="text-slate-300">
                          <strong className="text-sky-200">Key Assumptions:</strong> {item.assumptions}
                        </p>
                        <p className="text-slate-300">
                          <strong className="text-rose-300">Alternative Outcome:</strong>{' '}
                          {item.alternativeOutcome}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
