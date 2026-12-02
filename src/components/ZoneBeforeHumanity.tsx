import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import {
  Sparkles,
  ExternalLink,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Mountain,
  Clock,
  ArrowRight
} from 'lucide-react';
import { PREHISTORY_STAGES, PREHISTORIC_INDIA_SITES } from '../data/prehistoryData';
import { BadgePill } from './BadgePill';
import { ImageCardWithCredit } from './ImageCardWithCredit';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ZoneBeforeHumanityProps {
  onJumpDecade: (decade: number) => void;
  onBookmarkItem: (item: { id: string; title: string; dateLabel: string }) => void;
  bookmarkedIds: Set<string>;
  onExpandImage: (mediaId: string) => void;
}

export const ZoneBeforeHumanity: React.FC<ZoneBeforeHumanityProps> = ({
  onJumpDecade,
  onBookmarkItem,
  bookmarkedIds,
  onExpandImage
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [scaleMode, setScaleMode] = useState<'cosmic' | 'earth'>('cosmic');

  const stage = PREHISTORY_STAGES[selectedIdx];
  const isSaved = bookmarkedIds.has(stage.id);

  // Chart comparing cosmological & evolutionary spans cleanly
  const chartData =
    scaleMode === 'cosmic'
      ? {
          labels: [
            'Universe (13.8 Bya)',
            'Earth (4.54 Bya)',
            'Early Life (~3.8 Bya)',
            'Complex Animals (0.54 Bya)',
            'Homo sapiens (0.0003 Bya)'
          ],
          datasets: [
            {
              label: 'Billions of Years Ago (Bya)',
              data: [13.8, 4.54, 3.8, 0.541, 0.0003],
              backgroundColor: [
                'rgba(56, 189, 248, 0.75)',
                'rgba(59, 130, 246, 0.75)',
                'rgba(16, 185, 129, 0.75)',
                'rgba(245, 158, 11, 0.75)',
                'rgba(244, 63, 94, 0.85)'
              ],
              borderColor: 'rgba(255,255,255,0.2)',
              borderWidth: 1,
              borderRadius: 6
            }
          ]
        }
      : {
          labels: [
            'Earth Age (4,540 Myr)',
            'Stromatolite Life (3,700 Myr)',
            'Cambrian Explosion (541 Myr)',
            'Age of Dinosaurs (252–66 Myr)',
            'Homo sapiens (0.3 Myr)'
          ],
          datasets: [
            {
              label: 'Millions of Years (Myr)',
              data: [4540, 3700, 541, 252, 0.3],
              backgroundColor: [
                'rgba(56, 189, 248, 0.75)',
                'rgba(16, 185, 129, 0.75)',
                'rgba(212, 175, 55, 0.75)',
                'rgba(245, 158, 11, 0.75)',
                'rgba(244, 63, 94, 0.9)'
              ],
              borderColor: 'rgba(255,255,255,0.2)',
              borderWidth: 1,
              borderRadius: 6
            }
          ]
        };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-chrono text-xs uppercase tracking-[0.25em] text-sky-300">
            ZONE 01 · DEEP TIME & EVOLUTION
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            BEFORE US — THE ORIGIN OF EVERYTHING
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            From the Big Bang ~13.8 billion years ago to the first farming communities of South Asia. Uncertain deep-time dates are marked explicitly as scientific estimates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onJumpDecade(-10000)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
        >
          <span>Enter Decade Engine at c. 10,000 BCE</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Animated 13-Stage Evolutionary Strip */}
      <div className="glass-panel mb-8 rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-chrono text-xs uppercase tracking-widest text-sky-300">
            13 CHRONOLOGICAL STAGES · SELECT A MILESTONE
          </span>
          <span className="font-chrono text-xs text-slate-400">
            Stage {stage.order} / {PREHISTORY_STAGES.length}
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {PREHISTORY_STAGES.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`min-w-[168px] shrink-0 rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="font-chrono text-[10px] text-sky-300">STAGE {String(item.order).padStart(2, '0')}</div>
                <div className="mt-1 line-clamp-1 font-display text-xs font-bold text-white">
                  {item.title}
                </div>
                <div className="mt-1 line-clamp-1 font-chrono text-[10px] text-slate-400">
                  {item.approxDate}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Stage Explorer */}
      <motion.div
        key={stage.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel-cyan mb-10 grid gap-6 rounded-3xl p-5 sm:p-8 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-sky-500/20 px-2.5 py-1 font-chrono text-xs font-semibold text-sky-200">
                STAGE {String(stage.order).padStart(2, '0')}
              </span>
              <BadgePill badge={stage.badge} />
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              {stage.title}
            </h2>
            <div className="mt-1.5 flex items-center gap-2 font-chrono text-sm text-amber-300">
              <Clock className="h-4 w-4" />
              <span>{stage.approxDate}</span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <h3 className="font-chrono text-xs uppercase tracking-wider text-sky-300">
                  What Happened
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{stage.whatHappened}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <h3 className="font-chrono text-xs uppercase tracking-wider text-emerald-300">
                  Scientific Explanation
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {stage.scientificExplanation}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <h3 className="font-chrono text-xs uppercase tracking-wider text-amber-300">
                  Why It Mattered
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{stage.whyItMattered}</p>
              </div>

              {stage.indiaConnection && (
                <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4">
                  <h3 className="font-chrono text-xs uppercase tracking-wider text-amber-200">
                    Indian Subcontinent Evidence
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-amber-50/90">
                    {stage.indiaConnection}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {stage.sources.map((src) => (
                <a
                  key={src.label}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-sky-200 transition hover:border-sky-400/50"
                >
                  <span>{src.institution}: {src.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onBookmarkItem({
                    id: stage.id,
                    title: stage.title,
                    dateLabel: stage.approxDate
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  isSaved
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400/45'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-300' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save Stage'}</span>
              </button>

              <button
                type="button"
                disabled={selectedIdx === 0}
                onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 hover:border-sky-400/40 disabled:opacity-35"
                aria-label="Previous Prehistory Stage"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={selectedIdx === PREHISTORY_STAGES.length - 1}
                onClick={() => setSelectedIdx((i) => Math.min(PREHISTORY_STAGES.length - 1, i + 1))}
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 hover:border-sky-400/40 disabled:opacity-35"
                aria-label="Next Prehistory Stage"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <ImageCardWithCredit
            mediaId={stage.mediaId}
            aspectClass="aspect-[16/11]"
            onExpand={onExpandImage}
          />
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-slate-300">
            <div className="flex items-center gap-2 font-chrono text-sky-300">
              <Sparkles className="h-4 w-4" />
              <span>COSMIC PERSPECTIVE</span>
            </div>
            <p className="mt-1.5 leading-relaxed">
              If Earth’s entire 4.54-billion-year history were compressed into a single 24-hour clock, anatomical{' '}
              <em className="text-white">Homo sapiens</em> (~300,000 years ago) would appear only in the final{' '}
              <strong className="text-amber-300">5.7 seconds before midnight</strong>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Cosmic Age Scale Comparator Chart */}
      <section className="glass-panel mb-12 rounded-3xl p-6 sm:p-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-chrono text-xs uppercase tracking-widest text-sky-300">
              SCALE VISUALIZATION
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Age of Universe, Earth, Life & Humanity Compared
            </h2>
          </div>

          <div className="flex gap-2 rounded-xl border border-white/10 bg-black/40 p-1">
            <button
              type="button"
              onClick={() => setScaleMode('cosmic')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                scaleMode === 'cosmic'
                  ? 'bg-sky-500/25 text-sky-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Cosmic (Billions of Yrs)
            </button>
            <button
              type="button"
              onClick={() => setScaleMode('earth')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                scaleMode === 'earth'
                  ? 'bg-amber-500/25 text-amber-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Planetary (Millions of Yrs)
            </button>
          </div>
        </div>

        <div className="h-72 w-full">
          <Bar
            data={chartData}
            options={{
              indexAxis: 'y',
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#0a1120',
                  titleColor: '#fbbf24',
                  bodyColor: '#e2e8f0',
                  borderColor: 'rgba(212,175,55,0.4)',
                  borderWidth: 1
                }
              },
              scales: {
                x: {
                  grid: { color: 'rgba(255,255,255,0.06)' },
                  ticks: { color: '#94a3b8' }
                },
                y: {
                  grid: { display: false },
                  ticks: { color: '#e2e8f0', font: { size: 12 } }
                }
              }
            }}
          />
        </div>
      </section>

      {/* Prehistoric Indian Subcontinent Exploration */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-2.5 text-amber-300">
            <Mountain className="h-5 w-5" />
          </div>
          <div>
            <span className="font-chrono text-xs uppercase tracking-widest text-amber-300">
              INDIA FOCUS · ARCHAEOLOGICAL RECORD
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              The Prehistoric Indian Subcontinent
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PREHISTORIC_INDIA_SITES.map((site) => (
            <article
              key={site.id}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-chrono text-xs text-amber-300">{site.region}</span>
                  <BadgePill badge={site.badge} />
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{site.name}</h3>
                <p className="mt-1 font-chrono text-xs text-sky-300">{site.approxDateRange}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-200">{site.significance}</p>

                <div className="mt-4 rounded-xl border border-white/10 bg-black/35 p-3.5 text-xs text-slate-300">
                  <strong className="text-amber-200">Material Evidence: </strong>
                  {site.archaeologicalEvidence}
                </div>

                <div className="mt-3 rounded-xl border border-sky-400/20 bg-sky-950/20 p-3 text-xs text-sky-200/90">
                  <strong>Dating & Uncertainty Note: </strong>
                  {site.datingNote}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                {site.sources.map((src) => (
                  <a
                    key={src.label}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline"
                  >
                    <span>{src.institution}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
