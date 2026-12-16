import {ArrowUpRight, ExternalLink, X} from 'lucide-react';
import {useEffect} from 'react';
import type {ProjectItem} from '../data/portfolio';
import {ResilientImage} from './InteractivePrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#252B26] bg-[#090B0A]/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#969C95]">
            <span className="font-mono tabular-nums text-[#C5FF4A]">
              Project {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F5F0]">{project.status}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#252B26] bg-[#111512] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#252B26] bg-[#111512]">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090B0A] via-[#090B0A]/70 to-transparent px-6 pt-12 pb-4 sm:px-8">
            <p className="font-mono text-[11px] text-[#969C95]">
              {project.visualCaption}
            </p>
          </div>
        </div>

        {/* Case Study Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl"
            >
              {project.name}
            </h2>
            {project.tagline && (
              <p className="mt-2 font-display text-lg font-medium text-[#C5FF4A]">
                &ldquo;{project.tagline}&rdquo;
              </p>
            )}
            <p className="mt-4 text-base leading-relaxed text-[#F4F5F0]/90">
              {project.fullDescription}
            </p>
          </div>

          {/* Contribution & Status Grid */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#252B26] pt-6 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs tracking-[0.14em] text-[#C5FF4A] uppercase">
                My Contribution
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#969C95]">
                {project.contribution}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-[0.14em] text-[#C5FF4A] uppercase">
                Current Status &amp; Scope
              </h3>
              <p className="mt-2 text-sm font-medium text-[#F4F5F0]">
                {project.status}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#969C95]">
                {project.statusNote}
              </p>
            </div>
          </div>

          {/* Key Elements / Capabilities */}
          <div className="border-t border-[#252B26] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#C5FF4A] uppercase">
              Key Elements &amp; Architecture
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-[#252B26] bg-[#111512]/70 p-4 text-sm leading-relaxed text-[#F4F5F0]/85 rounded-xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies & Tools (clean unboxed typographic list) */}
          <div className="border-t border-[#252B26] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#969C95] uppercase">
              Technologies &amp; Tools
            </h3>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#F4F5F0]">
              {project.technologies.join('  /  ')}
            </p>
          </div>

          {/* Verified Links or Honest Placeholder Note */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#252B26] pt-6">
            <div className="flex flex-wrap items-center gap-4">
              {project.links.map((link) =>
                link.url ? (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C5FF4A] px-5 py-2.5 text-sm font-semibold text-[#090B0A] transition-colors hover:bg-[#d5ff78]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div key={link.label} className="text-xs text-[#969C95]">
                    <span className="font-medium text-[#F4F5F0]">
                      {link.label}:
                    </span>{' '}
                    {link.note}
                  </div>
                ),
              )}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                document
                  .getElementById('contact')
                  ?.scrollIntoView({behavior: 'smooth'});
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#C5FF4A] transition-colors hover:underline"
            >
              <span>Discuss this project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
