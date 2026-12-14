import React, { useState } from 'react';
import { MathTex } from '../MathTex';

// ============================================================================
// EXHIBIT 01: MIXTURES, COLLOIDS & SEPARATION LAB (CLASS IX EXPLORATION CH. 5)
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

  // Distillation state (Acetone 56 °C + Water 100 °C)
  const [heaterTemp, setHeaterTemp] = useState<number>(62);

  // Paper Chromatography state (solvent progress 0–100%)
  const [solventRun, setSolventRun] = useState<number>(85);

  const profile = MIXTURE_PROFILES[mixture];
  const effectiveBeamOpacity =
    !beamOn ? 0 : mixture === 'suspension' && settled ? 0.08 : profile.beamInsideOpacity;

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
            3. Paper Chromatography (R_f Lab)
          </button>
        </div>
        <span className="text-xs font-mono text-stone-500">
          CLASS IX EXPLORATION · CH. 5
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
              viewBox="0 0 420 215"
              className="w-full h-auto bg-[#121316] border border-[#2E323B]"
            >
              {/* Laser Torch Emitter on Left */}
              <rect x="20" y="96" width="52" height="24" rx="2" fill="#44403C" stroke="#A8A29E" />
              <rect x="72" y="102" width="8" height="12" fill="#DC2626" />
              <text x="46" y="136" textAnchor="middle" className="fill-stone-400 font-mono text-[9px]">
                Light Source
              </text>

              {/* Glass Beaker / Cuvette */}
              <rect
                x="145"
                y="45"
                width="145"
                height="135"
                fill={profile.liquidFill}
                stroke="#E7E4DF"
                strokeWidth="2"
              />

              {/* Suspended / Settled Particles */}
              {mixture === 'colloid' &&
                Array.from({ length: 24 }, (_, idx) => {
                  const cx = 158 + ((idx * 37) % 118);
                  const cy = 60 + ((idx * 29) % 105);
                  return (
                    <circle key={idx} cx={cx} cy={cy} r="1.6" fill="#E2E8F0" opacity="0.65" />
                  );
                })}

              {mixture === 'suspension' &&
                Array.from({ length: 26 }, (_, idx) => {
                  const cx = 156 + ((idx * 41) % 122);
                  const cy = settled ? 171 + (idx % 3) * 2.2 : 62 + ((idx * 31) % 102);
                  return (
                    <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#D6D3D1" opacity="0.9" />
                  );
                })}

              {/* Incident Beam before Cuvette */}
              {beamOn && (
                <line
                  x1="80"
                  y1="108"
                  x2="145"
                  y2="108"
                  stroke="#EF4444"
                  strokeWidth="2.5"
                  opacity="0.85"
                />
              )}

              {/* Beam Path INSIDE Cuvette (Tyndall Cone) */}
              {beamOn && (
                <g>
                  <polygon
                    points="145,104 290,99 290,117 145,112"
                    fill="#EF4444"
                    opacity={effectiveBeamOpacity * 0.45}
                  />
                  <line
                    x1="145"
                    y1="108"
                    x2="290"
                    y2="108"
                    stroke="#FCA5A5"
                    strokeWidth="3"
                    opacity={effectiveBeamOpacity}
                  />
                </g>
              )}

              {/* Emerging Beam onto Detector Screen */}
              {beamOn && (
                <g>
                  <line
                    x1="290"
                    y1="108"
                    x2="375"
                    y2="108"
                    stroke="#EF4444"
                    strokeWidth="2"
                    opacity={mixture === 'suspension' && !settled ? 0.3 : 0.8}
                  />
                  <rect x="375" y="65" width="10" height="86" fill="#292524" stroke="#78716C" />
                  <circle
                    cx="380"
                    cy="108"
                    r="5"
                    fill="#EF4444"
                    opacity={mixture === 'suspension' && !settled ? 0.35 : 0.95}
                  />
                </g>
              )}

              <text x="217" y="198" textAnchor="middle" className="fill-stone-300 font-mono text-[10px]">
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
              viewBox="0 0 420 215"
              className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
            >
              {/* Distillation Flask */}
              <circle cx="95" cy="135" r="36" fill="rgba(29, 78, 216, 0.14)" stroke="#44403C" strokeWidth="2" />
              <rect x="85" y="55" width="20" height="48" fill="none" stroke="#44403C" strokeWidth="2" />
              {/* Thermometer */}
              <line x1="95" y1="22" x2="95" y2="105" stroke="#DC2626" strokeWidth="2" />
              {/* Burner Flame */}
              <path
                d="M84 188 Q95 162 106 188 Z"
                fill={heaterTemp > 40 ? '#EA580C' : '#94A3B8'}
                opacity="0.85"
              />
              {/* Vapor Side Arm & Liebig Water Condenser */}
              <line x1="105" y1="75" x2="295" y2="128" stroke="#44403C" strokeWidth="4" />
              <rect
                x="148"
                y="84"
                width="115"
                height="22"
                transform="rotate(15.5 148 84)"
                fill="rgba(2, 132, 199, 0.18)"
                stroke="#0284C7"
                strokeWidth="1.5"
              />
              {/* Vapor / Condensing droplets */}
              {heaterTemp >= 56 && (
                <g>
                  <circle cx="165" cy="92" r="3" fill="#047857" />
                  <circle cx="215" cy="106" r="3" fill="#047857" />
                  <circle cx="265" cy="120" r="3" fill="#047857" />
                  <circle cx="305" cy="144" r="3.5" fill="#047857" />
                </g>
              )}
              {/* Receiving Conical Flask */}
              <path
                d="M295 135 L278 182 L338 182 L321 135"
                fill="none"
                stroke="#44403C"
                strokeWidth="2"
              />
              {/* Distillate liquid level */}
              {acetoneDistilledPct > 0 && (
                <polygon
                  points={`286,${180 - acetoneDistilledPct * 0.25} 330,${180 - acetoneDistilledPct * 0.25} 336,181 280,181`}
                  fill="rgba(4, 120, 87, 0.35)"
                />
              )}
              <text x="95" y="204" textAnchor="middle" className="fill-stone-600 font-mono text-[9px]">
                Acetone + Water Mixture
              </text>
              <text x="308" y="204" textAnchor="middle" className="fill-[#047857] font-mono text-[9px] font-bold">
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
              Boiling Point Gap: ΔT_b = 100 °C − 56 °C = 44 °C (&gt; 25 °C criterion for Simple Distillation).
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
                  <dt className="text-stone-500">Solvent Front (d_f)</dt>
                  <dd className="tabular-nums font-semibold">{frontCm.toFixed(1)} cm</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-amber-600 font-semibold">Yellow Pigment (d_s)</dt>
                  <dd className="tabular-nums">{yellowCm.toFixed(2)} cm → R_f = 0.82</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#0284C7] font-semibold">Cyan Pigment (d_s)</dt>
                  <dd className="tabular-nums">{cyanCm.toFixed(2)} cm → R_f = 0.54</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#DB2777] font-semibold">Magenta Pigment (d_s)</dt>
                  <dd className="tabular-nums">{magentaCm.toFixed(2)} cm → R_f = 0.28</dd>
                </div>
              </dl>
            </div>
            <div className="pt-3 text-xs text-stone-500">
              <MathTex tex="R_f = \frac{d_{\text{solute}}}{d_{\text{solvent front}}}" />
              <p className="mt-2">
                Higher R_f indicates stronger solubility in the ascending mobile solvent; lower R_f indicates stronger adsorption to stationary cellulose paper.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// EXHIBIT 02: JOURNEY INSIDE THE ATOM & ISOTOPE BUILDER (CLASS IX EXPLORATION CH. 8)
// ============================================================================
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

  const specialNuclideNote = (() => {
    if (protons === 1 && neutrons === 0) return 'Isotope: Protium (¹H₁) — no neutron in nucleus.';
    if (protons === 1 && neutrons === 1) return 'Isotope: Deuterium (²H₁) — heavy hydrogen used in D₂O.';
    if (protons === 1 && neutrons === 2) return 'Isotope: Tritium (³H₁) — radioactive hydrogen isotope.';
    if (protons === 6 && neutrons === 6) return 'Standard Carbon-12 (¹²C₆) — IUPAC reference for 1 u atomic mass.';
    if (protons === 6 && neutrons === 8) return 'Isotope: Carbon-14 (¹⁴C₆) — used in archaeological radiocarbon dating.';
    if (protons === 17 && (neutrons === 18 || neutrons === 20))
      return `Isotope Pair: ³⁵Cl (75%) & ³⁷Cl (25%) → fractional average mass 35.5 u.`;
    if ((protons === 18 && neutrons === 22) || (protons === 20 && neutrons === 20))
      return 'Isobar Pair Highlight: ⁴⁰Ar₁₈ (18p, 22n) & ⁴⁰Ca₂₀ (20p, 20n) share Mass Number A = 40!';
    return `Standard Bohr-Bury shell occupancy follows maximum 2n² and outermost octet rule (max 8 e⁻).`;
  })();

  const shellRadii = [38, 64, 90, 114];
  const shellNames = ['K', 'L', 'M', 'N'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Bohr Concentric Shell Visualizer */}
      <div className="lg:col-span-6 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="uppercase tracking-widest text-stone-500">
            BOHR STATIONARY SHELL MODEL
          </span>
          <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            Shells: ({shells.join(', ')})
          </span>
        </div>

        <div className="my-3 flex items-center justify-center">
          <svg viewBox="0 0 280 260" className="w-full max-w-[300px] h-auto">
            {/* Concentric K, L, M, N Orbits */}
            {shells.map((count, sIdx) => {
              const r = shellRadii[sIdx];
              return (
                <g key={sIdx}>
                  <circle
                    cx="140"
                    cy="130"
                    r={r}
                    fill="none"
                    stroke="#78716C"
                    strokeDasharray="3 3"
                    strokeWidth="1.2"
                  />
                  <text
                    x={140 + r + 3}
                    y="133"
                    className="fill-stone-400 font-mono text-[9px]"
                  >
                    {shellNames[sIdx]}
                  </text>
                  {Array.from({ length: count }, (_, eIdx) => {
                    const angle = (eIdx / count) * Math.PI * 2 - Math.PI / 2;
                    const ex = 140 + Math.cos(angle) * r;
                    const ey = 130 + Math.sin(angle) * r;
                    return (
                      <circle
                        key={eIdx}
                        cx={ex}
                        cy={ey}
                        r="4.5"
                        fill="#1D4ED8"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Central Nucleus */}
            <circle cx="140" cy="130" r="21" fill="#C2410C" />
            <text
              x="140"
              y="128"
              textAnchor="middle"
              className="fill-white font-mono text-[10px] font-bold"
            >
              {protons}p⁺
            </text>
            <text
              x="140"
              y="140"
              textAnchor="middle"
              className="fill-amber-100 font-mono text-[9px]"
            >
              {neutrons}n⁰
            </text>
          </svg>
        </div>

        {/* Isotope & Isobar Presets */}
        <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            Quick-Load Isotope &amp; Isobar Presets:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '¹²C (Carbon)', p: 6, n: 6, e: 6 },
              { label: '¹⁴C (Isotope)', p: 6, n: 8, e: 6 },
              { label: '³⁵Cl (Isotope)', p: 17, n: 18, e: 17 },
              { label: '³⁷Cl (Isotope)', p: 17, n: 20, e: 17 },
              { label: '⁴⁰Ar₁₈ (Isobar)', p: 18, n: 22, e: 18 },
              { label: '⁴⁰Ca₂₀ (Isobar)', p: 20, n: 20, e: 20 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setProtons(preset.p);
                  setNeutrons(preset.n);
                  setElectrons(preset.e);
                }}
                className="px-2.5 py-1 text-[11px] font-mono bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] hover:border-[#1D4ED8]"
              >
                {preset.label}
              </button>
            ))}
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
            <span className="text-base font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              <MathTex
                tex={`{}^{${massNumber}}_{${protons}}\\text{${el.sym}}${
                  netCharge === 0
                    ? ''
                    : netCharge > 0
                    ? `^{${netCharge === 1 ? '' : netCharge}+}`
                    : `^{${Math.abs(netCharge) === 1 ? '' : Math.abs(netCharge)}-}`
                }`}
              />
            </span>
          </div>

          <h4 className="text-2xl font-display font-semibold mt-1">
            {el.name}{' '}
            <span className="text-sm font-mono font-normal text-stone-500">
              ({netCharge === 0 ? 'Neutral Atom' : netCharge > 0 ? 'Cation' : 'Anion'})
            </span>
          </h4>

          {/* Sliders */}
          <div className="mt-5 space-y-3.5">
            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>Protons (p⁺ · Defines Element Z):</span>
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
                <span>Neutrons (n⁰ · Controls Isotopes &amp; Mass A):</span>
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
                <span>Electrons (e⁻ · Controls Charge &amp; Octet):</span>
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
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Atomic Number (Z) / Mass Number (A)</dt>
              <dd className="tabular-nums font-semibold">
                Z = {protons} · A = {massNumber} u
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Valence Electrons / Combining Valency</dt>
              <dd className="tabular-nums font-semibold text-[#047857] dark:text-emerald-400">
                {valenceElectrons} e⁻ · Valency = {valency}
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Net Electric Charge</dt>
              <dd className="tabular-nums">
                {netCharge === 0 ? '0 (Electrically Neutral)' : netCharge > 0 ? `+${netCharge}` : `${netCharge}`}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] text-xs text-stone-700 dark:text-stone-300">
          <strong className="font-mono uppercase text-[#1D4ED8] dark:text-[#60A5FA]">
            Curatorial Note:{' '}
          </strong>
          {specialNuclideNote}
        </div>
      </div>
    </div>
  );
};
