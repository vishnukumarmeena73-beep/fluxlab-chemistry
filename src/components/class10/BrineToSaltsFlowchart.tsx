import React, { useState } from 'react';
import { GitBranch, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from '../class9/ExamKeywordText';

interface SaltPathwayNode {
  id: string;
  shortTitle: string;
  formulaUnicode: string;
  chemicalName: string;
  commonName: string;
  pathwayStep: string;
  equationLatex: string;
  secondaryLatex?: string;
  conditions: string;
  uses: string[];
  examNote: string;
}

const SALT_NODES: SaltPathwayNode[] = [
  {
    id: 'naoh',
    shortTitle: 'Sodium Hydroxide',
    formulaUnicode: 'NaOH',
    chemicalName: 'Sodium hydroxide (Caustic Soda)',
    commonName: 'Chlor-Alkali Product',
    pathwayStep: 'Brine (aq. NaCl) + Electricity → Chlor-Alkali Process',
    equationLatex:
      '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)',
    conditions:
      'Anode (+): $\\text{Cl}_2(g)$  •  Cathode (−): $\\text{H}_2(g)$  •  Near Cathode: $\\text{NaOH}(aq)$',
    uses: [
      'Degreasing metals and manufacturing soaps & detergents',
      'Paper making and artificial fibres (rayon)',
      'By-product $\\text{Cl}_2$ is piped directly to make Bleaching Powder & PVC',
    ],
    examNote:
      'Named “Chlor-Alkali” because “chlor” stands for chlorine ($\\text{Cl}_2$) and “alkali” stands for sodium hydroxide ($\\text{NaOH}$).',
  },
  {
    id: 'bleaching-powder',
    shortTitle: 'Bleaching Powder',
    formulaUnicode: 'CaOCl₂',
    chemicalName: 'Calcium oxychloride',
    commonName: 'Bleaching Powder',
    pathwayStep: 'Cl₂ (from Chlor-Alkali Anode) + Dry Slaked Lime Ca(OH)₂',
    equationLatex:
      '\\text{Ca(OH)}_2(s)\\text{ [dry slaked lime]} + \\text{Cl}_2(g) \\longrightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}(l)',
    conditions: 'Chlorine gas produced at the anode is passed over DRY slaked lime at ~313 K.',
    uses: [
      'Bleaching cotton and linen in the textile industry, wood pulp in paper factories, and washed clothes in laundry',
      'Oxidising agent in many chemical industries',
      'Disinfecting drinking water to make it free of germs',
    ],
    examNote:
      'CBSE Board marks are deducted if you write $\\text{CaCl}_2$ instead of $\\text{CaOCl}_2$ or forget the word “dry” slaked lime.',
  },
  {
    id: 'baking-soda',
    shortTitle: 'Baking Soda',
    formulaUnicode: 'NaHCO₃',
    chemicalName: 'Sodium hydrogencarbonate',
    commonName: 'Baking Soda',
    pathwayStep: 'Cold Brine (NaCl + H₂O) + NH₃ + CO₂ (Solvay Pathway)',
    equationLatex:
      '\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\longrightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3(s)\\downarrow',
    secondaryLatex:
      '2\\text{NaHCO}_3(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
    conditions: 'Mild non-corrosive basic salt (pH ≈ 8.3). Releases $\\text{CO}_2$ on gentle heating.',
    uses: [
      'Making baking powder ($\\text{NaHCO}_3$ + mild edible acid like tartaric acid) so cakes rise soft and spongy',
      'Ingredient in antacids to neutralise excess stomach acid ($\\text{HCl}$)',
      'Used in soda-acid fire extinguishers to generate smothering $\\text{CO}_2$ foam',
    ],
    examNote:
      'Baking Soda is pure $\\text{NaHCO}_3$; Baking Powder = Baking Soda + Tartaric Acid (which neutralises bitter $\\text{Na}_2\\text{CO}_3$).',
  },
  {
    id: 'washing-soda',
    shortTitle: 'Washing Soda',
    formulaUnicode: 'Na₂CO₃·10H₂O',
    chemicalName: 'Sodium carbonate decahydrate',
    commonName: 'Washing Soda',
    pathwayStep: 'Heat Baking Soda → Na₂CO₃ (Soda Ash) → Recrystallise with 10 H₂O',
    equationLatex:
      '\\text{Na}_2\\text{CO}_3(s) + 10\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}(s)',
    conditions:
      'Basic salt formed in two steps: thermal decomposition of $\\text{NaHCO}_3$ followed by recrystallisation in water.',
    uses: [
      'Glass, soap, and paper industries',
      'Manufacture of sodium compounds such as borax',
      'Removing permanent hardness of water and domestic cleaning agent',
    ],
    examNote:
      'The “$\\cdot 10\\text{H}_2\\text{O}$” is water of crystallisation — it does NOT make the salt wet; it gives the crystal its crystalline shape.',
  },
  {
    id: 'plaster-of-paris',
    shortTitle: 'Plaster of Paris',
    formulaUnicode: 'CaSO₄·½H₂O',
    chemicalName: 'Calcium sulphate hemihydrate',
    commonName: 'Plaster of Paris (POP)',
    pathwayStep: 'Companion Hydrated Salt · Controlled Heating of Gypsum at 373 K',
    equationLatex:
      '\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s)\\text{ [Gypsum]} \\xrightarrow{373\\text{ K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}(s) + 1\\tfrac{1}{2}\\text{H}_2\\text{O}(g)',
    secondaryLatex:
      '\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}(s) + 1\\tfrac{1}{2}\\text{H}_2\\text{O}(l) \\longrightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s)\\text{ [Hard Gypsum]}',
    conditions: 'Must be heated strictly at $373\\text{ K}$ ($100^\\circ\\text{C}$) and stored in moisture-proof containers.',
    uses: [
      'Supporting fractured bones in the right position (orthopaedic casts)',
      'Making toys, decorative statues, and fire-proof materials',
      'Making walls and ceilings smooth before painting',
    ],
    examNote:
      'Why half a water molecule? Two formula units of $\\text{CaSO}_4$ share one molecule of water ($2\\text{CaSO}_4\\cdot\\text{H}_2\\text{O}$). Above 373 K, it forms dead-burnt plaster (anhydrous $\\text{CaSO}_4$).',
  },
];

export const BrineToSaltsFlowchart: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('naoh');
  const active = SALT_NODES.find((n) => n.id === selectedId) || SALT_NODES[0];

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
          <GitBranch className="w-3.5 h-3.5" />
          <span>SIGNATURE INTERACTIVE PATHWAY · BRINE TO 5 CBSE SALTS</span>
        </div>
        <h4 className="mt-1 text-lg sm:text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          Industrial Family Tree of Common Salts
        </h4>
        <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
          Click any salt node below to trace its preparation pathway from Brine (<MathTex tex="\text{NaCl}" />) or Gypsum, inspect balanced Board equations, and revise exam uses.
        </p>
      </div>

      {/* Interactive Museum Flowchart */}
      <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
        {/* Root Node: Brine */}
        <div className="flex flex-col items-center">
          <div className="px-5 py-2.5 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold tracking-wide text-center shadow-xs">
            RAW MATERIAL HUB · BRINE (Aqueous NaCl) &amp; GYPSUM
          </div>
          <div className="w-px h-5 bg-stone-300 dark:bg-stone-600" />
          <div className="w-full max-w-3xl h-px bg-stone-300 dark:bg-stone-600 hidden sm:block" />
        </div>

        {/* 5 Clickable Branch Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {SALT_NODES.map((node, idx) => {
            const isActive = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isActive}
                className={`p-3.5 text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316] dark:border-[#60A5FA] shadow-sm'
                    : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#1D4ED8]/60 dark:hover:border-[#60A5FA]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider ${
                      isActive ? 'opacity-90' : 'text-stone-400'
                    }`}
                  >
                    SALT 0{idx + 1}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm ${
                      isActive
                        ? 'bg-white/20 dark:bg-black/15'
                        : 'bg-[#F4F1EA] dark:bg-[#23262E] text-[#1D4ED8] dark:text-[#60A5FA]'
                    }`}
                  >
                    {node.formulaUnicode}
                  </span>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-display font-semibold leading-snug">
                    {node.shortTitle}
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] font-mono leading-tight ${
                      isActive ? 'opacity-85' : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {node.commonName}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Salt Detailed Placard */}
      <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              {active.pathwayStep}
            </div>
            <h5 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              {active.chemicalName} ({active.formulaUnicode})
            </h5>
          </div>
          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Common Name: {active.commonName}
          </span>
        </div>

        {/* Equations */}
        <div className="space-y-2.5">
          <div className="p-3 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
            <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
              PREPARATION EQUATION
            </div>
            <MathTex tex={active.equationLatex} block />
          </div>

          {active.secondaryLatex && (
            <div className="p-3 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 mb-1">
                {active.id === 'plaster-of-paris'
                  ? 'SETTING INTO HARD GYPSUM (WITH MOISTURE)'
                  : 'ACTION OF HEAT (THERMAL DECOMPOSITION)'}
              </div>
              <MathTex tex={active.secondaryLatex} block />
            </div>
          )}
        </div>

        {/* Conditions + Uses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CBSE BOARD USES (WRITE ANY 2)
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {active.uses.map((u, uIdx) => (
                <li key={uIdx} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <ExamKeywordText text={u} active={false} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold mb-1">
                CONDITIONS &amp; KEY FACTS
              </span>
              <ExamKeywordText text={active.conditions} active={false} />
            </div>

            <div className="p-3.5 bg-[#FDF5F0] dark:bg-[#231915] border border-[#E8C5B5] dark:border-[#5C3322] text-xs text-stone-700 dark:text-stone-300">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold mb-1">
                <AlertTriangle className="w-3 h-3" />
                <span>EXAMINER NOTE</span>
              </span>
              <p className="leading-relaxed">
                <ExamKeywordText text={active.examNote} active={false} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
