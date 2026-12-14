import React, { useState } from 'react';
import { FlaskConical, CheckCircle2, Ban } from 'lucide-react';
import { MathTex } from '../MathTex';

const REACTIVITY_LADDER = [
  { symbol: 'K', name: 'Potassium', rank: 13 },
  { symbol: 'Na', name: 'Sodium', rank: 12 },
  { symbol: 'Ca', name: 'Calcium', rank: 11 },
  { symbol: 'Mg', name: 'Magnesium', rank: 10 },
  { symbol: 'Al', name: 'Aluminium', rank: 9 },
  { symbol: 'Zn', name: 'Zinc', rank: 8 },
  { symbol: 'Fe', name: 'Iron', rank: 7 },
  { symbol: 'Pb', name: 'Lead', rank: 6 },
  { symbol: '[H]', name: 'Hydrogen', rank: 5 },
  { symbol: 'Cu', name: 'Copper', rank: 4 },
  { symbol: 'Hg', name: 'Mercury', rank: 3 },
  { symbol: 'Ag', name: 'Silver', rank: 2 },
  { symbol: 'Au', name: 'Gold', rank: 1 },
];

interface MetalStripSpec {
  symbol: 'Zn' | 'Fe' | 'Cu' | 'Ag';
  name: string;
  rank: number;
  stripColor: string;
  charge: 1 | 2;
}

interface SolutionSpec {
  id: 'cuso4' | 'feso4' | 'znso4' | 'agno3';
  formula: string;
  metalSymbol: 'Cu' | 'Fe' | 'Zn' | 'Ag';
  metalName: string;
  rank: number;
  initialColor: string;
  initialOpacity: number;
  initialLabel: string;
  depositColor: string;
  depositDesc: string;
}

const METALS: MetalStripSpec[] = [
  { symbol: 'Zn', name: 'Zinc', rank: 8, stripColor: '#94A3B8', charge: 2 },
  { symbol: 'Fe', name: 'Iron', rank: 7, stripColor: '#64748B', charge: 2 },
  { symbol: 'Cu', name: 'Copper', rank: 4, stripColor: '#C2410C', charge: 2 },
  { symbol: 'Ag', name: 'Silver', rank: 2, stripColor: '#CBD5E1', charge: 1 },
];

const SOLUTIONS: SolutionSpec[] = [
  {
    id: 'cuso4',
    formula: 'CuSO₄(aq)',
    metalSymbol: 'Cu',
    metalName: 'Copper',
    rank: 4,
    initialColor: '#2563EB',
    initialOpacity: 0.48,
    initialLabel: 'Blue CuSO₄(aq)',
    depositColor: '#B45309',
    depositDesc: 'reddish-brown copper (Cu)',
  },
  {
    id: 'feso4',
    formula: 'FeSO₄(aq)',
    metalSymbol: 'Fe',
    metalName: 'Iron',
    rank: 7,
    initialColor: '#16A34A',
    initialOpacity: 0.36,
    initialLabel: 'Pale Green FeSO₄(aq)',
    depositColor: '#475569',
    depositDesc: 'greyish-black iron (Fe)',
  },
  {
    id: 'znso4',
    formula: 'ZnSO₄(aq)',
    metalSymbol: 'Zn',
    metalName: 'Zinc',
    rank: 8,
    initialColor: '#CBD5E1',
    initialOpacity: 0.24,
    initialLabel: 'Colourless ZnSO₄(aq)',
    depositColor: '#94A3B8',
    depositDesc: 'silvery-grey zinc (Zn)',
  },
  {
    id: 'agno3',
    formula: 'AgNO₃(aq)',
    metalSymbol: 'Ag',
    metalName: 'Silver',
    rank: 2,
    initialColor: '#CBD5E1',
    initialOpacity: 0.24,
    initialLabel: 'Colourless AgNO₃(aq)',
    depositColor: '#E2E8F0',
    depositDesc: 'shining silvery-white silver (Ag)',
  },
];

function getFinalOutcome(metal: MetalStripSpec, sol: SolutionSpec): {
  reacts: boolean;
  finalColor: string;
  finalOpacity: number;
  finalLabel: string;
  equationLatex?: string;
  observation: string;
} {
  if (metal.symbol === sol.metalSymbol) {
    return {
      reacts: false,
      finalColor: sol.initialColor,
      finalOpacity: sol.initialOpacity,
      finalLabel: sol.initialLabel,
      observation: `No net displacement: ${metal.name} strip is dipped into its own salt solution (${sol.formula}).`,
    };
  }

  if (metal.rank < sol.rank) {
    return {
      reacts: false,
      finalColor: sol.initialColor,
      finalOpacity: sol.initialOpacity,
      finalLabel: sol.initialLabel,
      observation: `No reaction — ${metal.name} (${metal.symbol}) lies BELOW ${sol.metalName} (${sol.metalSymbol}) in the reactivity series and cannot displace it from ${sol.formula}.`,
    };
  }

  // Displacement occurs!
  const finalMap: Record<string, { color: string; opacity: number; label: string }> = {
    Zn: { color: '#CBD5E1', opacity: 0.22, label: 'Colourless Zn²⁺ solution' },
    Fe: { color: '#16A34A', opacity: 0.34, label: 'Pale Green Fe²⁺ solution' },
    Cu: { color: '#2563EB', opacity: 0.45, label: 'Blue Cu(NO₃)₂(aq)' },
  };
  const nextSol = finalMap[metal.symbol] || {
    color: '#CBD5E1',
    opacity: 0.24,
    label: 'Colourless solution',
  };

  let equationLatex = '';
  if (sol.id === 'agno3') {
    equationLatex = `\\text{${metal.symbol}}(s) + 2\\text{AgNO}_3(aq) \\longrightarrow \\text{${metal.symbol}(NO}_3)_2(aq) + 2\\text{Ag}(s)\\downarrow`;
  } else {
    const anion = 'SO}_4';
    equationLatex = `\\text{${metal.symbol}}(s) + \\text{${sol.metalSymbol}${anion}(aq) \\longrightarrow \\text{${metal.symbol}${anion}(aq) + \\text{${sol.metalSymbol}}(s)\\downarrow`;
  }

  return {
    reacts: true,
    finalColor: nextSol.color,
    finalOpacity: nextSol.opacity,
    finalLabel: nextSol.label,
    equationLatex,
    observation: `${metal.name} is more reactive than ${sol.metalName} (${metal.symbol} > ${sol.metalSymbol}): solution shifts from ${sol.initialLabel} to ${nextSol.label}, while ${sol.depositDesc} deposits on the dipped strip.`,
  };
}

export const ReactivityDisplacementWidget: React.FC = () => {
  const [metalSymbol, setMetalSymbol] = useState<'Zn' | 'Fe' | 'Cu' | 'Ag'>('Fe');
  const [solutionId, setSolutionId] = useState<'cuso4' | 'feso4' | 'znso4' | 'agno3'>('cuso4');
  const [dipped, setDipped] = useState<boolean>(false);

  const metal = METALS.find((m) => m.symbol === metalSymbol) || METALS[1];
  const solution = SOLUTIONS.find((s) => s.id === solutionId) || SOLUTIONS[0];
  const outcome = getFinalOutcome(metal, solution);

  const selectMetal = (sym: 'Zn' | 'Fe' | 'Cu' | 'Ag') => {
    setMetalSymbol(sym);
    setDipped(false);
  };

  const selectSolution = (id: 'cuso4' | 'feso4' | 'znso4' | 'agno3') => {
    setSolutionId(id);
    setDipped(false);
  };

  const activeLiquidColor = dipped ? outcome.finalColor : solution.initialColor;
  const activeLiquidOpacity = dipped ? outcome.finalOpacity : solution.initialOpacity;

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
            INLINE DISPLACEMENT BENCH · CH. 3 REACTIVITY SERIES
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Reactivity Series &amp; Metal-Salt Displacement Beaker
          </h4>
        </div>
        <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
          {metal.symbol}(s) + {solution.formula}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Left: Vertical Reactivity Series Ladder */}
        <div className="md:col-span-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">
            Most Reactive (Top) ↓ Least
          </div>
          <div className="space-y-1">
            {REACTIVITY_LADDER.map((item) => {
              const isSelectedStrip = item.symbol === metal.symbol;
              const isSelectedIon = item.symbol === solution.metalSymbol;
              return (
                <div
                  key={item.symbol}
                  className={`px-2.5 py-1 text-[11px] font-mono flex items-center justify-between border transition-colors ${
                    isSelectedStrip && isSelectedIon
                      ? 'border-[#1A1918] bg-stone-100 dark:bg-stone-800 text-[#1A1918] dark:text-[#F5F3EF] font-semibold'
                      : isSelectedStrip
                        ? 'border-[#C2410C] bg-orange-50/80 dark:bg-orange-950/40 text-[#C2410C] dark:text-amber-300 font-semibold'
                        : isSelectedIon
                          ? 'border-[#1D4ED8] bg-blue-50/80 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-[#60A5FA] font-semibold'
                          : 'border-transparent text-stone-600 dark:text-stone-400'
                  }`}
                >
                  <span>
                    {item.symbol} · {item.name}
                  </span>
                  <span className="text-[10px] uppercase">
                    {isSelectedStrip && isSelectedIon
                      ? 'BOTH'
                      : isSelectedStrip
                        ? 'STRIP'
                        : isSelectedIon
                          ? 'ION'
                          : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Controls + Animated Beaker */}
        <div className="md:col-span-8 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Metal Strip Picker */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                1. Pick Metal Strip
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {METALS.map((m) => (
                  <button
                    key={m.symbol}
                    type="button"
                    onClick={() => selectMetal(m.symbol)}
                    className={`px-2.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                      m.symbol === metal.symbol
                        ? 'bg-[#C2410C] text-white border-[#C2410C]'
                        : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#C2410C]/60'
                    }`}
                  >
                    {m.symbol} ({m.name})
                  </button>
                ))}
              </div>
            </div>

            {/* Salt Solution Picker */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                2. Pick Salt Solution
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {SOLUTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSolution(s.id)}
                    className={`px-2.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                      s.id === solution.id
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]/60'
                    }`}
                  >
                    {s.formula}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive SVG Beaker + Dip Action */}
          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
            <svg viewBox="0 0 180 170" className="w-40 h-36 shrink-0" role="img" aria-label="Displacement reaction beaker">
              {/* Solution Liquid */}
              <rect
                x="34"
                y="68"
                width="112"
                height="82"
                fill={activeLiquidColor}
                fillOpacity={activeLiquidOpacity}
                style={{ transition: 'fill 350ms ease, fill-opacity 350ms ease' }}
              />
              <line x1="34" y1="68" x2="146" y2="68" stroke={activeLiquidColor} strokeWidth="1.5" opacity="0.7" />

              {/* Metal Strip (slides downward when dipped) */}
              <g
                style={{
                  transform: dipped ? 'translateY(34px)' : 'translateY(0px)',
                  transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect x="81" y="10" width="18" height="84" rx="2" fill={metal.stripColor} stroke="#1A1918" strokeWidth="1.2" />
                <text x="90" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  {metal.symbol}
                </text>
                {/* Metal deposit coating on submerged bottom half when displacement happens */}
                {dipped && outcome.reacts && (
                  <g>
                    <rect
                      x="79.5"
                      y="46"
                      width="21"
                      height="49"
                      rx="2"
                      fill={solution.depositColor}
                      opacity="0.92"
                    />
                    <text x="90" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                      +{solution.metalSymbol}
                    </text>
                  </g>
                )}
              </g>

              {/* Beaker Glass Outline */}
              <path
                d="M 28 42 L 34 42 L 34 150 Q 34 154 38 154 L 142 154 Q 146 154 146 150 L 146 42 L 152 42"
                fill="none"
                stroke="#64748B"
                strokeWidth="2.2"
              />
              <text x="90" y="166" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
                {dipped ? outcome.finalLabel : solution.initialLabel}
              </text>
            </svg>

            <div className="flex-1 space-y-3 w-full">
              <button
                type="button"
                onClick={() => setDipped((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dipped
                    ? 'border border-[#1A1918] dark:border-[#F5F3EF] text-[#1A1918] dark:text-[#F5F3EF]'
                    : 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316] hover:opacity-90'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                {dipped ? 'Withdraw Metal Strip' : `Dip ${metal.name} Strip`}
              </button>

              {dipped ? (
                <div className="space-y-2">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                      outcome.reacts
                        ? 'text-[#047857] dark:text-emerald-400'
                        : 'text-[#C2410C] dark:text-amber-400'
                    }`}
                  >
                    {outcome.reacts ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> DISPLACEMENT REACTION OCCURS
                      </>
                    ) : (
                      <>
                        <Ban className="w-4 h-4" /> NO REACTION — LESS REACTIVE METAL
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {outcome.observation}
                  </p>
                  {outcome.equationLatex && (
                    <div className="p-2.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                      <MathTex tex={outcome.equationLatex} block />
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs font-mono text-stone-500 dark:text-stone-400 leading-relaxed">
                  Compare {metal.symbol} (Strip) and {solution.metalSymbol} (Solution Ion) on the Reactivity Ladder, then click “Dip {metal.name} Strip” to test displacement.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
