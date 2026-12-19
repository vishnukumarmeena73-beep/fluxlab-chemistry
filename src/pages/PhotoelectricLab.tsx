import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Columns2,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import {
  H_SLOPE_14,
  PHOTOELECTRIC_METALS,
  PhotoelectricMetal,
  computeFrequency14,
  computePhotocurrentUa,
  computePhotonEnergyEv,
  wavelengthToSpectrum,
} from '../data/photoelectricMetals';

interface ElectronParticle {
  x: number; // normalized [0..1] from cathode to anode
  y: number; // vertical offset [-1..1] inside chamber
  vx: number; // normalized speed / s
  vy: number;
  kEv: number; // initial kinetic energy (eV)
  alive: boolean;
}

interface PhotonPulse {
  t: number; // 0 (lamp) -> 1 (cathode)
  lane: number; // -1..1 across beam width
}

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
// GRAPH A: K_max (eV) vs. Frequency ν (×10¹⁴ Hz)
// =========================================================================
const KmaxVsFreqGraph: React.FC<{
  metal: PhotoelectricMetal;
  freq14: number;
  kMaxEv: number;
  compareMetals: boolean;
}> = ({ metal, freq14, kMaxEv, compareMetals }) => {
  const W = 380;
  const H = 250;
  const left = 48;
  const right = 20;
  const top = 20;
  const bottom = 38;
  const iw = W - left - right;
  const ih = H - top - bottom;

  const xOf = (nu: number) => left + (Math.max(0, Math.min(20, nu)) / 20) * iw;
  const yOf = (k: number) => top + ih - ((Math.max(-5.2, Math.min(6.4, k)) + 5.2) / 11.6) * ih;
  const yZero = yOf(0);

  const overlays = ['Cs', 'Na', 'Cu']
    .map((id) => PHOTOELECTRIC_METALS.find((m) => m.id === id)!)
    .filter((m) => m.id !== metal.id);

  const overlayColor = (id: string) =>
    id === 'Cs' ? '#D97706' : id === 'Na' ? '#047857' : '#DC2626';

  const makeLinePts = (m: PhotoelectricMetal) => {
    const nuMax = Math.min(20, (6.2 + m.workFunctionEv) / H_SLOPE_14);
    const kAtMax = H_SLOPE_14 * nuMax - m.workFunctionEv;
    return {
      x0: xOf(0),
      y0: yOf(-m.workFunctionEv),
      xTh: xOf(m.thresholdFreq14),
      yTh: yOf(0),
      xEnd: xOf(nuMax),
      yEnd: yOf(kAtMax),
    };
  };

  const activeLine = makeLinePts(metal);
  const clampedDotK = Math.max(-5.2, Math.min(6.4, Math.max(0, kMaxEv)));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto block select-none"
      role="img"
      aria-label={`K max versus frequency graph for ${metal.name}`}
    >
      {/* Subtle Grid */}
      {[0, 5, 10, 15, 20].map((nu) => (
        <g key={`gx-${nu}`}>
          <line x1={xOf(nu)} y1={top} x2={xOf(nu)} y2={H - bottom} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
          <text x={xOf(nu)} y={H - bottom + 14} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {nu}
          </text>
        </g>
      ))}
      {[-5, -2.5, 0, 2.5, 5].map((kv) => (
        <g key={`gy-${kv}`}>
          <line x1={left} y1={yOf(kv)} x2={W - right} y2={yOf(kv)} className={kv === 0 ? 'stroke-stone-400 dark:stroke-stone-500' : 'stroke-stone-200 dark:stroke-stone-800'} strokeWidth={kv === 0 ? 1.4 : 1} />
          <text x={left - 6} y={yOf(kv) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {kv < 0 ? `−${Math.abs(kv)}` : kv}
          </text>
        </g>
      ))}

      {/* Y-Axis Line */}
      <line x1={left} y1={top} x2={left} y2={H - bottom} className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />

      {/* Axis Titles */}
      <text x={left + iw / 2} y={H - 8} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
        Frequency ν (×10¹⁴ Hz)
      </text>
      <text
        x="14"
        y={top + ih / 2}
        textAnchor="middle"
        transform={`rotate(-90, 14, ${top + ih / 2})`}
        className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
      >
        K<tspan dy="2.5" fontSize="7">max</tspan><tspan dy="-2.5"> (eV)</tspan>
      </text>

      {/* Optional Parallel Slopes Comparison (Cs, Na, Cu) */}
      {compareMetals &&
        overlays.map((om) => {
          const pts = makeLinePts(om);
          const col = overlayColor(om.id);
          return (
            <g key={om.id} opacity="0.58">
              <line x1={pts.x0} y1={pts.y0} x2={pts.xTh} y2={pts.yTh} stroke={col} strokeWidth="1.4" strokeDasharray="3 3" />
              <line x1={pts.xTh} y1={pts.yTh} x2={pts.xEnd} y2={pts.yEnd} stroke={col} strokeWidth="1.8" />
              <text x={pts.xEnd - 4} y={pts.yEnd - 4} textAnchor="end" fill={col} className="font-mono text-[8.5px] font-bold">
                {om.symbol}
              </text>
            </g>
          );
        })}

      {/* Active Metal Line (dashed below threshold down to −W₀, solid above ν₀) */}
      <line
        x1={activeLine.x0}
        y1={activeLine.y0}
        x2={activeLine.xTh}
        y2={activeLine.yTh}
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <line
        x1={activeLine.xTh}
        y1={activeLine.yTh}
        x2={activeLine.xEnd}
        y2={activeLine.yEnd}
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* −W₀ Y-Intercept Marker */}
      <circle cx={activeLine.x0} cy={activeLine.y0} r="3.5" className="fill-[#B91C1C] dark:fill-rose-400" />
      <text x={activeLine.x0 + 6} y={activeLine.y0 + 3} className="fill-[#B91C1C] dark:fill-rose-300 font-mono text-[8.5px] font-bold">
        −W₀ ({metal.workFunctionEv.toFixed(2)})
      </text>

      {/* ν₀ Threshold Marker */}
      <circle cx={activeLine.xTh} cy={yZero} r="4" className="fill-[#D97706] dark:fill-amber-400 stroke-white dark:stroke-[#0F1115]" strokeWidth="1.2" />
      <text x={activeLine.xTh} y={yZero + 13} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold">
        ν₀ = {metal.thresholdFreq14.toFixed(2)}
      </text>

      {/* Universal Slope Note */}
      <text x={W - right - 4} y={top + 12} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
        Slope = h = 4.14 × 10⁻¹⁵ eV·s
      </text>

      {/* Live Operating Dot */}
      <circle
        cx={xOf(freq14)}
        cy={yOf(clampedDotK)}
        r="7"
        fill={kMaxEv > 0 ? '#047857' : '#D97706'}
        fillOpacity="0.25"
      />
      <circle
        cx={xOf(freq14)}
        cy={yOf(clampedDotK)}
        r="4.2"
        className={
          kMaxEv > 0
            ? 'fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#0F1115]'
            : 'fill-[#D97706] dark:fill-amber-400 stroke-white dark:stroke-[#0F1115]'
        }
        strokeWidth="1.5"
      />
    </svg>
  );
};

// =========================================================================
// GRAPH B: Photocurrent I (μA) vs. Applied Voltage V (V)
// =========================================================================
const CurrentVsVoltageGraph: React.FC<{
  energyEv: number;
  workFunctionEv: number;
  intensityPct: number;
  voltageV: number;
  currentUa: number;
  compareDouble: boolean;
}> = ({ energyEv, workFunctionEv, intensityPct, voltageV, currentUa, compareDouble }) => {
  const W = 380;
  const H = 250;
  const left = 48;
  const right = 20;
  const top = 20;
  const bottom = 38;
  const iw = W - left - right;
  const ih = H - top - bottom;

  const vMin = -4.5;
  const vMax = 4.2;
  const iMax = 25;
  const xOf = (v: number) => left + ((Math.max(vMin, Math.min(vMax, v)) - vMin) / (vMax - vMin)) * iw;
  const yOf = (curr: number) => top + ih - (Math.max(0, Math.min(iMax, curr)) / iMax) * ih;

  const kMax = energyEv - workFunctionEv;

  const buildPath = (intPct: number) => {
    const pts: string[] = [];
    const steps = 110;
    for (let s = 0; s <= steps; s++) {
      const v = vMin + (s / steps) * (vMax - vMin);
      const curr = computePhotocurrentUa(energyEv, workFunctionEv, intPct, v);
      pts.push(`${s === 0 ? 'M' : 'L'} ${xOf(v).toFixed(1)} ${yOf(curr).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const mainPath = buildPath(intensityPct);
  const doublePath = compareDouble ? buildPath(intensityPct * 2) : null;
  const v0Visible = kMax > 0 && kMax <= 4.4;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Photocurrent versus applied voltage graph"
    >
      {/* Grid */}
      {[-4, -2, 0, 2, 4].map((v) => (
        <g key={`vx-${v}`}>
          <line x1={xOf(v)} y1={top} x2={xOf(v)} y2={H - bottom} className={v === 0 ? 'stroke-stone-400 dark:stroke-stone-500' : 'stroke-stone-200 dark:stroke-stone-800'} strokeWidth={v === 0 ? 1.4 : 1} />
          <text x={xOf(v)} y={H - bottom + 14} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {v < 0 ? `−${Math.abs(v)}` : v > 0 ? `+${v}` : '0'}
          </text>
        </g>
      ))}
      {[0, 6, 12, 18, 24].map((c) => (
        <g key={`iy-${c}`}>
          <line x1={left} y1={yOf(c)} x2={W - right} y2={yOf(c)} className={c === 0 ? 'stroke-stone-400 dark:stroke-stone-500' : 'stroke-stone-200 dark:stroke-stone-800'} strokeWidth={c === 0 ? 1.4 : 1} />
          <text x={left - 6} y={yOf(c) + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
            {c}
          </text>
        </g>
      ))}

      {/* Axis Labels */}
      <text x={left + iw / 2} y={H - 8} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
        Applied Voltage V (V)
      </text>
      <text
        x="14"
        y={top + ih / 2}
        textAnchor="middle"
        transform={`rotate(-90, 14, ${top + ih / 2})`}
        className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
      >
        Photocurrent I (μA)
      </text>

      {/* −V₀ Vertical Marker */}
      {v0Visible && (
        <g>
          <line
            x1={xOf(-kMax)}
            y1={top}
            x2={xOf(-kMax)}
            y2={H - bottom}
            className="stroke-[#D97706] dark:stroke-amber-400"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <text
            x={xOf(-kMax)}
            y={top + 10}
            textAnchor={kMax > 3.2 ? 'start' : 'middle'}
            dx={kMax > 3.2 ? 4 : 0}
            className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold"
          >
            −V₀ = −{kMax.toFixed(2)} V
          </text>
        </g>
      )}

      {/* Optional 2× Intensity Ghost Curve */}
      {doublePath && kMax > 0 && (
        <g>
          <path d={doublePath} fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 4" opacity="0.8" />
          <text x={W - right - 4} y={yOf((intensityPct * 2 / 100) * 12) - 4} textAnchor="end" fill="#8B5CF6" className="font-mono text-[8.5px] font-bold">
            2× Intensity (same −V₀!)
          </text>
        </g>
      )}

      {/* Active Curve */}
      <path d={mainPath} fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.8" strokeLinecap="round" />

      {/* Live Operating Dot */}
      <circle cx={xOf(voltageV)} cy={yOf(currentUa)} r="7" fill="#047857" fillOpacity="0.22" />
      <circle
        cx={xOf(voltageV)}
        cy={yOf(currentUa)}
        r="4.2"
        className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#0F1115]"
        strokeWidth="1.5"
      />
    </svg>
  );
};

// =========================================================================
// MAIN PAGE: PHOTOELECTRIC EFFECT LAB
// =========================================================================
export const PhotoelectricLab: React.FC = () => {
  const isDark = useIsDarkMode();
  const [metalId, setMetalId] = useState<string>('Na');
  const [lambdaNm, setLambdaNm] = useState<number>(400);
  const [intensityPct, setIntensityPct] = useState<number>(65);
  const [voltageV, setVoltageV] = useState<number>(0);
  const [graphView, setGraphView] = useState<'both' | 'kmax' | 'iv'>('both');
  const [compareMetals, setCompareMetals] = useState<boolean>(true);
  const [compareDouble, setCompareDouble] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const electronsRef = useRef<ElectronParticle[]>([]);
  const photonsRef = useRef<PhotonPulse[]>([]);
  const eSpawnRef = useRef<number>(0);
  const pSpawnRef = useRef<number>(0);

  useEffect(() => {
    const prev = document.title;
    document.title = 'Photoelectric Effect Lab | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  const metal = useMemo(
    () => PHOTOELECTRIC_METALS.find((m) => m.id === metalId) || PHOTOELECTRIC_METALS[2],
    [metalId]
  );

  const freq14 = computeFrequency14(lambdaNm);
  const energyEv = computePhotonEnergyEv(lambdaNm);
  const spectrum = wavelengthToSpectrum(lambdaNm);
  const kMaxEv = Math.max(0, energyEv - metal.workFunctionEv);
  const isAboveThreshold = energyEv > metal.workFunctionEv;
  const stoppingV = isAboveThreshold ? kMaxEv : 0;
  const currentUa = computePhotocurrentUa(energyEv, metal.workFunctionEv, intensityPct, voltageV);

  // Clear particles when switching below threshold
  useEffect(() => {
    if (!isAboveThreshold) {
      electronsRef.current = [];
    }
  }, [isAboveThreshold]);

  // Animated Evacuated Quartz Phototube Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Theme palette
      const bg = isDark ? '#0F1115' : '#FAF8F6';
      const tubeFill = isDark ? 'rgba(30, 41, 59, 0.35)' : 'rgba(226, 232, 240, 0.32)';
      const tubeStroke = isDark ? '#64748B' : '#94A3B8';
      const wireColor = isDark ? '#94A3B8' : '#475569';
      const textMuted = isDark ? '#94A3B8' : '#64748B';
      const textMain = isDark ? '#F1F5F9' : '#1A1918';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Phototube Geometry
      const tubeX = w * 0.14;
      const tubeW = w * 0.72;
      const tubeY = h * 0.24;
      const tubeH = h * 0.44;
      const tubeR = tubeH * 0.5;
      const cathodeX = tubeX + 42;
      const anodeX = tubeX + tubeW - 42;
      const gapPx = anodeX - cathodeX;
      const plateTop = tubeY + 20;
      const plateBot = tubeY + tubeH - 20;

      // Spectrum-colored Light Beam angled from lamp at top-center onto Cathode C
      const lampX = w * 0.44;
      const lampY = 26;
      if (intensityPct > 0) {
        const beamAlpha = (0.14 + (intensityPct / 100) * 0.45) * spectrum.beamOpacity;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(lampX - 16, lampY + 14);
        ctx.lineTo(lampX + 16, lampY + 14);
        ctx.lineTo(cathodeX + 10, plateBot - 4);
        ctx.lineTo(cathodeX + 4, plateTop + 4);
        ctx.closePath();
        const beamGrad = ctx.createLinearGradient(lampX, lampY, cathodeX, (plateTop + plateBot) / 2);
        beamGrad.addColorStop(0, spectrum.color);
        beamGrad.addColorStop(1, spectrum.glow);
        ctx.globalAlpha = beamAlpha;
        ctx.fillStyle = beamGrad;
        ctx.fill();
        ctx.restore();

        // Photon pulses traveling along beam
        pSpawnRef.current += dt * (2 + (intensityPct / 100) * 14);
        while (pSpawnRef.current >= 1 && photonsRef.current.length < 22) {
          pSpawnRef.current -= 1;
          photonsRef.current.push({ t: 0, lane: (Math.random() * 2 - 1) * 0.75 });
        }
        for (const ph of photonsRef.current) {
          ph.t += dt * 1.45;
          const sx = lampX + ph.lane * 10;
          const sy = lampY + 16;
          const ex = cathodeX + 8;
          const ey = (plateTop + plateBot) / 2 + ph.lane * ((plateBot - plateTop) * 0.36);
          const px = sx + (ex - sx) * ph.t;
          const py = sy + (ey - sy) * ph.t;
          ctx.beginPath();
          ctx.fillStyle = spectrum.color;
          ctx.globalAlpha = spectrum.beamOpacity * 0.9;
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        photonsRef.current = photonsRef.current.filter((ph) => ph.t < 1);
      } else {
        photonsRef.current = [];
      }

      // Quartz Tube Envelope (rounded capsule)
      ctx.beginPath();
      ctx.roundRect(tubeX, tubeY, tubeW, tubeH, tubeR);
      ctx.fillStyle = tubeFill;
      ctx.fill();
      ctx.strokeStyle = tubeStroke;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Lamp Housing
      ctx.fillStyle = isDark ? '#334155' : '#475569';
      ctx.beginPath();
      ctx.roundRect(lampX - 24, 10, 48, 22, 6);
      ctx.fill();
      ctx.fillStyle = intensityPct > 0 ? spectrum.color : '#64748B';
      ctx.fillRect(lampX - 18, 28, 36, 5);
      ctx.fillStyle = textMain;
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`hν (${lambdaNm} nm · ${spectrum.band})`, lampX + 32, 24);

      // Cathode Plate C (tinted for selected metal)
      ctx.fillStyle = isDark ? metal.plateDark : metal.plateLight;
      ctx.strokeStyle = metal.plateBorder;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cathodeX - 8, plateTop, 16, plateBot - plateTop, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textMain;
      ctx.font = 'bold 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`C (${metal.symbol})`, cathodeX, plateTop - 10);

      // Collector Anode Plate A
      ctx.fillStyle = isDark ? '#64748B' : '#94A3B8';
      ctx.strokeStyle = isDark ? '#CBD5E1' : '#475569';
      ctx.beginPath();
      ctx.roundRect(anodeX - 6, plateTop + 6, 12, plateBot - plateTop - 12, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textMain;
      ctx.fillText('A (Collector)', anodeX - 2, plateTop - 10);

      // Spawn & simulate photoelectrons ONLY when E > W₀ and intensity > 0
      const canEmit = energyEv > metal.workFunctionEv && intensityPct > 0;
      const speedScale = 0.72; // visual speed constant (normalized tube width / s / sqrt(eV))
      if (canEmit) {
        const spawnRate = (intensityPct / 100) * 18;
        eSpawnRef.current += dt * spawnRate;
        while (eSpawnRef.current >= 1 && electronsRef.current.length < 44) {
          eSpawnRef.current -= 1;
          const kFrac = 0.2 + Math.pow(Math.random(), 0.75) * 0.8;
          const kEv = Math.max(0.05, kFrac * kMaxEv);
          electronsRef.current.push({
            x: 0.02,
            y: (Math.random() * 2 - 1) * 0.72,
            vx: speedScale * Math.sqrt(kEv),
            vy: (Math.random() * 2 - 1) * 0.08,
            kEv,
            alive: true,
          });
        }
      }

      // Exact uniform-field kinematics: a_x = 0.5 * speedScale² * V (eV across gap 0..1)
      const accelX = 0.5 * speedScale * speedScale * voltageV;
      for (const e of electronsRef.current) {
        e.vx += accelX * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        if (e.x >= 1 || e.x <= 0 || Math.abs(e.y) > 0.92) {
          e.alive = false;
          continue;
        }
        const ex = cathodeX + 8 + e.x * (gapPx - 14);
        const ey = (plateTop + plateBot) / 2 + e.y * ((plateBot - plateTop) * 0.42);
        ctx.beginPath();
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(2, 132, 199, 0.24)';
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = isDark ? '#38BDF8' : '#0284C7';
        ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      electronsRef.current = electronsRef.current.filter((e) => e.alive);

      // External Circuit Wire Loop
      const wireBotY = h - 30;
      ctx.beginPath();
      ctx.strokeStyle = wireColor;
      ctx.lineWidth = 2;
      ctx.moveTo(cathodeX, plateBot);
      ctx.lineTo(cathodeX, wireBotY);
      ctx.lineTo(anodeX, wireBotY);
      ctx.lineTo(anodeX, plateBot - 6);
      ctx.stroke();

      // Variable DC Battery Polarity Indicator (centered left of microammeter)
      const batX = w * 0.36;
      ctx.fillStyle = bg;
      ctx.fillRect(batX - 28, wireBotY - 14, 56, 28);
      const isPositive = voltageV >= 0;
      ctx.strokeStyle = voltageV < 0 ? '#D97706' : '#047857';
      ctx.lineWidth = 2.4;
      // Right bar connects toward anode A
      ctx.beginPath();
      ctx.moveTo(batX - 8, wireBotY - (isPositive ? 7 : 13));
      ctx.lineTo(batX - 8, wireBotY + (isPositive ? 7 : 13));
      ctx.moveTo(batX + 8, wireBotY - (isPositive ? 13 : 7));
      ctx.lineTo(batX + 8, wireBotY + (isPositive ? 13 : 7));
      ctx.stroke();
      ctx.fillStyle = voltageV < 0 ? '#D97706' : '#047857';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`V = ${voltageV > 0 ? '+' : voltageV < 0 ? '−' : ''}${Math.abs(voltageV).toFixed(2)} V`, batX, wireBotY + 24);
      ctx.fillStyle = textMuted;
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.fillText(isPositive ? '−  +' : '+  −', batX, wireBotY - 16);

      // Live Microammeter (μA) Box
      const amX = w * 0.64;
      ctx.fillStyle = isDark ? '#1B1D22' : '#FFFFFF';
      ctx.strokeStyle = currentUa > 0.01 ? '#047857' : tubeStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(amX - 48, wireBotY - 16, 96, 32, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = currentUa > 0.01 ? (isDark ? '#34D399' : '#047857') : textMuted;
      ctx.font = 'bold 11.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${currentUa.toFixed(2)} μA`, amX, wireBotY + 4);

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark, metal, lambdaNm, spectrum, intensityPct, voltageV, energyEv, kMaxEv, currentUa]);

  const handleSetStopping = () => {
    if (!isAboveThreshold) return;
    setVoltageV(Number(Math.max(-4, -stoppingV).toFixed(2)));
  };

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
            Photoelectric Effect Lab
          </span>
        </div>

        <Link
          to="/labs/rutherford-scattering"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#9A4B16] dark:text-amber-300 hover:border-[#D97706]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Rutherford Scattering Lab</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] text-[11px] font-mono font-semibold text-[#6D28D9] dark:text-violet-300">
            <Sparkles className="w-3 h-3" />
            <span>Class XI · Ch 2 · Structure of Atom</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            NCERT Table 2.2 · Einstein Equation
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Photoelectric Effect Lab
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Illuminate six NCERT metal targets (Cs, K, Na, Li, Mg, Cu) across UV, visible, and IR radiation. Test the threshold frequency ν₀, watch electrons decelerate under negative retarding voltage, and inspect live K<sub>max</sub> vs. ν and I vs. V plots.
        </p>
      </header>

      {/* Live Formula & Readout Bar */}
      <div className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
        <div className="px-2">
          <div className="text-[10px] uppercase tracking-wider text-stone-500">
            Einstein Ledger <span className="normal-case">(hν = W₀ + K<sub>max</sub>)</span>
          </div>
          <div className="text-sm sm:text-base font-bold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap tabular-nums">
            {energyEv.toFixed(2)} = {metal.workFunctionEv.toFixed(2)} +{' '}
            <span className="text-[#047857] dark:text-emerald-400">{kMaxEv.toFixed(2)} eV</span>
          </div>
        </div>
        <div className="px-2">
          <div className="text-[10px] uppercase tracking-wider text-stone-500">
            Threshold <span className="normal-case">(ν₀ / λ₀)</span>
          </div>
          <div className="text-sm sm:text-base font-bold text-[#B45309] dark:text-amber-300 whitespace-nowrap tabular-nums">
            {metal.thresholdFreq14.toFixed(2)} × 10¹⁴ Hz · {metal.thresholdWavelengthNm} nm
          </div>
        </div>
        <div className="px-2">
          <div className="text-[10px] uppercase tracking-wider text-stone-500">
            Stopping Potential <span className="normal-case">(V₀)</span>
          </div>
          <div className="text-sm sm:text-base font-bold text-[#6D28D9] dark:text-violet-300 whitespace-nowrap tabular-nums">
            {isAboveThreshold ? `${stoppingV.toFixed(2)} V` : '0.00 V (No e⁻)'}
          </div>
        </div>
        <div className="px-2">
          <div className="text-[10px] uppercase tracking-wider text-stone-500">
            Photocurrent <span className="normal-case">(I, μA)</span>
          </div>
          <div className="text-sm sm:text-base font-bold text-[#047857] dark:text-emerald-400 whitespace-nowrap tabular-nums">
            {currentUa.toFixed(2)} μA
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Phototube Canvas + Threshold Banner */}
        <section className="lg:col-span-7 space-y-4">
          <div className="rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
            <div className="rounded-[20px] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden bg-[#FAF8F6] dark:bg-[#0F1115]">
              <canvas
                ref={canvasRef}
                className="w-full h-[290px] sm:h-[320px] block"
                aria-label="Evacuated quartz phototube showing light beam, metallic cathode, anode, electron motion, and microammeter"
              />
            </div>

            {!isAboveThreshold && intensityPct > 0 ? (
              <div className="rounded-2xl bg-[#FFFBEB] dark:bg-[#2B1F11] border border-[#FDE68A] dark:border-[#5D411E] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-mono font-semibold text-[#B45309] dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  ν &lt; ν₀ (Below Threshold) — Zero emission even at 100% intensity
                </span>
              </div>
            ) : isAboveThreshold && voltageV <= -stoppingV && intensityPct > 0 ? (
              <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-mono font-semibold text-[#6D28D9] dark:text-violet-300">
                <Zap className="w-4 h-4 shrink-0" />
                <span>
                  Retarding voltage V ≤ −V₀ (−{stoppingV.toFixed(2)} V) — All e⁻ turned back; I = 0.00 μA
                </span>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-2.5 text-xs text-stone-600 dark:text-stone-300">
                <strong className="font-mono text-[#1A1918] dark:text-[#F5F3EF]">{metal.name}:</strong>{' '}
                {metal.note}
              </div>
            )}
          </div>
        </section>

        {/* Right: Controls */}
        <aside className="lg:col-span-5 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-5">
          {/* Metal Target Pills */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
              Metal Target (NCERT Table 2.2)
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
              {PHOTOELECTRIC_METALS.map((m) => {
                const active = m.id === metalId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMetalId(m.id)}
                    className={`px-2.5 py-2 rounded-2xl border text-center font-mono transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                    }`}
                  >
                    <div className="text-sm font-bold">{m.symbol}</div>
                    <div className="text-[10px] opacity-80">W₀ = {m.workFunctionEv.toFixed(2)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wavelength λ & Frequency ν Slider */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                Wavelength λ / Frequency ν
              </span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${spectrum.badgeBg} ${spectrum.badgeText}`}>
                {spectrum.band}
              </span>
            </div>
            <input
              type="range"
              min={150}
              max={850}
              step={1}
              value={lambdaNm}
              onChange={(e) => setLambdaNm(Number(e.target.value))}
              aria-label="Incident light wavelength in nanometres"
              className="w-full accent-[#6D28D9] dark:accent-violet-400"
            />
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">λ = {lambdaNm} nm</span>
              <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                ν = {freq14.toFixed(2)} × 10¹⁴ Hz
              </span>
            </div>
          </div>

          {/* Light Intensity Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                <Sun className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
                <span>Light Intensity</span>
              </span>
              <span className="font-bold text-[#B45309] dark:text-amber-300 tabular-nums">
                {intensityPct}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={intensityPct}
              onChange={(e) => setIntensityPct(Number(e.target.value))}
              aria-label="Light intensity percentage"
              className="w-full accent-[#D97706] dark:accent-amber-400"
            />
          </div>

          {/* Battery Voltage V Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                Battery Voltage V
              </span>
              <span className={`font-bold tabular-nums ${voltageV < 0 ? 'text-[#B45309] dark:text-amber-300' : 'text-[#047857] dark:text-emerald-400'}`}>
                {voltageV > 0 ? `+${voltageV.toFixed(2)}` : voltageV < 0 ? `−${Math.abs(voltageV).toFixed(2)}` : '0.00'} V
              </span>
            </div>
            <input
              type="range"
              min={-4.0}
              max={4.0}
              step={0.05}
              value={voltageV}
              onChange={(e) => setVoltageV(Number(e.target.value))}
              aria-label="Battery voltage in volts"
              className="w-full accent-[#047857] dark:accent-emerald-400"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={!isAboveThreshold}
                onClick={handleSetStopping}
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-full bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] text-[11px] font-mono font-bold text-[#6D28D9] dark:text-violet-300 disabled:opacity-40 cursor-pointer"
              >
                Set to Stopping Potential (−V₀)
              </button>
              <button
                type="button"
                onClick={() => setVoltageV(0)}
                className="min-h-[38px] px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300 cursor-pointer"
              >
                0 V
              </button>
            </div>
            {isAboveThreshold && stoppingV > 4 && (
              <p className="text-[11px] font-mono text-[#B45309] dark:text-amber-300">
                Note: V₀ = {stoppingV.toFixed(2)} V exceeds the −4.00 V supply range (clamped to −4.00 V).
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Synchronized Live Graphs Panel */}
      <section className="rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#1A1918] dark:text-[#F5F3EF]">
            Synchronized Einstein Photoelectric Graphs
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'both', label: 'Side-by-Side', icon: Columns2 },
                { id: 'kmax', label: <>Graph A · K<sub>max</sub> vs. ν</>, icon: null },
                { id: 'iv', label: 'Graph B · I vs. V', icon: null },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setGraphView(t.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                  graphView === t.id
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                }`}
              >
                {t.icon && <t.icon className="w-3.5 h-3.5" />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${graphView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'}`}>
          {(graphView === 'both' || graphView === 'kmax') && (
            <div className="rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                  Graph A · K<sub>max</sub> (eV) vs. ν (×10¹⁴ Hz)
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-stone-600 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compareMetals}
                    onChange={(e) => setCompareMetals(e.target.checked)}
                    className="accent-[#1D4ED8]"
                  />
                  <span>Compare Metals (Parallel Slopes)</span>
                </label>
              </div>
              <KmaxVsFreqGraph
                metal={metal}
                freq14={freq14}
                kMaxEv={energyEv - metal.workFunctionEv}
                compareMetals={compareMetals}
              />
            </div>
          )}

          {(graphView === 'both' || graphView === 'iv') && (
            <div className="rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400">
                  Graph B · Photocurrent I (μA) vs. Voltage V
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-stone-600 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compareDouble}
                    onChange={(e) => setCompareDouble(e.target.checked)}
                    className="accent-[#8B5CF6]"
                  />
                  <span>Compare 2× Intensity</span>
                </label>
              </div>
              <CurrentVsVoltageGraph
                energyEv={energyEv}
                workFunctionEv={metal.workFunctionEv}
                intensityPct={intensityPct}
                voltageV={voltageV}
                currentUa={currentUa}
                compareDouble={compareDouble}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
