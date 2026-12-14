import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { MathTex } from '../MathTex';

interface IonOption {
  id: string;
  symbolDisplay: string;
  baseLatex: string;
  chargeLatex: string;
  name: string;
  valency: number;
  polyatomic: boolean;
  massU: number;
  massExpr: string;
}

const CATIONS: IonOption[] = [
  { id: 'Na', symbolDisplay: 'Na⁺', baseLatex: '\\text{Na}', chargeLatex: '\\text{Na}^+', name: 'Sodium', valency: 1, polyatomic: false, massU: 23, massExpr: '23' },
  { id: 'K', symbolDisplay: 'K⁺', baseLatex: '\\text{K}', chargeLatex: '\\text{K}^+', name: 'Potassium', valency: 1, polyatomic: false, massU: 39, massExpr: '39' },
  { id: 'Ag', symbolDisplay: 'Ag⁺', baseLatex: '\\text{Ag}', chargeLatex: '\\text{Ag}^+', name: 'Silver', valency: 1, polyatomic: false, massU: 108, massExpr: '108' },
  { id: 'NH4', symbolDisplay: 'NH₄⁺', baseLatex: '\\text{NH}_4', chargeLatex: '\\text{NH}_4^+', name: 'Ammonium', valency: 1, polyatomic: true, massU: 18, massExpr: '14 + 4(1)' },
  { id: 'Mg', symbolDisplay: 'Mg²⁺', baseLatex: '\\text{Mg}', chargeLatex: '\\text{Mg}^{2+}', name: 'Magnesium', valency: 2, polyatomic: false, massU: 24, massExpr: '24' },
  { id: 'Ca', symbolDisplay: 'Ca²⁺', baseLatex: '\\text{Ca}', chargeLatex: '\\text{Ca}^{2+}', name: 'Calcium', valency: 2, polyatomic: false, massU: 40, massExpr: '40' },
  { id: 'Zn', symbolDisplay: 'Zn²⁺', baseLatex: '\\text{Zn}', chargeLatex: '\\text{Zn}^{2+}', name: 'Zinc', valency: 2, polyatomic: false, massU: 65, massExpr: '65' },
  { id: 'Al', symbolDisplay: 'Al³⁺', baseLatex: '\\text{Al}', chargeLatex: '\\text{Al}^{3+}', name: 'Aluminium', valency: 3, polyatomic: false, massU: 27, massExpr: '27' },
  { id: 'Fe3', symbolDisplay: 'Fe³⁺', baseLatex: '\\text{Fe}', chargeLatex: '\\text{Fe}^{3+}', name: 'Iron(III)', valency: 3, polyatomic: false, massU: 56, massExpr: '56' },
];

const ANIONS: IonOption[] = [
  { id: 'Cl', symbolDisplay: 'Cl⁻', baseLatex: '\\text{Cl}', chargeLatex: '\\text{Cl}^-', name: 'Chloride', valency: 1, polyatomic: false, massU: 35.5, massExpr: '35.5' },
  { id: 'O', symbolDisplay: 'O²⁻', baseLatex: '\\text{O}', chargeLatex: '\\text{O}^{2-}', name: 'Oxide', valency: 2, polyatomic: false, massU: 16, massExpr: '16' },
  { id: 'N', symbolDisplay: 'N³⁻', baseLatex: '\\text{N}', chargeLatex: '\\text{N}^{3-}', name: 'Nitride', valency: 3, polyatomic: false, massU: 14, massExpr: '14' },
  { id: 'OH', symbolDisplay: 'OH⁻', baseLatex: '\\text{OH}', chargeLatex: '\\text{OH}^-', name: 'Hydroxide', valency: 1, polyatomic: true, massU: 17, massExpr: '16 + 1' },
  { id: 'NO3', symbolDisplay: 'NO₃⁻', baseLatex: '\\text{NO}_3', chargeLatex: '\\text{NO}_3^-', name: 'Nitrate', valency: 1, polyatomic: true, massU: 62, massExpr: '14 + 3(16)' },
  { id: 'CO3', symbolDisplay: 'CO₃²⁻', baseLatex: '\\text{CO}_3', chargeLatex: '\\text{CO}_3^{2-}', name: 'Carbonate', valency: 2, polyatomic: true, massU: 60, massExpr: '12 + 3(16)' },
  { id: 'SO4', symbolDisplay: 'SO₄²⁻', baseLatex: '\\text{SO}_4', chargeLatex: '\\text{SO}_4^{2-}', name: 'Sulphate', valency: 2, polyatomic: true, massU: 96, massExpr: '32 + 4(16)' },
  { id: 'PO4', symbolDisplay: 'PO₄³⁻', baseLatex: '\\text{PO}_4', chargeLatex: '\\text{PO}_4^{3-}', name: 'Phosphate', valency: 3, polyatomic: true, massU: 95, massExpr: '31 + 4(16)' },
];

interface TrapQuestion {
  id: string;
  compoundName: string;
  hint: string;
  cationId: string;
  anionId: string;
  correctFormula: string;
  options: Array<{
    text: string;
    isCorrect: boolean;
    trapFeedback: string;
  }>;
}

const EXAM_TRAP_QUESTIONS: TrapQuestion[] = [
  {
    id: 'trap-1',
    compoundName: 'Calcium hydroxide',
    hint: 'Ca²⁺ paired with polyatomic OH⁻',
    cationId: 'Ca',
    anionId: 'OH',
    correctFormula: 'Ca(OH)₂',
    options: [
      {
        text: 'CaOH₂',
        isCorrect: false,
        trapFeedback: 'Classic Bracket Trap! Without parentheses, CaOH₂ implies only 2 Hydrogen atoms and 1 Oxygen instead of two full OH⁻ ions.',
      },
      {
        text: 'Ca(OH)₂',
        isCorrect: true,
        trapFeedback: 'Spot on! Enclosing the polyatomic hydroxide ion in brackets gives Ca(OH)₂ with net charge (+2) + 2(−1) = 0.',
      },
      {
        text: 'Ca₂OH',
        isCorrect: false,
        trapFeedback: 'Reversed Criss-Cross! Calcium’s +2 charge moves to OH⁻, while OH⁻’s −1 charge moves to Ca²⁺.',
      },
      {
        text: 'Ca₂(OH)₂',
        isCorrect: false,
        trapFeedback: 'Incorrect charge count: OH⁻ has valency 1 (not 2), so Ca receives subscript 1 (omitted).',
      },
    ],
  },
  {
    id: 'trap-2',
    compoundName: 'Aluminium oxide',
    hint: 'Al³⁺ paired with O²⁻',
    cationId: 'Al',
    anionId: 'O',
    correctFormula: 'Al₂O₃',
    options: [
      {
        text: 'AlO',
        isCorrect: false,
        trapFeedback: 'Charges don’t cancel! (+3) + (−2) = +1 ≠ 0. Always criss-cross valencies 3 and 2.',
      },
      {
        text: 'Al₃O₂',
        isCorrect: false,
        trapFeedback: 'Subscripts swapped! Aluminium’s 3 goes to Oxygen and Oxygen’s 2 goes to Aluminium.',
      },
      {
        text: 'Al₂O₃',
        isCorrect: true,
        trapFeedback: 'Correct! 2(+3) + 3(−2) = +6 − 6 = 0, giving the lowest whole-number ratio Al₂O₃.',
      },
      {
        text: 'Al(O)₃',
        isCorrect: false,
        trapFeedback: 'O²⁻ is monoatomic, so brackets are not used—and Aluminium needs subscript 2.',
      },
    ],
  },
  {
    id: 'trap-3',
    compoundName: 'Ammonium sulphate',
    hint: 'Polyatomic cation NH₄⁺ paired with polyatomic anion SO₄²⁻',
    cationId: 'NH4',
    anionId: 'SO4',
    correctFormula: '(NH₄)₂SO₄',
    options: [
      {
        text: 'NH₄SO₄',
        isCorrect: false,
        trapFeedback: 'Unbalanced charge! NH₄⁺ is +1 while SO₄²⁻ is −2, so two NH₄⁺ ions are needed.',
      },
      {
        text: 'NH₄₂SO₄',
        isCorrect: false,
        trapFeedback: 'Missing Brackets Trap! Writing NH₄₂ looks like 42 hydrogens—enclose polyatomic NH₄⁺ in parentheses.',
      },
      {
        text: '(NH₄)₂SO₄',
        isCorrect: true,
        trapFeedback: 'Exact NCERT answer! Brackets around NH₄⁺ give 2(+1) + 1(−2) = 0; SO₄²⁻ needs no brackets since its subscript is 1.',
      },
      {
        text: '(NH₄)₂(SO₄)₁',
        isCorrect: false,
        trapFeedback: 'By IUPAC/NCERT convention, subscript 1 and brackets around a single polyatomic unit are omitted.',
      },
    ],
  },
  {
    id: 'trap-4',
    compoundName: 'Magnesium nitride',
    hint: 'Mg²⁺ paired with nitride ion N³⁻',
    cationId: 'Mg',
    anionId: 'N',
    correctFormula: 'Mg₃N₂',
    options: [
      {
        text: 'MgN',
        isCorrect: false,
        trapFeedback: 'Valencies differ! Mg is +2 and Nitride (N³⁻) is −3, so they do not combine 1:1.',
      },
      {
        text: 'Mg₂N₃',
        isCorrect: false,
        trapFeedback: 'Subscripts reversed! N³⁻’s valency 3 goes to Mg, and Mg²⁺’s valency 2 goes to N.',
      },
      {
        text: 'Mg₃N₂',
        isCorrect: true,
        trapFeedback: 'Correct! 3(+2) + 2(−3) = +6 − 6 = 0, giving Mg₃N₂.',
      },
      {
        text: 'Mg(NO₃)₂',
        isCorrect: false,
        trapFeedback: 'Name Trap! NO₃⁻ is Nitrate, whereas Nitride is the monoatomic N³⁻ ion.',
      },
    ],
  },
  {
    id: 'trap-5',
    compoundName: 'Magnesium oxide',
    hint: 'Mg²⁺ paired with O²⁻ (watch the ratio simplification!)',
    cationId: 'Mg',
    anionId: 'O',
    correctFormula: 'MgO',
    options: [
      {
        text: 'Mg₂O₂',
        isCorrect: false,
        trapFeedback: 'Unsimplified Ratio Trap! Both subscripts are divisible by 2—ionic formulas must always use the simplest whole-number ratio.',
      },
      {
        text: 'MgO',
        isCorrect: true,
        trapFeedback: 'Perfect! Criss-crossing gives Mg₂O₂, then dividing both subscripts by HCF 2 simplifies cleanly to MgO.',
      },
      {
        text: 'MgO₂',
        isCorrect: false,
        trapFeedback: 'Both ions have magnitude 2, so the ratio is 1:1, not 1:2.',
      },
      {
        text: 'Mg₂O',
        isCorrect: false,
        trapFeedback: 'Magnesium is divalent (+2), not monovalent (+1).',
      },
    ],
  },
];

const CHEAT_SHEET_CATIONS = [
  { symbol: 'Na⁺', name: 'Sodium', valency: '+1', note: 'Monovalent alkali metal' },
  { symbol: 'K⁺', name: 'Potassium', valency: '+1', note: 'Monovalent alkali metal' },
  { symbol: 'Ag⁺', name: 'Silver', valency: '+1', note: 'Common in AgCl / AgNO₃' },
  { symbol: 'NH₄⁺', name: 'Ammonium', valency: '+1', note: 'Only key polyatomic cation' },
  { symbol: 'Mg²⁺', name: 'Magnesium', valency: '+2', note: 'Alkaline earth metal' },
  { symbol: 'Ca²⁺', name: 'Calcium', valency: '+2', note: 'In CaO, Ca(OH)₂, CaCO₃' },
  { symbol: 'Zn²⁺', name: 'Zinc', valency: '+2', note: 'Always +2 in Class IX–X' },
  { symbol: 'Al³⁺', name: 'Aluminium', valency: '+3', note: 'Trivalent cation' },
];

const CHEAT_SHEET_ANIONS = [
  { symbol: 'Cl⁻', name: 'Chloride', valency: '−1', note: 'Monoatomic halide' },
  { symbol: 'OH⁻', name: 'Hydroxide', valency: '−1', note: 'Polyatomic (needs brackets if >1)' },
  { symbol: 'NO₃⁻', name: 'Nitrate', valency: '−1', note: 'Polyatomic (e.g. Pb(NO₃)₂)' },
  { symbol: 'O²⁻', name: 'Oxide', valency: '−2', note: 'Simplifies with +2 cations' },
  { symbol: 'CO₃²⁻', name: 'Carbonate', valency: '−2', note: 'Polyatomic (e.g. Na₂CO₃)' },
  { symbol: 'SO₄²⁻', name: 'Sulphate', valency: '−2', note: 'Polyatomic (e.g. Al₂(SO₄)₃)' },
  { symbol: 'PO₄³⁻', name: 'Phosphate', valency: '−3', note: 'Trivalent polyatomic anion' },
];

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function formatIonWithSubscript(ion: IonOption, sub: number): string {
  if (sub === 1) return ion.baseLatex;
  if (ion.polyatomic) return `(${ion.baseLatex})_{${sub}}`;
  return `${ion.baseLatex}_{${sub}}`;
}

export interface CrissCrossFormulaWidgetProps {
  initialCationId?: string;
  initialAnionId?: string;
}

export const CrissCrossFormulaWidget: React.FC<CrissCrossFormulaWidgetProps> = ({
  initialCationId = 'Al',
  initialAnionId = 'SO4',
}) => {
  const [activeMode, setActiveMode] = useState<'sandbox' | 'quiz' | 'cheatsheet'>('sandbox');
  const [cationId, setCationId] = useState<string>(initialCationId);
  const [anionId, setAnionId] = useState<string>(initialAnionId);
  const [activeStep, setActiveStep] = useState<number>(4);

  // Quiz State
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setCationId(initialCationId);
    setAnionId(initialAnionId);
  }, [initialCationId, initialAnionId]);

  // Brief step animation whenever the user picks a new ion pair
  useEffect(() => {
    setActiveStep(1);
    const t1 = window.setTimeout(() => setActiveStep(2), 260);
    const t2 = window.setTimeout(() => setActiveStep(3), 520);
    const t3 = window.setTimeout(() => setActiveStep(4), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [cationId, anionId]);

  const cation = CATIONS.find((c) => c.id === cationId) || CATIONS[0];
  const anion = ANIONS.find((a) => a.id === anionId) || ANIONS[0];

  const rawCatSub = anion.valency;
  const rawAnSub = cation.valency;
  const factor = gcd(rawCatSub, rawAnSub);
  const finalCatSub = rawCatSub / factor;
  const finalAnSub = rawAnSub / factor;

  const rawFormulaLatex = `${formatIonWithSubscript(cation, rawCatSub)}${formatIonWithSubscript(anion, rawAnSub)}`;
  const finalFormulaLatex = `${formatIonWithSubscript(cation, finalCatSub)}${formatIonWithSubscript(anion, finalAnSub)}`;
  const usedParentheses =
    (cation.polyatomic && finalCatSub > 1) || (anion.polyatomic && finalAnSub > 1);
  const compoundName = `${cation.name} ${anion.name}`;

  const totalPosCharge = finalCatSub * cation.valency;
  const totalNegCharge = finalAnSub * anion.valency;

  // Formula Unit Mass Calculation
  const catContribution = finalCatSub * cation.massU;
  const anContribution = finalAnSub * anion.massU;
  const totalMassU = catContribution + anContribution;
  const massLatex = `${finalCatSub}(${cation.massExpr}) + ${finalAnSub}(${anion.massExpr}) = ${catContribution} + ${anContribution} = ${totalMassU}\\;\\text{u}`;

  // Quiz Helpers
  const currentQ = EXAM_TRAP_QUESTIONS[quizIdx];
  const selectedOptIdx = quizAnswers[currentQ.id];
  const isQAnswered = selectedOptIdx !== undefined;
  const quizScore = EXAM_TRAP_QUESTIONS.filter(
    (q) => quizAnswers[q.id] !== undefined && q.options[quizAnswers[q.id]].isCorrect
  ).length;

  return (
    <div className="rounded-[24px] border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] p-4 sm:p-6 space-y-5">
      {/* Header + 3 Clean Pill Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
            Class IX Exploration · Ch. 9 Formula Studio
          </div>
          <h4 className="mt-0.5 text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
            Criss-Cross Formula Builder
          </h4>
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] self-start">
          {[
            { id: 'sandbox', label: 'Sandbox' },
            { id: 'quiz', label: 'Exam Trap Quiz' },
            { id: 'cheatsheet', label: 'Ion Cheat Sheet' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveMode(tab.id as 'sandbox' | 'quiz' | 'cheatsheet')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === tab.id
                  ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: SANDBOX MODE                                               */}
      {/* ================================================================= */}
      {activeMode === 'sandbox' && (
        <div className="space-y-5">
          {/* Selector Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                1. Positive Ion (Cation)
              </div>
              <div className="grid grid-cols-3 gap-2">
                {CATIONS.map((c) => {
                  const active = c.id === cation.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCationId(c.id)}
                      className={`p-2 rounded-2xl text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C2410C] text-white border-[#C2410C]'
                          : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#C2410C]/60'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold">{c.symbolDisplay}</div>
                      <div
                        className={`text-[10px] mt-0.5 truncate ${
                          active ? 'text-orange-100' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {c.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                2. Negative Ion (Anion)
              </div>
              <div className="grid grid-cols-4 gap-2">
                {ANIONS.map((a) => {
                  const active = a.id === anion.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAnionId(a.id)}
                      className={`p-2 rounded-2xl text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#1D4ED8]/60'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold">{a.symbolDisplay}</div>
                      <div
                        className={`text-[10px] mt-0.5 truncate ${
                          active ? 'text-blue-100' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {a.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4-Step Animated Criss-Cross Stepper */}
          <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                4-Step Criss-Cross Derivation
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveStep(1);
                  window.setTimeout(() => setActiveStep(2), 260);
                  window.setTimeout(() => setActiveStep(3), 520);
                  window.setTimeout(() => setActiveStep(4), 780);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Replay Steps</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                {
                  step: 1,
                  label: '1. Ions & Charges',
                  latex: `${cation.chargeLatex},\\; ${anion.chargeLatex}`,
                  caption: `Valencies: ${cation.valency} & ${anion.valency}`,
                },
                {
                  step: 2,
                  label: '2. Criss-Cross',
                  latex: rawFormulaLatex,
                  caption: `Swap |${anion.valency}| → cat, |${cation.valency}| → an`,
                },
                {
                  step: 3,
                  label: '3. Simplify Ratio',
                  latex:
                    factor > 1
                      ? `${rawFormulaLatex} \\xrightarrow{\\div ${factor}} ${finalFormulaLatex}`
                      : `\\text{HCF}(${rawCatSub},${rawAnSub}) = 1`,
                  caption:
                    factor > 1
                      ? `Divisible by ${factor} → (${finalCatSub}:${finalAnSub})`
                      : 'Already simplest ratio',
                },
                {
                  step: 4,
                  label: '4. Final + Brackets',
                  latex: finalFormulaLatex,
                  caption: usedParentheses
                    ? 'Brackets wrap polyatomic ion'
                    : 'No brackets required',
                },
              ].map((s) => {
                const reached = activeStep >= s.step;
                const isFinal = s.step === 4 && reached;
                return (
                  <div
                    key={s.step}
                    className={`p-3 rounded-2xl border transition-all duration-200 ${
                      isFinal
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-[#047857]'
                        : reached
                        ? 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B]'
                        : 'bg-[#FAF8F6]/40 dark:bg-[#121316]/40 border-[#E5E0D8]/50 opacity-45'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-semibold text-stone-500 dark:text-stone-400">
                      {s.label}
                    </div>
                    <div className="my-2 overflow-x-auto min-h-[28px] flex items-center">
                      <MathTex tex={s.latex} />
                    </div>
                    <div className="text-[11px] text-stone-600 dark:text-stone-400 leading-snug">
                      {s.caption}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Charge Balance + Formula Unit Mass Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Live Charge Balance Visual */}
            <div className="lg:col-span-6 rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                  Live Charge Balance
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-[#047857] dark:text-emerald-400 text-[11px] font-mono font-semibold">
                  Net Charge = 0
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-2xl bg-orange-50/70 dark:bg-orange-950/25 border border-orange-200/80 dark:border-orange-900/50">
                  <div className="text-[10px] font-mono uppercase text-[#C2410C] dark:text-amber-400 font-semibold">
                    Total Positive
                  </div>
                  <div className="mt-1 text-base font-mono font-bold text-[#C2410C] dark:text-amber-300 tabular-nums">
                    {finalCatSub} × (+{cation.valency}) = +{totalPosCharge}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {Array.from({ length: finalCatSub }).map((_, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full bg-[#C2410C] text-white text-[10px] font-mono font-semibold"
                      >
                        {cation.symbolDisplay}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/80 dark:border-blue-900/50">
                  <div className="text-[10px] font-mono uppercase text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                    Total Negative
                  </div>
                  <div className="mt-1 text-base font-mono font-bold text-[#1D4ED8] dark:text-blue-300 tabular-nums">
                    {finalAnSub} × (−{anion.valency}) = −{totalNegCharge}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {Array.from({ length: finalAnSub }).map((_, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full bg-[#1D4ED8] text-white text-[10px] font-mono font-semibold"
                      >
                        {anion.symbolDisplay}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs font-mono text-stone-600 dark:text-stone-300 text-center pt-1 tabular-nums">
                (+{totalPosCharge}) + (−{totalNegCharge}) = 0 · Electrically Neutral ({compoundName})
              </div>
            </div>

            {/* Live Formula Unit Mass Calculator */}
            <div className="lg:col-span-6 rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                  Formula Unit Mass Calculator
                </span>
                <span className="text-sm font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                  {totalMassU} u
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
                <MathTex tex={massLatex} block />
              </div>

              <div className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Sum of NCERT atomic masses for <strong>{compoundName}</strong> ({finalCatSub} × {cation.name} [{cation.massU} u] + {finalAnSub} × {anion.name} [{anion.massU} u]).
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: EXAM TRAP QUIZ (5-QUESTION RAPID DRILL)                    */}
      {/* ================================================================= */}
      {activeMode === 'quiz' && (
        <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#C2410C] dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                CBSE TRAP DRILL · QUESTION {quizIdx + 1} OF {EXAM_TRAP_QUESTIONS.length}
              </span>
            </span>
            <span className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
              Score: {quizScore}/{Object.keys(quizAnswers).length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {EXAM_TRAP_QUESTIONS.map((q, idx) => {
              const aIdx = quizAnswers[q.id];
              const answered = aIdx !== undefined;
              const right = answered && q.options[aIdx].isCorrect;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuizIdx(idx)}
                  aria-label={`Question ${idx + 1}`}
                  className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                    answered
                      ? right
                        ? 'bg-[#047857]'
                        : 'bg-[#C2410C]'
                      : idx === quizIdx
                      ? 'bg-[#1D4ED8] dark:bg-[#60A5FA]'
                      : 'bg-[#E5E0D8] dark:bg-[#2E323B]'
                  }`}
                />
              );
            })}
          </div>

          <div className="space-y-1">
            <div className="text-xs text-stone-500 dark:text-stone-400">
              Select the exact CBSE-scoring chemical formula for:
            </div>
            <h5 className="text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {currentQ.compoundName}
            </h5>
            <div className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
              Hint: {currentQ.hint}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {currentQ.options.map((opt, idx) => {
              const chosen = selectedOptIdx === idx;
              let cls =
                'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400';
              if (isQAnswered) {
                if (opt.isCorrect) {
                  cls =
                    'bg-emerald-50 dark:bg-emerald-950/40 border-[#047857] text-[#047857] dark:text-emerald-300';
                } else if (chosen && !opt.isCorrect) {
                  cls =
                    'bg-orange-50 dark:bg-orange-950/40 border-[#C2410C] text-[#C2410C] dark:text-orange-300';
                } else {
                  cls =
                    'bg-[#FAF8F6]/50 dark:bg-[#121316]/50 border-[#E5E0D8] dark:border-[#2E323B] text-stone-400';
                }
              }

              return (
                <button
                  key={opt.text}
                  type="button"
                  onClick={() =>
                    setQuizAnswers((prev) =>
                      prev[currentQ.id] !== undefined ? prev : { ...prev, [currentQ.id]: idx }
                    )
                  }
                  className={`min-h-[52px] px-4 py-3 rounded-2xl border font-mono font-bold text-sm sm:text-base flex items-center justify-between gap-2 transition-colors cursor-pointer ${cls}`}
                >
                  <span>{opt.text}</span>
                  {isQAnswered && opt.isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {isQAnswered && chosen && !opt.isCorrect && (
                    <XCircle className="w-4 h-4 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {isQAnswered && (
            <div className="p-4 rounded-2xl bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-2">
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {currentQ.options[selectedOptIdx].trapFeedback}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCationId(currentQ.cationId);
                  setAnionId(currentQ.anionId);
                  setActiveMode('sandbox');
                }}
                className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>Inspect {currentQ.correctFormula} step-by-step in Sandbox</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B]">
            <button
              type="button"
              onClick={() => {
                setQuizAnswers({});
                setQuizIdx(0);
              }}
              className="px-3.5 py-2 rounded-full text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] cursor-pointer"
            >
              Reset Drill
            </button>
            {quizIdx < EXAM_TRAP_QUESTIONS.length - 1 ? (
              <button
                type="button"
                onClick={() => setQuizIdx((i) => i + 1)}
                className="px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Trap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="text-xs font-mono font-semibold text-[#047857] dark:text-emerald-400">
                Drill Complete · {quizScore}/5 Mastered
              </span>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: ION CHEAT SHEET (15 MOST-TESTED CBSE IONS)                 */}
      {/* ================================================================= */}
      {activeMode === 'cheatsheet' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden">
            <div className="px-4 py-3 bg-[#F2EFEA] dark:bg-[#23262E] border-b border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#C2410C] dark:text-amber-400">
              8 HIGH-YIELD CBSE CATIONS (+)
            </div>
            <div className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B]">
              {CHEAT_SHEET_CATIONS.map((item) => (
                <div
                  key={item.symbol}
                  className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-12 py-1 rounded-xl bg-orange-50 dark:bg-orange-950/35 text-[#C2410C] dark:text-amber-300 font-mono font-bold text-center shrink-0">
                      {item.symbol}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                        {item.note}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-stone-500 tabular-nums shrink-0">
                    {item.valency}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden">
            <div className="px-4 py-3 bg-[#F2EFEA] dark:bg-[#23262E] border-b border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              7 HIGH-YIELD CBSE ANIONS &amp; POLYATOMICS (−)
            </div>
            <div className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B]">
              {CHEAT_SHEET_ANIONS.map((item) => (
                <div
                  key={item.symbol}
                  className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-14 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/35 text-[#1D4ED8] dark:text-blue-300 font-mono font-bold text-center shrink-0">
                      {item.symbol}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                        {item.note}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-stone-500 tabular-nums shrink-0">
                    {item.valency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
