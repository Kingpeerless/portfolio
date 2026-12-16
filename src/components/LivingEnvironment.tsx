import {useEffect, useRef, useState} from 'react';
import {useIsFinePointer, useReducedMotion} from '../hooks/usePortfolioMotion';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  size: number;
  shape: 'dot' | 'diamond' | 'cross';
  accent: boolean;
}

export function LivingEnvironment() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [cursorPressed, setCursorPressed] = useState<boolean>(false);

  const pointerRef = useRef({
    x: -500,
    y: -500,
    targetX: -500,
    targetY: -500,
    scrollY: 0,
  });

  // Living geometric background canvas (pauses cleanly when hidden or reduced-motion)
  useEffect(() => {
    const canvas = canvasRef.current;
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

    const nodeCount = width < 768 ? 20 : 38;
    const shapes: Array<NodePoint['shape']> = ['dot', 'dot', 'diamond', 'cross'];
    const nodes: NodePoint[] = Array.from({length: nodeCount}, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.22,
      depth: 0.4 + Math.random() * 0.6,
      size: idx % 7 === 0 ? 3.2 : 1.8 + Math.random() * 1.4,
      shape: shapes[idx % shapes.length],
      accent: idx % 6 === 0,
    }));

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 115 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ay = ((a.y - pointerRef.current.scrollY * 0.08 * a.depth) % height + height) % height;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const by = ((b.y - pointerRef.current.scrollY * 0.08 * b.depth) % height + height) % height;
          const dx = a.x - b.x;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(197, 255, 74, ${alpha * 0.85})`
                : `rgba(150, 156, 149, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(b.x, by);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const ny = ((n.y - pointerRef.current.scrollY * 0.08 * n.depth) % height + height) % height;
        ctx.fillStyle = n.accent ? 'rgba(197, 255, 74, 0.48)' : 'rgba(244, 245, 240, 0.24)';
        ctx.strokeStyle = n.accent ? 'rgba(197, 255, 74, 0.42)' : 'rgba(150, 156, 149, 0.26)';

        if (n.shape === 'dot') {
          ctx.beginPath();
          ctx.arc(n.x, ny, n.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else if (n.shape === 'diamond') {
          ctx.save();
          ctx.translate(n.x, ny);
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-n.size, -n.size, n.size * 2, n.size * 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.moveTo(n.x - n.size, ny);
          ctx.lineTo(n.x + n.size, ny);
          ctx.moveTo(n.x, ny - n.size);
          ctx.lineTo(n.x, ny + n.size);
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    };

    if (reducedMotion) {
      const handleReducedResize = () => {
        resize();
        drawStaticFrame();
      };
      drawStaticFrame();
      window.addEventListener('resize', handleReducedResize);
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    let rafId = 0;
    let isHidden = document.hidden;

    const tick = () => {
      if (isHidden) return;

      pointerRef.current.scrollY = window.scrollY;
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;

      for (const n of nodes) {
        n.x += n.vx * n.depth;
        n.y += n.vy * n.depth;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        // Gentle cursor reactivity
        if (mx > 0 && my > 0) {
          const ny = ((n.y - pointerRef.current.scrollY * 0.08 * n.depth) % height + height) % height;
          const dx = n.x - mx;
          const dy = ny - my;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 170) {
            const push = ((170 - dist) / 170) * 0.35;
            n.x += (dx / dist) * push;
            n.y += (dy / dist) * push;
          }
        }
      }

      drawStaticFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      } else if (isHidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Custom desktop cursor follower & radial spotlight
  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    let rafId = 0;
    let active = true;

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.targetX = e.clientX;
      pointerRef.current.targetY = e.clientY;
      if (!cursorVisible) setCursorVisible(true);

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

    const animateFollower = () => {
      if (!active) return;
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.18;
      p.y += (p.targetY - p.y) * 0.18;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${p.x - 260}px, ${p.y - 260}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animateFollower);
    };

    window.addEventListener('mousemove', onMouseMove, {passive: true});
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = window.requestAnimationFrame(animateFollower);

    return () => {
      active = false;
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
      {/* Subtle Living Background Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-85"
      />

      {/* Ambient radial spotlight following cursor (desktop fine pointer only) */}
      {isFinePointer && !reducedMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-0 h-[520px] w-[520px] rounded-full transition-opacity duration-300 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(197, 255, 74, 0.055) 0%, rgba(197, 255, 74, 0.015) 36%, rgba(9, 11, 10, 0) 70%)',
          }}
        />
      )}

      {/* Non-blocking custom cursor follower (desktop fine pointer only) */}
      {isFinePointer && !reducedMotion && (
        <div
          ref={followerRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hasTextLabel ? (
            <div
              className={`flex items-center justify-center rounded-md border border-[#C5FF4A]/70 bg-[#090B0A]/92 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[#C5FF4A] shadow-lg backdrop-blur-sm transition-transform duration-150 ${
                cursorPressed ? 'scale-90' : 'scale-100'
              }`}
            >
              {cursorLabel}
            </div>
          ) : (
            <div
              className={`rounded-full border transition-all duration-150 ${
                isInteractiveHover
                  ? 'h-9 w-9 border-[#C5FF4A]/75 bg-[#C5FF4A]/10'
                  : 'h-5 w-5 border-[#F4F5F0]/35 bg-transparent'
              } ${cursorPressed ? 'scale-75' : 'scale-100'}`}
            />
          )}
        </div>
      )}
    </>
  );
}
