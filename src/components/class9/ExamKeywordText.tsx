import React, { useMemo } from 'react';
import { MathTex } from '../MathTex';

interface ExamKeywordTextProps {
  text: string;
  keywords?: string[];
  active: boolean;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const MATH_OPEN = '\uE000';
const MATH_CLOSE = '\uE001';
const MATH_PLACEHOLDER_RE = /\uE000(\d+)\uE001/g;

/**
 * Replaces inline `$...$` KaTeX math segments with private-use placeholders so
 * asterisks inside LaTeX (e.g., `$x^*$`, `$\pi^*$`) are never parsed as Markdown,
 * while Markdown bold/italic wrapping math (e.g., `**CHANGES $K$!**`) works cleanly.
 */
function extractMathPlaceholders(input: string): { masked: string; mathList: string[] } {
  const mathList: string[] = [];
  const masked = input.replace(/\$([^$]+?)\$/g, (_full, expr: string) => {
    const idx = mathList.length;
    mathList.push(expr);
    return `${MATH_OPEN}${idx}${MATH_CLOSE}`;
  });
  return { masked, mathList };
}

type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'bold'; children: InlineNode[] }
  | { type: 'italic'; children: InlineNode[] }
  | { type: 'boldItalic'; children: InlineNode[] }
  | { type: 'sup'; value: string }
  | { type: 'sub'; value: string };

function isBoundaryChar(ch: string | undefined): boolean {
  return ch !== undefined && !/\s/.test(ch);
}

/**
 * Finds the matching closing `**` for a bold span starting at `contentStart`,
 * cleanly skipping nested single-asterisk `*...*` italic runs such as
 * `***p*-nitrobromobenzene**` or `**foo *bar* baz**`.
 */
function findClosingDoubleStar(str: string, contentStart: number): number {
  let i = contentStart;
  while (i < str.length) {
    if (str[i] === '*') {
      let run = 0;
      while (i + run < str.length && str[i + run] === '*') run++;
      if (run >= 2) {
        // If run === 3 (e.g. `**foo *bar***`), the last two `*` close bold and
        // the leading `*` stays inside to close the inner italic.
        return i + run - 2;
      }
      i += run;
    } else {
      i++;
    }
  }
  return -1;
}

/**
 * Finds the matching closing single `*` for an italic span starting at `contentStart`.
 */
function findClosingSingleStar(str: string, contentStart: number): number {
  let i = contentStart;
  while (i < str.length) {
    if (str[i] === '*') {
      let run = 0;
      while (i + run < str.length && str[i + run] === '*') run++;
      // Single `*` (not preceded by whitespace) closes italic; also handle `***`
      // where the first `*` closes italic if inside bold.
      if (run === 1 && isBoundaryChar(str[i - 1])) {
        return i;
      }
      i += run;
    } else {
      i++;
    }
  }
  return -1;
}

/**
 * Parses inline Markdown emphasis (`***bold-italic***`, `**bold**`, `*italic*`,
 * and nested patterns like `***p*-nitrobromobenzene**`) into a clean AST.
 */
function parseMarkdownInline(input: string, allowBold = true, allowItalic = true): InlineNode[] {
  const nodes: InlineNode[] = [];
  let textBuf = '';
  let i = 0;

  const flushText = () => {
    if (textBuf) {
      nodes.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Safe native HTML <sup>...</sup> and <sub>...</sub> (no dangerouslySetInnerHTML)
    if (input[i] === '<') {
      const tagMatch = /^<(sup|sub)>([^<]+)<\/\1>/.exec(input.slice(i));
      if (tagMatch) {
        flushText();
        nodes.push({
          type: tagMatch[1] as 'sup' | 'sub',
          value: tagMatch[2],
        });
        i += tagMatch[0].length;
        continue;
      }
    }

    if (input[i] === '*') {
      // Count consecutive asterisks
      let run = 0;
      while (i + run < input.length && input[i + run] === '*') run++;

      // Case 1: Starts with `***`
      if (run === 3 && allowBold && allowItalic && isBoundaryChar(input[i + 3])) {
        // Check whether this is `***...***` (pure bold-italic) OR nested `***x*-rest**`
        const closeTriple = input.indexOf('***', i + 3);
        const firstSingle = findClosingSingleStar(input, i + 3);

        // Pure `***bold-italic***` when a closing `***` appears before any standalone single `*`
        if (
          closeTriple !== -1 &&
          isBoundaryChar(input[closeTriple - 1]) &&
          (firstSingle === -1 || closeTriple < firstSingle)
        ) {
          flushText();
          const inner = input.slice(i + 3, closeTriple);
          nodes.push({
            type: 'boldItalic',
            children: parseMarkdownInline(inner, false, false),
          });
          i = closeTriple + 3;
          continue;
        }

        // Nested `***p*-nitrobromobenzene**`: treat opening `**` as bold, leaving
        // the 3rd `*` inside for recursive `*italic*` parsing!
        const closeDouble = findClosingDoubleStar(input, i + 2);
        if (closeDouble !== -1 && closeDouble > i + 2) {
          flushText();
          const inner = input.slice(i + 2, closeDouble);
          nodes.push({
            type: 'bold',
            children: parseMarkdownInline(inner, false, true),
          });
          i = closeDouble + 2;
          continue;
        }
      }

      // Case 2: `**bold**` (may contain nested `*italic*` or math placeholders)
      if (run >= 2 && allowBold && isBoundaryChar(input[i + 2])) {
        const closeDouble = findClosingDoubleStar(input, i + 2);
        if (closeDouble !== -1 && closeDouble > i + 2 && isBoundaryChar(input[closeDouble - 1])) {
          flushText();
          const inner = input.slice(i + 2, closeDouble);
          nodes.push({
            type: 'bold',
            children: parseMarkdownInline(inner, false, allowItalic),
          });
          i = closeDouble + 2;
          continue;
        }
      }

      // Case 3: `*italic*`
      if (run === 1 && allowItalic && isBoundaryChar(input[i + 1])) {
        const closeSingle = findClosingSingleStar(input, i + 1);
        if (closeSingle !== -1 && closeSingle > i + 1) {
          flushText();
          const inner = input.slice(i + 1, closeSingle);
          nodes.push({
            type: 'italic',
            children: parseMarkdownInline(inner, allowBold, false),
          });
          i = closeSingle + 1;
          continue;
        }
      }

      // Fallback: literal asterisk(s) (e.g. multiplication `5 * 3`)
      textBuf += input.slice(i, i + run);
      i += run;
      continue;
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return nodes;
}

function renderPlainWithMathAndKeywords(
  segment: string,
  mathList: string[],
  keywordPattern: RegExp | null,
  lowerSet: Set<string>,
  keyPrefix: string
): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  MATH_PLACEHOLDER_RE.lastIndex = 0;

  const pushText = (raw: string, partIdx: number) => {
    if (!raw) return;
    if (!keywordPattern) {
      out.push(<React.Fragment key={`${keyPrefix}-t-${partIdx}`}>{raw}</React.Fragment>);
      return;
    }
    const parts = raw.split(keywordPattern);
    parts.forEach((part, pIdx) => {
      if (!part) return;
      if (lowerSet.has(part.toLowerCase())) {
        out.push(
          <mark
            key={`${keyPrefix}-h-${partIdx}-${pIdx}`}
            className="bg-amber-100/80 dark:bg-amber-900/40 text-[#1A1918] dark:text-amber-100 px-1 py-0.5 rounded-[2px] font-medium transition-colors"
          >
            {part}
          </mark>
        );
      } else {
        out.push(<React.Fragment key={`${keyPrefix}-p-${partIdx}-${pIdx}`}>{part}</React.Fragment>);
      }
    });
  };

  let chunkIdx = 0;
  while ((match = MATH_PLACEHOLDER_RE.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      pushText(segment.slice(lastIndex, match.index), chunkIdx++);
    }
    const mathIdx = Number(match[1]);
    out.push(
      <MathTex
        key={`${keyPrefix}-m-${chunkIdx++}`}
        tex={mathList[mathIdx] ?? ''}
        className="align-baseline"
      />
    );
    lastIndex = MATH_PLACEHOLDER_RE.lastIndex;
  }

  if (lastIndex < segment.length) {
    pushText(segment.slice(lastIndex), chunkIdx++);
  }

  return out;
}

function renderNodes(
  nodes: InlineNode[],
  mathList: string[],
  keywordPattern: RegExp | null,
  lowerSet: Set<string>,
  keyPrefix: string
): React.ReactNode[] {
  return nodes.map((node, idx) => {
    const k = `${keyPrefix}-${idx}`;
    if (node.type === 'text') {
      return (
        <React.Fragment key={k}>
          {renderPlainWithMathAndKeywords(node.value, mathList, keywordPattern, lowerSet, k)}
        </React.Fragment>
      );
    }
    if (node.type === 'sup') {
      return (
        <sup key={k} className="text-[0.75em] leading-none align-super">
          {node.value}
        </sup>
      );
    }
    if (node.type === 'sub') {
      return (
        <sub key={k} className="text-[0.75em] leading-none align-sub">
          {node.value}
        </sub>
      );
    }
    if (node.type === 'bold') {
      return (
        <strong key={k} className="font-semibold text-stone-900 dark:text-stone-100">
          {renderNodes(node.children, mathList, keywordPattern, lowerSet, k)}
        </strong>
      );
    }
    if (node.type === 'italic') {
      return (
        <em key={k} className="italic">
          {renderNodes(node.children, mathList, keywordPattern, lowerSet, k)}
        </em>
      );
    }
    return (
      <strong key={k} className="font-semibold text-stone-900 dark:text-stone-100">
        <em className="italic">
          {renderNodes(node.children, mathList, keywordPattern, lowerSet, k)}
        </em>
      </strong>
    );
  });
}

export const ExamKeywordText: React.FC<ExamKeywordTextProps> = ({ text, keywords, active }) => {
  const rendered = useMemo(() => {
    const { masked, mathList } = extractMathPlaceholders(text);
    const ast = parseMarkdownInline(masked);

    const sortedKeywords =
      active && keywords && keywords.length > 0
        ? Array.from(new Set(keywords.filter(Boolean))).sort((a, b) => b.length - a.length)
        : [];
    const keywordPattern =
      sortedKeywords.length > 0
        ? new RegExp(`(${sortedKeywords.map(escapeRegExp).join('|')})`, 'gi')
        : null;
    const lowerSet = new Set(sortedKeywords.map((k) => k.toLowerCase()));

    return renderNodes(ast, mathList, keywordPattern, lowerSet, 'ek');
  }, [text, keywords, active]);

  return <>{rendered}</>;
};
