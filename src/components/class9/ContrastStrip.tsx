import React from 'react';
import { ContrastComparison } from '../../types/chemistry';
import { ExamKeywordText } from './ExamKeywordText';

interface ContrastStripProps {
  comparisons: ContrastComparison[];
}

export const ContrastStrip: React.FC<ContrastStripProps> = ({ comparisons }) => {
  return (
    <div className="space-y-4 max-w-full">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
          FREQUENTLY CONFUSED · SIDE-BY-SIDE CONTRAST STRIP
        </div>
        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
          {comparisons.length} High-Frequency Board Distinctions
        </span>
      </div>

      <div className="space-y-4">
        {comparisons.map((item) => (
          <div
            key={item.id}
            className="max-w-full overflow-hidden border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E7E4DF] dark:divide-[#2E323B]">
              {/* Left side */}
              <div className="p-4 sm:p-5 min-w-0">
                <div className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                  A · <ExamKeywordText text={item.leftTitle} active={false} />
                </div>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                  {item.leftPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-stone-400 font-mono text-xs mt-0.5 shrink-0">—</span>
                      <span className="min-w-0">
                        <ExamKeywordText text={pt} active={false} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right side */}
              <div className="p-4 sm:p-5 min-w-0">
                <div className="text-xs font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                  B · <ExamKeywordText text={item.rightTitle} active={false} />
                </div>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                  {item.rightPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-stone-400 font-mono text-xs mt-0.5 shrink-0">—</span>
                      <span className="min-w-0">
                        <ExamKeywordText text={pt} active={false} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-3 bg-[#FBF9F6] dark:bg-[#121316] border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono text-[#047857] dark:text-emerald-400">
              CBSE Distinction Anchor: <ExamKeywordText text={item.examTakeaway} active={false} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
