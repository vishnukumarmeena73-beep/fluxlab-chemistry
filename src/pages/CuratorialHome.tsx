import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FlaskConical,
  Search,
  Sun,
  Moon,
  X,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Share2,
  Heart,
  Sparkles,
  Atom,
  Scale,
  Flame,
  TestTube2,
  Dna,
  Zap,
  Shapes,
  Beaker,
  Droplets,
  Hammer,
  Hexagon,
  Link2,
  Thermometer,
  Gauge,
  BatteryCharging,
  Timer,
  Grid2x2,
  Check,
  RotateCw,
} from 'lucide-react';
import { ClassId, SpecimenId } from '../types/chemistry';
import { ALL_CHAPTERS, WINGS_METADATA } from '../data/wingsIndex';
import { SPECIMEN_EXHIBITS } from '../data/specimenExhibits';
import { PERIODIC_ELEMENTS } from '../data/periodicElements';
import {
  HeroMolecularBackdrop,
  IceLatticeSpotlightArt,
  ContinueWingThumbnail,
  WingPortraitArt,
  CloverMaskedPlayableArt,
  ScallopedFlowerVseprArt,
  RevisionHabitLineArt,
  VseprCardPreviewId,
} from '../components/ChemistryArtSVGs';
import { ConceptSpotlightModal } from '../components/ConceptSpotlightModal';
import { DailyBriefModal } from '../components/DailyBriefModal';
import { PLAYABLE_WIDGET_META, PlayableWidgetId } from '../components/PlayableLabModal';
import { NAMED_REACTIONS_12 } from '../data/namedReactions12';
import type { VseprMoleculeId } from '../components/specimens/VseprStudio3D';

interface CuratorialHomeProps {
  darkMode: boolean;
  onToggleDark: () => void;
  lastClassId: ClassId;
  onSelectClass: (id: ClassId) => void;
  onOpenSpecimen: (id: SpecimenId, vseprId?: VseprMoleculeId) => void;
  onOpenPlayableWidget: (
    id: PlayableWidgetId,
    crissCrossPreset?: { cationId: string; anionId: string }
  ) => void;
  onOpenNamedReactionsAtlas?: (initialTab?: 'reactions' | 'conversions') => void;
}

const CRISS_CROSS_PRESETS: Array<{
  id: string;
  label: string;
  cation: string;
  anion: string;
  cationId: string;
  anionId: string;
  microTip: string;
}> = [
  {
    id: 'al2so43',
    label: 'Al₂(SO₄)₃',
    cation: 'Al³⁺',
    anion: 'SO₄²⁻',
    cationId: 'Al',
    anionId: 'SO4',
    microTip: 'Net Charge = 2(+3) + 3(−2) = 0  •  Brackets wrap polyatomic SO₄²⁻',
  },
  {
    id: 'caoh2',
    label: 'Ca(OH)₂',
    cation: 'Ca²⁺',
    anion: 'OH⁻',
    cationId: 'Ca',
    anionId: 'OH',
    microTip: 'Net Charge = 1(+2) + 2(−1) = 0  •  Avoid writing CaOH₂',
  },
  {
    id: 'mgo',
    label: 'MgO',
    cation: 'Mg²⁺',
    anion: 'O²⁻',
    cationId: 'Mg',
    anionId: 'O',
    microTip: 'Net Charge = (+2) + (−2) = 0  •  Simplified Mg₂O₂ → MgO',
  },
  {
    id: 'nh42co3',
    label: '(NH₄)₂CO₃',
    cation: 'NH₄⁺',
    anion: 'CO₃²⁻',
    cationId: 'NH4',
    anionId: 'CO3',
    microTip: 'Net Charge = 2(+1) + (−2) = 0  •  Brackets wrap polyatomic NH₄⁺',
  },
];

const VSEPR_CARD_PRESETS: Array<{
  id: VseprCardPreviewId;
  pillLabel: string;
  metadataLine: string;
}> = [
  {
    id: 'CH4',
    pillLabel: 'CH₄ · 109.5°',
    metadataLine: 'Hybridization: sp³  •  4 BP, 0 LP  •  Non-Polar',
  },
  {
    id: 'NH3',
    pillLabel: 'NH₃ · 107°',
    metadataLine: 'Hybridization: sp³  •  3 BP, 1 LP  •  Polar (Pyramidal)',
  },
  {
    id: 'H2O',
    pillLabel: 'H₂O · 104.5°',
    metadataLine: 'Hybridization: sp³  •  2 BP, 2 LP  •  Polar (Bent)',
  },
  {
    id: 'SF6',
    pillLabel: 'SF₆ · 90°',
    metadataLine: 'Hybridization: sp³d²  •  6 BP, 0 LP  •  Non-Polar',
  },
];

const SUGGESTION_PILLS: Array<{
  label: string;
  action:
    | { type: 'specimen'; id: SpecimenId }
    | { type: 'widget'; id: PlayableWidgetId }
    | { type: 'route'; to: string };
}> = [
  { label: 'IUPAC naming', action: { type: 'widget', id: 'iupac-builder' } },
  { label: 'Tyndall effect', action: { type: 'widget', id: 'tyndall-beam' } },
  { label: 'VSEPR 3D shapes', action: { type: 'specimen', id: 'vsepr-3d' } },
  { label: 'Class IX Exploration', action: { type: 'route', to: '/wing/9' } },
  { label: 'Balancing equations', action: { type: 'widget', id: 'reaction-balancer' } },
  { label: 'Nernst equation', action: { type: 'specimen', id: 'galvanic-cell' } },
];

const CONTINUE_COPY: Record<ClassId, { title: string; desc: string }> = {
  '9': {
    title: 'Class IX • Exploration',
    desc: 'Mixtures, Atomic Models & Foundations of Matter',
  },
  '10': {
    title: 'Class X • CBSE Board',
    desc: 'Chemical Reactions, Industrial Salts, Metals & Carbon',
  },
  '11': {
    title: 'Class XI • Core Principles',
    desc: 'Quantum Orbitals, VSEPR Bonding, Thermodynamics & GOC',
  },
  '12': {
    title: 'Class XII • Board Finale',
    desc: 'Electrochemistry, Kinetics, d-Block CFT & Mechanisms',
  },
};

const WING_CARDS: Array<{
  classId: ClassId;
  eyebrow: string;
  title: string;
  chapterLine: string;
}> = [
  {
    classId: '9',
    eyebrow: 'NEW EXPLORATION · 3 CHEM CHAPTERS',
    title: 'Class IX',
    chapterLine: 'Mixtures, Atom & Laws',
  },
  {
    classId: '10',
    eyebrow: 'CBSE BOARD · 4 CHAPTERS',
    title: 'Class X',
    chapterLine: 'Reactions, Salts, Metals & Carbon',
  },
  {
    classId: '11',
    eyebrow: 'FOUNDATIONS · 9 CHAPTERS',
    title: 'Class XI',
    chapterLine: 'Orbitals, Bonding & Equilibrium',
  },
  {
    classId: '12',
    eyebrow: 'BOARD FINALE · 10 CHAPTERS',
    title: 'Class XII',
    chapterLine: 'Electrochemistry, CFT & Organic',
  },
];

const TRENDING_ROW_1: Array<{
  label: string;
  icon: React.FC<{ className?: string }>;
  action:
    | { type: 'widget'; id: PlayableWidgetId }
    | { type: 'specimen'; id: SpecimenId }
    | { type: 'route'; to: string };
}> = [
  { label: 'Tyndall Effect & Colloids', icon: Beaker, action: { type: 'widget', id: 'tyndall-beam' } },
  { label: 'Bohr Shell Builder', icon: Atom, action: { type: 'widget', id: 'bohr-shell' } },
  { label: 'Equation Balancer', icon: Scale, action: { type: 'widget', id: 'reaction-balancer' } },
  { label: 'Flame & Complex Colors', icon: Flame, action: { type: 'route', to: '/atlas?view=colors' } },
];

const TRENDING_ROW_2: Array<{
  label: string;
  icon: React.FC<{ className?: string }>;
  action:
    | { type: 'widget'; id: PlayableWidgetId }
    | { type: 'specimen'; id: SpecimenId }
    | { type: 'route'; to: string }
    | { type: 'named-reactions-atlas' };
}> = [
  { label: 'Top 25 Named Reactions', icon: FlaskConical, action: { type: 'named-reactions-atlas' } },
  { label: 'pH & Titration Curves', icon: TestTube2, action: { type: 'specimen', id: 'titration-lab' } },
  { label: 'SN1 vs SN2 Mechanisms', icon: Dna, action: { type: 'specimen', id: 'cft-sn-explorer' } },
  { label: 'Nernst Potential', icon: Zap, action: { type: 'specimen', id: 'galvanic-cell' } },
  { label: 'VSEPR 3D Shapes', icon: Shapes, action: { type: 'specimen', id: 'vsepr-3d' } },
];

const TOPIC_GRID_ITEMS: Array<{
  label: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  to: string;
}> = [
  { label: 'Mixtures', icon: Beaker, to: '/wing/9?chapter=c9-ch5' },
  { label: 'Atomic Structure', icon: Atom, to: '/wing/9?chapter=c9-ch8' },
  { label: 'Reactions', icon: Scale, to: '/wing/10?chapter=c10-ch1' },
  { label: 'Acids & Bases', icon: Droplets, to: '/wing/10?chapter=c10-ch2' },
  { label: 'Metals', icon: Hammer, to: '/wing/10?chapter=c10-ch3' },
  { label: 'Carbon', icon: Hexagon, to: '/wing/10?chapter=c10-ch4' },
  { label: 'Bonding', icon: Link2, to: '/wing/11?chapter=c11-ch4' },
  { label: 'Thermodynamics', icon: Thermometer, to: '/wing/11?chapter=c11-ch5' },
  { label: 'Equilibrium', icon: Gauge, to: '/wing/11?chapter=c11-ch6' },
  { label: 'Electrochemistry', icon: BatteryCharging, to: '/wing/12?chapter=c12-ch2' },
  { label: 'Kinetics', icon: Timer, to: '/wing/12?chapter=c12-ch3' },
  { label: 'Periodic Atlas', icon: Grid2x2, to: '/atlas' },
];

export const CuratorialHome: React.FC<CuratorialHomeProps> = ({
  darkMode,
  onToggleDark,
  lastClassId,
  onSelectClass,
  onOpenSpecimen,
  onOpenPlayableWidget,
  onOpenNamedReactionsAtlas,
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [classSwitcherOpen, setClassSwitcherOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [dailyBriefOpen, setDailyBriefOpen] = useState(false);
  const [sharedCardId, setSharedCardId] = useState<string | null>(null);
  const [crissCrossIdx, setCrissCrossIdx] = useState<number>(0);
  const [vseprPreviewId, setVseprPreviewId] = useState<VseprCardPreviewId>('CH4');
  const activeCrissCross = CRISS_CROSS_PRESETS[crissCrossIdx] || CRISS_CROSS_PRESETS[0];
  const activeVseprCard =
    VSEPR_CARD_PRESETS.find((v) => v.id === vseprPreviewId) || VSEPR_CARD_PRESETS[0];
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('chematelier_bookmarks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleBookmark = (cardId: string) => {
    setBookmarks((prev) => {
      const next = { ...prev, [cardId]: !prev[cardId] };
      try {
        localStorage.setItem('chematelier_bookmarks', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleShare = (cardId: string, title: string) => {
    const shareText = `ChemAtelier · ${title} (CBSE Classes IX–XII Chemistry)`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    setSharedCardId(cardId);
    window.setTimeout(() => setSharedCardId((cur) => (cur === cardId ? null : cur)), 1800);
  };

  const executeAction = (
    action:
      | { type: 'specimen'; id: SpecimenId }
      | { type: 'widget'; id: PlayableWidgetId }
      | { type: 'route'; to: string }
      | { type: 'named-reactions-atlas' }
  ) => {
    if (action.type === 'specimen') {
      onOpenSpecimen(action.id);
    } else if (action.type === 'widget') {
      onOpenPlayableWidget(action.id);
    } else if (action.type === 'named-reactions-atlas') {
      onOpenNamedReactionsAtlas?.('reactions');
    } else {
      navigate(action.to);
    }
  };

  // Live instant search across chapters, formulas, periodic elements, and interactive labs
  const liveResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const chapters = ALL_CHAPTERS.filter(
      (ch) =>
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.wingLabel.toLowerCase().includes(q) ||
        (ch.examKeywords && ch.examKeywords.some((k) => k.toLowerCase().includes(q)))
    ).slice(0, 4);

    const formulas: Array<{ label: string; chapterId: string; classId: ClassId; chapterTitle: string }> = [];
    for (const ch of ALL_CHAPTERS) {
      for (const sec of ch.sections) {
        if (sec.equations) {
          for (const eq of sec.equations) {
            if (eq.label.toLowerCase().includes(q) || eq.latex.toLowerCase().includes(q)) {
              formulas.push({
                label: eq.label,
                chapterId: ch.id,
                classId: ch.classId,
                chapterTitle: ch.title,
              });
            }
          }
        }
      }
      if (formulas.length >= 4) break;
    }

    const namedReactions = NAMED_REACTIONS_12.filter(
      (rxn) =>
        rxn.name.toLowerCase().includes(q) ||
        rxn.chapterShort.toLowerCase().includes(q) ||
        rxn.examTip.toLowerCase().includes(q) ||
        rxn.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 4);

    const elements = PERIODIC_ELEMENTS.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase() === q ||
        String(el.z) === q ||
        el.category.toLowerCase().includes(q)
    ).slice(0, 4);

    const studioLabs = SPECIMEN_EXHIBITS.filter(
      (sp) =>
        sp.title.toLowerCase().includes(q) ||
        sp.subtitle.toLowerCase().includes(q) ||
        sp.categoryTag.toLowerCase().includes(q)
    ).map((sp) => ({
      kind: 'specimen' as const,
      id: sp.id,
      title: sp.title,
      meta: sp.categoryTag,
    }));

    const microLabs = (Object.keys(PLAYABLE_WIDGET_META) as PlayableWidgetId[])
      .map((wid) => ({ wid, meta: PLAYABLE_WIDGET_META[wid] }))
      .filter(
        ({ meta }) =>
          meta.title.toLowerCase().includes(q) ||
          meta.subtitle.toLowerCase().includes(q) ||
          meta.wing.toLowerCase().includes(q)
      )
      .map(({ wid, meta }) => ({
        kind: 'widget' as const,
        id: wid,
        title: meta.title,
        meta: meta.wing,
      }));

    const labs = [...studioLabs, ...microLabs].slice(0, 4);

    return {
      chapters,
      namedReactions,
      formulas: formulas.slice(0, 3),
      elements,
      labs,
      total:
        chapters.length +
        namedReactions.length +
        formulas.length +
        elements.length +
        labs.length,
    };
  }, [searchQuery]);

  const todayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
    } catch {
      return 'Today';
    }
  }, []);

  const continueInfo = CONTINUE_COPY[lastClassId] || CONTINUE_COPY['9'];
  const classRoman =
    lastClassId === '9' ? 'IX' : lastClassId === '10' ? 'X' : lastClassId === '11' ? 'XI' : 'XII';

  return (
    <div className="pb-24 lg:pb-12">
      {/* ===================================================================== */}
      {/* 1. CONTAINER-ALIGNED CENTERED MOLECULAR HERO BANNER                   */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <section className="relative overflow-visible rounded-3xl bg-[#10151F] text-white border border-slate-800/40 shadow-lg">
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <HeroMolecularBackdrop />
          </div>

          <div className="relative z-20 flex flex-col items-center text-center px-5 sm:px-8 pt-4 pb-9 sm:py-12">
            {/* Mobile / Tablet Top Bar inside Hero (Desktop uses persistent top bar) */}
            <div className="w-full flex lg:hidden items-center justify-between gap-2 sm:gap-3 mb-6">
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/"
                  aria-label="Back to FluxLab Physics"
                  className="min-h-[40px] px-3 rounded-full bg-white/12 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors inline-flex items-center gap-1 text-xs font-medium text-white whitespace-nowrap shrink-0"
                >
                  <span aria-hidden="true">←</span>
                  <span>Physics</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="ChemAtelier Home"
                  className="hidden sm:flex min-h-[40px] min-w-[40px] rounded-full bg-white/12 backdrop-blur-md border border-white/20 items-center justify-center text-white cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4" />
                </button>
              </div>

              <span className="text-lg sm:text-xl font-display font-bold tracking-tight text-white truncate">
                ChemAtelier
              </span>

              <div className="relative flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setClassSwitcherOpen((o) => !o)}
                  className="min-h-[40px] px-3 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs font-sans font-semibold text-white cursor-pointer"
                  aria-label="Quick switch class wing"
                >
                  {classRoman}
                </button>
                <button
                  type="button"
                  onClick={onToggleDark}
                  aria-label={darkMode ? 'Switch to Daylight theme' : 'Switch to Dark theme'}
                  className="min-h-[40px] min-w-[40px] rounded-full bg-white/12 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                {classSwitcherOpen && (
                  <div className="absolute right-0 top-12 z-40 w-44 rounded-[20px] bg-white dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E5E0D8] dark:border-[#2E323B] shadow-xl p-1.5 text-left">
                    {WINGS_METADATA.map((w) => (
                      <button
                        key={w.classId}
                        type="button"
                        onClick={() => {
                          setClassSwitcherOpen(false);
                          onSelectClass(w.classId);
                          navigate(`/wing/${w.classId}`);
                        }}
                        className="w-full px-3 py-2 rounded-xl text-left text-xs font-medium hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex items-center justify-between cursor-pointer"
                      >
                        <span>Class {w.classId === '9' ? 'IX (Exploration)' : w.classId}</span>
                        <span className="font-sans text-[10px] text-stone-400 tabular-nums">{w.chapterCount} ch</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 1. Centered Syllabus Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[10.5px] sm:text-xs font-sans font-medium text-sky-200 mb-3.5 tabular-nums max-w-full">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>CBSE 2026–27 Rationalised NCERT · <span className="whitespace-nowrap">Classes IX–XII</span></span>
            </div>

            {/* 2. Centered Headline */}
            <h1 className="max-w-3xl mx-auto text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white leading-tight">
              Explore Chemistry by Concept, Lab &amp; Syllabus
            </h1>

            {/* 3. Centered Subtitle Directly Beneath Headline */}
            <p className="mt-3 max-w-2xl mx-auto text-xs sm:text-sm lg:text-[15px] text-slate-300 leading-relaxed">
              26 NCERT chapters, 118 elements, printable Short Notes, and 2D/3D molecular studios.
            </p>

            {/* 4. Centered Frosted-Glass Pill Search Bar */}
            <div className="relative w-full max-w-2xl mx-auto mt-6 text-left">
              <div className="flex items-center gap-2.5 px-4 py-2.5 sm:py-3 rounded-full bg-white/14 backdrop-blur-xl border border-white/25 focus-within:bg-white/20 focus-within:border-white/45 transition-colors">
                <Search className="w-4 h-4 text-slate-200 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask or search anything in Chemistry..."
                  aria-label="Search chapters, formulas, elements, and labs"
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-200/80 focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="p-1 rounded-full hover:bg-white/15 text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-white/20 border border-white/25 text-[11px] font-sans font-semibold text-white whitespace-nowrap shrink-0">
                    Quick Search
                  </span>
                )}
              </div>

            {/* Live Search Results Dropdown */}
            {searchFocused && liveResults && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-[24px] bg-white dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] border border-[#E5E0D8] dark:border-[#2E323B] shadow-2xl overflow-hidden max-h-[65vh] overflow-y-auto">
                {liveResults.total === 0 ? (
                  <div className="p-5 text-center text-xs text-stone-500 dark:text-stone-400">
                    No matching chapters, formulas, elements, or labs for “{searchQuery}”.
                  </div>
                ) : (
                  <div className="p-4 space-y-4">
                    {liveResults.chapters.length > 0 && (
                      <div>
                        <div className="text-[11px] font-sans uppercase tracking-wider text-stone-400 px-2 mb-1.5">
                          NCERT Chapters
                        </div>
                        <div className="space-y-1">
                          {liveResults.chapters.map((ch) => (
                            <button
                              key={ch.id}
                              type="button"
                              onMouseDown={() => {
                                onSelectClass(ch.classId);
                                navigate(`/wing/${ch.classId}?chapter=${ch.id}`);
                              }}
                              className="w-full px-3 py-2 rounded-2xl text-left hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div>
                                <div className="text-xs font-semibold">{ch.title}</div>
                                <div className="text-[11px] text-stone-500 dark:text-stone-400">
                                  Class {ch.classId} · Ch. {ch.chapterNumber}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {liveResults.elements.length > 0 && (
                      <div>
                        <div className="text-[11px] font-sans uppercase tracking-wider text-stone-400 px-2 mb-1.5">
                          Periodic Atlas Elements
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {liveResults.elements.map((el) => (
                            <button
                              key={el.z}
                              type="button"
                              onMouseDown={() => navigate(`/atlas?el=${el.z}`)}
                              className="px-3 py-2 rounded-2xl text-left bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8] flex items-center gap-2.5 cursor-pointer"
                            >
                              <span className="w-8 h-8 rounded-xl bg-[#1D4ED8]/12 text-[#1D4ED8] dark:text-[#60A5FA] font-sans font-bold text-xs flex items-center justify-center shrink-0">
                                {el.symbol}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">{el.name}</div>
                                <div className="text-[10px] font-sans text-stone-500">Z = {el.z}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {liveResults.formulas.length > 0 && (
                      <div>
                        <div className="text-[11px] font-sans uppercase tracking-wider text-stone-400 px-2 mb-1.5">
                          Formulas &amp; Laws
                        </div>
                        <div className="space-y-1">
                          {liveResults.formulas.map((f, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onMouseDown={() => {
                                onSelectClass(f.classId);
                                navigate(`/wing/${f.classId}?chapter=${f.chapterId}`);
                              }}
                              className="w-full px-3 py-2 rounded-2xl text-left hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="text-xs font-medium truncate">
                                {f.label}{' '}
                                <span className="text-stone-400">· {f.chapterTitle}</span>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {liveResults.namedReactions.length > 0 && (
                      <div>
                        <div className="text-[11px] font-sans uppercase tracking-wider text-stone-400 px-2 mb-1.5">
                          Class XII Named Reactions
                        </div>
                        <div className="space-y-1">
                          {liveResults.namedReactions.map((rxn) => (
                            <button
                              key={rxn.id}
                              type="button"
                              onMouseDown={() => onOpenNamedReactionsAtlas?.('reactions')}
                              className="w-full px-3 py-2 rounded-2xl text-left hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">
                                  #{rxn.index} · {rxn.name}
                                </div>
                                <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                                  {rxn.chapterShort}
                                </div>
                              </div>
                              <span className="text-[10px] font-sans text-[#B45309] dark:text-[#F59E0B] shrink-0">
                                Open Atlas
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {liveResults.labs.length > 0 && (
                      <div>
                        <div className="text-[11px] font-sans uppercase tracking-wider text-stone-400 px-2 mb-1.5">
                          Interactive Labs &amp; 3D Studios
                        </div>
                        <div className="space-y-1">
                          {liveResults.labs.map((lab) => (
                            <button
                              key={`${lab.kind}-${lab.id}`}
                              type="button"
                              onMouseDown={() =>
                                lab.kind === 'specimen'
                                  ? onOpenSpecimen(lab.id)
                                  : onOpenPlayableWidget(lab.id)
                              }
                              className="w-full px-3 py-2 rounded-2xl text-left hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-medium truncate">{lab.title}</div>
                                <div className="text-[10px] text-stone-500 dark:text-stone-400 truncate">
                                  {lab.meta}
                                </div>
                              </div>
                              <span className="text-[10px] font-sans text-[#047857] dark:text-emerald-400 shrink-0">
                                Launch Lab
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

            {/* 5. Single Deduplicated Centered Quick-Search Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
              {SUGGESTION_PILLS.map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => executeAction(pill.action)}
                  className="px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/20 text-xs font-medium text-white/95 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ===================================================================== */}
      {/* MAIN EDITORIAL DISCOVERY FEED (Mobile-first centered -> Desktop Bento) */}
      {/* ===================================================================== */}
      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6 lg:space-y-8">
        {/* SECTIONS 2 & 3: Featured Concept Card + Compact Split Study Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* 2. FEATURED CONCEPT CARD (Concept Spotlight) */}
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            className="lg:col-span-7 group relative overflow-hidden rounded-[28px] min-h-[290px] sm:min-h-[330px] text-left bg-[#0C192C] border border-[#E5E0D8] dark:border-[#2E323B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]">
              <IceLatticeSpotlightArt />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

            {/* Top-left frosted badge */}
            <div className="relative z-10 p-5 sm:p-6 h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/16 backdrop-blur-md border border-white/25 text-xs font-medium text-white">
                  <span>⚗️ Concept Spotlight</span>
                </span>
              </div>

              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-[26px] font-display font-bold text-white leading-tight">
                  Why Ice Floats: Hydrogen Bonding &amp; Open Crystal Lattices
                </h2>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-200 group-hover:text-white transition-colors">
                  <span>Open visual explainer &amp; density breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </button>

          {/* 3. COMPACT SPLIT STUDY CARD (Continue Studying) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <Link
              to={`/wing/${lastClassId}`}
              className="flex-1 rounded-[28px] bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-stone-400 dark:hover:border-stone-500 transition-colors group"
            >
              <div className="space-y-2.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  <span>📚 CBSE 2026–27</span>
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                    {continueInfo.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2">
                    {continueInfo.desc}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  <span>Continue studying</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[20px] overflow-hidden shrink-0 border border-black/5">
                <ContinueWingThumbnail classId={lastClassId} />
              </div>
            </Link>

            {/* Quick Class Jump Strip on Desktop to fill bento gracefully */}
            <div className="hidden lg:grid grid-cols-4 gap-2">
              {(['9', '10', '11', '12'] as ClassId[]).map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => {
                    onSelectClass(cid);
                    navigate(`/wing/${cid}`);
                  }}
                  className={`min-h-[44px] py-2.5 px-3 rounded-2xl text-xs font-semibold border transition-colors cursor-pointer ${
                    cid === lastClassId
                      ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                      : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                  }`}
                >
                  Class {cid === '9' ? 'IX' : cid === '10' ? 'X' : cid === '11' ? 'XI' : 'XII'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 4. "CLASSES IX–XII WINGS" HORIZONTAL PORTRAIT CAROUSEL                */}
        {/* ===================================================================== */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              <span>✨ Explore Syllabus</span>
            </span>
            <Link
              to="/classes"
              className="text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1"
            >
              <span>All 26 chapters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex lg:grid lg:grid-cols-4 gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
            {WING_CARDS.map((card) => (
              <Link
                key={card.classId}
                to={`/wing/${card.classId}`}
                onClick={() => onSelectClass(card.classId)}
                className="group relative shrink-0 w-[212px] sm:w-[235px] lg:w-auto h-[270px] sm:h-[290px] rounded-[28px] overflow-hidden snap-start border border-[#E5E0D8] dark:border-[#2E323B] block"
              >
                <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.04]">
                  <WingPortraitArt classId={card.classId} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                  <span className="self-start px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-sans uppercase tracking-wider text-white/95">
                    {card.eyebrow}
                  </span>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white leading-tight">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-200 leading-snug">
                      {card.chapterLine}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 5. "TRENDING IN CHEMISTRY" TWO-ROW STAGGERED PILL STRIP               */}
        {/* ===================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              <span>📈 High-Yield Topics</span>
            </span>
          </div>

          <div className="space-y-2.5 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            {/* Row 1 */}
            <div className="flex items-center gap-2.5 w-max lg:w-auto lg:flex-wrap">
              {TRENDING_ROW_1.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => executeAction(item.action)}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 text-xs sm:text-[13px] font-medium text-[#1A1918] dark:text-[#F5F3EF] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                );
              })}
            </div>

            {/* Row 2 (Staggered slightly on mobile/desktop) */}
            <div className="flex items-center gap-2.5 pl-4 sm:pl-6 w-max lg:w-auto lg:flex-wrap">
              {TRENDING_ROW_2.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => executeAction(item.action)}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 text-xs sm:text-[13px] font-medium text-[#1A1918] dark:text-[#F5F3EF] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 6 & 7. TODAY'S PLAYABLE LAB (Clover Mask) + 3D STUDIO (Flower Mask)   */}
        {/* ===================================================================== */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* 6. TODAY'S PLAYABLE LAB (4-Lobe Clover Mask) */}
          <div className="h-full rounded-[28px] bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                <span>🎮 Today’s Playable</span>
              </span>
              <span className="text-[11px] font-sans text-stone-500 dark:text-stone-400">
                Class IX · Ch 9
              </span>
            </div>

            {/* Clover Mask Graphic + Top-Right Shuffle Button */}
            <div className="relative mx-auto w-56 h-56 sm:w-60 sm:h-60 flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenPlayableWidget('criss-cross', {
                    cationId: activeCrissCross.cationId,
                    anionId: activeCrissCross.anionId,
                  })
                }
                className="w-full h-full flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
                aria-label={`Open Criss-Cross Formula Builder with ${activeCrissCross.label}`}
              >
                <CloverMaskedPlayableArt
                  cation={activeCrissCross.cation}
                  anion={activeCrissCross.anion}
                  formula={activeCrissCross.label}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCrissCrossIdx((idx) => (idx + 1) % CRISS_CROSS_PRESETS.length)
                }
                title="Shuffle preset compound"
                aria-label="Shuffle Criss-Cross preset compound"
                className="absolute top-1 right-1 w-9 h-9 rounded-full bg-white/92 dark:bg-[#121316]/92 border border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] flex items-center justify-center shadow-sm hover:scale-105 active:rotate-90 transition-transform cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <h3 className="text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  Criss-Cross Formula Builder
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                  Pair cations &amp; anions to master chemical formulae
                </p>
              </div>

              {/* 4 Clickable Quick-Preset Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                {CRISS_CROSS_PRESETS.map((preset, idx) => {
                  const isActive = idx === crissCrossIdx;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCrissCrossIdx(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                          : 'bg-white/85 dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* 1-Line Concept Micro-Tip Strip */}
              <div className="text-[11px] font-sans text-[#047857] dark:text-emerald-400 truncate">
                {activeCrissCross.microTip}
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E0D8] dark:border-[#2E323B]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleShare('playable-crisscross', 'Criss-Cross Formula Builder')}
                    aria-label="Share Criss-Cross Formula Builder"
                    className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white cursor-pointer"
                  >
                    {sharedCardId === 'playable-crisscross' ? (
                      <Check className="w-4 h-4 text-[#047857]" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark('playable-crisscross')}
                    aria-label="Bookmark Criss-Cross Formula Builder"
                    aria-pressed={!!bookmarks['playable-crisscross']}
                    className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-[#C2410C] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        bookmarks['playable-crisscross']
                          ? 'fill-[#C2410C] text-[#C2410C]'
                          : ''
                      }`}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenPlayableWidget('criss-cross', {
                      cationId: activeCrissCross.cationId,
                      anionId: activeCrissCross.anionId,
                    })
                  }
                  aria-label="Launch Criss-Cross Formula Builder"
                  className="min-h-[44px] min-w-[44px] px-4 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Play Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 7. 3D STUDIO OF THE DAY (8-Petal Scalloped Flower Mask) */}
          <div className="h-full rounded-[28px] bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                <span>🔬 3D Specimen of the Day</span>
              </span>
              <span className="text-[11px] font-sans text-stone-500 dark:text-stone-400">
                Three.js · Class XI
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenSpecimen('vsepr-3d', vseprPreviewId)}
              className="mx-auto w-56 h-56 sm:w-60 sm:h-60 flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
              aria-label={`Open 3D VSEPR Molecular Geometry Studio with ${vseprPreviewId}`}
            >
              <ScallopedFlowerVseprArt moleculeId={vseprPreviewId} />
            </button>

            <div className="space-y-3.5">
              <div>
                <h3 className="text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  VSEPR Molecular Geometry Studio
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                  Rotate tetrahedral, trigonal &amp; octahedral molecules in 3D
                </p>
              </div>

              {/* 4 Quick-Switch Molecule Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {VSEPR_CARD_PRESETS.map((mol) => {
                  const isActive = mol.id === vseprPreviewId;
                  return (
                    <button
                      key={mol.id}
                      type="button"
                      onClick={() => setVseprPreviewId(mol.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        isActive
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-white/85 dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
                      }`}
                    >
                      {mol.pillLabel}
                    </button>
                  );
                })}
              </div>

              {/* Sleek 1-Line Metadata Strip */}
              <div className="text-[11px] font-sans text-[#1D4ED8] dark:text-[#60A5FA] truncate">
                {activeVseprCard.metadataLine}
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E0D8] dark:border-[#2E323B]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleShare('studio-vsepr', 'VSEPR Molecular Geometry Studio')}
                    aria-label="Share VSEPR Molecular Geometry Studio"
                    className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white cursor-pointer"
                  >
                    {sharedCardId === 'studio-vsepr' ? (
                      <Check className="w-4 h-4 text-[#047857]" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark('studio-vsepr')}
                    aria-label="Bookmark VSEPR Molecular Geometry Studio"
                    aria-pressed={!!bookmarks['studio-vsepr']}
                    className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-[#C2410C] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        bookmarks['studio-vsepr'] ? 'fill-[#C2410C] text-[#C2410C]' : ''
                      }`}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSpecimen('vsepr-3d', vseprPreviewId)}
                  aria-label="Launch VSEPR 3D Specimen Studio"
                  className="min-h-[44px] min-w-[44px] px-4 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Open 3D</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 8. CLEAN OUTLINED UTILITY BANNER ("CBSE 2026–27 Short Notes")         */}
        {/* ===================================================================== */}
        <Link
          to="/notes"
          className="group block rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 p-5 sm:p-7 transition-colors"
        >
          <div className="flex items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-1.5">
              <div className="text-[11px] font-sans uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
                CBSE 2026–27 Short Notes
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                Make Revision a Habit
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-lg leading-relaxed">
                Print-ready Short Notes &amp; Exam Mode keyword highlights for IX–XII
              </p>
            </div>
            <div className="text-[#1A1918] dark:text-[#F5F3EF] transition-transform duration-300 group-hover:scale-105">
              <RevisionHabitLineArt />
            </div>
          </div>
        </Link>

        {/* ===================================================================== */}
        {/* 9. "CHEMISTRY TOPICS" ICON GRID CARD + DAILY BRIEF FROSTED CARD       */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* 9A. Chemistry Topics 4×3 Minimalist Line-Icon Grid */}
          <section className="lg:col-span-7 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                <span>🧭 Topics</span>
              </span>
              <span className="text-[11px] font-sans text-stone-400">12 core domains</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {TOPIC_GRID_ITEMS.map((topic) => {
                const Icon = topic.icon;
                return (
                  <Link
                    key={topic.label}
                    to={topic.to}
                    className="group min-h-[78px] p-2.5 rounded-[20px] hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] flex flex-col items-center justify-center text-center gap-2 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-[#FAF8F6] dark:bg-[#121316] flex items-center justify-center text-[#1A1918] dark:text-[#F5F3EF] group-hover:border-[#1A1918] dark:group-hover:border-stone-400 transition-colors">
                      <Icon className="w-4 h-4" strokeWidth={1.65} />
                    </span>
                    <span className="text-[11px] font-medium text-stone-700 dark:text-stone-300 leading-tight">
                      {topic.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="flex justify-end">
              <Link
                to="/classes"
                className="min-h-[44px] px-4 py-2 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Show all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* 9B. Bottom Frosted Gradient Card ("Unveil Your Daily Chemistry Brief") */}
          <section className="lg:col-span-5 relative overflow-hidden rounded-[28px] border border-[#E5E0D8] dark:border-[#2E323B] bg-gradient-to-br from-[#EAE3D5] via-[#E1EAF5] to-[#D8ECE6] dark:from-[#1B2230] dark:via-[#1E202B] dark:to-[#162624] p-6 sm:p-8 flex flex-col items-center justify-between text-center min-h-[280px]">
            <span className="px-3.5 py-1 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-white/60 dark:border-white/15 text-xs font-sans font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Today · {todayLabel}
            </span>

            <div className="my-6 space-y-2 max-w-xs">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-white leading-tight">
                Unveil Your Daily Chemistry Brief
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                5-minute formula, reaction &amp; CBQ warm-up
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDailyBriefOpen(true)}
              aria-label="Open Daily Chemistry Brief 5-card warm-up"
              className="min-h-[52px] min-w-[52px] rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] shadow-md hover:scale-105 active:scale-95 transition-transform flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </section>
        </div>
      </main>

      {/* Modals launched from Home Feed */}
      <ConceptSpotlightModal open={spotlightOpen} onClose={() => setSpotlightOpen(false)} />
      <DailyBriefModal open={dailyBriefOpen} onClose={() => setDailyBriefOpen(false)} />
    </div>
  );
};
