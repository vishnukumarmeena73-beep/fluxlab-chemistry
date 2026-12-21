import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import {
  AtomicModel,
  EnergySnapshot,
  InspectorMode,
  TARGET_SPECS,
  TargetMetalId,
} from './Rutherford3DScene';

export interface Rutherford2DHandle {
  resetParticles: () => void;
  fireSingleProbe: () => void;
  setProbeHNorm: (hNorm: number) => void;
  freezeAtClosest: () => void;
  resumeProbe: () => void;
}

interface Rutherford2DCanvasProps {
  targetId: TargetMetalId;
  model: AtomicModel;
  inspectorMode: InspectorMode;
  showGuideCurves: boolean;
  showVectors: boolean;
  showTrails: boolean;
  showGrid: boolean;
  kAlphaMeV: number;
  probeBFm: number;
  slowMo: boolean;
  isPlaying: boolean;
  onChangeProbeB: (bFm: number) => void;
  onEnergyUpdate: (snapshot: EnergySnapshot) => void;
}

// =========================================================================
// EXACT CARTESIAN STAGE CONSTANTS (viewBox 860 × 500, zero skew/distortion)
// =========================================================================
const VIEW_W = 860;
const VIEW_H = 500;
const CX = 470;
const CY = 250;
const SCALE = 1.45; // px per fm (uniform linear scale)
const CALIPER_X = 110;
const THOMSON_RADIUS_FM = 115;

const toX = (xFm: number) => CX + xFm * SCALE;
const toY = (yFm: number) => CY - yFm * SCALE;
const fromY = (py: number) => (CY - py) / SCALE;

const BEAM_STREAMS_FM = [-130, -95, -65, -38, -18, 0, 18, 38, 65, 95, 130];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function fmtSigned(v: number, decimals = 0): string {
  const fixed = Math.abs(v).toFixed(decimals);
  return v < 0 ? `−${fixed}` : fixed;
}

// =========================================================================
// EXACT ANALYTIC RUTHERFORD HYPERBOLA ENGINE (fm, MeV)
// =========================================================================
interface OrbitParams {
  b: number;
  bAbs: number;
  sgn: number;
  k: number; // 2.880 * Z (MeV·fm)
  r0: number; // k / K_alpha
  a: number; // r0 / 2
  e: number;
  thetaRad: number;
  thetaDeg: number;
  rMin: number;
  hMax: number;
  isHeadOn: boolean;
}

function computeOrbitParams(z: number, kAlphaMeV: number, bFm: number): OrbitParams {
  const k = 2.88 * z;
  const r0 = k / Math.max(0.1, kAlphaMeV);
  const a = r0 / 2;
  const bAbs = Math.abs(bFm);
  const sgn = bFm < 0 ? -1 : 1;

  if (bAbs < 0.05) {
    const hMax = clamp(Math.acosh(Math.max(1.2, 330 / a - 1)), 1.8, 4.4);
    return {
      b: 0,
      bAbs: 0,
      sgn: 1,
      k,
      r0,
      a,
      e: 1,
      thetaRad: Math.PI,
      thetaDeg: 180,
      rMin: r0,
      hMax,
      isHeadOn: true,
    };
  }

  const ratio = (2 * bAbs) / r0;
  const e = Math.sqrt(1 + ratio * ratio);
  const thetaRad = 2 * Math.atan(r0 / (2 * bAbs));
  const thetaDeg = (thetaRad * 180) / Math.PI;
  const rMin = (r0 + Math.sqrt(r0 * r0 + 4 * bAbs * bAbs)) / 2;
  const hMax = clamp(Math.acosh(Math.max(1.2, (380 / a - 1) / e)), 1.65, 4.4);

  return {
    b: bFm,
    bAbs,
    sgn,
    k,
    r0,
    a,
    e,
    thetaRad,
    thetaDeg,
    rMin,
    hMax,
    isHeadOn: false,
  };
}

interface OrbitState {
  x: number;
  y: number;
  r: number;
  dx: number; // x'(H)
  dy: number; // y'(H)
}

function evalOrbit(p: OrbitParams, H: number): OrbitState {
  if (p.isHeadOn) {
    const ch = Math.cosh(H);
    const sh = Math.sinh(H);
    return {
      x: -p.a * (1 + ch),
      y: 0,
      r: p.a * (1 + ch),
      dx: -p.a * sh,
      dy: 0,
    };
  }
  const ch = Math.cosh(H);
  const sh = Math.sinh(H);
  const eh = Math.exp(H);
  const e2m1 = p.e * p.e - 1;
  return {
    x: (p.a / p.e) * (-p.e - ch + e2m1 * sh),
    y: p.sgn * (p.bAbs / p.e) * (p.e + eh),
    r: p.a * (p.e * ch + 1),
    dx: (p.a / p.e) * (-sh + e2m1 * ch),
    dy: p.sgn * (p.bAbs / p.e) * eh,
  };
}

// 2-step midpoint integration of exact Kepler rate dH/dt = v0 / r(H)
function stepKeplerH(p: OrbitParams, H: number, v0Dt: number): number {
  const r1 = evalOrbit(p, H).r;
  const k1 = v0Dt / Math.max(1e-3, r1);
  const rMid = evalOrbit(p, H + 0.5 * k1).r;
  const k2 = v0Dt / Math.max(1e-3, rMid);
  return H + k2;
}

function buildHyperbolaPath(p: OrbitParams, hStart: number, hEnd: number, steps: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const H = hStart + ((hEnd - hStart) * i) / steps;
    const st = evalOrbit(p, H);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(st.x).toFixed(2)} ${toY(st.y).toFixed(2)}`);
  }
  return pts.join(' ');
}

function streamColor(thetaDeg: number): string {
  if (thetaDeg > 90) return '#FB7185'; // coral-red (> 90°)
  if (thetaDeg >= 30) return '#FBBF24'; // amber (30°–90°)
  return '#38BDF8'; // cyan (< 30°)
}

function arrowPolygon(
  tipX: number,
  tipY: number,
  ux: number,
  uy: number,
  headLen = 10,
  halfW = 4.6
): string {
  const bx = tipX - ux * headLen;
  const by = tipY - uy * headLen;
  const nx = -uy * halfW;
  const ny = ux * halfW;
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${(bx + nx).toFixed(1)},${(by + ny).toFixed(1)} ${(bx - nx).toFixed(1)},${(by - ny).toFixed(1)}`;
}

// Deterministic tiny nucleon cluster for crisp 2D nucleus rendering
function getNucleonDots(targetId: TargetMetalId): Array<{ dx: number; dy: number; isProton: boolean }> {
  const count = targetId === 'Au' ? 22 : targetId === 'Ag' ? 16 : 10;
  const maxR = targetId === 'Au' ? 11.5 : targetId === 'Ag' ? 9.5 : 7.5;
  const dots: Array<{ dx: number; dy: number; isProton: boolean }> = [];
  for (let i = 0; i < count; i++) {
    const frac = Math.sqrt((i + 0.5) / count);
    const angle = i * 2.3999632; // golden angle packing
    dots.push({
      dx: Math.cos(angle) * maxR * frac,
      dy: Math.sin(angle) * maxR * frac,
      isProton: i % 2 === 0,
    });
  }
  return dots;
}

// Deterministic electrons for Thomson Plum Pudding model
const THOMSON_ELECTRONS = Array.from({ length: 14 }, (_, i) => {
  const frac = Math.sqrt((i + 0.5) / 14) * 0.86;
  const angle = i * 2.3999632 + 0.4;
  return {
    x: Math.cos(angle) * THOMSON_RADIUS_FM * frac,
    y: Math.sin(angle) * THOMSON_RADIUS_FM * frac,
  };
});

export const Rutherford2DCanvas = React.forwardRef<Rutherford2DHandle, Rutherford2DCanvasProps>(
  (
    {
      targetId,
      model,
      inspectorMode,
      showGuideCurves,
      showVectors,
      showTrails,
      showGrid,
      kAlphaMeV,
      probeBFm,
      slowMo,
      isPlaying,
      onChangeProbeB,
      onEnergyUpdate,
    },
    ref
  ) => {
    const spec = TARGET_SPECS[targetId];
    const svgRef = useRef<SVGSVGElement | null>(null);
    const draggingRef = useRef<boolean>(false);

    const probeOrbit = useMemo(
      () => computeOrbitParams(spec.z, kAlphaMeV, probeBFm),
      [spec.z, kAlphaMeV, probeBFm]
    );

    const streamOrbits = useMemo(
      () =>
        BEAM_STREAMS_FM.filter((b) => Math.abs(b - probeBFm) > 6).map((b, idx) => ({
          orbit: computeOrbitParams(spec.z, kAlphaMeV, b),
          phaseOffset: (idx * 0.19) % 1,
        })),
      [spec.z, kAlphaMeV, probeBFm]
    );

    const nucleonDots = useMemo(() => getNucleonDots(targetId), [targetId]);

    // Animation state stored in refs for silky 60fps loop; React state throttled cleanly
    const probeHRef = useRef<number>(-probeOrbit.hMax * 0.68);
    const streamHRef = useRef<number[]>([]);
    const streamXRef = useRef<number[]>([]); // Used in Thomson linear mode
    const probeXRef = useRef<number>(-280);
    const [renderState, setRenderState] = useState<{
      probeH: number;
      probeX: number;
      streamHs: number[];
      streamXs: number[];
    }>(() => ({
      probeH: -probeOrbit.hMax * 0.68,
      probeX: -280,
      streamHs: streamOrbits.map((s) => -s.orbit.hMax + s.phaseOffset * 2 * s.orbit.hMax),
      streamXs: streamOrbits.map((s) => -310 + s.phaseOffset * 620),
    }));

    const probeOrbitRef = useRef(probeOrbit);
    probeOrbitRef.current = probeOrbit;
    const streamOrbitsRef = useRef(streamOrbits);
    streamOrbitsRef.current = streamOrbits;
    const isPlayingRef = useRef(isPlaying);
    isPlayingRef.current = isPlaying;
    const slowMoRef = useRef(slowMo);
    slowMoRef.current = slowMo;
    const modelRef = useRef(model);
    modelRef.current = model;
    const kAlphaRef = useRef(kAlphaMeV);
    kAlphaRef.current = kAlphaMeV;
    const onEnergyRef = useRef(onEnergyUpdate);
    onEnergyRef.current = onEnergyUpdate;

    // Emit energy snapshot helper
    const emitEnergy = useCallback((H: number, px: number) => {
      const p = probeOrbitRef.current;
      const kE0 = kAlphaRef.current;
      if (modelRef.current === 'thomson') {
        const rFm = Math.hypot(px, p.b);
        const hNorm = clamp(px / 300, -1, 1);
        onEnergyRef.current({
          active: true,
          rFm,
          keMeV: kE0,
          peMeV: 0,
          totalMeV: kE0,
          thetaDeg: 0,
          atClosest: Math.abs(px) < 4,
          hNorm,
          hValue: hNorm * p.hMax,
          hMax: p.hMax,
        });
        return;
      }
      const st = evalOrbit(p, H);
      const pe = Math.min(kE0, p.k / Math.max(st.r, p.rMin));
      const ke = Math.max(0, kE0 - pe);
      onEnergyRef.current({
        active: true,
        rFm: st.r,
        keMeV: ke,
        peMeV: pe,
        totalMeV: kE0,
        thetaDeg: p.thetaDeg,
        atClosest: Math.abs(H) < 0.035,
        hNorm: clamp(H / p.hMax, -1, 1),
        hValue: H,
        hMax: p.hMax,
      });
    }, []);

    // Keep stream arrays aligned when target/kAlpha/b changes
    useEffect(() => {
      probeHRef.current = clamp(probeHRef.current, -probeOrbit.hMax, probeOrbit.hMax);
      streamHRef.current = streamOrbits.map((s) => -s.orbit.hMax + s.phaseOffset * 2 * s.orbit.hMax);
      streamXRef.current = streamOrbits.map((s) => -310 + s.phaseOffset * 620);
      setRenderState({
        probeH: probeHRef.current,
        probeX: probeXRef.current,
        streamHs: [...streamHRef.current],
        streamXs: [...streamXRef.current],
      });
      emitEnergy(probeHRef.current, probeXRef.current);
    }, [probeOrbit, streamOrbits, model, emitEnergy]);

    // Imperative handle for Tab 1 controls
    useImperativeHandle(
      ref,
      () => ({
        resetParticles: () => {
          probeHRef.current = -probeOrbitRef.current.hMax * 0.92;
          probeXRef.current = -305;
          streamHRef.current = streamOrbitsRef.current.map(
            (s) => -s.orbit.hMax + s.phaseOffset * 2 * s.orbit.hMax
          );
          streamXRef.current = streamOrbitsRef.current.map((s) => -310 + s.phaseOffset * 620);
          setRenderState({
            probeH: probeHRef.current,
            probeX: probeXRef.current,
            streamHs: [...streamHRef.current],
            streamXs: [...streamXRef.current],
          });
          emitEnergy(probeHRef.current, probeXRef.current);
        },
        fireSingleProbe: () => {
          probeHRef.current = -probeOrbitRef.current.hMax * 0.96;
          probeXRef.current = -305;
          setRenderState((prev) => ({
            ...prev,
            probeH: probeHRef.current,
            probeX: probeXRef.current,
          }));
          emitEnergy(probeHRef.current, probeXRef.current);
        },
        setProbeHNorm: (hNorm: number) => {
          const clamped = clamp(hNorm, -1, 1);
          probeHRef.current = clamped * probeOrbitRef.current.hMax;
          probeXRef.current = clamped * 300;
          setRenderState((prev) => ({
            ...prev,
            probeH: probeHRef.current,
            probeX: probeXRef.current,
          }));
          emitEnergy(probeHRef.current, probeXRef.current);
        },
        freezeAtClosest: () => {
          probeHRef.current = 0;
          probeXRef.current = 0;
          setRenderState((prev) => ({
            ...prev,
            probeH: 0,
            probeX: 0,
          }));
          emitEnergy(0, 0);
        },
        resumeProbe: () => {
          const p = probeOrbitRef.current;
          if (probeHRef.current >= p.hMax * 0.98) {
            probeHRef.current = -p.hMax * 0.96;
          }
          if (probeXRef.current >= 295) {
            probeXRef.current = -305;
          }
        },
      }),
      [emitEnergy]
    );

    // Smooth requestAnimationFrame loop with exact Kepler advancement
    useEffect(() => {
      let rafId = 0;
      let lastTs = performance.now();

      const tick = (now: number) => {
        const dtSec = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;

        if (isPlayingRef.current) {
          const speedScale = slowMoRef.current ? 0.3 : 1.0;
          const v0FmPerSec = 175 * Math.sqrt(kAlphaRef.current / 5.5) * speedScale;
          const v0Dt = v0FmPerSec * dtSec;

          if (modelRef.current === 'thomson') {
            probeXRef.current += v0Dt;
            if (probeXRef.current > 305) probeXRef.current = -310;
            streamXRef.current = streamOrbitsRef.current.map((_, i) => {
              const next = (streamXRef.current[i] ?? -310) + v0Dt;
              return next > 305 ? -310 : next;
            });
          } else {
            const p = probeOrbitRef.current;
            let nextH = stepKeplerH(p, probeHRef.current, v0Dt);
            if (nextH > p.hMax) nextH = -p.hMax;
            probeHRef.current = nextH;

            streamHRef.current = streamOrbitsRef.current.map((s, i) => {
              const cur = streamHRef.current[i] ?? -s.orbit.hMax;
              const adv = stepKeplerH(s.orbit, cur, v0Dt);
              return adv > s.orbit.hMax ? -s.orbit.hMax : adv;
            });
          }

          setRenderState({
            probeH: probeHRef.current,
            probeX: probeXRef.current,
            streamHs: [...streamHRef.current],
            streamXs: [...streamXRef.current],
          });
          emitEnergy(probeHRef.current, probeXRef.current);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, [emitEnergy]);

    // Direct pointer dragging on vertical b caliper handle (mouse + touch)
    const updateBFromPointer = useCallback(
      (clientY: number) => {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        if (rect.height <= 0) return;
        const svgY = ((clientY - rect.top) / rect.height) * VIEW_H;
        let bRaw = Math.round(clamp(fromY(svgY), -140, 140));
        if (Math.abs(bRaw) <= 3) bRaw = 0; // magnetic snap to head-on
        onChangeProbeB(bRaw);
      },
      [onChangeProbeB]
    );

    const handlePointerDown = (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      draggingRef.current = true;
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
      updateBFromPointer(e.clientY);
    };

    const handlePointerMove = (e: React.PointerEvent<SVGGElement>) => {
      if (!draggingRef.current) return;
      updateBFromPointer(e.clientY);
    };

    const handlePointerUp = (e: React.PointerEvent<SVGGElement>) => {
      draggingRef.current = false;
      try {
        (e.currentTarget as Element).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    };

    // Active probe coordinates & vectors
    const activeSt = evalOrbit(probeOrbit, renderState.probeH);
    const probePxX = model === 'thomson' ? toX(renderState.probeX) : toX(activeSt.x);
    const probePxY = model === 'thomson' ? toY(probeOrbit.b) : toY(activeSt.y);
    const peNow = model === 'thomson' ? 0 : Math.min(kAlphaMeV, probeOrbit.k / Math.max(activeSt.r, probeOrbit.rMin));
    const keNow = Math.max(0, kAlphaMeV - peNow);
    const speedFrac = Math.sqrt(keNow / Math.max(0.01, kAlphaMeV));

    // Velocity unit tangent (screen space: +dx right, -dy up)
    let vLen = 0;
    let vUx = 1;
    let vUy = 0;
    if (showVectors) {
      if (model === 'thomson') {
        vLen = 68;
      } else {
        const mag = Math.hypot(activeSt.dx, activeSt.dy);
        if (mag > 1e-4 && speedFrac > 0.03) {
          vUx = activeSt.dx / mag;
          vUy = -activeSt.dy / mag; // SVG y points downward
          vLen = 74 * speedFrac;
        }
      }
    }

    // Coulomb repulsion force vector F_e (radially outward from nucleus, scaled ~ 1/r²)
    let fLen = 0;
    let fUx = 1;
    let fUy = 0;
    if (showVectors && model === 'rutherford') {
      const rx = activeSt.x;
      const ry = activeSt.y;
      const rMag = Math.max(1e-3, Math.hypot(rx, ry));
      fUx = rx / rMag;
      fUy = -ry / rMag;
      const forceNorm = Math.pow(probeOrbit.r0 / Math.max(activeSt.r, probeOrbit.r0 * 0.85), 2);
      fLen = clamp(24 + 66 * Math.min(1.15, forceNorm * 0.9), 22, 90);
    }

    // Asymptote intersection C = (-r0 / 2, b) & exact θ sector arc
    const asympCx = toX(-probeOrbit.a);
    const asympCy = toY(probeOrbit.b);
    const asympVisibleX = clamp(asympCx, 40, VIEW_W - 40);
    const asympVisibleY = clamp(asympCy, 40, VIEW_H - 40);
    const outDirAngleScreen =
      probeOrbit.b < 0 ? probeOrbit.thetaRad : -probeOrbit.thetaRad; // upward for b>0, downward for b<0
    const outUx = Math.cos(outDirAngleScreen);
    const outUy = Math.sin(outDirAngleScreen);

    // Closest approach vertex & badge position
    const turnSt = evalOrbit(probeOrbit, 0);
    const turnX = toX(turnSt.x);
    const turnY = toY(turnSt.y);
    const rMinRad = Math.hypot(turnX - CX, turnY - CY) || 1;
    const rMinNormX = (turnX - CX) / rMinRad;
    const rMinNormY = (turnY - CY) / rMinRad;
    const rMinLabelX = clamp(
      probeOrbit.isHeadOn ? (CX + turnX) / 2 : turnX + rMinNormX * 36 + 18,
      78,
      VIEW_W - 92
    );
    const rMinLabelY = clamp(
      probeOrbit.isHeadOn ? CY - 24 : turnY + rMinNormY * 22 + (probeOrbit.b >= 0 ? -12 : 16),
      26,
      VIEW_H - 26
    );

    // Sector arc path for θ at C
    const arcR = 44;
    const arcEndX = asympCx + outUx * arcR;
    const arcEndY = asympCy + outUy * arcR;
    const sweepFlag = probeOrbit.b < 0 ? 1 : 0; // SVG: 0 = CCW (up), 1 = CW (down)
    const sectorD =
      `M ${asympCx.toFixed(1)} ${asympCy.toFixed(1)} ` +
      `L ${(asympCx + arcR).toFixed(1)} ${asympCy.toFixed(1)} ` +
      `A ${arcR} ${arcR} 0 0 ${sweepFlag} ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)} Z`;

    const bisectAng = outDirAngleScreen / 2;
    let thetaLabelX = clamp(asympCx + Math.cos(bisectAng) * 74, 80, VIEW_W - 76);
    let thetaLabelY = clamp(asympCy + Math.sin(bisectAng) * 74, 28, VIEW_H - 28);
    // Collision guard against r_min badge & nucleus pill
    if (Math.hypot(thetaLabelX - rMinLabelX, thetaLabelY - rMinLabelY) < 52) {
      thetaLabelX = clamp(thetaLabelX + 46, 80, VIEW_W - 76);
      thetaLabelY = clamp(thetaLabelY + (probeOrbit.b >= 0 ? -22 : 22), 28, VIEW_H - 28);
    }

    // Caliper geometry
    const calYb = toY(probeOrbit.b);
    const calLabelY = clamp((CY + calYb) / 2 + 3.5, 28, VIEW_H - 24);

    // Nucleus visual scale (tiny to emphasize empty space!)
    const nucGlowR = targetId === 'Au' ? 21 : targetId === 'Ag' ? 18 : 15;
    const nucCoreR = targetId === 'Au' ? 14.5 : targetId === 'Ag' ? 12 : 9.5;

    // 50 fm grid coordinates centered on (CX, CY)
    const gridXs: number[] = [];
    for (let xFm = -350; xFm <= 300; xFm += 50) gridXs.push(toX(xFm));
    const gridYs: number[] = [];
    for (let yFm = -150; yFm <= 150; yFm += 50) gridYs.push(toY(yFm));

    // Precomputed guide curve for inspected b
    const probeGuideD = useMemo(
      () =>
        model === 'thomson'
          ? `M 24 ${toY(probeOrbit.b).toFixed(1)} L ${VIEW_W - 8} ${toY(probeOrbit.b).toFixed(1)}`
          : buildHyperbolaPath(probeOrbit, -probeOrbit.hMax, probeOrbit.hMax, 130),
      [model, probeOrbit]
    );

    // Active probe tapering trail
    const probeTrailD = useMemo(() => {
      if (!showTrails) return '';
      if (model === 'thomson') {
        const startX = Math.max(-310, renderState.probeX - 95);
        return `M ${toX(startX).toFixed(1)} ${toY(probeOrbit.b).toFixed(1)} L ${probePxX.toFixed(1)} ${probePxY.toFixed(1)}`;
      }
      const hSpan = Math.min(probeOrbit.hMax * 0.52, 1.05);
      const hStart = Math.max(-probeOrbit.hMax, renderState.probeH - hSpan);
      return buildHyperbolaPath(probeOrbit, hStart, renderState.probeH, 34);
    }, [showTrails, model, probeOrbit, renderState.probeH, renderState.probeX, probePxX, probePxY]);

    // Vector label positions (shifted neatly perpendicular to arrow tip)
    const vTipX = probePxX + vUx * vLen;
    const vTipY = probePxY + vUy * vLen;
    const vLblX = clamp(vTipX + vUx * 13 - vUy * 8, 28, VIEW_W - 24);
    const vLblY = clamp(vTipY + vUy * 13 + vUx * 8 + 4, 22, VIEW_H - 18);

    const fTipX = probePxX + fUx * fLen;
    const fTipY = probePxY + fUy * fLen;
    const fLblX = clamp(fTipX + fUx * 16 + fUy * 7, 28, VIEW_W - 24);
    const fLblY = clamp(fTipY + fUy * 16 - fUx * 7 + 4, 22, VIEW_H - 18);

    return (
      <div className="relative w-full overflow-hidden bg-[#090f1d] rounded-t-[24px] border border-slate-700/70 border-b-0">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="w-full h-auto block select-none touch-none"
          role="img"
          aria-label="Exact 2D Rutherford alpha-particle scattering simulation"
        >
          <defs>
            <radialGradient id="nucGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={targetId === 'Au' ? '#FBBF24' : targetId === 'Ag' ? '#E2E8F0' : '#60A5FA'} stopOpacity="0.65" />
              <stop offset="50%" stopColor={targetId === 'Au' ? '#F59E0B' : targetId === 'Ag' ? '#94A3B8' : '#3B82F6'} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#090f1d" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="thomsonSphere" cx="42%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#E11D48" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#9F1239" stopOpacity="0.06" />
            </radialGradient>
            <filter id="glowSoft" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle 50 fm Cartesian Grid */}
          {showGrid && (
            <g opacity="0.08" stroke="#CBD5E1" strokeWidth="1">
              {gridXs.map((gx, i) => (
                <line key={`gx-${i}`} x1={gx} y1={0} x2={gx} y2={VIEW_H} />
              ))}
              {gridYs.map((gy, i) => (
                <line key={`gy-${i}`} x1={22} y1={gy} x2={VIEW_W} y2={gy} />
              ))}
            </g>
          )}

          {/* Horizontal Nuclear Axis (y = 0) */}
          <line
            x1={22}
            y1={CY}
            x2={VIEW_W - 10}
            y2={CY}
            stroke="#64748B"
            strokeWidth="1.2"
            strokeDasharray="6 5"
            opacity="0.65"
          />

          {/* Metallic Collimator Aperture on Far-Left Edge */}
          <g>
            <rect x="0" y="0" width="22" height="500" fill="#1E293B" stroke="#475569" strokeWidth="1" />
            {/* Slit cutout for beam */}
            <rect x="0" y={CY - 208} width="23" height="416" fill="#0F172A" stroke="#334155" strokeWidth="1" />
            {/* Emitter plate bars */}
            <rect x="16" y="0" width="6" height="42" fill="#475569" />
            <rect x="16" y="458" width="6" height="42" fill="#475569" />
            {/* Subtle vertical tick marks inside slit */}
            {BEAM_STREAMS_FM.map((bfm) => (
              <line
                key={`slit-${bfm}`}
                x1="16"
                y1={toY(bfm)}
                x2="24"
                y2={toY(bfm)}
                stroke={Math.abs(bfm) < 40 ? '#FB7185' : '#38BDF8'}
                strokeWidth="1.5"
                opacity="0.6"
              />
            ))}
            <text
              x="11"
              y="22"
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[8.5px] font-bold"
            >
              α
            </text>
          </g>

          {/* Thomson Plum Pudding Model Overlay */}
          {model === 'thomson' && (
            <g>
              <circle
                cx={CX}
                cy={CY}
                r={THOMSON_RADIUS_FM * SCALE}
                fill="url(#thomsonSphere)"
                stroke="#FB7185"
                strokeWidth="1.5"
                strokeDasharray="6 4"
                opacity="0.85"
              />
              {THOMSON_ELECTRONS.map((el, i) => (
                <g key={`th-e-${i}`} transform={`translate(${toX(el.x)}, ${toY(el.y)})`}>
                  <circle r="4.6" fill="#0EA5E9" opacity="0.85" />
                  <text y="3" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    −
                  </text>
                </g>
              ))}
              <g transform={`translate(${CX}, ${CY + THOMSON_RADIUS_FM * SCALE + 20})`}>
                <rect x="-106" y="-11" width="212" height="20" rx="10" fill="#1E293B" stroke="#FB7185" strokeWidth="1" opacity="0.92" />
                <text y="2.5" textAnchor="middle" className="fill-rose-200 font-mono text-[10px] font-semibold">
                  Thomson Diffuse Sphere (R = 115 fm)
                </text>
              </g>
            </g>
          )}

          {/* Static Guide Curves (Parallel Beam streams + active probe hyperbola) */}
          {showGuideCurves && (
            <g fill="none">
              {inspectorMode === 'beam' &&
                streamOrbits.map(({ orbit }, idx) => {
                  const d =
                    model === 'thomson'
                      ? `M 24 ${toY(orbit.b).toFixed(1)} L ${VIEW_W - 8} ${toY(orbit.b).toFixed(1)}`
                      : buildHyperbolaPath(orbit, -orbit.hMax, orbit.hMax, 90);
                  return (
                    <path
                      key={`guide-${idx}`}
                      d={d}
                      stroke={model === 'thomson' ? '#38BDF8' : streamColor(orbit.thetaDeg)}
                      strokeWidth="1.15"
                      opacity="0.2"
                    />
                  );
                })}
              <path
                d={probeGuideD}
                stroke="#F472B6"
                strokeWidth="1.8"
                strokeDasharray="5 4"
                opacity="0.65"
              />
            </g>
          )}

          {/* Incoming Horizontal Line at y = b & Outgoing Asymptote + Sector Arc θ */}
          <g>
            <line
              x1={24}
              y1={calYb}
              x2={VIEW_W - 8}
              y2={calYb}
              stroke="#EC4899"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.45"
            />
            {model === 'rutherford' && !probeOrbit.isHeadOn && asympCx > 20 && asympCx < VIEW_W - 10 && (
              <>
                {/* Outgoing dashed asymptote from exact intersection C = (-r0/2, b) */}
                <line
                  x1={asympCx}
                  y1={asympCy}
                  x2={asympCx + outUx * 520}
                  y2={asympCy + outUy * 520}
                  stroke="#F472B6"
                  strokeWidth="1.25"
                  strokeDasharray="5 4"
                  opacity="0.68"
                />
                {/* Filled sector arc strictly centered at C between 0° and θ */}
                <path d={sectorD} fill="#EC4899" fillOpacity="0.16" stroke="#F472B6" strokeWidth="1.5" />
                <circle cx={asympCx} cy={asympCy} r="3" fill="#F472B6" />
                {/* θ badge */}
                <g transform={`translate(${thetaLabelX}, ${thetaLabelY})`}>
                  <rect x="-40" y="-10.5" width="80" height="20" rx="10" fill="#1E1023" stroke="#F472B6" strokeWidth="1.1" />
                  <text y="3" textAnchor="middle" className="fill-pink-200 font-mono text-[10.5px] font-bold tabular-nums">
                    θ = {probeOrbit.thetaDeg.toFixed(1)}°
                  </text>
                </g>
              </>
            )}
            {model === 'rutherford' && probeOrbit.isHeadOn && (
              <g transform={`translate(${clamp(turnX - 66, 78, CX - 60)}, ${CY - 46})`}>
                <rect x="-44" y="-10.5" width="88" height="20" rx="10" fill="#1E1023" stroke="#FB7185" strokeWidth="1.1" />
                <text y="3" textAnchor="middle" className="fill-rose-200 font-mono text-[10.5px] font-bold tabular-nums">
                  θ = 180.0°
                </text>
              </g>
            )}
            {model === 'rutherford' && !probeOrbit.isHeadOn && (asympCx <= 20 || asympCx >= VIEW_W - 10) && (
              <g transform={`translate(${asympVisibleX}, ${asympVisibleY - 22})`}>
                <rect x="-40" y="-10.5" width="80" height="20" rx="10" fill="#1E1023" stroke="#F472B6" strokeWidth="1.1" />
                <text y="3" textAnchor="middle" className="fill-pink-200 font-mono text-[10.5px] font-bold tabular-nums">
                  θ = {probeOrbit.thetaDeg.toFixed(1)}°
                </text>
              </g>
            )}
          </g>

          {/* Closest Approach (r_min) segment & turning-point badge */}
          {model === 'rutherford' && (
            <g>
              <line
                x1={CX}
                y1={CY}
                x2={turnX}
                y2={turnY}
                stroke="#F59E0B"
                strokeWidth="1.7"
                strokeDasharray="4 3"
              />
              <circle cx={turnX} cy={turnY} r="5.5" fill="#F59E0B" fillOpacity="0.28" />
              <circle cx={turnX} cy={turnY} r="3.4" fill="#FBBF24" stroke="#090f1d" strokeWidth="1" />
              <g transform={`translate(${rMinLabelX}, ${rMinLabelY})`}>
                <rect x="-48" y="-11" width="96" height="21" rx="10.5" fill="#1F1609" stroke="#F59E0B" strokeWidth="1.1" />
                <text y="3" textAnchor="middle" className="fill-amber-200 font-mono text-[10px] font-bold tabular-nums">
                  r<tspan baselineShift="sub" fontSize="7.5">min</tspan> = {probeOrbit.rMin.toFixed(1)} fm
                </text>
              </g>
            </g>
          )}

          {/* Parallel Beam Moving α-Particles & Smooth Glowing Trails */}
          {inspectorMode === 'beam' &&
            streamOrbits.map(({ orbit }, idx) => {
              const col = model === 'thomson' ? '#38BDF8' : streamColor(orbit.thetaDeg);
              if (model === 'thomson') {
                const xFm = renderState.streamXs[idx] ?? -310;
                const px = toX(xFm);
                const py = toY(orbit.b);
                const trailStart = toX(Math.max(-310, xFm - 70));
                return (
                  <g key={`st-${idx}`}>
                    {showTrails && (
                      <line
                        x1={trailStart}
                        y1={py}
                        x2={px}
                        y2={py}
                        stroke={col}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        opacity="0.58"
                      />
                    )}
                    <circle cx={px} cy={py} r="3.8" fill={col} filter="url(#glowSoft)" />
                    <circle cx={px} cy={py} r="1.7" fill="#FFFFFF" />
                  </g>
                );
              }
              const H = renderState.streamHs[idx] ?? -orbit.hMax;
              const st = evalOrbit(orbit, H);
              const px = toX(st.x);
              const py = toY(st.y);
              const hTail = Math.max(-orbit.hMax, H - Math.min(orbit.hMax * 0.42, 0.85));
              const trailD = showTrails ? buildHyperbolaPath(orbit, hTail, H, 18) : '';
              return (
                <g key={`st-${idx}`}>
                  {showTrails && (
                    <path
                      d={trailD}
                      fill="none"
                      stroke={col}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.58"
                    />
                  )}
                  <circle cx={px} cy={py} r="3.8" fill={col} filter="url(#glowSoft)" />
                  <circle cx={px} cy={py} r="1.7" fill="#FFFFFF" />
                </g>
              );
            })}

          {/* Compact 2D Nucleus (Rutherford mode) */}
          {model === 'rutherford' && (
            <g>
              <circle cx={CX} cy={CY} r={nucGlowR * 1.65} fill="url(#nucGlowGrad)" />
              <circle
                cx={CX}
                cy={CY}
                r={nucCoreR}
                fill={targetId === 'Au' ? '#451A03' : targetId === 'Ag' ? '#1E293B' : '#172554'}
                stroke={targetId === 'Au' ? '#FBBF24' : targetId === 'Ag' ? '#CBD5E1' : '#60A5FA'}
                strokeWidth="1.2"
              />
              {nucleonDots.map((d, i) => (
                <circle
                  key={`nuc-${i}`}
                  cx={CX + d.dx}
                  cy={CY + d.dy}
                  r="3.2"
                  fill={
                    d.isProton
                      ? targetId === 'Au'
                        ? '#F59E0B'
                        : targetId === 'Ag'
                        ? '#E2E8F0'
                        : '#60A5FA'
                      : targetId === 'Au'
                      ? '#B45309'
                      : targetId === 'Ag'
                      ? '#64748B'
                      : '#334155'
                  }
                />
              ))}
              {/* Clean Pill Label Below Nucleus */}
              <g transform={`translate(${CX}, ${CY + nucCoreR + 18})`}>
                <rect x="-59" y="-9.5" width="118" height="19" rx="9.5" fill="#1E293B" stroke={targetId === 'Au' ? '#F59E0B' : targetId === 'Ag' ? '#94A3B8' : '#60A5FA'} strokeWidth="1" opacity="0.95" />
                <text y="3" textAnchor="middle" className="fill-slate-100 font-mono text-[9.5px] font-bold">
                  {spec.symbol} Nucleus (+{spec.z}e)
                </text>
              </g>
            </g>
          )}

          {/* Active Inspected Magenta α-Particle & Trail */}
          <g>
            {showTrails && probeTrailD && (
              <path
                d={probeTrailD}
                fill="none"
                stroke="#F472B6"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.72"
                filter="url(#glowSoft)"
              />
            )}

            {/* Live Exact 2D Vectors (v in cyan, F_e in amber-orange) */}
            {showVectors && vLen > 3 && (
              <g>
                <line
                  x1={probePxX}
                  y1={probePxY}
                  x2={vTipX - vUx * 7}
                  y2={vTipY - vUy * 7}
                  stroke="#22D3EE"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <polygon points={arrowPolygon(vTipX, vTipY, vUx, vUy, 10, 4.6)} fill="#22D3EE" />
                <text
                  x={vLblX}
                  y={vLblY}
                  textAnchor="middle"
                  className="fill-cyan-300 font-mono text-[12px] font-bold"
                >
                  v
                </text>
              </g>
            )}

            {showVectors && fLen > 3 && (
              <g>
                <line
                  x1={probePxX}
                  y1={probePxY}
                  x2={fTipX - fUx * 7}
                  y2={fTipY - fUy * 7}
                  stroke="#FB923C"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <polygon points={arrowPolygon(fTipX, fTipY, fUx, fUy, 10, 4.6)} fill="#FB923C" />
                <text
                  x={fLblX}
                  y={fLblY}
                  textAnchor="middle"
                  className="fill-orange-300 font-mono text-[12px] font-bold"
                >
                  F<tspan baselineShift="sub" fontSize="8.5">e</tspan>
                </text>
              </g>
            )}

            <circle cx={probePxX} cy={probePxY} r="9" fill="#EC4899" fillOpacity="0.28" />
            <circle cx={probePxX} cy={probePxY} r="5.4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Directly Draggable Vertical Impact Parameter (b) Caliper at x = 110 */}
          <g>
            <line
              x1={CALIPER_X}
              y1={CY}
              x2={CALIPER_X}
              y2={calYb}
              stroke="#F472B6"
              strokeWidth="2.2"
            />
            {/* Flat end-caps */}
            <line x1={CALIPER_X - 7} y1={CY} x2={CALIPER_X + 7} y2={CY} stroke="#F472B6" strokeWidth="2" />
            <line x1={CALIPER_X - 7} y1={calYb} x2={CALIPER_X + 7} y2={calYb} stroke="#F472B6" strokeWidth="2" />

            {/* Pill label cleanly to the left of the vertical caliper */}
            <g transform={`translate(${CALIPER_X - 48}, ${calLabelY})`}>
              <rect x="-36" y="-10.5" width="72" height="20" rx="10" fill="#1E1023" stroke="#F472B6" strokeWidth="1.1" />
              <text y="3" textAnchor="middle" className="fill-pink-200 font-mono text-[9.5px] font-bold tabular-nums">
                b = {fmtSigned(probeOrbit.b)} fm
              </text>
            </g>

            {/* Glowing Draggable Handle (mouse + touch) */}
            <g
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="cursor-ns-resize outline-none focus:outline-none"
              style={{ outline: 'none' }}
              role="slider"
              aria-label="Drag vertically to adjust impact parameter b"
              aria-valuemin={-140}
              aria-valuemax={140}
              aria-valuenow={probeBFm}
            >
              <circle cx={CALIPER_X} cy={calYb} r="16" fill="#EC4899" fillOpacity="0.14" />
              <circle
                cx={CALIPER_X}
                cy={calYb}
                r="8.5"
                fill="#EC4899"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              {/* Tiny up/down grip chevrons inside handle */}
              <path d={`M ${CALIPER_X - 3} ${calYb - 2.2} L ${CALIPER_X} ${calYb - 4.8} L ${CALIPER_X + 3} ${calYb - 2.2}`} fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M ${CALIPER_X - 3} ${calYb + 2.2} L ${CALIPER_X} ${calYb + 4.8} L ${CALIPER_X + 3} ${calYb + 2.2}`} fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>

          {/* Bottom-Left 50 fm Scale Bar */}
          <g transform="translate(42, 474)">
            <line x1="0" y1="0" x2={50 * SCALE} y2="0" stroke="#94A3B8" strokeWidth="1.8" />
            <line x1="0" y1="-5" x2="0" y2="5" stroke="#94A3B8" strokeWidth="1.8" />
            <line x1={50 * SCALE} y1="-5" x2={50 * SCALE} y2="5" stroke="#94A3B8" strokeWidth="1.8" />
            <text
              x={(50 * SCALE) / 2}
              y="-7"
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[9.5px] font-semibold"
            >
              50 fm
            </text>
          </g>

          {/* Subtle Top-Right Legend Strip */}
          <g transform="translate(842, 22)" textAnchor="end" className="font-mono text-[9.5px] fill-slate-300">
            <text y="0">
              Drag pink handle vertically for b · 1:1 Cartesian Scale
            </text>
          </g>
        </svg>
      </div>
    );
  }
);

Rutherford2DCanvas.displayName = 'Rutherford2DCanvas';
