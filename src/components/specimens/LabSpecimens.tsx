import React, { useState } from 'react';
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
// 3. TITRATION CURVE & INDICATOR LAB
// ============================================================================
export const TitrationCurveLab: React.FC = () => {
  const [volumeNaOH, setVolumeNaOH] = useState<number>(24.5);
  const [indicator, setIndicator] = useState<'phenolphthalein' | 'methyl-orange'>('phenolphthalein');

  // Strong Acid (25 mL of 0.1 M HCl) titrated with 0.1 M NaOH
  const computePH = (vB: number) => {
    const vA = 25.0;
    const mA = 0.1;
    const mB = 0.1;
    if (Math.abs(vB - vA) < 0.05) return 7.0;
    if (vB < vA) {
      const hPlus = (vA * mA - vB * mB) / (vA + vB);
      return Math.max(1.0, -Math.log10(hPlus));
    } else {
      const ohMinus = (vB * mB - vA * mA) / (vA + vB);
      const pOH = -Math.log10(ohMinus);
      return Math.min(13.0, 14.0 - pOH);
    }
  };

  const currentPH = computePH(volumeNaOH);

  const getFlaskColor = () => {
    if (indicator === 'phenolphthalein') {
      if (currentPH < 8.2) return 'rgba(226, 232, 240, 0.45)';
      if (currentPH < 9.8) return 'rgba(244, 114, 182, 0.55)';
      return 'rgba(219, 39, 119, 0.78)';
    } else {
      if (currentPH < 3.1) return 'rgba(239, 68, 68, 0.75)';
      if (currentPH < 4.4) return 'rgba(249, 115, 22, 0.72)';
      return 'rgba(250, 204, 21, 0.68)';
    }
  };

  // Build SVG path for titration curve (vB from 0 to 50 mL)
  const points: string[] = [];
  for (let v = 0; v <= 50; v += 0.5) {
    const ph = computePH(v);
    const x = 45 + (v / 50) * 280;
    const y = 210 - (ph / 14) * 180;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const curX = 45 + (volumeNaOH / 50) * 280;
  const curY = 210 - (currentPH / 14) * 180;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            pH TITRATION CURVE (25 mL 0.1 M HCl + 0.1 M NaOH)
          </span>
          <span className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
            pH = {currentPH.toFixed(2)}
          </span>
        </div>

        <svg viewBox="0 0 360 245" className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
          {/* Indicator transition band */}
          {indicator === 'phenolphthalein' ? (
            <rect x="45" y={210 - (10.0 / 14) * 180} width="280" height={(1.8 / 14) * 180} fill="rgba(219, 39, 119, 0.14)" />
          ) : (
            <rect x="45" y={210 - (4.4 / 14) * 180} width="280" height={(1.3 / 14) * 180} fill="rgba(249, 115, 22, 0.18)" />
          )}

          {/* Axes */}
          <line x1="45" y1="20" x2="45" y2="210" stroke="#78716C" strokeWidth="1.2" />
          <line x1="45" y1="210" x2="330" y2="210" stroke="#78716C" strokeWidth="1.2" />
          {/* Equivalence vertical line at 25 mL */}
          <line x1="185" y1="20" x2="185" y2="210" stroke="#047857" strokeDasharray="3 3" strokeWidth="1" />
          <text x="190" y="34" className="fill-[#047857] text-[9px] font-mono">
            Equivalence (25.0 mL, pH 7.0)
          </text>

          {/* Curve */}
          <polyline fill="none" stroke="#1D4ED8" strokeWidth="2.2" points={points.join(' ')} />

          {/* Current Point */}
          <circle cx={curX} cy={curY} r="5.5" fill="#C2410C" stroke="#FFFFFF" strokeWidth="1.5" />

          <text x="14" y="120" className="fill-stone-500 text-[10px] font-mono">
            pH
          </text>
          <text x="135" y="232" className="fill-stone-500 text-[10px] font-mono">
            Volume of 0.1 M NaOH Added (mL)
          </text>
        </svg>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span>Titrant Volume Added: {volumeNaOH.toFixed(1)} mL</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVolumeNaOH((v) => Math.max(0, +(v - 0.5).toFixed(1)))}
                className="px-2 py-0.5 border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800"
              >
                −0.5 mL
              </button>
              <button
                type="button"
                onClick={() => setVolumeNaOH(25.0)}
                className="px-2 py-0.5 border border-[#047857] text-[#047857] font-semibold"
              >
                Equivalence (25.0 mL)
              </button>
              <button
                type="button"
                onClick={() => setVolumeNaOH((v) => Math.min(50, +(v + 0.5).toFixed(1)))}
                className="px-2 py-0.5 border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800"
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
            value={volumeNaOH}
            onChange={(e) => setVolumeNaOH(parseFloat(e.target.value))}
            className="w-full accent-[#1D4ED8]"
          />
        </div>
      </div>

      {/* Right: Erlenmeyer Flask Colorimeter & Indicator Selector */}
      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            COLORIMETRIC INDICATOR VESSEL
          </span>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setIndicator('phenolphthalein')}
              className={`px-3 py-1.5 text-xs font-medium ${
                indicator === 'phenolphthalein'
                  ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                  : 'border border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              Phenolphthalein (pH 8.2–10.0)
            </button>
            <button
              type="button"
              onClick={() => setIndicator('methyl-orange')}
              className={`px-3 py-1.5 text-xs font-medium ${
                indicator === 'methyl-orange'
                  ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                  : 'border border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              Methyl Orange (pH 3.1–4.4)
            </button>
          </div>

          <div className="my-5 flex items-center justify-center">
            <svg viewBox="0 0 180 180" className="w-40 h-40">
              {/* Burette drop */}
              <rect x="85" y="6" width="10" height="28" fill="none" stroke="#78716C" strokeWidth="1.5" />
              <circle cx="90" cy="44" r="3.5" fill="#3B82F6" />
              {/* Conical Flask outline */}
              <path
                d="M74 55 L74 82 L38 152 Q34 162 45 162 L135 162 Q146 162 142 152 L106 82 L106 55"
                fill="none"
                stroke="#44403C"
                strokeWidth="2.2"
              />
              {/* Liquid inside flask */}
              <path
                d="M54 122 L39 152 Q36 160 45 160 L135 160 Q144 160 141 152 L126 122 Z"
                fill={getFlaskColor()}
                stroke="none"
              />
            </svg>
          </div>
        </div>

        <div className="border-t border-[#E7E4DF] dark:border-[#2E323B] pt-3 text-xs space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-stone-500">Observed Hue:</span>
            <span className="font-semibold">
              {indicator === 'phenolphthalein'
                ? currentPH < 8.2
                  ? 'Colorless (Benzenoid form)'
                  : 'Magenta Pink (Quinonoid dianion)'
                : currentPH < 3.1
                ? 'Crimson Red (Acidic azo form)'
                : currentPH < 4.4
                ? 'Orange Transition'
                : 'Golden Yellow (Alkaline form)'}
            </span>
          </div>
          <div className="text-stone-500">
            <MathTex tex="\text{HIn}(aq) \rightleftharpoons \text{H}^+(aq) + \text{In}^-(aq)" />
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

const ELECTRODES: ElectrodeOption[] = [
  { id: 'Mg', label: 'Mg²⁺ / Mg', ionLatex: '\\text{Mg}^{2+}', e0: -2.36, n: 2 },
  { id: 'Zn', label: 'Zn²⁺ / Zn', ionLatex: '\\text{Zn}^{2+}', e0: -0.76, n: 2 },
  { id: 'Fe', label: 'Fe²⁺ / Fe', ionLatex: '\\text{Fe}^{2+}', e0: -0.44, n: 2 },
  { id: 'Cu', label: 'Cu²⁺ / Cu', ionLatex: '\\text{Cu}^{2+}', e0: +0.34, n: 2 },
  { id: 'Ag', label: 'Ag⁺ / Ag (2e⁻ basis)', ionLatex: '\\text{Ag}^+', e0: +0.8, n: 2 },
];

export const GalvanicCellSimulator: React.FC = () => {
  const [anodeId, setAnodeId] = useState<string>('Zn');
  const [cathodeId, setCathodeId] = useState<string>('Cu');
  const [concAnode, setConcAnode] = useState<number>(0.1);
  const [concCathode, setConcCathode] = useState<number>(1.0);

  const anode = ELECTRODES.find((e) => e.id === anodeId) || ELECTRODES[1];
  const cathode = ELECTRODES.find((e) => e.id === cathodeId) || ELECTRODES[3];

  const e0Cell = cathode.e0 - anode.e0;
  const qRatio = concAnode / Math.max(0.001, concCathode);
  const eCell = e0Cell - (0.0591 / 2) * Math.log10(qRatio);
  const deltaG = -2 * 96485 * eCell / 1000; // kJ/mol

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            ELECTROCHEMICAL CELL SCHEMATIC &amp; SALT BRIDGE
          </span>
          <span className="font-mono text-xs font-semibold text-[#047857] dark:text-emerald-400">
            <MathTex tex="E_{\text{cell}}" /> = {eCell >= 0 ? '+' : ''}
            {eCell.toFixed(3)} V
          </span>
        </div>

        <svg viewBox="0 0 420 230" className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
          {/* Voltmeter */}
          <circle cx="210" cy="34" r="22" className="fill-[#FBF9F6] dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
          <text x="210" y="38" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
            {eCell.toFixed(2)}V
          </text>
          {/* External Wire */}
          <polyline points="105,80 105,34 188,34" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
          <polyline points="232,34 315,34 315,80" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
          <text x="142" y="25" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-semibold">
            e⁻ flow →
          </text>

          {/* Left Beaker (Anode) */}
          <rect x="55" y="105" width="105" height="95" fill="rgba(148, 163, 184, 0.18)" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.8" />
          <rect x="92" y="75" width="24" height="100" fill="#78716C" className="stroke-stone-800 dark:stroke-stone-300" strokeWidth="1.5" />
          <text x="104" y="192" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10px]">
            Anode ({anode.id}) Oxidation
          </text>

          {/* Right Beaker (Cathode) */}
          <rect x="260" y="105" width="105" height="95" fill="rgba(29, 78, 216, 0.16)" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.8" />
          <rect x="304" y="75" width="24" height="100" fill="#C2410C" className="stroke-stone-800 dark:stroke-stone-300" strokeWidth="1.5" />
          <text x="312" y="192" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10px]">
            Cathode ({cathode.id}) Reduction
          </text>

          {/* inverted U-Tube Salt Bridge */}
          <path
            d="M142 155 L142 82 Q142 68 158 68 L262 68 Q278 68 278 82 L278 155"
            fill="none"
            stroke="#047857"
            strokeWidth="12"
            strokeOpacity="0.28"
          />
          <path
            d="M142 155 L142 82 Q142 68 158 68 L262 68 Q278 68 278 82 L278 155"
            fill="none"
            stroke="#047857"
            strokeWidth="1.5"
          />
          <text x="210" y="62" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
            ← NO₃⁻ · KNO₃ Salt Bridge · K⁺ →
          </text>
        </svg>

        <div className="mt-4 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono flex flex-wrap items-center justify-between gap-2">
          <span className="text-stone-500 dark:text-stone-400">IUPAC Cell Representation:</span>
          <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            {anode.id}(s) | {anode.id}²⁺({concAnode} M) || {cathode.id}²⁺({concCathode} M) | {cathode.id}(s)
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            NERNST EQUATION PARAMETERS (298 K)
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-stone-500 dark:text-stone-400 mb-1">Anode (Left)</label>
              <select
                value={anodeId}
                onChange={(e) => setAnodeId(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FBF9F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E7E4DF] dark:border-[#2E323B]"
              >
                {ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.label} ({el.e0}V)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-stone-500 dark:text-stone-400 mb-1">Cathode (Right)</label>
              <select
                value={cathodeId}
                onChange={(e) => setCathodeId(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FBF9F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E7E4DF] dark:border-[#2E323B]"
              >
                {ELECTRODES.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.label} ({el.e0}V)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-mono text-stone-700 dark:text-stone-300 mb-1">
              <span>[Anode Ion] Molarity:</span>
              <span className="tabular-nums">{concAnode.toFixed(2)} M</span>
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
              <span>[Cathode Ion] Molarity:</span>
              <span className="tabular-nums">{concCathode.toFixed(2)} M</span>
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
                Standard EMF (<MathTex tex="E^\circ_{\text{cell}}" />)
              </dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">{e0Cell.toFixed(3)} V</dd>
            </div>
            <div className="py-2 flex justify-between items-center">
              <dt className="text-stone-500 dark:text-stone-400">
                Reaction Quotient (<MathTex tex="Q" />)
              </dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">{qRatio.toFixed(3)}</dd>
            </div>
            <div className="py-2 flex justify-between items-center">
              <dt className="text-stone-500 dark:text-stone-400">
                Gibbs Energy (<MathTex tex="\Delta_r G" />)
              </dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">{deltaG.toFixed(1)} kJ mol⁻¹</dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 text-xs text-stone-600 dark:text-stone-400 overflow-x-auto">
          <MathTex tex="E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{0.059}{n}\log\dfrac{[\text{Anode}^{n+}]}{[\text{Cathode}^{n+}]}" />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. CHEMICAL KINETICS & ARRHENIUS ENERGY BARRIER
// ============================================================================
export const KineticsArrheniusLab: React.FC = () => {
  const [activationEa, setActivationEa] = useState<number>(65); // kJ/mol
  const [tempK, setTempK] = useState<number>(310); // K
  const [catalystActive, setCatalystActive] = useState<boolean>(false);

  const effectiveEa = catalystActive ? Math.max(25, activationEa - 22) : activationEa;
  // Scaled rate constant k for clear visual decay curve
  const rateK = 1.8e4 * Math.exp(-effectiveEa / (0.008314 * tempK * 12));
  const halfLife = 0.693 / Math.max(0.01, rateK);

  // Concentration decay points [R](t) = [R]0 * e^(-kt)
  const decayPoints: string[] = [];
  for (let t = 0; t <= 10; t += 0.25) {
    const conc = 1.0 * Math.exp(-rateK * t * 0.4);
    const x = 40 + (t / 10) * 140;
    const y = 175 - conc * 135;
    decayPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const peakUncatY = 170 - (activationEa / 100) * 130;
  const peakCatY = 170 - (effectiveEa / 100) * 130;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
          REACTION COORDINATE PROFILE &amp; FIRST-ORDER DECAY [R] vs. t
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Potential Energy Barrier */}
          <svg
            viewBox="0 0 210 200"
            className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
            role="img"
            aria-label="Interactive reaction coordinate potential energy barrier showing uncatalysed and catalysed activation energy"
          >
            <line x1="30" y1="20" x2="30" y2="180" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
            <line x1="30" y1="180" x2="195" y2="180" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
            {/* Uncatalyzed Curve */}
            <path
              d={`M 35 135 L 65 135 Q 110 ${peakUncatY} 150 155 L 185 155`}
              fill="none"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeDasharray={catalystActive ? '4 3' : 'none'}
              strokeWidth="2"
            />
            {/* Catalyzed Curve */}
            {catalystActive && (
              <path
                d={`M 35 135 L 65 135 Q 110 ${peakCatY} 150 155 L 185 155`}
                fill="none"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="2.4"
              />
            )}
            <text x="38" y="128" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">
              Reactants
            </text>
            <text x="145" y="170" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">
              Products
            </text>
            <text x="58" y="28" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-semibold">
              E<tspan dy="2" fontSize="7.5">a</tspan><tspan dy="-2"> = {effectiveEa} kJ mol</tspan><tspan dy="-3" fontSize="7">−1</tspan>
            </text>
          </svg>

          {/* [R] vs Time First Order */}
          <svg
            viewBox="0 0 210 200"
            className="w-full h-auto bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]"
            role="img"
            aria-label="Interactive first-order concentration exponential decay curve"
          >
            <line x1="40" y1="20" x2="40" y2="175" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
            <line x1="40" y1="175" x2="190" y2="175" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
            <polyline fill="none" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.2" points={decayPoints.join(' ')} />
            <text x="55" y="32" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-semibold">
              [R]<tspan dy="2" fontSize="7.5">t</tspan><tspan dy="-2"> = [R]</tspan><tspan dy="2" fontSize="7.5">0</tspan><tspan dy="-2"> e</tspan><tspan dy="-3" fontSize="7.5">−kt</tspan>
            </text>
            <text x="75" y="192" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              Time (t) →
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            ARRHENIUS PARAMETERS
          </span>

          <div>
            <label className="flex justify-between items-center text-xs font-mono mb-1 text-stone-700 dark:text-stone-300">
              <span>
                Uncatalysed Activation Energy (<MathTex tex="E_a" />):
              </span>
              <span className="font-semibold">{activationEa} kJ mol⁻¹</span>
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
              <span className="font-semibold">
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
            className={`w-full py-2 px-3 text-xs font-mono border transition-colors cursor-pointer ${
              catalystActive
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-800 dark:text-stone-200 hover:border-[#047857]/60'
            }`}
          >
            {catalystActive ? (
              'Positive Catalyst Active (−22 kJ mol⁻¹ alternate pathway)'
            ) : (
              <>
                Introduce Positive Catalyst (Lower <MathTex tex="E_a" />)
              </>
            )}
          </button>

          <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500 dark:text-stone-400">Rate Constant (k)</dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">{rateK.toFixed(3)} s⁻¹</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500 dark:text-stone-400">First-Order Half-Life (t₁/₂)</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">{halfLife.toFixed(2)} s</dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 text-xs text-stone-500 dark:text-stone-400 overflow-x-auto">
          <MathTex tex="\log\dfrac{k_2}{k_1} = \dfrac{E_a}{2.303R}\left[\dfrac{T_2 - T_1}{T_1 T_2}\right]" />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. LE CHATELIER'S EQUILIBRIUM BALANCE
// ============================================================================
export const LeChatelierLab: React.FC = () => {
  const [n2Conc, setN2Conc] = useState<number>(1.0);
  const [h2Conc, setH2Conc] = useState<number>(1.0);
  const [nh3Conc, setNh3Conc] = useState<number>(1.0);
  const [tempC, setTempC] = useState<number>(450);
  const [pressureFactor, setPressureFactor] = useState<number>(1.0);

  // Haber process: N2 + 3H2 <=> 2NH3 (4 mol gas -> 2 mol gas; Exothermic)
  // Increasing pressure by factor P scales every concentration by P, so Qc scales by P^(2-4) = 1/P^2
  const kc = +(1.0 * Math.exp((450 - tempC) * 0.012)).toFixed(2);
  const effN2 = n2Conc * pressureFactor;
  const effH2 = h2Conc * pressureFactor;
  const effNh3 = nh3Conc * pressureFactor;
  const qc = +((effNh3 * effNh3) / Math.max(0.01, effN2 * Math.pow(effH2, 3))).toFixed(2);

  const shiftDirection =
    Math.abs(qc - kc) < 0.08
      ? 'At Dynamic Equilibrium (Q_c ≈ K_c)'
      : qc < kc
      ? 'Net Forward Shift → (Synthesizing NH₃)'
      : 'Net Reverse Shift ← (Decomposing to N₂ + 3H₂)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            HABER-BOSCH REACTION QUOTIENT BALANCE
          </span>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            {shiftDirection}
          </span>
        </div>

        {/* Visual Fulcrum Balance SVG */}
        <svg viewBox="0 0 360 190" className="w-full h-auto my-4">
          {/* Fulcrum triangle */}
          <polygon points="180,120 155,165 205,165" fill="#44403C" />
          {/* Balance beam tilted by log(Qc/Kc) */}
          <g
            transform={`rotate(${Math.max(-18, Math.min(18, Math.log10(qc / kc) * 14))} 180 120)`}
          >
            <line x1="65" y1="120" x2="295" y2="120" stroke="#1A1918" strokeWidth="4" />
            <rect x="65" y="78" width="76" height="38" fill="#1D4ED8" />
            <text x="103" y="101" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              Q<tspan dy="2" fontSize="8">c</tspan><tspan dy="-2"> = {qc}</tspan>
            </text>
            <rect x="219" y="78" width="76" height="38" fill="#047857" />
            <text x="257" y="101" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              K<tspan dy="2" fontSize="8">c</tspan><tspan dy="-2"> = {kc}</tspan>
            </text>
          </g>
        </svg>

        <div className="border-t border-[#E7E4DF] dark:border-[#2E323B] pt-3 text-xs font-mono text-stone-600 dark:text-stone-300">
          <MathTex tex="Q_c = \frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}, \quad \Delta n_g = -2, \quad \Delta H^\circ = -92.4\;\text{kJ mol}^{-1}" />
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 space-y-3.5">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
          APPLY T, P &amp; CONCENTRATION STRESS
        </div>

        <div>
          <label className="flex justify-between text-xs font-mono mb-1">
            <span>Reactor Pressure (Δn_g = −2):</span>
            <span className="font-semibold text-[#047857] dark:text-emerald-400">
              {pressureFactor.toFixed(1)}× P₀
            </span>
          </label>
          <input
            type="range"
            min={0.5}
            max={2.5}
            step={0.1}
            value={pressureFactor}
            onChange={(e) => setPressureFactor(parseFloat(e.target.value))}
            className="w-full accent-[#047857]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-mono mb-1">
            <span>Reactor Temperature (Exothermic):</span>
            <span className="font-semibold text-[#C2410C]">{tempC} °C</span>
          </label>
          <input
            type="range"
            min={350}
            max={550}
            step={10}
            value={tempC}
            onChange={(e) => setTempC(parseInt(e.target.value, 10))}
            className="w-full accent-[#C2410C]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-mono mb-1">
            <span>[N₂] Reactant Concentration:</span>
            <span>{n2Conc.toFixed(2)} M</span>
          </label>
          <input
            type="range"
            min={0.3}
            max={2.5}
            step={0.1}
            value={n2Conc}
            onChange={(e) => setN2Conc(parseFloat(e.target.value))}
            className="w-full accent-[#1D4ED8]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-mono mb-1">
            <span>[H₂] Reactant Concentration:</span>
            <span>{h2Conc.toFixed(2)} M</span>
          </label>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={h2Conc}
            onChange={(e) => setH2Conc(parseFloat(e.target.value))}
            className="w-full accent-[#1D4ED8]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-mono mb-1">
            <span>[NH₃] Product Concentration:</span>
            <span>{nh3Conc.toFixed(2)} M</span>
          </label>
          <input
            type="range"
            min={0.3}
            max={2.5}
            step={0.1}
            value={nh3Conc}
            onChange={(e) => setNh3Conc(parseFloat(e.target.value))}
            className="w-full accent-[#1D4ED8]"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setN2Conc(1.0);
            setH2Conc(1.0);
            setNh3Conc(1.0);
            setTempC(450);
            setPressureFactor(1.0);
          }}
          className="w-full py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          Restore Standard Equilibrium (Q_c = K_c = 1.00)
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 7. CRYSTAL FIELD SPLITTING (Δo vs Δt) EXPLORER
// ============================================================================
export const CrystalFieldExplorer: React.FC = () => {
  const [dCount, setDCount] = useState<number>(6); // d4 to d7 show spin crossover
  const [ligandStrength, setLigandStrength] = useState<'weak' | 'strong'>('strong');

  // Octahedral filling of t2g (3 orbitals) and eg (2 orbitals)
  const computeOctahedralFilling = (n: number, field: 'weak' | 'strong') => {
    const t2g: { up: boolean; down: boolean }[] = [
      { up: false, down: false },
      { up: false, down: false },
      { up: false, down: false },
    ];
    const eg: { up: boolean; down: boolean }[] = [
      { up: false, down: false },
      { up: false, down: false },
    ];

    if (field === 'strong') {
      // Low spin: Δo > P, fill t2g completely up to 6 before eg
      const inT2g = Math.min(n, 6);
      for (let i = 0; i < Math.min(inT2g, 3); i++) t2g[i].up = true;
      for (let i = 3; i < inT2g; i++) t2g[i - 3].down = true;
      const inEg = Math.max(0, n - 6);
      for (let i = 0; i < Math.min(inEg, 2); i++) eg[i].up = true;
      for (let i = 2; i < inEg; i++) eg[i - 2].down = true;
    } else {
      // High spin: Δo < P, single-fill all 5 first
      for (let i = 0; i < Math.min(n, 3); i++) t2g[i].up = true;
      for (let i = 3; i < Math.min(n, 5); i++) eg[i - 3].up = true;
      for (let i = 5; i < Math.min(n, 8); i++) t2g[i - 5].down = true;
      for (let i = 8; i < n; i++) eg[i - 8].down = true;
    }

    let unpaired = 0;
    let t2gTotal = 0;
    let egTotal = 0;
    t2g.forEach((b) => {
      if (b.up && !b.down) unpaired++;
      if (b.up) t2gTotal++;
      if (b.down) t2gTotal++;
    });
    eg.forEach((b) => {
      if (b.up && !b.down) unpaired++;
      if (b.up) egTotal++;
      if (b.down) egTotal++;
    });

    const cfse = (-0.4 * t2gTotal + 0.6 * egTotal).toFixed(1);
    const mu = Math.sqrt(unpaired * (unpaired + 2)).toFixed(2);
    return { t2g, eg, unpaired, t2gTotal, egTotal, cfse, mu };
  };

  const state = computeOctahedralFilling(dCount, ligandStrength);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            OCTAHEDRAL CRYSTAL FIELD SPLITTING (Δₒ)
          </span>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            t₂g^{state.t2gTotal} e_g^{state.egTotal} · {ligandStrength === 'strong' ? 'Low Spin (Δₒ > P)' : 'High Spin (Δₒ < P)'}
          </span>
        </div>

        <div className="my-6 flex flex-col items-center gap-6">
          {/* Upper eg level */}
          <div className="w-full flex items-center justify-between px-4">
            <span className="text-xs font-mono text-[#C2410C] font-semibold">
              e_g (d_x²-y², d_z²) · +0.6 Δₒ
            </span>
            <div className="flex gap-2">
              {state.eg.map((b, i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-white dark:bg-[#121316] border-2 border-[#C2410C] flex items-center justify-center font-mono text-sm font-bold text-[#C2410C]"
                >
                  {b.up && b.down ? '⇅' : b.up ? '↑' : ''}
                </div>
              ))}
            </div>
          </div>

          {/* Barycenter dashed line */}
          <div className="w-full border-t border-dashed border-stone-400 relative">
            <span className="absolute right-2 -top-2.5 bg-[#F4F1EA] dark:bg-[#17191E] px-2 text-[10px] font-mono text-stone-500">
              Barycenter (Average Energy)
            </span>
          </div>

          {/* Lower t2g level */}
          <div className="w-full flex items-center justify-between px-4">
            <span className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              t₂g (d_xy, d_yz, d_zx) · −0.4 Δₒ
            </span>
            <div className="flex gap-2">
              {state.t2g.map((b, i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-white dark:bg-[#121316] border-2 border-[#1D4ED8] flex items-center justify-center font-mono text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA]"
                >
                  {b.up && b.down ? '⇅' : b.up ? '↑' : ''}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#E7E4DF] dark:border-[#2E323B] pt-3 text-xs font-mono text-stone-500">
          Spectrochemical Series: I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; CN⁻ &lt; CO
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            LIGAND FIELD & MAGNETIC MOMENT
          </span>

          <div>
            <label className="flex justify-between text-xs font-mono mb-1">
              <span>Metal d-Electron Configuration:</span>
              <span className="font-semibold">d^{dCount}</span>
            </label>
            <input
              type="range"
              min={1}
              max={9}
              value={dCount}
              onChange={(e) => setDCount(parseInt(e.target.value, 10))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLigandStrength('weak')}
              className={`py-2 px-2.5 text-xs font-mono border ${
                ligandStrength === 'weak'
                  ? 'bg-[#C2410C] text-white border-[#C2410C]'
                  : 'border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              Weak-Field (F⁻, H₂O)
            </button>
            <button
              type="button"
              onClick={() => setLigandStrength('strong')}
              className={`py-2 px-2.5 text-xs font-mono border ${
                ligandStrength === 'strong'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              Strong-Field (CN⁻, CO)
            </button>
          </div>

          <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Unpaired Electrons (n)</dt>
              <dd className="tabular-nums font-semibold">{state.unpaired}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Spin-Only Moment (μ_s)</dt>
              <dd className="tabular-nums font-semibold text-[#047857] dark:text-emerald-400">
                {state.mu} BM
              </dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">CFSE Stabilization</dt>
              <dd className="tabular-nums">{state.cfse} Δₒ</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="text-stone-500">Magnetic Behavior</dt>
              <dd>{state.unpaired === 0 ? 'Diamagnetic (Repelled)' : 'Paramagnetic (Attracted)'}</dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 text-xs text-stone-500">
          <MathTex tex="\Delta_t = \frac{4}{9}\Delta_o \quad\text{(Tetrahedral complexes are always High-Spin)}" />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. SN1 vs SN2 MECHANISM STEP-THROUGH
// ============================================================================
export const Sn1Sn2MechanismStudio: React.FC = () => {
  const [pathway, setPathway] = useState<'SN2' | 'SN1'>('SN2');
  const [stepIndex, setStepIndex] = useState<number>(1); // 0: Reactants, 1: TS/Intermediate, 2: Product

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            STEREOCHEMICAL REACTION TRAJECTORY
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setPathway('SN2')}
              className={`px-3 py-1 text-xs font-mono ${
                pathway === 'SN2'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              S_N2 (Concerted Inversion)
            </button>
            <button
              type="button"
              onClick={() => setPathway('SN1')}
              className={`px-3 py-1 text-xs font-mono ${
                pathway === 'SN1'
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]'
              }`}
            >
              S_N1 (Carbocation Racemization)
            </button>
          </div>
        </div>

        {/* SVG Reaction Stage */}
        <svg viewBox="0 0 380 205" className="w-full h-auto my-3 bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
          {pathway === 'SN2' ? (
            <g>
              {stepIndex === 0 && (
                <g>
                  <circle cx="70" cy="105" r="18" fill="#047857" />
                  <text x="70" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    HO⁻
                  </text>
                  <path d="M95 105 L145 105" stroke="#047857" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="190" cy="105" r="22" fill="#1E293B" />
                  <text x="190" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    C
                  </text>
                  <line x1="212" y1="105" x2="265" y2="105" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="280" cy="105" r="18" fill="#C2410C" />
                  <text x="280" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    Br
                  </text>
                  <text x="190" y="178" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
                    Stage 1: Backside nucleophilic approach opposite to C–Br bond
                  </text>
                </g>
              )}
              {stepIndex === 1 && (
                <g>
                  <text x="190" y="34" textAnchor="middle" className="fill-[#1D4ED8] font-mono text-xs font-bold">
                    ‡ Pentacoordinate Transition State (sp² Planar)
                  </text>
                  <circle cx="100" cy="105" r="17" fill="#047857" />
                  <text x="100" y="109" textAnchor="middle" className="fill-white font-mono text-xs">
                    δ⁻HO
                  </text>
                  <line x1="120" y1="105" x2="168" y2="105" stroke="#047857" strokeDasharray="4 3" strokeWidth="2.5" />
                  <circle cx="190" cy="105" r="22" fill="#1D4ED8" />
                  <text x="190" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    C
                  </text>
                  <line x1="190" y1="52" x2="190" y2="158" stroke="#64748B" strokeWidth="2.5" />
                  <line x1="212" y1="105" x2="260" y2="105" stroke="#C2410C" strokeDasharray="4 3" strokeWidth="2.5" />
                  <circle cx="280" cy="105" r="17" fill="#C2410C" />
                  <text x="280" y="109" textAnchor="middle" className="fill-white font-mono text-xs">
                    Brδ⁻
                  </text>
                  <text x="190" y="182" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
                    Stage 2: Simultaneous C–OH bond making & C–Br bond breaking
                  </text>
                </g>
              )}
              {stepIndex === 2 && (
                <g>
                  <circle cx="105" cy="105" r="18" fill="#047857" />
                  <text x="105" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    HO
                  </text>
                  <line x1="123" y1="105" x2="168" y2="105" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="190" cy="105" r="22" fill="#1E293B" />
                  <text x="190" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    C
                  </text>
                  {/* Inverted umbrella bonds */}
                  <line x1="208" y1="92" x2="245" y2="62" stroke="#1E293B" strokeWidth="2.5" />
                  <line x1="208" y1="118" x2="245" y2="148" stroke="#1E293B" strokeWidth="2.5" />
                  <circle cx="315" cy="105" r="17" fill="#C2410C" />
                  <text x="315" y="109" textAnchor="middle" className="fill-white font-mono text-xs">
                    Br⁻
                  </text>
                  <text x="190" y="182" textAnchor="middle" className="fill-[#047857] font-mono text-[10px] font-bold">
                    Stage 3: 100% Walden Inversion of Configuration (Umbrella flip)
                  </text>
                </g>
              )}
            </g>
          ) : (
            <g>
              {stepIndex === 0 && (
                <g>
                  <circle cx="160" cy="105" r="24" fill="#1E293B" />
                  <text x="160" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    3° R₃C
                  </text>
                  <line x1="184" y1="105" x2="240" y2="105" stroke="#C2410C" strokeDasharray="4 3" strokeWidth="2.5" />
                  <circle cx="260" cy="105" r="18" fill="#C2410C" />
                  <text x="260" y="109" textAnchor="middle" className="fill-white font-mono text-xs">
                    Brδ⁻
                  </text>
                  <text x="190" y="182" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
                    Step 1 (Slow RDS): Heterolytic C–X cleavage in polar protic solvent
                  </text>
                </g>
              )}
              {stepIndex === 1 && (
                <g>
                  <ellipse cx="190" cy="105" rx="18" ry="56" fill="rgba(29, 78, 216, 0.22)" stroke="#1D4ED8" strokeWidth="1.8" />
                  <circle cx="190" cy="105" r="22" fill="#C2410C" />
                  <text x="190" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                    C⁺ (sp²)
                  </text>
                  <text x="90" y="108" className="fill-[#047857] font-mono text-xs font-bold">
                    HO⁻ (50% Front) →
                  </text>
                  <text x="235" y="108" className="fill-[#047857] font-mono text-xs font-bold">
                    ← (50% Back) HO⁻
                  </text>
                  <text x="190" y="184" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
                    Planar sp² Carbocation Intermediate: Vulnerable from both faces
                  </text>
                </g>
              )}
              {stepIndex === 2 && (
                <g>
                  <rect x="45" y="65" width="125" height="75" fill="rgba(29, 78, 216, 0.1)" stroke="#1D4ED8" />
                  <text x="107" y="98" textAnchor="middle" className="fill-[#1D4ED8] font-mono text-xs font-bold">
                    50% d-Enantiomer
                  </text>
                  <text x="107" y="118" textAnchor="middle" className="fill-stone-500 font-mono text-[10px]">
                    (Retention)
                  </text>
                  <rect x="210" y="65" width="125" height="75" fill="rgba(194, 65, 12, 0.1)" stroke="#C2410C" />
                  <text x="272" y="98" textAnchor="middle" className="fill-[#C2410C] font-mono text-xs font-bold">
                    50% l-Enantiomer
                  </text>
                  <text x="272" y="118" textAnchor="middle" className="fill-stone-500 font-mono text-[10px]">
                    (Inversion)
                  </text>
                  <text x="190" y="182" textAnchor="middle" className="fill-[#047857] font-mono text-[10px] font-bold">
                    Result: (±) Racemic Mixture (Optically Inactive, Zero Net Rotation)
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        <div className="flex items-center justify-between pt-2">
          {['1. Initial Approach', '2. Transition / Intermediate', '3. Stereochemical Product'].map(
            (label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`px-3 py-1.5 text-xs font-mono transition-colors ${
                  stepIndex === idx
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E7E4DF] dark:border-[#2E323B]'
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
            MECHANISTIC COMPARISON DOSSIER
          </span>
          <h4 className="text-xl font-display font-semibold mt-1">
            {pathway === 'SN2'
              ? 'Bimolecular Nucleophilic Substitution (SN2)'
              : 'Unimolecular Nucleophilic Substitution (SN1)'}
          </h4>

          <dl className="mt-4 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2.5 flex justify-between">
              <dt className="text-stone-500">Kinetic Rate Law</dt>
              <dd>
                <MathTex
                  tex={
                    pathway === 'SN2'
                      ? '\\text{Rate} = k[\\text{RX}][\\text{Nu}^-]'
                      : '\\text{Rate} = k[\\text{RX}]'
                  }
                />
              </dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-stone-500">Molecularity & Order</dt>
              <dd>{pathway === 'SN2' ? 'Bimolecular · Order 2' : 'Unimolecular · Order 1'}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-stone-500">Alkyl Halide Reactivity</dt>
              <dd>{pathway === 'SN2' ? 'CH₃X > 1° > 2° >> 3°' : '3° > 2° > 1° > CH₃X'}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-stone-500">Stereochemical Outcome</dt>
              <dd className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {pathway === 'SN2' ? '100% Walden Inversion' : '(±) Racemization'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 text-xs text-stone-500 leading-relaxed">
          {pathway === 'SN2'
            ? 'Steric hindrance around tertiary carbon blocks backside nucleophilic attack; thus 3° halides do not undergo SN2.'
            : 'Allylic and benzylic halides show rapid SN1 reactivity due to resonance stabilization of the carbocation intermediate.'}
        </div>
      </div>
    </div>
  );
};
