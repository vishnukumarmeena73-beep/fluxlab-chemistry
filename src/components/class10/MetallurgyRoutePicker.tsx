import React, { useState } from 'react';
import { Flame, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from '../class9/ExamKeywordText';

interface ExtractionStep {
  stage: string;
  label: string;
  detail: string;
  latex: string;
}

interface MetallurgyRoute {
  id: string;
  tierBadge: string;
  title: string;
  oreChip: string;
  metals: string;
  methodSummary: string;
  steps: ExtractionStep[];
  boardKeyFact: string;
  examTrap: string;
}

const METALLURGY_ROUTES: MetallurgyRoute[] = [
  {
    id: 'low-reactivity',
    tierBadge: 'TIER 1 · LOW REACTIVITY',
    title: 'Cinnabar (HgS) & Copper Glance (Cu₂S)',
    oreChip: 'HgS / Cu₂S',
    metals: 'Mercury (Hg), Copper (Cu)',
    methodSummary:
      'Oxides of low-reactivity metals are very unstable and reduce directly to pure metal simply by heating in air—no carbon reducing agent is needed.',
    steps: [
      {
        stage: 'Step 01 · Roasting in Air',
        label: 'Cinnabar (HgS) → Mercuric Oxide (HgO) + SO₂',
        detail: 'Heating sulphide ore strongly in air converts it into metal oxide with pungent $\\text{SO}_2$ gas.',
        latex: '2\\text{HgS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{HgO}(s) + 2\\text{SO}_2(g)',
      },
      {
        stage: 'Step 02 · Thermal Self-Reduction',
        label: 'Mercuric Oxide (HgO) → Liquid Mercury (Hg)',
        detail: 'Further heating decomposes $\\text{HgO}$ directly into silvery liquid mercury and oxygen gas.',
        latex: '2\\text{HgO}(s) \\xrightarrow{\\Delta} 2\\text{Hg}(l) + \\text{O}_2(g)',
      },
      {
        stage: 'Companion Example · Cu₂S Auto-Reduction',
        label: 'Copper(I) Sulphide → Blister Copper',
        detail: 'Copper found as $\\text{Cu}_2\\text{S}$ is similarly obtained purely by heating in air.',
        latex: '2\\text{Cu}_2\\text{S}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{Cu}_2\\text{O}(s) + 2\\text{SO}_2(g) \\quad ; \\quad 2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\xrightarrow{\\Delta} 6\\text{Cu}(s) + \\text{SO}_2(g)',
      },
    ],
    boardKeyFact:
      'Gold ($\\text{Au}$) and Platinum ($\\text{Pt}$) sit at the very bottom of the series and occur in the native (free) metallic state.',
    examTrap:
      'Students often wrongly add Carbon ($+\\text{ C}$) to $\\text{HgO}$. Remember: $\\text{HgO}$ decomposes by heat alone!',
  },
  {
    id: 'medium-reactivity',
    tierBadge: 'TIER 2 · MEDIUM REACTIVITY',
    title: 'Zinc Blende (ZnS) vs. Calamine (ZnCO₃)',
    oreChip: 'ZnS / ZnCO₃',
    metals: 'Zinc (Zn), Iron (Fe), Lead (Pb)',
    methodSummary:
      'It is far easier to reduce a metal oxide than its sulphide or carbonate. Therefore, sulphide ores undergo Roasting (excess air) and carbonate ores undergo Calcination (limited air) before carbon reduction.',
    steps: [
      {
        stage: 'Route A · Roasting (Sulphide Ore)',
        label: 'Heating ZnS in EXCESS Air → ZnO + SO₂',
        detail: 'Used strictly for sulphide ores; drives off sulphur as sulphur dioxide ($\\text{SO}_2$).',
        latex: '2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta\\text{ (excess air)}} 2\\text{ZnO}(s) + 2\\text{SO}_2(g)',
      },
      {
        stage: 'Route B · Calcination (Carbonate Ore)',
        label: 'Heating ZnCO₃ in LIMITED Air → ZnO + CO₂',
        detail: 'Used strictly for carbonate ores; drives off carbon dioxide ($\\text{CO}_2$).',
        latex: '\\text{ZnCO}_3(s) \\xrightarrow{\\Delta\\text{ (limited air)}} \\text{ZnO}(s) + \\text{CO}_2(g)',
      },
      {
        stage: 'Step 02 · Reduction with Carbon (Coke)',
        label: 'Zinc Oxide + Carbon → Zinc Metal + CO',
        detail: 'Heating the metal oxide with coke (carbon) strips oxygen to liberate molten/vapour zinc.',
        latex: '\\text{ZnO}(s) + \\text{C}(s) \\xrightarrow{\\Delta} \\text{Zn}(s) + \\text{CO}(g)',
      },
    ],
    boardKeyFact:
      'Memory anchor: C-alcination = C-arbonate (gives $\\text{CO}_2$); RoaSting = Sulphide (gives $\\text{SO}_2$).',
    examTrap:
      'CBSE always asks WHY ores are converted to oxides first: “Because it is easier to obtain a metal from its oxide than from its sulphide or carbonate.”',
  },
  {
    id: 'thermite',
    tierBadge: 'TIER 2B · DISPLACEMENT REDUCTION',
    title: 'Thermite Welding (Fe₂O₃ + Al)',
    oreChip: 'Fe₂O₃ + Al',
    metals: 'Molten Iron (Fe), Manganese (Mn)',
    methodSummary:
      'Highly reactive metals like Aluminium ($\\text{Al}$), Sodium, or Calcium can act as powerful reducing agents to displace lower-reactivity metals from their oxides in intensely exothermic reactions.',
    steps: [
      {
        stage: 'Signature Board Reaction · Thermite Process',
        label: 'Iron(III) Oxide + Aluminium Powder → Molten Iron',
        detail:
          'So much heat is evolved that the iron produced melts immediately ($\\text{Fe}(l)$), flowing into gaps to weld cracked railway tracks and heavy machine parts.',
        latex: '\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
      },
      {
        stage: 'Companion NCERT Displacement Reduction',
        label: 'Manganese Dioxide + Aluminium → Molten Manganese',
        detail: 'Used to extract manganese from pyrolusite ($\\text{MnO}_2$) using aluminium powder.',
        latex: '3\\text{MnO}_2(s) + 4\\text{Al}(s) \\longrightarrow 3\\text{Mn}(l) + 2\\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
      },
    ],
    boardKeyFact:
      'In the Thermite reaction, Aluminium ($\\text{Al}$) is the reducing agent (gets oxidised to $\\text{Al}_2\\text{O}_3$) and $\\text{Fe}_2\\text{O}_3$ is the oxidising agent (gets reduced to molten $\\text{Fe}$).',
    examTrap:
      'Always write the physical state $\\text{Fe}(l)$ (liquid/molten)—writing $\\text{Fe}(s)$ misses the exact reason Thermite welds railway rails!',
  },
  {
    id: 'high-reactivity',
    tierBadge: 'TIER 3 · HIGH REACTIVITY',
    title: 'Electrolytic Reduction (Molten NaCl / Al₂O₃)',
    oreChip: 'Molten NaCl',
    metals: 'K, Na, Ca, Mg, Al',
    methodSummary:
      'Top-of-series metals have a greater affinity for oxygen than carbon does, so carbon CANNOT reduce their oxides. They are extracted solely by electrolysis of their molten chlorides or oxides.',
    steps: [
      {
        stage: 'Cathode (−) · Metal Deposition (Reduction)',
        label: 'Sodium Ions Gain Electrons → Molten Sodium',
        detail: 'Positively charged $\\text{Na}^+$ cations migrate to the negative cathode and are reduced to pure sodium metal.',
        latex: '\\text{At Cathode (−): } \\quad \\text{Na}^+ + e^- \\longrightarrow \\text{Na}(l)',
      },
      {
        stage: 'Anode (+) · Gas Evolution (Oxidation)',
        label: 'Chloride Ions Lose Electrons → Chlorine Gas',
        detail: 'Negatively charged $\\text{Cl}^-$ anions migrate to the positive anode and liberate chlorine gas.',
        latex: '\\text{At Anode (+): } \\quad 2\\text{Cl}^- \\longrightarrow \\text{Cl}_2(g) + 2e^-',
      },
      {
        stage: 'Companion Example · Molten Al₂O₃',
        label: 'Electrolytic Reduction of Alumina → Aluminium',
        detail: 'Aluminium is similarly extracted by electrolytic reduction of molten aluminium oxide ($\\text{Al}_2\\text{O}_3$).',
        latex: '2\\text{Al}_2\\text{O}_3(\\text{molten}) \\xrightarrow{\\text{Electricity}} 4\\text{Al}(l) + 3\\text{O}_2(g)',
      },
    ],
    boardKeyFact:
      'Metal ALWAYS deposits at the Cathode ($-$), while non-metal gas ($\\text{Cl}_2$ or $\\text{O}_2$) is always liberated at the Anode ($+$).',
    examTrap:
      'Must use MOLTEN $\\text{NaCl}$, never aqueous $\\text{NaCl}$—aqueous brine electrolysis produces $\\text{H}_2$ gas and $\\text{NaOH}$ instead of metallic sodium!',
  },
];

export const MetallurgyRoutePicker: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('medium-reactivity');
  const active = METALLURGY_ROUTES.find((r) => r.id === selectedId) || METALLURGY_ROUTES[0];

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
          <Flame className="w-3.5 h-3.5" />
          <span>SIGNATURE INTERACTIVE PATHWAY · NCERT METALLURGY ROUTE PICKER</span>
        </div>
        <h4 className="mt-1 text-lg sm:text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          Ore-to-Pure-Metal Extraction Explorer
        </h4>
        <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
          Select an ore tier below to trace its exact CBSE Board extraction route—from enrichment and roasting/calcination to Thermite or electrolytic reduction.
        </p>
      </div>

      {/* 4 Selectable Ore Tier Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {METALLURGY_ROUTES.map((route) => {
          const isSelected = route.id === active.id;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => setSelectedId(route.id)}
              aria-pressed={isSelected}
              className={`p-3.5 text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF] shadow-sm'
                  : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#C2410C]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[9.5px] font-mono uppercase tracking-wider ${
                    isSelected ? 'opacity-85' : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {route.tierBadge}
                </span>
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm ${
                    isSelected
                      ? 'bg-white/20 dark:bg-black/15'
                      : 'bg-white dark:bg-[#1B1D22] text-[#C2410C] dark:text-amber-400 border border-[#E7E4DF] dark:border-[#2E323B]'
                  }`}
                >
                  {route.oreChip}
                </span>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-display font-semibold leading-snug">
                  {route.title}
                </div>
                <div
                  className={`mt-1 text-[10px] font-mono ${
                    isSelected ? 'opacity-80' : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  Metals: {route.metals}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Extraction Pipeline Panel */}
      <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              {active.tierBadge} · {active.metals}
            </div>
            <h5 className="mt-0.5 text-base sm:text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              {active.title}
            </h5>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span>Ore</span>
            <ArrowRight className="w-3 h-3" />
            <span>Extraction</span>
            <ArrowRight className="w-3 h-3" />
            <span>Pure Metal</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          <ExamKeywordText text={active.methodSummary} active={false} />
        </p>

        {/* Step-by-Step Balanced Equations */}
        <div className="space-y-3">
          {active.steps.map((st, idx) => (
            <div
              key={idx}
              className="p-4 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
                  {st.stage}
                </span>
                <span className="text-xs font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                  {st.label}
                </span>
              </div>
              <div className="p-2.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
                <MathTex tex={st.latex} block />
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                <ExamKeywordText text={st.detail} active={false} />
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Board Fact + Exam Trap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 bg-[#F5FAF7] dark:bg-[#111C18] border border-[#D4E8DD] dark:border-[#223B31] text-xs text-stone-700 dark:text-stone-200 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>BOARD SCORING KEY FACT</span>
            </div>
            <p className="leading-relaxed">
              <ExamKeywordText text={active.boardKeyFact} active={false} />
            </p>
          </div>

          <div className="p-3.5 bg-[#FDF5F0] dark:bg-[#231915] border border-[#E8C5B5] dark:border-[#5C3322] text-xs text-stone-700 dark:text-stone-200 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>COMMON BOARD TRAP</span>
            </div>
            <p className="leading-relaxed">
              <ExamKeywordText text={active.examTrap} active={false} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
