import React, { useState } from 'react';
import { ExternalLink, Camera, Info } from 'lucide-react';
import { getMediaAsset } from '../data/mediaRegistry';

interface ImageCardProps {
  mediaId: string;
  aspectClass?: string;
  compact?: boolean;
  onExpand?: (mediaId: string) => void;
}

export const ImageCardWithCredit: React.FC<ImageCardProps> = ({
  mediaId,
  aspectClass = 'aspect-[16/10]',
  compact = false,
  onExpand
}) => {
  const asset = getMediaAsset(mediaId);
  const [errored, setErrored] = useState(false);

  const isConceptual =
    asset.authenticityTag === 'AI-Generated Conceptual Projection' ||
    asset.authenticityTag === 'Artistic Visualisation (Traditional Narrative)' ||
    asset.authenticityTag === 'Scientific Reconstruction';

  return (
    <figure className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#070b15]">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-slate-950 ${
          onExpand ? 'cursor-pointer' : ''
        }`}
        onClick={() => onExpand?.(asset.id)}
      >
        {!errored ? (
          <img
            src={asset.src}
            alt={asset.title}
            loading="lazy"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-center">
            <Camera className="mb-2 h-8 w-8 text-amber-400/70" />
            <p className="text-sm font-medium text-slate-200">{asset.title}</p>
            <p className="mt-1 text-xs text-slate-400">{asset.creatorOrInstitution}</p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070d]/90 via-transparent to-[#05070d]/30" />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
              isConceptual
                ? 'border-cyan-400/40 bg-cyan-950/75 text-cyan-200'
                : 'border-amber-400/40 bg-black/70 text-amber-200'
            }`}
          >
            <Info className="h-3 w-3" />
            {asset.authenticityTag}
          </span>
        </div>

        <div className="absolute bottom-2.5 right-3 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-chrono text-slate-300 backdrop-blur-sm">
          {asset.dateLabel}
        </div>
      </div>

      <figcaption className={compact ? 'p-3' : 'p-4'}>
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-display text-sm font-semibold text-slate-100 leading-snug">
            {asset.title}
          </h4>
          {asset.sourceUrl.startsWith('http') && (
            <a
              href={asset.sourceUrl}
              target="_blank"
              rel="noreferrer"
              title="Open primary media archive source"
              className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
        {!compact && (
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{asset.caption}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2 text-[11px] text-slate-400">
          <span className="truncate">Credit: {asset.creatorOrInstitution}</span>
          <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-300">
            {asset.license}
          </span>
        </div>
      </figcaption>
    </figure>
  );
};
