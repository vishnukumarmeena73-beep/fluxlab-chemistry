import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Snowflake, Thermometer } from 'lucide-react';
import { IceLatticeSpotlightArt } from './ChemistryArtSVGs';
import { MathTex } from './MathTex';

interface ConceptSpotlightModalProps {
  open: boolean;
  onClose: () => void;
}

export const ConceptSpotlightModal: React.FC<ConceptSpotlightModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Why Ice Floats: Hydrogen Bonding & Open Crystal Lattices"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#FAF8F6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Visual */}
        <div className="relative h-56 sm:h-64 overflow-hidden rounded-t-[28px]">
          <IceLatticeSpotlightArt />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Concept Spotlight"
            className="absolute top-4 right-4 min-h-[40px] min-w-[40px] rounded-full bg-black/45 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-black/65 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium text-white">
            <span>⚗️ Concept Spotlight</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px]">Class XI Ch. 4</span>
          </div>
          <div className="absolute bottom-4 left-5 right-5">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white leading-snug">
              Why Ice Floats: Hydrogen Bonding &amp; Open Crystal Lattices
            </h2>
          </div>
        </div>

        {/* Explainer Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
            Most liquids contract when they freeze. Water defies this rule because every{' '}
            <span className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">H₂O</span> molecule
            forms <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">four directional hydrogen bonds</span>{' '}
            in a rigid tetrahedral network (two via its H atoms, two via its oxygen lone pairs).
          </p>

          {/* Quantitative Comparison Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-[20px] bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                <Snowflake className="w-4 h-4" />
                <span>ICE AT 273 K (0 °C)</span>
              </div>
              <div className="text-lg font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                0.917 g cm⁻³
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Open hexagonal cage traps empty interstitial voids between tetrahedral rings (~9% volume expansion).
              </p>
            </div>

            <div className="p-4 rounded-[20px] bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#047857] dark:text-emerald-400">
                <Thermometer className="w-4 h-4" />
                <span>LIQUID WATER AT 277 K (4 °C)</span>
              </div>
              <div className="text-lg font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                1.000 g cm⁻³ (Max)
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Partial collapse of H-bonds lets free water molecules slip into the empty cavities, increasing packing density.
              </p>
            </div>
          </div>

          {/* KaTeX Bond Energy & Distance Box */}
          <div className="p-4 rounded-[20px] bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Covalent vs. Intermolecular Hydrogen Bond Metrics
            </div>
            <div className="overflow-x-auto py-1">
              <MathTex
                tex={'\\text{O–H (Covalent)}: 96\\;\\text{pm} \\;(463\\;\\text{kJ mol}^{-1}) \\quad \\text{vs.} \\quad \\text{O}\\cdots\\text{H (H-bond)}: 177\\;\\text{pm} \\;(20\\;\\text{kJ mol}^{-1})'}
                block
              />
            </div>
          </div>

          <div className="p-4 rounded-[20px] bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
            <span className="font-mono font-semibold text-[#047857] dark:text-emerald-400 mr-1.5">
              CBSE Exam Pointer:
            </span>
            Always cite <strong>“3D tetrahedral intermolecular hydrogen bonding creating vacant cage-like spaces”</strong>—never say ice traps air bubbles.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link
              to="/wing/11?chapter=c11-ch4"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Open Chemical Bonding (Class XI)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-[#F2EFEA] dark:hover:bg-[#23262E] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
