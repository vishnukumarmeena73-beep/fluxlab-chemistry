import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Box, Sliders, Calculator } from 'lucide-react';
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
  const [filter, setFilter] = useState<'all' | 'studios' | 'widgets'>('all');

  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          <FlaskConical className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
          <span>21 Interactive Chemistry Simulators</span>
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Interactive 2D &amp; 3D Chemistry Labs
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
          Launch Three.js molecular studios, Nernst cells, titration curves, and CBSE Class IX–X hands-on micro-widgets.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: 'All Simulators (21)' },
          { id: 'studios', label: '3D & Full Studios (8)' },
          { id: 'widgets', label: 'Class IX–X Micro-Labs (13)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as 'all' | 'studios' | 'widgets')}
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
              23-Mark Physical Chemistry Numericals Dojo (45 PYQs)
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
