import {useEffect, useRef, useState} from 'react';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function LivingEnvironment() {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [cursorPressed, setCursorPressed] = useState<boolean>(false);

  const stateRef = useRef({
    x: -400,
    y: -400,
    targetX: -400,
    targetY: -400,
    prevX: -400,
    prevY: -400,
    scrollY: 0,
    time: 0,
  });

  const ripplesRef = useRef<RippleWave[]>([]);
  const particlesRef = useRef<TrailParticle[]>([]);

  // 1. Generative Parametric Wave Topology & Harmonic Click Ripples (NO generic floating dots)
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawField = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const scrollOffset = stateRef.current.scrollY * 0.04;
      const mx = stateRef.current.x;
      const my = stateRef.current.y;

      const ribbonCount = width < 768 ? 8 : 13;
      const stepX = width < 768 ? 28 : 22;

      for (let r = 0; r < ribbonCount; r++) {
        const ratio = r / (ribbonCount - 1);
        const baseY = height * (0.12 + ratio * 0.78);
        const isAccentRibbon = r === 4 || r === 9;

        ctx.beginPath();
        ctx.lineWidth = isAccentRibbon ? 1 : 0.75;
        ctx.strokeStyle = isAccentRibbon
          ? 'rgba(197, 255, 74, 0.11)'
          : `rgba(150, 156, 149, ${0.065 + (1 - Math.abs(ratio - 0.5)) * 0.045})`;

        for (let x = 0; x <= width + stepX; x += stepX) {
          const waveA = Math.sin(x * 0.0032 + t * 0.45 + r * 0.55 - scrollOffset * 0.04) * 26;
          const waveB = Math.cos(x * 0.0018 - t * 0.3 + r * 0.9) * 18;
          let y = baseY + waveA + waveB;

          // Interactive cursor magnetic warp on contour lines
          if (mx > 0 && my > 0) {
            const dx = x - mx;
            const dy = y - my;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              const force = (1 - dist / 220) * (1 - dist / 220);
              y += (dy >= 0 ? 1 : -1) * force * 34;
            }
          }

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Subtle expanding harmonic ripples from studio clicks
      const activeRipples = ripplesRef.current;
      for (let i = activeRipples.length - 1; i >= 0; i--) {
        const rp = activeRipples[i];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(197, 255, 74, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        rp.radius += 3.2;
        rp.alpha *= 0.962;
        if (rp.alpha < 0.01 || rp.radius > rp.maxRadius) {
          activeRipples.splice(i, 1);
        }
      }
    };

    if (reducedMotion) {
      drawField(0);
      const onReducedResize = () => {
        resize();
        drawField(0);
      };
      window.addEventListener('resize', onReducedResize);
      return () => window.removeEventListener('resize', onReducedResize);
    }

    let rafId = 0;
    let hidden = document.hidden;

    const onStageClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="button"]')) return;
      if (ripplesRef.current.length < 4) {
        ripplesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          maxRadius: Math.max(width, height) * 0.36,
          alpha: 0.35,
        });
      }
    };

    const tick = () => {
      if (hidden) return;
      stateRef.current.time += 0.016;
      stateRef.current.scrollY = window.scrollY;
      drawField(stateRef.current.time);
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      hidden = document.hidden;
      if (!hidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      } else if (hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('click', onStageClick);
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', onStageClick);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // 2. Custom Interactive Cursor with Responsive Particle Trail & Contextual Labels
  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    const trailCanvas = trailCanvasRef.current;
    const trailCtx = trailCanvas?.getContext('2d') ?? null;

    const resizeTrail = () => {
      if (!trailCanvas || !trailCtx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      trailCanvas.width = Math.floor(window.innerWidth * dpr);
      trailCanvas.height = Math.floor(window.innerHeight * dpr);
      trailCanvas.style.width = `${window.innerWidth}px`;
      trailCanvas.style.height = `${window.innerHeight}px`;
      trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeTrail();

    let rafId = 0;
    let active = true;

    const onMouseMove = (e: MouseEvent) => {
      const s = stateRef.current;
      s.targetX = e.clientX;
      s.targetY = e.clientY;
      if (!cursorVisible) setCursorVisible(true);

      const speed = Math.hypot(e.clientX - s.prevX, e.clientY - s.prevY);
      s.prevX = e.clientX;
      s.prevY = e.clientY;

      // Spawn delicate generative particle sparks proportional to cursor velocity
      if (speed > 6 && particlesRef.current.length < 28) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.25,
          life: 1,
          maxLife: 22 + Math.random() * 14,
          size: 1.2 + Math.random() * 1.5,
        });
      }

      const target = e.target as HTMLElement | null;
      const labelHost = target?.closest('[data-cursor-label]') as HTMLElement | null;
      const interactiveHost = target?.closest(
        'a, button, input, textarea, [role="button"]',
      ) as HTMLElement | null;

      if (labelHost) {
        const nextLabel = labelHost.getAttribute('data-cursor-label') || '';
        setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      } else if (interactiveHost) {
        setCursorLabel((prev) => (prev === '•' ? prev : '•'));
      } else {
        setCursorLabel((prev) => (prev === '' ? prev : ''));
      }
    };

    const onMouseLeave = () => setCursorVisible(false);
    const onMouseDown = () => setCursorPressed(true);
    const onMouseUp = () => setCursorPressed(false);

    const tickCursor = () => {
      if (!active) return;
      const s = stateRef.current;
      s.x += (s.targetX - s.x) * 0.22;
      s.y += (s.targetY - s.y) * 0.22;

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${s.x - 240}px, ${s.y - 240}px, 0)`;
      }

      if (trailCtx && trailCanvas) {
        trailCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        const list = particlesRef.current;
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 1 / p.maxLife;
          if (p.life <= 0) {
            list.splice(i, 1);
            continue;
          }
          trailCtx.fillStyle = `rgba(197, 255, 74, ${p.life * 0.58})`;
          trailCtx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
        }
      }

      rafId = window.requestAnimationFrame(tickCursor);
    };

    window.addEventListener('resize', resizeTrail);
    window.addEventListener('mousemove', onMouseMove, {passive: true});
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = window.requestAnimationFrame(tickCursor);

    return () => {
      active = false;
      window.removeEventListener('resize', resizeTrail);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reducedMotion, cursorVisible]);

  const hasTextLabel = cursorLabel.length > 1;
  const isInteractiveHover = cursorLabel === '•';

  return (
    <>
      {/* Generative Parametric Contour Topology */}
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Cursor Particle Trail Overlay (desktop fine pointer only) */}
      {isFinePointer && !reducedMotion && (
        <canvas
          ref={trailCanvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40"
        />
      )}

      {/* Ambient Studio Spotlight */}
      {isFinePointer && !reducedMotion && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-[480px] rounded-full transition-opacity duration-300 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(197, 255, 74, 0.06) 0%, rgba(197, 255, 74, 0.015) 38%, rgba(9, 11, 10, 0) 70%)',
          }}
        />
      )}

      {/* Contextual Reticle Follower */}
      {isFinePointer && !reducedMotion && (
        <div
          ref={reticleRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hasTextLabel ? (
            <div
              className={`flex items-center gap-1.5 border border-[#C5FF4A] bg-[#090B0A]/94 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.18em] text-[#C5FF4A] shadow-xl backdrop-blur-sm transition-transform duration-150 ${
                cursorPressed ? 'scale-90' : 'scale-100'
              }`}
            >
              <span>{cursorLabel}</span>
            </div>
          ) : (
            <div
              className={`flex items-center justify-center transition-all duration-150 ${
                isInteractiveHover
                  ? 'h-9 w-9 rotate-45 border border-[#C5FF4A] bg-[#C5FF4A]/10'
                  : 'h-4 w-4 rounded-full border border-[#F4F5F0]/45'
              } ${cursorPressed ? 'scale-75' : 'scale-100'}`}
            />
          )}
        </div>
      )}
    </>
  );
}
