import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { MasteryCheckQuestion } from '../../types/chemistry';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from './ExamKeywordText';

interface RapidMasteryCheckProps {
  chapterId: string;
  questions: MasteryCheckQuestion[];
}

export const RapidMasteryCheck: React.FC<RapidMasteryCheckProps> = ({ chapterId, questions }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedAnswers({});
  }, [chapterId]);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (qId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            5-QUESTION RAPID MASTERY CHECK · CBSE PATTERN
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            1 Assertion–Reason · 1 Case-Based · 1 Formula/Numerical · 2 Conceptual — click any option for instant step-by-step analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
            Score: {correctCount} / {questions.length} ({answeredCount} attempted)
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <div
              key={q.id}
              className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-widest">
                <span className="text-[#C2410C] dark:text-amber-400 font-semibold">
                  Q{String(qIdx + 1).padStart(2, '0')} · {q.category}
                </span>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isCorrect
                        ? 'text-[#047857] dark:text-emerald-400'
                        : 'text-[#C2410C] dark:text-amber-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> CORRECT
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> REVIEW EXPLANATION
                      </>
                    )}
                  </span>
                )}
              </div>

              {q.caseContext && (
                <div className="p-3.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500 block mb-1">
                    Experimental Observation
                  </span>
                  <ExamKeywordText text={q.caseContext} active={false} />
                </div>
              )}

              {q.assertion && q.reason && (
                <div className="p-3.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                  <p>
                    <strong className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">Assertion (A): </strong>
                    <ExamKeywordText text={q.assertion} active={false} />
                  </p>
                  <p>
                    <strong className="font-mono text-xs text-[#C2410C] dark:text-amber-400">Reason (R): </strong>
                    <ExamKeywordText text={q.reason} active={false} />
                  </p>
                </div>
              )}

              <p className="text-sm font-medium text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
                <ExamKeywordText text={q.prompt} active={false} />
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isSelected = chosen === oIdx;
                  const isAnswerOption = oIdx === q.correctIndex;
                  let optionStyle =
                    'border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500';

                  if (isAnswered) {
                    if (isAnswerOption) {
                      optionStyle =
                        'border-[#047857] dark:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-[#1A1918] dark:text-emerald-100';
                    } else if (isSelected && !isAnswerOption) {
                      optionStyle =
                        'border-[#C2410C] dark:border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 text-[#1A1918] dark:text-amber-100';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`text-left p-3 border text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${optionStyle}`}
                    >
                      <span className="font-mono text-xs font-semibold text-stone-500 dark:text-stone-400 shrink-0 mt-0.5">
                        ({String.fromCharCode(65 + oIdx)})
                      </span>
                      <span className="leading-snug">
                        <ExamKeywordText text={opt} active={false} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Step-by-Step Board Explanation
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                    {q.explanation.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-mono text-[11px] text-stone-400 mt-0.5 tabular-nums">
                          {sIdx + 1}.
                        </span>
                        <span>
                          <ExamKeywordText text={step} active={false} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {q.equationLatex && (
                    <div className="p-3 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                      <MathTex tex={q.equationLatex} block />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
