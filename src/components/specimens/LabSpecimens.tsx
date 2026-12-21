import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MathTex } from '../MathTex';

// ============================================================================
// 2. QUANTUM ORBITAL & AUFBAU CLOUD VIEWER
// ============================================================================
const ELEMENTS_1_TO_30: { z: number; symbol: string; name: string; anomaly?: string }[] = [
  { z: 1, symbol: 'H', name: 'Hydrogen' },
  { z: 2, symbol: 'He', name: 'Helium' },
  { z: 3, symbol: 'Li', name: 'Lithium' },
  { z: 4, symbol: 'Be', name: 'Beryllium' },
  { z: 5, symbol: 'B', name: 'Boron' },
  { z: 6, symbol: 'C', name: 'Carbon' },
  { z: 7, symbol: 'N', name: 'Nitrogen' },
  { z: 8, symbol: 'O', name: 'Oxygen' },
  { z: 9, symbol: 'F', name: 'Fluorine' },
  { z: 10, symbol: 'Ne', name: 'Neon' },
  { z: 11, symbol: 'Na', name: 'Sodium' },
  { z: 12, symbol: 'Mg', name: 'Magnesium' },
  { z: 13, symbol: 'Al', name: 'Aluminium' },
  { z: 14, symbol: 'Si', name: 'Silicon' },
  { z: 15, symbol: 'P', name: 'Phosphorus' },
  { z: 16, symbol: 'S', name: 'Sulfur' },
  { z: 17, symbol: 'Cl', name: 'Chlorine' },
  { z: 18, symbol: 'Ar', name: 'Argon' },
  { z: 19, symbol: 'K', name: 'Potassium' },
  { z: 20, symbol: 'Ca', name: 'Calcium' },
  { z: 21, symbol: 'Sc', name: 'Scandium' },
  { z: 22, symbol: 'Ti', name: 'Titanium' },
  { z: 23, symbol: 'V', name: 'Vanadium' },
  {
    z: 24,
    symbol: 'Cr',
    name: 'Chromium',
    anomaly: 'Half-filled 3d⁵ stability: [Ar] 3d⁵ 4s¹ instead of 3d⁴ 4s² due to symmetric exchange energy.',
  },
  { z: 25, symbol: 'Mn', name: 'Manganese' },
  { z: 26, symbol: 'Fe', name: 'Iron' },
  { z: 27, symbol: 'Co', name: 'Cobalt' },
  { z: 28, symbol: 'Ni', name: 'Nickel' },
  {
    z: 29,
    symbol: 'Cu',
    name: 'Copper',
    anomaly: 'Fully-filled 3d¹⁰ stability: [Ar] 3d¹⁰ 4s¹ instead of 3d⁹ 4s² due to high exchange energy.',
  },
  { z: 30, symbol: 'Zn', name: 'Zinc' },
];

function computeSubshellOccupancy(z: number) {
  if (z === 24) {
    return { '1s': 2, '2s': 2, '2p': 6, '3s': 2, '3p': 6, '4s': 1, '3d': 5 };
  }
  if (z === 29) {
    return { '1s': 2, '2s': 2, '2p': 6, '3s': 2, '3p': 6, '4s': 1, '3d': 10 };
  }
  const order: { key: '1s' | '2s' | '2p' | '3s' | '3p' | '4s' | '3d'; cap: number }[] = [
    { key: '1s', cap: 2 },
    { key: '2s', cap: 2 },
    { key: '2p', cap: 6 },
    { key: '3s', cap: 2 },
    { key: '3p', cap: 6 },
    { key: '4s', cap: 2 },
    { key: '3d', cap: 10 },
  ];
  let rem = z;
  const res = { '1s': 0, '2s': 0, '2p': 0, '3s': 0, '3p': 0, '4s': 0, '3d': 0 };
  for (const sub of order) {
    const take = Math.min(rem, sub.cap);
    res[sub.key] = take;
    rem -= take;
  }
  return res;
}

export const QuantumOrbitalViewer: React.FC = () => {
  const [selectedOrbital, setSelectedOrbital] = useState<'s' | 'pz' | 'dxy' | 'dz2'>('dxy');
  const [atomicZ, setAtomicZ] = useState<number>(24);

  const elInfo = ELEMENTS_1_TO_30.find((e) => e.z === atomicZ) || ELEMENTS_1_TO_30[23];
  const occ = computeSubshellOccupancy(atomicZ);

  const renderBoxes = (count: number, electrons: number) => {
    const boxes: { up: boolean; down: boolean }[] = Array.from({ length: count }, () => ({
      up: false,
      down: false,
    }));
    // Hund's Rule of Maximum Multiplicity: fill single spin-up first
    for (let i = 0; i < Math.min(electrons, count); i++) {
      boxes[i].up = true;
    }
    for (let i = count; i < electrons; i++) {
      boxes[i - count].down = true;
    }
    return (
      <div className="flex items-center gap-1">
        {boxes.map((b, idx) => (
          <div
            key={idx}
            className="w-7 h-8 border border-stone-400 dark:border-stone-600 bg-[#FBF9F6] dark:bg-[#121316] flex items-center justify-center font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]"
          >
            {b.up && b.down ? '⇅' : b.up ? '↑' : ''}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Boundary Surface Probability Density Diagram */}
      <div className="lg:col-span-6 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            BOUNDARY SURFACE DIAGRAM (|Ψ|² ≥ 90%)
          </span>
          <div className="flex items-center gap-1">
            {(['s', 'pz', 'dxy', 'dz2'] as const).map((orb) => (
              <button
                key={orb}
                type="button"
                onClick={() => setSelectedOrbital(orb)}
                className={`px-2.5 py-1 text-xs font-mono transition-colors ${
                  selectedOrbital === orb
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border border-[#E7E4DF] dark:border-[#2E323B]'
                }`}
              >
                {orb === 's' ? '2s (l=0)' : orb === 'pz' ? '2p_z (l=1)' : orb === 'dxy' ? '3d_xy (l=2)' : '3d_z² (l=2)'}
              </button>
            ))}
          </div>
        </div>

        <div className="my-4 flex items-center justify-center">
          <svg viewBox="0 0 320 260" className="w-full max-w-[340px] h-auto">
            {/* Coordinate Axes */}
            <line x1="160" y1="20" x2="160" y2="240" stroke="#78716C" strokeDasharray="4 4" strokeWidth="1.2" />
            <line x1="40" y1="130" x2="280" y2="130" stroke="#78716C" strokeDasharray="4 4" strokeWidth="1.2" />
            <text x="166" y="30" className="fill-stone-500 text-[11px] font-mono">
              +z (or +y)
            </text>
            <text x="255" y="124" className="fill-stone-500 text-[11px] font-mono">
              +x
            </text>

            {selectedOrbital === 's' && (
              <g>
                <circle
                  cx="160"
                  cy="130"
                  r="76"
                  fill="rgba(29, 78, 216, 0.22)"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                />
                <circle
                  cx="160"
                  cy="130"
                  r="42"
                  fill="none"
                  stroke="#C2410C"
                  strokeDasharray="4 3"
                  strokeWidth="1.5"
                />
                <circle cx="160" cy="130" r="24" fill="rgba(194, 65, 12, 0.28)" stroke="#C2410C" strokeWidth="1.5" />
                <text x="168" y="85" className="fill-[#C2410C] text-[10px] font-mono">
                  Radial Node (n - l - 1 = 1)
                </text>
              </g>
            )}

            {selectedOrbital === 'pz' && (
              <g>
                {/* Upper + lobe */}
                <ellipse
                  cx="160"
                  cy="78"
                  rx="34"
                  ry="50"
                  fill="rgba(29, 78, 216, 0.30)"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                />
                <text x="155" y="78" className="fill-[#1D4ED8] font-mono text-sm font-bold">
                  +
                </text>
                {/* Lower - lobe */}
                <ellipse
                  cx="160"
                  cy="182"
                  rx="34"
                  ry="50"
                  fill="rgba(194, 65, 12, 0.28)"
                  stroke="#C2410C"
                  strokeWidth="2"
                />
                <text x="156" y="186" className="fill-[#C2410C] font-mono text-sm font-bold">
                  −
                </text>
                <text x="52" y="145" className="fill-stone-600 text-[10px] font-mono">
                  xy Nodal Plane (Angular Node = 1)
                </text>
              </g>
            )}

            {selectedOrbital === 'dxy' && (
              <g>
                <g transform="rotate(45 160 130)">
                  <ellipse
                    cx="160"
                    cy="74"
                    rx="24"
                    ry="48"
                    fill="rgba(29, 78, 216, 0.30)"
                    stroke="#1D4ED8"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="160"
                    cy="186"
                    rx="24"
                    ry="48"
                    fill="rgba(29, 78, 216, 0.30)"
                    stroke="#1D4ED8"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="104"
                    cy="130"
                    rx="48"
                    ry="24"
                    fill="rgba(194, 65, 12, 0.28)"
                    stroke="#C2410C"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="216"
                    cy="130"
                    rx="48"
                    ry="24"
                    fill="rgba(194, 65, 12, 0.28)"
                    stroke="#C2410C"
                    strokeWidth="2"
                  />
                </g>
                <text x="64" y="232" className="fill-stone-600 text-[10px] font-mono">
                  Cloverleaf 3d<tspan dy="2" fontSize="7">xy</tspan><tspan dy="-2">: lobes lie between x &amp; y axes (2 nodal planes)</tspan>
                </text>
              </g>
            )}

            {selectedOrbital === 'dz2' && (
              <g>
                <ellipse
                  cx="160"
                  cy="74"
                  rx="24"
                  ry="50"
                  fill="rgba(29, 78, 216, 0.32)"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                />
                <ellipse
                  cx="160"
                  cy="186"
                  rx="24"
                  ry="50"
                  fill="rgba(29, 78, 216, 0.32)"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                />
                <ellipse
                  cx="160"
                  cy="130"
                  rx="58"
                  ry="18"
                  fill="rgba(194, 65, 12, 0.34)"
                  stroke="#C2410C"
                  strokeWidth="2"
                />
                <text x="65" y="234" className="fill-stone-600 text-[10px] font-mono">
                  3d<tspan dy="2" fontSize="7">z²</tspan><tspan dy="-2">: axial lobes along z-axis + equatorial doughnut ring</tspan>
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="border-t border-[#E7E4DF] dark:border-[#2E323B] pt-3 flex items-center justify-between text-xs font-mono text-stone-600 dark:text-stone-400">
          <span>Angular Nodes = l</span>
          <span>Radial Nodes = n − l − 1</span>
          <span>Total Nodes = n − 1</span>
        </div>
      </div>

      {/* Right: Live Aufbau, Pauli & Hund Configuration Engine */}
      <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
              AUFBAU & HUND&apos;S RULE ENGINE
            </span>
            <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              Z = {atomicZ} ({elInfo.symbol} · {elInfo.name})
            </span>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-mono text-stone-600 dark:text-stone-300 mb-1.5">
              Select Atomic Number (Z = 1 to 30):
            </label>
            <input
              type="range"
              min={1}
              max={30}
              value={atomicZ}
              onChange={(e) => setAtomicZ(parseInt(e.target.value, 10))}
              className="w-full accent-[#1D4ED8]"
            />
            <div className="flex justify-between text-[11px] font-mono text-stone-500 mt-1">
              <button type="button" onClick={() => setAtomicZ(7)} className="hover:underline">
                N (Z=7)
              </button>
              <button
                type="button"
                onClick={() => setAtomicZ(24)}
                className="text-[#C2410C] dark:text-amber-400 font-semibold hover:underline"
              >
                Cr (Z=24 Anomaly)
              </button>
              <button type="button" onClick={() => setAtomicZ(26)} className="hover:underline">
                Fe (Z=26)
              </button>
              <button
                type="button"
                onClick={() => setAtomicZ(29)}
                className="text-[#C2410C] dark:text-amber-400 font-semibold hover:underline"
              >
                Cu (Z=29 Anomaly)
              </button>
            </div>
          </div>

          {/* Orbital Box Diagram */}
          <div className="mt-5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">1s ({occ['1s']})</div>
                {renderBoxes(1, occ['1s'])}
              </div>
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">2s ({occ['2s']})</div>
                {renderBoxes(1, occ['2s'])}
              </div>
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">2p ({occ['2p']})</div>
                {renderBoxes(3, occ['2p'])}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">3s ({occ['3s']})</div>
                {renderBoxes(1, occ['3s'])}
              </div>
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">3p ({occ['3p']})</div>
                {renderBoxes(3, occ['3p'])}
              </div>
              <div>
                <div className="text-[11px] font-mono text-stone-500 mb-1">4s ({occ['4s']})</div>
                {renderBoxes(1, occ['4s'])}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono text-stone-500 mb-1">3d ({occ['3d']})</div>
              {renderBoxes(5, occ['3d'])}
            </div>
          </div>

          {elInfo.anomaly && (
            <div className="mt-4 p-3 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs text-stone-800 dark:text-stone-200">
              <strong className="font-mono uppercase">NCERT Board Highlight: </strong>
              {elInfo.anomaly}
            </div>
          )}
        </div>

        <div className="mt-5 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
          <span className="text-stone-500">Spectroscopic Notation: </span>
          <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            1s^{occ['1s']}
            {occ['2s'] > 0 ? ` 2s^${occ['2s']}` : ''}
            {occ['2p'] > 0 ? ` 2p^${occ['2p']}` : ''}
            {occ['3s'] > 0 ? ` 3s^${occ['3s']}` : ''}
            {occ['3p'] > 0 ? ` 3p^${occ['3p']}` : ''}
            {occ['3d'] > 0 ? ` 3d^${occ['3d']}` : ''}
            {occ['4s'] > 0 ? ` 4s^${occ['4s']}` : ''}
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. TITRATION CURVE & INDICATOR LAB (EXACT CHARGE-BALANCE ENGINE)
// ============================================================================
type TitrationPresetId = 'sa-sb' | 'wa-sb' | 'wb-sa';
type IndicatorId = 'phenolphthalein' | 'methyl-orange';

const TITRATION_PRESETS: Record<
  TitrationPresetId,
  {
    shortLabel: string;
    headerDesc: string;
    titrantName: string;
    eqPh: number;
    halfEqPh: number | null;
    halfEqLabel: string | null;
    suitable: Record<IndicatorId, boolean>;
    suitabilityNote: Record<IndicatorId, string>;
  }
> = {
  'sa-sb': {
    shortLabel: 'Strong Acid + Strong Base',
    headerDesc: '25 mL 0.1 M HCl + 0.1 M NaOH',
    titrantName: 'NaOH',
    eqPh: 7.0,
    halfEqPh: null,
    halfEqLabel: null,
    suitable: { phenolphthalein: true, 'methyl-orange': true },
    suitabilityNote: {
      phenolphthalein: 'Transition (8.2–10.0) sits inside the steep 3.7 → 10.3 jump.',
      'methyl-orange': 'Transition (3.1–4.4) overlaps the bottom of the steep 3.7 → 10.3 jump.',
    },
  },
  'wa-sb': {
    shortLabel: 'Weak Acid + Strong Base',
    headerDesc: '25 mL 0.1 M CH₃COOH + 0.1 M NaOH',
    titrantName: 'NaOH',
    eqPh: 8.72,
    halfEqPh: 4.74,
    halfEqLabel: 'Half-Eq (12.5 mL, pH = pKₐ = 4.74)',
    suitable: { phenolphthalein: true, 'methyl-orange': false },
    suitabilityNote: {
      phenolphthalein: 'Transition (8.2–10.0) overlaps the steep 7.0 → 10.5 equivalence jump.',
      'methyl-orange': 'Changes colour too early inside the acidic buffer region (before 25.0 mL)!',
    },
  },
  'wb-sa': {
    shortLabel: 'Weak Base + Strong Acid',
    headerDesc: '25 mL 0.1 M NH₄OH + 0.1 M HCl',
    titrantName: 'HCl',
    eqPh: 5.28,
    halfEqPh: 9.26,
    halfEqLabel: 'Half-Eq (12.5 mL, pH = 9.26)',
    suitable: { phenolphthalein: false, 'methyl-orange': true },
    suitabilityNote: {
      phenolphthalein: 'Changes colour too early in the basic buffer region (around pH 9)!',
      'methyl-orange': 'Transition (3.1–4.4) falls inside the steep 7.0 → 3.5 equivalence drop.',
    },
  },
};

function solveExactStrongPH(vB: number): number {
  const vA = 25.0;
  const m = 0.1;
  const kw = 1e-14;
  const delta = (vA * m - vB * m) / (vA + vB);
  const h =
    delta >= 0
      ? 0.5 * (delta + Math.sqrt(delta * delta + 4 * kw))
      : (2 * kw) / (-delta + Math.sqrt(delta * delta + 4 * kw));
  return Math.max(0, Math.min(14, -Math.log10(h)));
}

function solveExactWeakAcidPH(vB: number): number {
  const vA = 25.0;
  const m = 0.1;
  const ka = 1.8e-5;
  const kw = 1e-14;
  const vTot = vA + vB;
  const ca = (vA * m) / vTot;
  const cb = (vB * m) / vTot;
  // Exact charge balance: f(pH) = [H⁺] + [Na⁺] − [OH⁻] − Ca * Ka/([H⁺] + Ka)
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) * 0.5;
    const h = Math.pow(10, -mid);
    const f = h + cb - kw / h - (ca * ka) / (h + ka);
    if (f > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

function computeTitrationPH(preset: TitrationPresetId, vTitrant: number): number {
  if (preset === 'sa-sb') return solveExactStrongPH(vTitrant);
  if (preset === 'wa-sb') return solveExactWeakAcidPH(vTitrant);
  return 14 - solveExactWeakAcidPH(vTitrant); // exact symmetry for weak base + strong acid
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * Math.max(0, Math.min(1, t)));
}

function getSmoothFlaskColor(indicator: IndicatorId, ph: number): string {
  if (indicator === 'phenolphthalein') {
    if (ph <= 8.2) return 'rgba(226, 232, 240, 0.38)';
    if (ph >= 10.0) return 'rgba(219, 39, 119, 0.78)';
    const t = (ph - 8.2) / 1.8;
    const r = lerpChannel(244, 219, t);
    const g = lerpChannel(180, 39, t);
    const b = lerpChannel(210, 119, t);
    const a = 0.24 + t * 0.54;
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
  }
  // Methyl Orange: crimson-red (< 3.1) → bright orange (3.1–4.4) → golden yellow (> 4.4)
  if (ph <= 3.1) return 'rgba(220, 38, 38, 0.78)';
  if (ph >= 4.4) return 'rgba(234, 179, 8, 0.72)';
  const t = (ph - 3.1) / 1.3;
  if (t < 0.5) {
    const u = t * 2;
    return `rgba(${lerpChannel(220, 249, u)}, ${lerpChannel(38, 115, u)}, ${lerpChannel(38, 22, u)}, 0.76)`;
  }
  const u = (t - 0.5) * 2;
  return `rgba(${lerpChannel(249, 234, u)}, ${lerpChannel(115, 179, u)}, ${lerpChannel(22, 8, u)}, 0.74)`;
}

export const TitrationCurveLab: React.FC = () => {
  const [preset, setPreset] = useState<TitrationPresetId>('sa-sb');
  const [volumeTitrant, setVolumeTitrant] = useState<number>(24.5);
  const [indicator, setIndicator] = useState<IndicatorId>('phenolphthalein');
  const [dropFlashKey, setDropFlashKey] = useState<number>(0);

  const meta = TITRATION_PRESETS[preset];
  const currentPH = useMemo(() => computeTitrationPH(preset, volumeTitrant), [preset, volumeTitrant]);
  const isSuitable = meta.suitable[indicator];

  const handleVolumeChange = (nextV: number) => {
    const clamped = Math.max(0, Math.min(50, +nextV.toFixed(1)));
    setVolumeTitrant(clamped);
    setDropFlashKey((k) => k + 1);
  };

  // SVG dimensions (viewBox="0 0 500 320")
  const W = 500;
  const H = 320;
  const L = 52;
  const R = 22;
  const T = 24;
  const B = 46;
  const iw = W - L - R;
  const ih = H - T - B;
  const xOf = (v: number) => L + (v / 50) * iw;
  const yOf = (ph: number) => T + ih - (ph / 14) * ih;

  // High-resolution titration curve (finer step around 24–26 mL for crisp vertical jump!)
  const curvePts = useMemo(() => {
    const vs: number[] = [];
    for (let v = 0; v < 23.5; v += 0.5) vs.push(v);
    for (let v = 23.5; v <= 26.5; v += 0.05) vs.push(+v.toFixed(2));
    for (let v = 27; v <= 50; v += 0.5) vs.push(v);
    return vs.map((v) => `${xOf(v).toFixed(1)},${yOf(computeTitrationPH(preset, v)).toFixed(1)}`).join(' ');
  }, [preset]);

  const phTicks = [0, 2, 4, 6, 7, 8, 10, 12, 14];
  const volTicks = [0, 10, 20, 25, 30, 40, 50];

  // Burette liquid height (50 mL full → 0 mL empty)
  const buretteFillPct = Math.max(0, 1 - volumeTitrant / 50);
  const meniscusY = 34 + (1 - buretteFillPct) * 86;

  // Flask liquid level subtly rises from 25 mL → 75 mL total volume
  const flaskFrac = volumeTitrant / 50;
  const liqTopY = 212 - flaskFrac * 26;
  const liqHalfW = 36 + (212 - liqTopY) * 0.14;
  // Conical flask trapezoid side slope interpolation at liqTopY
  const sideRatio = (liqTopY - 146) / (256 - 146);
  const leftEdgeX = 114 - sideRatio * 56;
  const rightEdgeX = 146 + sideRatio * 56;
  void liqHalfW;

  const bandTopPh = indicator === 'phenolphthalein' ? 10.0 : 4.4;
  const bandBotPh = indicator === 'phenolphthalein' ? 8.2 : 3.1;

  return (
    <div className="space-y-4">
      {/* Clean 3-Pill NCERT Titration Preset Bar */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        {(['sa-sb', 'wa-sb', 'wb-sa'] as TitrationPresetId[]).map((pid) => {
          const active = preset === pid;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => {
                setPreset(pid);
                setVolumeTitrant(24.5);
              }}
              className={`px-3.5 py-2 rounded-lg font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]'
              }`}
            >
              {TITRATION_PRESETS[pid].shortLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Upgraded Titration Curve SVG (viewBox="0 0 500 320") */}
        <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono tracking-wider text-stone-500 dark:text-stone-400">
              <span className="normal-case font-semibold">pH</span>{' '}
              <span className="uppercase">Titration Curve</span> ·{' '}
              <span className="normal-case font-medium text-stone-700 dark:text-stone-200">{meta.headerDesc}</span>
            </span>
            <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
              pH = {currentPH.toFixed(2)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
            role="img"
            aria-label={`pH titration curve for ${meta.headerDesc}`}
          >
            {/* Indicator Transition Band */}
            <rect
              x={L}
              y={yOf(bandTopPh)}
              width={iw}
              height={yOf(bandBotPh) - yOf(bandTopPh)}
              fill={indicator === 'phenolphthalein' ? 'rgba(219, 39, 119, 0.14)' : 'rgba(249, 115, 22, 0.18)'}
            />
            <text
              x={W - R - 6}
              y={yOf((bandTopPh + bandBotPh) / 2) + 3}
              textAnchor="end"
              className={
                indicator === 'phenolphthalein'
                  ? 'fill-[#BE185D] dark:fill-pink-300 font-mono text-[9px] font-bold'
                  : 'fill-[#C2410C] dark:fill-orange-300 font-mono text-[9px] font-bold'
              }
            >
              {indicator === 'phenolphthalein' ? 'Phenolphthalein 8.2–10.0' : 'Methyl Orange 3.1–4.4'}
            </text>

            {/* Horizontal pH Gridlines & Ticks */}
            {phTicks.map((ph) => (
              <g key={`ph-${ph}`}>
                <line
                  x1={L}
                  y1={yOf(ph)}
                  x2={W - R}
                  y2={yOf(ph)}
                  className={ph === 7 ? 'stroke-stone-400/80 dark:stroke-stone-500/80' : 'stroke-stone-200 dark:stroke-stone-800'}
                  strokeWidth={ph === 7 ? 1.1 : 0.9}
                  strokeDasharray={ph === 7 ? '4 4' : undefined}
                />
                <text
                  x={L - 8}
                  y={yOf(ph) + 3.5}
                  textAnchor="end"
                  className={
                    ph === 7
                      ? 'fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold'
                      : 'fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]'
                  }
                >
                  {ph}
                </text>
              </g>
            ))}

            {/* Vertical Volume Gridlines & Ticks */}
            {volTicks.map((v) => (
              <g key={`vol-${v}`}>
                <line
                  x1={xOf(v)}
                  y1={T}
                  x2={xOf(v)}
                  y2={H - B}
                  className={v === 25 ? 'stroke-[#047857]/75 dark:stroke-emerald-400/75' : 'stroke-stone-200 dark:stroke-stone-800'}
                  strokeWidth={v === 25 ? 1.2 : 0.9}
                  strokeDasharray={v === 25 ? '4 3' : undefined}
                />
                <text
                  x={xOf(v)}
                  y={H - B + 16}
                  textAnchor="middle"
                  className={
                    v === 25
                      ? 'fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold'
                      : 'fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]'
                  }
                >
                  {v}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={L} y1={T} x2={L} y2={H - B} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
            <line x1={L} y1={H - B} x2={W - R} y2={H - B} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />

            {/* Axis Titles */}
            <text
              x="16"
              y={T + ih / 2}
              textAnchor="middle"
              transform={`rotate(-90, 16, ${T + ih / 2})`}
              className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
            >
              pH
            </text>
            <text x={L + iw / 2} y={H - 10} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
              Volume of 0.1 M {meta.titrantName} Added (mL)
            </text>

            {/* Half-Equivalence Point Marker (Weak Acid / Weak Base) */}
            {meta.halfEqPh !== null && (
              <g>
                <line
                  x1={L}
                  y1={yOf(meta.halfEqPh)}
                  x2={xOf(12.5)}
                  y2={yOf(meta.halfEqPh)}
                  className="stroke-[#6D28D9]/70 dark:stroke-violet-400/70"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle cx={xOf(12.5)} cy={yOf(meta.halfEqPh)} r="4" className="fill-[#6D28D9] dark:fill-violet-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.2" />
                <text
                  x={xOf(12.5)}
                  y={preset === 'wa-sb' ? yOf(meta.halfEqPh) - 9 : yOf(meta.halfEqPh) + 15}
                  textAnchor="middle"
                  className="fill-[#6D28D9] dark:fill-violet-300 font-mono text-[8.5px] font-bold"
                >
                  {meta.halfEqLabel}
                </text>
              </g>
            )}

            {/* Titration Curve */}
            <polyline fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" points={curvePts} />

            {/* Equivalence Point Crosshair & Dot */}
            <line
              x1={L}
              y1={yOf(meta.eqPh)}
              x2={xOf(25)}
              y2={yOf(meta.eqPh)}
              className="stroke-[#047857]/75 dark:stroke-emerald-400/75"
              strokeWidth="1.1"
              strokeDasharray="4 3"
            />
            <circle cx={xOf(25)} cy={yOf(meta.eqPh)} r="4.5" className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.4" />
            <text
              x={xOf(25) + 7}
              y={meta.eqPh > 8 ? yOf(meta.eqPh) + 15 : yOf(meta.eqPh) - 8}
              className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-bold"
            >
              Eq: 25.0 mL, pH {meta.eqPh.toFixed(2)}
            </text>

            {/* Current Operating Point */}
            <circle cx={xOf(volumeTitrant)} cy={yOf(currentPH)} r="8" fill="#C2410C" fillOpacity="0.22" />
            <circle
              cx={xOf(volumeTitrant)}
              cy={yOf(currentPH)}
              r="5"
              fill="#C2410C"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
          </svg>

          {/* Drop Steppers & Slider */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                {meta.titrantName} Added: {volumeTitrant.toFixed(1)} mL
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleVolumeChange(volumeTitrant - 0.5)}
                  className="px-2 py-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-[#1D4ED8] cursor-pointer"
                >
                  −0.5 mL
                </button>
                <button
                  type="button"
                  onClick={() => handleVolumeChange(volumeTitrant - 0.1)}
                  className="px-2 py-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-[#1D4ED8] cursor-pointer"
                >
                  −0.1 mL
                </button>
                <button
                  type="button"
                  onClick={() => handleVolumeChange(25.0)}
                  className="px-2.5 py-1 rounded-md border border-[#047857] text-[#047857] dark:text-emerald-400 font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/30 cursor-pointer"
                >
                  Equivalence (25.0 mL)
                </button>
                <button
                  type="button"
                  onClick={() => handleVolumeChange(volumeTitrant + 0.1)}
                  className="px-2 py-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-[#1D4ED8] cursor-pointer"
                >
                  +0.1 mL
                </button>
                <button
                  type="button"
                  onClick={() => handleVolumeChange(volumeTitrant + 0.5)}
                  className="px-2 py-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-[#1D4ED8] cursor-pointer"
                >
                  +0.5 mL
                </button>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={0.1}
              value={volumeTitrant}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              aria-label="Volume of titrant added in millilitres"
              className="w-full accent-[#1D4ED8]"
            />
          </div>
        </div>

        {/* RIGHT: Upgraded Burette + Stopcock + Graduated Conical Flask & Suitability */}
        <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Colorimetric Indicator Vessel
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIndicator('phenolphthalein')}
                className={`px-2.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  indicator === 'phenolphthalein'
                    ? 'bg-[#BE185D] text-white border-[#BE185D]'
                    : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                Phenolphthalein (8.2–10.0)
              </button>
              <button
                type="button"
                onClick={() => setIndicator('methyl-orange')}
                className={`px-2.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  indicator === 'methyl-orange'
                    ? 'bg-[#EA580C] text-white border-[#EA580C]'
                    : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                Methyl Orange (3.1–4.4)
              </button>
            </div>

            {/* Large Crisp Burette + Stopcock + Graduated Conical Flask SVG */}
            <div className="flex items-center justify-center rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] py-3">
              <svg viewBox="0 0 260 280" className="w-full max-w-[235px] h-auto select-none" role="img" aria-label="Graduated burette dispensing titrant into colorimetric conical flask">
                {/* Burette clamp arm */}
                <line x1="22" y1="68" x2="112" y2="68" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="5" strokeLinecap="round" />
                <rect x="18" y="18" width="8" height="252" rx="3" className="fill-stone-400 dark:fill-stone-600" />
                <rect x="10" y="264" width="120" height="8" rx="3" className="fill-stone-400 dark:fill-stone-600" />

                {/* Burette liquid fill (drops from 0 → 50 mL) */}
                <rect
                  x="119"
                  y={meniscusY}
                  width="22"
                  height={Math.max(0, 120 - meniscusY)}
                  fill="rgba(59, 130, 246, 0.34)"
                />
                <line x1="119" y1={meniscusY} x2="141" y2={meniscusY} stroke="#1D4ED8" strokeWidth="2" />

                {/* Burette Glass Tube */}
                <rect x="118" y="24" width="24" height="96" rx="2" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2" />
                {[0, 10, 20, 30, 40, 50].map((mark) => {
                  const my = 34 + (mark / 50) * 86;
                  return (
                    <g key={mark}>
                      <line x1="118" y1={my} x2={mark % 20 === 0 ? 128 : 124} y2={my} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1" />
                      {mark % 20 === 0 && (
                        <text x="148" y={my + 3} className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                          {mark}
                        </text>
                      )}
                    </g>
                  );
                })}
                <text x="130" y="16" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-bold">
                  0.1 M {meta.titrantName}
                </text>

                {/* Stopcock */}
                <rect x="125" y="120" width="10" height="12" className="fill-stone-400 dark:stroke-stone-500" />
                <rect x="112" y="124" width="36" height="6" rx="3" fill="#047857" />
                <polygon points="128,132 132,132 130,144" className="fill-stone-500 dark:fill-stone-400" />

                {/* Animated falling titrant droplet whenever V changes */}
                <circle key={dropFlashKey} cx="130" cy="160" r="3.5" fill="#3B82F6" opacity="0.9">
                  <animate attributeName="cy" from="146" to={liqTopY} dur="0.45s" repeatCount="1" fill="freeze" />
                  <animate attributeName="opacity" from="0.95" to="0" dur="0.45s" repeatCount="1" fill="freeze" />
                </circle>

                {/* Flask liquid volume (smoothly tinted) */}
                <path
                  d={`M ${leftEdgeX.toFixed(1)} ${liqTopY.toFixed(1)} L 58 256 Q 55 264 64 264 L 196 264 Q 205 264 202 256 L ${rightEdgeX.toFixed(1)} ${liqTopY.toFixed(1)} Z`}
                  fill={getSmoothFlaskColor(indicator, currentPH)}
                  style={{ transition: 'fill 180ms ease' }}
                />

                {/* Conical Flask glass outline */}
                <path
                  d="M 114 146 L 114 166 L 56 254 Q 52 264 64 264 L 196 264 Q 208 264 204 254 L 146 166 L 146 146"
                  fill="none"
                  className="stroke-stone-600 dark:stroke-stone-300"
                  strokeWidth="2.4"
                />
                <line x1="108" y1="146" x2="152" y2="146" className="stroke-stone-600 dark:stroke-stone-300" strokeWidth="2.4" />
                <text x="130" y="246" textAnchor="middle" className="fill-stone-800 dark:fill-stone-100 font-mono text-[10.5px] font-bold">
                  pH {currentPH.toFixed(2)}
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-3">
            {/* Indicator Suitability Badge */}
            <div
              className={`rounded-xl px-3.5 py-2.5 border text-xs font-mono space-y-1 ${
                isSuitable
                  ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#065F46] dark:text-emerald-200'
                  : 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#991B1B] dark:text-rose-200'
              }`}
            >
              <div className="font-bold">
                {isSuitable
                  ? 'Suitable Indicator ✓ (Overlaps steep equivalence jump)'
                  : 'Unsuitable Indicator ✗ (Changes colour outside equivalence!)'}
              </div>
              <div className="font-sans text-[11px] leading-snug opacity-90">
                {meta.suitabilityNote[indicator]}
              </div>
            </div>

            {/* Compact Colour Scale Strip */}
            {indicator === 'phenolphthalein' ? (
              <div className="grid grid-cols-3 gap-1 text-center font-mono text-[10px]">
                <div className="rounded-md py-1.5 px-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300/70">
                  &lt; 8.2 · Clear (HIn)
                </div>
                <div className="rounded-md py-1.5 px-1 bg-pink-200 dark:bg-pink-900/50 text-pink-900 dark:text-pink-200 border border-pink-300/70">
                  8.2–10.0 · Pink
                </div>
                <div className="rounded-md py-1.5 px-1 bg-pink-600 text-white border border-pink-700">
                  &gt; 10.0 · Magenta (In⁻)
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1 text-center font-mono text-[10px]">
                <div className="rounded-md py-1.5 px-1 bg-red-600 text-white border border-red-700">
                  &lt; 3.1 · Red (HIn)
                </div>
                <div className="rounded-md py-1.5 px-1 bg-orange-500 text-white border border-orange-600">
                  3.1–4.4 · Orange
                </div>
                <div className="rounded-md py-1.5 px-1 bg-yellow-400 text-stone-900 border border-yellow-500">
                  &gt; 4.4 · Yellow (In⁻)
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 flex items-center justify-between gap-2">
              <span>HIn(aq) ⇌ H⁺(aq) + In⁻(aq)</span>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                {indicator === 'phenolphthalein'
                  ? currentPH < 8.2
                    ? 'Colourless'
                    : currentPH < 10.0
                      ? 'Blush Pink'
                      : 'Magenta Pink'
                  : currentPH < 3.1
                    ? 'Crimson Red'
                    : currentPH < 4.4
                      ? 'Orange'
                      : 'Golden Yellow'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. GALVANIC CELL & NERNST POTENTIAL SIMULATOR
// ============================================================================
interface ElectrodeOption {
  id: string;
  label: string;
  ionLatex: string;
  e0: number;
  n: number;
}

const ELECTRODES: Array<{
  id: string;
  label: string;
  ionSymbol: string;
  e0: number;
  n: number;
  solutionFillLight: string;
  solutionFillDark: string;
  electrodeFill: string;
}> = [
  { id: 'Mg', label: 'Mg²⁺ / Mg', ionSymbol: 'Mg²⁺', e0: -2.36, n: 2, solutionFillLight: 'rgba(226, 232, 240, 0.42)', solutionFillDark: 'rgba(148, 163, 184, 0.16)', electrodeFill: '#9CA3AF' },
  { id: 'Zn', label: 'Zn²⁺ / Zn', ionSymbol: 'Zn²⁺', e0: -0.76, n: 2, solutionFillLight: 'rgba(219, 234, 254, 0.36)', solutionFillDark: 'rgba(148, 163, 184, 0.18)', electrodeFill: '#78716C' },
  { id: 'Fe', label: 'Fe²⁺ / Fe', ionSymbol: 'Fe²⁺', e0: -0.44, n: 2, solutionFillLight: 'rgba(187, 247, 208, 0.48)', solutionFillDark: 'rgba(52, 211, 153, 0.22)', electrodeFill: '#6B7280' },
  { id: 'Cu', label: 'Cu²⁺ / Cu', ionSymbol: 'Cu²⁺', e0: 0.34, n: 2, solutionFillLight: 'rgba(56, 189, 248, 0.40)', solutionFillDark: 'rgba(14, 165, 233, 0.30)', electrodeFill: '#B45309' },
  { id: 'Ag', label: 'Ag⁺ / Ag', ionSymbol: 'Ag⁺', e0: 0.8, n: 1, solutionFillLight: 'rgba(226, 232, 240, 0.45)', solutionFillDark: 'rgba(203, 213, 225, 0.20)', electrodeFill: '#CBD5E1' },
];

function eqGcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fmtSignedNum(val: number, decimals = 2): string {
  const abs = Math.abs(val).toFixed(decimals);
  if (Math.abs(val) < Math.pow(10, -(decimals + 1))) return (0).toFixed(decimals);
  return val < 0 ? `−${abs}` : `+${abs}`;
}

export const GalvanicCellSimulator: React.FC = () => {
  const [anodeId, setAnodeId] = useState<string>('Zn');
  const [cathodeId, setCathodeId] = useState<string>('Cu');
  const [concAnode, setConcAnode] = useState<number>(0.1);
  const [concCathode, setConcCathode] = useState<number>(1.0);
  const [ePhase, setEPhase] = useState<number>(0);

  const anode = ELECTRODES.find((e) => e.id === anodeId) || ELECTRODES[1];
  const cathode = ELECTRODES.find((e) => e.id === cathodeId) || ELECTRODES[3];

  // Exact stoichiometric Nernst parameters
  const nTotal = (anode.n * cathode.n) / eqGcd(anode.n, cathode.n);
  const aPow = nTotal / anode.n; // exponent on [Anode ion]
  const cPow = nTotal / cathode.n; // exponent on [Cathode ion]

  const e0Cell = cathode.e0 - anode.e0;
  const qRatio = Math.pow(concAnode, aPow) / Math.pow(Math.max(0.001, concCathode), cPow);
  const eCell = e0Cell - (0.0591 / nTotal) * Math.log10(Math.max(1e-9, qRatio));
  const deltaG = (-nTotal * 96485 * eCell) / 1000; // kJ mol⁻¹
  const isNonSpontaneous = anode.id === cathode.id || eCell <= 0.0005;

  // Animate glowing e⁻ beads along the external wire
  useEffect(() => {
    if (anode.id === cathode.id || Math.abs(eCell) < 0.005) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setEPhase((p) => (p + dt * 0.34) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [anode.id, cathode.id, eCell]);

  const eFlowRight = eCell >= 0;
  const wirePts: Array<[number, number]> = [
    [136, 152],
    [136, 66],
    [252, 66],
    [308, 66],
    [424, 66],
    [424, 152],
  ];
  const sampleWirePt = (tNorm: number): [number, number] => {
    const lens: number[] = [];
    let total = 0;
    for (let i = 1; i < wirePts.length; i++) {
      const d = Math.hypot(wirePts[i][0] - wirePts[i - 1][0], wirePts[i][1] - wirePts[i - 1][1]);
      lens.push(d);
      total += d;
    }
    let rem = Math.max(0, Math.min(1, tNorm)) * total;
    for (let i = 0; i < lens.length; i++) {
      if (rem <= lens[i] || i === lens.length - 1) {
        const f = lens[i] > 0 ? rem / lens[i] : 0;
        return [
          wirePts[i][0] + (wirePts[i + 1][0] - wirePts[i][0]) * f,
          wirePts[i][1] + (wirePts[i + 1][1] - wirePts[i][1]) * f,
        ];
      }
      rem -= lens[i];
    }
    return wirePts[wirePts.length - 1];
  };

  const powSup = (p: number) => (p === 1 ? null : <sup>{p}</sup>);
  const anodeOxHalf = `${anode.id} → ${anode.ionSymbol} + ${anode.n === 1 ? 'e⁻' : `${anode.n}e⁻`}`;
  const cathodeRedHalf = `${cathode.ionSymbol} + ${cathode.n === 1 ? 'e⁻' : `${cathode.n}e⁻`} → ${cathode.id}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Electrochemical Cell Schematic &amp; Salt Bridge
          </span>
          <span
            className={`font-mono text-xs font-bold tabular-nums ${
              isNonSpontaneous ? 'text-[#B45309] dark:text-amber-300' : 'text-[#047857] dark:text-emerald-400'
            }`}
          >
            E<sub>cell</sub> = {fmtSignedNum(eCell, 3)} V
          </span>
        </div>

        {/* Clean Spaced 2D Galvanic Cell SVG (viewBox="0 0 560 320") */}
        <svg
          viewBox="0 0 560 320"
          className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
          role="img"
          aria-label="Spaced galvanic cell diagram with voltmeter, animated electron flow, U-tube salt bridge, and labeled half-reactions"
        >
          {/* Top External Wire (y = 66) */}
          <polyline points="136,152 136,66 252,66" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.4" strokeLinejoin="round" />
          <polyline points="308,66 424,66 424,152" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.4" strokeLinejoin="round" />

          {/* Animated glowing yellow e⁻ beads */}
          {anode.id !== cathode.id &&
            Math.abs(eCell) >= 0.005 &&
            [0, 0.25, 0.5, 0.75].map((off, idx) => {
              const u = (ePhase + off) % 1;
              const t = eFlowRight ? u : 1 - u;
              const [bx, by] = sampleWirePt(t);
              if (bx > 248 && bx < 312) return null;
              return (
                <g key={`eb-${idx}`}>
                  <circle cx={bx} cy={by} r="6.5" fill="#FBBF24" fillOpacity="0.3" />
                  <circle cx={bx} cy={by} r="3.6" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.8" />
                </g>
              );
            })}

          {/* e⁻ flow label cleanly above wire (far left of voltmeter) */}
          {anode.id !== cathode.id && Math.abs(eCell) >= 0.005 && (
            <text x="150" y="44" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[10.5px] font-bold">
              {eFlowRight ? 'e⁻ flow →' : '← e⁻ flow'}
            </text>
          )}

          {/* Circular Digital Voltmeter centered at (280, 66), r = 28 */}
          <circle
            cx="280"
            cy="66"
            r="28"
            className="fill-[#FBF9F6] dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.4"
          />
          <text
            x="280"
            y="64"
            textAnchor="middle"
            className={`font-mono text-[11px] font-bold ${
              isNonSpontaneous ? 'fill-[#B45309] dark:fill-amber-300' : 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
            }`}
          >
            {fmtSignedNum(eCell, 2)} V
          </text>
          <text x="280" y="77" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
            E(cell)
          </text>

          {/* Salt-bridge label centered in open gap at y = 114 (≥ 20px below voltmeter bottom 94) */}
          <text x="280" y="114" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
            {eFlowRight ? '← NO₃⁻   KNO₃ Salt Bridge   K⁺ →' : '← K⁺   KNO₃ Salt Bridge   NO₃⁻ →'}
          </text>

          {/* Inverted U-Tube Salt Bridge (top arch at y = 128, ≥ 34px below voltmeter bottom) */}
          <path
            d="M 192 232 L 192 142 Q 192 128 206 128 L 354 128 Q 368 128 368 142 L 368 232"
            fill="none"
            stroke="#047857"
            strokeWidth="16"
            strokeOpacity="0.22"
            strokeLinecap="round"
          />
          <path
            d="M 192 232 L 192 142 Q 192 128 206 128 L 354 128 Q 368 128 368 142 L 368 232"
            fill="none"
            stroke="#047857"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Cotton plugs */}
          <rect x="184" y="226" width="16" height="8" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <rect x="360" y="226" width="16" height="8" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />

          {/* Left Beaker (y = 158..264) */}
          <rect x="74" y="182" width="144" height="82" rx="6" className="dark:hidden" fill={anode.solutionFillLight} />
          <rect x="74" y="182" width="144" height="82" rx="6" className="hidden dark:block" fill={anode.solutionFillDark} />
          <path d="M 74 158 L 74 260 Q 74 264 78 264 L 214 264 Q 218 264 218 260 L 218 158" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.2" />
          {/* Left Electrode */}
          <rect x="122" y="148" width="28" height="96" rx="3" fill={anode.electrodeFill} className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
          <text x="136" y="172" textAnchor="middle" fill="#0F172A" className="font-mono text-[10px] font-bold">
            {anode.id}
          </text>
          {/* Polarity badge beside electrode top */}
          <circle cx="104" cy="146" r="10" className="fill-amber-100 dark:fill-amber-900/60 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.2" />
          <text x="104" y="150" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 font-mono text-[11px] font-bold">
            {eFlowRight ? '−' : '+'}
          </text>

          {/* Right Beaker (y = 158..264) */}
          <rect x="342" y="182" width="144" height="82" rx="6" className="dark:hidden" fill={cathode.solutionFillLight} />
          <rect x="342" y="182" width="144" height="82" rx="6" className="hidden dark:block" fill={cathode.solutionFillDark} />
          <path d="M 342 158 L 342 260 Q 342 264 346 264 L 482 264 Q 486 264 486 260 L 486 158" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.2" />
          {/* Right Electrode */}
          <rect x="410" y="148" width="28" height="96" rx="3" fill={cathode.electrodeFill} className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
          <text x="424" y="172" textAnchor="middle" fill="#0F172A" className="font-mono text-[10px] font-bold">
            {cathode.id}
          </text>
          {/* Polarity badge beside electrode top */}
          <circle cx="456" cy="146" r="10" className="fill-emerald-100 dark:fill-emerald-900/60 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.2" />
          <text x="456" y="150" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono text-[11px] font-bold">
            {eFlowRight ? '+' : '−'}
          </text>

          {/* Labels cleanly BELOW both beakers (zero beaker-wall overlap) */}
          <text x="146" y="286" textAnchor="middle" className="fill-stone-800 dark:fill-stone-100 font-mono text-[11px] font-bold">
            Anode ({anode.id}) · Oxidation
          </text>
          <text x="146" y="304" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]">
            {anodeOxHalf}
          </text>

          <text x="414" y="286" textAnchor="middle" className="fill-stone-800 dark:fill-stone-100 font-mono text-[11px] font-bold">
            Cathode ({cathode.id}) · Reduction
          </text>
          <text x="414" y="304" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]">
            {cathodeRedHalf}
          </text>
        </svg>

        {isNonSpontaneous && (
          <div className="rounded-lg bg-[#FFFBEB] dark:bg-[#2B1F11] border border-[#FDE68A] dark:border-[#5D411E] px-3 py-2 text-[11px] font-mono font-semibold text-[#92400E] dark:text-amber-200">
            Non-spontaneous as wired (E<sub>cell</sub> ≤ 0) — reverse electrodes for a spontaneous galvanic cell.
          </div>
        )}

        <div className="pt-2.5 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono flex flex-wrap items-center justify-between gap-2">
          <span className="text-stone-500 dark:text-stone-400">IUPAC Cell Notation:</span>
          <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            {anode.id}(s) | {anode.ionSymbol}({concAnode.toFixed(2)} M) || {cathode.ionSymbol}({concCathode.toFixed(2)} M) | {cathode.id}(s)
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Nernst Equation Parameters (298 K)
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-stone-500 dark:text-stone-400 mb-1">Anode (Left)</label>
              <select
                value={anodeId}
                onChange={(e) => setAnodeId(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FBF9F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E7E4DF] dark:border-[#2E323B] rounded-lg"
              >
                {ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.label} ({fmtSignedNum(el.e0, 2)} V)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-stone-500 dark:text-stone-400 mb-1">Cathode (Right)</label>
              <select
                value={cathodeId}
                onChange={(e) => setCathodeId(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FBF9F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E7E4DF] dark:border-[#2E323B] rounded-lg"
              >
                {ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.label} ({fmtSignedNum(el.e0, 2)} V)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-mono text-stone-700 dark:text-stone-300 mb-1">
              <span>[{anode.ionSymbol}] Molarity (Anode):</span>
              <span className="tabular-nums font-semibold">{concAnode.toFixed(2)} M</span>
            </label>
            <input
              type="range"
              min={0.01}
              max={2.0}
              step={0.01}
              value={concAnode}
              onChange={(e) => setConcAnode(parseFloat(e.target.value))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-mono text-stone-700 dark:text-stone-300 mb-1">
              <span>[{cathode.ionSymbol}] Molarity (Cathode):</span>
              <span className="tabular-nums font-semibold">{concCathode.toFixed(2)} M</span>
            </label>
            <input
              type="range"
              min={0.01}
              max={2.0}
              step={0.01}
              value={concCathode}
              onChange={(e) => setConcCathode(parseFloat(e.target.value))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>

          <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex justify-between items-center">
              <dt className="text-stone-500 dark:text-stone-400">
                Standard EMF (E°<sub>cell</sub>)
              </dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {fmtSignedNum(e0Cell, 3)} V
              </dd>
            </div>
            <div className="py-2 flex justify-between items-center">
              <dt className="text-stone-500 dark:text-stone-400">
                Reaction Quotient (Q, n = {nTotal})
              </dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                {qRatio >= 100 ? qRatio.toFixed(0) : qRatio < 0.01 ? qRatio.toExponential(1).replace('-', '−') : qRatio.toFixed(3)}
              </dd>
            </div>
            <div className="py-2 flex justify-between items-center">
              <dt className="text-stone-500 dark:text-stone-400">
                Gibbs Energy (Δ<sub>r</sub>G)
              </dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {fmtSignedNum(deltaG, 1)} kJ mol⁻¹
              </dd>
            </div>
          </dl>

          {/* Clean non-scrolling exact Nernst Formula */}
          <div className="rounded-lg bg-[#F4F1EA] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-3 py-2.5 text-[11.5px] font-mono text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
            <div>
              E<sub>cell</sub> = E°<sub>cell</sub> − (0.0591 / {nTotal}) log<sub>10</sub> Q
            </div>
            <div className="text-stone-600 dark:text-stone-300 mt-0.5">
              Q = [{anode.ionSymbol}]{powSup(aPow)} / [{cathode.ionSymbol}]{powSup(cPow)}
            </div>
          </div>
        </div>

        <a
          href="/chemistry/labs/she-half-cell-emf"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
        >
          <span>Open Full SHE Half-Cell &amp; Nernst Lab →</span>
        </a>
      </div>
    </div>
  );
};

// ============================================================================
// 5. CHEMICAL KINETICS & ARRHENIUS ENERGY BARRIER (EXACT CALIBRATION)
// ============================================================================
const R_KINETICS_KJ = 0.008314; // kJ mol⁻¹ K⁻¹
const EA_REF_KJ = 65;
const T_REF_K = 310;
const K_REF_S = 0.05; // s⁻¹ at (65 kJ mol⁻¹, 310 K) → t₁/₂ = 13.9 s

function evalCalibratedK(eaKj: number, tempK: number): number {
  return K_REF_S * Math.exp(EA_REF_KJ / (R_KINETICS_KJ * T_REF_K) - eaKj / (R_KINETICS_KJ * tempK));
}

function fmtKineticsK(k: number): string {
  if (k >= 100) return `${k.toPrecision(3)} s⁻¹`;
  if (k >= 0.01) return `${k.toPrecision(3)} s⁻¹`;
  return `${k.toExponential(2).replace('-', '−')} s⁻¹`;
}

function fmtHalfLife(tHalf: number): string {
  if (tHalf >= 100) return `${tHalf.toFixed(0)} s`;
  if (tHalf >= 1) return `${tHalf.toPrecision(3)} s`;
  if (tHalf >= 0.01) return `${tHalf.toFixed(3)} s`;
  return `${(tHalf * 1000).toPrecision(3)} ms`;
}

export const KineticsArrheniusLab: React.FC = () => {
  const [activationEa, setActivationEa] = useState<number>(65); // kJ mol⁻¹
  const [tempK, setTempK] = useState<number>(310); // K
  const [catalystActive, setCatalystActive] = useState<boolean>(false);

  const effectiveEa = catalystActive ? Math.max(20, activationEa - 6) : activationEa;
  const kUncat = evalCalibratedK(activationEa, tempK);
  const kActive = evalCalibratedK(effectiveEa, tempK);
  const tHalfUncat = 0.693147 / kUncat;
  const tHalfActive = 0.693147 / kActive;

  // Auto-adapt time window so both decay curve & t₁/₂ stay crisply legible
  const tMax = useMemo(() => {
    const base = Math.max(60, Math.ceil((4 * tHalfUncat) / 10) * 10);
    return Math.min(240, base);
  }, [tHalfUncat]);

  // Build smooth 100-point exponential curves for Right SVG (viewBox 0 0 280 260)
  const makeDecayPts = (kRate: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = (i / 100) * tMax;
      const conc = Math.exp(-kRate * t);
      const x = 44 + (t / tMax) * 214;
      const y = 216 - conc * 172;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const decayActivePts = useMemo(() => makeDecayPts(kActive), [kActive, tMax]);
  const decayUncatPts = useMemo(() => makeDecayPts(kUncat), [kUncat, tMax]);

  // Left SVG coordinates (viewBox 0 0 280 260)
  const yReact = 148;
  const yProd = 192;
  const peakUncatY = Math.max(36, yReact - ((activationEa - 20) / 80) * 102 - 14);
  const peakCatY = Math.max(36, yReact - ((effectiveEa - 20) / 80) * 102 - 14);
  const peakCtrlUncat = 2 * peakUncatY - (yReact + yProd) / 2;
  const peakCtrlCat = 2 * peakCatY - (yReact + yProd) / 2;

  const tHalfX = 44 + (Math.min(tMax, tHalfActive) / tMax) * 214;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-3">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
          Reaction Coordinate Profile &amp; First-Order Decay{' '}
          <span className="normal-case">[R] vs. t</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* LEFT SVG: Reaction Coordinate Energy Profile (viewBox 0 0 280 260) */}
          <svg
            viewBox="0 0 280 260"
            className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
            role="img"
            aria-label="Reaction coordinate potential energy barrier showing uncatalysed and catalysed pathways"
          >
            {/* Axes */}
            <line x1="40" y1="224" x2="40" y2="26" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
            <polygon points="40,19 36,27 44,27" className="fill-stone-500 dark:fill-stone-400" />
            <line x1="40" y1="224" x2="264" y2="224" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />

            <text
              x="16"
              y="126"
              textAnchor="middle"
              transform="rotate(-90, 16, 126)"
              className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-semibold"
            >
              Potential Energy ↑
            </text>
            <text x="152" y="246" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-semibold">
              Reaction Coordinate →
            </text>

            {/* Horizontal dashed Reactants & Products extensions */}
            <line x1="44" y1={yReact} x2="252" y2={yReact} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="186" y1={yProd} x2="252" y2={yProd} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 3" />

            {/* Uncatalysed Curve */}
            <path
              d={`M 44 ${yReact} L 92 ${yReact} Q 146 ${peakCtrlUncat.toFixed(1)} 200 ${yProd} L 252 ${yProd}`}
              fill="none"
              className={catalystActive ? 'stroke-slate-400 dark:stroke-slate-500' : 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]'}
              strokeWidth={catalystActive ? 1.8 : 2.6}
            />

            {/* Catalysed Pathway (dashed emerald) */}
            {catalystActive && (
              <path
                d={`M 44 ${yReact} L 92 ${yReact} Q 146 ${peakCtrlCat.toFixed(1)} 200 ${yProd} L 252 ${yProd}`}
                fill="none"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="2.6"
                strokeDasharray="5 3"
              />
            )}

            {/* Vertical double-headed blue arrow for Eₐ (uncatalysed) */}
            <line x1="138" y1={yReact - 5} x2="138" y2={peakUncatY + 12} stroke="#1D4ED8" strokeWidth="1.6" />
            <polygon points={`138,${yReact - 1} 134.5,${yReact - 8} 141.5,${yReact - 8}`} fill="#1D4ED8" />
            <polygon points={`138,${peakUncatY + 7} 134.5,${peakUncatY + 14} 141.5,${peakUncatY + 14}`} fill="#1D4ED8" />
            <text x="131" y={(yReact + peakUncatY + 8) / 2} textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              E<tspan dy="2" fontSize="7">a</tspan>
              <tspan dy="-2" />
            </text>

            {/* Shorter emerald Eₐ(cat) arrow when catalyst is ON */}
            {catalystActive && (
              <g>
                <line x1="154" y1={yReact - 5} x2="154" y2={peakCatY + 12} stroke="#047857" strokeWidth="1.6" />
                <polygon points={`154,${yReact - 1} 150.5,${yReact - 8} 157.5,${yReact - 8}`} fill="#047857" />
                <polygon points={`154,${peakCatY + 7} 150.5,${peakCatY + 14} 157.5,${peakCatY + 14}`} fill="#047857" />
                <text x="160" y={(yReact + peakCatY + 10) / 2} className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                  E<tspan dy="2" fontSize="6.5">a</tspan>
                  <tspan dy="-2">(cat)</tspan>
                </text>
              </g>
            )}

            {/* Vertical ΔH < 0 dimension bracket */}
            <line x1="242" y1={yReact + 5} x2="242" y2={yProd - 5} stroke="#D97706" strokeWidth="1.7" />
            <polygon points={`242,${yReact + 1} 238.5,${yReact + 8} 245.5,${yReact + 8}`} fill="#D97706" />
            <polygon points={`242,${yProd - 1} 238.5,${yProd - 8} 245.5,${yProd - 8}`} fill="#D97706" />
            <text x="236" y={(yReact + yProd) / 2 + 3} textAnchor="end" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold">
              ΔH &lt; 0
            </text>

            {/* Cleanly placed Reactants & Products labels */}
            <text x="68" y={yReact - 10} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold">
              Reactants
            </text>
            <text x="226" y={yProd + 16} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold">
              Products
            </text>
          </svg>

          {/* RIGHT SVG: First-Order Decay [R] vs. t (viewBox 0 0 280 260) */}
          <svg
            viewBox="0 0 280 260"
            className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
            role="img"
            aria-label="First-order exponential concentration decay curve showing half-life"
          >
            {/* Grid lines */}
            {[0, 0.5, 1.0].map((f) => {
              const gy = 216 - f * 172;
              return (
                <g key={f}>
                  <line x1="44" y1={gy} x2="258" y2={gy} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x="38" y={gy + 3.5} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    {f === 1 ? '[R]₀' : f === 0.5 ? '½[R]₀' : '0'}
                  </text>
                </g>
              );
            })}
            {[0, 0.5, 1.0].map((f) => {
              const gx = 44 + f * 214;
              return (
                <g key={`x-${f}`}>
                  <line x1={gx} y1="36" x2={gx} y2="216" className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="1" />
                  <text x={gx} y="230" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    {Math.round(tMax * f)}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1="44" y1="216" x2="44" y2="26" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
            <polygon points="44,19 40,27 48,27" className="fill-stone-500 dark:fill-stone-400" />
            <line x1="44" y1="216" x2="262" y2="216" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />

            <text x="151" y="248" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-semibold">
              Time t (s) →
            </text>

            {/* Uncatalysed dashed ghost curve when Catalyst is ON */}
            {catalystActive && (
              <polyline
                fill="none"
                className="stroke-slate-400 dark:stroke-slate-500"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                points={decayUncatPts}
              />
            )}

            {/* Active exponential decay curve */}
            <polyline
              fill="none"
              className={catalystActive ? 'stroke-[#047857] dark:stroke-emerald-400' : 'stroke-[#C2410C] dark:stroke-amber-400'}
              strokeWidth="2.5"
              points={decayActivePts}
            />

            {/* Dashed half-life marker */}
            {tHalfActive <= tMax && (
              <g>
                <line x1={tHalfX} y1={130} x2={tHalfX} y2={216} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx={tHalfX} cy={130} r="3.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                <text
                  x={Math.min(252, tHalfX + 5)}
                  y={124}
                  textAnchor={tHalfX > 205 ? 'end' : 'start'}
                  className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[8.5px] font-bold"
                >
                  t₁/₂ = {fmtHalfLife(tHalfActive)}
                </text>
              </g>
            )}

            <text x="252" y="34" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              [R](t) = [R]₀ e⁻ᵏᵗ
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Arrhenius Parameters
          </span>

          <div>
            <label className="flex justify-between items-center text-xs font-mono mb-1 text-stone-700 dark:text-stone-300">
              <span>
                Uncatalysed Activation Energy (E<sub>a</sub>):
              </span>
              <span className="font-semibold tabular-nums">{activationEa} kJ mol⁻¹</span>
            </label>
            <input
              type="range"
              min={40}
              max={95}
              value={activationEa}
              onChange={(e) => setActivationEa(parseInt(e.target.value, 10))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="flex justify-between items-center text-xs font-mono mb-1 text-stone-700 dark:text-stone-300">
              <span>Absolute Temperature (T):</span>
              <span className="font-semibold tabular-nums">
                {tempK} K ({(tempK - 273).toFixed(0)} °C)
              </span>
            </label>
            <input
              type="range"
              min={280}
              max={380}
              value={tempK}
              onChange={(e) => setTempK(parseInt(e.target.value, 10))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>

          <button
            type="button"
            onClick={() => setCatalystActive((c) => !c)}
            className={`w-full py-2.5 px-3 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
              catalystActive
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-800 dark:text-stone-200 hover:border-[#047857]/60'
            }`}
          >
            {catalystActive
              ? 'Positive Catalyst Active (−6 kJ mol⁻¹ alternate pathway)'
              : 'Introduce Positive Catalyst (Lower Eₐ by 6 kJ mol⁻¹)'}
          </button>

          <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500 dark:text-stone-400">Rate Constant (k)</dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">{fmtKineticsK(kActive)}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500 dark:text-stone-400">First-Order Half-Life (t₁/₂)</dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">{fmtHalfLife(tHalfActive)}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500 dark:text-stone-400">Effective Barrier (E<sub>a</sub>)</dt>
              <dd className="tabular-nums text-[#047857] dark:text-emerald-400 font-semibold">{effectiveEa} kJ mol⁻¹</dd>
            </div>
          </dl>

          {/* Clean non-scrolling formula box */}
          <div className="rounded-lg bg-[#F4F1EA] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-3 py-2.5 text-xs font-mono text-[#1A1918] dark:text-[#F5F3EF] flex flex-wrap items-center justify-between gap-2">
            <span>
              k = A e<sup>−Eₐ / RT</sup>
            </span>
            <span className="text-stone-400">·</span>
            <span>t₁/₂ = 0.693 / k</span>
          </div>
        </div>

        <a
          href="/chemistry/labs/chemical-kinetics-graphs"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#047857] dark:text-emerald-400 hover:underline"
        >
          <span>Open Full Kinetics Graph Studio &amp; 12 CBSE Qs →</span>
        </a>
      </div>
    </div>
  );
};

// ============================================================================
// 6. LE CHATELIER'S EQUILIBRIUM BALANCE (EXACT VAN 'T HOFF + PISTON REACTOR)
// ============================================================================
type ReactionId = 'haber' | 'no2';

const R_KJ_EQ = 0.008314; // kJ mol⁻¹ K⁻¹

function fmtEqVal(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (val >= 100) return val.toFixed(0);
  if (val >= 10) return val.toFixed(1);
  if (val >= 0.01) return val.toFixed(2);
  return val.toExponential(1).replace('-', '−');
}

function solveHaberExtent(n2: number, h2: number, nh3: number, f: number, kc: number): number {
  const eps = 1e-5;
  let lo = -nh3 / 2 + eps;
  let hi = Math.min(n2, h2 / 3) - eps;
  if (lo >= hi) return 0;
  const lnKc = Math.log(Math.max(1e-12, kc));
  const lnRatio = (x: number) => {
    const en2 = Math.max(eps, f * (n2 - x));
    const eh2 = Math.max(eps, f * (h2 - 3 * x));
    const enh3 = Math.max(eps, f * (nh3 + 2 * x));
    return Math.log((enh3 * enh3) / (en2 * eh2 * eh2 * eh2)) - lnKc;
  };
  if (lnRatio(lo) > 0) return lo;
  if (lnRatio(hi) < 0) return hi;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) * 0.5;
    if (lnRatio(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

function solveNo2Extent(n2o4: number, no2: number, f: number, kc: number): number {
  const eps = 1e-5;
  let lo = -no2 / 2 + eps;
  let hi = n2o4 - eps;
  if (lo >= hi) return 0;
  const lnKc = Math.log(Math.max(1e-12, kc));
  const lnRatio = (x: number) => {
    const en2o4 = Math.max(eps, f * (n2o4 - x));
    const eno2 = Math.max(eps, f * (no2 + 2 * x));
    return Math.log((eno2 * eno2) / en2o4) - lnKc;
  };
  if (lnRatio(lo) > 0) return lo;
  if (lnRatio(hi) < 0) return hi;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) * 0.5;
    if (lnRatio(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

// Deterministic pseudo-random particle seeds so molecules drift smoothly without jitter
function seededCoord(i: number, salt: number): number {
  const v = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

export const LeChatelierLab: React.FC = () => {
  const [rxn, setRxn] = useState<ReactionId>('haber');

  // Haber–Bosch state (base molarity at V₀)
  const [n2Conc, setN2Conc] = useState<number>(1.0);
  const [h2Conc, setH2Conc] = useState<number>(1.0);
  const [nh3Conc, setNh3Conc] = useState<number>(1.0);
  const [haberTempC, setHaberTempC] = useState<number>(450);

  // N₂O₄ / NO₂ state (base molarity at V₀)
  const [n2o4Conc, setN2o4Conc] = useState<number>(1.0);
  const [no2Conc, setNo2Conc] = useState<number>(1.0);
  const [no2TempC, setNo2TempC] = useState<number>(25);

  const [pressureFactor, setPressureFactor] = useState<number>(1.0);
  const [catalystOn, setCatalystOn] = useState<boolean>(false);
  const [inertGasOn, setInertGasOn] = useState<boolean>(false);
  const [lastShiftMsg, setLastShiftMsg] = useState<string | null>(null);
  const [animTime, setAnimTime] = useState<number>(0);

  const reEqRafRef = useRef<number | null>(null);

  // Gentle gas molecule thermal drift loop (faster with higher T)
  const activeTempC = rxn === 'haber' ? haberTempC : no2TempC;
  const activeT0C = rxn === 'haber' ? 450 : 25;
  const speedScale = Math.max(0.55, Math.min(2.1, 0.7 + ((activeTempC - activeT0C) / 220) * 0.8 + (catalystOn ? 0.3 : 0)));

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAnimTime((t) => t + dt * speedScale);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [speedScale]);

  const cancelReEq = () => {
    if (reEqRafRef.current !== null) {
      cancelAnimationFrame(reEqRafRef.current);
      reEqRafRef.current = null;
    }
  };

  useEffect(() => cancelReEq, []);

  // Exact van 't Hoff Kc(T)
  const tempK = activeTempC + 273.15;
  const t0K = activeT0C + 273.15;
  const deltaH = rxn === 'haber' ? -92.4 : 57.2; // kJ mol⁻¹
  const deltaNg = rxn === 'haber' ? -2 : 1;

  const kc = useMemo(
    () => Math.exp((-deltaH / R_KJ_EQ) * (1 / tempK - 1 / t0K)),
    [deltaH, tempK, t0K]
  );

  // Effective concentrations under isothermal volume compression (V = V₀ / f)
  const effN2 = n2Conc * pressureFactor;
  const effH2 = h2Conc * pressureFactor;
  const effNh3 = nh3Conc * pressureFactor;
  const effN2o4 = n2o4Conc * pressureFactor;
  const effNo2 = no2Conc * pressureFactor;

  const qc = useMemo(() => {
    if (rxn === 'haber') {
      return (effNh3 * effNh3) / Math.max(1e-6, effN2 * Math.pow(effH2, 3));
    }
    return (effNo2 * effNo2) / Math.max(1e-6, effN2o4);
  }, [rxn, effN2, effH2, effNh3, effN2o4, effNo2]);

  const lnRatio = Math.log(Math.max(1e-9, qc) / Math.max(1e-9, kc));
  const shiftState: 'forward' | 'reverse' | 'eq' =
    Math.abs(lnRatio) < 0.04 ? 'eq' : lnRatio < 0 ? 'forward' : 'reverse';

  // Relative forward vs. reverse rate bars (equal at eq; both boosted equally by catalyst)
  const catalystBoost = catalystOn ? 1.55 : 1.0;
  const asym = Math.max(-0.42, Math.min(0.42, (-lnRatio / 4) * 0.42));
  const rfPct = Math.min(100, Math.max(14, Math.round((0.52 + asym) * catalystBoost * 100)));
  const rbPct = Math.min(100, Math.max(14, Math.round((0.52 - asym) * catalystBoost * 100)));

  const tiltDeg = Math.max(-18, Math.min(18, Math.log10(Math.max(1e-6, qc) / Math.max(1e-6, kc)) * 14));

  // Smooth animated re-equilibration solving exact Q_c(x) = K_c via bisection
  const handleReEquilibrate = () => {
    cancelReEq();
    if (shiftState === 'eq') return;

    const startTime = performance.now();
    const duration = 900;

    if (rxn === 'haber') {
      const sN2 = n2Conc;
      const sH2 = h2Conc;
      const sNh3 = nh3Conc;
      const x = solveHaberExtent(sN2, sH2, sNh3, pressureFactor, kc);
      const tN2 = sN2 - x;
      const tH2 = sH2 - 3 * x;
      const tNh3 = sNh3 + 2 * x;
      const verb = tNh3 >= sNh3 ? 'increased' : 'decreased';
      setLastShiftMsg(
        `NH₃ yield ${verb}: ${(sNh3 * pressureFactor).toFixed(2)} M → ${(tNh3 * pressureFactor).toFixed(2)} M (Qc restored to Kc)`
      );

      const step = (now: number) => {
        const u = Math.min(1, (now - startTime) / duration);
        const e = 1 - Math.pow(1 - u, 3);
        setN2Conc(+(sN2 + (tN2 - sN2) * e).toFixed(4));
        setH2Conc(+(sH2 + (tH2 - sH2) * e).toFixed(4));
        setNh3Conc(+(sNh3 + (tNh3 - sNh3) * e).toFixed(4));
        if (u < 1) reEqRafRef.current = requestAnimationFrame(step);
        else reEqRafRef.current = null;
      };
      reEqRafRef.current = requestAnimationFrame(step);
    } else {
      const sN2o4 = n2o4Conc;
      const sNo2 = no2Conc;
      const x = solveNo2Extent(sN2o4, sNo2, pressureFactor, kc);
      const tN2o4 = sN2o4 - x;
      const tNo2 = sNo2 + 2 * x;
      const verb = tNo2 >= sNo2 ? 'deepened (brown ↑)' : 'paled (colourless ↑)';
      setLastShiftMsg(
        `NO₂ ${verb}: ${(sNo2 * pressureFactor).toFixed(2)} M → ${(tNo2 * pressureFactor).toFixed(2)} M (Qc restored to Kc)`
      );

      const step = (now: number) => {
        const u = Math.min(1, (now - startTime) / duration);
        const e = 1 - Math.pow(1 - u, 3);
        setN2o4Conc(+(sN2o4 + (tN2o4 - sN2o4) * e).toFixed(4));
        setNo2Conc(+(sNo2 + (tNo2 - sNo2) * e).toFixed(4));
        if (u < 1) reEqRafRef.current = requestAnimationFrame(step);
        else reEqRafRef.current = null;
      };
      reEqRafRef.current = requestAnimationFrame(step);
    }
  };

  const handleRestore = () => {
    cancelReEq();
    setPressureFactor(1.0);
    setCatalystOn(false);
    setInertGasOn(false);
    setLastShiftMsg(null);
    if (rxn === 'haber') {
      setN2Conc(1.0);
      setH2Conc(1.0);
      setNh3Conc(1.0);
      setHaberTempC(450);
    } else {
      setN2o4Conc(1.0);
      setNo2Conc(1.0);
      setNo2TempC(25);
    }
  };

  const handleSwitchRxn = (next: ReactionId) => {
    cancelReEq();
    setRxn(next);
    setPressureFactor(1.0);
    setLastShiftMsg(null);
  };

  // Piston chamber geometry (SVG viewBox="0 0 540 218")
  const cylLeft = 74;
  const cylRight = 466;
  const cylW = cylRight - cylLeft;
  const cylBottom = 186;
  const minPistonY = 26; // at P = 0.5× (largest V = 2.0 V₀)
  const maxPistonY = 122; // at P = 2.5× (smallest V = 0.4 V₀)
  // Smooth mapping by volume fraction V / V₀ = 1 / f
  const volFrac = Math.min(2.0, Math.max(0.4, 1 / pressureFactor));
  const pistonY = cylBottom - (volFrac / 2.0) * (cylBottom - minPistonY);
  const clampedPistonY = Math.max(minPistonY, Math.min(maxPistonY, pistonY));
  const chamberH = cylBottom - clampedPistonY;

  // Dynamic thermal base glow
  const thermalColor =
    activeTempC < activeT0C - 8
      ? '#38BDF8' // icy cool blue
      : activeTempC > activeT0C + 8
        ? '#F97316' // warm flame orange
        : '#94A3B8'; // neutral slate

  // Dynamic NO₂ reddish-brown gas tint opacity (pale cream → deep amber-brown)
  const no2BrownAlpha =
    rxn === 'no2' ? Math.max(0.06, Math.min(0.68, effNo2 / 3.4)) : 0;

  // Molecule counts scaled from current effective molarities
  const countN2 = Math.max(1, Math.min(10, Math.round(n2Conc * 4)));
  const countH2 = Math.max(1, Math.min(12, Math.round(h2Conc * 5)));
  const countNh3 = Math.max(1, Math.min(12, Math.round(nh3Conc * 4)));
  const countN2o4 = Math.max(1, Math.min(10, Math.round(n2o4Conc * 4)));
  const countNo2 = Math.max(1, Math.min(16, Math.round(no2Conc * 5)));

  const driftPos = (idx: number, salt: number, padX = 18, padY = 14) => {
    const usableW = Math.max(40, cylW - padX * 2);
    const usableH = Math.max(24, chamberH - padY * 2);
    const sx = seededCoord(idx, salt);
    const sy = seededCoord(idx, salt + 19);
    const vx = 0.25 + seededCoord(idx, salt + 37) * 0.45;
    const vy = 0.2 + seededCoord(idx, salt + 53) * 0.4;
    const px = cylLeft + padX + ((Math.sin(animTime * vx + sx * 6.28) * 0.5 + 0.5) * usableW);
    const py = clampedPistonY + padY + ((Math.cos(animTime * vy + sy * 6.28) * 0.5 + 0.5) * usableH);
    return { x: px, y: py };
  };

  return (
    <div className="space-y-4">
      {/* 2-Reaction Switcher Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E4DF] dark:border-[#2E323B] pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleSwitchRxn('haber')}
            className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
              rxn === 'haber'
                ? 'bg-[#1D4ED8] text-white'
                : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]'
            }`}
          >
            Haber–Bosch (N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>)
          </button>
          <button
            type="button"
            onClick={() => handleSwitchRxn('no2')}
            className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
              rxn === 'no2'
                ? 'bg-[#C2410C] text-white'
                : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#C2410C]'
            }`}
          >
            N<sub>2</sub>O<sub>4</sub> / 2NO<sub>2</sub> Colour-Shift Tube
          </button>
        </div>

        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
          Only Temperature changes K<sub>c</sub> (exact van ’t Hoff)
        </span>
      </div>

      {/* Equation Banner + Thermodynamic Badges */}
      <div className="rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="text-sm sm:text-base font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          {rxn === 'haber' ? (
            <>
              N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g) + Heat
            </>
          ) : (
            <>
              N<sub>2</sub>O<sub>4</sub>(g, colourless) + Heat ⇌ 2NO<sub>2</sub>(g, reddish-brown)
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span
            className={`px-2.5 py-1 rounded-full font-semibold border ${
              rxn === 'haber'
                ? 'bg-[#FEF3C7] dark:bg-[#33220E] border-[#FCD34D] dark:border-[#6B4616] text-[#92400E] dark:text-amber-300'
                : 'bg-[#FEF2F2] dark:bg-[#2A1418] border-[#FECACA] dark:border-[#5D2930] text-[#B91C1C] dark:text-rose-300'
            }`}
          >
            {rxn === 'haber' ? 'Exothermic (ΔH° = −92.4 kJ mol⁻¹)' : 'Endothermic (ΔH° = +57.2 kJ mol⁻¹)'}
          </span>
          <span className="px-2.5 py-1 rounded-full font-semibold border bg-[#F4F1EA] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300">
            {rxn === 'haber' ? (
              <>
                4 mol gas ⇌ 2 mol gas (Δn<sub>g</sub> = −2)
              </>
            ) : (
              <>
                1 mol gas ⇌ 2 mol gas (Δn<sub>g</sub> = +1)
              </>
            )}
          </span>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Animated Piston Reactor + Shift Banner & Rates + Logarithmic Beam */}
        <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-4 sm:p-5 flex flex-col justify-between gap-4">
          {/* 1. Animated Glass Piston Reactor SVG */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-600 dark:text-stone-300">
              <span className="uppercase tracking-widest font-semibold text-stone-500 dark:text-stone-400">
                Isothermal Piston Reactor
              </span>
              <span className="tabular-nums font-bold text-[#047857] dark:text-emerald-400">
                V = {(1 / pressureFactor).toFixed(2)} V<sub>0</sub> · P = {pressureFactor.toFixed(1)}× P<sub>0</sub>
              </span>
            </div>

            <svg
              viewBox="0 0 540 218"
              className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
              role="img"
              aria-label="Animated gas-piston equilibrium reactor chamber showing moving molecules and thermal plate"
            >
              {/* Cylinder interior gas atmosphere */}
              <rect
                x={cylLeft}
                y={clampedPistonY}
                width={cylW}
                height={chamberH}
                fill={rxn === 'no2' ? `rgba(180, 83, 9, ${no2BrownAlpha.toFixed(3)})` : 'rgba(56, 189, 248, 0.06)'}
              />

              {/* Moving Gas Molecules inside chamber */}
              {rxn === 'haber' ? (
                <g>
                  {/* N₂ (navy diatomic pair) */}
                  {Array.from({ length: countN2 }, (_, i) => {
                    const p = driftPos(i, 1);
                    return (
                      <g key={`n2-${i}`}>
                        <circle cx={p.x - 3.5} cy={p.y} r="4.2" fill="#1E3A8A" />
                        <circle cx={p.x + 3.5} cy={p.y} r="4.2" fill="#1E3A8A" />
                      </g>
                    );
                  })}
                  {/* H₂ (pale-cyan small pair) */}
                  {Array.from({ length: countH2 }, (_, i) => {
                    const p = driftPos(i, 7);
                    return (
                      <g key={`h2-${i}`}>
                        <circle cx={p.x - 2.3} cy={p.y} r="2.6" fill="#06B6D4" />
                        <circle cx={p.x + 2.3} cy={p.y} r="2.6" fill="#06B6D4" />
                      </g>
                    );
                  })}
                  {/* NH₃ (emerald cluster) */}
                  {Array.from({ length: countNh3 }, (_, i) => {
                    const p = driftPos(i, 13);
                    return (
                      <g key={`nh3-${i}`}>
                        <circle cx={p.x} cy={p.y - 1.5} r="4.4" fill="#059669" />
                        <circle cx={p.x - 3.5} cy={p.y + 3} r="2.1" fill="#A7F3D0" />
                        <circle cx={p.x + 3.5} cy={p.y + 3} r="2.1" fill="#A7F3D0" />
                        <circle cx={p.x} cy={p.y + 4} r="2.0" fill="#A7F3D0" />
                      </g>
                    );
                  })}
                </g>
              ) : (
                <g>
                  {/* N₂O₄ (translucent grey dimer) */}
                  {Array.from({ length: countN2o4 }, (_, i) => {
                    const p = driftPos(i, 3);
                    return (
                      <g key={`n2o4-${i}`} opacity="0.82">
                        <rect x={p.x - 7} y={p.y - 4.5} width="14" height="9" rx="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                      </g>
                    );
                  })}
                  {/* NO₂ (warm amber/reddish-brown monomer) */}
                  {Array.from({ length: countNo2 }, (_, i) => {
                    const p = driftPos(i, 11);
                    return (
                      <circle key={`no2-${i}`} cx={p.x} cy={p.y} r="4.4" fill="#B45309" stroke="#FEF3C7" strokeWidth="0.9" />
                    );
                  })}
                </g>
              )}

              {/* Inert Argon (Ar) atoms when constant-volume inert gas trap is ON */}
              {inertGasOn &&
                Array.from({ length: 8 }, (_, i) => {
                  const p = driftPos(i, 29);
                  return (
                    <g key={`ar-${i}`} opacity="0.85">
                      <circle cx={p.x} cy={p.y} r="4.5" fill="#8B5CF6" fillOpacity="0.4" stroke="#7C3AED" strokeWidth="1.2" />
                    </g>
                  );
                })}

              {/* Glass Cylinder Walls */}
              <path
                d={`M ${cylLeft} 22 L ${cylLeft} ${cylBottom} L ${cylRight} ${cylBottom} L ${cylRight} 22`}
                fill="none"
                className="stroke-slate-500 dark:stroke-slate-400"
                strokeWidth="3"
              />

              {/* Movable Metallic Top Piston & Rod */}
              <rect x="262" y="4" width="16" height={Math.max(4, clampedPistonY - 12)} fill="#64748B" />
              <rect x="242" y="2" width="56" height="6" rx="2" fill="#475569" />
              <rect
                x={cylLeft + 2}
                y={clampedPistonY - 12}
                width={cylW - 4}
                height="12"
                rx="3"
                fill="#475569"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              {/* Pressure Force Arrow above piston */}
              <text x={cylRight + 10} y={clampedPistonY - 2} className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
                P = {pressureFactor.toFixed(1)}×
              </text>

              {/* Subtle Bottom Thermal Plate Glow */}
              <rect
                x={cylLeft - 4}
                y={cylBottom + 2}
                width={cylW + 8}
                height="10"
                rx="4"
                fill={thermalColor}
                fillOpacity="0.85"
              />
              <text
                x="270"
                y="211"
                textAnchor="middle"
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
              >
                Thermal Bath: {activeTempC} °C ({Math.round(tempK)} K)
                {activeTempC < activeT0C - 8 ? ' · Cooling' : activeTempC > activeT0C + 8 ? ' · Heating' : ' · Reference T₀'}
              </text>
            </svg>

            {/* Compact Legend Chip Row */}
            <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
              {rxn === 'haber' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1E3A8A]" /> N<sub>2</sub> ({effN2.toFixed(2)} M)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" /> H<sub>2</sub> ({effH2.toFixed(2)} M)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> NH<sub>3</sub> ({effNh3.toFixed(2)} M)
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-2 rounded-full bg-[#94A3B8] border border-slate-600" /> N<sub>2</sub>O<sub>4</sub> ({effN2o4.toFixed(2)} M)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" /> NO<sub>2</sub> ({effNo2.toFixed(2)} M)
                  </span>
                </>
              )}
              {inertGasOn && (
                <span className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-500/60 border border-violet-700" /> Inert Ar
                </span>
              )}
            </div>
          </div>

          {/* 2. Live Equilibrium Shift Banner & Rate Comparison Bars */}
          <div className="space-y-2.5 pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
            <div
              className={`rounded-xl px-3.5 py-2 border font-mono text-xs font-bold flex flex-wrap items-center justify-between gap-2 ${
                shiftState === 'eq'
                  ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                  : shiftState === 'forward'
                    ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
                    : 'bg-[#FFFBEB] dark:bg-[#2B1F11] border-[#FDE68A] dark:border-[#5D411E] text-[#B45309] dark:text-amber-300'
              }`}
            >
              <span>
                {shiftState === 'eq' ? (
                  <>
                    Dynamic Equilibrium (Q<sub>c</sub> = K<sub>c</sub>) · r<sub>f</sub> = r<sub>b</sub>
                  </>
                ) : shiftState === 'forward' ? (
                  <>
                    Shifts Forward (→ Products) · r<sub>f</sub> &gt; r<sub>b</sub>
                  </>
                ) : (
                  <>
                    Shifts Backward (← Reactants) · r<sub>b</sub> &gt; r<sub>f</sub>
                  </>
                )}
              </span>
              {catalystOn && (
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 dark:bg-black/30">
                  Catalyst Boosted
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-[10.5px]">
              <div className="space-y-1">
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>
                    Forward Rate (r<sub>f</sub>)
                  </span>
                  <span className="font-bold tabular-nums">{rfPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#047857] dark:bg-emerald-400 transition-all duration-300"
                    style={{ width: `${rfPct}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>
                    Reverse Rate (r<sub>b</sub>)
                  </span>
                  <span className="font-bold tabular-nums">{rbPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#D97706] dark:bg-amber-400 transition-all duration-300"
                    style={{ width: `${rbPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Sleek Logarithmic Qc vs Kc Balance Beam */}
          <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
            <svg viewBox="0 0 420 96" className="w-full h-auto select-none" role="img" aria-label="Logarithmic balance scale comparing Qc and Kc">
              <polygon points="210,58 194,86 226,86" className="fill-stone-600 dark:fill-stone-400" />
              <g
                style={{
                  transform: `rotate(${tiltDeg.toFixed(1)}deg)`,
                  transformOrigin: '210px 58px',
                  transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <line x1="70" y1="58" x2="350" y2="58" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="3.5" strokeLinecap="round" />
                <rect x="64" y="22" width="96" height="30" rx="8" fill="#1D4ED8" />
                <text x="112" y="41" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[11px] font-bold">
                  Q<tspan dy="2.5" fontSize="8">c</tspan>
                  <tspan dy="-2.5"> = {fmtEqVal(qc)}</tspan>
                </text>
                <rect x="260" y="22" width="96" height="30" rx="8" fill="#047857" />
                <text x="308" y="41" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[11px] font-bold">
                  K<tspan dy="2.5" fontSize="8">c</tspan>
                  <tspan dy="-2.5"> = {fmtEqVal(kc)}</tspan>
                </text>
              </g>
            </svg>

            <div className="text-center text-xs font-mono text-stone-600 dark:text-stone-300">
              {rxn === 'haber' ? (
                <>
                  Q<sub>c</sub> = [NH<sub>3</sub>]<sup>2</sup> / ([N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup>) · Δn<sub>g</sub> = −2 · ΔH° = −92.4 kJ mol<sup>−1</sup>
                </>
              ) : (
                <>
                  Q<sub>c</sub> = [NO<sub>2</sub>]<sup>2</sup> / [N<sub>2</sub>O<sub>4</sub>] · Δn<sub>g</sub> = +1 · ΔH° = +57.2 kJ mol<sup>−1</sup>
                </>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Sliders, Re-Equilibrate Action, CBSE Exam Trap Strip */}
        <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Apply T, P &amp; Concentration Stress
            </div>

            {/* Pressure Slider */}
            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>
                  Reactor Pressure (Δn<sub>g</sub> = {deltaNg < 0 ? '−2' : '+1'}):
                </span>
                <span className="font-semibold text-[#047857] dark:text-emerald-400 tabular-nums">
                  {pressureFactor.toFixed(1)}× P<sub>0</sub>
                </span>
              </label>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.1}
                value={pressureFactor}
                onChange={(e) => {
                  cancelReEq();
                  setLastShiftMsg(null);
                  setPressureFactor(parseFloat(e.target.value));
                }}
                aria-label="Reactor pressure multiplier"
                className="w-full accent-[#047857]"
              />
            </div>

            {/* Temperature Slider */}
            <div>
              <label className="flex justify-between text-xs font-mono mb-1">
                <span>
                  Temperature ({rxn === 'haber' ? 'Exothermic' : 'Endothermic'}):
                </span>
                <span className="font-semibold text-[#C2410C] dark:text-amber-400 tabular-nums">
                  {activeTempC} °C ({Math.round(tempK)} K)
                </span>
              </label>
              <input
                type="range"
                min={rxn === 'haber' ? 250 : 0}
                max={rxn === 'haber' ? 650 : 90}
                step={rxn === 'haber' ? 10 : 5}
                value={activeTempC}
                onChange={(e) => {
                  cancelReEq();
                  setLastShiftMsg(null);
                  const val = parseInt(e.target.value, 10);
                  if (rxn === 'haber') setHaberTempC(val);
                  else setNo2TempC(val);
                }}
                aria-label="Reactor temperature in Celsius"
                className="w-full accent-[#C2410C]"
              />
              {rxn === 'no2' && (
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-0.5">
                  <span>0 °C (Ice Bath)</span>
                  <span>25 °C (T₀)</span>
                  <span>90 °C (Hot Bath)</span>
                </div>
              )}
            </div>

            {/* Active Reaction Concentration Sliders */}
            {rxn === 'haber' ? (
              <>
                <div>
                  <label className="flex justify-between text-xs font-mono mb-1">
                    <span>
                      [N<sub>2</sub>] Reactant (at V<sub>0</sub>):
                    </span>
                    <span className="tabular-nums font-semibold">{n2Conc.toFixed(2)} M</span>
                  </label>
                  <input
                    type="range"
                    min={0.3}
                    max={2.5}
                    step={0.05}
                    value={n2Conc}
                    onChange={(e) => {
                      cancelReEq();
                      setLastShiftMsg(null);
                      setN2Conc(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label className="flex justify-between text-xs font-mono mb-1">
                    <span>
                      [H<sub>2</sub>] Reactant (at V<sub>0</sub>):
                    </span>
                    <span className="tabular-nums font-semibold">{h2Conc.toFixed(2)} M</span>
                  </label>
                  <input
                    type="range"
                    min={0.5}
                    max={2.5}
                    step={0.05}
                    value={h2Conc}
                    onChange={(e) => {
                      cancelReEq();
                      setLastShiftMsg(null);
                      setH2Conc(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label className="flex justify-between text-xs font-mono mb-1">
                    <span>
                      [NH<sub>3</sub>] Product (at V<sub>0</sub>):
                    </span>
                    <span className="tabular-nums font-semibold">{nh3Conc.toFixed(2)} M</span>
                  </label>
                  <input
                    type="range"
                    min={0.3}
                    max={2.5}
                    step={0.05}
                    value={nh3Conc}
                    onChange={(e) => {
                      cancelReEq();
                      setLastShiftMsg(null);
                      setNh3Conc(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#047857]"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="flex justify-between text-xs font-mono mb-1">
                    <span>
                      [N<sub>2</sub>O<sub>4</sub>] Colourless (at V<sub>0</sub>):
                    </span>
                    <span className="tabular-nums font-semibold">{n2o4Conc.toFixed(2)} M</span>
                  </label>
                  <input
                    type="range"
                    min={0.2}
                    max={2.5}
                    step={0.05}
                    value={n2o4Conc}
                    onChange={(e) => {
                      cancelReEq();
                      setLastShiftMsg(null);
                      setN2o4Conc(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#64748B]"
                  />
                </div>
                <div>
                  <label className="flex justify-between text-xs font-mono mb-1">
                    <span>
                      [NO<sub>2</sub>] Reddish-Brown (at V<sub>0</sub>):
                    </span>
                    <span className="tabular-nums font-semibold">{no2Conc.toFixed(2)} M</span>
                  </label>
                  <input
                    type="range"
                    min={0.2}
                    max={2.5}
                    step={0.05}
                    value={no2Conc}
                    onChange={(e) => {
                      cancelReEq();
                      setLastShiftMsg(null);
                      setNo2Conc(parseFloat(e.target.value));
                    }}
                    className="w-full accent-[#B45309]"
                  />
                </div>
              </>
            )}

            {/* Interactive Re-Equilibrate Action */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                disabled={shiftState === 'eq'}
                onClick={handleReEquilibrate}
                className={`w-full py-2.5 px-3 rounded-lg text-xs font-mono font-bold transition-colors ${
                  shiftState !== 'eq'
                    ? 'bg-[#047857] hover:bg-[#065F46] text-white cursor-pointer shadow-sm'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed'
                }`}
              >
                {shiftState !== 'eq'
                  ? 'Re-Equilibrate → Establish New Equilibrium'
                  : 'Already at Equilibrium (Qc = Kc)'}
              </button>

              {lastShiftMsg && (
                <div className="rounded-lg bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] px-3 py-2 text-[11px] font-mono text-[#065F46] dark:text-emerald-200">
                  {lastShiftMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleRestore}
                className="w-full py-2 rounded-lg text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                Restore Standard Equilibrium (Q<sub>c</sub> = K<sub>c</sub> = 1.00)
              </button>
            </div>
          </div>

          {/* CBSE Exam Trap Strip */}
          <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
              CBSE Exam Trap Toggles (No Shift!)
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setCatalystOn((c) => !c)}
                className={`py-2 px-2 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  catalystOn
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                Catalyst (Fe / Pt): {catalystOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={() => setInertGasOn((g) => !g)}
                className={`py-2 px-2 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  inertGasOn
                    ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                + Inert Gas (Const V)
              </button>
            </div>
            {catalystOn && (
              <p className="text-[10.5px] text-stone-600 dark:text-stone-300 leading-snug">
                Catalyst lowers E<sub>a</sub> for both directions equally — equilibrium is reached faster, <strong>NO shift</strong> in position.
              </p>
            )}
            {inertGasOn && (
              <p className="text-[10.5px] text-stone-600 dark:text-stone-300 leading-snug">
                At constant volume, molar concentrations of reactants &amp; products are unchanged → <strong>NO shift</strong>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 7. CRYSTAL FIELD SPLITTING (Δo vs Δt) EXPLORER — NCERT FIGS. 5.8 / 5.9
// ============================================================================
type CftGeometry = 'octahedral' | 'tetrahedral';

interface OrbitalBoxState {
  up: boolean;
  down: boolean;
}

const FREE_ION_PAIRS = [0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5]; // index = dCount (0..10)

const SPECTROCHEMICAL_WEAK = ['I⁻', 'Br⁻', 'SCN⁻', 'Cl⁻', 'S²⁻', 'F⁻', 'OH⁻', 'C₂O₄²⁻', 'H₂O'];
const SPECTROCHEMICAL_STRONG = ['NCS⁻', 'edta⁴⁻', 'NH₃', 'en', 'CN⁻', 'CO'];

function getNcertComplexExample(
  dCount: number,
  geometry: CftGeometry,
  effectiveField: 'weak' | 'strong'
): { formula: string; note: string } {
  if (geometry === 'tetrahedral') {
    switch (dCount) {
      case 1:
        return { formula: '[TiCl₄]⁻', note: 'd¹, 1 unpaired' };
      case 2:
        return { formula: '[VCl₄]⁻', note: 'd², 2 unpaired' };
      case 3:
        return { formula: '[CrO₄]⁵⁻ (rare)', note: 'd³, 3 unpaired' };
      case 4:
        return { formula: '[CrCl₄]²⁻', note: 'd⁴, 4 unpaired' };
      case 5:
        return { formula: '[FeCl₄]⁻ / [MnCl₄]²⁻', note: 'pale yellow, 5 unpaired' };
      case 6:
        return { formula: '[FeCl₄]²⁻', note: 'high-spin, 4 unpaired' };
      case 7:
        return { formula: '[CoCl₄]²⁻', note: 'intense blue, 3 unpaired' };
      case 8:
        return { formula: '[NiCl₄]²⁻', note: 'blue-green, 2 unpaired' };
      case 9:
        return { formula: '[CuCl₄]²⁻', note: 'yellow-green, 1 unpaired' };
      default:
        return { formula: '[Ni(CO)₄] / [ZnCl₄]²⁻', note: 'colourless, diamagnetic' };
    }
  }
  switch (dCount) {
    case 1:
      return { formula: '[Ti(H₂O)₆]³⁺', note: 'violet, 1 unpaired' };
    case 2:
      return { formula: '[V(H₂O)₆]³⁺', note: 'green, 2 unpaired' };
    case 3:
      return { formula: '[Cr(H₂O)₆]³⁺', note: 'violet, 3 unpaired' };
    case 4:
      return effectiveField === 'strong'
        ? { formula: '[Cr(CN)₆]⁴⁻', note: 'low-spin, 2 unpaired' }
        : { formula: '[Cr(H₂O)₆]²⁺', note: 'sky blue, 4 unpaired' };
    case 5:
      return effectiveField === 'strong'
        ? { formula: '[Fe(CN)₆]³⁻', note: 'low-spin, 1 unpaired' }
        : { formula: '[Mn(H₂O)₆]²⁺', note: 'pale pink, 5 unpaired' };
    case 6:
      return effectiveField === 'strong'
        ? { formula: '[Co(NH₃)₆]³⁺ / [Fe(CN)₆]⁴⁻', note: 'diamagnetic (0 unpaired)' }
        : { formula: '[Fe(H₂O)₆]²⁺ / [CoF₆]³⁻', note: 'high-spin, 4 unpaired' };
    case 7:
      return effectiveField === 'strong'
        ? { formula: '[Co(CN)₆]⁴⁻', note: 'low-spin, 1 unpaired' }
        : { formula: '[Co(H₂O)₆]²⁺', note: 'pink, 3 unpaired' };
    case 8:
      return { formula: '[Ni(H₂O)₆]²⁺', note: 'emerald green, 2 unpaired' };
    case 9:
      return { formula: '[Cu(H₂O)₆]²⁺', note: 'blue, 1 unpaired' };
    default:
      return { formula: '[Zn(H₂O)₆]²⁺', note: 'colourless, diamagnetic' };
  }
}

function fmtMinus(val: number, decimals = 1): string {
  const fixed = Math.abs(val).toFixed(decimals);
  return val < -1e-6 ? `−${fixed}` : fixed;
}

export const CrystalFieldExplorer: React.FC = () => {
  const [geometry, setGeometry] = useState<CftGeometry>('octahedral');
  const [dCount, setDCount] = useState<number>(6);
  const [ligandStrength, setLigandStrength] = useState<'weak' | 'strong'>('strong');

  const isFieldSensitiveOh = geometry === 'octahedral' && dCount >= 4 && dCount <= 7;
  const effectiveField: 'weak' | 'strong' =
    geometry === 'tetrahedral' ? 'weak' : ligandStrength;

  const state = useMemo(() => {
    if (geometry === 'octahedral') {
      const t2g: OrbitalBoxState[] = [
        { up: false, down: false },
        { up: false, down: false },
        { up: false, down: false },
      ];
      const eg: OrbitalBoxState[] = [
        { up: false, down: false },
        { up: false, down: false },
      ];

      if (effectiveField === 'strong') {
        const inT2g = Math.min(dCount, 6);
        for (let i = 0; i < Math.min(inT2g, 3); i++) t2g[i].up = true;
        for (let i = 3; i < inT2g; i++) t2g[i - 3].down = true;
        const inEg = Math.max(0, dCount - 6);
        for (let i = 0; i < Math.min(inEg, 2); i++) eg[i].up = true;
        for (let i = 2; i < inEg; i++) eg[i - 2].down = true;
      } else {
        for (let i = 0; i < Math.min(dCount, 3); i++) t2g[i].up = true;
        for (let i = 3; i < Math.min(dCount, 5); i++) eg[i - 3].up = true;
        for (let i = 5; i < Math.min(dCount, 8); i++) t2g[i - 5].down = true;
        for (let i = 8; i < dCount; i++) eg[i - 8].down = true;
      }

      const nLower = t2g.reduce((s, b) => s + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
      const nUpper = eg.reduce((s, b) => s + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
      const totalPairs = [...t2g, ...eg].filter((b) => b.up && b.down).length;
      const unpaired = [...t2g, ...eg].filter((b) => b.up && !b.down).length;
      const extraPairs = Math.max(0, totalPairs - FREE_ION_PAIRS[dCount]);
      const cfseVal = -0.4 * nLower + 0.6 * nUpper;

      return {
        lowerBoxes: t2g,
        upperBoxes: eg,
        nLower,
        nUpper,
        unpaired,
        extraPairs,
        cfseVal,
        mu: Math.sqrt(unpaired * (unpaired + 2)),
      };
    }

    // Tetrahedral (T_d): always high-spin (Δₜ < P), lower = e (2), upper = t₂ (3)
    const eLow: OrbitalBoxState[] = [
      { up: false, down: false },
      { up: false, down: false },
    ];
    const t2High: OrbitalBoxState[] = [
      { up: false, down: false },
      { up: false, down: false },
      { up: false, down: false },
    ];

    for (let i = 0; i < Math.min(dCount, 2); i++) eLow[i].up = true;
    for (let i = 2; i < Math.min(dCount, 5); i++) t2High[i - 2].up = true;
    for (let i = 5; i < Math.min(dCount, 7); i++) eLow[i - 5].down = true;
    for (let i = 7; i < dCount; i++) t2High[i - 7].down = true;

    const nLower = eLow.reduce((s, b) => s + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
    const nUpper = t2High.reduce((s, b) => s + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
    const unpaired = [...eLow, ...t2High].filter((b) => b.up && !b.down).length;
    const cfseVal = -0.6 * nLower + 0.4 * nUpper;

    return {
      lowerBoxes: eLow,
      upperBoxes: t2High,
      nLower,
      nUpper,
      unpaired,
      extraPairs: 0,
      cfseVal,
      mu: Math.sqrt(unpaired * (unpaired + 2)),
    };
  }, [geometry, dCount, effectiveField]);

  const complexEx = useMemo(
    () => getNcertComplexExample(dCount, geometry, effectiveField),
    [dCount, geometry, effectiveField]
  );

  // Dynamic NCERT Energy-Level Diagram Coordinates (viewBox 0 0 560 320)
  const yBase = 166;
  const yUpper =
    geometry === 'tetrahedral'
      ? 138 // +0.4 Δₜ (total gap 70px ≈ 4/9 of strong-field Δₒ 156px!)
      : effectiveField === 'strong'
        ? 72 // +0.6 Δₒ (wide gap)
        : 104; // +0.6 Δₒ (narrow gap)
  const yLower =
    geometry === 'tetrahedral'
      ? 208 // −0.6 Δₜ
      : effectiveField === 'strong'
        ? 228 // −0.4 Δₒ
        : 207; // −0.4 Δₒ

  const boxW = 34;
  const boxH = 34;
  const boxGap = 6;

  // Render an SVG orbital box with crisp ↑ / ↓ spin arrows
  const renderOrbBox = (
    cx: number,
    cy: number,
    b: OrbitalBoxState,
    key: string,
    pairedColor: string,
    unpairedColor: string,
    borderClass: string
  ) => {
    const isUnpaired = b.up && !b.down;
    return (
      <g key={key}>
        <rect
          x={cx - boxW / 2}
          y={cy - boxH / 2}
          width={boxW}
          height={boxH}
          rx="4"
          className={`fill-white dark:fill-[#121316] ${borderClass}`}
          strokeWidth={isUnpaired ? 2.1 : 1.7}
        />
        {b.up && b.down ? (
          <g>
            <text
              x={cx - 6}
              y={cy + 6}
              textAnchor="middle"
              fill={pairedColor}
              className="font-mono text-[16px] font-bold"
            >
              ↑
            </text>
            <text
              x={cx + 6}
              y={cy + 6}
              textAnchor="middle"
              fill={pairedColor}
              className="font-mono text-[16px] font-bold"
            >
              ↓
            </text>
          </g>
        ) : b.up ? (
          <text
            x={cx}
            y={cy + 6}
            textAnchor="middle"
            fill={unpairedColor}
            className="font-mono text-[17px] font-bold"
          >
            ↑
          </text>
        ) : null}
      </g>
    );
  };

  // Compute degenerate free-ion box row (Hund's rule across 5 orbitals)
  const degenBoxes: OrbitalBoxState[] = Array.from({ length: 5 }, (_, i) => ({
    up: i < Math.min(dCount, 5),
    down: i < Math.max(0, dCount - 5),
  }));

  const upperCount = state.upperBoxes.length;
  const lowerCount = state.lowerBoxes.length;
  const upperRowW = upperCount * boxW + (upperCount - 1) * boxGap;
  const lowerRowW = lowerCount * boxW + (lowerCount - 1) * boxGap;
  const splitCenterX = 368;
  const upperStartX = splitCenterX - upperRowW / 2 + boxW / 2;
  const lowerStartX = splitCenterX - lowerRowW / 2 + boxW / 2;

  const isOh = geometry === 'octahedral';
  const bracketX = 470;
  const deltaSub = isOh ? 'o' : 't';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Complete NCERT Fig. 5.8 / 5.9 Energy-Level Splitting Diagram */}
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            {isOh ? (
              <>
                Octahedral Splitting (<span className="normal-case">O<sub>h</sub> · Δ<sub>o</sub></span>)
              </>
            ) : (
              <>
                Tetrahedral Splitting (<span className="normal-case">T<sub>d</sub> · Δ<sub>t</sub></span>)
              </>
            )}
          </span>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            {isOh ? (
              <>
                t<sub>2g</sub><sup>{state.nLower}</sup> e<sub>g</sub><sup>{state.nUpper}</sup>
              </>
            ) : (
              <>
                e<sup>{state.nLower}</sup> t<sub>2</sub><sup>{state.nUpper}</sup>
              </>
            )}{' '}
            ·{' '}
            {geometry === 'tetrahedral' ? (
              <>Always High-Spin (Δ<sub>t</sub> &lt; P)</>
            ) : !isFieldSensitiveOh ? (
              <span className="text-stone-600 dark:text-stone-300">Single Config.</span>
            ) : effectiveField === 'strong' ? (
              <>Low Spin (Δ<sub>o</sub> &gt; P)</>
            ) : (
              <>High Spin (Δ<sub>o</sub> &lt; P)</>
            )}
          </span>
        </div>

        {/* Crisp SVG Energy Splitting Diagram */}
        <svg
          viewBox="0 0 560 318"
          className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
          role="img"
          aria-label={isOh ? 'NCERT octahedral crystal field splitting diagram' : 'NCERT tetrahedral crystal field splitting diagram'}
        >
          {/* Left Vertical Energy Axis (exact upward polygon tip) */}
          <line x1="28" y1="274" x2="28" y2="37" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.8" />
          <polygon points="28,29 23.5,38 32.5,38" className="fill-stone-500 dark:fill-stone-400" />
          <text
            x="16"
            y="156"
            textAnchor="middle"
            transform="rotate(-90, 16, 156)"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px] font-semibold"
          >
            Energy ↑
          </text>

          {/* Barycenter Dashed Reference Line (clean span, zero stray trailing dashes) */}
          <line
            x1="48"
            y1={yBase}
            x2="452"
            y2={yBase}
            className="stroke-stone-400 dark:stroke-stone-600"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Left Column: 5 Degenerate d-Orbitals (Spherical Field) */}
          <text x="132" y="132" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-bold">
            Spherical Field
          </text>
          <text x="132" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
            (5 degenerate d-orbitals)
          </text>
          {degenBoxes.map((b, i) => {
            const bx = 56 + i * 31 + 15.5;
            return (
              <g key={`deg-${i}`}>
                <rect
                  x={bx - 14.5}
                  y={yBase - 14.5}
                  width="29"
                  height="29"
                  rx="3"
                  className="fill-white dark:fill-[#121316] stroke-stone-500 dark:stroke-stone-400"
                  strokeWidth="1.4"
                />
                <text
                  x={bx}
                  y={yBase + 5}
                  textAnchor="middle"
                  className="fill-stone-600 dark:fill-stone-300 font-mono text-[13px] font-bold"
                >
                  {b.up && b.down ? '↑↓' : b.up ? '↑' : ''}
                </text>
              </g>
            );
          })}

          {/* Smooth Angled Dashed Splitting Lines */}
          <line
            x1="210"
            y1={yBase}
            x2={upperStartX - boxW / 2 - 4}
            y2={yUpper}
            className="stroke-[#C2410C]/65 dark:stroke-amber-400/65"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <line
            x1="210"
            y1={yBase}
            x2={lowerStartX - boxW / 2 - 4}
            y2={yLower}
            className="stroke-[#1D4ED8]/65 dark:stroke-[#60A5FA]/65"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Barycenter (0.0) label shifted right past the splitting vertex & 6px above line */}
          <g>
            <rect
              x="230"
              y={yBase - 16}
              width="86"
              height="12"
              rx="3"
              className="fill-white/95 dark:fill-[#121316]/95"
            />
            <text
              x="234"
              y={yBase - 6}
              textAnchor="start"
              className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-semibold"
            >
              Barycenter (0.0)
            </text>
          </g>

          {/* Upper Split Orbital Set (e_g in O_h | t₂ in T_d) */}
          <text
            x={splitCenterX}
            y={yUpper - 24}
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold"
          >
            {isOh ? (
              <>
                e<tspan dy="2.5" fontSize="7.5">g</tspan>
                <tspan dy="-2.5"> (d</tspan>
                <tspan dy="2.5" fontSize="7.5">x²−y²</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">z²</tspan>
                <tspan dy="-2.5">)</tspan>
              </>
            ) : (
              <>
                t<tspan dy="2.5" fontSize="7.5">2</tspan>
                <tspan dy="-2.5"> (d</tspan>
                <tspan dy="2.5" fontSize="7.5">xy</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">yz</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">xz</tspan>
                <tspan dy="-2.5">)</tspan>
              </>
            )}
          </text>
          <text
            x={upperStartX - boxW / 2 - 8}
            y={yUpper + 4}
            textAnchor="end"
            className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[9.5px] font-bold"
          >
            {isOh ? (
              <>
                +0.6 Δ<tspan dy="2" fontSize="7">o</tspan>
                <tspan dy="-2" />
              </>
            ) : (
              <>
                +0.4 Δ<tspan dy="2" fontSize="7">t</tspan>
                <tspan dy="-2" />
              </>
            )}
          </text>
          {state.upperBoxes.map((b, i) =>
            renderOrbBox(
              upperStartX + i * (boxW + boxGap),
              yUpper,
              b,
              `up-${i}`,
              '#9A3412',
              '#D97706',
              'stroke-[#C2410C] dark:stroke-amber-400'
            )
          )}

          {/* Lower Split Orbital Set (t₂g in O_h | e in T_d) */}
          {state.lowerBoxes.map((b, i) =>
            renderOrbBox(
              lowerStartX + i * (boxW + boxGap),
              yLower,
              b,
              `lo-${i}`,
              '#1E3A8A',
              '#2563EB',
              'stroke-[#1D4ED8] dark:stroke-[#60A5FA]'
            )
          )}
          <text
            x={splitCenterX}
            y={yLower + 30}
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            {isOh ? (
              <>
                t<tspan dy="2.5" fontSize="7.5">2g</tspan>
                <tspan dy="-2.5"> (d</tspan>
                <tspan dy="2.5" fontSize="7.5">xy</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">yz</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">xz</tspan>
                <tspan dy="-2.5">)</tspan>
              </>
            ) : (
              <>
                e (d<tspan dy="2.5" fontSize="7.5">x²−y²</tspan>
                <tspan dy="-2.5">, d</tspan>
                <tspan dy="2.5" fontSize="7.5">z²</tspan>
                <tspan dy="-2.5">)</tspan>
              </>
            )}
          </text>
          <text
            x={lowerStartX - boxW / 2 - 8}
            y={yLower + 4}
            textAnchor="end"
            className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[9.5px] font-bold"
          >
            {isOh ? (
              <>
                −0.4 Δ<tspan dy="2" fontSize="7">o</tspan>
                <tspan dy="-2" />
              </>
            ) : (
              <>
                −0.6 Δ<tspan dy="2" fontSize="7">t</tspan>
                <tspan dy="-2" />
              </>
            )}
          </text>

          {/* Right Vertical Double-Headed Δₒ / Δₜ Bracket (exact vertical polygon tips) */}
          <line x1={upperStartX + upperRowW - boxW / 2 + 6} y1={yUpper} x2={bracketX + 6} y2={yUpper} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
          <line x1={lowerStartX + lowerRowW - boxW / 2 + 6} y1={yLower} x2={bracketX + 6} y2={yLower} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
          <line
            x1={bracketX}
            y1={yUpper + 6}
            x2={bracketX}
            y2={yLower - 6}
            stroke="#047857"
            strokeWidth="2"
          />
          <polygon
            points={`${bracketX},${yUpper} ${bracketX - 4.5},${yUpper + 8} ${bracketX + 4.5},${yUpper + 8}`}
            fill="#047857"
          />
          <polygon
            points={`${bracketX},${yLower} ${bracketX - 4.5},${yLower - 8} ${bracketX + 4.5},${yLower - 8}`}
            fill="#047857"
          />
          <text
            x={bracketX + 12}
            y={(yUpper + yLower) / 2 - 3}
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold"
          >
            {isOh ? 'Δₒ' : 'Δₜ'}
          </text>
          <text
            x={bracketX + 12}
            y={(yUpper + yLower) / 2 + 11}
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]"
          >
            {isOh
              ? effectiveField === 'strong'
                ? 'Large (> P)'
                : 'Small (< P)'
              : '≈ 4/9 Δₒ'}
          </text>

          {/* Bottom Caption inside SVG */}
          <text
            x="280"
            y="296"
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
          >
            {isOh
              ? 'Highlighted boxes show unpaired electrons (↑) — count them directly for n'
              : "No 'g' subscript because a tetrahedron lacks a centre of symmetry"}
          </text>
        </svg>

        {/* Tinted Spectrochemical Series Strip */}
        <div className="border-t border-[#E7E4DF] dark:border-[#2E323B] pt-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
            Spectrochemical Series (Weak-Field → Strong-Field)
          </div>
          <div className="flex flex-wrap items-center gap-1 font-mono text-[10.5px]">
            {SPECTROCHEMICAL_WEAK.map((lig, i) => (
              <React.Fragment key={lig}>
                <span className="px-1.5 py-0.5 rounded bg-amber-100/80 dark:bg-amber-900/35 text-[#92400E] dark:text-amber-200 border border-amber-200/80 dark:border-amber-700/40">
                  {lig}
                </span>
                {i < SPECTROCHEMICAL_WEAK.length - 1 && (
                  <span className="text-stone-400">&lt;</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-stone-400 font-bold">&lt;</span>
            {SPECTROCHEMICAL_STRONG.map((lig, i) => (
              <React.Fragment key={lig}>
                <span className="px-1.5 py-0.5 rounded bg-blue-100/80 dark:bg-blue-900/35 text-[#1E3A8A] dark:text-blue-200 border border-blue-200/80 dark:border-blue-700/40">
                  {lig}
                </span>
                {i < SPECTROCHEMICAL_STRONG.length - 1 && (
                  <span className="text-stone-400">&lt;</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Right Dossier: Geometry Switcher, CFSE with +xP, Live μ_s, Real NCERT Complex */}
      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Ligand Field &amp; Magnetic Moment
            </span>
          </div>

          {/* 2-Way Geometry Switcher: Octahedral vs Tetrahedral */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#F4F1EA] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] font-mono text-xs">
            <button
              type="button"
              onClick={() => setGeometry('octahedral')}
              className={`py-2 px-2 rounded-md font-semibold transition-colors cursor-pointer ${
                geometry === 'octahedral'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-stone-700 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
              }`}
            >
              Octahedral (O<sub>h</sub> · Δ<sub>o</sub>)
            </button>
            <button
              type="button"
              onClick={() => setGeometry('tetrahedral')}
              className={`py-2 px-2 rounded-md font-semibold transition-colors cursor-pointer ${
                geometry === 'tetrahedral'
                  ? 'bg-[#C2410C] text-white'
                  : 'text-stone-700 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
              }`}
            >
              Tetrahedral (T<sub>d</sub> · Δ<sub>t</sub>)
            </button>
          </div>

          {/* d^1 to d^10 Slider */}
          <div>
            <label className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-stone-700 dark:text-stone-200">
                Metal d-Electron Configuration:
              </span>
              <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                d<sup>{dCount}</sup>
              </span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={dCount}
              onChange={(e) => setDCount(parseInt(e.target.value, 10))}
              aria-label="Number of metal d-electrons from 1 to 10"
              className="w-full accent-[#1D4ED8]"
            />
            {isOh && !isFieldSensitiveOh && (
              <div className="mt-1.5 inline-flex items-center px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-[10.5px] font-mono font-semibold text-stone-600 dark:text-stone-300">
                Single Configuration (Field-Independent)
              </div>
            )}
          </div>

          {/* Weak-Field vs Strong-Field Toggle */}
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setLigandStrength('weak')}
                className={`py-2 px-2.5 rounded-lg border font-semibold transition-colors cursor-pointer ${
                  effectiveField === 'weak'
                    ? 'bg-[#C2410C] text-white border-[#C2410C]'
                    : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                }`}
              >
                Weak-Field ({isOh ? 'Δₒ < P' : 'Δₜ < P'} · HS)
              </button>
              <button
                type="button"
                disabled={geometry === 'tetrahedral'}
                onClick={() => setLigandStrength('strong')}
                className={`py-2 px-2.5 rounded-lg border font-semibold transition-colors ${
                  geometry === 'tetrahedral'
                    ? 'opacity-45 cursor-not-allowed border-[#E7E4DF] dark:border-[#2E323B] text-stone-500'
                    : effectiveField === 'strong'
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] cursor-pointer'
                      : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 cursor-pointer'
                }`}
              >
                Strong-Field (Δ<sub>o</sub> &gt; P · LS)
              </button>
            </div>
            {geometry === 'tetrahedral' && (
              <p className="text-[10.5px] font-mono text-[#B45309] dark:text-amber-300 leading-snug">
                Δ<sub>t</sub> ≈ (4/9) Δ<sub>o</sub> is rarely large enough to force pairing → always High-Spin.
              </p>
            )}
          </div>

          {/* Quantitative Dossier Table */}
          <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Unpaired Electrons (n)</dt>
              <dd className="tabular-nums font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                {state.unpaired}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">
                Spin-Only Moment (μ<sub>s</sub>)
              </dt>
              <dd className="tabular-nums font-bold text-[#047857] dark:text-emerald-400 text-right">
                √({state.unpaired} × {state.unpaired + 2}) = {state.mu.toFixed(2)} BM
              </dd>
            </div>
            <div className="py-2.5 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500 dark:text-stone-400">CFSE Stabilization</dt>
                <dd className="tabular-nums font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                  {fmtMinus(state.cfseVal, 1)} Δ<sub>{deltaSub}</sub>
                  {state.extraPairs > 0 ? ` + ${state.extraPairs}P` : ''}
                </dd>
              </div>
              <div className="text-[10px] text-stone-500 dark:text-stone-400">
                {isOh ? (
                  <>
                    Formula: (−0.4·{state.nLower} + 0.6·{state.nUpper}) Δ<sub>o</sub>
                    {state.extraPairs > 0 ? ` + ${state.extraPairs}P (xP = extra pairs vs. free ion)` : ''}
                  </>
                ) : (
                  <>
                    Formula: (−0.6·{state.nLower} + 0.4·{state.nUpper}) Δ<sub>t</sub> (x = 0)
                  </>
                )}
              </div>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Magnetic Behavior</dt>
              <dd className="text-[#1A1918] dark:text-[#F5F3EF]">
                {state.unpaired === 0 ? 'Diamagnetic (Repelled)' : 'Paramagnetic (Attracted)'}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">NCERT Example</dt>
              <dd className="text-right">
                <div className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">{complexEx.formula}</div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400">{complexEx.note}</div>
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-1 text-xs font-mono text-stone-600 dark:text-stone-300">
          Δ<sub>t</sub> = (4/9) Δ<sub>o</sub> · Tetrahedral complexes are always High-Spin
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. SN1 vs SN2 MECHANISM STEP-THROUGH (3D Wedge-Dash Stereochemistry)
// ============================================================================
const HashedDashBond: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  colorClass?: string;
}> = ({ x1, y1, x2, y2, colorClass = 'stroke-slate-600 dark:stroke-slate-300' }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bars = 6;
  return (
    <g>
      {Array.from({ length: bars }, (_, idx) => {
        const f = (idx + 1) / (bars + 0.4);
        const cx = x1 + dx * f;
        const cy = y1 + dy * f;
        const halfW = 1.6 + f * 4.8;
        return (
          <line
            key={idx}
            x1={cx - nx * halfW}
            y1={cy - ny * halfW}
            x2={cx + nx * halfW}
            y2={cy + ny * halfW}
            className={colorClass}
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

const SolidWedgeBond: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width?: number;
  colorClass?: string;
}> = ({ x1, y1, x2, y2, width = 6.2, colorClass = 'fill-slate-700 dark:fill-slate-200' }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts = `${x1.toFixed(1)},${y1.toFixed(1)} ${(x2 - nx * width).toFixed(1)},${(y2 - ny * width).toFixed(1)} ${(x2 + nx * width).toFixed(1)},${(y2 + ny * width).toFixed(1)}`;
  return <polygon points={pts} className={colorClass} />;
};

export const Sn1Sn2MechanismStudio: React.FC = () => {
  const [pathway, setPathway] = useState<'SN2' | 'SN1'>('SN2');
  const [stepIndex, setStepIndex] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % 3);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const sn2Labels = ['1. Backside Approach', '2. Transition State ‡', '3. Walden Inversion'];
  const sn1Labels = ['1. Slow Ionization (RDS)', '2. Planar sp² Carbocation', '3. (±) Racemic Mixture'];
  const activeLabels = pathway === 'SN2' ? sn2Labels : sn1Labels;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Stereochemical Reaction Trajectory
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setPathway('SN2');
                setStepIndex(1);
                setIsPlaying(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                pathway === 'SN2'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
              }`}
            >
              S<sub>N</sub>2 (Concerted Inversion)
            </button>
            <button
              type="button"
              onClick={() => {
                setPathway('SN1');
                setStepIndex(1);
                setIsPlaying(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                pathway === 'SN1'
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
              }`}
            >
              S<sub>N</sub>1 (Carbocation Racemization)
            </button>
          </div>
        </div>

        {/* Publication-Grade 3D Wedge-Dash SVG Stage */}
        <svg
          viewBox="0 0 560 320"
          className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] rounded-xl select-none"
          role="img"
          aria-label={pathway === 'SN2' ? 'SN2 concerted backside attack and Walden inversion diagram' : 'SN1 carbocation intermediate and racemization diagram'}
        >
          <defs>
            <marker id="sn-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#059669" />
            </marker>
            <marker id="sn-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#D97706" />
            </marker>
          </defs>

          {pathway === 'SN2' ? (
            <g>
              {stepIndex === 0 && (
                <g>
                  {/* Top Title */}
                  <text x="280" y="34" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
                    Step 1 · Backside Nucleophilic Approach (180° opposite C–Br)
                  </text>

                  {/* Incoming HO⁻ on left */}
                  <circle cx="92" cy="148" r="22" fill="#059669" />
                  <text x="92" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    HO⁻
                  </text>
                  <path
                    d="M 122 148 Q 186 122 252 142"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                    markerEnd="url(#sn-arrow-emerald)"
                  />
                  <text x="184" y="118" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
                    Backside attack (180°)
                  </text>

                  {/* Chiral tetrahedral substrate on center-right */}
                  <line x1="305" y1="148" x2="298" y2="78" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.6" />
                  <SolidWedgeBond x1={305} y1={148} x2={250} y2={206} />
                  <HashedDashBond x1={305} y1={148} x2={262} y2={112} />
                  <line x1="305" y1="148" x2="394" y2="148" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" />

                  <circle cx="305" cy="148" r="20" className="fill-slate-800 dark:fill-slate-700" />
                  <text x="305" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[13px] font-bold">
                    C
                  </text>

                  {/* Substituent Labels */}
                  <text x="298" y="66" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₁
                  </text>
                  <text x="236" y="222" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₂
                  </text>
                  <text x="242" y="104" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[12px] font-bold">
                    R₃
                  </text>

                  {/* Leaving Group Br */}
                  <circle cx="416" cy="148" r="20" fill="#C2410C" />
                  <text x="416" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    Br
                  </text>
                  <text x="416" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    Leaving group (δ⁻)
                  </text>

                  {/* Legend */}
                  <text x="280" y="266" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    Solid wedge = coming out toward you  ·  Hashed dash = going back away from you
                  </text>
                  <text x="280" y="294" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                    Single concerted step: Rate = k[RX][HO⁻] (2nd order)
                  </text>
                </g>
              )}

              {stepIndex === 1 && (
                <g>
                  <text x="280" y="34" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
                    Step 2 · Pentacoordinate Transition State [HO···C···Br]‡
                  </text>

                  {/* Outer Square Brackets */}
                  <path d="M 122 54 L 106 54 L 106 244 L 122 244" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.4" />
                  <path d="M 438 54 L 454 54 L 454 244 L 438 244" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.4" />
                  <text x="466" y="64" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[18px] font-bold">
                    ‡
                  </text>

                  {/* Partial forming & breaking horizontal bonds */}
                  <line x1="176" y1="148" x2="256" y2="148" stroke="#059669" strokeWidth="2.8" strokeDasharray="6 4" />
                  <line x1="304" y1="148" x2="384" y2="148" stroke="#C2410C" strokeWidth="2.8" strokeDasharray="6 4" />

                  {/* Flattened trigonal planar bonds (90° to HO···C···Br axis) */}
                  <line x1="280" y1="148" x2="280" y2="82" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.6" />
                  <SolidWedgeBond x1={280} y1={148} x2={262} y2={216} />
                  <HashedDashBond x1={280} y1={148} x2={306} y2={114} />

                  {/* Faint vertical plane guide */}
                  <ellipse cx="280" cy="148" rx="34" ry="76" fill="rgba(29,78,216,0.06)" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Central C atom */}
                  <circle cx="280" cy="148" r="20" fill="#1D4ED8" />
                  <text x="280" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[13px] font-bold">
                    C
                  </text>

                  {/* Substituents */}
                  <text x="280" y="70" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₁
                  </text>
                  <text x="258" y="232" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₂
                  </text>
                  <text x="322" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[12px] font-bold">
                    R₃
                  </text>

                  {/* HO (δ⁻ above) */}
                  <circle cx="154" cy="148" r="20" fill="#059669" />
                  <text x="154" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    HO
                  </text>
                  <text x="154" y="120" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    δ⁻
                  </text>
                  <text x="216" y="168" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px]">
                    forming
                  </text>

                  {/* Br (δ⁻ above) */}
                  <circle cx="406" cy="148" r="20" fill="#C2410C" />
                  <text x="406" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    Br
                  </text>
                  <text x="406" y="120" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
                    δ⁻
                  </text>
                  <text x="344" y="168" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px]">
                    breaking
                  </text>

                  <text x="280" y="294" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                    Simultaneous C–OH making &amp; C–Br breaking · Central C transiently sp² planar
                  </text>
                </g>
              )}

              {stepIndex === 2 && (
                <g>
                  <text x="280" y="34" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[12px] font-bold">
                    Step 3 · Complete Walden Inversion (Umbrella Flip)
                  </text>

                  {/* HO on LEFT bonded to C */}
                  <line x1="170" y1="148" x2="238" y2="148" stroke="#059669" strokeWidth="3" />
                  <circle cx="148" cy="148" r="20" fill="#059669" />
                  <text x="148" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    HO
                  </text>

                  {/* Inverted tetrahedral R groups flipped RIGHT like an umbrella */}
                  <line x1="258" y1="148" x2="278" y2="78" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.6" />
                  <SolidWedgeBond x1={258} y1={148} x2={314} y2={206} />
                  <HashedDashBond x1={258} y1={148} x2={306} y2={112} />

                  <circle cx="258" cy="148" r="20" className="fill-slate-800 dark:fill-slate-700" />
                  <text x="258" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[13px] font-bold">
                    C
                  </text>

                  <text x="282" y="66" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₁
                  </text>
                  <text x="328" y="222" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₂
                  </text>
                  <text x="324" y="104" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[12px] font-bold">
                    R₃
                  </text>

                  {/* Departed Br⁻ cleanly separated */}
                  <text x="396" y="153" textAnchor="middle" className="fill-stone-400 font-mono text-[16px] font-bold">
                    +
                  </text>
                  <circle cx="456" cy="148" r="20" fill="#C2410C" />
                  <text x="456" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    Br⁻
                  </text>
                  <text x="456" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    Departed ion
                  </text>

                  <text x="280" y="294" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    100% Inversion of Configuration · Single Inverted Enantiomer
                  </text>
                </g>
              )}
            </g>
          ) : (
            <g>
              {stepIndex === 0 && (
                <g>
                  <text x="280" y="34" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[12px] font-bold">
                    Step 1 · Slow Heterolytic Ionization (Rate-Determining Step)
                  </text>

                  {/* 3° Chiral substrate */}
                  <line x1="236" y1="148" x2="222" y2="78" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.6" />
                  <SolidWedgeBond x1={236} y1={148} x2={180} y2={206} />
                  <HashedDashBond x1={236} y1={148} x2={188} y2={112} />

                  <circle cx="236" cy="148" r="21" className="fill-slate-800 dark:fill-slate-700" />
                  <text x="236" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12.5px] font-bold">
                    C
                  </text>

                  <text x="218" y="66" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₁
                  </text>
                  <text x="166" y="222" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[12px] font-bold">
                    R₂
                  </text>
                  <text x="168" y="106" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[12px] font-bold">
                    R₃
                  </text>

                  {/* Stretching breaking bond */}
                  <line x1="258" y1="148" x2="352" y2="148" stroke="#C2410C" strokeWidth="2.8" strokeDasharray="6 4" markerEnd="url(#sn-arrow-amber)" />
                  <text x="308" y="132" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                    Slow (RDS)
                  </text>

                  <circle cx="388" cy="148" r="20" fill="#C2410C" />
                  <text x="388" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                    Br
                  </text>
                  <text x="388" y="120" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
                    δ⁻
                  </text>

                  <text x="280" y="266" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    Polar protic solvent stabilizes leaving Br⁻ &amp; forming 3° carbocation
                  </text>
                  <text x="280" y="294" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                    Nu⁻ does NOT enter until Step 2 · Rate = k[RX] (1st order)
                  </text>
                </g>
              )}

              {stepIndex === 1 && (
                <g>
                  <text x="280" y="30" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[12px] font-bold">
                    Step 2 · Planar sp² Carbocation (Equal Attack on Both Faces)
                  </text>

                  {/* 1. Vertical empty 2p orbital drawn FIRST (behind carbon) */}
                  <g>
                    <path
                      d="M 280 142 C 254 114 252 60 280 56 C 308 60 306 114 280 142 Z"
                      fill="rgba(56, 189, 248, 0.24)"
                      stroke="#0284C7"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M 280 154 C 254 182 252 236 280 240 C 308 236 306 182 280 154 Z"
                      fill="rgba(56, 189, 248, 0.24)"
                      stroke="#0284C7"
                      strokeWidth="1.8"
                    />
                    <text x="322" y="232" className="fill-[#0284C7] dark:fill-sky-300 font-mono text-[9.5px] font-semibold">
                      empty 2p orbital
                    </text>
                  </g>

                  {/* 2. Subtle horizontal trigonal planar disk */}
                  <ellipse
                    cx="280"
                    cy="148"
                    rx="84"
                    ry="24"
                    fill="rgba(148, 163, 184, 0.12)"
                    className="stroke-slate-400 dark:stroke-slate-500"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />

                  {/* 3. Three planar substituents at 120° in perspective */}
                  <line x1="280" y1="148" x2="216" y2="132" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
                  <HashedDashBond x1={280} y1={148} x2={344} y2={132} />
                  <SolidWedgeBond x1={280} y1={148} x2={280} y2={184} width={5.8} />

                  {/* Central sp² C⁺ atom */}
                  <circle cx="280" cy="148" r="19" fill="#C2410C" className="stroke-white dark:stroke-[#121316]" strokeWidth="1.8" />
                  <text x="280" y="153" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[13px] font-bold">
                    C⁺
                  </text>

                  {/* Substituent pill labels (clear of C⁺ and attack arrows) */}
                  <text x="200" y="136" textAnchor="end" className="fill-slate-800 dark:fill-slate-100 font-mono text-[11.5px] font-bold">
                    R₁
                  </text>
                  <text x="360" y="136" textAnchor="start" className="fill-slate-600 dark:fill-slate-300 font-mono text-[11.5px] font-bold">
                    R₃
                  </text>
                  <rect x="267" y="187" width="26" height="17" rx="5" className="fill-white/95 dark:fill-[#121316]/95" />
                  <text x="280" y="200" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[11.5px] font-bold">
                    R₂
                  </text>

                  {/* 4. Left Nucleophile Attack (well-spaced x ≈ 55–228) */}
                  <g>
                    <circle cx="78" cy="108" r="19" fill="#059669" />
                    <text x="78" y="113" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[11.5px] font-bold">
                      HO⁻
                    </text>
                    <path
                      d="M 104 104 Q 168 82 240 100"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="2.4"
                      markerEnd="url(#sn-arrow-emerald)"
                    />
                    <text x="150" y="78" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                      50% Front Attack
                    </text>
                    <text x="90" y="170" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px] font-semibold">
                      (Retention)
                    </text>
                  </g>

                  {/* 5. Right Nucleophile Attack (well-spaced x ≈ 332–505) */}
                  <g>
                    <circle cx="482" cy="108" r="19" fill="#059669" />
                    <text x="482" y="113" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[11.5px] font-bold">
                      ⁻OH
                    </text>
                    <path
                      d="M 456 104 Q 392 82 320 100"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="2.4"
                      markerEnd="url(#sn-arrow-emerald)"
                    />
                    <text x="410" y="78" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                      50% Back Attack
                    </text>
                    <text x="470" y="170" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px] font-semibold">
                      (Inversion)
                    </text>
                  </g>

                  <text x="280" y="294" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                    Planar sp² carbocation (empty 2p orbital): equal attack from both faces
                  </text>
                </g>
              )}

              {stepIndex === 2 && (
                <g>
                  <text x="280" y="32" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[12px] font-bold">
                    Step 3 · Equal Pair of Mirror-Image Enantiomers
                  </text>

                  {/* Dashed Mirror Plane */}
                  <line x1="280" y1="62" x2="280" y2="254" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.6" strokeDasharray="5 4" />
                  <text x="280" y="54" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-semibold">
                    mirror
                  </text>

                  {/* Left Product: 50% Retention (OH on RIGHT, same side as departed Br) */}
                  <g>
                    <rect x="34" y="54" width="222" height="196" rx="14" fill="rgba(29,78,216,0.06)" stroke="#3B82F6" strokeWidth="1.3" />
                    <text x="145" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
                      50% Retention (d)
                    </text>

                    <line x1="138" y1="158" x2="124" y2="104" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
                    <SolidWedgeBond x1={138} y1={158} x2={88} y2={206} width={5.2} />
                    <HashedDashBond x1={138} y1={158} x2={94} y2={132} />
                    <line x1="156" y1="158" x2="206" y2="158" stroke="#059669" strokeWidth="2.8" />

                    <circle cx="138" cy="158" r="17" className="fill-slate-800 dark:fill-slate-700" />
                    <text x="138" y="162" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                      C
                    </text>
                    <circle cx="216" cy="158" r="16" fill="#059669" />
                    <text x="216" y="162" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[10.5px] font-bold">
                      OH
                    </text>

                    <text x="122" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10.5px] font-bold">
                      R₁
                    </text>
                    <text x="74" y="218" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10.5px] font-bold">
                      R₂
                    </text>
                    <text x="78" y="128" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10.5px] font-bold">
                      R₃
                    </text>
                    <text x="145" y="238" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                      OH on same side as Br
                    </text>
                  </g>

                  {/* Right Product: 50% Inversion (HO on LEFT, opposite side) */}
                  <g>
                    <rect x="304" y="54" width="222" height="196" rx="14" fill="rgba(194,65,12,0.06)" stroke="#C2410C" strokeWidth="1.3" />
                    <text x="415" y="76" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
                      50% Inversion (l)
                    </text>

                    <line x1="422" y1="158" x2="436" y2="104" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
                    <SolidWedgeBond x1={422} y1={158} x2={472} y2={206} width={5.2} />
                    <HashedDashBond x1={422} y1={158} x2={466} y2={132} />
                    <line x1="404" y1="158" x2="354" y2="158" stroke="#059669" strokeWidth="2.8" />

                    <circle cx="422" cy="158" r="17" className="fill-slate-800 dark:fill-slate-700" />
                    <text x="422" y="162" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[12px] font-bold">
                      C
                    </text>
                    <circle cx="344" cy="158" r="16" fill="#059669" />
                    <text x="344" y="162" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[10.5px] font-bold">
                      HO
                    </text>

                    <text x="438" y="96" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10.5px] font-bold">
                      R₁
                    </text>
                    <text x="486" y="218" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[10.5px] font-bold">
                      R₂
                    </text>
                    <text x="482" y="128" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10.5px] font-bold">
                      R₃
                    </text>
                    <text x="415" y="238" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                      HO flipped to opposite side
                    </text>
                  </g>

                  <text x="280" y="294" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.2px] font-bold">
                    50% Retention + 50% Inversion = Optically Inactive (±) Racemic Mixture
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {/* Step Controls + Play Animation Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {activeLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setStepIndex(idx);
                  setIsPlaying(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  stepIndex === idx
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316] font-semibold'
                    : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isPlaying
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-200 hover:border-[#047857]'
            }`}
          >
            {isPlaying ? 'Pause Animation' : 'Play Animation'}
          </button>
        </div>
      </div>

      {/* Mechanistic Comparison Dossier */}
      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Mechanistic Comparison Dossier
          </span>
          <h4 className="text-xl font-display font-semibold mt-1 text-[#1A1918] dark:text-[#F5F3EF]">
            {pathway === 'SN2' ? (
              <>
                Bimolecular Nucleophilic Substitution (S<sub>N</sub>2)
              </>
            ) : (
              <>
                Unimolecular Nucleophilic Substitution (S<sub>N</sub>1)
              </>
            )}
          </h4>

          {/* Energy Profile Mini-Badge */}
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono font-semibold bg-[#F4F1EA] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-200">
            <span
              className={`w-2 h-2 rounded-full ${
                pathway === 'SN2' ? 'bg-[#1D4ED8]' : 'bg-[#C2410C]'
              }`}
            />
            <span>
              {pathway === 'SN2' ? (
                <>S<sub>N</sub>2: 1-step, 1 transition state (‡)</>
              ) : (
                <>S<sub>N</sub>1: 2-step, carbocation intermediate valley</>
              )}
            </span>
          </div>

          <dl className="mt-4 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2.5 flex items-center justify-between gap-3">
              <dt className="text-stone-500 dark:text-stone-400">Kinetic Rate Law</dt>
              <dd className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {pathway === 'SN2' ? 'Rate = k[RX][HO⁻]' : 'Rate = k[RX]'}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-3">
              <dt className="text-stone-500 dark:text-stone-400">Molecularity &amp; Order</dt>
              <dd className="text-[#1A1918] dark:text-[#F5F3EF]">
                {pathway === 'SN2' ? 'Bimolecular · Order 2' : 'Unimolecular · Order 1'}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-3">
              <dt className="text-stone-500 dark:text-stone-400">Alkyl Halide Reactivity</dt>
              <dd className="text-[#1A1918] dark:text-[#F5F3EF]">
                {pathway === 'SN2' ? 'CH₃X > 1° > 2° >> 3°' : '3° > 2° > 1° > CH₃X'}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-3">
              <dt className="text-stone-500 dark:text-stone-400">Stereochemical Outcome</dt>
              <dd className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {pathway === 'SN2' ? '100% Walden Inversion' : '(±) Racemization'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
          {pathway === 'SN2' ? (
            <>
              Steric hindrance around tertiary carbon blocks backside nucleophilic attack; thus 3° halides do not undergo S<sub>N</sub>2.
            </>
          ) : (
            <>
              Allylic and benzylic halides show rapid S<sub>N</sub>1 reactivity due to resonance stabilization of the planar carbocation intermediate.
            </>
          )}
        </div>
      </div>
    </div>
  );
};
