import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowRight
} from 'lucide-react';
import { JOURNEY_STOPS } from '../data/quizData';
import { getMediaAsset } from '../data/mediaRegistry';
import type { ZoneId } from '../types/timeshift';

interface JourneyModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToStop: (zone: ZoneId, decade?: number) => void;
}

export const JourneyModal: React.FC<JourneyModalProps> = ({ open, onClose, onJumpToStop }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= JOURNEY_STOPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5200);
    return () => clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;

  const stop = JOURNEY_STOPS[stepIdx];
  const asset = getMediaAsset(stop.mediaId);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel-gold max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-amber-300" />
            <div>
              <div className="font-chrono text-[10px] uppercase tracking-widest text-amber-300">
                GUIDED TIME TRAVEL JOURNEY MODE
              </div>
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                Stop {stop.stepNumber} of {JOURNEY_STOPS.length}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Guided Journey"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Progress Dots */}
        <div className="mt-4 flex items-center gap-1.5">
          {JOURNEY_STOPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setStepIdx(idx);
                setPlaying(false);
              }}
              aria-label={`Jump to stop ${s.stepNumber}: ${s.title}`}
              className={`h-2 flex-1 rounded-full transition ${
                idx === stepIdx
                  ? 'bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.7)]'
                  : idx < stepIdx
                  ? 'bg-amber-400/45'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stop.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="mt-6 grid items-center gap-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img
                  src={asset.src}
                  alt={asset.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400">
                {asset.title} · {asset.creatorOrInstitution}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="inline-block rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-chrono text-sm font-bold text-amber-200">
                {stop.yearDisplay}
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {stop.title}
              </h3>
              <p className="mt-2 font-serif-archive text-lg italic leading-relaxed text-slate-200">
                {stop.narration}
              </p>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="rounded-xl border border-amber-400/25 bg-amber-950/20 p-3">
                  <strong className="text-amber-300">Bharat (India): </strong>
                  <span className="text-slate-200">{stop.indiaHighlight}</span>
                </div>
                <div className="rounded-xl border border-sky-400/25 bg-sky-950/20 p-3">
                  <strong className="text-sky-300">The World: </strong>
                  <span className="text-slate-200">{stop.worldHighlight}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Playback Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{playing ? 'Pause Tour' : 'Auto-Play Tour'}</span>
            </button>

            <button
              type="button"
              disabled={stepIdx === JOURNEY_STOPS.length - 1}
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => Math.min(JOURNEY_STOPS.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200 disabled:opacity-35"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              onJumpToStop(stop.zone, stop.decadeStart);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            <span>Explore Full Zone & Sources</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
