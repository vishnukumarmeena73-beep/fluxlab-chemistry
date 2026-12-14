import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { MathTex } from '../MathTex';

interface RecallEquationBoxProps {
  latex: string;
  hideProducts: boolean;
  className?: string;
}

interface SplitReaction {
  lhs: string;
  rhsWithArrow: string;
}

/**
 * Splits a LaTeX chemical equation cleanly before its primary reaction arrow
 * so that reactants remain visible while reaction conditions & products can be blurred.
 */
function splitChemicalEquation(latex: string): SplitReaction | null {
  const arrowPatterns = [
    '\\xrightarrow',
    '\\xrightleftharpoons',
    '\\longrightarrow',
    '\\rightleftharpoons',
    '\\rightarrow',
    '\\to ',
  ];

  let earliestIdx = -1;
  for (const token of arrowPatterns) {
    const idx = latex.indexOf(token);
    if (idx > 0 && (earliestIdx === -1 || idx < earliestIdx)) {
      earliestIdx = idx;
    }
  }

  if (earliestIdx !== -1) {
    const lhs = latex.slice(0, earliestIdx).trim();
    const rhsWithArrow = latex.slice(earliestIdx).trim();

    if (lhs && rhsWithArrow) {
      let depth = 0;
      for (const ch of lhs) {
        if (ch === '{') depth++;
        if (ch === '}') depth--;
      }
      if (depth === 0) {
        return { lhs, rhsWithArrow };
      }
    }
  }

  // Fallback for mathematical formulas (e.g., Mass % = (Mass of solute / Mass of solution) × 100)
  // Find the first top-level '=' outside braces
  let braceDepth = 0;
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i];
    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth--;
    else if (ch === '=' && braceDepth === 0 && i > 0 && i < latex.length - 1) {
      const lhs = latex.slice(0, i).trim();
      const rhsWithArrow = latex.slice(i).trim();
      if (lhs && rhsWithArrow) {
        return { lhs, rhsWithArrow };
      }
    }
  }

  return null;
}

export const RecallEquationBox: React.FC<RecallEquationBoxProps> = ({
  latex,
  hideProducts,
  className = '',
}) => {
  const [revealed, setRevealed] = useState(false);

  // Reset local reveal whenever the global Hide Products toggle changes or latex changes
  useEffect(() => {
    setRevealed(false);
  }, [hideProducts, latex]);

  const split = useMemo(() => splitChemicalEquation(latex), [latex]);
  const isBlurred = hideProducts && Boolean(split) && !revealed;

  if (!hideProducts || !split) {
    return (
      <div className={`overflow-x-auto ${className}`}>
        <MathTex tex={latex} block />
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setRevealed((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setRevealed((prev) => !prev);
        }
      }}
      aria-label={isBlurred ? 'Click to reveal reaction conditions and products' : 'Click to hide products again'}
      className={`group relative overflow-x-auto cursor-pointer transition-colors rounded-sm ${className}`}
    >
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-1.5 px-2 min-h-[44px]">
        <span className="inline-flex items-center">
          <MathTex tex={split.lhs} />
        </span>

        <span className="relative inline-flex items-center">
          <span
            className={`transition-all duration-300 ${
              isBlurred ? 'blur-[6px] select-none opacity-55' : 'blur-0 opacity-100'
            }`}
          >
            <MathTex tex={split.rhsWithArrow} />
          </span>

          {isBlurred && (
            <span className="no-print absolute inset-0 flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1918]/90 dark:bg-[#F5F3EF]/95 text-[#FBF9F6] dark:text-[#121316] text-[10px] font-mono uppercase tracking-wider shadow-sm group-hover:scale-[1.03] transition-transform">
                <Eye className="w-3 h-3" />
                Click to reveal
              </span>
            </span>
          )}
        </span>
      </div>

      {!isBlurred && (
        <div className="no-print flex justify-end pt-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-stone-400 group-hover:text-stone-600 dark:group-hover:text-stone-200 transition-colors">
            <EyeOff className="w-3 h-3" />
            Revealed · click to mask again
          </span>
        </div>
      )}
    </div>
  );
};
