import React, { useState } from 'react';
import { MathTex } from '../MathTex';

interface AtomContribution {
  symbol: string;
  name: string;
  count: number;
  atomicMass: number;
  colorHex: string;
}

interface MassPreset {
  id: string;
  formulaLabel: string;
  name: string;
  massType: 'Molecular Mass (Covalent)' | 'Formula Unit Mass (Ionic)';
  totalMass: number;
  atoms: AtomContribution[];
  summationLatex: string;
}

const MASS_PRESETS: MassPreset[] = [
  {
    id: 'h2o',
    formulaLabel: 'H₂O',
    name: 'Water',
    massType: 'Molecular Mass (Covalent)',
    totalMass: 18,
    atoms: [
      { symbol: 'H', name: 'Hydrogen', count: 2, atomicMass: 1, colorHex: '#C2410C' },
      { symbol: 'O', name: 'Oxygen', count: 1, atomicMass: 16, colorHex: '#1D4ED8' },
    ],
    summationLatex: 'M(\\text{H}_2\\text{O}) = (2 \\times 1) + (1 \\times 16) = 2 + 16 = 18\\;\\text{u}',
  },
  {
    id: 'hno3',
    formulaLabel: 'HNO₃',
    name: 'Nitric Acid',
    massType: 'Molecular Mass (Covalent)',
    totalMass: 63,
    atoms: [
      { symbol: 'H', name: 'Hydrogen', count: 1, atomicMass: 1, colorHex: '#C2410C' },
      { symbol: 'N', name: 'Nitrogen', count: 1, atomicMass: 14, colorHex: '#64748B' },
      { symbol: 'O', name: 'Oxygen', count: 3, atomicMass: 16, colorHex: '#1D4ED8' },
    ],
    summationLatex: 'M(\\text{HNO}_3) = (1 \\times 1) + (1 \\times 14) + (3 \\times 16) = 1 + 14 + 48 = 63\\;\\text{u}',
  },
  {
    id: 'cacl2',
    formulaLabel: 'CaCl₂',
    name: 'Calcium Chloride',
    massType: 'Formula Unit Mass (Ionic)',
    totalMass: 111,
    atoms: [
      { symbol: 'Ca', name: 'Calcium', count: 1, atomicMass: 40, colorHex: '#C2410C' },
      { symbol: 'Cl', name: 'Chlorine', count: 2, atomicMass: 35.5, colorHex: '#1D4ED8' },
    ],
    summationLatex: 'M(\\text{CaCl}_2) = (1 \\times 40) + (2 \\times 35.5) = 40 + 71 = 111\\;\\text{u}',
  },
  {
    id: 'al2so43',
    formulaLabel: 'Al₂(SO₄)₃',
    name: 'Aluminium Sulphate',
    massType: 'Formula Unit Mass (Ionic)',
    totalMass: 342,
    atoms: [
      { symbol: 'Al', name: 'Aluminium', count: 2, atomicMass: 27, colorHex: '#C2410C' },
      { symbol: 'S', name: 'Sulphur', count: 3, atomicMass: 32, colorHex: '#64748B' },
      { symbol: 'O', name: 'Oxygen', count: 12, atomicMass: 16, colorHex: '#1D4ED8' },
    ],
    summationLatex: 'M(\\text{Al}_2(\\text{SO}_4)_3) = 2(27) + 3(32) + 12(16) = 54 + 96 + 192 = 342\\;\\text{u}',
  },
  {
    id: 'c6h12o6',
    formulaLabel: 'C₆H₁₂O₆',
    name: 'Glucose',
    massType: 'Molecular Mass (Covalent)',
    totalMass: 180,
    atoms: [
      { symbol: 'C', name: 'Carbon', count: 6, atomicMass: 12, colorHex: '#64748B' },
      { symbol: 'H', name: 'Hydrogen', count: 12, atomicMass: 1, colorHex: '#C2410C' },
      { symbol: 'O', name: 'Oxygen', count: 6, atomicMass: 16, colorHex: '#1D4ED8' },
    ],
    summationLatex: 'M(\\text{C}_6\\text{H}_{12}\\text{O}_6) = 6(12) + 12(1) + 6(16) = 72 + 12 + 96 = 180\\;\\text{u}',
  },
];

export const MolecularMassBreakdownWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('al2so43');
  const active = MASS_PRESETS.find((p) => p.id === selectedId) || MASS_PRESETS[0];

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE QUANTITATIVE SPECIMEN · UNIFIED MASS CALCULATOR
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Molecular &amp; Formula Unit Mass Breakdown
          </h4>
        </div>
        <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
          {active.massType}
        </span>
      </div>

      {/* Clickable Preset Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {MASS_PRESETS.map((preset) => {
          const isSelected = preset.id === active.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedId(preset.id)}
              className={`p-3 text-left border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#1A1918] text-[#FBF9F6] border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                  : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400'
              }`}
            >
              <div className="text-sm font-mono font-semibold">{preset.formulaLabel}</div>
              <div
                className={`text-[10px] font-mono mt-0.5 truncate ${
                  isSelected ? 'text-stone-300 dark:text-stone-600' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {preset.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Color-Coded Atom Contribution Breakdown */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <span className="text-xs font-mono text-stone-500 uppercase tracking-wider">
              Constituent Atom Breakdown · {active.name} ({active.formulaLabel})
            </span>
          </div>
          <div className="text-lg font-mono font-semibold tabular-nums text-[#047857] dark:text-emerald-400">
            Total = {active.totalMass} u
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {active.atoms.map((atom) => {
            const subtotal = atom.count * atom.atomicMass;
            const sharePct = Math.round((subtotal / active.totalMass) * 100);
            return (
              <div
                key={atom.symbol}
                className="p-3.5 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 flex items-center justify-center text-xs font-mono font-bold text-white shrink-0"
                      style={{ backgroundColor: atom.colorHex }}
                    >
                      {atom.symbol}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                        {atom.name}
                      </div>
                      <div className="text-[11px] font-mono text-stone-500 tabular-nums">
                        {atom.count} × {atom.atomicMass} u
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-sm font-semibold tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                      {subtotal} u
                    </div>
                    <div className="text-[10px] text-stone-500 tabular-nums">{sharePct}%</div>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-[#E7E4DF] dark:bg-[#2E323B] overflow-hidden">
                  <div
                    className="h-full transition-all duration-200"
                    style={{ width: `${sharePct}%`, backgroundColor: atom.colorHex }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Step-by-step KaTeX Summation */}
        <div className="p-3.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-1.5">
            Step-by-Step Unified Atomic Mass Summation (u)
          </div>
          <MathTex tex={active.summationLatex} block />
        </div>
      </div>
    </div>
  );
};
