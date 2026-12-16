import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../../config/destinations';
import type { GalleryImage } from '../../types';
import { SectionHeading } from '../common/SectionHeading';
import { ImageLightbox } from './ImageLightbox';

const GALLERY_FILTERS = [
  'All',
  'Dubai',
  'Vietnam',
  'Thailand',
  'Singapore',
  'Malaysia',
  'CIS & Caucasus',
  'Islands',
  'India Domestic',
  'Cruises',
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export const DestinationGallery: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleImages: GalleryImage[] = useMemo(() => {
    if (filter === 'All') {
      // Balanced showcase across all destinations on initial "All" view
      return GALLERY_ITEMS.filter((_, idx) => idx % 2 === 0 || idx < 6);
    }
    return GALLERY_ITEMS.filter((img) => img.category === filter);
  }, [filter]);

  return (
    <section
      id="gallery"
      aria-label="Destination Inspiration Gallery"
      className="py-16 sm:py-20 lg:py-24 bg-skyblue/40 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="DESTINATION GALLERY"
            title={
              <>
                Visual Inspiration Across{' '}
                <span className="font-editorial font-semibold italic text-ocean">
                  Every Horizon
                </span>
              </>
            }
            subtitle="Curated international destination photography showcasing skylines, heritage bays, tropical islands and ocean voyages."
          />

          <div
            role="group"
            aria-label="Filter gallery by destination"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-ink hover:border-ocean/50 hover:text-ocean'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleImages.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full view of ${img.title}`}
              className={`group relative overflow-hidden rounded-2xl bg-navy text-left shadow-soft focus-visible:ring-2 focus-visible:ring-ocean ${
                idx === 0 && filter === 'All' ? 'sm:col-span-2 aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[16/10]'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
              />
              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-all group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block rounded-md bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-100 backdrop-blur-sm">
                  {img.category}
                </span>
                <p className="mt-1.5 font-heading text-base font-bold text-white sm:text-lg">
                  {img.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={visibleImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
};
