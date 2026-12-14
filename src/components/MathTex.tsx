import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  block?: boolean;
  className?: string;
}

/**
 * Defensive sanitizer preventing stray unescaped `&` inside `\text{...}` or
 * unescaped `%` characters from triggering red KaTeX parse errors.
 */
function sanitizeKatex(input: string): string {
  // Escape unescaped `%` (not preceded by `\`)
  let out = input.replace(/(^|[^\\])%/g, '$1\\%');
  // Escape unescaped `&` inside `\text{...}` blocks
  out = out.replace(/\\text\{([^{}]*)\}/g, (_match, inner: string) => {
    const safeInner = inner.replace(/(^|[^\\])&/g, '$1\\&');
    return `\\text{${safeInner}}`;
  });
  return out;
}

export const MathTex: React.FC<MathTexProps> = ({ tex, block = false, className = '' }) => {
  const html = useMemo(() => {
    const cleanTex = sanitizeKatex(tex);
    try {
      return katex.renderToString(cleanTex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  return (
    <span
      className={`${
        block
          ? 'block my-1.5 max-w-full overflow-x-auto'
          : 'inline max-w-full'
      } ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
