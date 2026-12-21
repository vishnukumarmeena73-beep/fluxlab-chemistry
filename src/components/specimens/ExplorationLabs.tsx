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

  // Paper Chromatography state (solvent progress 0–100%)
  const [solventRun, setSolventRun] = useState<number>(85);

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

  // Distillation derived metrics
  const acetoneDistilledPct =
    heaterTemp < 56 ? 0 : heaterTemp <= 65 ? Math.round(((heaterTemp - 56) / 9) * 100) : 100;
  const waterBoiling = heaterTemp >= 100;

  // Chromatography derived heights (solvent front max 120px = 10.0 cm)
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
      {labTab === 'distillation' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="uppercase tracking-widest text-stone-500">
                LIEBIG CONDENSER APPARATUS (ACETONE 56 °C + WATER 100 °C)
              </span>
              <span className="font-semibold text-[#C2410C] tabular-nums">
                Thermometer: {heaterTemp} °C
              </span>
            </div>

            <svg
              viewBox="0 0 430 220"
              className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
            >
              {/* Distillation Flask */}
              <circle cx="95" cy="138" r="36" fill="rgba(29, 78, 216, 0.14)" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
              <rect x="85" y="54" width="20" height="52" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
              {/* Cork Stopper */}
              <rect x="83" y="48" width="24" height="8" rx="1" fill="#A8A29E" />
              {/* Thermometer with bulb positioned right at the side-arm (vapor temperature) */}
              <line x1="95" y1="20" x2="95" y2="75" stroke="#DC2626" strokeWidth="2" />
              <circle cx="95" cy="76" r="3.4" fill="#DC2626" />
              <text x="78" y="34" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Bulb at side-arm
              </text>
              {/* Burner Flame */}
              <path
                d="M84 191 Q95 166 106 191 Z"
                fill={heaterTemp > 40 ? '#EA580C' : '#94A3B8'}
                opacity="0.85"
              />
              {/* Vapor Side Arm & Liebig Water Condenser */}
              <line x1="105" y1="76" x2="305" y2="132" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="4" />
              <g transform="rotate(15.6 150 86)">
                <rect
                  x="150"
                  y="75"
                  width="116"
                  height="22"
                  rx="2"
                  fill="rgba(2, 132, 199, 0.16)"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                {/* Water IN (bottom / lower end) */}
                <line x1="254" y1="97" x2="254" y2="112" stroke="#0284C7" strokeWidth="2" />
                {/* Water OUT (top / upper end) */}
                <line x1="162" y1="75" x2="162" y2="60" stroke="#0284C7" strokeWidth="2" />
              </g>
              <text x="242" y="140" textAnchor="middle" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[7.5px]">
                Cold water IN (bottom)
              </text>
              <text x="166" y="54" textAnchor="middle" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[7.5px]">
                Warm water OUT (top)
              </text>
              {/* Vapor / Condensing droplets */}
              {heaterTemp >= 56 && (
                <g>
                  <circle cx="168" cy="94" r="2.8" fill="#047857" />
                  <circle cx="215" cy="107" r="2.8" fill="#047857" />
                  <circle cx="264" cy="121" r="2.8" fill="#047857" />
                  <circle cx="312" cy="147" r="3.4" fill="#047857" />
                </g>
              )}
              {/* Receiving Conical Flask */}
              <path
                d="M300 138 L283 185 L343 185 L326 138"
                fill="none"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="2"
              />
              {/* Distillate liquid level */}
              {acetoneDistilledPct > 0 && (
                <polygon
                  points={`291,${183 - acetoneDistilledPct * 0.25} 335,${183 - acetoneDistilledPct * 0.25} 341,184 285,184`}
                  fill="rgba(4, 120, 87, 0.35)"
                />
              )}
              <text x="95" y="207" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">
                Acetone + Water Mixture
              </text>
              <text x="313" y="207" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
                Pure Acetone ({acetoneDistilledPct}%)
              </text>
            </svg>

            <div className="mt-4">
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Heating Mantle Temperature:</span>
                <span>{heaterTemp} °C</span>
              </label>
              <input
                type="range"
                min={25}
                max={105}
                value={heaterTemp}
                onChange={(e) => setHeaterTemp(parseInt(e.target.value, 10))}
                className="w-full accent-[#C2410C]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
              THERMAL PHASE STATUS
            </div>
            <h4 className="text-xl font-display font-semibold">
              {heaterTemp < 56
                ? 'Warming Miscible Mixture (No Vaporization)'
                : !waterBoiling
                ? 'Selective Vaporisation of Acetone (56 °C)'
                : 'Warning: Water Also Boiling (≥ 100 °C)'}
            </h4>
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {heaterTemp < 56
                ? 'Both acetone (b.p. 56 °C) and water (b.p. 100 °C) remain in the liquid phase. Increase heat to 56 °C to initiate distillation.'
                : !waterBoiling
                ? 'Acetone vaporises cleanly, enters the cold-water-jacketed Liebig condenser, and collects as pure liquid acetone while water stays in the flask.'
                : 'At 100 °C, water begins boiling alongside any remaining acetone, contaminating the distillate. Hold temperature between 56 °C and 65 °C.'}
            </p>
            <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono text-stone-500">
              Boiling Point Gap: ΔT<sub>b</sub> = 100 °C − 56 °C = 44 °C (&gt; 25 °C criterion for Simple Distillation).
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PAPER CHROMATOGRAPHY */}
      {labTab === 'chromatography' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="uppercase tracking-widest text-stone-500">
                ASCENDING PAPER CHROMATOGRAM (BLACK INK RESOLUTION)
              </span>
              <span className="font-semibold text-[#1D4ED8] tabular-nums">
                Solvent Front: {frontCm.toFixed(1)} cm
              </span>
            </div>

            <svg
              viewBox="0 0 380 215"
              className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
            >
              {/* Glass Jar */}
              <rect x="115" y="18" width="150" height="182" fill="none" stroke="#78716C" strokeWidth="2" />
              {/* Mobile Phase Solvent Pool at bottom */}
              <rect x="116" y="178" width="148" height="21" fill="rgba(2, 132, 199, 0.2)" />
              {/* Filter Paper Strip */}
              <rect x="155" y="26" width="70" height="162" fill="#FBF9F6" stroke="#A8A29E" />
              {/* Pencil Baseline */}
              <line x1="155" y1="166" x2="225" y2="166" stroke="#57534E" strokeDasharray="3 2" />
              <text x="108" y="169" textAnchor="end" className="fill-stone-500 font-mono text-[9px]">
                Pencil Line (0 cm)
              </text>

              {/* Rising Solvent Front */}
              <line
                x1="155"
                y1={166 - frontCm * 12}
                x2="225"
                y2={166 - frontCm * 12}
                stroke="#0284C7"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text
                x="108"
                y={169 - frontCm * 12}
                textAnchor="end"
                className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[8.5px]"
              >
                Solvent Front ({frontCm.toFixed(1)} cm)
              </text>

              {/* Three Resolved Pigment Spots */}
              <circle cx="190" cy={166 - yellowCm * 12} r="7" fill="#EAB308" opacity="0.9" />
              <circle cx="190" cy={166 - cyanCm * 12} r="7" fill="#0284C7" opacity="0.9" />
              <circle cx="190" cy={166 - magentaCm * 12} r="7" fill="#DB2777" opacity="0.9" />

              {/* Labels on Right */}
              <text x="275" y={170 - yellowCm * 12} className="fill-amber-600 font-mono text-[10px]">
                Yellow (R<tspan dy="2" fontSize="7">f</tspan><tspan dy="-2"> = 0.82)</tspan>
              </text>
              <text x="275" y={170 - cyanCm * 12} className="fill-[#0284C7] font-mono text-[10px]">
                Cyan (R<tspan dy="2" fontSize="7">f</tspan><tspan dy="-2"> = 0.54)</tspan>
              </text>
              <text x="275" y={170 - magentaCm * 12} className="fill-[#DB2777] font-mono text-[10px]">
                Magenta (R<tspan dy="2" fontSize="7">f</tspan><tspan dy="-2"> = 0.28)</tspan>
              </text>
            </svg>

            <div className="mt-4">
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Capillary Ascent Progress:</span>
                <span>{solventRun}% ({frontCm.toFixed(1)} cm)</span>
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

          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                RETENTION FACTOR CALCULATOR
              </div>
              <dl className="mt-4 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-stone-500">Solvent Front (d<sub>f</sub>)</dt>
                  <dd className="tabular-nums font-semibold">{frontCm.toFixed(1)} cm</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-amber-600 font-semibold">Yellow Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums">{yellowCm.toFixed(2)} cm → R<sub>f</sub> = 0.82</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#0284C7] font-semibold">Cyan Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums">{cyanCm.toFixed(2)} cm → R<sub>f</sub> = 0.54</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#DB2777] font-semibold">Magenta Pigment (d<sub>s</sub>)</dt>
                  <dd className="tabular-nums">{magentaCm.toFixed(2)} cm → R<sub>f</sub> = 0.28</dd>
                </div>
              </dl>
            </div>
            <div className="pt-3 text-xs text-stone-500">
              <div className="font-mono text-sm font-semibold text-[#1A1918] dark:text-[#F5F3EF] bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-3 py-2">
                R<sub>f</sub> = d(spot) / d(solvent front) &nbsp;
                <span className="text-xs font-normal text-stone-500">(0 &lt; R<sub>f</sub> &lt; 1)</span>
              </div>
              <p className="mt-2">
                Higher R<sub>f</sub> indicates stronger solubility in the ascending mobile solvent; lower R<sub>f</sub> indicates stronger adsorption to stationary cellulose paper.
              </p>
            </div>
          </div>
        </div>
      )}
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
