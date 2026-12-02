import React from 'react';
import {
  CheckCircle2,
  Landmark,
  FlaskConical,
  Clock,
  Sparkles,
  Scale,
  HelpCircle,
  TrendingUp,
  Compass,
  Orbit
} from 'lucide-react';
import type { EpistemicBadge } from '../types/timeshift';

const STYLE_MAP: Record<EpistemicBadge, { classes: string; icon: React.ReactNode }> = {
  'Historically documented': {
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />
  },
  'Archaeologically supported': {
    classes: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    icon: <Landmark className="w-3.5 h-3.5" />
  },
  'Scientific consensus': {
    classes: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    icon: <FlaskConical className="w-3.5 h-3.5" />
  },
  'Approximate date': {
    classes: 'bg-yellow-500/15 text-yellow-200 border-yellow-400/35',
    icon: <Clock className="w-3.5 h-3.5" />
  },
  'Traditional account': {
    classes: 'bg-orange-500/15 text-orange-300 border-orange-400/40',
    icon: <Sparkles className="w-3.5 h-3.5" />
  },
  'Scholarly debate': {
    classes: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
    icon: <Scale className="w-3.5 h-3.5" />
  },
  'Uncertain attribution': {
    classes: 'bg-slate-500/20 text-slate-300 border-slate-400/35',
    icon: <HelpCircle className="w-3.5 h-3.5" />
  },
  'Evidence-based projection': {
    classes: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
    icon: <TrendingUp className="w-3.5 h-3.5" />
  },
  'Plausible scenario': {
    classes: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35',
    icon: <Compass className="w-3.5 h-3.5" />
  },
  'Speculative possibility': {
    classes: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/35',
    icon: <Orbit className="w-3.5 h-3.5" />
  }
};

export const BadgePill: React.FC<{ badge: EpistemicBadge; className?: string }> = ({
  badge,
  className = ''
}) => {
  const cfg = STYLE_MAP[badge] || STYLE_MAP['Approximate date'];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide border ${cfg.classes} ${className}`}
    >
      {cfg.icon}
      <span>{badge}</span>
    </span>
  );
};
