import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { MathTex } from '../MathTex';

interface ElementAtomInfo {
  z: number;
  symbol: string;
  name: string;
  neutrons: number;
  shells: number[];
}

const FIRST_20_ELEMENTS: ElementAtomInfo[] = [
  { z: 1, symbol: 'H', name: 'Hydrogen', neutrons: 0, shells: [1] },
  { z: 2, symbol: 'He', name: 'Helium', neutrons: 2, shells: [2] },
  { z: 3, symbol: 'Li', name: 'Lithium', neutrons: 4, shells: [2, 1] },
  { z: 4, symbol: 'Be', name: 'Beryllium', neutrons: 5, shells: [2, 2] },
  { z: 5, symbol: 'B', name: 'Boron', neutrons: 6, shells: [2, 3] },
  { z: 6, symbol: 'C', name: 'Carbon', neutrons: 6, shells: [2, 4] },
  { z: 7, symbol: 'N', name: 'Nitrogen', neutrons: 7, shells: [2, 5] },
  { z: 8, symbol: 'O', name: 'Oxygen', neutrons: 8, shells: [2, 6] },
  { z: 9, symbol: 'F', name: 'Fluorine', neutrons: 10, shells: [2, 7] },
  { z: 10, symbol: 'Ne', name: 'Neon', neutrons: 10, shells: [2, 8] },
  { z: 11, symbol: 'Na', name: 'Sodium', neutrons: 12, shells: [2, 8, 1] },
  { z: 12, symbol: 'Mg', name: 'Magnesium', neutrons: 12, shells: [2, 8, 2] },
  { z: 13, symbol: 'Al', name: 'Aluminium', neutrons: 14, shells: [2, 8, 3] },
  { z: 14, symbol: 'Si', name: 'Silicon', neutrons: 14, shells: [2, 8, 4] },
  { z: 15, symbol: 'P', name: 'Phosphorus', neutrons: 16, shells: [2, 8, 5] },
  { z: 16, symbol: 'S', name: 'Sulphur', neutrons: 16, shells: [2, 8, 6] },
  { z: 17, symbol: 'Cl', name: 'Chlorine', neutrons: 18, shells: [2, 8, 7] },
  { z: 18, symbol: 'Ar', name: 'Argon', neutrons: 22, shells: [2, 8, 8] },
  { z: 19, symbol: 'K', name: 'Potassium', neutrons: 20, shells: [2, 8, 8, 1] },
  { z: 20, symbol: 'Ca', name: 'Calcium', neutrons: 20, shells: [2, 8, 8, 2] },
];

const SHELL_NAMES = ['K', 'L', 'M', 'N'];
const SHELL_RADII = [38, 62, 86, 110];

export const BohrShellSliderWidget: React.FC = () => {
  const [atomicNumber, setAtomicNumber] = useState<number>(17); // Default Chlorine (2,8,7) — great valency demonstration
  const [showElementsTable, setShowElementsTable] = useState<boolean>(false);

  const el = FIRST_20_ELEMENTS[atomicNumber - 1];
  const valenceElectrons = el.shells[el.shells.length - 1];
  const isHelium = el.z === 2;
  const valency = isHelium
    ? 0
    : valenceElectrons <= 4
      ? valenceElectrons
      : 8 - valenceElectrons;

  const valencyFormulaLatex = isHelium
    ? '\\text{K-shell complete duplet } (v = 2) \\implies \\text{Valency} = 0'
    : valenceElectrons <= 4
      ? `v = ${valenceElectrons} \\le 4 \\implies \\text{Valency} = v = ${valency}`
      : `v = ${valenceElectrons} > 4 \\implies \\text{Valency} = 8 - ${valenceElectrons} = ${valency}`;

  const valencyBehavior =
    valency === 0
      ? 'Chemically inert noble gas (stable outermost shell)'
      : valenceElectrons < 4
        ? `Metal tendency: loses ${valency} valence electron${valency > 1 ? 's' : ''} to form a +${valency} cation`
        : valenceElectrons === 4
          ? 'Tetravalent: shares 4 valence electrons to complete its octet'
          : `Non-metal tendency: gains ${valency} electron${valency > 1 ? 's' : ''} to form a −${valency} anion`;

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE INTERACTIVE SPECIMEN · CH. 8 BOHR–BURY EXPLORER
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Bohr Shell &amp; Valency Slider (Z = 1 to 20)
          </h4>
        </div>
        <span className="text-xs font-mono tabular-nums text-[#C2410C] dark:text-amber-400 font-semibold">
          Z = {el.z} · {el.name} ({el.symbol})
        </span>
      </div>

      {/* Slider Control Deck */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="bohr-z-slider"
            className="text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300"
          >
            Atomic Number (Z)
          </label>
          <span className="text-xs font-mono tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            {el.z} protons · {el.neutrons} neutrons · {el.z} electrons
          </span>
        </div>
        <input
          id="bohr-z-slider"
          type="range"
          min={1}
          max={20}
          value={atomicNumber}
          onChange={(e) => setAtomicNumber(Number(e.target.value))}
          className="w-full accent-[#1D4ED8] cursor-pointer"
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-stone-500 mr-1">Quick exam elements:</span>
          {[
            { z: 1, label: 'H (1)' },
            { z: 2, label: 'He (2)' },
            { z: 6, label: 'C (6)' },
            { z: 8, label: 'O (8)' },
            { z: 11, label: 'Na (11)' },
            { z: 17, label: 'Cl (17)' },
            { z: 18, label: 'Ar (18)' },
            { z: 20, label: 'Ca (20)' },
          ].map((preset) => (
            <button
              key={preset.z}
              type="button"
              onClick={() => setAtomicNumber(preset.z)}
              className={`px-2 py-1 text-[11px] font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                atomicNumber === preset.z
                  ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox: SVG Bohr Atom (Left) + Config & Valency Derivation (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* SVG Stage */}
        <div className="md:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 260 260"
            className="w-full max-w-[260px] h-auto"
            role="img"
            aria-label={`Bohr shell diagram of ${el.name} with configuration ${el.shells.join(', ')}`}
          >
            {/* Concentric shells */}
            {el.shells.map((count, shellIdx) => {
              const radius = SHELL_RADII[shellIdx];
              const isOutermost = shellIdx === el.shells.length - 1;
              return (
                <g key={shellIdx}>
                  <circle
                    cx="130"
                    cy="130"
                    r={radius}
                    fill="none"
                    stroke={isOutermost ? '#D97706' : '#94A3B8'}
                    strokeWidth={isOutermost ? '1.6' : '1.1'}
                    strokeDasharray={isOutermost ? undefined : '3 3'}
                    opacity={isOutermost ? 0.9 : 0.6}
                  />
                  {/* Shell label on top-right diagonal */}
                  <text
                    x={130 + radius * 0.72}
                    y={130 - radius * 0.72 - 3}
                    className={isOutermost ? 'fill-amber-700 dark:fill-amber-400' : 'fill-stone-400'}
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    {SHELL_NAMES[shellIdx]}
                  </text>

                  {/* Electrons positioned symmetrically */}
                  {Array.from({ length: count }).map((_, eIdx) => {
                    const angle = (eIdx / count) * Math.PI * 2 - Math.PI / 2;
                    const cx = 130 + Math.cos(angle) * radius;
                    const cy = 130 + Math.sin(angle) * radius;
                    return (
                      <circle
                        key={eIdx}
                        cx={cx}
                        cy={cy}
                        r={isOutermost ? 5.2 : 4}
                        fill={isOutermost ? '#D97706' : '#1D4ED8'}
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Nucleus */}
            <circle cx="130" cy="130" r="20" fill="#C2410C" />
            <text
              x="130"
              y="128"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontFamily="Playfair Display, serif"
              fontWeight="700"
            >
              {el.symbol}
            </text>
            <text
              x="130"
              y="141"
              textAnchor="middle"
              fill="#FED7AA"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              +{el.z}p / {el.neutrons}n
            </text>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Nucleus
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Inner e⁻
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" /> Valence e⁻ (Gold)
            </span>
          </div>
        </div>

        {/* Electronic Configuration & Valency Derivation Deck */}
        <div className="md:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between border-b border-[#E7E4DF] dark:border-[#2E323B] pb-2.5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                  Electronic Configuration
                </div>
                <div className="mt-0.5 text-2xl font-mono font-semibold tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                  {el.shells.join(', ')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                  Mass Number (A)
                </div>
                <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                  {el.z + el.neutrons} u
                </div>
              </div>
            </div>

            {/* Shell slots table */}
            <div className="grid grid-cols-4 gap-2 text-center">
              {SHELL_NAMES.map((shellName, idx) => {
                const count = el.shells[idx] ?? 0;
                const isValenceShell = idx === el.shells.length - 1;
                return (
                  <div
                    key={shellName}
                    className={`p-2 border font-mono ${
                      isValenceShell
                        ? 'border-amber-500/60 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                        : 'border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    <div className="text-[10px] uppercase">
                      {shellName} (n={idx + 1})
                    </div>
                    <div className="text-sm font-semibold tabular-nums mt-0.5">{count}</div>
                  </div>
                );
              })}
            </div>

            {/* Valency Rule Box */}
            <div className="p-3.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                <span className="text-stone-500">Valency Rule Applied</span>
                <span className="text-[#047857] dark:text-emerald-400 font-semibold tabular-nums">
                  Valency = {valency}
                </span>
              </div>
              <div className="overflow-x-auto">
                <MathTex tex={valencyFormulaLatex} block />
              </div>
            </div>
          </div>

          <p className="text-xs font-mono text-stone-600 dark:text-stone-300 leading-relaxed pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
            {valencyBehavior}
          </p>
        </div>
      </div>

      {/* Collapsible First 20 Elements Reference Table */}
      <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
        <button
          type="button"
          onClick={() => setShowElementsTable((prev) => !prev)}
          aria-expanded={showElementsTable}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left bg-[#F4F1EA] dark:bg-[#23262E] hover:bg-[#ECE7DD] dark:hover:bg-[#2A2E38] transition-colors cursor-pointer"
        >
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              COMPACT REFERENCE TABLE · FIRST 20 ELEMENTS (Z = 1 TO 20)
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
              Click to {showElementsTable ? 'hide' : 'expand'} protons, neutrons, electrons, K–L–M–N shells &amp; valency (click any row to load on Bohr stage)
            </div>
          </div>
          {showElementsTable ? (
            <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
          )}
        </button>

        {showElementsTable && (
          <div className="overflow-x-auto border-t border-[#E7E4DF] dark:border-[#2E323B]">
            <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
              <thead>
                <tr className="bg-[#FBF9F6] dark:bg-[#121316] border-b border-[#E7E4DF] dark:border-[#2E323B] text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <th className="px-3 py-2">Z</th>
                  <th className="px-3 py-2">Element</th>
                  <th className="px-3 py-2">p⁺</th>
                  <th className="px-3 py-2">n⁰</th>
                  <th className="px-3 py-2">e⁻</th>
                  <th className="px-3 py-2">K</th>
                  <th className="px-3 py-2">L</th>
                  <th className="px-3 py-2">M</th>
                  <th className="px-3 py-2">N</th>
                  <th className="px-3 py-2">Valency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B]">
                {FIRST_20_ELEMENTS.map((item) => {
                  const v = item.shells[item.shells.length - 1];
                  const itemValency = item.z === 2 ? 0 : v <= 4 ? v : 8 - v;
                  const isSelected = item.z === atomicNumber;
                  return (
                    <tr
                      key={item.z}
                      onClick={() => setAtomicNumber(item.z)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#1D4ED8]/10 dark:bg-[#60A5FA]/15 text-[#1A1918] dark:text-[#F5F3EF] font-semibold'
                          : 'hover:bg-[#FBF9F6] dark:hover:bg-[#23262E]/60 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      <td className="px-3 py-2 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">{item.z}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {item.name} ({item.symbol})
                      </td>
                      <td className="px-3 py-2">{item.z}</td>
                      <td className="px-3 py-2">{item.neutrons}</td>
                      <td className="px-3 py-2">{item.z}</td>
                      <td className="px-3 py-2">{item.shells[0] ?? '—'}</td>
                      <td className="px-3 py-2">{item.shells[1] ?? '—'}</td>
                      <td className="px-3 py-2">{item.shells[2] ?? '—'}</td>
                      <td className="px-3 py-2">{item.shells[3] ?? '—'}</td>
                      <td className="px-3 py-2 text-[#047857] dark:text-emerald-400 font-semibold">
                        {itemValency}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
