import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { getMediaAsset } from '../data/mediaRegistry';

interface ImageLightboxProps {
  mediaId: string | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ mediaId, onClose }) => {
  if (!mediaId) return null;
  const asset = getMediaAsset(mediaId);

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/90 px-4 py-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <span className="font-chrono text-[11px] uppercase tracking-wider text-amber-300">
              {asset.authenticityTag} · {asset.dateLabel}
            </span>
            <h2 className="mt-0.5 font-display text-xl font-bold text-white">{asset.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Image Preview"
            className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
          <img
            src={asset.src}
            alt={asset.title}
            className="mx-auto max-h-[60vh] w-auto object-contain"
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">{asset.caption}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-slate-400">
          <span>
            Creator / Institution: <strong className="text-slate-200">{asset.creatorOrInstitution}</strong> ({asset.license})
          </span>
          {asset.sourceUrl.startsWith('http') && (
            <a
              href={asset.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-sky-200 hover:bg-sky-500/20"
            >
              <span>Inspect Original Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
