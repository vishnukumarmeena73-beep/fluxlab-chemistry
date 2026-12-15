import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Printer, Highlighter, BookOpenText, ArrowRight, Bookmark, Trash2, Eye, EyeOff, FlaskConical, GitBranch, Calculator } from 'lucide-react';
import { ClassId } from '../types/chemistry';
import { getChaptersByClass, WINGS_METADATA } from '../data/wingsIndex';
import { MathTex } from '../components/MathTex';
import { ExamKeywordText } from '../components/class9/ExamKeywordText';
import { RecallEquationBox } from '../components/class10/RecallEquationBox';
import { RevisionBookmarkKind, useRevisionBookmarks } from '../utils/revisionBookmarks';

interface NotesHubPageProps {
  lastClassId: ClassId;
  onSelectClass: (id: ClassId) => void;
  onOpenNamedReactionsAtlas?: (initialTab?: 'reactions' | 'conversions') => void;
}

export const NotesHubPage: React.FC<NotesHubPageProps> = ({
  lastClassId,
  onSelectClass,
  onOpenNamedReactionsAtlas,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialClass = (searchParams.get('class') as ClassId) || lastClassId;
  const validInitial: ClassId =
    initialClass === '9' || initialClass === '10' || initialClass === '11' || initialClass === '12'
      ? initialClass
      : '9';

  const [selectedClass, setSelectedClass] = useState<ClassId>(validInitial);
  const [examMode, setExamMode] = useState<boolean>(true);
  const [hideProducts, setHideProducts] = useState<boolean>(false);
  const [kindFilter, setKindFilter] = useState<'all' | RevisionBookmarkKind>('all');
  const { bookmarks, removeBookmark, clearBookmarks } = useRevisionBookmarks();

  const viewMode: 'dossiers' | 'bookmarks' =
    searchParams.get('tab') === 'bookmarks' ? 'bookmarks' : 'dossiers';

  const chapters = getChaptersByClass(selectedClass);
  const selectedChapterParam = searchParams.get('chapter');
  const activeChapter =
    chapters.find((c) => c.id === selectedChapterParam) || chapters[0];

  const handleClassSwitch = (cid: ClassId) => {
    setSelectedClass(cid);
    onSelectClass(cid);
    setSearchParams({ class: cid });
  };

  const handleModeSwitch = (mode: 'dossiers' | 'bookmarks') => {
    if (mode === 'bookmarks') {
      setSearchParams({ tab: 'bookmarks' });
    } else {
      setSearchParams({ class: selectedClass, chapter: activeChapter.id });
    }
  };

  const filteredBookmarks =
    kindFilter === 'all' ? bookmarks : bookmarks.filter((b) => b.kind === kindFilter);

  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Header & Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#047857] dark:text-emerald-400">
            <BookOpenText className="w-3.5 h-3.5" />
            <span>CBSE 2026–27 Short Notes &amp; Exam Mode</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
            Print-Ready Revision Dossiers
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
            High-yield formulas, balanced Board equations, NCERT activity observations, and 1-click Exam Mode keyword highlights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewMode === 'dossiers' ? (
            <button
              type="button"
              onClick={() => setExamMode((e) => !e)}
              aria-pressed={examMode}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
                examMode
                  ? 'bg-amber-100/90 dark:bg-amber-900/50 border-amber-500/70 text-[#1A1918] dark:text-amber-100'
                  : 'bg-white dark:bg-[#1B1D22] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
              }`}
            >
              <Highlighter className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
              <span>Exam Mode: {examMode ? 'ON' : 'OFF'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setHideProducts((h) => !h)}
              aria-pressed={hideProducts}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
                hideProducts
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
              }`}
            >
              {hideProducts ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>Hide Products: {hideProducts ? 'ON' : 'OFF'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Primary Notes Hub View Switcher: Short Notes Dossiers vs My Bookmarked Revision Deck */}
      <div className="no-print flex flex-wrap items-center gap-2 pb-1">
        <button
          type="button"
          onClick={() => handleModeSwitch('dossiers')}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
            viewMode === 'dossiers'
              ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316]'
              : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
          }`}
        >
          <BookOpenText className="w-3.5 h-3.5" />
          <span>Chapter Short Notes</span>
        </button>

        <button
          type="button"
          onClick={() => handleModeSwitch('bookmarks')}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
            viewMode === 'bookmarks'
              ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
              : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarks.length > 0 ? 'fill-current' : ''}`} />
          <span>My Bookmarked Revision Deck</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums ${
              viewMode === 'bookmarks'
                ? 'bg-white/20 dark:bg-black/15'
                : 'bg-[#F2EFEA] dark:bg-[#23262E] text-stone-700 dark:text-stone-200'
            }`}
          >
            {bookmarks.length}
          </span>
        </button>
      </div>

      {/* Featured Class XII Organic Atlas Card */}
      {onOpenNamedReactionsAtlas && (
        <section className="no-print rounded-[24px] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5EC] to-[#F4ECE0] dark:from-[#1B1D23] dark:via-[#1F1D1B] dark:to-[#241E19] border border-[#E5D9C8] dark:border-[#3A3229] p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#9A4B16] dark:text-[#F2B57A] font-semibold">
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Featured Class XII Board Atlas</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/80 dark:bg-[#2B231C] text-[#7C3A12] dark:text-[#F5C089] border border-[#EAD4B7] dark:border-[#4C3825]">
                  Organic Chemistry · 26 Marks High-Yield
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1918] dark:text-[#F6F4EF]">
                Top 25 Named Reactions &amp; 15 Board Conversions Playbook
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                Complete balanced KaTeX equations across Chapters 6–9, step-by-step conversion arrow flows, active-recall product hiding, examiner traps, and 1-click Last-Night Revision bookmarking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenNamedReactionsAtlas('reactions')}
                className="min-h-[42px] px-4 py-2 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Open 25 Named Reactions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenNamedReactionsAtlas('conversions')}
                className="min-h-[42px] px-4 py-2 rounded-full bg-white dark:bg-[#252831] text-[#1A1918] dark:text-[#F5F3EF] border border-[#D8CBB8] dark:border-[#3D4250] text-xs font-semibold inline-flex items-center gap-2 hover:border-[#B45309] dark:hover:border-[#F59E0B] transition-colors cursor-pointer"
              >
                <GitBranch className="w-3.5 h-3.5 text-[#145B4B] dark:text-[#5EEAD4]" />
                <span>15 Board Conversions</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Featured Class XII Physical Chemistry Numericals Dojo Card */}
      <section className="no-print rounded-[24px] bg-gradient-to-br from-[#F8FAFF] via-[#F2F6FC] to-[#EAF1FB] dark:from-[#171C24] dark:via-[#141A24] dark:to-[#121721] border border-[#C9DCF0] dark:border-[#2C4663] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Featured Class XII Numericals Practice</span>
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/85 dark:bg-[#192838] text-[#1E4E79] dark:text-[#8CC2F0] border border-[#C9DCF0] dark:border-[#2C4663]">
                Physical Chemistry Ch 1–3 · 23 Marks · 60 PYQs
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1918] dark:text-[#F6F4EF]">
              23-Mark Physical Chemistry Numericals Dojo (60 PYQs)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              20 Board + NEET/JEE Main + HOTS numericals each for Solutions, Electrochemistry, and Chemical Kinetics with 3-stage progressive hints, CBSE step-marking schemes, mastery tracking, and custom inline SVG schematics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/dojo"
              className="min-h-[42px] px-4 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Open 60 Numericals Dojo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {viewMode === 'bookmarks' ? (
        <section className="print-reading-container rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E5E0D8] dark:border-[#2E323B]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A3412] dark:text-amber-400 font-semibold">
                PERSONAL LAST-NIGHT REVISION SHELF · SAVED LOCALLY
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                My Bookmarked Revision Deck
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                Every Equation Card, Board “Give Reason” callout, and NCERT Solution you bookmark across chapters is collected here for last-night revision and PDF export.
              </p>
            </div>

            {bookmarks.length > 0 && (
              <button
                type="button"
                onClick={clearBookmarks}
                className="no-print min-h-[38px] px-3.5 py-1.5 rounded-full border border-[#E8C5B5] dark:border-[#5C3322] bg-[#FDF5F0] dark:bg-[#231915] text-[#C2410C] dark:text-amber-400 text-xs font-mono inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {bookmarks.length > 0 && (
            <div className="no-print flex flex-wrap items-center gap-2">
              {(
                [
                  { key: 'all', label: `All Saved (${bookmarks.length})` },
                  {
                    key: 'equation',
                    label: `Equations (${bookmarks.filter((b) => b.kind === 'equation').length})`,
                  },
                  {
                    key: 'give-reason',
                    label: `Give Reason (${bookmarks.filter((b) => b.kind === 'give-reason').length})`,
                  },
                  {
                    key: 'ncert',
                    label: `NCERT Solutions (${bookmarks.filter((b) => b.kind === 'ncert').length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setKindFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                    kindFilter === tab.key
                      ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          {filteredBookmarks.length === 0 ? (
            <div className="rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-8 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-full bg-amber-100/80 dark:bg-amber-900/40 text-[#9A3412] dark:text-amber-300 flex items-center justify-center">
                <Bookmark className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {bookmarks.length === 0
                  ? 'Your Last-Night Revision Deck is Empty'
                  : 'No saved items in this category'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto leading-relaxed">
                Open any chapter in the Reading Room and click the subtle bookmark icon on tricky Equation Cards, “Give Reason” callouts, or NCERT Solutions to pin them here.
              </p>
              <div className="pt-2">
                <Link
                  to="/wing/10?chapter=c10-ch2"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold"
                >
                  <span>Explore Class X · Acids, Bases &amp; Salts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookmarks.map((item) => (
                <article
                  key={item.id}
                  className="print-block rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span
                        className={`px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                          item.kind === 'equation'
                            ? 'bg-blue-100/80 dark:bg-blue-950/50 text-[#1D4ED8] dark:text-[#60A5FA]'
                            : item.kind === 'give-reason'
                              ? 'bg-emerald-100/80 dark:bg-emerald-950/50 text-[#047857] dark:text-emerald-400'
                              : 'bg-amber-100/90 dark:bg-amber-950/50 text-[#9A3412] dark:text-amber-300'
                        }`}
                      >
                        {item.kind === 'equation'
                          ? 'Equation Card'
                          : item.kind === 'give-reason'
                            ? 'Give Reason'
                            : 'NCERT Solution'}
                      </span>
                      <span className="text-stone-500 dark:text-stone-400">
                        Class {item.classId} · Ch {item.chapterNumber}: {item.chapterTitle}
                      </span>
                    </div>

                    <div className="no-print flex items-center gap-2">
                      <Link
                        to={`/wing/${item.classId}?chapter=${item.chapterId}`}
                        className="text-[11px] font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                      >
                        Open Chapter →
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeBookmark(item.id)}
                        aria-label="Remove bookmark"
                        className="p-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-stone-400 hover:text-[#C2410C] dark:hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] leading-snug">
                    <ExamKeywordText text={item.title} active={false} />
                  </h3>

                  {item.latex && (
                    <div className="p-3 bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B]">
                      <RecallEquationBox latex={item.latex} hideProducts={hideProducts} />
                    </div>
                  )}

                  {item.body && (
                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      <ExamKeywordText text={item.body} active={false} />
                    </p>
                  )}

                  {item.points && item.points.length > 0 && (
                    <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="leading-relaxed">
                          <ExamKeywordText text={pt} active={false} />
                        </li>
                      ))}
                    </ol>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Class Wing Pill Switcher */}
          <div className="no-print flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {WINGS_METADATA.map((w) => (
              <button
                key={w.classId}
                type="button"
                onClick={() => handleClassSwitch(w.classId)}
                className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  w.classId === selectedClass
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                }`}
              >
                Class {w.classId === '9' ? 'IX (Exploration)' : w.classId}
              </button>
            ))}
          </div>

          {/* Chapter Selector Strip */}
          <div className="no-print flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSearchParams({ class: selectedClass, chapter: ch.id })}
                className={`min-h-[40px] px-3.5 py-2 rounded-2xl text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  ch.id === activeChapter.id
                    ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316]'
                    : 'bg-[#F2EFEA] dark:bg-[#1C1E24] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                }`}
              >
                Ch {ch.chapterNumber}: {ch.title}
              </button>
            ))}
          </div>

          {/* Printable Short Notes Sheet */}
          <article className="print-reading-container rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E5E0D8] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
              {activeChapter.shortNotes?.examLabel ||
                `CBSE 2026–27 REVISION SHEET · ${activeChapter.wingLabel}`}
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              Ch. {activeChapter.chapterNumber}: {activeChapter.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-stone-500 dark:text-stone-400">
              <ExamKeywordText text={activeChapter.subtitle} active={false} />
            </p>
          </div>

          <Link
            to={`/wing/${activeChapter.classId}?chapter=${activeChapter.id}${
              activeChapter.shortNotes ? '&tab=short-notes' : ''
            }`}
            className="no-print min-h-[40px] px-4 py-2 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF] inline-flex items-center gap-1.5"
          >
            <span>Open in Reading Room</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Full 5-Block Short Notes (Class IX & X) */}
        {activeChapter.shortNotes ? (
          <div className="space-y-6">
            {/* Block 1 */}
            <div className="print-block rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                {activeChapter.shortNotes.boardStyle
                  ? '01 · 1-Minute Board Snapshot'
                  : '01 · 1-Minute Chapter Snapshot'}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-stone-800 dark:text-stone-200">
                {activeChapter.shortNotes.snapshot.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono text-[11px] text-stone-400 mt-1 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <ExamKeywordText
                        text={b}
                        keywords={activeChapter.examKeywords}
                        active={examMode}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Block 2 & 3 */}
            {activeChapter.shortNotes.definitions.length > 0 && (
              <div className="print-block space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  02 · Must-Know Definitions &amp; Laws
                </div>
                <div className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] rounded-[22px] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden">
                  {activeChapter.shortNotes.definitions.map((d, idx) => (
                    <div key={idx} className="p-4 space-y-1.5">
                      <div className="text-sm font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                        <ExamKeywordText text={d.term} active={false} />
                      </div>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        <ExamKeywordText
                          text={d.text}
                          keywords={activeChapter.examKeywords}
                          active={examMode}
                        />
                      </p>
                      {d.latex && (
                        <div className="pt-1 overflow-x-auto">
                          <MathTex tex={d.latex} block />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="print-block space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                {activeChapter.shortNotes.boardStyle
                  ? '02 · Must-Know Balanced Equations & Color Changes'
                  : '03 · Key Formulas & Rules'}
              </div>
              <div className="space-y-2.5">
                {activeChapter.shortNotes.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5"
                  >
                    <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      <ExamKeywordText text={f.label} active={false} />
                    </div>
                    <div className="overflow-x-auto py-1">
                      <MathTex tex={f.latex} block />
                    </div>
                    {f.observableChange && (
                      <div className="text-xs text-[#047857] dark:text-emerald-400">
                        <strong>Observation:</strong>{' '}
                        <ExamKeywordText
                          text={f.observableChange}
                          keywords={activeChapter.examKeywords}
                          active={examMode}
                        />
                      </div>
                    )}
                    {f.note && (
                      <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                        Note: <ExamKeywordText text={f.note} active={false} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {activeChapter.shortNotes.ncertActivities &&
              activeChapter.shortNotes.ncertActivities.length > 0 && (
                <div className="print-block space-y-2.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                    03 · NCERT Activity Highlights
                  </div>
                  <div className="space-y-2.5">
                    {activeChapter.shortNotes.ncertActivities.map((act, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5"
                      >
                        <div className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                          {act.activityNumber} · <ExamKeywordText text={act.title} active={false} />
                        </div>
                        <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                          <ExamKeywordText
                            text={act.observation}
                            keywords={activeChapter.examKeywords}
                            active={examMode}
                          />
                        </p>
                        {act.latex && (
                          <div className="overflow-x-auto pt-1">
                            <MathTex tex={act.latex} block />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Block 4: Comparison Table */}
            <div className="print-block space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                04 · Quick Comparison Table
              </div>
              <div className="rounded-[20px] border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
                <div className="px-4 py-2.5 bg-[#F2EFEA] dark:bg-[#23262E] text-xs font-mono font-semibold">
                  <ExamKeywordText text={activeChapter.shortNotes.comparisonTable.title} active={false} />
                </div>
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E0D8] dark:border-[#2E323B]">
                      {activeChapter.shortNotes.comparisonTable.columns.map((c, idx) => (
                        <th key={idx} className="px-4 py-2.5 font-mono text-[11px] text-stone-500">
                          <ExamKeywordText text={c} active={false} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B]">
                    {activeChapter.shortNotes.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5 align-top leading-relaxed">
                            <ExamKeywordText
                              text={cell}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Block 5: Exam Traps */}
            <div className="print-block space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                05 · Exam Traps &amp; High-Yield Pointers
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeChapter.shortNotes.examPointers.map((ptr, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5"
                  >
                    <div className="text-xs font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      <ExamKeywordText text={ptr.title} active={false} />
                    </div>
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      <ExamKeywordText
                        text={ptr.detail}
                        keywords={activeChapter.examKeywords}
                        active={examMode}
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Class XI & XII Curated Revision Digest (derived cleanly from chapter sections, formulaCards, definitionPlacards & deepDives) */
          <div className="space-y-6">
            <div className="print-block rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                01 · Core Chapter Summary
              </div>
              <p className="mt-2.5 text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                <ExamKeywordText
                  text={activeChapter.curatorialLead}
                  keywords={activeChapter.examKeywords}
                  active={examMode}
                />
              </p>
            </div>

            <div className="print-block space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                02 · Canonical Equations &amp; Formula Sheet
              </div>
              <div className="space-y-2.5">
                {activeChapter.sections
                  .flatMap((s) => [
                    ...(s.equations || []),
                    ...(s.formulaCards?.flatMap((fc) => fc.items) || []),
                    ...(s.definitionPlacards
                      ?.filter((d) => d.equation)
                      .map((d) => ({ label: d.title, latex: d.equation! })) || []),
                  ])
                  .map((eq, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]"
                    >
                      <div className="text-xs font-mono font-semibold text-stone-600 dark:text-stone-400 mb-1">
                        <ExamKeywordText text={eq.label} active={false} />
                      </div>
                      <div className="overflow-x-auto">
                        <MathTex tex={eq.latex} block />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {activeChapter.sections.some(
              (s) => (s.keyTerms && s.keyTerms.length > 0) || (s.definitionPlacards && s.definitionPlacards.length > 0)
            ) && (
              <div className="print-block space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  03 · High-Yield NCERT Definitions
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeChapter.sections
                    .flatMap((s) => [
                      ...(s.definitionPlacards?.map((d) => ({ term: d.title, definition: d.body })) || []),
                      ...(s.keyTerms || []),
                    ])
                    .map((kt, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]"
                      >
                        <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                          <ExamKeywordText text={kt.term} active={false} />
                        </div>
                        <p className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                          <ExamKeywordText
                            text={kt.definition}
                            keywords={activeChapter.examKeywords}
                            active={examMode}
                          />
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {activeChapter.deepDives && activeChapter.deepDives.length > 0 && (
              <div className="print-block space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
                  04 · Board Takeaways &amp; Mechanism Pointers
                </div>
                <div className="space-y-2.5">
                  {activeChapter.deepDives.map((dd, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5"
                    >
                      <div className="text-sm font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                        <ExamKeywordText text={dd.title} active={false} />
                      </div>
                      <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                        <ExamKeywordText text={dd.keyTakeaway} active={false} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
          </article>
        </>
      )}
    </div>
  );
};
