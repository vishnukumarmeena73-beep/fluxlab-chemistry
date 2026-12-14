import React, { useState } from 'react';
import { Search, Sparkles, Eye, RotateCcw } from 'lucide-react';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from '../class9/ExamKeywordText';

interface DetectiveClue {
  id: string;
  chipLabel: string;
  formulaBadge: string;
  swatchBg: string;
  swatchBorder: string;
  swatchDot: string;
  chapterTag: 'Ch 1' | 'Ch 2' | 'Ch 1 & 2';
  species: string;
  ncertRef: string;
  reactionLatex: string;
  confirmatoryTest: string;
  mysteryPrompt: string;
  mysterySolution: string;
  mysteryLatex: string;
}

const DETECTIVE_CLUES: DetectiveClue[] = [
  {
    id: 'pop-h2',
    chipLabel: 'Pop Sound',
    formulaBadge: 'H₂(g)',
    swatchBg: 'bg-sky-50 dark:bg-sky-950/30',
    swatchBorder: 'border-sky-300/80 dark:border-sky-700/60',
    swatchDot: 'bg-sky-500',
    chapterTag: 'Ch 2',
    species: 'Hydrogen Gas ($\\text{H}_2$)',
    ncertRef: 'NCERT Activity 2.3 & 2.4',
    reactionLatex: '\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\uparrow',
    confirmatoryTest:
      'Bubble the colourless, odourless gas through soap solution and bring a burning candle near a gas-filled bubble — it burns with a sharp pop sound.',
    mysteryPrompt:
      'A silvery metal granule X reacts with dilute $\\text{H}_2\\text{SO}_4$ AND also with warm aqueous $\\text{NaOH}$ to evolve the same colourless gas Y that burns with a pop sound. Identify X, Y, and the salt formed with $\\text{NaOH}$.',
    mysterySolution:
      'X = Zinc ($\\text{Zn}$), Y = Hydrogen gas ($\\text{H}_2$), and the salt formed with $\\text{NaOH}$ is Sodium zincate ($\\text{Na}_2\\text{ZnO}_2$).',
    mysteryLatex: '\\text{Zn}(s) + 2\\text{NaOH}(aq) \\xrightarrow{\\Delta} \\text{Na}_2\\text{ZnO}_2(aq) + \\text{H}_2(g)\\uparrow',
  },
  {
    id: 'milky-co2',
    chipLabel: 'Milky Limewater',
    formulaBadge: 'CO₂(g)',
    swatchBg: 'bg-stone-100 dark:bg-stone-800/60',
    swatchBorder: 'border-stone-300 dark:border-stone-600',
    swatchDot: 'bg-stone-400',
    chapterTag: 'Ch 2',
    species: 'Carbon Dioxide Gas ($\\text{CO}_2$)',
    ncertRef: 'NCERT Activity 2.5',
    reactionLatex:
      '\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\longrightarrow \\text{CaCO}_3(s)\\downarrow\\text{ (white ppt)} + \\text{H}_2\\text{O}(l)',
    confirmatoryTest:
      'Pass the brisk effervescence gas through freshly prepared limewater ($\\text{Ca(OH)}_2$): it turns milky due to insoluble white $\\text{CaCO}_3$. On passing excess $\\text{CO}_2$, milkiness disappears due to soluble $\\text{Ca(HCO}_3)_2$.',
    mysteryPrompt:
      'A white kitchen salt X reacts with dilute $\\text{HCl}$ with brisk effervescence to release gas Y. Gas Y turns limewater milky (forming Z), and on passing excess Y the solution becomes colourless again (forming W). Identify Y, Z, and W.',
    mysterySolution:
      'Y = $\\text{CO}_2(g)$, Z = insoluble white Calcium carbonate ($\\text{CaCO}_3$), and W = water-soluble Calcium hydrogencarbonate ($\\text{Ca(HCO}_3)_2$).',
    mysteryLatex:
      '\\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\text{ (excess)} \\longrightarrow \\text{Ca(HCO}_3)_2(aq)\\text{ (colourless, soluble)}',
  },
  {
    id: 'blue-green-cucl2',
    chipLabel: 'Blue-Green Solution',
    formulaBadge: 'CuCl₂(aq)',
    swatchBg: 'bg-teal-50 dark:bg-teal-950/30',
    swatchBorder: 'border-teal-300/80 dark:border-teal-700/60',
    swatchDot: 'bg-teal-600',
    chapterTag: 'Ch 2',
    species: 'Copper(II) Chloride ($\\text{CuCl}_2$)',
    ncertRef: 'NCERT Activity 2.7',
    reactionLatex:
      '\\text{CuO}(s)\\text{ [black]} + 2\\text{HCl}(aq) \\longrightarrow \\text{CuCl}_2(aq)\\text{ [blue-green]} + \\text{H}_2\\text{O}(l)',
    confirmatoryTest:
      'Add dilute $\\text{HCl}$ slowly while stirring to a small amount of black copper(II) oxide powder: the black solid dissolves and the solution turns blue-green, confirming metallic oxides are basic.',
    mysteryPrompt:
      'A black metallic oxide X dissolves in dilute $\\text{HCl}$ to form a blue-green aqueous solution Y and water. Identify X and Y, and state the chemical nature of oxide X.',
    mysterySolution:
      'X = Copper(II) oxide ($\\text{CuO}$, black), Y = Copper(II) chloride ($\\text{CuCl}_2$, blue-green). Because it reacts with an acid to yield salt and water, $\\text{CuO}$ is a basic metallic oxide.',
    mysteryLatex: '\\text{CuO}(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{CuCl}_2(aq) + \\text{H}_2\\text{O}(l)',
  },
  {
    id: 'phenolphthalein-pink',
    chipLabel: 'Phenolphthalein Pink',
    formulaBadge: 'Base / OH⁻',
    swatchBg: 'bg-pink-50 dark:bg-pink-950/30',
    swatchBorder: 'border-pink-300/80 dark:border-pink-700/60',
    swatchDot: 'bg-pink-500',
    chapterTag: 'Ch 2',
    species: 'Alkaline Solution ($\\text{OH}^-$ ions)',
    ncertRef: 'NCERT Activity 2.6',
    reactionLatex:
      '\\text{NaOH}(aq)\\text{ [pink with indicator]} + \\text{HCl}(aq) \\longrightarrow \\text{NaCl}(aq)\\text{ [colourless]} + \\text{H}_2\\text{O}(l)',
    confirmatoryTest:
      'Phenolphthalein is colourless in acidic and neutral media but turns vivid pink in basic solutions. Adding drop-by-drop acid discharges the pink colour at the exact neutralisation point.',
    mysteryPrompt:
      '2 mL of solution X turns pink on adding 2 drops of phenolphthalein. Adding solution Y drop by drop makes the pink colour disappear; adding a drop of X restores the pink colour. Identify the nature of X and Y and name the reaction.',
    mysterySolution:
      'X is a base (e.g., $\\text{NaOH}$), Y is an acid (e.g., $\\text{HCl}$), and the reaction is a Neutralisation reaction forming salt and water.',
    mysteryLatex: '\\text{H}^+(aq) + \\text{OH}^-(aq) \\longrightarrow \\text{H}_2\\text{O}(l)',
  },
  {
    id: 'cuso4-hydrate',
    chipLabel: 'White ↔ Blue Crystals',
    formulaBadge: 'CuSO₄·5H₂O',
    swatchBg: 'bg-blue-50 dark:bg-blue-950/30',
    swatchBorder: 'border-blue-300/80 dark:border-blue-700/60',
    swatchDot: 'bg-blue-600',
    chapterTag: 'Ch 2',
    species: 'Hydrated vs. Anhydrous Copper Sulphate',
    ncertRef: 'NCERT Activity 2.15',
    reactionLatex:
      '\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}(s)\\text{ [blue]} \\xrightleftharpoons[+5\\text{H}_2\\text{O}]{\\Delta} \\text{CuSO}_4(s)\\text{ [white]} + 5\\text{H}_2\\text{O}(g)',
    confirmatoryTest:
      'On dry heating blue crystals in a boiling tube, water droplets appear on the upper cooler walls and the salt turns white. Adding 2–3 drops of water immediately restores the blue colour.',
    mysteryPrompt:
      'A blue crystalline salt X loses its colour and turns into a white powder Y on strong heating, with colourless droplets condensing near the mouth of the tube. Adding water to Y regenerates X. Identify X and Y and name the fixed water molecules.',
    mysterySolution:
      'X = Hydrated copper(II) sulphate ($\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$), Y = Anhydrous copper(II) sulphate ($\\text{CuSO}_4$). The 5 fixed water molecules per formula unit are called Water of Crystallisation.',
    mysteryLatex: '\\text{CuSO}_4(s) + 5\\text{H}_2\\text{O}(l) \\longrightarrow \\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}(s)',
  },
  {
    id: 'brown-no2',
    chipLabel: 'Brown Fumes',
    formulaBadge: 'NO₂(g)',
    swatchBg: 'bg-amber-50 dark:bg-amber-950/30',
    swatchBorder: 'border-amber-400/80 dark:border-amber-700/60',
    swatchDot: 'bg-amber-700',
    chapterTag: 'Ch 1',
    species: 'Nitrogen Dioxide Gas ($\\text{NO}_2$)',
    ncertRef: 'NCERT Activity 1.6',
    reactionLatex:
      '2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s)\\text{ [yellow]} + 4\\text{NO}_2(g)\\text{ [brown fumes]} + \\text{O}_2(g)',
    confirmatoryTest:
      'Thermal decomposition of white lead(II) nitrate emits pungent reddish-brown fumes of acidic $\\text{NO}_2$ gas (turns moist blue litmus red) and leaves behind a yellow solid residue of $\\text{PbO}$.',
    mysteryPrompt:
      'A white salt X on heating crackles and produces pungent brown fumes of gas Y along with a yellow residue Z. Identify X, Y, and Z, and state the reaction type.',
    mysterySolution:
      'X = Lead(II) nitrate ($\\text{Pb(NO}_3)_2$), Y = Nitrogen dioxide ($\\text{NO}_2$), Z = Lead(II) oxide ($\\text{PbO}$). Reaction type: Thermal decomposition.',
    mysteryLatex: '2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)',
  },
  {
    id: 'yellow-pbi2',
    chipLabel: 'Yellow Ppt',
    formulaBadge: 'PbI₂(s)',
    swatchBg: 'bg-yellow-50 dark:bg-yellow-950/30',
    swatchBorder: 'border-yellow-400/80 dark:border-yellow-700/60',
    swatchDot: 'bg-yellow-500',
    chapterTag: 'Ch 1',
    species: 'Lead(II) Iodide ($\\text{PbI}_2$)',
    ncertRef: 'NCERT Activity 1.2',
    reactionLatex:
      '\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\longrightarrow \\text{PbI}_2(s)\\downarrow\\text{ [bright yellow]} + 2\\text{KNO}_3(aq)',
    confirmatoryTest:
      'Mixing two colourless aqueous solutions of lead(II) nitrate and potassium iodide immediately produces an insoluble bright yellow precipitate via double displacement (ion exchange).',
    mysteryPrompt:
      'Mixing colourless aqueous solutions of X and potassium iodide instantaneously throws down a bright yellow precipitate Y. Identify X and Y and name the reaction type.',
    mysterySolution:
      'X = Lead(II) nitrate ($\\text{Pb(NO}_3)_2$), Y = Lead(II) iodide ($\\text{PbI}_2$). Reaction type: Double displacement / Precipitation reaction.',
    mysteryLatex: '\\text{Pb}^{2+}(aq) + 2\\text{I}^-(aq) \\longrightarrow \\text{PbI}_2(s)\\downarrow',
  },
  {
    id: 'white-baso4',
    chipLabel: 'White Ppt',
    formulaBadge: 'BaSO₄(s)',
    swatchBg: 'bg-slate-50 dark:bg-slate-900/50',
    swatchBorder: 'border-slate-300 dark:border-slate-600',
    swatchDot: 'bg-slate-400',
    chapterTag: 'Ch 1',
    species: 'Barium Sulphate ($\\text{BaSO}_4$)',
    ncertRef: 'NCERT Activity 1.10',
    reactionLatex:
      '\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\longrightarrow \\text{BaSO}_4(s)\\downarrow\\text{ [white ppt]} + 2\\text{NaCl}(aq)',
    confirmatoryTest:
      'Combining clear aqueous sodium sulphate and barium chloride forms a curdy, water-insoluble white precipitate of $\\text{BaSO}_4$ due to mutual exchange of $\\text{Ba}^{2+}$ and $\\text{SO}_4^{2-}$ ions.',
    mysteryPrompt:
      'When aqueous sodium sulphate is poured into aqueous solution X, a dense insoluble white precipitate Y settles immediately. Identify X and Y.',
    mysterySolution:
      'X = Barium chloride ($\\text{BaCl}_2$), Y = Barium sulphate ($\\text{BaSO}_4$, white precipitate).',
    mysteryLatex: '\\text{Ba}^{2+}(aq) + \\text{SO}_4^{2-}(aq) \\longrightarrow \\text{BaSO}_4(s)\\downarrow',
  },
];

interface ObservationDetectiveWidgetProps {
  defaultChapter?: 'all' | 'Ch 1' | 'Ch 2';
}

export const ObservationDetectiveWidget: React.FC<ObservationDetectiveWidgetProps> = ({
  defaultChapter = 'all',
}) => {
  const [filter, setFilter] = useState<'all' | 'Ch 1' | 'Ch 2'>(defaultChapter);
  const visibleClues =
    filter === 'all'
      ? DETECTIVE_CLUES
      : DETECTIVE_CLUES.filter((c) => c.chapterTag === filter || c.chapterTag === 'Ch 1 & 2');

  const [selectedId, setSelectedId] = useState<string>(visibleClues[0]?.id || DETECTIVE_CLUES[0].id);
  const [mysteryFlipped, setMysteryFlipped] = useState<boolean>(false);

  const activeClue = visibleClues.find((c) => c.id === selectedId) || visibleClues[0];

  const handleFilterChange = (next: 'all' | 'Ch 1' | 'Ch 2') => {
    setFilter(next);
    const pool =
      next === 'all'
        ? DETECTIVE_CLUES
        : DETECTIVE_CLUES.filter((c) => c.chapterTag === next || c.chapterTag === 'Ch 1 & 2');
    if (!pool.some((c) => c.id === selectedId) && pool[0]) {
      setSelectedId(pool[0].id);
    }
    setMysteryFlipped(false);
  };

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
            <Search className="w-3.5 h-3.5" />
            <span>INTERACTIVE BOARD DIAGNOSTIC · CLASS X OBSERVATION DETECTIVE</span>
          </div>
          <h4 className="mt-1 text-lg sm:text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Colour, Gas &amp; Precipitate Detective
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Select any CBSE lab observation clue below to inspect the exact NCERT reaction, confirmatory test, and test yourself on a Board “Identify X &amp; Y” mystery card.
          </p>
        </div>

        {/* Scope Filter Pills */}
        <div className="flex items-center gap-1.5">
          {(['all', 'Ch 2', 'Ch 1'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleFilterChange(tab)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                filter === tab
                  ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              {tab === 'all' ? 'All Clues (8)' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Filterable Visual Clue Chips */}
      <div className="flex flex-wrap gap-2">
        {visibleClues.map((clue) => {
          const isSelected = clue.id === activeClue.id;
          return (
            <button
              key={clue.id}
              type="button"
              onClick={() => {
                setSelectedId(clue.id);
                setMysteryFlipped(false);
              }}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF] shadow-xs'
                  : `${clue.swatchBg} ${clue.swatchBorder} text-[#1A1918] dark:text-stone-200 hover:opacity-90`
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${clue.swatchDot}`} />
              <span>{clue.chipLabel}</span>
              <span
                className={`text-[10px] font-mono ${
                  isSelected ? 'opacity-80' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {clue.formulaBadge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Clue Dossier + Interactive Mystery Flip Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: NCERT Reaction & Confirmatory Test */}
        <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              {activeClue.ncertRef} · {activeClue.chapterTag}
            </div>
            <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
              Signature Observation
            </span>
          </div>

          <h5 className="text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            <ExamKeywordText text={activeClue.species} active={false} />
          </h5>

          <div className="p-3 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
            <MathTex tex={activeClue.reactionLatex} block />
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CONFIRMATORY LAB TEST
            </div>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              <ExamKeywordText text={activeClue.confirmatoryTest} active={false} />
            </p>
          </div>
        </div>

        {/* Right: Interactive "Identify X & Y" Board Mystery Flip Card */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#F5FAF7] dark:bg-[#111C18] border border-[#D4E8DD] dark:border-[#223B31] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 p-4 sm:p-5 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>BOARD MYSTERY · IDENTIFY X &amp; Y</span>
              </span>
            </div>

            {!mysteryFlipped ? (
              <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                <ExamKeywordText text={activeClue.mysteryPrompt} active={false} />
              </p>
            ) : (
              <div className="space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
                  MARKING-SCHEME SOLUTION
                </div>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                  <ExamKeywordText text={activeClue.mysterySolution} active={false} />
                </p>
                <div className="p-2.5 bg-white dark:bg-[#1B1D22] border border-[#D4E8DD] dark:border-[#223B31] overflow-x-auto">
                  <MathTex tex={activeClue.mysteryLatex} block />
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMysteryFlipped((f) => !f)}
            className="w-full py-2.5 px-3.5 rounded-full text-xs font-mono font-semibold inline-flex items-center justify-center gap-2 border border-[#047857]/50 dark:border-emerald-500/50 bg-white dark:bg-[#1B1D22] text-[#047857] dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer"
          >
            {mysteryFlipped ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to Mystery Prompt</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Flip Card to Reveal X &amp; Y</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
