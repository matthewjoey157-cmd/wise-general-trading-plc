import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { CtaBanner } from '@/components/Shared';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, IMG } from '@/data/site';
import type { GalleryCategory, GalleryItem } from '@/data/site';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered: GalleryItem[] =
    activeCategory === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const close = () => setLightboxIndex(null);
  const step = (dir: 1 | -1) => {
    setLightboxIndex((cur) => {
      if (cur === null) return cur;
      const next = (cur + dir + filtered.length) % filtered.length;
      return next;
    });
  };

  return (
    <>
      <PageHero
        eyebrow="Projects & Gallery"
        title="A Visual Look at Our Business Activities and Trading Operations"
        subtitle="Explore the business areas and activities associated with Wise General Trading PLC through a visual portfolio."
        image={IMG.portAerial}
        imageAlt="Aerial view of a busy cargo port with stacked containers"
      />

      <section className="bg-white py-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">Portfolio</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-brand-900 sm:text-4xl">
              Operations gallery
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-neutral-600 sm:text-lg">
              Explore the business areas and activities associated with {`Wise General Trading PLC`}{' '}
              through a visual portfolio — trading operations, industrial supply activities, products,
              and business environment.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              Photographs shown are illustrative of the company&rsquo;s business areas and are not
              presented as actual company projects or facilities.
            </p>
          </div>

          {/* Category filters */}
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
            {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat as GalleryCategory | 'All');
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-brand-800 text-white shadow-sm'
                    : 'bg-neutralbg text-neutral-700 ring-1 ring-black/5 hover:bg-brand-50 hover:text-brand-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <button
                key={`${item.title}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-xl"
                aria-label={`View ${item.title} larger`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: 'linear-gradient(rgba(0,0,0,0) 50%, rgba(0,0,0,0.72) 100%)' }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
                    {item.category}
                  </p>
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-brand-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ImageIcon className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Close image viewer"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].image}
              alt={`${filtered[lightboxIndex].title} — ${filtered[lightboxIndex].category}`}
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-base font-semibold text-white">{filtered[lightboxIndex].title}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-white/60">
                {filtered[lightboxIndex].category}
              </p>
            </figcaption>
          </figure>
        </div>
      )}

      <CtaBanner
        eyebrow="Work With Us"
        heading="Interested in Our Supply or Export Capabilities?"
        body="Contact Wise General Trading PLC to discuss paper production materials, industrial raw material importation, Ethiopian coffee, or mineral export opportunities."
      />
    </>
  );
}
