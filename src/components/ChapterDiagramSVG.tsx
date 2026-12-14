import React from 'react';
import { ChapterData } from '../types/chemistry';
import { Class12Plates, isClass12DiagramType } from './plates/Class12Plates';
import { Class11Plates, isClass11PlateDiagramType } from './plates/Class11Plates';
import {
  Class10Ch1PlatesSVG,
  Class10Ch2PlatesSVG,
  Class10Ch3PlatesSVG,
  Class10Ch4PlatesSVG,
} from './plates/Class10Plates';
import { Class9Ch5PlatesSVG, Class9Ch8PlatesSVG } from './plates/Class9Plates';

interface ChapterDiagramSVGProps {
  type: ChapterData['diagramType'];
  title: string;
}

export const ChapterDiagramSVG: React.FC<ChapterDiagramSVGProps> = ({ type, title }) => {
  // Dedicated publication-grade curatorial plates for all 10 Class XII chapters
  if (isClass12DiagramType(type)) {
    return <Class12Plates type={type} />;
  }

  // Dedicated 2-plate curatorial suites for all 9 Class XI chapters
  if (isClass11PlateDiagramType(type)) {
    return <Class11Plates type={type} />;
  }

  // Dedicated 2-plate suite for Class IX Chapter 5 (True Solution/Colloid/Suspension + 4 Separation Apparatus)
  if (type === 'chromatography-tyndall') {
    return <Class9Ch5PlatesSVG />;
  }

  // Dedicated 2-plate suite for Class IX Chapter 8 (Atomic Models 1897->1913 + Isotopes vs. Isobars)
  if (type === 'bohr-rutherford') {
    return <Class9Ch8PlatesSVG />;
  }

  // Dedicated 2-plate suite for Class X Chapter 1 (Electrolysis of Water + 5 Reaction Types Map)
  if (type === 'redox-Types') {
    return <Class10Ch1PlatesSVG />;
  }

  // Dedicated 2-plate suite for Class X Chapter 2 (Chlor-Alkali Membrane Cell + Everyday pH Spectrum)
  if (type === 'ph-spectrum') {
    return <Class10Ch2PlatesSVG />;
  }

  // Dedicated 2-plate suite for Class X Chapter 3 (Electrolytic Refining of Copper + Activity 3.14 Rusting 3-Tube Proof)
  if (type === 'electrolytic-refining') {
    return <Class10Ch3PlatesSVG />;
  }

  // Dedicated 2-plate suite for Class X Chapter 4 (Carbon Allotropes Trio + Isomers & Ring Hydrocarbons)
  if (type === 'carbon-allotropes') {
    return <Class10Ch4PlatesSVG />;
  }

  const renderGraphic = () => {
    switch (type) {
      /* CLASS IX CH 09: CONSERVATION OF MASS & MOLE BRIDGE */
      case 'law-conservation':
      default:
        return (
          <svg
            viewBox="0 0 660 205"
            className="w-full h-auto"
            role="img"
            aria-label="Mole concept stoichiometry hub connecting mass in grams, Avogadro number of particles, and molar volume at STP"
          >
            <defs>
              <marker id="moleArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {/* Left Node: Mass */}
            <rect x="20" y="66" width="150" height="74" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1.5" />
            <text x="95" y="94" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              MASS (m)
            </text>
            <text x="95" y="112" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">
              Grams (g)
            </text>
            <text x="95" y="128" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              Σ m<tspan dy="2" fontSize="6">reactants</tspan><tspan dy="-2"> = Σ m</tspan><tspan dy="2" fontSize="6">products</tspan>
            </text>

            {/* Center Hub: Moles (n) */}
            <rect x="248" y="54" width="164" height="98" rx="8" className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/15 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
            <text x="330" y="88" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[13px] font-bold">
              MOLES (n)
            </text>
            <text x="330" y="108" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-semibold">
              SI Unit of Amount
            </text>
            <text x="330" y="128" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">
              n = m / M = N / N<tspan dy="2" fontSize="6.5">A</tspan>
            </text>

            {/* Right Top Node: Particles */}
            <rect x="488" y="20" width="154" height="72" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#047857]/60 dark:stroke-emerald-400/60" strokeWidth="1.5" />
            <text x="565" y="45" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              PARTICLES (N)
            </text>
            <text x="565" y="63" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">
              Atoms / Molecules / Ions
            </text>
            <text x="565" y="79" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              N<tspan dy="2" fontSize="6.5">A</tspan><tspan dy="-2"> = 6.022 × 10²³ mol⁻¹</tspan>
            </text>

            {/* Right Bottom Node: Gas Volume */}
            <rect x="488" y="114" width="154" height="72" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50" strokeWidth="1.5" />
            <text x="565" y="139" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              GAS VOLUME (V)
            </text>
            <text x="565" y="157" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">
              22.4 L mol⁻¹ (STP)
            </text>
            <text x="565" y="173" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Ideal Gases at 273 K, 1 atm
            </text>

            {/* Connecting Double Arrows */}
            <line x1="176" y1="103" x2="242" y2="103" stroke="#1D4ED8" strokeWidth="1.8" markerStart="url(#moleArrow)" markerEnd="url(#moleArrow)" />
            <text x="209" y="93" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              ÷ M / × M
            </text>

            <line x1="418" y1="86" x2="482" y2="62" stroke="#1D4ED8" strokeWidth="1.8" markerStart="url(#moleArrow)" markerEnd="url(#moleArrow)" />
            <text x="448" y="61" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              × N<tspan dy="2" fontSize="6.5">A</tspan>
            </text>

            <line x1="418" y1="120" x2="482" y2="146" stroke="#1D4ED8" strokeWidth="1.8" markerStart="url(#moleArrow)" markerEnd="url(#moleArrow)" />
            <text x="448" y="152" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              × 22.4 L
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className="my-6 max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
      <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
        CURATORIAL PLATE · SCHEMATIC ILLUSTRATION
      </div>
      <div className="w-full max-w-full">{renderGraphic()}</div>
      <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400 break-words leading-relaxed">
        Fig. — Publication schematic accompanying {title} (2026–27 Rationalised NCERT Syllabus).
      </figcaption>
    </figure>
  );
};
