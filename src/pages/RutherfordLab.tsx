import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Crosshair,
  Eye,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';

type TargetMetalId = 'Au' | 'Ag' | 'Al';
type AtomicModel = 'rutherford' | 'thomson';
type ViewMode = 'subatomic' | 'macro';

interface TargetMetal {
  id: TargetMetalId;
  name: string;
  symbol: string;
  z: number;
  massNumber: number;
  nucleusColorLight: string;
  nucleusColorDark: string;
  nucleusGlow: string;
  foilColor: string;
}

const TARGET_METALS: TargetMetal[] = [
  {
    id: 'Au',
    name: 'Gold',
    symbol: 'Au',
    z: 79,
    massNumber: 197,
    nucleusColorLight: '#D97706',
    nucleusColorDark: '#FBBF24',
    nucleusGlow: 'rgba(245, 158, 11, 0.45)',
    foilColor: '#EAB308',
  },
  {
    id: 'Ag',
    name: 'Silver',
    symbol: 'Ag',
    z: 47,
    massNumber: 108,
    nucleusColorLight: '#475569',
    nucleusColorDark: '#CBD5E1',
    nucleusGlow: 'rgba(148, 163, 184, 0.45)',
    foilColor: '#94A3B8',
  },
  {
    id: 'Al',
    name: 'Aluminium',
    symbol: 'Al',
    z: 13,
    massNumber: 27,
    nucleusColorLight: '#2563EB',
    nucleusColorDark: '#60A5FA',
    nucleusGlow: 'rgba(59, 130, 246, 0.45)',
    foilColor: '#60A5FA',
  },
];

// Exact Rutherford physics helpers (distances in femtometres fm, energies in MeV)
function computeR0Fm(z: number, kAlphaMeV: number): number {
  return (2.88 * z) / kAlphaMeV;
}

function computeDeflectionDeg(
  r0Fm: number,
  bFm: number,
  model: AtomicModel,
  kAlphaMeV = 5.5
): number {
  if (model === 'thomson') {
    // Thomson diffuse positive sphere: max deflection strictly < 0.5°, scaling ∝ 1/K_α
    const frac = Math.sin(Math.min(1, Math.abs(bFm) / 140) * Math.PI);
    return Math.min(0.45, 0.28 * frac * (5.5 / kAlphaMeV));
  }
  const absB = Math.abs(bFm);
  if (absB < 1e-4) return 180;
  return 2 * Math.atan(r0Fm / (2 * absB)) * (180 / Math.PI);
}

function computeClosestApproachFm(r0Fm: number, bFm: number, model: AtomicModel): number {
  if (model === 'thomson') return Math.abs(bFm);
  const absB = Math.abs(bFm);
  if (absB < 1e-4) return r0Fm;
  const halfR0 = r0Fm / 2;
  return halfR0 + Math.sqrt(halfR0 * halfR0 + absB * absB);
}

/**
 * Generates exact analytical Rutherford Coulomb hyperbola points (x, y) in fm
 * for an α-particle entering from x = -maxExtent moving in +x at impact parameter bFm.
 */
function sampleTrajectoryFm(
  r0Fm: number,
  bFm: number,
  model: AtomicModel,
  maxExtentFm: number,
  kAlphaMeV: number
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];
  if (model === 'thomson') {
    // Diffuse positive sphere — tiny < 0.45° deflection
    const sign = bFm >= 0 ? 1 : -1;
    const absB = Math.abs(bFm);
    const angleRad =
      sign *
      Math.min(0.42, (0.36 * (5.5 / kAlphaMeV) * absB) / (absB + 35)) *
      (Math.PI / 180);
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -maxExtentFm + t * (2 * maxExtentFm);
      const deflect = x > 0 ? Math.tan(angleRad) * x : 0;
      pts.push({ x, y: bFm + deflect });
    }
    return pts;
  }

  const absB = Math.abs(bFm);
  const sign = bFm >= 0 ? 1 : -1;

  // Head-on collision (b = 0): rebounds straight back at r = -r0
  if (absB < 0.35) {
    const half = 45;
    for (let i = 0; i <= half; i++) {
      const u = i / half;
      // Smooth slowdown approaching -r0Fm
      const x = -maxExtentFm + (1 - Math.pow(1 - u, 1.8)) * (maxExtentFm - r0Fm);
      pts.push({ x, y: 0 });
    }
    for (let i = 1; i <= half; i++) {
      const u = i / half;
      const x = -r0Fm - Math.pow(u, 1.8) * (maxExtentFm - r0Fm);
      pts.push({ x, y: 0 });
    }
    return pts;
  }

  // Exact analytical Coulomb hyperbola in polar coordinates centered on the nucleus:
  // r(α) = p / (e cos α − 1), p = 2 b² / r₀, e = sqrt(1 + (2b/r₀)²)
  const e = Math.sqrt(1 + Math.pow((2 * absB) / r0Fm, 2));
  const p = (2 * absB * absB) / r0Fm;
  const thetaRad = 2 * Math.atan(r0Fm / (2 * absB));
  const phiP = (Math.PI + thetaRad) / 2;
  const alphaMax = Math.acos(1 / e);

  // Clamp entry/exit radius slightly beyond viewport extent so lines leave frame cleanly
  const rLimit = maxExtentFm * 1.48;
  const cosLimit = Math.min(0.9999, Math.max(1 / e + 1e-6, (1 + p / rLimit) / e));
  const alphaStart = Math.min(alphaMax - 1e-4, Math.acos(cosLimit));

  const steps = 110;
  for (let i = 0; i <= steps; i++) {
    const alpha = alphaStart - (i / steps) * (2 * alphaStart);
    const denom = e * Math.cos(alpha) - 1;
    if (denom <= 1e-5) continue;
    const r = Math.min(rLimit * 1.1, p / denom);
    const phi = phiP + alpha;
    pts.push({
      x: r * Math.cos(phi),
      y: sign * r * Math.sin(phi),
    });
  }
  return pts;
}

/**
 * Samples realistic macro-apparatus scattering angle (0°..180°) so >99% stay in 0°–5°
 * under Rutherford (and 100% under Thomson), while large bursts visibly hit backward!
 */
function sampleMacroAngleDeg(z: number, kAlphaMeV: number, model: AtomicModel): number {
  if (model === 'thomson') {
    return Math.random() * 0.45;
  }
  // Effective scale matching heavy Au vs lighter Ag/Al cross-section ratio (∝ (Z/K)²)
  const strength = Math.pow((z / kAlphaMeV) / (79 / 5.5), 2);
  // Target ~99.2% undeflected (0–5°), ~0.62% small, ~0.12% moderate, ~0.06% backscattered for Au@5.5MeV
  const pBack = Math.min(0.015, 0.0018 * strength);
  const pMod = Math.min(0.03, 0.004 * strength);
  const pSmall = Math.min(0.08, 0.012 * strength);
  const u = Math.random();

  if (u < pBack) {
    return 90 + Math.random() * 90;
  }
  if (u < pBack + pMod) {
    return 30 + Math.random() * 60;
  }
  if (u < pBack + pMod + pSmall) {
    return 5 + Math.random() * 25;
  }
  return Math.random() * 5;
}

interface StreamParticle {
  points: Array<{ x: number; y: number }>;
  progress: number;
  speed: number;
  thetaDeg: number;
  isProbe: boolean;
}

interface Spark {
  id: number;
  angleDeg: number; // 0° straight forward (+x), 180° backscattered (-x)
  side: 1 | -1;
  bornAt: number;
}

interface AngularBins {
  undeflected: number; // 0–5°
  small: number; // 5–30°
  moderate: number; // 30–90°
  back: number; // 90–180°
}

const EMPTY_BINS: AngularBins = { undeflected: 0, small: 0, moderate: 0, back: 0 };

function useIsDarkMode(): boolean {
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  useEffect(() => {
    const update = () => setDark(document.documentElement.classList.contains('dark'));
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

// =========================================================================
// MAIN PAGE: RUTHERFORD GOLD-FOIL SCATTERING LAB
// =========================================================================
export const RutherfordLab: React.FC = () => {
  const isDark = useIsDarkMode();
  const [targetId, setTargetId] = useState<TargetMetalId>('Au');
  const [model, setModel] = useState<AtomicModel>('rutherford');
  const [viewMode, setViewMode] = useState<ViewMode>('subatomic');
  const [kAlphaMeV, setKAlphaMeV] = useState<number>(5.5);
  const [probeBFm, setProbeBFm] = useState<number>(22);
  const [showTrails, setShowTrails] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [detectorAngleDeg, setDetectorAngleDeg] = useState<number>(135);
  const [bins, setBins] = useState<AngularBins>(EMPTY_BINS);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [probeActiveInfo, setProbeActiveInfo] = useState<{
    bFm: number;
    thetaDeg: number;
    rMinFm: number;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const macroSvgRef = useRef<SVGSVGElement | null>(null);
  const draggingHandleRef = useRef<boolean>(false);
  const draggingDetectorRef = useRef<boolean>(false);
  const particlesRef = useRef<StreamParticle[]>([]);
  const lastProbeRef = useRef<{
    points: Array<{ x: number; y: number }>;
    progress: number;
    bFm: number;
    thetaDeg: number;
    rMinFm: number;
  } | null>(null);
  const sparkIdRef = useRef<number>(1);
  const spawnTimerRef = useRef<number>(0);

  useEffect(() => {
    const prev = document.title;
    document.title = 'Rutherford Gold-Foil Scattering Lab | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  const target = useMemo(
    () => TARGET_METALS.find((m) => m.id === targetId) || TARGET_METALS[0],
    [targetId]
  );

  const r0Fm = useMemo(() => computeR0Fm(target.z, kAlphaMeV), [target.z, kAlphaMeV]);
  const liveThetaDeg = useMemo(
    () => computeDeflectionDeg(r0Fm, probeBFm, model, kAlphaMeV),
    [r0Fm, probeBFm, model, kAlphaMeV]
  );
  const liveRMinFm = useMemo(
    () => computeClosestApproachFm(r0Fm, probeBFm, model),
    [r0Fm, probeBFm, model]
  );

  const totalHits = bins.undeflected + bins.small + bins.moderate + bins.back;

  const fireSingleProbe = useCallback(() => {
    const pts = sampleTrajectoryFm(r0Fm, probeBFm, model, 210, kAlphaMeV);
    const theta = computeDeflectionDeg(r0Fm, probeBFm, model, kAlphaMeV);
    const rMin = computeClosestApproachFm(r0Fm, probeBFm, model);
    lastProbeRef.current = {
      points: pts,
      progress: 0,
      bFm: probeBFm,
      thetaDeg: theta,
      rMinFm: rMin,
    };
    setProbeActiveInfo({ bFm: probeBFm, thetaDeg: theta, rMinFm: rMin });
  }, [r0Fm, probeBFm, model, kAlphaMeV]);

  // Clear old trajectories when metal / energy / model changes
  useEffect(() => {
    particlesRef.current = [];
    lastProbeRef.current = null;
    setProbeActiveInfo(null);
  }, [targetId, model, kAlphaMeV]);

  const addBurst = useCallback(
    (count: number) => {
      let undef = 0;
      let sm = 0;
      let mod = 0;
      let bk = 0;
      const newSparks: Spark[] = [];
      const now = performance.now();

      for (let i = 0; i < count; i++) {
        const ang = sampleMacroAngleDeg(target.z, kAlphaMeV, model);
        if (ang < 5) undef++;
        else if (ang < 30) sm++;
        else if (ang < 90) mod++;
        else bk++;

        if (i < 16 || ang >= 30) {
          if (newSparks.length < 36) {
            newSparks.push({
              id: sparkIdRef.current++,
              angleDeg: ang,
              side: Math.random() < 0.5 ? 1 : -1,
              bornAt: now,
            });
          }
        }
      }

      setBins((prev) => ({
        undeflected: prev.undeflected + undef,
        small: prev.small + sm,
        moderate: prev.moderate + mod,
        back: prev.back + bk,
      }));
      if (newSparks.length > 0) {
        setSparks((prev) => [...prev.slice(-28), ...newSparks]);
      }
    },
    [target.z, kAlphaMeV, model]
  );

  // Macro view ambient scintillation stream
  useEffect(() => {
    if (viewMode !== 'macro' || !isPlaying) return;
    const timer = window.setInterval(() => {
      addBurst(4);
    }, 240);
    return () => window.clearInterval(timer);
  }, [viewMode, isPlaying, addBurst]);

  // Clean expired sparks periodically
  useEffect(() => {
    if (sparks.length === 0) return;
    const t = window.setTimeout(() => {
      const cutoff = performance.now() - 850;
      setSparks((prev) => prev.filter((s) => s.bornAt > cutoff));
    }, 900);
    return () => window.clearTimeout(t);
  }, [sparks]);

  // =========================================================================
  // SUB-ATOMIC TRAJECTORY CANVAS (requestAnimationFrame + DPR scaling)
  // =========================================================================
  useEffect(() => {
    if (viewMode !== 'subatomic') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maxExtentFm = 200; // horizontal half-span in fm
    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(320, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Theme-aware palette
      const bg = isDark ? '#0F1115' : '#FAF8F6';
      const gridStroke = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(120, 113, 108, 0.18)';
      const axisStroke = isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(120, 113, 108, 0.30)';
      const labelColor = isDark ? '#94A3B8' : '#78716C';
      const particleColor = isDark ? '#38BDF8' : '#0284C7';
      const trailRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const probeColor = isDark ? '#F472B6' : '#DB2777';
      const caliperColor = isDark ? '#FBBF24' : '#B45309';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Coordinate transform: nucleus at (cx, cy), scale preserves aspect ratio
      const cx = w * 0.56;
      const cy = h * 0.5;
      const scale = Math.min((w * 0.86) / (maxExtentFm * 2), (h * 0.88) / 300);
      const toX = (xfm: number) => cx + xfm * scale;
      const toY = (yfm: number) => cy - yfm * scale;

      // Subtle concentric radial scale rings (fm)
      ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      for (const rFm of [50, 100, 150]) {
        const pxR = rFm * scale;
        ctx.beginPath();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = gridStroke;
        ctx.lineWidth = 1;
        ctx.arc(cx, cy, pxR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = labelColor;
        ctx.fillText(`${rFm} fm`, cx, cy + pxR + 12);
      }

      // Principal axis (b = 0 line)
      ctx.beginPath();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = axisStroke;
      ctx.lineWidth = 1;
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Model Representation
      if (model === 'thomson') {
        // Diffuse positive sphere ("pudding") + embedded electrons ("plums")
        const sphereR = Math.min(w * 0.34, h * 0.42);
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, sphereR);
        grad.addColorStop(0, isDark ? 'rgba(251, 146, 60, 0.24)' : 'rgba(251, 146, 60, 0.20)');
        grad.addColorStop(1, isDark ? 'rgba(251, 146, 60, 0.04)' : 'rgba(251, 146, 60, 0.03)');
        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(cx, cy, sphereR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDark ? 'rgba(251, 146, 60, 0.45)' : 'rgba(234, 88, 12, 0.38)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Embedded negative electrons
        const plums = [
          [-0.45, -0.32], [0.22, -0.58], [0.56, -0.18], [-0.15, 0.06],
          [0.35, 0.44], [-0.42, 0.42], [0.02, 0.62], [-0.62, 0.04], [0.18, -0.16],
        ];
        for (const [px, py] of plums) {
          const ex = cx + px * sphereR;
          const ey = cy + py * sphereR;
          ctx.beginPath();
          ctx.fillStyle = isDark ? '#60A5FA' : '#1D4ED8';
          ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 9px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('−', ex, ey + 3);
        }

        ctx.fillStyle = isDark ? '#FDBA74' : '#C2410C';
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Diffuse Positive Sphere (+)', cx, cy - sphereR - 8);
      } else {
        // Faint electron cloud aura + tiny dense glowing nucleus
        const cloudR = Math.min(w * 0.32, h * 0.4);
        ctx.beginPath();
        ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.045)' : 'rgba(37, 99, 235, 0.04)';
        ctx.arc(cx, cy, cloudR, 0, Math.PI * 2);
        ctx.fill();

        const nucGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28);
        nucGlow.addColorStop(0, target.nucleusGlow);
        nucGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.fillStyle = nucGlow;
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.fill();

        const nucR = 9 + (target.z / 79) * 5;
        ctx.beginPath();
        ctx.fillStyle = isDark ? target.nucleusColorDark : target.nucleusColorLight;
        ctx.arc(cx, cy, nucR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDark ? '#0F1115' : '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = isDark ? '#FDE68A' : '#92400E';
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${target.symbol}: +${target.z}e`, cx, cy - nucR - 8);
      }

      // Advance continuous stream particles
      if (isPlaying) {
        spawnTimerRef.current += dt;
        const spawnInterval = 0.24;
        while (spawnTimerRef.current >= spawnInterval && particlesRef.current.length < 22) {
          spawnTimerRef.current -= spawnInterval;
          // Mix close-approach and wide impact parameters so students see rare deflections too
          const roll = Math.random();
          let bFm: number;
          if (roll < 0.22) {
            bFm = (Math.random() * 2 - 1) * 18;
          } else if (roll < 0.58) {
            bFm = (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 52);
          } else {
            bFm = (Math.random() < 0.5 ? -1 : 1) * (70 + Math.random() * 75);
          }
          const theta = computeDeflectionDeg(r0Fm, bFm, model, kAlphaMeV);
          particlesRef.current.push({
            points: sampleTrajectoryFm(r0Fm, bFm, model, maxExtentFm + 24, kAlphaMeV),
            progress: 0,
            speed: 0.26 + (kAlphaMeV - 4) * 0.025,
            thetaDeg: theta,
            isProbe: false,
          });
        }

        for (const p of particlesRef.current) {
          p.progress += p.speed * dt;
        }
        particlesRef.current = particlesRef.current.filter((p) => p.progress <= 1.05);

        if (lastProbeRef.current && lastProbeRef.current.progress < 1) {
          lastProbeRef.current.progress = Math.min(1, lastProbeRef.current.progress + dt * 0.34);
        }
      }

      // Draw continuous α-stream particles & fading trails
      for (const p of particlesRef.current) {
        const idx = Math.min(p.points.length - 1, Math.floor(p.progress * (p.points.length - 1)));
        if (showTrails && idx > 1) {
          const tailStart = Math.max(0, idx - 34);
          ctx.beginPath();
          for (let i = tailStart; i <= idx; i++) {
            const sx = toX(p.points[i].x);
            const sy = toY(p.points[i].y);
            if (i === tailStart) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.strokeStyle = `rgba(${trailRgb}, 0.42)`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
        const cur = p.points[idx];
        const px = toX(cur.x);
        const py = toY(cur.y);
        if (px >= -20 && px <= w + 20 && py >= -20 && py <= h + 20) {
          ctx.beginPath();
          ctx.fillStyle = particleColor;
          ctx.arc(px, py, 3.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Preview aim line for the draggable single-shot probe handle
      const aimY = toY(probeBFm);
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = probeColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.4;
      ctx.moveTo(28, aimY);
      ctx.lineTo(cx, aimY);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);

      // Draw draggable aim handle on left margin
      const handleX = 28;
      ctx.beginPath();
      ctx.fillStyle = probeColor;
      ctx.arc(handleX, aimY, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#0F1115' : '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = probeColor;
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`b = ${probeBFm.toFixed(0)} fm`, handleX + 13, aimY - 6);

      // Draw active single-shot probe trajectory + closest approach caliper + θ angle
      const probe = lastProbeRef.current;
      if (probe && probe.points.length > 1) {
        const endIdx = Math.max(
          1,
          Math.min(probe.points.length - 1, Math.floor(probe.progress * (probe.points.length - 1)))
        );

        ctx.beginPath();
        for (let i = 0; i <= endIdx; i++) {
          const sx = toX(probe.points[i].x);
          const sy = toY(probe.points[i].y);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = probeColor;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Find closest-approach point along trajectory
        let minIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < probe.points.length; i++) {
          const d = Math.hypot(probe.points[i].x, probe.points[i].y);
          if (d < minDist) {
            minDist = d;
            minIdx = i;
          }
        }
        if (endIdx >= minIdx && model === 'rutherford') {
          const cp = probe.points[minIdx];
          const cpx = toX(cp.x);
          const cpy = toY(cp.y);
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = caliperColor;
          ctx.lineWidth = 1.6;
          ctx.moveTo(cx, cy);
          ctx.lineTo(cpx, cpy);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.fillStyle = caliperColor;
          ctx.arc(cpx, cpy, 4, 0, Math.PI * 2);
          ctx.fill();

          const labelTxt =
            Math.abs(probe.bFm) < 0.5
              ? `r₀ = ${probe.rMinFm.toFixed(1)} fm (θ = 180°)`
              : `r_min = ${probe.rMinFm.toFixed(1)} fm`;
          ctx.fillStyle = caliperColor;
          ctx.font = 'bold 10.5px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(labelTxt, (cx + cpx) / 2, (cy + cpy) / 2 - 10);
        }

        const head = probe.points[endIdx];
        ctx.beginPath();
        ctx.fillStyle = '#FFFFFF';
        ctx.arc(toX(head.x), toY(head.y), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = probeColor;
        ctx.arc(toX(head.x), toY(head.y), 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Corner legend
      ctx.fillStyle = labelColor;
      ctx.font = '10px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText('Drag magenta handle to aim b (fm)', w - 14, 20);
      ctx.textAlign = 'left';
      ctx.fillText('α-beam (He²⁺) →', 16, 20);

      ctx.restore();
      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, isDark, isPlaying, showTrails, model, target, r0Fm, kAlphaMeV, probeBFm]);

  // Pointer drag on canvas to set impact parameter bFm
  const updateProbeFromPointer = (clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, rect.width);
    const h = Math.max(320, rect.height);
    const cy = h * 0.5;
    const scale = Math.min((w * 0.86) / 400, (h * 0.88) / 300);
    const b = (cy - (clientY - rect.top)) / scale;
    const clamped = Math.max(0, Math.min(150, Math.round(Math.abs(b))));
    setProbeBFm(clamped);
  };

  // Drag microscope detector on 1911 macro SVG
  const updateDetectorFromPointer = (clientX: number, clientY: number) => {
    const svg = macroSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const vbX = ((clientX - rect.left) / rect.width) * 520;
    const vbY = ((clientY - rect.top) / rect.height) * 340;
    const dx = vbX - 280;
    const dy = vbY - 170;
    const raw = Math.abs(Math.atan2(dy, dx) * (180 / Math.PI));
    setDetectorAngleDeg(Math.max(0, Math.min(180, Math.round(raw))));
  };

  const resetCounters = () => {
    setBins(EMPTY_BINS);
    setSparks([]);
    particlesRef.current = [];
    lastProbeRef.current = null;
    setProbeActiveInfo(null);
  };

  // Detector SVG coordinates on ZnS screen ring (radius 118 around foil center (280, 170))
  const screenCx = 280;
  const screenCy = 170;
  const screenR = 118;
  const detRad = (detectorAngleDeg * Math.PI) / 180;
  const detX = screenCx + Math.cos(detRad) * (screenR + 18);
  const detY = screenCy - Math.sin(detRad) * (screenR + 18);

  const binRows = [
    { label: '0°–5° Undeflected', count: bins.undeflected, color: 'bg-[#047857] dark:bg-emerald-400' },
    { label: '5°–30° Small', count: bins.small, color: 'bg-[#1D4ED8] dark:bg-[#60A5FA]' },
    { label: '30°–90° Moderate', count: bins.moderate, color: 'bg-[#D97706] dark:bg-amber-400' },
    { label: '90°–180° Backscattered', count: bins.back, color: 'bg-[#DB2777] dark:bg-pink-400' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Breadcrumb */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D8] dark:border-[#2A2D34]">
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <Link
            to="/labs"
            className="text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Labs</span>
          </Link>
          <span className="text-stone-400">/</span>
          <span className="uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
            Rutherford Scattering Lab
          </span>
        </div>

        <Link
          to="/labs/millikan-oil-drop"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#1D4ED8]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Next: Millikan Oil Drop</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3E7] dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-[11px] font-mono font-semibold text-[#9A4B16] dark:text-amber-300">
            <Sparkles className="w-3 h-3" />
            <span>Class XI · Ch 2 · Structure of Atom</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Coulomb Hyperbolic Scattering · r₀ &amp; θ
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Rutherford Gold-Foil Scattering Lab
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Fire α-particles (He²⁺) past Gold, Silver, or Aluminium nuclei using exact Coulomb scattering physics. Toggle between Rutherford’s nuclear model and Thomson’s plum pudding model, probe any impact parameter b (fm), and inspect the 1911 ZnS scintillation apparatus.
        </p>
      </header>

      {/* Top View & Model Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('subatomic')}
            className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              viewMode === 'subatomic'
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>Sub-Atomic Trajectory View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('macro')}
            className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              viewMode === 'macro'
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>1911 Macro Apparatus View</span>
          </button>
        </div>

        <div className="inline-flex rounded-full p-1 bg-[#EFECE6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B]">
          <button
            type="button"
            onClick={() => setModel('rutherford')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              model === 'rutherford'
                ? 'bg-[#D97706] text-white dark:bg-amber-400 dark:text-[#121316]'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Rutherford Nuclear Model
          </button>
          <button
            type="button"
            onClick={() => setModel('thomson')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              model === 'thomson'
                ? 'bg-[#EA580C] text-white dark:bg-orange-400 dark:text-[#121316]'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Thomson Plum Pudding Model
          </button>
        </div>
      </div>

      {/* Live Readout Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Target Nucleus (Z)
          </div>
          <div className="text-base sm:text-lg font-bold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap">
            {target.name} ({target.symbol}, Z = {target.z})
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <span className="normal-case">α</span> Energy <span className="normal-case">(K<sub>α</sub>)</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap tabular-nums">
            {kAlphaMeV.toFixed(1)} MeV
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Closest Approach <span className="normal-case">(r₀)</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-[#B45309] dark:text-amber-300 whitespace-nowrap tabular-nums">
            {model === 'thomson' ? 'N/A (Diffuse)' : `${r0Fm.toFixed(1)} fm`}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Current <span className="normal-case">b</span> &amp; Deflection <span className="normal-case">θ</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-[#DB2777] dark:text-pink-400 whitespace-nowrap tabular-nums">
            {probeBFm} fm → {liveThetaDeg.toFixed(1)}°
          </div>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left/Main Visualization */}
        <section className="lg:col-span-8 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 flex flex-col gap-4">
          {viewMode === 'subatomic' ? (
            <>
              <div className="rounded-[20px] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden bg-[#FAF8F6] dark:bg-[#0F1115]">
                <canvas
                  ref={canvasRef}
                  className="w-full h-[360px] sm:h-[420px] block touch-none cursor-crosshair"
                  onPointerDown={(e) => {
                    draggingHandleRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateProbeFromPointer(e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (draggingHandleRef.current) {
                      updateProbeFromPointer(e.clientY);
                    }
                  }}
                  onPointerUp={() => {
                    draggingHandleRef.current = false;
                  }}
                  aria-label="Sub-atomic Rutherford Coulomb scattering trajectory canvas"
                />
              </div>

              {probeActiveInfo && (
                <div className="rounded-2xl bg-[#FDF2F8] dark:bg-[#2B1520] border border-[#FBCFE8] dark:border-[#5D2440] px-4 py-2.5 text-xs font-mono text-[#9D174D] dark:text-pink-200 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Probe shot: b = <strong>{probeActiveInfo.bFm} fm</strong> → θ ={' '}
                    <strong>{probeActiveInfo.thetaDeg.toFixed(1)}°</strong>
                  </span>
                  <span>
                    {model === 'thomson'
                      ? 'Passes straight through diffuse sphere (< 0.5°)'
                      : probeActiveInfo.bFm === 0
                        ? `Head-on rebound! r₀ = ${probeActiveInfo.rMinFm.toFixed(1)} fm`
                        : <>r<sub>min</sub> = {probeActiveInfo.rMinFm.toFixed(1)} fm</>}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-[20px] border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#0F1115] p-2 sm:p-4">
                <svg
                  ref={macroSvgRef}
                  viewBox="0 0 520 340"
                  className="w-full h-auto block select-none touch-none cursor-grab active:cursor-grabbing"
                  role="img"
                  aria-label="1911 Rutherford gold-foil experiment macro apparatus with ZnS fluorescent screen and movable detector"
                  onPointerDown={(e) => {
                    draggingDetectorRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateDetectorFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (draggingDetectorRef.current) {
                      updateDetectorFromPointer(e.clientX, e.clientY);
                    }
                  }}
                  onPointerUp={() => {
                    draggingDetectorRef.current = false;
                  }}
                >
                  {/* Lead Cavity Source Block */}
                  <rect
                    x="18"
                    y="138"
                    width="64"
                    height="64"
                    rx="8"
                    className="fill-stone-600 dark:fill-stone-700 stroke-stone-800 dark:stroke-stone-500"
                    strokeWidth="2"
                  />
                  <rect x="44" y="158" width="38" height="24" className="fill-[#FAF8F6] dark:fill-[#0F1115]" />
                  <circle cx="52" cy="170" r="9" className="fill-amber-500" />
                  <text x="50" y="128" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                    Pb Cavity + α Source
                  </text>

                  {/* Lead Collimating Slit */}
                  <rect x="116" y="114" width="12" height="46" rx="2" className="fill-stone-500 dark:fill-stone-600" />
                  <rect x="116" y="180" width="12" height="46" rx="2" className="fill-stone-500 dark:fill-stone-600" />
                  <text x="122" y="242" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    Slit
                  </text>

                  {/* Collimated α Beam */}
                  <line
                    x1="62"
                    y1="170"
                    x2={screenCx}
                    y2="170"
                    stroke="#38BDF8"
                    strokeWidth="3"
                    strokeOpacity="0.85"
                  />

                  {/* Undeflected Transmitted Beam */}
                  <line
                    x1={screenCx}
                    y1="170"
                    x2={screenCx + screenR - 4}
                    y2="170"
                    stroke="#38BDF8"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                    strokeOpacity="0.7"
                  />

                  {/* Circular ZnS Fluorescent Screen (small gap on left for incoming beam) */}
                  <path
                    d={`M ${screenCx - Math.cos(0.18) * screenR} ${screenCy - Math.sin(0.18) * screenR} A ${screenR} ${screenR} 0 1 1 ${screenCx - Math.cos(0.18) * screenR} ${screenCy + Math.sin(0.18) * screenR}`}
                    fill="none"
                    className="stroke-[#047857] dark:stroke-emerald-400"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeOpacity="0.5"
                  />
                  <path
                    d={`M ${screenCx - Math.cos(0.18) * screenR} ${screenCy - Math.sin(0.18) * screenR} A ${screenR} ${screenR} 0 1 1 ${screenCx - Math.cos(0.18) * screenR} ${screenCy + Math.sin(0.18) * screenR}`}
                    fill="none"
                    className="stroke-[#065F46] dark:stroke-emerald-300"
                    strokeWidth="2"
                  />

                  {/* Screen Labels */}
                  <text x={screenCx + screenR + 24} y={screenCy + 4} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-bold">
                    0°
                  </text>
                  <text x={screenCx} y={screenCy - screenR - 14} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-bold">
                    90°
                  </text>
                  <text x={screenCx} y={screenCy + screenR + 22} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[10px] font-semibold">
                    Circular ZnS Fluorescent Screen
                  </text>
                  <text x={screenCx - screenR - 18} y={screenCy - 18} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    180°
                  </text>

                  {/* Ultra-thin Foil */}
                  <line
                    x1={screenCx}
                    y1={screenCy - 46}
                    x2={screenCx}
                    y2={screenCy + 46}
                    stroke={target.foilColor}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <text x={screenCx} y={screenCy + 64} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px] font-bold">
                    {target.symbol} Foil
                  </text>

                  {/* Live Scintillation Flashes & Faint Deflected Paths */}
                  {sparks.map((sp) => {
                    const rad = (sp.angleDeg * Math.PI) / 180;
                    const sx = screenCx + Math.cos(rad) * screenR;
                    const sy = screenCy - sp.side * Math.sin(rad) * screenR;
                    const isBack = sp.angleDeg >= 90;
                    return (
                      <g key={sp.id}>
                        {sp.angleDeg >= 5 && (
                          <line
                            x1={screenCx}
                            y1={screenCy}
                            x2={sx}
                            y2={sy}
                            stroke={isBack ? '#EC4899' : '#38BDF8'}
                            strokeWidth="1"
                            strokeOpacity="0.35"
                          />
                        )}
                        <circle
                          cx={sx}
                          cy={sy}
                          r={isBack ? 6 : 4.5}
                          fill={isBack ? '#F472B6' : '#34D399'}
                          fillOpacity="0.92"
                        />
                      </g>
                    );
                  })}

                  {/* Draggable Microscope Detector */}
                  <g transform={`translate(${detX}, ${detY}) rotate(${-detectorAngleDeg})`}>
                    <rect
                      x="-6"
                      y="-9"
                      width="24"
                      height="18"
                      rx="4"
                      className="fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#0F1115]"
                      strokeWidth="2"
                    />
                  </g>
                  <text x="16" y="24" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                    Microscope Detector θ = {detectorAngleDeg}° (drag around ring)
                  </text>
                </svg>
              </div>

              {/* 4-Bin Angular Distribution Bar Chart */}
              <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-600 dark:text-stone-300">
                    4-Bin Angular Distribution ({totalHits.toLocaleString()} <span className="normal-case">α</span> hits)
                  </div>
                  <button
                    type="button"
                    onClick={() => addBurst(1000)}
                    className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316] text-xs font-mono font-bold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>+1,000 α Burst</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {binRows.map((row) => {
                    const pct = totalHits > 0 ? (row.count / totalHits) * 100 : 0;
                    const barW = totalHits > 0 ? Math.max(row.count > 0 ? 2 : 0, pct) : 0;
                    return (
                      <div key={row.label} className="space-y-1 font-mono text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-stone-700 dark:text-stone-300">{row.label}</span>
                          <span className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap">
                            {row.count.toLocaleString()} ({pct.toFixed(2)}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#EAE6DF] dark:bg-[#23262F] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${row.color}`}
                            style={{ width: `${barW}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Right Controls Column */}
        <aside className="lg:col-span-4 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Target Metal Selector */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Target Metal Foil
              </div>
              <div className="grid grid-cols-3 gap-2">
                {TARGET_METALS.map((m) => {
                  const active = m.id === targetId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTargetId(m.id)}
                      className={`px-2.5 py-2.5 rounded-2xl border text-center font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                          : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                      }`}
                    >
                      <div className="text-sm font-bold">{m.symbol}</div>
                      <div className="text-[10px] opacity-80">Z = {m.z}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kinetic Energy K_α Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-stone-600 dark:text-stone-300 font-semibold">
                  Kinetic Energy (K<sub>α</sub>)
                </span>
                <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {kAlphaMeV.toFixed(1)} MeV
                </span>
              </div>
              <input
                type="range"
                min={4.0}
                max={10.0}
                step={0.1}
                value={kAlphaMeV}
                onChange={(e) => setKAlphaMeV(Number(e.target.value))}
                aria-label="Alpha particle kinetic energy in MeV"
                className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
              />
              <div className="flex justify-between text-[10px] font-mono text-stone-400">
                <span>4.0 MeV</span>
                <span>5.5 MeV (²¹⁰Po)</span>
                <span>10.0 MeV</span>
              </div>
            </div>

            {/* Single-Shot Impact Parameter b Probe */}
            <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  Impact Parameter b
                </span>
                <span className="font-bold text-[#DB2777] dark:text-pink-400 tabular-nums">
                  {probeBFm} fm
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={150}
                step={1}
                value={probeBFm}
                onChange={(e) => setProbeBFm(Number(e.target.value))}
                aria-label="Impact parameter b in femtometres"
                className="w-full accent-[#DB2777] dark:accent-pink-400"
              />
              <div className="flex flex-wrap gap-1.5">
                {[0, 20, 60, 120].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setProbeBFm(val)}
                    className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[10.5px] font-mono text-stone-700 dark:text-stone-300 hover:border-[#DB2777] cursor-pointer"
                  >
                    {val === 0 ? 'Head-On (b = 0)' : `${val} fm`}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setViewMode('subatomic');
                  fireSingleProbe();
                }}
                className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#DB2777] text-white dark:bg-pink-500 dark:text-white text-xs font-mono font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Fire Single α</span>
              </button>
            </div>

            {/* Playback & Display Controls */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="flex-1 min-h-[40px] px-3 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTrails((t) => !t)}
                className={`min-h-[40px] px-3.5 py-2 rounded-full border text-xs font-mono font-semibold cursor-pointer ${
                  showTrails
                    ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                    : 'bg-white dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                }`}
              >
                Trails: {showTrails ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={resetCounters}
                className="min-h-[40px] px-3 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 inline-flex items-center gap-1 cursor-pointer hover:border-stone-400"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Exact Formula Reference */}
          <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-4 space-y-1.5 text-xs font-mono text-stone-700 dark:text-stone-200">
            <div className="text-[10.5px] uppercase tracking-wider font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              Exact Rutherford Relations
            </div>
            <div>r₀ = 2Ze² / (4πε₀K<sub>α</sub>) ≈ 2.88 × Z / K<sub>α</sub> (fm)</div>
            <div>θ = 2 arctan(r₀ / 2b)</div>
            <div className="text-[11px] font-sans text-stone-600 dark:text-stone-300 pt-1">
              {model === 'thomson'
                ? 'Thomson’s diffuse sphere spreads +Ze across ~10⁻¹⁰ m, yielding < 0.5° deflection—disproved by 180° backscattering.'
                : `For ${target.symbol} at ${kAlphaMeV.toFixed(1)} MeV, a head-on α-particle halts at r₀ = ${r0Fm.toFixed(1)} fm before rebounding 180°.`}
            </div>
          </div>
        </aside>
      </div>

      {/* NCERT Observation -> Conclusion Reference Card */}
      <section className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] text-xs font-mono uppercase tracking-wider font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          NCERT Observation → Conclusion Summary (Class XI · Ch 2)
        </div>
        <div className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] text-xs sm:text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-5 py-3.5">
            <div className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
              1. Most α-particles (&gt; 99%) passed straight through undeflected.
            </div>
            <div className="text-stone-600 dark:text-stone-300">
              Most of the space inside the atom is <strong>empty</strong>.
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-5 py-3.5">
            <div className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
              2. A small fraction deflected through small/moderate angles.
            </div>
            <div className="text-stone-600 dark:text-stone-300">
              The positive charge is concentrated in a tiny, dense central <strong>nucleus</strong> (not spread uniformly as in Thomson’s model).
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-5 py-3.5">
            <div className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
              3. Very few (~1 in 20,000) rebounded by nearly 180°.
            </div>
            <div className="text-stone-600 dark:text-stone-300">
              Nuclear radius (~10⁻¹⁵ m) is ~10⁵ times smaller than atomic radius (~10⁻¹⁰ m).
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
