import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Box,
  Compass,
  Crosshair,
  Flame,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  AtomicModel,
  EnergySnapshot,
  InspectorMode,
  Rutherford3DHandle,
  Rutherford3DScene,
  RutherfordMode,
  TARGET_SPECS,
  TargetMetalId,
} from '../components/Rutherford3DScene';
import {
  Rutherford2DCanvas,
  Rutherford2DHandle,
} from '../components/Rutherford2DCanvas';

interface AngularBins {
  undeflected: number; // 0°–5°
  small: number; // 5°–30°
  moderate: number; // 30°–90°
  back: number; // 90°–180°
}

const EMPTY_BINS: AngularBins = { undeflected: 0, small: 0, moderate: 0, back: 0 };

interface EyepieceDot {
  id: number;
  x: number; // [-1..1]
  y: number;
  isBack: boolean;
}

function sampleMacroAngleDeg(z: number, kAlphaMeV: number, model: AtomicModel): number {
  if (model === 'thomson') return Math.random() * 0.45;
  const strength = Math.pow((z / kAlphaMeV) / (79 / 5.5), 2);
  const pBack = Math.min(0.015, 0.0018 * strength);
  const pMod = Math.min(0.03, 0.004 * strength);
  const pSmall = Math.min(0.08, 0.012 * strength);
  const u = Math.random();
  if (u < pBack) return 90 + Math.random() * 90;
  if (u < pBack + pMod) return 30 + Math.random() * 60;
  if (u < pBack + pMod + pSmall) return 5 + Math.random() * 25;
  return Math.random() * 5;
}

function playGeigerClick(ctxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.018);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  } catch {
    // Ignore blocked audio
  }
}

// =========================================================================
// RUTHERFORD SCATTERING LAW SVG (log₁₀ N(θ) vs. θ, 1/sin⁴(θ/2))
// =========================================================================
const RutherfordLawGraph: React.FC<{
  model: AtomicModel;
  activeAngleDeg: number;
}> = ({ model, activeAngleDeg }) => {
  const W = 400;
  const H = 225;
  const left = 52;
  const right = 20;
  const top = 18;
  const bottom = 36;
  const iw = W - left - right;
  const ih = H - top - bottom;

  const logVal = (thetaDeg: number) => {
    const t = Math.max(5, Math.min(180, thetaDeg));
    const s = Math.sin((t * Math.PI) / 360);
    return Math.log10(1 / Math.pow(s, 4)); // 0 at 180° up to ~5.44 at 5°
  };

  const yMax = 5.6;
  const xOf = (deg: number) => left + (deg / 180) * iw;
  const yOf = (lv: number) => top + ih - (Math.max(0, Math.min(yMax, lv)) / yMax) * ih;

  const pathD = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 5; deg <= 180; deg += 2) {
      pts.push(`${deg === 5 ? 'M' : 'L'} ${xOf(deg).toFixed(1)} ${yOf(logVal(deg)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const markerDeg = Math.max(5, Math.min(180, activeAngleDeg));
  const markerY = model === 'thomson' ? yOf(0.05) : yOf(logVal(markerDeg));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Rutherford scattering law curve plotting log N(theta) versus scattering angle theta"
    >
      {/* Grid */}
      {[0, 45, 90, 135, 180].map((deg) => (
        <g key={`x-${deg}`}>
          <line x1={xOf(deg)} y1={top} x2={xOf(deg)} y2={H - bottom} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          <text x={xOf(deg)} y={H - bottom + 14} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {deg}°
          </text>
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((lv) => (
        <g key={`y-${lv}`}>
          <line x1={left} y1={yOf(lv)} x2={W - right} y2={yOf(lv)} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          <text x={left - 7} y={yOf(lv) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {['10⁰', '10¹', '10²', '10³', '10⁴', '10⁵'][lv]}
          </text>
        </g>
      ))}

      {/* Axes */}
      <line x1={left} y1={top} x2={left} y2={H - bottom} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />
      <line x1={left} y1={H - bottom} x2={W - right} y2={H - bottom} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />

      {/* Labels */}
      <text x={left + iw / 2} y={H - 8} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
        Scattering Angle θ
      </text>
      <text
        x="14"
        y={top + ih / 2}
        textAnchor="middle"
        transform={`rotate(-90, 14, ${top + ih / 2})`}
        className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
      >
        Relative N(θ) (log scale)
      </text>

      {/* Theoretical Rutherford Curve */}
      <path
        d={pathD}
        fill="none"
        className={
          model === 'rutherford'
            ? 'stroke-[#D97706] dark:stroke-amber-400'
            : 'stroke-stone-400 dark:stroke-stone-600'
        }
        strokeWidth={model === 'rutherford' ? 2.6 : 1.5}
        strokeDasharray={model === 'thomson' ? '4 4' : undefined}
      />

      {/* Thomson flat near-zero dropoff indicator */}
      {model === 'thomson' && (
        <line
          x1={xOf(5)}
          y1={yOf(0.05)}
          x2={xOf(180)}
          y2={yOf(0.05)}
          className="stroke-[#EA580C] dark:stroke-orange-400"
          strokeWidth="2.4"
        />
      )}

      {/* Formula callout */}
      <text x={W - right - 4} y={top + 12} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold">
        {model === 'rutherford' ? 'N(θ) ∝ 1 / sin⁴(θ/2)' : 'Thomson: N(θ) ≈ 0 for θ > 1°'}
      </text>

      {/* Active Angle Marker */}
      <line
        x1={xOf(markerDeg)}
        y1={markerY}
        x2={xOf(markerDeg)}
        y2={H - bottom}
        className="stroke-[#DB2777] dark:stroke-pink-400"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx={xOf(markerDeg)} cy={markerY} r="7" fill="#DB2777" fillOpacity="0.25" />
      <circle
        cx={xOf(markerDeg)}
        cy={markerY}
        r="4.2"
        className="fill-[#DB2777] dark:fill-pink-400 stroke-white dark:stroke-[#121316]"
        strokeWidth="1.5"
      />
      <text
        x={xOf(markerDeg)}
        y={Math.max(top + 22, markerY - 10)}
        textAnchor={markerDeg > 140 ? 'end' : markerDeg < 28 ? 'start' : 'middle'}
        className="fill-[#DB2777] dark:fill-pink-300 font-mono text-[8.5px] font-bold"
      >
        θ = {activeAngleDeg.toFixed(0)}°
      </text>
    </svg>
  );
};

// =========================================================================
// MAIN PAGE: 3D RUTHERFORD GOLD-FOIL SCATTERING LAB
// =========================================================================
export const RutherfordLab: React.FC = () => {
  const [mode, setMode] = useState<RutherfordMode>('nucleus');
  const [targetId, setTargetId] = useState<TargetMetalId>('Au');
  const [model, setModel] = useState<AtomicModel>('rutherford');
  const [inspectorMode, setInspectorMode] = useState<InspectorMode>('beam');
  const [showGuideCurves, setShowGuideCurves] = useState<boolean>(true);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [kAlphaMeV, setKAlphaMeV] = useState<number>(5.5);
  const [probeBFm, setProbeBFm] = useState<number>(60);
  const [detectorAngleDeg, setDetectorAngleDeg] = useState<number>(45);
  const [slowMo, setSlowMo] = useState<boolean>(false);
  const [showTrails, setShowTrails] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [audioOn, setAudioOn] = useState<boolean>(false);
  const [bins, setBins] = useState<AngularBins>(EMPTY_BINS);
  const [eyepieceDots, setEyepieceDots] = useState<EyepieceDot[]>([]);
  const [energy, setEnergy] = useState<EnergySnapshot>({
    active: false,
    rFm: 0,
    keMeV: 5.5,
    peMeV: 0,
    totalMeV: 5.5,
    thetaDeg: 0,
    atClosest: false,
    hNorm: -0.8,
    hValue: -1.5,
    hMax: 2.0,
  });

  const sceneRef = useRef<Rutherford3DHandle | null>(null);
  const canvas2DRef = useRef<Rutherford2DHandle | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioOnRef = useRef<boolean>(false);
  audioOnRef.current = audioOn;
  const dotIdRef = useRef<number>(1);

  useEffect(() => {
    const prev = document.title;
    document.title = 'Rutherford Gold-Foil Scattering Lab (3D) | ChemAtelier';
    return () => {
      document.title = prev;
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const spec = TARGET_SPECS[targetId];
  const r0Fm = (2.88 * spec.z) / kAlphaMeV;
  const probeBAbs = Math.abs(probeBFm);
  const probeThetaDeg = useMemo(() => {
    if (model === 'thomson') return 0;
    if (probeBAbs < 0.05) return 180;
    return 2 * Math.atan(r0Fm / (2 * probeBAbs)) * (180 / Math.PI);
  }, [model, probeBAbs, r0Fm]);
  const probeRMinFm = useMemo(() => {
    if (model === 'thomson') return probeBAbs;
    return (r0Fm + Math.sqrt(r0Fm * r0Fm + 4 * probeBAbs * probeBAbs)) / 2;
  }, [model, probeBAbs, r0Fm]);

  const totalHits = bins.undeflected + bins.small + bins.moderate + bins.back;

  const handleDetectorScintillate = useCallback(() => {
    if (audioOnRef.current) playGeigerClick(audioCtxRef);
  }, []);

  const handleEyepieceFlash = useCallback((xNorm: number, yNorm: number, isBack: boolean) => {
    const id = dotIdRef.current++;
    setEyepieceDots((prev) => [...prev.slice(-10), { id, x: xNorm, y: yNorm, isBack }]);
    window.setTimeout(() => {
      setEyepieceDots((prev) => prev.filter((d) => d.id !== id));
    }, 650);
  }, []);

  const addBurst = useCallback(
    (count: number) => {
      let undef = 0;
      let sm = 0;
      let mod = 0;
      let bk = 0;
      for (let i = 0; i < count; i++) {
        const a = sampleMacroAngleDeg(spec.z, kAlphaMeV, model);
        if (a < 5) undef++;
        else if (a < 30) sm++;
        else if (a < 90) mod++;
        else bk++;
      }
      setBins((prev) => ({
        undeflected: prev.undeflected + undef,
        small: prev.small + sm,
        moderate: prev.moderate + mod,
        back: prev.back + bk,
      }));
      sceneRef.current?.triggerBurstVisual();
      if (audioOnRef.current) playGeigerClick(audioCtxRef);
    },
    [spec.z, kAlphaMeV, model]
  );

  // Subtle ambient counter updates while playing so histogram feels alive
  useEffect(() => {
    if (!isPlaying) return;
    const t = window.setInterval(() => {
      let undef = 0;
      let sm = 0;
      let mod = 0;
      let bk = 0;
      for (let i = 0; i < 6; i++) {
        const a = sampleMacroAngleDeg(spec.z, kAlphaMeV, model);
        if (a < 5) undef++;
        else if (a < 30) sm++;
        else if (a < 90) mod++;
        else bk++;
      }
      setBins((prev) => ({
        undeflected: prev.undeflected + undef,
        small: prev.small + sm,
        moderate: prev.moderate + mod,
        back: prev.back + bk,
      }));
    }, 450);
    return () => window.clearInterval(t);
  }, [isPlaying, spec.z, kAlphaMeV, model]);

  const handleReset = () => {
    setBins(EMPTY_BINS);
    setEyepieceDots([]);
    if (mode === 'nucleus') {
      canvas2DRef.current?.resetParticles();
    } else {
      sceneRef.current?.resetParticles();
    }
  };

  const activeGraphAngle = mode === 'apparatus' ? detectorAngleDeg : probeThetaDeg;
  const kePct = energy.totalMeV > 0 ? Math.min(100, (energy.keMeV / energy.totalMeV) * 100) : 100;
  const pePct = Math.max(0, 100 - kePct);

  const binRows = [
    { label: '0°–5° Undeflected', count: bins.undeflected, bar: 'bg-[#047857] dark:bg-emerald-400' },
    { label: '5°–30° Small', count: bins.small, bar: 'bg-[#1D4ED8] dark:bg-[#60A5FA]' },
    { label: '30°–90° Moderate', count: bins.moderate, bar: 'bg-[#D97706] dark:bg-amber-400' },
    { label: '90°–180° Backscattered', count: bins.back, bar: 'bg-[#DB2777] dark:bg-pink-400' },
  ];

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
            Rutherford 3D Lab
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

      {/* Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3E7] dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-[11px] font-mono font-semibold text-[#9A4B16] dark:text-amber-300">
            <Sparkles className="w-3 h-3" />
            <span>Class XI · Ch 2 · Exact 2D Analytic + 1911 3D Apparatus</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Exact Hyperbolic Coulomb Physics
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Rutherford Gold-Foil Scattering Lab
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Explore exact distortion-free 2D Rutherford hyperbolas with tangent asymptotes, live velocity (v) and Coulomb repulsion (F<sub>e</sub>) vectors, and a flight-progress scrubber—or switch to the 1911 3D Geiger–Marsden apparatus.
        </p>
      </header>

      {/* Top 4 Compact KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Target Foil
          </div>
          <div className="text-sm sm:text-lg font-bold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap">
            {spec.name} {spec.symbol}, Z = {spec.z}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <span className="normal-case">α</span> Energy <span className="normal-case">(K<sub>α</sub>)</span>
          </div>
          <div className="text-sm sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap tabular-nums">
            {kAlphaMeV.toFixed(1)} MeV
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Closest Approach <span className="normal-case">(r<sub>0</sub>)</span>
          </div>
          <div className="text-sm sm:text-lg font-bold text-[#B45309] dark:text-amber-300 whitespace-nowrap tabular-nums">
            {model === 'thomson' ? 'N/A (Diffuse)' : `${r0Fm.toFixed(1)} fm`}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-3">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Probe Aim &amp; Angle
          </div>
          <div className="text-sm sm:text-lg font-bold text-[#DB2777] dark:text-pink-400 whitespace-nowrap tabular-nums">
            b = {probeBFm < 0 ? `−${Math.abs(probeBFm)}` : probeBFm} fm → θ = {probeThetaDeg.toFixed(1)}°
          </div>
        </div>
      </div>

      {/* Seamless 2-Tab Mode Bar (Tab 1 = pure 2D SVG; Tab 2 = 1911 3D Apparatus untouched) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'nucleus', label: '1 · Single Nucleus Scattering (2D)', icon: Atom },
              { id: 'apparatus', label: '2 · 1911 Apparatus', icon: Box },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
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
      </div>

      {/* Main Viewport + Right Control Dock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Tab 1: Pure 2D Exact Analytic SVG | Tab 2: 1911 3D WebGL Apparatus */}
        <section className="lg:col-span-9 relative flex flex-col">
          {mode === 'nucleus' ? (
            <>
              <Rutherford2DCanvas
                ref={canvas2DRef}
                targetId={targetId}
                model={model}
                inspectorMode={inspectorMode}
                showGuideCurves={showGuideCurves}
                showVectors={showVectors}
                showTrails={showTrails}
                showGrid={showGrid}
                kAlphaMeV={kAlphaMeV}
                probeBFm={probeBFm}
                slowMo={slowMo}
                isPlaying={isPlaying}
                onChangeProbeB={setProbeBFm}
                onEnergyUpdate={setEnergy}
              />

              {/* Docked Scrubber, Live KE ↔ PE Conservation Bar & 3-Pill Formula Strip */}
              <div className="rounded-b-[24px] bg-[#0c1322] border border-t border-slate-700/70 px-4 py-3 text-slate-200 font-mono space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Flight Scrubber + Playback Quick Actions */}
                  <div className="md:col-span-6 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
                      <span className="font-semibold text-slate-200 whitespace-nowrap">
                        Flight Scrubber <span className="text-slate-400 tabular-nums">(H = {energy.hValue.toFixed(2)})</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying((prev) => {
                              const next = !prev;
                              if (next) canvas2DRef.current?.resumeProbe();
                              return next;
                            });
                          }}
                          className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-600 text-slate-200 hover:bg-slate-700 text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                        >
                          {isPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                          <span>{isPlaying ? 'Pause' : 'Play'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSlowMo((s) => !s)}
                          className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold cursor-pointer whitespace-nowrap ${
                            slowMo
                              ? 'bg-amber-500/20 border-amber-400/70 text-amber-200'
                              : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {slowMo ? '0.3× Slow' : '1×'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            canvas2DRef.current?.freezeAtClosest();
                            setIsPlaying(false);
                          }}
                          className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/70 text-amber-200 hover:bg-amber-500/35 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                        >
                          <Crosshair className="w-3 h-3" />
                          <span>Freeze at r<sub>min</sub></span>
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={-1}
                      max={1}
                      step={0.005}
                      value={energy.hNorm}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        canvas2DRef.current?.setProbeHNorm(v);
                        setIsPlaying(false);
                      }}
                      aria-label="Hyperbola flight progress scrubber"
                      className="w-full accent-rose-400 h-1.5"
                    />
                  </div>

                  {/* Live Stacked Energy Conservation Bar */}
                  <div className="md:col-span-6 space-y-1 text-[10.5px]">
                    <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                      <span className="font-bold text-slate-100 tabular-nums">
                        {energy.atClosest
                          ? <>Closest Approach r<sub>min</sub> = {energy.rFm.toFixed(1)} fm</>
                          : <>r = {energy.rFm.toFixed(1)} fm · KE + PE = {kAlphaMeV.toFixed(2)} MeV</>}
                      </span>
                      <span className="text-[10px] text-slate-400">100% = K<sub>α</sub></span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden bg-slate-800 flex">
                      <div className="bg-cyan-400 transition-all duration-75" style={{ width: `${kePct}%` }} />
                      <div className="bg-amber-400 transition-all duration-75" style={{ width: `${pePct}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-[10px] tabular-nums whitespace-nowrap">
                      <span className="text-cyan-300">KE = {energy.keMeV.toFixed(2)} MeV</span>
                      <span className="text-amber-300">PE = {energy.peMeV.toFixed(2)} MeV</span>
                      <span className="text-slate-300">Total = {energy.totalMeV.toFixed(2)} MeV</span>
                    </div>
                  </div>
                </div>

                {/* Live Compact 3-Pill Formula Strip with real HTML <sub> */}
                <div className="pt-2.5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10.5px]">
                  <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 tabular-nums whitespace-nowrap overflow-x-auto">
                    r<sub>0</sub> = 2Ze<sup>2</sup>/(4πε<sub>0</sub>K<sub>α</sub>) ={' '}
                    <span className="font-bold text-amber-300">
                      {model === 'thomson' ? 'N/A' : `${r0Fm.toFixed(1)} fm`}
                    </span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 tabular-nums whitespace-nowrap overflow-x-auto">
                    θ = 2 arctan(r<sub>0</sub> / 2|b|) ={' '}
                    <span className="font-bold text-pink-300">
                      {probeThetaDeg.toFixed(1)}°
                    </span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 tabular-nums whitespace-nowrap overflow-x-auto">
                    r<sub>min</sub> = ½(r<sub>0</sub> + √(r<sub>0</sub><sup>2</sup> + 4b<sup>2</sup>)) ={' '}
                    <span className="font-bold text-cyan-300">
                      {probeRMinFm.toFixed(1)} fm
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <Rutherford3DScene
                ref={sceneRef}
                mode="apparatus"
                targetId={targetId}
                model={model}
                beamMode="plane"
                inspectorMode={inspectorMode}
                showGuideCurves={showGuideCurves}
                showVectors={showVectors}
                kAlphaMeV={kAlphaMeV}
                probeBFm={Math.abs(probeBFm)}
                detectorAngleDeg={detectorAngleDeg}
                slowMo={slowMo}
                showTrails={showTrails}
                isPlaying={isPlaying}
                onChangeProbeB={setProbeBFm}
                onEnergyUpdate={setEnergy}
                onDetectorScintillate={handleDetectorScintillate}
                onEyepieceFlash={handleEyepieceFlash}
              />

              {/* Mode 2 HUD: Circular Live Microscope Eyepiece Inset */}
              <div className="absolute bottom-3.5 right-3.5 z-10 flex flex-col items-center gap-1.5">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#04120c]/92 border-[3px] border-amber-500/80 shadow-xl overflow-hidden backdrop-blur-md">
                  {/* Crosshair */}
                  <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-500/35" />
                  <div className="absolute inset-y-0 left-1/2 w-px bg-emerald-500/35" />
                  <div className="absolute inset-3 rounded-full border border-emerald-500/25" />
                  {/* Flashing Scintillations */}
                  {eyepieceDots.map((d) => (
                    <span
                      key={d.id}
                      className={`absolute w-2.5 h-2.5 -ml-1.5 -mt-1.5 rounded-full ${
                        d.isBack
                          ? 'bg-pink-400 shadow-[0_0_10px_#f472b6]'
                          : 'bg-emerald-300 shadow-[0_0_10px_#34d399]'
                      }`}
                      style={{
                        left: `${50 + d.x * 40}%`,
                        top: `${50 + d.y * 40}%`,
                      }}
                    />
                  ))}
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#060913]/85 border border-slate-600/60 text-[10px] font-mono font-semibold text-emerald-300 whitespace-nowrap">
                  Eyepiece · θ = {detectorAngleDeg}°
                </span>
              </div>
            </>
          )}
        </section>

        {/* Sleek Right Control Dock */}
        <aside className="lg:col-span-3 rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Model Switcher */}
            <div className="space-y-1.5">
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Atomic Model
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                <button
                  type="button"
                  onClick={() => setModel('rutherford')}
                  className={`px-3 py-2 rounded-xl border text-xs font-mono font-semibold text-left transition-colors cursor-pointer ${
                    model === 'rutherford'
                      ? 'bg-[#D97706] text-white border-[#D97706] dark:bg-amber-400 dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                  }`}
                >
                  Rutherford Nuclear
                </button>
                <button
                  type="button"
                  onClick={() => setModel('thomson')}
                  className={`px-3 py-2 rounded-xl border text-xs font-mono font-semibold text-left transition-colors cursor-pointer ${
                    model === 'thomson'
                      ? 'bg-[#EA580C] text-white border-[#EA580C] dark:bg-orange-400 dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                  }`}
                >
                  Thomson Plum Pudding
                </button>
              </div>
            </div>

            {/* Target Foil */}
            <div className="space-y-1.5">
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Target Foil
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Au', 'Ag', 'Al'] as TargetMetalId[]).map((id) => {
                  const active = targetId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTargetId(id)}
                      className={`py-2 rounded-xl border text-center font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                          : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B]'
                      }`}
                    >
                      <div className="text-xs font-bold">{id}</div>
                      <div className="text-[9.5px] opacity-80">Z={TARGET_SPECS[id].z}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kinetic Energy Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-stone-700 dark:text-stone-200">
                  K<sub>α</sub> Energy
                </span>
                <button
                  type="button"
                  onClick={() => setKAlphaMeV(5.5)}
                  className="text-[10.5px] font-bold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer tabular-nums"
                >
                  {kAlphaMeV.toFixed(1)} MeV (²¹⁰Po: 5.5)
                </button>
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
            </div>

            {/* View Mode & Guides (Tab 1 only) */}
            {mode === 'nucleus' && (
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                  View Mode
                </div>
                <div className="grid grid-cols-2 gap-1.5 font-mono text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => setInspectorMode('beam')}
                    className={`px-2 py-1.5 rounded-xl border font-semibold cursor-pointer ${
                      inspectorMode === 'beam'
                        ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    Parallel Beam
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInspectorMode('single');
                      setShowVectors(true);
                    }}
                    className={`px-2 py-1.5 rounded-xl border font-semibold cursor-pointer ${
                      inspectorMode === 'single'
                        ? 'bg-[#FDF2F8] dark:bg-[#2C1626] border-[#FBCFE8] dark:border-[#702459] text-[#DB2777] dark:text-pink-300'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    Single α Inspector
                  </button>
                </div>
                <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 cursor-pointer">
                  <span>Show Guide Curves</span>
                  <input
                    type="checkbox"
                    checked={showGuideCurves}
                    onChange={(e) => setShowGuideCurves(e.target.checked)}
                    className="accent-[#1D4ED8] dark:accent-[#60A5FA]"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 cursor-pointer">
                  <span>Show v &amp; F<sub>e</sub> Vectors</span>
                  <input
                    type="checkbox"
                    checked={showVectors}
                    onChange={(e) => setShowVectors(e.target.checked)}
                    className="accent-[#F97316]"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 cursor-pointer">
                  <span>Show 50 fm Grid</span>
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    className="accent-slate-500"
                  />
                </label>
              </div>
            )}

            {/* Impact Parameter b & Single-α Probe (Tab 1 only) */}
            {mode === 'nucleus' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-stone-700 dark:text-stone-200">
                    Impact Parameter b
                  </span>
                  <span className="font-bold text-[#DB2777] dark:text-pink-400 tabular-nums whitespace-nowrap">
                    {probeBFm < 0 ? `−${Math.abs(probeBFm)}` : probeBFm} fm
                  </span>
                </div>
                <input
                  type="range"
                  min={-140}
                  max={140}
                  step={1}
                  value={probeBFm}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setProbeBFm(Math.abs(v) <= 3 ? 0 : v);
                  }}
                  aria-label="Impact parameter b in femtometres"
                  className="w-full accent-[#DB2777] dark:accent-pink-400"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  {[0, 20, 60, 120].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setProbeBFm(v)}
                      className="px-2 py-1 rounded-lg bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[10px] font-mono text-stone-700 dark:text-stone-300 hover:border-[#DB2777] cursor-pointer"
                    >
                      {v === 0 ? 'Head-On 0' : `${v} fm`}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    canvas2DRef.current?.fireSingleProbe();
                    setIsPlaying(true);
                  }}
                  className="w-full min-h-[40px] px-3 py-2 rounded-full bg-[#DB2777] text-white text-xs font-mono font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Fire Single α</span>
                </button>
              </div>
            )}

            {/* Detector Angle Slider — Context-Aware: shown ONLY in Mode 3 (1911 Apparatus) */}
            {mode === 'apparatus' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1 font-semibold text-stone-700 dark:text-stone-200">
                    <Compass className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
                    <span>Detector Angle θ</span>
                  </span>
                  <span className="font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                    {detectorAngleDeg}°
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={170}
                  step={1}
                  value={detectorAngleDeg}
                  onChange={(e) => setDetectorAngleDeg(Number(e.target.value))}
                  aria-label="Brass microscope detector angle in degrees"
                  className="w-full accent-[#047857] dark:accent-emerald-400"
                />
                <p className="text-[10.5px] font-mono text-stone-500 dark:text-stone-400">
                  Clamped 0°–170° to stay clear of the collimator slit.
                </p>
              </div>
            )}
          </div>

          {/* Playback, Speed, Trails & Audio */}
          <div className="pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] grid grid-cols-2 gap-1.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setSlowMo((s) => !s)}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-semibold inline-flex items-center justify-center gap-1 cursor-pointer ${
                slowMo
                  ? 'bg-[#FEF3E7] dark:bg-[#2F2116] border-[#F1D5B5] dark:border-[#533822] text-[#9A4B16] dark:text-amber-300'
                  : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>{slowMo ? '0.3× Slow' : '1× Normal'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowTrails((t) => !t)}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-semibold cursor-pointer ${
                showTrails
                  ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                  : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
              }`}
            >
              Trails {showTrails ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying((prev) => {
                  const next = !prev;
                  if (next) {
                    if (mode === 'nucleus') canvas2DRef.current?.resumeProbe();
                    else sceneRef.current?.resumeProbe();
                  }
                  return next;
                });
              }}
              className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 inline-flex items-center justify-center gap-1 cursor-pointer hover:border-stone-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setAudioOn((a) => !a)}
              className={`col-span-2 min-h-[36px] px-3 py-1.5 rounded-xl border font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                audioOn
                  ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                  : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-400'
              }`}
            >
              {audioOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>Geiger Click Audio: {audioOn ? 'ON' : 'Muted'}</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Bottom Quantitative Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Live Angular Distribution Histogram + +1,000 α Burst */}
        <section className="lg:col-span-5 rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
                Live Angular Distribution ({totalHits.toLocaleString()} <span className="normal-case">α</span> hits)
              </div>
              <h2 className="text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Scattering Histogram
              </h2>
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

          <div className="space-y-3">
            {binRows.map((row) => {
              const pct = totalHits > 0 ? (row.count / totalHits) * 100 : 0;
              const barW = totalHits > 0 ? Math.max(row.count > 0 ? 2 : 0, pct) : 0;
              return (
                <div key={row.label} className="space-y-1 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-stone-700 dark:text-stone-300">{row.label}</span>
                    <span className="tabular-nums font-bold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap">
                      {row.count.toLocaleString()} ({pct.toFixed(2)}%)
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-[#EFECE6] dark:bg-[#23262F] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${row.bar}`}
                      style={{ width: `${barW}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Rutherford Scattering Law Curve + 3 NCERT Rows */}
        <section className="lg:col-span-7 rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              Rutherford Scattering Law Curve (log N(θ) vs. θ)
            </h2>
            <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
              Synced to {mode === 'apparatus' ? 'Detector θ' : 'Probe θ'} = {activeGraphAngle.toFixed(0)}°
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
            <RutherfordLawGraph model={model} activeAngleDeg={activeGraphAngle} />
          </div>

          <div className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] text-xs rounded-2xl border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-4 py-2.5 bg-[#FAF8F6] dark:bg-[#121316]">
              <span className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                1. &gt;99% of α-particles pass straight through.
              </span>
              <span className="text-stone-600 dark:text-stone-300">
                Most of the atom is <strong>empty space</strong>.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-4 py-2.5">
              <span className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                2. Small fraction deflects by measurable angles.
              </span>
              <span className="text-stone-600 dark:text-stone-300">
                Positive charge sits in a tiny dense <strong>nucleus</strong>.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-4 py-2.5 bg-[#FAF8F6] dark:bg-[#121316]">
              <span className="font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                3. ~1 in 20,000 rebounds near 180°.
              </span>
              <span className="text-stone-600 dark:text-stone-300">
                Nuclear radius (~10⁻¹⁵ m) ≪ atomic radius (~10⁻¹⁰ m).
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
