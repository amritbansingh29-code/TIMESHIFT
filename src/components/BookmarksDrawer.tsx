import React, { useState } from 'react';
import { X, Bookmark, Trash2, ArrowRight, Copy, Check } from 'lucide-react';
import type { BookmarkItem, ZoneId } from '../types/timeshift';

interface BookmarksDrawerProps {
  open: boolean;
  bookmarks: BookmarkItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onJumpBookmark: (zone: ZoneId, decade?: number) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  open,
  bookmarks,
  onClose,
  onRemove,
  onClearAll,
  onJumpBookmark
}) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopySummary = async () => {
    const text = bookmarks
      .map((b, i) => `${i + 1}. ${b.title} (${b.dateLabel}) [${b.type}]`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(`TIMESHIFT — My Journey Log\n${text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="glass-panel flex h-full w-full max-w-md flex-col justify-between border-l border-amber-400/30 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-amber-300" />
              <div>
                <div className="font-chrono text-[10px] uppercase tracking-widest text-amber-300">
                  LOCAL STORAGE LOG
                </div>
                <h2 className="font-display text-lg font-bold text-white">
                  Bookmarked Journey ({bookmarks.length})
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Bookmarks"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1">
            {bookmarks.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center text-xs text-slate-400">
                No temporal stops saved yet. Click <strong>Bookmark</strong> on any decade, Indian historical event, Yuga, prehistory stage, or future horizon to build your personal journey.
              </div>
            ) : (
              bookmarks.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onJumpBookmark(b.zone, b.decadeStart);
                      onClose();
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="font-chrono text-[10px] uppercase text-amber-300">
                      {b.type} · {b.dateLabel}
                    </div>
                    <div className="mt-0.5 truncate font-display text-sm font-semibold text-white hover:text-amber-200">
                      {b.title}
                    </div>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        onJumpBookmark(b.zone, b.decadeStart);
                        onClose();
                      }}
                      title="Jump to entry"
                      className="rounded-lg p-1.5 text-sky-300 hover:bg-sky-500/15"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(b.id)}
                      title="Remove bookmark"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {bookmarks.length > 0 && (
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-200"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Itinerary'}</span>
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-300 hover:border-rose-400/40 hover:text-rose-200"
            >
              Clear All
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
