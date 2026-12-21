import React, { useEffect, useState } from 'react';

// ============================================================================
// EXHIBIT 01: MIXTURES, COLLOIDS & SEPARATION LAB (CLASS IX EXPLORATION CH. 2)
// ============================================================================
type MixtureType = 'solution' | 'colloid' | 'suspension';
type SeparationLabTab = 'tyndall' | 'distillation' | 'chromatography';

const MIXTURE_PROFILES: Record<
  MixtureType,
  {
    title: string;
    example: string;
    particleSize: string;
    homogeneous: string;
    tyndallResult: string;
    filterPaper: string;
    stability: string;
    liquidFill: string;
    beamInsideOpacity: number;
  }
> = {
  solution: {
    title: 'True Solution',
    example: 'Aqueous CuSO₄ / NaCl in Water',
    particleSize: '< 1 nm (< 10⁻⁹ m)',
    homogeneous: 'Homogeneous (single phase)',
    tyndallResult: 'No Scattering (Invisible beam path inside liquid)',
    filterPaper: 'Passes completely through filter paper',
    stability: 'Permanently stable; never settles',
    liquidFill: 'rgba(2, 132, 199, 0.22)',
    beamInsideOpacity: 0.04,
  },
  colloid: {
    title: 'Colloidal Sol / Emulsion',
    example: 'Diluted Milk / Starch Sol',
    particleSize: '1 nm – 1000 nm',
    homogeneous: 'Heterogeneous (appears uniform to naked eye)',
    tyndallResult: 'Strong Tyndall Cone (Bright scattered laser path)',
    filterPaper: 'Passes through ordinary filter paper (needs ultrafilter)',
    stability: 'Stable on standing; separated by centrifugation or alum coagulation',
    liquidFill: 'rgba(241, 245, 249, 0.72)',
    beamInsideOpacity: 0.85,
  },
  suspension: {
    title: 'Coarse Suspension',
    example: 'Chalk Powder / Muddy Water',
    particleSize: '> 1000 nm (> 10⁻⁶ m)',
    homogeneous: 'Heterogeneous (visible suspended grains)',
    tyndallResult: 'Scatters while stirred; disappears once particles settle',
    filterPaper: 'Residue trapped cleanly on filter paper',
    stability: 'Unstable; settles rapidly by gravity',
    liquidFill: 'rgba(214, 211, 209, 0.55)',
    beamInsideOpacity: 0.65,
  },
};

export const MixturesSeparationLab: React.FC = () => {
  const [labTab, setLabTab] = useState<SeparationLabTab>('tyndall');

  // Tyndall state
  const [mixture, setMixture] = useState<MixtureType>('colloid');
  const [beamOn, setBeamOn] = useState<boolean>(true);
  const [settled, setSettled] = useState<boolean>(false);
  const [motionPhase, setMotionPhase] = useState<number>(0);

  // Distillation state (Acetone 56 °C + Water 100 °C)
  const [heaterTemp, setHeaterTemp] = useState<number>(62);
  const [distillPhase, setDistillPhase] = useState<number>(0);

  // Paper Chromatography state (solvent progress 0–100%)
  const [solventRun, setSolventRun] = useState<number>(85);

  useEffect(() => {
    if (labTab !== 'distillation' || heaterTemp < 56) {
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setDistillPhase((now - start) * 0.003);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [labTab, heaterTemp]);

  useEffect(() => {
    if (labTab !== 'tyndall' || mixture === 'solution' || (mixture === 'suspension' && settled)) {
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setMotionPhase((now - start) * 0.0018);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [labTab, mixture, settled]);

  const profile = MIXTURE_PROFILES[mixture];
  const isColloid = mixture === 'colloid';
  const isSuspension = mixture === 'suspension';
  const isSolution = mixture === 'solution';
  const showTyndallCone = beamOn && (isColloid || (isSuspension && !settled));
  const screenSpotOpacity = !beamOn
    ? 0
    : isSuspension && !settled
    ? 0.28
    : isColloid
    ? 0.72
    : 0.98;
  const effectiveBeamOpacity =
    !beamOn ? 0 : isSolution ? 0 : isSuspension && settled ? 0 : isColloid ? 0.92 : 0.62;

  // Distillation derived metrics (distinguish mantle T from side-arm vapour thermometer)
  const isWarming = heaterTemp < 56;
  const isOverheating = heaterTemp >= 95;
  const vapourTemp = isWarming
    ? heaterTemp
    : !isOverheating
    ? 56
    : Math.min(100, Math.round(56 + ((heaterTemp - 95) / 15) * 44));
  const acetoneDistilledPct = isWarming
    ? 0
    : Math.min(100, Math.round(((heaterTemp - 56) / 19) * 100));

  // Chromatography derived heights (0–10.0 cm scale aligned to pencil baseline)
  const frontCm = +(solventRun * 0.1).toFixed(1);
  const yellowCm = +(frontCm * 0.82).toFixed(2);
  const cyanCm = +(frontCm * 0.54).toFixed(2);
  const magentaCm = +(frontCm * 0.28).toFixed(2);

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E4DF] dark:border-[#2E323B] pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLabTab('tyndall')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
              labTab === 'tyndall'
                ? 'bg-[#1D4ED8] text-white'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            1. Tyndall Beam &amp; Dispersion Test
          </button>
          <button
            type="button"
            onClick={() => setLabTab('distillation')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
              labTab === 'distillation'
                ? 'bg-[#1D4ED8] text-white'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            2. Simple Distillation (Acetone + Water)
          </button>
          <button
            type="button"
            onClick={() => setLabTab('chromatography')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
              labTab === 'chromatography'
                ? 'bg-[#1D4ED8] text-white'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            3. Paper Chromatography (R<sub>f</sub> Lab)
          </button>
        </div>
        <span className="text-xs font-mono text-stone-500">
          CLASS IX EXPLORATION · CH. 2
        </span>
      </div>

      {/* TAB 1: TYNDALL BEAM TEST */}
      {labTab === 'tyndall' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                OPTICAL CUVETTE BENCH · TYNDALL SCATTERING
              </span>
              <span className="text-xs font-mono font-semibold text-[#C2410C] dark:text-amber-400">
                {beamOn ? 'LASER BEAM ACTIVE (650 nm)' : 'LASER BEAM OFF'}
              </span>
            </div>

            <svg
              viewBox="0 0 430 220"
              className="w-full h-auto bg-[#121316] border border-[#2E323B]"
            >
              <defs>
                <linearGradient id="tyndallConeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.62" />
                  <stop offset="55%" stopColor="#F87171" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0.32" />
                </linearGradient>
                <filter id="tyndallSoftGlow" x="-15%" y="-60%" width="130%" height="220%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="dotGlow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Laser Torch Emitter on Left */}
              <rect x="18" y="96" width="52" height="24" rx="2" fill="#44403C" stroke="#A8A29E" />
              <rect x="70" y="102" width="8" height="12" fill="#DC2626" />
              <text x="44" y="137" textAnchor="middle" className="fill-stone-400 font-mono text-[9px]">
                Light Source
              </text>

              {/* Incident Beam in Clear Air (low opacity alignment beam) */}
              {beamOn && (
                <line
                  x1="78"
                  y1="108"
                  x2="138"
                  y2="108"
                  stroke="#EF4444"
                  strokeWidth="2"
                  opacity="0.35"
                />
              )}

              {/* Glass Cuvette Liquid Fill */}
              <rect
                x="138"
                y="54"
                width="156"
                height="126"
                fill={
                  isSuspension && settled
                    ? 'rgba(186, 230, 253, 0.14)'
                    : profile.liquidFill
                }
              />
              {/* Curved Liquid Meniscus */}
              <path
                d="M138 54 Q216 61 294 54"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="1.2"
                opacity="0.7"
              />

              {/* Settled Sediment Layer Base for Coarse Suspension */}
              {isSuspension && settled && (
                <rect
                  x="139"
                  y="167"
                  width="154"
                  height="12"
                  fill="#A8A29E"
                  opacity="0.48"
                />
              )}

              {/* Suspended / Brownian Colloidal Particles */}
              {isColloid &&
                Array.from({ length: 28 }, (_, idx) => {
                  const baseX = 148 + ((idx * 37) % 136);
                  const baseY = 64 + ((idx * 29) % 108);
                  const cx = baseX + Math.sin(motionPhase * (1 + (idx % 3) * 0.25) + idx * 1.3) * 2.8;
                  const cy = baseY + Math.cos(motionPhase * (0.9 + (idx % 4) * 0.2) + idx * 1.7) * 2.4;
                  const insideBeam = showTyndallCone && cy >= 96 && cy <= 120;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={insideBeam ? 1.9 : 1.45}
                      fill={insideBeam ? '#FECACA' : '#E2E8F0'}
                      opacity={insideBeam ? 0.92 : 0.45}
                    />
                  );
                })}

              {/* Coarse Suspension Particles */}
              {isSuspension &&
                Array.from({ length: 30 }, (_, idx) => {
                  const baseX = 148 + ((idx * 41) % 136);
                  const driftX = settled ? 0 : Math.sin(motionPhase * 0.7 + idx) * 2;
                  const baseY = settled ? 170 + (idx % 3) * 3.1 : 65 + ((idx * 31) % 103);
                  const driftY = settled ? 0 : Math.cos(motionPhase * 0.6 + idx * 1.5) * 1.8;
                  const cy = baseY + driftY;
                  const insideBeam = showTyndallCone && cy >= 94 && cy <= 122;
                  return (
                    <circle
                      key={idx}
                      cx={baseX + driftX}
                      cy={cy}
                      r="3.1"
                      fill={insideBeam ? '#FDE68A' : '#D6D3D1'}
                      opacity={settled ? 0.9 : insideBeam ? 0.95 : 0.78}
                      style={{ transition: 'cy 700ms ease-in-out' }}
                    />
                  );
                })}

              {/* Beam Path INSIDE Cuvette (True Solution = invisible; Colloid = vivid Tyndall Cone) */}
              {showTyndallCone && (
                <g filter="url(#tyndallSoftGlow)">
                  <polygon
                    points={
                      isColloid
                        ? '138,103 294,94 294,122 138,113'
                        : '138,104 294,96 294,120 138,112'
                    }
                    fill="url(#tyndallConeGrad)"
                    opacity={effectiveBeamOpacity}
                  />
                  <line
                    x1="138"
                    y1="108"
                    x2={isSuspension ? '265' : '294'}
                    y2="108"
                    stroke="#FCA5A5"
                    strokeWidth={isColloid ? 3.2 : 2.2}
                    opacity={effectiveBeamOpacity}
                  />
                  {/* Scattered micro-sparkles along the colloid Tyndall cone */}
                  {isColloid &&
                    Array.from({ length: 14 }, (_, idx) => {
                      const sx = 148 + ((idx * 23 + Math.sin(motionPhase + idx) * 6) % 134);
                      const sy = 108 + Math.sin(motionPhase * 1.4 + idx * 2.1) * 7;
                      return (
                        <circle
                          key={`sp-${idx}`}
                          cx={sx}
                          cy={sy}
                          r={1 + (idx % 2) * 0.6}
                          fill="#FFFFFF"
                          opacity={0.45 + 0.45 * Math.abs(Math.sin(motionPhase * 1.7 + idx))}
                        />
                      );
                    })}
                </g>
              )}

              {/* Subtle status badge inside cuvette after waiting 30 min */}
              {settled && isColloid && (
                <g>
                  <rect x="163" y="62" width="106" height="17" rx="3" fill="rgba(15, 23, 42, 0.72)" stroke="#38BDF8" strokeWidth="0.8" />
                  <text x="216" y="73.5" textAnchor="middle" className="fill-sky-300 font-mono text-[8px]">
                    Stable — no settling
                  </text>
                </g>
              )}
              {settled && isSuspension && (
                <g>
                  <rect x="157" y="62" width="118" height="17" rx="3" fill="rgba(15, 23, 42, 0.72)" stroke="#34D399" strokeWidth="0.8" />
                  <text x="216" y="73.5" textAnchor="middle" className="fill-emerald-300 font-mono text-[8px]">
                    Settled — cone vanishes
                  </text>
                </g>
              )}

              {/* Glass Cuvette Frame & Specular Highlight */}
              <rect
                x="138"
                y="40"
                width="156"
                height="140"
                fill="none"
                stroke="#E7E4DF"
                strokeWidth="2"
              />
              <line x1="144" y1="46" x2="144" y2="173" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.2" />

              {/* Emerging Beam in Clear Air onto Detector Screen */}
              {beamOn && (
                <line
                  x1="294"
                  y1="108"
                  x2="378"
                  y2="108"
                  stroke="#EF4444"
                  strokeWidth="2"
                  opacity={isSuspension && !settled ? 0.16 : isColloid ? 0.3 : 0.35}
                />
              )}

              {/* Right Detector Screen (always visible & labelled) */}
              <rect x="378" y="60" width="12" height="96" rx="1" fill="#292524" stroke="#A8A29E" />
              {beamOn && (
                <circle
                  cx="384"
                  cy="108"
                  r={isSuspension && !settled ? 6 : 4.8}
                  fill="#EF4444"
                  opacity={screenSpotOpacity}
                  filter="url(#dotGlow)"
                />
              )}
              <text x="384" y="172" textAnchor="middle" className="fill-stone-400 font-mono text-[9px]">
                Screen
              </text>

              <text x="216" y="202" textAnchor="middle" className="fill-stone-300 font-mono text-[10px]">
                {profile.title} — {profile.example}
              </text>
            </svg>

            {/* Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(['solution', 'colloid', 'suspension'] as MixtureType[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMixture(m);
                      setSettled(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-mono ${
                      mixture === m
                        ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                        : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]'
                    }`}
                  >
                    {MIXTURE_PROFILES[m].title}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBeamOn((b) => !b)}
                  className={`px-3 py-1.5 text-xs font-mono border ${
                    beamOn
                      ? 'bg-[#C2410C] text-white border-[#C2410C]'
                      : 'border-[#E7E4DF] dark:border-[#2E323B]'
                  }`}
                >
                  {beamOn ? 'Switch Beam Off' : 'Switch Beam On'}
                </button>
                <button
                  type="button"
                  onClick={() => setSettled((s) => !s)}
                  className="px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22]"
                >
                  {settled ? 'Stir Mixture' : 'Wait 30 min (Sediment)'}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                ANALYTICAL OBSERVATION CARD
              </div>
              <h4 className="text-xl font-display font-semibold mt-1">{profile.title}</h4>
              <p className="text-xs font-mono text-stone-500 mt-0.5">{profile.example}</p>

              <dl className="mt-5 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 font-mono">Particle Diameter</dt>
                  <dd className="font-mono font-semibold text-right">{profile.particleSize}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 font-mono">Phase Nature</dt>
                  <dd className="text-right">{profile.homogeneous}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 font-mono">Tyndall Scattering</dt>
                  <dd className="text-right font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    {profile.tyndallResult}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 font-mono">Filtration Test</dt>
                  <dd className="text-right">{profile.filterPaper}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500 font-mono">Standing Stability</dt>
                  <dd className="text-right">{profile.stability}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs text-stone-500">
              Exploration Key Rule: Ordinary filter paper pores (~10,000 nm) retain only coarse suspensions;
              colloids require centrifugation or alum coagulation.
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SIMPLE DISTILLATION */}
      {labTab === 'distillation' && (() => {
        const dropT = (distillPhase * 0.45) % 1;
        const dropX = 160 + dropT * 148;
        const dropY = 94.3 + dropT * 42.3;
        const dripY = 140 + ((distillPhase * 0.7) % 1) * 42;
        const distillateFillTop = 190 - acetoneDistilledPct * 0.26;
        const distillateColor = isOverheating
          ? 'rgba(14, 165, 233, 0.35)'
          : 'rgba(4, 120, 87, 0.35)';
        const dropletColor = isOverheating ? '#0284C7' : '#047857';

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
              <div className="flex items-center justify-between gap-3 mb-3 text-xs font-mono">
                <span className="uppercase tracking-wider text-stone-500 truncate">
                  LIEBIG CONDENSER · ACETONE (56 °C) + WATER (100 °C)
                </span>
                <span
                  className={`font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                    isOverheating
                      ? 'text-red-600 dark:text-red-400'
                      : !isWarming
                      ? 'text-[#047857] dark:text-emerald-400'
                      : 'text-[#C2410C] dark:text-amber-400'
                  }`}
                >
                  Vapour T: {vapourTemp} °C
                </span>
              </div>

              <svg
                viewBox="0 0 460 232"
                className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
              >
                <defs>
                  <clipPath id="distillFlaskClip">
                    <circle cx="100" cy="146" r="35" />
                  </clipPath>
                </defs>

                {/* Distillation Flask (~50% liquid fill clipped to lower semicircle) */}
                <g clipPath="url(#distillFlaskClip)">
                  <rect x="64" y="146" width="72" height="38" fill="rgba(29, 78, 216, 0.22)" />
                  {/* Horizontal Liquid Meniscus */}
                  <line x1="64" y1="146" x2="136" y2="146" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.65" />
                  {/* Animated Boiling Bubbles when T_mantle >= 56 °C */}
                  {!isWarming &&
                    Array.from({ length: 6 }, (_, idx) => {
                      const p = (distillPhase * 0.55 + idx * 0.17) % 1;
                      const bx = 80 + idx * 8 + Math.sin(distillPhase + idx * 2) * 1.6;
                      const by = 176 - p * 30;
                      return (
                        <circle
                          key={`bb-${idx}`}
                          cx={bx}
                          cy={by}
                          r={1.6 + (idx % 2) * 0.7}
                          fill="#FFFFFF"
                          opacity={0.75 * (1 - p * 0.5)}
                        />
                      );
                    })}
                </g>
                <circle cx="100" cy="146" r="36" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
                <rect x="90" y="58" width="20" height="54" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
                {/* Cork Stopper */}
                <rect x="88" y="51" width="24" height="8" rx="1" fill="#A8A29E" />

                {/* Rising Vapour Trail up neck toward side-arm */}
                {!isWarming &&
                  Array.from({ length: 4 }, (_, idx) => {
                    const p = (distillPhase * 0.48 + idx * 0.25) % 1;
                    const vx = 100 + Math.sin(distillPhase * 1.5 + idx * 1.8) * 3.5;
                    const vy = 142 - p * 56;
                    return (
                      <circle
                        key={`vp-${idx}`}
                        cx={vx}
                        cy={vy}
                        r={2 + p * 1.4}
                        fill={isOverheating ? '#38BDF8' : '#34D399'}
                        opacity={0.48 * (1 - p * 0.45)}
                      />
                    );
                  })}

                {/* Thermometer with bulb directly at side-arm junction (100, 80) */}
                <line x1="100" y1="22" x2="100" y2="79" stroke="#DC2626" strokeWidth="2" />
                <circle cx="100" cy="80" r="3.6" fill="#DC2626" />
                {/* Pointer line from label to red bulb */}
                <text x="72" y="34" textAnchor="end" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                  Bulb at side-arm
                </text>
                <polyline
                  points="75,32 82,32 96,75"
                  fill="none"
                  className="stroke-stone-400 dark:stroke-stone-500"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />

                {/* Burner Flame */}
                <path
                  d="M89 198 Q100 174 111 198 Z"
                  fill={heaterTemp > 40 ? (isOverheating ? '#DC2626' : '#EA580C') : '#94A3B8'}
                  opacity="0.88"
                />

                {/* Vapor Side Arm */}
                <line x1="110" y1="80" x2="320" y2="140" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="4" />

                {/* Liebig Cooling Jacket (aligned cleanly to side-arm angle 15.95°) */}
                <polygon
                  points="159.2,82.6 272.7,115.0 266.7,136.2 153.2,103.8"
                  fill="rgba(2, 132, 199, 0.16)"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />

                {/* Upper Nozzle: Warm Water OUT (top) */}
                <line x1="171" y1="86" x2="171" y2="66" stroke="#0284C7" strokeWidth="2" />
                <polygon points="171,61 167.5,68 174.5,68" fill="#0284C7" />
                <text x="171" y="54" textAnchor="middle" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[8px] font-medium">
                  Warm water OUT (top)
                </text>

                {/* Lower Nozzle: Cold Water IN (bottom) — arrow up into jacket, label cleanly lower/left */}
                <line x1="255" y1="133" x2="255" y2="152" stroke="#0284C7" strokeWidth="2" />
                <polygon points="255,134 251.5,141 258.5,141" fill="#0284C7" />
                <text x="236" y="170" textAnchor="middle" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[8px] font-medium">
                  Cold water IN (bottom)
                </text>

                {/* Subtle counter-current coolant arrow inside jacket */}
                <text x="213" y="114" textAnchor="middle" transform="rotate(15.95 213 114)" className="fill-[#0284C7] dark:fill-sky-300 font-mono text-[7.5px]" opacity="0.75">
                  ← coolant
                </text>

                {/* Condensing droplets along tube & dripping into receiver */}
                {!isWarming && (
                  <g>
                    <circle cx={dropX} cy={dropY} r="2.8" fill={dropletColor} />
                    <circle cx="212" cy="109.1" r="2.4" fill={dropletColor} opacity="0.65" />
                    <circle cx="334" cy={dripY} r="3" fill={dropletColor} opacity="0.9" />
                  </g>
                )}

                {/* Receiving Conical Flask */}
                <path
                  d="M321 142 L303 192 L365 192 L347 142"
                  fill="none"
                  className="stroke-stone-700 dark:stroke-stone-300"
                  strokeWidth="2"
                />
                {/* Distillate liquid level */}
                {acetoneDistilledPct > 0 && (
                  <polygon
                    points={`${319 - acetoneDistilledPct * 0.14},${distillateFillTop} ${349 + acetoneDistilledPct * 0.14},${distillateFillTop} 363,191 305,191`}
                    fill={distillateColor}
                  />
                )}

                <text x="100" y="216" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">
                  Acetone + Water Mixture
                </text>
                <text
                  x="334"
                  y="216"
                  textAnchor="middle"
                  className={`font-mono text-[9px] font-bold ${
                    isOverheating
                      ? 'fill-[#0284C7] dark:fill-sky-400'
                      : 'fill-[#047857] dark:fill-emerald-400'
                  }`}
                >
                  {isOverheating ? `Mixed Distillate (${acetoneDistilledPct}%)` : `Pure Acetone (${acetoneDistilledPct}%)`}
                </text>
              </svg>

              <div className="mt-4">
                <label className="flex items-center justify-between gap-2 text-xs font-mono mb-1">
                  <span>Heating Mantle Temperature (T<sub>mantle</sub>):</span>
                  <span className="font-semibold tabular-nums whitespace-nowrap">{heaterTemp} °C</span>
                </label>
                <input
                  type="range"
                  min={25}
                  max={110}
                  value={heaterTemp}
                  onChange={(e) => setHeaterTemp(parseInt(e.target.value, 10))}
                  className="w-full accent-[#C2410C]"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-500 mt-0.5 tabular-nums">
                  <span>25 °C</span>
                  <span>56 °C (Acetone b.p.)</span>
                  <span>95 °C (Overheat)</span>
                  <span>110 °C</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                THERMAL PHASE STATUS
              </div>
              <h4 className="text-xl font-display font-semibold">
                {isWarming
                  ? 'Warming Miscible Mixture (No Vaporization)'
                  : !isOverheating
                  ? 'Acetone Boiling Plateau (Vapour at 56 °C)'
                  : 'Warning: Overheating — Water Co-Vaporising'}
              </h4>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                {isWarming
                  ? 'Both acetone (b.p. 56 °C) and water (b.p. 100 °C) remain liquid. Raise the mantle temperature to 56 °C to start distillation.'
                  : !isOverheating
                  ? 'The side-arm thermometer holds steady at 56 °C while pure acetone vaporises, condenses in the cold-water Liebig jacket, and collects cleanly while water remains in the flask.'
                  : 'Above 95 °C mantle heat, vapour temperature climbs toward 100 °C as water starts co-vaporising with acetone. Keep mantle near 60–75 °C for a pure distillate.'}
              </p>

              {/* Compact 2-Row Live Telemetry Mini-Card */}
              <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-stone-500">Vapour Thermometer</dt>
                  <dd className="text-right font-semibold tabular-nums whitespace-nowrap">
                    {vapourTemp} °C{' '}
                    <span className="font-normal text-stone-500">
                      ({isWarming ? 'warming' : !isOverheating ? 'plateau' : 'climbing'})
                    </span>
                  </dd>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-stone-500">Distillate Purity</dt>
                  <dd
                    className={`text-right font-semibold whitespace-nowrap ${
                      isWarming
                        ? 'text-stone-500'
                        : !isOverheating
                        ? 'text-[#047857] dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isWarming ? '— (None yet)' : !isOverheating ? 'Pure Acetone' : 'Acetone + Water'}
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono text-stone-500">
                Boiling Point Gap: ΔT<sub>b</sub> = 100 °C − 56 °C = 44 °C (&gt; 25 °C criterion for Simple Distillation).
              </div>
            </div>
          </div>
        );
      })()}

      {/* TAB 3: PAPER CHROMATOGRAPHY */}
      {labTab === 'chromatography' && (() => {
        const baselineY = 234;
        const pxPerCm = 17;
        const frontY = baselineY - frontCm * pxPerCm;
        const yellowY = baselineY - yellowCm * pxPerCm;
        const cyanY = baselineY - cyanCm * pxPerCm;
        const magentaY = baselineY - magentaCm * pxPerCm;

        // Enforce minimal vertical separation on right-hand text labels at very low solvent runs
        const yellowLabelY = Math.min(yellowY, baselineY - 30);
        const cyanLabelY = Math.max(yellowLabelY + 14, Math.min(cyanY, baselineY - 16));
        const magentaLabelY = Math.max(cyanLabelY + 14, magentaY);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
              <div className="flex items-center justify-between gap-3 mb-3 text-xs font-mono">
                <span className="uppercase tracking-wider text-stone-500 truncate">
                  ASCENDING PAPER CHROMATOGRAM (BLACK INK)
                </span>
                <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums whitespace-nowrap shrink-0">
                  Solvent Front: {frontCm.toFixed(1)} cm
                </span>
              </div>

              <svg
                viewBox="0 0 540 310"
                className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
              >
                {/* Glass Lid Label */}
                <text x="255" y="16" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                  Glass lid (keeps vapour saturated)
                </text>
                {/* Glass Lid / Cover Plate */}
                <rect x="172" y="23" width="166" height="8" rx="1.5" fill="rgba(148, 163, 184, 0.25)" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />

                {/* Glass Jar (centered cleanly x=180..330) */}
                <rect x="180" y="31" width="150" height="245" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="2" />

                {/* Mobile Phase Solvent Pool at bottom */}
                <rect x="181" y="250" width="148" height="25" fill="rgba(2, 132, 199, 0.2)" />
                <line x1="181" y1="250" x2="329" y2="250" stroke="#0284C7" strokeWidth="1" opacity="0.55" />

                {/* Horizontal Glass Rod / Suspension Clip */}
                <line x1="184" y1="43" x2="326" y2="43" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.5" />
                <rect x="249" y="38" width="12" height="11" rx="1" fill="#57534E" />

                {/* Filter Paper Strip */}
                <rect x="216" y="47" width="78" height="217" fill="#FBF9F6" stroke="#A8A29E" strokeWidth="1.2" />

                {/* Vertical 0–10 cm Ruler Scale along left edge of paper strip (0 cm = Pencil Baseline) */}
                {Array.from({ length: 11 }, (_, cm) => {
                  const ty = baselineY - cm * pxPerCm;
                  const major = cm % 2 === 0;
                  return (
                    <g key={`cm-${cm}`}>
                      <line
                        x1={major ? 210 : 213}
                        y1={ty}
                        x2={216}
                        y2={ty}
                        className="stroke-stone-500 dark:stroke-stone-400"
                        strokeWidth={major ? 1.1 : 0.8}
                      />
                      {major && (
                        <text
                          x="206"
                          y={ty + 3}
                          textAnchor="end"
                          className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] tabular-nums"
                        >
                          {cm}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Pencil Baseline (0 cm) */}
                <line x1="216" y1={baselineY} x2="294" y2={baselineY} stroke="#57534E" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1="172" y1={baselineY} x2="191" y2={baselineY} stroke="#78716C" strokeWidth="0.9" strokeDasharray="2 2" />
                <text x="166" y={baselineY + 3.5} textAnchor="end" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px]">
                  Pencil Line (0 cm)
                </text>

                {/* Solvent Pool Label */}
                <text x="166" y="265" textAnchor="end" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[9.5px]">
                  Solvent (mobile phase)
                </text>

                {/* Rising Solvent Front */}
                <line
                  x1="216"
                  y1={frontY}
                  x2="294"
                  y2={frontY}
                  stroke="#0284C7"
                  strokeWidth="1.7"
                  strokeDasharray="4 2"
                />
                <line x1="172" y1={frontY} x2="191" y2={frontY} stroke="#0284C7" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.7" />
                <text
                  x="166"
                  y={frontY + 3.5}
                  textAnchor="end"
                  className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[10px] font-medium"
                >
                  Solvent Front ({frontCm.toFixed(1)} cm)
                </text>

                {/* Subtle dotted horizontal guides from spots to right-side labels */}
                <polyline
                  points={`263,${yellowY} 342,${yellowLabelY}`}
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                  opacity="0.7"
                />
                <polyline
                  points={`263,${cyanY} 342,${cyanLabelY}`}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                  opacity="0.7"
                />
                <polyline
                  points={`263,${magentaY} 342,${magentaLabelY}`}
                  fill="none"
                  stroke="#DB2777"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                  opacity="0.7"
                />

                {/* Three Resolved Pigment Spots */}
                <circle cx="255" cy={yellowY} r="7.5" fill="#EAB308" opacity="0.92" />
                <circle cx="255" cy={cyanY} r="7.5" fill="#0284C7" opacity="0.92" />
                <circle cx="255" cy={magentaY} r="7.5" fill="#DB2777" opacity="0.92" />

                {/* Right-side Labels (generous margin x >= 348) */}
                <text x="348" y={yellowLabelY + 3.5} textAnchor="start" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px] font-medium">
                  Yellow (R<tspan baselineShift="sub" fontSize="8">f</tspan> = 0.82)
                </text>
                <text x="348" y={cyanLabelY + 3.5} textAnchor="start" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[11px] font-medium">
                  Cyan (R<tspan baselineShift="sub" fontSize="8">f</tspan> = 0.54)
                </text>
                <text x="348" y={magentaLabelY + 3.5} textAnchor="start" className="fill-[#DB2777] dark:fill-pink-400 font-mono text-[11px] font-medium">
                  Magenta (R<tspan baselineShift="sub" fontSize="8">f</tspan> = 0.28)
                </text>

                <text x="255" y="297" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                  Mobile phase ascends by capillary action (0 cm = pencil baseline)
                </text>
              </svg>

              <div className="mt-4">
                <label className="flex items-center justify-between gap-2 text-xs font-mono mb-1">
                  <span>Capillary Ascent Progress:</span>
                  <span className="tabular-nums whitespace-nowrap">{solventRun}% ({frontCm.toFixed(1)} cm)</span>
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={solventRun}
                  onChange={(e) => setSolventRun(parseInt(e.target.value, 10))}
                  className="w-full accent-[#1D4ED8]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                RETENTION FACTOR CALCULATOR
              </div>
              <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-stone-500">Solvent Front (d<sub>f</sub>)</dt>
                  <dd className="tabular-nums font-semibold whitespace-nowrap">{frontCm.toFixed(1)} cm</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-amber-600 dark:text-amber-400 font-semibold">Yellow Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums whitespace-nowrap">{yellowCm.toFixed(2)} cm → R<sub>f</sub> = 0.82</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#0284C7] dark:text-sky-400 font-semibold">Cyan Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums whitespace-nowrap">{cyanCm.toFixed(2)} cm → R<sub>f</sub> = 0.54</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#DB2777] dark:text-pink-400 font-semibold">Magenta Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums whitespace-nowrap">{magentaCm.toFixed(2)} cm → R<sub>f</sub> = 0.28</dd>
                </div>
              </dl>

              <div className="space-y-3 text-xs text-stone-600 dark:text-stone-300">
                <div className="font-mono text-sm font-semibold text-[#1A1918] dark:text-[#F5F3EF] bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-3 py-2">
                  R<sub>f</sub> = d(spot) / d(solvent front) &nbsp;
                  <span className="text-xs font-normal text-stone-500">(0 &lt; R<sub>f</sub> &lt; 1)</span>
                </div>
                <div className="p-2.5 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-200">
                  <strong className="font-mono text-[11px] uppercase tracking-wider">NCERT Exam Note: </strong>
                  Why pencil, not pen? Graphite is insoluble in the solvent; ink would dissolve and interfere with separation.
                </div>
                <p className="text-stone-500">
                  Higher R<sub>f</sub> indicates stronger solubility in the ascending mobile solvent; lower R<sub>f</sub> indicates stronger adsorption to stationary cellulose paper.
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

// ============================================================================
// EXHIBIT 02: JOURNEY INSIDE THE ATOM & ISOTOPE BUILDER (CLASS IX EXPLORATION CH. 4)
// ============================================================================
const NuclideSymbol: React.FC<{
  mass: number;
  z: number;
  sym: string;
  charge?: number;
  className?: string;
}> = ({ mass, z, sym, charge = 0, className = '' }) => {
  const chargeStr =
    charge === 0
      ? ''
      : charge > 0
      ? `${charge === 1 ? '' : charge}+`
      : `${Math.abs(charge) === 1 ? '' : Math.abs(charge)}−`;
  return (
    <span className={`inline-flex items-center leading-none align-middle font-mono ${className}`}>
      <span className="inline-flex flex-col text-[0.62em] leading-[0.95] text-right mr-[0.12em] tabular-nums">
        <span>{mass}</span>
        <span>{z}</span>
      </span>
      <span className="font-semibold">{sym}</span>
      {chargeStr && (
        <sup className="text-[0.62em] font-semibold -top-[0.42em] ml-[0.06em]">
          {chargeStr}
        </sup>
      )}
    </span>
  );
};

function electronAngleOffset(count: number): number {
  // Keep every electron well clear of the −45° shell-label radial line
  if (count <= 4) return -Math.PI / 2;
  return -Math.PI / 4 + Math.PI / count;
}
const ELEMENTS_1_TO_20 = [
  { z: 1, sym: 'H', name: 'Hydrogen' },
  { z: 2, sym: 'He', name: 'Helium' },
  { z: 3, sym: 'Li', name: 'Lithium' },
  { z: 4, sym: 'Be', name: 'Beryllium' },
  { z: 5, sym: 'B', name: 'Boron' },
  { z: 6, sym: 'C', name: 'Carbon' },
  { z: 7, sym: 'N', name: 'Nitrogen' },
  { z: 8, sym: 'O', name: 'Oxygen' },
  { z: 9, sym: 'F', name: 'Fluorine' },
  { z: 10, sym: 'Ne', name: 'Neon' },
  { z: 11, sym: 'Na', name: 'Sodium' },
  { z: 12, sym: 'Mg', name: 'Magnesium' },
  { z: 13, sym: 'Al', name: 'Aluminium' },
  { z: 14, sym: 'Si', name: 'Silicon' },
  { z: 15, sym: 'P', name: 'Phosphorus' },
  { z: 16, sym: 'S', name: 'Sulfur' },
  { z: 17, sym: 'Cl', name: 'Chlorine' },
  { z: 18, sym: 'Ar', name: 'Argon' },
  { z: 19, sym: 'K', name: 'Potassium' },
  { z: 20, sym: 'Ca', name: 'Calcium' },
];

function computeBohrShells(eCount: number): number[] {
  const k = Math.min(eCount, 2);
  const rem1 = Math.max(0, eCount - 2);
  const l = Math.min(rem1, 8);
  const rem2 = Math.max(0, rem1 - 8);
  const m = Math.min(rem2, 8);
  const n = Math.max(0, rem2 - 8);
  return [k, l, m, n].filter((v, idx) => idx === 0 || v > 0);
}

export const AtomIsotopeBuilder: React.FC = () => {
  const [protons, setProtons] = useState<number>(6);
  const [neutrons, setNeutrons] = useState<number>(6);
  const [electrons, setElectrons] = useState<number>(6);

  const el = ELEMENTS_1_TO_20.find((e) => e.z === protons) || ELEMENTS_1_TO_20[5];
  const massNumber = protons + neutrons;
  const netCharge = protons - electrons;
  const shells = computeBohrShells(electrons);
  const valenceElectrons = shells[shells.length - 1] || 0;

  const valency =
    protons === 2 && electrons === 2
      ? 0
      : valenceElectrons <= 4
      ? valenceElectrons
      : 8 - valenceElectrons;

  const specialNuclideNote: React.ReactNode = (() => {
    if (protons === 1 && neutrons === 0)
      return (
        <>
          Isotope: Protium (<NuclideSymbol mass={1} z={1} sym="H" />) — no neutron in nucleus.
        </>
      );
    if (protons === 1 && neutrons === 1)
      return (
        <>
          Isotope: Deuterium (<NuclideSymbol mass={2} z={1} sym="H" />) — heavy hydrogen used in D<sub>2</sub>O.
        </>
      );
    if (protons === 1 && neutrons === 2)
      return (
        <>
          Isotope: Tritium (<NuclideSymbol mass={3} z={1} sym="H" />) — radioactive hydrogen isotope.
        </>
      );
    if (protons === 6 && neutrons === 6)
      return (
        <>
          Standard Carbon-12 (<NuclideSymbol mass={12} z={6} sym="C" />) — IUPAC reference for 1 u atomic mass.
        </>
      );
    if (protons === 6 && neutrons === 8)
      return (
        <>
          Isotope: Carbon-14 (<NuclideSymbol mass={14} z={6} sym="C" />) — used in archaeological radiocarbon dating.
        </>
      );
    if (protons === 17 && (neutrons === 18 || neutrons === 20))
      return (
        <>
          Isotope Pair: <NuclideSymbol mass={35} z={17} sym="Cl" /> (75%) &amp;{' '}
          <NuclideSymbol mass={37} z={17} sym="Cl" /> (25%) → average atomic mass 35.5 u.
        </>
      );
    if ((protons === 18 && neutrons === 22) || (protons === 20 && neutrons === 20))
      return (
        <>
          Isobar Pair: <NuclideSymbol mass={40} z={18} sym="Ar" /> (18p<sup>+</sup>, 22n<sup>0</sup>) &amp;{' '}
          <NuclideSymbol mass={40} z={20} sym="Ca" /> (20p<sup>+</sup>, 20n<sup>0</sup>) share Mass Number A = 40.
        </>
      );
    return (
      <>
        Bohr–Bury shell occupancy follows maximum 2n<sup>2</sup> and outermost octet rule (max 8 e<sup>−</sup>).
      </>
    );
  })();

  const isotopeIsobarInsight: { kind: 'isotope' | 'isobar'; text: string } | null = (() => {
    if (protons === 1 && (neutrons === 0 || neutrons === 1 || neutrons === 2)) {
      return { kind: 'isotope', text: 'Isotopes: Same Z = 1, different neutrons (0, 1, or 2)' };
    }
    if (protons === 6 && (neutrons === 6 || neutrons === 8)) {
      return { kind: 'isotope', text: 'Isotopes: Same Z = 6, different neutrons (6 vs 8)' };
    }
    if (protons === 17 && (neutrons === 18 || neutrons === 20)) {
      return { kind: 'isotope', text: 'Isotopes: Same Z = 17, different neutrons (18 vs 20)' };
    }
    if ((protons === 18 && neutrons === 22) || (protons === 20 && neutrons === 20)) {
      return { kind: 'isobar', text: 'Isobars: Same mass number A = 40, different atomic numbers Z (18 vs 20)' };
    }
    return null;
  })();

  const shellRadii = [50, 82, 114, 146];
  const shellNames = ['K', 'L', 'M', 'N'];
  const labelAngle = -Math.PI / 4; // dedicated −45° radial ray for K, L, M, N
  const cxBohr = 170;
  const cyBohr = 165;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Bohr Concentric Shell Visualizer */}
      <div className="lg:col-span-6 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="uppercase tracking-widest text-stone-500">
            BOHR STATIONARY SHELL MODEL
          </span>
          <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            Shells: ({shells.join(', ')})
          </span>
        </div>

        <div className="my-2 flex flex-col items-center justify-center">
          <svg viewBox="0 0 340 330" className="w-full max-w-[390px] h-auto">
            {/* Subtle −45° reference guide ray for shell letters */}
            <line
              x1={cxBohr + Math.cos(labelAngle) * 32}
              y1={cyBohr + Math.sin(labelAngle) * 32}
              x2={cxBohr + Math.cos(labelAngle) * (shellRadii[shells.length - 1] + 10)}
              y2={cyBohr + Math.sin(labelAngle) * (shellRadii[shells.length - 1] + 10)}
              stroke="#94A3B8"
              strokeWidth="0.8"
              strokeDasharray="2 3"
              opacity="0.35"
            />

            {/* Concentric K, L, M, N Orbits */}
            {shells.map((count, sIdx) => {
              const r = shellRadii[sIdx];
              const isValence = sIdx === shells.length - 1;
              const startAngle = electronAngleOffset(count);
              const lx = cxBohr + Math.cos(labelAngle) * r;
              const ly = cyBohr + Math.sin(labelAngle) * r;
              return (
                <g key={sIdx}>
                  <circle
                    cx={cxBohr}
                    cy={cyBohr}
                    r={r}
                    fill="none"
                    stroke={isValence ? '#D97706' : '#78716C'}
                    strokeDasharray={isValence ? '4 2.5' : '3 3'}
                    strokeWidth={isValence ? 1.5 : 1.2}
                    opacity={isValence ? 0.85 : 0.65}
                  />
                  {/* Electrons positioned strictly clear of the −45° shell-label ray */}
                  {Array.from({ length: count }, (_, eIdx) => {
                    const angle = startAngle + (eIdx / count) * Math.PI * 2;
                    const ex = cxBohr + Math.cos(angle) * r;
                    const ey = cyBohr + Math.sin(angle) * r;
                    return (
                      <circle
                        key={eIdx}
                        cx={ex}
                        cy={ey}
                        r={isValence ? 5.6 : 5}
                        fill={isValence ? '#D97706' : '#1D4ED8'}
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                      />
                    );
                  })}
                  {/* Opaque pill halo + shell letter along −45° ray */}
                  <rect
                    x={lx - 8}
                    y={ly - 7.5}
                    width="16"
                    height="15"
                    rx="3"
                    className="fill-[#F4F1EA] dark:fill-[#17191E]"
                    opacity="0.95"
                  />
                  <text
                    x={lx}
                    y={ly + 3.5}
                    textAnchor="middle"
                    className={`font-mono text-[10px] font-bold ${
                      isValence ? 'fill-amber-700 dark:fill-amber-400' : 'fill-stone-600 dark:fill-stone-300'
                    }`}
                  >
                    {shellNames[sIdx]}
                  </text>
                </g>
              );
            })}

            {/* Central Nucleus */}
            <circle cx={cxBohr} cy={cyBohr} r="27" fill="#C2410C" />
            <text
              x={cxBohr}
              y={cyBohr - 3}
              textAnchor="middle"
              className="fill-white font-mono text-[11px] font-bold"
            >
              {protons}p<tspan dy="-3.5" fontSize="7.5">+</tspan><tspan dy="3.5" />
            </text>
            <text
              x={cxBohr}
              y={cyBohr + 11.5}
              textAnchor="middle"
              className="fill-amber-100 font-mono text-[10.5px]"
            >
              {neutrons}n<tspan dy="-3.5" fontSize="7.5">0</tspan><tspan dy="3.5" />
            </text>
          </svg>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10.5px] font-mono text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] inline-block" />
              Inner Core e<sup>−</sup>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block" />
              Valence e<sup>−</sup> (outermost shell)
            </span>
          </div>
        </div>

        {/* Isotope & Isobar Presets */}
        <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            Quick-Load Isotope &amp; Isobar Presets:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { mass: 12, z: 6, sym: 'C', tag: 'Carbon-12', p: 6, n: 6, e: 6 },
              { mass: 14, z: 6, sym: 'C', tag: 'Isotope', p: 6, n: 8, e: 6 },
              { mass: 35, z: 17, sym: 'Cl', tag: 'Isotope', p: 17, n: 18, e: 17 },
              { mass: 37, z: 17, sym: 'Cl', tag: 'Isotope', p: 17, n: 20, e: 17 },
              { mass: 40, z: 18, sym: 'Ar', tag: 'Isobar', p: 18, n: 22, e: 18 },
              { mass: 40, z: 20, sym: 'Ca', tag: 'Isobar', p: 20, n: 20, e: 20 },
            ].map((preset) => {
              const active = protons === preset.p && neutrons === preset.n && electrons === preset.e;
              return (
                <button
                  key={`${preset.mass}-${preset.z}-${preset.sym}`}
                  type="button"
                  onClick={() => {
                    setProtons(preset.p);
                    setNeutrons(preset.n);
                    setElectrons(preset.e);
                  }}
                  className={`px-2.5 py-1.5 text-[11px] font-mono border inline-flex items-center gap-1.5 transition-colors ${
                    active
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                  }`}
                >
                  <NuclideSymbol mass={preset.mass} z={preset.z} sym={preset.sym} />
                  <span className={active ? 'text-blue-100' : 'text-stone-500 dark:text-stone-400'}>
                    ({preset.tag})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Subatomic Particle Controls & Live Nuclide Placard */}
      <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
              SUBATOMIC BUILDER &amp; VALENCY
            </span>
            <span className="text-xl text-[#1A1918] dark:text-[#F5F3EF]">
              <NuclideSymbol
                mass={massNumber}
                z={protons}
                sym={el.sym}
                charge={netCharge}
              />
            </span>
          </div>

          <h4 className="text-2xl font-display font-semibold mt-1">
            {el.name}{' '}
            <span className="text-sm font-mono font-normal text-stone-500">
              ({netCharge === 0 ? 'Neutral Atom' : netCharge > 0 ? 'Cation' : 'Anion'})
            </span>
          </h4>

          {isotopeIsobarInsight && (
            <div
              className={`mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border rounded-sm ${
                isotopeIsobarInsight.kind === 'isobar'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
                  : 'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800/60'
              }`}
            >
              {isotopeIsobarInsight.text}
            </div>
          )}

          {/* Sliders */}
          <div className="mt-5 space-y-3.5">
            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Protons (p<sup>+</sup> · Defines Element Z):</span>
                <span className="font-semibold text-[#C2410C]">{protons}</span>
              </label>
              <input
                type="range"
                min={1}
                max={20}
                value={protons}
                onChange={(e) => {
                  const p = parseInt(e.target.value, 10);
                  setProtons(p);
                  setElectrons(p);
                  setNeutrons(p === 1 ? 0 : p);
                }}
                className="w-full accent-[#C2410C]"
              />
            </div>

            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Neutrons (n<sup>0</sup> · Controls Isotopes &amp; Mass A):</span>
                <span className="font-semibold text-stone-700 dark:text-stone-300">{neutrons}</span>
              </label>
              <input
                type="range"
                min={0}
                max={24}
                value={neutrons}
                onChange={(e) => setNeutrons(parseInt(e.target.value, 10))}
                className="w-full accent-stone-600"
              />
            </div>

            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Electrons (e<sup>−</sup> · Controls Charge &amp; Octet):</span>
                <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">{electrons}</span>
              </label>
              <input
                type="range"
                min={1}
                max={20}
                value={electrons}
                onChange={(e) => setElectrons(parseInt(e.target.value, 10))}
                className="w-full accent-[#1D4ED8]"
              />
            </div>
          </div>

          {/* Metrics Grid */}
          <dl className="mt-5 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex justify-between gap-2">
              <dt className="text-stone-500">Atomic Number (Z) / Mass Number (A)</dt>
              <dd className="tabular-nums font-semibold text-right">
                Z = {protons} · A = {massNumber}
                <span className="block text-[10px] font-normal text-stone-500">
                  Approx. Atomic Mass ≈ {massNumber} u
                </span>
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Valence Electrons / Combining Valency</dt>
              <dd className="tabular-nums font-semibold text-[#047857] dark:text-emerald-400">
                {valenceElectrons} e<sup>−</sup> · Valency = {valency}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Net Electric Charge</dt>
              <dd className="tabular-nums">
                {netCharge === 0 ? '0 (Electrically Neutral)' : netCharge > 0 ? `+${netCharge}` : `−${Math.abs(netCharge)}`}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] text-xs text-stone-700 dark:text-stone-300">
            <strong className="font-mono uppercase text-[#1D4ED8] dark:text-[#60A5FA]">
              Curatorial Note:{' '}
            </strong>
            {specialNuclideNote}
          </div>
          <a
            href="/chemistry/labs/valency-charge"
            className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
          >
            Open Full Valency &amp; Electron-Transfer Lab →
          </a>
        </div>
      </div>
    </div>
  );
};
