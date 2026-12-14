import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { MathTex } from './MathTex';

interface DailyBriefModalProps {
  open: boolean;
  onClose: () => void;
}

type BriefCardKind = 'formula' | 'reaction' | 'color-clue' | 'give-reason' | 'mcq';

interface DailyRevisionCard {
  id: string;
  kind: BriefCardKind;
  tag: string;
  wing: string;
  title: string;
  prompt: string;
  promptLatex?: string;
  swatchGradient?: [string, string];
  swatchLabel?: string;
  /** For instant-reveal cards (Cards 1–4) */
  revealLabel?: string;
  answerLatex?: string;
  answerText?: string;
  boardTip?: string;
  /** For Rapid MCQ (Card 5) */
  options?: string[];
  correctIndex?: number;
  explanation?: string;
}

const DAILY_REVISION_DECK: DailyRevisionCard[] = [
  {
    id: 'brief-formula',
    kind: 'formula',
    tag: 'Card 1 · Formula Recall',
    wing: 'Class XII · Electrochemistry',
    title: 'Nernst Equation at 298 K',
    prompt:
      'State the Nernst equation for a galvanic cell at 298 K, and predict the cell potential when the reaction quotient Q = 1.',
    promptLatex: 'E_{\\text{cell}} = \\; ?',
    revealLabel: 'Reveal Formula & Insight',
    answerLatex:
      'E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{0.0591}{n}\\log Q',
    answerText:
      'When [Anode ion] = [Cathode ion] (so Q = 1 and log 1 = 0), the logarithmic correction vanishes and the cell potential equals standard potential E°(cell).',
    boardTip: 'Always double-check n (moles of electrons transferred) — e.g., n = 2 for Daniell cell (Zn/Cu).',
  },
  {
    id: 'brief-reaction',
    kind: 'reaction',
    tag: 'Card 2 · Named Reaction',
    wing: 'Class XII · Phenols (Ch 7)',
    title: 'Reimer–Tiemann Reaction',
    prompt:
      'What major ortho-substituted aromatic aldehyde forms when phenol is warmed with chloroform and aqueous NaOH followed by acidification?',
    promptLatex:
      '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{(1)\\ \\text{CHCl}_3 + \\text{aq. NaOH},\\ 340\\text{ K}\\;\\; (2)\\ \\text{H}^+} \\; ?',
    revealLabel: 'Reveal Product & Electrophile',
    answerLatex:
      'o\\text{-HO–C}_6\\text{H}_4\\text{–CHO}\\;(\\text{Salicylaldehyde / 2-Hydroxybenzaldehyde})',
    answerText:
      'The attacking electrophile is neutral dichlorocarbene (:CCl₂). The ortho isomer dominates due to intramolecular hydrogen bonding.',
    boardTip: 'Board trap: replacing CHCl₃ with CCl₄ yields salicylic acid instead of salicylaldehyde!',
  },
  {
    id: 'brief-color',
    kind: 'color-clue',
    tag: 'Card 3 · Colour & Observation Clue',
    wing: 'Class XII · d-Block & Coordination',
    title: 'Permanganate Ion (MnO₄⁻) Self-Indicator',
    prompt:
      'Manganese in KMnO₄ is in its +7 state with 3d⁰ configuration (zero unpaired d-electrons). Why is it still intensely deep purple, and what happens in acidic titration against oxalic acid?',
    swatchGradient: ['#7E22CE', '#A855F7'],
    swatchLabel: 'Deep Permanganate Violet → Colourless Mn²⁺',
    revealLabel: 'Reveal Electronic Origin',
    answerLatex:
      '2\\text{MnO}_4^-(\\text{Violet}) + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\xrightarrow{333\\text{ K}} 2\\text{Mn}^{2+}(\\text{Colourless}) + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}',
    answerText:
      'Its vivid violet colour arises from Ligand-to-Metal Charge Transfer (LMCT) from filled O²⁻ 2p orbitals into empty Mn 3d orbitals — NOT d–d transitions.',
    boardTip: 'Never write "d–d transition" for KMnO₄ or K₂Cr₂O₇; both are 3d⁰ LMCT complexes.',
  },
  {
    id: 'brief-reason',
    kind: 'give-reason',
    tag: 'Card 4 · Board Give-Reason',
    wing: 'Class XII · Alcohols & Phenols',
    title: 'Steam Volatility of o-Nitrophenol vs. p-Nitrophenol',
    prompt:
      'Why is ortho-nitrophenol steam volatile with a lower boiling point, whereas para-nitrophenol is much less volatile and separated cleanly by steam distillation?',
    revealLabel: 'Reveal Scoring Board Answer',
    answerText:
      'o-Nitrophenol forms intramolecular hydrogen bonding (a chelate ring within the same molecule), reducing intermolecular attraction and making it steam volatile. p-Nitrophenol forms extensive intermolecular hydrogen bonding between neighbouring molecules, causing molecular association and a much higher boiling point.',
    boardTip: 'Underline both keywords in your Board paper: "intramolecular H-bonding" vs. "intermolecular H-bonding".',
  },
  {
    id: 'brief-mcq',
    kind: 'mcq',
    tag: 'Card 5 · Rapid MCQ',
    wing: 'Class XII · Haloalkanes (Ch 6)',
    title: 'SN1 Reactivity Order Check',
    prompt: 'Which alkyl halide undergoes SN1 solvolysis in aqueous ethanol the fastest?',
    promptLatex: '\\text{Rate}_{\\text{SN1}} = k[\\text{R–X}]',
    options: [
      'CH₃Br (Methyl bromide)',
      'CH₃CH₂Br (1° Ethyl bromide)',
      '(CH₃)₂CHBr (2° Isopropyl bromide)',
      '(CH₃)₃CBr (3° tert-Butyl bromide)',
    ],
    correctIndex: 3,
    explanation:
      'SN1 proceeds through a planar carbocation intermediate. The 3° tert-butyl carbocation (CH₃)₃C⁺ is maximally stabilized by +I effect and 9 hyperconjugating α-hydrogens (3° > 2° > 1°).',
  },
];

export const DailyBriefModal: React.FC<DailyBriefModalProps> = ({ open, onClose }) => {
  const [index, setIndex] = useState(0);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(DAILY_REVISION_DECK.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const card = DAILY_REVISION_DECK[index];
  const isRevealed =
    card.kind === 'mcq' ? selectedMcq !== null : Boolean(revealedIds[card.id]);

  const completedCount = DAILY_REVISION_DECK.filter((c) =>
    c.kind === 'mcq' ? selectedMcq !== null : Boolean(revealedIds[c.id])
  ).length;

  const goPrev = () => setIndex((i) => Math.max(0, i - 1));
  const goNext = () => setIndex((i) => Math.min(DAILY_REVISION_DECK.length - 1, i + 1));

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -45) goNext();
    if (dx > 45) goPrev();
    touchStartX.current = null;
  };

  const resetDeck = () => {
    setRevealedIds({});
    setSelectedMcq(null);
    setIndex(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daily Chemistry Brief 5-Card Revision Deck"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#FAF8F6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top Progress Header */}
        <div className="px-5 pt-5 pb-4 border-b border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DAILY CHEMISTRY BRIEF</span>
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 tabular-nums">
              Card {index + 1} of {DAILY_REVISION_DECK.length} · {completedCount}/5 Completed
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Daily Brief"
            className="min-h-[44px] min-w-[44px] rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#121316] text-stone-600 dark:text-stone-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5-segment progress bar */}
        <div className="px-5 pt-4 flex items-center gap-1.5">
          {DAILY_REVISION_DECK.map((c, idx) => {
            const done = c.kind === 'mcq' ? selectedMcq !== null : Boolean(revealedIds[c.id]);
            const isCurrent = idx === index;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Go to brief card ${idx + 1}: ${c.tag}`}
                className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                  done
                    ? 'bg-[#047857] dark:bg-emerald-400'
                    : isCurrent
                    ? 'bg-[#1D4ED8] dark:bg-[#60A5FA]'
                    : 'bg-[#E5E0D8] dark:bg-[#2E323B]'
                }`}
              />
            );
          })}
        </div>

        {/* Active Card Body */}
        <div className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#F2EFEA] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E5E0D8] dark:border-[#2E323B]">
              {card.tag}
            </span>
            <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
              {card.wing}
            </span>
          </div>

          <h3 className="text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] leading-snug">
            {card.title}
          </h3>

          {card.swatchGradient && (
            <div
              className="rounded-2xl px-4 py-3 text-white flex items-center justify-between gap-2 shadow-sm"
              style={{
                background: `linear-gradient(135deg, ${card.swatchGradient[0]}, ${card.swatchGradient[1]})`,
              }}
            >
              <span className="text-xs font-mono font-semibold">{card.swatchLabel}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/25">
                Lab Clue
              </span>
            </div>
          )}

          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            {card.prompt}
          </p>

          {card.promptLatex && (
            <div className="p-3.5 rounded-[20px] bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]">
              <MathTex tex={card.promptLatex} block />
            </div>
          )}

          {/* Cards 1–4: Instant Reveal Interaction */}
          {card.kind !== 'mcq' ? (
            !isRevealed ? (
              <button
                type="button"
                onClick={() => setRevealedIds((prev) => ({ ...prev, [card.id]: true }))}
                className="w-full min-h-[48px] px-5 py-3 rounded-[20px] bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{card.revealLabel || 'Instant Reveal'}</span>
              </button>
            ) : (
              <div className="space-y-3 rounded-[22px] bg-white dark:bg-[#121316] border border-[#047857]/40 dark:border-emerald-500/40 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Board Answer</span>
                </div>

                {card.answerLatex && (
                  <div className="p-3 rounded-xl bg-[#FAF8F6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B]">
                    <MathTex tex={card.answerLatex} block />
                  </div>
                )}

                {card.answerText && (
                  <p className="text-xs sm:text-sm text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
                    {card.answerText}
                  </p>
                )}

                {card.boardTip && (
                  <p className="pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] text-xs text-[#9A4B16] dark:text-[#F2B57A] leading-relaxed">
                    <strong className="font-semibold">Board Tip:</strong> {card.boardTip}
                  </p>
                )}
              </div>
            )
          ) : (
            /* Card 5: Rapid MCQ */
            <>
              <div className="space-y-2.5">
                {card.options?.map((opt, optIdx) => {
                  const isSelected = selectedMcq === optIdx;
                  const isRight = optIdx === card.correctIndex;
                  const answered = selectedMcq !== null;
                  let styleClass =
                    'bg-white dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400';
                  if (answered) {
                    if (isRight) {
                      styleClass =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-[#047857] text-[#047857] dark:text-emerald-300';
                    } else if (isSelected && !isRight) {
                      styleClass =
                        'bg-orange-50 dark:bg-orange-950/40 border-[#C2410C] text-[#C2410C] dark:text-orange-300';
                    } else {
                      styleClass =
                        'bg-white/60 dark:bg-[#121316]/60 border-[#E5E0D8] dark:border-[#2E323B] text-stone-400 dark:text-stone-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setSelectedMcq((prev) => (prev !== null ? prev : optIdx))}
                      className={`w-full min-h-[44px] px-4 py-3 rounded-[18px] border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {answered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {answered && isSelected && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedMcq !== null && card.explanation && (
                <div className="p-4 rounded-[20px] bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF] mr-1">
                    {selectedMcq === card.correctIndex ? 'Correct —' : 'Review —'}
                  </span>
                  {card.explanation}
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Swipe Navigation Footer */}
        <div className="px-5 py-4 border-t border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            className="min-h-[44px] px-4 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#121316] text-xs font-medium text-[#1A1918] dark:text-[#F5F3EF] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {index < DAILY_REVISION_DECK.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="min-h-[44px] px-5 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={resetDeck}
              className="min-h-[44px] px-5 py-2 rounded-full bg-[#047857] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Deck ({completedCount}/5)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
