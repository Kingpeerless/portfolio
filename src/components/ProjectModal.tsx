import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Play,
  X,
} from 'lucide-react';
import {useEffect} from 'react';
import type {ProjectItem} from '../data/portfolio';
import {MagneticElement, ResilientImage} from './InteractivePrimitives';
import {XVideoPreview} from './XVideoPreview';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Navigation Return Bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#252B26] bg-[#090B0A]/96 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#C5FF4A] uppercase transition-colors hover:text-[#F4F5F0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Exhibition</span>
          </button>

          <div className="hidden items-center gap-2.5 text-xs text-[#969C95] sm:flex">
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#252B26] bg-[#111512] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero Visual or Official X Video Frame */}
        {project.videoTweetId && project.videoPostUrl ? (
          <div className="border-b border-[#252B26]">
            <XVideoPreview
              tweetId={project.videoTweetId}
              postUrl={project.videoPostUrl}
              title={project.name}
              posterImage={project.image}
              posterAlt={project.imageAlt}
              accentColor={project.accentHue}
              borderClass="border-0"
              minHeightClass="min-h-[420px] sm:min-h-[480px]"
            />
          </div>
        ) : (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#252B26] bg-[#111512]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090B0A] via-[#090B0A]/75 to-transparent px-6 pt-16 pb-5 sm:px-8">
              <p className="font-mono text-[11px] text-[#969C95]">
                {project.visualCaption}
              </p>
            </div>
          </div>
        )}

        {/* Structured Detail Content */}
        <div className="space-y-10 p-6 sm:p-10">
          {/* Title & Action Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#252B26] pb-8 lg:flex-row lg:items-end">
            <div>
              <p
                className="font-mono text-xs tracking-[0.16em] uppercase"
                style={{color: project.accentHue}}
              >
                {project.index} · {project.category}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-5xl"
              >
                {project.name}
              </h2>
              {project.tagline && (
                <p className="mt-2 font-display text-lg font-medium text-[#C5FF4A]">
                  &ldquo;{project.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Verified External Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {project.links.map((link) => {
                if (link.kind === 'play' && link.url) {
                  return (
                    <MagneticElement key={link.label} strength={0.2}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-2.5 bg-[#C5FF4A] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#090B0A] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#d5ff78] hover:shadow-[0_0_24px_rgba(197,255,74,0.4)]"
                      >
                        <Play
                          className="h-3.5 w-3.5 fill-current transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span>{link.label}</span>
                      </a>
                    </MagneticElement>
                  );
                }
                if (link.kind === 'source' && link.url) {
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#252B26] bg-[#111512] px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[#F4F5F0] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  );
                }
                if (link.url) {
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#C5FF4A]/70 px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[#C5FF4A] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#C5FF4A] hover:text-[#090B0A]"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <p key={link.label} className="text-xs text-[#969C95]">
                    <span className="font-medium text-[#F4F5F0]">
                      {link.label}:
                    </span>{' '}
                    {link.note}
                  </p>
                );
              })}
            </div>
          </div>

          {/* 1. Project Overview & 2. Problem / Creative Idea */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Project Overview
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#F4F5F0]/90">
                {project.overview}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Problem &amp; Creative Idea
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#969C95]">
                {project.conceptOrProblem}
              </p>
            </div>
          </div>

          {/* 3. My Role & 4. Creative or Technical Process */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#252B26] pt-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                My Role
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F5F0]/85">
                {project.role}
              </p>

              <div className="mt-6 border-t border-[#252B26] pt-5">
                <h4 className="font-mono text-xs tracking-[0.16em] text-[#969C95] uppercase">
                  Tools &amp; Technologies
                </h4>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#F4F5F0]">
                  {project.technologies.join('  /  ')}
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Creative &amp; Technical Process
              </h3>
              <ol className="mt-3 space-y-3">
                {project.process.map((step, idx) => (
                  <li
                    key={step}
                    className="flex gap-4 border border-[#252B26] bg-[#111512]/60 p-4 text-sm leading-relaxed text-[#F4F5F0]/85"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#C5FF4A]">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* 5. Highlights & 6. Project Status */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#252B26] pt-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#969C95] uppercase">
                Key Features &amp; Visual Motifs
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="border-b border-[#252B26]/80 pb-2.5 text-sm leading-relaxed text-[#969C95]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#252B26] bg-[#111512]/50 p-5 md:col-span-5">
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Project Status
              </h3>
              <p className="mt-2 font-display text-xl font-semibold text-[#F4F5F0]">
                {project.status}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#969C95]">
                {project.statusNote}
              </p>
            </div>
          </div>

          {/* Bottom Navigation Bar: Return to Gallery or Discuss */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#252B26] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#252B26] px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-[#F4F5F0] uppercase transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Project Exhibition</span>
            </button>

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
