import React, { useState } from 'react';
import { MathTex } from '../MathTex';

interface BoardSaltSpec {
  id: string;
  shortTab: string;
  commonName: string;
  chemicalName: string;
  formulaDisplay: string;
  rawMaterial: string;
  prepLatex: string;
  conditionNote: string;
  uses: [string, string];
}

const FIVE_BOARD_SALTS: BoardSaltSpec[] = [
  {
    id: 'naoh',
    shortTab: 'Sodium Hydroxide',
    commonName: 'Caustic Soda (Chlor-Alkali)',
    chemicalName: 'Sodium hydroxide',
    formulaDisplay: 'NaOH',
    rawMaterial: 'Aqueous Brine (NaCl + H₂O) via Electrolysis',
    prepLatex: '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)',
    conditionNote: 'Cl₂ evolves at Anode (+), H₂ evolves at Cathode (−), and NaOH forms near the cathode.',
    uses: [
      'De-greasing metals and manufacturing soaps, detergents, paper, and artificial fibres.',
      'By-products Cl₂ (water treatment, PVC, CFCs) and H₂ (fuels, ammonia for fertilisers) power allied industries.',
    ],
  },
  {
    id: 'bleaching',
    shortTab: 'Bleaching Powder',
    commonName: 'Bleaching Powder',
    chemicalName: 'Calcium oxychloride',
    formulaDisplay: 'CaOCl₂',
    rawMaterial: 'Dry slaked lime Ca(OH)₂ + Chlorine gas from Chlor-Alkali',
    prepLatex: '\\text{Ca(OH)}_2(s) + \\text{Cl}_2(g) \\longrightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}(l)',
    conditionNote: 'Yellowish-white powder with a strong odour of chlorine; must be kept sealed from CO₂/moisture.',
    uses: [
      'Bleaching cotton and linen in the textile industry, wood pulp in paper mills, and washed clothes in laundries.',
      'Disinfecting drinking water to make it free of germs and acting as an oxidising agent in chemical industries.',
    ],
  },
  {
    id: 'baking',
    shortTab: 'Baking Soda',
    commonName: 'Baking Soda',
    chemicalName: 'Sodium hydrogencarbonate',
    formulaDisplay: 'NaHCO₃',
    rawMaterial: 'Cold concentrated brine + NH₃ + CO₂ (Solvay step)',
    prepLatex: '\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\longrightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3',
    conditionNote: 'Mild non-corrosive basic salt; releases CO₂ upon heating or reacting with mild edible tartaric acid.',
    uses: [
      'Making baking powder (NaHCO₃ + tartaric acid) so CO₂ bubbles make cakes and bread soft and spongy.',
      'Ingredient in antacids to neutralise excess stomach acid and in soda-acid fire extinguishers.',
    ],
  },
  {
    id: 'washing',
    shortTab: 'Washing Soda',
    commonName: 'Washing Soda',
    chemicalName: 'Sodium carbonate decahydrate',
    formulaDisplay: 'Na₂CO₃·10H₂O',
    rawMaterial: 'Thermal decomposition of Baking Soda followed by recrystallisation',
    prepLatex: '\\text{Na}_2\\text{CO}_3(s) + 10\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}(s)',
    conditionNote: 'Contains 10 molecules of water of crystallisation; basic crystalline salt.',
    uses: [
      'Removing permanent hardness of water and serving as a domestic cleaning agent.',
      'Manufacturing glass, soap, paper, and sodium compounds such as borax.',
    ],
  },
  {
    id: 'pop',
    shortTab: 'Plaster of Paris',
    commonName: 'Plaster of Paris (POP)',
    chemicalName: 'Calcium sulphate hemihydrate',
    formulaDisplay: 'CaSO₄·½H₂O',
    rawMaterial: 'Controlled heating of Gypsum (CaSO₄·2H₂O) at exactly 373 K',
    prepLatex: '\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s) \\xrightarrow{373\\;\\text{K}} \\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O}(s) + 1\\frac{1}{2}\\text{H}_2\\text{O}(g)',
    conditionNote: 'Two formula units of CaSO₄ share one water molecule; store moisture-proof or it sets back to hard Gypsum.',
    uses: [
      'Used by doctors as orthopaedic plaster casts to support fractured bones in the right position.',
      'Making toys, decorative materials, statues, and smooth ceiling/wall surfaces.',
    ],
  },
];

export const FiveSaltsAtlasCard: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(FIVE_BOARD_SALTS[0].id);
  const salt = FIVE_BOARD_SALTS.find((s) => s.id === activeId) || FIVE_BOARD_SALTS[0];

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
            CURATORIAL SALT DOSSIER · 5 CBSE BOARD CHEMICALS FROM BRINE
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            The Five Board Salts Atlas
          </h4>
        </div>
        <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
          Formula: {salt.formulaDisplay}
        </span>
      </div>

      {/* 5 Salt Selector Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {FIVE_BOARD_SALTS.map((item, idx) => {
          const isActive = item.id === salt.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`px-3 py-2 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                  : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              0{idx + 1}. {item.shortTab}
            </button>
          );
        })}
      </div>

      {/* Active Salt Placard */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500">
              Chemical Name: {salt.chemicalName}
            </div>
            <h5 className="mt-0.5 text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              {salt.commonName} ({salt.formulaDisplay})
            </h5>
          </div>
          <span className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
            {salt.rawMaterial}
          </span>
        </div>

        <div className="p-3.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-1.5">
            Board Preparation Equation
          </div>
          <MathTex tex={salt.prepLatex} block />
        </div>

        <p className="text-xs font-mono text-[#C2410C] dark:text-amber-400">
          Condition &amp; Observation: {salt.conditionNote}
        </p>

        <div className="pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500 mb-2">
            Two High-Yield Board Uses
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
            {salt.uses.map((use, uIdx) => (
              <li key={uIdx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="font-mono text-xs text-[#047857] dark:text-emerald-400 font-semibold mt-0.5">
                  0{uIdx + 1}
                </span>
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
