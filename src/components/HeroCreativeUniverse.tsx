import {ArrowDownRight} from 'lucide-react';
import React, {useRef, useState} from 'react';
import {PROJECTS} from '../data/portfolio';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';

interface UniverseArtifact {
  projectId: string;
  targetAnchor: string;
  index: string;
  name: string;
  medium: string;
  shortDescription: string;
  accent: string;
  // Spatial layout percentages & distinct parallax multipliers
  posClass: string;
  speed: number;
  baseTilt: {rx: number; ry: number; rz: number};
}

const UNIVERSE_ARTIFACTS: UniverseArtifact[] = [
  {
    projectId: 'food-legends',
    targetAnchor: 'project-food-legends',
    index: '01',
    name: 'FOOD LEGENDS',
    medium: 'Arcade Game World · React & PixiJS',
    shortDescription:
      'Cartoon arcade shooter built around food heroes, enemies, Food Coins, and RUN.world leaderboards.',
    accent: '#FFB84D',
    posClass: 'lg:top-[4%] lg:left-[4%]',
    speed: 1.55,
    baseTilt: {rx: 10, ry: -14, rz: -4},
  },
  {
    projectId: 'sentra',
    targetAnchor: 'project-sentra',
    index: '02',
    name: 'SENTRA',
    medium: 'AI Security · Deterministic Firewall',
    shortDescription:
      'Accountable AI agent guardrails using ALLOW / WARN / BLOCK policies and human oversight.',
    accent: '#C5FF4A',
    posClass: 'lg:top-[10%] lg:right-[6%]',
    speed: 0.9,
    baseTilt: {rx: -8, ry: 12, rz: 3},
  },
  {
    projectId: 'the-last-speaker',
    targetAnchor: 'project-the-last-speaker',
    index: '03',
    name: 'THE LAST SPEAKER',
    medium: 'AI Filmmaking · Supernatural Thriller',
    shortDescription:
      'Mara returns to record the last speaker of a dying language—only to find it waiting for her.',
    accent: '#E6B87D',
    posClass: 'lg:top-[40%] lg:left-[28%]',
    speed: 1.25,
    baseTilt: {rx: 6, ry: 8, rz: -2},
  },
  {
    projectId: 'pto-december-24',
    targetAnchor: 'project-pto-december-24',
    index: '04',
    name: 'PTO — DECEMBER 24TH',
    medium: 'AI Animation · Handcrafted Storybook',
    shortDescription:
      'Nick-2, a small delivery robot bringing warmth and humanity to a chaotic North Pole.',
    accent: '#F09D63',
    posClass: 'lg:bottom-[10%] lg:left-[5%]',
    speed: 1.75,
    baseTilt: {rx: -10, ry: -10, rz: 5},
  },
  {
    projectId: 'bb-boy',
    targetAnchor: 'project-bb-boy',
    index: '05',
    name: 'BB.BOY — THE PRICE OF EVERYTHING',
    medium: 'Visual Storytelling · Emotional Cinema',
    shortDescription:
      'An emotional contrast exploring wealth, friendship, and what money cannot buy.',
    accent: '#8DB8FF',
    posClass: 'lg:bottom-[6%] lg:right-[7%]',
    speed: 0.72,
    baseTilt: {rx: 8, ry: 14, rz: -3},
  },
];

interface HeroCreativeUniverseProps {
  onSelectProjectAnchor?: (projectId: string) => void;
}

export function HeroCreativeUniverse({
  onSelectProjectAnchor,
}: HeroCreativeUniverseProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();

  const [pointer, setPointer] = useState({nx: 0, ny: 0, mx: 50, my: 50, active: false});
  const [focusedId, setFocusedId] = useState<string>('sentra');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? focusedId;
  const activeArtifact =
    UNIVERSE_ARTIFACTS.find((a) => a.projectId === activeId) ||
    UNIVERSE_ARTIFACTS[1];

  const activeProjectData = PROJECTS.find(
    (p) => p.id === activeArtifact.projectId,
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !finePointer || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setPointer({
      nx: px - 0.5,
      ny: py - 0.5,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPointer({nx: 0, ny: 0, mx: 50, my: 50, active: false});
    setHoveredId(null);
  };

  const navigateToProject = (artifact: UniverseArtifact) => {
    setFocusedId(artifact.projectId);
    onSelectProjectAnchor?.(artifact.projectId);
    const target = document.getElementById(artifact.targetAnchor);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const renderArtifactShape = (artifact: UniverseArtifact, isActive: boolean) => {
    switch (artifact.projectId) {
      case 'food-legends':
        // Arcade-inspired glossy isometric cartridge & pixel D-pad core
        return (
          <div
            className="relative h-24 w-28 overflow-hidden border transition-all duration-300 sm:h-28 sm:w-32"
            style={{
              borderColor: isActive ? '#FFB84D' : 'rgba(255, 184, 77, 0.38)',
              background:
                'linear-gradient(145deg, rgba(46, 28, 12, 0.92), rgba(14, 12, 10, 0.96))',
              boxShadow: isActive
                ? '0 22px 44px -12px rgba(255, 184, 77, 0.35), inset 0 1px 0 rgba(255,225,150,0.35)'
                : '0 14px 28px -12px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,184,77,0.2)',
            }}
          >
            {/* Glossy top ridge */}
            <div className="flex h-4 items-center justify-between border-b border-[#FFB84D]/30 bg-[#FFB84D]/15 px-2">
              <span className="font-mono text-[8px] tracking-widest text-[#FFB84D]">
                ARCADE // 01
              </span>
              <span className="h-1.5 w-1.5 bg-[#FFB84D]" />
            </div>
            {/* Sculpted pixel cross & energy bar */}
            <div className="relative flex h-[calc(100%-1rem)] items-center justify-center p-2">
              <div
                aria-hidden="true"
                className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-110"
              >
                <span className="absolute top-0 left-1/3 h-full w-1/3 bg-[#FFB84D]/85 shadow-[0_0_12px_rgba(255,184,77,0.5)]" />
                <span className="absolute top-1/3 left-0 h-1/3 w-full bg-[#FF6B3D]/90" />
                <span className="absolute top-1/3 left-1/3 h-1/3 w-1/3 bg-[#FFF2C2]" />
              </div>
              <div className="absolute right-2 bottom-2 left-2 flex gap-1">
                <span className="h-1 flex-1 bg-[#FFB84D]" />
                <span className="h-1 w-3 bg-[#FF6B3D]" />
              </div>
            </div>
          </div>
        );

      case 'sentra':
        // Security-inspired brushed carbon & lime edge-lit octagon shield core
        return (
          <div
            className="relative flex h-28 w-28 items-center justify-center transition-all duration-300 sm:h-32 sm:w-32"
            style={{
              clipPath:
                'polygon(28% 0%, 72% 0%, 100% 28%, 100% 72%, 72% 100%, 28% 100%, 0% 72%, 0% 28%)',
              background: isActive
                ? 'linear-gradient(135deg, #1A221B 0%, #090B0A 65%, #1F2A16 100%)'
                : 'linear-gradient(135deg, #131814 0%, #070908 100%)',
              boxShadow: isActive
                ? 'inset 0 0 0 1.5px #C5FF4A'
                : 'inset 0 0 0 1px rgba(197,255,74,0.4)',
            }}
          >
            {/* Outer security ring border via SVG so clip-path edges stay razor sharp */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <polygon
                points="28,2 72,2 98,28 98,72 72,98 28,98 2,72 2,28"
                fill="none"
                stroke="#C5FF4A"
                strokeOpacity={isActive ? 0.95 : 0.45}
                strokeWidth={isActive ? 2.2 : 1.3}
              />
              <circle
                cx="50"
                cy="50"
                r="24"
                fill="none"
                stroke="#C5FF4A"
                strokeOpacity={isActive ? 0.8 : 0.35}
                strokeDasharray="6 4"
                strokeWidth="1.2"
              />
              <circle cx="50" cy="50" r="6" fill="#C5FF4A" />
            </svg>
            <div className="relative z-10 mt-14 flex gap-1 font-mono text-[7px] tracking-widest text-[#C5FF4A]">
              <span>ALLOW</span>
              <span>/</span>
              <span>BLOCK</span>
            </div>
          </div>
        );

      case 'the-last-speaker':
        // Cinematic storytelling: smoked-glass prime lens & analog tape reel
        return (
          <div
            className="relative flex h-28 w-28 items-center justify-center rounded-full border transition-all duration-300 sm:h-32 sm:w-32"
            style={{
              borderColor: isActive ? '#E6B87D' : 'rgba(230, 184, 125, 0.38)',
              background:
                'radial-gradient(circle at 32% 30%, rgba(230, 184, 125, 0.24), rgba(14, 12, 10, 0.96) 62%, #050505 100%)',
              boxShadow: isActive
                ? '0 22px 48px -10px rgba(230, 184, 125, 0.32), inset 0 0 22px rgba(230,184,125,0.2)'
                : '0 14px 28px -12px rgba(0,0,0,0.9)',
            }}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E6B87D]/35 bg-[#090B0A]/80">
              <div className="flex items-end gap-[3px]">
                {[8, 16, 11, 20, 13, 9].map((bar, i) => (
                  <span
                    key={i}
                    className="w-[2.5px] bg-[#E6B87D] transition-all duration-300"
                    style={{
                      height: `${isActive ? bar + 4 : bar}px`,
                      opacity: isActive ? 0.95 : 0.6,
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="absolute -bottom-1 border border-[#E6B87D]/50 bg-[#090B0A] px-2 py-0.5 font-mono text-[8px] tracking-widest text-[#E6B87D]">
              35MM REEL
            </span>
          </div>
        );

      case 'pto-december-24':
        // Handcrafted animation: warm brass & tactile felt parcel with ribbon cross
        return (
          <div
            className="relative h-24 w-24 border transition-all duration-300 sm:h-28 sm:w-28"
            style={{
              borderColor: isActive ? '#F09D63' : 'rgba(240, 157, 99, 0.4)',
              background:
                'linear-gradient(155deg, rgba(64, 41, 28, 0.95), rgba(22, 17, 14, 0.98))',
              boxShadow: isActive
                ? '0 20px 42px -12px rgba(240, 157, 99, 0.34), inset 0 1px 0 rgba(255,214,180,0.3)'
                : '0 14px 28px -12px rgba(0,0,0,0.85)',
            }}
          >
            {/* Tactile ribbon cross */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[#F09D63]/35 border-x border-[#F09D63]/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[#F09D63]/35 border-y border-[#F09D63]/40"
            />
            {/* Glowing Nick-2 optical emblem */}
            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <div className="flex gap-2 border border-[#F09D63]/70 bg-[#090B0A] px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F09D63] shadow-[0_0_8px_#F09D63]" />
                <span className="h-2 w-2 rounded-full bg-[#F09D63] shadow-[0_0_8px_#F09D63]" />
              </div>
            </div>
            <span className="absolute right-1.5 bottom-1 font-mono text-[7px] tracking-widest text-[#F09D63]/90">
              NICK-2
            </span>
          </div>
        );

      case 'bb-boy':
      default:
        // Emotional cinema: tall smoked crystal skyline prism with warm-vs-cool horizon split
        return (
          <div
            className="relative h-32 w-20 overflow-hidden border transition-all duration-300 sm:h-36 sm:w-22"
            style={{
              borderColor: isActive ? '#8DB8FF' : 'rgba(141, 184, 255, 0.38)',
              background:
                'linear-gradient(180deg, rgba(22, 36, 58, 0.94) 0%, rgba(12, 16, 24, 0.96) 58%, rgba(72, 46, 22, 0.9) 100%)',
              boxShadow: isActive
                ? '0 22px 46px -12px rgba(141, 184, 255, 0.35), inset 0 1px 0 rgba(200,225,255,0.3)'
                : '0 14px 28px -12px rgba(0,0,0,0.88)',
            }}
          >
            {/* Vertical tower lines */}
            <div className="absolute inset-x-3 top-3 flex justify-between opacity-55">
              <span className="h-14 w-[1px] bg-[#8DB8FF]" />
              <span className="h-18 w-[1px] bg-[#8DB8FF]" />
              <span className="h-11 w-[1px] bg-[#8DB8FF]" />
            </div>
            {/* Warm horizon street light reflection */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-5 h-[1px] bg-[#F4C27A]/80"
            />
            <span className="absolute right-1.5 bottom-1.5 font-mono text-[7px] tracking-widest text-[#8DB8FF]">
              BB.BOY
            </span>
          </div>
        );
    }
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex w-full flex-col justify-between"
    >
      {/* Interactive 3D Creative Universe Stage (Desktop & Tablet spatial composition) */}
      <div
        className="relative min-h-[340px] w-full overflow-hidden border border-[#252B26]/90 bg-[#0B0E0C]/75 p-5 sm:min-h-[430px] lg:min-h-[470px]"
        style={{perspective: '1100px'}}
      >
        {/* Dynamic cursor-reactive studio lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0.45,
            background: `radial-gradient(360px circle at ${pointer.mx}% ${pointer.my}%, rgba(197, 255, 74, 0.09), rgba(141, 184, 255, 0.03) 45%, transparent 75%)`,
          }}
        />

        {/* Subtle spatial calibration crosshairs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-dashed border-[#252B26]/55"
        />

        {/* Stage Header */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#969C95] uppercase">
          <span className="text-[#C5FF4A]">My Creative Universe</span>
          <span>5 Artifacts · Click to jump</span>
        </div>

        {/* Desktop Spatial Floating Constellation */}
        <div className="relative z-10 mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-0 lg:block lg:h-[340px]">
          {UNIVERSE_ARTIFACTS.map((artifact) => {
            const isActive = activeId === artifact.projectId;
            const tx =
              reducedMotion || !finePointer
                ? 0
                : pointer.nx * 34 * artifact.speed;
            const ty =
              reducedMotion || !finePointer
                ? 0
                : pointer.ny * 28 * artifact.speed;
            const rx =
              reducedMotion || !finePointer
                ? 0
                : artifact.baseTilt.rx - pointer.ny * 16 * artifact.speed;
            const ry =
              reducedMotion || !finePointer
                ? 0
                : artifact.baseTilt.ry + pointer.nx * 18 * artifact.speed;

            return (
              <button
                key={artifact.projectId}
                type="button"
                onMouseEnter={() => setHoveredId(artifact.projectId)}
                onFocus={() => setHoveredId(artifact.projectId)}
                onMouseLeave={() => setHoveredId(null)}
                onBlur={() => setHoveredId(null)}
                onClick={() => navigateToProject(artifact)}
                data-cursor-label={`JUMP ${artifact.index}`}
                aria-label={`${artifact.name} — ${artifact.shortDescription} Click to view project`}
                className={`group relative flex flex-col items-center justify-center p-1 text-left focus-visible:outline-2 focus-visible:outline-[#C5FF4A] lg:absolute ${artifact.posClass}`}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `translate3d(${tx}px, ${ty}px, ${
                    isActive ? '34px' : '0px'
                  }) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${
                    isActive ? 0 : artifact.baseTilt.rz
                  }deg) scale(${isActive ? 1.08 : 1})`,
                  transition: pointer.active
                    ? 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                  zIndex: isActive ? 25 : 10,
                }}
              >
                {renderArtifactShape(artifact, isActive)}

                {/* Tiny always-visible index label underneath each object */}
                <span
                  className="mt-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors"
                  style={{
                    color: isActive ? artifact.accent : '#969C95',
                  }}
                >
                  {artifact.index} · {artifact.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Elegant Live Inspection Caption Strip (always readable on mobile & desktop) */}
      <div className="border-x border-b border-[#252B26] bg-[#090B0A] p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px]">
              <span style={{color: activeArtifact.accent}}>
                {activeArtifact.index}
              </span>
              <span className="text-[#969C95]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#969C95]">{activeArtifact.medium}</span>
            </div>
            <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-[#F4F5F0] sm:text-xl">
              {activeArtifact.name}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#969C95]">
              {activeProjectData?.shortDescription ||
                activeArtifact.shortDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateToProject(activeArtifact)}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-[#252B26] px-3 py-1.5 font-mono text-[11px] text-[#C5FF4A] uppercase transition-colors hover:border-[#C5FF4A] hover:bg-[#C5FF4A] hover:text-[#090B0A]"
          >
            <span>Go</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
