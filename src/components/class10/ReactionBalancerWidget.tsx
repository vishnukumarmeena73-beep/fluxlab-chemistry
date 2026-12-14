import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { MathTex } from '../MathTex';

interface Species {
  formulaDisplay: string;
  formulaLatex: string;
  state: string;
  atoms: Record<string, number>;
}

interface BoardReaction {
  id: string;
  shortLabel: string;
  reactionType: string;
  arrowCondition?: string;
  observableChange: string;
  colorSwatch: string;
  reactants: Species[];
  products: Species[];
  solutionCoeffs: number[]; // reactants followed by products
}

const BOARD_REACTIONS: BoardReaction[] = [
  {
    id: 'pbno3',
    shortLabel: 'Pb(NO₃)₂ → PbO + NO₂ + O₂',
    reactionType: 'Thermal Decomposition',
    arrowCondition: 'Δ (Heat)',
    observableChange: 'White crystals crackle → yellow PbO(s) residue + pungent reddish-brown fumes of NO₂(g).',
    colorSwatch: '#B45309',
    reactants: [
      { formulaDisplay: 'Pb(NO₃)₂', formulaLatex: '\\text{Pb(NO}_3)_2', state: '(s)', atoms: { Pb: 1, N: 2, O: 6 } },
    ],
    products: [
      { formulaDisplay: 'PbO', formulaLatex: '\\text{PbO}', state: '(s)', atoms: { Pb: 1, O: 1 } },
      { formulaDisplay: 'NO₂', formulaLatex: '\\text{NO}_2', state: '(g)', atoms: { N: 1, O: 2 } },
      { formulaDisplay: 'O₂', formulaLatex: '\\text{O}_2', state: '(g)', atoms: { O: 2 } },
    ],
    solutionCoeffs: [2, 2, 4, 1],
  },
  {
    id: 'feso4',
    shortLabel: 'FeSO₄ → Fe₂O₃ + SO₂ + SO₃',
    reactionType: 'Thermal Decomposition',
    arrowCondition: 'Δ (Heat)',
    observableChange: 'Pale green crystals → reddish-brown Fe₂O₃(s) solid + sharp odour of burning sulphur (SO₂, SO₃).',
    colorSwatch: '#9A3412',
    reactants: [
      { formulaDisplay: 'FeSO₄', formulaLatex: '\\text{FeSO}_4', state: '(s)', atoms: { Fe: 1, S: 1, O: 4 } },
    ],
    products: [
      { formulaDisplay: 'Fe₂O₃', formulaLatex: '\\text{Fe}_2\\text{O}_3', state: '(s)', atoms: { Fe: 2, O: 3 } },
      { formulaDisplay: 'SO₂', formulaLatex: '\\text{SO}_2', state: '(g)', atoms: { S: 1, O: 2 } },
      { formulaDisplay: 'SO₃', formulaLatex: '\\text{SO}_3', state: '(g)', atoms: { S: 1, O: 3 } },
    ],
    solutionCoeffs: [2, 1, 1, 1],
  },
  {
    id: 'agcl',
    shortLabel: 'AgCl → Ag + Cl₂',
    reactionType: 'Photolytic Decomposition',
    arrowCondition: 'Sunlight',
    observableChange: 'White silver chloride turns grey in sunlight as metallic silver separates (B&W photography).',
    colorSwatch: '#64748B',
    reactants: [
      { formulaDisplay: 'AgCl', formulaLatex: '\\text{AgCl}', state: '(s)', atoms: { Ag: 1, Cl: 1 } },
    ],
    products: [
      { formulaDisplay: 'Ag', formulaLatex: '\\text{Ag}', state: '(s)', atoms: { Ag: 1 } },
      { formulaDisplay: 'Cl₂', formulaLatex: '\\text{Cl}_2', state: '(g)', atoms: { Cl: 2 } },
    ],
    solutionCoeffs: [2, 2, 1],
  },
  {
    id: 'baso4',
    shortLabel: 'BaCl₂ + Na₂SO₄ → BaSO₄ + NaCl',
    reactionType: 'Double Displacement (Precipitation)',
    observableChange: 'Instant formation of an insoluble white precipitate of barium sulphate (BaSO₄↓).',
    colorSwatch: '#CBD5E1',
    reactants: [
      { formulaDisplay: 'BaCl₂', formulaLatex: '\\text{BaCl}_2', state: '(aq)', atoms: { Ba: 1, Cl: 2 } },
      { formulaDisplay: 'Na₂SO₄', formulaLatex: '\\text{Na}_2\\text{SO}_4', state: '(aq)', atoms: { Na: 2, S: 1, O: 4 } },
    ],
    products: [
      { formulaDisplay: 'BaSO₄', formulaLatex: '\\text{BaSO}_4', state: '(s)', atoms: { Ba: 1, S: 1, O: 4 } },
      { formulaDisplay: 'NaCl', formulaLatex: '\\text{NaCl}', state: '(aq)', atoms: { Na: 1, Cl: 1 } },
    ],
    solutionCoeffs: [1, 1, 1, 2],
  },
  {
    id: 'cuo-h2',
    shortLabel: 'CuO + H₂ → Cu + H₂O',
    reactionType: 'Redox Reaction',
    arrowCondition: 'Δ (Heat)',
    observableChange: 'Black CuO coating reduces back into lustrous reddish-brown copper metal; CuO = oxidising agent.',
    colorSwatch: '#C2410C',
    reactants: [
      { formulaDisplay: 'CuO', formulaLatex: '\\text{CuO}', state: '(s)', atoms: { Cu: 1, O: 1 } },
      { formulaDisplay: 'H₂', formulaLatex: '\\text{H}_2', state: '(g)', atoms: { H: 2 } },
    ],
    products: [
      { formulaDisplay: 'Cu', formulaLatex: '\\text{Cu}', state: '(s)', atoms: { Cu: 1 } },
      { formulaDisplay: 'H₂O', formulaLatex: '\\text{H}_2\\text{O}', state: '(g)', atoms: { H: 2, O: 1 } },
    ],
    solutionCoeffs: [1, 1, 1, 1],
  },
  {
    id: 'mno2-hcl',
    shortLabel: 'MnO₂ + HCl → MnCl₂ + H₂O + Cl₂',
    reactionType: 'Redox Reaction',
    observableChange: 'Pungent greenish-yellow chlorine gas evolves; MnO₂ is reduced (oxidising agent) & HCl is oxidised.',
    colorSwatch: '#65A30D',
    reactants: [
      { formulaDisplay: 'MnO₂', formulaLatex: '\\text{MnO}_2', state: '(s)', atoms: { Mn: 1, O: 2 } },
      { formulaDisplay: 'HCl', formulaLatex: '\\text{HCl}', state: '(aq)', atoms: { H: 1, Cl: 1 } },
    ],
    products: [
      { formulaDisplay: 'MnCl₂', formulaLatex: '\\text{MnCl}_2', state: '(aq)', atoms: { Mn: 1, Cl: 2 } },
      { formulaDisplay: 'H₂O', formulaLatex: '\\text{H}_2\\text{O}', state: '(l)', atoms: { H: 2, O: 1 } },
      { formulaDisplay: 'Cl₂', formulaLatex: '\\text{Cl}_2', state: '(g)', atoms: { Cl: 2 } },
    ],
    solutionCoeffs: [1, 4, 1, 2, 1],
  },
  {
    id: 'fe-steam',
    shortLabel: 'Fe + H₂O(g) → Fe₃O₄ + H₂',
    reactionType: 'Displacement / Steam Oxidation',
    observableChange: 'Red-hot iron reacts with steam to form black magnetic oxide (Fe₃O₄) and H₂ gas (pop test).',
    colorSwatch: '#334155',
    reactants: [
      { formulaDisplay: 'Fe', formulaLatex: '\\text{Fe}', state: '(s)', atoms: { Fe: 1 } },
      { formulaDisplay: 'H₂O', formulaLatex: '\\text{H}_2\\text{O}', state: '(g)', atoms: { H: 2, O: 1 } },
    ],
    products: [
      { formulaDisplay: 'Fe₃O₄', formulaLatex: '\\text{Fe}_3\\text{O}_4', state: '(s)', atoms: { Fe: 3, O: 4 } },
      { formulaDisplay: 'H₂', formulaLatex: '\\text{H}_2', state: '(g)', atoms: { H: 2 } },
    ],
    solutionCoeffs: [3, 4, 1, 4],
  },
  {
    id: 'pbi2',
    shortLabel: 'Pb(NO₃)₂ + KI → PbI₂ + KNO₃',
    reactionType: 'Double Displacement (Precipitation)',
    observableChange: 'Two colourless aqueous solutions instantaneously produce a brilliant yellow precipitate of PbI₂↓.',
    colorSwatch: '#EAB308',
    reactants: [
      { formulaDisplay: 'Pb(NO₃)₂', formulaLatex: '\\text{Pb(NO}_3)_2', state: '(aq)', atoms: { Pb: 1, N: 2, O: 6 } },
      { formulaDisplay: 'KI', formulaLatex: '\\text{KI}', state: '(aq)', atoms: { K: 1, I: 1 } },
    ],
    products: [
      { formulaDisplay: 'PbI₂', formulaLatex: '\\text{PbI}_2', state: '(s)', atoms: { Pb: 1, I: 2 } },
      { formulaDisplay: 'KNO₃', formulaLatex: '\\text{KNO}_3', state: '(aq)', atoms: { K: 1, N: 1, O: 3 } },
    ],
    solutionCoeffs: [1, 2, 1, 2],
  },
];

export const ReactionBalancerWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(BOARD_REACTIONS[0].id);
  const reaction = BOARD_REACTIONS.find((r) => r.id === selectedId) || BOARD_REACTIONS[0];
  const totalSlots = reaction.reactants.length + reaction.products.length;

  const [coeffs, setCoeffs] = useState<number[]>(() => Array(totalSlots).fill(1));

  const selectReaction = (id: string) => {
    const next = BOARD_REACTIONS.find((r) => r.id === id) || BOARD_REACTIONS[0];
    setSelectedId(next.id);
    // Start unbalanced at [1, 1, ...] (for CuO + H2 start at [2, 1, 1, 1] so student balances it!)
    const initial = Array(next.reactants.length + next.products.length).fill(1);
    if (next.id === 'cuo-h2') {
      initial[0] = 2;
    }
    setCoeffs(initial);
  };

  const adjustCoeff = (slotIndex: number, delta: number) => {
    setCoeffs((prev) => {
      const next = [...prev];
      next[slotIndex] = Math.max(1, Math.min(8, (next[slotIndex] || 1) + delta));
      return next;
    });
  };

  const atomBalance = useMemo(() => {
    const elementsSet = new Set<string>();
    const lhs: Record<string, number> = {};
    const rhs: Record<string, number> = {};

    reaction.reactants.forEach((sp, idx) => {
      const c = coeffs[idx] || 1;
      Object.entries(sp.atoms).forEach(([el, count]) => {
        elementsSet.add(el);
        lhs[el] = (lhs[el] || 0) + count * c;
      });
    });

    reaction.products.forEach((sp, idx) => {
      const c = coeffs[reaction.reactants.length + idx] || 1;
      Object.entries(sp.atoms).forEach(([el, count]) => {
        elementsSet.add(el);
        rhs[el] = (rhs[el] || 0) + count * c;
      });
    });

    const rows = Array.from(elementsSet).map((el) => ({
      el,
      left: lhs[el] || 0,
      right: rhs[el] || 0,
      balanced: (lhs[el] || 0) === (rhs[el] || 0),
    }));

    const maxCount = Math.max(1, ...rows.flatMap((r) => [r.left, r.right]));
    const allBalanced = rows.length > 0 && rows.every((r) => r.balanced);
    return { rows, maxCount, allBalanced };
  }, [reaction, coeffs]);

  const balancedLatex = useMemo(() => {
    const rPart = reaction.reactants
      .map((sp, i) => `${coeffs[i] > 1 ? coeffs[i] : ''}${sp.formulaLatex}${sp.state}`)
      .join(' + ');
    const pPart = reaction.products
      .map((sp, i) => {
        const c = coeffs[reaction.reactants.length + i];
        return `${c > 1 ? c : ''}${sp.formulaLatex}${sp.state}`;
      })
      .join(' + ');
    const arrow = reaction.arrowCondition
      ? `\\xrightarrow{\\text{${reaction.arrowCondition}}}`
      : '\\longrightarrow';
    return `${rPart} ${arrow} ${pPart}`;
  }, [reaction, coeffs]);

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE STOICHIOMETRY BENCH · CH. 1 BOARD EQUATIONS
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Interactive NCERT Reaction Balancer (8 Board Classics)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCoeffs(reaction.solutionCoeffs)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 hover:border-[#047857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" /> Auto-Balance
          </button>
          <button
            type="button"
            onClick={() => selectReaction(reaction.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* 8-Reaction Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {BOARD_REACTIONS.map((rxn) => {
          const active = rxn.id === reaction.id;
          return (
            <button
              key={rxn.id}
              type="button"
              onClick={() => selectReaction(rxn.id)}
              className={`p-2.5 text-left text-[11px] font-mono border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1A1918] text-[#FBF9F6] border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                  : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              <div className="font-semibold truncate">{rxn.shortLabel}</div>
              <div
                className={`text-[10px] mt-0.5 truncate ${
                  active ? 'text-stone-300 dark:text-stone-600' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {rxn.reactionType}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Coefficient Steppers */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {reaction.reactants.map((sp, idx) => (
            <React.Fragment key={`r-${idx}`}>
              {idx > 0 && <span className="font-mono text-stone-400 font-semibold">+</span>}
              <div className="flex items-center gap-2 p-2 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
                <div className="flex items-center border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                  <button
                    type="button"
                    aria-label={`Decrease coefficient for ${sp.formulaDisplay}`}
                    onClick={() => adjustCoeff(idx, -1)}
                    className="w-7 h-7 font-mono text-sm text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-7 text-center font-mono text-sm font-bold tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                    {coeffs[idx]}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase coefficient for ${sp.formulaDisplay}`}
                    onClick={() => adjustCoeff(idx, 1)}
                    className="w-7 h-7 font-mono text-sm text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <span className="font-mono text-sm font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  {sp.formulaDisplay}
                  <span className="text-xs text-stone-500 font-normal">{sp.state}</span>
                </span>
              </div>
            </React.Fragment>
          ))}

          <div className="px-2 text-center font-mono">
            {reaction.arrowCondition && (
              <div className="text-[10px] text-[#C2410C] dark:text-amber-400">
                {reaction.arrowCondition}
              </div>
            )}
            <div className="text-stone-500 font-semibold">───→</div>
          </div>

          {reaction.products.map((sp, idx) => {
            const slotIdx = reaction.reactants.length + idx;
            return (
              <React.Fragment key={`p-${idx}`}>
                {idx > 0 && <span className="font-mono text-stone-400 font-semibold">+</span>}
                <div className="flex items-center gap-2 p-2 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
                  <div className="flex items-center border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                    <button
                      type="button"
                      aria-label={`Decrease coefficient for ${sp.formulaDisplay}`}
                      onClick={() => adjustCoeff(slotIdx, -1)}
                      className="w-7 h-7 font-mono text-sm text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-bold tabular-nums text-[#C2410C] dark:text-amber-400">
                      {coeffs[slotIdx]}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase coefficient for ${sp.formulaDisplay}`}
                      onClick={() => adjustCoeff(slotIdx, 1)}
                      className="w-7 h-7 font-mono text-sm text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    {sp.formulaDisplay}
                    <span className="text-xs text-stone-500 font-normal">{sp.state}</span>
                  </span>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Live Atom-Count Bars (LHS vs RHS) */}
        <div className="pt-4 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
            <span className="text-stone-500">Live Atom Ledger (LHS Reactants vs. RHS Products)</span>
            <span
              className={`font-semibold inline-flex items-center gap-1.5 ${
                atomBalance.allBalanced
                  ? 'text-[#047857] dark:text-emerald-400'
                  : 'text-[#C2410C] dark:text-amber-400'
              }`}
            >
              {atomBalance.allBalanced ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> EQUATION BALANCED
                </>
              ) : (
                'ADJUST COEFFICIENTS TO BALANCE'
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {atomBalance.rows.map((row) => {
              const leftPct = Math.round((row.left / atomBalance.maxCount) * 100);
              const rightPct = Math.round((row.right / atomBalance.maxCount) * 100);
              const barColor = row.balanced ? '#047857' : '#C2410C';
              return (
                <div
                  key={row.el}
                  className="p-3 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      Element {row.el}
                    </span>
                    <span
                      className={`text-[11px] tabular-nums font-semibold ${
                        row.balanced
                          ? 'text-[#047857] dark:text-emerald-400'
                          : 'text-[#C2410C] dark:text-amber-400'
                      }`}
                    >
                      LHS {row.left} {row.balanced ? '=' : '≠'} RHS {row.right} ·{' '}
                      {row.balanced ? 'OK' : 'UNBALANCED'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <div className="h-1.5 bg-[#E7E4DF] dark:bg-[#2E323B] overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{ width: `${leftPct}%`, backgroundColor: barColor }}
                        />
                      </div>
                      <div className="text-[10px] font-mono text-stone-500 tabular-nums">
                        LHS: {row.left}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-[#E7E4DF] dark:bg-[#2E323B] overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{ width: `${rightPct}%`, backgroundColor: barColor }}
                        />
                      </div>
                      <div className="text-[10px] font-mono text-stone-500 tabular-nums">
                        RHS: {row.right}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Museum Placard: Reaction Type + Observable Change + Live KaTeX */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-stone-500">
            <span
              className="w-3 h-3 rounded-full shrink-0 border border-stone-300 dark:border-stone-600"
              style={{ backgroundColor: reaction.colorSwatch }}
            />
            <span>{reaction.reactionType}</span>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            {reaction.observableChange}
          </p>
        </div>

        <div className="md:col-span-7 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-center overflow-x-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-1">
            Live Stoichiometric Equation
          </div>
          <MathTex tex={balancedLatex} block />
        </div>
      </div>
    </div>
  );
};
