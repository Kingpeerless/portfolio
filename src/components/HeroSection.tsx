import {ArrowDown, ArrowRight, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FOCUS_AREAS, SITE_CONFIG} from '../data/portfolio';
import {HeroCreativeUniverse} from './HeroCreativeUniverse';
import {KineticWordLine, MagneticElement} from './InteractivePrimitives';

export function HeroSection() {
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [showAvailabilityDetail, setShowAvailabilityDetail] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
  };

  const currentFocus = FOCUS_AREAS[activeDiscipline];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-58px)] flex-col justify-between pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1360px] flex-1 px-5 sm:px-8">
        {/* Top Studio Coordinates Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252B26]/80 pb-4 text-xs text-[#969C95]">
          <p className="font-mono tracking-[0.18em] text-[#C5FF4A] uppercase">
            Independent Builder / Creative Technologist
          </p>
          <p className="font-mono tracking-[0.16em] uppercase">
            {SITE_CONFIG.handle} · {SITE_CONFIG.location}
          </p>
        </div>

        {/* Asymmetrical Stage: Oversized Kinetic Type + My Creative Universe */}
        <div className="relative mt-8 grid grid-cols-1 items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Oversized Kinetic Headline Composition */}
          <div className="relative z-10 lg:col-span-7">
            <h1 className="font-display text-[clamp(2.75rem,7.2vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.035em] uppercase">
              <span className="block">
                <KineticWordLine text="I BUILD" />
              </span>
              <span className="block sm:pl-[8%]">
                <KineticWordLine text="WITH AI." />
              </span>
              <span className="block">
                <KineticWordLine text="I CREATE" />
              </span>
              <span className="block sm:pl-[12%]">
                <KineticWordLine text="WITH PURPOSE." accentWord="PURPOSE." />
              </span>
            </h1>
          </div>

          {/* Right Side: Interactive 3D Creative Universe */}
          <div className="relative z-10 lg:col-span-5">
            <HeroCreativeUniverse />
          </div>
        </div>

        {/* Bottom Studio Desk Strip: Copy + CTAs + Interactive Discipline Switch */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#252B26]/80 pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-base font-medium leading-relaxed text-[#F4F5F0] sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#969C95]">
              From intelligent software products to cinematic AI experiences, I
              turn ambitious ideas into things people can actually interact
              with.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticElement strength={0.24}>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('projects');
                  }}
                  data-cursor-label="ENTER"
                  className="group inline-flex min-h-[44px] items-center gap-3 bg-[#C5FF4A] px-6 py-3 text-sm font-semibold text-[#090B0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d6ff80]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#252B26] px-6 py-3 text-sm font-medium text-[#F4F5F0] whitespace-nowrap shrink-0 transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticElement>
            </div>
          </div>

          {/* Interactive Discipline Switcher */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Studio focus modes"
              className="flex items-center gap-5 border-b border-[#252B26] pb-2.5"
            >
              {FOCUS_AREAS.map((area, idx) => {
                const active = activeDiscipline === idx;
                return (
                  <button
                    key={area.index}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDiscipline(idx)}
                    onMouseEnter={() => setActiveDiscipline(idx)}
                    className={`font-mono text-xs tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#C5FF4A]'
                        : 'text-[#969C95] hover:text-[#F4F5F0]'
                    }`}
                  >
                    <span className="mr-1.5 tabular-nums">{area.index}</span>
                    {area.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 min-h-[64px]">
              <p className="text-sm font-medium text-[#F4F5F0]">
                {currentFocus.subtitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#969C95]">
                {currentFocus.description}
              </p>
            </div>
          </div>

          {/* Editable Availability + Scroll Indicator */}
          <div className="flex flex-col items-start justify-between gap-4 lg:col-span-2 lg:items-end">
            <button
              type="button"
              onClick={() => setShowAvailabilityDetail((v) => !v)}
              aria-expanded={showAvailabilityDetail}
              className="inline-flex items-center gap-1.5 text-left font-mono text-[11px] text-[#969C95] transition-colors hover:text-[#F4F5F0] lg:text-right"
            >
              <span className="text-[#C5FF4A]">STATUS:</span>
              <span>OPEN</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${
                  showAvailabilityDetail ? 'rotate-180 text-[#C5FF4A]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {showAvailabilityDetail && (
              <p className="text-xs leading-relaxed text-[#969C95] lg:text-right">
                {SITE_CONFIG.availability.label}
              </p>
            )}

            <button
              type="button"
              onClick={() => scrollTo('introduction')}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#969C95] uppercase transition-colors hover:text-[#C5FF4A]"
            >
              <span>Enter Studio</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
