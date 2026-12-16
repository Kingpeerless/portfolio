import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CREATIVE_LAB_ITEMS, type CreativeLabItem} from '../data/portfolio';
import {
  ResilientImage,
  RoomThreshold,
  ScrollReveal,
} from './InteractivePrimitives';

type FilterCategory =
  | 'All'
  | 'AI Filmmaking'
  | 'Character Design'
  | 'Visual Storytelling'
  | 'AI Video & Experiments';

const CATEGORIES: FilterCategory[] = [
  'All',
  'AI Filmmaking',
  'Character Design',
  'Visual Storytelling',
  'AI Video & Experiments',
];

const GALLERY_LAYOUTS = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-16',
  'lg:col-span-5',
  'lg:col-span-7 lg:-mt-8',
];

const GALLERY_ASPECTS = [
  'aspect-[16/10]',
  'aspect-[4/3]',
  'aspect-[4/5]',
  'aspect-[16/9]',
];

export function CreativeLabSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? CREATIVE_LAB_ITEMS
      : CREATIVE_LAB_ITEMS.filter((item) => item.category === activeFilter);

  const activeLightboxItem: CreativeLabItem | null =
    lightboxIdx !== null ? visibleItems[lightboxIdx] ?? null : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, visibleItems.length]);

  return (
    <section id="creative-lab" className="pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="03"
        roomTitle="Creative Lab"
        subtitle="Experiments Beyond the Interface"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 border-b border-[#252B26] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-[#F4F5F0]">
                Experiments beyond{' '}
                <span className="text-[#C5FF4A]">the interface.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#969C95] sm:text-base">
                AI filmmaking, character design, visual storytelling, AI video
                production, creative experiments, and creator campaigns. Images
                below are concept frames and look-development studies—not final
                film footage.
              </p>
            </div>
          </div>

          {/* Minimal Typographic Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter creative lab studies"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {CATEGORIES.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(category);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[38px] border-b pb-1 font-mono text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'border-[#C5FF4A] text-[#C5FF4A]'
                      : 'border-transparent text-[#969C95] hover:text-[#F4F5F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Asymmetrical Staggered Gallery Wall */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {visibleItems.map((item, idx) => {
            const colClass =
              activeFilter === 'All'
                ? GALLERY_LAYOUTS[idx % GALLERY_LAYOUTS.length]
                : 'lg:col-span-6';
            const aspectClass =
              activeFilter === 'All'
                ? GALLERY_ASPECTS[idx % GALLERY_ASPECTS.length]
                : 'aspect-[16/10]';

            return (
              <div key={item.id} className={colClass}>
                <ScrollReveal delayMs={idx * 65}>
                  <figure
                    onClick={() => setLightboxIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIdx(idx);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open lightbox preview for ${item.title}`}
                    data-cursor-label="VIEW FRAME"
                    className="group cursor-pointer"
                  >
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] text-[#969C95]">
                      <span className="tabular-nums text-[#C5FF4A]">
                        FIG. 0{idx + 1}
                      </span>
                      <span>{item.assetKind}</span>
                    </div>

                    <div
                      className={`relative overflow-hidden border border-[#252B26] bg-[#090B0A] transition-colors duration-200 group-hover:border-[#C5FF4A]/70 ${aspectClass}`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90"
                      />
                      <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-[#252B26] bg-[#090B0A]/85 text-[#F4F5F0] transition-colors group-hover:border-[#C5FF4A] group-hover:text-[#C5FF4A]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>

                    <figcaption className="mt-4 border-t border-[#252B26]/80 pt-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F5F0] transition-colors group-hover:text-[#C5FF4A] sm:text-2xl">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#969C95]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#969C95]">
                        {item.description}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[#F4F5F0]/70">
                        {item.mediumLabel} · {item.creativeFocus.join(' / ')}
                      </p>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Exhibition Lightbox */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/94 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono text-xs text-[#969C95]">
              <span className="text-[#C5FF4A]">
                {activeLightboxItem.assetKind}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{activeLightboxItem.mediumLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex max-h-[70vh] w-full max-w-5xl flex-1 items-center justify-center overflow-hidden border border-[#252B26] bg-[#090B0A]"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src={activeLightboxItem.image}
              alt={activeLightboxItem.imageAlt}
              fallbackTitle={activeLightboxItem.title}
              className="max-h-[70vh] w-auto object-contain"
            />
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 sm:flex-row sm:items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#F4F5F0]">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-[#969C95]">
                {activeLightboxItem.description}
              </p>
            </div>

            {visibleItems.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + visibleItems.length) % visibleItems.length,
                    )
                  }
                  aria-label="Previous study"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="px-2 font-mono text-xs tabular-nums text-[#969C95]">
                  {(lightboxIdx ?? 0) + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : (prev + 1) % visibleItems.length,
                    )
                  }
                  aria-label="Next study"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
