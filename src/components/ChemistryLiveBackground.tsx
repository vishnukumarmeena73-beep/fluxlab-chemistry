import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChemThemeId, useChemTheme } from '../context/ThemeContext';

interface ThemePalette {
  bg: string;
  primaryRgb: string;
  secondaryRgb: string;
  tertiaryRgb: string;
  ringRgb: string;
  ringAlpha: number;
  nodeAlpha: number;
  bondAlpha: number;
  sparkAlpha: number;
  horizonCss: string;
  upperGlowCss: string;
}

const PALETTES: Record<ChemThemeId, ThemePalette> = {
  'emerald-molecular': {
    bg: '#050e13',
    primaryRgb: '16, 185, 129',
    secondaryRgb: '34, 211, 238',
    tertiaryRgb: '110, 231, 183',
    ringRgb: '34, 211, 238',
    ringAlpha: 0.14,
    nodeAlpha: 0.72,
    bondAlpha: 0.24,
    sparkAlpha: 0.45,
    horizonCss:
      'radial-gradient(ellipse 85% 48% at 50% 102%, rgba(16, 185, 129, 0.22) 0%, rgba(34, 211, 238, 0.12) 40%, rgba(5, 14, 19, 0) 76%)',
    upperGlowCss:
      'radial-gradient(ellipse 55% 40% at 14% 8%, rgba(34, 211, 238, 0.11) 0%, rgba(5, 14, 19, 0) 70%), radial-gradient(ellipse 45% 35% at 88% 12%, rgba(16, 185, 129, 0.09) 0%, rgba(5, 14, 19, 0) 70%)',
  },
  'cobalt-orbital': {
    bg: '#070b1a',
    primaryRgb: '56, 189, 248',
    secondaryRgb: '167, 139, 250',
    tertiaryRgb: '129, 140, 248',
    ringRgb: '129, 140, 248',
    ringAlpha: 0.16,
    nodeAlpha: 0.74,
    bondAlpha: 0.24,
    sparkAlpha: 0.46,
    horizonCss:
      'radial-gradient(ellipse 88% 50% at 50% 102%, rgba(56, 189, 248, 0.21) 0%, rgba(167, 139, 250, 0.14) 42%, rgba(7, 11, 26, 0) 76%)',
    upperGlowCss:
      'radial-gradient(ellipse 55% 42% at 82% 8%, rgba(167, 139, 250, 0.13) 0%, rgba(7, 11, 26, 0) 70%), radial-gradient(ellipse 45% 36% at 15% 14%, rgba(56, 189, 248, 0.11) 0%, rgba(7, 11, 26, 0) 70%)',
  },
  'flame-amber': {
    bg: '#110b08',
    primaryRgb: '251, 191, 36',
    secondaryRgb: '249, 115, 22',
    tertiaryRgb: '251, 113, 133',
    ringRgb: '251, 146, 60',
    ringAlpha: 0.15,
    nodeAlpha: 0.72,
    bondAlpha: 0.23,
    sparkAlpha: 0.50,
    horizonCss:
      'radial-gradient(ellipse 85% 48% at 50% 102%, rgba(249, 115, 22, 0.20) 0%, rgba(251, 191, 36, 0.13) 38%, rgba(251, 113, 133, 0.08) 58%, rgba(17, 11, 8, 0) 78%)',
    upperGlowCss:
      'radial-gradient(ellipse 55% 40% at 18% 8%, rgba(251, 191, 36, 0.10) 0%, rgba(17, 11, 8, 0) 70%), radial-gradient(ellipse 48% 36% at 86% 12%, rgba(251, 113, 133, 0.09) 0%, rgba(17, 11, 8, 0) 70%)',
  },
  'porcelain-atelier': {
    bg: '#faf9f6',
    primaryRgb: '15, 118, 110',
    secondaryRgb: '71, 85, 105',
    tertiaryRgb: '14, 165, 233',
    ringRgb: '15, 118, 110',
    ringAlpha: 0.16,
    nodeAlpha: 0.30,
    bondAlpha: 0.11,
    sparkAlpha: 0.12,
    horizonCss:
      'radial-gradient(ellipse 85% 45% at 50% 102%, rgba(15, 118, 110, 0.07) 0%, rgba(100, 116, 139, 0.04) 48%, rgba(250, 249, 246, 0) 76%)',
    upperGlowCss:
      'radial-gradient(ellipse 55% 40% at 15% 6%, rgba(14, 165, 233, 0.05) 0%, rgba(250, 249, 246, 0) 70%), radial-gradient(ellipse 45% 35% at 88% 12%, rgba(15, 118, 110, 0.05) 0%, rgba(250, 249, 246, 0) 70%)',
  },
};

interface AtomNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tint: 0 | 1 | 2;
  phase: number;
}

interface HexRing {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  aromatic: boolean;
  tint: 0 | 1;
}

interface Spark {
  x: number;
  y: number;
  vy: number;
  driftX: number;
  radius: number;
  alpha: number;
  tint: 0 | 1 | 2;
}

function drawHexagon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  aromatic: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const px = Math.cos(a) * size;
    const py = Math.sin(a) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  if (aromatic) {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.56, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Subtle orbital accent node on vertex
    ctx.beginPath();
    ctx.arc(size, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export const ChemistryLiveBackground: React.FC = () => {
  const { theme, liveBgEnabled } = useChemTheme();
  const location = useLocation();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const palette = useMemo(() => PALETTES[theme], [theme]);
  const isDenseReadingRoute =
    location.pathname.startsWith('/notes') ||
    location.pathname.startsWith('/pyq-bank') ||
    location.pathname.startsWith('/wing/');

  const shouldAnimate = liveBgEnabled && !reducedMotion;

  useEffect(() => {
    if (!shouldAnimate) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let isPaused = document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 768;
    const nodeCount = isMobile ? 24 : 44;
    const ringCount = isMobile ? 5 : 7;
    const sparkCount = isMobile ? 11 : 20;
    const linkDist = isMobile ? 105 : 125;
    const linkDistSq = linkDist * linkDist;

    const nodes: AtomNode[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      radius: 1.8 + Math.random() * 2.2,
      tint: (i % 3) as 0 | 1 | 2,
      phase: Math.random() * Math.PI * 2,
    }));

    const rings: HexRing[] = Array.from({ length: ringCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.05 - Math.random() * 0.08,
      size: 28 + Math.random() * 42,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() > 0.5 ? 1 : -1) * (0.0012 + Math.random() * 0.0016),
      aromatic: i % 2 === 0,
      tint: (i % 2) as 0 | 1,
    }));

    const sparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
      x: Math.random() * width,
      y: height * (0.58 + Math.random() * 0.46),
      vy: 0.18 + Math.random() * 0.32,
      driftX: (Math.random() - 0.5) * 0.14,
      radius: 1.1 + Math.random() * 1.5,
      alpha: 0.25 + Math.random() * 0.55,
      tint: (i % 3) as 0 | 1 | 2,
    }));

    const rgbForTint = (tint: 0 | 1 | 2) =>
      tint === 0 ? palette.primaryRgb : tint === 1 ? palette.secondaryRgb : palette.tertiaryRgb;

    let time = 0;

    const renderFrame = () => {
      if (isPaused) return;
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      // 1. Slow-rotating translucent hexagonal / benzene lattice rings
      ctx.lineWidth = 1.15;
      for (const r of rings) {
        r.x += r.vx;
        r.y += r.vy;
        r.angle += r.vAngle;

        if (r.y < -r.size - 20) {
          r.y = height + r.size + 20;
          r.x = Math.random() * width;
        }
        if (r.x < -r.size - 20) r.x = width + r.size + 20;
        if (r.x > width + r.size + 20) r.x = -r.size - 20;

        const rgb = r.tint === 0 ? palette.ringRgb : palette.primaryRgb;
        ctx.strokeStyle = `rgba(${rgb}, ${palette.ringAlpha})`;
        ctx.fillStyle = `rgba(${rgb}, ${palette.ringAlpha * 1.4})`;
        drawHexagon(ctx, r.x, r.y, r.size, r.angle, r.aromatic);
      }

      // 2. Drifting atomic nodes + faint covalent bonds when < 125px
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -12) n.x = width + 12;
        if (n.x > width + 12) n.x = -12;
        if (n.y < -12) n.y = height + 12;
        if (n.y > height + 12) n.y = -12;
      }

      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const strength = 1 - Math.sqrt(dSq) / linkDist;
            ctx.strokeStyle = `rgba(${palette.primaryRgb}, ${strength * palette.bondAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const pulse = 0.72 + 0.28 * Math.sin(time * 2 + n.phase);
        const rgb = rgbForTint(n.tint);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${palette.nodeAlpha * 0.14 * pulse})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${palette.nodeAlpha * pulse})`;
        ctx.fill();
      }

      // 3. Soft rising effervescent micro-sparks near the bottom horizon
      for (const s of sparks) {
        s.y -= s.vy;
        s.x += s.driftX + Math.sin(time * 1.4 + s.y * 0.02) * 0.08;
        if (s.y < height * 0.42) {
          s.y = height + 8 + Math.random() * 24;
          s.x = Math.random() * width;
        }
        const fade = Math.max(0, Math.min(1, (s.y - height * 0.42) / (height * 0.48)));
        const rgb = rgbForTint(s.tint);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${s.alpha * palette.sparkAlpha * fade})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onVisibility = () => {
      isPaused = document.hidden;
      if (isPaused) {
        window.cancelAnimationFrame(rafId);
      } else {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (!isPaused) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [shouldAnimate, palette]);

  const canvasOpacityClass =
    theme === 'porcelain-atelier'
      ? isDenseReadingRoute
        ? 'opacity-30'
        : 'opacity-45'
      : isDenseReadingRoute
        ? 'opacity-45'
        : 'opacity-100';

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: palette.bg }}
    >
      {/* Atmospheric Upper Corner Spotlights */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: palette.upperGlowCss }}
      />
      {/* Luminous Bottom Horizon Glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: palette.horizonCss }}
      />

      {/* Interactive 60fps Molecular Canvas */}
      {shouldAnimate && (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${canvasOpacityClass}`}
        />
      )}
    </div>
  );
};
