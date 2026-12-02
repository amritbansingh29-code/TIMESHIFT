import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Scale,
  Landmark,
  Calculator,
  ExternalLink,
  Bookmark,
  ShieldAlert
} from 'lucide-react';
import { FOUR_YUGAS, YUGA_TIME_MATH } from '../data/yugasData';
import { BadgePill } from './BadgePill';
import { ImageCardWithCredit } from './ImageCardWithCredit';

interface ZoneFourYugasProps {
  selectedYugaId: 'satya' | 'treta' | 'dwapara' | 'kali';
  onSelectYuga: (id: 'satya' | 'treta' | 'dwapara' | 'kali') => void;
  onBookmarkItem: (item: { id: string; title: string; dateLabel: string }) => void;
  bookmarkedIds: Set<string>;
  onExpandImage: (mediaId: string) => void;
}

export const ZoneFourYugas: React.FC<ZoneFourYugasProps> = ({
  selectedYugaId,
  onSelectYuga,
  onBookmarkItem,
  bookmarkedIds,
  onExpandImage
}) => {
  const [epistemicTab, setEpistemicTab] = useState<
    'traditionalAccounts' | 'literaryEvidence' | 'archaeologicalEvidence' | 'scholarlyDebates'
  >('traditionalAccounts');
  const [divineMultiplier, setDivineMultiplier] = useState<number>(1);

  const activeYuga = FOUR_YUGAS.find((y) => y.id === selectedYugaId) || FOUR_YUGAS[0];
  const isSaved = bookmarkedIds.has(`yuga-${activeYuga.id}`);

  const wheelAngles = [
    { id: 'satya' as const, start: -90, end: 0, label: 'SATYA', color: '#f59e0b' },
    { id: 'treta' as const, start: 0, end: 90, label: 'TRETA', color: '#eab308' },
    { id: 'dwapara' as const, start: 90, end: 180, label: 'DWAPARA', color: '#38bdf8' },
    { id: 'kali' as const, start: 180, end: 270, label: 'KALI', color: '#a855f7' }
  ];

  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  };

  const describeArc = (cx: number, cy: number, rOuter: number, rInner: number, startAngle: number, endAngle: number) => {
    const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
    const p2 = polarToCartesian(cx, cy, rOuter, endAngle);
    const p3 = polarToCartesian(cx, cy, rInner, endAngle);
    const p4 = polarToCartesian(cx, cy, rInner, startAngle);
    return `M ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rInner} ${rInner} 0 0 0 ${p4.x} ${p4.y} Z`;
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 border-b border-white/10 pb-8">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
          ZONE 02 · TRADITIONAL INDIAN COSMOLOGY
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          THE FOUR YUGAS — INDIA’S COSMIC AGE SYSTEM
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          An immersive exploration of the classical Chaturyuga cycle — Satya, Treta, Dwapara, and Kali — presented through classical artworks, manuscripts, scriptural philosophy, and rigorous separation from empirical archaeology.
        </p>

        {/* Critical Historical Accuracy Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-orange-400/40 bg-orange-950/25 p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" />
          <div className="text-xs leading-relaxed text-orange-100/90 sm:text-sm">
            <strong className="text-orange-200">Historical Accuracy Principle: </strong>
            The Four Yugas belong to traditional Hindu cosmology, epic literature, and Puranic theology. Their vast chronological spans (totaling 4.32 million human years per Mahayuga) are NOT archaeologically verified historical dates. Every entry below explicitly separates traditional beliefs, literary sources, empirical archaeology, and scholarly scholarship.
          </div>
        </div>
      </div>

      {/* Wheel + Selectable Yuga Cards */}
      <div className="mb-10 grid items-center gap-8 lg:grid-cols-12">
        {/* 4-Part Circular Interactive Yuga Wheel */}
        <div className="glass-panel-gold flex flex-col items-center rounded-3xl p-6 lg:col-span-5">
          <div className="mb-3 font-chrono text-xs uppercase tracking-widest text-amber-300">
            INTERACTIVE CHATURYUGA WHEEL
          </div>
          <svg viewBox="0 0 320 320" className="h-72 w-72 sm:h-80 sm:w-80">
            {wheelAngles.map((seg) => {
              const selected = seg.id === activeYuga.id;
              const mid = (seg.start + seg.end) / 2;
              const labelPos = polarToCartesian(160, 160, 102, mid);
              return (
                <g
                  key={seg.id}
                  onClick={() => onSelectYuga(seg.id)}
                  className="cursor-pointer transition-opacity"
                >
                  <path
                    d={describeArc(160, 160, selected ? 148 : 138, 62, seg.start + 2, seg.end - 2)}
                    fill={seg.color}
                    fillOpacity={selected ? 0.36 : 0.14}
                    stroke={seg.color}
                    strokeWidth={selected ? 2.5 : 1}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#f8fafc"
                    fontSize="12"
                    fontWeight="700"
                    className="pointer-events-none font-display tracking-wider"
                  >
                    {seg.label}
                  </text>
                </g>
              );
            })}
            <circle cx="160" cy="160" r="54" fill="#060a14" stroke="#d4af37" strokeWidth="1.5" />
            <text
              x="160"
              y="153"
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="11"
              className="font-chrono"
            >
              DHARMA
            </text>
            <text
              x="160"
              y="171"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="16"
              fontWeight="700"
              className="font-display"
            >
              {activeYuga.dharmaLegs}/4 LEGS
            </text>
          </svg>
          <p className="mt-2 text-center text-xs text-slate-400">
            Click any quadrant of the wheel to shift across the four traditional ages.
          </p>
        </div>

        {/* 4 Selectable Yuga Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {FOUR_YUGAS.map((yuga) => {
            const active = yuga.id === activeYuga.id;
            return (
              <button
                key={yuga.id}
                type="button"
                onClick={() => onSelectYuga(yuga.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  active
                    ? `bg-white/[0.08] shadow-xl ${yuga.glowClass}`
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-chrono text-xs text-slate-400">
                    AGE {String(yuga.order).padStart(2, '0')}
                  </span>
                  <span className="font-chrono text-xs font-semibold text-amber-300">
                    {yuga.dharmaLegs}/4 Dharma
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{yuga.name}</h3>
                <p className="text-xs text-amber-200/80">{yuga.sanskritName}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{yuga.theme}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 font-chrono text-[11px] text-slate-400">
                  <span>Traditional span: {yuga.humanYears.toLocaleString()} yrs</span>
                  <span>{yuga.divineYears.toLocaleString()} divine yrs</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Yuga Deep-Dive Storytelling & Epistemic Separation */}
      <motion.div
        key={activeYuga.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel mb-12 rounded-3xl p-6 sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <BadgePill badge="Traditional account" />
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-chrono text-xs text-amber-200">
                {activeYuga.divineYears.toLocaleString()} Divine Years ·{' '}
                {activeYuga.humanYears.toLocaleString()} Human Years (Cosmological)
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              {activeYuga.name}{' '}
              <span className="text-lg font-normal text-amber-300">({activeYuga.sanskritName})</span>
            </h2>
            <p className="mt-1 font-serif-archive text-xl italic text-amber-100/90">
              {activeYuga.theme}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Visual Environment: {activeYuga.visualThemeDescription}
            </p>

            {/* Traditional Accounts */}
            <div className="mt-6 space-y-3">
              <h3 className="flex items-center gap-2 font-chrono text-xs uppercase tracking-wider text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span>Traditional Accounts & Narrative Significance</span>
              </h3>
              {activeYuga.traditionalAccounts.map((p, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-slate-200">
                  {p}
                </p>
              ))}
            </div>

            {/* Philosophical Ideas */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-4">
              <h3 className="font-chrono text-xs uppercase tracking-wider text-sky-300">
                Core Philosophical Themes
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                {activeYuga.philosophicalIdeas.map((idea, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scripture & Figures */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {activeYuga.keyTextsAndFigures.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="font-display text-xs font-bold text-amber-200">{item.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Artwork & A/B/C/D Academic Separation */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <ImageCardWithCredit
              mediaId={activeYuga.mediaId}
              aspectClass="aspect-[16/11]"
              onExpand={onExpandImage}
            />

            <div className="rounded-2xl border border-amber-400/30 bg-[#080d1a] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-chrono text-xs uppercase tracking-wider text-amber-300">
                  4-PILLAR EPISTEMIC BREAKDOWN
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onBookmarkItem({
                      id: `yuga-${activeYuga.id}`,
                      title: activeYuga.name,
                      dateLabel: 'Traditional Cosmology'
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs text-amber-200 hover:underline"
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-300' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { key: 'traditionalAccounts' as const, label: 'A. Traditional', icon: <Sparkles className="h-3 w-3" /> },
                  { key: 'literaryEvidence' as const, label: 'B. Literary', icon: <BookOpen className="h-3 w-3" /> },
                  { key: 'archaeologicalEvidence' as const, label: 'C. Archaeological', icon: <Landmark className="h-3 w-3" /> },
                  { key: 'scholarlyDebates' as const, label: 'D. Scholarship', icon: <Scale className="h-3 w-3" /> }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setEpistemicTab(tab.key)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                      epistemicTab === tab.key
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-white/10 bg-black/45 p-3.5 text-xs leading-relaxed text-slate-200">
                {activeYuga.epistemicSections[epistemicTab]}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {activeYuga.sources.map((src) => (
                  <a
                    key={src.label}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-sky-300 hover:underline"
                  >
                    <span>{src.institution}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Comparison Matrix & Traditional Time Math Calculator */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="glass-panel rounded-3xl p-6 lg:col-span-7">
          <h3 className="font-display text-xl font-bold text-white">
            Comparative Overview of the Four Yugas
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 font-chrono text-[11px] uppercase text-amber-300">
                  <th className="py-2 pr-3">Yuga</th>
                  <th className="py-2 pr-3">Dharma Ratio</th>
                  <th className="py-2 pr-3">Divine Years</th>
                  <th className="py-2 pr-3">Human Years</th>
                  <th className="py-2">Associated Epics / Texts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {FOUR_YUGAS.map((y) => (
                  <tr
                    key={y.id}
                    onClick={() => onSelectYuga(y.id)}
                    className={`cursor-pointer transition hover:bg-white/5 ${
                      y.id === activeYuga.id ? 'bg-amber-500/10 text-white' : ''
                    }`}
                  >
                    <td className="py-3 pr-3 font-semibold text-amber-200">{y.name}</td>
                    <td className="py-3 pr-3 font-chrono">{y.dharmaLegs}/4 ({y.dharmaLegs * 25}%)</td>
                    <td className="py-3 pr-3 font-chrono">{y.divineYears.toLocaleString()}</td>
                    <td className="py-3 pr-3 font-chrono">{y.humanYears.toLocaleString()}</td>
                    <td className="py-3">{y.keyTextsAndFigures[0].title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass-panel-gold rounded-3xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2 font-chrono text-xs uppercase tracking-wider text-amber-300">
            <Calculator className="h-4 w-4" />
            <span>TRADITIONAL PURANIC TIME CALCULATOR</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold text-white">
            Divine Years to Human Years
          </h3>
          <p className="mt-1 text-xs text-slate-300">{YUGA_TIME_MATH.divineYearToHuman}</p>

          <div className="mt-4">
            <label className="block font-chrono text-xs text-slate-300">
              Select Mahayuga Multiplier: <strong className="text-amber-300">{divineMultiplier}×</strong>
            </label>
            <input
              type="range"
              min={1}
              max={14}
              value={divineMultiplier}
              onChange={(e) => setDivineMultiplier(Number(e.target.value))}
              className="chrono-slider mt-2 w-full"
            />
          </div>

          <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-black/45 p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Mahayugas ({divineMultiplier}× 12,000 divine yrs):</span>
              <span className="font-chrono font-bold text-amber-200">
                {(divineMultiplier * 4320000).toLocaleString()} human yrs
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">1 Manvantara (71 Mahayugas):</span>
              <span className="font-chrono text-sky-200">306,720,000 human yrs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">1 Kalpa (Day of Brahma = 1,000 Mahayugas):</span>
              <span className="font-chrono text-emerald-200">4,320,000,000 human yrs</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
