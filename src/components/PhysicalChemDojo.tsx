import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Flame,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  PHYSICAL_CHEM_NUMERICALS,
  PhysicalChemChapterNumber,
  PhysicalChemNumerical,
} from '../data/physicalChemNumericals';
import { DojoDiagram } from './DojoDiagrams';
import { ExamKeywordText } from './class9/ExamKeywordText';

const STORAGE_KEY = 'chematelier_dojo_mastered_v1';

type ChapterFilter = 'all' | PhysicalChemChapterNumber;

interface RevealState {
  hint1: boolean;
  hint2: boolean;
  scheme: boolean;
}

export interface PhysicalChemDojoProps {
  initialChapter?: ChapterFilter;
  headerAction?: React.ReactNode;
}

const CHAPTER_PILL_STYLES: Record<PhysicalChemChapterNumber, string> = {
  1: 'bg-[#EEF4FA] text-[#1E4E79] border-[#C9DCF0] dark:bg-[#192838] dark:text-[#8CC2F0] dark:border-[#2C4663]',
  2: 'bg-[#EDF7F3] text-[#145B4B] border-[#C2E3D7] dark:bg-[#162C27] dark:text-[#7AD5BF] dark:border-[#285047]',
  3: 'bg-[#FDF4EA] text-[#9A4B16] border-[#F1D5B5] dark:bg-[#2F2116] dark:text-[#F2B57A] dark:border-[#533822]',
};

function readStoredMastered(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const map: Record<string, boolean> = {};
      for (const id of parsed) {
        if (typeof id === 'string') map[id] = true;
      }
      return map;
    }
    if (parsed && typeof parsed === 'object') {
      const map: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (v) map[k] = true;
      }
      return map;
    }
    return {};
  } catch {
    return {};
  }
}

function writeStoredMastered(map: Record<string, boolean>): void {
  try {
    const ids = Object.keys(map).filter((id) => map[id]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

const NumericalDojoCard: React.FC<{
  item: PhysicalChemNumerical;
  mastered: boolean;
  reveal: RevealState;
  onToggleMastered: (id: string) => void;
  onToggleStage: (id: string, stage: keyof RevealState) => void;
}> = ({ item, mastered, reveal, onToggleMastered, onToggleStage }) => {
  return (
    <article
      className={`rounded-[24px] border p-4 sm:p-6 transition-colors space-y-4 ${
        mastered
          ? 'bg-[#F7FBF9] dark:bg-[#131C19] border-[#C2E3D7] dark:border-[#26473B]'
          : 'bg-white dark:bg-[#1B1D22] border-[#E5E0D8] dark:border-[#2E323B]'
      }`}
    >
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-[11px] font-mono font-bold tabular-nums">
            Q{String(item.number).padStart(2, '0')}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full border text-[11px] font-mono font-semibold ${
              CHAPTER_PILL_STYLES[item.chapterNumber]
            }`}
          >
            Ch {item.chapterNumber}: {item.chapterTitle}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            {item.badge}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#C9DCF0] dark:border-[#2C4663] text-[11px] font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
            {item.marks}M
          </span>
          {item.isHots && (
            <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] dark:bg-[#2F161A] border border-[#FECACA] dark:border-[#6B262F] text-[11px] font-mono font-bold text-[#B91C1C] dark:text-[#FCA5A5] inline-flex items-center gap-1">
              <Flame className="w-3 h-3" />
              <span>HOTS</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleMastered(item.id)}
          aria-pressed={mastered}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer ${
            mastered
              ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316] dark:border-emerald-500'
              : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-200 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#047857] dark:hover:border-emerald-400'
          }`}
        >
          {mastered ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mastered</span>
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" />
              <span>Mark Mastered</span>
            </>
          )}
        </button>
      </div>

      {/* Title & Question Prompt */}
      <div className="space-y-2.5">
        <h3 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] leading-snug">
          <ExamKeywordText text={item.title} active={false} />
        </h3>
        <div className="p-4 rounded-[18px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] text-sm sm:text-[15px] text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
          <ExamKeywordText text={item.question} active={false} />
        </div>
      </div>

      {/* Diagram placed with Question */}
      {item.diagramId && item.diagramPlacement === 'question' && (
        <DojoDiagram diagramId={item.diagramId} />
      )}

      {/* 3-Stage Progressive Reveal Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onToggleStage(item.id, 'hint1')}
          aria-expanded={reveal.hint1}
          className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            reveal.hint1
              ? 'bg-[#EEF4FA] dark:bg-[#192838] text-[#1D4ED8] dark:text-[#60A5FA] border-[#1D4ED8]/50 dark:border-[#60A5FA]/50'
              : 'bg-white dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]/60'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5 shrink-0" />
          <span>Hint 1: Formula &amp; Concept</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleStage(item.id, 'hint2')}
          aria-expanded={reveal.hint2}
          className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            reveal.hint2
              ? 'bg-[#FDF4EA] dark:bg-[#2F2116] text-[#9A4B16] dark:text-[#F2B57A] border-[#C2410C]/50 dark:border-amber-400/50'
              : 'bg-white dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#C2410C]/60'
          }`}
        >
          <Wrench className="w-3.5 h-3.5 shrink-0" />
          <span>Hint 2: Given Data &amp; Setup</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleStage(item.id, 'scheme')}
          aria-expanded={reveal.scheme}
          className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            reveal.scheme
              ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316] dark:border-emerald-500'
              : 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] hover:opacity-90'
          }`}
        >
          {reveal.scheme ? (
            <>
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
              <span>Hide CBSE Marking Scheme</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>Reveal CBSE Marking Scheme</span>
            </>
          )}
        </button>
      </div>

      {/* Stage 1 Panel: Governing Formula & Concept (+ hint1 diagram) */}
      {reveal.hint1 && (
        <div className="rounded-[18px] bg-[#F7FAFE] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] border-l-[3px] border-l-[#1D4ED8] dark:border-l-[#60A5FA] p-4 space-y-2.5">
          <div className="text-[10.5px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
            Stage 1 · Formula &amp; Concept
          </div>
          <div className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed overflow-x-auto">
            <ExamKeywordText text={item.hint1Formula} active={false} />
          </div>
          {item.diagramId && item.diagramPlacement === 'hint1' && (
            <DojoDiagram diagramId={item.diagramId} />
          )}
        </div>
      )}

      {/* Stage 2 Panel: Given Data & Setup */}
      {reveal.hint2 && (
        <div className="rounded-[18px] bg-[#FFF9F3] dark:bg-[#211811] border border-[#F1D5B5] dark:border-[#533822] border-l-[3px] border-l-[#C2410C] dark:border-l-amber-400 p-4 space-y-2">
          <div className="text-[10.5px] font-mono uppercase tracking-widest text-[#9A4B16] dark:text-[#F2B57A] font-bold">
            Stage 2 · Given Data &amp; Unit Setup
          </div>
          <div className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed overflow-x-auto">
            <ExamKeywordText text={item.hint2Setup} active={false} />
          </div>
        </div>
      )}

      {/* Stage 3 Panel: CBSE Step-Marking Scheme & Final Answer */}
      {reveal.scheme && (
        <div className="rounded-[20px] bg-[#F5FAF7] dark:bg-[#111C18] border border-[#C2E3D7] dark:border-[#26473B] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[10.5px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-bold flex items-center gap-1.5">
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>Stage 3 · CBSE Step-by-Step Marking Scheme ({item.marks} Marks)</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {item.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl bg-white dark:bg-[#16191F] border border-[#D9EDE4] dark:border-[#243D33] p-3.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-stone-700 dark:text-stone-200">
                    Step {sIdx + 1} · {step.label}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EDF7F3] dark:bg-[#162C27] border border-[#C2E3D7] dark:border-[#285047] text-[11px] font-mono font-bold text-[#047857] dark:text-emerald-400 tabular-nums">
                    {step.marks}
                  </span>
                </div>
                <div className="text-sm text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed overflow-x-auto">
                  <ExamKeywordText text={step.content} active={false} />
                </div>
              </div>
            ))}
          </div>

          {/* Highlighted Final Answer Box */}
          <div className="rounded-2xl bg-[#047857]/10 dark:bg-emerald-500/15 border border-[#047857]/35 dark:border-emerald-400/40 p-3.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#047857] dark:text-emerald-300 shrink-0">
              <Award className="w-4 h-4" />
              <span>Final Answer:</span>
            </span>
            <span className="text-sm sm:text-[15px] font-semibold text-[#1A1918] dark:text-[#F5F3EF] overflow-x-auto">
              <ExamKeywordText text={item.finalAnswer} active={false} />
            </span>
          </div>
        </div>
      )}
    </article>
  );
};

export const PhysicalChemDojo: React.FC<PhysicalChemDojoProps> = ({
  initialChapter = 'all',
  headerAction,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>(initialChapter);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [unmasteredOnly, setUnmasteredOnly] = useState<boolean>(false);
  const [hotsOnly, setHotsOnly] = useState<boolean>(false);
  const [masteredMap, setMasteredMap] = useState<Record<string, boolean>>(() =>
    readStoredMastered()
  );
  const [reveals, setReveals] = useState<Record<string, RevealState>>({});

  useEffect(() => {
    setChapterFilter(initialChapter);
  }, [initialChapter]);

  const totalCount = PHYSICAL_CHEM_NUMERICALS.length;

  const chapterCounts = useMemo(() => {
    return {
      1: PHYSICAL_CHEM_NUMERICALS.filter((q) => q.chapterNumber === 1).length,
      2: PHYSICAL_CHEM_NUMERICALS.filter((q) => q.chapterNumber === 2).length,
      3: PHYSICAL_CHEM_NUMERICALS.filter((q) => q.chapterNumber === 3).length,
    };
  }, []);

  const hotsCount = useMemo(
    () => PHYSICAL_CHEM_NUMERICALS.filter((q) => !!q.isHots).length,
    []
  );

  const masteredCount = useMemo(
    () => PHYSICAL_CHEM_NUMERICALS.filter((q) => !!masteredMap[q.id]).length,
    [masteredMap]
  );

  const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const toggleMastered = (id: string) => {
    setMasteredMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeStoredMastered(next);
      return next;
    });
  };

  const resetProgress = () => {
    setMasteredMap({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleStage = (id: string, stage: keyof RevealState) => {
    setReveals((prev) => {
      const current = prev[id] || { hint1: false, hint2: false, scheme: false };
      return {
        ...prev,
        [id]: { ...current, [stage]: !current[stage] },
      };
    });
  };

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHYSICAL_CHEM_NUMERICALS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapterNumber !== chapterFilter) return false;
      if (unmasteredOnly && masteredMap[item.id]) return false;
      if (hotsOnly && !item.isHots) return false;
      if (!q) return true;
      const numStr = `q${item.number} ${String(item.number).padStart(2, '0')} ${item.number}`;
      return (
        numStr.includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q) ||
        item.question.toLowerCase().includes(q) ||
        item.hint1Formula.toLowerCase().includes(q) ||
        item.hint2Setup.toLowerCase().includes(q) ||
        item.finalAnswer.toLowerCase().includes(q)
      );
    });
  }, [chapterFilter, unmasteredOnly, hotsOnly, masteredMap, searchQuery]);

  const filterTabs: Array<{ id: ChapterFilter; label: string }> = [
    { id: 'all', label: `All (${totalCount})` },
    { id: 1, label: `Ch 1: Solutions (${chapterCounts[1]})` },
    { id: 2, label: `Ch 2: Electrochemistry (${chapterCounts[2]})` },
    { id: 3, label: `Ch 3: Chemical Kinetics (${chapterCounts[3]})` },
  ];

  return (
    <div className="space-y-6">
      {/* Dojo Header & Live Mastery Tracker */}
      <section className="rounded-[28px] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F6] to-[#F2EFEA] dark:from-[#1B1D22] dark:via-[#16181E] dark:to-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1D4ED8]/10 dark:bg-[#60A5FA]/15 border border-[#1D4ED8]/25 dark:border-[#60A5FA]/30 text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                <Calculator className="w-3.5 h-3.5" />
                <span>Class XII Physical Chemistry · 23 Marks Weightage</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#047857]/10 dark:bg-emerald-500/15 border border-[#047857]/25 dark:border-emerald-400/30 text-[11px] font-mono font-semibold text-[#047857] dark:text-emerald-400">
                <Sparkles className="w-3 h-3" />
                <span>Rationalised 2026–27 NCERT</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              23-Mark Physical Chemistry Numericals Dojo
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {totalCount} Strict CBSE/NCERT 2026–27 Board + NEET/JEE Main PYQs (Ch 1–3) with Step-Marking &amp; Visual Schematics
            </p>
          </div>

          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>

        {/* Mastery Progress Bar + Reset */}
        <div className="rounded-[20px] bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm sm:text-base font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                {masteredCount} / {totalCount} Mastered
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] text-[11px] font-mono text-stone-600 dark:text-stone-300 tabular-nums">
                {progressPct}%
              </span>
            </div>

            <button
              type="button"
              onClick={resetProgress}
              disabled={masteredCount === 0}
              className="min-h-[36px] px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 hover:text-[#C2410C] hover:border-[#C2410C]/50 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          </div>

          <div
            className="h-2.5 w-full rounded-full bg-[#EFECE6] dark:bg-[#23262F] overflow-hidden"
            role="progressbar"
            aria-valuenow={masteredCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label="Physical Chemistry Numericals Dojo mastery progress"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#047857] dark:from-[#60A5FA] dark:to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Filters & Search Toolbar */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {filterTabs.map((tab) => {
            const active = chapterFilter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setChapterFilter(tab.id)}
                className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search numericals by title, formula, tag, or question text (e.g. Nernst, Kohlrausch, van't Hoff, Q26)..."
              aria-label="Search Physical Chemistry numericals"
              className="w-full min-h-[44px] pl-10 pr-9 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs sm:text-sm text-[#1A1918] dark:text-[#F5F3EF] placeholder:text-stone-400 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-[#1A1918] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setHotsOnly((h) => !h)}
              aria-pressed={hotsOnly}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono font-semibold border whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                hotsOnly
                  ? 'bg-[#B91C1C] text-white border-[#B91C1C] dark:bg-rose-500 dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>High-Difficulty / HOTS ({hotsCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setUnmasteredOnly((u) => !u)}
              aria-pressed={unmasteredOnly}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                unmasteredOnly
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
              }`}
            >
              Unmastered Only
            </button>
          </div>
        </div>
      </section>

      {/* Numerical Cards List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-8 text-center space-y-3">
          <p className="text-sm text-stone-600 dark:text-stone-300">
            No numerical problems match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setChapterFilter('all');
              setSearchQuery('');
              setUnmasteredOnly(false);
              setHotsOnly(false);
            }}
            className="px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold cursor-pointer"
          >
            Show All {totalCount} Numericals
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((item) => (
            <NumericalDojoCard
              key={item.id}
              item={item}
              mastered={!!masteredMap[item.id]}
              reveal={reveals[item.id] || { hint1: false, hint2: false, scheme: false }}
              onToggleMastered={toggleMastered}
              onToggleStage={toggleStage}
            />
          ))}
        </div>
      )}
    </div>
  );
};
