import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Box, Sliders, Calculator, Atom, Sparkles, Scale, Crosshair, Droplets, Sun, Orbit, LineChart, BatteryCharging } from 'lucide-react';
import { SpecimenId } from '../types/chemistry';
import { SPECIMEN_EXHIBITS } from '../data/specimenExhibits';
import { PLAYABLE_WIDGET_META, PlayableWidgetId } from '../components/PlayableLabModal';
import { MathTex } from '../components/MathTex';

interface LabsHubPageProps {
  onOpenSpecimen: (id: SpecimenId) => void;
  onOpenPlayableWidget: (id: PlayableWidgetId) => void;
}

const MICRO_WIDGET_IDS: PlayableWidgetId[] = [
  'criss-cross',
  'reaction-balancer',
  'tyndall-beam',
  'bohr-shell',
  'indicator-ph',
  'iupac-builder',
  'reactivity-displacement',
  'electron-dot',
  'five-salts',
  'micelle-action',
  'separation-matcher',
  'molecular-mass',
  'atomic-timeline',
];

export const LabsHubPage: React.FC<LabsHubPageProps> = ({
  onOpenSpecimen,
  onOpenPlayableWidget,
}) => {
  const [filter, setFilter] = useState<'all' | 'kinetics' | 'structure' | 'foundation' | 'studios' | 'widgets'>('all');

  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          <FlaskConical className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
          <span>29 Interactive Chemistry Simulators</span>
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Interactive 2D &amp; 3D Chemistry Labs
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
          Launch SHE electrochemistry &amp; Nernst labs, Chemical Kinetics graph drills, 3D atomic orbitals, Rutherford scattering, Millikan’s oil drop, photoelectric effect, Bohr-shell valency detectors, Lewis formal-charge simulators, Three.js molecular studios, and CBSE Class IX–X micro-widgets.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: 'All Simulators (29)' },
          { id: 'kinetics', label: 'New · Class XII Ch 2–3 (2)' },
          { id: 'structure', label: 'Class XI Ch 2 (4)' },
          { id: 'foundation', label: 'Foundation (2)' },
          { id: 'studios', label: '3D & Full Studios (8)' },
          { id: 'widgets', label: 'Class IX–X Micro-Labs (13)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as 'all' | 'kinetics' | 'structure' | 'foundation' | 'studios' | 'widgets')}
            className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* New Phase 4A & 4B: Class XII Chapters 2 & 3 Interactive Labs */}
      {(filter === 'all' || filter === 'kinetics') && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>New · Class XII · Ch 2 &amp; Ch 3 · Physical Chemistry</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/labs/she-half-cell-emf"
              className="group rounded-[26px] bg-gradient-to-br from-[#F4F8FF] via-[#EFF6FF] to-[#E5EEFD] dark:from-[#101B2C] dark:via-[#111926] dark:to-[#0E1520] border border-[#BFDBFE] dark:border-[#2C4A70] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#192838] border border-[#BFDBFE] dark:border-[#2C4A70] text-[10px] font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                    Class XII · Ch 2 · SHE &amp; Nernst Lab
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    Electrochemistry
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#1D4ED8]/12 dark:bg-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center shrink-0">
                    <BatteryCharging className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#93C5FD] transition-colors">
                    Electrochemistry SHE Half-Cell EMF Lab
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  10 NCERT Table 2.1 half-cells vs. Standard Hydrogen Electrode (SHE), animated H₂ bubbling, e⁻ flow &amp; salt-bridge ion migration, galvanic cell builder, Nernst sliders, and 10 board EMF problems.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#C9DCF0] dark:border-[#2C4663] text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                <span>Launch SHE EMF Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/labs/chemical-kinetics-graphs"
              className="group rounded-[26px] bg-gradient-to-br from-[#F3FDF8] via-[#ECFDF5] to-[#E0F5EC] dark:from-[#0F211B] dark:via-[#101C18] dark:to-[#0C1613] border border-[#A7F3D0] dark:border-[#245746] hover:border-[#047857] dark:hover:border-emerald-400 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#152D25] border border-[#A7F3D0] dark:border-[#245746] text-[10px] font-mono font-bold text-[#047857] dark:text-emerald-300">
                    Class XII · Ch 3 · Graph Studio + 12 Qs
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    NCERT Figs. 3.3–3.8
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#047857]/12 dark:bg-emerald-400/20 text-[#047857] dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <LineChart className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#047857] dark:group-hover:text-emerald-300 transition-colors">
                    Chemical Kinetics Graph-Based Lab &amp; Exam Drill
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Zero vs. first-order rate &amp; half-life plots with tangent calipers, draggable Arrhenius slope triangles, catalyst energy profiles, normalized Maxwell–Boltzmann curves, and 12 interactive CBSE graph-reading problems.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#A7F3D0] dark:border-[#245746] text-xs font-semibold text-[#047857] dark:text-emerald-300">
                <span>Launch Graph Studio</span>
                <span className="w-8 h-8 rounded-full bg-[#047857] text-white dark:bg-emerald-400 dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* New Phase 2: Class XI Chapter 2 (Structure of Atom) Interactive Labs */}
      {(filter === 'all' || filter === 'structure') && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9A4B16] dark:text-amber-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>New · Class XI · Ch 2 · Structure of Atom</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/labs/rutherford-scattering"
              className="group rounded-[26px] bg-gradient-to-br from-[#FFF9F2] via-[#FEF3E7] to-[#FCE9D4] dark:from-[#231910] dark:via-[#1E160F] dark:to-[#19120C] border border-[#F1D5B5] dark:border-[#533822] hover:border-[#D97706] dark:hover:border-amber-400 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-[10px] font-mono font-bold text-[#9A4B16] dark:text-amber-300">
                    Class XI · Ch 2
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    Structure of Atom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#D97706]/15 dark:bg-amber-400/20 text-[#9A4B16] dark:text-amber-300 flex items-center justify-center shrink-0">
                    <Crosshair className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#9A4B16] dark:group-hover:text-amber-300 transition-colors">
                    Rutherford Gold-Foil Scattering Lab
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Exact Coulomb hyperbolic α-scattering, closest approach r₀ caliper, Rutherford vs. Thomson comparison, and 1911 ZnS screen scintillation counter.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#F1D5B5] dark:border-[#533822] text-xs font-semibold text-[#9A4B16] dark:text-amber-300">
                <span>Launch Scattering Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#D97706] text-white dark:bg-amber-400 dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/labs/millikan-oil-drop"
              className="group rounded-[26px] bg-gradient-to-br from-[#F7FAFF] via-[#EFF6FF] to-[#E6F0FD] dark:from-[#131B26] dark:via-[#121923] dark:to-[#10161F] border border-[#BFDBFE] dark:border-[#2C4A70] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#192838] border border-[#BFDBFE] dark:border-[#2C4A70] text-[10px] font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                    Class XI · Ch 2
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    Structure of Atom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#1D4ED8]/12 dark:bg-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center shrink-0">
                    <Droplets className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#93C5FD] transition-colors">
                    Millikan’s Oil Drop Experiment
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Balance mg and Fₑ = qE with X-ray ionizer pulses, log suspended droplets, and uncover charge quantization (q = ne, e = 1.602 × 10⁻¹⁹ C).
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#C9DCF0] dark:border-[#2C4663] text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                <span>Launch Oil Drop Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/labs/photoelectric-effect"
              className="group rounded-[26px] bg-gradient-to-br from-[#FAF8FF] via-[#F5F3FF] to-[#EDE9FE] dark:from-[#1E152E] dark:via-[#1A1326] dark:to-[#151020] border border-[#DDD6FE] dark:border-[#4C3275] hover:border-[#6D28D9] dark:hover:border-violet-400 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#241938] border border-[#DDD6FE] dark:border-[#4C3275] text-[10px] font-mono font-bold text-[#6D28D9] dark:text-violet-300">
                    Class XI · Ch 2
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    Structure of Atom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#6D28D9]/12 dark:bg-violet-400/20 text-[#6D28D9] dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Sun className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#6D28D9] dark:group-hover:text-violet-300 transition-colors">
                    Photoelectric Effect Lab
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Six NCERT Table 2.2 metals, spectrum-accurate UV–IR phototube, stopping potential −V₀ control, and synchronized Kₘₐₓ vs. ν and I vs. V graphs.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#DDD6FE] dark:border-[#4C3275] text-xs font-semibold text-[#6D28D9] dark:text-violet-300">
                <span>Launch Photoelectric Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#6D28D9] text-white dark:bg-violet-400 dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/labs/orbitals-3d"
              className="group rounded-[26px] bg-gradient-to-br from-[#F4FBFF] via-[#ECFEFF] to-[#E0F2FE] dark:from-[#0E1E28] dark:via-[#0F1B24] dark:to-[#0C161E] border border-[#BAE6FD] dark:border-[#1E4B63] hover:border-[#0284C7] dark:hover:border-sky-400 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#132938] border border-[#BAE6FD] dark:border-[#1E4B63] text-[10px] font-mono font-bold text-[#0369A1] dark:text-sky-300">
                    Class XI · Ch 2 · 3D WebGL
                  </span>
                  <span className="text-[10.5px] font-mono text-stone-600 dark:text-stone-300">
                    Structure of Atom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#0284C7]/12 dark:bg-sky-400/20 text-[#0369A1] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Orbit className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#0369A1] dark:group-hover:text-sky-300 transition-colors">
                    3D <span className="normal-case">s, p &amp; d</span> Atomic Orbitals Studio
                  </h2>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Exact real spherical harmonics, Monte-Carlo |ψ|² probability clouds, concentric octant cutaways, nodal planes/cones, radial plots, and e<sub>g</sub> / t<sub>2g</sub> CFT comparison.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#BAE6FD] dark:border-[#1E4B63] text-xs font-semibold text-[#0369A1] dark:text-sky-300">
                <span>Launch 3D Orbitals Studio</span>
                <span className="w-8 h-8 rounded-full bg-[#0284C7] text-white dark:bg-sky-400 dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* New Foundation Interactive Labs (Phase 1 Upgrade) */}
      {(filter === 'all' || filter === 'foundation') && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>New · Foundation Interactive Labs (Classes IX–XI)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/labs/valency-charge"
              className="group rounded-[26px] bg-gradient-to-br from-[#F7FCF9] via-[#EFF9F4] to-[#E6F5EE] dark:from-[#121E1A] dark:via-[#111B18] dark:to-[#0F1714] border border-[#A7F3D0] dark:border-[#245746] hover:border-[#047857] dark:hover:border-emerald-400 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 dark:bg-[#162B24] border border-[#A7F3D0] dark:border-[#285A49] text-[10px] font-mono font-bold text-[#047857] dark:text-emerald-300">
                    <Sparkles className="w-3 h-3" />
                    <span>New · Foundation</span>
                  </span>
                  <span className="text-[11px] font-mono text-stone-600 dark:text-stone-300">
                    Classes IX–XI
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#047857]/12 dark:bg-emerald-500/20 text-[#047857] dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <Atom className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#047857] dark:group-hover:text-emerald-300 transition-colors">
                    Element Valency &amp; Charge Detector
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  Interactive Bohr-shell simulator for Z = 1–20 plus variable-valency metals (Fe, Cu, Zn, Ag, Pb, Sn, Al), animated two-element electron transfer pairing, and a 10-question shell-reading quiz.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#C2E3D7] dark:border-[#244639] text-xs font-semibold text-[#047857] dark:text-emerald-300">
                <span>Launch Bohr-Shell Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#047857] text-white dark:bg-emerald-400 dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              to="/labs/polyatomic-charges"
              className="group rounded-[26px] bg-gradient-to-br from-[#F7FAFF] via-[#EFF5FE] to-[#E7F0FD] dark:from-[#131B26] dark:via-[#121923] dark:to-[#10161F] border border-[#BFDBFE] dark:border-[#2C4A70] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 dark:bg-[#192838] border border-[#BFDBFE] dark:border-[#2C4A70] text-[10px] font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                    <Sparkles className="w-3 h-3" />
                    <span>New · Foundation</span>
                  </span>
                  <span className="text-[11px] font-mono text-stone-600 dark:text-stone-300">
                    Classes IX–XI
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[#1D4ED8]/12 dark:bg-[#60A5FA]/20 text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center shrink-0">
                    <Scale className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#93C5FD] transition-colors">
                    Polyatomic Ion Charge Lab
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  Explore 15 CBSE polyatomic ions (SO₄²⁻, PO₄³⁻, NH₄⁺, Cr₂O₇²⁻, MnO₄⁻) with clickable Lewis formal charges (FC = V − L − ½B), resonance steppers, oxidation-state sums, and a 12-ion mastery challenge.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#C9DCF0] dark:border-[#2C4663] text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                <span>Launch Polyatomic Charge Lab</span>
                <span className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Physical Chemistry Numericals Dojo Link Banner */}
      <Link
        to="/dojo"
        className="group block rounded-[24px] bg-gradient-to-r from-[#F7FAFE] to-[#EEF4FA] dark:from-[#161D28] dark:to-[#131922] border border-[#C9DCF0] dark:border-[#2C4663] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] p-5 transition-colors"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              <Calculator className="w-3.5 h-3.5" />
              <span>Class XII Board Mastery · 23 Marks</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              23-Mark Physical Chemistry Numericals Dojo (60 PYQs)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
              Practice Solutions, Electrochemistry &amp; Chemical Kinetics numericals with 3-stage hints, CBSE step-marking, and inline schematics.
            </p>
          </div>
          <span className="min-h-[42px] px-4 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-center">
            <span>Enter Dojo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>

      {/* Full 2D/3D Specimen Studios */}
      {(filter === 'all' || filter === 'studios') && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Box className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
            <span>Full Interactive Specimen Studios (IX–XII)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPECIMEN_EXHIBITS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => onOpenSpecimen(sp.id)}
                className="group text-left rounded-[26px] bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[10px] font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {sp.categoryTag}
                    </span>
                    <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                      {sp.wingTag}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                    {sp.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {sp.subtitle}
                  </p>
                  <div className="p-2.5 rounded-2xl bg-white/80 dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
                    <MathTex tex={sp.formulaPreviewLatex} />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  <span>Launch Studio</span>
                  <span className="w-8 h-8 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Class IX & X Micro-Widgets */}
      {(filter === 'all' || filter === 'widgets') && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Sliders className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
            <span>Class IX (Exploration) &amp; Class X Interactive Micro-Widgets</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MICRO_WIDGET_IDS.map((wid) => {
              const meta = PLAYABLE_WIDGET_META[wid];
              return (
                <button
                  key={wid}
                  type="button"
                  onClick={() => onOpenPlayableWidget(wid)}
                  className="group text-left rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-[#047857] dark:text-emerald-400 font-semibold">
                      {meta.wing}
                    </div>
                    <h3 className="text-base font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                      {meta.title}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {meta.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    <span>Play Micro-Lab</span>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#1D4ED8]" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
