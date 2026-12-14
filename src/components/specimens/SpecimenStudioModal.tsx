import React, { useState } from 'react';
import { X } from 'lucide-react';
import { SpecimenId } from '../../types/chemistry';
import { SPECIMEN_EXHIBITS } from '../../data/specimenExhibits';
import { MixturesSeparationLab, AtomIsotopeBuilder } from './ExplorationLabs';
import { VseprMoleculeId, VseprStudio3D } from './VseprStudio3D';
import {
  TitrationCurveLab,
  GalvanicCellSimulator,
  KineticsArrheniusLab,
  LeChatelierLab,
  CrystalFieldExplorer,
  Sn1Sn2MechanismStudio,
} from './LabSpecimens';

interface SpecimenStudioModalProps {
  specimenId: SpecimenId | null;
  onClose: () => void;
  onSelectSpecimen?: (id: SpecimenId) => void;
  vseprMoleculeId?: VseprMoleculeId;
}

const CftAndSnDualStudio: React.FC = () => {
  const [subMode, setSubMode] = useState<'cft' | 'sn'>('cft');
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E4DF] dark:border-[#2E323B] pb-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubMode('cft')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
              subMode === 'cft'
                ? 'bg-[#1D4ED8] text-white'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            Part A: Crystal Field Splitting (Δₒ vs Δₜ)
          </button>
          <button
            type="button"
            onClick={() => setSubMode('sn')}
            className={`px-3.5 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
              subMode === 'sn'
                ? 'bg-[#C2410C] text-white'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            Part B: SN1 vs SN2 Reaction Coordinate &amp; Inversion
          </button>
        </div>
        <span className="text-xs font-mono text-stone-500">
          WING IV · CLASS XII COORDINATION &amp; ORGANIC
        </span>
      </div>
      {subMode === 'cft' ? <CrystalFieldExplorer /> : <Sn1Sn2MechanismStudio />}
    </div>
  );
};

export const SpecimenStudioModal: React.FC<SpecimenStudioModalProps> = ({
  specimenId,
  onClose,
  onSelectSpecimen,
  vseprMoleculeId,
}) => {
  if (!specimenId) return null;

  const meta = SPECIMEN_EXHIBITS.find((s) => s.id === specimenId) || SPECIMEN_EXHIBITS[0];

  const renderSpecimenBody = (id: SpecimenId) => {
    switch (id) {
      case 'mixtures-separation':
        return <MixturesSeparationLab />;
      case 'atom-isotope-builder':
        return <AtomIsotopeBuilder />;
      case 'vsepr-3d':
        return <VseprStudio3D initialMoleculeId={vseprMoleculeId} />;
      case 'titration-lab':
        return <TitrationCurveLab />;
      case 'galvanic-cell':
        return <GalvanicCellSimulator />;
      case 'kinetics-arrhenius':
        return <KineticsArrheniusLab />;
      case 'le-chatelier':
        return <LeChatelierLab />;
      case 'cft-sn-explorer':
        return <CftAndSnDualStudio />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-6xl bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] shadow-2xl overflow-hidden my-auto">
        {/* Museum Exhibition Modal Header */}
        <div className="px-6 py-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border-b border-[#E7E4DF] dark:border-[#2A2D34] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              <span>EXHIBIT {meta.number}</span>
              <span className="mx-2">·</span>
              <span>{meta.wingTag}</span>
              <span className="mx-2">·</span>
              <span>{meta.categoryTag}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] mt-0.5">
              {meta.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            aria-label="Close Specimen Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Specimen Switcher Ribbon */}
        {onSelectSpecimen && (
          <div className="px-6 py-2.5 bg-[#F4F1EA] dark:bg-[#17191E] border-b border-[#E7E4DF] dark:border-[#2A2D34] flex items-center gap-2 overflow-x-auto museum-scroll">
            {SPECIMEN_EXHIBITS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSpecimen(item.id)}
                className={`px-3 py-1 text-xs font-mono whitespace-nowrap shrink-0 transition-colors ${
                  item.id === specimenId
                    ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {item.number}. {item.title.split('&')[0].trim()}
              </button>
            ))}
          </div>
        )}

        {/* Active Specimen Canvas */}
        <div className="p-6 max-h-[78vh] overflow-y-auto">{renderSpecimenBody(specimenId)}</div>
      </div>
    </div>
  );
};
