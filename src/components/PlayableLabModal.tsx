import React, { Suspense } from 'react';
import { X } from 'lucide-react';

export type PlayableWidgetId =
  | 'criss-cross'
  | 'reaction-balancer'
  | 'bohr-shell'
  | 'tyndall-beam'
  | 'separation-matcher'
  | 'molecular-mass'
  | 'atomic-timeline'
  | 'indicator-ph'
  | 'five-salts'
  | 'reactivity-displacement'
  | 'electron-dot'
  | 'iupac-builder'
  | 'micelle-action';

const CrissCrossFormulaWidget = React.lazy(() =>
  import('./class9/CrissCrossFormulaWidget').then((m) => ({ default: m.CrissCrossFormulaWidget }))
);
const TyndallBeamWidget = React.lazy(() =>
  import('./class9/TyndallBeamWidget').then((m) => ({ default: m.TyndallBeamWidget }))
);
const SeparationMatcherWidget = React.lazy(() =>
  import('./class9/SeparationMatcherWidget').then((m) => ({ default: m.SeparationMatcherWidget }))
);
const BohrShellSliderWidget = React.lazy(() =>
  import('./class9/BohrShellSliderWidget').then((m) => ({ default: m.BohrShellSliderWidget }))
);
const HistoricalAtomicTimeline = React.lazy(() =>
  import('./class9/HistoricalAtomicTimeline').then((m) => ({ default: m.HistoricalAtomicTimeline }))
);
const MolecularMassBreakdownWidget = React.lazy(() =>
  import('./class9/MolecularMassBreakdownWidget').then((m) => ({
    default: m.MolecularMassBreakdownWidget,
  }))
);
const ReactionBalancerWidget = React.lazy(() =>
  import('./class10/ReactionBalancerWidget').then((m) => ({ default: m.ReactionBalancerWidget }))
);
const IndicatorpHLabWidget = React.lazy(() =>
  import('./class10/IndicatorpHLabWidget').then((m) => ({ default: m.IndicatorpHLabWidget }))
);
const FiveSaltsAtlasCard = React.lazy(() =>
  import('./class10/FiveSaltsAtlasCard').then((m) => ({ default: m.FiveSaltsAtlasCard }))
);
const ReactivityDisplacementWidget = React.lazy(() =>
  import('./class10/ReactivityDisplacementWidget').then((m) => ({
    default: m.ReactivityDisplacementWidget,
  }))
);
const ElectronDotIonicWidget = React.lazy(() =>
  import('./class10/ElectronDotIonicWidget').then((m) => ({ default: m.ElectronDotIonicWidget }))
);
const IUPACBuilderWidget = React.lazy(() =>
  import('./class10/IUPACBuilderWidget').then((m) => ({ default: m.IUPACBuilderWidget }))
);
const MicelleActionWidget = React.lazy(() =>
  import('./class10/MicelleActionWidget').then((m) => ({ default: m.MicelleActionWidget }))
);

export const PLAYABLE_WIDGET_META: Record<
  PlayableWidgetId,
  { title: string; subtitle: string; wing: string }
> = {
  'criss-cross': {
    title: 'Criss-Cross Formula Builder',
    subtitle: 'Pair cations & anions to master chemical formulae',
    wing: 'Class IX Exploration · Ch 9',
  },
  'reaction-balancer': {
    title: 'Reaction Balancer Challenge',
    subtitle: 'Balance 8 NCERT Board equations with live atom counts',
    wing: 'Class X · Ch 1',
  },
  'bohr-shell': {
    title: 'Bohr Shell & Valency Builder',
    subtitle: 'Explore K/L/M/N shells and valence electrons for Z = 1–20',
    wing: 'Class IX Exploration · Ch 8',
  },
  'tyndall-beam': {
    title: 'Tyndall Optical Beam Test',
    subtitle: 'Compare True Solutions, Colloids & Suspensions',
    wing: 'Class IX Exploration · Ch 5',
  },
  'separation-matcher': {
    title: 'Separation Technique Matcher',
    subtitle: 'Match real mixtures to chromatography, centrifugation & distillation',
    wing: 'Class IX Exploration · Ch 5',
  },
  'atomic-timeline': {
    title: 'Historical Atomic Models Timeline',
    subtitle: 'Dalton, Thomson, Rutherford & Bohr compared interactively',
    wing: 'Class IX Exploration · Ch 8',
  },
  'molecular-mass': {
    title: 'Molecular Mass & Formula Unit Lab',
    subtitle: 'Break down H₂O, H₂SO₄, CaCO₃ & Na₂CO₃ mass step-by-step',
    wing: 'Class IX Exploration · Ch 9',
  },
  'indicator-ph': {
    title: 'pH Scale & 4-Indicator Bench',
    subtitle: 'Slide pH 0–14 across Universal, Litmus, Phenolphthalein & Methyl Orange',
    wing: 'Class X · Ch 2',
  },
  'five-salts': {
    title: 'The 5 NCERT Industrial Salts Atlas',
    subtitle: 'Chlor-Alkali NaOH, Bleaching Powder, Baking/Washing Soda & POP',
    wing: 'Class X · Ch 2',
  },
  'reactivity-displacement': {
    title: 'Reactivity Series Displacement Beaker',
    subtitle: 'Dip Zn, Fe, Cu & Ag strips into aqueous salt solutions',
    wing: 'Class X · Ch 3',
  },
  'electron-dot': {
    title: 'Ionic Electron-Dot Transfer Studio',
    subtitle: 'Visualize valence transfer in NaCl, MgCl₂, Na₂O & MgO',
    wing: 'Class X · Ch 3',
  },
  'iupac-builder': {
    title: 'IUPAC Functional Group Builder',
    subtitle: 'Assemble C₁–C₅ chains with 9 functional groups & live SVG structures',
    wing: 'Class X · Ch 4',
  },
  'micelle-action': {
    title: 'Soap Micelle & Saponification Studio',
    subtitle: 'Step through hydrophilic/hydrophobic grease emulsification',
    wing: 'Class X · Ch 4',
  },
};

interface PlayableLabModalProps {
  widgetId: PlayableWidgetId | null;
  onClose: () => void;
  crissCrossPreset?: { cationId: string; anionId: string };
}

export const PlayableLabModal: React.FC<PlayableLabModalProps> = ({
  widgetId,
  onClose,
  crissCrossPreset,
}) => {
  if (!widgetId) return null;
  const meta = PLAYABLE_WIDGET_META[widgetId];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#FAF8F6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-5 py-4 bg-[#FAF8F6]/95 dark:bg-[#1B1D22]/95 backdrop-blur-md border-b border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
              Interactive Chemistry Lab · {meta.wing}
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {meta.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Interactive Lab"
            className="min-h-[40px] min-w-[40px] rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#121316] text-stone-600 dark:text-stone-300 flex items-center justify-center hover:border-stone-400 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <Suspense
            fallback={
              <div className="p-10 text-center text-xs font-mono text-stone-500">
                Preparing interactive lab bench…
              </div>
            }
          >
            {widgetId === 'criss-cross' && (
              <CrissCrossFormulaWidget
                initialCationId={crissCrossPreset?.cationId}
                initialAnionId={crissCrossPreset?.anionId}
              />
            )}
            {widgetId === 'reaction-balancer' && <ReactionBalancerWidget />}
            {widgetId === 'bohr-shell' && <BohrShellSliderWidget />}
            {widgetId === 'tyndall-beam' && <TyndallBeamWidget />}
            {widgetId === 'separation-matcher' && <SeparationMatcherWidget />}
            {widgetId === 'atomic-timeline' && <HistoricalAtomicTimeline />}
            {widgetId === 'molecular-mass' && <MolecularMassBreakdownWidget />}
            {widgetId === 'indicator-ph' && <IndicatorpHLabWidget />}
            {widgetId === 'five-salts' && <FiveSaltsAtlasCard />}
            {widgetId === 'reactivity-displacement' && <ReactivityDisplacementWidget />}
            {widgetId === 'electron-dot' && <ElectronDotIonicWidget />}
            {widgetId === 'iupac-builder' && <IUPACBuilderWidget />}
            {widgetId === 'micelle-action' && <MicelleActionWidget />}
          </Suspense>
        </div>
      </div>
    </div>
  );
};
