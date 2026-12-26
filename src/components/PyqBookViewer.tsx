import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  KeyRound,
  Lock,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { assetUrl } from '../data/pyqBankCatalog';

interface PyqBookViewerProps {
  chapterId: string;
  chapterTitle: string;
  yearRange: string;
  pageCount: number;
  totalQuestions: number;
  totalMarks: number;
}

const ZOOM_LEVELS = [75, 100, 125, 150];

function pageSrc(chapterId: string, pageNum: number): string {
  return assetUrl(`pyq-pages/${chapterId}/page-${String(pageNum).padStart(2, '0')}.webp`);
}

function getDesktopSpreadStart(pageNum: number): number {
  return pageNum % 2 === 0 ? Math.max(1, pageNum - 1) : pageNum;
}

export const PyqBookViewer: React.FC<PyqBookViewerProps> = ({
  chapterId,
  chapterTitle,
  yearRange,
  pageCount,
  totalQuestions,
  totalMarks,
}) => {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [viewMode, setViewMode] = useState<'book' | 'single'>(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
      ? 'book'
      : 'single'
  );
  const [userOverrodeMode, setUserOverrodeMode] = useState<boolean>(false);

  const [anchorPage, setAnchorPage] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState<string>('1');
  const [zoom, setZoom] = useState<number>(100);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | 'none'>('none');
  const [turnSeq, setTurnSeq] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const bookContainerRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const preloadedRef = useRef<Set<string>>(new Set());

  const effectiveMode: 'book' | 'single' = isDesktop ? viewMode : 'single';

  // Responsive breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      if (!userOverrodeMode) {
        setViewMode(e.matches ? 'book' : 'single');
      }
    };
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [userOverrodeMode]);

  // Reset viewer state when chapter changes
  useEffect(() => {
    setAnchorPage(1);
    setJumpInput('1');
    setZoom(100);
    setTurnDir('none');
    setTurnSeq((s) => s + 1);
  }, [chapterId]);

  // Keep anchor page aligned cleanly when switching between Book & Single mode
  useEffect(() => {
    if (effectiveMode === 'book') {
      setAnchorPage((p) => getDesktopSpreadStart(p));
    }
  }, [effectiveMode]);

  // Sync quick-jump input with current page
  useEffect(() => {
    setJumpInput(String(anchorPage));
  }, [anchorPage]);

  // Fullscreen change listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const visiblePages = useMemo<number[]>(() => {
    if (effectiveMode === 'single') {
      return [Math.max(1, Math.min(pageCount, anchorPage))];
    }
    const left = getDesktopSpreadStart(Math.max(1, Math.min(pageCount, anchorPage)));
    if (left + 1 <= pageCount) {
      return [left, left + 1];
    }
    return [left];
  }, [effectiveMode, anchorPage, pageCount]);

  const leftPage = visiblePages[0];
  const rightPage = visiblePages[1] ?? null;
  const lastSpreadStart = effectiveMode === 'book' ? getDesktopSpreadStart(pageCount) : pageCount;
  const canGoPrev = leftPage > 1;
  const canGoNext = (rightPage ?? leftPage) < pageCount;
  const isAtAnswerKey = visiblePages.includes(pageCount);

  const navigateToPage = useCallback(
    (rawTarget: number, dir?: 'next' | 'prev') => {
      const clamped = Math.max(1, Math.min(pageCount, rawTarget));
      const nextAnchor = effectiveMode === 'book' ? getDesktopSpreadStart(clamped) : clamped;
      if (nextAnchor === leftPage) return;
      setTurnDir(dir ?? (nextAnchor > leftPage ? 'next' : 'prev'));
      setTurnSeq((s) => s + 1);
      setAnchorPage(nextAnchor);
    },
    [effectiveMode, leftPage, pageCount]
  );

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    const step = effectiveMode === 'book' ? 2 : 1;
    navigateToPage(leftPage - step, 'prev');
  }, [canGoPrev, effectiveMode, leftPage, navigateToPage]);

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    const step = effectiveMode === 'book' ? 2 : 1;
    navigateToPage(leftPage + step, 'next');
  }, [canGoNext, effectiveMode, leftPage, navigateToPage]);

  const jumpToAnswerKey = useCallback(() => {
    navigateToPage(lastSpreadStart, 'next');
  }, [lastSpreadStart, navigateToPage]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (bookContainerRef.current?.requestFullscreen) {
        await bookContainerRef.current.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen API rejections in restricted contexts
    }
  }, []);

  // Preload adjacent spread/page WebP images for instant page turns
  useEffect(() => {
    const candidates: number[] = [];
    if (effectiveMode === 'book') {
      const nextStart = leftPage + 2;
      if (nextStart <= pageCount) candidates.push(nextStart);
      if (nextStart + 1 <= pageCount) candidates.push(nextStart + 1);
      const prevStart = leftPage - 2;
      if (prevStart >= 1) candidates.push(prevStart);
      if (prevStart + 1 >= 1 && prevStart + 1 <= pageCount) candidates.push(prevStart + 1);
    } else {
      if (leftPage + 1 <= pageCount) candidates.push(leftPage + 1);
      if (leftPage - 1 >= 1) candidates.push(leftPage - 1);
    }
    for (const p of candidates) {
      const url = pageSrc(chapterId, p);
      if (!preloadedRef.current.has(url)) {
        preloadedRef.current.add(url);
        const img = new Image();
        img.src = url;
      }
    }
  }, [chapterId, effectiveMode, leftPage, pageCount]);

  // Keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(jumpInput, 10);
    if (!Number.isNaN(parsed)) {
      navigateToPage(parsed);
    } else {
      setJumpInput(String(leftPage));
    }
  };

  const spreadLabel =
    effectiveMode === 'book' && rightPage !== null
      ? `Pages ${leftPage}–${rightPage} of ${pageCount}`
      : `Page ${leftPage} of ${pageCount}`;

  const animClass =
    turnDir === 'next' ? 'pyq-flip-next' : turnDir === 'prev' ? 'pyq-flip-prev' : '';

  const baseMaxWidth = effectiveMode === 'book' ? 1160 : 760;
  const scaledMaxWidth = Math.round(baseMaxWidth * (zoom / 100));

  return (
    <div
      ref={bookContainerRef}
      onContextMenu={(e) => e.preventDefault()}
      className={`pyq-readonly-book flex-1 w-full select-none ${
        isFullscreen
          ? 'bg-[#E9E4DB] dark:bg-[#101218] overflow-y-auto p-4 sm:p-6 flex flex-col'
          : 'max-w-7xl mx-auto px-3 sm:px-6 pt-4 pb-24 lg:pb-14 space-y-3.5'
      }`}
    >
      {/* Scoped print protection + reduced-motion-safe 3D page-turn animation */}
      <style>{`
        @media print {
          .pyq-readonly-book { display: none !important; }
        }
        @keyframes pyqFlipNext {
          0% { opacity: 0.55; transform: perspective(1800px) rotateY(-5deg) translateX(14px); }
          100% { opacity: 1; transform: perspective(1800px) rotateY(0deg) translateX(0); }
        }
        @keyframes pyqFlipPrev {
          0% { opacity: 0.55; transform: perspective(1800px) rotateY(5deg) translateX(-14px); }
          100% { opacity: 1; transform: perspective(1800px) rotateY(0deg) translateX(0); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .pyq-flip-next { animation: pyqFlipNext 260ms cubic-bezier(0.22, 1, 0.36, 1); }
          .pyq-flip-prev { animation: pyqFlipPrev 260ms cubic-bezier(0.22, 1, 0.36, 1); }
        }
      `}</style>

      {/* Compact Book Reader Control Bar */}
      <div className="no-print rounded-2xl bg-white dark:bg-[#1B1D22] border border-stone-200/90 dark:border-slate-800 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-sm">
        {/* Left: Mode toggle + Page indicator / jump + Answer Key */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Desktop Book / Single Page Toggle */}
          <div className="hidden lg:inline-flex items-center p-0.5 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]">
            <button
              type="button"
              onClick={() => {
                setUserOverrodeMode(true);
                setViewMode('book');
              }}
              className={`min-h-[30px] px-3 rounded-full text-[11px] font-sans font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                effectiveMode === 'book'
                  ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Book View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setUserOverrodeMode(true);
                setViewMode('single');
              }}
              className={`min-h-[30px] px-3 rounded-full text-[11px] font-sans font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                effectiveMode === 'single'
                  ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Single Page</span>
            </button>
          </div>

          {/* Prev / Quick Jump Input / Next */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              aria-label="Previous spread"
              className="min-h-[32px] px-2.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans font-medium text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <form onSubmit={handleJumpSubmit} className="inline-flex items-center gap-1.5">
              <span className="hidden sm:inline text-xs font-sans font-medium text-stone-600 dark:text-stone-300 tabular-nums whitespace-nowrap">
                {spreadLabel}
              </span>
              <input
                type="number"
                min={1}
                max={pageCount}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onBlur={() => {
                  const parsed = Number.parseInt(jumpInput, 10);
                  if (!Number.isNaN(parsed) && parsed !== leftPage) {
                    navigateToPage(parsed);
                  } else {
                    setJumpInput(String(leftPage));
                  }
                }}
                aria-label="Jump to page number"
                className="w-14 min-h-[32px] px-2 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-center text-xs font-sans font-semibold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums focus:outline-none focus:border-[#1D4ED8]"
              />
              <span className="sm:hidden text-xs font-sans text-stone-500 dark:text-stone-400 tabular-nums">
                / {pageCount}
              </span>
            </form>

            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label="Next spread"
              className="min-h-[32px] px-2.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-sans font-medium text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={jumpToAnswerKey}
            disabled={isAtAnswerKey}
            className="min-h-[32px] px-3 rounded-full bg-[#FFFBEB] dark:bg-[#211A10] border border-[#FDE68A] dark:border-[#5C441A] text-[#B45309] dark:text-amber-300 text-xs font-sans font-semibold inline-flex items-center gap-1.5 hover:border-amber-500 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-default whitespace-nowrap"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{isAtAnswerKey ? 'Viewing Answer Key' : 'Jump to Answer Key'}</span>
          </button>
        </div>

        {/* Right: Zoom Controls + Fullscreen */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(75, z - 25))}
            disabled={zoom <= 75}
            aria-label="Zoom out"
            className="min-h-[32px] min-w-[32px] rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <div className="hidden sm:inline-flex items-center rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-0.5">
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
          <span className="sm:hidden px-1.5 text-xs font-sans font-semibold tabular-nums text-stone-700 dark:text-stone-200">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(150, z + 25))}
            disabled={zoom >= 150}
            aria-label="Zoom in"
            className="min-h-[32px] min-w-[32px] rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Read in fullscreen'}
            className="min-h-[32px] min-w-[32px] rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center text-stone-700 dark:text-stone-200 hover:border-stone-400 cursor-pointer ml-1"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Subtle Read-Only Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-sans text-stone-500 dark:text-stone-400 tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
          <span>
            Read-only book viewer · {totalQuestions} questions · {totalMarks} marks · {yearRange}
          </span>
        </span>
        <span>
          Click book edges, press ← / →, or swipe to turn pages · Answer Key on page {pageCount}
        </span>
      </div>

      {/* Book-Desk Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative rounded-3xl border border-stone-300/70 dark:border-slate-800 bg-gradient-to-b from-[#ECE6DC] via-[#E5DED2] to-[#DDD5C7] dark:from-[#171A22] dark:via-[#14171F] dark:to-[#101219] px-3 sm:px-6 py-5 sm:py-7 shadow-inner overflow-x-auto ${
          isFullscreen ? 'flex-1 mt-3 flex items-center' : ''
        }`}
      >
        <div
          className="relative mx-auto transition-[max-width,width] duration-150"
          style={{
            width: zoom <= 100 ? `${zoom}%` : `${scaledMaxWidth}px`,
            maxWidth: zoom <= 100 ? `${baseMaxWidth}px` : 'none',
          }}
        >
          {/* Open Hardcover Book Frame with Subtle Page-Stack Edge Depth */}
          <div
            key={`${chapterId}-${effectiveMode}-${leftPage}-${turnSeq}`}
            className={`relative ${animClass} ${
              effectiveMode === 'book'
                ? 'grid grid-cols-2 rounded-xl bg-white shadow-[0_18px_42px_-12px_rgba(24,20,14,0.32),-5px_0_0_-1px_#f5f2ec,-6px_0_0_-1px_#cfc7ba,-10px_0_0_-2px_#ede8df,-11px_0_0_-2px_#c7bfb1,5px_0_0_-1px_#f5f2ec,6px_0_0_-1px_#cfc7ba,10px_0_0_-2px_#ede8df,11px_0_0_-2px_#c7bfb1] dark:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.72),-5px_0_0_-1px_#262933,-10px_0_0_-2px_#1d2028,5px_0_0_-1px_#262933,10px_0_0_-2px_#1d2028] border border-stone-300/80 dark:border-slate-700 overflow-hidden'
                : 'rounded-xl bg-white shadow-[0_18px_40px_-12px_rgba(24,20,14,0.3),6px_0_0_-2px_#f3efe7,7px_0_0_-2px_#cdc5b8] dark:shadow-[0_20px_48px_-14px_rgba(0,0,0,0.7)] border border-stone-300/80 dark:border-slate-700 overflow-hidden'
            }`}
          >
            {/* Left Page (or Single Page) */}
            <div className="relative bg-white overflow-hidden">
              <img
                src={pageSrc(chapterId, leftPage)}
                alt={`${chapterTitle} PYQ Bank — Page ${leftPage} of ${pageCount}`}
                decoding="async"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-auto block bg-white pointer-events-none select-none"
              />
              {/* Soft Inner Spine Gutter Shadow on Right Edge of Left Page */}
              {effectiveMode === 'book' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14"
                  style={{
                    background:
                      'linear-gradient(to left, rgba(15, 23, 42, 0.20) 0%, rgba(15, 23, 42, 0.08) 38%, rgba(15, 23, 42, 0) 100%)',
                  }}
                />
              )}
              {/* Protective Transparent Overlay */}
              <div
                aria-hidden="true"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="absolute inset-0 z-10 select-none bg-transparent"
              />
              <span className="absolute bottom-2.5 left-3 z-20 px-2.5 py-0.5 rounded-full bg-[#1A1918]/78 text-[#FAF8F6] text-[10px] font-sans font-medium tabular-nums backdrop-blur-sm">
                {leftPage === pageCount ? `Page ${leftPage} · Answer Key` : `Page ${leftPage}`}
              </span>
            </div>

            {/* Right Page (Desktop Book View Only) */}
            {effectiveMode === 'book' && (
              <div className="relative bg-white border-l border-stone-300/90 overflow-hidden">
                {rightPage !== null ? (
                  <>
                    <img
                      src={pageSrc(chapterId, rightPage)}
                      alt={`${chapterTitle} PYQ Bank — Page ${rightPage} of ${pageCount}`}
                      decoding="async"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="w-full h-auto block bg-white pointer-events-none select-none"
                    />
                    {/* Protective Transparent Overlay */}
                    <div
                      aria-hidden="true"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      className="absolute inset-0 z-10 select-none bg-transparent"
                    />
                    <span className="absolute bottom-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#1A1918]/78 text-[#FAF8F6] text-[10px] font-sans font-medium tabular-nums backdrop-blur-sm">
                      {rightPage === pageCount ? `Page ${rightPage} · Answer Key` : `Page ${rightPage}`}
                    </span>
                  </>
                ) : (
                  <div className="w-full h-full min-h-[380px] bg-[#FAF8F4] flex flex-col items-center justify-center p-10 text-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-[#EFECE5] border border-[#DDD6C8] text-stone-500 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </span>
                    <div className="text-sm font-display font-semibold text-[#1A1918]">
                      End of {chapterTitle}
                    </div>
                    <p className="text-xs font-sans text-stone-500 max-w-[230px] leading-relaxed tabular-nums">
                      All {pageCount} pages viewed. The Official CBSE Answer Key is on page {pageCount} on the left.
                    </p>
                  </div>
                )}

                {/* Soft Inner Spine Gutter Shadow on Left Edge of Right Page */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(15, 23, 42, 0.22) 0%, rgba(15, 23, 42, 0.08) 38%, rgba(15, 23, 42, 0) 100%)',
                  }}
                />
              </div>
            )}

            {/* Interactive Outer Edge Click Zones (Prev / Next) */}
            {canGoPrev && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Turn to previous page"
                className="group absolute inset-y-0 left-0 w-[11%] z-30 flex items-center justify-start pl-2 sm:pl-3 bg-gradient-to-r from-black/10 to-transparent opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-white/92 text-[#1A1918] shadow-md border border-stone-200 flex items-center justify-center">
                  <ChevronLeft className="w-5 h-5" />
                </span>
              </button>
            )}
            {canGoNext && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Turn to next page"
                className="group absolute inset-y-0 right-0 w-[11%] z-30 flex items-center justify-end pr-2 sm:pr-3 bg-gradient-to-l from-black/10 to-transparent opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-white/92 text-[#1A1918] shadow-md border border-stone-200 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5" />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Compact Pager Bar */}
      <div className="no-print flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          className="min-h-[40px] px-4 rounded-full bg-white dark:bg-[#1B1D22] border border-stone-200/90 dark:border-slate-800 text-xs font-sans font-semibold text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{effectiveMode === 'book' ? 'Previous Spread' : 'Previous Page'}</span>
        </button>

        <span className="text-xs font-sans font-medium text-stone-600 dark:text-stone-300 tabular-nums">
          {spreadLabel}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          className="min-h-[40px] px-4 rounded-full bg-white dark:bg-[#1B1D22] border border-stone-200/90 dark:border-slate-800 text-xs font-sans font-semibold text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{effectiveMode === 'book' ? 'Next Spread' : 'Next Page'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
