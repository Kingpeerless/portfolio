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
  strength = 0.24,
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

  const handleMouseLeave = () => {
    setOffset({x: 0, y: 0});
  };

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

interface InteractiveHeadlineProps {
  lines: string[];
  className?: string;
  accentWord?: string;
}

export function InteractiveHeadline({
  lines,
  className = '',
  accentWord = 'PURPOSE.',
}: InteractiveHeadlineProps) {
  const reducedMotion = useReducedMotion();
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  return (
    <h1 className={className} aria-label={lines.join(' ')}>
      {lines.map((line, lineIdx) => (
        <span key={line} className="block">
          {line.split(' ').map((word, wordIdx) => {
            const key = `${lineIdx}-${wordIdx}`;
            const isHovered = hoveredKey === key;
            const isAccent = word === accentWord;
            return (
              <span
                key={key}
                onMouseEnter={() => !reducedMotion && setHoveredKey(key)}
                onMouseLeave={() => setHoveredKey(null)}
                className={`inline-block mr-[0.26em] last:mr-0 transition-transform duration-200 ease-out ${
                  isAccent ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
                }`}
                style={{
                  transform:
                    isHovered && !reducedMotion
                      ? 'translate3d(0, -3px, 0)'
                      : 'translate3d(0, 0, 0)',
                }}
              >
                {word}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
}

export function TiltProjectCard({
  children,
  onClick,
  className = '',
  cursorLabel = 'EXPLORE',
  ariaLabel,
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();
  const [tilt, setTilt] = useState({rx: 0, ry: 0, mx: 50, my: 50, hovered: false});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !finePointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6.5;
    const rx = (0.5 - py) * 5.5;
    setTilt({
      rx,
      ry,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({rx: 0, ry: 0, mx: 50, my: 50, hovered: false});
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      aria-label={ariaLabel}
      data-cursor-label={cursorLabel}
      className={`group relative overflow-hidden rounded-2xl border border-[#252B26] bg-[#111512] transition-colors duration-200 hover:border-[#3D463E] focus-visible:outline-2 focus-visible:outline-[#C5FF4A] ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        transform:
          reducedMotion || !finePointer
            ? undefined
            : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, ${
                tilt.hovered ? '-3px' : '0px'
              }, 0)`,
        transition: tilt.hovered
          ? 'transform 120ms ease-out, border-color 200ms ease'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
    >
      {/* Dynamic cursor-tracked specular sheen */}
      {!reducedMotion && finePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(460px circle at ${tilt.mx}% ${tilt.my}%, rgba(197, 255, 74, 0.085), transparent 65%)`,
          }}
        />
      )}
      {children}
    </article>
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
      {threshold: 0.08, rootMargin: '0px 0px -32px 0px'},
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
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
              transition: `opacity 520ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 520ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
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
        <div className="mb-2 h-8 w-8 rounded-full border border-[#C5FF4A]/40 bg-[#C5FF4A]/10" />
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
