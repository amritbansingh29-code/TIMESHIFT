import React from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import {
  Landmark,
  Globe2,
  Crown,
  Cpu,
  BookOpen,
  TrendingUp,
  Flame,
  Users,
  AlertCircle,
  ExternalLink,
  HelpCircle,
  Map as MapIcon
} from 'lucide-react';
import { getDecadeSnapshot, QUICK_JUMP_DECADES } from '../data/worldAndDecadesData';
import { HISTORICAL_MAP_EPOCHS } from '../data/mapsData';
import { formatDecadeRange } from '../utils/chrono';
import type { ZoneId } from '../types/timeshift';
import { TimeConsole } from './TimeConsole';
import { ImageCardWithCredit } from './ImageCardWithCredit';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface ZoneWorldDecadeProps {
  activeDecade: number;
  isBookmarked: boolean;
  onSelectDecade: (decade: number) => void;
  onNavigateZone: (zone: ZoneId) => void;
  onSelectYuga: (yugaId: 'satya' | 'treta' | 'dwapara' | 'kali') => void;
  onToggleBookmarkDecade: () => void;
  onOpenQuizForEra: () => void;
  onOpenMapsAtEpoch: (epochId: string) => void;
  onExpandImage: (mediaId: string) => void;
}

const SideCategoryBlock: React.FC<{
  icon: React.ReactNode;
  title: string;
  items: string[];
  accentClass: string;
}> = ({ icon, title, items, accentClass }) => (
  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
    <div className={`flex items-center gap-2 font-chrono text-[11px] uppercase tracking-wider ${accentClass}`}>
      {icon}
      <span>{title}</span>
    </div>
    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const ZoneWorldDecade: React.FC<ZoneWorldDecadeProps> = ({
  activeDecade,
  isBookmarked,
  onSelectDecade,
  onNavigateZone,
  onSelectYuga,
  onToggleBookmarkDecade,
  onOpenQuizForEra,
  onOpenMapsAtEpoch,
  onExpandImage
}) => {
  const snapshot = getDecadeSnapshot(activeDecade);
  const mapEpoch =
    HISTORICAL_MAP_EPOCHS.find((m) => m.id === snapshot.mapEpochId) || HISTORICAL_MAP_EPOCHS[0];

  const precisionBadgeStyle =
    snapshot.precisionLevel === 'exact-decade'
      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
      : snapshot.precisionLevel === 'future-projection'
      ? 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
      : 'border-amber-400/35 bg-amber-500/15 text-amber-200';

  const precisionLabel =
    snapshot.precisionLevel === 'exact-decade'
      ? 'Exact Decade Historical Record'
      : snapshot.precisionLevel === 'century-horizon'
      ? 'Broad Historical / Century Horizon'
      : snapshot.precisionLevel === 'millennium-horizon'
      ? 'Archaeological Millennium Horizon'
      : 'Future Projection Horizon (Not Fact)';

  // Historical share of global GDP (Maddison Project Database / scholarly estimates)
  const gdpChartData = {
    labels: ['1 CE', '1000 CE', '1600 CE', '1820 CE', '1913 CE', '1950 CE', '1990 CE', '2023 (PPP)'],
    datasets: [
      {
        label: 'India (% Global Output Est.)',
        data: [32.9, 28.9, 22.4, 16.0, 7.5, 4.2, 3.6, 7.8],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.16)',
        tension: 0.35,
        fill: true
      },
      {
        label: 'China (% Global Output Est.)',
        data: [26.2, 22.7, 29.0, 32.9, 8.9, 4.5, 3.9, 18.8],
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.08)',
        tension: 0.35,
        fill: false
      },
      {
        label: 'Western Europe (% Global Output Est.)',
        data: [10.8, 8.7, 19.8, 23.0, 33.0, 26.2, 21.5, 14.5],
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.06)',
        tension: 0.35,
        fill: false
      }
    ]
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-6">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
          ZONE 04 · INDIA & WORLD PARALLEL TIMELINE ENGINE
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          ONE WORLD. MANY HISTORIES.
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          Every decade, every change, every generation. Travel in 10-year increments from c. 10,000 BCE through 2300 CE with synchronized Indian and global perspectives.
        </p>
      </div>

      {/* Interactive Time Machine Control Panel */}
      <TimeConsole
        activeDecade={activeDecade}
        isBookmarked={isBookmarked}
        onSelectDecade={onSelectDecade}
        onNavigateZone={onNavigateZone}
        onSelectYuga={onSelectYuga}
        onToggleBookmarkDecade={onToggleBookmarkDecade}
      />

      {/* Quick Key Decades Ribbon */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {QUICK_JUMP_DECADES.map((q) => (
          <button
            key={q.decadeStart}
            type="button"
            onClick={() => onSelectDecade(q.decadeStart)}
            className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs transition ${
              activeDecade === q.decadeStart
                ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
            }`}
          >
            <span className="font-chrono font-semibold">{q.label}</span>
            <span className="ml-1.5 text-slate-400">· {q.tag}</span>
          </button>
        ))}
      </div>

      {/* Decade Snapshot Summary Bar */}
      <motion.div
        key={snapshot.decadeStart}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-6"
      >
        <div className="glass-panel mb-6 rounded-3xl p-5 sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-amber-400/20 px-3 py-1 font-chrono text-xs font-bold text-amber-200">
                  {formatDecadeRange(snapshot.decadeStart)}
                </span>
                <span className={`rounded-full border px-3 py-1 text-[11px] font-medium ${precisionBadgeStyle}`}>
                  {precisionLabel}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {snapshot.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenMapsAtEpoch(mapEpoch.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20"
              >
                <MapIcon className="h-4 w-4" />
                <span>Map: {mapEpoch.dateLabel}</span>
              </button>
              <button
                type="button"
                onClick={onOpenQuizForEra}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Test Knowledge (Quiz)</span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-black/40 p-3.5 text-xs text-slate-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>
              <strong className="text-slate-100">Temporal Precision Note: </strong>
              {snapshot.precisionNote}
            </span>
          </div>
        </div>

        {/* SYNCHRONIZED TWO-PANEL SPLIT VIEW: LEFT = INDIA | RIGHT = WORLD */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* LEFT PANEL: INDIA */}
          <section className="glass-panel-gold flex flex-col justify-between rounded-3xl p-5 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-amber-400/25 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-xl bg-amber-400/20 p-2 text-amber-300">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-chrono text-[11px] uppercase tracking-widest text-amber-300">
                      LEFT PANEL · PRIMARY FOCUS
                    </div>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      INDIA — WHAT WAS HAPPENING IN BHARAT?
                    </h3>
                  </div>
                </div>
              </div>

              <h4 className="mt-4 font-display text-xl font-bold text-amber-100">
                {snapshot.india.headline}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {snapshot.india.summary}
              </p>

              <div className="mt-5 space-y-3">
                <SideCategoryBlock
                  icon={<Crown className="h-3.5 w-3.5" />}
                  title="Politics, Rulers & Governance"
                  items={snapshot.india.politicsAndRulers}
                  accentClass="text-amber-300"
                />
                <SideCategoryBlock
                  icon={<Cpu className="h-3.5 w-3.5" />}
                  title="Science, Technology & Discovery"
                  items={snapshot.india.scienceAndTech}
                  accentClass="text-sky-300"
                />
                <SideCategoryBlock
                  icon={<BookOpen className="h-3.5 w-3.5" />}
                  title="Culture, Literature & Society"
                  items={snapshot.india.cultureAndSociety}
                  accentClass="text-emerald-300"
                />
                <SideCategoryBlock
                  icon={<TrendingUp className="h-3.5 w-3.5" />}
                  title="Economy, Trade & Infrastructure"
                  items={snapshot.india.economyAndInfra}
                  accentClass="text-yellow-300"
                />
                <SideCategoryBlock
                  icon={<Flame className="h-3.5 w-3.5" />}
                  title="Wars, Movements & Turning Points"
                  items={snapshot.india.conflictsAndMovements}
                  accentClass="text-orange-300"
                />
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="mb-2 flex items-center gap-1.5 font-chrono text-[11px] text-amber-300">
                <Users className="h-3.5 w-3.5" />
                <span>MAJOR INDIAN PERSONALITIES</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {snapshot.india.keyPersonalities.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-100"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* RIGHT PANEL: WORLD */}
          <section className="glass-panel-cyan flex flex-col justify-between rounded-3xl p-5 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-sky-400/25 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-xl bg-sky-400/20 p-2 text-sky-300">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-chrono text-[11px] uppercase tracking-widest text-sky-300">
                      RIGHT PANEL · GLOBAL CONTEXT
                    </div>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      THE WORLD — WHAT WAS HAPPENING GLOBALLY?
                    </h3>
                  </div>
                </div>
              </div>

              <h4 className="mt-4 font-display text-xl font-bold text-sky-100">
                {snapshot.world.headline}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {snapshot.world.summary}
              </p>

              <div className="mt-5 space-y-3">
                <SideCategoryBlock
                  icon={<Crown className="h-3.5 w-3.5" />}
                  title="Global Politics & Civilisations"
                  items={snapshot.world.politicsAndRulers}
                  accentClass="text-sky-300"
                />
                <SideCategoryBlock
                  icon={<Cpu className="h-3.5 w-3.5" />}
                  title="Discoveries, Inventions & Science"
                  items={snapshot.world.scienceAndTech}
                  accentClass="text-cyan-300"
                />
                <SideCategoryBlock
                  icon={<BookOpen className="h-3.5 w-3.5" />}
                  title="Global Culture & Philosophy"
                  items={snapshot.world.cultureAndSociety}
                  accentClass="text-indigo-300"
                />
                <SideCategoryBlock
                  icon={<TrendingUp className="h-3.5 w-3.5" />}
                  title="World Economy & Trade Networks"
                  items={snapshot.world.economyAndInfra}
                  accentClass="text-emerald-300"
                />
                <SideCategoryBlock
                  icon={<Flame className="h-3.5 w-3.5" />}
                  title="Global Conflicts, Treaties & Shifts"
                  items={snapshot.world.conflictsAndMovements}
                  accentClass="text-rose-300"
                />
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="mb-2 flex items-center gap-1.5 font-chrono text-[11px] text-sky-300">
                <Users className="h-3.5 w-3.5" />
                <span>MAJOR WORLD PERSONALITIES</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {snapshot.world.keyPersonalities.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-xs text-sky-100"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Archival Photographs & Sources for This Decade */}
        <section className="mt-8 glass-panel rounded-3xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-chrono text-xs uppercase tracking-widest text-amber-300">
                ARCHIVAL VISUALS & PRIMARY REFERENCES
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Visual Artifacts & Credited Sources ({formatDecadeRange(snapshot.decadeStart)})
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {snapshot.sources.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-sky-200 hover:border-sky-400/50"
                >
                  <span>{s.institution}: {s.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {snapshot.mediaIds.map((id) => (
              <ImageCardWithCredit
                key={id}
                mediaId={id}
                compact
                onExpand={onExpandImage}
              />
            ))}
          </div>
        </section>
      </motion.div>

      {/* India vs World Long-Run Global GDP Share Comparison Chart */}
      <section className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-chrono text-xs uppercase tracking-widest text-amber-300">
              INDIA VS. WORLD COMPARATIVE DATA · SCHOLARLY HISTORICAL ESTIMATES
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Share of Estimated Global Economic Output (1 CE – 2023 CE)
            </h3>
          </div>
          <span className="rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] text-slate-400">
            Based on Angus Maddison / Maddison Project & IMF PPP scholarly historical reconstructions
          </span>
        </div>

        <div className="h-72 w-full">
          <Line
            data={gdpChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  labels: { color: '#e2e8f0', font: { size: 12 } }
                },
                tooltip: {
                  backgroundColor: '#0a1120',
                  borderColor: 'rgba(212,175,55,0.4)',
                  borderWidth: 1
                }
              },
              scales: {
                x: {
                  grid: { color: 'rgba(255,255,255,0.05)' },
                  ticks: { color: '#94a3b8' }
                },
                y: {
                  grid: { color: 'rgba(255,255,255,0.06)' },
                  ticks: { color: '#94a3b8', callback: (v) => `${v}%` }
                }
              }
            }}
          />
        </div>
      </section>
    </div>
  );
};
