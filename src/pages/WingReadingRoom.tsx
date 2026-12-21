import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Check,
  ArrowLeft,
  Printer,
  Highlighter,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  Bookmark,
  ClipboardCheck,
  FlaskConical,
  Calculator,
  ArrowRight,
  Atom,
  Scale,
  Crosshair,
  Droplets,
  Sun,
  Orbit,
  LineChart,
  BatteryCharging,
} from 'lucide-react';
import { ClassId, SpecimenId } from '../types/chemistry';
import { getChaptersByClass, getWingMeta, WINGS_METADATA } from '../data/wingsIndex';
import { SPECIMEN_EXHIBITS } from '../data/specimenExhibits';
import { MathTex } from '../components/MathTex';
import { ChapterDiagramSVG } from '../components/ChapterDiagramSVG';
import { ExamKeywordText } from '../components/class9/ExamKeywordText';
import { MacroMicroSplitCard } from '../components/class9/MacroMicroSplitCard';
import { InquiryFlipCards } from '../components/class9/InquiryFlipCards';
import { ContrastStrip } from '../components/class9/ContrastStrip';
import { RapidMasteryCheck } from '../components/class9/RapidMasteryCheck';
import { RecallEquationBox } from '../components/class10/RecallEquationBox';
import { useRevisionBookmarks } from '../utils/revisionBookmarks';

const TyndallBeamWidget = React.lazy(() =>
  import('../components/class9/TyndallBeamWidget').then((m) => ({ default: m.TyndallBeamWidget }))
);
const SeparationMatcherWidget = React.lazy(() =>
  import('../components/class9/SeparationMatcherWidget').then((m) => ({
    default: m.SeparationMatcherWidget,
  }))
);
const BohrShellSliderWidget = React.lazy(() =>
  import('../components/class9/BohrShellSliderWidget').then((m) => ({
    default: m.BohrShellSliderWidget,
  }))
);
const HistoricalAtomicTimeline = React.lazy(() =>
  import('../components/class9/HistoricalAtomicTimeline').then((m) => ({
    default: m.HistoricalAtomicTimeline,
  }))
);
const CrissCrossFormulaWidget = React.lazy(() =>
  import('../components/class9/CrissCrossFormulaWidget').then((m) => ({
    default: m.CrissCrossFormulaWidget,
  }))
);
const MolecularMassBreakdownWidget = React.lazy(() =>
  import('../components/class9/MolecularMassBreakdownWidget').then((m) => ({
    default: m.MolecularMassBreakdownWidget,
  }))
);
const GalvanicCellSimulator = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.GalvanicCellSimulator,
  }))
);
const KineticsArrheniusLab = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.KineticsArrheniusLab,
  }))
);
const CrystalFieldExplorer = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.CrystalFieldExplorer,
  }))
);
const Sn1Sn2MechanismStudio = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.Sn1Sn2MechanismStudio,
  }))
);
const QuantumOrbitalViewer = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.QuantumOrbitalViewer,
  }))
);
const VseprStudio3D = React.lazy(() =>
  import('../components/specimens/VseprStudio3D').then((m) => ({
    default: m.VseprStudio3D,
  }))
);
const LeChatelierLab = React.lazy(() =>
  import('../components/specimens/LabSpecimens').then((m) => ({
    default: m.LeChatelierLab,
  }))
);
const HessLawExplorerWidget = React.lazy(() =>
  import('../components/class11/HessLawExplorerWidget').then((m) => ({
    default: m.HessLawExplorerWidget,
  }))
);
const IsomerismIupacSandboxWidget = React.lazy(() =>
  import('../components/class11/IsomerismIupacSandboxWidget').then((m) => ({
    default: m.IsomerismIupacSandboxWidget,
  }))
);

const ReactionBalancerWidget = React.lazy(() =>
  import('../components/class10/ReactionBalancerWidget').then((m) => ({
    default: m.ReactionBalancerWidget,
  }))
);
const IndicatorpHLabWidget = React.lazy(() =>
  import('../components/class10/IndicatorpHLabWidget').then((m) => ({
    default: m.IndicatorpHLabWidget,
  }))
);
const FiveSaltsAtlasCard = React.lazy(() =>
  import('../components/class10/FiveSaltsAtlasCard').then((m) => ({
    default: m.FiveSaltsAtlasCard,
  }))
);
const ReactivityDisplacementWidget = React.lazy(() =>
  import('../components/class10/ReactivityDisplacementWidget').then((m) => ({
    default: m.ReactivityDisplacementWidget,
  }))
);
const ElectronDotIonicWidget = React.lazy(() =>
  import('../components/class10/ElectronDotIonicWidget').then((m) => ({
    default: m.ElectronDotIonicWidget,
  }))
);
const IUPACBuilderWidget = React.lazy(() =>
  import('../components/class10/IUPACBuilderWidget').then((m) => ({
    default: m.IUPACBuilderWidget,
  }))
);
const MicelleActionWidget = React.lazy(() =>
  import('../components/class10/MicelleActionWidget').then((m) => ({
    default: m.MicelleActionWidget,
  }))
);
const ObservationDetectiveWidget = React.lazy(() =>
  import('../components/class10/ObservationDetectiveWidget').then((m) => ({
    default: m.ObservationDetectiveWidget,
  }))
);
const ActivityStepperWidget = React.lazy(() =>
  import('../components/class10/ActivityStepperWidget').then((m) => ({
    default: m.ActivityStepperWidget,
  }))
);
const BrineToSaltsFlowchart = React.lazy(() =>
  import('../components/class10/BrineToSaltsFlowchart').then((m) => ({
    default: m.BrineToSaltsFlowchart,
  }))
);
const MetallurgyRoutePicker = React.lazy(() =>
  import('../components/class10/MetallurgyRoutePicker').then((m) => ({
    default: m.MetallurgyRoutePicker,
  }))
);
const OrganicConversionWeb = React.lazy(() =>
  import('../components/class10/OrganicConversionWeb').then((m) => ({
    default: m.OrganicConversionWeb,
  }))
);
const LazyPhysicalChemDojo = React.lazy(() =>
  import('../components/PhysicalChemDojo').then((m) => ({
    default: m.PhysicalChemDojo,
  }))
);

interface WingReadingRoomProps {
  onOpenSpecimen: (id: SpecimenId) => void;
  onSelectClass?: (id: ClassId) => void;
  focusMode?: boolean;
  onToggleFocusMode?: () => void;
  onExitFocusMode?: () => void;
  onOpenNamedReactionsAtlas?: (initialTab?: 'reactions' | 'conversions') => void;
}

export const WingReadingRoom: React.FC<WingReadingRoomProps> = ({
  onOpenSpecimen,
  onSelectClass,
  focusMode = false,
  onToggleFocusMode,
  onExitFocusMode,
  onOpenNamedReactionsAtlas,
}) => {
  const { classId } = useParams<{ classId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const validClassId: ClassId =
    classId === '9' || classId === '10' || classId === '11' || classId === '12' ? classId : '12';

  const wingMeta = getWingMeta(validClassId);
  const chapters = getChaptersByClass(validClassId);

  const chapterParam = searchParams.get('chapter');
  const tabParam = searchParams.get('tab');
  const dojoOpen = validClassId === '12' && searchParams.get('view') === 'dojo';
  const dojoChParam = searchParams.get('ch');
  const dojoInitialChapter: 'all' | 1 | 2 | 3 =
    dojoChParam === '1' ? 1 : dojoChParam === '2' ? 2 : dojoChParam === '3' ? 3 : 'all';
  const activeChapterIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === chapterParam)
  );
  const activeChapter = chapters[activeChapterIndex] || chapters[0];
  const prevChapter = activeChapterIndex > 0 ? chapters[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < chapters.length - 1 ? chapters[activeChapterIndex + 1] : null;

  const [activeTab, setActiveTab] = useState<'notes' | 'short-notes' | 'specimen' | 'ncert' | 'cbq'>(
    tabParam === 'short-notes' && activeChapter.shortNotes ? 'short-notes' : 'notes'
  );
  const [examMode, setExamMode] = useState<boolean>(false);
  const [hideProducts, setHideProducts] = useState<boolean>(false);
  const { bookmarks, isBookmarked, toggleBookmark } = useRevisionBookmarks();
  const [openDeepDiveIdx, setOpenDeepDiveIdx] = useState<number | null>(0);
  const [openSolutionId, setOpenSolutionId] = useState<string | null>(
    activeChapter.ncertSolutions[0]?.id || null
  );
  const [openCbqIds, setOpenCbqIds] = useState<Record<string, boolean>>({});
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onSelectClass?.(validClassId);
  }, [validClassId, onSelectClass]);

  useEffect(() => {
    return () => {
      onExitFocusMode?.();
    };
  }, [onExitFocusMode]);

  useEffect(() => {
    setOpenSolutionId(activeChapter.ncertSolutions[0]?.id || null);
    setOpenDeepDiveIdx(0);
    setOpenCbqIds({});
    setDropdownOpen(false);
    if (tabParam === 'short-notes' && activeChapter.shortNotes) {
      setActiveTab('short-notes');
    } else if (!activeChapter.shortNotes) {
      setActiveTab((prev) => (prev === 'short-notes' ? 'notes' : prev));
    }
  }, [activeChapter.id, activeChapter.shortNotes, tabParam]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
        } else if (focusMode) {
          onExitFocusMode?.();
        }
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen, focusMode, onExitFocusMode]);

  const handleSelectChapter = (chapterId: string) => {
    setSearchParams({ chapter: chapterId });
    setDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCbqScheme = (id: string) => {
    setOpenCbqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const linkedSpecimenMeta =
    SPECIMEN_EXHIBITS.find((s) => s.id === activeChapter.linkedSpecimenId) || SPECIMEN_EXHIBITS[0];

  const shortTopicTag = activeChapter.accessionCode.split('·')[1]?.trim() || 'NCERT';

  return (
    <div
      className={
        focusMode
          ? 'w-full px-4 sm:px-8 lg:px-12 pt-4 pb-20'
          : 'max-w-6xl xl:max-w-7xl mx-auto w-full px-4 sm:px-8 pt-10 sm:pt-12 pb-24 lg:pb-14'
      }
    >
      {/* Top Wing Breadcrumb & Class Wing Switcher (Hidden in Fullscreen Focus Mode) */}
      {!focusMode && (
        <>
          <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E7E4DF] dark:border-[#2A2D34]">
            <div className="flex items-center gap-3 text-xs font-mono">
              <Link
                to="/"
                className="text-stone-500 hover:text-[#1A1918] dark:hover:text-white flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Curatorial Home
              </Link>
              <span className="text-stone-400">/</span>
              <span className="uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
                {wingMeta.wingRoman} · {wingMeta.classTitle}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {WINGS_METADATA.map((w) => (
                <Link
                  key={w.classId}
                  to={`/wing/${w.classId}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    w.classId === validClassId
                      ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                      : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {w.wingRoman} (Class {w.classId})
                </Link>
              ))}
            </div>
          </div>

          {/* Wing Curatorial Banner */}
          <div className="no-print pt-7 pb-6 border-b border-[#E7E4DF] dark:border-[#2A2D34]">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              {wingMeta.subtitle}
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-semibold mt-1 text-[#1A1918] dark:text-[#F5F3EF]">
              {wingMeta.wingTitle}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
              {wingMeta.curatorialStatement}
            </p>
          </div>

          {/* Compact Foundation Interactive Lab Launch Chips (Classes IX, X & XI) */}
          {(validClassId === '9' || validClassId === '10' || validClassId === '11') && (
            <div className="no-print mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mr-1">
                New Interactive Labs:
              </span>
              <Link
                to="/labs/valency-charge"
                className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-xs font-mono font-semibold text-[#047857] dark:text-emerald-300 hover:border-[#047857] dark:hover:border-emerald-400 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Atom className="w-3.5 h-3.5" />
                <span>Valency &amp; Charge Detector</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                to="/labs/polyatomic-charges"
                className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Polyatomic Ion Charge Lab</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          )}

          {/* Class XII Prominent Physical Chemistry Numericals Dojo Entry Card */}
          {validClassId === '12' && !dojoOpen && (
            <div className="no-print mt-5 rounded-[24px] bg-gradient-to-br from-[#F7FAFE] via-[#F0F5FC] to-[#E8F0FB] dark:from-[#171E29] dark:via-[#141A24] dark:to-[#12161E] border border-[#C9DCF0] dark:border-[#2C4663] p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Class XII Physical Chemistry · 23 Marks Weightage</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-[#192838] border border-[#C9DCF0] dark:border-[#2C4663] text-[11px] font-mono text-[#1E4E79] dark:text-[#8CC2F0]">
                      Ch 1–3 · 60 PYQs
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                    23-Mark Physical Chemistry Numericals Dojo (60 PYQs)
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    20 Board + NEET/JEE Main + HOTS numericals each for Solutions, Electrochemistry, and Chemical Kinetics with 3-stage progressive hints, CBSE step-marking schemes, mastery tracker, and custom inline SVG schematics.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchParams({ chapter: activeChapter.id, view: 'dojo' });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Open Numericals Dojo (60 PYQs)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {activeChapter.chapterNumber >= 1 && activeChapter.chapterNumber <= 3 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchParams({
                          chapter: activeChapter.id,
                          view: 'dojo',
                          ch: String(activeChapter.chapterNumber),
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-h-[42px] px-3.5 py-2 rounded-full bg-white dark:bg-[#1B1D22] border border-[#C9DCF0] dark:border-[#2C4663] text-xs font-mono font-semibold text-[#1E4E79] dark:text-[#8CC2F0] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      Practice Ch {activeChapter.chapterNumber} (20 Qs)
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {dojoOpen ? (
        <div className="mt-6">
          <Suspense
            fallback={
              <div className="rounded-[24px] border border-[#E5E0D8] dark:border-[#2A2D34] bg-white dark:bg-[#1B1D22] p-8 text-center text-xs font-mono text-stone-500">
                Loading 23-Mark Physical Chemistry Numericals Dojo...
              </div>
            }
          >
            <LazyPhysicalChemDojo
              initialChapter={dojoInitialChapter}
              headerAction={
                <button
                  type="button"
                  onClick={() => {
                    setSearchParams({ chapter: activeChapter.id });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#1A1918] dark:hover:border-stone-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Chapter Reading Room</span>
                </button>
              }
            />
          </Suspense>
        </div>
      ) : (
        <>

      {/* Sleek Sticky Chapter Selector Bar */}
      <div
        className={`no-print sticky z-20 -mx-4 px-4 sm:-mx-8 sm:px-8 ${
          focusMode ? 'top-0 py-3.5' : 'top-14 lg:top-16 mt-5 py-3'
        } bg-[#FAF8F6]/96 dark:bg-[#121316]/96 backdrop-blur-md border-b border-[#E5E0D8] dark:border-[#2A2D34]`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 w-full">
          {/* Left: Custom Styled Chapter Dropdown Menu */}
          <div ref={dropdownRef} className="relative w-full sm:w-auto sm:flex-1 sm:max-w-lg lg:max-w-xl min-w-0">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className="w-full min-h-[42px] px-4 py-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400 dark:hover:border-stone-500 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap shrink-0 tabular-nums">
                  Chapter {String(activeChapter.chapterNumber).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-stone-400 shrink-0">
                  ·
                </span>
                <span className="text-xs sm:text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] truncate min-w-0">
                  {activeChapter.title}
                </span>
                <span className="hidden xl:inline text-xs font-mono text-stone-400 dark:text-stone-500 truncate min-w-0">
                  — {shortTopicTag}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="listbox"
                aria-label={`${wingMeta.classTitle} Chapters`}
                className="absolute left-0 right-0 mt-2 rounded-[22px] bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] shadow-xl overflow-hidden z-40"
              >
                <div className="px-4 py-2.5 bg-[#FAF8F6] dark:bg-[#121316] border-b border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  <span>
                    {wingMeta.wingRoman} · {wingMeta.classTitle}
                  </span>
                  <span className="tabular-nums">{chapters.length} Chapters</span>
                </div>
                <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#E7E4DF] dark:divide-[#2E323B]">
                  {chapters.map((ch) => {
                    const isCurrent = ch.id === activeChapter.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        role="option"
                        aria-selected={isCurrent}
                        onClick={() => handleSelectChapter(ch.id)}
                        className={`w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#F4F1EA] dark:bg-[#23262E]'
                            : 'hover:bg-[#FAF8F6] dark:hover:bg-[#23262E]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                            <span className={isCurrent ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold' : ''}>
                              CHAPTER {String(ch.chapterNumber).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{ch.accessionCode.split('·')[1]?.trim() || 'NCERT'}</span>
                          </div>
                          <div
                            className={`mt-0.5 text-sm font-display font-semibold ${
                              isCurrent
                                ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                                : 'text-[#1A1918] dark:text-[#F5F3EF]'
                            }`}
                          >
                            {ch.title}
                          </div>
                          <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                            <ExamKeywordText text={ch.subtitle} active={false} />
                          </div>
                        </div>
                        {isCurrent && (
                          <Check className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Class XII Named Reactions Atlas + Compact Prev / Next + Fullscreen Focus Controls */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
            {validClassId === '12' && onOpenNamedReactionsAtlas && (
              <button
                type="button"
                onClick={() => onOpenNamedReactionsAtlas('reactions')}
                className="min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FEF3E7] hover:bg-[#FDE6CC] text-[#8C3D10] border border-[#EBC69B] dark:bg-[#2F2116] dark:hover:bg-[#3D2A1B] dark:text-[#F5BC82] dark:border-[#5D3F26] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_1px_2px_rgba(180,83,9,0.08)]"
              >
                <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xl:inline">Top 25 Named Reactions &amp; Conversions</span>
                <span className="xl:hidden">Top 25 Named Reactions</span>
              </button>
            )}
            <button
              type="button"
              disabled={!prevChapter}
              onClick={() => prevChapter && handleSelectChapter(prevChapter.id)}
              title={prevChapter ? `Previous: ${prevChapter.title}` : 'First chapter'}
              className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-mono border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={!nextChapter}
              onClick={() => nextChapter && handleSelectChapter(nextChapter.id)}
              title={nextChapter ? `Next: ${nextChapter.title}` : 'Last chapter'}
              className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-mono border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {onToggleFocusMode && (
              <button
                type="button"
                onClick={onToggleFocusMode}
                aria-pressed={focusMode}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-mono inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  focusMode
                    ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316] shadow-sm'
                    : 'border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] text-stone-700 dark:text-stone-200 hover:border-stone-400'
                }`}
              >
                {focusMode ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Fullscreen Focus</span>
                    <span className="sm:hidden">Focus</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width Distraction-Free Reading Room */}
      <div className="print-reading-container mt-6 min-w-0 max-w-full">
        <section className="print-reading-container w-full max-w-full min-w-0 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-4 sm:p-8 lg:p-10">
          {/* Museum Placard Header */}
          <div className="border-b border-[#E7E4DF] dark:border-[#2E323B] pb-6 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              <span>
                {activeChapter.wingLabel} · CHAPTER {String(activeChapter.chapterNumber).padStart(2, '0')}
              </span>
              <span>{activeChapter.accessionCode}</span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] break-words">
                  {activeChapter.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm font-mono text-stone-500 dark:text-stone-400 break-words">
                  <ExamKeywordText text={activeChapter.subtitle} active={false} />
                </p>
              </div>
              <div className="no-print mt-2 flex flex-wrap items-center gap-2 max-w-full">
                {activeChapter.examKeywords && activeChapter.examKeywords.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setExamMode((prev) => !prev)}
                    aria-pressed={examMode}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-mono border rounded-full transition-colors max-w-full whitespace-normal sm:whitespace-nowrap text-left cursor-pointer ${
                      examMode
                        ? 'bg-amber-100/90 dark:bg-amber-900/50 border-amber-500/70 text-[#1A1918] dark:text-amber-100'
                        : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-amber-500/60'
                    }`}
                  >
                    <Highlighter className="w-3.5 h-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                    <span>{activeChapter.examModeLabel || 'Exam Mode: Highlight NCERT Keywords'}</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold shrink-0">
                      {examMode ? 'ON' : 'OFF'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setHideProducts((prev) => !prev)}
                  aria-pressed={hideProducts}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-mono border rounded-full transition-colors max-w-full whitespace-normal sm:whitespace-nowrap text-left cursor-pointer ${
                    hideProducts
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316] dark:border-[#60A5FA]'
                      : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]/60'
                  }`}
                >
                  {hideProducts ? (
                    <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" />
                  )}
                  <span>
                    {activeChapter.classId === '9'
                      ? 'Hide Answers (Test Recall)'
                      : 'Hide Products (Test Recall)'}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold shrink-0">
                    {hideProducts ? 'ON' : 'OFF'}
                  </span>
                </button>

                {bookmarks.length > 0 && (
                  <Link
                    to="/notes?tab=bookmarks"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-mono border rounded-full bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-[#047857] dark:text-emerald-400 hover:border-[#047857]/60 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Bookmark className="w-3.5 h-3.5 fill-current" />
                    <span>Saved Deck ({bookmarks.length})</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Museum Placard Chapter Metadata Strip */}
            {activeChapter.headerMeta && activeChapter.headerMeta.length > 0 && (
              <div className="mt-4 px-3.5 sm:px-4 py-2.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-stone-600 dark:text-stone-300 tabular-nums">
                {activeChapter.headerMeta.map((item, metaIdx) => (
                  <React.Fragment key={metaIdx}>
                    {metaIdx > 0 && (
                      <span aria-hidden="true" className="text-stone-400 dark:text-stone-500">
                        •
                      </span>
                    )}
                    <span className={metaIdx === 0 ? 'font-semibold text-[#1D4ED8] dark:text-[#60A5FA]' : ''}>
                      <ExamKeywordText text={item} active={false} />
                    </span>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Quick-Launch Interactive Labs for Class XI · Chapter 2 (Structure of Atom) */}
            {activeChapter.id === 'c11-ch2' && (
              <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mr-1">
                  Interactive Ch 2 Labs:
                </span>
                <Link
                  to="/labs/rutherford-scattering"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#FEF3E7] dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-xs font-mono font-semibold text-[#9A4B16] dark:text-amber-300 hover:border-[#D97706] dark:hover:border-amber-400 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>Rutherford Scattering</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  to="/labs/millikan-oil-drop"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Millikan Oil Drop</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  to="/labs/photoelectric-effect"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#F5F3FF] dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] text-xs font-mono font-semibold text-[#6D28D9] dark:text-violet-300 hover:border-[#6D28D9] dark:hover:border-violet-400 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Photoelectric Effect</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  to="/labs/orbitals-3d"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#F0F9FF] dark:bg-[#0F2433] border border-[#BAE6FD] dark:border-[#1E4B63] text-xs font-mono font-semibold text-[#0369A1] dark:text-sky-300 hover:border-[#0284C7] dark:hover:border-sky-400 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Orbit className="w-3.5 h-3.5" />
                  <span>3D Orbitals Studio</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}

            {/* Quick-Launch Interactive Lab for Class XII · Chapter 2 (Electrochemistry) */}
            {activeChapter.id === 'c12-ch2' && (
              <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mr-1">
                  Interactive Ch 2 Lab:
                </span>
                <Link
                  to="/labs/she-half-cell-emf"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <BatteryCharging className="w-3.5 h-3.5" />
                  <span>SHE Half-Cell EMF &amp; Nernst Lab</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}

            {/* Quick-Launch Interactive Lab for Class XII · Chapter 3 (Chemical Kinetics) */}
            {activeChapter.id === 'c12-ch3' && (
              <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mr-1">
                  Interactive Ch 3 Lab:
                </span>
                <Link
                  to="/labs/chemical-kinetics-graphs"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-xs font-mono font-semibold text-[#047857] dark:text-emerald-300 hover:border-[#047857] dark:hover:border-emerald-400 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <LineChart className="w-3.5 h-3.5" />
                  <span>Chemical Kinetics Graph Studio + 12 Qs</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}

            {/* Reading Room Navigation Bar */}
            <div className="no-print mt-6 flex flex-wrap lg:flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setActiveTab('notes')}
                className={`px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'notes'
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/40'
                }`}
              >
                Curated Notes &amp; Diagrams
              </button>
              {activeChapter.shortNotes && (
                <button
                  type="button"
                  onClick={() => setActiveTab('short-notes')}
                  className={`px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'short-notes'
                      ? 'bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316]'
                      : 'border border-[#047857]/40 dark:border-emerald-500/40 text-[#047857] dark:text-emerald-400 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30'
                  }`}
                >
                  {activeChapter.shortNotes.tabLabel || 'Short Notes (CBSE 2026–27)'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('specimen')}
                className={`px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'specimen'
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/40'
                }`}
              >
                Linked Specimen
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ncert')}
                className={`px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'ncert'
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/40'
                }`}
              >
                NCERT Solutions ({activeChapter.ncertSolutions.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('cbq')}
                className={`px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'cbq'
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/40'
                }`}
              >
                Board Practice ({activeChapter.competencyQuestions.length})
              </button>
            </div>
          </div>

          {/* SECTION 1: CURATED NOTES & VISUAL DIAGRAMS */}
          {activeTab === 'notes' && (
            <div className="pt-6 flex items-start gap-7 xl:gap-10">
              {/* Compact Sticky Left Section Outline (Desktop only; auto-hidden in Focus Mode) */}
              {!focusMode && activeChapter.sections.length > 0 && (
                <aside
                  aria-label="Chapter Section Outline"
                  className="no-print hidden lg:block w-44 xl:w-48 shrink-0 sticky top-36 self-start max-h-[calc(100vh-10rem)] overflow-y-auto pr-2"
                >
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500 font-semibold pb-2 mb-2 border-b border-[#E7E4DF] dark:border-[#2A2D34]">
                    On This Page
                  </div>
                  <nav className="space-y-1 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById('note-plates')?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        })
                      }
                      className="w-full text-left px-2 py-1.5 rounded-md text-stone-600 dark:text-stone-400 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] hover:bg-[#F4F1EA]/70 dark:hover:bg-[#1B1D22] transition-colors font-mono text-[11px] cursor-pointer"
                    >
                      Visual Plates
                    </button>
                    {activeChapter.sections.map((sec, idx) => {
                      const isAtAGlance = sec.heading.toLowerCase().includes('at a glance');
                      const targetId = isAtAGlance ? 'note-at-a-glance' : `note-sec-${idx}`;
                      const shortHeading = isAtAGlance
                        ? 'At a Glance'
                        : sec.heading.length > 34
                          ? `${sec.heading.slice(0, 32).trim()}…`
                          : sec.heading;
                      return (
                        <button
                          key={targetId}
                          type="button"
                          onClick={() =>
                            document.getElementById(targetId)?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            })
                          }
                          title={sec.heading}
                          className="w-full text-left px-2 py-1.5 rounded-md text-stone-600 dark:text-stone-400 hover:text-[#1A1918] dark:hover:text-[#F5F3EF] hover:bg-[#F4F1EA]/70 dark:hover:bg-[#1B1D22] transition-colors leading-snug cursor-pointer"
                        >
                          {shortHeading}
                        </button>
                      );
                    })}
                  </nav>
                </aside>
              )}

              <div className="flex-1 min-w-0 space-y-8">
                {/* Chapter Concept Lead Card */}
                <div className="border border-[#E7E4DF] dark:border-[#2A2D34] border-l-4 border-l-[#1D4ED8] dark:border-l-[#60A5FA] bg-[#FBF9F6] dark:bg-[#141720] px-5 py-4 rounded-r-xl space-y-1.5 max-w-4xl">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                    Chapter Concept Lead
                  </div>
                  <p className="text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-relaxed">
                    <ExamKeywordText
                      text={activeChapter.curatorialLead}
                      keywords={activeChapter.examKeywords}
                      active={examMode}
                    />
                  </p>
                </div>

                {/* Bespoke Inline SVG Diagram */}
                <div id="note-plates" className="scroll-mt-32">
                  <ChapterDiagramSVG type={activeChapter.diagramType} title={activeChapter.title} />
                </div>

                {/* Editorial Note Sections */}
                {activeChapter.sections.map((sec, idx) => {
                  const isAtAGlance = sec.heading.toLowerCase().includes('at a glance');
                  return (
                  <div
                    key={idx}
                    id={isAtAGlance ? 'note-at-a-glance' : `note-sec-${idx}`}
                    className="scroll-mt-32 space-y-5 pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]"
                  >
                    <h3 className="text-xl sm:text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      <ExamKeywordText text={sec.heading} active={false} />
                    </h3>

                  {sec.prose.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-3xl"
                    >
                      <ExamKeywordText
                        text={p}
                        keywords={activeChapter.examKeywords}
                        active={examMode}
                      />
                    </p>
                  ))}

                  {/* 1. NCERT Definition Placards (Accent-Coded Left Border) */}
                  {sec.definitionPlacards && sec.definitionPlacards.length > 0 && (
                    <div className="space-y-4">
                      {sec.definitionPlacards.map((def, dIdx) => {
                        const lbl = (def.label || '').toUpperCase();
                        const isIndia = lbl.includes('INDIA') || lbl.includes('CONTRIBUTION');
                        const isActivity = lbl.includes('ACTIVITY');
                        const isSafety = lbl.includes('SAFETY');
                        const cardTone = isIndia
                          ? 'bg-[#FFFBEB] dark:bg-[#211A10] border-[#FDE68A] dark:border-[#5C441A] border-l-[#B45309] dark:border-l-amber-400'
                          : isActivity
                            ? 'bg-[#F3FAF7] dark:bg-[#101C17] border-[#CCE8DB] dark:border-[#1E4435] border-l-[#047857] dark:border-l-emerald-400'
                            : isSafety
                              ? 'bg-[#FDF5F0] dark:bg-[#231915] border-[#E8C5B5] dark:border-[#5C3322] border-l-[#C2410C] dark:border-l-orange-400'
                              : 'bg-[#FBF9F6] dark:bg-[#141720] border-[#E7E4DF] dark:border-[#2A2D34] border-l-[#1D4ED8] dark:border-l-[#60A5FA]';
                        const labelTone = isIndia
                          ? 'text-[#B45309] dark:text-amber-400'
                          : isActivity
                            ? 'text-[#047857] dark:text-emerald-400'
                            : isSafety
                              ? 'text-[#C2410C] dark:text-orange-400'
                              : 'text-[#1D4ED8] dark:text-[#60A5FA]';
                        return (
                        <div
                          key={dIdx}
                          className={`border border-l-[3px] p-5 space-y-3 ${cardTone}`}
                        >
                          <div className={`text-[11px] font-serif tracking-[0.14em] uppercase font-semibold ${labelTone}`}>
                            {def.label || 'NCERT DEFINITION'}
                          </div>
                          <div className="text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                            <ExamKeywordText text={def.title} active={false} />
                          </div>
                          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                            <ExamKeywordText
                              text={def.body}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </p>
                          {def.equation && (
                            <div className="p-3 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                              <MathTex tex={def.equation} block />
                            </div>
                          )}
                          {def.variableLegend && def.variableLegend.length > 0 && (
                            <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                              {def.variableLegend.map((v, vIdx) => (
                                <div key={vIdx} className="text-stone-600 dark:text-stone-300">
                                  <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                    <MathTex tex={v.symbol} />
                                  </span>
                                  <span> — </span>
                                  <ExamKeywordText text={v.meaning} active={false} />
                                  {v.unit && (
                                    <span className="ml-1 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                      (<ExamKeywordText text={v.unit} active={false} />)
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 2. Canonical Formula & Units Cards */}
                  {sec.formulaCards && sec.formulaCards.length > 0 && (
                    <div className="space-y-4">
                      {sec.formulaCards.map((fc, fcIdx) => (
                        <div
                          key={fcIdx}
                          className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                              {fc.heading || 'CANONICAL FORMULAS & SI UNITS'}
                            </div>
                            <button
                              type="button"
                              onClick={() => setHideProducts((prev) => !prev)}
                              aria-pressed={hideProducts}
                              className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono border transition-colors cursor-pointer ${
                                hideProducts
                                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                                  : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-[#1D4ED8]/60'
                              }`}
                            >
                              {hideProducts ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              <span>
                                {activeChapter.classId === '9'
                                  ? hideProducts
                                    ? 'Answers Hidden'
                                    : 'Hide Answers'
                                  : hideProducts
                                    ? 'Products Hidden'
                                    : 'Hide Products'}
                              </span>
                            </button>
                          </div>
                          <div className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B]">
                            {fc.items.map((item, itIdx) => {
                              const eqBookmarkId = `eq:${activeChapter.id}:s${idx}:fc${fcIdx}:i${itIdx}`;
                              const saved = isBookmarked(eqBookmarkId);
                              return (
                                <div key={itIdx} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="text-xs sm:text-sm font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                                      <ExamKeywordText text={item.label} active={false} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {item.units && (
                                        <div className="text-[11px] font-mono text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                                          <ExamKeywordText text={item.units} active={false} />
                                        </div>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          toggleBookmark({
                                            id: eqBookmarkId,
                                            kind: 'equation',
                                            classId: activeChapter.classId,
                                            chapterId: activeChapter.id,
                                            chapterTitle: activeChapter.title,
                                            chapterNumber: activeChapter.chapterNumber,
                                            title: item.label,
                                            latex: item.latex,
                                            body: item.note,
                                            meta: item.units,
                                          })
                                        }
                                        aria-label={saved ? 'Remove equation from Revision Deck' : 'Bookmark equation to Last-Night Revision Deck'}
                                        title={saved ? 'Saved in Revision Deck' : 'Save to Last-Night Revision Deck'}
                                        className={`no-print p-1.5 rounded-full border transition-colors cursor-pointer ${
                                          saved
                                            ? 'bg-amber-100/90 dark:bg-amber-900/40 border-amber-400 text-[#9A3412] dark:text-amber-300'
                                            : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-400 hover:text-[#1A1918] dark:hover:text-stone-200'
                                        }`}
                                      >
                                        <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                                      </button>
                                    </div>
                                  </div>
                                  <div className="p-2.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]">
                                    <RecallEquationBox latex={item.latex} hideProducts={hideProducts} />
                                  </div>
                                  {item.note && (
                                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                                      <ExamKeywordText
                                        text={item.note}
                                        keywords={activeChapter.examKeywords}
                                        active={examMode}
                                      />
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          {fc.variableLegend && fc.variableLegend.length > 0 && (
                            <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                              <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">
                                VARIABLE LEGEND
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                {fc.variableLegend.map((v, vIdx) => (
                                  <div key={vIdx} className="text-stone-600 dark:text-stone-300">
                                    <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                      <MathTex tex={v.symbol} />
                                    </span>
                                    <span> : </span>
                                    <ExamKeywordText text={v.meaning} active={false} />
                                    {v.unit && (
                                      <span className="ml-1 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                        [{v.unit}]
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Legacy KaTeX Equations Box */}
                  {sec.equations && sec.equations.length > 0 && (
                    <div className="my-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500">
                          CANONICAL EQUATIONS &amp; LAWS
                        </div>
                        <button
                          type="button"
                          onClick={() => setHideProducts((prev) => !prev)}
                          aria-pressed={hideProducts}
                          className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono border transition-colors cursor-pointer ${
                            hideProducts
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                              : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-[#1D4ED8]/60'
                          }`}
                        >
                          {hideProducts ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          <span>{hideProducts ? 'Products Hidden' : 'Hide Products'}</span>
                        </button>
                      </div>
                      {sec.equations.map((eq, eIdx) => {
                        const eqBookmarkId = `eq:${activeChapter.id}:s${idx}:leg${eIdx}`;
                        const saved = isBookmarked(eqBookmarkId);
                        return (
                          <div
                            key={eIdx}
                            className="pt-2 first:pt-0 border-t first:border-t-0 border-[#E7E4DF] dark:border-[#2E323B]"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="text-xs font-mono text-stone-500">
                                <ExamKeywordText text={eq.label} active={false} />
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  toggleBookmark({
                                    id: eqBookmarkId,
                                    kind: 'equation',
                                    classId: activeChapter.classId,
                                    chapterId: activeChapter.id,
                                    chapterTitle: activeChapter.title,
                                    chapterNumber: activeChapter.chapterNumber,
                                    title: eq.label,
                                    latex: eq.latex,
                                  })
                                }
                                aria-label={saved ? 'Remove equation from Revision Deck' : 'Bookmark equation'}
                                className={`no-print p-1 rounded-full border transition-colors cursor-pointer ${
                                  saved
                                    ? 'bg-amber-100/90 dark:bg-amber-900/40 border-amber-400 text-[#9A3412] dark:text-amber-300'
                                    : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-400 hover:text-[#1A1918] dark:hover:text-stone-200'
                                }`}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                            <RecallEquationBox latex={eq.latex} hideProducts={hideProducts} />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 3. Structured Comparison Tables */}
                  {sec.tables && sec.tables.length > 0 && (
                    <div className="space-y-4">
                      {sec.tables.map((tbl, tIdx) => (
                        <div
                          key={tIdx}
                          className="border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto"
                        >
                          <div className="px-4 py-3 bg-[#F4F1EA] dark:bg-[#23262E] border-b border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                            <ExamKeywordText text={tbl.title} active={false} />
                          </div>
                          <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                            <thead>
                              <tr className="border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
                                {tbl.columns.map((col, cIdx) => (
                                  <th
                                    key={cIdx}
                                    className="px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-300 font-semibold"
                                  >
                                    <ExamKeywordText text={col} active={false} />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                              {tbl.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[#FBF9F6]/70 dark:hover:bg-[#23262E]/40 transition-colors"
                                >
                                  {row.map((cell, cellIdx) => (
                                    <td
                                      key={cellIdx}
                                      className={`px-4 py-3.5 align-middle leading-relaxed ${
                                        cellIdx === 0
                                          ? 'font-medium text-[#1A1918] dark:text-[#F5F3EF]'
                                          : 'text-stone-700 dark:text-stone-300'
                                      }`}
                                    >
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
                      ))}
                    </div>
                  )}

                  {/* 4. Compact Application / Clinical Mini-Cards */}
                  {sec.miniCards && sec.miniCards.items.length > 0 && (
                    <div className="space-y-3">
                      {sec.miniCards.heading && (
                        <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                          {sec.miniCards.heading}
                        </div>
                      )}
                      <div
                        className={`grid grid-cols-1 gap-4 ${
                          sec.miniCards.columns === 3
                            ? 'md:grid-cols-3'
                            : sec.miniCards.columns === 4
                              ? 'sm:grid-cols-2 lg:grid-cols-4'
                              : 'sm:grid-cols-2'
                        }`}
                      >
                        {sec.miniCards.items.map((card, cIdx) => (
                          <div
                            key={cIdx}
                            className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between gap-3"
                          >
                            <div className="space-y-2">
                              {card.badge && (
                                <div className="text-[10px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                                  {card.badge}
                                </div>
                              )}
                              <h4 className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                <ExamKeywordText text={card.title} active={false} />
                              </h4>
                              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                                <ExamKeywordText
                                  text={card.body}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </p>
                            </div>
                            {card.highlight && (
                              <div className="pt-2.5 border-t border-[#E7E4DF] dark:border-[#2E323B] text-[11px] font-mono text-[#047857] dark:text-emerald-400">
                                <ExamKeywordText text={card.highlight} active={false} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. Board "Give Reason" Callouts (Emerald Left Border) */}
                  {sec.giveReasonCallouts && sec.giveReasonCallouts.length > 0 && (
                    <div className="space-y-3">
                      {sec.giveReasonCallouts.map((gr, grIdx) => {
                        const grBookmarkId = `gr:${activeChapter.id}:s${idx}:g${grIdx}`;
                        const saved = isBookmarked(grBookmarkId);
                        return (
                          <div
                            key={grIdx}
                            className="bg-[#F5FAF7] dark:bg-[#111C18] border border-[#D4E8DD] dark:border-[#223B31] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 p-5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                                {gr.marksLabel || 'BOARD "GIVE REASON" · 2 MARKS'}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  toggleBookmark({
                                    id: grBookmarkId,
                                    kind: 'give-reason',
                                    classId: activeChapter.classId,
                                    chapterId: activeChapter.id,
                                    chapterTitle: activeChapter.title,
                                    chapterNumber: activeChapter.chapterNumber,
                                    title: gr.question,
                                    points: gr.points,
                                    meta: gr.marksLabel || 'Give Reason',
                                  })
                                }
                                aria-label={saved ? 'Remove Give Reason from Revision Deck' : 'Bookmark Give Reason to Revision Deck'}
                                title={saved ? 'Saved in Revision Deck' : 'Save to Last-Night Revision Deck'}
                                className={`no-print p-1.5 rounded-full border transition-colors cursor-pointer ${
                                  saved
                                    ? 'bg-amber-100/90 dark:bg-amber-900/40 border-amber-400 text-[#9A3412] dark:text-amber-300'
                                    : 'bg-white dark:bg-[#1B1D22] border-[#D4E8DD] dark:border-[#223B31] text-stone-400 hover:text-[#047857] dark:hover:text-emerald-300'
                                }`}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                            <div className="text-sm sm:text-base font-display font-semibold italic text-[#1A1918] dark:text-[#F5F3EF]">
                              <ExamKeywordText text={gr.question} active={false} />
                            </div>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                              {gr.points.map((pt, ptIdx) => (
                                <li key={ptIdx} className="flex items-start gap-2.5 leading-relaxed">
                                  <span className="mt-0.5 text-[11px] font-mono font-semibold text-[#047857] dark:text-emerald-400 shrink-0 tabular-nums">
                                    {String(ptIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>
                                    <ExamKeywordText
                                      text={pt}
                                      keywords={activeChapter.examKeywords}
                                      active={examMode}
                                    />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 6. Exam Trap / Mistake Alerts (Warm Terracotta Tint) */}
                  {sec.examTraps && sec.examTraps.length > 0 && (
                    <div className="space-y-3">
                      {sec.examTraps.map((trap, trIdx) => (
                        <div
                          key={trIdx}
                          className="bg-[#FDF5F0] dark:bg-[#231915] border border-[#E8C5B5] dark:border-[#5C3322] p-5 space-y-2.5"
                        >
                          <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
                            EXAM TRAP · MISTAKE ALERT
                          </div>
                          <div className="text-sm sm:text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                            <ExamKeywordText text={trap.title} active={false} />
                          </div>
                          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                            <ExamKeywordText
                              text={trap.warning}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </p>
                          {trap.equations && trap.equations.length > 0 && (
                            <div className="pt-2 space-y-2">
                              {trap.equations.map((eq, eqIdx) => (
                                <div
                                  key={eqIdx}
                                  className="p-3 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E8C5B5]/70 dark:border-[#5C3322] overflow-x-auto"
                                >
                                  <div className="text-[11px] font-mono text-[#C2410C] dark:text-amber-400 mb-1">
                                    <ExamKeywordText text={eq.label} active={false} />
                                  </div>
                                  <MathTex tex={eq.latex} block />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Key Terms Definition List */}
                  {sec.keyTerms && sec.keyTerms.length > 0 && (
                    <div className="mt-4">
                      <div className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                        CURATORIAL LEXICON
                      </div>
                      <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B]">
                        {sec.keyTerms.map((kt, kIdx) => (
                          <div key={kIdx} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                            <dt className="sm:col-span-4 text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                              <ExamKeywordText text={kt.term} active={false} />
                            </dt>
                            <dd className="sm:col-span-8 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                              <ExamKeywordText
                                text={kt.definition}
                                keywords={activeChapter.examKeywords}
                                active={examMode}
                              />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                  {/* Embedded Interactive Galvanic Cell & Nernst Simulator inside Class XII Ch 2 · Module 02 */}
                  {activeChapter.id === 'c12-ch2' && idx === 1 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                            INTERACTIVE BOARD LAB · MODULE 02
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Galvanic Cell &amp; Nernst Potential Simulator
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          LIVE 298 K · ADJUST ELECTRODES &amp; MOLARITIES
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Galvanic Cell &amp; Nernst Potential Simulator…
                          </div>
                        }
                      >
                        <GalvanicCellSimulator />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive First-Order & Arrhenius Kinetics Lab inside Class XII Ch 3 · Module 04 */}
                  {activeChapter.id === 'c12-ch3' && idx === 3 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C2410C] dark:text-amber-400 font-semibold">
                            INTERACTIVE BOARD LAB · MODULE 04
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            First-Order Decay &amp; Arrhenius Catalyst Simulator
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          ADJUST Eₐ, TEMPERATURE &amp; CATALYST PATHWAY
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading First-Order &amp; Arrhenius Kinetics Lab…
                          </div>
                        }
                      >
                        <KineticsArrheniusLab />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive Crystal Field Splitting Explorer inside Class XII Ch 5 · Module 04 */}
                  {activeChapter.id === 'c12-ch5' && idx === 3 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                            INTERACTIVE BOARD LAB · MODULE 04
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Crystal Field Splitting (<MathTex tex="\Delta_o" /> vs. <MathTex tex="\Delta_t" />) Studio
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          TEST SPECTROCHEMICAL LIGANDS &amp; HIGH/LOW SPIN FILLING
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Crystal Field Splitting Studio…
                          </div>
                        }
                      >
                        <CrystalFieldExplorer />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive SN1 vs SN2 Mechanism Studio inside Class XII Ch 6 · Module 03 */}
                  {activeChapter.id === 'c12-ch6' && idx === 2 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C2410C] dark:text-amber-400 font-semibold">
                            INTERACTIVE BOARD LAB · MODULE 03
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            <MathTex tex="\text{S}_\text{N}1" /> vs. <MathTex tex="\text{S}_\text{N}2" /> Stereochemical Mechanism Animator
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          COMPARE WALDEN INVERSION &amp; PLANAR CARBOCATION RACEMISATION
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading SN1 vs. SN2 Mechanism Studio…
                          </div>
                        }
                      >
                        <Sn1Sn2MechanismStudio />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive Quantum Orbitals & Aufbau Visualizer inside Class XI Ch 2 · Module 05 */}
                  {activeChapter.id === 'c11-ch2' && idx === 4 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                            INTERACTIVE QUANTUM LAB · MODULE 05
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Quantum Orbitals &amp; Aufbau Visualizer (<MathTex tex="Z = 1\text{ to }30" />)
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          EXPLORE s/p/d BOUNDARY SURFACES &amp; Cr/Cu EXCEPTIONS
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Quantum Orbitals &amp; Aufbau Visualizer…
                          </div>
                        }
                      >
                        <QuantumOrbitalViewer />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive 3D VSEPR Molecular Geometry Studio inside Class XI Ch 4 · Module 03 */}
                  {activeChapter.id === 'c11-ch4' && idx === 2 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                            INTERACTIVE 3D GEOMETRY LAB · MODULE 03
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            VSEPR 3D Molecular Geometry Studio
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenSpecimen('vsepr-3d')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border border-[#1D4ED8]/40 dark:border-[#60A5FA]/40 text-[#1D4ED8] dark:text-[#60A5FA] hover:bg-[#1D4ED8] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#121316] transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          Full-Screen 3D Studio
                        </button>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Interactive 3D VSEPR Molecular Geometry Studio…
                          </div>
                        }
                      >
                        <VseprStudio3D initialMoleculeId="NH3" />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive Hess's Law & Enthalpy Diagram Explorer inside Class XI Ch 5 · Module 03 */}
                  {activeChapter.id === 'c11-ch5' && idx === 2 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                            INTERACTIVE THERMOCHEMISTRY LAB · MODULE 03
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Hess&apos;s Law &amp; Enthalpy Diagram Explorer
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          FLIP &amp; SCALE STEP EQUATIONS TO VERIFY STATE-FUNCTION SUMMATION
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Hess&apos;s Law &amp; Enthalpy Diagram Explorer…
                          </div>
                        }
                      >
                        <HessLawExplorerWidget />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive Le Chatelier's Equilibrium Shift Simulator inside Class XI Ch 6 · Module 02 */}
                  {activeChapter.id === 'c11-ch6' && idx === 1 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C2410C] dark:text-amber-400 font-semibold">
                            INTERACTIVE EQUILIBRIUM LAB · MODULE 02
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Le Chatelier&apos;s Equilibrium Shift Simulator
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenSpecimen('le-chatelier')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border border-[#C2410C]/40 dark:border-amber-400/40 text-[#C2410C] dark:text-amber-400 hover:bg-[#C2410C] hover:text-white dark:hover:bg-amber-400 dark:hover:text-[#121316] transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          Full-Screen Lab
                        </button>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Le Chatelier&apos;s Equilibrium Shift Simulator…
                          </div>
                        }
                      >
                        <LeChatelierLab />
                      </Suspense>
                    </div>
                  )}
                  {/* Embedded Interactive Isomerism & IUPAC Nomenclature Sandbox inside Class XI Ch 8 · Module 02 */}
                  {activeChapter.id === 'c11-ch8' && idx === 1 && (
                    <div className="no-print mt-6 pt-5 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#047857] dark:text-emerald-400 font-semibold">
                            INTERACTIVE GOC SANDBOX · MODULE 02
                          </span>
                          <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
                            Isomerism &amp; Polyfunctional IUPAC Priority Sandbox
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                          EXPLORE STRUCTURAL PAIRS &amp; TEST SUFFIX VS. PREFIX PRIORITY
                        </span>
                      </div>
                      <Suspense
                        fallback={
                          <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                            Loading Isomerism &amp; IUPAC Priority Sandbox…
                          </div>
                        }
                      >
                        <IsomerismIupacSandboxWidget />
                      </Suspense>
                    </div>
                  )}
                </div>
                );
              })}

              {/* Class IX Chapter-Specific Inline Micro-Interactives */}
              {activeChapter.classId === '9' && (
                <div className="no-print pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-6">
                  <Suspense
                    fallback={
                      <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                        Loading interactive chapter specimen…
                      </div>
                    }
                  >
                    {activeChapter.id === 'c9-ch5' && (
                      <>
                        <TyndallBeamWidget />
                        <ActivityStepperWidget chapterId="c9-ch5" />
                        <SeparationMatcherWidget />
                      </>
                    )}
                    {activeChapter.id === 'c9-ch8' && (
                      <>
                        <ActivityStepperWidget chapterId="c9-ch8" />
                        <BohrShellSliderWidget />
                        <HistoricalAtomicTimeline />
                      </>
                    )}
                    {activeChapter.id === 'c9-ch9' && (
                      <>
                        <CrissCrossFormulaWidget />
                        <MolecularMassBreakdownWidget />
                      </>
                    )}
                  </Suspense>
                </div>
              )}

              {/* Class X Chapter-Specific Inline Micro-Interactives */}
              {activeChapter.classId === '10' && (
                <div className="no-print pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-6">
                  <Suspense
                    fallback={
                      <div className="p-6 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] text-xs font-mono text-stone-500">
                        Loading interactive Board chemistry workbench…
                      </div>
                    }
                  >
                    {activeChapter.id === 'c10-ch1' && (
                      <>
                        <ReactionBalancerWidget />
                        <ActivityStepperWidget chapterId="c10-ch1" />
                        <ObservationDetectiveWidget defaultChapter="Ch 1" />
                      </>
                    )}
                    {activeChapter.id === 'c10-ch2' && (
                      <>
                        <ActivityStepperWidget chapterId="c10-ch2" />
                        <IndicatorpHLabWidget />
                        <BrineToSaltsFlowchart />
                        <ObservationDetectiveWidget defaultChapter="Ch 2" />
                        <FiveSaltsAtlasCard />
                      </>
                    )}
                    {activeChapter.id === 'c10-ch3' && (
                      <>
                        <ReactivityDisplacementWidget />
                        <ElectronDotIonicWidget />
                        <MetallurgyRoutePicker />
                        <ActivityStepperWidget chapterId="c10-ch3" />
                        <ObservationDetectiveWidget defaultChapter="all" />
                      </>
                    )}
                    {activeChapter.id === 'c10-ch4' && (
                      <>
                        <IUPACBuilderWidget />
                        <OrganicConversionWeb />
                        <ActivityStepperWidget chapterId="c10-ch4" />
                        <MicelleActionWidget />
                        <ObservationDetectiveWidget defaultChapter="all" />
                      </>
                    )}
                  </Suspense>
                </div>
              )}

              {/* Macro-to-Micro Split Figure Cards (Class IX Exploration) */}
              {activeChapter.macroMicroFigures && activeChapter.macroMicroFigures.length > 0 && (
                <div className="pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <MacroMicroSplitCard figures={activeChapter.macroMicroFigures} />
                </div>
              )}

              {/* "Why?" Inquiry Flip Cards (Class IX & X) */}
              {activeChapter.inquiryFlipCards && activeChapter.inquiryFlipCards.length > 0 && (
                <div className="no-print pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <InquiryFlipCards
                    cards={activeChapter.inquiryFlipCards}
                    heading={
                      activeChapter.classId === '9'
                        ? '“WHY?” INQUIRY CARDS · EXPLORATION REASONING'
                        : '“WHY?” BOARD INQUIRY CARDS · CBSE REASONING'
                    }
                  />
                </div>
              )}

              {/* Frequently Confused Side-by-Side Contrast Strip (Class IX Exploration) */}
              {activeChapter.contrastComparisons && activeChapter.contrastComparisons.length > 0 ? (
                <div className="pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <ContrastStrip comparisons={activeChapter.contrastComparisons} />
                </div>
              ) : (
                activeChapter.confusedTermPairs &&
                activeChapter.confusedTermPairs.length > 0 && (
                  <div className="pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                    <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                        <span className="text-xs font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                          {activeChapter.classId === '9'
                            ? 'FREQUENTLY CONFUSED TERM-PAIRS · EXPLORATION DIAGNOSTIC'
                            : 'FREQUENTLY CONFUSED CONCEPTS · CBSE BOARD DIAGNOSTIC'}
                        </span>
                        <span className="text-[11px] font-mono text-stone-500">
                          {activeChapter.confusedTermPairs.length} KEY DISTINCTIONS
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeChapter.confusedTermPairs.map((pair, pairIdx) => (
                          <div
                            key={pairIdx}
                            className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4"
                          >
                            <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] flex flex-wrap items-center gap-2">
                              <span className="text-[#1D4ED8] dark:text-[#60A5FA]">
                                <ExamKeywordText text={pair.termA} active={false} />
                              </span>
                              <span className="text-stone-400">vs</span>
                              <span className="text-[#C2410C] dark:text-amber-400">
                                <ExamKeywordText text={pair.termB} active={false} />
                              </span>
                            </div>
                            <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                              <ExamKeywordText
                                text={pair.distinction}
                                keywords={activeChapter.examKeywords}
                                active={examMode}
                              />
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* 5-Question Rapid Mastery Check (Class IX Exploration) */}
              {activeChapter.masteryCheck && activeChapter.masteryCheck.length > 0 && (
                <div className="no-print pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <RapidMasteryCheck
                    chapterId={activeChapter.id}
                    questions={activeChapter.masteryCheck}
                  />
                </div>
              )}

              {/* Collapsible Deep-Dive Mechanism / Derivation Drawers (Class XI–XII) */}
              {activeChapter.deepDives && activeChapter.deepDives.length > 0 && (
                <div className="pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] mb-3">
                    DEEP-DIVE MECHANISM &amp; DERIVATION DRAWERS
                  </div>
                  <div className="space-y-3">
                    {activeChapter.deepDives.map((dd, dIdx) => {
                      const isOpen = openDeepDiveIdx === dIdx;
                      return (
                        <div
                          key={dIdx}
                          className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenDeepDiveIdx(isOpen ? null : dIdx)}
                            className="w-full p-4 text-left flex items-center justify-between gap-4"
                          >
                            <div>
                              <div className="text-[11px] font-mono text-[#C2410C] dark:text-amber-400">
                                {dd.tag}
                              </div>
                              <div className="text-sm sm:text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                <ExamKeywordText text={dd.title} active={false} />
                              </div>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-3 text-sm">
                              <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                                <ExamKeywordText
                                  text={dd.explanation}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </p>
                              {dd.equations.map((eq, i) => (
                                <div
                                  key={i}
                                  className="p-3 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]"
                                >
                                  <MathTex tex={eq} block />
                                </div>
                              ))}
                              <div className="text-xs font-mono text-[#047857] dark:text-emerald-400">
                                Board Takeaway:{' '}
                                <ExamKeywordText text={dd.keyTakeaway} active={false} />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Board Examiner's 30-Second Checklist Card */}
              {activeChapter.examinerChecklist && activeChapter.examinerChecklist.length > 0 && (
                <div className="pt-6 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                  <div className="bg-[#FBF9F6] dark:bg-[#141720] border border-[#E7E4DF] dark:border-[#2A2D34] border-l-[3px] border-l-[#1A1918] dark:border-l-[#F5F3EF] p-5 sm:p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
                        <ClipboardCheck className="w-4 h-4 text-[#047857] dark:text-emerald-400" />
                        <span>BOARD EXAMINER&apos;S 30-SECOND CHECKLIST</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        CBSE Marking-Scheme Habits
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                      {activeChapter.examinerChecklist.map((item, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-[#047857]/15 dark:bg-emerald-500/20 text-[#047857] dark:text-emerald-400 inline-flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            <ExamKeywordText
                              text={item}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              </div>
            </div>
          )}

          {/* SECTION 1B: EXAM-READY SHORT NOTES (CBSE 2026–27) */}
          {activeTab === 'short-notes' && activeChapter.shortNotes && (
            <div className="pt-6 space-y-8">
              {/* Top Revision Sheet Header & Print Trigger */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                    {activeChapter.shortNotes.examLabel}
                  </div>
                  <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    High-yield NCERT revision dossier — structured for rapid exam recall and clean single-column PDF printing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save as PDF
                </button>
              </div>

              {/* BLOCK 1: 1-Minute Snapshot */}
              <div className="print-block bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-5 sm:p-6">
                <div className="text-xs font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                  {activeChapter.shortNotes.boardStyle
                    ? '01 · 1-MINUTE BOARD SNAPSHOT'
                    : '01 · 1-MINUTE CHAPTER SNAPSHOT'}
                </div>
                <ul className="mt-3.5 space-y-2.5 text-sm text-stone-800 dark:text-stone-200">
                  {activeChapter.shortNotes.snapshot.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 leading-relaxed">
                      <span className="mt-1 text-[11px] font-mono text-stone-400 dark:text-stone-500 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <ExamKeywordText
                          text={bullet}
                          keywords={activeChapter.examKeywords}
                          active={examMode}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeChapter.shortNotes.boardStyle ? (
                <>
                  {/* BOARD BLOCK 2: Must-Know Balanced Equations & Color Changes */}
                  <div className="print-block space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                      02 · MUST-KNOW BALANCED EQUATIONS &amp; COLOR CHANGES
                    </div>
                    <div className="space-y-3">
                      {activeChapter.shortNotes.formulas.map((f, idx) => {
                        const snBookmarkId = `eq:${activeChapter.id}:sn:${idx}`;
                        const saved = isBookmarked(snBookmarkId);
                        return (
                          <div
                            key={idx}
                            className="p-4 sm:p-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                <ExamKeywordText
                                  text={f.label}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  toggleBookmark({
                                    id: snBookmarkId,
                                    kind: 'equation',
                                    classId: activeChapter.classId,
                                    chapterId: activeChapter.id,
                                    chapterTitle: activeChapter.title,
                                    chapterNumber: activeChapter.chapterNumber,
                                    title: f.label,
                                    latex: f.latex,
                                    body: f.observableChange || f.note,
                                  })
                                }
                                aria-label={saved ? 'Remove equation from Revision Deck' : 'Bookmark equation'}
                                className={`no-print p-1.5 rounded-full border transition-colors cursor-pointer ${
                                  saved
                                    ? 'bg-amber-100/90 dark:bg-amber-900/40 border-amber-400 text-[#9A3412] dark:text-amber-300'
                                    : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-400 hover:text-[#1A1918] dark:hover:text-stone-200'
                                }`}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                            <div className="py-1">
                              <RecallEquationBox latex={f.latex} hideProducts={hideProducts} />
                            </div>
                            {f.observableChange && (
                              <div className="text-xs sm:text-sm text-[#047857] dark:text-emerald-400 leading-relaxed">
                                <span className="font-mono uppercase tracking-wider text-[11px] font-semibold mr-2">
                                  Observation:
                                </span>
                                <ExamKeywordText
                                  text={f.observableChange}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </div>
                            )}
                            {f.note && (
                              <div className="text-xs font-mono text-stone-600 dark:text-stone-400">
                                Note:{' '}
                                <ExamKeywordText
                                  text={f.note}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* BOARD BLOCK 3: NCERT Activity Highlights (Blue Boxes) */}
                  {activeChapter.shortNotes.ncertActivities &&
                    activeChapter.shortNotes.ncertActivities.length > 0 && (
                      <div className="print-block space-y-3">
                        <div className="text-xs font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                          03 · NCERT ACTIVITY HIGHLIGHTS (BLUE BOXES)
                        </div>
                        <div className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                          {activeChapter.shortNotes.ncertActivities.map((act, idx) => (
                            <div key={idx} className="p-4 sm:p-5 space-y-2">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <span className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                                  {act.activityNumber}
                                </span>
                                <h4 className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                                  {act.title}
                                </h4>
                              </div>
                              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                                <ExamKeywordText
                                  text={act.observation}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </p>
                              {act.latex && (
                                <div className="pt-1">
                                  <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                                    <MathTex tex={act.latex} block />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </>
              ) : (
                <>
                  {/* BLOCK 2: Must-Know Definitions & Laws */}
                  <div className="print-block space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                      02 · MUST-KNOW DEFINITIONS &amp; LAWS (1–2 MARK NCERT PHRASING)
                    </div>
                    <dl className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                      {activeChapter.shortNotes.definitions.map((def, idx) => (
                        <div key={idx} className="p-4 sm:p-5 space-y-2">
                          <dt className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                            <ExamKeywordText
                              text={def.term}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </dt>
                          <dd className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                            <ExamKeywordText
                              text={def.text}
                              keywords={activeChapter.examKeywords}
                              active={examMode}
                            />
                          </dd>
                          {def.latex && (
                            <div className="pt-2">
                              <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
                                <MathTex tex={def.latex} block />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* BLOCK 3: Key Formulas & Rules */}
                  <div className="print-block space-y-3">
                    <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                      03 · KEY FORMULAS &amp; QUANTITATIVE RULES
                    </div>
                    <div className="space-y-3">
                      {activeChapter.shortNotes.formulas.map((f, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2"
                        >
                          <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                            <ExamKeywordText text={f.label} active={false} />
                          </div>
                          <div className="overflow-x-auto py-1">
                            <RecallEquationBox latex={f.latex} hideProducts={hideProducts} />
                          </div>
                          {f.note && (
                            <div className="text-xs font-mono text-[#047857] dark:text-emerald-400">
                              Note: <ExamKeywordText text={f.note} active={false} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* BLOCK 4: Quick Comparison Table (+ Extra Cheat / Reference Tables) */}
              <div className="space-y-6">
                <div className="print-block space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                    04 · QUICK COMPARISON TABLE
                  </div>
                  <div className="border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                    <div className="px-4 py-3 bg-[#F4F1EA] dark:bg-[#23262E] border-b border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      <ExamKeywordText text={activeChapter.shortNotes.comparisonTable.title} active={false} />
                    </div>
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
                          {activeChapter.shortNotes.comparisonTable.columns.map((col, cIdx) => (
                            <th
                              key={cIdx}
                              className="px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-300 font-semibold"
                            >
                              <ExamKeywordText text={col} active={false} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                        {activeChapter.shortNotes.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-2.5 align-top leading-relaxed ${
                                  cellIdx === 0
                                    ? 'font-mono text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap'
                                    : 'text-stone-700 dark:text-stone-300'
                                }`}
                              >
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

                {activeChapter.shortNotes.extraTables &&
                  activeChapter.shortNotes.extraTables.map((tbl, tIdx) => (
                    <div key={tIdx} className="print-block border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                      <div className="px-4 py-3 bg-[#F4F1EA] dark:bg-[#23262E] border-b border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                        <ExamKeywordText text={tbl.title} active={false} />
                      </div>
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
                            {tbl.columns.map((col, cIdx) => (
                              <th
                                key={cIdx}
                                className="px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-300 font-semibold"
                              >
                                <ExamKeywordText text={col} active={false} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
                          {tbl.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-4 py-2.5 align-top leading-relaxed ${
                                    cellIdx === 0
                                      ? 'font-mono text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]'
                                      : 'text-stone-700 dark:text-stone-300'
                                  }`}
                                >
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
                  ))}
              </div>

              {/* BLOCK 5: Exam Traps & High-Yield Pointers */}
              <div className="print-block space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
                  {activeChapter.shortNotes.boardStyle
                    ? '05 · BOARD EXAM TRAPS & HIGH-YIELD POINTERS'
                    : '05 · EXAM TRAPS & HIGH-YIELD POINTERS'}
                </div>
                <div className="space-y-3">
                  {activeChapter.shortNotes.examPointers.map((ptr, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[11px] font-mono text-[#C2410C] dark:text-amber-400 font-semibold tabular-nums shrink-0">
                          TRAP {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                          <ExamKeywordText text={ptr.title} active={false} />
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        <ExamKeywordText
                          text={ptr.detail}
                          keywords={activeChapter.examKeywords}
                          active={examMode}
                        />
                      </p>
                      {ptr.latex && (
                        <div className="pt-2">
                          <div className="p-3 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                            <MathTex tex={ptr.latex} block />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: LINKED INTERACTIVE SPECIMEN */}
          {activeTab === 'specimen' && (
            <div className="pt-6 space-y-6">
              <div className="bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6">
                <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                  LINKED SPECIMEN STUDIO · EXHIBIT {linkedSpecimenMeta.number}
                </div>
                <h3 className="mt-1 text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  {linkedSpecimenMeta.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {linkedSpecimenMeta.summary}
                </p>
                <div className="mt-4 p-3 bg-white dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                  <MathTex tex={linkedSpecimenMeta.formulaPreviewLatex} block />
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onOpenSpecimen(linkedSpecimenMeta.id)}
                    className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
                  >
                    Launch Full-Screen Specimen Studio →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: NCERT COMPLETE SOLUTIONS */}
          {activeTab === 'ncert' && (
            <div className="pt-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                RATIONALISED 2026–27 NCERT TEXTBOOK EXERCISES &amp; INTEXT SOLUTIONS
              </div>
              <div className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border border-[#E7E4DF] dark:border-[#2E323B]">
                {activeChapter.ncertSolutions.map((sol) => {
                  const isOpen = openSolutionId === sol.id;
                  const solBookmarkId = `ncert:${activeChapter.id}:${sol.id}`;
                  const saved = isBookmarked(solBookmarkId);
                  return (
                    <div key={sol.id} className="bg-[#FBF9F6] dark:bg-[#121316]">
                      <div className="p-4 flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setOpenSolutionId(isOpen ? null : sol.id)}
                          className="flex-1 min-w-0 text-left flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                              <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                                {sol.questionNumber}
                              </span>
                              {sol.badgeTag && (
                                <span className="px-2 py-0.5 text-[10px] tracking-wide bg-amber-100/90 dark:bg-amber-900/40 text-[#9A3412] dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/60 font-semibold">
                                  {sol.badgeTag}
                                </span>
                              )}
                            </div>
                            <div className="mt-1 text-sm font-medium text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
                              <ExamKeywordText text={sol.question} active={false} />
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-stone-500 shrink-0 mt-1" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 mt-1" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            toggleBookmark({
                              id: solBookmarkId,
                              kind: 'ncert',
                              classId: activeChapter.classId,
                              chapterId: activeChapter.id,
                              chapterTitle: activeChapter.title,
                              chapterNumber: activeChapter.chapterNumber,
                              title: `${sol.questionNumber} — ${sol.question}`,
                              points: sol.solutionSteps,
                              latex: sol.equation,
                              meta: sol.badgeTag || sol.questionNumber,
                            })
                          }
                          aria-label={saved ? 'Remove NCERT Solution from Revision Deck' : 'Bookmark NCERT Solution to Revision Deck'}
                          title={saved ? 'Saved in Revision Deck' : 'Save to Last-Night Revision Deck'}
                          className={`no-print p-1.5 mt-0.5 rounded-full border shrink-0 transition-colors cursor-pointer ${
                            saved
                              ? 'bg-amber-100/90 dark:bg-amber-900/40 border-amber-400 text-[#9A3412] dark:text-amber-300'
                              : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-400 hover:text-[#1A1918] dark:hover:text-stone-200'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      {isOpen && (
                        <div className="px-4 pb-5 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] space-y-3">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                            Step-by-Step Curated Solution:
                          </div>
                          <ol className="list-decimal list-inside space-y-2 text-sm text-stone-700 dark:text-stone-300">
                            {sol.solutionSteps.map((step, sIdx) => (
                              <li key={sIdx} className="leading-relaxed">
                                <ExamKeywordText
                                  text={step}
                                  keywords={activeChapter.examKeywords}
                                  active={examMode}
                                />
                              </li>
                            ))}
                          </ol>
                          {sol.equation && (
                            <div className="mt-3 p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B]">
                              <RecallEquationBox latex={sol.equation} hideProducts={hideProducts} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 4: COMPETENCY & BOARD PRACTICE (CBQs) */}
          {activeTab === 'cbq' && (
            <div className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                  HIGH-YIELD CBSE BOARD PATTERN PRACTICE &amp; COMPETENCY QUESTIONS
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const allOpen = activeChapter.competencyQuestions.every((q) => openCbqIds[q.id]);
                    const next: Record<string, boolean> = {};
                    activeChapter.competencyQuestions.forEach((q) => {
                      next[q.id] = !allOpen;
                    });
                    setOpenCbqIds(next);
                  }}
                  className="px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  {activeChapter.competencyQuestions.every((q) => openCbqIds[q.id])
                    ? 'Hide All Marking Schemes'
                    : 'Reveal All Marking Schemes'}
                </button>
              </div>
              {activeChapter.competencyQuestions.map((cbq, cbqIdx) => {
                const isSchemeOpen = Boolean(openCbqIds[cbq.id]);
                return (
                  <article
                    key={cbq.id}
                    className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                        Q{String(cbqIdx + 1).padStart(2, '0')} · {cbq.code}
                      </div>
                      {cbq.questionType && (
                        <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                          {cbq.questionType}
                          {cbq.marks ? ` · ${cbq.marks} ${cbq.marks === 1 ? 'Mark' : 'Marks'}` : ''}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-mono text-stone-500 mb-1">
                        {cbq.questionType === 'Assertion–Reason'
                          ? 'Statements:'
                          : cbq.questionType === 'Case-Based'
                            ? 'Case Passage:'
                            : 'Experimental / Board Context:'}
                      </div>
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        <ExamKeywordText
                          text={cbq.scenario}
                          keywords={activeChapter.examKeywords}
                          active={examMode}
                        />
                      </p>
                    </div>
                    <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]">
                      <div className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] mb-1">
                        Board Prompt:
                      </div>
                      <p className="text-sm font-medium text-[#1A1918] dark:text-[#F5F3EF] leading-relaxed">
                        <ExamKeywordText text={cbq.question} active={false} />
                      </p>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleCbqScheme(cbq.id)}
                        aria-expanded={isSchemeOpen}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer ${
                          isSchemeOpen
                            ? 'bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316]'
                            : 'border border-[#047857]/50 dark:border-emerald-500/50 text-[#047857] dark:text-emerald-400 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30'
                        }`}
                      >
                        <span>
                          {isSchemeOpen
                            ? 'Hide CBSE Marking Scheme Answer'
                            : 'View CBSE Marking Scheme Answer'}
                        </span>
                        {isSchemeOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {isSchemeOpen && (
                      <div className="p-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#D4E8DD] dark:border-[#223B31] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 space-y-3">
                        <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                          CBSE MARKING SCHEME · STEP-BY-STEP VALUE POINTS
                        </div>
                        <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc list-inside">
                          {cbq.stepByStepAnalysis.map((st, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <ExamKeywordText
                                text={st}
                                keywords={activeChapter.examKeywords}
                                active={examMode}
                              />
                            </li>
                          ))}
                        </ul>
                        {cbq.equation && (
                          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                            <MathTex tex={cbq.equation} block />
                          </div>
                        )}
                        <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] flex items-start gap-2 text-xs font-mono text-[#047857] dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            Final Board Answer:{' '}
                            <ExamKeywordText text={cbq.finalAnswer} active={false} />
                          </span>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
        </>
      )}
    </div>
  );
};
