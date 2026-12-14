import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { InquiryFlipCard } from '../../types/chemistry';
import { ExamKeywordText } from './ExamKeywordText';

interface InquiryFlipCardsProps {
  cards: InquiryFlipCard[];
  heading?: string;
}

export const InquiryFlipCards: React.FC<InquiryFlipCardsProps> = ({
  cards,
  heading = '“WHY?” INQUIRY CARDS · CBSE CONCEPTUAL REASONING',
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
          {heading}
        </div>
        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
          Click any card to reveal CBSE scoring explanation
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {cards.map((card) => {
          const isFlipped = !!flippedIds[card.id];
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              aria-pressed={isFlipped}
              className={`group text-left p-5 border transition-colors duration-200 flex flex-col justify-between min-h-[215px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                isFlipped
                  ? 'bg-[#1A1918] text-[#FBF9F6] border-[#1A1918] dark:bg-[#23262E] dark:text-[#F5F3EF] dark:border-[#3A3F4B]'
                  : 'bg-[#FBF9F6] text-[#1A1918] border-[#E7E4DF] hover:border-stone-400 dark:bg-[#121316] dark:text-[#F5F3EF] dark:border-[#2E323B] dark:hover:border-stone-500'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-widest">
                  <span
                    className={
                      isFlipped
                        ? 'text-amber-300 dark:text-amber-400'
                        : 'text-[#C2410C] dark:text-amber-400'
                    }
                  >
                    {card.promptNumber} · {isFlipped ? 'CBSE ANSWER' : card.contextTag}
                  </span>
                  <RotateCw
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                      isFlipped
                        ? 'rotate-180 text-stone-300'
                        : 'text-stone-400 group-hover:text-stone-700 dark:group-hover:text-stone-200'
                    }`}
                  />
                </div>

                {!isFlipped ? (
                  <p className="mt-3 text-sm sm:text-[15px] font-display font-semibold leading-snug text-[#1A1918] dark:text-[#F5F3EF]">
                    <ExamKeywordText text={card.question} active={false} />
                  </p>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    <p className="text-xs sm:text-sm leading-relaxed text-[#F5F3EF] dark:text-stone-200">
                      <ExamKeywordText text={card.answer} active={false} />
                    </p>
                    <div className="pt-2 border-t border-white/15 text-[11px] font-mono text-emerald-300 dark:text-emerald-400">
                      Keywords: {card.cbseKeywords}
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`mt-4 pt-2.5 border-t text-[11px] font-mono ${
                  isFlipped
                    ? 'border-white/15 text-stone-300'
                    : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-500 dark:text-stone-400'
                }`}
              >
                {isFlipped ? 'Click to return to question' : 'Tap to reveal CBSE explanation →'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
