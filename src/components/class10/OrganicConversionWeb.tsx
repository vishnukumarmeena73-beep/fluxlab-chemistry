import React, { useState } from 'react';
import { GitBranch, FlaskConical, AlertTriangle } from 'lucide-react';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from '../class9/ExamKeywordText';

type ConversionId =
  | 'dehydration'
  | 'hydrogenation'
  | 'oxidation'
  | 'esterification'
  | 'saponification';

interface ConversionPathway {
  id: ConversionId;
  shortLabel: string;
  reactionType: string;
  fromNode: string;
  toNode: string;
  reagentBadge: string;
  equationLatex: string;
  reagentRole: string;
  observation: string;
  boardTrap: string;
  accentHex: string;
}

const CONVERSION_PATHWAYS: ConversionPathway[] = [
  {
    id: 'dehydration',
    shortLabel: 'Ethanol → Ethene',
    reactionType: 'Dehydration Reaction',
    fromNode: 'ethanol',
    toNode: 'ethene',
    reagentBadge: 'Hot conc. H₂SO₄ at 443 K',
    equationLatex:
      '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Hot conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2(g) + \\text{H}_2\\text{O}(l)',
    reagentRole: 'Excess concentrated $\\text{H}_2\\text{SO}_4$ acts as a strong dehydrating agent, removing one molecule of water from ethanol.',
    observation: 'Produces unsaturated ethene gas ($\\text{C}_2\\text{H}_4$), which rapidly decolourises reddish-brown bromine water.',
    boardTrap: 'Always write BOTH "Hot conc. H₂SO₄" AND "443 K" on the arrow—missing the temperature or "conc." costs 0.5 marks in CBSE evaluation!',
    accentHex: '#C2410C',
  },
  {
    id: 'hydrogenation',
    shortLabel: 'Ethene → Ethane',
    reactionType: 'Catalytic Hydrogenation (Addition)',
    fromNode: 'ethene',
    toNode: 'ethane',
    reagentBadge: 'H₂, Ni / Pd Catalyst',
    equationLatex:
      '\\text{CH}_2\\text{=CH}_2(g) + \\text{H}_2(g) \\xrightarrow{\\text{Ni or Pd catalyst}} \\text{CH}_3\\text{—CH}_3(g)',
    reagentRole: 'Nickel ($\\text{Ni}$) or Palladium ($\\text{Pd}$) serves as a catalyst that speeds up hydrogen addition across the double bond without being consumed.',
    observation: 'Converts an unsaturated hydrocarbon (double bond) into a saturated alkane (all single bonds); industrially turns liquid vegetable oils into solid vanaspati ghee.',
    boardTrap: 'Only UNSATURATED hydrocarbons ($\\text{C=C}$ or $\\text{C}\\equiv\\text{C}$) undergo addition reactions; saturated alkanes undergo substitution instead.',
    accentHex: '#1D4ED8',
  },
  {
    id: 'oxidation',
    shortLabel: 'Ethanol → Ethanoic Acid',
    reactionType: 'Oxidation Reaction',
    fromNode: 'ethanol',
    toNode: 'ethanoic',
    reagentBadge: 'Alk. KMnO₄ + Δ / Acidified K₂Cr₂O₇',
    equationLatex:
      '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Alk. KMnO}_4 + \\Delta\\ \\text{or Acidified K}_2\\text{Cr}_2\\text{O}_7} \\text{CH}_3\\text{COOH}',
    reagentRole: 'Alkaline $\\text{KMnO}_4$ or acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ acts as a strong oxidising agent supplying nascent oxygen to ethanol.',
    observation: 'Purple colour of alkaline $\\text{KMnO}_4$ disappears drop-by-drop until all ethanol oxidises to sour-smelling ethanoic acid (which turns blue litmus red).',
    boardTrap: 'Do NOT confuse Oxidation (uses Alk. $\\text{KMnO}_4$, adds O & removes H) with Dehydration (uses Hot conc. $\\text{H}_2\\text{SO}_4$ at 443 K, removes $\\text{H}_2\\text{O}$).',
    accentHex: '#047857',
  },
  {
    id: 'esterification',
    shortLabel: 'Acid + Alcohol → Ester',
    reactionType: 'Esterification Reaction',
    fromNode: 'ethanoic',
    toNode: 'ester',
    reagentBadge: 'Ethanol + Conc. H₂SO₄ + Δ',
    equationLatex:
      '\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ \\Delta} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
    reagentRole: 'Concentrated $\\text{H}_2\\text{SO}_4$ acts as both catalyst and dehydrating agent, removing $\\text{H}_2\\text{O}$ to drive ethyl ethanoate ester formation.',
    observation: 'Pouring the warmed mixture into a beaker of water reveals a distinctive sweet, fruity smell (used in perfumes and flavouring agents).',
    boardTrap: 'Always write the ester’s exact IUPAC name: Ethyl ethanoate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$), formed from ethanoic acid + ethanol.',
    accentHex: '#7C3AED',
  },
  {
    id: 'saponification',
    shortLabel: 'Ester → Alcohol + Soap Salt',
    reactionType: 'Saponification (Alkaline Hydrolysis)',
    fromNode: 'ester',
    toNode: 'ethanol',
    reagentBadge: 'NaOH + Δ',
    equationLatex:
      '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}',
    reagentRole: 'Aqueous sodium hydroxide ($\\text{NaOH}$) cleaves the ester bond cleanly back into ethanol and the sodium salt of the carboxylic acid.',
    observation: 'Fruity ester odour disappears; this reaction principle is used commercially to manufacture soaps from long-chain fat/oil esters.',
    boardTrap: 'Saponification regenerates the original ALCOHOL ($\\text{C}_2\\text{H}_5\\text{OH}$) plus SODIUM ETHANOATE ($\\text{CH}_3\\text{COONa}$), NOT free ethanoic acid!',
    accentHex: '#B45309',
  },
];

export const OrganicConversionWeb: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ConversionId>('dehydration');
  const active =
    CONVERSION_PATHWAYS.find((p) => p.id === selectedId) || CONVERSION_PATHWAYS[0];

  const isNodeHighlighted = (nodeKey: string) =>
    active.fromNode === nodeKey || active.toNode === nodeKey;

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            <GitBranch className="w-3.5 h-3.5" />
            <span>SIGNATURE INTERACTIVE · CBSE 5-MARK ORGANIC CONVERSION WEB</span>
          </div>
          <h4 className="mt-1 text-lg sm:text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Ethanol, Ethene, Ethane, Ethanoic Acid &amp; Ester Reaction Map
          </h4>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Click any reaction arrow on the map (or pill below) to inspect the exact reagent, balanced equation, and Board examiner tip.
          </p>
        </div>
      </div>

      {/* Quick Pathway Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {CONVERSION_PATHWAYS.map((path) => {
          const isSelected = path.id === selectedId;
          return (
            <button
              key={path.id}
              type="button"
              onClick={() => setSelectedId(path.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] font-semibold'
                  : 'bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              {path.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive SVG Reaction Map */}
      <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 overflow-x-auto">
        <svg
          viewBox="0 0 720 276"
          className="w-full h-auto min-w-[580px]"
          role="img"
          aria-label="Interactive organic chemistry conversion web connecting Ethanol, Ethene, Ethane, Ethanoic Acid, and Ethyl Ethanoate Ester"
        >
          <defs>
            <marker id="webArrActive" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={active.accentHex} />
            </marker>
            <marker id="webArrMuted" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-400 dark:fill-stone-500" />
            </marker>
          </defs>

          {/* === CLICKABLE ARROW 1: Ethanol -> Ethene (Dehydration) === */}
          <g
            onClick={() => setSelectedId('dehydration')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Select Dehydration: Ethanol to Ethene"
          >
            <line
              x1="178"
              y1="62"
              x2="294"
              y2="62"
              stroke={selectedId === 'dehydration' ? '#C2410C' : '#94A3B8'}
              strokeWidth={selectedId === 'dehydration' ? '3.2' : '2'}
              markerEnd={selectedId === 'dehydration' ? 'url(#webArrActive)' : 'url(#webArrMuted)'}
            />
            <rect
              x="184"
              y="32"
              width="106"
              height="22"
              rx="11"
              fill={selectedId === 'dehydration' ? 'rgba(194, 65, 12, 0.14)' : 'rgba(148, 163, 184, 0.12)'}
              stroke={selectedId === 'dehydration' ? '#C2410C' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="237"
              y="46"
              textAnchor="middle"
              className={
                selectedId === 'dehydration'
                  ? 'fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold'
                  : 'fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold'
              }
            >
              Conc. H₂SO₄ · 443 K
            </text>
            <text x="237" y="77" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Dehydration (−H₂O)
            </text>
          </g>

          {/* === CLICKABLE ARROW 2: Ethene -> Ethane (Hydrogenation) === */}
          <g
            onClick={() => setSelectedId('hydrogenation')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Select Hydrogenation: Ethene to Ethane"
          >
            <line
              x1="444"
              y1="62"
              x2="554"
              y2="62"
              stroke={selectedId === 'hydrogenation' ? '#1D4ED8' : '#94A3B8'}
              strokeWidth={selectedId === 'hydrogenation' ? '3.2' : '2'}
              markerEnd={selectedId === 'hydrogenation' ? 'url(#webArrActive)' : 'url(#webArrMuted)'}
            />
            <rect
              x="456"
              y="32"
              width="86"
              height="22"
              rx="11"
              fill={selectedId === 'hydrogenation' ? 'rgba(29, 78, 216, 0.14)' : 'rgba(148, 163, 184, 0.12)'}
              stroke={selectedId === 'hydrogenation' ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="499"
              y="46"
              textAnchor="middle"
              className={
                selectedId === 'hydrogenation'
                  ? 'fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold'
                  : 'fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold'
              }
            >
              + H₂ · Ni / Pd
            </text>
            <text x="499" y="77" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Addition (Hydrogenation)
            </text>
          </g>

          {/* === CLICKABLE ARROW 3: Ethanol -> Ethanoic Acid (Oxidation) === */}
          <g
            onClick={() => setSelectedId('oxidation')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Select Oxidation: Ethanol to Ethanoic Acid"
          >
            <line
              x1="100"
              y1="96"
              x2="100"
              y2="180"
              stroke={selectedId === 'oxidation' ? '#047857' : '#94A3B8'}
              strokeWidth={selectedId === 'oxidation' ? '3.2' : '2'}
              markerEnd={selectedId === 'oxidation' ? 'url(#webArrActive)' : 'url(#webArrMuted)'}
            />
            <rect
              x="16"
              y="124"
              width="166"
              height="24"
              rx="12"
              fill={selectedId === 'oxidation' ? 'rgba(4, 120, 87, 0.14)' : 'rgba(148, 163, 184, 0.12)'}
              stroke={selectedId === 'oxidation' ? '#047857' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="99"
              y="139"
              textAnchor="middle"
              className={
                selectedId === 'oxidation'
                  ? 'fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold'
                  : 'fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold'
              }
            >
              Oxidation · Alk. KMnO₄ + Δ
            </text>
          </g>

          {/* === CLICKABLE ARROW 4: Ethanoic Acid -> Ester (Esterification) === */}
          <g
            onClick={() => setSelectedId('esterification')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Select Esterification: Ethanoic Acid plus Ethanol to Ethyl Ethanoate"
          >
            <line
              x1="210"
              y1="216"
              x2="404"
              y2="216"
              stroke={selectedId === 'esterification' ? '#7C3AED' : '#94A3B8'}
              strokeWidth={selectedId === 'esterification' ? '3.2' : '2'}
              markerEnd={selectedId === 'esterification' ? 'url(#webArrActive)' : 'url(#webArrMuted)'}
            />
            <rect
              x="232"
              y="186"
              width="150"
              height="22"
              rx="11"
              fill={selectedId === 'esterification' ? 'rgba(124, 58, 237, 0.14)' : 'rgba(148, 163, 184, 0.12)'}
              stroke={selectedId === 'esterification' ? '#7C3AED' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="307"
              y="200"
              textAnchor="middle"
              className={
                selectedId === 'esterification'
                  ? 'fill-[#7C3AED] dark:fill-violet-400 font-mono text-[8px] font-bold'
                  : 'fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold'
              }
            >
              + Ethanol · Conc. H₂SO₄
            </text>
            <text x="307" y="232" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Esterification (Sweet fruity smell)
            </text>
          </g>

          {/* === CLICKABLE ARROW 5: Ester -> Ethanol (Saponification) === */}
          <g
            onClick={() => setSelectedId('saponification')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Select Saponification: Ethyl Ethanoate with NaOH back to Ethanol"
          >
            <path
              d="M 468 184 Q 360 120 178 86"
              fill="none"
              stroke={selectedId === 'saponification' ? '#B45309' : '#94A3B8'}
              strokeWidth={selectedId === 'saponification' ? '3.2' : '1.9'}
              strokeDasharray="6 4"
              markerEnd={selectedId === 'saponification' ? 'url(#webArrActive)' : 'url(#webArrMuted)'}
            />
            <rect
              x="276"
              y="122"
              width="148"
              height="22"
              rx="11"
              fill={selectedId === 'saponification' ? 'rgba(180, 83, 9, 0.16)' : 'rgba(148, 163, 184, 0.12)'}
              stroke={selectedId === 'saponification' ? '#B45309' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="350"
              y="136"
              textAnchor="middle"
              className={
                selectedId === 'saponification'
                  ? 'fill-[#B45309] dark:fill-amber-400 font-mono text-[8px] font-bold'
                  : 'fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold'
              }
            >
              Saponification · NaOH + Δ
            </text>
          </g>

          {/* === NODE 1: ETHANOL (Top Left Hub) === */}
          <g>
            <rect
              x="22"
              y="32"
              width="154"
              height="62"
              rx="8"
              className="fill-white dark:fill-[#1B1D22]"
              stroke={isNodeHighlighted('ethanol') ? active.accentHex : '#CBD5E1'}
              strokeWidth={isNodeHighlighted('ethanol') ? '2.4' : '1.4'}
            />
            <text x="99" y="55" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              ETHANOL
            </text>
            <text x="99" y="72" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-semibold">
              C₂H₅OH (CH₃CH₂OH)
            </text>
            <text x="99" y="86" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Central Hub Compound A
            </text>
          </g>

          {/* === NODE 2: ETHENE (Top Center) === */}
          <g>
            <rect
              x="300"
              y="32"
              width="142"
              height="62"
              rx="8"
              className="fill-white dark:fill-[#1B1D22]"
              stroke={isNodeHighlighted('ethene') ? active.accentHex : '#CBD5E1'}
              strokeWidth={isNodeHighlighted('ethene') ? '2.4' : '1.4'}
            />
            <text x="371" y="55" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              ETHENE
            </text>
            <text x="371" y="72" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-semibold">
              CH₂=CH₂ (C₂H₄)
            </text>
            <text x="371" y="86" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Unsaturated Alkene (B)
            </text>
          </g>

          {/* === NODE 3: ETHANE (Top Right) === */}
          <g>
            <rect
              x="560"
              y="32"
              width="138"
              height="62"
              rx="8"
              className="fill-white dark:fill-[#1B1D22]"
              stroke={isNodeHighlighted('ethane') ? active.accentHex : '#CBD5E1'}
              strokeWidth={isNodeHighlighted('ethane') ? '2.4' : '1.4'}
            />
            <text x="629" y="55" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              ETHANE
            </text>
            <text x="629" y="72" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
              CH₃—CH₃ (C₂H₆)
            </text>
            <text x="629" y="86" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Saturated Alkane (C)
            </text>
          </g>

          {/* === NODE 4: ETHANOIC ACID (Bottom Left) === */}
          <g>
            <rect
              x="22"
              y="186"
              width="186"
              height="62"
              rx="8"
              className="fill-white dark:fill-[#1B1D22]"
              stroke={isNodeHighlighted('ethanoic') ? active.accentHex : '#CBD5E1'}
              strokeWidth={isNodeHighlighted('ethanoic') ? '2.4' : '1.4'}
            />
            <text x="115" y="209" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              ETHANOIC ACID
            </text>
            <text x="115" y="226" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
              CH₃COOH (Glacial Acetic)
            </text>
            <text x="115" y="240" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Turns blue litmus red · CO₂ with NaHCO₃
            </text>
          </g>

          {/* === NODE 5: ETHYL ETHANOATE ESTER (Bottom Right) === */}
          <g>
            <rect
              x="410"
              y="186"
              width="288"
              height="62"
              rx="8"
              className="fill-white dark:fill-[#1B1D22]"
              stroke={isNodeHighlighted('ester') ? active.accentHex : '#CBD5E1'}
              strokeWidth={isNodeHighlighted('ester') ? '2.4' : '1.4'}
            />
            <text x="554" y="209" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              ETHYL ETHANOATE (ESTER)
            </text>
            <text x="554" y="226" textAnchor="middle" className="fill-[#7C3AED] dark:fill-violet-400 font-mono text-[10px] font-semibold">
              CH₃COOC₂H₅ (+ H₂O)
            </text>
            <text x="554" y="240" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Sweet fruity aroma · Perfumes &amp; flavouring agents
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Reaction Detail Card */}
      <div
        className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 space-y-4"
        style={{ borderLeftWidth: '3px', borderLeftColor: active.accentHex }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
              SELECTED PATHWAY · {active.shortLabel.toUpperCase()}
            </div>
            <h5 className="text-base sm:text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] mt-0.5">
              {active.reactionType}
            </h5>
          </div>
          <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF]">
            {active.reagentBadge}
          </span>
        </div>

        {/* Balanced Equation */}
        <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
          <MathTex tex={active.equationLatex} block />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Reagent Role &amp; Lab Proof</span>
            </div>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
              <ExamKeywordText text={active.reagentRole} active={false} />
            </p>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed pt-1">
              <ExamKeywordText text={active.observation} active={false} />
            </p>
          </div>

          <div className="p-3.5 bg-[#FFF6F2] dark:bg-[#1F1512] border border-[#F3D2C3] dark:border-[#422820] space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>CBSE Board Examiner Note</span>
            </div>
            <p className="text-stone-700 dark:text-stone-200 leading-relaxed">
              <ExamKeywordText text={active.boardTrap} active={false} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
