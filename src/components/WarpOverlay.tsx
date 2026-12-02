import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Orbit } from 'lucide-react';

interface WarpOverlayProps {
  active: boolean;
  targetLabel: string;
}

export const WarpOverlay: React.FC<WarpOverlayProps> = ({ active, targetLabel }) => {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#05070d]/70 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="flex flex-col items-center gap-3 rounded-3xl border border-amber-400/40 bg-[#0a1120]/90 px-8 py-6 text-center shadow-[0_0_60px_rgba(212,175,55,0.28)]"
          >
            <Orbit className="h-9 w-9 animate-spin text-amber-400" />
            <span className="font-chrono text-[11px] uppercase tracking-[0.35em] text-sky-300">
              CHRONOSPHERE SHIFTING
            </span>
            <p className="font-display text-2xl font-bold text-amber-200">{targetLabel}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
