import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CREATIVE_LAB_ITEMS, type CreativeLabItem} from '../data/portfolio';
import {ResilientImage, ScrollReveal} from './InteractivePrimitives';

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
    <section
      id="creative-lab"
      className="border-b border-[#252B26] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Creative Lab
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Experiments beyond the interface.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#969C95] sm:text-base">
                Exploring AI filmmaking, character design, visual storytelling,
                AI video production, creative experiments, and creator
                campaigns. Visuals below are concept frames and look-development
                studies, not final film footage.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter creative lab studies"
            className="mt-8 flex flex-wrap items-center gap-2"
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
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#C5FF4A] text-[#090B0A]'
                      : 'border border-[#252B26] bg-[#111512] text-[#969C95] hover:border-[#3A443C] hover:text-[#F4F5F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Immersive Visual Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleItems.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 65}>
              <article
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
                data-cursor-label="VIEW STUDY"
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#252B26] bg-[#111512] transition-colors duration-200 hover:border-[#C5FF4A]/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090B0A]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0A]/90 via-[#090B0A]/25 to-transparent"
                  />

                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#252B26] bg-[#090B0A]/80 text-[#F4F5F0] opacity-85 transition-all group-hover:border-[#C5FF4A] group-hover:text-[#C5FF4A] group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#969C95]">
                      <span className="text-[#C5FF4A]">{item.assetKind}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.status}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F4F5F0] sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="border-t border-[#252B26] p-6">
                  <p className="text-xs font-medium text-[#969C95]">
                    {item.mediumLabel}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4F5F0]/85">
                    {item.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#969C95]">
                    {item.creativeFocus.join('  /  ')}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs text-[#969C95]">
              <span className="font-mono text-[#C5FF4A]">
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#252B26] bg-[#111512] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex max-h-[70vh] w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#252B26] bg-[#090B0A]"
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#252B26] bg-[#111512] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A]"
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#252B26] bg-[#111512] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A]"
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
