import React, {useEffect, useRef, useState} from 'react';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticElement({
  children,
  className = '',
  strength = 0.25,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();
  const [offset, setOffset] = useState({x: 0, y: 0});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !finePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rawX = (e.clientX - centerX) * strength;
    const rawY = (e.clientY - centerY) * strength;
    const maxPull = 7;
    setOffset({
      x: Math.max(-maxPull, Math.min(maxPull, rawX)),
      y: Math.max(-maxPull, Math.min(maxPull, rawY)),
    });
  };

  const handleMouseLeave = () => setOffset({x: 0, y: 0});

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}

interface KineticLetterLineProps {
  text: string;
  accentWord?: string;
  className?: string;
}

export function KineticWordLine({
  text,
  accentWord,
  className = '',
}: KineticLetterLineProps) {
  const reducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [lineHovered, setLineHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => !reducedMotion && setLineHovered(true)}
      onMouseLeave={() => {
        setLineHovered(false);
        setHoveredIdx(null);
      }}
      className={`relative inline-block ${className}`}
      aria-label={text}
    >
      {text.split(' ').map((word, wordIdx) => {
        const isAccent = accentWord && word === accentWord;
        return (
          <span
            key={`${word}-${wordIdx}`}
            className={`inline-block mr-[0.22em] last:mr-0 ${
              isAccent ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
            }`}
          >
            {word.split('').map((char, charIdx) => {
              const globalIdx = wordIdx * 20 + charIdx;
              const isNear =
                hoveredIdx !== null && Math.abs(hoveredIdx - globalIdx) <= 1;
              const isExact = hoveredIdx === globalIdx;
              return (
                <span
                  key={globalIdx}
                  onMouseEnter={() => !reducedMotion && setHoveredIdx(globalIdx)}
                  className="relative inline-block overflow-hidden align-top"
                >
                  {/* Secondary lime-colored displaced echo layer */}
                  {!reducedMotion && !isAccent && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 text-[#C5FF4A] transition-all duration-200 ease-out select-none"
                      style={{
                        opacity: isExact ? 0.95 : isNear ? 0.55 : lineHovered ? 0.16 : 0,
                        transform: isExact
                          ? 'translate3d(2px, 3px, 0)'
                          : isNear
                            ? 'translate3d(1px, 2px, 0)'
                            : 'translate3d(0, 100%, 0)',
                      }}
                    >
                      {char}
                    </span>
                  )}

                  {/* Primary crisp foreground glyph */}
                  <span
                    className="relative z-10 inline-block transition-transform duration-200 ease-out"
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            transform: isExact
                              ? 'translate3d(-1px, -4px, 0)'
                              : isNear
                                ? 'translate3d(0, -1.5px, 0)'
                                : 'translate3d(0, 0, 0)',
                          }
                    }
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

interface RoomThresholdProps {
  roomNumber: string;
  roomTitle: string;
  subtitle?: string;
}

export function RoomThreshold({
  roomNumber,
  roomTitle,
  subtitle,
}: RoomThresholdProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setEntered(true);
            obs.disconnect();
            break;
          }
        }
      },
      {threshold: 0.25},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className="mx-auto max-w-[1360px] px-5 pt-8 sm:px-8"
      aria-hidden="true"
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] tabular-nums tracking-[0.22em] text-[#C5FF4A] uppercase whitespace-nowrap shrink-0">
          Room {roomNumber}
        </span>
        <div className="relative h-[1px] flex-1 overflow-hidden bg-[#252B26]">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#C5FF4A]/70 via-[#F4F5F0]/25 to-transparent transition-transform duration-700 ease-out"
            style={{
              transform: entered ? 'scaleX(1)' : 'scaleX(0.08)',
            }}
          />
        </div>
        <span className="font-mono text-[11px] tracking-[0.18em] text-[#969C95] uppercase whitespace-nowrap shrink-0">
          {roomTitle}
          {subtitle ? ` · ${subtitle}` : ''}
        </span>
      </div>
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {threshold: 0.06, rootMargin: '0px 0px -24px 0px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
              transition: `opacity 540ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 540ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
            }
      }
    >
      {children}
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Concept Visual',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161B17] via-[#111512] to-[#090B0A] p-6 text-center ${className}`}
      >
        <div className="mb-2 h-8 w-8 border border-[#C5FF4A]/40 bg-[#C5FF4A]/10" />
        <span className="font-mono text-xs tracking-wider text-[#969C95]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
