import {ArrowUp, ArrowUpRight, Grid} from 'lucide-react';
import {SITE_CONFIG} from '../data/portfolio';
import {useScrollProgress} from '../hooks/usePortfolioMotion';
import {MagneticElement} from './InteractivePrimitives';

interface FooterProps {
  showGuides: boolean;
  onToggleGuides: () => void;
}

export function Footer({showGuides, onToggleGuides}: FooterProps) {
  const scrollProgress = useScrollProgress();
  const scrollPct = Math.round(scrollProgress * 100);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#090B0A] py-10">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[#F4F5F0]">
            {SITE_CONFIG.name}{' '}
            <span className="font-normal text-[#969C95]">
              · {SITE_CONFIG.handle}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#969C95]">
            {SITE_CONFIG.positioning} · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {/* Subtle hidden playground delight: Architectural Grid Overlay Toggle */}
          <button
            type="button"
            onClick={onToggleGuides}
            aria-pressed={showGuides}
            className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
              showGuides
                ? 'border-[#C5FF4A] text-[#C5FF4A]'
                : 'border-[#252B26] text-[#969C95] hover:border-[#3A443C] hover:text-[#F4F5F0]'
            }`}
          >
            <Grid className="h-3 w-3" aria-hidden="true" />
            <span>{showGuides ? 'Guides On' : 'Guides'}</span>
          </button>

          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#969C95] transition-colors hover:text-[#C5FF4A]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#969C95] transition-colors hover:text-[#C5FF4A]"
          >
            <span>X ({SITE_CONFIG.xHandle})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <MagneticElement strength={0.25}>
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor-label="TOP"
              aria-label="Back to top"
              className="group inline-flex min-h-[42px] items-center gap-2.5 border border-[#252B26] bg-[#111512] px-4 py-2 text-xs font-medium text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
            >
              <span className="font-mono tabular-nums text-[#969C95] group-hover:text-[#C5FF4A]">
                {String(scrollPct).padStart(2, '0')}%
              </span>
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </MagneticElement>
        </div>
      </div>
    </footer>
  );
}
