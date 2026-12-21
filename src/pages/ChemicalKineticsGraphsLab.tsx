import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Flame,
  LineChart,
  RotateCcw,
  Sparkles,
  TrendingDown,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  KINETICS_GRAPH_QUESTIONS,
  KineticsGraphKind,
  KineticsGraphQuestion,
} from '../data/kineticsGraphQuestions';

const R_J = 8.314; // J K⁻¹ mol⁻¹
const R_KJ = 0.008314; // kJ K⁻¹ mol⁻¹
const STORAGE_KEY = 'fluxlab_kinetics_graphs_v1';

type LabTab = 'studio' | 'drill';
type StudioView = 'integrated' | 'arrhenius' | 'catalyst';
type OrderMode = 'zero' | 'first' | 'compare';
type FirstOrderPlotForm = 'ln' | 'log';
type ArrheniusForm = 'ln' | 'log';
type ReactionThermal = 'exo' | 'endo';

interface SavedAttempt {
  correct: boolean;
  submittedLabel: string;
}

type SavedProgress = Record<number, SavedAttempt>;

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress(data: SavedProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

// Accurate Abramowitz & Stegun erf approximation (error < 1.5e-7)
function erf(x: number): number {
  const s = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return s * y;
}

function erfc(x: number): number {
  return 1 - erf(x);
}

// Exact area-normalized Maxwell–Boltzmann PDF f(E) in (kJ mol⁻¹)⁻¹
function mbPdf(E: number, T: number): number {
  if (E <= 0) return 0;
  const rt = R_KJ * T;
  return (2 / (Math.sqrt(Math.PI) * Math.pow(rt, 1.5))) * Math.sqrt(E) * Math.exp(-E / rt);
}

// Exact fraction of molecules with kinetic energy ≥ Eₐ
function mbTailFraction(EaKj: number, T: number): number {
  const u = Math.max(0, EaKj) / (R_KJ * T);
  const su = Math.sqrt(u);
  return erfc(su) + (2 / Math.sqrt(Math.PI)) * su * Math.exp(-u);
}

function fmtSigned(n: number, decimals = 2): string {
  const fixed = Math.abs(n).toFixed(decimals);
  return n < 0 ? `−${fixed}` : fixed;
}

// Shared SVG Plot Layout Helpers
function buildPolyline(pts: Array<{ x: number; y: number }>): string {
  return pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

// =========================================================================
// VIEW A — ZERO vs. FIRST ORDER INTEGRATED RATE & HALF-LIFE PLOTS
// =========================================================================
const IntegratedRateStudio: React.FC = () => {
  const [orderMode, setOrderMode] = useState<OrderMode>('zero');
  const [r0, setR0] = useState<number>(1.0);
  const [kVal, setKVal] = useState<number>(0.15);
  const [firstPlotForm, setFirstPlotForm] = useState<FirstOrderPlotForm>('ln');
  const [scrubberT, setScrubberT] = useState<number>(3.0);
  const [showAvgWindow, setShowAvgWindow] = useState<boolean>(false);
  const [avgT1, setAvgT1] = useState<number>(1.5);
  const [avgT2, setAvgT2] = useState<number>(5.0);

  const mainSvgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  const tZeroDone = r0 / kVal;
  const tZeroHalf = r0 / (2 * kVal);
  const tFirstHalf = 0.693147 / kVal;
  const tMax = useMemo(() => {
    const base =
      orderMode === 'zero'
        ? Math.max(tZeroDone * 1.15, 6)
        : orderMode === 'first'
          ? Math.max(tFirstHalf * 4.5, 6)
          : Math.max(Math.max(tZeroDone * 1.15, tFirstHalf * 4.5), 6);
    return Math.min(40, Math.ceil(base / 2) * 2);
  }, [orderMode, tZeroDone, tFirstHalf]);

  const clampedT = Math.min(tMax, Math.max(0, scrubberT));
  const clampedT1 = Math.min(tMax - 0.2, Math.max(0, avgT1));
  const clampedT2 = Math.min(tMax, Math.max(clampedT1 + 0.2, avgT2));

  const concZero = (t: number) => Math.max(0, r0 - kVal * t);
  const concFirst = (t: number) => r0 * Math.exp(-kVal * t);

  const activeConcAtT = orderMode === 'first' ? concFirst(clampedT) : concZero(clampedT);
  const activeRateAtT =
    orderMode === 'first' ? kVal * concFirst(clampedT) : clampedT < tZeroDone ? kVal : 0;

  const avgRateWindow = useMemo(() => {
    const c1 = orderMode === 'first' ? concFirst(clampedT1) : concZero(clampedT1);
    const c2 = orderMode === 'first' ? concFirst(clampedT2) : concZero(clampedT2);
    return {
      c1,
      c2,
      rate: (c1 - c2) / (clampedT2 - clampedT1),
    };
  }, [orderMode, clampedT1, clampedT2, r0, kVal]);

  // SVG 1 dimensions ([R] vs. t)
  const W1 = 440;
  const H1 = 270;
  const L1 = 52;
  const R1 = 22;
  const T1 = 22;
  const B1 = 40;
  const iw1 = W1 - L1 - R1;
  const ih1 = H1 - T1 - B1;
  const yMax1 = Math.max(0.4, Math.ceil(r0 * 1.12 * 5) / 5);
  const x1 = (t: number) => L1 + (t / tMax) * iw1;
  const y1 = (c: number) => T1 + ih1 - (Math.max(0, Math.min(yMax1, c)) / yMax1) * ih1;

  const updateTFromPointer = useCallback(
    (clientX: number) => {
      const svg = mainSvgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const svgX = ((clientX - rect.left) / rect.width) * W1;
      const rawT = ((svgX - L1) / iw1) * tMax;
      setScrubberT(Number(Math.max(0, Math.min(tMax, rawT)).toFixed(2)));
    },
    [tMax, iw1]
  );

  // Curve paths for Plot 1
  const zeroPath1 = useMemo(() => {
    const endT = Math.min(tMax, tZeroDone);
    const pts = [
      { x: x1(0), y: y1(r0) },
      { x: x1(endT), y: y1(concZero(endT)) },
    ];
    if (tZeroDone < tMax) {
      pts.push({ x: x1(tMax), y: y1(0) });
    }
    return buildPolyline(pts);
  }, [r0, kVal, tMax, tZeroDone, yMax1]);

  const firstPath1 = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = [];
    const N = 80;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * tMax;
      pts.push({ x: x1(t), y: y1(concFirst(t)) });
    }
    return buildPolyline(pts);
  }, [r0, kVal, tMax, yMax1]);

  // Tangent line segment around clampedT on Plot 1
  const tangentSeg = useMemo(() => {
    const slope = -activeRateAtT; // d[R]/dt
    const dtSpan = tMax * 0.16;
    const tA = Math.max(0, clampedT - dtSpan);
    const tB = Math.min(tMax, clampedT + dtSpan);
    const cA = activeConcAtT + slope * (tA - clampedT);
    const cB = activeConcAtT + slope * (tB - clampedT);
    return {
      xA: x1(tA),
      yA: y1(Math.max(0, Math.min(yMax1, cA))),
      xB: x1(tB),
      yB: y1(Math.max(0, Math.min(yMax1, cB))),
    };
  }, [clampedT, activeConcAtT, activeRateAtT, tMax, yMax1]);

  // SVG 2 dimensions (Diagnostic Plot)
  const W2 = 440;
  const H2 = 270;
  const L2 = 58;
  const R2 = 22;
  const T2 = 22;
  const B2 = 40;
  const iw2 = W2 - L2 - R2;
  const ih2 = H2 - T2 - B2;

  // SVG 3 dimensions (t₁/₂ vs [R]₀ OR Rate vs [R])
  const W3 = 440;
  const H3 = 260;
  const L3 = 58;
  const R3 = 22;
  const T3 = 22;
  const B3 = 40;
  const iw3 = W3 - L3 - R3;
  const ih3 = H3 - T3 - B3;

  const tTicks = useMemo(() => {
    const step = tMax <= 8 ? 2 : tMax <= 16 ? 4 : tMax <= 28 ? 5 : 8;
    const out: number[] = [];
    for (let t = 0; t <= tMax; t += step) out.push(t);
    return out;
  }, [tMax]);

  const y1Ticks = useMemo(() => {
    const out: number[] = [];
    const steps = 4;
    for (let i = 0; i <= steps; i++) out.push((yMax1 * i) / steps);
    return out;
  }, [yMax1]);

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-full p-1 bg-[#EFECE6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
            {(
              [
                { id: 'zero', label: 'Zero Order (n = 0)' },
                { id: 'first', label: 'First Order (n = 1)' },
                { id: 'compare', label: 'Compare Both Overlay' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOrderMode(opt.id)}
                className={`px-3.5 py-1.5 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  orderMode === opt.id
                    ? opt.id === 'zero'
                      ? 'bg-[#D97706] text-white dark:bg-amber-400 dark:text-[#121316]'
                      : opt.id === 'first'
                        ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                        : 'bg-[#047857] text-white dark:bg-emerald-400 dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAvgWindow((v) => !v)}
            className={`px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              showAvgWindow
                ? 'bg-[#F5F3FF] dark:bg-[#241938] border-[#C4B5FD] dark:border-[#5B3E8E] text-[#6D28D9] dark:text-violet-300'
                : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
            }`}
          >
            Average Rate Secant (t₁ → t₂): {showAvgWindow ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Sliders Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-stone-700 dark:text-stone-200">Initial [R]₀</span>
              <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                {r0.toFixed(2)} mol L⁻¹
              </span>
            </div>
            <input
              type="range"
              min={0.2}
              max={2.0}
              step={0.05}
              value={r0}
              onChange={(e) => setR0(Number(e.target.value))}
              aria-label="Initial concentration R zero in mol per litre"
              className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-stone-700 dark:text-stone-200">Rate Constant k</span>
              <span className="font-bold text-[#B45309] dark:text-amber-300 tabular-nums">
                {kVal.toFixed(2)}{' '}
                {orderMode === 'zero'
                  ? 'mol L⁻¹ s⁻¹'
                  : orderMode === 'first'
                    ? 's⁻¹'
                    : '(numeric k)'}
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.5}
              step={0.01}
              value={kVal}
              onChange={(e) => setKVal(Number(e.target.value))}
              aria-label="Rate constant k"
              className="w-full accent-[#D97706] dark:accent-amber-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-stone-700 dark:text-stone-200">
                Time Scrubber t
              </span>
              <span className="font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                t = {clampedT.toFixed(2)} s · Rate = {activeRateAtT.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={tMax}
              step={0.05}
              value={clampedT}
              onChange={(e) => setScrubberT(Number(e.target.value))}
              aria-label="Time scrubber t in seconds"
              className="w-full accent-[#047857] dark:accent-emerald-400"
            />
          </div>
        </div>

        {/* Optional Two-Point Average Rate Window Sliders */}
        {showAvgWindow && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono items-center">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[#6D28D9] dark:text-violet-300 font-semibold">Window Start t₁</span>
                <span className="tabular-nums font-bold">{clampedT1.toFixed(1)} s</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(0.4, clampedT2 - 0.2)}
                step={0.1}
                value={clampedT1}
                onChange={(e) => setAvgT1(Number(e.target.value))}
                aria-label="Average rate start time t1"
                className="w-full accent-[#6D28D9] dark:accent-violet-400"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[#6D28D9] dark:text-violet-300 font-semibold">Window End t₂</span>
                <span className="tabular-nums font-bold">{clampedT2.toFixed(1)} s</span>
              </div>
              <input
                type="range"
                min={Math.min(tMax, clampedT1 + 0.2)}
                max={tMax}
                step={0.1}
                value={clampedT2}
                onChange={(e) => setAvgT2(Number(e.target.value))}
                aria-label="Average rate end time t2"
                className="w-full accent-[#6D28D9] dark:accent-violet-400"
              />
            </div>
            <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] px-3.5 py-2 text-[#5B21B6] dark:text-violet-200">
              <div className="text-[10px] uppercase tracking-wider opacity-80">
                Average Rate (−Δ[R]/Δt)
              </div>
              <div className="text-sm font-bold tabular-nums">
                {avgRateWindow.rate.toFixed(3)} mol L⁻¹ s⁻¹
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2×2 Synchronized NCERT Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Plot 1: [R] vs. t with tangent & secant calipers */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-bold">
                Plot 1 · Drag on Graph · <span className="normal-case">[R] vs. t</span>
              </div>
              <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Concentration Decay &amp; Instantaneous Tangent
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[10.5px] font-mono font-semibold text-stone-700 dark:text-stone-300 tabular-nums">
              −d[R]/dt = {activeRateAtT.toFixed(3)}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            <svg
              ref={mainSvgRef}
              viewBox={`0 0 ${W1} ${H1}`}
              className="w-full h-auto block select-none cursor-ew-resize touch-none"
              role="img"
              aria-label="Concentration versus time plot with interactive instantaneous tangent caliper"
              onPointerDown={(e) => {
                isDraggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateTFromPointer(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDraggingRef.current) updateTFromPointer(e.clientX);
              }}
              onPointerUp={() => {
                isDraggingRef.current = false;
              }}
            >
              {/* Grid */}
              {tTicks.map((t) => (
                <g key={`xt-${t}`}>
                  <line x1={x1(t)} y1={T1} x2={x1(t)} y2={H1 - B1} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={x1(t)} y={H1 - B1 + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    {t}
                  </text>
                </g>
              ))}
              {y1Ticks.map((v, i) => (
                <g key={`yt-${i}`}>
                  <line x1={L1} y1={y1(v)} x2={W1 - R1} y2={y1(v)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={L1 - 7} y={y1(v) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    {v.toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1={L1} y1={T1} x2={L1} y2={H1 - B1} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <line x1={L1} y1={H1 - B1} x2={W1 - R1} y2={H1 - B1} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x={L1 + iw1 / 2} y={H1 - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                Time t (s)
              </text>
              <text
                x="15"
                y={T1 + ih1 / 2}
                textAnchor="middle"
                transform={`rotate(-90, 15, ${T1 + ih1 / 2})`}
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
              >
                [R] (mol L⁻¹)
              </text>

              {/* Half-life guide markers */}
              {(orderMode === 'zero' || orderMode === 'compare') && tZeroHalf <= tMax && (
                <g>
                  <line x1={x1(tZeroHalf)} y1={y1(r0 / 2)} x2={x1(tZeroHalf)} y2={H1 - B1} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.8" />
                  <text x={x1(tZeroHalf)} y={H1 - B1 - 5} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8px] font-bold">
                    t₁/₂={tZeroHalf.toFixed(1)}s
                  </text>
                </g>
              )}
              {(orderMode === 'first' || orderMode === 'compare') && tFirstHalf <= tMax && (
                <g>
                  <line x1={x1(tFirstHalf)} y1={y1(r0 / 2)} x2={x1(tFirstHalf)} y2={H1 - B1} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.8" />
                  <text x={x1(tFirstHalf)} y={T1 + 12} textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8px] font-bold">
                    t₁/₂={tFirstHalf.toFixed(1)}s
                  </text>
                </g>
              )}
              {(orderMode === 'zero' || orderMode === 'compare') && tZeroDone <= tMax && (
                <g>
                  <circle cx={x1(tZeroDone)} cy={y1(0)} r="3.5" className="fill-[#D97706] dark:fill-amber-400" />
                  <text x={Math.min(W1 - R1 - 2, x1(tZeroDone))} y={H1 - B1 - 16} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8px] font-bold">
                    t₁₀₀%={tZeroDone.toFixed(1)}s
                  </text>
                </g>
              )}

              {/* Curves */}
              {(orderMode === 'zero' || orderMode === 'compare') && (
                <path d={zeroPath1} fill="none" className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2.8" strokeLinecap="round" />
              )}
              {(orderMode === 'first' || orderMode === 'compare') && (
                <path d={firstPath1} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" strokeLinecap="round" />
              )}

              {/* Optional Average Rate Secant Chord */}
              {showAvgWindow && (
                <g>
                  <line
                    x1={x1(clampedT1)}
                    y1={y1(avgRateWindow.c1)}
                    x2={x1(clampedT2)}
                    y2={y1(avgRateWindow.c2)}
                    className="stroke-[#6D28D9] dark:stroke-violet-400"
                    strokeWidth="2.2"
                    strokeDasharray="5 3"
                  />
                  <circle cx={x1(clampedT1)} cy={y1(avgRateWindow.c1)} r="4" className="fill-[#6D28D9] dark:fill-violet-400" />
                  <circle cx={x1(clampedT2)} cy={y1(avgRateWindow.c2)} r="4" className="fill-[#6D28D9] dark:fill-violet-400" />
                </g>
              )}

              {/* Live Hairline & Tangent Line */}
              <line x1={x1(clampedT)} y1={T1} x2={x1(clampedT)} y2={H1 - B1} className="stroke-[#047857]/45 dark:stroke-emerald-400/45" strokeWidth="1.2" strokeDasharray="3 3" />
              <line
                x1={tangentSeg.xA}
                y1={tangentSeg.yA}
                x2={tangentSeg.xB}
                y2={tangentSeg.yB}
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="2.2"
              />
              <circle cx={x1(clampedT)} cy={y1(activeConcAtT)} r="7" fill="#047857" fillOpacity="0.22" />
              <circle
                cx={x1(clampedT)}
                cy={y1(activeConcAtT)}
                r="4.2"
                className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-600 dark:text-stone-400">
            <span>
              At t = {clampedT.toFixed(2)} s: [R] = <strong className="text-[#1A1918] dark:text-[#F5F3EF]">{activeConcAtT.toFixed(3)} mol L⁻¹</strong>
            </span>
            {orderMode === 'compare' && (
              <span className="flex items-center gap-3">
                <span className="text-[#D97706] dark:text-amber-400 font-bold">● Zero Order</span>
                <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-bold">● First Order</span>
              </span>
            )}
          </div>
        </article>

        {/* Plot 2: Linearized Diagnostic Plot */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
                Plot 2 · Linear Diagnostic
              </div>
              <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                {orderMode === 'zero'
                  ? 'Rate vs. [R] (Zero-Order Test)'
                  : firstPlotForm === 'ln'
                    ? 'ln[R] vs. t (Slope = −k)'
                    : 'log₁₀([R]₀/[R]) vs. t (Slope = +k / 2.303)'}
              </h2>
            </div>

            {orderMode !== 'zero' && (
              <div className="inline-flex rounded-full p-0.5 bg-[#EFECE6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-[10.5px]">
                <button
                  type="button"
                  onClick={() => setFirstPlotForm('ln')}
                  className={`px-2.5 py-1 rounded-full font-semibold cursor-pointer ${
                    firstPlotForm === 'ln'
                      ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  ln[R]
                </button>
                <button
                  type="button"
                  onClick={() => setFirstPlotForm('log')}
                  className={`px-2.5 py-1 rounded-full font-semibold cursor-pointer ${
                    firstPlotForm === 'log'
                      ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  log₁₀([R]₀/[R])
                </button>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            {orderMode === 'zero' ? (
              (() => {
                const maxR = Math.max(0.5, r0 * 1.15);
                const maxRate = Math.max(0.6, kVal * 1.7);
                const xOf = (c: number) => L2 + (c / maxR) * iw2;
                const yOf = (rt: number) => T2 + ih2 - (rt / maxRate) * ih2;
                return (
                  <svg viewBox={`0 0 ${W2} ${H2}`} className="w-full h-auto block select-none" role="img" aria-label="Zero order Rate versus concentration horizontal line plot">
                    {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                      <g key={f}>
                        <line x1={xOf(maxR * f)} y1={T2} x2={xOf(maxR * f)} y2={H2 - B2} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={xOf(maxR * f)} y={H2 - B2 + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {(maxR * f).toFixed(2)}
                        </text>
                        <line x1={L2} y1={yOf(maxRate * f)} x2={W2 - R2} y2={yOf(maxRate * f)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={L2 - 7} y={yOf(maxRate * f) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {(maxRate * f).toFixed(2)}
                        </text>
                      </g>
                    ))}
                    <line x1={L2} y1={T2} x2={L2} y2={H2 - B2} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <line x1={L2} y1={H2 - B2} x2={W2 - R2} y2={H2 - B2} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <text x={L2 + iw2 / 2} y={H2 - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Concentration [R] (mol L⁻¹)
                    </text>
                    <text x="15" y={T2 + ih2 / 2} textAnchor="middle" transform={`rotate(-90, 15, ${T2 + ih2 / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Rate (mol L⁻¹ s⁻¹)
                    </text>
                    <line x1={xOf(0)} y1={yOf(kVal)} x2={xOf(maxR)} y2={yOf(kVal)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="3" />
                    <circle cx={xOf(activeConcAtT)} cy={yOf(kVal)} r="4.5" className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.5" />
                    <text x={W2 - R2 - 6} y={yOf(kVal) - 8} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[10px] font-bold">
                      Rate = k = {kVal.toFixed(2)} (Slope = 0)
                    </text>
                  </svg>
                );
              })()
            ) : (
              (() => {
                const isLn = firstPlotForm === 'ln';
                const yStart = isLn ? Math.log(r0) : 0;
                const yEnd = isLn ? Math.log(r0) - kVal * tMax : (kVal / 2.303) * tMax;
                const yMin = isLn ? Math.min(yEnd - 0.35, -0.5) : 0;
                const yMax = isLn ? Math.max(yStart + 0.35, 0.5) : Math.max(yEnd * 1.15, 0.5);
                const xOf = (t: number) => L2 + (t / tMax) * iw2;
                const yOf = (val: number) => T2 + ih2 - ((val - yMin) / (yMax - yMin)) * ih2;

                // Drawn Slope Triangle between t = 20% and t = 65% of tMax
                const ta = tMax * 0.2;
                const tb = tMax * 0.65;
                const ya = isLn ? Math.log(r0) - kVal * ta : (kVal / 2.303) * ta;
                const yb = isLn ? Math.log(r0) - kVal * tb : (kVal / 2.303) * tb;
                const slopeText = isLn
                  ? `Slope = −k = −${kVal.toFixed(2)} s⁻¹`
                  : `Slope = k/2.303 = +${(kVal / 2.303).toFixed(3)} s⁻¹`;

                return (
                  <svg viewBox={`0 0 ${W2} ${H2}`} className="w-full h-auto block select-none" role="img" aria-label="First order linearized diagnostic plot with slope triangle">
                    {tTicks.map((t) => (
                      <g key={`xt2-${t}`}>
                        <line x1={xOf(t)} y1={T2} x2={xOf(t)} y2={H2 - B2} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={xOf(t)} y={H2 - B2 + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {t}
                        </text>
                      </g>
                    ))}
                    {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                      const val = yMin + (yMax - yMin) * f;
                      return (
                        <g key={`yt2-${f}`}>
                          <line x1={L2} y1={yOf(val)} x2={W2 - R2} y2={yOf(val)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                          <text x={L2 - 7} y={yOf(val) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                            {fmtSigned(val, 2)}
                          </text>
                        </g>
                      );
                    })}
                    {/* Zero line for ln[R] */}
                    {isLn && yMin < 0 && yMax > 0 && (
                      <line x1={L2} y1={yOf(0)} x2={W2 - R2} y2={yOf(0)} className="stroke-stone-400/70 dark:stroke-stone-500/70" strokeWidth="1.1" strokeDasharray="3 3" />
                    )}
                    <line x1={L2} y1={T2} x2={L2} y2={H2 - B2} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <line x1={L2} y1={H2 - B2} x2={W2 - R2} y2={H2 - B2} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />

                    <text x={L2 + iw2 / 2} y={H2 - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Time t (s)
                    </text>
                    <text x="15" y={T2 + ih2 / 2} textAnchor="middle" transform={`rotate(-90, 15, ${T2 + ih2 / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      {isLn ? 'ln[R]' : 'log₁₀([R]₀ / [R])'}
                    </text>

                    {/* Drawn Rise / Run Slope Triangle */}
                    <path
                      d={`M ${xOf(ta).toFixed(1)} ${yOf(ya).toFixed(1)} L ${xOf(tb).toFixed(1)} ${yOf(ya).toFixed(1)} L ${xOf(tb).toFixed(1)} ${yOf(yb).toFixed(1)}`}
                      fill="none"
                      className="stroke-[#047857] dark:stroke-emerald-400"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                    <text
                      x={(xOf(ta) + xOf(tb)) / 2}
                      y={isLn ? yOf(ya) - 6 : yOf(ya) + 12}
                      textAnchor="middle"
                      className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.5px] font-bold"
                    >
                      Δt = {(tb - ta).toFixed(1)} s
                    </text>
                    <text
                      x={xOf(tb) + 5}
                      y={(yOf(ya) + yOf(yb)) / 2 + 3}
                      className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.5px] font-bold"
                    >
                      Δy = {fmtSigned(yb - ya, 2)}
                    </text>

                    {/* Main Straight Line */}
                    <line x1={xOf(0)} y1={yOf(yStart)} x2={xOf(tMax)} y2={yOf(yEnd)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />

                    {/* Current Scrubber Point */}
                    <circle
                      cx={xOf(clampedT)}
                      cy={yOf(isLn ? Math.log(r0) - kVal * clampedT : (kVal / 2.303) * clampedT)}
                      r="4.2"
                      className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]"
                      strokeWidth="1.5"
                    />

                    {/* Slope badge inside plot */}
                    <text x={L2 + 8} y={isLn ? H2 - B2 - 10 : T2 + 12} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold">
                      {slopeText}
                    </text>
                  </svg>
                );
              })()
            )}
          </div>
          <div className="text-[11px] font-mono text-stone-600 dark:text-stone-400">
            {orderMode === 'zero'
              ? 'Zero order: reaction rate is completely unaffected by changing [R].'
              : firstPlotForm === 'ln'
                ? `Intercept = ln[R]₀ = ${fmtSigned(Math.log(r0), 2)} · Straight line confirms n = 1.`
                : 'Passes directly through origin (0, 0) · Multiply slope by 2.303 to get k.'}
          </div>
        </article>

        {/* Plot 3: Half-Life t₁/₂ vs. [R]₀ (or Rate vs. [R] in Compare Mode) */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-2.5">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#B45309] dark:text-amber-300 font-bold">
              Plot 3 · {orderMode === 'compare' ? 'Rate Law Contrast' : 'Half-Life Diagnostic'}
            </div>
            <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {orderMode === 'compare'
                ? 'Rate vs. [R] (Zero vs. First Order)'
                : 'Half-Life t₁/₂ vs. Initial Concentration [R]₀'}
            </h2>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            {orderMode === 'compare' ? (
              (() => {
                const maxR = Math.max(2.0, r0 * 1.1);
                const maxRate = Math.max(kVal * maxR * 1.15, kVal * 1.6);
                const xOf = (c: number) => L3 + (c / maxR) * iw3;
                const yOf = (rt: number) => T3 + ih3 - (rt / maxRate) * ih3;
                return (
                  <svg viewBox={`0 0 ${W3} ${H3}`} className="w-full h-auto block select-none" role="img" aria-label="Rate versus concentration comparing zero and first order">
                    {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                      <g key={f}>
                        <line x1={xOf(maxR * f)} y1={T3} x2={xOf(maxR * f)} y2={H3 - B3} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={xOf(maxR * f)} y={H3 - B3 + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {(maxR * f).toFixed(1)}
                        </text>
                        <line x1={L3} y1={yOf(maxRate * f)} x2={W3 - R3} y2={yOf(maxRate * f)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={L3 - 7} y={yOf(maxRate * f) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {(maxRate * f).toFixed(2)}
                        </text>
                      </g>
                    ))}
                    <line x1={L3} y1={T3} x2={L3} y2={H3 - B3} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <line x1={L3} y1={H3 - B3} x2={W3 - R3} y2={H3 - B3} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <text x={L3 + iw3 / 2} y={H3 - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Concentration [R] (mol L⁻¹)
                    </text>
                    <text x="15" y={T3 + ih3 / 2} textAnchor="middle" transform={`rotate(-90, 15, ${T3 + ih3 / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Rate
                    </text>
                    <line x1={xOf(0)} y1={yOf(kVal)} x2={xOf(maxR)} y2={yOf(kVal)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2.8" />
                    <line x1={xOf(0)} y1={yOf(0)} x2={xOf(maxR)} y2={yOf(kVal * maxR)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                    <text x={W3 - R3 - 6} y={yOf(kVal) - 6} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9px] font-bold">
                      Zero: Rate = k
                    </text>
                    <text x={W3 - R3 - 6} y={yOf(kVal * maxR) + 12} textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9px] font-bold">
                      First: Rate = k[R]
                    </text>
                  </svg>
                );
              })()
            ) : (
              (() => {
                const maxR0 = 2.0;
                const maxT0Half = maxR0 / (2 * kVal);
                const maxHalfY = Math.max(maxT0Half, tFirstHalf * 1.45, 4);
                const xOf = (c: number) => L3 + (c / maxR0) * iw3;
                const yOf = (h: number) => T3 + ih3 - (h / maxHalfY) * ih3;
                return (
                  <svg viewBox={`0 0 ${W3} ${H3}`} className="w-full h-auto block select-none" role="img" aria-label="Half-life versus initial concentration contrasting zero and first order">
                    {[0, 0.5, 1.0, 1.5, 2.0].map((c) => (
                      <g key={c}>
                        <line x1={xOf(c)} y1={T3} x2={xOf(c)} y2={H3 - B3} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                        <text x={xOf(c)} y={H3 - B3 + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                          {c.toFixed(1)}
                        </text>
                      </g>
                    ))}
                    {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                      const v = maxHalfY * f;
                      return (
                        <g key={f}>
                          <line x1={L3} y1={yOf(v)} x2={W3 - R3} y2={yOf(v)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                          <text x={L3 - 7} y={yOf(v) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                            {v.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={L3} y1={T3} x2={L3} y2={H3 - B3} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <line x1={L3} y1={H3 - B3} x2={W3 - R3} y2={H3 - B3} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
                    <text x={L3 + iw3 / 2} y={H3 - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Initial Concentration [R]₀ (mol L⁻¹)
                    </text>
                    <text x="15" y={T3 + ih3 / 2} textAnchor="middle" transform={`rotate(-90, 15, ${T3 + ih3 / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                      Half-Life t₁/₂ (s)
                    </text>

                    {/* Always show faint ghost of the other order for instant contrast */}
                    <line
                      x1={xOf(0)}
                      y1={yOf(0)}
                      x2={xOf(maxR0)}
                      y2={yOf(maxT0Half)}
                      className="stroke-[#D97706] dark:stroke-amber-400"
                      strokeWidth={orderMode === 'zero' ? 3 : 1.7}
                      strokeDasharray={orderMode === 'zero' ? undefined : '4 4'}
                      opacity={orderMode === 'zero' ? 1 : 0.65}
                    />
                    <line
                      x1={xOf(0)}
                      y1={yOf(tFirstHalf)}
                      x2={xOf(maxR0)}
                      y2={yOf(tFirstHalf)}
                      className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                      strokeWidth={orderMode === 'first' ? 3 : 1.7}
                      strokeDasharray={orderMode === 'first' ? undefined : '4 4'}
                      opacity={orderMode === 'first' ? 1 : 0.65}
                    />

                    {/* Active [R]₀ dot */}
                    <circle
                      cx={xOf(r0)}
                      cy={yOf(orderMode === 'zero' ? tZeroHalf : tFirstHalf)}
                      r="5"
                      className={
                        orderMode === 'zero'
                          ? 'fill-[#D97706] dark:fill-amber-400 stroke-white dark:stroke-[#121316]'
                          : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]'
                      }
                      strokeWidth="1.6"
                    />
                    <text x={W3 - R3 - 6} y={yOf(maxT0Half) + 12} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.8px] font-bold">
                      Zero: t₁/₂ = [R]₀ / 2k
                    </text>
                    <text x={L3 + 8} y={Math.max(T3 + 12, yOf(tFirstHalf) - 7)} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.8px] font-bold">
                      First: t₁/₂ = 0.693 / k (const.)
                    </text>
                  </svg>
                );
              })()
            )}
          </div>
          <div className="text-[11px] font-mono text-stone-600 dark:text-stone-400">
            {orderMode === 'compare'
              ? 'Zero order is flat at k; First order rises linearly through (0, 0) with slope k.'
              : 'Current [R]₀ dot highlights how doubling [R]₀ doubles zero-order t₁/₂ but leaves first-order t₁/₂ unchanged.'}
          </div>
        </article>

        {/* Plot 4: Live Summary Comparison Table */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-bold">
                Plot 4 · Live Summary Ledger
              </div>
              <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Integrated Equations, Slopes &amp; Units
              </h2>
            </div>

            <div className="rounded-2xl border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs">
                <thead className="bg-[#FAF8F6] dark:bg-[#121316] border-b border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Property</th>
                    <th className="px-3 py-2.5 font-bold text-[#B45309] dark:text-amber-300">Zero Order (n = 0)</th>
                    <th className="px-3 py-2.5 font-bold text-[#1D4ED8] dark:text-[#93C5FD]">First Order (n = 1)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B]">
                  <tr>
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">Integrated Form</td>
                    <td className="px-3 py-2.5 font-semibold">[R] = [R]₀ − kt</td>
                    <td className="px-3 py-2.5 font-semibold">ln[R] = ln[R]₀ − kt</td>
                  </tr>
                  <tr className="bg-[#FAF8F6]/60 dark:bg-[#121316]/60">
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">Diagnostic Slope</td>
                    <td className="px-3 py-2.5">−k (on [R] vs. t)</td>
                    <td className="px-3 py-2.5">
                      {firstPlotForm === 'ln' ? '−k (ln[R] vs. t)' : '+k / 2.303 (log₁₀)'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">y-Intercept</td>
                    <td className="px-3 py-2.5 tabular-nums">[R]₀ = {r0.toFixed(2)}</td>
                    <td className="px-3 py-2.5 tabular-nums">
                      {firstPlotForm === 'ln' ? `ln[R]₀ = ${fmtSigned(Math.log(r0), 2)}` : '0 (origin)'}
                    </td>
                  </tr>
                  <tr className="bg-[#FAF8F6]/60 dark:bg-[#121316]/60">
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">Half-Life t₁/₂</td>
                    <td className="px-3 py-2.5 font-bold tabular-nums text-[#B45309] dark:text-amber-300">
                      {tZeroHalf.toFixed(2)} s ([R]₀/2k)
                    </td>
                    <td className="px-3 py-2.5 font-bold tabular-nums text-[#1D4ED8] dark:text-[#93C5FD]">
                      {tFirstHalf.toFixed(2)} s (0.693/k)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">Completion Time</td>
                    <td className="px-3 py-2.5 tabular-nums">t₁₀₀% = {tZeroDone.toFixed(2)} s</td>
                    <td className="px-3 py-2.5">∞ (asymptotic)</td>
                  </tr>
                  <tr className="bg-[#FAF8F6]/60 dark:bg-[#121316]/60">
                    <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">SI Unit of k</td>
                    <td className="px-3 py-2.5 font-semibold">mol L⁻¹ s⁻¹</td>
                    <td className="px-3 py-2.5 font-semibold">s⁻¹</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-3.5 text-xs text-stone-700 dark:text-stone-200 leading-relaxed">
            <strong>NCERT Quick Check:</strong> For a first-order reaction, time for 99.9% completion is always{' '}
            <span className="font-mono font-semibold">≈ 10 × t₁/₂</span>, regardless of [R]₀ or k.
          </div>
        </article>
      </div>
    </div>
  );
};

// =========================================================================
// VIEW B — ARRHENIUS PLOT (ln k or log₁₀ k vs. 1/T) WITH DRAGGABLE CALIPERS
// =========================================================================
const ArrheniusStudio: React.FC = () => {
  const [axisForm, setAxisForm] = useState<ArrheniusForm>('ln');
  const [eaKj, setEaKj] = useState<number>(50);
  const [lnA, setLnA] = useState<number>(20);
  const [t1K, setT1K] = useState<number>(300);
  const [t2K, setT2K] = useState<number>(400);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragWhichRef = useRef<'t1' | 't2' | null>(null);

  const W = 740;
  const H = 330;
  const L = 66;
  const R = 30;
  const T = 26;
  const B = 48;
  const iw = W - L - R;
  const ih = H - T - B;

  // Horizontal axis: 1/T in ×10⁻³ K⁻¹ spanning T = 280 K (3.571) to T = 500 K (2.000)
  const invMin = 2.0; // ×10⁻³ K⁻¹ (500 K)
  const invMax = 3.6; // ×10⁻³ K⁻¹ (277.8 K)

  const evalY = useCallback(
    (tempK: number) => {
      const lnk = lnA - (eaKj * 1000) / (R_J * tempK);
      return axisForm === 'ln' ? lnk : lnk / Math.LN10;
    },
    [axisForm, eaKj, lnA]
  );

  const yTopVal = evalY(500);
  const yBotVal = evalY(280);
  const pad = Math.max(0.8, (yTopVal - yBotVal) * 0.14);
  const yMin = Math.floor((yBotVal - pad) * 2) / 2;
  const yMax = Math.ceil((yTopVal + pad) * 2) / 2;

  const xOfInv = (invMilli: number) => L + ((invMilli - invMin) / (invMax - invMin)) * iw;
  const yOf = (val: number) => T + ih - ((val - yMin) / (yMax - yMin)) * ih;

  const inv1 = 1000 / t1K;
  const inv2 = 1000 / t2K;
  const y1 = evalY(t1K);
  const y2 = evalY(t2K);

  // Order calipers left-to-right (higher T = smaller 1/T on left)
  const lowT = Math.min(t1K, t2K);
  const highT = Math.max(t1K, t2K);
  const invLeft = 1000 / highT;
  const invRight = 1000 / lowT;
  const yLeft = evalY(highT);
  const yRight = evalY(lowT);

  const deltaY = yRight - yLeft; // negative
  const deltaInvK = (invRight - invLeft) * 1e-3; // K⁻¹ (positive)
  const slopeK = Math.abs(deltaInvK) > 1e-9 ? deltaY / deltaInvK : 0;
  const recoveredEaKj =
    axisForm === 'ln' ? (-R_J * slopeK) / 1000 : (-2.302585 * R_J * slopeK) / 1000;
  const kRatio = Math.exp(((eaKj * 1000) / R_J) * (1 / lowT - 1 / highT));

  const updateCaliper = useCallback((clientX: number) => {
    const which = dragWhichRef.current;
    const svg = svgRef.current;
    if (!which || !svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * W;
    const invMilli = Math.max(2.0, Math.min(3.57, invMin + ((svgX - L) / iw) * (invMax - invMin)));
    const tempK = Math.round(Math.max(280, Math.min(500, 1000 / invMilli)));
    if (which === 't1') setT1K(tempK);
    else setT2K(tempK);
  }, [iw]);

  const xTicks = [2.0, 2.4, 2.8, 3.2, 3.6];
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => yMin + (yMax - yMin) * f);

  return (
    <div className="space-y-5">
      {/* Controls Card */}
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full p-1 bg-[#EFECE6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
            <button
              type="button"
              onClick={() => setAxisForm('ln')}
              className={`px-3.5 py-1.5 rounded-full font-semibold cursor-pointer ${
                axisForm === 'ln'
                  ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              ln k vs. 1/T (NCERT Fig. 3.8)
            </button>
            <button
              type="button"
              onClick={() => setAxisForm('log')}
              className={`px-3.5 py-1.5 rounded-full font-semibold cursor-pointer ${
                axisForm === 'log'
                  ? 'bg-[#D97706] text-white dark:bg-amber-400 dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              log₁₀ k vs. 1/T
            </button>
          </div>

          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Drag either caliper dot (T₁, T₂) directly on the line
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="font-semibold text-stone-700 dark:text-stone-200">Activation Energy Eₐ</span>
              <span className="font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">{eaKj} kJ mol⁻¹</span>
            </div>
            <input
              type="range"
              min={20}
              max={120}
              step={1}
              value={eaKj}
              onChange={(e) => setEaKj(Number(e.target.value))}
              aria-label="Activation energy in kJ per mol"
              className="w-full accent-[#DC2626] dark:accent-rose-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="font-semibold text-stone-700 dark:text-stone-200">Pre-exponential ln A</span>
              <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">{lnA}</span>
            </div>
            <input
              type="range"
              min={10}
              max={30}
              step={1}
              value={lnA}
              onChange={(e) => setLnA(Number(e.target.value))}
              aria-label="Natural log of Arrhenius factor A"
              className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="font-semibold text-[#047857] dark:text-emerald-400">Caliper T₁</span>
              <span className="font-bold tabular-nums">{t1K} K</span>
            </div>
            <input
              type="range"
              min={280}
              max={500}
              step={2}
              value={t1K}
              onChange={(e) => setT1K(Number(e.target.value))}
              aria-label="Temperature caliper T1 in Kelvin"
              className="w-full accent-[#047857] dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="font-semibold text-[#6D28D9] dark:text-violet-300">Caliper T₂</span>
              <span className="font-bold tabular-nums">{t2K} K</span>
            </div>
            <input
              type="range"
              min={280}
              max={500}
              step={2}
              value={t2K}
              onChange={(e) => setT2K(Number(e.target.value))}
              aria-label="Temperature caliper T2 in Kelvin"
              className="w-full accent-[#6D28D9] dark:accent-violet-400"
            />
          </div>
        </div>
      </div>

      {/* Main Arrhenius SVG + Live Recovery Readouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <article className="lg:col-span-8 rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
                Arrhenius Equation ·{' '}
                <span className="normal-case">
                  {axisForm === 'ln' ? 'ln k = ln A − Eₐ / RT' : 'log₁₀ k = log₁₀ A − Eₐ / 2.303RT'}
                </span>
              </div>
              <h2 className="text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                {axisForm === 'ln' ? 'ln k vs. 1/T' : 'log₁₀ k vs. 1/T'} with Interactive Slope Triangle
              </h2>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto block select-none touch-none"
              role="img"
              aria-label="Arrhenius plot with two draggable temperature calipers and slope triangle"
              onPointerMove={(e) => {
                if (dragWhichRef.current) updateCaliper(e.clientX);
              }}
              onPointerUp={() => {
                dragWhichRef.current = null;
              }}
            >
              {/* Grid */}
              {xTicks.map((t) => (
                <g key={t}>
                  <line x1={xOfInv(t)} y1={T} x2={xOfInv(t)} y2={H - B} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={xOfInv(t)} y={H - B + 16} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]">
                    {t.toFixed(1)}
                  </text>
                  <text x={xOfInv(t)} y={H - B + 28} textAnchor="middle" className="fill-stone-400 dark:fill-stone-500 font-mono text-[8.5px]">
                    ({Math.round(1000 / t)} K)
                  </text>
                </g>
              ))}
              {yTicks.map((v, i) => (
                <g key={i}>
                  <line x1={L} y1={yOf(v)} x2={W - R} y2={yOf(v)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={L - 8} y={yOf(v) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]">
                    {fmtSigned(v, 1)}
                  </text>
                </g>
              ))}

              <line x1={L} y1={T} x2={L} y2={H - B} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <line x1={L} y1={H - B} x2={W - R} y2={H - B} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />

              <text x={L + iw / 2} y={H - 6} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
                1 / T (×10⁻³ K⁻¹)
              </text>
              <text x="18" y={T + ih / 2} textAnchor="middle" transform={`rotate(-90, 18, ${T + ih / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
                {axisForm === 'ln' ? 'ln k' : 'log₁₀ k'}
              </text>

              {/* Dashed Right-Angled Rise/Run Slope Triangle */}
              {Math.abs(t1K - t2K) >= 2 && (
                <g>
                  <path
                    d={`M ${xOfInv(invLeft).toFixed(1)} ${yOf(yLeft).toFixed(1)} L ${xOfInv(invRight).toFixed(1)} ${yOf(yLeft).toFixed(1)} L ${xOfInv(invRight).toFixed(1)} ${yOf(yRight).toFixed(1)}`}
                    fill="none"
                    className="stroke-[#047857] dark:stroke-emerald-400"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={(xOfInv(invLeft) + xOfInv(invRight)) / 2}
                    y={yOf(yLeft) - 8}
                    textAnchor="middle"
                    className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold"
                  >
                    Δ(1/T) = {(invRight - invLeft).toFixed(2)}×10⁻³ K⁻¹
                  </text>
                  <text
                    x={Math.min(W - R - 4, xOfInv(invRight) + 8)}
                    y={(yOf(yLeft) + yOf(yRight)) / 2 + 3}
                    textAnchor={xOfInv(invRight) > W - 110 ? 'end' : 'start'}
                    className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold"
                  >
                    Δy = {fmtSigned(deltaY, 2)}
                  </text>
                </g>
              )}

              {/* Arrhenius Line */}
              <line
                x1={xOfInv(2.0)}
                y1={yOf(evalY(500))}
                x2={xOfInv(1000 / 280)}
                y2={yOf(evalY(280))}
                className={axisForm === 'ln' ? 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]' : 'stroke-[#D97706] dark:stroke-amber-400'}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Draggable Caliper T₁ */}
              <g
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  dragWhichRef.current = 't1';
                  (e.currentTarget.ownerSVGElement as SVGSVGElement)?.setPointerCapture(e.pointerId);
                }}
              >
                <circle cx={xOfInv(inv1)} cy={yOf(y1)} r="12" fill="#047857" fillOpacity="0.18" />
                <circle cx={xOfInv(inv1)} cy={yOf(y1)} r="6" className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]" strokeWidth="2" />
                <text x={xOfInv(inv1)} y={yOf(y1) + 20} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[10px] font-bold">
                  T₁={t1K}K
                </text>
              </g>

              {/* Draggable Caliper T₂ */}
              <g
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  dragWhichRef.current = 't2';
                  (e.currentTarget.ownerSVGElement as SVGSVGElement)?.setPointerCapture(e.pointerId);
                }}
              >
                <circle cx={xOfInv(inv2)} cy={yOf(y2)} r="12" fill="#6D28D9" fillOpacity="0.18" />
                <circle cx={xOfInv(inv2)} cy={yOf(y2)} r="6" className="fill-[#6D28D9] dark:fill-violet-400 stroke-white dark:stroke-[#121316]" strokeWidth="2" />
                <text x={xOfInv(inv2)} y={yOf(y2) - 14} textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-300 font-mono text-[10px] font-bold">
                  T₂={t2K}K
                </text>
              </g>
            </svg>
          </div>
        </article>

        {/* Right Live Calculation Card */}
        <aside className="lg:col-span-4 rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 flex flex-col justify-between gap-4 font-mono">
          <div className="space-y-3">
            <div className="text-[10.5px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
              Live Caliper Recovery
            </div>

            <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-stone-500">Slope = Δy / Δ(1/T)</div>
              <div className="text-xl font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                {fmtSigned(slopeK, 0)} K
              </div>
              <div className="text-[10.5px] text-stone-500 dark:text-stone-400">
                {axisForm === 'ln' ? 'Theoretical: −Eₐ / R' : 'Theoretical: −Eₐ / (2.303R)'}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FEF2F2] dark:bg-[#2A1418] border border-[#FECACA] dark:border-[#5D2930] p-3.5 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#B91C1C] dark:text-rose-300">
                Recovered Eₐ ({axisForm === 'ln' ? '−R × Slope' : '−2.303R × Slope'})
              </div>
              <div className="text-xl font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">
                {Math.abs(t1K - t2K) >= 2 ? `${recoveredEaKj.toFixed(1)} kJ mol⁻¹` : 'Separate T₁ & T₂'}
              </div>
              <div className="text-[10.5px] text-[#991B1B] dark:text-rose-200/80">
                Matches slider setting: {eaKj.toFixed(1)} kJ mol⁻¹
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] p-3.5 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#6D28D9] dark:text-violet-300">
                Rate Constant Ratio (k₂ / k₁)
              </div>
              <div className="text-xl font-bold text-[#6D28D9] dark:text-violet-300 tabular-nums">
                {kRatio >= 1000 ? `${kRatio.toExponential(2)}×` : `${kRatio.toFixed(2)}×`}
              </div>
              <div className="text-[10.5px] text-[#5B21B6] dark:text-violet-200/80">
                From {lowT} K → {highT} K
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-3.5 text-xs font-sans text-stone-700 dark:text-stone-200 leading-relaxed">
            <strong>Notice the horizontal axis:</strong> Higher temperature sits on the <em>left</em> because 1/T gets smaller as T rises!
          </div>
        </aside>
      </div>
    </div>
  );
};

// =========================================================================
// VIEW C — CATALYST ENERGY PROFILE & MAXWELL–BOLTZMANN DISTRIBUTION
// =========================================================================
const CatalystMaxwellStudio: React.FC = () => {
  const [catalystOn, setCatalystOn] = useState<boolean>(false);
  const [thermal, setThermal] = useState<ReactionThermal>('exo');
  const [t2K, setT2K] = useState<number>(310);

  const T1_REF = 300;
  // Energy Profile values (kJ mol⁻¹)
  const eReact = thermal === 'exo' ? 45 : 20;
  const eProd = thermal === 'exo' ? 15 : 50;
  const ePeakUncat = 110;
  const ePeakCat = 80;
  const activePeak = catalystOn ? ePeakCat : ePeakUncat;
  const eaForward = activePeak - eReact;
  const eaBackward = activePeak - eProd;
  const deltaH = eProd - eReact;

  // Maxwell–Boltzmann exact normalization (kJ mol⁻¹ scale)
  const E_MAX = 18;
  const EA_UNCAT = 10.5;
  const EA_CAT = 7.2;
  const activeEaThreshold = catalystOn ? EA_CAT : EA_UNCAT;

  const fracT1 = useMemo(() => mbTailFraction(activeEaThreshold, T1_REF), [activeEaThreshold]);
  const fracT2 = useMemo(() => mbTailFraction(activeEaThreshold, t2K), [activeEaThreshold, t2K]);
  const classicArrheniusFactor = useMemo(
    () => Math.exp(-(50 / R_KJ) * (1 / t2K - 1 / T1_REF)),
    [t2K]
  );

  // Left SVG: Reaction Coordinate Profile
  const WP = 440;
  const HP = 310;
  const LP = 52;
  const RP = 28;
  const TP = 22;
  const BP = 42;
  const iwP = WP - LP - RP;
  const ihP = HP - TP - BP;
  const eMinP = 0;
  const eMaxP = 128;
  const yP = (e: number) => TP + ihP - ((e - eMinP) / (eMaxP - eMinP)) * ihP;

  const makeBellPath = (peakE: number) => {
    const pts: Array<{ x: number; y: number }> = [];
    const N = 80;
    for (let i = 0; i <= N; i++) {
      const s = i / N;
      let e = eReact;
      if (s < 0.2) {
        e = eReact;
      } else if (s <= 0.8) {
        const u = (s - 0.2) / 0.6;
        const base = eReact + (eProd - eReact) * (3 * u * u - 2 * u * u * u);
        const hump = Math.pow(Math.sin(Math.PI * u), 1.85);
        const baseAtHalf = (eReact + eProd) / 2;
        e = base + (peakE - baseAtHalf) * hump;
      } else {
        e = eProd;
      }
      pts.push({ x: LP + s * iwP, y: yP(e) });
    }
    return buildPolyline(pts);
  };

  // Right SVG: Maxwell–Boltzmann Distribution
  const WM = 440;
  const HM = 310;
  const LM = 52;
  const RM = 20;
  const TM = 24;
  const BM = 42;
  const iwM = WM - LM - RM;
  const ihM = HM - TM - BM;
  const yMaxM = 0.22;
  const xM = (E: number) => LM + (E / E_MAX) * iwM;
  const yM = (f: number) => TM + ihM - (Math.min(yMaxM, f) / yMaxM) * ihM;

  const makeMbCurve = (tempK: number) => {
    const pts: Array<{ x: number; y: number }> = [];
    const N = 90;
    for (let i = 0; i <= N; i++) {
      const E = (i / N) * E_MAX;
      pts.push({ x: xM(E), y: yM(mbPdf(E, tempK)) });
    }
    return buildPolyline(pts);
  };

  const makeMbTailArea = (tempK: number, thresholdE: number) => {
    const pts: Array<{ x: number; y: number }> = [{ x: xM(thresholdE), y: yM(0) }];
    const N = 50;
    for (let i = 0; i <= N; i++) {
      const E = thresholdE + (i / N) * (E_MAX - thresholdE);
      pts.push({ x: xM(E), y: yM(mbPdf(E, tempK)) });
    }
    pts.push({ x: xM(E_MAX), y: yM(0) });
    return `${buildPolyline(pts)} Z`;
  };

  const mpT1 = 0.5 * R_KJ * T1_REF;
  const mpT2 = 0.5 * R_KJ * t2K;

  return (
    <div className="space-y-5">
      {/* Shared Controls */}
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCatalystOn((c) => !c)}
            className={`min-h-[40px] px-4 py-1.5 rounded-full border text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              catalystOn
                ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-400 dark:text-[#121316]'
                : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#047857]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Catalyst: {catalystOn ? 'ON (Lowers Eₐ)' : 'OFF'}</span>
          </button>

          <div className="inline-flex rounded-full p-1 bg-[#EFECE6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
            <button
              type="button"
              onClick={() => setThermal('exo')}
              className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                thermal === 'exo'
                  ? 'bg-[#D97706] text-white dark:bg-amber-400 dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Exothermic (ΔH &lt; 0)
            </button>
            <button
              type="button"
              onClick={() => setThermal('endo')}
              className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                thermal === 'endo'
                  ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Endothermic (ΔH &gt; 0)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 min-w-[230px] flex-1 max-w-sm">
          <span className="text-xs font-mono font-bold text-[#DC2626] dark:text-rose-400 whitespace-nowrap tabular-nums">
            T₂ = {t2K} K
          </span>
          <input
            type="range"
            min={300}
            max={380}
            step={2}
            value={t2K}
            onChange={(e) => setT2K(Number(e.target.value))}
            aria-label="Higher temperature T2 in Kelvin for Maxwell-Boltzmann distribution"
            className="w-full accent-[#DC2626] dark:accent-rose-400"
          />
          <span className="text-[11px] font-mono text-stone-500 whitespace-nowrap">(vs. 300 K)</span>
        </div>
      </div>

      {/* Side-by-Side SVGs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Energy Profile */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#B45309] dark:text-amber-300 font-bold">
              Reaction Coordinate · <span className="normal-case">Catalyst Effect</span>
            </div>
            <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              Potential Energy Profile ({thermal === 'exo' ? 'Exothermic' : 'Endothermic'})
            </h2>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            <svg viewBox={`0 0 ${WP} ${HP}`} className="w-full h-auto block select-none" role="img" aria-label="Reaction coordinate potential energy diagram showing activation energy and enthalpy change">
              {[0, 30, 60, 90, 120].map((e) => (
                <g key={e}>
                  <line x1={LP} y1={yP(e)} x2={WP - RP} y2={yP(e)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={LP - 7} y={yP(e) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    {e}
                  </text>
                </g>
              ))}
              <line x1={LP} y1={TP} x2={LP} y2={HP - BP} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <line x1={LP} y1={HP - BP} x2={WP - RP} y2={HP - BP} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <text x={LP + iwP / 2} y={HP - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                Reaction Coordinate →
              </text>
              <text x="15" y={TP + ihP / 2} textAnchor="middle" transform={`rotate(-90, 15, ${TP + ihP / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                Potential Energy (kJ mol⁻¹)
              </text>

              {/* Dashed Reference Lines for Reactants & Products */}
              <line x1={LP} y1={yP(eReact)} x2={WP - RP} y2={yP(eReact)} className="stroke-stone-400/60 dark:stroke-stone-500/60" strokeWidth="1.1" strokeDasharray="3 3" />
              <line x1={LP + iwP * 0.6} y1={yP(eProd)} x2={WP - RP} y2={yP(eProd)} className="stroke-stone-400/60 dark:stroke-stone-500/60" strokeWidth="1.1" strokeDasharray="3 3" />

              {/* Uncatalysed Solid Curve */}
              <path
                d={makeBellPath(ePeakUncat)}
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth={catalystOn ? 2.1 : 3}
                opacity={catalystOn ? 0.5 : 1}
              />

              {/* Catalysed Dashed Curve */}
              {catalystOn && (
                <path
                  d={makeBellPath(ePeakCat)}
                  fill="none"
                  className="stroke-[#047857] dark:stroke-emerald-400"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
              )}

              {/* Vertical Arrow: Eₐ(forward) */}
              <line
                x1={LP + iwP * 0.36}
                y1={yP(eReact)}
                x2={LP + iwP * 0.36}
                y2={yP(activePeak)}
                className={catalystOn ? 'stroke-[#047857] dark:stroke-emerald-400' : 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]'}
                strokeWidth="1.8"
              />
              <text
                x={LP + iwP * 0.34}
                y={(yP(eReact) + yP(activePeak)) / 2}
                textAnchor="end"
                className={catalystOn ? 'fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-bold' : 'fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9px] font-bold'}
              >
                Eₐ(f)={eaForward}
              </text>

              {/* Vertical Arrow: Eₐ(backward) */}
              <line
                x1={LP + iwP * 0.64}
                y1={yP(eProd)}
                x2={LP + iwP * 0.64}
                y2={yP(activePeak)}
                className="stroke-[#DC2626] dark:stroke-rose-400"
                strokeWidth="1.8"
              />
              <text
                x={LP + iwP * 0.66}
                y={(yP(eProd) + yP(activePeak)) / 2}
                className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[9px] font-bold"
              >
                Eₐ(b)={eaBackward}
              </text>

              {/* Vertical Arrow: ΔH */}
              <line
                x1={LP + iwP * 0.88}
                y1={yP(eReact)}
                x2={LP + iwP * 0.88}
                y2={yP(eProd)}
                className="stroke-[#D97706] dark:stroke-amber-400"
                strokeWidth="2.4"
              />
              <text
                x={LP + iwP * 0.86}
                y={(yP(eReact) + yP(eProd)) / 2 + 3}
                textAnchor="end"
                className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9.5px] font-bold"
              >
                ΔH={fmtSigned(deltaH, 0)}
              </text>

              <text x={LP + iwP * 0.1} y={yP(eReact) - 8} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold">
                Reactants
              </text>
              <text x={LP + iwP * 0.9} y={yP(eProd) + (thermal === 'exo' ? 14 : -8)} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold">
                Products
              </text>
              <text x={LP + iwP * 0.5} y={yP(ePeakUncat) - 7} textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.5px] font-bold">
                Activated Complex
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center text-xs">
            <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
              <div className="text-[9.5px] text-stone-500">Eₐ (Forward)</div>
              <div className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">{eaForward} kJ mol⁻¹</div>
            </div>
            <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
              <div className="text-[9.5px] text-stone-500">Eₐ (Backward)</div>
              <div className="font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">{eaBackward} kJ mol⁻¹</div>
            </div>
            <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#2B1F11] border border-[#FDE68A] dark:border-[#5D411E] p-2">
              <div className="text-[9.5px] text-[#92400E] dark:text-amber-200">ΔH (Locked!)</div>
              <div className="font-bold text-[#B45309] dark:text-amber-300 tabular-nums">{fmtSigned(deltaH, 0)} kJ mol⁻¹</div>
            </div>
          </div>
        </article>

        {/* Right: Area-Normalized Maxwell–Boltzmann Distribution */}
        <article className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#DC2626] dark:text-rose-400 font-bold">
                NCERT Fig. 3.7 · <span className="normal-case">Normalized Area = 1.00</span>
              </div>
              <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Maxwell–Boltzmann Energy Distribution
              </h2>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            <svg viewBox={`0 0 ${WM} ${HM}`} className="w-full h-auto block select-none" role="img" aria-label="Area-normalized Maxwell-Boltzmann kinetic energy distribution comparing 300 K and T2">
              {[0, 4, 8, 12, 16].map((E) => (
                <g key={E}>
                  <line x1={xM(E)} y1={TM} x2={xM(E)} y2={HM - BM} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={xM(E)} y={HM - BM + 15} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    {E}
                  </text>
                </g>
              ))}
              <line x1={LM} y1={TM} x2={LM} y2={HM - BM} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <line x1={LM} y1={HM - BM} x2={WM - RM} y2={HM - BM} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <text x={LM + iwM / 2} y={HM - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                Kinetic Energy E (kJ mol⁻¹)
              </text>
              <text x="15" y={TM + ihM / 2} textAnchor="middle" transform={`rotate(-90, 15, ${TM + ihM / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                Fraction f(E) = dN / (N·dE)
              </text>

              {/* Shaded Tail Areas beyond Eₐ threshold */}
              <path d={makeMbTailArea(t2K, activeEaThreshold)} fill="#DC2626" fillOpacity="0.28" />
              <path d={makeMbTailArea(T1_REF, activeEaThreshold)} fill="#1D4ED8" fillOpacity="0.32" />

              {/* Curves */}
              <path d={makeMbCurve(T1_REF)} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
              {t2K > T1_REF && (
                <path d={makeMbCurve(t2K)} fill="none" className="stroke-[#DC2626] dark:stroke-rose-400" strokeWidth="2.8" />
              )}

              {/* Most probable peak markers */}
              <line x1={xM(mpT1)} y1={yM(mbPdf(mpT1, T1_REF))} x2={xM(mpT1)} y2={HM - BM} className="stroke-[#1D4ED8]/45 dark:stroke-[#60A5FA]/45" strokeWidth="1.1" strokeDasharray="3 3" />
              {t2K > T1_REF && (
                <line x1={xM(mpT2)} y1={yM(mbPdf(mpT2, t2K))} x2={xM(mpT2)} y2={HM - BM} className="stroke-[#DC2626]/45 dark:stroke-rose-400/45" strokeWidth="1.1" strokeDasharray="3 3" />
              )}

              {/* Ghost Uncatalysed Eₐ when Catalyst is ON */}
              {catalystOn && (
                <g>
                  <line x1={xM(EA_UNCAT)} y1={TM} x2={xM(EA_UNCAT)} y2={HM - BM} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.3" strokeDasharray="3 3" />
                  <text x={xM(EA_UNCAT) + 3} y={TM + 12} className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-semibold">
                    Eₐ (no cat)
                  </text>
                </g>
              )}

              {/* Active Vertical Threshold Line */}
              <line
                x1={xM(activeEaThreshold)}
                y1={TM}
                x2={xM(activeEaThreshold)}
                y2={HM - BM}
                className={catalystOn ? 'stroke-[#047857] dark:stroke-emerald-400' : 'stroke-stone-700 dark:stroke-stone-200'}
                strokeWidth="2.1"
                strokeDasharray="5 3"
              />
              <text
                x={xM(activeEaThreshold)}
                y={TM - 6}
                textAnchor="middle"
                className={catalystOn ? 'fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold' : 'fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold'}
              >
                {catalystOn ? `Eₐ(cat)=${EA_CAT}` : `Threshold Eₐ=${EA_UNCAT}`}
              </text>

              {/* Curve Labels */}
              <text x={xM(3.8)} y={yM(mbPdf(3.8, T1_REF)) - 8} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold">
                T₁ = 300 K
              </text>
              {t2K > T1_REF && (
                <text x={xM(6.0)} y={yM(mbPdf(6.0, t2K)) - 10} className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[9.5px] font-bold">
                  T₂ = {t2K} K
                </text>
              )}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center text-xs">
            <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] p-2">
              <div className="text-[9.5px] text-[#1D4ED8] dark:text-[#93C5FD]">Effective @ 300 K</div>
              <div className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">{(fracT1 * 100).toFixed(2)}%</div>
            </div>
            <div className="rounded-xl bg-[#FEF2F2] dark:bg-[#2A1418] border border-[#FECACA] dark:border-[#5D2930] p-2">
              <div className="text-[9.5px] text-[#B91C1C] dark:text-rose-300">Effective @ {t2K} K</div>
              <div className="font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">{(fracT2 * 100).toFixed(2)}%</div>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] p-2">
              <div className="text-[9.5px] text-[#047857] dark:text-emerald-300">Tail Ratio (T₂/T₁)</div>
              <div className="font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                {(fracT2 / Math.max(fracT1, 1e-9)).toFixed(2)}×
              </div>
            </div>
          </div>

          <div className="text-[11px] font-mono text-stone-600 dark:text-stone-400">
            For a typical textbook reaction (Eₐ = 50 kJ mol⁻¹), Arrhenius predicts{' '}
            <strong className="text-[#1A1918] dark:text-[#F5F3EF]">
              k({t2K} K) / k(300 K) = {classicArrheniusFactor >= 100 ? classicArrheniusFactor.toFixed(0) : classicArrheniusFactor.toFixed(2)}×
            </strong>{' '}
            (≈ 2× per 10 K rise).
          </div>
        </article>
      </div>
    </div>
  );
};

// =========================================================================
// PROBLEM-SPECIFIC SVG RENDERER FOR THE 12 CBSE GRAPH QUESTIONS
// =========================================================================
const QuestionGraphSVG: React.FC<{
  kind: KineticsGraphKind;
  highlight: boolean;
}> = ({ kind, highlight }) => {
  const W = 400;
  const H = 250;
  const L = 52;
  const R = 20;
  const T = 20;
  const B = 38;
  const iw = W - L - R;
  const ih = H - T - B;

  const axisShell = (
    xTitle: string,
    yTitle: string,
    xLabels: Array<{ pos: number; text: string }>,
    yLabels: Array<{ pos: number; text: string }>
  ) => (
    <>
      {xLabels.map((xl, i) => (
        <g key={`xl-${i}`}>
          <line x1={xl.pos} y1={T} x2={xl.pos} y2={H - B} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          <text x={xl.pos} y={H - B + 14} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {xl.text}
          </text>
        </g>
      ))}
      {yLabels.map((yl, i) => (
        <g key={`yl-${i}`}>
          <line x1={L} y1={yl.pos} x2={W - R} y2={yl.pos} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          <text x={L - 6} y={yl.pos + 3} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {yl.text}
          </text>
        </g>
      ))}
      <line x1={L} y1={T} x2={L} y2={H - B} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
      <text x={L + iw / 2} y={H - 8} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
        {xTitle}
      </text>
      <text x="14" y={T + ih / 2} textAnchor="middle" transform={`rotate(-90, 14, ${T + ih / 2})`} className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
        {yTitle}
      </text>
    </>
  );

  switch (kind) {
    case 'q1-zero-rt': {
      const xOf = (t: number) => L + (t / 50) * iw;
      const yOf = (c: number) => T + ih - (c / 1.0) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q1 zero order concentration versus time graph">
          {axisShell(
            'Time t (s)',
            '[R] (mol L⁻¹)',
            [0, 10, 20, 30, 40, 50].map((v) => ({ pos: xOf(v), text: String(v) })),
            [0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => ({ pos: yOf(v), text: v.toFixed(1) }))
          )}
          <line x1={xOf(0)} y1={yOf(0.8)} x2={xOf(40)} y2={yOf(0)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2.8" />
          <circle cx={xOf(0)} cy={yOf(0.8)} r="4" className="fill-[#D97706] dark:fill-amber-400" />
          <circle cx={xOf(40)} cy={yOf(0)} r="4" className="fill-[#D97706] dark:fill-amber-400" />
          <text x={xOf(0) + 6} y={yOf(0.8) - 6} className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9px] font-bold">
            (0, 0.80)
          </text>
          <text x={xOf(40)} y={yOf(0) - 8} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9px] font-bold">
            (40, 0)
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(0)} ${yOf(0.8)} L ${xOf(0)} ${yOf(0)} L ${xOf(40)} ${yOf(0)}`} fill="#047857" fillOpacity="0.1" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={xOf(18)} y={yOf(0.45)} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold">
                slope = −0.80 / 40 = −0.020
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q2-first-lnr': {
      const xOf = (t: number) => L + (t / 25) * iw;
      const yOf = (v: number) => T + ih - ((v - -1.8) / 2.0) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q2 ln R versus time straight line graph">
          {axisShell(
            'Time t (min)',
            'ln[R]',
            [0, 5, 10, 15, 20, 25].map((v) => ({ pos: xOf(v), text: String(v) })),
            [-1.6, -1.2, -0.8, -0.4, 0].map((v) => ({ pos: yOf(v), text: fmtSigned(v, 1) }))
          )}
          <line x1={xOf(0)} y1={yOf(0)} x2={xOf(24)} y2={yOf(-0.0693 * 24)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
          <circle cx={xOf(0)} cy={yOf(0)} r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx={xOf(20)} cy={yOf(-1.386)} r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <text x={xOf(0) + 6} y={yOf(0) - 4} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.8px] font-bold">
            (0, 0)
          </text>
          <text x={xOf(20) - 4} y={yOf(-1.386) + 14} textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.8px] font-bold">
            (20, −1.386)
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(0)} ${yOf(0)} L ${xOf(20)} ${yOf(0)} L ${xOf(20)} ${yOf(-1.386)}`} fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={xOf(10)} y={yOf(0) - 6} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-bold">
                k = 0.0693 min⁻¹ → t₁/₂ = 10 min
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q3-first-log-ratio': {
      const xOf = (t: number) => L + (t / 25) * iw;
      const yOf = (v: number) => T + ih - (v / 0.6) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q3 log10 R0 over R versus time graph">
          {axisShell(
            'Time t (s)',
            'log₁₀([R]₀ / [R])',
            [0, 5, 10, 15, 20, 25].map((v) => ({ pos: xOf(v), text: String(v) })),
            [0, 0.2, 0.4, 0.6].map((v) => ({ pos: yOf(v), text: v.toFixed(1) }))
          )}
          <line x1={xOf(0)} y1={yOf(0)} x2={xOf(25)} y2={yOf(0.5)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
          <circle cx={xOf(0)} cy={yOf(0)} r="3.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx={xOf(20)} cy={yOf(0.4)} r="4.2" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <text x={xOf(20) - 4} y={yOf(0.4) - 8} textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9px] font-bold">
            (20 s, 0.40)
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(0)} ${yOf(0)} L ${xOf(20)} ${yOf(0)} L ${xOf(20)} ${yOf(0.4)}`} fill="#047857" fillOpacity="0.1" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={xOf(11)} y={yOf(0.06)} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                slope = 0.020 = k / 2.303
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q4-half-life-first': {
      const xOf = (c: number) => L + (c / 1.2) * iw;
      const yOf = (h: number) => T + ih - (h / 35) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q4 constant half-life versus initial concentration plot">
          {axisShell(
            'Initial Concentration [R]₀ (mol L⁻¹)',
            't₁/₂ (s)',
            [0, 0.3, 0.6, 0.9, 1.2].map((v) => ({ pos: xOf(v), text: v.toFixed(1) })),
            [0, 10, 20, 30].map((v) => ({ pos: yOf(v), text: String(v) }))
          )}
          <line x1={xOf(0)} y1={yOf(23.1)} x2={xOf(1.2)} y2={yOf(23.1)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="3" />
          <text x={xOf(0.05)} y={yOf(23.1) - 8} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold">
            t₁/₂ = 23.1 s (horizontal)
          </text>
          {highlight && (
            <text x={xOf(0.6)} y={yOf(12)} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold">
              Independent of [R]₀ → n = 1, k = 0.693/23.1 = 0.030 s⁻¹
            </text>
          )}
        </svg>
      );
    }

    case 'q5-half-life-zero': {
      const xOf = (c: number) => L + (c / 0.8) * iw;
      const yOf = (h: number) => T + ih - (h / 25) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q5 zero order half-life straight line through origin">
          {axisShell(
            'Initial Concentration [R]₀ (mol L⁻¹)',
            't₁/₂ (s)',
            [0, 0.2, 0.4, 0.6, 0.8].map((v) => ({ pos: xOf(v), text: v.toFixed(1) })),
            [0, 5, 10, 15, 20, 25].map((v) => ({ pos: yOf(v), text: String(v) }))
          )}
          <line x1={xOf(0)} y1={yOf(0)} x2={xOf(0.8)} y2={yOf(20)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="3" />
          <circle cx={xOf(0.4)} cy={yOf(10)} r="4.5" className="fill-[#D97706] dark:fill-amber-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.4" />
          <text x={xOf(0.4)} y={yOf(10) - 9} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9px] font-bold">
            (0.40, 10 s)
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(0)} ${yOf(0)} L ${xOf(0.4)} ${yOf(0)} L ${xOf(0.4)} ${yOf(10)}`} fill="#047857" fillOpacity="0.1" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={xOf(0.44)} y={yOf(4)} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                slope = 1/(2k) = 25 → k = 0.020
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q6-rate-vs-r-zero': {
      const xOf = (c: number) => L + (c / 1.0) * iw;
      const yOf = (r: number) => T + ih - (r / 0.025) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q6 Rate versus concentration horizontal line graph">
          {axisShell(
            '[R] (mol L⁻¹)',
            'Rate (mol L⁻¹ s⁻¹)',
            [0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => ({ pos: xOf(v), text: v.toFixed(1) })),
            [0, 0.005, 0.01, 0.015, 0.02, 0.025].map((v) => ({ pos: yOf(v), text: v.toFixed(3) }))
          )}
          <line x1={xOf(0)} y1={yOf(0.015)} x2={xOf(1.0)} y2={yOf(0.015)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="3" />
          <text x={xOf(0.5)} y={yOf(0.015) - 8} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9.5px] font-bold">
            Rate = 0.015 mol L⁻¹ s⁻¹
          </text>
          {highlight && (
            <text x={xOf(0.5)} y={yOf(0.007)} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold">
              Rate = k[R]⁰ = k → n = 0, k = 0.015 mol L⁻¹ s⁻¹
            </text>
          )}
        </svg>
      );
    }

    case 'q7-arrhenius-ln': {
      const xOf = (inv: number) => L + ((inv - 2.0) / 1.6) * iw;
      const yOf = (val: number) => T + ih - ((val - 0) / 7.5) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q7 Arrhenius ln k versus 1 over T graph">
          {axisShell(
            '1 / T (×10⁻³ K⁻¹)',
            'ln k',
            [2.0, 2.4, 2.8, 3.2, 3.6].map((v) => ({ pos: xOf(v), text: v.toFixed(1) })),
            [0, 2, 4, 6].map((v) => ({ pos: yOf(v), text: String(v) }))
          )}
          <line x1={xOf(2.0)} y1={yOf(6.5)} x2={xOf(3.4)} y2={yOf(6.5 - 4.25 * 1.4)} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
          <circle cx={xOf(2.0)} cy={yOf(6.5)} r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx={xOf(3.0)} cy={yOf(2.25)} r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <text x={xOf(2.8)} y={yOf(5.8)} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold">
            Slope = −4250 K
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(2.0)} ${yOf(6.5)} L ${xOf(3.0)} ${yOf(6.5)} L ${xOf(3.0)} ${yOf(2.25)}`} fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.7" strokeDasharray="4 3" />
              <text x={xOf(2.5)} y={yOf(6.5) - 6} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                Δ(1/T) = 1.0×10⁻³ K⁻¹
              </text>
              <text x={xOf(3.03)} y={yOf(4.2)} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                Δy = −4.25
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q8-arrhenius-log': {
      const xOf = (inv: number) => L + ((inv - 2.0) / 1.6) * iw;
      const yOf = (val: number) => T + ih - ((val - 0) / 3.8) * ih;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q8 Arrhenius log10 k versus 1 over T graph">
          {axisShell(
            '1 / T (×10⁻³ K⁻¹)',
            'log₁₀ k',
            [2.0, 2.4, 2.8, 3.2, 3.6].map((v) => ({ pos: xOf(v), text: v.toFixed(1) })),
            [0, 1, 2, 3].map((v) => ({ pos: yOf(v), text: String(v) }))
          )}
          <line x1={xOf(2.0)} y1={yOf(3.2)} x2={xOf(3.5)} y2={yOf(0.2)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2.8" />
          <circle cx={xOf(2.0)} cy={yOf(3.2)} r="4" className="fill-[#D97706] dark:fill-amber-400" />
          <circle cx={xOf(3.0)} cy={yOf(1.2)} r="4" className="fill-[#D97706] dark:fill-amber-400" />
          <text x={xOf(2.75)} y={yOf(2.9)} className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9.5px] font-bold">
            Slope = −2000 K
          </text>
          {highlight && (
            <g>
              <path d={`M ${xOf(2.0)} ${yOf(3.2)} L ${xOf(3.0)} ${yOf(3.2)} L ${xOf(3.0)} ${yOf(1.2)}`} fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.7" strokeDasharray="4 3" />
              <text x={xOf(2.5)} y={yOf(3.2) - 6} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                Eₐ = 2.303 × 8.314 × 2000
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q9-energy-profile':
    case 'q10-catalyst-trap': {
      const isCat = kind === 'q10-catalyst-trap';
      const yOf = (e: number) => T + ih - (e / 128) * ih;
      const makeCurve = (peak: number) => {
        const pts: Array<{ x: number; y: number }> = [];
        for (let i = 0; i <= 70; i++) {
          const s = i / 70;
          let e = 40;
          if (s < 0.2) e = 40;
          else if (s <= 0.8) {
            const u = (s - 0.2) / 0.6;
            const base = 40 + (15 - 40) * (3 * u * u - 2 * u * u * u);
            e = base + (peak - 27.5) * Math.pow(Math.sin(Math.PI * u), 1.85);
          } else e = 15;
          pts.push({ x: L + s * iw, y: yOf(e) });
        }
        return buildPolyline(pts);
      };
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label={isCat ? 'Q10 catalyst energy profile comparison' : 'Q9 exothermic potential energy profile'}>
          {axisShell(
            'Reaction Coordinate →',
            'Energy (kJ mol⁻¹)',
            [],
            [0, 30, 60, 90, 120].map((v) => ({ pos: yOf(v), text: String(v) }))
          )}
          <line x1={L} y1={yOf(40)} x2={W - R} y2={yOf(40)} className="stroke-stone-300 dark:stroke-stone-700" strokeDasharray="3 3" strokeWidth="1" />
          <line x1={L} y1={yOf(15)} x2={W - R} y2={yOf(15)} className="stroke-stone-300 dark:stroke-stone-700" strokeDasharray="3 3" strokeWidth="1" />
          <path d={makeCurve(110)} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
          {isCat && (
            <path d={makeCurve(80)} fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.8" strokeDasharray="5 4" />
          )}
          <text x={L + iw * 0.1} y={yOf(40) - 7} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.8px] font-bold">
            R (40)
          </text>
          <text x={L + iw * 0.9} y={yOf(15) + 12} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.8px] font-bold">
            P (15)
          </text>
          <text x={L + iw * 0.5} y={yOf(110) - 7} textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.8px] font-bold">
            {isCat ? 'Uncatalysed' : 'Peak (110)'}
          </text>
          {isCat && (
            <text x={L + iw * 0.5} y={yOf(80) + 14} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
              Catalysed
            </text>
          )}
          {highlight && !isCat && (
            <g>
              <line x1={L + iw * 0.68} y1={yOf(15)} x2={L + iw * 0.68} y2={yOf(110)} className="stroke-[#DC2626] dark:stroke-rose-400" strokeWidth="2.2" />
              <text x={L + iw * 0.71} y={yOf(62)} className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[9.5px] font-bold">
                Eₐ(b) = 95
              </text>
            </g>
          )}
          {highlight && isCat && (
            <g>
              <line x1={L + iw * 0.88} y1={yOf(40)} x2={L + iw * 0.88} y2={yOf(15)} className="stroke-[#D97706] dark:stroke-amber-400" strokeWidth="2.5" />
              <text x={L + iw * 0.85} y={yOf(27)} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[9px] font-bold">
                ΔH unchanged
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'q11-maxwell-boltzmann': {
      const E_MAX = 18;
      const Ea = 10.5;
      const xOf = (E: number) => L + (E / E_MAX) * iw;
      const yOf = (f: number) => T + ih - (Math.min(0.22, f) / 0.22) * ih;
      const makeCurve = (tempK: number) => {
        const pts: Array<{ x: number; y: number }> = [];
        for (let i = 0; i <= 75; i++) {
          const E = (i / 75) * E_MAX;
          pts.push({ x: xOf(E), y: yOf(mbPdf(E, tempK)) });
        }
        return buildPolyline(pts);
      };
      const makeTail = (tempK: number) => {
        const pts: Array<{ x: number; y: number }> = [{ x: xOf(Ea), y: yOf(0) }];
        for (let i = 0; i <= 40; i++) {
          const E = Ea + (i / 40) * (E_MAX - Ea);
          pts.push({ x: xOf(E), y: yOf(mbPdf(E, tempK)) });
        }
        pts.push({ x: xOf(E_MAX), y: yOf(0) });
        return `${buildPolyline(pts)} Z`;
      };
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q11 Maxwell-Boltzmann curves A and B at two temperatures">
          {axisShell(
            'Kinetic Energy E (kJ mol⁻¹)',
            'f(E)',
            [0, 4, 8, 12, 16].map((v) => ({ pos: xOf(v), text: String(v) })),
            [0, 0.1, 0.2].map((v) => ({ pos: yOf(v), text: v.toFixed(1) }))
          )}
          <path d={makeTail(360)} fill="#DC2626" fillOpacity={highlight ? 0.36 : 0.22} />
          <path d={makeTail(300)} fill="#1D4ED8" fillOpacity="0.28" />
          <path d={makeCurve(300)} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.6" />
          <path d={makeCurve(360)} fill="none" className="stroke-[#DC2626] dark:stroke-rose-400" strokeWidth="2.6" />
          <line x1={xOf(Ea)} y1={T} x2={xOf(Ea)} y2={H - B} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x={xOf(Ea)} y={T - 5} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9px] font-bold">
            Eₐ
          </text>
          <text x={xOf(2.6)} y={yOf(0.19)} className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold">
            Curve A
          </text>
          <text x={xOf(5.8)} y={yOf(0.11)} className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[9.5px] font-bold">
            Curve B
          </text>
          {highlight && (
            <text x={xOf(14)} y={yOf(0.08)} textAnchor="middle" className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[8.8px] font-bold">
              Larger tail → T₂ &gt; T₁
            </text>
          )}
        </svg>
      );
    }

    case 'q12-instantaneous-rate': {
      // Exact exponential curve tangent to y = 0.70 - 0.010t at t = 20 s
      const R0_EXACT = 0.5 * Math.exp(0.4); // 0.7459 mol L⁻¹
      const K_EXACT = 0.02;
      const xOf = (t: number) => L + (t / 80) * iw;
      const yOf = (c: number) => T + ih - (c / 0.85) * ih;
      const curvePts: Array<{ x: number; y: number }> = [];
      for (let i = 0; i <= 70; i++) {
        const t = (i / 70) * 80;
        curvePts.push({ x: xOf(t), y: yOf(R0_EXACT * Math.exp(-K_EXACT * t)) });
      }
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none" role="img" aria-label="Q12 curved concentration decay with tangent line at t equals 20 seconds">
          {axisShell(
            'Time t (s)',
            '[R] (mol L⁻¹)',
            [0, 20, 40, 60, 80].map((v) => ({ pos: xOf(v), text: String(v) })),
            [0, 0.2, 0.4, 0.6, 0.8].map((v) => ({ pos: yOf(v), text: v.toFixed(1) }))
          )}
          <path d={buildPolyline(curvePts)} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
          <line x1={xOf(0)} y1={yOf(0.7)} x2={xOf(70)} y2={yOf(0)} className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.1" strokeDasharray="5 3" />
          <circle cx={xOf(0)} cy={yOf(0.7)} r="3.6" className="fill-[#047857] dark:fill-emerald-400" />
          <circle cx={xOf(70)} cy={yOf(0)} r="3.6" className="fill-[#047857] dark:fill-emerald-400" />
          <circle cx={xOf(20)} cy={yOf(0.5)} r="4.5" className="fill-[#DC2626] dark:fill-rose-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.4" />
          <text x={xOf(0) + 6} y={yOf(0.7) + 4} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
            (0, 0.70)
          </text>
          <text x={xOf(70)} y={yOf(0) - 8} textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
            (70, 0)
          </text>
          <text x={xOf(22)} y={yOf(0.52) - 8} className="fill-[#DC2626] dark:fill-rose-300 font-mono text-[8.8px] font-bold">
            t = 20 s
          </text>
          {highlight && (
            <text x={xOf(46)} y={yOf(0.45)} className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-bold">
              −slope = 0.70 / 70 = 0.010
            </text>
          )}
        </svg>
      );
    }
  }
};

// =========================================================================
// TAB 2 — 12 CBSE GRAPH-BASED QUESTIONS DRILL
// =========================================================================
const GraphQuestionsDrill: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<0 | 1 | null>(null);
  const [numericInput, setNumericInput] = useState<string>('');
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [lastFeedback, setLastFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());

  const q: KineticsGraphQuestion = KINETICS_GRAPH_QUESTIONS[activeIdx];
  const solvedCount = useMemo(
    () => Object.values(progress).filter((p) => p.correct).length,
    [progress]
  );

  const selectQuestion = (idx: number) => {
    setActiveIdx(idx);
    setSelectedOption('');
    setSelectedOrder(null);
    setNumericInput('');
    setShowSolution(false);
    setLastFeedback(null);
  };

  const handleVerify = () => {
    let ok = false;
    let submittedLabel = '';

    if (q.inputMode === 'mcq') {
      if (!selectedOption) {
        setLastFeedback({ ok: false, msg: 'Select an option first before verifying.' });
        return;
      }
      ok = selectedOption === q.correctOptionId;
      submittedLabel = selectedOption.toUpperCase();
    } else {
      const cleaned = numericInput.trim().replace('−', '-');
      const val = Number(cleaned);
      if (cleaned === '' || Number.isNaN(val)) {
        setLastFeedback({ ok: false, msg: 'Enter a valid numeric value first.' });
        return;
      }
      const numOk =
        q.correctValue !== undefined &&
        q.tolerance !== undefined &&
        Math.abs(val - q.correctValue) <= q.tolerance;
      const orderOk = !q.secondaryOrderPrompt || selectedOrder === q.correctOrder;

      if (q.secondaryOrderPrompt && selectedOrder === null) {
        setLastFeedback({ ok: false, msg: 'Please also pick Reaction Order (0 or 1).' });
        return;
      }

      ok = numOk && orderOk;
      submittedLabel = q.secondaryOrderPrompt
        ? `n=${selectedOrder}, ${val}`
        : String(val);

      if (!ok) {
        const hint = !orderOk
          ? 'Check the reaction order from the graph shape first.'
          : 'Your numerical value is outside the tolerance. Toggle "Show Solution & Graph Highlight" to inspect the slope!';
        setLastFeedback({ ok: false, msg: hint });
      }
    }

    if (ok) {
      setLastFeedback({ ok: true, msg: `Correct! ${q.keyReadout}` });
      setShowSolution(true);
    } else if (q.inputMode === 'mcq') {
      setLastFeedback({ ok: false, msg: 'Not quite — inspect the graph carefully or reveal the visual solution.' });
    }

    const updated: SavedProgress = {
      ...progress,
      [q.id]: { correct: ok, submittedLabel },
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleResetProgress = () => {
    setProgress({});
    saveProgress({});
    selectQuestion(0);
  };

  return (
    <div className="space-y-5">
      {/* Top Score Strip & Question Number Pills */}
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300 font-bold tabular-nums">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Mastered: {solvedCount} / {KINETICS_GRAPH_QUESTIONS.length}</span>
            </span>
            <span className="text-stone-500 dark:text-stone-400">Saved locally</span>
          </div>

          {Object.keys(progress).length > 0 && (
            <button
              type="button"
              onClick={handleResetProgress}
              className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 hover:text-[#B91C1C] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Score</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {KINETICS_GRAPH_QUESTIONS.map((item, idx) => {
            const status = progress[item.id];
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectQuestion(idx)}
                className={`min-w-[44px] px-2.5 py-1.5 rounded-xl border font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : status?.correct
                      ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                      : status && !status.correct
                        ? 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Question Card */}
      <article className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Crisp Problem SVG */}
        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {q.code} · {q.tag}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                q.difficulty === 'NCERT PYQ'
                  ? 'bg-[#FEF3E7] dark:bg-[#2F2116] border-[#F1D5B5] dark:border-[#533822] text-[#9A4B16] dark:text-amber-300'
                  : q.difficulty === 'Exam Trap'
                    ? 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
                    : 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
              }`}
            >
              {q.difficulty}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
            <QuestionGraphSVG kind={q.graphKind} highlight={showSolution} />
          </div>
          <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            {showSolution
              ? 'Graph highlight ON — showing exact slope triangle / region used in solution.'
              : 'Tip: Click "Show Solution & Graph Highlight" anytime to inspect visual clues.'}
          </div>
        </div>

        {/* Right: Prompt, Inputs, Feedback & Step-by-Step Solution */}
        <div className="lg:col-span-6 space-y-4">
          <p className="text-sm sm:text-base text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed font-medium">
            {q.prompt}
          </p>

          {q.inputMode === 'mcq' && q.options ? (
            <div className="space-y-2">
              {q.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const isCorrectHighlight = showSolution && opt.id === q.correctOptionId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOption(opt.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border text-xs sm:text-sm font-mono transition-colors cursor-pointer ${
                      isCorrectHighlight
                        ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#047857] dark:border-emerald-400 text-[#065F46] dark:text-emerald-200 font-bold'
                        : isSelected
                          ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#1D4ED8] dark:border-[#60A5FA] text-[#1E3A8A] dark:text-[#BFDBFE] font-semibold'
                          : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <span className="uppercase font-bold mr-2">{opt.id}.</span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3 font-mono">
              {q.secondaryOrderPrompt && (
                <div className="space-y-1.5">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                    Step 1 · Select Reaction Order
                  </div>
                  <div className="flex gap-2">
                    {([0, 1] as const).map((ord) => (
                      <button
                        key={ord}
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className={`flex-1 min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                          selectedOrder === ord
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                            : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-200'
                        }`}
                      >
                        {ord === 0 ? 'Zero Order (n = 0)' : 'First Order (n = 1)'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="kinetics-numeric-input"
                  className="block text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold"
                >
                  {q.secondaryOrderPrompt ? 'Step 2 · ' : ''}
                  {q.numericLabel} <span className="normal-case">({q.numericUnit})</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="kinetics-numeric-input"
                    type="text"
                    inputMode="decimal"
                    value={numericInput}
                    onChange={(e) => setNumericInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleVerify();
                    }}
                    placeholder={q.numericPlaceholder}
                    className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-sm font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
                  />
                  <span className="text-xs font-mono text-stone-500 dark:text-stone-400 whitespace-nowrap">
                    {q.numericUnit}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleVerify}
              className="min-h-[42px] px-5 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-bold cursor-pointer hover:opacity-90"
            >
              Verify Answer
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="min-h-[42px] px-4 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] text-xs font-mono font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#1D4ED8]"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showSolution ? 'Hide Solution' : 'Show Solution & Graph Highlight'}</span>
            </button>
          </div>

          {/* Feedback Banner */}
          {lastFeedback && (
            <div
              className={`rounded-2xl px-4 py-3 border text-xs font-mono font-semibold flex items-start gap-2 ${
                lastFeedback.ok
                  ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                  : 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
              }`}
            >
              {lastFeedback.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{lastFeedback.msg}</span>
            </div>
          )}

          {/* Worked Solution Panel */}
          {showSolution && (
            <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-4 space-y-2.5 text-xs">
              <div className="font-mono font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                {q.keyReadout}
              </div>
              <ol className="list-decimal list-inside space-y-1.5 text-stone-700 dark:text-stone-200 leading-relaxed">
                {q.formulaSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <div className="pt-2 border-t border-[#C9DCF0] dark:border-[#2C4663] text-[#1E4E79] dark:text-[#BFDBFE]">
                <strong>Exam Takeaway:</strong> {q.examTakeaway}
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => selectQuestion(Math.max(0, activeIdx - 1))}
              className="min-h-[38px] px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <span className="text-stone-500 dark:text-stone-400 tabular-nums">
              {activeIdx + 1} / {KINETICS_GRAPH_QUESTIONS.length}
            </span>
            <button
              type="button"
              disabled={activeIdx === KINETICS_GRAPH_QUESTIONS.length - 1}
              onClick={() =>
                selectQuestion(Math.min(KINETICS_GRAPH_QUESTIONS.length - 1, activeIdx + 1))
              }
              className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

// =========================================================================
// MAIN PAGE: CHEMICAL KINETICS GRAPH-BASED LAB & EXAM DRILL
// =========================================================================
export const ChemicalKineticsGraphsLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('studio');
  const [studioView, setStudioView] = useState<StudioView>('integrated');

  useEffect(() => {
    const prev = document.title;
    document.title = 'Chemical Kinetics Graph-Based Lab | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 sm:pt-9 pb-24 lg:pb-14 space-y-5">
      {/* Breadcrumb */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E5E0D8] dark:border-[#2A2D34]">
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
            Chemical Kinetics Graph Studio
          </span>
        </div>

        <Link
          to="/wing/12?chapter=c12-ch3"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#1D4ED8]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Class XII Ch 3 Notes</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-[11px] font-mono font-semibold text-[#047857] dark:text-emerald-300">
            <Sparkles className="w-3 h-3" />
            <span>Class XII · Ch 3 · Chemical Kinetics</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            NCERT Figs. 3.3–3.8 &amp; 12 Board Graph PYQs
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Chemical Kinetics Graph-Based Lab &amp; Exam Drill
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Explore synchronized zero/first-order rate &amp; half-life plots with tangent calipers, draggable Arrhenius slope triangles, catalyst energy profiles, and normalized Maxwell–Boltzmann curves — then drill 12 CBSE board graph questions.
        </p>
      </header>

      {/* Top 2-Tab Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('studio')}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'studio'
              ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
              : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
          }`}
        >
          <LineChart className="w-3.5 h-3.5" />
          <span>Interactive Graph Studio</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('drill')}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'drill'
              ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-400 dark:text-[#121316]'
              : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
          }`}
        >
          <ClipboardCheck className="w-3.5 h-3.5" />
          <span>CBSE Graph-Based Questions (12)</span>
        </button>
      </div>

      {activeTab === 'studio' ? (
        <div className="space-y-4">
          {/* 3-Pill NCERT Graph Family Selector */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'integrated',
                  label: 'A · Zero vs. First Order & Half-Life',
                  icon: TrendingDown,
                },
                {
                  id: 'arrhenius',
                  label: 'B · Arrhenius Plot (ln k / log₁₀ k vs. 1/T)',
                  icon: Activity,
                },
                {
                  id: 'catalyst',
                  label: 'C · Catalyst Profile & Maxwell–Boltzmann',
                  icon: Flame,
                },
              ] as const
            ).map((pill) => {
              const Icon = pill.icon;
              const active = studioView === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setStudioView(pill.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          {studioView === 'integrated' && <IntegratedRateStudio />}
          {studioView === 'arrhenius' && <ArrheniusStudio />}
          {studioView === 'catalyst' && <CatalystMaxwellStudio />}
        </div>
      ) : (
        <GraphQuestionsDrill />
      )}
    </div>
  );
};
