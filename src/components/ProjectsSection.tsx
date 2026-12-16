import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Flame,
  Play,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {
  FOOD_LEGENDS_GAME_URL,
  FOOD_LEGENDS_REPO_URL,
  PROJECTS,
  SENTRA_REPO_URL,
  type ProjectItem,
} from '../data/portfolio';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';
import {
  MagneticElement,
  ResilientImage,
  RoomThreshold,
  ScrollReveal,
} from './InteractivePrimitives';
import {ProjectModal} from './ProjectModal';
import {XVideoPreview} from './XVideoPreview';

const ARCADE_MODES = [
  {
    id: 'heroes',
    label: 'Burger & Pizza Heroes',
    detail:
      'Side-scrolling cartoon combat featuring burger and pizza defenders taking on waves of animated food enemies and bosses.',
  },
  {
    id: 'modes',
    label: 'Campaign & Survival',
    detail:
      'Structured campaign stages paired with survival waves, Food Coins progression, and an in-game upgrade shop.',
  },
  {
    id: 'runworld',
    label: 'RUN.world Integration',
    detail:
      'Deployed playable arcade build with ongoing RUN.world leaderboard work (blockchain wallet integration is not claimed complete).',
  },
];

const SENTRA_SCENARIOS = [
  {
    id: 'allow',
    subsystem: 'Agent Registry',
    command: 'policy.evaluate({ agent: "doc-indexer", action: "read_index" })',
    verdict: 'ALLOW',
    badgeClass: 'border-[#C5FF4A]/70 bg-[#C5FF4A]/12 text-[#C5FF4A]',
    detail:
      'Agent Registry confirms read-only scope. Transaction Firewall permits simulated request deterministically.',
  },
  {
    id: 'warn',
    subsystem: 'Human Approval Center',
    command:
      'policy.evaluate({ agent: "ops-assistant", action: "propose_transfer_sim" })',
    verdict: 'WARN · HUMAN APPROVAL',
    badgeClass: 'border-amber-400/70 bg-amber-400/12 text-amber-300',
    detail:
      'Flagged by deterministic threshold rule and routed to Human Approval Center. Simulated only—no real transactions signed.',
  },
  {
    id: 'block',
    subsystem: 'Threat Lab',
    command:
      'policy.evaluate({ agent: "unknown-runner", action: "unregistered_exec" })',
    verdict: 'BLOCK',
    badgeClass: 'border-rose-400/70 bg-rose-400/12 text-rose-300',
    detail:
      'Threat Lab policy blocks unregistered actor outside authorized boundary before execution.',
  },
];

const SENTRA_MODULES = [
  'Agent Registry',
  'Transaction Firewall',
  'Human Approval Center',
  'Threat Lab',
];

const PTO_CRAFT_NOTES = [
  {
    id: 'material',
    label: 'Handmade Materials',
    detail:
      'Tactile wool felt, weathered timber shelves, and brushed copper-brass joints crafted to avoid sterile CG surfaces.',
  },
  {
    id: 'lantern',
    label: 'Lantern Lighting',
    detail:
      'Warm copper-gold lantern glow and deep holiday crimson accents illuminating Nick-2 in a chaotic North Pole.',
  },
];

interface ExhibitionStageProps {
  image: string;
  imageAlt: string;
  fallbackTitle: string;
  aspectClass: string;
  cursorLabel: string;
  hoverLabel: string;
  lightTint: string;
  borderHoverClass: string;
  onClick: () => void;
  onHoverChange?: (hovered: boolean) => void;
  ariaLabel: string;
  topBar?: React.ReactNode;
  overlayContent?: React.ReactNode;
  imgTransformOverride?: string;
  imgExtraClass?: string;
}

function InteractiveExhibitionStage({
  image,
  imageAlt,
  fallbackTitle,
  aspectClass,
  cursorLabel,
  hoverLabel,
  lightTint,
  borderHoverClass,
  onClick,
  onHoverChange,
  ariaLabel,
  topBar,
  overlayContent,
  imgTransformOverride,
  imgExtraClass = '',
}: ExhibitionStageProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();
  const [motion, setMotion] = useState({
    rx: 0,
    ry: 0,
    imgX: 0,
    imgY: 0,
    mx: 50,
    my: 50,
    hovered: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !finePointer || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;
    setMotion({
      rx: -ny * 5.5,
      ry: nx * 6.5,
      imgX: -nx * 16,
      imgY: -ny * 12,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleMouseEnter = () => {
    setMotion((prev) => ({...prev, hovered: true}));
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    setMotion({
      rx: 0,
      ry: 0,
      imgX: 0,
      imgY: 0,
      mx: 50,
      my: 50,
      hovered: false,
    });
    onHoverChange?.(false);
  };

  const computedImgTransform = imgTransformOverride
    ? imgTransformOverride
    : reducedMotion || !finePointer
      ? undefined
      : `translate3d(${motion.imgX}px, ${motion.imgY}px, 0) scale(${
          motion.hovered ? 1.06 : 1.015
        })`;

  return (
    <div
      ref={frameRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      data-cursor-label={cursorLabel}
      className={`group relative cursor-pointer overflow-hidden border border-[#252B26] bg-[#090B0A] transition-colors duration-300 ${borderHoverClass}`}
      style={{
        transform:
          reducedMotion || !finePointer
            ? undefined
            : `perspective(1200px) rotateX(${motion.rx}deg) rotateY(${motion.ry}deg)`,
        transition: motion.hovered
          ? 'transform 140ms ease-out, border-color 220ms ease'
          : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease',
      }}
    >
      {topBar}

      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <div
          className="h-full w-full"
          style={{
            transform: computedImgTransform,
            transition: imgTransformOverride
              ? 'transform 1400ms cubic-bezier(0.16, 1, 0.3, 1)'
              : motion.hovered
                ? 'transform 180ms ease-out'
                : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <ResilientImage
            src={image}
            alt={imageAlt}
            fallbackTitle={fallbackTitle}
            className={`h-full w-full object-cover ${imgExtraClass}`}
          />
        </div>

        {/* Cursor-tracked ambient lighting overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: motion.hovered ? 1 : 0.28,
            background: `radial-gradient(440px circle at ${motion.mx}% ${motion.my}%, ${lightTint}, transparent 68%)`,
          }}
        />

        {/* Contextual hover interaction label */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-4 right-4 z-20 border border-[#F4F5F0]/25 bg-[#090B0A]/88 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F4F5F0] uppercase backdrop-blur-sm transition-all duration-200 ${
            motion.hovered
              ? 'translate-y-0 opacity-100'
              : '-translate-y-1 opacity-0 sm:opacity-75'
          }`}
        >
          {hoverLabel}
        </div>

        {overlayContent}
      </div>
    </div>
  );
}

interface CaseStudyLedgerProps {
  visionLabel?: string;
  vision: string;
  role: string;
  technologies: string[];
  accentColor: string;
  compact?: boolean;
}

function CaseStudyLedger({
  visionLabel = 'Problem & Vision',
  vision,
  role,
  technologies,
  accentColor,
  compact = false,
}: CaseStudyLedgerProps) {
  return (
    <div
      className={`border-t border-[#252B26] ${
        compact ? 'mt-5 space-y-3.5 pt-4' : 'mt-6 space-y-4 pt-5'
      }`}
    >
      <div
        className={`grid grid-cols-1 gap-4 ${
          compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'
        }`}
      >
        <div>
          <p
            className="font-mono text-[10px] tracking-[0.16em] uppercase"
            style={{color: accentColor}}
          >
            {visionLabel}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#969C95]">
            {vision}
          </p>
        </div>
        <div>
          <p
            className="font-mono text-[10px] tracking-[0.16em] uppercase"
            style={{color: accentColor}}
          >
            My Role &amp; Contributions
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#F4F5F0]/85">
            {role}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#252B26]/70 pt-3">
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#969C95] uppercase">
          Tools &amp; Stack
        </span>
        <span className="font-mono text-[11px] leading-relaxed text-[#F4F5F0]/90">
          {technologies.join(' · ')}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);
  const [arcadeIdx, setArcadeIdx] = useState(0);
  const [sentraIdx, setSentraIdx] = useState(1);
  const [speakerFrameMode, setSpeakerFrameMode] = useState<'wide' | 'portrait'>(
    'wide',
  );
  const [ptoCraftIdx, setPtoCraftIdx] = useState(0);
  const [lanternWarmth, setLanternWarmth] = useState(true);
  const [bbContrastFocus, setBbContrastFocus] = useState<'street' | 'skyline'>(
    'street',
  );

  // Subtle slow cinema transition for The Last Speaker when not hovered
  useEffect(() => {
    if (reducedMotion || hoveredRoom === 'last-speaker') return;
    const timer = window.setInterval(() => {
      setSpeakerFrameMode((prev) => (prev === 'wide' ? 'portrait' : 'wide'));
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoveredRoom]);

  const foodLegends = PROJECTS[0];
  const sentra = PROJECTS[1];
  const lastSpeaker = PROJECTS[2];
  const pto = PROJECTS[3];
  const bbBoy = PROJECTS[4];

  return (
    <section id="projects" className="pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="02"
        roomTitle="Project Case Studies"
        subtitle="Five Distinct Studio Rooms"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#252B26] pb-12 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.4rem,5.5vw,5rem)] font-bold leading-[0.96] tracking-tight text-[#F4F5F0]">
                Project Case Studies
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#969C95] sm:text-base">
              Five individually art-directed case studies spanning arcade game
              engineering, deterministic AI governance, and cinematic
              storytelling—each presenting the core idea, my role, stack, and
              playable or video previews.
            </p>
          </div>
        </ScrollReveal>

        {/* ================================================================
            ROOM 01: FOOD LEGENDS — COLORFUL ARCADE UNIVERSE
            ================================================================ */}
        <ScrollReveal>
          <article
            id="project-food-legends"
            className="relative mt-16 scroll-mt-24 border-b border-[#252B26] pb-24"
          >
            {/* Colorful arcade parallax ambient aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-10 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,184,77,0.7), rgba(255,94,91,0.4), transparent 70%)',
              }}
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Wide Arcade Parallax Stage */}
              <div className="lg:col-span-7">
                <InteractiveExhibitionStage
                  image={foodLegends.image}
                  imageAlt={foodLegends.imageAlt}
                  fallbackTitle={foodLegends.name}
                  aspectClass="aspect-[16/10]"
                  cursorLabel="PLAYFUL EXPLORE"
                  hoverLabel="PLAYFUL EXPLORE"
                  lightTint="rgba(255, 184, 77, 0.28)"
                  borderHoverClass="hover:border-[#FFB84D]"
                  onClick={() => setSelectedProject(foodLegends)}
                  onHoverChange={(h) =>
                    setHoveredRoom(h ? 'food-legends' : null)
                  }
                  ariaLabel="Open detailed case study for FOOD LEGENDS"
                  topBar={
                    <div className="flex items-center justify-between border-b border-[#FFB84D]/35 bg-[#130E08] px-4 py-2.5 font-mono text-[11px] text-[#FFB84D]">
                      <span>ARCADE UNIVERSE · BURGER &amp; PIZZA HEROES</span>
                      <span>REACT · PIXIJS · VITE</span>
                    </div>
                  }
                  overlayContent={
                    <>
                      {/* Subtle game-inspired scanlines on hover */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                          hoveredRoom === 'food-legends'
                            ? 'opacity-30'
                            : 'opacity-0'
                        }`}
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(0deg, rgba(255,184,77,0.16) 0px, rgba(255,184,77,0.16) 1px, transparent 1px, transparent 4px)',
                        }}
                      />

                      {/* Floating animated hero emblem badges (subtle character movement) */}
                      <div
                        aria-hidden="true"
                        className="animate-gentle-float pointer-events-none absolute bottom-4 left-4 z-10 flex flex-wrap items-center gap-2"
                      >
                        <span className="border border-[#FFB84D]/70 bg-[#090B0A]/90 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#FFB84D]">
                          BURGER HERO
                        </span>
                        <span className="border border-[#FF6B3D]/70 bg-[#090B0A]/90 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#FF8C66]">
                          PIZZA HERO
                        </span>
                      </div>
                    </>
                  }
                />
              </div>

              {/* Arcade Editorial & Live Action Column */}
              <div className="lg:col-span-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-[clamp(3.8rem,8vw,6.8rem)] font-bold leading-none tabular-nums text-[#FFB84D]/25"
                  >
                    01
                  </span>
                  <span className="font-mono text-xs text-[#FFB84D]">
                    {foodLegends.status}
                  </span>
                </div>

                <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#969C95] uppercase">
                  {foodLegends.category}
                </p>

                <h3
                  className={`mt-2 font-display text-4xl font-bold tracking-tight transition-transform duration-200 sm:text-5xl ${
                    hoveredRoom === 'food-legends'
                      ? 'translate-x-1.5 text-[#FFB84D]'
                      : 'text-[#F4F5F0]'
                  }`}
                >
                  {foodLegends.name}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#969C95]">
                  {foodLegends.shortDescription}
                </p>

                {/* Interactive Gameplay Switcher */}
                <div className="mt-6 border-t border-[#252B26] pt-5">
                  <div
                    role="tablist"
                    aria-label="Food Legends features"
                    className="flex flex-wrap gap-2"
                  >
                    {ARCADE_MODES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={arcadeIdx === idx}
                        onClick={() => setArcadeIdx(idx)}
                        className={`min-h-[36px] border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                          arcadeIdx === idx
                            ? 'border-[#FFB84D] bg-[#FFB84D] font-semibold text-[#090B0A]'
                            : 'border-[#252B26] bg-[#111512] text-[#969C95] hover:border-[#FFB84D]/60 hover:text-[#F4F5F0]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 min-h-[44px] text-sm leading-relaxed text-[#F4F5F0]/85">
                    {ARCADE_MODES[arcadeIdx].detail}
                  </p>
                </div>

                <CaseStudyLedger
                  visionLabel="Idea & Gameplay Loop"
                  vision={foodLegends.conceptOrProblem}
                  role={foodLegends.role}
                  technologies={foodLegends.technologies}
                  accentColor="#FFB84D"
                  compact
                />

                {/* Verified Live Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <MagneticElement strength={0.25}>
                    <a
                      href={FOOD_LEGENDS_GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="PLAY NOW"
                      className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#C5FF4A] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#090B0A] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#d6ff80] hover:shadow-[0_0_26px_rgba(197,255,74,0.42)]"
                    >
                      <Play
                        className="h-3.5 w-3.5 fill-current transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>PLAY GAME</span>
                    </a>
                  </MagneticElement>

                  <a
                    href={FOOD_LEGENDS_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="GITHUB"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#252B26] bg-[#111512] px-4 py-3 font-mono text-xs tracking-[0.12em] text-[#F4F5F0] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>VIEW SOURCE CODE</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(foodLegends)}
                    className="inline-flex min-h-[46px] items-center gap-1.5 px-2 font-mono text-xs text-[#FFB84D] uppercase transition-colors hover:underline"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* ================================================================
            ROOM 02: SENTRA — INTELLIGENT SECURITY SYSTEM
            ================================================================ */}
        <ScrollReveal>
          <article
            id="project-sentra"
            className="relative mt-20 scroll-mt-24 border-b border-[#252B26] pb-24"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Security Control Environment */}
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-[clamp(3.8rem,8vw,6.8rem)] font-bold leading-none tabular-nums text-[#C5FF4A]/25"
                  >
                    02
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C5FF4A]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{sentra.status}</span>
                  </span>
                </div>

                <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#969C95] uppercase">
                  {sentra.category}
                </p>

                <h3
                  className={`mt-2 font-display text-4xl font-bold tracking-tight transition-transform duration-200 sm:text-5xl ${
                    hoveredRoom === 'sentra'
                      ? 'translate-x-1.5 text-[#C5FF4A]'
                      : 'text-[#F4F5F0]'
                  }`}
                >
                  {sentra.name}
                </h3>

                {sentra.tagline && (
                  <p className="mt-2 font-display text-lg font-medium text-[#C5FF4A]">
                    &ldquo;{sentra.tagline}&rdquo;
                  </p>
                )}

                <p className="mt-3 text-base leading-relaxed text-[#969C95]">
                  {sentra.shortDescription}
                </p>

                {/* Terminal-Inspired Deterministic Policy Decision Visualizer */}
                <div className="mt-6 border border-[#252B26] bg-[#060908] p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-[#252B26] pb-2.5 font-mono text-[11px] text-[#969C95]">
                    <span className="inline-flex items-center gap-1.5 text-[#C5FF4A]">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>POLICY DECISION TRACE</span>
                    </span>
                    <span>SIMULATED ONLY</span>
                  </div>

                  {/* Subsystem Monitor Strip */}
                  <div className="mt-3 grid grid-cols-2 gap-1.5 border-b border-[#252B26] pb-3 font-mono text-[10px] sm:grid-cols-4">
                    {SENTRA_MODULES.map((mod) => {
                      const activeSub =
                        SENTRA_SCENARIOS[sentraIdx].subsystem === mod ||
                        mod === 'Transaction Firewall';
                      return (
                        <span
                          key={mod}
                          className={`truncate border px-2 py-1 text-center ${
                            activeSub
                              ? 'border-[#C5FF4A]/60 text-[#C5FF4A]'
                              : 'border-[#252B26]/70 text-[#969C95]/70'
                          }`}
                        >
                          {mod}
                        </span>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    {SENTRA_SCENARIOS.map((sc, idx) => {
                      const active = sentraIdx === idx;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setSentraIdx(idx)}
                          className={`flex items-center justify-between gap-2 border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                            active
                              ? 'border-[#C5FF4A]/70 bg-[#111512] text-[#F4F5F0]'
                              : 'border-[#252B26]/70 bg-transparent text-[#969C95] hover:border-[#3A443C] hover:text-[#F4F5F0]'
                          }`}
                        >
                          <span className="truncate">{sc.command}</span>
                          <span className="shrink-0 text-[10px]">
                            {sc.verdict.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 border-t border-[#252B26] pt-3">
                    <span
                      className={`inline-block border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${SENTRA_SCENARIOS[sentraIdx].badgeClass}`}
                    >
                      {SENTRA_SCENARIOS[sentraIdx].verdict}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#969C95]">
                      {SENTRA_SCENARIOS[sentraIdx].detail}
                    </p>
                  </div>
                </div>

                <CaseStudyLedger
                  visionLabel="Problem & Architecture"
                  vision={sentra.conceptOrProblem}
                  role={sentra.role}
                  technologies={sentra.technologies}
                  accentColor="#C5FF4A"
                  compact
                />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticElement strength={0.2}>
                      <a
                        href={SENTRA_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label="GITHUB"
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#C5FF4A] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-[#090B0A] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#d6ff80] hover:shadow-[0_0_24px_rgba(197,255,74,0.36)]"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>VIEW SOURCE CODE</span>
                      </a>
                    </MagneticElement>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(sentra)}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#C5FF4A]/70 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#C5FF4A] uppercase transition-colors hover:bg-[#C5FF4A] hover:text-[#090B0A]"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="font-mono text-[11px] text-[#969C95]">
                    Simulated only · no real financial execution
                  </span>
                </div>
              </div>

              {/* Right Security Monitoring Frame */}
              <div className="order-1 lg:order-2 lg:col-span-7">
                <InteractiveExhibitionStage
                  image={sentra.image}
                  imageAlt={sentra.imageAlt}
                  fallbackTitle={sentra.name}
                  aspectClass="aspect-[16/10]"
                  cursorLabel="INSPECT SENTRA"
                  hoverLabel="INSPECT POLICY GATE"
                  lightTint="rgba(197, 255, 74, 0.18)"
                  borderHoverClass="hover:border-[#C5FF4A]"
                  onClick={() => setSelectedProject(sentra)}
                  onHoverChange={(h) => setHoveredRoom(h ? 'sentra' : null)}
                  ariaLabel="Open detailed case study for SENTRA"
                  topBar={
                    <div className="flex items-center justify-between border-b border-[#252B26] bg-[#060908] px-4 py-2.5 font-mono text-[11px] text-[#969C95]">
                      <span className="text-[#C5FF4A]">
                        SENTRA // DETERMINISTIC GOVERNANCE CONTROL
                      </span>
                      <span>ALLOW · WARN · BLOCK</span>
                    </div>
                  }
                  overlayContent={
                    <div
                      aria-hidden="true"
                      className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#C5FF4A]/16 to-transparent"
                    />
                  }
                />
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* ================================================================
            ROOM 03: THE LAST SPEAKER — CINEMATIC MYSTERY (21:9)
            ================================================================ */}
        <ScrollReveal>
          <article
            id="project-the-last-speaker"
            className="relative mt-20 scroll-mt-24 border-b border-[#252B26] pb-24"
          >
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-baseline gap-5">
                  <span
                    aria-hidden="true"
                    className="font-display text-[clamp(3.6rem,7vw,6.2rem)] font-bold leading-none tabular-nums text-[#E6B87D]/28"
                  >
                    03
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-[#E6B87D] uppercase">
                      {lastSpeaker.category} · {lastSpeaker.status}
                    </p>
                    <h3
                      className={`mt-1.5 font-display text-4xl font-bold tracking-tight transition-transform duration-300 sm:text-6xl ${
                        hoveredRoom === 'last-speaker'
                          ? 'translate-x-1.5 text-[#E6B87D]'
                          : 'text-[#F4F5F0]'
                      }`}
                    >
                      {lastSpeaker.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Film Framing Toggle + Dossier Action */}
              <div className="flex flex-wrap items-center justify-start gap-3 lg:col-span-4 lg:justify-end">
                <div
                  role="tablist"
                  aria-label="Cinematic camera framing"
                  className="flex border border-[#252B26] bg-[#090B0A]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={speakerFrameMode === 'wide'}
                    onClick={() => setSpeakerFrameMode('wide')}
                    className={`px-3 py-2 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                      speakerFrameMode === 'wide'
                        ? 'bg-[#E6B87D] font-semibold text-[#090B0A]'
                        : 'text-[#969C95] hover:text-[#F4F5F0]'
                    }`}
                  >
                    Wide Room
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={speakerFrameMode === 'portrait'}
                    onClick={() => setSpeakerFrameMode('portrait')}
                    className={`px-3 py-2 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                      speakerFrameMode === 'portrait'
                        ? 'bg-[#E6B87D] font-semibold text-[#090B0A]'
                        : 'text-[#969C95] hover:text-[#F4F5F0]'
                    }`}
                  >
                    Mara Focus
                  </button>
                </div>

                <MagneticElement strength={0.2}>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(lastSpeaker)}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#E6B87D]/70 px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#E6B87D] uppercase transition-colors hover:bg-[#E6B87D] hover:text-[#090B0A]"
                  >
                    <span>Film Dossier</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticElement>
              </div>
            </div>

            {/* Official X Video Preview + Widescreen Interactive Cinema Frame */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6">
                {lastSpeaker.videoTweetId && lastSpeaker.videoPostUrl && (
                  <XVideoPreview
                    tweetId={lastSpeaker.videoTweetId}
                    postUrl={lastSpeaker.videoPostUrl}
                    title={lastSpeaker.name}
                    posterImage={lastSpeaker.image}
                    posterAlt={lastSpeaker.imageAlt}
                    accentColor="#E6B87D"
                    borderClass="border-[#E6B87D]/40"
                    onOpenCaseStudy={() => setSelectedProject(lastSpeaker)}
                    caseStudyLabel="Open Film Dossier →"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <InteractiveExhibitionStage
                  image={lastSpeaker.image}
                  imageAlt={lastSpeaker.imageAlt}
                  fallbackTitle={lastSpeaker.name}
                  aspectClass="aspect-[16/10]"
                  cursorLabel="DISCOVER FILM"
                  hoverLabel="DISCOVER FILM"
                  lightTint="rgba(230, 184, 125, 0.22)"
                  borderHoverClass="hover:border-[#E6B87D]"
                  onClick={() => setSelectedProject(lastSpeaker)}
                  onHoverChange={(h) =>
                    setHoveredRoom(h ? 'last-speaker' : null)
                  }
                  ariaLabel="Open detailed case study for THE LAST SPEAKER"
                  imgTransformOverride={
                    reducedMotion
                      ? undefined
                      : speakerFrameMode === 'portrait'
                        ? 'scale(1.12) translate3d(5%, -2%, 0)'
                        : 'scale(1.02) translate3d(0, 0, 0)'
                  }
                  overlayContent={
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-black/45"
                      />
                      <div className="absolute inset-x-5 bottom-5 flex flex-col justify-between gap-4 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end">
                        <div className="max-w-lg">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#E6B87D] uppercase">
                            Prestige Thriller Concept · Mara &amp; The Dying
                            Language
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#F4F5F0]/90">
                            {lastSpeaker.shortDescription}
                          </p>
                        </div>

                        <div
                          aria-hidden="true"
                          className="hidden items-end gap-1 sm:flex"
                        >
                          {[10, 24, 15, 32, 18, 28, 12, 22, 9].map((h, i) => (
                            <span
                              key={i}
                              className="w-[2px] bg-[#E6B87D] transition-all duration-500"
                              style={{
                                height: `${
                                  hoveredRoom === 'last-speaker' ||
                                  speakerFrameMode === 'portrait'
                                    ? Math.min(36, h + (i % 3) * 6)
                                    : h
                                }px`,
                                opacity:
                                  hoveredRoom === 'last-speaker' ? 0.95 : 0.45,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  }
                />

                <CaseStudyLedger
                  visionLabel="Creative Vision"
                  vision={lastSpeaker.conceptOrProblem}
                  role={lastSpeaker.role}
                  technologies={lastSpeaker.technologies}
                  accentColor="#E6B87D"
                  compact
                />

                {lastSpeaker.videoPostUrl && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={lastSpeaker.videoPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E6B87D] uppercase transition-colors hover:underline"
                    >
                      <span>Original Video Post on X</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(lastSpeaker)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F5F0]/80 uppercase transition-colors hover:text-[#E6B87D]"
                    >
                      <span>Open Full Film Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* ================================================================
            ROOM 04 & 05: PTO — DECEMBER 24TH & BB.BOY
            ================================================================ */}
        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* ROOM 04: PTO — HANDCRAFTED ANIMATION */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <article
                id="project-pto-december-24"
                className="relative flex h-full scroll-mt-24 flex-col justify-between border border-[#D9822B]/35 bg-gradient-to-b from-[#1A110C] via-[#120C09] to-[#090B0A] p-6 sm:p-8"
              >
                {/* Warm copper-gold & crimson lantern glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-56 w-56 transition-opacity duration-500 blur-3xl"
                  style={{
                    opacity: lanternWarmth ? 0.34 : 0.14,
                    background:
                      'radial-gradient(circle, rgba(217,130,43,0.85), rgba(184,59,43,0.5), transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-5xl font-bold leading-none tabular-nums text-[#D9822B]/35 sm:text-6xl"
                    >
                      04
                    </span>

                    <button
                      type="button"
                      onClick={() => setLanternWarmth((v) => !v)}
                      aria-pressed={lanternWarmth}
                      className="inline-flex items-center gap-1.5 border border-[#D9822B]/45 bg-[#160E09] px-3 py-1 font-mono text-[10px] tracking-wider text-[#F09D63] uppercase transition-colors hover:border-[#D9822B]"
                    >
                      <Flame className="h-3 w-3 text-[#D9822B]" aria-hidden="true" />
                      <span>{lanternWarmth ? 'Lantern Warm' : 'Lantern Dim'}</span>
                    </button>
                  </div>

                  {/* Official Animated Video Preview (with Concept Still toggle & X fallback) */}
                  <div className="mt-5">
                    {pto.videoTweetId && pto.videoPostUrl ? (
                      <XVideoPreview
                        tweetId={pto.videoTweetId}
                        postUrl={pto.videoPostUrl}
                        title={pto.name}
                        posterImage={pto.image}
                        posterAlt={pto.imageAlt}
                        accentColor="#D9822B"
                        borderClass="border-[#D9822B]/45"
                        minHeightClass="min-h-[380px] sm:min-h-[430px]"
                        onOpenCaseStudy={() => setSelectedProject(pto)}
                        caseStudyLabel="Open Story Dossier →"
                      />
                    ) : (
                      <InteractiveExhibitionStage
                        image={pto.image}
                        imageAlt={pto.imageAlt}
                        fallbackTitle={pto.name}
                        aspectClass="aspect-[4/3]"
                        cursorLabel="EXPLORE STORY"
                        hoverLabel="HANDCRAFTED WORLD"
                        lightTint={
                          lanternWarmth
                            ? 'rgba(217, 130, 43, 0.32)'
                            : 'rgba(201, 74, 56, 0.2)'
                        }
                        borderHoverClass="hover:border-[#D9822B]"
                        onClick={() => setSelectedProject(pto)}
                        onHoverChange={(h) => setHoveredRoom(h ? 'pto' : null)}
                        ariaLabel="Open detailed case study for PTO — December 24th"
                        overlayContent={
                          <div
                            aria-hidden="true"
                            className="animate-gentle-float pointer-events-none absolute bottom-3 left-3 border border-[#D9822B]/65 bg-[#140E0A]/92 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#F09D63]"
                          >
                            NICK-2 · COPPER-GOLD &amp; FELT
                          </div>
                        }
                      />
                    )}
                  </div>

                  <p className="mt-6 font-mono text-xs tracking-[0.14em] text-[#D9822B] uppercase">
                    {pto.category} · {pto.status}
                  </p>
                  <h3
                    className={`mt-1.5 font-display text-3xl font-bold tracking-tight transition-transform duration-200 ${
                      hoveredRoom === 'pto'
                        ? 'translate-x-1 text-[#F09D63]'
                        : 'text-[#F4F5F0]'
                    }`}
                  >
                    {pto.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#969C95] sm:text-base">
                    {pto.shortDescription}
                  </p>

                  {/* Interactive Craft & Lighting Selector */}
                  <div className="mt-6 border-t border-[#252B26] pt-4">
                    <div className="flex items-center gap-4">
                      {PTO_CRAFT_NOTES.map((note, idx) => (
                        <button
                          key={note.id}
                          type="button"
                          onClick={() => setPtoCraftIdx(idx)}
                          className={`font-mono text-[11px] tracking-wider uppercase transition-colors ${
                            ptoCraftIdx === idx
                              ? 'text-[#D9822B] underline underline-offset-4'
                              : 'text-[#969C95] hover:text-[#F4F5F0]'
                          }`}
                        >
                          {note.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F4F5F0]/80">
                      {PTO_CRAFT_NOTES[ptoCraftIdx].detail}
                    </p>
                  </div>

                  <CaseStudyLedger
                    visionLabel="Creative Vision"
                    vision={pto.conceptOrProblem}
                    role={pto.role}
                    technologies={pto.technologies}
                    accentColor="#D9822B"
                    compact
                  />
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#252B26] pt-4">
                  {pto.videoPostUrl ? (
                    <a
                      href={pto.videoPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-[#F09D63] uppercase hover:underline"
                    >
                      <span>Original X Video</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#E35D4B]">
                      Storybook Texture &amp; Warmth
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(pto)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-[#D9822B] uppercase hover:underline"
                  >
                    <span>Full Story Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          </div>

          {/* ROOM 05: BB.BOY — EMOTIONAL CINEMA (Film Poster Framing) */}
          <div className="lg:col-span-6">
            <ScrollReveal delayMs={80}>
              <article
                id="project-bb-boy"
                className="flex h-full scroll-mt-24 flex-col justify-between pt-2 lg:pt-10"
              >
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-stretch">
                  {/* Tall Film-Poster Portrait Frame with Emotional Horizon Focus */}
                  <div className="sm:col-span-7">
                    <InteractiveExhibitionStage
                      image={bbBoy.image}
                      imageAlt={bbBoy.imageAlt}
                      fallbackTitle={bbBoy.name}
                      aspectClass="aspect-[3/4]"
                      cursorLabel="VIEW STORY"
                      hoverLabel="EMOTIONAL CINEMA"
                      lightTint={
                        bbContrastFocus === 'street'
                          ? 'rgba(244, 194, 122, 0.22)'
                          : 'rgba(141, 184, 255, 0.25)'
                      }
                      borderHoverClass="hover:border-[#8DB8FF]"
                      onClick={() => setSelectedProject(bbBoy)}
                      onHoverChange={(h) => setHoveredRoom(h ? 'bb-boy' : null)}
                      ariaLabel="Open detailed case study for BB.BOY — The Price of Everything"
                      imgTransformOverride={
                        reducedMotion
                          ? undefined
                          : bbContrastFocus === 'skyline'
                            ? 'scale(1.1) translate3d(0, 4%, 0)'
                            : 'scale(1.06) translate3d(0, -3%, 0)'
                      }
                      overlayContent={
                        <>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0A]/90 via-transparent to-black/30"
                          />
                          <div className="absolute right-4 bottom-4 left-4">
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8DB8FF] uppercase">
                              {bbContrastFocus === 'street'
                                ? 'Theme · Grounded Friendship'
                                : 'Theme · Distant Luxury'}
                            </p>
                          </div>
                        </>
                      }
                    />
                  </div>

                  {/* Editorial Film-Poster Typography Column */}
                  <div className="flex flex-col justify-between sm:col-span-5">
                    <div>
                      <span
                        aria-hidden="true"
                        className="font-display text-5xl font-bold leading-none tabular-nums text-[#8DB8FF]/30 sm:text-6xl"
                      >
                        05
                      </span>

                      <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#8DB8FF] uppercase">
                        {bbBoy.category}
                      </p>

                      <h3
                        className={`mt-2 font-display text-3xl font-bold leading-[1.04] tracking-tight transition-transform duration-200 sm:text-4xl ${
                          hoveredRoom === 'bb-boy'
                            ? 'translate-x-1 text-[#8DB8FF]'
                            : 'text-[#F4F5F0]'
                        }`}
                      >
                        {bbBoy.name}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#969C95]">
                        {bbBoy.shortDescription}
                      </p>

                      {/* Emotional Visual Contrast Switch */}
                      <div className="mt-5 border-t border-[#252B26] pt-4">
                        <p className="font-mono text-[10px] tracking-[0.16em] text-[#969C95] uppercase">
                          Visual Contrast
                        </p>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => setBbContrastFocus('street')}
                            className={`border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                              bbContrastFocus === 'street'
                                ? 'border-[#F4C27A] bg-[#F4C27A] font-semibold text-[#090B0A]'
                                : 'border-[#252B26] text-[#969C95] hover:text-[#F4F5F0]'
                            }`}
                          >
                            Street Warmth
                          </button>
                          <button
                            type="button"
                            onClick={() => setBbContrastFocus('skyline')}
                            className={`border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                              bbContrastFocus === 'skyline'
                                ? 'border-[#8DB8FF] bg-[#8DB8FF] font-semibold text-[#090B0A]'
                                : 'border-[#252B26] text-[#969C95] hover:text-[#F4F5F0]'
                            }`}
                          >
                            Skyline Scale
                          </button>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#969C95]">
                          {bbContrastFocus === 'street'
                            ? 'Amber street-level intimacy grounding human friendship against the scale of the city.'
                            : 'Cool steel towers framing the tension between material ambition and what money cannot buy.'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#252B26] pt-4">
                      <p className="font-mono text-[11px] text-[#8DB8FF]">
                        {bbBoy.status}
                      </p>
                      <MagneticElement strength={0.2}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(bbBoy)}
                          className="mt-3 inline-flex min-h-[42px] items-center gap-2 border border-[#8DB8FF]/65 px-4 py-2 font-mono text-xs text-[#8DB8FF] uppercase transition-colors hover:bg-[#8DB8FF] hover:text-[#090B0A]"
                        >
                          <span>Full Film Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </MagneticElement>
                    </div>
                  </div>
                </div>

                {/* Case Study Vision, Role & Tools Strip spanning full width of Room 05 */}
                <CaseStudyLedger
                  visionLabel="Creative Vision"
                  vision={bbBoy.conceptOrProblem}
                  role={bbBoy.role}
                  technologies={bbBoy.technologies}
                  accentColor="#8DB8FF"
                />

                {bbBoy.links[0]?.url && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#252B26]/70 pt-3">
                    <a
                      href={bbBoy.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8DB8FF] uppercase transition-colors hover:underline"
                    >
                      <span>{bbBoy.links[0].label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="font-mono text-[11px] text-[#969C95]">
                      Concept study frames
                    </span>
                  </div>
                )}
              </article>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
