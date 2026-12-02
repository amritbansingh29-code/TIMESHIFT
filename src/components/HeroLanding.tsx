import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Compass,
  Orbit,
  Landmark,
  Globe2,
  Rocket,
  ShieldCheck,
  BookOpen,
  Play
} from 'lucide-react';
import type { ZoneId } from '../types/timeshift';
import {
  decadeToSlider,
  formatDecadeRange,
  getEraThemeByYear,
  sliderToDecade
} from '../utils/chrono';

interface HeroLandingProps {
  activeDecade: number;
  onEnterMachine: (targetDecade: number) => void;
  onExploreZone: (zone: ZoneId) => void;
  onStartGuidedJourney: () => void;
}

const DESTINATIONS: {
  id: ZoneId;
  num: string;
  title: string;
  subtitle: string;
  eraTag: string;
  accent: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'before-humanity',
    num: 'ZONE 01',
    title: 'Before Humanity',
    subtitle: 'Big Bang to prehistoric India: 13.8 billion years of cosmic, planetary & evolutionary origins.',
    eraTag: '13.8 Bya – c. 7000 BCE',
    accent: 'from-sky-500/20 to-indigo-900/20 border-sky-400/30 hover:border-sky-300/60',
    icon: <Orbit className="h-6 w-6 text-sky-300" />
  },
  {
    id: 'four-yugas',
    num: 'ZONE 02',
    title: 'The Four Yugas',
    subtitle: 'Satya, Treta, Dwapara & Kali — India’s cosmic age system presented with full academic clarity.',
    eraTag: 'Traditional Hindu Cosmology',
    accent: 'from-amber-500/20 to-orange-950/25 border-amber-400/35 hover:border-amber-300/70',
    icon: <Sparkles className="h-6 w-6 text-amber-300" />
  },
  {
    id: 'india-ages',
    num: 'ZONE 03',
    title: 'India Through the Ages',
    subtitle: 'Harappa, Ashoka, Nalanda, Cholas, Mughals, Marathas, Sikh Gurus, 1947 Freedom & ISRO.',
    eraTag: 'Bhimbetka – 2026 CE',
    accent: 'from-yellow-500/20 to-amber-950/20 border-yellow-400/35 hover:border-yellow-300/70',
    icon: <Landmark className="h-6 w-6 text-yellow-300" />
  },
  {
    id: 'world-decade',
    num: 'ZONE 04',
    title: 'The World Timeline',
    subtitle: 'Decade-by-decade Bharat vs. World split screen across Asia, Africa, Middle East, Americas & Europe.',
    eraTag: '10,000 BCE – 2300 CE',
    accent: 'from-emerald-500/20 to-teal-950/25 border-emerald-400/35 hover:border-emerald-300/70',
    icon: <Globe2 className="h-6 w-6 text-emerald-300" />
  },
  {
    id: 'future-earth',
    num: 'ZONE 05',
    title: 'Future Earth — 2300',
    subtitle: 'AI, clean grids, sponge cities, lunar & Martian bases — clearly separated by confidence level.',
    eraTag: '2026 – 2300 CE Projections',
    accent: 'from-cyan-500/20 to-violet-950/25 border-cyan-400/35 hover:border-cyan-300/70',
    icon: <Rocket className="h-6 w-6 text-cyan-300" />
  }
];

export const HeroLanding: React.FC<HeroLandingProps> = ({
  activeDecade,
  onEnterMachine,
  onExploreZone,
  onStartGuidedJourney
}) => {
  const [dialDecade, setDialDecade] = useState<number>(activeDecade);
  const dialTheme = getEraThemeByYear(dialDecade);
  const sliderPos = Math.round(decadeToSlider(dialDecade));
  const dialRotation = ((sliderPos / 1000) * 360).toFixed(1);

  const scrollToDestinations = () => {
    document.getElementById('journey-destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-10">
      {/* FULL-SCREEN HERO EXPERIENCE */}
      <section className="relative flex min-h-[calc(100vh-64px)] items-center overflow-hidden border-b border-white/10 px-4 py-12 sm:px-6 lg:py-16">
        {/* Background Layering */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen"
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/ai/hero-cosmos.jpg')` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070d]/85 via-[#060a16]/65 to-[#05070d]" />
        <div className="pointer-events-none absolute inset-0 observatory-grid opacity-55" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <Compass className="h-3.5 w-3.5 text-amber-300" />
              <span>Code Canvas · AAGAZ 1.0 · Interactive Historical & Future Observatory</span>
            </div>

            <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              TIME<span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-sky-300 bg-clip-text text-transparent">SHIFT</span>
            </h1>
            <p className="mt-3 font-display text-xl font-semibold tracking-wide text-amber-200/95 sm:text-2xl">
              THE HISTORY OF EVERYTHING. THE FUTURE OF EVERYONE.
            </p>
            <p className="mt-4 max-w-xl font-serif-archive text-xl italic leading-relaxed text-slate-300 sm:text-2xl">
              “From the birth of the universe to the future of humanity, explore the moments that shaped our existence.”
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Centre-staging <strong className="text-amber-200">Bharat (India)</strong> alongside parallel world civilisations across Asia, Africa, the Middle East, Europe, and the Americas — decade by decade from 10,000 BCE to 2300 CE.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onEnterMachine(dialDecade)}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 px-6 py-3.5 font-display text-sm font-bold tracking-wider text-slate-950 shadow-[0_0_32px_rgba(245,158,11,0.45)] transition hover:scale-[1.02] hover:shadow-[0_0_42px_rgba(245,158,11,0.65)]"
              >
                <Orbit className="h-4.5 w-4.5 transition-transform duration-500 group-hover:rotate-180" />
                <span>ENTER THE TIME MACHINE</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToDestinations}
                className="inline-flex items-center gap-2 rounded-2xl border border-sky-400/40 bg-sky-500/10 px-5 py-3.5 font-display text-sm font-semibold tracking-wider text-sky-200 transition hover:bg-sky-500/20"
              >
                <span>EXPLORE TIMELINE</span>
              </button>

              <button
                type="button"
                onClick={onStartGuidedJourney}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <Play className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <span>Guided Tour</span>
              </button>
            </div>
          </motion.div>

          {/* Right Circular Chronosphere Time Machine Dial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col items-center lg:col-span-6"
          >
            <div className="glass-panel-gold relative flex w-full max-w-[460px] flex-col items-center rounded-[2rem] p-6 sm:p-8">
              {/* Circular SVG Astrolabe Rings */}
              <div className="relative flex h-64 w-64 items-center justify-center sm:h-76 sm:w-76">
                {/* Outer Slow Ring */}
                <svg
                  viewBox="0 0 300 300"
                  className="animate-spin-slow absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="142"
                    fill="none"
                    stroke="rgba(212,175,55,0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="130"
                    fill="none"
                    stroke="rgba(56,189,248,0.28)"
                    strokeWidth="1"
                  />
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 15 * Math.PI) / 180;
                    const x1 = 150 + Math.cos(angle) * 133;
                    const y1 = 150 + Math.sin(angle) * 133;
                    const x2 = 150 + Math.cos(angle) * 141;
                    const y2 = 150 + Math.sin(angle) * 141;
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={i % 3 === 0 ? '#f59e0b' : 'rgba(226,232,240,0.3)'}
                        strokeWidth={i % 3 === 0 ? '2' : '1'}
                      />
                    );
                  })}
                </svg>

                {/* Middle Counter-Rotating Ring */}
                <svg
                  viewBox="0 0 300 300"
                  className="animate-spin-reverse-slow absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="112"
                    fill="none"
                    stroke="rgba(212,175,55,0.45)"
                    strokeWidth="2"
                    strokeDasharray="24 10 4 10"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="96"
                    fill="none"
                    stroke="rgba(56,189,248,0.4)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Interactive Dial Indicator Needle */}
                <div
                  className="pointer-events-none absolute inset-0 transition-transform duration-300"
                  style={{ transform: `rotate(${dialRotation}deg)` }}
                >
                  <div className="mx-auto mt-2 h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_16px_#f59e0b]" />
                </div>

                {/* Central Glowing Year Readout */}
                <div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-amber-400/50 bg-[#050812]/90 p-4 text-center shadow-[inset_0_0_32px_rgba(56,189,248,0.16),0_0_40px_rgba(212,175,55,0.2)]">
                  <span className="font-chrono text-[10px] uppercase tracking-[0.25em] text-sky-300">
                    TARGET LOCK
                  </span>
                  <div className="mt-1 font-chrono text-lg font-bold leading-tight text-amber-200 sm:text-xl">
                    {formatDecadeRange(dialDecade)}
                  </div>
                  <span className="mt-1.5 line-clamp-2 text-[10px] text-slate-400">
                    {dialTheme.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEnterMachine(dialDecade)}
                    className="mt-2.5 rounded-full bg-amber-400/90 px-3.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-amber-300"
                  >
                    INITIATE JUMP
                  </button>
                </div>
              </div>

              {/* Integrated Digital Timeline Scrubber inside Chronosphere */}
              <div className="mt-5 w-full">
                <div className="mb-1 flex items-center justify-between font-chrono text-[10px] text-slate-400">
                  <span>10,000 BCE</span>
                  <span className="text-amber-300">DRAG CHRONO RING</span>
                  <span>2300 CE</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={sliderPos}
                  onChange={(e) => setDialDecade(sliderToDecade(Number(e.target.value)))}
                  aria-label="Hero chronosphere timeline selector"
                  className="chrono-slider w-full"
                />

                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {[
                    { y: -2500, label: '2500 BCE' },
                    { y: -260, label: '260 BCE' },
                    { y: 1010, label: '1010 CE' },
                    { y: 1940, label: '1947 CE' },
                    { y: 1990, label: '1991 CE' },
                    { y: 2020, label: '2026 CE' },
                    { y: 2100, label: '2100 CE' }
                  ].map((p) => (
                    <button
                      key={p.y}
                      type="button"
                      onClick={() => setDialDecade(p.y)}
                      className={`rounded-md border px-2 py-0.5 font-chrono text-[10px] transition ${
                        dialDecade === p.y
                          ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FIVE JOURNEY DESTINATIONS + EPISTEMOLOGICAL COMPASS */}
      <section id="journey-destinations" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {/* Epistemological Distinction Banner */}
        <div className="glass-panel mb-10 rounded-2xl border-l-4 border-l-amber-400 p-5 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 rounded-xl bg-amber-400/15 p-2.5 text-amber-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white sm:text-lg">
                  Historical Integrity Standard — Evidence, Tradition & Foresight Separated
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  TIMESHIFT maintains strict academic clarity: <strong className="text-emerald-300">documented historical archives & inscriptions</strong>, <strong className="text-sky-300">peer-reviewed scientific & archaeological evidence</strong>, <strong className="text-orange-300">traditional Hindu cosmological narratives (the Four Yugas)</strong>, and <strong className="text-cyan-300">uncertain future scenarios (2026–2300)</strong> are always distinctly labelled and linked to primary sources.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onExploreZone('vault')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
            >
              <BookOpen className="h-4 w-4" />
              <span>Open Source Vault</span>
            </button>
          </div>
        </div>

        {/* 5 Journey Destinations */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
              SELECT YOUR DESTINATION
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Five Temporal Zones Across Space, Civilisation & Future
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DESTINATIONS.map((dest, idx) => (
            <motion.button
              key={dest.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => onExploreZone(dest.id)}
              className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-b p-5 text-left transition duration-300 hover:-translate-y-1 ${dest.accent}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-chrono text-[10px] tracking-widest text-slate-300">
                    {dest.num}
                  </span>
                  {dest.icon}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-amber-200">
                  {dest.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{dest.subtitle}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-chrono text-[10px] text-slate-300">{dest.eraTag}</span>
                <ArrowRight className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};
