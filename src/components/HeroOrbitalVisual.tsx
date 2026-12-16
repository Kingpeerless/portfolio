import React, {useRef, useState} from 'react';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';

interface NodeSpec {
  id: 'build' | 'create' | 'explore';
  index: string;
  label: string;
  angle: string;
  summary: string;
  tools: string;
}

const ORBITAL_NODES: NodeSpec[] = [
  {
    id: 'build',
    index: '01',
    label: 'Build',
    angle: 'Software & Interactive Systems',
    summary:
      'React, PixiJS, TypeScript, and bounded AI workflow interfaces built to be touched and tested.',
    tools: 'React · PixiJS · Vite · Governance UX',
  },
  {
    id: 'create',
    index: '02',
    label: 'Create',
    angle: 'AI Filmmaking & Story Worlds',
    summary:
      'Original narrative worlds, character Bibles, tactile 3D animation looks, and atmospheric short film concepts.',
    tools: 'Character Design · Storyboarding · AI Video',
  },
  {
    id: 'explore',
    index: '03',
    label: 'Explore',
    angle: 'Human-in-the-Loop & Emerging Tech',
    summary:
      'Testing new generative models, guideline-based data evaluation, and practical guardrails for agentic tools.',
    tools: 'Google AI Studio · HITL Evaluation · Prototypes',
  },
];

export function HeroOrbitalVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();
  const [selectedId, setSelectedId] = useState<NodeSpec['id']>('build');
  const [parallax, setParallax] = useState({x: 0, y: 0});

  const activeNode =
    ORBITAL_NODES.find((node) => node.id === selectedId) || ORBITAL_NODES[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !finePointer || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({x: nx * 16, y: ny * 16});
  };

  const handleMouseLeave = () => {
    setParallax({x: 0, y: 0});
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-label="INSPECT"
      className="relative flex h-full min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#252B26] bg-[#111512] p-6 sm:p-8"
    >
      {/* Top instrument metadata */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#969C95]">
        <span className="font-mono tracking-wider">STEPHENCREATES · STUDIO</span>
        <span className="font-mono tabular-nums text-[#F4F5F0]/80">
          {activeNode.index} / 03
        </span>
      </div>

      {/* Central kinetic geometric metaphor: Code x AI x Storytelling */}
      <div className="relative my-6 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 360 280"
          className="h-auto w-full max-w-[340px] select-none"
          aria-hidden="true"
        >
          {/* Outer subtle coordinate grid arc */}
          <g
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.35}px, 0)`,
              transition: 'transform 240ms ease-out',
            }}
          >
            <circle
              cx="180"
              cy="140"
              r="116"
              fill="none"
              stroke="#252B26"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="180"
              cy="140"
              r="84"
              fill="none"
              stroke="#252B26"
              strokeWidth="1"
            />
            <ellipse
              cx="180"
              cy="140"
              rx="132"
              ry="48"
              fill="none"
              stroke="#323B34"
              strokeWidth="1"
              transform="rotate(-18 180 140)"
            />
            <ellipse
              cx="180"
              cy="140"
              rx="132"
              ry="48"
              fill="none"
              stroke="#323B34"
              strokeWidth="1"
              transform="rotate(24 180 140)"
            />
          </g>

          {/* Central layered prism core */}
          <g
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${parallax.x * 0.8}px, ${parallax.y * 0.8}px, 0)`,
              transition: 'transform 180ms ease-out',
            }}
          >
            <polygon
              points="180,68 238,140 180,212 122,140"
              fill="#090B0A"
              stroke="#C5FF4A"
              strokeOpacity="0.65"
              strokeWidth="1.25"
            />
            <polygon
              points="180,92 216,140 180,188 144,140"
              fill="#171C18"
              stroke="#F4F5F0"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="122"
              y1="140"
              x2="238"
              y2="140"
              stroke="#C5FF4A"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="180"
              y1="68"
              x2="180"
              y2="212"
              stroke="#F4F5F0"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle cx="180" cy="140" r="6" fill="#C5FF4A" />
          </g>

          {/* Vertex indicators linked to active discipline */}
          <g
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${parallax.x * 0.55}px, ${parallax.y * 0.55}px, 0)`,
              transition: 'transform 200ms ease-out',
            }}
          >
            {/* Node 1: Build (Top Left) */}
            <circle
              cx="84"
              cy="76"
              r={selectedId === 'build' ? 7 : 4.5}
              fill={selectedId === 'build' ? '#C5FF4A' : '#111512'}
              stroke={selectedId === 'build' ? '#C5FF4A' : '#969C95'}
              strokeWidth="1.5"
            />
            {/* Node 2: Create (Right) */}
            <circle
              cx="286"
              cy="128"
              r={selectedId === 'create' ? 7 : 4.5}
              fill={selectedId === 'create' ? '#C5FF4A' : '#111512'}
              stroke={selectedId === 'create' ? '#C5FF4A' : '#969C95'}
              strokeWidth="1.5"
            />
            {/* Node 3: Explore (Bottom Left) */}
            <circle
              cx="112"
              cy="224"
              r={selectedId === 'explore' ? 7 : 4.5}
              fill={selectedId === 'explore' ? '#C5FF4A' : '#111512'}
              stroke={selectedId === 'explore' ? '#C5FF4A' : '#969C95'}
              strokeWidth="1.5"
            />
          </g>
        </svg>
      </div>

      {/* Interactive Discipline Selector & Readout */}
      <div className="relative z-10 border-t border-[#252B26] pt-4">
        <div
          role="tablist"
          aria-label="Creative technology disciplines"
          className="mb-3 flex items-center gap-1.5"
        >
          {ORBITAL_NODES.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[#C5FF4A] text-[#090B0A]'
                    : 'bg-[#090B0A] text-[#969C95] hover:text-[#F4F5F0]'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5">{node.index}</span>
                {node.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm font-medium text-[#F4F5F0]">{activeNode.angle}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#969C95]">
          {activeNode.summary}
        </p>
        <p className="mt-2 font-mono text-[11px] text-[#C5FF4A]/90">
          {activeNode.tools}
        </p>
      </div>
    </div>
  );
}
