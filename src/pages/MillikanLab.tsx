import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardPlus,
  Database,
  Eye,
  Power,
  RotateCcw,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

// Exact physical constants (SI units)
const DELTA_RHO = 880; // (ρ_oil − ρ_air) kg m⁻³
const G_ACCEL = 9.8; // m s⁻²
const D_PLATE = 0.01; // 1.00 cm = 0.010 m
const ETA_AIR = 1.81e-5; // Pa·s
const E_CHARGE = 1.602e-19; // C
const E_OVER_M = 1.7588e11; // C kg⁻¹ (Thomson's specific charge)

interface OilDrop {
  rMeters: number; // radius in m (0.65–1.35 μm)
  massKg: number;
  weightN: number;
  hiddenN: number; // integer electron count
}

interface RecordedDrop {
  id: number;
  mass15Kg: number; // ×10⁻¹⁵ kg
  balanceV: number; // V
  measuredQ19: number; // |q| in ×10⁻¹⁹ C
  trueN: number;
}

function createDropFrom(rMicron: number, hiddenN: number): OilDrop {
  const rMeters = rMicron * 1e-6;
  const massKg = (4 / 3) * Math.PI * Math.pow(rMeters, 3) * DELTA_RHO;
  const weightN = massKg * G_ACCEL;
  return { rMeters, massKg, weightN, hiddenN };
}

/**
 * Generates a realistic oil droplet (r ∈ [0.65, 1.35] μm, n ∈ {1..6}) whose
 * suspension voltage lies comfortably inside the 0–1200 V power supply range.
 */
function generateRandomDrop(): OilDrop {
  for (let attempt = 0; attempt < 60; attempt++) {
    const hiddenN = 1 + Math.floor(Math.random() * 6);
    const rMicron = 0.65 + Math.random() * 0.7;
    const drop = createDropFrom(rMicron, hiddenN);
    const vBal = (drop.weightN * D_PLATE) / (hiddenN * E_CHARGE);
    if (vBal >= 95 && vBal <= 1135) {
      return drop;
    }
  }
  return createDropFrom(0.84, 3);
}

const SAMPLE_DROPS: RecordedDrop[] = [
  { id: 1, mass15Kg: 1.03, balanceV: 628, measuredQ19: 1.61, trueN: 1 },
  { id: 2, mass15Kg: 2.34, balanceV: 718, measuredQ19: 3.19, trueN: 2 },
  { id: 3, mass15Kg: 3.55, balanceV: 722, measuredQ19: 4.82, trueN: 3 },
  { id: 4, mass15Kg: 5.08, balanceV: 779, measuredQ19: 6.39, trueN: 4 },
  { id: 5, mass15Kg: 6.95, balanceV: 848, measuredQ19: 8.03, trueN: 5 },
];

// Estimate elementary charge via best-fit integer multiple (simple GCD minimization)
function estimateElementaryCharge19(drops: RecordedDrop[]): number {
  if (drops.length === 0) return 1.602;
  let bestE = 1.602;
  let bestErr = Infinity;
  for (let candidate = 1.45; candidate <= 1.75; candidate += 0.002) {
    let err = 0;
    for (const d of drops) {
      const n = Math.max(1, Math.round(d.measuredQ19 / candidate));
      err += Math.pow(d.measuredQ19 / n - candidate, 2);
    }
    if (err < bestErr) {
      bestErr = err;
      bestE = candidate;
    }
  }
  return bestE;
}

// =========================================================================
// MAIN PAGE: MILLIKAN'S OIL DROP EXPERIMENT
// =========================================================================
export const MillikanLab: React.FC = () => {
  const [drop, setDrop] = useState<OilDrop>(() => createDropFrom(0.82, 3));
  const [fieldOn, setFieldOn] = useState<boolean>(true);
  const [voltage, setVoltage] = useState<number>(360);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [xrayFlash, setXrayFlash] = useState<boolean>(false);
  const [dropY, setDropY] = useState<number>(0); // normalized vertical position in microscope [-1, +1]
  const [recorded, setRecorded] = useState<RecordedDrop[]>([]);
  const [revealGcd, setRevealGcd] = useState<boolean>(false);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);

  const flashTimerRef = useRef<number | null>(null);
  const nextDropIdRef = useRef<number>(1);

  useEffect(() => {
    const prev = document.title;
    document.title = "Millikan's Oil Drop Experiment | ChemAtelier";
    return () => {
      document.title = prev;
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const absQ = drop.hiddenN * E_CHARGE;
  const feN = fieldOn ? absQ * (voltage / D_PLATE) : 0;
  const netDownN = drop.weightN - feN; // > 0 downward, < 0 upward
  const imbalanceFrac = Math.abs(feN - drop.weightN) / drop.weightN;
  const isSuspended = fieldOn && imbalanceFrac < 0.015;
  const exactBalanceV = (drop.weightN * D_PLATE) / absQ;

  // Stokes terminal drift velocity (m/s → mm/s)
  const rawStokesMs = netDownN / (6 * Math.PI * ETA_AIR * drop.rMeters);
  const displayedVelMmS = isSuspended ? 0 : rawStokesMs * 1000;

  // Smooth droplet motion animation inside microscope reticle
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!isSuspended) {
        // Scale physical velocity to pleasant microscope reticle motion (clamped so it's readable)
        const visualSpeed = Math.max(-1.1, Math.min(1.1, (rawStokesMs * 1000) * 6.5));
        setDropY((prev) => {
          let next = prev + visualSpeed * dt;
          if (next > 0.92) next = -0.82;
          if (next < -0.92) next = 0.82;
          return next;
        });
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [rawStokesMs, isSuspended]);

  const handleSprayNewDrop = useCallback(() => {
    const next = generateRandomDrop();
    setDrop(next);
    setDropY(-0.35);
    setLastFeedback('New droplet injected! Adjust Voltage V until mg and Fₑ balance.');
  }, []);

  const handleXrayPulse = () => {
    setDrop((prev) => ({
      ...prev,
      hiddenN: Math.min(8, prev.hiddenN + 1),
    }));
    setXrayFlash(true);
    setLastFeedback('X-ray pulse ionised air (+1 e⁻ captured) — upward electrostatic force jumped!');
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setXrayFlash(false), 550);
  };

  const handleAutoSuspend = () => {
    setFieldOn(true);
    setVoltage(Math.max(0, Math.min(1200, Math.round(exactBalanceV))));
    setLastFeedback('Auto-suspended! Observe equal vector lengths: Fₑ = mg.');
  };

  const handleRecordDrop = () => {
    if (!isSuspended || voltage <= 0) return;
    const measuredQ19 = ((drop.weightN * D_PLATE) / voltage) * 1e19;
    const entry: RecordedDrop = {
      id: nextDropIdRef.current++,
      mass15Kg: Number((drop.massKg * 1e15).toFixed(2)),
      balanceV: Math.round(voltage),
      measuredQ19: Number(measuredQ19.toFixed(2)),
      trueN: drop.hiddenN,
    };
    setRecorded((prev) => [...prev, entry]);
    setLastFeedback(`Recorded Drop #${entry.id}: q = ${entry.measuredQ19.toFixed(2)} × 10⁻¹⁹ C.`);
  };

  const handleLoadSamples = () => {
    setRecorded(SAMPLE_DROPS.map((s) => ({ ...s })));
    nextDropIdRef.current = 6;
    setLastFeedback('Loaded 5 sample drops — click "Reveal Elementary Charge (GCD)" to discover q = ne!');
  };

  const handleClearLog = () => {
    setRecorded([]);
    setRevealGcd(false);
    nextDropIdRef.current = 1;
    setLastFeedback(null);
  };

  const estE19 = useMemo(() => estimateElementaryCharge19(recorded), [recorded]);

  // Dynamic Free-Body Vector Arrow Lengths (px inside microscope view)
  const mgArrowLen = 50;
  const feArrowLen = Math.min(82, Math.max(0, (feN / drop.weightN) * mgArrowLen));
  const dropletSvgY = 152 + dropY * 68;

  // Quantization SVG Plot scaling (vertical 0 to 10 × 10⁻¹⁹ C, generous padding)
  const plotW = 360;
  const plotH = 220;
  const pLeft = 52;
  const pRight = 22;
  const pTop = 20;
  const pBottom = 36;
  const innerW = plotW - pLeft - pRight;
  const innerH = plotH - pTop - pBottom;
  const qToY = (q19: number) => pTop + innerH - (Math.min(10, Math.max(0, q19)) / 10) * innerH;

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
            Millikan Oil Drop Lab
          </span>
        </div>

        <Link
          to="/labs/photoelectric-effect"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#6D28D9] dark:text-violet-300 hover:border-[#6D28D9]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Next: Photoelectric Effect</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            <Sparkles className="w-3 h-3" />
            <span>Class XI · Ch 2 · Structure of Atom</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Charge Quantization · q = ne
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Millikan’s Oil Drop Experiment
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Balance downward gravity (mg) against upward electrostatic force (Fₑ = qE) to suspend charged oil droplets mid-air. Record multiple droplets, run the X-ray ionizer, and uncover the elementary quantum of charge e = 1.602 × 10⁻¹⁹ C.
        </p>
      </header>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Main Panel: Chamber + Microscope Reticule + Controls */}
        <section className="lg:col-span-7 space-y-4">
          <div className="rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
            {/* Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full border font-bold inline-flex items-center gap-1.5 whitespace-nowrap ${
                    isSuspended
                      ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                      : 'bg-[#FFFBEB] dark:bg-[#2B1F11] border-[#FDE68A] dark:border-[#5D411E] text-[#B45309] dark:text-amber-300'
                  }`}
                >
                  {isSuspended ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Target className="w-3.5 h-3.5" />}
                  <span>
                    {isSuspended
                      ? 'Suspended ✓'
                      : !fieldOn
                        ? 'Field OFF — Falling'
                        : netDownN > 0
                          ? 'Drifting Down ↓'
                          : 'Rising Up ↑'}
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 tabular-nums whitespace-nowrap">
                  v = {displayedVelMmS >= 0 ? displayedVelMmS.toFixed(3) : `−${Math.abs(displayedVelMmS).toFixed(3)}`} mm/s
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowVectors((s) => !s)}
                className="px-3 py-1 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] text-[11px] font-semibold text-stone-700 dark:text-stone-300 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#1D4ED8]"
              >
                <Eye className="w-3 h-3" />
                <span>Force Vectors: {showVectors ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Split-Stage Chamber Cross-Section + Viewing Microscope Reticule */}
            <div className="rounded-[20px] border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#0F1115] p-2 sm:p-3">
              <svg
                viewBox="0 0 600 304"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Millikan oil drop chamber cross-section zoomed into viewing microscope reticule"
              >
                <defs>
                  <clipPath id="microscope-clip">
                    <circle cx="448" cy="152" r="108" />
                  </clipPath>
                  <radialGradient id="drop-glow" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="65%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#92400E" />
                  </radialGradient>
                </defs>

                {/* Left: Chamber Cross-Section */}
                <text x="148" y="24" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-bold">
                  Chamber Cross-Section (d = 1.00 cm)
                </text>

                {/* Outer chamber frame */}
                <rect
                  x="36"
                  y="40"
                  width="224"
                  height="224"
                  rx="14"
                  className="fill-white/70 dark:fill-[#161920] stroke-stone-300 dark:stroke-stone-700"
                  strokeWidth="2"
                />

                {/* Atomizer nozzle at top-left */}
                <rect x="64" y="34" width="28" height="22" rx="4" className="fill-stone-500 dark:fill-stone-600" />
                <line x1="78" y1="56" x2="78" y2="70" className="stroke-amber-500" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="72" cy="78" r="2" className="fill-amber-500/80" />
                <circle cx="84" cy="76" r="2" className="fill-amber-500/80" />
                <circle cx="79" cy="84" r="2" className="fill-amber-500/80" />
                <text x="78" y="286" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                  Atomizer Mist → Pinhole
                </text>

                {/* Upper (+) Brass Plate */}
                <rect x="52" y="92" width="192" height="18" rx="4" className="fill-[#D97706] dark:fill-amber-500 stroke-[#92400E]" strokeWidth="1.4" />
                <circle cx="148" cy="101" r="4" className="fill-[#FAF8F6] dark:fill-[#0F1115]" />
                <text x="232" y="105" textAnchor="end" className="fill-white font-mono text-[12px] font-bold">
                  +
                </text>

                {/* Electric Field Lines E (when ON) */}
                {fieldOn &&
                  [80, 114, 148, 182, 216].map((fx) => (
                    <g key={fx} className="opacity-45">
                      <line
                        x1={fx}
                        y1="116"
                        x2={fx}
                        y2="200"
                        className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
                        strokeWidth="1.3"
                        strokeDasharray="4 4"
                      />
                      <polygon
                        points={`${fx},204 ${fx - 3.5},196 ${fx + 3.5},196`}
                        className="fill-[#0284C7] dark:fill-[#38BDF8]"
                      />
                    </g>
                  ))}

                {/* Lower (−) Brass Plate */}
                <rect x="52" y="208" width="192" height="18" rx="4" className="fill-[#92400E] dark:fill-amber-700 stroke-[#78350F]" strokeWidth="1.4" />
                <text x="232" y="221" textAnchor="end" className="fill-white font-mono text-[12px] font-bold">
                  −
                </text>

                {/* X-Ray Source Nozzle on left wall */}
                <rect x="14" y="148" width="24" height="20" rx="3" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
                <text x="26" y="182" textAnchor="middle" className="fill-[#0284C7] dark:fill-[#38BDF8] font-mono text-[8.5px] font-bold">
                  X-ray
                </text>
                {xrayFlash && (
                  <polygon
                    points="38,152 246,136 246,184 38,164"
                    fill="#38BDF8"
                    fillOpacity="0.38"
                  />
                )}

                {/* Tiny droplet inside chamber */}
                <circle
                  cx="148"
                  cy={159 + dropY * 32}
                  r="4.5"
                  fill="url(#drop-glow)"
                />

                {/* Dashed Zoom Cone from chamber center to microscope */}
                <line x1="164" y1="146" x2="352" y2="96" className="stroke-stone-400/70 dark:stroke-stone-500/70" strokeWidth="1.3" strokeDasharray="5 4" />
                <line x1="164" y1="172" x2="352" y2="208" className="stroke-stone-400/70 dark:stroke-stone-500/70" strokeWidth="1.3" strokeDasharray="5 4" />
                <circle cx="148" cy="159" r="19" fill="none" className="stroke-stone-500/60" strokeWidth="1.2" strokeDasharray="3 3" />

                {/* Plate Voltage Label */}
                <text x="148" y="252" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                  V = {fieldOn ? `${voltage} V` : '0 V (OFF)'} · E = {fieldOn ? (voltage / D_PLATE).toFixed(0) : '0'} V/m
                </text>

                {/* Right: Viewing Microscope Reticule */}
                <text x="448" y="24" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-bold">
                  Viewing Microscope Reticule
                </text>
                <circle
                  cx="448"
                  cy="152"
                  r="112"
                  className="fill-[#1E242D] dark:fill-[#090B0E] stroke-stone-500 dark:stroke-stone-600"
                  strokeWidth="6"
                />

                <g clipPath="url(#microscope-clip)">
                  {/* Crosshair & mm scale ticks */}
                  <line x1="340" y1="152" x2="556" y2="152" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="448" y1="44" x2="448" y2="260" stroke="#64748B" strokeWidth="1" strokeOpacity="0.6" />
                  {[-3, -2, -1, 0, 1, 2, 3].map((tick) => {
                    const ty = 152 + tick * 26;
                    return (
                      <g key={tick}>
                        <line x1="440" y1={ty} x2="456" y2={ty} stroke="#94A3B8" strokeWidth="1.2" />
                        <text x="434" y={ty + 3} textAnchor="end" fill="#94A3B8" className="font-mono text-[8.5px]">
                          {tick === 0 ? '0' : tick > 0 ? `−${tick}` : `+${Math.abs(tick)}`}
                        </text>
                      </g>
                    );
                  })}

                  {/* X-ray flash inside microscope */}
                  {xrayFlash && (
                    <rect x="336" y="40" width="224" height="224" fill="#38BDF8" fillOpacity="0.16" />
                  )}

                  {/* Glowing Amber Oil Droplet */}
                  <circle cx="448" cy={dropletSvgY} r={11 + (drop.rMeters * 1e6 - 0.65) * 8} fill="#F59E0B" fillOpacity="0.22" />
                  <circle cx="448" cy={dropletSvgY} r={7 + (drop.rMeters * 1e6 - 0.65) * 5.5} fill="url(#drop-glow)" stroke="#FEF08A" strokeWidth="1.2" />

                  {/* Dynamic Free-Body Vector Overlay */}
                  {showVectors && (
                    <g>
                      {/* Downward mg (amber) */}
                      <line
                        x1="448"
                        y1={dropletSvgY + 8}
                        x2="448"
                        y2={dropletSvgY + 8 + mgArrowLen}
                        stroke="#FBBF24"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <polygon
                        points={`448,${dropletSvgY + 14 + mgArrowLen} 443,${dropletSvgY + 5 + mgArrowLen} 453,${dropletSvgY + 5 + mgArrowLen}`}
                        fill="#FBBF24"
                      />
                      <text
                        x="460"
                        y={dropletSvgY + 26 + mgArrowLen * 0.45}
                        fill="#FDE68A"
                        className="font-mono text-[11px] font-bold"
                      >
                        mg
                      </text>

                      {/* Upward F_e = qE (cyan) */}
                      {feArrowLen > 2 && (
                        <>
                          <line
                            x1="448"
                            y1={dropletSvgY - 8}
                            x2="448"
                            y2={dropletSvgY - 8 - feArrowLen}
                            stroke="#38BDF8"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                          <polygon
                            points={`448,${dropletSvgY - 14 - feArrowLen} 443,${dropletSvgY - 5 - feArrowLen} 453,${dropletSvgY - 5 - feArrowLen}`}
                            fill="#38BDF8"
                          />
                          <text
                            x="460"
                            y={dropletSvgY - 8 - feArrowLen * 0.5}
                            fill="#7DD3FC"
                            className="font-mono text-[11px] font-bold"
                          >
                            Fₑ = qE
                          </text>
                        </>
                      )}
                    </g>
                  )}
                </g>

                <text x="448" y="286" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                  Scale: mm ticks · r = {(drop.rMeters * 1e6).toFixed(2)} μm
                </text>
              </svg>
            </div>

            {lastFeedback && (
              <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] px-4 py-2 text-xs font-mono text-[#1E3A8A] dark:text-[#BFDBFE]">
                {lastFeedback}
              </div>
            )}

            {/* Voltage & Experiment Controls */}
            <div className="space-y-4">
              <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    Plate Voltage V (0 – 1200 V)
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                      {voltage} V
                    </span>
                    <button
                      type="button"
                      onClick={() => setFieldOn((f) => !f)}
                      className={`px-3 py-1 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                        fieldOn
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316]'
                          : 'bg-white dark:bg-[#1B1D22] text-stone-600 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      <span>Field {fieldOn ? 'ON' : 'OFF'}</span>
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={1200}
                  step={1}
                  value={voltage}
                  onChange={(e) => {
                    setFieldOn(true);
                    setVoltage(Number(e.target.value));
                  }}
                  aria-label="Plate voltage in volts"
                  className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {[-10, -1, 1, 10].map((dv) => (
                      <button
                        key={dv}
                        type="button"
                        onClick={() => {
                          setFieldOn(true);
                          setVoltage((v) => Math.max(0, Math.min(1200, v + dv)));
                        }}
                        className="min-w-[52px] px-2.5 py-1.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-semibold text-stone-700 dark:text-stone-200 hover:border-[#1D4ED8] cursor-pointer"
                      >
                        {dv > 0 ? `+${dv} V` : `−${Math.abs(dv)} V`}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoSuspend}
                    className="px-3.5 py-1.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-xs font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD] cursor-pointer hover:border-[#1D4ED8]"
                  >
                    Auto-Suspend
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSprayNewDrop}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold cursor-pointer hover:opacity-90"
                >
                  Spray New Drop
                </button>
                <button
                  type="button"
                  onClick={handleXrayPulse}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#0284C7] text-white dark:bg-sky-500 dark:text-[#0F1115] text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>X-Ray Pulse (+1 e⁻)</span>
                </button>
                <button
                  type="button"
                  disabled={!isSuspended}
                  onClick={handleRecordDrop}
                  className="flex-1 min-h-[42px] px-4 py-2 rounded-full bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316] text-xs font-mono font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ClipboardPlus className="w-3.5 h-3.5" />
                  <span>Record Suspended Drop</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Readout Strip for Current Droplet */}
          <div className="grid grid-cols-3 gap-3 font-mono text-xs">
            <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-stone-500">
                Drop Mass <span className="normal-case">(m)</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap tabular-nums">
                {(drop.massKg * 1e15).toFixed(2)} × 10⁻¹⁵ kg
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-stone-500">
                Gravity <span className="normal-case">(mg)</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#B45309] dark:text-amber-300 whitespace-nowrap tabular-nums">
                {(drop.weightN * 1e14).toFixed(2)} × 10⁻¹⁴ N
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-stone-500">
                Electric Force <span className="normal-case">(Fₑ)</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#0284C7] dark:text-sky-400 whitespace-nowrap tabular-nums">
                {(feN * 1e14).toFixed(2)} × 10⁻¹⁴ N
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Charge Quantization Discovery Panel */}
        <aside className="lg:col-span-5 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
                Charge Quantization Lab <span className="normal-case">(q = ne)</span>
              </div>
              <h2 className="text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Recorded Drops &amp; Step Plot
              </h2>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={handleLoadSamples}
                className="px-3 py-1.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono font-semibold text-stone-700 dark:text-stone-300 inline-flex items-center gap-1 hover:border-[#1D4ED8] cursor-pointer"
              >
                <Database className="w-3 h-3" />
                <span>Load 5 Sample Drops</span>
              </button>
              {recorded.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearLog}
                  aria-label="Clear drop log"
                  className="p-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-stone-500 hover:text-[#B91C1C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Data Table */}
          <div className="rounded-2xl border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-[11px]">
              <thead className="bg-[#FAF8F6] dark:bg-[#121316] text-stone-600 dark:text-stone-300 border-b border-[#E5E0D8] dark:border-[#2E323B]">
                <tr>
                  <th className="px-3 py-2 font-semibold">#</th>
                  <th className="px-2.5 py-2 font-semibold">m (×10⁻¹⁵ kg)</th>
                  <th className="px-2.5 py-2 font-semibold">V (V)</th>
                  <th className="px-3 py-2 font-semibold">q = mgd/V (×10⁻¹⁹ C)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] tabular-nums">
                {recorded.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-6 text-center text-stone-500 dark:text-stone-400 font-sans text-xs">
                      Suspend a droplet and click <strong>Record Suspended Drop</strong>, or click <strong>Load 5 Sample Drops</strong>.
                    </td>
                  </tr>
                ) : (
                  recorded.map((row) => (
                    <tr key={row.id} className="bg-white dark:bg-[#1B1D22]">
                      <td className="px-3 py-2 font-bold text-stone-600 dark:text-stone-300">
                        {row.id}
                      </td>
                      <td className="px-2.5 py-2">{row.mass15Kg.toFixed(2)}</td>
                      <td className="px-2.5 py-2">{row.balanceV}</td>
                      <td className="px-3 py-2 font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                        {row.measuredQ19.toFixed(2)}
                        {revealGcd && (
                          <span className="ml-1.5 text-[10px] text-[#047857] dark:text-emerald-400">
                            (n={Math.max(1, Math.round(row.measuredQ19 / 1.602))})
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Live Quantization Step Plot SVG */}
          <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
            <svg
              viewBox={`0 0 ${plotW} ${plotH}`}
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Quantization step plot of measured oil drop charges versus multiples of e"
            >
              {/* Axes */}
              <line x1={pLeft} y1={pTop} x2={pLeft} y2={plotH - pBottom} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />
              <line x1={pLeft} y1={plotH - pBottom} x2={plotW - pRight} y2={plotH - pBottom} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.5" />

              {/* Y ticks (0..10) */}
              {[0, 2, 4, 6, 8, 10].map((v) => (
                <g key={v}>
                  <line x1={pLeft - 4} y1={qToY(v)} x2={pLeft} y2={qToY(v)} className="stroke-stone-400" strokeWidth="1.2" />
                  <text x={pLeft - 8} y={qToY(v) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    {v}
                  </text>
                </g>
              ))}

              {/* Y Axis Label */}
              <text
                x="15"
                y={pTop + innerH / 2}
                textAnchor="middle"
                transform={`rotate(-90, 15, ${pTop + innerH / 2})`}
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
              >
                |q| (×10⁻¹⁹ C)
              </text>
              <text
                x={pLeft + innerW / 2}
                y={plotH - 10}
                textAnchor="middle"
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
              >
                Recorded Drop Number
              </text>

              {/* Dashed Horizontal Quantization Levels 1e..6e when Revealed */}
              {revealGcd &&
                [1, 2, 3, 4, 5, 6].map((n) => {
                  const yVal = qToY(n * 1.602);
                  return (
                    <g key={n}>
                      <line
                        x1={pLeft}
                        y1={yVal}
                        x2={plotW - pRight}
                        y2={yVal}
                        className="stroke-[#047857] dark:stroke-emerald-400"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        strokeOpacity="0.8"
                      />
                      <text
                        x={plotW - pRight - 2}
                        y={yVal - 3}
                        textAnchor="end"
                        className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.5px] font-bold"
                      >
                        {n}e ({(n * 1.602).toFixed(2)})
                      </text>
                    </g>
                  );
                })}

              {/* Recorded Points */}
              {recorded.map((row, idx) => {
                const denom = Math.max(recorded.length + 1, 6);
                const x = pLeft + ((idx + 1) / denom) * innerW;
                const y = qToY(row.measuredQ19);
                const nEst = Math.max(1, Math.round(row.measuredQ19 / 1.602));
                return (
                  <g key={row.id}>
                    <circle cx={x} cy={y} r="5.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]" strokeWidth="1.6" />
                    <text x={x} y={plotH - pBottom + 14} textAnchor="middle" className="fill-stone-500 font-mono text-[8.5px]">
                      #{row.id}
                    </text>
                    {revealGcd && (
                      <text x={x} y={y - 9} textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.5px] font-bold">
                        {nEst}e
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <button
            type="button"
            onClick={() => setRevealGcd((r) => !r)}
            className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-mono font-bold cursor-pointer hover:opacity-90"
          >
            {revealGcd ? 'Hide Quantization Lines' : 'Reveal Elementary Charge (GCD)'}
          </button>

          {/* Revealed Elementary Charge & NCERT Electron Mass Link */}
          {revealGcd && (
            <div className="rounded-2xl bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] p-4 space-y-2 text-xs font-mono">
              <div className="font-bold text-[#047857] dark:text-emerald-300">
                Elementary Charge: e = 1.602 × 10⁻¹⁹ C (q = ne)
              </div>
              {recorded.length >= 2 && (
                <div className="text-stone-700 dark:text-stone-200">
                  Sample GCD Fit from {recorded.length} drops: <strong>{estE19.toFixed(3)} × 10⁻¹⁹ C</strong>
                </div>
              )}
              <div className="pt-2 border-t border-[#A7F3D0] dark:border-[#245746] text-stone-700 dark:text-stone-200 leading-relaxed">
                <strong className="text-[#047857] dark:text-emerald-300">NCERT Electron Mass Link:</strong>
                <div className="mt-1">
                  mₑ = e / (e/mₑ) = (1.602 × 10⁻¹⁹) / (1.7588 × 10¹¹) = <strong>9.109 × 10⁻³¹ kg</strong>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
