import React, { useState } from 'react';
import { MathTex } from '../MathTex';

type FunctionalGroupId =
  | 'alkane'
  | 'alkene'
  | 'alkyne'
  | 'alcohol'
  | 'aldehyde'
  | 'ketone'
  | 'acid'
  | 'chloro'
  | 'bromo';

interface GroupMeta {
  id: FunctionalGroupId;
  label: string;
  symbolTag: string;
  minC: number;
  generalFormulaLatex: string;
  seriesName: string;
}

const FUNCTIONAL_GROUPS: GroupMeta[] = [
  { id: 'alkane', label: 'Alkane', symbolTag: 'C—C', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n+2}', seriesName: 'Saturated Alkane' },
  { id: 'alkene', label: 'Alkene', symbolTag: 'C=C', minC: 2, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n}', seriesName: 'Unsaturated Alkene' },
  { id: 'alkyne', label: 'Alkyne', symbolTag: 'C≡C', minC: 2, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n-2}', seriesName: 'Unsaturated Alkyne' },
  { id: 'alcohol', label: 'Alcohol', symbolTag: '—OH', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n+1}\\text{OH}', seriesName: 'Alcohol (−ol)' },
  { id: 'aldehyde', label: 'Aldehyde', symbolTag: '—CHO', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n}\\text{O}', seriesName: 'Aldehyde (−al)' },
  { id: 'ketone', label: 'Ketone', symbolTag: '>C=O', minC: 3, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n}\\text{O}', seriesName: 'Ketone (−one)' },
  { id: 'acid', label: 'Carboxylic Acid', symbolTag: '—COOH', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n}\\text{O}_2', seriesName: 'Carboxylic Acid (−oic acid)' },
  { id: 'chloro', label: 'Chloroalkane', symbolTag: '—Cl', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n+1}\\text{Cl}', seriesName: 'Haloalkane (chloro−)' },
  { id: 'bromo', label: 'Bromoalkane', symbolTag: '—Br', minC: 1, generalFormulaLatex: '\\text{C}_n\\text{H}_{2n+1}\\text{Br}', seriesName: 'Haloalkane (bromo−)' },
];

const ROOTS: Record<number, string> = {
  1: 'Meth',
  2: 'Eth',
  3: 'Prop',
  4: 'But',
  5: 'Pent',
};

function computeCompoundData(n: number, group: FunctionalGroupId) {
  const root = ROOTS[n];
  const rootLower = root.toLowerCase();

  let iupacName = '';
  let molFormulaLatex = '';
  let condensed = '';

  switch (group) {
    case 'alkane':
      iupacName = `${root}ane`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n + 2}}`;
      condensed = n === 1 ? 'CH₄' : `CH₃${'—CH₂'.repeat(n - 2)}—CH₃`;
      break;
    case 'alkene':
      iupacName = n >= 4 ? `${root}-1-ene` : `${root}ene`;
      molFormulaLatex = `\\text{C}_{${n}}\\text{H}_{${2 * n}}`;
      condensed = n === 2 ? 'CH₂=CH₂' : `CH₃${'—CH₂'.repeat(n - 3)}—CH=CH₂`;
      break;
    case 'alkyne':
      iupacName = n >= 4 ? `${root}-1-yne` : `${root}yne`;
      molFormulaLatex = `\\text{C}_{${n}}\\text{H}_{${2 * n - 2}}`;
      condensed = n === 2 ? 'HC≡CH' : `CH₃${'—CH₂'.repeat(n - 3)}—C≡CH`;
      break;
    case 'alcohol':
      iupacName = n >= 3 ? `${root}an-1-ol` : `${root}anol`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n + 1}}\\text{OH}`;
      condensed = n === 1 ? 'CH₃—OH' : `CH₃${'—CH₂'.repeat(n - 2)}—CH₂—OH`;
      break;
    case 'aldehyde':
      iupacName = `${root}anal`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n}}\\text{O}`;
      condensed = n === 1 ? 'H—CHO' : `CH₃${'—CH₂'.repeat(n - 2)}—CHO`;
      break;
    case 'ketone':
      iupacName = n >= 5 ? `${root}an-2-one` : `${root}anone`;
      molFormulaLatex = `\\text{C}_{${n}}\\text{H}_{${2 * n}}\\text{O}`;
      condensed =
        n === 3
          ? 'CH₃—CO—CH₃'
          : n === 4
            ? 'CH₃—CO—CH₂—CH₃'
            : 'CH₃—CO—CH₂—CH₂—CH₃';
      break;
    case 'acid':
      iupacName = `${root}anoic acid`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n}}\\text{O}_2`;
      condensed = n === 1 ? 'H—COOH' : `CH₃${'—CH₂'.repeat(n - 2)}—COOH`;
      break;
    case 'chloro':
      iupacName = `Chloro${rootLower}ane`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n + 1}}\\text{Cl}`;
      condensed = n === 1 ? 'CH₃—Cl' : `CH₃${'—CH₂'.repeat(n - 2)}—CH₂—Cl`;
      break;
    case 'bromo':
      iupacName = `Bromo${rootLower}ane`;
      molFormulaLatex = `\\text{C}${n > 1 ? `_{${n}}` : ''}\\text{H}_{${2 * n + 1}}\\text{Br}`;
      condensed = n === 1 ? 'CH₃—Br' : `CH₃${'—CH₂'.repeat(n - 2)}—CH₂—Br`;
      break;
  }

  return { iupacName, molFormulaLatex, condensed };
}

const StructuralFormulaSVG: React.FC<{ n: number; group: FunctionalGroupId }> = ({ n, group }) => {
  const spacing = 74;
  const totalWidth = Math.max(280, n * spacing + 140);
  const startX = (totalWidth - (n - 1) * spacing) / 2;
  const midY = 92;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} 184`}
      className="w-full h-44"
      role="img"
      aria-label={`Structural formula with ${n} carbon atoms and ${group} functional group`}
    >
      {/* C—C Backbone Bonds */}
      {Array.from({ length: n - 1 }).map((_, idx) => {
        const x1 = startX + idx * spacing;
        const x2 = x1 + spacing;
        const isLastBond = idx === n - 2;

        if (group === 'alkene' && isLastBond) {
          return (
            <g key={`cc-${idx}`}>
              <line x1={x1 + 12} y1={midY - 3.5} x2={x2 - 12} y2={midY - 3.5} stroke="#C2410C" strokeWidth="2.2" />
              <line x1={x1 + 12} y1={midY + 3.5} x2={x2 - 12} y2={midY + 3.5} stroke="#C2410C" strokeWidth="2.2" />
            </g>
          );
        }
        if (group === 'alkyne' && isLastBond) {
          return (
            <g key={`cc-${idx}`}>
              <line x1={x1 + 12} y1={midY - 5.5} x2={x2 - 12} y2={midY - 5.5} stroke="#C2410C" strokeWidth="2" />
              <line x1={x1 + 12} y1={midY} x2={x2 - 12} y2={midY} stroke="#C2410C" strokeWidth="2" />
              <line x1={x1 + 12} y1={midY + 5.5} x2={x2 - 12} y2={midY + 5.5} stroke="#C2410C" strokeWidth="2" />
            </g>
          );
        }
        return (
          <line
            key={`cc-${idx}`}
            x1={x1 + 12}
            y1={midY}
            x2={x2 - 12}
            y2={midY}
            stroke="#64748B"
            strokeWidth="2"
          />
        );
      })}

      {/* Carbon Atoms and their Substituents */}
      {Array.from({ length: n }).map((_, idx) => {
        const cx = startX + idx * spacing;
        const isFirst = idx === 0;
        const isLast = idx === n - 1;
        const isPenultimate = idx === n - 2;
        const isKetoneCarbon = group === 'ketone' && idx === 1;

        // Determine top, bottom, left, right substituents
        let showTopH = true;
        let showBottomH = true;
        let showLeftH = isFirst;
        let showRightH = isLast;
        let topDoubleO = false;
        let rightGroup: string | null = null;

        if (group === 'alkene') {
          if (isPenultimate) showBottomH = false;
          if (isLast) showBottomH = false;
        }
        if (group === 'alkyne') {
          if (isPenultimate) {
            showTopH = false;
            showBottomH = false;
          }
          if (isLast) {
            showTopH = false;
            showBottomH = false;
          }
        }
        if (group === 'alcohol' && isLast) {
          showRightH = false;
          rightGroup = 'OH';
        }
        if (group === 'chloro' && isLast) {
          showRightH = false;
          rightGroup = 'Cl';
        }
        if (group === 'bromo' && isLast) {
          showRightH = false;
          rightGroup = 'Br';
        }
        if (group === 'aldehyde' && isLast) {
          showTopH = false;
          showBottomH = false;
          topDoubleO = true;
          showRightH = true;
        }
        if (group === 'acid' && isLast) {
          showTopH = false;
          showBottomH = false;
          topDoubleO = true;
          showRightH = false;
          rightGroup = 'OH';
        }
        if (isKetoneCarbon) {
          showTopH = false;
          showBottomH = false;
          topDoubleO = true;
        }

        const isHighlightedCarbon =
          topDoubleO || (rightGroup !== null) || ((group === 'alkene' || group === 'alkyne') && (isLast || isPenultimate));

        return (
          <g key={`c-${idx}`}>
            {/* Top bond */}
            {showTopH && (
              <>
                <line x1={cx} y1={midY - 13} x2={cx} y2={midY - 40} stroke="#94A3B8" strokeWidth="1.6" />
                <text x={cx} y={midY - 46} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="13" fontFamily="JetBrains Mono, monospace">H</text>
              </>
            )}
            {topDoubleO && (
              <>
                <line x1={cx - 3.5} y1={midY - 13} x2={cx - 3.5} y2={midY - 40} stroke="#C2410C" strokeWidth="2" />
                <line x1={cx + 3.5} y1={midY - 13} x2={cx + 3.5} y2={midY - 40} stroke="#C2410C" strokeWidth="2" />
                <text x={cx} y={midY - 46} textAnchor="middle" fill="#C2410C" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="700">O</text>
              </>
            )}

            {/* Bottom bond */}
            {showBottomH && (
              <>
                <line x1={cx} y1={midY + 13} x2={cx} y2={midY + 40} stroke="#94A3B8" strokeWidth="1.6" />
                <text x={cx} y={midY + 56} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="13" fontFamily="JetBrains Mono, monospace">H</text>
              </>
            )}

            {/* Left terminal H */}
            {showLeftH && (
              <>
                <line x1={cx - 13} y1={midY} x2={cx - 38} y2={midY} stroke="#94A3B8" strokeWidth="1.6" />
                <text x={cx - 48} y={midY + 4.5} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="13" fontFamily="JetBrains Mono, monospace">H</text>
              </>
            )}

            {/* Right terminal H or Functional Group */}
            {showRightH && (
              <>
                <line x1={cx + 13} y1={midY} x2={cx + 38} y2={midY} stroke="#94A3B8" strokeWidth="1.6" />
                <text x={cx + 48} y={midY + 4.5} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="13" fontFamily="JetBrains Mono, monospace">H</text>
              </>
            )}
            {rightGroup && (
              <>
                <line x1={cx + 13} y1={midY} x2={cx + 38} y2={midY} stroke="#1D4ED8" strokeWidth="2" />
                <text x={cx + 53} y={midY + 4.5} textAnchor="middle" fill="#1D4ED8" className="dark:fill-blue-400" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  {rightGroup}
                </text>
              </>
            )}

            {/* Carbon atom label */}
            <text
              x={cx}
              y={midY + 5}
              textAnchor="middle"
              className={
                isHighlightedCarbon
                  ? 'fill-[#C2410C] dark:fill-amber-400'
                  : 'fill-[#1A1918] dark:fill-[#F5F3EF]'
              }
              fontSize="16"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              C
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const IUPACBuilderWidget: React.FC = () => {
  const [chainLength, setChainLength] = useState<number>(3);
  const [groupId, setGroupId] = useState<FunctionalGroupId>('ketone');

  const groupMeta = FUNCTIONAL_GROUPS.find((g) => g.id === groupId) || FUNCTIONAL_GROUPS[0];
  const effectiveN = Math.max(groupMeta.minC, chainLength);

  const handleSelectGroup = (g: GroupMeta) => {
    setGroupId(g.id);
    if (chainLength < g.minC) {
      setChainLength(g.minC);
    }
  };

  const compound = computeCompoundData(effectiveN, groupId);

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE ORGANIC ARCHITECT · CH. 4 IUPAC NOMENCLATURE
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Interactive Carbon Chain &amp; Functional Group Builder
          </h4>
        </div>
        <span className="text-xs font-mono text-[#047857] dark:text-emerald-400 font-semibold">
          {compound.iupacName}
        </span>
      </div>

      {/* Chain Length + Functional Group Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            1. Carbon Chain (C₁ – C₅)
          </div>
          <div className="grid grid-cols-5 md:grid-cols-1 gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => {
              const disabled = n < groupMeta.minC;
              const active = effectiveN === n;
              return (
                <button
                  key={n}
                  type="button"
                  disabled={disabled}
                  onClick={() => setChainLength(n)}
                  className={`px-2.5 py-2 text-xs font-mono border transition-colors text-left flex items-center justify-between ${
                    disabled
                      ? 'opacity-40 cursor-not-allowed border-[#E7E4DF] dark:border-[#2E323B] text-stone-400'
                      : active
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] cursor-pointer'
                        : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400 cursor-pointer'
                  }`}
                >
                  <span className="font-semibold">C{n}</span>
                  <span className="hidden md:inline text-[11px] opacity-80">{ROOTS[n]}-</span>
                </button>
              );
            })}
          </div>
          {groupMeta.minC > 1 && (
            <p className="text-[10px] font-mono text-[#C2410C] dark:text-amber-400">
              Minimum {groupMeta.minC} carbons required for {groupMeta.label}s.
            </p>
          )}
        </div>

        <div className="md:col-span-8 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            2. Functional Group / Homologous Series
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {FUNCTIONAL_GROUPS.map((g) => {
              const active = g.id === groupMeta.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleSelectGroup(g)}
                  className={`p-2.5 text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]/60'
                  }`}
                >
                  <div className="text-xs font-mono font-semibold">{g.label}</div>
                  <div
                    className={`text-[11px] font-mono mt-0.5 ${
                      active ? 'text-blue-100' : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {g.symbolTag}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Structural Formula SVG + IUPAC Placard */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
        <div className="overflow-x-auto">
          <StructuralFormulaSVG n={effectiveN} group={groupId} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E7E4DF] dark:border-[#2E323B]">
          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
            <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500">
              IUPAC Name
            </div>
            <div className="mt-1 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              {compound.iupacName}
            </div>
            <div className="text-[11px] font-mono text-stone-500 mt-0.5">{compound.condensed}</div>
          </div>

          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
            <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500">
              Molecular Formula
            </div>
            <div className="mt-1">
              <MathTex tex={compound.molFormulaLatex} block />
            </div>
          </div>

          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
            <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500">
              Homologous Series ({groupMeta.seriesName})
            </div>
            <div className="mt-1">
              <MathTex tex={groupMeta.generalFormulaLatex} block />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
