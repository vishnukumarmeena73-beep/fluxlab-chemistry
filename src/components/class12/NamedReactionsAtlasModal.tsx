import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Eye,
  EyeOff,
  Printer,
  Search,
  Star,
  FlaskConical,
  ArrowRight,
  Sparkles,
  Lightbulb,
  RotateCcw,
  GitBranch,
} from 'lucide-react';
import { MathTex } from '../MathTex';
import {
  NAMED_REACTIONS_12,
  NAMED_REACTION_CHAPTER_FILTERS,
  GOLDEN_SHORTCUTS_12,
  BOARD_CONVERSIONS_12,
  CONVERSION_STRATEGY_FILTERS,
  type NamedReactionChapterKey,
  type ConversionStrategyKey,
} from '../../data/namedReactions12';
import { useRevisionBookmarks } from '../../utils/revisionBookmarks';

export type AtlasInitialTab = 'reactions' | 'conversions';

interface NamedReactionsAtlasModalProps {
  open: boolean;
  initialTab?: AtlasInitialTab;
  onClose: () => void;
}

const CHAPTER_BADGE_STYLES: Record<NamedReactionChapterKey, string> = {
  ch6: 'bg-[#EEF4FA] text-[#1E4E79] border-[#C9DCF0] dark:bg-[#192838] dark:text-[#8CC2F0] dark:border-[#2C4663]',
  ch7: 'bg-[#EDF7F3] text-[#145B4B] border-[#C2E3D7] dark:bg-[#162C27] dark:text-[#7AD5BF] dark:border-[#285047]',
  ch8: 'bg-[#FDF4EA] text-[#9A4B16] border-[#F1D5B5] dark:bg-[#2F2116] dark:text-[#F2B57A] dark:border-[#533822]',
  ch9: 'bg-[#F6EFFA] text-[#6B2D8A] border-[#DEC8EB] dark:bg-[#281A33] dark:text-[#D5A6F0] dark:border-[#4B305E]',
};

export const NamedReactionsAtlasModal: React.FC<NamedReactionsAtlasModalProps> = ({
  open,
  initialTab = 'reactions',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<AtlasInitialTab>(initialTab);
  const [hideRecall, setHideRecall] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [chapterFilter, setChapterFilter] = useState<'all' | NamedReactionChapterKey>('all');
  const [strategyFilter, setStrategyFilter] = useState<'all' | ConversionStrategyKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { isBookmarked, toggleBookmark } = useRevisionBookmarks();

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  // Lock body scroll, mark body for clean modal-only @media print, and handle Escape
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('atlas-modal-open');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('atlas-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const toggleRevealKey = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetReveals = () => {
    setRevealedKeys({});
  };

  const handleToggleRecall = () => {
    setHideRecall((prev) => {
      if (!prev) {
        setRevealedKeys({});
      }
      return !prev;
    });
  };

  const filteredReactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NAMED_REACTIONS_12.filter((rxn) => {
      if (chapterFilter !== 'all' && rxn.chapterKey !== chapterFilter) return false;
      if (!q) return true;
      return (
        rxn.name.toLowerCase().includes(q) ||
        rxn.index.includes(q) ||
        rxn.chapterShort.toLowerCase().includes(q) ||
        rxn.chapterTitle.toLowerCase().includes(q) ||
        rxn.examTip.toLowerCase().includes(q) ||
        rxn.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [chapterFilter, searchQuery]);

  const filteredConversions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOARD_CONVERSIONS_12.filter((conv) => {
      if (strategyFilter !== 'all' && !conv.strategies.includes(strategyFilter)) return false;
      if (!q) return true;
      return (
        conv.fromName.toLowerCase().includes(q) ||
        conv.toName.toLowerCase().includes(q) ||
        conv.subtitle.toLowerCase().includes(q) ||
        conv.examinerNote.toLowerCase().includes(q) ||
        conv.index.includes(q) ||
        conv.steps.some(
          (st) =>
            st.compoundName.toLowerCase().includes(q) ||
            (st.nextStepTag && st.nextStepTag.toLowerCase().includes(q))
        )
      );
    });
  }, [strategyFilter, searchQuery]);

  const revealedCount = useMemo(
    () => Object.values(revealedKeys).filter(Boolean).length,
    [revealedKeys]
  );

  if (!open) return null;

  return (
    <div
      className="atlas-print-root fixed inset-0 z-[70] flex items-center justify-center bg-[#141414]/65 backdrop-blur-sm p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Class XII Organic Atlas: 25 Named Reactions and Conversions"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="atlas-print-sheet relative flex flex-col w-full max-w-6xl max-h-[94vh] rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E2DCD3] dark:border-[#2C303A] shadow-2xl overflow-hidden text-[#1A1A1A] dark:text-[#F3F1ED]">
        {/* ================================================================
            MODAL HEADER & GLOBAL CONTROLS
        ================================================================ */}
        <div className="shrink-0 bg-[#FFFFFF] dark:bg-[#191B20] border-b border-[#E5E0D8] dark:border-[#2B2F39] px-4 sm:px-7 pt-4 sm:pt-5 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#7A6A58] dark:text-[#B5A898]">
                  <FlaskConical className="w-3.5 h-3.5 text-[#B45309] dark:text-[#F59E0B]" />
                  Wing IV · Class XII Curatorial Reference
                </span>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium bg-[#FEF3E7] text-[#9A4B16] border border-[#F3D2AE] dark:bg-[#2F2116] dark:text-[#F3B577] dark:border-[#533822]">
                  Organic Chemistry · 26 Marks High-Yield
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl md:text-[26px] font-semibold tracking-tight text-[#171717] dark:text-[#F7F5F0] leading-snug">
                Class XII Organic Atlas: 25 Named Reactions &amp; Conversions
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Organic Atlas"
              className="no-print shrink-0 p-2 rounded-full border border-[#E5E0D8] dark:border-[#323642] text-[#57534E] dark:text-[#B8B4AE] hover:bg-[#F3EFE9] dark:hover:bg-[#252831] hover:text-[#171717] dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Utility Row: 2 Main Pill Tabs + Active Recall + Print/PDF */}
          <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3">
            {/* 2 Main Pill Tabs */}
            <div className="inline-flex items-center p-1 rounded-full bg-[#F3EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2C303A]">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('reactions');
                  setSearchQuery('');
                }}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                  activeTab === 'reactions'
                    ? 'bg-[#1C1917] text-[#FAF8F6] dark:bg-[#F3F1ED] dark:text-[#121316] shadow-sm'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3F1ED]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>25 Named Reactions</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('conversions');
                  setSearchQuery('');
                }}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                  activeTab === 'conversions'
                    ? 'bg-[#1C1917] text-[#FAF8F6] dark:bg-[#F3F1ED] dark:text-[#121316] shadow-sm'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3F1ED]'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>15 Board Conversions Playbook</span>
              </button>
            </div>

            {/* Active Recall Toggle + Print/PDF */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleRecall}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all ${
                  hideRecall
                    ? 'bg-[#B45309] text-white border-[#B45309] dark:bg-[#D97706] dark:border-[#D97706] shadow-sm'
                    : 'bg-[#FAF8F6] dark:bg-[#22252D] text-[#3F3A34] dark:text-[#E7E3DC] border-[#DDD6CC] dark:border-[#363B47] hover:border-[#B45309]/60'
                }`}
              >
                {hideRecall ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{hideRecall ? 'Recall Quiz Active' : 'Hide Products / Reagents'}</span>
              </button>

              {hideRecall && revealedCount > 0 && (
                <button
                  type="button"
                  onClick={resetReveals}
                  title="Re-blur all revealed items"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F3EFEA] dark:bg-[#23262F] text-[#57534E] dark:text-[#C4BEB6] border border-[#E2DCD3] dark:border-[#343946] hover:text-[#1A1A1A] dark:hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Re-hide</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium bg-[#FAF8F6] dark:bg-[#22252D] text-[#3F3A34] dark:text-[#E7E3DC] border border-[#DDD6CC] dark:border-[#363B47] hover:bg-[#F1ECE4] dark:hover:bg-[#2A2E38] transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          {hideRecall && (
            <div className="no-print mt-2.5 flex items-center gap-2 text-xs text-[#9A4B16] dark:text-[#F2B57A] bg-[#FEF6EC] dark:bg-[#2B1F14] border border-[#F5D9B8] dark:border-[#4D341E] rounded-lg px-3 py-1.5">
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
              <span>
                Active Recall Mode: {activeTab === 'reactions' ? 'reagents and products' : 'conversion reagents'} are
                blurred. Tap any blurred card segment to check your memory.
              </span>
            </div>
          )}
        </div>

        {/* ================================================================
            SCROLLABLE CONTENT BODY
        ================================================================ */}
        <div className="atlas-print-scroll flex-1 overflow-y-auto px-4 sm:px-7 py-5 space-y-5">
          {activeTab === 'reactions' ? (
            <>
              {/* Filter Pills + Live Search */}
              <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {NAMED_REACTION_CHAPTER_FILTERS.map((f) => {
                    const active = chapterFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setChapterFilter(f.key)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#2E5A88] text-white border-[#2E5A88] dark:bg-[#4E8BC9] dark:text-[#0E131A] dark:border-[#4E8BC9]'
                            : 'bg-white dark:bg-[#1B1D22] text-[#4B463F] dark:text-[#C9C3BA] border-[#E4DED6] dark:border-[#2E323C] hover:border-[#2E5A88]/50'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8377]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reaction, reagent, or trap..."
                    className="w-full pl-9 pr-8 py-1.5 rounded-full text-xs sm:text-[13px] bg-white dark:bg-[#1B1D22] border border-[#E4DED6] dark:border-[#2E323C] text-[#1A1A1A] dark:text-[#F3F1ED] placeholder:text-[#9A9185] focus:outline-none focus:ring-2 focus:ring-[#2E5A88]/30 focus:border-[#2E5A88]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8377] hover:text-[#1A1A1A] dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Reaction Cards Grid */}
              {filteredReactions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DCD4C9] dark:border-[#323642] bg-white/70 dark:bg-[#191B20]/70 py-12 text-center">
                  <p className="font-serif text-base text-[#57534E] dark:text-[#B8B2A8]">
                    No named reactions match “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setChapterFilter('all');
                    }}
                    className="mt-3 text-xs font-medium text-[#2E5A88] dark:text-[#7BB4EA] underline underline-offset-4"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {filteredReactions.map((rxn) => {
                    const bookmarked = isBookmarked(rxn.id);
                    const reagentRevealKey = `${rxn.id}:reagent`;
                    const productRevealKey = `${rxn.id}:product`;
                    const reagentBlurred = hideRecall && !revealedKeys[reagentRevealKey];
                    const productBlurred = hideRecall && !revealedKeys[productRevealKey];

                    return (
                      <article
                        key={rxn.id}
                        className="atlas-print-card rounded-2xl bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2D313B] p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#D0C7BA] dark:hover:border-[#3E4452] transition-colors"
                      >
                        {/* Card Top Row */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-[#F4F0EA] dark:bg-[#252831] text-[#6B5E4F] dark:text-[#C5BBAE] border border-[#E5DDD2] dark:border-[#353945]">
                              #{rxn.index}
                            </span>
                            <h3 className="font-serif text-base sm:text-lg font-semibold text-[#181818] dark:text-[#F6F4EF]">
                              {rxn.name}
                            </h3>
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${CHAPTER_BADGE_STYLES[rxn.chapterKey]}`}
                            >
                              {rxn.chapterShort}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleBookmark({
                                id: rxn.id,
                                kind: 'equation',
                                classId: '12',
                                chapterId: rxn.chapterId,
                                chapterNumber: rxn.chapterNumber,
                                chapterTitle: rxn.chapterTitle,
                                title: `#${rxn.index} · ${rxn.name}`,
                                latex: rxn.equationLatex,
                                body: rxn.examTip,
                                meta: `${rxn.chapterShort} · Top 25 Named Reactions`,
                              })
                            }
                            aria-label={
                              bookmarked
                                ? `Remove ${rxn.name} from Last-Night Revision`
                                : `Bookmark ${rxn.name} to Last-Night Revision`
                            }
                            title={
                              bookmarked
                                ? 'Saved in Last-Night Revision'
                                : 'Bookmark to Last-Night Revision'
                            }
                            className={`no-print shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                              bookmarked
                                ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/60 dark:bg-[#3A2B11] dark:text-[#FCD34D] dark:border-[#92621A]'
                                : 'bg-[#FAF8F6] dark:bg-[#22252D] text-[#6B645C] dark:text-[#ACA59C] border-[#E4DED6] dark:border-[#343844] hover:border-[#D97706]/50 hover:text-[#92400E] dark:hover:text-[#FCD34D]'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                            <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Revision'}</span>
                          </button>
                        </div>

                        {/* Equation Showcase Box */}
                        <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#14161A] border border-[#EAE4DB] dark:border-[#272B34] px-3.5 sm:px-4 py-3.5 overflow-x-auto">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 text-[14px] sm:text-[15px] text-[#1C1917] dark:text-[#F3F1ED]">
                            {/* Reactants */}
                            <div className="shrink-0">
                              <MathTex tex={rxn.reactantsLatex} />
                            </div>

                            {/* Arrow with Reagents (Tap-to-reveal when Recall Mode ON) */}
                            <button
                              type="button"
                              disabled={!hideRecall}
                              onClick={() => hideRecall && toggleRevealKey(reagentRevealKey)}
                              title={reagentBlurred ? 'Tap to reveal reagents & conditions' : undefined}
                              className={`group inline-flex flex-col items-center px-2.5 py-1 rounded-lg transition-all ${
                                hideRecall
                                  ? 'cursor-pointer hover:bg-[#EFEAE2] dark:hover:bg-[#222630] border border-dashed border-[#D6CEC2] dark:border-[#3B404E]'
                                  : 'cursor-default border border-transparent'
                              }`}
                            >
                              <span
                                className={`atlas-print-unblur text-[12px] sm:text-[13px] text-[#2E5A88] dark:text-[#82B8EC] leading-tight transition-all ${
                                  reagentBlurred ? 'blur-[6px] select-none opacity-80' : ''
                                }`}
                              >
                                <MathTex tex={rxn.reagentsLatex} />
                              </span>
                              <span className="flex items-center w-full min-w-[54px] mt-0.5 text-[#8A7F72] dark:text-[#7F8694]">
                                <span className="h-[1.5px] flex-1 bg-current" />
                                <ArrowRight className="w-3.5 h-3.5 -ml-1 shrink-0" />
                              </span>
                              {reagentBlurred && (
                                <span className="no-print text-[10px] font-mono uppercase tracking-wider text-[#B45309] dark:text-[#F2B57A] mt-0.5">
                                  Tap reagent
                                </span>
                              )}
                            </button>

                            {/* Products (Tap-to-reveal when Recall Mode ON) */}
                            <button
                              type="button"
                              disabled={!hideRecall}
                              onClick={() => hideRecall && toggleRevealKey(productRevealKey)}
                              title={productBlurred ? 'Tap to reveal product' : undefined}
                              className={`relative inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-left transition-all ${
                                hideRecall
                                  ? 'cursor-pointer hover:bg-[#EFEAE2] dark:hover:bg-[#222630] border border-dashed border-[#D6CEC2] dark:border-[#3B404E]'
                                  : 'cursor-default border border-transparent'
                              }`}
                            >
                              <span
                                className={`atlas-print-unblur transition-all ${
                                  productBlurred ? 'blur-[6px] select-none opacity-80' : ''
                                }`}
                              >
                                <MathTex tex={rxn.productsLatex} />
                              </span>
                              {productBlurred && (
                                <span className="no-print inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#FEF3E7] text-[#9A4B16] dark:bg-[#2F2116] dark:text-[#F3B577] border border-[#F2D1AC] dark:border-[#533822]">
                                  Tap product
                                </span>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* 1-Line CBSE Exam Tip / Trap */}
                        <div className="mt-3 flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[#4E4841] dark:text-[#C5BFB6]">
                          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309] dark:text-[#F59E0B]" />
                          <p>
                            <span className="font-semibold text-[#1C1917] dark:text-[#F3F1ED] mr-1.5">
                              CBSE Exam Tip:
                            </span>
                            {rxn.examTip}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <>
              {/* ==============================================================
                  TAB 2: 4 GOLDEN SHORTCUTS REFERENCE STRIP
              ============================================================== */}
              <section aria-label="Four Golden Organic Conversion Shortcuts">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A6A58] dark:text-[#B5A898]">
                    4 Golden Board Conversion Shortcuts
                  </h3>
                  <span className="text-[11px] text-[#78716C] dark:text-[#9CA3AF]">
                    Master these 4 levers to crack 90% of CBSE conversions
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {GOLDEN_SHORTCUTS_12.map((sc) => (
                    <div
                      key={sc.id}
                      className="atlas-print-card rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2D313B] p-3.5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FEF4E8] text-[#9A4B16] dark:bg-[#2F2116] dark:text-[#F3B577] border border-[#F3D5B3] dark:border-[#533822] mb-1.5">
                          {sc.badge}
                        </span>
                        <h4 className="font-serif text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">
                          {sc.title}
                        </h4>
                        <div className="mt-2 py-1.5 px-2 rounded-lg bg-[#FAF8F5] dark:bg-[#14161A] border border-[#EDE7DF] dark:border-[#272B34] overflow-x-auto text-[12.5px]">
                          <MathTex tex={sc.formulaLatex} />
                        </div>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-relaxed text-[#5C554D] dark:text-[#B8B2A8]">
                        {sc.note}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Strategy Filter Pills + Live Search */}
              <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CONVERSION_STRATEGY_FILTERS.map((f) => {
                    const active = strategyFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setStrategyFilter(f.key)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#145B4B] text-white border-[#145B4B] dark:bg-[#2DA489] dark:text-[#0B1714] dark:border-[#2DA489]'
                            : 'bg-white dark:bg-[#1B1D22] text-[#4B463F] dark:text-[#C9C3BA] border-[#E4DED6] dark:border-[#2E323C] hover:border-[#145B4B]/50'
                        }`}
                      >
                        {f.label}
                        {f.key !== 'all' ? ` (${f.count})` : ''}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8377]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by compound or reagent..."
                    className="w-full pl-9 pr-8 py-1.5 rounded-full text-xs sm:text-[13px] bg-white dark:bg-[#1B1D22] border border-[#E4DED6] dark:border-[#2E323C] text-[#1A1A1A] dark:text-[#F3F1ED] placeholder:text-[#9A9185] focus:outline-none focus:ring-2 focus:ring-[#145B4B]/30 focus:border-[#145B4B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8377] hover:text-[#1A1A1A] dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 15 Board Conversions Flow Cards */}
              {filteredConversions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DCD4C9] dark:border-[#323642] bg-white/70 dark:bg-[#191B20]/70 py-12 text-center">
                  <p className="font-serif text-base text-[#57534E] dark:text-[#B8B2A8]">
                    No conversions match “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setStrategyFilter('all');
                    }}
                    className="mt-3 text-xs font-medium text-[#145B4B] dark:text-[#6EE7B7] underline underline-offset-4"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {filteredConversions.map((conv) => {
                    const bookmarked = isBookmarked(conv.id);

                    return (
                      <article
                        key={conv.id}
                        className="atlas-print-card rounded-2xl bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2D313B] p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                      >
                        {/* Conversion Card Header */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-[#F4F0EA] dark:bg-[#252831] text-[#6B5E4F] dark:text-[#C5BBAE] border border-[#E5DDD2] dark:border-[#353945]">
                                #{conv.index}
                              </span>
                              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#181818] dark:text-[#F6F4EF] flex flex-wrap items-center gap-1.5">
                                <span>{conv.fromName}</span>
                                <ArrowRight className="w-4 h-4 text-[#B45309] dark:text-[#F59E0B] inline shrink-0" />
                                <span>{conv.toName}</span>
                              </h3>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EDF7F3] text-[#145B4B] border border-[#C2E3D7] dark:bg-[#162C27] dark:text-[#7AD5BF] dark:border-[#285047]">
                                {conv.strategyBadge}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#6B645C] dark:text-[#A8A196]">
                              {conv.subtitle}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleBookmark({
                                id: conv.id,
                                kind: 'equation',
                                classId: '12',
                                chapterId: 'c12-ch8',
                                chapterNumber: 8,
                                chapterTitle: 'Organic Conversions Playbook',
                                title: `Conversion #${conv.index} · ${conv.fromName} → ${conv.toName}`,
                                latex: conv.summaryLatex,
                                body: conv.examinerNote,
                                meta: `${conv.strategyBadge} · 15 Board Conversions`,
                              })
                            }
                            aria-label={
                              bookmarked
                                ? `Remove ${conv.fromName} to ${conv.toName} from Last-Night Revision`
                                : `Bookmark ${conv.fromName} to ${conv.toName} to Last-Night Revision`
                            }
                            className={`no-print shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                              bookmarked
                                ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/60 dark:bg-[#3A2B11] dark:text-[#FCD34D] dark:border-[#92621A]'
                                : 'bg-[#FAF8F6] dark:bg-[#22252D] text-[#6B645C] dark:text-[#ACA59C] border-[#E4DED6] dark:border-[#343844] hover:border-[#D97706]/50 hover:text-[#92400E] dark:hover:text-[#FCD34D]'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                            <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Revision'}</span>
                          </button>
                        </div>

                        {/* Visual Step-by-Step Arrow Flow */}
                        <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#14161A] border border-[#EAE4DB] dark:border-[#272B34] p-3.5 overflow-x-auto">
                          <div className="flex flex-wrap items-center gap-y-3 gap-x-1.5">
                            {conv.steps.map((node, idx) => {
                              const isFirst = idx === 0;
                              const isLast = idx === conv.steps.length - 1;
                              const stepRevealKey = `${conv.id}:step:${idx}`;
                              const reagentBlurred = hideRecall && !revealedKeys[stepRevealKey];

                              return (
                                <React.Fragment key={`${conv.id}-node-${idx}`}>
                                  {/* Compound Node Box */}
                                  <div
                                    className={`px-3 py-2 rounded-xl border text-center ${
                                      isLast
                                        ? 'bg-[#EDF7F3] dark:bg-[#152B25] border-[#B6DFD0] dark:border-[#285549]'
                                        : isFirst
                                        ? 'bg-[#FFFFFF] dark:bg-[#1E2128] border-[#D8CFC3] dark:border-[#373C49]'
                                        : 'bg-[#FFFFFF]/85 dark:bg-[#1A1C22] border-[#E5DFD6] dark:border-[#2E323D]'
                                    }`}
                                  >
                                    <div className="text-[13px] sm:text-[14px] text-[#1A1A1A] dark:text-[#F3F1ED] leading-snug">
                                      <MathTex tex={node.formulaLatex} />
                                    </div>
                                    <div className="mt-0.5 text-[10.5px] font-medium text-[#6B645C] dark:text-[#A59F95]">
                                      {node.compoundName}
                                    </div>
                                  </div>

                                  {/* Reagent Arrow Connector */}
                                  {node.nextReagentLatex && (
                                    <button
                                      type="button"
                                      disabled={!hideRecall}
                                      onClick={() => hideRecall && toggleRevealKey(stepRevealKey)}
                                      title={reagentBlurred ? 'Tap to reveal reagent for this step' : undefined}
                                      className={`inline-flex flex-col items-center px-2 py-1 rounded-lg transition-all ${
                                        hideRecall
                                          ? 'cursor-pointer hover:bg-[#EFEAE2] dark:hover:bg-[#222630] border border-dashed border-[#D6CEC2] dark:border-[#3B404E]'
                                          : 'cursor-default border border-transparent'
                                      }`}
                                    >
                                      {node.nextStepTag && (
                                        <span
                                          className={`atlas-print-unblur font-mono text-[9.5px] uppercase tracking-wider text-[#8C7B68] dark:text-[#9CA3AF] mb-0.5 ${
                                            reagentBlurred ? 'blur-[4px] select-none opacity-70' : ''
                                          }`}
                                        >
                                          {node.nextStepTag}
                                        </span>
                                      )}
                                      <span
                                        className={`atlas-print-unblur text-[11.5px] sm:text-[12.5px] text-[#2E5A88] dark:text-[#82B8EC] leading-tight transition-all ${
                                          reagentBlurred ? 'blur-[6px] select-none opacity-80' : ''
                                        }`}
                                      >
                                        <MathTex tex={node.nextReagentLatex} />
                                      </span>
                                      <span className="flex items-center w-full min-w-[46px] mt-0.5 text-[#8A7F72] dark:text-[#7F8694]">
                                        <span className="h-[1.5px] flex-1 bg-current" />
                                        <ArrowRight className="w-3.5 h-3.5 -ml-1 shrink-0" />
                                      </span>
                                      {reagentBlurred && (
                                        <span className="no-print text-[9.5px] font-mono uppercase tracking-wider text-[#B45309] dark:text-[#F2B57A]">
                                          Tap step
                                        </span>
                                      )}
                                    </button>
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>

                        {/* Examiner Note */}
                        <div className="mt-3 flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[#4E4841] dark:text-[#C5BFB6]">
                          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#145B4B] dark:text-[#5EEAD4]" />
                          <p>
                            <span className="font-semibold text-[#1C1917] dark:text-[#F3F1ED] mr-1.5">
                              Strategy Note:
                            </span>
                            {conv.examinerNote}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Subtle Museum Footer */}
        <div className="no-print shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-7 py-2.5 bg-[#FFFFFF] dark:bg-[#191B20] border-t border-[#E5E0D8] dark:border-[#2B2F39] text-[11px] text-[#78716C] dark:text-[#9CA3AF]">
          <span>
            CBSE Class XII Board 2026–27 · Chapters 6–9 Organic Chemistry
          </span>
          <span>
            Starred items sync instantly to your Last-Night Revision vault in Notes
          </span>
        </div>
      </div>
    </div>
  );
};
