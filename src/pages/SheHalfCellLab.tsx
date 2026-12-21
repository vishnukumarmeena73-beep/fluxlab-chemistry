import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FlaskConical,
  Info,
  RotateCcw,
  Sparkles,
  Unplug,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  FARADAY_C,
  HALF_CELLS,
  HALF_CELLS_BY_ID,
  HalfCellDef,
  HalfCellId,
  NERNST_FACTOR_298,
  SHE_DRILL_QUESTIONS,
  buildBalancedNetEquation,
  evalHalfCellPotential,
} from '../data/electrochemistrySheData';

type LabTab = 'she' | 'pair' | 'drill';
const DRILL_STORAGE_KEY = 'fluxlab_she_emf_drill_v1';
const CONC_STOPS = [0.001, 0.01, 0.1, 1.0, 2.0];
const RATIO_STOPS = [0.01, 0.1, 1.0, 10, 100];

function fmtV(val: number, showPlus = true): string {
  const abs = Math.abs(val).toFixed(2);
  if (Math.abs(val) < 0.005) return '0.00 V';
  if (val < 0) return `−${abs} V`;
  return showPlus ? `+${abs} V` : `${abs} V`;
}

function fmtSigned(val: number, decimals = 2): string {
  const abs = Math.abs(val).toFixed(decimals);
  if (Math.abs(val) < Math.pow(10, -(decimals + 1))) return (0).toFixed(decimals);
  return val < 0 ? `−${abs}` : `+${abs}`;
}

function formatConcLabel(val: number, isRedoxPt: boolean): string {
  if (isRedoxPt) return `${val} : 1`;
  return `${val < 0.1 ? val.toFixed(3).replace(/0+$/, '') : val.toFixed(val === 1 || val === 2 ? 1 : 2)} M`;
}

interface SavedAttempt {
  correct: boolean;
}
type SavedProgress = Record<number, SavedAttempt>;

function loadDrillProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(DRILL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveDrillProgress(data: SavedProgress) {
  try {
    localStorage.setItem(DRILL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

// Smooth shared animation phase [0..1) paused cleanly when circuit is open
function useFlowPhase(active: boolean): number {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 0.28) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);
  return phase;
}

// Interpolate along a polyline by normalized distance t in [0..1]
function sampleWire(pts: Array<[number, number]>, t: number): [number, number] {
  const segLens: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segLens.push(d);
    total += d;
  }
  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const f = segLens[i] > 0 ? target / segLens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
      ];
    }
    target -= segLens[i];
  }
  return pts[pts.length - 1];
}

// =========================================================================
// REUSABLE 2-BEAKER + SALT BRIDGE + VOLTMETER BENCH SVG (760 × 400)
// =========================================================================
interface BenchProps {
  mode: 'she' | 'pair';
  leftIsShe: boolean;
  leftHalfCell: HalfCellDef | null; // null when leftIsShe
  rightHalfCell: HalfCellDef;
  leftConcLabel: string;
  rightConcLabel: string;
  shePh: number;
  // Potentials & direction
  measuredVoltage: number; // V = E_right - E_left (or E_cell in pair mode)
  leftRole: 'anode' | 'cathode' | 'neutral';
  rightRole: 'anode' | 'cathode' | 'neutral';
  saltBridgePresent: boolean;
  saltBridgeType: 'KCl' | 'KNO3';
  showConvCurrent: boolean;
}

const ElectrochemistryBenchSVG: React.FC<BenchProps> = ({
  mode,
  leftIsShe,
  leftHalfCell,
  rightHalfCell,
  leftConcLabel,
  rightConcLabel,
  shePh,
  measuredVoltage,
  leftRole,
  rightRole,
  saltBridgePresent,
  saltBridgeType,
  showConvCurrent,
}) => {
  const isFlowing = saltBridgePresent && leftRole !== 'neutral' && Math.abs(measuredVoltage) > 0.004;
  const phase = useFlowPhase(isFlowing);

  // External circuit wire polyline (from Left electrode top → Voltmeter → Right electrode top)
  const wireLeftToRight: Array<[number, number]> = [
    [172, 168],
    [172, 72],
    [318, 72],
    [442, 72],
    [588, 72],
    [588, 168],
  ];
  // Electrons move Anode → Cathode
  const electronsGoRight = leftRole === 'anode';
  const saltAnionSymbol = saltBridgeType === 'KNO3' ? 'NO₃⁻' : 'Cl⁻';
  // Anions move → Anode beaker; Cations (K⁺) move → Cathode beaker
  const anionsGoLeft = leftRole === 'anode';

  // Salt bridge U-tube path (centerline for ion migration animation)
  const bridgePts: Array<[number, number]> = [
    [245, 290],
    [245, 162],
    [262, 148],
    [498, 148],
    [515, 162],
    [515, 290],
  ];
  const bridgeYShift = saltBridgePresent ? 0 : -28;

  const displayVoltage = !saltBridgePresent
    ? '0.00 V'
    : mode === 'she'
      ? fmtV(measuredVoltage, true)
      : fmtV(Math.abs(measuredVoltage), true);

  const leftTitle = leftIsShe ? 'SHE (Reference)' : leftHalfCell?.coupleLabel ?? '';
  const leftSub = leftIsShe
    ? `H₂ (1 bar) · pH ${shePh.toFixed(1)}`
    : `${leftHalfCell?.electrolyteFormula ?? ''} · ${leftConcLabel}`;

  const rightTitle = rightHalfCell.coupleLabel;
  const rightSub = `${rightHalfCell.electrolyteFormula} · ${rightConcLabel}`;

  // Electron beads (skip middle voltmeter box x ∈ [316, 444])
  const eBeads = [0, 0.17, 0.34, 0.51, 0.68, 0.85].map((off, idx) => {
    const u = (phase + off) % 1;
    const t = electronsGoRight ? u : 1 - u;
    const [x, y] = sampleWire(wireLeftToRight, t);
    const hidden = x > 312 && x < 448;
    return { idx, x, y, hidden };
  });

  // Salt bridge moving anions (red) & cations (blue)
  const anionBeads = [0.06, 0.28, 0.52, 0.76].map((off, idx) => {
    const u = (phase + off) % 1;
    const t = anionsGoLeft ? 1 - u : u;
    const [x, y] = sampleWire(bridgePts, t);
    return { idx, x, y: y + bridgeYShift };
  });
  const cationBeads = [0.16, 0.4, 0.64, 0.88].map((off, idx) => {
    const u = (phase + off) % 1;
    const t = anionsGoLeft ? u : 1 - u;
    const [x, y] = sampleWire(bridgePts, t);
    return { idx, x, y: y + bridgeYShift };
  });

  const roleBadge = (role: 'anode' | 'cathode' | 'neutral', cx: number) => {
    if (role === 'neutral') {
      return (
        <g>
          <rect x={cx - 64} y={356} width="128" height="24" rx="12" className="fill-stone-200 dark:fill-stone-800 stroke-stone-400" strokeWidth="1" />
          <text x={cx} y={372} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-bold">
            EQUILIBRIUM (0 V)
          </text>
        </g>
      );
    }
    const isAnode = role === 'anode';
    return (
      <g>
        <rect
          x={cx - 64}
          y={356}
          width="128"
          height="24"
          rx="12"
          className={
            isAnode
              ? 'fill-[#FEF3C7] dark:fill-[#33220E] stroke-[#D97706] dark:stroke-amber-400'
              : 'fill-[#DCFCE7] dark:fill-[#112A20] stroke-[#047857] dark:stroke-emerald-400'
          }
          strokeWidth="1.4"
        />
        <text
          x={cx}
          y={372}
          textAnchor="middle"
          className={
            isAnode
              ? 'fill-[#92400E] dark:fill-amber-300 font-mono text-[10.5px] font-bold'
              : 'fill-[#065F46] dark:fill-emerald-300 font-mono text-[10.5px] font-bold'
          }
        >
          {isAnode ? 'ANODE (−) · OX' : 'CATHODE (+) · RED'}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 760 400"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Animated two-beaker electrochemical cell with salt bridge, digital voltmeter, electron flow, and ion migration"
    >
      <defs>
        <linearGradient id="metal-sheen-pt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      {/* External Wire */}
      <polyline
        points="172,168 172,72 318,72"
        fill="none"
        className="stroke-stone-500 dark:stroke-stone-400"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polyline
        points="442,72 588,72 588,168"
        fill="none"
        className="stroke-stone-500 dark:stroke-stone-400"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Direction Label: e⁻ Flow */}
      {isFlowing && (
        <g>
          <text
            x="245"
            y="58"
            textAnchor="middle"
            className="fill-[#B45309] dark:fill-amber-300 font-mono text-[10.5px] font-bold"
          >
            {electronsGoRight ? 'e⁻ flow →' : '← e⁻ flow'}
          </text>
          <text
            x="515"
            y="58"
            textAnchor="middle"
            className="fill-[#B45309] dark:fill-amber-300 font-mono text-[10.5px] font-bold"
          >
            {electronsGoRight ? 'e⁻ flow →' : '← e⁻ flow'}
          </text>
          {showConvCurrent && (
            <text
              x="245"
              y="90"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-semibold"
            >
              {electronsGoRight ? '← Conv. I' : 'Conv. I →'}
            </text>
          )}
          {showConvCurrent && (
            <text
              x="515"
              y="90"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-semibold"
            >
              {electronsGoRight ? '← Conv. I' : 'Conv. I →'}
            </text>
          )}
        </g>
      )}

      {/* Animated Glowing Electron Beads */}
      {isFlowing &&
        eBeads.map(
          (b) =>
            !b.hidden && (
              <g key={`e-${b.idx}`}>
                <circle cx={b.x} cy={b.y} r="7.5" fill="#FBBF24" fillOpacity="0.28" />
                <circle cx={b.x} cy={b.y} r="4.2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
                <text x={b.x} y={b.y - 9} textAnchor="middle" className="fill-[#92400E] dark:fill-amber-200 font-mono text-[7.5px] font-bold">
                  e⁻
                </text>
              </g>
            )
        )}

      {/* Digital High-Resistance Voltmeter */}
      <g>
        <rect
          x="318"
          y="34"
          width="124"
          height="68"
          rx="14"
          className="fill-[#1E293B] dark:fill-[#0B0F17] stroke-stone-500 dark:stroke-stone-600"
          strokeWidth="2.4"
        />
        <rect
          x="328"
          y="44"
          width="104"
          height="34"
          rx="7"
          className="fill-[#0F172A] dark:fill-[#05080D]"
          stroke={saltBridgePresent ? '#38BDF8' : '#EF4444'}
          strokeWidth="1"
        />
        <text
          x="380"
          y="67"
          textAnchor="middle"
          fill={!saltBridgePresent ? '#F87171' : measuredVoltage < -0.004 ? '#FBBF24' : '#34D399'}
          className="font-mono text-[16px] font-bold"
        >
          {displayVoltage}
        </text>
        <text x="380" y="92" textAnchor="middle" fill="#CBD5E1" className="font-mono text-[8.5px] font-semibold">
          {!saltBridgePresent
            ? 'OPEN CIRCUIT'
            : mode === 'she'
              ? 'E = E(R) − E(L)'
              : 'HIGH-R VOLTMETER'}
        </text>
        {/* Terminal markings */}
        <circle cx="318" cy="72" r="5" fill="#64748B" stroke="#E2E8F0" strokeWidth="1" />
        <text x="310" y="75" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-bold">
          −
        </text>
        <circle cx="442" cy="72" r="5" fill="#DC2626" stroke="#FEE2E2" strokeWidth="1" />
        <text x="450" y="75" textAnchor="start" className="fill-rose-600 dark:fill-rose-400 font-mono text-[9.5px] font-bold">
          +
        </text>
      </g>

      {/* Bench Tabletop Line */}
      <line x1="50" y1="334" x2="710" y2="334" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="3" strokeLinecap="round" />

      {/* ================================================================= */}
      {/* LEFT BEAKER (SHE OR ELECTRODE A)                                  */}
      {/* ================================================================= */}
      <g>
        {/* Solution Fill */}
        <rect
          x="104"
          y="224"
          width="174"
          height="108"
          rx="8"
          className="dark:hidden"
          fill={leftIsShe ? 'rgba(224, 242, 254, 0.45)' : leftHalfCell?.solutionFillLight}
        />
        <rect
          x="104"
          y="224"
          width="174"
          height="108"
          rx="8"
          className="hidden dark:block"
          fill={leftIsShe ? 'rgba(56, 189, 248, 0.16)' : leftHalfCell?.solutionFillDark}
        />
        {/* Glass Beaker Outline */}
        <path
          d="M 102 184 L 102 324 Q 102 334 112 334 L 270 334 Q 280 334 280 324 L 280 184"
          fill="none"
          className="stroke-stone-500 dark:stroke-stone-400"
          strokeWidth="2.6"
        />
        <line x1="96" y1="184" x2="108" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.6" />
        <line x1="274" y1="184" x2="286" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.6" />

        {leftIsShe ? (
          <g>
            {/* Inverted Glass Gas Jacket + Side Inlet for H₂ (1 bar) */}
            <path
              d="M 140 288 L 140 198 Q 140 188 152 188 L 160 188 L 160 172 L 184 172 L 184 188 L 192 188 Q 204 188 204 198 L 204 288"
              fill="rgba(255,255,255,0.16)"
              className="stroke-stone-400 dark:stroke-stone-400"
              strokeWidth="2"
            />
            {/* Side H₂ gas inlet tube */}
            <path
              d="M 92 204 L 140 204"
              fill="none"
              className="stroke-stone-400 dark:stroke-stone-400"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 92 204 L 140 204"
              fill="none"
              className="stroke-[#E0F2FE] dark:stroke-[#1E293B]"
              strokeWidth="4"
            />
            <text x="86" y="198" textAnchor="end" className="fill-[#0284C7] dark:fill-sky-300 font-mono text-[9.5px] font-bold">
              H₂(g)
            </text>
            <text x="86" y="210" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              1 bar
            </text>

            {/* Vertical Pt Wire & Pt-Black Foil */}
            <line x1="172" y1="168" x2="172" y2="256" stroke="#94A3B8" strokeWidth="3" />
            <rect
              x="156"
              y="256"
              width="32"
              height="38"
              rx="3"
              fill="#334155"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <text x="172" y="279" textAnchor="middle" fill="#F1F5F9" className="font-mono text-[8.5px] font-bold">
              Pt
            </text>

            {/* Animated H₂ Bubbles (rising if Cathode, dissolving downward if Anode) */}
            {isFlowing &&
              [0, 0.25, 0.5, 0.75].map((off, idx) => {
                const u = (phase + off) % 1;
                const y = leftRole === 'cathode' ? 286 - u * 86 : 204 + u * 72;
                const x = 152 + (idx % 2 === 0 ? 6 : 34) + Math.sin(u * Math.PI * 3 + idx) * 4;
                return (
                  <circle
                    key={`h2-${idx}`}
                    cx={x}
                    cy={y}
                    r={leftRole === 'cathode' ? 3.5 : 3}
                    fill="#E0F2FE"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                    opacity={1 - Math.abs(u - 0.5) * 0.6}
                  />
                );
              })}

            <text x="150" y="318" className="fill-[#0369A1] dark:fill-sky-300 font-mono text-[9.5px] font-bold">
              H⁺(aq)
            </text>
          </g>
        ) : (
          leftHalfCell && (
            <g>
              {/* Left Metal Strip */}
              <rect
                x="156"
                y="168"
                width="32"
                height="128"
                rx="3"
                fill={leftHalfCell.isRedoxPt ? 'url(#metal-sheen-pt)' : leftHalfCell.electrodeFill}
                stroke={leftHalfCell.electrodeBorder}
                strokeWidth="1.8"
              />
              {/* Subtle oxidation corrosion edge or reduction plating glow */}
              {isFlowing && leftRole === 'anode' && !leftHalfCell.isRedoxPt && (
                <rect x="184" y="226" width="4" height="68" fill="#FEF3C7" opacity="0.6" />
              )}
              {isFlowing && leftRole === 'cathode' && !leftHalfCell.isRedoxPt && (
                <rect x="152" y="224" width="40" height="75" rx="3" fill="none" stroke="#34D399" strokeWidth="2.6" opacity="0.7" />
              )}
              <text x="172" y="208" textAnchor="middle" fill="#0F172A" className="font-mono text-[10px] font-bold">
                {leftHalfCell.metalFormula}
              </text>

              {/* Moving Ions in Left Beaker */}
              {isFlowing &&
                [0, 0.35, 0.7].map((off, idx) => {
                  const u = (phase + off) % 1;
                  const goOut = leftRole === 'anode';
                  const ix = goOut ? 190 + u * 34 : 224 - u * 34;
                  const iy = 240 + idx * 20;
                  return (
                    <g key={`li-${idx}`} opacity={0.95 - u * 0.25}>
                      <circle cx={ix} cy={iy} r="4.5" fill={leftRole === 'anode' ? '#F59E0B' : '#10B981'} />
                    </g>
                  );
                })}
            </g>
          )
        )}
      </g>

      {/* ================================================================= */}
      {/* RIGHT BEAKER (TEST HALF-CELL OR ELECTRODE B)                      */}
      {/* ================================================================= */}
      <g>
        <rect
          x="482"
          y="224"
          width="174"
          height="108"
          rx="8"
          className="dark:hidden"
          fill={rightHalfCell.solutionFillLight}
        />
        <rect
          x="482"
          y="224"
          width="174"
          height="108"
          rx="8"
          className="hidden dark:block"
          fill={rightHalfCell.solutionFillDark}
        />
        <path
          d="M 480 184 L 480 324 Q 480 334 490 334 L 648 334 Q 658 334 658 324 L 658 184"
          fill="none"
          className="stroke-stone-500 dark:stroke-stone-400"
          strokeWidth="2.6"
        />
        <line x1="474" y1="184" x2="486" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.6" />
        <line x1="652" y1="184" x2="664" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.6" />

        {/* Right Metal Electrode Strip */}
        <rect
          x="572"
          y="168"
          width="32"
          height="128"
          rx="3"
          fill={rightHalfCell.isRedoxPt ? 'url(#metal-sheen-pt)' : rightHalfCell.electrodeFill}
          stroke={rightHalfCell.electrodeBorder}
          strokeWidth="1.8"
        />
        {/* Visual feedback: corrosion / plating glow */}
        {isFlowing && rightRole === 'anode' && !rightHalfCell.isRedoxPt && (
          <rect x="572" y="226" width="5" height="68" fill="#FEF3C7" opacity="0.65" />
        )}
        {isFlowing && rightRole === 'cathode' && !rightHalfCell.isRedoxPt && (
          <rect x="568" y="224" width="40" height="75" rx="3" fill="none" stroke="#34D399" strokeWidth="2.6" opacity="0.72" />
        )}
        <text x="588" y="208" textAnchor="middle" fill="#0F172A" className="font-mono text-[10px] font-bold">
          {rightHalfCell.metalFormula}
        </text>

        {/* Subtle mass-change cue text */}
        {!rightHalfCell.isRedoxPt && rightRole !== 'neutral' && (
          <text x="646" y="319" textAnchor="end" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
            {rightRole === 'anode' ? 'loses mass' : 'gains mass'}
          </text>
        )}
        {rightHalfCell.isRedoxPt && rightRole !== 'neutral' && (
          <text x="646" y="319" textAnchor="end" className="fill-amber-700 dark:fill-amber-300 font-mono text-[8.5px] font-semibold">
            {rightRole === 'cathode' ? 'Fe³⁺ → Fe²⁺' : 'Fe²⁺ → Fe³⁺'}
          </text>
        )}

        {/* Animated dissolving / depositing ions */}
        {isFlowing &&
          [0, 0.33, 0.67].map((off, idx) => {
            const u = (phase + off) % 1;
            const goOut = rightRole === 'anode';
            const ix = goOut ? 568 - u * 36 : 532 + u * 36;
            const iy = 240 + idx * 20;
            return (
              <circle
                key={`ri-${idx}`}
                cx={ix}
                cy={iy}
                r="4.5"
                fill={rightRole === 'anode' ? '#F59E0B' : '#10B981'}
                opacity={0.95 - u * 0.25}
              />
            );
          })}
      </g>

      {/* ================================================================= */}
      {/* INVERTED U-TUBE SALT BRIDGE                                       */}
      {/* ================================================================= */}
      <g transform={`translate(0, ${bridgeYShift})`} opacity={saltBridgePresent ? 1 : 0.42}>
        <path
          d="M 245 292 L 245 162 Q 245 148 260 148 L 500 148 Q 515 148 515 162 L 515 292"
          fill="none"
          className="stroke-stone-400 dark:stroke-stone-500"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M 245 292 L 245 162 Q 245 148 260 148 L 500 148 Q 515 148 515 162 L 515 292"
          fill="none"
          className="stroke-[#F8FAFC] dark:stroke-[#1E293B]"
          strokeWidth="22"
          strokeLinecap="round"
        />
        {/* Cotton Plugs */}
        <rect x="234" y="286" width="22" height="10" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        <rect x="504" y="286" width="22" height="10" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />

        {/* Salt Bridge Label */}
        <text x="380" y="132" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-bold">
          Salt Bridge: {saltBridgeType === 'KNO3' ? 'KNO₃(aq)' : 'KCl(aq)'} agar-agar
          {!saltBridgePresent ? ' (REMOVED)' : ''}
        </text>
      </g>

      {/* Live Ion Migration Dots inside Salt Bridge */}
      {isFlowing && (
        <g>
          {anionBeads.map((b) => (
            <g key={`an-${b.idx}`}>
              <circle cx={b.x} cy={b.y} r="4.5" fill="#EF4444" stroke="#FEE2E2" strokeWidth="1" />
            </g>
          ))}
          {cationBeads.map((b) => (
            <g key={`ca-${b.idx}`}>
              <circle cx={b.x} cy={b.y} r="4.5" fill="#3B82F6" stroke="#DBEAFE" strokeWidth="1" />
            </g>
          ))}
          {/* Tiny Legend inside center bridge space */}
          <text x="380" y="176" textAnchor="middle" className="font-mono text-[8.5px] font-bold">
            <tspan fill="#DC2626">● {saltAnionSymbol} → Anode</tspan>
            <tspan fill="#64748B">{'   '}</tspan>
            <tspan fill="#2563EB">● K⁺ → Cathode</tspan>
          </text>
        </g>
      )}

      {/* Beaker Titles & Roles */}
      <text x="191" y="350" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
        {leftTitle}
      </text>
      {roleBadge(leftRole, 191)}
      <text x="191" y="394" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
        {leftSub}
      </text>

      <text x="569" y="350" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
        {rightTitle}
      </text>
      {roleBadge(rightRole, 569)}
      <text x="569" y="394" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
        {rightSub}
      </text>
    </svg>
  );
};

// =========================================================================
// TAB 1 — MEASURE E° WITH SHE
// =========================================================================
const SheMeasurementTab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<HalfCellId>('Zn');
  const [concIdx, setConcIdx] = useState<number>(3); // index 3 => 1.0 M / ratio 1.0
  const [shePh, setShePh] = useState<number>(0);
  const [saltBridgePresent, setSaltBridgePresent] = useState<boolean>(true);
  const [showConvCurrent, setShowConvCurrent] = useState<boolean>(false);
  const [testedIds, setTestedIds] = useState<Set<HalfCellId>>(() => new Set(['Zn']));

  const hc = HALF_CELLS_BY_ID[selectedId];
  const concOrRatio = hc.isRedoxPt ? RATIO_STOPS[concIdx] : CONC_STOPS[concIdx];
  const eShe = -NERNST_FACTOR_298 * shePh;
  const eRight = evalHalfCellPotential(hc, concOrRatio);
  const eMeasured = eRight - eShe;
  const e0Measured = hc.e0 - 0;

  const isStandard = concIdx === 3 && shePh === 0;
  const saltBridgeType = hc.saltBridgeDefault;

  // Determine spontaneous polarity
  const leftRole: 'anode' | 'cathode' | 'neutral' =
    Math.abs(eMeasured) < 0.004 ? 'neutral' : eMeasured < 0 ? 'cathode' : 'anode';
  const rightRole: 'anode' | 'cathode' | 'neutral' =
    Math.abs(eMeasured) < 0.004 ? 'neutral' : eMeasured < 0 ? 'anode' : 'cathode';

  const eSpontaneous = Math.abs(eMeasured);
  const gibbsKj = (-hc.n * FARADAY_C * Math.abs(e0Measured)) / 1000;

  // Spontaneous half reactions & net balanced equation
  const halfText = useMemo(() => {
    if (leftRole === 'neutral') {
      return {
        anode: 'Equilibrium — zero net oxidation',
        cathode: 'Equilibrium — zero net reduction',
        net: 'No spontaneous net reaction (E = 0.00 V)',
      };
    }
    const eCount = hc.n === 2 ? 2 : 2 * hc.n;
    const hCoeff = eCount;
    const h2Coeff = eCount / 2;
    const mCoeff = eCount / hc.n;
    const cM = mCoeff === 1 ? '' : String(mCoeff);
    const cH2 = h2Coeff === 1 ? '' : String(h2Coeff);

    if (rightRole === 'anode') {
      // Right oxidizes, SHE reduces
      const oxEq = hc.isRedoxPt
        ? `${cM}Fe²⁺(aq) → ${cM}Fe³⁺(aq) + ${eCount}e⁻`
        : `${cM}${hc.metalFormula}(s) → ${cM}${hc.ionFormula}(aq) + ${eCount}e⁻`;
      const redEq = `${hCoeff}H⁺(aq) + ${eCount}e⁻ → ${cH2}H₂(g)`;
      const net = hc.isRedoxPt
        ? `${cM}Fe²⁺(aq) + ${hCoeff}H⁺(aq) → ${cM}Fe³⁺(aq) + ${cH2}H₂(g)`
        : `${cM}${hc.metalFormula}(s) + ${hCoeff}H⁺(aq) → ${cM}${hc.ionFormula}(aq) + ${cH2}H₂(g)`;
      return { anode: oxEq, cathode: redEq, net };
    }
    // SHE oxidizes, Right reduces
    const oxEq = `${cH2}H₂(g) → ${hCoeff}H⁺(aq) + ${eCount}e⁻`;
    const redEq = hc.isRedoxPt
      ? `${cM}Fe³⁺(aq) + ${eCount}e⁻ → ${cM}Fe²⁺(aq)`
      : `${cM}${hc.ionFormula}(aq) + ${eCount}e⁻ → ${cM}${hc.metalFormula}(s)`;
    const net = hc.isRedoxPt
      ? `${cH2}H₂(g) + ${cM}Fe³⁺(aq) → ${hCoeff}H⁺(aq) + ${cM}Fe²⁺(aq)`
      : `${cH2}H₂(g) + ${cM}${hc.ionFormula}(aq) → ${hCoeff}H⁺(aq) + ${cM}${hc.metalFormula}(s)`;
    return { anode: oxEq, cathode: redEq, net };
  }, [hc, leftRole, rightRole]);

  const selectHalfCell = (id: HalfCellId) => {
    setSelectedId(id);
    setTestedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const resetStandard = () => {
    setConcIdx(3);
    setShePh(0);
    setSaltBridgePresent(true);
  };

  const leftConcText = shePh === 0 ? '1.0 M' : `pH ${shePh.toFixed(1)}`;
  const rightConcText = formatConcLabel(concOrRatio, hc.isRedoxPt);
  const cellNotation = `Pt(s) | H₂(g, 1 bar) | H⁺(aq, ${leftConcText}) || ${hc.cellRightNotation(rightConcText)}`;

  return (
    <div className="space-y-5">
      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Animated Bench SVG */}
        <section className="lg:col-span-7 space-y-3.5">
          <div className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Potentiometer Bench · <span className="normal-case">298 K · E°(SHE) = 0.00 V</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowConvCurrent((c) => !c)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-mono font-semibold cursor-pointer ${
                    showConvCurrent
                      ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                  }`}
                >
                  Conv. Current I: {showConvCurrent ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => setSaltBridgePresent((s) => !s)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer ${
                    !saltBridgePresent
                      ? 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#DC2626] dark:text-rose-400'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-200 hover:border-[#DC2626]'
                  }`}
                >
                  <Unplug className="w-3 h-3" />
                  <span>{saltBridgePresent ? 'Remove Salt Bridge' : 'Insert Salt Bridge'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#0F1115] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
              <ElectrochemistryBenchSVG
                mode="she"
                leftIsShe={true}
                leftHalfCell={null}
                rightHalfCell={hc}
                leftConcLabel={leftConcText}
                rightConcLabel={rightConcText}
                shePh={shePh}
                measuredVoltage={eMeasured}
                leftRole={leftRole}
                rightRole={rightRole}
                saltBridgePresent={saltBridgePresent}
                saltBridgeType={saltBridgeType}
                showConvCurrent={showConvCurrent}
              />
            </div>

            {hc.saltBridgeNote && (
              <div className="rounded-2xl bg-[#FFFBEB] dark:bg-[#2B1F11] border border-[#FDE68A] dark:border-[#5D411E] px-3.5 py-2.5 flex items-center gap-2 text-xs font-mono text-[#92400E] dark:text-amber-200">
                <Info className="w-4 h-4 shrink-0" />
                <span>{hc.saltBridgeNote}</span>
              </div>
            )}

            {!saltBridgePresent && (
              <div className="rounded-2xl bg-[#FEF2F2] dark:bg-[#2A1418] border border-[#FECACA] dark:border-[#5D2930] px-3.5 py-2.5 text-xs font-mono font-semibold text-[#B91C1C] dark:text-rose-300">
                Salt bridge removed! Circuit is open (0.00 V) — ion charge buildup halts electron flow immediately.
              </div>
            )}
          </div>
        </section>

        {/* Right: Controls & Live Chemistry Ledger */}
        <aside className="lg:col-span-5 space-y-4">
          {/* Element Selector Grid */}
          <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
                Select Test Half-Cell (10)
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-[#112620] text-[#047857] dark:text-emerald-300 font-bold text-[10.5px] tabular-nums">
                Tested: {testedIds.size} / 10
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-1.5 font-mono">
              {HALF_CELLS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectHalfCell(item.id)}
                    className={`px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold min-w-0 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                        style={{ backgroundColor: item.dotColor }}
                      />
                      <span className="truncate">{item.symbol}</span>
                    </span>
                    <span className="text-[10.5px] tabular-nums opacity-85 shrink-0">
                      {fmtSigned(item.e0, 2)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nernst Concentration Controls */}
          <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold text-[10.5px]">
                Nernst Conditions <span className="normal-case">(298 K)</span>
              </span>
              <button
                type="button"
                onClick={resetStandard}
                className="text-[10.5px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Reset Standard (1 M, pH 0)
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-stone-600 dark:text-stone-300 font-semibold">
                  {hc.isRedoxPt ? '[Fe³⁺] / [Fe²⁺] Ratio' : `[${hc.ionFormula}] Concentration`}
                </span>
                <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {rightConcText} {concIdx === 3 && '(Std)'}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={concIdx}
                onChange={(e) => setConcIdx(Number(e.target.value))}
                aria-label="Test half-cell concentration slider"
                className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
              />
              <div className="flex justify-between text-[9px] text-stone-400">
                {(hc.isRedoxPt ? ['0.01', '0.1', '1.0', '10', '100'] : ['0.001', '0.01', '0.1', '1.0', '2.0']).map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <div className="flex justify-between">
                <span className="text-stone-600 dark:text-stone-300 font-semibold">SHE Acid pH</span>
                <span className="font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                  pH {shePh.toFixed(1)} · E(SHE) = {fmtV(eShe, true)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={7}
                step={0.5}
                value={shePh}
                onChange={(e) => setShePh(Number(e.target.value))}
                aria-label="SHE acid solution pH slider"
                className="w-full accent-[#047857] dark:accent-emerald-400"
              />
            </div>
          </div>

          {/* Live Chemistry & Thermodynamics Ledger */}
          <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3 font-mono text-xs">
            <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] px-3 py-2 text-[10.5px] sm:text-[11px] overflow-x-auto whitespace-nowrap text-[#1A1918] dark:text-[#F5F3EF]">
              {cellNotation}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5">
                <div className="text-[9.5px] text-stone-500">
                  {isStandard ? 'E°cell = E°R − E°L' : 'Live Nernst EMF'}
                </div>
                <div className={`text-base font-bold tabular-nums ${eMeasured < 0 ? 'text-[#B45309] dark:text-amber-300' : 'text-[#047857] dark:text-emerald-400'}`}>
                  {saltBridgePresent ? fmtV(eMeasured, true) : '0.00 V'}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5">
                <div className="text-[9.5px] text-stone-500">ΔrG° (Spontaneous)</div>
                <div className="text-base font-bold tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  {fmtSigned(gibbsKj, 1)} kJ mol⁻¹
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] pt-1 border-t border-[#E5E0D8] dark:border-[#2E323B]">
              <div>
                <span className="text-[#B45309] dark:text-amber-300 font-bold">Anode (Ox): </span>
                <span className="text-[#1A1918] dark:text-[#F5F3EF]">{halfText.anode}</span>
              </div>
              <div>
                <span className="text-[#047857] dark:text-emerald-300 font-bold">Cathode (Red): </span>
                <span className="text-[#1A1918] dark:text-[#F5F3EF]">{halfText.cathode}</span>
              </div>
              <div className="pt-1 text-[#1D4ED8] dark:text-[#93C5FD] font-semibold">
                Net: {halfText.net}
              </div>
            </div>
            <div className="text-[10.5px] font-sans text-stone-500 dark:text-stone-400">
              Spontaneous EMF = <strong>{fmtV(eSpontaneous, true)}</strong> · Standard E°({hc.coupleLabel}) = <strong>{fmtV(e0Measured, true)}</strong> · n = {hc.n}
            </div>
          </div>
        </aside>
      </div>

      {/* Interactive Mini Electrochemical Series Ruler */}
      <section className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
              NCERT Table 2.1 · <span className="normal-case">Electrochemical Series (E° in V)</span>
            </div>
            <h2 className="text-base font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              Strongest Reducing Agent (Mg) ← SHE (0.00 V) → Strongest Oxidizing Agent (Au³⁺)
            </h2>
          </div>
          <span className="text-stone-500 dark:text-stone-400">Click any element to measure</span>
        </div>

        <div className="relative pt-4 pb-2 overflow-x-auto">
          <div className="min-w-[660px] flex items-center justify-between gap-1.5 relative">
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-amber-400 via-sky-400 to-rose-500 opacity-50" />
            {[...HALF_CELLS.slice(0, 6), null, ...HALF_CELLS.slice(6)].map((item, idx) => {
              if (!item) {
                return (
                  <div
                    key={`she-${idx}`}
                    className="relative z-10 px-2.5 py-2 rounded-xl bg-[#0F172A] text-sky-300 border-2 border-sky-400 font-mono text-center shrink-0"
                  >
                    <div className="text-[10px] font-bold">SHE</div>
                    <div className="text-[9.5px]">0.00 V</div>
                  </div>
                );
              }
              const active = item.id === selectedId;
              const tested = testedIds.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectHalfCell(item.id)}
                  className={`relative z-10 px-2 py-1.5 rounded-xl border font-mono text-center transition-transform cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] scale-105'
                      : tested
                        ? 'bg-[#ECFDF5] dark:bg-[#112620] text-[#047857] dark:text-emerald-300 border-[#A7F3D0] dark:border-[#245746]'
                        : 'bg-white dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                  }`}
                >
                  <div className="text-[10px] font-bold whitespace-nowrap">{item.symbol}</div>
                  <div className="text-[9px] tabular-nums opacity-85">{fmtSigned(item.e0, 2)}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

// =========================================================================
// TAB 2 — PAIR ANY TWO HALF-CELLS (GALVANIC CELL BUILDER)
// =========================================================================
const PairCellsTab: React.FC = () => {
  const [idA, setIdA] = useState<HalfCellId>('Zn');
  const [idB, setIdB] = useState<HalfCellId>('Cu');
  const [concIdxA, setConcIdxA] = useState<number>(3);
  const [concIdxB, setConcIdxB] = useState<number>(3);
  const [saltBridgePresent, setSaltBridgePresent] = useState<boolean>(true);
  const [showConvCurrent, setShowConvCurrent] = useState<boolean>(false);

  const hcA = HALF_CELLS_BY_ID[idA];
  const hcB = HALF_CELLS_BY_ID[idB];
  const concA = hcA.isRedoxPt ? RATIO_STOPS[concIdxA] : CONC_STOPS[concIdxA];
  const concB = hcB.isRedoxPt ? RATIO_STOPS[concIdxB] : CONC_STOPS[concIdxB];

  // Automatically place lower E° half-cell on LEFT as Anode (−)
  const swapOrder = hcA.e0 > hcB.e0;
  const anode = swapOrder ? hcB : hcA;
  const cathode = swapOrder ? hcA : hcB;
  const anodeConc = swapOrder ? concB : concA;
  const cathodeConc = swapOrder ? concA : concB;

  const isSame = anode.id === cathode.id;
  const eAnode = evalHalfCellPotential(anode, anodeConc);
  const eCathode = evalHalfCellPotential(cathode, cathodeConc);
  const e0Cell = cathode.e0 - anode.e0;
  const eCell = eCathode - eAnode;

  const balanced = useMemo(() => buildBalancedNetEquation(anode, cathode), [anode, cathode]);
  const gibbsKj = (-balanced.nTotal * FARADAY_C * e0Cell) / 1000;
  const logKc = (balanced.nTotal * e0Cell) / NERNST_FACTOR_298;

  const saltBridgeType: 'KCl' | 'KNO3' =
    anode.id === 'Ag' || cathode.id === 'Ag' ? 'KNO3' : 'KCl';

  const anodeConcText = formatConcLabel(anodeConc, anode.isRedoxPt);
  const cathodeConcText = formatConcLabel(cathodeConc, cathode.isRedoxPt);
  const cellNotation = `${anode.cellLeftNotation(anodeConcText)} || ${cathode.cellRightNotation(cathodeConcText)}`;

  const applyPreset = (a: HalfCellId, b: HalfCellId) => {
    setIdA(a);
    setIdB(b);
    setConcIdxA(3);
    setConcIdxB(3);
    setSaltBridgePresent(true);
  };

  return (
    <div className="space-y-5">
      {/* 1-Click NCERT Presets */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="text-[10.5px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold mr-1">
          NCERT Presets:
        </span>
        {[
          { label: 'Daniell Cell (Zn–Cu)', a: 'Zn' as HalfCellId, b: 'Cu' as HalfCellId },
          { label: 'Cu–Ag Cell', a: 'Cu' as HalfCellId, b: 'Ag' as HalfCellId },
          { label: 'Mg–Fe Cell', a: 'Mg' as HalfCellId, b: 'Fe' as HalfCellId },
          { label: 'Zn–Ag Cell', a: 'Zn' as HalfCellId, b: 'Ag' as HalfCellId },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.a, p.b)}
            className={`px-3 py-1.5 rounded-full border font-semibold cursor-pointer transition-colors ${
              ((idA === p.a && idB === p.b) || (idA === p.b && idB === p.a))
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
              Spontaneous Galvanic Cell · <span className="normal-case">Lower E° = Anode (Left)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setShowConvCurrent((c) => !c)}
                className={`px-3 py-1 rounded-full border text-[11px] font-mono font-semibold cursor-pointer ${
                  showConvCurrent
                    ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                }`}
              >
                Conv. I: {showConvCurrent ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={() => setSaltBridgePresent((s) => !s)}
                className="px-3 py-1 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] text-[11px] font-mono font-bold text-stone-700 dark:text-stone-200 cursor-pointer"
              >
                {saltBridgePresent ? 'Remove Salt Bridge' : 'Insert Salt Bridge'}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#0F1115] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
            <ElectrochemistryBenchSVG
              mode="pair"
              leftIsShe={false}
              leftHalfCell={anode}
              rightHalfCell={cathode}
              leftConcLabel={anodeConcText}
              rightConcLabel={cathodeConcText}
              shePh={0}
              measuredVoltage={eCell}
              leftRole={isSame || Math.abs(eCell) < 0.004 ? 'neutral' : 'anode'}
              rightRole={isSame || Math.abs(eCell) < 0.004 ? 'neutral' : 'cathode'}
              saltBridgePresent={saltBridgePresent}
              saltBridgeType={saltBridgeType}
              showConvCurrent={showConvCurrent}
            />
          </div>

          {saltBridgeType === 'KNO3' && (
            <div className="rounded-2xl bg-[#FFFBEB] dark:bg-[#2B1F11] border border-[#FDE68A] dark:border-[#5D411E] px-3.5 py-2 flex items-center gap-2 text-xs font-mono text-[#92400E] dark:text-amber-200">
              <Info className="w-4 h-4 shrink-0" />
              <span>KNO₃ used instead of KCl to avoid AgCl precipitate!</span>
            </div>
          )}
        </section>

        <aside className="lg:col-span-5 space-y-4 font-mono text-xs">
          {/* Electrode Selectors */}
          <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1.5">
                <span className="block text-[10.5px] uppercase tracking-wider text-stone-500 font-bold">
                  Electrode A
                </span>
                <select
                  value={idA}
                  onChange={(e) => setIdA(e.target.value as HalfCellId)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-bold text-[#1A1918] dark:text-[#F5F3EF]"
                >
                  {HALF_CELLS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.coupleLabel} ({fmtSigned(item.e0, 2)} V)
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="block text-[10.5px] uppercase tracking-wider text-stone-500 font-bold">
                  Electrode B
                </span>
                <select
                  value={idB}
                  onChange={(e) => setIdB(e.target.value as HalfCellId)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-bold text-[#1A1918] dark:text-[#F5F3EF]"
                >
                  {HALF_CELLS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.coupleLabel} ({fmtSigned(item.e0, 2)} V)
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Sliders for A and B concentrations */}
            <div className="space-y-2.5 pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B]">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-stone-600 dark:text-stone-300 font-semibold">
                    [{hcA.isRedoxPt ? 'Fe³⁺/Fe²⁺' : hcA.ionFormula}] (A)
                  </span>
                  <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA]">{formatConcLabel(concA, hcA.isRedoxPt)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={concIdxA}
                  onChange={(e) => setConcIdxA(Number(e.target.value))}
                  aria-label="Electrode A concentration"
                  className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-stone-600 dark:text-stone-300 font-semibold">
                    [{hcB.isRedoxPt ? 'Fe³⁺/Fe²⁺' : hcB.ionFormula}] (B)
                  </span>
                  <span className="font-bold text-[#047857] dark:text-emerald-400">{formatConcLabel(concB, hcB.isRedoxPt)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={concIdxB}
                  onChange={(e) => setConcIdxB(Number(e.target.value))}
                  aria-label="Electrode B concentration"
                  className="w-full accent-[#047857] dark:accent-emerald-400"
                />
              </div>
            </div>
          </div>

          {/* Balanced Equation & Nernst Readout Card */}
          <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3">
            <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] px-3 py-2 text-[10.5px] overflow-x-auto whitespace-nowrap">
              {cellNotation}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] p-2.5">
                <div className="text-[9.5px] text-[#047857] dark:text-emerald-300">Live Ecell (Nernst)</div>
                <div className="text-lg font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                  {saltBridgePresent ? fmtV(eCell, true) : '0.00 V'}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5">
                <div className="text-[9.5px] text-stone-500">Standard E°cell</div>
                <div className="text-lg font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                  {fmtV(e0Cell, true)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5">
                <div className="text-[9.5px] text-stone-500">ΔrG° = −nFE°cell</div>
                <div className="text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {fmtSigned(gibbsKj, 1)} kJ mol⁻¹
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5">
                <div className="text-[9.5px] text-stone-500">log₁₀ Kc (at 298 K)</div>
                <div className="text-sm font-bold text-[#6D28D9] dark:text-violet-300 tabular-nums">
                  {logKc.toFixed(2)} (n = {balanced.nTotal})
                </div>
              </div>
            </div>

            {isSame ? (
              <div className="text-xs text-stone-500 dark:text-stone-400 font-sans">
                Select two different half-cells to build a spontaneous galvanic cell.
              </div>
            ) : (
              <div className="space-y-1.5 text-[11px] pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B]">
                <div>
                  <span className="text-[#B45309] dark:text-amber-300 font-bold">Anode (−): </span>
                  {balanced.anodeHalf}
                </div>
                <div>
                  <span className="text-[#047857] dark:text-emerald-300 font-bold">Cathode (+): </span>
                  {balanced.cathodeHalf}
                </div>
                <div className="text-[#1D4ED8] dark:text-[#93C5FD] font-semibold">
                  Net: {balanced.netEquation}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

// =========================================================================
// TAB 3 — 10 CBSE SHE & EMF DRILL QUESTIONS
// =========================================================================
const SheDrillTab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState('');
  const [numericVal, setNumericVal] = useState('');
  const [showSol, setShowSol] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [progress, setProgress] = useState<SavedProgress>(() => loadDrillProgress());

  const q = SHE_DRILL_QUESTIONS[idx];
  const masteredCount = useMemo(
    () => Object.values(progress).filter((p) => p.correct).length,
    [progress]
  );

  const goTo = (nextIdx: number) => {
    setIdx(nextIdx);
    setSelectedOpt('');
    setNumericVal('');
    setShowSol(false);
    setFeedback(null);
  };

  const handleVerify = () => {
    let ok = false;
    if (q.inputMode === 'mcq') {
      if (!selectedOpt) {
        setFeedback({ ok: false, msg: 'Choose an option first.' });
        return;
      }
      ok = selectedOpt === q.correctOptionId;
    } else {
      const cleaned = numericVal.trim().replace('−', '-').replace('+', '');
      const parsed = Number(cleaned);
      if (cleaned === '' || Number.isNaN(parsed)) {
        setFeedback({ ok: false, msg: 'Enter a valid numeric answer (include minus sign if negative).' });
        return;
      }
      ok =
        q.correctValue !== undefined &&
        q.tolerance !== undefined &&
        Math.abs(parsed - q.correctValue) <= q.tolerance;
    }

    if (ok) {
      setFeedback({ ok: true, msg: `Correct! ${q.keyReadout}` });
      setShowSol(true);
    } else {
      setFeedback({ ok: false, msg: 'Not quite — double-check sign and units, or reveal the worked solution.' });
    }

    const updated = { ...progress, [q.id]: { correct: ok } };
    setProgress(updated);
    saveDrillProgress(updated);
  };

  const resetAll = () => {
    setProgress({});
    saveDrillProgress({});
    goTo(0);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300 font-bold tabular-nums">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Mastered: {masteredCount} / {SHE_DRILL_QUESTIONS.length}</span>
          </span>
          {Object.keys(progress).length > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:text-[#B91C1C] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Score</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {SHE_DRILL_QUESTIONS.map((item, i) => {
            const st = progress[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(i)}
                className={`min-w-[46px] px-2.5 py-1.5 rounded-xl border font-bold cursor-pointer ${
                  i === idx
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : st?.correct
                      ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                      : st && !st.correct
                        ? 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>
      </div>

      <article className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
            {q.code} · {q.tag}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[10.5px] text-stone-600 dark:text-stone-300">
            {q.inputMode === 'mcq' ? 'MCQ' : 'Numerical'}
          </span>
        </div>

        <p className="text-sm sm:text-base text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed font-medium">
          {q.prompt}
        </p>

        {q.inputMode === 'mcq' && q.options ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {q.options.map((opt) => {
              const selected = selectedOpt === opt.id;
              const isRight = showSol && opt.id === q.correctOptionId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOpt(opt.id)}
                  className={`text-left px-4 py-3 rounded-2xl border text-xs sm:text-sm font-mono transition-colors cursor-pointer ${
                    isRight
                      ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#047857] dark:border-emerald-400 text-[#065F46] dark:text-emerald-200 font-bold'
                      : selected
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
          <div className="max-w-md space-y-1.5 font-mono">
            <label htmlFor="she-drill-numeric" className="block text-[11px] uppercase tracking-wider text-stone-500 font-semibold">
              {q.numericLabel} <span className="normal-case">({q.numericUnit})</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                id="she-drill-numeric"
                type="text"
                inputMode="text"
                value={numericVal}
                onChange={(e) => setNumericVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleVerify();
                }}
                placeholder={q.numericPlaceholder}
                className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-sm font-bold text-[#1A1918] dark:text-[#F5F3EF] focus:outline-none focus:border-[#1D4ED8]"
              />
              <span className="text-xs text-stone-500 whitespace-nowrap">{q.numericUnit}</span>
            </div>
          </div>
        )}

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
            onClick={() => setShowSol((s) => !s)}
            className="min-h-[42px] px-4 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] text-xs font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showSol ? 'Hide Solution' : 'Show Solution'}</span>
          </button>
        </div>

        {feedback && (
          <div
            className={`rounded-2xl px-4 py-3 border text-xs font-mono font-semibold flex items-start gap-2 ${
              feedback.ok
                ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                : 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
            }`}
          >
            {feedback.ok ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{feedback.msg}</span>
          </div>
        )}

        {showSol && (
          <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-4 space-y-2 text-xs">
            <div className="font-mono font-bold text-[#1E3A8A] dark:text-[#93C5FD]">{q.keyReadout}</div>
            <ol className="list-decimal list-inside space-y-1 text-stone-700 dark:text-stone-200 leading-relaxed">
              {q.steps.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ol>
            <div className="pt-2 border-t border-[#C9DCF0] dark:border-[#2C4663] text-[#1E4E79] dark:text-[#BFDBFE]">
              <strong>NCERT Note:</strong> {q.examNote}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => goTo(Math.max(0, idx - 1))}
            className="min-h-[38px] px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <span className="text-stone-500 tabular-nums">{idx + 1} / {SHE_DRILL_QUESTIONS.length}</span>
          <button
            type="button"
            disabled={idx === SHE_DRILL_QUESTIONS.length - 1}
            onClick={() => goTo(Math.min(SHE_DRILL_QUESTIONS.length - 1, idx + 1))}
            className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next Question</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </article>
    </div>
  );
};

// =========================================================================
// MAIN PAGE: ELECTROCHEMISTRY SHE HALF-CELL EMF LAB
// =========================================================================
export const SheHalfCellLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('she');

  useEffect(() => {
    const prev = document.title;
    document.title = 'Electrochemistry SHE Half-Cell EMF Lab | ChemAtelier';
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
            SHE Half-Cell <span className="normal-case">E°</span> Lab
          </span>
        </div>

        <Link
          to="/wing/12?chapter=c12-ch2"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#1D4ED8]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Class XII Ch 2 Notes</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            <Sparkles className="w-3 h-3" />
            <span>Class XII · Ch 2 · Electrochemistry</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            NCERT Table 2.1 · SHE &amp; Nernst Equation
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Electrochemistry SHE Half-Cell EMF Lab
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Measure standard reduction potentials (E°) for 10 NCERT half-cells against the Standard Hydrogen Electrode (SHE), watch live H₂ bubbling, e⁻ flow, and salt-bridge ion migration, pair any two half-cells with Nernst sliders, and drill 10 board-level EMF problems.
        </p>
      </header>

      {/* Top 3-Tab Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'she', label: 'Measure E° with SHE', icon: FlaskConical },
            { id: 'pair', label: 'Pair Any Two Half-Cells', icon: BatteryCharging },
            { id: 'drill', label: 'CBSE EMF & Series Drill (10)', icon: Zap },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'she' && <SheMeasurementTab />}
      {activeTab === 'pair' && <PairCellsTab />}
      {activeTab === 'drill' && <SheDrillTab />}
    </div>
  );
};
