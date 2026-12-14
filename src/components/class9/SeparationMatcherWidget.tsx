import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface MixtureCase {
  id: string;
  mixture: string;
  correctMethodId: string;
  governingProperty: string;
  explanation: string;
}

const APPARATUS_METHODS = [
  { id: 'separating-funnel', label: 'Separating Funnel' },
  { id: 'sublimation', label: 'Sublimation' },
  { id: 'chromatography', label: 'Paper Chromatography' },
  { id: 'centrifugation', label: 'Centrifugation' },
  { id: 'distillation', label: 'Simple Distillation' },
  { id: 'coagulation', label: 'Coagulation (Alum)' },
];

const MIXTURE_CASES: MixtureCase[] = [
  {
    id: 'oil-water',
    mixture: 'Oil + Water',
    correctMethodId: 'separating-funnel',
    governingProperty: 'Difference in Density (Immiscible Liquids)',
    explanation:
      'Oil and water do not mix and settle into two clear layers; opening the stopcock taps off the denser lower water layer cleanly.',
  },
  {
    id: 'nh4cl-salt',
    mixture: 'Ammonium Chloride + Salt',
    correctMethodId: 'sublimation',
    governingProperty: 'Sublimation (Direct Solid → Vapour Transition)',
    explanation:
      'NH₄Cl sublimes directly into vapour on gentle heating and re-solidifies on the cool inverted funnel, leaving non-volatile NaCl behind.',
  },
  {
    id: 'black-ink',
    mixture: 'Dyes in Black Ink',
    correctMethodId: 'chromatography',
    governingProperty: 'Differential Solubility in Mobile Solvent',
    explanation:
      'As water rises by capillary action, the pigment more soluble in water travels faster and separates at a higher Rf height.',
  },
  {
    id: 'cream-milk',
    mixture: 'Cream from Milk',
    correctMethodId: 'centrifugation',
    governingProperty: 'Density Separation Under High-Speed Rotation',
    explanation:
      'Rapid spinning drives denser skim milk outward to the bottom while lighter butterfat cream collects near the top.',
  },
  {
    id: 'acetone-water',
    mixture: 'Acetone + Water',
    correctMethodId: 'distillation',
    governingProperty: 'Boiling Point Difference > 25 K (Miscible Liquids)',
    explanation:
      'Acetone (b.p. 56 °C / 329 K) vaporises well before water (100 °C / 373 K) and condenses cleanly in the Liebig condenser.',
  },
  {
    id: 'muddy-water',
    mixture: 'Muddy Water',
    correctMethodId: 'coagulation',
    governingProperty: 'Colloidal Charge Neutralization (Coagulation)',
    explanation:
      'Al³⁺ ions from potash alum neutralize negatively charged colloidal clay particles so they aggregate and settle rapidly.',
  },
];

export const SeparationMatcherWidget: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(MIXTURE_CASES[0].id);
  const [selectedMethods, setSelectedMethods] = useState<Record<string, string>>({});

  const activeCase = MIXTURE_CASES.find((m) => m.id === activeId) || MIXTURE_CASES[0];
  const chosenMethodId = selectedMethods[activeCase.id];
  const isAnswered = Boolean(chosenMethodId);
  const isCorrect = chosenMethodId === activeCase.correctMethodId;

  const solvedCount = MIXTURE_CASES.filter(
    (m) => selectedMethods[m.id] === m.correctMethodId
  ).length;

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
            INLINE PRACTICE WIDGET · APPARATUS DIAGNOSTIC
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Separation Technique Matcher
          </h4>
        </div>
        <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-stone-300">
          Matched: {solvedCount} / {MIXTURE_CASES.length}
        </span>
      </div>

      {/* Step 1: Select a real mixture */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Step 1 — Pick a Mixture to Resolve:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {MIXTURE_CASES.map((item) => {
            const isActive = item.id === activeCase.id;
            const itemSolved = selectedMethods[item.id] === item.correctMethodId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`p-3 text-left text-xs font-mono border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1918] text-[#FBF9F6] border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                    : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
                }`}
              >
                <span className="leading-snug">{item.mixture}</span>
                {itemSolved && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive
                        ? 'text-emerald-300 dark:text-emerald-700'
                        : 'text-[#047857] dark:text-emerald-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Pick Apparatus */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Step 2 — Choose Separation Method for <strong className="text-[#1A1918] dark:text-[#F5F3EF]">{activeCase.mixture}</strong>:
        </div>
        <div className="flex flex-wrap gap-2">
          {APPARATUS_METHODS.map((method) => {
            const isPicked = chosenMethodId === method.id;
            const isRightOption = method.id === activeCase.correctMethodId;

            let btnStyle =
              'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400';
            if (isPicked && isRightOption) {
              btnStyle =
                'bg-emerald-50 dark:bg-emerald-950/50 border-[#047857] dark:border-emerald-500 text-[#047857] dark:text-emerald-300';
            } else if (isPicked && !isRightOption) {
              btnStyle =
                'bg-amber-50 dark:bg-amber-950/50 border-[#C2410C] dark:border-amber-500 text-[#C2410C] dark:text-amber-300';
            }

            return (
              <button
                key={method.id}
                type="button"
                onClick={() =>
                  setSelectedMethods((prev) => ({ ...prev, [activeCase.id]: method.id }))
                }
                className={`px-3.5 py-2 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${btnStyle}`}
              >
                {method.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Placard */}
      <div className="p-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5">
        {!isAnswered ? (
          <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Select an apparatus button above to reveal the governing physical property for {activeCase.mixture}.
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold">
              {isCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-[#047857] dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> CORRECT MATCH
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#C2410C] dark:text-amber-400">
                  <XCircle className="w-4 h-4" /> TRY ANOTHER APPARATUS — HINT BELOW
                </span>
              )}
            </div>
            <div className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
              Governing Property: {activeCase.governingProperty}
            </div>
            {isCorrect && (
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed pt-1">
                {activeCase.explanation}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};
