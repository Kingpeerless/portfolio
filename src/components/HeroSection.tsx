import {ArrowDown, ArrowRight, ChevronDown, MapPin} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG} from '../data/portfolio';
import {HeroOrbitalVisual} from './HeroOrbitalVisual';
import {InteractiveHeadline, MagneticElement} from './InteractivePrimitives';

export function HeroSection() {
  const [showAvailabilityDetail, setShowAvailabilityDetail] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="home"
      className="relative border-b border-[#252B26] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Eyebrow + Location */}
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium tracking-[0.14em] text-[#969C95] uppercase">
                <span className="text-[#C5FF4A]">
                  Independent Builder / Creative Technologist
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#F4F5F0]/80">
                  <MapPin className="h-3.5 w-3.5 text-[#969C95]" aria-hidden="true" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              {/* Interactive Display Headline */}
              <InteractiveHeadline
                lines={['I BUILD WITH AI.', 'I CREATE WITH PURPOSE.']}
                accentWord="PURPOSE."
                className="font-display text-[clamp(2.35rem,4.6vw,4.25rem)] font-bold leading-[1.03] tracking-tight"
              />

              {/* Primary Tagline & Supporting Copy */}
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#F4F5F0]/90 sm:text-xl">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#969C95]">
                From intelligent software products to cinematic AI experiences, I turn
                ambitious ideas into things people can actually interact with.
              </p>

              {/* Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticElement strength={0.22}>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('projects');
                    }}
                    className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#C5FF4A] px-6 py-3 text-sm font-semibold text-[#090B0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d5ff78]"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticElement>

                <MagneticElement strength={0.2}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('contact');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#252B26] bg-[#111512] px-6 py-3 text-sm font-medium text-[#F4F5F0] whitespace-nowrap shrink-0 transition-colors hover:border-[#C5FF4A]/60 hover:text-[#C5FF4A]"
                  >
                    <span>Let&apos;s Connect</span>
                  </a>
                </MagneticElement>
              </div>
            </div>

            {/* Editable Availability Indicator & Brand Signature (clean unboxed treatment) */}
            <div className="mt-10 border-t border-[#252B26] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setShowAvailabilityDetail((v) => !v)}
                  aria-expanded={showAvailabilityDetail}
                  className="group inline-flex items-center gap-2 text-left text-xs text-[#969C95] transition-colors hover:text-[#F4F5F0]"
                >
                  <span className="font-mono text-[#C5FF4A]">STATUS</span>
                  <span aria-hidden="true">/</span>
                  <span>{SITE_CONFIG.availability.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showAvailabilityDetail ? 'rotate-180 text-[#C5FF4A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('introduction')}
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#969C95] transition-colors hover:text-[#C5FF4A]"
                >
                  <span>SCROLL</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {showAvailabilityDetail && (
                <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#969C95]">
                  {SITE_CONFIG.availability.detail}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Personal Brand Visual */}
          <div className="lg:col-span-5">
            <HeroOrbitalVisual />
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-t border-b border-[#252B26]/70 bg-[#111512]/50 py-3"
      >
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-mono text-xs tracking-[0.18em] text-[#969C95] uppercase">
          <span>Stephencreates</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>AI Builder</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Creative Technologist</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Interactive Software</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>AI Filmmaking</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Human-in-the-Loop Systems</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Stephencreates</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>AI Builder</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Creative Technologist</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Interactive Software</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>AI Filmmaking</span>
          <span className="text-[#C5FF4A]">·</span>
          <span>Human-in-the-Loop Systems</span>
          <span className="text-[#C5FF4A]">·</span>
        </div>
      </div>
    </section>
  );
}
