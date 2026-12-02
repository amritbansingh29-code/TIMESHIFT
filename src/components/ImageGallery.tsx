import React, { useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/mediaRegistry';
import type { MediaAsset } from '../types/timeshift';
import { ImageCardWithCredit } from './ImageCardWithCredit';

interface ImageGalleryProps {
  onExpandImage: (mediaId: string) => void;
}

const CATEGORIES: ('All' | MediaAsset['category'])[] = [
  'All',
  'Before Humanity',
  'Four Yugas',
  'Ancient India',
  'Medieval India',
  'Colonial India',
  'Independent India',
  'World History',
  'Future Concept Art'
];

export const ImageGallery: React.FC<ImageGalleryProps> = ({ onExpandImage }) => {
  const [category, setCategory] = useState<'All' | MediaAsset['category']>('All');

  const items =
    category === 'All'
      ? MEDIA_ASSETS.filter((m) => m.id !== 'hero-cosmos')
      : MEDIA_ASSETS.filter((m) => m.category === category);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 border-b border-white/10 pb-8">
        <span className="font-chrono text-xs uppercase tracking-[0.25em] text-amber-300">
          ARCHIVAL & CONCEPTUAL CURATION
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          HISTORICAL IMAGE GALLERY
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          Every photograph, NASA deep-space capture, ASI excavation view, classical manuscript, and conceptual projection carries full creator, license, and institutional attribution.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1 font-chrono text-xs text-slate-400">
          <Filter className="h-3.5 w-3.5" />
          Filter:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              category === cat
                ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ImageCardWithCredit key={item.id} mediaId={item.id} onExpand={onExpandImage} />
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-slate-400">
        Looking for primary museum archives? Open any image’s{' '}
        <ExternalLink className="inline h-3.5 w-3.5 text-amber-300" /> link to inspect the original Wikimedia Commons, NASA, ISRO, British Library, or museum record.
      </div>
    </div>
  );
};
