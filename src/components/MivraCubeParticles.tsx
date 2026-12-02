import React, {useEffect, useRef} from 'react';
import type {ThemeMode} from '../config/i18n';

interface MivraCubeParticlesProps {
  theme: ThemeMode;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rotation: number;
  vr: number;
  alpha: number;
  depth: number;
  kind: 'filled' | 'wire' | 'cube';
  colorIdx: number;
}

const DARK_COLORS = ['#10B981', '#34D399', '#059669'];
const LIGHT_COLORS = ['#059669', '#10B981', '#047857'];

function createParticle(width: number, height: number, scatterY = true): Particle {
  const depth = 0.45 + Math.random() * 0.75;
  const roll = Math.random();
  const kind: Particle['kind'] =
    roll < 0.5 ? 'filled' : roll < 0.82 ? 'wire' : 'cube';

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : height + 16,
    size: 3 + Math.random() * 8,
    vx: (0.08 + Math.random() * 0.16) * (Math.random() < 0.35 ? -1 : 1) * depth,
    vy: -(0.16 + Math.random() * 0.28) * depth,
    rotation: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.3,
    alpha: 0.08 + Math.random() * 0.2,
    depth,
    kind,
    colorIdx: Math.floor(Math.random() * 3),
  };
}

export const MivraCubeParticles: React.FC<MivraCubeParticlesProps> = ({
  theme,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d', {alpha: true});
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let reducedMotion = false;
    try {
      reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reducedMotion = false;
    }

    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getTargetCount = (w: number) => (w < 768 ? 24 : 38);

    let particles: Particle[] = [];

    const resizeCanvas = () => {
      try {
        width = window.innerWidth || 1280;
        height = window.innerHeight || 720;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = getTargetCount(width);
        if (particles.length !== targetCount) {
          particles = Array.from({length: targetCount}, () =>
            createParticle(width, height, true)
          );
        }
      } catch {
        // Ignore transient resize errors
      }
    };

    resizeCanvas();

    // Gentle passive pointer proximity drift
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (width <= 0 || height <= 0) return;
      const nx = e.clientX / width - 0.5;
      const ny = e.clientY / height - 0.5;
      targetOffsetX = nx * 16;
      targetOffsetY = ny * 16;
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('resize', resizeCanvas, {passive: true});

    const drawFrame = (dtSec: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const alphaScale = isDark ? 1 : 0.65;

      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.04;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.04;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (dtSec > 0) {
          p.x += p.vx * dtSec * 60;
          p.y += p.vy * dtSec * 60;
          p.rotation += p.vr * dtSec;

          if (p.y < -20) {
            p.y = height + 18;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 18;
          if (p.x > width + 20) p.x = -18;
        }

        const drawX = p.x + currentOffsetX * p.depth;
        const drawY = p.y + currentOffsetY * p.depth;
        const color = palette[p.colorIdx];
        const alpha = p.alpha * alphaScale;

        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = alpha;

        const half = p.size / 2;

        if (p.kind === 'filled') {
          ctx.fillStyle = color;
          ctx.fillRect(-half, -half, p.size, p.size);
        } else if (p.kind === 'wire') {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.strokeRect(-half, -half, p.size, p.size);
        } else {
          // Isometric-accented pixel cube silhouette
          ctx.fillStyle = color;
          ctx.fillRect(-half, -half, p.size, p.size);
          ctx.globalAlpha = alpha * 0.55;
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.9;
          ctx.strokeRect(
            -half + p.size * 0.28,
            -half - p.size * 0.28,
            p.size,
            p.size
          );
        }

        ctx.restore();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', resizeCanvas);
      };
    }

    let rafId: number | null = null;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtSec = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dtSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
