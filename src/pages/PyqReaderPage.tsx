import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import katex from 'katex';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  ListChecks,
  Lock,
  RotateCcw,
  Shuffle,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CHEM_PYQ_CATALOG, assetUrl } from '../data/pyqBankCatalog';

interface PyqQuizTable {
  headers: string[];
  rows: string[][];
}

interface PyqQuizQuestion {
  id: string;
  qNo: number;
  topicNumber: number;
  topicTitle: string;
  type: 'mcq' | 'assertion-reason';
  question: string;
  assertion?: string;
  reason?: string;
  options: string[];
  correctIndex: number;
  source: string;
  keyNote: string;
  diagram?: string;
  table?: PyqQuizTable;
}

interface PyqQuizFile {
  chapterNumber: number;
  slug: string;
  title: string;
  yearRange: string;
  totalQuestions: number;
  mcqCount: number;
  arCount: number;
  questions: PyqQuizQuestion[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const ZOOM_LEVELS = [75, 100, 125, 150];
const quizCache = new Map<string, PyqQuizFile>();

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeKatexExpr(expr: string): string {
  let out = expr
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
  // Escape unescaped `%` so KaTeX does not treat it as a LaTeX comment
  out = out.replace(/(^|[^\\])%/g, '$1\\%');
  // Escape unescaped `&` inside `\text{...}` blocks
  out = out.replace(/\\text\{([^{}]*)\}/g, (_match, inner: string) => {
    const safeInner = inner.replace(/(^|[^\\])&/g, '$1\\&');
    return `\\text{${safeInner}}`;
  });
  return out;
}

/**
 * Extracts `$...$` tokens BEFORE any HTML escaping so `<` / `>` inside KaTeX
 * formulas remain valid, escapes surrounding plain text, and renders math via KaTeX.
 */
function renderRichMathHtml(input: string): string {
  const mathTokens: string[] = [];
  const openChar = '\uE000';
  const closeChar = '\uE001';

  const masked = input.replace(/\$([^$]+?)\$/g, (_full, expr: string) => {
    const idx = mathTokens.length;
    mathTokens.push(expr);
    return `${openChar}${idx}${closeChar}`;
  });

  const escapedText = escapeHtml(masked).replace(/\r?\n/g, '<br />');

  return escapedText.replace(/\uE000(\d+)\uE001/g, (_full, idxStr: string) => {
    const rawExpr = mathTokens[Number(idxStr)] ?? '';
    const cleanExpr = sanitizeKatexExpr(rawExpr);
    try {
      return katex.renderToString(cleanExpr, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return escapeHtml(rawExpr);
    }
  });
}

const RichMathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const html = useMemo(() => renderRichMathHtml(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

function shuffleArray<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function splitAssertionReasonFallback(q: PyqQuizQuestion): { assertion: string; reason: string } {
  if (q.assertion && q.reason) {
    return { assertion: q.assertion, reason: q.reason };
  }
  const match = /Assertion\s*\(A\)\s*:\s*([\s\S]*?)(?:\r?\n|\s+)Reason\s*\(R\)\s*:\s*([\s\S]*)/i.exec(
    q.question
  );
  if (match) {
    return { assertion: match[1].trim(), reason: match[2].trim() };
  }
  return { assertion: q.question, reason: '' };
}

export const PyqReaderPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const chapter = useMemo(
    () => CHEM_PYQ_CATALOG.find((c) => c.slug === slug),
    [slug]
  );

  const activeTab: 'bank' | 'quiz' =
    searchParams.get('tab') === 'quiz' ? 'quiz' : 'bank';

  // Read-only viewer state
  const [zoom, setZoom] = useState<number>(100);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const observerPausedUntilRef = useRef<number>(0);

  // Quiz state
  const [quizData, setQuizData] = useState<PyqQuizFile | null>(null);
  const [quizLoading, setQuizLoading] = useState<boolean>(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<'all' | 'mcq' | 'assertion-reason'>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [shuffled, setShuffled] = useState<boolean>(false);
  const [shuffledIds, setShuffledIds] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Reset chapter-scoped state when switching slugs
  useEffect(() => {
    setCurrentPage(1);
    setZoom(100);
    setTypeFilter('all');
    setTopicFilter('all');
    setShuffled(false);
    setShuffledIds([]);
    setAnswers({});
    setQuizError(null);
    if (chapter) {
      document.title = `${chapter.title} — Class XII PYQ Bank | ChemAtelier`;
      setQuizData(quizCache.get(chapter.id) ?? null);
    } else {
      document.title = 'PYQ Bank | ChemAtelier';
      setQuizData(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [chapter]);

  const setActiveTab = useCallback(
    (tab: 'bank' | 'quiz') => {
      if (tab === 'quiz') {
        setSearchParams({ tab: 'quiz' }, { replace: true });
      } else {
        setSearchParams({}, { replace: true });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setSearchParams]
  );

  // Lazy-fetch quiz JSON when quiz tab opens
  const loadQuiz = useCallback(async () => {
    if (!chapter) return;
    const cached = quizCache.get(chapter.id);
    if (cached) {
      setQuizData(cached);
      setQuizError(null);
      return;
    }
    setQuizLoading(true);
    setQuizError(null);
    try {
      const res = await fetch(assetUrl(`pyq-quizzes/${chapter.id}.json`));
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} while loading quiz`);
      }
      const parsed = (await res.json()) as PyqQuizFile;
      quizCache.set(chapter.id, parsed);
      setQuizData(parsed);
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : 'Unable to load quiz data.');
    } finally {
      setQuizLoading(false);
    }
  }, [chapter]);

  useEffect(() => {
    if (activeTab === 'quiz' && chapter) {
      void loadQuiz();
    }
  }, [activeTab, chapter, loadQuiz]);

  // Smooth jump to a specific page in Read-Only viewer
  const jumpToPage = useCallback(
    (pageNum: number) => {
      if (!chapter) return;
      const clamped = Math.max(1, Math.min(chapter.pageCount, pageNum));
      setCurrentPage(clamped);
      observerPausedUntilRef.current = Date.now() + 900;
      const node = pageRefs.current.get(clamped);
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [chapter]
  );

  // Track visible page via IntersectionObserver
  useEffect(() => {
    if (activeTab !== 'bank' || !chapter) return;
    const ratios = new Map<number, number>();
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < observerPausedUntilRef.current) return;
        for (const entry of entries) {
          const num = Number((entry.target as HTMLElement).dataset.pageNum);
          if (!Number.isNaN(num)) {
            ratios.set(num, entry.intersectionRatio);
          }
        }
        let bestPage = 0;
        let bestRatio = 0;
        ratios.forEach((ratio, num) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestPage = num;
          }
        });
        if (bestPage > 0 && bestRatio > 0.12) {
          setCurrentPage(bestPage);
        }
      },
      { threshold: [0.15, 0.35, 0.6, 0.85] }
    );

    pageRefs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [activeTab, chapter]);

  // Keyboard navigation in Read-Only viewer
  useEffect(() => {
    if (activeTab !== 'bank' || !chapter) return;
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight' && currentPage < chapter.pageCount) {
        jumpToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        jumpToPage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, chapter, currentPage, jumpToPage]);

  // Topic list & filtered quiz questions
  const topicOptions = useMemo(() => {
    if (!quizData) return [];
    const seen = new Map<string, number>();
    for (const q of quizData.questions) {
      if (!seen.has(q.topicTitle)) {
        seen.set(q.topicTitle, q.topicNumber);
      }
    }
    return [...seen.entries()]
      .sort((a, b) => a[1] - b[1])
      .map(([title]) => title);
  }, [quizData]);

  const handleToggleShuffle = useCallback(() => {
    if (!quizData) return;
    if (!shuffled) {
      setShuffledIds(shuffleArray(quizData.questions.map((q) => q.id)));
      setShuffled(true);
    } else {
      setShuffled(false);
    }
  }, [quizData, shuffled]);

  const filteredQuestions = useMemo(() => {
    if (!quizData) return [];
    let list = quizData.questions.filter((q) => {
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (topicFilter !== 'all' && q.topicTitle !== topicFilter) return false;
      return true;
    });
    if (shuffled && shuffledIds.length > 0) {
      const order = new Map(shuffledIds.map((id, idx) => [id, idx]));
      list = list.slice().sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }
    return list;
  }, [quizData, typeFilter, topicFilter, shuffled, shuffledIds]);

  const quizStats = useMemo(() => {
    if (!quizData) return { answered: 0, correct: 0, accuracy: 0 };
    let answered = 0;
    let correct = 0;
    for (const q of quizData.questions) {
      const chosen = answers[q.id];
      if (chosen !== undefined) {
        answered++;
        if (chosen === q.correctIndex) correct++;
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, accuracy };
  }, [quizData, answers]);

  if (!chapter) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          Chapter Not Found
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          The requested Class XII Chemistry PYQ chapter does not exist.
        </p>
        <Link
          to="/pyq-bank"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to PYQ Bank</span>
        </Link>
      </main>
    );
  }

  const pageNumbers = Array.from({ length: chapter.pageCount }, (_, i) => i + 1);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Inline print guardrail keeping read-only pages hidden without editing global CSS */}
      <style>{`@media print { .pyq-readonly-container { display: none !important; } }`}</style>

      {/* Sticky Top Control Header */}
      <div className="no-print sticky top-14 lg:top-16 z-20 border-b border-[#E5E0D8] dark:border-[#2A2D34] bg-[#FAF8F6]/96 dark:bg-[#121316]/96 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 space-y-2.5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
            {/* Back + Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                to="/pyq-bank"
                className="min-h-[36px] px-3 py-1.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans font-medium text-stone-700 dark:text-stone-200 hover:border-stone-400 inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PYQ Bank</span>
              </Link>
              <span className="px-2 py-0.5 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-[10px] font-sans font-semibold shrink-0 tabular-nums">
                CH {String(chapter.chapterNumber).padStart(2, '0')}
              </span>
              <h1 className="text-base sm:text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] truncate">
                {chapter.title}
              </h1>
              <span className="hidden xl:inline-flex px-2.5 py-0.5 rounded-full bg-[#F4F1EA] dark:bg-[#23262E] text-[11px] font-sans text-stone-600 dark:text-stone-300 shrink-0 tabular-nums">
                {chapter.yearRange}
              </span>
            </div>

            {/* 2-Tab Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEBE4] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'bank'
                    ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read-Only PYQ Bank</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quiz')}
                className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'quiz'
                    ? 'bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#047857] dark:hover:text-emerald-300'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>Interactive Quiz ({chapter.quizCount} Qs)</span>
              </button>
            </div>
          </div>

          {/* Read-Only Viewer Controls Row */}
          {activeTab === 'bank' && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E0D8]/80 dark:border-[#2A2D34]">
              {/* Prev / Page Jump / Next */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                  className="min-h-[34px] px-2.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans disabled:opacity-40 hover:border-stone-400 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <label className="inline-flex items-center gap-1.5 text-xs font-sans text-stone-600 dark:text-stone-300">
                  <span className="sr-only">Jump to page</span>
                  <select
                    value={currentPage}
                    onChange={(e) => jumpToPage(Number(e.target.value))}
                    className="min-h-[34px] px-2.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans font-semibold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums cursor-pointer"
                  >
                    {pageNumbers.map((n) => (
                      <option key={n} value={n}>
                        Page {n}
                        {n === chapter.pageCount ? ' (Answer Key)' : ''}
                      </option>
                    ))}
                  </select>
                  <span className="tabular-nums text-stone-500 dark:text-stone-400">
                    / {chapter.pageCount}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => jumpToPage(currentPage + 1)}
                  disabled={currentPage >= chapter.pageCount}
                  aria-label="Next page"
                  className="min-h-[34px] px-2.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans disabled:opacity-40 hover:border-stone-400 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToPage(chapter.pageCount)}
                  className="min-h-[34px] px-3 rounded-full bg-[#FFFBEB] dark:bg-[#211A10] border border-[#FDE68A] dark:border-[#5C441A] text-[#B45309] dark:text-amber-300 text-xs font-sans font-semibold inline-flex items-center gap-1.5 hover:border-amber-500 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Jump to Answer Key</span>
                </button>
              </div>

              {/* Zoom Controls */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(75, z - 25))}
                  disabled={zoom <= 75}
                  aria-label="Zoom out"
                  className="min-h-[34px] min-w-[34px] rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <div className="hidden sm:inline-flex items-center rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-0.5">
                  {ZOOM_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setZoom(lvl)}
                      className={`px-2 py-1 rounded-full text-[11px] font-sans tabular-nums cursor-pointer transition-colors ${
                        zoom === lvl
                          ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] font-semibold'
                          : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
                      }`}
                    >
                      {lvl}%
                    </button>
                  ))}
                </div>
                <span className="sm:hidden px-2 text-xs font-sans font-semibold tabular-nums text-stone-700 dark:text-stone-200">
                  {zoom}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(150, z + 25))}
                  disabled={zoom >= 150}
                  aria-label="Zoom in"
                  className="min-h-[34px] min-w-[34px] rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: PROTECTED READ-ONLY WEBP VIEWER */}
      {activeTab === 'bank' && (
        <main
          className="pyq-readonly-container flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-5 pb-24 lg:pb-16 select-none"
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* Subtle Notice Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
              <span>
                Read-only viewer · {chapter.totalQuestions} questions · {chapter.totalMarks} marks · {chapter.yearRange}
              </span>
            </span>
            <span>Use ← / → arrow keys to flip pages · Answer key on page {chapter.pageCount}</span>
          </div>

          <div className="w-full overflow-x-auto pb-4">
            <div
              className="mx-auto space-y-5 transition-[width] duration-150"
              style={{
                width: `${zoom}%`,
                maxWidth: zoom <= 100 ? '896px' : `${Math.round(896 * (zoom / 100))}px`,
              }}
            >
              {pageNumbers.map((pageNum) => {
                const padded = String(pageNum).padStart(2, '0');
                const imgSrc = assetUrl(`pyq-pages/${chapter.id}/page-${padded}.webp`);
                const isAnswerKey = pageNum === chapter.pageCount;
                return (
                  <div
                    key={pageNum}
                    id={`pyq-page-${pageNum}`}
                    data-page-num={pageNum}
                    ref={(el) => {
                      if (el) pageRefs.current.set(pageNum, el);
                      else pageRefs.current.delete(pageNum);
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative scroll-mt-44 rounded-xl overflow-hidden bg-white border border-[#D8D2C7] dark:border-[#2E323B] shadow-sm select-none"
                  >
                    <img
                      src={imgSrc}
                      alt={`${chapter.title} PYQ Bank — Page ${pageNum} of ${chapter.pageCount}`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="w-full h-auto block bg-white pointer-events-none select-none"
                    />
                    {/* Transparent Protective Overlay */}
                    <div
                      aria-hidden="true"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      className="absolute inset-0 z-10 select-none bg-transparent"
                    />
                    <div className="absolute top-2.5 right-2.5 z-20 px-2.5 py-1 rounded-full bg-[#1A1918]/80 text-[#FAF8F6] text-[10px] font-sans tabular-nums backdrop-blur-sm">
                      {isAnswerKey
                        ? `Page ${pageNum} / ${chapter.pageCount} · Answer Key`
                        : `Page ${pageNum} / ${chapter.pageCount}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      )}

      {/* TAB 2: INTERACTIVE OBJECTIVE QUIZ */}
      {activeTab === 'quiz' && (
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-16 space-y-5">
          {quizLoading && (
            <div className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2A2D34] p-8 text-center space-y-2">
              <div className="text-sm font-sans text-stone-600 dark:text-stone-300">
                Loading {chapter.quizCount} objective questions for {chapter.title}...
              </div>
            </div>
          )}

          {quizError && !quizLoading && (
            <div className="rounded-[22px] bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-6 space-y-3">
              <div className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                Failed to load quiz data
              </div>
              <p className="text-xs font-sans text-rose-600 dark:text-rose-400">{quizError}</p>
              <button
                type="button"
                onClick={() => void loadQuiz()}
                className="px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}

          {quizData && !quizLoading && (
            <>
              {/* Live Score & Accuracy Bar */}
              <div className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2A2D34] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-sans tabular-nums">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Answered
                    </div>
                    <div className="text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {quizStats.answered} / {quizData.totalQuestions}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Correct
                    </div>
                    <div className="text-lg font-display font-semibold text-[#047857] dark:text-emerald-400">
                      {quizStats.correct}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Accuracy
                    </div>
                    <div className="text-lg font-display font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {quizStats.accuracy}%
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  disabled={quizStats.answered === 0}
                  className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans font-semibold text-stone-700 dark:text-stone-200 hover:border-stone-400 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Quiz</span>
                </button>
              </div>

              {/* Filters & Shuffle Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Type Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `All (${quizData.totalQuestions})` },
                      { id: 'mcq', label: `MCQ (${quizData.mcqCount})` },
                      { id: 'assertion-reason', label: `Assertion–Reason (${quizData.arCount})` },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setTypeFilter(pill.id)}
                      className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold transition-colors cursor-pointer tabular-nums ${
                        typeFilter === pill.id
                          ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                          : 'bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-stone-400'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                {/* Topic Selector + Shuffle Toggle */}
                <div className="flex flex-wrap items-center gap-2">
                  <label className="min-w-0 flex-1 sm:flex-none">
                    <span className="sr-only">Filter by topic</span>
                    <select
                      value={topicFilter}
                      onChange={(e) => setTopicFilter(e.target.value)}
                      className="w-full sm:w-auto sm:max-w-[260px] min-h-[36px] px-3 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans text-[#1A1918] dark:text-[#F5F3EF] cursor-pointer"
                    >
                      <option value="all">All Topics ({topicOptions.length})</option>
                      {topicOptions.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={handleToggleShuffle}
                    aria-pressed={shuffled}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      shuffled
                        ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                        : 'bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-stone-400'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>{shuffled ? 'Shuffled' : 'Shuffle'}</span>
                  </button>
                </div>
              </div>

              {/* Count Note */}
              <div className="text-xs font-sans text-stone-500 dark:text-stone-400 tabular-nums">
                Showing {filteredQuestions.length} of {quizData.totalQuestions} questions
              </div>

              {/* Questions List */}
              {filteredQuestions.length === 0 ? (
                <div className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2A2D34] p-8 text-center text-sm text-stone-500 dark:text-stone-400">
                  No questions match the selected filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredQuestions.map((q) => {
                    const chosenIdx = answers[q.id];
                    const isAnswered = chosenIdx !== undefined;
                    const isCorrect = isAnswered && chosenIdx === q.correctIndex;
                    const arParts =
                      q.type === 'assertion-reason'
                        ? splitAssertionReasonFallback(q)
                        : null;

                    return (
                      <article
                        key={q.id}
                        className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2A2D34] p-5 sm:p-6 space-y-4"
                      >
                        {/* Meta Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-[11px] font-sans font-semibold tabular-nums">
                              Q{String(q.qNo).padStart(2, '0')}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold ${
                                q.type === 'assertion-reason'
                                  ? 'bg-[#FFFBEB] dark:bg-[#211A10] text-[#B45309] dark:text-amber-300 border border-[#FDE68A] dark:border-[#5C441A]'
                                  : 'bg-[#EFF6FF] dark:bg-[#162235] text-[#1D4ED8] dark:text-[#93C5FD] border border-[#BFDBFE] dark:border-[#2C4A70]'
                              }`}
                            >
                              {q.type === 'assertion-reason' ? 'Assertion–Reason' : 'MCQ'}
                            </span>
                            <span className="text-[11px] font-sans text-stone-500 dark:text-stone-400">
                              {q.topicTitle}
                            </span>
                          </div>

                          {isAnswered && (
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-sans font-semibold ${
                                isCorrect
                                  ? 'text-[#047857] dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Correct</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Incorrect</span>
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        {/* Question Body / Assertion–Reason Callouts */}
                        {arParts ? (
                          <div className="space-y-2.5">
                            <div className="rounded-xl bg-[#F7FAFE] dark:bg-[#141A24] border border-[#DCE8F8] dark:border-[#293B54] border-l-[3px] border-l-[#1D4ED8] dark:border-l-[#60A5FA] px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#1A1918] dark:text-[#F5F3EF]">
                              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] mr-2">
                                Assertion (A):
                              </span>
                              <RichMathText text={arParts.assertion} />
                            </div>
                            {arParts.reason && (
                              <div className="rounded-xl bg-[#FFFDF5] dark:bg-[#1E1A12] border border-[#F5E7BC] dark:border-[#4D3F1E] border-l-[3px] border-l-[#B45309] dark:border-l-amber-400 px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#1A1918] dark:text-[#F5F3EF]">
                                <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-amber-400 mr-2">
                                  Reason (R):
                                </span>
                                <RichMathText text={arParts.reason} />
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-sm sm:text-base leading-relaxed text-[#1A1918] dark:text-[#F5F3EF] font-medium">
                            <RichMathText text={q.question} />
                          </div>
                        )}

                        {/* Optional Diagram */}
                        {q.diagram && (
                          <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
                            <img
                              src={assetUrl(q.diagram)}
                              alt="Question diagram"
                              loading="lazy"
                              className="max-h-72 mx-auto rounded-lg bg-white p-2 border border-[#E5E0D8] dark:border-[#2E323B]"
                            />
                          </div>
                        )}

                        {/* Optional Data / Match Table */}
                        {q.table && q.table.headers?.length > 0 && (
                          <div className="overflow-x-auto rounded-xl border border-[#E5E0D8] dark:border-[#2E323B]">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-[#F4F1EA] dark:bg-[#23262E] border-b border-[#E5E0D8] dark:border-[#2E323B]">
                                  {q.table.headers.map((hdr, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-3.5 py-2.5 font-sans text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]"
                                    >
                                      <RichMathText text={hdr} />
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] bg-white dark:bg-[#1B1D22]">
                                {q.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className="px-3.5 py-2.5 align-top leading-relaxed text-stone-700 dark:text-stone-200"
                                      >
                                        <RichMathText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* 4 Option Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          {q.options.map((opt, optIdx) => {
                            const isChosen = chosenIdx === optIdx;
                            const isRightOpt = optIdx === q.correctIndex;

                            let cls =
                              'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#1D4ED8]/60 dark:hover:border-[#60A5FA]/60 cursor-pointer';
                            let badgeCls =
                              'bg-white dark:bg-[#1B1D22] border-[#D6D0C6] dark:border-[#3A3F4B] text-stone-700 dark:text-stone-200';

                            if (isAnswered) {
                              if (isRightOpt) {
                                cls =
                                  'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100 cursor-default';
                                badgeCls =
                                  'bg-emerald-600 border-emerald-600 text-white';
                              } else if (isChosen && !isRightOpt) {
                                cls =
                                  'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100 cursor-default';
                                badgeCls =
                                  'bg-rose-600 border-rose-600 text-white';
                              } else {
                                cls =
                                  'bg-[#FAF8F6]/60 dark:bg-[#121316]/60 border-[#E7E4DF] dark:border-[#262930] text-stone-500 dark:text-stone-400 opacity-75 cursor-default';
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={isAnswered}
                                onClick={() => {
                                  if (isAnswered) return;
                                  setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                }}
                                className={`w-full text-left rounded-xl border px-3.5 py-3 flex items-start gap-3 transition-colors text-xs sm:text-sm leading-relaxed ${cls}`}
                              >
                                <span
                                  className={`w-6 h-6 rounded-full border text-[11px] font-sans font-bold inline-flex items-center justify-center shrink-0 mt-0.5 ${badgeCls}`}
                                >
                                  {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <RichMathText text={opt} />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Revealed Source & Official CBSE Key Note */}
                        {isAnswered && (
                          <div className="rounded-xl bg-[#F5FAF7] dark:bg-[#111C18] border border-[#CBE4D6] dark:border-[#234336] p-4 space-y-1.5 text-xs sm:text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#047857] dark:text-emerald-400">
                                Official CBSE Key Note
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#CBE4D6] dark:border-[#234336] font-sans text-[11px] text-stone-600 dark:text-stone-300">
                                {q.source}
                              </span>
                            </div>
                            <p className="text-stone-700 dark:text-stone-200 leading-relaxed">
                              <RichMathText text={q.keyNote} />
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </main>
      )}
    </div>
  );
};
