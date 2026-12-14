import React from 'react';
import { ChapterData } from '../../types/chemistry';
import { SolutionsPlatesSVG } from '../class12/SolutionsPlatesSVG';
import { MathTex } from '../MathTex';

export type Class12DiagramType =
  | 'raoult-vapor'
  | 'galvanic-cell-diagram'
  | 'activation-barrier'
  | 'lanthanoid-contraction'
  | 'werner-octahedral'
  | 'nucleophilic-substitution'
  | 'phenol-acidity'
  | 'nucleophilic-addition-carbonyl'
  | 'amine-basicity-diazonium'
  | 'glucose-pyranose';

export function isClass12DiagramType(type: ChapterData['diagramType']): type is Class12DiagramType {
  return (
    type === 'raoult-vapor' ||
    type === 'galvanic-cell-diagram' ||
    type === 'activation-barrier' ||
    type === 'lanthanoid-contraction' ||
    type === 'werner-octahedral' ||
    type === 'nucleophilic-substitution' ||
    type === 'phenol-acidity' ||
    type === 'nucleophilic-addition-carbonyl' ||
    type === 'amine-basicity-diazonium' ||
    type === 'glucose-pyranose'
  );
}

interface PlateShellProps {
  plateLabel: string;
  accentClass?: string;
  title: React.ReactNode;
  legend?: React.ReactNode;
  caption: React.ReactNode;
  children: React.ReactNode;
}

const PlateShell: React.FC<PlateShellProps> = ({
  plateLabel,
  accentClass = 'text-[#1D4ED8] dark:text-[#60A5FA]',
  title,
  legend,
  caption,
  children,
}) => (
  <figure className="my-6 max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B] min-w-0">
      <div className="min-w-0">
        <div className={`text-[11px] font-mono uppercase tracking-widest font-semibold break-words ${accentClass}`}>
          {plateLabel}
        </div>
        <h4 className="mt-0.5 text-sm sm:text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] break-words">
          {title}
        </h4>
      </div>
      {legend && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-stone-500 dark:text-stone-400 max-w-full">
          {legend}
        </div>
      )}
    </div>
    <div className="mt-4 w-full max-w-full">{children}</div>
    <figcaption className="mt-4 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400 break-words leading-relaxed">
      {caption}
    </figcaption>
  </figure>
);

export const Class12Plates: React.FC<{ type: Class12DiagramType }> = ({ type }) => {
  switch (type) {
    /* CH 01 · SOLUTIONS */
    case 'raoult-vapor':
      return <SolutionsPlatesSVG />;

    /* CH 02 · ELECTROCHEMISTRY (Plate I: Daniell Cell & External Voltage Reversal + Plate II: Kohlrausch's Law) */
    case 'galvanic-cell-diagram':
      return (
        <div className="space-y-6">
          {/* PLATE I: DANIELL GALVANIC CELL & EXTERNAL VOLTAGE REVERSAL */}
          <PlateShell
            plateLabel="CURATORIAL PLATE I · CLASS XII · CH 02 ELECTROCHEMISTRY"
            title={
              <>
                Daniell Galvanic Cell (<MathTex tex="E^\circ_{\text{cell}} = 1.10\text{ V}" />) &amp; External Voltage Reversal
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  Electron Flow (<MathTex tex="e^-" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#C2410C] dark:border-amber-400 inline-block" />
                  Conventional Current (<MathTex tex="I" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
                  Salt Bridge Ion Migration
                </span>
              </>
            }
            caption="Left: Spontaneous Daniell cell with electrons flowing from Zn anode (−) to Cu cathode (+), conventional current in the opposite direction, and KCl salt bridge maintaining electrical neutrality. Right: Comparing an opposing external potential Eext against 1.10 V transitions the cell from Galvanic to Equilibrium to Electrolytic reversal."
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left Panel (7 cols): Daniell Galvanic Cell */}
              <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (a) Daniell Galvanic Cell · 298 K, 1 M · LOAN Rule
                </div>
                <svg
                  viewBox="0 0 430 258"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Daniell galvanic cell with zinc anode, copper cathode, KCl salt bridge, electron flow, opposite conventional current, and 1.10 V voltmeter"
                >
                  <defs>
                    <marker id="ecArrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
                    </marker>
                    <marker id="ecArrowRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
                    </marker>
                    <marker id="ecArrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                    </marker>
                    <linearGradient id="cuSolGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.08" />
                    </linearGradient>
                    <linearGradient id="znSolGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#64748B" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#64748B" stopOpacity="0.06" />
                    </linearGradient>
                  </defs>

                  {/* External wire & Voltmeter */}
                  <polyline
                    points="88,116 88,42 176,42"
                    fill="none"
                    className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                    strokeWidth="2"
                  />
                  <polyline
                    points="254,42 342,42 342,116"
                    fill="none"
                    className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                    strokeWidth="2"
                  />

                  {/* Electron flow (Zn -> Cu) */}
                  <line x1="100" y1="24" x2="164" y2="24" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#ecArrowBlue)" />
                  <text x="132" y="16" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                    e⁻ flow →
                  </text>

                  {/* Conventional current (Cu -> Zn) */}
                  <line x1="330" y1="24" x2="266" y2="24" stroke="#C2410C" strokeWidth="1.5" strokeDasharray="4 2.5" markerEnd="url(#ecArrowRed)" />
                  <text x="298" y="16" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    ← Current (I)
                  </text>

                  {/* Voltmeter dial */}
                  <rect x="176" y="24" width="78" height="36" rx="18" className="fill-white dark:fill-[#1B1D22] stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.6" />
                  <text x="215" y="40" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px] font-semibold">
                    E°cell
                  </text>
                  <text x="215" y="53" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    1.10 V
                  </text>

                  {/* Left Beaker (ZnSO4) */}
                  <rect x="34" y="148" width="136" height="74" fill="url(#znSolGrad)" />
                  <polyline points="34,122 34,222 170,222 170,122" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" />
                  {/* Zn Rod */}
                  <rect x="78" y="110" width="20" height="96" rx="2" className="fill-stone-400 dark:fill-stone-500 stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.2" />
                  <text x="88" y="162" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    Zn
                  </text>
                  <text x="58" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
                    (−)
                  </text>
                  <text x="102" y="238" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-semibold">
                    Anode: Zn(s) → Zn²⁺ + 2e⁻
                  </text>
                  <text x="102" y="251" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    1 M ZnSO<tspan dy="2" fontSize="6.5">4</tspan><tspan dy="-2">(aq) · Oxidation</tspan>
                  </text>

                  {/* Right Beaker (CuSO4) */}
                  <rect x="260" y="148" width="136" height="74" fill="url(#cuSolGrad)" />
                  <polyline points="260,122 260,222 396,222 396,122" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" />
                  {/* Cu Rod */}
                  <rect x="332" y="110" width="20" height="96" rx="2" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.2" />
                  <text x="342" y="162" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    Cu
                  </text>
                  <text x="372" y="122" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    (+)
                  </text>
                  <text x="328" y="238" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-semibold">
                    Cathode: Cu²⁺ + 2e⁻ → Cu(s)
                  </text>
                  <text x="328" y="251" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    1 M CuSO<tspan dy="2" fontSize="6.5">4</tspan><tspan dy="-2">(aq) · Reduction</tspan>
                  </text>

                  {/* Inverted U-tube Salt Bridge */}
                  <path
                    d="M 140 172 L 140 96 Q 140 80 156 80 L 274 80 Q 290 80 290 96 L 290 172"
                    fill="none"
                    className="stroke-stone-500 dark:stroke-stone-400"
                    strokeWidth="15"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 140 172 L 140 96 Q 140 80 156 80 L 274 80 Q 290 80 290 96 L 290 172"
                    fill="none"
                    className="stroke-[#F5FAF7] dark:stroke-[#1A2622]"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                  <text x="215" y="83" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                    KCl Salt Bridge
                  </text>
                  {/* Ion migration indicators */}
                  <line x1="190" y1="99" x2="162" y2="99" stroke="#047857" strokeWidth="1.4" markerEnd="url(#ecArrowGreen)" />
                  <text x="176" y="112" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-semibold">
                    Cl⁻
                  </text>
                  <line x1="240" y1="99" x2="268" y2="99" stroke="#047857" strokeWidth="1.4" markerEnd="url(#ecArrowGreen)" />
                  <text x="254" y="112" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-semibold">
                    K⁺
                  </text>
                </svg>
              </div>

              {/* Right Panel (5 cols): 3-State External Voltage Reversal Indicator Bar */}
              <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (b) Effect of Opposing External Potential (<MathTex tex="E_{\text{ext}}" />)
                </div>
                <svg
                  viewBox="0 0 320 258"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Three-state indicator comparing external potential below 1.1 V galvanic, equal to 1.1 V equilibrium, and above 1.1 V electrolytic reversal"
                >
                  {/* Vertical Scale Track on Left */}
                  <line x1="22" y1="22" x2="22" y2="238" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="3" strokeLinecap="round" />

                  {/* STATE 1: Eext < 1.1 V (Galvanic) */}
                  <circle cx="22" cy="48" r="7" fill="#047857" />
                  <text x="22" y="51" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">1</text>
                  <rect x="38" y="14" width="272" height="68" rx="4" className="fill-white dark:fill-[#1A1C21] stroke-[#047857]/60 dark:stroke-emerald-500/60" strokeWidth="1.4" />
                  <rect x="38" y="14" width="5" height="68" fill="#047857" />
                  <text x="52" y="31" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    E<tspan dy="2" fontSize="7.5">ext</tspan><tspan dy="-2"> &lt; 1.10 V · GALVANIC CELL</tspan>
                  </text>
                  <text x="52" y="48" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.8px]">
                    e⁻ flows Zn → Cu · Current Cu → Zn
                  </text>
                  <text x="52" y="63" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.3px]">
                    Zn dissolves at anode; Cu deposits at cathode
                  </text>
                  <text x="52" y="75" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
                    Spontaneous redox (ΔG &lt; 0)
                  </text>

                  {/* STATE 2: Eext = 1.1 V (Null / Equilibrium) */}
                  <circle cx="22" cy="128" r="7" fill="#64748B" />
                  <text x="22" y="131" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">2</text>
                  <rect x="38" y="94" width="272" height="68" rx="4" className="fill-white dark:fill-[#1A1C21] stroke-stone-400/70 dark:stroke-stone-600" strokeWidth="1.4" />
                  <rect x="38" y="94" width="5" height="68" fill="#64748B" />
                  <text x="52" y="111" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                    E<tspan dy="2" fontSize="7.5">ext</tspan><tspan dy="-2"> = 1.10 V · EQUILIBRIUM (NULL)</tspan>
                  </text>
                  <text x="52" y="128" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.8px]">
                    No flow of electrons · Current I = 0
                  </text>
                  <text x="52" y="143" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.3px]">
                    Chemical reaction stops completely
                  </text>
                  <text x="52" y="155" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    Net driving potential = 0 V
                  </text>

                  {/* STATE 3: Eext > 1.1 V (Electrolytic Reversal) */}
                  <circle cx="22" cy="208" r="7" fill="#C2410C" />
                  <text x="22" y="211" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">3</text>
                  <rect x="38" y="174" width="272" height="72" rx="4" className="fill-white dark:fill-[#1A1C21] stroke-[#C2410C]/65 dark:stroke-amber-500/60" strokeWidth="1.4" />
                  <rect x="38" y="174" width="5" height="72" fill="#C2410C" />
                  <text x="52" y="191" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                    E<tspan dy="2" fontSize="7.5">ext</tspan><tspan dy="-2"> &gt; 1.10 V · ELECTROLYTIC CELL</tspan>
                  </text>
                  <text x="52" y="208" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.8px]">
                    e⁻ REVERSES Cu → Zn · Current Zn → Cu
                  </text>
                  <text x="52" y="223" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.3px]">
                    Cu dissolves at anode; Zn deposits at cathode
                  </text>
                  <text x="52" y="236" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
                    Non-spontaneous reverse reaction driven by DC
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: KOHLRAUSCH'S LAW (MOLAR CONDUCTIVITY VS. SQUARE ROOT OF CONCENTRATION) */}
          <PlateShell
            plateLabel="CURATORIAL PLATE II · CLASS XII · CH 02 ELECTROCHEMISTRY"
            accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
            title={
              <>
                Kohlrausch&apos;s Law: Variation of Molar Conductivity (<MathTex tex="\Lambda_m" />) with <MathTex tex="\sqrt{c}" />
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  Strong Electrolyte (<MathTex tex="\text{KCl}" />) — Linear
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Weak Electrolyte (<MathTex tex="\text{CH}_3\text{COOH}" />) — Steep Curve
                </span>
              </>
            }
            caption="For strong electrolytes (KCl), Λm increases gently on dilution due to reduced inter-ionic attractions and extrapolates linearly to Λm° at c → 0 (Debye–Hückel–Onsager equation). For weak electrolytes (CH₃COOH), Λm rises steeply near c → 0 as degree of dissociation α → 1, so Λm° must be computed via Kohlrausch’s Law."
          >
            <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
              <svg
                viewBox="0 0 740 265"
                className="w-full h-auto"
                role="img"
                aria-label="Molar conductivity versus square root of concentration graph comparing linear strong electrolyte KCl extrapolating to limiting molar conductivity with steeply rising weak electrolyte acetic acid"
              >
                <defs>
                  <marker id="kohAxisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                  </marker>
                  <linearGradient id="strongFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="weakFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C2410C" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Subtle Reference Gridlines */}
                {[56, 98, 140, 182].map((y) => (
                  <line
                    key={y}
                    x1="82"
                    y1={y}
                    x2="474"
                    y2={y}
                    className="stroke-stone-300 dark:stroke-stone-700"
                    strokeWidth="0.8"
                    strokeDasharray="3 4"
                  />
                ))}
                {[160, 238, 316, 394].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="26"
                    x2={x}
                    y2="220"
                    className="stroke-stone-300 dark:stroke-stone-700"
                    strokeWidth="0.8"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Axes with Arrowheads */}
                <line x1="82" y1="220" x2="82" y2="20" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.7" markerEnd="url(#kohAxisArrow)" />
                <line x1="82" y1="220" x2="484" y2="220" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.7" markerEnd="url(#kohAxisArrow)" />

                {/* Axis Titles */}
                <text x="26" y="120" transform="rotate(-90 26 120)" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                  Molar Conductivity Λ<tspan dy="2.5" fontSize="7.5">m</tspan><tspan dy="-2.5"> (S cm² mol⁻¹)</tspan>
                </text>
                <text x="282" y="250" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10.5px] font-semibold">
                  √c (mol L⁻¹)¹ᐟ²  →  (Higher Concentration)
                </text>
                <text x="82" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                  0 (c → 0)
                </text>

                {/* Strong Electrolyte (KCl) Under-curve shading + line + dashed extrapolation */}
                <polygon points="122,110 446,154 446,220 122,220" fill="url(#strongFill)" />
                <line x1="82" y1="104" x2="122" y2="110" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" strokeDasharray="4 3" />
                <line x1="122" y1="110" x2="446" y2="154" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.7" />
                <circle cx="82" cy="104" r="4.2" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                <text x="74" y="108" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
                  Λ<tspan dy="2.5" fontSize="8">m</tspan><tspan dy="-5.5" fontSize="8.5">°</tspan>
                </text>
                <text x="266" y="114" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                  Strong Electrolyte: KCl (Linear)
                </text>
                <text x="266" y="128" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                  Extrapolates to Λ<tspan dy="2" fontSize="6.5">m</tspan><tspan dy="-4.5" fontSize="7">°</tspan><tspan dy="2.5"> at c → 0 · Slope = −A</tspan>
                </text>

                {/* Weak Electrolyte (CH3COOH) Steep Curve */}
                <path
                  d="M 96 36 C 102 152, 134 192, 212 204 C 294 211, 376 213, 446 214 L 446 220 L 96 220 Z"
                  fill="url(#weakFill)"
                />
                <path
                  d="M 96 36 C 102 152, 134 192, 212 204 C 294 211, 376 213, 446 214"
                  fill="none"
                  className="stroke-[#C2410C] dark:stroke-amber-400"
                  strokeWidth="2.7"
                />
                <circle cx="144" cy="184" r="3.4" className="fill-[#C2410C] dark:fill-amber-400" />
                <text x="154" y="179" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
                  Weak Electrolyte: CH<tspan dy="2" fontSize="7.5">3</tspan><tspan dy="-2">COOH</tspan>
                </text>
                <text x="154" y="193" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                  Steep rise on dilution (α → 1); cannot extrapolate
                </text>

                {/* Right Analytical Summary Card */}
                <g transform="translate(502, 26)">
                  <rect
                    x="0"
                    y="0"
                    width="224"
                    height="200"
                    rx="4"
                    className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                    strokeWidth="1.2"
                  />
                  <rect x="0" y="0" width="224" height="28" rx="4" fill="#1D4ED8" fillOpacity="0.10" />
                  <text x="112" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                    KEY EXAM RELATIONS
                  </text>

                  <text x="14" y="50" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    STRONG ELECTROLYTE (D–H–O):
                  </text>
                  <text x="14" y="66" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                    Λ<tspan dy="2" fontSize="7.5">m</tspan><tspan dy="-2"> = Λ</tspan><tspan dy="2" fontSize="7.5">m</tspan><tspan dy="-5" fontSize="8">°</tspan><tspan dy="3"> − A √c</tspan>
                  </text>

                  <line x1="14" y1="80" x2="210" y2="80" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />

                  <text x="14" y="98" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    WEAK ELECTROLYTE (KOHLRAUSCH):
                  </text>
                  <text x="14" y="114" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    Λ<tspan dy="2" fontSize="7">m</tspan><tspan dy="-5" fontSize="7.5">°</tspan><tspan dy="3"> = ν</tspan><tspan dy="2" fontSize="7">+</tspan><tspan dy="-2">λ</tspan><tspan dy="-3" fontSize="7.5">°</tspan><tspan dy="5" fontSize="7">+</tspan><tspan dy="-2"> + ν</tspan><tspan dy="2" fontSize="7">−</tspan><tspan dy="-2">λ</tspan><tspan dy="-3" fontSize="7.5">°</tspan><tspan dy="5" fontSize="7">−</tspan>
                  </text>

                  <line x1="14" y1="130" x2="210" y2="130" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />

                  <text x="14" y="148" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    DISSOCIATION DEGREE &amp; K<tspan dy="2" fontSize="6.5">a</tspan><tspan dy="-2">:</tspan>
                  </text>
                  <text x="14" y="166" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    α = Λ<tspan dy="2" fontSize="7">m</tspan><tspan dy="-2"> / Λ</tspan><tspan dy="2" fontSize="7">m</tspan><tspan dy="-5" fontSize="7.5">°</tspan>
                  </text>
                  <text x="14" y="186" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    K<tspan dy="2" fontSize="7">a</tspan><tspan dy="-2"> = c α² / (1 − α)</tspan>
                  </text>
                </g>
              </svg>
            </div>
          </PlateShell>
        </div>
      );

    /* CH 03 · CHEMICAL KINETICS (Plate I: Zero & First-Order Integrated Plots + Plate II: Arrhenius & Maxwell-Boltzmann) */
    case 'activation-barrier':
      return (
        <div className="space-y-6">
          {/* PLATE I: INTEGRATED RATE LAW LINEAR PLOTS */}
          <PlateShell
            plateLabel="CURATORIAL PLATE I · CLASS XII · CH 03 CHEMICAL KINETICS"
            accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
            title={
              <>
                Integrated Rate Law Linear Plots: Zero-Order (<MathTex tex="[R]" /> vs. <MathTex tex="t" />) &amp; First-Order (<MathTex tex="\log\frac{[R]_0}{[R]}" /> vs. <MathTex tex="t" />)
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Zero-Order (<MathTex tex="\text{Slope} = -k" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  First-Order (<MathTex tex="\text{Slope} = k/2.303" />)
                </span>
              </>
            }
            caption="Left: Zero-order concentration decreases linearly from intercept [R]₀ with slope −k and concentration-dependent half-life t₁/₂ = [R]₀/2k. Right: First-order plot of log([R]₀/[R]) vs. t passes straight through the origin with slope k/2.303 (equivalently, ln[R] vs. t has slope −k)."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Panel (a): Zero-Order Reaction ([R] vs. t) */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (a) Zero-Order Reaction (<MathTex tex="[R]" /> vs. <MathTex tex="t" />)
                </div>
                <svg
                  viewBox="0 0 380 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Zero-order integrated rate law graph of reactant concentration R versus time descending linearly from initial concentration with slope minus k"
                >
                  <defs>
                    <marker id="kinZeroArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <linearGradient id="kinZeroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C2410C" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Reference Gridlines */}
                  {[56, 94, 132, 170].map((y) => (
                    <line
                      key={`zg-h-${y}`}
                      x1="64"
                      y1={y}
                      x2="348"
                      y2={y}
                      className="stroke-stone-300 dark:stroke-stone-700"
                      strokeWidth="0.75"
                      strokeDasharray="3 4"
                    />
                  ))}
                  {[128, 192, 256, 320].map((x) => (
                    <line
                      key={`zg-v-${x}`}
                      x1={x}
                      y1="30"
                      x2={x}
                      y2="206"
                      className="stroke-stone-300/70 dark:stroke-stone-700/70"
                      strokeWidth="0.7"
                      strokeDasharray="3 4"
                    />
                  ))}

                  {/* Axes */}
                  <line x1="64" y1="206" x2="64" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#kinZeroArrow)" />
                  <line x1="64" y1="206" x2="356" y2="206" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#kinZeroArrow)" />

                  {/* Axis Labels */}
                  <text x="20" y="116" transform="rotate(-90 20 116)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
                    Concentration [R]
                  </text>
                  <text x="210" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
                    Time (t) →
                  </text>
                  <text x="54" y="218" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]">
                    0
                  </text>

                  {/* Shaded area under zero-order line */}
                  <polygon points="64,48 320,206 64,206" fill="url(#kinZeroGrad)" />

                  {/* Zero-order line [R] = -kt + [R]0 */}
                  <line x1="64" y1="48" x2="320" y2="206" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.6" />

                  {/* Y-intercept [R]0 */}
                  <circle cx="64" cy="48" r="4" className="fill-[#C2410C] dark:fill-amber-400" />
                  <text x="74" y="44" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                    Intercept = [R]<tspan dy="2.5" fontSize="7.5">0</tspan>
                  </text>

                  {/* X-intercept [R]0 / k */}
                  <circle cx="320" cy="206" r="3.5" className="fill-[#C2410C] dark:fill-amber-400" />
                  <text x="320" y="220" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-semibold">
                    [R]<tspan dy="2" fontSize="7">0</tspan><tspan dy="-2">/k</tspan>
                  </text>

                  {/* Slope Triangle */}
                  <polyline points="160,107 240,107 240,156" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" strokeDasharray="3 3" />
                  <text x="247" y="133" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                    Slope = −k
                  </text>

                  {/* Formula Callout Box */}
                  <rect x="74" y="152" width="136" height="44" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                  <text x="142" y="169" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                    [R] = −kt + [R]<tspan dy="2" fontSize="7.5">0</tspan>
                  </text>
                  <text x="142" y="187" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-semibold">
                    t<tspan dy="2.5" fontSize="7.5">1/2</tspan><tspan dy="-2.5"> = [R]</tspan><tspan dy="2" fontSize="7.5">0</tspan><tspan dy="-2"> / 2k</tspan>
                  </text>
                </svg>
              </div>

              {/* Panel (b): First-Order Reaction (log([R]0/[R]) vs. t + inset for ln[R] vs. t) */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (b) First-Order Reaction (<MathTex tex="\log\frac{[R]_0}{[R]}" /> vs. <MathTex tex="t" />)
                </div>
                <svg
                  viewBox="0 0 380 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label="First-order integrated rate law graph of log R0 over R versus time passing through the origin with slope k over 2.303"
                >
                  <defs>
                    <marker id="kinFirstArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <linearGradient id="kinFirstGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Reference Gridlines */}
                  {[56, 94, 132, 170].map((y) => (
                    <line
                      key={`fg-h-${y}`}
                      x1="64"
                      y1={y}
                      x2="348"
                      y2={y}
                      className="stroke-stone-300 dark:stroke-stone-700"
                      strokeWidth="0.75"
                      strokeDasharray="3 4"
                    />
                  ))}
                  {[128, 192, 256, 320].map((x) => (
                    <line
                      key={`fg-v-${x}`}
                      x1={x}
                      y1="30"
                      x2={x}
                      y2="206"
                      className="stroke-stone-300/70 dark:stroke-stone-700/70"
                      strokeWidth="0.7"
                      strokeDasharray="3 4"
                    />
                  ))}

                  {/* Axes */}
                  <line x1="64" y1="206" x2="64" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#kinFirstArrow)" />
                  <line x1="64" y1="206" x2="356" y2="206" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#kinFirstArrow)" />

                  {/* Axis Labels */}
                  <text x="20" y="116" transform="rotate(-90 20 116)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                    log ([R]<tspan dy="2" fontSize="7.5">0</tspan><tspan dy="-2"> / [R])</tspan>
                  </text>
                  <text x="210" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
                    Time (t) →
                  </text>

                  {/* Shaded area */}
                  <polygon points="64,206 324,48 324,206" fill="url(#kinFirstGrad)" />

                  {/* Straight line through origin */}
                  <line x1="64" y1="206" x2="324" y2="48" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.6" />
                  <circle cx="64" cy="206" r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                  <text x="72" y="220" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-semibold">
                    Origin (0, 0)
                  </text>

                  {/* Slope Triangle */}
                  <polyline points="170,141 258,141 258,88" fill="none" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" strokeDasharray="3 3" />
                  <text x="264" y="117" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    Slope = k / 2.303
                  </text>

                  {/* Inset Note: ln[R] vs t & Half-Life */}
                  <rect x="74" y="34" width="152" height="58" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                  <text x="82" y="49" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold uppercase">
                    ALT. PLOT · NATURAL LOG
                  </text>
                  <text x="82" y="65" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.2px] font-semibold">
                    ln[R] vs. t → Slope = −k
                  </text>
                  <text x="82" y="81" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.2px] font-semibold">
                    t<tspan dy="2" fontSize="7">1/2</tspan><tspan dy="-2"> = 0.693 / k (indep. of [R]</tspan><tspan dy="2" fontSize="7">0</tspan><tspan dy="-2">)</tspan>
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: ARRHENIUS CATALYST PROFILE & MAXWELL-BOLTZMANN DISTRIBUTION */}
          <PlateShell
            plateLabel="CURATORIAL PLATE II · CLASS XII · CH 03 CHEMICAL KINETICS"
            accentClass="text-[#C2410C] dark:text-amber-400"
            title={
              <>
                Arrhenius Catalyst Energy Profile (<MathTex tex="E_a" /> vs. <MathTex tex="E_a'" />) &amp; Maxwell–Boltzmann Energy Distribution
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Uncatalysed (<MathTex tex="E_a" />) / Curve at <MathTex tex="T + 10\text{ K}" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
                  Catalysed (<MathTex tex="E_a'" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  Curve at <MathTex tex="T" />
                </span>
              </>
            }
            caption="Left: A positive catalyst opens an alternate pathway of lower activation energy Eₐ', while reactant energy, product energy, and overall ΔH remain strictly unchanged. Right: Raising temperature by 10 K shifts and flattens the Maxwell–Boltzmann curve so the shaded area of molecules with energy ≥ Eₐ nearly doubles."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Panel (a): Arrhenius Catalyst Activation Energy Profile */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (a) Reaction Coordinate: Uncatalysed (<MathTex tex="E_a" />) vs. Catalysed (<MathTex tex="E_a'" />)
                </div>
                <svg
                  viewBox="0 0 380 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Potential energy versus reaction coordinate showing uncatalysed activation energy Ea, catalysed lower activation energy Ea prime, and unchanged enthalpy change delta H"
                >
                  <defs>
                    <marker id="arrAxis2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <marker id="arrRed2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
                    </marker>
                    <marker id="arrGreen2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                    </marker>
                    <marker id="arrBlue2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
                    </marker>
                    <linearGradient id="uncatGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C2410C" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="catGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#047857" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#047857" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal gridlines */}
                  {[58, 98, 138, 178].map((y) => (
                    <line key={`ag-${y}`} x1="56" y1={y} x2="350" y2={y} className="stroke-stone-300/70 dark:stroke-stone-700/70" strokeWidth="0.7" strokeDasharray="3 4" />
                  ))}

                  {/* Axes */}
                  <line x1="56" y1="206" x2="56" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#arrAxis2)" />
                  <line x1="56" y1="206" x2="358" y2="206" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#arrAxis2)" />

                  <text x="19" y="116" transform="rotate(-90 19 116)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                    Potential Energy
                  </text>
                  <text x="208" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                    Reaction Coordinate →
                  </text>

                  {/* Reactant & Product Energy Reference Baselines */}
                  <line x1="56" y1="138" x2="316" y2="138" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="258" y1="176" x2="346" y2="176" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Uncatalysed Pathway */}
                  <path
                    d="M 70 138 C 114 138, 132 42, 182 42 C 232 42, 250 176, 332 176 L 332 206 L 70 206 Z"
                    fill="url(#uncatGrad2)"
                  />
                  <path
                    d="M 70 138 C 114 138, 132 42, 182 42 C 232 42, 250 176, 332 176"
                    fill="none"
                    className="stroke-[#C2410C] dark:stroke-amber-400"
                    strokeWidth="2.5"
                  />

                  {/* Catalysed Lower Pathway */}
                  <path
                    d="M 70 138 C 118 138, 142 88, 182 88 C 222 88, 248 176, 332 176 L 332 206 L 70 206 Z"
                    fill="url(#catGrad2)"
                  />
                  <path
                    d="M 70 138 C 118 138, 142 88, 182 88 C 222 88, 248 176, 332 176"
                    fill="none"
                    className="stroke-[#047857] dark:stroke-emerald-400"
                    strokeWidth="2.4"
                    strokeDasharray="6 3"
                  />

                  {/* Ea Double-Arrow */}
                  <line x1="164" y1="46" x2="164" y2="134" stroke="#C2410C" strokeWidth="1.4" markerStart="url(#arrRed2)" markerEnd="url(#arrRed2)" />
                  <text x="155" y="78" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                    E<tspan dy="2.5" fontSize="7.5">a</tspan>
                  </text>

                  {/* Ea' Double-Arrow */}
                  <line x1="198" y1="92" x2="198" y2="134" stroke="#047857" strokeWidth="1.4" markerStart="url(#arrGreen2)" markerEnd="url(#arrGreen2)" />
                  <text x="206" y="116" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    E<tspan dy="2.5" fontSize="7.5">a</tspan><tspan dy="-2.5">&apos;</tspan>
                  </text>

                  {/* ΔH Unchanged Double-Arrow */}
                  <line x1="296" y1="142" x2="296" y2="172" stroke="#1D4ED8" strokeWidth="1.4" markerStart="url(#arrBlue2)" markerEnd="url(#arrBlue2)" />
                  <text x="303" y="155" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                    ΔH
                  </text>
                  <text x="303" y="166" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px]">
                    (fixed)
                  </text>

                  {/* Labels */}
                  <text x="76" y="130" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                    Reactants
                  </text>
                  <text x="320" y="191" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                    Products
                  </text>
                  <text x="182" y="34" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-semibold">
                    Uncatalysed Peak
                  </text>
                  <text x="242" y="84" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.8px] font-semibold">
                    Catalysed Path
                  </text>
                </svg>
              </div>

              {/* Panel (b): Maxwell-Boltzmann Energy Distribution at T and T + 10 K */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (b) Maxwell–Boltzmann Distribution (<MathTex tex="T" /> vs. <MathTex tex="T + 10\text{ K}" />)
                </div>
                <svg
                  viewBox="0 0 380 245"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Maxwell-Boltzmann kinetic energy distribution curves at temperature T and T plus 10 Kelvin showing doubled shaded fraction of molecules with energy above Ea"
                >
                  <defs>
                    <marker id="mbArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                  </defs>

                  {/* Gridlines */}
                  {[58, 98, 138, 178].map((y) => (
                    <line key={`mbg-${y}`} x1="56" y1={y} x2="350" y2={y} className="stroke-stone-300/70 dark:stroke-stone-700/70" strokeWidth="0.7" strokeDasharray="3 4" />
                  ))}

                  {/* Axes */}
                  <line x1="56" y1="206" x2="56" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#mbArrow)" />
                  <line x1="56" y1="206" x2="358" y2="206" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#mbArrow)" />

                  <text x="19" y="116" transform="rotate(-90 19 116)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Fraction of Molecules (N<tspan dy="2" fontSize="7">E</tspan><tspan dy="-2">/N</tspan><tspan dy="2" fontSize="7">T</tspan><tspan dy="-2">)</tspan>
                  </text>
                  <text x="208" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold">
                    Kinetic Energy (E) →
                  </text>

                  {/* Shaded Region: Additional Area at T + 10 K (E >= Ea, x >= 248) */}
                  <path
                    d="M 248 144 C 276 162, 304 188, 344 202 L 344 206 L 248 206 Z"
                    fill="#C2410C"
                    fillOpacity="0.24"
                  />
                  {/* Shaded Region: Area at T (E >= Ea, x >= 248) */}
                  <path
                    d="M 248 175 C 274 186, 302 198, 344 204 L 344 206 L 248 206 Z"
                    fill="#1D4ED8"
                    fillOpacity="0.30"
                  />

                  {/* Curve at T (taller, narrower peak on left) */}
                  <path
                    d="M 56 206 C 82 198, 108 54, 146 54 C 186 54, 212 160, 248 175 C 274 186, 302 198, 344 204"
                    fill="none"
                    className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                    strokeWidth="2.5"
                  />

                  {/* Curve at T + 10 K (lower, broader peak shifted right) */}
                  <path
                    d="M 56 206 C 90 202, 128 84, 178 84 C 216 84, 228 131, 248 144 C 276 162, 304 188, 344 202"
                    fill="none"
                    className="stroke-[#C2410C] dark:stroke-amber-400"
                    strokeWidth="2.4"
                    strokeDasharray="6 3"
                  />

                  {/* Activation Energy Vertical Threshold Line Ea */}
                  <line x1="248" y1="36" x2="248" y2="206" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="248" y="220" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                    E<tspan dy="2" fontSize="7.5">a</tspan>
                  </text>

                  {/* Peak Labels */}
                  <circle cx="146" cy="54" r="3.2" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                  <text x="146" y="42" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                    Temp. T (Peak)
                  </text>
                  <circle cx="178" cy="84" r="3.2" className="fill-[#C2410C] dark:fill-amber-400" />
                  <text x="196" y="75" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    T + 10 K
                  </text>

                  {/* Shaded Region Callout Box */}
                  <rect x="255" y="44" width="102" height="58" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                  <text x="262" y="59" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    SHADED: E ≥ E<tspan dy="2" fontSize="6.5">a</tspan>
                  </text>
                  <text x="262" y="74" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px]">
                    Fraction ~2× at
                  </text>
                  <text x="262" y="88" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-semibold">
                    T + 10 K → k ≈ 2k
                  </text>
                  <line x1="292" y1="102" x2="278" y2="168" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>
          </PlateShell>
        </div>
      );

    /* CH 04 · d- AND f-BLOCK ELEMENTS (Plate I: 3d Atomisation & Oxidation Pyramid + Plate II: CrO4²⁻ ⇌ Cr2O7²⁻ & MnO4⁻) */
    case 'lanthanoid-contraction': {
      const series3d = [
        { sym: 'Sc', z: 21, atomH: 326, r: 164, states: [3], dip: false },
        { sym: 'Ti', z: 22, atomH: 473, r: 147, states: [2, 3, 4], dip: false },
        { sym: 'V', z: 23, atomH: 515, r: 135, states: [2, 3, 4, 5], dip: false },
        { sym: 'Cr', z: 24, atomH: 397, r: 129, states: [2, 3, 4, 5, 6], dip: false },
        { sym: 'Mn', z: 25, atomH: 281, r: 137, states: [2, 3, 4, 5, 6, 7], dip: true },
        { sym: 'Fe', z: 26, atomH: 416, r: 126, states: [2, 3, 4, 6], dip: false },
        { sym: 'Co', z: 27, atomH: 425, r: 125, states: [2, 3, 4], dip: false },
        { sym: 'Ni', z: 28, atomH: 430, r: 125, states: [2, 3, 4], dip: false },
        { sym: 'Cu', z: 29, atomH: 339, r: 128, states: [1, 2], dip: false },
        { sym: 'Zn', z: 30, atomH: 126, r: 137, states: [2], dip: true },
      ];
      // Panel (a): x in [66..350], y for ΔaH° [100..560] -> [196..42]
      const xA = (i: number) => 70 + i * 30.5;
      const yAtom = (h: number) => 196 - ((h - 100) / 460) * 150;
      const atomPath = series3d
        .map((e, i) => `${i === 0 ? 'M' : 'L'} ${xA(i).toFixed(1)} ${yAtom(e.atomH).toFixed(1)}`)
        .join(' ');
      const atomArea = `${atomPath} L ${xA(9).toFixed(1)} 202 L ${xA(0).toFixed(1)} 202 Z`;

      // Panel (b): Oxidation State Pyramid x in [62..348], y for ox state +1..+7
      const xB = (i: number) => 70 + i * 30.5;
      const yOx = (ox: number) => 198 - (ox - 1) * 24;

      return (
        <div className="space-y-6">
          {/* PLATE I: 3d TRANSITION SERIES TRENDS (Z = 21 to 30) */}
          <PlateShell
            plateLabel="CURATORIAL PLATE I · CLASS XII · CH 04 d- AND f-BLOCK ELEMENTS"
            accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
            title={
              <>
                3d Transition Series Trends (<MathTex tex="Z = 21\text{ to }30" />): Enthalpy of Atomisation &amp; Oxidation State Pyramid
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  <MathTex tex="\Delta_a H^\circ" /> (kJ mol⁻¹)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Half/Full-Shell Dip (Mn, Zn) &amp; Peak (+7)
                </span>
              </>
            }
            caption="Left: Enthalpy of atomisation peaks near the middle (V = 515 kJ mol⁻¹) where unpaired d-electrons maximise metallic bonding, but dips sharply at Mn (3d⁵4s²) and Zn (3d¹⁰4s²) due to extra subshell stability. Right: Variable oxidation states rise from Sc (+3) to a maximum at Mn (+2 to +7) before falling to Zn (+2 only)."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Panel (a): Enthalpy of Atomisation & Radii Callout */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (a) Enthalpy of Atomisation (<MathTex tex="\Delta_a H^\circ" />) &amp; Atomic Radii Dips
                </div>
                <svg
                  viewBox="0 0 380 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Graph of enthalpy of atomisation across 3d transition metals from Scandium to Zinc showing sharp dips at Manganese and Zinc"
                >
                  <defs>
                    <marker id="dfAxis1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <linearGradient id="dfAtomGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Gridlines */}
                  {[200, 300, 400, 500].map((v) => {
                    const y = yAtom(v);
                    return (
                      <g key={`ah-${v}`}>
                        <line x1="54" y1={y} x2="358" y2={y} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="0.75" strokeDasharray="3 4" />
                        <text x="48" y={y + 3} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                          {v}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axes */}
                  <line x1="54" y1="202" x2="54" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#dfAxis1)" />
                  <line x1="54" y1="202" x2="364" y2="202" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#dfAxis1)" />

                  <text x="16" y="114" transform="rotate(-90 16 114)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Δ<tspan dy="2" fontSize="7">a</tspan><tspan dy="-2">H° (kJ mol</tspan><tspan dy="-2.5" fontSize="7">−1</tspan><tspan dy="2.5">)</tspan>
                  </text>

                  {/* Curve & Fill */}
                  <path d={atomArea} fill="url(#dfAtomGrad)" />
                  <path d={atomPath} fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.4" />

                  {/* Points & X Labels */}
                  {series3d.map((el, i) => {
                    const cx = xA(i);
                    const cy = yAtom(el.atomH);
                    return (
                      <g key={`a-${el.sym}`}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={el.dip ? 4.8 : 3.4}
                          className={
                            el.dip
                              ? 'fill-[#C2410C] dark:fill-amber-400 stroke-white dark:stroke-[#121316]'
                              : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]'
                          }
                          strokeWidth="1.4"
                        />
                        <text x={cx} y="218" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                          {el.sym}
                        </text>
                        <text x={cx} y="230" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                          {el.r}pm
                        </text>
                      </g>
                    );
                  })}

                  {/* Mn Dip Callout */}
                  <rect x="148" y="148" width="90" height="32" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1" />
                  <text x="193" y="161" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
                    Mn Dip (281)
                  </text>
                  <text x="193" y="173" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px]">
                    Stable 3d⁵4s²
                  </text>

                  {/* Zn Dip Callout */}
                  <rect x="260" y="144" width="92" height="32" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1" />
                  <text x="306" y="157" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
                    Zn Min (126)
                  </text>
                  <text x="306" y="169" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px]">
                    Full 3d¹⁰ (no d-bond)
                  </text>

                  {/* Zr ≈ Hf Note */}
                  <text x="208" y="244" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
                    Metallic radii shown below symbols · Lanthanoid Contraction: 4d Zr (160 pm) ≈ 5d Hf (159 pm)
                  </text>
                </svg>
              </div>

              {/* Panel (b): Oxidation State Pyramid */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (b) Oxidation State Pyramid (<MathTex tex="\text{Sc}" /> to <MathTex tex="\text{Zn}" />, Peak at <MathTex tex="\text{Mn}(+7)" />)
                </div>
                <svg
                  viewBox="0 0 380 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Oxidation state pyramid of 3d transition metals showing Scandium at +3 only, peaking at Manganese +2 to +7, and ending at Zinc +2 only"
                >
                  <defs>
                    <marker id="dfAxis2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                  </defs>

                  {/* Horizontal gridlines for +1..+7 */}
                  {[1, 2, 3, 4, 5, 6, 7].map((ox) => {
                    const y = yOx(ox);
                    return (
                      <g key={`oxg-${ox}`}>
                        <line x1="50" y1={y} x2="358" y2={y} className="stroke-stone-300/75 dark:stroke-stone-700/75" strokeWidth="0.7" strokeDasharray="3 4" />
                        <text x="44" y={y + 3} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.8px] font-semibold">
                          +{ox}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axes */}
                  <line x1="50" y1="212" x2="50" y2="24" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#dfAxis2)" />
                  <line x1="50" y1="212" x2="364" y2="212" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#dfAxis2)" />
                  <text x="15" y="118" transform="rotate(-90 15 118)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Oxidation State
                  </text>

                  {/* Pyramid Max Envelope */}
                  <polyline
                    points={series3d.map((e, i) => `${xB(i).toFixed(1)},${(yOx(Math.max(...e.states)) - 10).toFixed(1)}`).join(' ')}
                    fill="none"
                    className="stroke-[#C2410C]/70 dark:stroke-amber-400/70"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />

                  {/* Stacked Oxidation State Blocks */}
                  {series3d.map((el, i) => {
                    const cx = xB(i);
                    const maxOx = Math.max(...el.states);
                    return (
                      <g key={`p-${el.sym}`}>
                        {el.states.map((st) => {
                          const isPeak = el.sym === 'Mn' && st === 7;
                          const isOnly = el.sym === 'Sc' || el.sym === 'Zn';
                          return (
                            <g key={`st-${el.sym}-${st}`}>
                              <rect
                                x={cx - 10.5}
                                y={yOx(st) - 8.5}
                                width="21"
                                height="17"
                                rx="3"
                                className={
                                  isPeak
                                    ? 'fill-[#C2410C] dark:fill-amber-500'
                                    : isOnly
                                      ? 'fill-[#047857]/85 dark:fill-emerald-600'
                                      : st === maxOx
                                        ? 'fill-[#1D4ED8] dark:fill-[#3B82F6]'
                                        : 'fill-[#1D4ED8]/20 dark:fill-[#60A5FA]/25 stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50'
                                }
                                strokeWidth="0.8"
                              />
                              <text
                                x={cx}
                                y={yOx(st) + 3}
                                textAnchor="middle"
                                className={`font-mono text-[8px] font-bold ${
                                  isPeak || isOnly || st === maxOx
                                    ? 'fill-white'
                                    : 'fill-[#1D4ED8] dark:fill-[#93C5FD]'
                                }`}
                              >
                                +{st}
                              </text>
                            </g>
                          );
                        })}
                        <text x={cx} y="227" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                          {el.sym}
                        </text>
                      </g>
                    );
                  })}

                  {/* Mn Peak Callout */}
                  <rect x="236" y="28" width="122" height="44" rx="4" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1" />
                  <text x="297" y="42" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.3px] font-bold">
                    PEAK: Mn (+2 to +7)
                  </text>
                  <text x="297" y="55" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px]">
                    All 5 unpaired 3d + 2 4s e⁻
                  </text>
                  <text x="297" y="66" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.4px] font-semibold">
                    Sc (+3 only) · Zn (+2 only)
                  </text>
                  <line x1="236" y1="48" x2="205" y2="54" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1" strokeDasharray="2 2" />

                  <text x="208" y="244" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Variable oxidation states arise from comparable energies of (n−1)d and ns orbitals
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: CHROMATE ⇌ DICHROMATE pH EQUILIBRIUM & PERMANGANATE TETRAHEDRON */}
          <PlateShell
            plateLabel="CURATORIAL PLATE II · CLASS XII · CH 04 d- AND f-BLOCK ELEMENTS"
            accentClass="text-[#C2410C] dark:text-amber-400"
            title={
              <>
                Chromate (<MathTex tex="\text{CrO}_4^{2-}" />) <MathTex tex="\rightleftharpoons" /> Dichromate (<MathTex tex="\text{Cr}_2\text{O}_7^{2-}" />) pH Equilibrium &amp; Permanganate (<MathTex tex="\text{MnO}_4^-" />) Geometry
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                  Yellow <MathTex tex="\text{CrO}_4^{2-}" /> (Alkaline)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] inline-block" />
                  Orange <MathTex tex="\text{Cr}_2\text{O}_7^{2-}" /> (Acidic, 126°)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-700 dark:bg-purple-400 inline-block" />
                  Purple <MathTex tex="\text{MnO}_4^-" /> (<MathTex tex="3d^0" /> LMCT)
                </span>
              </>
            }
            caption="Left: Chromate (yellow, tetrahedral) and Dichromate (orange, two corner-sharing tetrahedra with Cr–O–Cr angle 126°, terminal Cr–O = 163 pm, bridging Cr–O = 179 pm) interconvert reversibly with pH. Right: Permanganate (MnO₄⁻) is tetrahedral with Mn(+7) in a 3d⁰ configuration—its intense purple colour originates from Ligand-to-Metal Charge Transfer (LMCT), NOT d–d transitions."
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Panel (a): Chromate ⇌ Dichromate pH Equilibrium (7 cols) */}
              <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (a) pH-Controlled Equilibrium: <MathTex tex="2\text{CrO}_4^{2-} + 2\text{H}^+ \rightleftharpoons \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}" />
                </div>
                <svg
                  viewBox="0 0 430 235"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Molecular geometry showing yellow tetrahedral chromate ion in equilibrium with orange corner-sharing dichromate ion having a 126 degree Cr-O-Cr bridge"
                >
                  <defs>
                    <marker id="eqOrange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EA580C" />
                    </marker>
                    <marker id="eqYellow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706" />
                    </marker>
                  </defs>

                  {/* Left Zone: Chromate Ion (CrO4 2-) */}
                  <rect x="8" y="12" width="136" height="190" rx="6" className="fill-amber-50/70 dark:fill-amber-950/20 stroke-amber-400/60" strokeWidth="1" />
                  <text x="76" y="30" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono text-[9.5px] font-bold">
                    CrO<tspan dy="2" fontSize="7">4</tspan><tspan dy="-5" fontSize="7">2−</tspan><tspan dy="3"> · YELLOW</tspan>
                  </text>
                  <text x="76" y="44" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Alkaline Medium (OH⁻)
                  </text>

                  {/* CrO4 2- Tetrahedron Bonds */}
                  <line x1="76" y1="112" x2="76" y2="66" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2.2" />
                  <line x1="76" y1="112" x2="34" y2="144" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2.2" />
                  <line x1="76" y1="112" x2="118" y2="144" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2.2" />
                  <line x1="76" y1="112" x2="96" y2="154" className="stroke-amber-700/75 dark:stroke-amber-400/75" strokeWidth="1.7" strokeDasharray="3 2" />
                  {/* Tetrahedron wireframe */}
                  <polygon points="76,66 34,144 118,144" fill="none" className="stroke-amber-400/50" strokeWidth="0.9" strokeDasharray="2 2" />

                  {/* CrO4 Atoms */}
                  <circle cx="76" cy="112" r="14" className="fill-amber-400 dark:fill-amber-500 stroke-amber-700" strokeWidth="1.4" />
                  <text x="76" y="116" textAnchor="middle" className="fill-stone-950 font-mono text-[10px] font-bold">Cr</text>
                  {[
                    { x: 76, y: 66 },
                    { x: 34, y: 144 },
                    { x: 118, y: 144 },
                    { x: 96, y: 156 },
                  ].map((o, idx) => (
                    <g key={`co-${idx}`}>
                      <circle cx={o.x} cy={o.y} r="9" className="fill-rose-600 dark:fill-rose-500 stroke-white dark:stroke-[#121316]" strokeWidth="1.2" />
                      <text x={o.x} y={o.y + 3} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">O</text>
                    </g>
                  ))}
                  <text x="76" y="182" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.2px] font-semibold">
                    Tetrahedral · Cr(+6)
                  </text>
                  <text x="76" y="194" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.6px]">
                    All 4 Cr–O = 166 pm
                  </text>

                  {/* Center Equilibrium Arrows */}
                  <line x1="150" y1="98" x2="196" y2="98" stroke="#EA580C" strokeWidth="2" markerEnd="url(#eqOrange)" />
                  <text x="173" y="90" textAnchor="middle" className="fill-[#EA580C] dark:fill-orange-400 font-mono text-[8.5px] font-bold">
                    + H⁺
                  </text>
                  <text x="173" y="79" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                    (pH &lt; 4)
                  </text>

                  <line x1="198" y1="118" x2="152" y2="118" stroke="#D97706" strokeWidth="2" markerEnd="url(#eqYellow)" />
                  <text x="175" y="133" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    + OH⁻
                  </text>
                  <text x="175" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                    (pH &gt; 7)
                  </text>

                  {/* Right Zone: Dichromate Ion (Cr2O7 2-) */}
                  <rect x="204" y="12" width="218" height="190" rx="6" className="fill-orange-50/75 dark:fill-orange-950/20 stroke-[#EA580C]/60" strokeWidth="1" />
                  <text x="313" y="30" textAnchor="middle" className="fill-[#C2410C] dark:fill-orange-300 font-mono text-[9.5px] font-bold">
                    Cr<tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" fontSize="7">7</tspan><tspan dy="-5" fontSize="7">2−</tspan><tspan dy="3"> · ORANGE</tspan>
                  </text>
                  <text x="313" y="44" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Acidic Medium (H⁺) · Corner-Sharing Tetrahedra
                  </text>

                  {/* Left Cr center (266, 118), Right Cr center (360, 118), Bridging O (313, 84) */}
                  {/* Bridging bonds (longer, 179 pm) */}
                  <line x1="266" y1="118" x2="313" y2="84" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.4" />
                  <line x1="360" y1="118" x2="313" y2="84" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.4" />

                  {/* Angle arc for 126° at bridging O */}
                  <path d="M 300 94 Q 313 105 326 94" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" />
                  <text x="313" y="114" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
                    126°
                  </text>

                  {/* Terminal bonds (shorter, 163 pm) */}
                  {/* Left Cr terminals */}
                  <line x1="266" y1="118" x2="228" y2="96" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.2" />
                  <line x1="266" y1="118" x2="232" y2="152" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.2" />
                  <line x1="266" y1="118" x2="278" y2="158" className="stroke-[#C2410C]/75 dark:stroke-orange-400/75" strokeWidth="1.7" strokeDasharray="3 2" />
                  {/* Right Cr terminals */}
                  <line x1="360" y1="118" x2="398" y2="96" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.2" />
                  <line x1="360" y1="118" x2="394" y2="152" className="stroke-[#C2410C] dark:stroke-orange-400" strokeWidth="2.2" />
                  <line x1="360" y1="118" x2="348" y2="158" className="stroke-[#C2410C]/75 dark:stroke-orange-400/75" strokeWidth="1.7" strokeDasharray="3 2" />

                  {/* Cr atoms */}
                  {[266, 360].map((cx) => (
                    <g key={`dcr-${cx}`}>
                      <circle cx={cx} cy="118" r="13" className="fill-[#EA580C] dark:fill-orange-500 stroke-[#9A3412]" strokeWidth="1.4" />
                      <text x={cx} y="122" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">Cr</text>
                    </g>
                  ))}

                  {/* Bridging O atom */}
                  <circle cx="313" cy="84" r="9.5" className="fill-[#1D4ED8] dark:fill-[#3B82F6] stroke-white dark:stroke-[#121316]" strokeWidth="1.3" />
                  <text x="313" y="87.5" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">O</text>
                  <text x="313" y="68" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.8px] font-bold">
                    Bridge: 179 pm
                  </text>

                  {/* 6 Terminal O atoms */}
                  {[
                    { x: 228, y: 96 },
                    { x: 232, y: 152 },
                    { x: 278, y: 158 },
                    { x: 398, y: 96 },
                    { x: 394, y: 152 },
                    { x: 348, y: 158 },
                  ].map((o, idx) => (
                    <g key={`do-${idx}`}>
                      <circle cx={o.x} cy={o.y} r="8.2" className="fill-rose-600 dark:fill-rose-500 stroke-white dark:stroke-[#121316]" strokeWidth="1.1" />
                      <text x={o.x} y={o.y + 3} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">O</text>
                    </g>
                  ))}

                  <text x="313" y="182" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.2px] font-semibold">
                    6 Equivalent Terminal Cr–O = 163 pm
                  </text>
                  <text x="313" y="194" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.6px]">
                    2 Bridging Cr–O = 179 pm · Both Cr(+6)
                  </text>

                  {/* Bottom note */}
                  <text x="215" y="222" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Note: Oxidation state of Cr remains +6 in both ions (non-redox pH interconversion)
                  </text>
                </svg>
              </div>

              {/* Panel (b): Permanganate Ion (MnO4-) Tetrahedral Geometry (5 cols) */}
              <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
                  (b) Permanganate (<MathTex tex="\text{MnO}_4^-" />) · Tetrahedral <MathTex tex="3d^0" />
                </div>
                <svg
                  viewBox="0 0 300 235"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Tetrahedral geometry of deep purple permanganate ion MnO4 minus explaining colour via ligand-to-metal charge transfer"
                >
                  {/* Soft purple backdrop */}
                  <rect x="8" y="12" width="284" height="140" rx="6" className="fill-purple-50/75 dark:fill-purple-950/25 stroke-purple-500/50" strokeWidth="1" />
                  <text x="150" y="30" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 font-mono text-[9.5px] font-bold">
                    MnO<tspan dy="2" fontSize="7">4</tspan><tspan dy="-5" fontSize="7">−</tspan><tspan dy="3"> · DEEP PURPLE</tspan>
                  </text>

                  {/* Tetrahedral wireframe */}
                  <polygon points="150,48 94,124 206,124" fill="none" className="stroke-purple-400/50" strokeWidth="0.9" strokeDasharray="2 2" />

                  {/* Tetrahedral bonds (resonant double/single) */}
                  <line x1="150" y1="96" x2="150" y2="48" className="stroke-purple-700 dark:stroke-purple-400" strokeWidth="2.4" />
                  <line x1="150" y1="96" x2="94" y2="124" className="stroke-purple-700 dark:stroke-purple-400" strokeWidth="2.4" />
                  <line x1="150" y1="96" x2="206" y2="124" className="stroke-purple-700 dark:stroke-purple-400" strokeWidth="2.4" />
                  <line x1="150" y1="96" x2="174" y2="134" className="stroke-purple-700/75 dark:stroke-purple-400/75" strokeWidth="1.8" strokeDasharray="3 2" />

                  {/* Angle label */}
                  <text x="121" y="79" textAnchor="end" className="fill-purple-700 dark:fill-purple-300 font-mono text-[8px] font-semibold">
                    109.5°
                  </text>
                  <text x="184" y="79" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px]">
                    pπ–dπ bonds
                  </text>

                  {/* Central Mn atom */}
                  <circle cx="150" cy="96" r="15" className="fill-purple-700 dark:fill-purple-600 stroke-purple-950 dark:stroke-purple-300" strokeWidth="1.4" />
                  <text x="150" y="100" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">Mn</text>

                  {/* 4 O atoms */}
                  {[
                    { x: 150, y: 48 },
                    { x: 94, y: 124 },
                    { x: 206, y: 124 },
                    { x: 174, y: 134 },
                  ].map((o, idx) => (
                    <g key={`mo-${idx}`}>
                      <circle cx={o.x} cy={o.y} r="8.8" className="fill-rose-600 dark:fill-rose-500 stroke-white dark:stroke-[#121316]" strokeWidth="1.2" />
                      <text x={o.x} y={o.y + 3} textAnchor="middle" className="fill-white font-mono text-[8.3px] font-bold">O</text>
                    </g>
                  ))}

                  {/* Charge bracket hint */}
                  <text x="234" y="54" className="fill-purple-800 dark:fill-purple-300 font-mono text-[12px] font-bold">
                    −
                  </text>

                  {/* High-Yield Board Trap Callout */}
                  <rect x="8" y="162" width="284" height="64" rx="5" className="fill-white/95 dark:fill-[#1B1D22] stroke-purple-600/60 dark:stroke-purple-400/60" strokeWidth="1.2" />
                  <text x="150" y="178" textAnchor="middle" className="fill-purple-800 dark:fill-purple-300 font-mono text-[8.5px] font-bold">
                    BOARD TRAP · Mn(+7) IS 3d⁰ (DIAMAGNETIC)
                  </text>
                  <text x="150" y="194" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.2px] font-semibold">
                    Intense purple colour = Ligand → Metal
                  </text>
                  <text x="150" y="207" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
                    Charge Transfer (LMCT), NOT d–d transition!
                  </text>
                  <text x="150" y="220" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                    (Green MnO₄²⁻ is 3d¹, paramagnetic · μ = 1.73 BM)
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>
        </div>
      );
    }

    /* CH 05 · COORDINATION COMPOUNDS (2 Curatorial Plates: CFT Δo vs Δt & Stereoisomerism/Synergic Bonding) */
    case 'werner-octahedral':
      return (
        <div className="space-y-6">
          {/* PLATE I: Crystal Field Splitting (Δo vs Δt) & d⁴ High-Spin vs Low-Spin */}
          <PlateShell
            plateLabel="CURATORIAL PLATE I · CLASS XII · CH 05 COORDINATION COMPOUNDS"
            title={
              <>
                Crystal Field Splitting: Octahedral (<MathTex tex="\Delta_o" />) vs. Tetrahedral (<MathTex tex="\Delta_t = \frac{4}{9}\Delta_o" />)
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Destabilised (<MathTex tex="e_g" /> / <MathTex tex="t_2" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  Stabilised (<MathTex tex="t_{2g}" /> / <MathTex tex="e" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
                  Splitting Gap (<MathTex tex="\Delta_o,\ \Delta_t" />)
                </span>
              </>
            }
            caption={
              <>
                In an octahedral field, six ligands approach directly along Cartesian axes, destabilising <MathTex tex="e_g" /> (
                <MathTex tex="+0.6\Delta_o" />) and stabilising <MathTex tex="t_{2g}" /> (<MathTex tex="-0.4\Delta_o" />). For a{' '}
                <MathTex tex="d^4" /> ion, weak-field ligands (<MathTex tex="\Delta_o < P" />) give high-spin <MathTex tex="t_{2g}^3 e_g^1" />, whereas
                strong-field ligands (<MathTex tex="\Delta_o > P" />) pair electrons into low-spin <MathTex tex="t_{2g}^4 e_g^0" />. Tetrahedral fields
                invert the levels (<MathTex tex="t_2" /> above <MathTex tex="e" />) with <MathTex tex="\Delta_t = \frac{4}{9}\Delta_o < P" />, so
                tetrahedral complexes are always high spin.
              </>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* LEFT PANEL: Octahedral Field + d4 Weak vs Strong Field Callout */}
              <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <svg
                  viewBox="0 0 430 330"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Octahedral crystal field splitting of five degenerate d orbitals into eg at +0.6 Delta o and t2g at -0.4 Delta o, with d4 high-spin versus low-spin filling comparison"
                >
                  <defs>
                    <marker id="cftGapArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                    </marker>
                    <marker id="cftAxisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                  </defs>

                  <text x="215" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold tracking-wide">
                    OCTAHEDRAL FIELD (6 LIGANDS ON AXES)
                  </text>

                  {/* Energy Y-axis */}
                  <line x1="28" y1="205" x2="28" y2="30" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" markerEnd="url(#cftAxisArrow)" />
                  <text x="15" y="120" transform="rotate(-90 15 120)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold">
                    ENERGY
                  </text>

                  {/* Barycentre dashed line */}
                  <line x1="42" y1="118" x2="414" y2="118" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="4 4" />
                  <text x="215" y="112" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    Barycentre (0)
                  </text>

                  {/* Free / Spherical 5 degenerate d-orbitals (Left) */}
                  <g>
                    {[50, 66, 82, 98, 114].map((x) => (
                      <line key={x} x1={x} y1="118" x2={x + 11} y2="118" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="2.4" />
                    ))}
                    <text x="88" y="135" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-semibold">
                      5 Degenerate d
                    </text>
                    <text x="88" y="147" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                      (Spherical Field)
                    </text>
                  </g>

                  {/* Connecting splitting rays */}
                  <line x1="130" y1="118" x2="246" y2="54" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="130" y1="118" x2="232" y2="164" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />

                  {/* eg set (+0.6 Δo) */}
                  <line x1="252" y1="54" x2="282" y2="54" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.8" />
                  <line x1="294" y1="54" x2="324" y2="54" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.8" />
                  <text x="288" y="42" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
                    e<tspan dy="2.5" fontSize="7.5">g</tspan><tspan dy="-2.5"> (+0.6 Δ</tspan><tspan dy="2.5" fontSize="7.5">o</tspan><tspan dy="-2.5">)</tspan>
                  </text>
                  <text x="288" y="69" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    d<tspan dy="2" fontSize="6.5">x²−y²</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6.5">z²</tspan>
                  </text>

                  {/* t2g set (-0.4 Δo) */}
                  <line x1="236" y1="164" x2="264" y2="164" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                  <line x1="274" y1="164" x2="302" y2="164" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                  <line x1="312" y1="164" x2="340" y2="164" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                  <text x="288" y="182" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                    t<tspan dy="2.5" fontSize="7.5">2g</tspan><tspan dy="-2.5"> (−0.4 Δ</tspan><tspan dy="2.5" fontSize="7.5">o</tspan><tspan dy="-2.5">)</tspan>
                  </text>
                  <text x="288" y="196" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    d<tspan dy="2" fontSize="6.5">xy</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6.5">yz</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6.5">zx</tspan>
                  </text>

                  {/* Δo span arrow */}
                  <line x1="364" y1="58" x2="364" y2="160" stroke="#047857" strokeWidth="1.6" markerStart="url(#cftGapArrow)" markerEnd="url(#cftGapArrow)" />
                  <text x="374" y="112" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    Δ<tspan dy="2.5" fontSize="8">o</tspan>
                  </text>

                  {/* Divider line before d4 callout */}
                  <line x1="16" y1="212" x2="414" y2="212" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />

                  {/* d4 Weak Field Box (Left) */}
                  <rect x="16" y="222" width="192" height="98" rx="3" className="fill-[#FEF2F2] dark:fill-[#271715] stroke-[#C2410C]/40 dark:stroke-amber-500/40" strokeWidth="1" />
                  <text x="112" y="238" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                    d⁴ WEAK FIELD (Δ<tspan dy="2" fontSize="6.5">o</tspan><tspan dy="-2"> &lt; P) · HIGH SPIN</tspan>
                  </text>
                  {/* eg mini boxes with 1 electron */}
                  <rect x="86" y="246" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.1" />
                  <rect x="114" y="246" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.1" />
                  <text x="97" y="258" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">↑</text>
                  <text x="148" y="258" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">e<tspan dy="2" fontSize="6">g</tspan><tspan dy="-2">¹</tspan></text>
                  {/* t2g mini boxes with 3 electrons */}
                  {[72, 100, 128].map((bx) => (
                    <g key={bx}>
                      <rect x={bx} y="270" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.1" />
                      <text x={bx + 11} y="282" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">↑</text>
                    </g>
                  ))}
                  <text x="160" y="282" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">t<tspan dy="2" fontSize="6">2g</tspan><tspan dy="-2">³</tspan></text>
                  <text x="112" y="308" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
                    t<tspan dy="2" fontSize="6">2g</tspan><tspan dy="-2">³ e</tspan><tspan dy="2" fontSize="6">g</tspan><tspan dy="-2">¹ · n = 4 (e.g. [CoF₆]³⁻)</tspan>
                  </text>

                  {/* d4 Strong Field Box (Right) */}
                  <rect x="222" y="222" width="192" height="98" rx="3" className="fill-[#EFF6FF] dark:fill-[#141E2E] stroke-[#1D4ED8]/40 dark:stroke-[#60A5FA]/40" strokeWidth="1" />
                  <text x="318" y="238" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
                    d⁴ STRONG FIELD (Δ<tspan dy="2" fontSize="6.5">o</tspan><tspan dy="-2"> &gt; P) · LOW SPIN</tspan>
                  </text>
                  {/* eg mini boxes with 0 electrons */}
                  <rect x="292" y="246" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1.1" />
                  <rect x="320" y="246" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1.1" />
                  <text x="354" y="258" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">e<tspan dy="2" fontSize="6">g</tspan><tspan dy="-2">⁰</tspan></text>
                  {/* t2g mini boxes with 4 electrons (paired + 2 unpaired) */}
                  <rect x="278" y="270" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.1" />
                  <text x="289" y="282" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">↑↓</text>
                  <rect x="306" y="270" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.1" />
                  <text x="317" y="282" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">↑</text>
                  <rect x="334" y="270" width="22" height="16" className="fill-white dark:fill-[#1A1C22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.1" />
                  <text x="345" y="282" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">↑</text>
                  <text x="366" y="282" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">t<tspan dy="2" fontSize="6">2g</tspan><tspan dy="-2">⁴</tspan></text>
                  <text x="318" y="308" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
                    t<tspan dy="2" fontSize="6">2g</tspan><tspan dy="-2">⁴ e</tspan><tspan dy="2" fontSize="6">g</tspan><tspan dy="-2">⁰ · n = 2 (Pairs First!)</tspan>
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: Tetrahedral Field (Inverted, Δt = 4/9 Δo) */}
              <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <svg
                  viewBox="0 0 310 330"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Tetrahedral crystal field splitting showing inverted t2 above e with Delta t equal to four-ninths of Delta o and always high spin"
                >
                  <defs>
                    <marker id="cftTetGap" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                    </marker>
                  </defs>

                  <text x="155" y="18" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold tracking-wide">
                    TETRAHEDRAL FIELD (4 LIGANDS)
                  </text>

                  {/* Barycentre dashed line */}
                  <line x1="18" y1="126" x2="292" y2="126" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="4 4" />
                  <text x="64" y="119" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    Barycentre (0)
                  </text>

                  {/* Spherical field reference */}
                  {[26, 39, 52, 65, 78].map((x) => (
                    <line key={x} x1={x} y1="126" x2={x + 9} y2="126" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="2.2" />
                  ))}
                  <text x="56" y="143" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Free d-set
                  </text>

                  {/* Connecting splitting rays */}
                  <line x1="90" y1="126" x2="126" y2="92" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="90" y1="126" x2="140" y2="162" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1" strokeDasharray="3 3" />

                  {/* t2 set (+0.4 Δt) — HIGHER */}
                  <line x1="130" y1="92" x2="154" y2="92" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.8" />
                  <line x1="162" y1="92" x2="186" y2="92" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.8" />
                  <line x1="194" y1="92" x2="218" y2="92" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.8" />
                  <text x="174" y="79" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
                    t<tspan dy="2.5" fontSize="7.5">2</tspan><tspan dy="-2.5"> (+0.4 Δ</tspan><tspan dy="2.5" fontSize="7.5">t</tspan><tspan dy="-2.5">)</tspan>
                  </text>
                  <text x="174" y="108" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    d<tspan dy="2" fontSize="6">xy</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6">yz</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6">zx</tspan>
                  </text>

                  {/* e set (-0.6 Δt) — LOWER */}
                  <line x1="146" y1="162" x2="170" y2="162" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                  <line x1="178" y1="162" x2="202" y2="162" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.8" />
                  <text x="174" y="180" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                    e (−0.6 Δ<tspan dy="2.5" fontSize="7.5">t</tspan><tspan dy="-2.5">)</tspan>
                  </text>
                  <text x="174" y="194" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    d<tspan dy="2" fontSize="6">x²−y²</tspan><tspan dy="-2">, d</tspan><tspan dy="2" fontSize="6">z²</tspan>
                  </text>

                  {/* Δt span arrow */}
                  <line x1="236" y1="96" x2="236" y2="158" stroke="#047857" strokeWidth="1.6" markerStart="url(#cftTetGap)" markerEnd="url(#cftTetGap)" />
                  <text x="244" y="131" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
                    Δ<tspan dy="2.5" fontSize="7.5">t</tspan>
                  </text>

                  {/* Highlight Formula & Board Reasoning Placard */}
                  <rect x="18" y="216" width="274" height="104" rx="3" className="fill-[#ECFDF5] dark:fill-[#11241E] stroke-[#047857]/40 dark:stroke-emerald-500/40" strokeWidth="1" />
                  <text x="155" y="238" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[12px] font-bold">
                    Δ<tspan dy="2.5" fontSize="8.5">t</tspan><tspan dy="-2.5"> = (4/9) Δ</tspan><tspan dy="2.5" fontSize="8.5">o</tspan>
                  </text>
                  <text x="155" y="258" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-semibold">
                    ALWAYS HIGH SPIN (Δ<tspan dy="2" fontSize="6.5">t</tspan><tspan dy="-2"> &lt; P)</tspan>
                  </text>
                  <text x="155" y="276" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                    • Only 4 ligands (less repulsion) &amp; no direct hit
                  </text>
                  <text x="155" y="291" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                    • Splitting too small to force electron pairing
                  </text>
                  <text x="155" y="306" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                    • No centre of symmetry → subscript ‘g’ omitted
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: Optical Enantiomers of cis-[Co(en)2Cl2]+ vs trans & Metal Carbonyl Synergic Bonding */}
          <PlateShell
            plateLabel="CURATORIAL PLATE II · CLASS XII · CH 05 STEREOISOMERISM & CARBONYLS"
            title={
              <>
                Optical Chirality of <MathTex tex="\text{cis-}[\text{Co(en)}_2\text{Cl}_2]^+" /> &amp; Synergic Bonding in{' '}
                <MathTex tex="\text{M–C}\equiv\text{O}" />
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  <MathTex tex="\text{en}" /> Chelate / <MathTex tex="\sigma" />-Donation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  <MathTex tex="\pi" />-Back-Bonding (<MathTex tex="d_\pi \to \pi^*" />)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#047857] dark:bg-emerald-400 inline-block" />
                  <MathTex tex="\text{Cl}^-" /> Ligands
                </span>
              </>
            }
            caption={
              <>
                Only the <MathTex tex="\text{cis}" />-isomer of <MathTex tex="[\text{Co(en)}_2\text{Cl}_2]^+" /> lacks a plane of symmetry and exists as
                non-superimposable <MathTex tex="d" />- and <MathTex tex="l" />-enantiomers; the <MathTex tex="\text{trans}" />-isomer possesses an
                internal mirror plane and is optically inactive. In metal carbonyls, filled <MathTex tex="\text{CO}" /> lone pairs donate{' '}
                <MathTex tex="\sigma" />-density to the metal while filled metal <MathTex tex="d" />-orbitals back-donate into vacant{' '}
                <MathTex tex="\pi^*" /> orbitals of <MathTex tex="\text{CO}" />, synergically strengthening the <MathTex tex="\text{M–C}" /> bond.
              </>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* LEFT PANEL: cis d/l Optical Enantiomers + trans Achiral Comparison */}
              <div className="lg:col-span-6 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <svg
                  viewBox="0 0 380 320"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Mirror-image d and l optical enantiomers of cis-Co(en)2Cl2+ compared with the symmetrical optically inactive trans isomer"
                >
                  <text x="190" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold tracking-wide">
                    OPTICAL ENANTIOMERS OF cis-[Co(en)₂Cl₂]⁺
                  </text>

                  {/* Vertical Mirror Plane */}
                  <line x1="190" y1="32" x2="190" y2="188" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" strokeDasharray="5 4" />
                  <text x="190" y="200" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    MIRROR PLANE
                  </text>

                  {/* LEFT ENANTIOMER (d-form) centered at (94, 112) */}
                  <g>
                    {/* Brackets */}
                    <path d="M 32 46 L 24 46 L 24 178 L 32 178" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    <path d="M 156 46 L 164 46 L 164 178 L 156 178" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    <text x="169" y="54" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">+</text>

                    {/* Octahedral bond spokes */}
                    <line x1="94" y1="112" x2="94" y2="62" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="94" y1="112" x2="94" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="94" y1="112" x2="54" y2="92" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="94" y1="112" x2="134" y2="92" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="94" y1="112" x2="54" y2="134" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="94" y1="112" x2="134" y2="134" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />

                    {/* Chelate ring 1: top-left (54,92) to bottom (94,162) */}
                    <path d="M 52 92 C 30 116, 46 164, 92 164" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" />
                    <text x="41" y="150" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">en</text>

                    {/* Chelate ring 2: bottom-left (54,134) to bottom-right (134,134) via right */}
                    <path d="M 54 134 C 78 154, 114 154, 134 134" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" />
                    <text x="128" y="154" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">en</text>

                    {/* Central Co */}
                    <circle cx="94" cy="112" r="12" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
                    <text x="94" y="115.5" textAnchor="middle" className="fill-[#FBF9F6] dark:fill-[#121316] font-mono text-[9.5px] font-bold">Co</text>

                    {/* Cl ligands (cis: top + upper-right) */}
                    <circle cx="94" cy="58" r="10" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="94" y="61.5" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">Cl</text>
                    <circle cx="138" cy="90" r="10" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="138" y="93.5" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">Cl</text>

                    {/* N donor dots */}
                    {[[54, 92], [54, 134], [94, 162], [134, 134]].map(([nx, ny], i) => (
                      <circle key={i} cx={nx} cy={ny} r="3.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                    ))}

                    <text x="94" y="192" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-bold">
                      d-Isomer (Chiral)
                    </text>
                  </g>

                  {/* RIGHT ENANTIOMER (l-form — exact mirror reflection across x=190) centered at (286, 112) */}
                  <g>
                    <path d="M 224 46 L 216 46 L 216 178 L 224 178" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    <path d="M 348 46 L 356 46 L 356 178 L 348 178" fill="none" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    <text x="361" y="54" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">+</text>

                    <line x1="286" y1="112" x2="286" y2="62" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="286" y1="112" x2="286" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="286" y1="112" x2="246" y2="92" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="286" y1="112" x2="326" y2="92" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="286" y1="112" x2="246" y2="134" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                    <line x1="286" y1="112" x2="326" y2="134" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />

                    {/* Mirrored Chelate ring 1: top-right (326,92) to bottom (286,162) */}
                    <path d="M 328 92 C 350 116, 334 164, 288 164" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" />
                    <text x="331" y="150" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">en</text>

                    {/* Mirrored Chelate ring 2 */}
                    <path d="M 326 134 C 302 154, 266 154, 246 134" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" />
                    <text x="242" y="154" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">en</text>

                    <circle cx="286" cy="112" r="12" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
                    <text x="286" y="115.5" textAnchor="middle" className="fill-[#FBF9F6] dark:fill-[#121316] font-mono text-[9.5px] font-bold">Co</text>

                    {/* Cl ligands (mirrored cis: top + upper-left) */}
                    <circle cx="286" cy="58" r="10" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="286" y="61.5" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">Cl</text>
                    <circle cx="242" cy="90" r="10" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="242" y="93.5" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">Cl</text>

                    {[[326, 92], [326, 134], [286, 162], [246, 134]].map(([nx, ny], i) => (
                      <circle key={i} cx={nx} cy={ny} r="3.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                    ))}

                    <text x="286" y="192" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-bold">
                      l-Isomer (Non-Superimposable)
                    </text>
                  </g>

                  {/* BOTTOM STRIP: trans-[Co(en)2Cl2]+ Optically Inactive Comparison */}
                  <rect x="16" y="214" width="348" height="96" rx="3" className="fill-stone-100/80 dark:fill-[#1A1D24] stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
                  {/* Mini trans sketch on left of strip */}
                  <g transform="translate(82, 262)">
                    <line x1="0" y1="-34" x2="0" y2="34" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
                    <line x1="-34" y1="-10" x2="34" y2="10" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    <line x1="-34" y1="10" x2="34" y2="-10" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                    {/* Two equatorial en arcs */}
                    <path d="M -34 -10 C -48 0, -48 0, -34 10" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
                    <path d="M 34 -10 C 48 0, 48 0, 34 10" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
                    {/* Horizontal symmetry plane */}
                    <line x1="-54" y1="0" x2="54" y2="0" stroke="#C2410C" strokeWidth="1.2" strokeDasharray="3 2" />
                    <circle cx="0" cy="0" r="9" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
                    <text x="0" y="3" textAnchor="middle" className="fill-[#FBF9F6] dark:fill-[#121316] font-mono text-[8px] font-bold">Co</text>
                    <circle cx="0" cy="-34" r="8" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="0" y="-31" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl</text>
                    <circle cx="0" cy="34" r="8" className="fill-[#047857] dark:fill-emerald-500" />
                    <text x="0" y="37" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl</text>
                  </g>
                  <text x="156" y="242" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    trans-[Co(en)₂Cl₂]⁺ (OPTICALLY INACTIVE)
                  </text>
                  <text x="156" y="260" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                    • Cl⁻ ligands are 180° opposite (axial)
                  </text>
                  <text x="156" y="276" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                    • Red dashed Plane of Symmetry cuts Co(en)₂
                  </text>
                  <text x="156" y="292" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                    • Superimposable mirror image → Achiral
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: Metal Carbonyl Synergic Bonding (σ + π back-bonding) */}
              <div className="lg:col-span-6 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <svg
                  viewBox="0 0 380 320"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Synergic bonding in metal carbonyl M-C triple bond O showing sigma donation from carbon lone pair to vacant metal orbital and pi back-donation from filled metal d orbital into vacant pi star orbital of CO"
                >
                  <defs>
                    <marker id="synSigmaArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
                    </marker>
                    <marker id="synPiArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
                    </marker>
                  </defs>

                  <text x="190" y="18" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold tracking-wide">
                    SYNERGIC BONDING IN METAL CARBONYLS (M–C≡O)
                  </text>

                  {/* Internuclear axis */}
                  <line x1="30" y1="126" x2="350" y2="126" className="stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="3 4" />

                  {/* Filled Metal dπ lobes (Terracotta, 4-leaf clover at M = (96, 126)) */}
                  <ellipse cx="72" cy="96" rx="14" ry="26" transform="rotate(-38 72 96)" className="fill-[#C2410C]/20 dark:fill-amber-500/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" />
                  <ellipse cx="120" cy="96" rx="14" ry="26" transform="rotate(38 120 96)" className="fill-[#C2410C]/25 dark:fill-amber-500/25 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.5" />
                  <ellipse cx="72" cy="156" rx="14" ry="26" transform="rotate(38 72 156)" className="fill-[#C2410C]/20 dark:fill-amber-500/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" />
                  <ellipse cx="120" cy="156" rx="14" ry="26" transform="rotate(-38 120 156)" className="fill-[#C2410C]/25 dark:fill-amber-500/25 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.5" />

                  {/* Vacant Metal σ-acceptor lobe pointing right toward C */}
                  <ellipse cx="144" cy="126" rx="28" ry="11" className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/10 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.3" strokeDasharray="3 2" />

                  {/* Filled Carbon σ-donor lone pair lobe pointing left toward M */}
                  <ellipse cx="204" cy="126" rx="28" ry="11" className="fill-[#1D4ED8]/30 dark:fill-[#60A5FA]/30 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
                  <text x="200" y="129.5" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">:</text>

                  {/* Vacant π* antibonding lobes on Carbon (C = 242, 126) */}
                  <ellipse cx="230" cy="92" rx="11" ry="24" transform="rotate(-18 230 92)" className="fill-stone-200/50 dark:fill-stone-700/30 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.3" strokeDasharray="3 2" />
                  <ellipse cx="230" cy="160" rx="11" ry="24" transform="rotate(18 230 160)" className="fill-stone-200/50 dark:fill-stone-700/30 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.3" strokeDasharray="3 2" />

                  {/* Vacant π* antibonding lobes on Oxygen (O = 318, 126) */}
                  <ellipse cx="326" cy="94" rx="9" ry="19" transform="rotate(16 326 94)" className="fill-stone-200/40 dark:fill-stone-700/25 stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.1" strokeDasharray="3 2" />
                  <ellipse cx="326" cy="158" rx="9" ry="19" transform="rotate(-16 326 158)" className="fill-stone-200/40 dark:fill-stone-700/25 stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.1" strokeDasharray="3 2" />

                  {/* C≡O triple bond lines */}
                  <line x1="258" y1="121" x2="302" y2="121" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.6" />
                  <line x1="258" y1="126" x2="302" y2="126" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.6" />
                  <line x1="258" y1="131" x2="302" y2="131" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.6" />

                  {/* Atom Centres: M, C, O */}
                  <circle cx="96" cy="126" r="15" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
                  <text x="96" y="130" textAnchor="middle" className="fill-[#FBF9F6] dark:fill-[#121316] font-mono text-[11px] font-bold">M</text>

                  <circle cx="244" cy="126" r="13" className="fill-[#1D4ED8] dark:fill-[#3B82F6]" />
                  <text x="244" y="130" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">C</text>

                  <circle cx="316" cy="126" r="13" className="fill-[#C2410C] dark:fill-amber-600" />
                  <text x="316" y="130" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">O</text>

                  {/* σ-donation arrow (C -> M) */}
                  <line x1="216" y1="126" x2="152" y2="126" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#synSigmaArr)" />
                  <text x="184" y="114" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                    σ-bond (C → M)
                  </text>

                  {/* π back-bonding curved arrows (M dπ -> CO π*) top & bottom */}
                  <path d="M 134 80 Q 178 52, 218 78" fill="none" stroke="#C2410C" strokeWidth="1.9" markerEnd="url(#synPiArr)" />
                  <path d="M 134 172 Q 178 200, 218 174" fill="none" stroke="#C2410C" strokeWidth="1.9" markerEnd="url(#synPiArr)" />
                  <text x="176" y="50" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    π back-donation (Filled M d → Vacant π* of CO)
                  </text>
                  <text x="242" y="64" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Vacant π*
                  </text>

                  {/* Bottom Summary Box */}
                  <rect x="16" y="214" width="348" height="96" rx="3" className="fill-[#FEF7EC] dark:fill-[#241C14] stroke-[#C2410C]/35 dark:stroke-amber-500/35" strokeWidth="1" />
                  <text x="190" y="236" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    SYNERGIC EFFECT — MUTUAL REINFORCEMENT
                  </text>
                  <text x="28" y="256" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px]">
                    1. M←C σ-bond: Lone pair on C donated into vacant metal d-orbital.
                  </text>
                  <text x="28" y="274" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px]">
                    2. M→C π-bond: Filled metal d-electrons donated into vacant π* of CO.
                  </text>
                  <text x="28" y="294" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                    Result: Stronger, shorter M–C bond; e.g. [Ni(CO)₄], [Fe(CO)₅], [Cr(CO)₆].
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>
        </div>
      );

    /* CH 06 · HALOALKANES & HALOARENES (2 Curatorial Plates: SN2 vs SN1 & Chlorobenzene Resonance) */
    case 'nucleophilic-substitution': {
      const hexPts = (cx: number, cy: number, r = 27) =>
        [0, 1, 2, 3, 4, 5]
          .map((k) => {
            const a = ((k * 60 - 90) * Math.PI) / 180;
            return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
          })
          .join(' ');

      const clForms = [
        { cx: 84, label: 'I', doubleCl: false, charge: 'none' as const, caption: 'Neutral C–Cl' },
        { cx: 254, label: 'II', doubleCl: true, charge: 'orthoL' as const, caption: 'ortho (−) & C=Cl⁺' },
        { cx: 424, label: 'III', doubleCl: true, charge: 'para' as const, caption: 'para (−) & C=Cl⁺' },
        { cx: 594, label: 'IV', doubleCl: true, charge: 'orthoR' as const, caption: 'ortho (−) & C=Cl⁺' },
      ];

      return (
        <div className="space-y-6">
          {/* PLATE I: SN2 (Left) vs SN1 (Right) Energy Profile & Stereochemistry */}
          <PlateShell
            plateLabel="CURATORIAL PLATE I · CLASS XII · CH 06 HALOALKANES & HALOARENES"
            title={
              <>
                <MathTex tex="\text{S}_\text{N}2" /> (One-Step Walden Inversion) vs. <MathTex tex="\text{S}_\text{N}1" /> (Two-Step Carbocation &amp; Racemisation)
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  <MathTex tex="\text{S}_\text{N}2" /> (1 Step · Bimolecular)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  <MathTex tex="\text{S}_\text{N}1" /> (2 Steps · Unimolecular)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#047857] dark:bg-emerald-400 inline-block" />
                  Stereochemical Outcome
                </span>
              </>
            }
            caption={
              <>
                Left: <MathTex tex="\text{S}_\text{N}2" /> proceeds in a single concerted step via a pentacoordinate transition state (
                <MathTex tex="[\text{HO}\cdots\text{C}\cdots\text{Br}]^-" />), causing 100% Walden inversion (favoured by{' '}
                <MathTex tex="\text{CH}_3\text{X} > 1^\circ > 2^\circ > 3^\circ" />). Right: <MathTex tex="\text{S}_\text{N}1" /> ionises slowly to a
                planar <MathTex tex="sp^2" /> carbocation intermediate in the valley, yielding a 50:50 racemic (<MathTex tex="d,l" />) mixture
                (favoured by <MathTex tex="\text{Benzyl/Allyl} > 3^\circ > 2^\circ > 1^\circ" />).
              </>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* LEFT PANEL: SN2 One-Step Walden Inversion */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] mb-2">
                  (a) S<sub>N</sub>2 Mechanism · 1 Step · Rate = k[RX][OH⁻]
                </div>
                <svg
                  viewBox="0 0 380 262"
                  className="w-full h-auto"
                  role="img"
                  aria-label="SN2 one-step potential energy curve showing pentacoordinate transition state HO-C-Br minus and 100 percent Walden inversion"
                >
                  <defs>
                    <marker id="sn2Ax" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <linearGradient id="sn2Grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Subtle dashed gridlines */}
                  {[60, 102, 144].map((gy) => (
                    <line key={gy} x1="52" y1={gy} x2="356" y2={gy} className="stroke-stone-300/70 dark:stroke-stone-700/60" strokeWidth="0.8" strokeDasharray="3 4" />
                  ))}

                  {/* Axes */}
                  <line x1="52" y1="188" x2="52" y2="20" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#sn2Ax)" />
                  <line x1="52" y1="188" x2="360" y2="188" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#sn2Ax)" />
                  <text x="18" y="106" transform="rotate(-90 18 106)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Potential Energy
                  </text>
                  <text x="206" y="208" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Reaction Coordinate →
                  </text>

                  {/* Single concerted energy hump */}
                  <path
                    d="M 64 134 C 122 134, 146 46, 206 46 C 266 46, 286 164, 344 164 L 344 188 L 64 188 Z"
                    fill="url(#sn2Grad)"
                  />
                  <path
                    d="M 64 134 C 122 134, 146 46, 206 46 C 266 46, 286 164, 344 164"
                    fill="none"
                    className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                    strokeWidth="2.5"
                  />

                  {/* Transition state callout */}
                  <circle cx="206" cy="46" r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                  <text x="206" y="32" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                    [HO···C···Br]⁻ ‡
                  </text>
                  <text x="206" y="66" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                    Pentacoordinate TS
                  </text>
                  <text x="206" y="78" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    (No Intermediate)
                  </text>

                  <text x="90" y="124" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-semibold">
                    HO⁻ + R–Br
                  </text>
                  <text x="316" y="146" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
                    Walden Inversion
                  </text>
                  <text x="316" y="157" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px]">
                    (100% Inverted)
                  </text>

                  {/* Reactivity Badge */}
                  <rect x="44" y="220" width="316" height="32" rx="3" className="fill-[#EFF6FF] dark:fill-[#141E2E] stroke-[#1D4ED8]/40 dark:stroke-[#60A5FA]/40" strokeWidth="1" />
                  <text x="202" y="234" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                    REACTIVITY: CH₃X &gt; 1° &gt; 2° &gt; 3° (Steric Control)
                  </text>
                  <text x="202" y="246" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                    Polar aprotic solvent (acetone/DMSO) · Backside attack
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: SN1 Two-Step Carbocation & Racemisation */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="text-xs font-mono font-semibold text-[#C2410C] dark:text-amber-400 mb-2">
                  (b) S<sub>N</sub>1 Mechanism · 2 Steps · Rate = k[RX]
                </div>
                <svg
                  viewBox="0 0 380 262"
                  className="w-full h-auto"
                  role="img"
                  aria-label="SN1 two-step potential energy curve showing planar sp2 carbocation intermediate in valley and 50-50 racemisation"
                >
                  <defs>
                    <marker id="sn1Ax" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                    <linearGradient id="sn1Grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C2410C" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[60, 102, 144].map((gy) => (
                    <line key={gy} x1="52" y1={gy} x2="356" y2={gy} className="stroke-stone-300/70 dark:stroke-stone-700/60" strokeWidth="0.8" strokeDasharray="3 4" />
                  ))}

                  <line x1="52" y1="188" x2="52" y2="20" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#sn1Ax)" />
                  <line x1="52" y1="188" x2="360" y2="188" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#sn1Ax)" />
                  <text x="18" y="106" transform="rotate(-90 18 106)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Potential Energy
                  </text>
                  <text x="206" y="208" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                    Reaction Coordinate →
                  </text>

                  {/* Two-peak curve */}
                  <path
                    d="M 64 138 C 94 138, 108 42, 142 42 C 170 42, 182 112, 206 112 C 230 112, 240 68, 266 68 C 292 68, 304 164, 344 164 L 344 188 L 64 188 Z"
                    fill="url(#sn1Grad)"
                  />
                  <path
                    d="M 64 138 C 94 138, 108 42, 142 42 C 170 42, 182 112, 206 112 C 230 112, 240 68, 266 68 C 292 68, 304 164, 344 164"
                    fill="none"
                    className="stroke-[#C2410C] dark:stroke-amber-400"
                    strokeWidth="2.5"
                  />

                  <circle cx="142" cy="42" r="3.5" className="fill-[#C2410C] dark:fill-amber-400" />
                  <text x="142" y="31" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
                    TS<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">‡ (Slow RDS)</tspan>
                  </text>

                  {/* Valley intermediate */}
                  <circle cx="206" cy="112" r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                  <text x="206" y="130" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
                    Planar sp² R⁺
                  </text>
                  <text x="206" y="142" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                    Carbocation Valley
                  </text>

                  <circle cx="266" cy="68" r="3.5" className="fill-[#C2410C] dark:fill-amber-400" />
                  <text x="272" y="57" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
                    TS<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">‡ (Fast)</tspan>
                  </text>

                  <text x="80" y="129" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-semibold">
                    R–X
                  </text>
                  <text x="318" y="146" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
                    Racemisation
                  </text>
                  <text x="318" y="157" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px]">
                    (50:50 d,l-Mix)
                  </text>

                  {/* Reactivity Badge */}
                  <rect x="44" y="220" width="316" height="32" rx="3" className="fill-[#FEF2F2] dark:fill-[#271715] stroke-[#C2410C]/40 dark:stroke-amber-500/40" strokeWidth="1" />
                  <text x="202" y="234" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    REACTIVITY: Benzyl/Allyl &gt; 3° &gt; 2° &gt; 1°
                  </text>
                  <text x="202" y="246" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                    Polar protic solvent (H₂O/EtOH) · Carbocation stability
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: 4 Resonance Structures of Chlorobenzene (C6H5Cl) */}
          <PlateShell
            plateLabel="CURATORIAL PLATE II · CLASS XII · CH 06 HALOARENE RESONANCE"
            title={
              <>
                Resonance Structures of Chlorobenzene (<MathTex tex="\text{C}_6\text{H}_5\text{Cl}" />) — Partial <MathTex tex="\text{C=Cl}" /> Character &amp;{' '}
                <em>o,p</em>-Directing Polarity
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  Partial <MathTex tex="\text{C=Cl}^+" /> Double Bond
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Negative Charge at <em>ortho</em> &amp; <em>para</em> Carbons
                </span>
              </>
            }
            caption={
              <>
                Lone-pair delocalisation from chlorine into the aromatic ring creates partial double-bond character in the{' '}
                <MathTex tex="\text{C–Cl}" /> bond (<MathTex tex="169\text{ pm}" /> vs. <MathTex tex="177\text{ pm}" /> in alkyl chlorides), making
                haloarenes extremely unreactive toward nucleophilic substitution, while concentrating electron density at <em>ortho</em> and{' '}
                <em>para</em> positions for electrophilic substitution.
              </>
            }
          >
            <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
              <svg
                viewBox="0 0 680 236"
                className="w-full h-auto"
                role="img"
                aria-label="Four resonance canonical structures of chlorobenzene showing Cl lone pair delocalisation into ortho and para carbons with partial C double bond Cl character"
              >
                <defs>
                  <marker id="resArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-500 dark:fill-stone-400" />
                  </marker>
                </defs>

                {clForms.map((f, idx) => {
                  const cy = 104;
                  const r = 27;
                  return (
                    <g key={f.label}>
                      {/* Structure Roman label */}
                      <text x={f.cx} y="20" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-bold">
                        Structure {f.label}
                      </text>

                      {/* Cl atom & bond(s) to C1 (cx, cy - r = 77) */}
                      <text x={f.cx} y="44" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
                        Cl
                      </text>
                      {/* Lone pair dots on Cl */}
                      <circle cx={f.cx - 12} cy="37" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                      <circle cx={f.cx - 12} cy="42" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                      <circle cx={f.cx + 12} cy="37" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                      <circle cx={f.cx + 12} cy="42" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                      {!f.doubleCl ? (
                        <>
                          <circle cx={f.cx - 3} cy="31" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                          <circle cx={f.cx + 3} cy="31" r="1.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                          <line x1={f.cx} y1="49" x2={f.cx} y2={cy - r} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
                        </>
                      ) : (
                        <>
                          {/* Positive charge badge on Cl */}
                          <circle cx={f.cx + 14} cy="28" r="6" className="fill-[#1D4ED8]/15 dark:fill-[#60A5FA]/20 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1" />
                          <text x={f.cx + 14} y="31" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">+</text>
                          {/* Double bond C=Cl */}
                          <line x1={f.cx - 2.6} y1="49" x2={f.cx - 2.6} y2={cy - r} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />
                          <line x1={f.cx + 2.6} y1="49" x2={f.cx + 2.6} y2={cy - r} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />
                        </>
                      )}

                      {/* Benzene Hexagon */}
                      <polygon
                        points={hexPts(f.cx, cy, r)}
                        fill="none"
                        className="stroke-[#1A1918] dark:stroke-[#F5F3EF]"
                        strokeWidth="1.8"
                      />

                      {/* Inner double bonds per canonical structure */}
                      {f.charge === 'none' && (
                        <>
                          <line x1={f.cx - 19} y1={cy - 10} x2={f.cx - 19} y2={cy + 10} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <line x1={f.cx + 2} y1={cy - 21} x2={f.cx + 18} y2={cy - 11} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <line x1={f.cx + 18} y1={cy + 11} x2={f.cx + 2} y2={cy + 21} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                        </>
                      )}
                      {f.charge === 'orthoL' && (
                        <>
                          <line x1={f.cx - 18} y1={cy + 11} x2={f.cx - 2} y2={cy + 21} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <line x1={f.cx + 19} y1={cy - 10} x2={f.cx + 19} y2={cy + 10} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <circle cx={f.cx - 32} cy={cy - 14} r="8" className="fill-[#C2410C]/15 dark:fill-amber-500/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.1" />
                          <text x={f.cx - 32} y={cy - 11} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
                        </>
                      )}
                      {f.charge === 'para' && (
                        <>
                          <line x1={f.cx - 19} y1={cy - 10} x2={f.cx - 19} y2={cy + 10} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <line x1={f.cx + 19} y1={cy - 10} x2={f.cx + 19} y2={cy + 10} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <circle cx={f.cx} cy={cy + 38} r="8" className="fill-[#C2410C]/15 dark:fill-amber-500/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.1" />
                          <text x={f.cx} y={cy + 41} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
                        </>
                      )}
                      {f.charge === 'orthoR' && (
                        <>
                          <line x1={f.cx - 19} y1={cy - 10} x2={f.cx - 19} y2={cy + 10} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <line x1={f.cx + 18} y1={cy + 11} x2={f.cx + 2} y2={cy + 21} className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
                          <circle cx={f.cx + 32} cy={cy - 14} r="8" className="fill-[#C2410C]/15 dark:fill-amber-500/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.1" />
                          <text x={f.cx + 32} y={cy - 11} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
                        </>
                      )}

                      {/* Caption under each structure */}
                      <text x={f.cx} y="160" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.8px] font-semibold">
                        {f.caption}
                      </text>

                      {/* Double-headed resonance arrow between structures */}
                      {idx < clForms.length - 1 && (
                        <line
                          x1={f.cx + 46}
                          y1={cy}
                          x2={clForms[idx + 1].cx - 46}
                          y2={cy}
                          className="stroke-stone-500 dark:stroke-stone-400"
                          strokeWidth="1.4"
                          markerStart="url(#resArr)"
                          markerEnd="url(#resArr)"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Two Bottom Highlight Callout Strips */}
                <rect x="20" y="178" width="312" height="48" rx="3" className="fill-[#EFF6FF] dark:fill-[#141E2E] stroke-[#1D4ED8]/40 dark:stroke-[#60A5FA]/40" strokeWidth="1" />
                <text x="176" y="197" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                  1. PARTIAL C=Cl DOUBLE-BOND CHARACTER
                </text>
                <text x="176" y="214" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                  C–Cl bond shortens to 169 pm (vs. 177 pm in R–Cl) → hard to break
                </text>

                <rect x="348" y="178" width="312" height="48" rx="3" className="fill-[#FEF2F2] dark:fill-[#271715] stroke-[#C2410C]/40 dark:stroke-amber-500/40" strokeWidth="1" />
                <text x="504" y="197" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                  2. HIGH ELECTRON DENSITY AT ortho &amp; para
                </text>
                <text x="504" y="214" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                  Directs electrophiles (NO₂⁺, Cl⁺) to o,p-sites; repels nucleophiles
                </text>
              </svg>
            </div>
          </PlateShell>
        </div>
      );
    }

    /* CH 07 · ALCOHOLS, PHENOLS & ETHERS (Plate I: Phenoxide Resonance & Nitrophenol H-Bonding; Plate II: 443 K vs 413 K Dehydration Fork) */
    case 'phenol-acidity': {
      // Reusable benzene hexagon centered at (cx, cy) with radius r
      const hexPts = (cx: number, cy: number, r = 20) =>
        [0, 1, 2, 3, 4, 5]
          .map((k) => {
            const a = ((k * 60 - 90) * Math.PI) / 180;
            return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
          })
          .join(' ');

      const forms = [
        { cx: 52, label: 'I', oxygenDouble: false, chargePos: 'O', sub: 'O⁻ site' },
        { cx: 140, label: 'II', oxygenDouble: true, chargePos: 'orthoL', sub: 'ortho (−)' },
        { cx: 228, label: 'III', oxygenDouble: true, chargePos: 'para', sub: 'para (−)' },
        { cx: 316, label: 'IV', oxygenDouble: true, chargePos: 'orthoR', sub: 'ortho (−)' },
      ];

      return (
        <div className="space-y-6">
          {/* PLATE I · PHENOXIDE RESONANCE & NITROPHENOL H-BONDING */}
          <PlateShell
            plateLabel="PLATE I · CLASS XII · CH 07 ALCOHOLS, PHENOLS & ETHERS"
            accentClass="text-[#047857] dark:text-emerald-400"
            title={
              <>
                Phenoxide Ion Resonance (<MathTex tex="\text{C}_6\text{H}_5\text{O}^-" />) &amp; Nitrophenol Hydrogen Bonding
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Delocalised Ortho/Para Charge
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  π-Conjugation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#047857] dark:border-emerald-400 inline-block" />
                  H-Bonding
                </span>
              </>
            }
            caption="Left: Phenoxide ion disperses negative charge across oxygen and the two ortho plus one para carbons (pKₐ ≈ 10), making phenol a million times more acidic than ethanol (pKₐ ≈ 16). Right: Intramolecular H-bonding makes o-nitrophenol a discrete steam-volatile monomer, whereas intermolecular H-bonding associates p-nitrophenol molecules and elevates its boiling point."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* LEFT PANEL: Phenoxide Ion Resonance */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#047857] dark:text-emerald-400">
                    A. Phenoxide Resonance (I–IV)
                  </span>
                  <span className="font-mono text-[10px] text-[#C2410C] dark:text-amber-400 font-semibold">
                    Phenol pKₐ ≈ 10 ≪ Ethanol pKₐ ≈ 16
                  </span>
                </div>
                <svg viewBox="0 0 368 215" className="w-full h-auto" role="img" aria-label="Resonance structures I to IV of phenoxide ion showing negative charge delocalised over ortho and para carbons">
                  {forms.map((f, idx) => {
                    const cy = 96;
                    return (
                      <g key={f.label}>
                        {idx > 0 && (
                          <text x={f.cx - 44} y={cy + 4} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[13px]">
                            ↔
                          </text>
                        )}

                        {/* C–O or C=O bond */}
                        {f.oxygenDouble ? (
                          <>
                            <line x1={f.cx - 2.2} y1={cy - 20} x2={f.cx - 2.2} y2={cy - 38} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <line x1={f.cx + 2.2} y1={cy - 20} x2={f.cx + 2.2} y2={cy - 38} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                          </>
                        ) : (
                          <line x1={f.cx} y1={cy - 20} x2={f.cx} y2={cy - 38} className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                        )}

                        {/* Oxygen atom */}
                        <text x={f.cx} y={cy - 44} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                          O{f.chargePos === 'O' ? '⁻' : ''}
                        </text>

                        {/* Benzene hexagon */}
                        <polygon
                          points={hexPts(f.cx, cy, 20)}
                          fill="none"
                          className="stroke-stone-700 dark:stroke-stone-300"
                          strokeWidth="1.7"
                        />

                        {/* Inner pi bonds & charge markers */}
                        {f.chargePos === 'O' && (
                          <circle cx={f.cx} cy={cy} r="11.5" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.35" />
                        )}
                        {f.chargePos === 'orthoL' && (
                          <>
                            <line x1={f.cx + 12.5} y1={cy - 6.5} x2={f.cx + 12.5} y2={cy + 6.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <line x1={f.cx - 11} y1={cy + 8.5} x2={f.cx - 1} y2={cy + 14.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <circle cx={f.cx - 21} cy={cy - 10} r="6.5" className="fill-[#C2410C]/15 dark:fill-amber-400/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />
                            <text x={f.cx - 21} y={cy - 6.8} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                              −
                            </text>
                          </>
                        )}
                        {f.chargePos === 'para' && (
                          <>
                            <line x1={f.cx - 12.5} y1={cy - 6.5} x2={f.cx - 12.5} y2={cy + 6.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <line x1={f.cx + 12.5} y1={cy - 6.5} x2={f.cx + 12.5} y2={cy + 6.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <circle cx={f.cx} cy={cy + 25} r="6.5" className="fill-[#C2410C]/15 dark:fill-amber-400/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />
                            <text x={f.cx} y={cy + 28.2} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                              −
                            </text>
                          </>
                        )}
                        {f.chargePos === 'orthoR' && (
                          <>
                            <line x1={f.cx - 12.5} y1={cy - 6.5} x2={f.cx - 12.5} y2={cy + 6.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <line x1={f.cx + 11} y1={cy + 8.5} x2={f.cx + 1} y2={cy + 14.5} className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
                            <circle cx={f.cx + 21} cy={cy - 10} r="6.5" className="fill-[#C2410C]/15 dark:fill-amber-400/20 stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />
                            <text x={f.cx + 21} y={cy - 6.8} textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                              −
                            </text>
                          </>
                        )}

                        <text x={f.cx} y="143" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                          {f.label}
                        </text>
                        <text x={f.cx} y="156" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                          {f.sub}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom comparison banner */}
                  <rect x="10" y="170" width="348" height="36" rx="2" className="fill-[#047857]/8 dark:fill-emerald-500/10 stroke-[#047857]/35 dark:stroke-emerald-500/35" strokeWidth="1" />
                  <text x="184" y="185" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-bold">
                    Phenoxide (C₆H₅O⁻): Charge delocalised → Highly Stable
                  </text>
                  <text x="184" y="199" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.5px]">
                    Ethoxide (C₂H₅O⁻): +I effect intensifies O⁻ → Less Stable
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: o-Nitrophenol vs p-Nitrophenol H-Bonding */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    B. Nitrophenol H-Bonding Contrast
                  </span>
                  <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    Steam Distillation Separation
                  </span>
                </div>
                <svg viewBox="0 0 368 215" className="w-full h-auto" role="img" aria-label="Intramolecular hydrogen bonding in ortho-nitrophenol versus intermolecular hydrogen bonding in para-nitrophenol">
                  {/* Divider */}
                  <line x1="168" y1="8" x2="168" y2="206" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" strokeDasharray="3 3" />

                  {/* LEFT SUBPANEL: o-Nitrophenol (Intramolecular) */}
                  <text x="84" y="20" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
                    o-Nitrophenol
                  </text>
                  <text x="84" y="33" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                    Intramolecular H-Bond
                  </text>

                  {/* Benzene ring for o-nitrophenol */}
                  <polygon points={hexPts(66, 112, 23)} fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <circle cx="66" cy="112" r="13.5" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.3" />

                  {/* Top -O-H group */}
                  <line x1="66" y1="89" x2="66" y2="70" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="66" y="65" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
                    O
                  </text>
                  <line x1="73" y1="62" x2="96" y2="62" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <text x="103" y="66" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
                    H
                  </text>

                  {/* Ortho -NO2 group attached at upper-right vertex (85.9, 100.5) */}
                  <line x1="86" y1="100.5" x2="108" y2="95" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="117" y="99" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                    N
                  </text>
                  {/* N=O pointing toward H */}
                  <line x1="121" y1="89" x2="127" y2="73" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
                  <line x1="125" y1="90" x2="131" y2="74" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
                  <text x="133" y="67" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
                    O
                  </text>
                  {/* N->O pointing lower right */}
                  <line x1="124" y1="103" x2="138" y2="115" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.5" />
                  <text x="145" y="124" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                    O⁻
                  </text>

                  {/* Dashed intramolecular H-bond between H (109, 62) and O (126, 62) */}
                  <line x1="110" y1="62" x2="126" y2="62" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.2" strokeDasharray="3 2.5" />
                  <text x="117" y="51" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.8px] font-bold">
                    Chelate Ring
                  </text>

                  {/* o-Nitrophenol Badge */}
                  <rect x="12" y="156" width="144" height="44" rx="2" className="fill-[#047857]/10 dark:fill-emerald-500/12 stroke-[#047857]/40 dark:stroke-emerald-400/40" strokeWidth="1" />
                  <text x="84" y="173" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                    Discrete Monomer
                  </text>
                  <text x="84" y="188" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Lower b.p. • Steam Volatile
                  </text>

                  {/* RIGHT SUBPANEL: p-Nitrophenol (Intermolecular Chain) */}
                  <text x="270" y="20" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                    p-Nitrophenol
                  </text>
                  <text x="270" y="33" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                    Intermolecular H-Bond Chain
                  </text>

                  {/* Molecule 1 (Horizontal orientation: HO - Ring - NO2) */}
                  <text x="185" y="96" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-bold">
                    HO
                  </text>
                  <line x1="194" y1="93" x2="204" y2="93" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <polygon points={hexPts(220, 93, 16)} fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <circle cx="220" cy="93" r="9.5" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.15" />
                  <line x1="234" y1="93" x2="245" y2="93" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <text x="257" y="96" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
                    NO₂
                  </text>

                  {/* Intermolecular dashed H-bond linking Molecule 1 NO2 to Molecule 2 H-O */}
                  <line x1="269" y1="93" x2="288" y2="93" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.2" strokeDasharray="3 2.5" />
                  <text x="278" y="81" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                    H-Bond
                  </text>

                  {/* Molecule 2 */}
                  <text x="297" y="96" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                    H–O
                  </text>
                  <line x1="308" y1="93" x2="316" y2="93" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <polygon points={hexPts(332, 93, 16)} fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                  <circle cx="332" cy="93" r="9.5" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.15" />
                  <text x="357" y="96" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-bold">
                    ···
                  </text>

                  {/* Chain annotation */}
                  <text x="270" y="130" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Para groups too far apart for chelation
                  </text>
                  <text x="270" y="142" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    → Molecules link into extended network
                  </text>

                  {/* p-Nitrophenol Badge */}
                  <rect x="182" y="156" width="174" height="44" rx="2" className="fill-[#C2410C]/10 dark:fill-amber-500/12 stroke-[#C2410C]/40 dark:stroke-amber-400/40" strokeWidth="1" />
                  <text x="269" y="173" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[8.8px] font-bold">
                    Associated Molecules
                  </text>
                  <text x="269" y="188" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Higher b.p. • Less Steam Volatile
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II · TEMPERATURE-CONTROLLED ETHANOL DEHYDRATION FORK (443 K vs 413 K) */}
          <PlateShell
            plateLabel="PLATE II · CLASS XII · CH 07 CHEMIOSELECTIVE DEHYDRATION"
            accentClass="text-[#C2410C] dark:text-amber-400"
            title={
              <>
                Temperature-Controlled Dehydration of Ethanol (<MathTex tex="443\text{ K}" /> vs. <MathTex tex="413\text{ K}" />)
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  443 K: Intramolecular Elimination (Ethene)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                  413 K: Bimolecular Sₙ2 Substitution (Diethyl Ether)
                </span>
              </>
            }
            caption="With concentrated H₂SO₄, ethanol first protonates into the ethyl oxonium ion. Heating to 443 K drives intramolecular loss of water and β-proton elimination to give ethene, whereas moderating the temperature to 413 K with excess ethanol directs Sₙ2 nucleophilic attack by a second ethanol molecule to produce ethoxyethane."
          >
            <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
              <svg viewBox="0 0 740 278" className="w-full h-auto" role="img" aria-label="Schematic fork diagram comparing ethanol dehydration with concentrated sulfuric acid at 443 K giving ethene versus 413 K with excess ethanol giving diethyl ether">
                <defs>
                  <marker id="ch7-arrow-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-stone-600 dark:fill-stone-400" />
                  </marker>
                  <marker id="ch7-arrow-terra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-[#C2410C] dark:fill-amber-400" />
                  </marker>
                  <marker id="ch7-arrow-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                  </marker>
                </defs>

                {/* STEP 1: Starting Substrate Box */}
                <rect x="14" y="88" width="152" height="72" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.5" />
                <text x="90" y="109" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] uppercase tracking-wider">
                  Starting Alcohol
                </text>
                <text x="90" y="128" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[12px] font-bold">
                  CH₃CH₂OH
                </text>
                <text x="90" y="146" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-semibold">
                  + Conc. H₂SO₄ (H⁺)
                </text>

                {/* Arrow to Common Intermediate */}
                <line x1="166" y1="124" x2="218" y2="124" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" markerEnd="url(#ch7-arrow-slate)" />
                <text x="192" y="115" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                  Step 1
                </text>
                <text x="192" y="139" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                  Fast H⁺
                </text>

                {/* COMMON INTERMEDIATE: Ethyl Oxonium Ion */}
                <rect x="224" y="88" width="154" height="72" rx="3" className="fill-[#047857]/8 dark:fill-emerald-500/10 stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" />
                <text x="301" y="108" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] uppercase tracking-wider font-bold">
                  Common Intermediate
                </text>
                <text x="301" y="128" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[12px] font-bold">
                  CH₃CH₂–O⁺H₂
                </text>
                <text x="301" y="146" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.5px]">
                  Ethyl Oxonium Ion
                </text>

                {/* UPPER FORK: 443 K -> ETHENE */}
                <path d="M 378 110 C 414 110, 416 56, 466 56" fill="none" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2.2" markerEnd="url(#ch7-arrow-terra)" />
                <rect x="386" y="18" width="118" height="30" rx="2" className="fill-[#C2410C]/12 dark:fill-amber-400/15 stroke-[#C2410C]/50 dark:stroke-amber-400/50" strokeWidth="1" />
                <text x="445" y="31" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[9.5px] font-bold">
                  443 K (170 °C)
                </text>
                <text x="445" y="43" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8px]">
                  Excess Conc. H₂SO₄
                </text>

                {/* Upper Product Card: Ethene */}
                <rect x="474" y="18" width="252" height="84" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.8" />
                <text x="600" y="37" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] uppercase tracking-wider font-bold">
                  Intramolecular Elimination (E1 / E2)
                </text>
                <text x="600" y="59" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                  CH₂=CH₂  +  H₂O
                </text>
                <text x="600" y="76" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                  Ethene (Alkene)
                </text>
                <text x="600" y="92" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                  Loss of H₂O (RDS) → Carbocation → −H⁺
                </text>

                {/* LOWER FORK: 413 K -> DIETHYL ETHER */}
                <path d="M 378 138 C 414 138, 416 186, 466 186" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.2" markerEnd="url(#ch7-arrow-cobalt)" />
                <rect x="386" y="196" width="118" height="30" rx="2" className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/15 stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50" strokeWidth="1" />
                <text x="445" y="209" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                  413 K (140 °C)
                </text>
                <text x="445" y="221" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8px]">
                  Excess C₂H₅OH
                </text>

                {/* Lower Product Card: Diethyl Ether */}
                <rect x="474" y="142" width="252" height="84" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
                <text x="600" y="161" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] uppercase tracking-wider font-bold">
                  Bimolecular Nucleophilic Substitution (Sₙ2)
                </text>
                <text x="600" y="183" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                  C₂H₅–O–C₂H₅  +  H₂O
                </text>
                <text x="600" y="200" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
                  Ethoxyethane (Diethyl Ether)
                </text>
                <text x="600" y="216" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                  2nd C₂H₅OH attacks oxonium ion → −H⁺
                </text>

                {/* Bottom Board Rule Strip */}
                <rect x="14" y="242" width="712" height="28" rx="2" className="fill-stone-100 dark:fill-[#181A1F] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="370" y="260" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.8px] font-semibold">
                  CBSE LIMITATION: Acid-catalysed ether synthesis (413 K) works only for 1° alcohols; 2° and 3° alcohols undergo elimination to alkenes!
                </text>
              </svg>
            </div>
          </PlateShell>
        </div>
      );
    }

    /* CH 08 · ALDEHYDES, KETONES & CARBOXYLIC ACIDS (Plate I: Nucleophilic Addition & Reactivity Scale; Plate II: Carboxylate Resonance & Cyclic Dimer) */
    case 'nucleophilic-addition-carbonyl': {
      const reactivityBars = [
        { formula: 'HCHO', name: 'Methanal', w: 230, tag: '0 steric · 0 (+I)', color: '#047857' },
        { formula: 'CH₃CHO', name: 'Ethanal', w: 184, tag: '1 alkyl (+I)', color: '#1D4ED8' },
        { formula: 'CH₃COCH₃', name: 'Propanone', w: 136, tag: '2 alkyl (+I) + steric', color: '#D97706' },
        { formula: 'PhCHO', name: 'Benzaldehyde', w: 96, tag: '+M ring resonance', color: '#C2410C' },
        { formula: 'PhCOCH₃', name: 'Acetophenone', w: 60, tag: '+M + (+I) + bulky', color: '#64748B' },
      ];

      return (
        <div className="space-y-6">
          {/* PLATE I · NUCLEOPHILIC ADDITION & CARBONYL REACTIVITY SCALE */}
          <PlateShell
            plateLabel="PLATE I · CLASS XII · CH 08 ALDEHYDES, KETONES & CARBOXYLIC ACIDS"
            accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
            title={
              <>
                Nucleophilic Addition to Carbonyl (<MathTex tex="sp^2 \to sp^3" />) &amp; Reactivity Scale
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Electrophilic C(δ+)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#047857] dark:bg-emerald-400 inline-block" />
                  Perpendicular Nu⁻ Attack
                </span>
              </>
            }
            caption="Left: Nucleophiles attack the electrophilic planar sp² carbonyl carbon (120°) perpendicular to the C=O plane in the slow rate-determining step to give a tetrahedral sp³ alkoxide (109.5°), which rapidly protonates. Right: Reactivity drops sharply across HCHO > CH₃CHO > CH₃COCH₃ > PhCHO > PhCOCH₃ as steric hindrance, +I donation, and ring resonance increase."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* LEFT PANEL: Planar sp2 -> Tetrahedral sp3 Mechanism */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    A. Perpendicular Nucleophilic Attack
                  </span>
                  <span className="font-mono text-[10px] text-[#C2410C] dark:text-amber-400 font-semibold">
                    120° (sp²) → 109.5° (sp³)
                  </span>
                </div>
                <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label="Nucleophilic addition mechanism converting planar sp2 carbonyl carbon at 120 degrees into tetrahedral sp3 alkoxide intermediate and addition product">
                  <defs>
                    <marker id="ch8-nu-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                    </marker>
                    <marker id="ch8-step-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                  </defs>

                  {/* BOX 1: Planar sp2 Carbonyl */}
                  <rect x="6" y="16" width="110" height="150" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
                  <text x="61" y="33" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                    1. PLANAR sp²
                  </text>
                  <text x="61" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                    120° Trigonal
                  </text>

                  {/* C=O */}
                  <text x="58" y="96" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    C
                  </text>
                  <text x="58" y="109" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    δ+
                  </text>
                  <line x1="68" y1="88" x2="90" y2="88" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <line x1="68" y1="94" x2="90" y2="94" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="100" y="96" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    O
                  </text>
                  <text x="100" y="81" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                    δ−
                  </text>

                  {/* R and R' substituents */}
                  <line x1="48" y1="86" x2="31" y2="70" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="23" y="68" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R
                  </text>
                  <line x1="48" y1="98" x2="31" y2="114" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="23" y="123" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R&apos;
                  </text>

                  {/* Perpendicular Nu- attack */}
                  <text x="61" y="154" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
                    :Nu⁻
                  </text>
                  <line x1="61" y1="140" x2="61" y2="116" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#ch8-nu-arr)" />

                  {/* Arrow 1 -> 2 */}
                  <line x1="118" y1="92" x2="138" y2="92" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#ch8-step-arr)" />
                  <text x="128" y="82" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                    Slow
                  </text>
                  <text x="128" y="106" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.2px]">
                    RDS
                  </text>

                  {/* BOX 2: Tetrahedral Alkoxide */}
                  <rect x="142" y="16" width="106" height="150" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-[#C2410C]/45 dark:stroke-amber-400/45" strokeWidth="1.3" />
                  <text x="195" y="33" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                    2. ALKOXIDE
                  </text>
                  <text x="195" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                    Tetrahedral sp³
                  </text>

                  <text x="192" y="96" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    C
                  </text>
                  <line x1="201" y1="91" x2="222" y2="91" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="234" y="96" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[12px] font-bold">
                    O⁻
                  </text>
                  <line x1="192" y1="103" x2="192" y2="128" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.8" />
                  <text x="192" y="142" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    Nu
                  </text>
                  <line x1="183" y1="86" x2="164" y2="70" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="156" y="68" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R
                  </text>
                  <line x1="183" y1="98" x2="164" y2="114" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="156" y="123" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R&apos;
                  </text>

                  {/* Arrow 2 -> 3 */}
                  <line x1="250" y1="92" x2="270" y2="92" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#ch8-step-arr)" />
                  <text x="260" y="82" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.5px] font-bold">
                    +H⁺
                  </text>
                  <text x="260" y="106" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.2px]">
                    Fast
                  </text>

                  {/* BOX 3: Addition Product */}
                  <rect x="274" y="16" width="100" height="150" rx="3" className="fill-white dark:fill-[#1A1C21] stroke-[#047857]/45 dark:stroke-emerald-400/45" strokeWidth="1.3" />
                  <text x="324" y="33" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                    3. PRODUCT
                  </text>
                  <text x="324" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                    109.5° Adduct
                  </text>

                  <text x="316" y="96" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    C
                  </text>
                  <line x1="325" y1="91" x2="342" y2="91" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="357" y="96" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    OH
                  </text>
                  <line x1="316" y1="103" x2="316" y2="128" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.8" />
                  <text x="316" y="142" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    Nu
                  </text>
                  <line x1="307" y1="86" x2="292" y2="70" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="285" y="68" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R
                  </text>
                  <line x1="307" y1="98" x2="292" y2="114" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                  <text x="285" y="123" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
                    R&apos;
                  </text>

                  {/* Bottom takeaway bar */}
                  <rect x="6" y="178" width="368" height="32" rx="2" className="fill-[#1D4ED8]/8 dark:fill-[#60A5FA]/10 stroke-[#1D4ED8]/35 dark:stroke-[#60A5FA]/35" strokeWidth="1" />
                  <text x="190" y="198" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-semibold">
                    Aldehydes react faster than Ketones (Less Steric Hindrance + Lower +I Effect)
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: Reactivity Ladder */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#047857] dark:text-emerald-400">
                    B. Nucleophilic Reactivity Ladder
                  </span>
                  <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    Most → Least Reactive
                  </span>
                </div>
                <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label="Reactivity ladder comparing HCHO, CH3CHO, CH3COCH3, PhCHO, and PhCOCH3 toward nucleophilic addition">
                  {reactivityBars.map((item, idx) => {
                    const y = 14 + idx * 33;
                    return (
                      <g key={item.formula}>
                        {/* Rank + Formula on left */}
                        <text x="8" y={y + 15} className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                          {idx + 1}. {item.formula}
                        </text>
                        <text x="8" y={y + 26} className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.6px]">
                          {item.name}
                        </text>

                        {/* Bar track */}
                        <rect x="96" y={y + 4} width="276" height="20" rx="2" className="fill-stone-200/70 dark:fill-[#1D2026]" />
                        {/* Filled reactivity bar */}
                        <rect x="96" y={y + 4} width={item.w} height="20" rx="2" fill={item.color} fillOpacity="0.86" />
                        {/* Tag inside or right of bar */}
                        <text
                          x={item.w > 120 ? 104 : 96 + item.w + 6}
                          y={y + 17.5}
                          className={
                            item.w > 120
                              ? 'fill-white font-mono text-[8.2px] font-semibold'
                              : 'fill-stone-700 dark:fill-stone-300 font-mono text-[8.2px] font-semibold'
                          }
                        >
                          {item.tag}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom trend summary */}
                  <rect x="8" y="182" width="364" height="28" rx="2" className="fill-stone-100 dark:fill-[#181A1F] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                  <text x="190" y="200" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.6px] font-bold">
                    HCHO &gt; CH₃CHO &gt; CH₃COCH₃ &gt; PhCHO &gt; PhCOCH₃
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II · EQUIVALENT RESONANCE OF CARBOXYLATE ION & CYCLIC DIMER */}
          <PlateShell
            plateLabel="PLATE II · CLASS XII · CH 08 CARBOXYLIC ACID STRUCTURE & ACIDITY"
            accentClass="text-[#047857] dark:text-emerald-400"
            title={
              <>
                Equivalent Resonance of Carboxylate Ion (<MathTex tex="\text{RCOO}^-" />) &amp; Cyclic H-Bonded Dimer
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
                  Equal Charge on Two Oxygens
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#047857] dark:border-emerald-400 inline-block" />
                  Cyclic Intermolecular H-Bonds
                </span>
              </>
            }
            caption="Left: Carboxylate ion shares its negative charge equally over two electronegative oxygen atoms in two equivalent resonance forms (pKₐ ≈ 4.7), making carboxylic acids far stronger acids than phenols (pKₐ ≈ 10). Right: Two carboxylic acid molecules lock into a cyclic H-bonded dimer even in the vapour phase, elevating boiling points above alcohols of comparable molar mass."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* LEFT PANEL: Equivalent Resonance of RCOO- */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#C2410C] dark:text-amber-400">
                    A. Equivalent Resonance (RCOO⁻)
                  </span>
                  <span className="font-mono text-[10px] text-[#047857] dark:text-emerald-400 font-semibold">
                    Equal C–O Bond Lengths
                  </span>
                </div>
                <svg viewBox="0 0 380 212" className="w-full h-auto" role="img" aria-label="Two equivalent resonance structures and resonance hybrid of carboxylate ion sharing negative charge equally across two oxygen atoms">
                  {/* Structure I */}
                  <text x="16" y="88" className="fill-stone-700 dark:fill-stone-300 font-mono text-[12px] font-bold">
                    R
                  </text>
                  <line x1="28" y1="84" x2="48" y2="84" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="58" y="88" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                    C
                  </text>
                  {/* Top C=O */}
                  <line x1="66" y1="77" x2="86" y2="57" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
                  <line x1="70" y1="81" x2="90" y2="61" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
                  <text x="98" y="55" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                    O
                  </text>
                  {/* Bottom C-O- */}
                  <line x1="68" y1="90" x2="88" y2="110" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="102" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">
                    O⁻
                  </text>
                  <text x="64" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-semibold">
                    Form I (Equivalent)
                  </text>

                  {/* Double-headed Resonance Arrow */}
                  <text x="134" y="88" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[15px] font-bold">
                    ↔
                  </text>

                  {/* Structure II */}
                  <text x="156" y="88" className="fill-stone-700 dark:fill-stone-300 font-mono text-[12px] font-bold">
                    R
                  </text>
                  <line x1="168" y1="84" x2="188" y2="84" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="198" y="88" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                    C
                  </text>
                  {/* Top C-O- */}
                  <line x1="208" y1="78" x2="228" y2="58" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="242" y="55" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">
                    O⁻
                  </text>
                  {/* Bottom C=O */}
                  <line x1="206" y1="91" x2="226" y2="111" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
                  <line x1="210" y1="87" x2="230" y2="107" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
                  <text x="238" y="122" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                    O
                  </text>
                  <text x="204" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-semibold">
                    Form II (Equivalent)
                  </text>

                  {/* Equivalence Sign */}
                  <text x="266" y="88" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[14px] font-bold">
                    ≡
                  </text>

                  {/* Resonance Hybrid */}
                  <text x="284" y="88" className="fill-stone-700 dark:fill-stone-300 font-mono text-[12px] font-bold">
                    R
                  </text>
                  <line x1="296" y1="84" x2="312" y2="84" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.9" />
                  <text x="322" y="88" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
                    C
                  </text>
                  {/* Partial double bonds */}
                  <line x1="330" y1="78" x2="348" y2="60" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.8" />
                  <line x1="334" y1="82" x2="352" y2="64" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x="362" y="55" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    O δ⁻
                  </text>
                  <line x1="330" y1="90" x2="348" y2="108" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.8" />
                  <line x1="334" y1="86" x2="352" y2="104" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x="362" y="122" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                    O δ⁻
                  </text>
                  <text x="330" y="144" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                    Hybrid
                  </text>

                  {/* Bottom comparison box */}
                  <rect x="10" y="160" width="360" height="42" rx="2" className="fill-[#047857]/8 dark:fill-emerald-500/10 stroke-[#047857]/35 dark:stroke-emerald-500/35" strokeWidth="1" />
                  <text x="190" y="177" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                    RCOOH (pKₐ ≈ 4.7) ≫ Phenol (pKₐ ≈ 10)
                  </text>
                  <text x="190" y="193" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Charge rests on 2 electronegative O atoms (not less electronegative C)
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: Cyclic H-Bonded Dimer of RCOOH */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E7E4DF] dark:border-[#2E323B]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    B. Cyclic H-Bonded Dimer (2 RCOOH)
                  </span>
                  <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    Vapour &amp; Aprotic Media
                  </span>
                </div>
                <svg viewBox="0 0 380 212" className="w-full h-auto" role="img" aria-label="Cyclic eight-membered hydrogen-bonded dimer of two carboxylic acid molecules">
                  {/* Left Acid Molecule: R - C(=O) - O - H */}
                  <text x="30" y="92" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[13px] font-bold">
                    R
                  </text>
                  <line x1="42" y1="88" x2="68" y2="88" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
                  <text x="80" y="92" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    C
                  </text>

                  {/* Left top C=O */}
                  <line x1="88" y1="79" x2="112" y2="55" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />
                  <line x1="93" y1="84" x2="117" y2="60" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />
                  <text x="128" y="54" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[13.5px] font-bold">
                    O
                  </text>

                  {/* Left bottom C-O-H */}
                  <line x1="90" y1="97" x2="114" y2="121" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
                  <text x="128" y="131" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    O
                  </text>
                  <line x1="140" y1="126" x2="164" y2="126" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="176" y="131" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">
                    H
                  </text>

                  {/* TOP H-BOND: Left O (140, 49) --- Right H (204, 49) */}
                  <line x1="142" y1="49" x2="196" y2="49" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.4" strokeDasharray="4 3" />
                  <text x="169" y="38" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
                    H-Bond
                  </text>

                  {/* BOTTOM H-BOND: Left H (188, 126) --- Right O (242, 126) */}
                  <line x1="188" y1="126" x2="240" y2="126" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.4" strokeDasharray="4 3" />
                  <text x="214" y="143" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
                    H-Bond
                  </text>

                  {/* Right Acid Molecule: H - O - C(=O) - R */}
                  <text x="206" y="54" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">
                    H
                  </text>
                  <line x1="217" y1="49" x2="241" y2="49" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="254" y="54" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    O
                  </text>
                  <line x1="266" y1="57" x2="290" y2="81" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />

                  {/* Right bottom O=C */}
                  <text x="254" y="131" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[13.5px] font-bold">
                    O
                  </text>
                  <line x1="264" y1="118" x2="288" y2="94" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />
                  <line x1="269" y1="123" x2="293" y2="99" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.9" />

                  <text x="301" y="92" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13.5px] font-bold">
                    C
                  </text>
                  <line x1="312" y1="88" x2="338" y2="88" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />
                  <text x="350" y="92" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[13px] font-bold">
                    R
                  </text>

                  {/* Center ring annotation */}
                  <text x="190" y="91" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px] font-semibold">
                    8-Membered Ring
                  </text>

                  {/* Bottom boiling point callout */}
                  <rect x="10" y="160" width="360" height="42" rx="2" className="fill-[#1D4ED8]/8 dark:fill-[#60A5FA]/10 stroke-[#1D4ED8]/35 dark:stroke-[#60A5FA]/35" strokeWidth="1" />
                  <text x="190" y="177" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.8px] font-bold">
                    Boiling Point: RCOOH &gt; Alcohols &gt; Aldehydes / Ketones
                  </text>
                  <text x="190" y="193" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    Stronger dual H-bonds per molecule pair persist even in vapour phase
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>
        </div>
      );
    }

    /* CH 09 · AMINES (2 Curatorial Plates: Gas vs. Aqueous Basicity + Benzenediazonium Synthetic Wheel) */
    case 'amine-basicity-diazonium': {
      const gasBars = [
        { label: 'R₃N', deg: '3°', rank: '#1', note: 'Three +I', h: 138, color: '#047857' },
        { label: 'R₂NH', deg: '2°', rank: '#2', note: 'Two +I', h: 108, color: '#1D4ED8' },
        { label: 'RNH₂', deg: '1°', rank: '#3', note: 'One +I', h: 78, color: '#C2410C' },
        { label: 'NH₃', deg: 'Ref', rank: '#4', note: 'Zero +I', h: 48, color: '#64748B' },
      ];

      const methylAq = [
        { label: '(CH₃)₂NH', deg: '2°', pkb: '3.27', h: 86, color: '#047857' },
        { label: 'CH₃NH₂', deg: '1°', pkb: '3.38', h: 78, color: '#1D4ED8' },
        { label: '(CH₃)₃N', deg: '3°', pkb: '4.22', h: 52, color: '#C2410C' },
        { label: 'NH₃', deg: 'Ref', pkb: '4.75', h: 36, color: '#64748B' },
      ];

      const ethylAq = [
        { label: '(C₂H₅)₂NH', deg: '2°', pkb: '3.00', h: 92, color: '#047857' },
        { label: '(C₂H₅)₃N', deg: '3°', pkb: '3.25', h: 82, color: '#1D4ED8' },
        { label: 'C₂H₅NH₂', deg: '1°', pkb: '3.29', h: 76, color: '#C2410C' },
        { label: 'NH₃', deg: 'Ref', pkb: '4.75', h: 36, color: '#64748B' },
      ];

      return (
        <div className="space-y-6">
          {/* PLATE I: BASICITY TRENDS OF AMINES (GAS VS. AQUEOUS PHASE) */}
          <PlateShell
            plateLabel="PLATE I · CLASS XII · CH 09 AMINES"
            accentClass="text-[#047857] dark:text-[#34D399]"
            title="Basicity Trends of Amines: Gas Phase vs. Aqueous Phase (NCERT pKᵦ Scale)"
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#047857] inline-block" />
                  Strongest (#1)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#1D4ED8] inline-block" />
                  Second (#2)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#C2410C] inline-block" />
                  Third (#3)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#DC2626] inline-block" />
                  Aniline (Resonance)
                </span>
              </>
            }
            caption={
              <span>
                In the gas phase, solvation is absent so only the electron-releasing <MathTex tex="+I" /> effect operates (<MathTex tex="3^\circ > 2^\circ > 1^\circ > \text{NH}_3" />). In water, <MathTex tex="+I" /> donation, H-bond hydration of the conjugate ammonium cation, and steric crowding balance so <MathTex tex="2^\circ" /> amines win in both series while <strong>Aniline</strong> (<MathTex tex="\text{p}K_b = 9.38" />) falls far below due to lone-pair delocalisation into the benzene ring.
              </span>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* LEFT PANEL: GAS PHASE (+I ONLY) */}
              <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (a) Gas Phase (+I Effect Only)
                  </span>
                  <span className="text-[10.5px] font-mono font-semibold text-[#047857] dark:text-emerald-400">
                    3° &gt; 2° &gt; 1° &gt; NH₃
                  </span>
                </div>
                <svg
                  viewBox="0 0 340 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Gas phase basicity bar chart showing 3 degree greater than 2 degree greater than 1 degree greater than ammonia"
                >
                  <defs>
                    <marker id="amineGasArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                    </marker>
                  </defs>
                  {[52, 94, 136].map((y) => (
                    <line
                      key={y}
                      x1="44"
                      y1={y}
                      x2="326"
                      y2={y}
                      className="stroke-stone-300 dark:stroke-stone-700"
                      strokeWidth="0.8"
                      strokeDasharray="3 4"
                    />
                  ))}
                  <line x1="44" y1="184" x2="44" y2="18" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.5" markerEnd="url(#amineGasArrow)" />
                  <line x1="44" y1="184" x2="330" y2="184" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.5" markerEnd="url(#amineGasArrow)" />
                  <text
                    x="16"
                    y="104"
                    transform="rotate(-90 16 104)"
                    textAnchor="middle"
                    className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
                  >
                    Basic Strength ↑ (Proton Affinity)
                  </text>

                  {gasBars.map((b, i) => {
                    const x = 66 + i * 64;
                    const y = 184 - b.h;
                    return (
                      <g key={b.label}>
                        <rect x={x} y={y} width="40" height={b.h} rx="3" fill={b.color} fillOpacity="0.86" />
                        <text x={x + 20} y={y - 14} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                          {b.deg} ({b.rank})
                        </text>
                        <text x={x + 20} y={y - 4} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                          {b.note}
                        </text>
                        <text x={x + 20} y="201" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                          {b.label}
                        </text>
                      </g>
                    );
                  })}

                  <rect
                    x="46"
                    y="214"
                    width="280"
                    height="28"
                    rx="3"
                    className="fill-emerald-50/90 dark:fill-emerald-950/30 stroke-emerald-600/40 dark:stroke-emerald-500/40"
                    strokeWidth="1"
                  />
                  <text x="186" y="231" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-300 font-mono text-[8.8px] font-semibold">
                    No solvent → More R groups = Greater +I push on N lone pair
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: AQUEOUS PHASE (METHYL + ETHYL + ANILINE RESONANCE CALLOUT) */}
              <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (b) Aqueous Phase (+I + Solvation + Steric Balance)
                  </span>
                  <span className="text-[10.5px] font-mono font-semibold text-[#1D4ED8] dark:text-blue-400">
                    Lower pKᵦ = Stronger Base
                  </span>
                </div>
                <svg
                  viewBox="0 0 470 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Aqueous phase basicity comparison for methylamines, ethylamines, and aniline"
                >
                  {/* Methylamines Sub-chart (left half: x 14..228) */}
                  <rect
                    x="10"
                    y="6"
                    width="216"
                    height="156"
                    rx="3"
                    className="fill-white/70 dark:fill-[#17191E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                    strokeWidth="1"
                  />
                  <text x="118" y="22" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                    Methylamines: 2° &gt; 1° &gt; 3° &gt; NH₃
                  </text>
                  <line x1="20" y1="136" x2="216" y2="136" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
                  {methylAq.map((b, i) => {
                    const x = 26 + i * 47;
                    const y = 136 - b.h;
                    return (
                      <g key={`m-${b.label}`}>
                        <rect x={x} y={y} width="32" height={b.h} rx="2.5" fill={b.color} fillOpacity="0.86" />
                        <text x={x + 16} y={y - 12} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                          {b.deg}
                        </text>
                        <text x={x + 16} y={y - 3} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                          {b.pkb}
                        </text>
                        <text x={x + 16} y="150" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[7.6px] font-semibold">
                          {b.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Ethylamines Sub-chart (right half: x 240..460) */}
                  <rect
                    x="238"
                    y="6"
                    width="222"
                    height="156"
                    rx="3"
                    className="fill-white/70 dark:fill-[#17191E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                    strokeWidth="1"
                  />
                  <text x="349" y="22" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                    Ethylamines: 2° &gt; 3° &gt; 1° &gt; NH₃
                  </text>
                  <line x1="248" y1="136" x2="450" y2="136" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.2" />
                  {ethylAq.map((b, i) => {
                    const x = 254 + i * 49;
                    const y = 136 - b.h;
                    return (
                      <g key={`e-${b.label}`}>
                        <rect x={x} y={y} width="32" height={b.h} rx="2.5" fill={b.color} fillOpacity="0.86" />
                        <text x={x + 16} y={y - 12} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                          {b.deg}
                        </text>
                        <text x={x + 16} y={y - 3} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                          {b.pkb}
                        </text>
                        <text x={x + 16} y="150" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[7.4px] font-semibold">
                          {b.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Aniline Resonance Callout Banner */}
                  <rect
                    x="10"
                    y="172"
                    width="450"
                    height="72"
                    rx="4"
                    className="fill-red-50/90 dark:fill-red-950/30 stroke-red-600/50 dark:stroke-red-500/50"
                    strokeWidth="1.2"
                  />
                  {/* Mini Aniline scale bar */}
                  <rect x="24" y="216" width="24" height="16" rx="2" fill="#DC2626" fillOpacity="0.88" />
                  <text x="36" y="209" textAnchor="middle" className="fill-red-700 dark:fill-red-400 font-mono text-[8px] font-bold">
                    pK<tspan dy="2" fontSize="6">b</tspan><tspan dy="-2"> 9.38</tspan>
                  </text>
                  <text x="62" y="191" className="fill-red-800 dark:fill-red-300 font-mono text-[9.8px] font-bold">
                    WHY ANILINE (C₆H₅NH₂) SITS FAR BELOW ALIPHATIC AMINES:
                  </text>
                  <text x="62" y="208" className="fill-stone-700 dark:fill-stone-300 font-sans text-[9.2px]">
                    1. Lone pair on N delocalises over ortho &amp; para ring carbons (+M resonance) → less available for H⁺.
                  </text>
                  <text x="62" y="224" className="fill-stone-700 dark:fill-stone-300 font-sans text-[9.2px]">
                    2. Aniline has 5 resonance structures vs. only 2 Kekulé forms for Anilinium ion (C₆H₅NH₃⁺).
                  </text>
                  <text x="62" y="238" className="fill-red-700 dark:fill-red-400 font-mono text-[8.3px] font-semibold">
                    Result: pK<tspan dy="1.8" fontSize="6">b</tspan><tspan dy="-1.8"> (Aniline, 9.38) ≫ pK</tspan><tspan dy="1.8" fontSize="6">b</tspan><tspan dy="-1.8"> (CH₃NH₂, 3.38) → ~10⁶× weaker base!</tspan>
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: BENZENEDIAZONIUM CHLORIDE SYNTHETIC WHEEL */}
          <PlateShell
            plateLabel="PLATE II · CLASS XII · CH 09 AMINES"
            accentClass="text-[#B45309] dark:text-[#FBBF24]"
            title="Benzenediazonium Chloride (C₆H₅N₂⁺Cl⁻) Synthetic Wheel — 8 Board-Essential Transformations"
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#1D4ED8] inline-block" />
                  Sandmeyer / Gattermann
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#6D28D9] inline-block" />
                  Iodination / Balz–Schiemann
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#047857] inline-block" />
                  Reduction / Hydrolysis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#EA580C] inline-block" />
                  Azo Dye Coupling (N₂ Retained)
                </span>
              </>
            }
            caption={
              <span>
                Freshly prepared at <MathTex tex="273\text{–}278\text{ K}" /> via diazotisation of aniline, <MathTex tex="\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-" /> is the master hub of aromatic synthesis: the six top/left pathways expel <MathTex tex="\text{N}_2" /> gas to install <MathTex tex="\text{Cl, Br, I, F, H, OH}" />, whereas alkaline phenol and acidic aniline retain the diazo (<MathTex tex="\text{–N=N–}" />) bridge to form vivid orange and yellow azo dyes.
              </span>
            }
          >
            <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
              <svg
                viewBox="0 0 860 470"
                className="w-full h-auto"
                role="img"
                aria-label="Radial synthetic flowchart showing eight board-essential reactions of benzenediazonium chloride"
              >
                <defs>
                  <marker id="diazArrowBlue" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1D4ED8" />
                  </marker>
                  <marker id="diazArrowViolet" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#6D28D9" />
                  </marker>
                  <marker id="diazArrowEmerald" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#047857" />
                  </marker>
                  <marker id="diazArrowOrange" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#EA580C" />
                  </marker>
                  <marker id="diazArrowAmber" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#B45309" />
                  </marker>
                  <marker id="diazArrowSlate" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
                  </marker>
                </defs>

                {/* TOP SOURCE: DIAZOTISATION FEEDING INTO CENTER HUB */}
                <rect
                  x="316"
                  y="14"
                  width="228"
                  height="52"
                  rx="4"
                  className="fill-stone-100 dark:fill-[#1B1E24] stroke-stone-400 dark:stroke-stone-600"
                  strokeWidth="1.2"
                />
                <text x="430" y="34" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
                  Aniline (C₆H₅NH₂)
                </text>
                <text x="430" y="51" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.8px]">
                  NaNO₂ + 2 HCl · 273–278 K (0–5 °C)
                </text>
                <line
                  x1="430"
                  y1="66"
                  x2="430"
                  y2="176"
                  className="stroke-stone-500 dark:stroke-stone-400"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  markerEnd="url(#diazArrowSlate)"
                />
                <rect
                  x="375"
                  y="108"
                  width="110"
                  height="22"
                  rx="3"
                  className="fill-[#FBF9F6] dark:fill-[#121316] stroke-stone-300 dark:stroke-stone-700"
                  strokeWidth="1"
                />
                <text x="430" y="122" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.8px] font-semibold">
                  Diazotisation
                </text>

                {/* CENTER HUB: BENZENEDIAZONIUM CHLORIDE */}
                <rect
                  x="334"
                  y="182"
                  width="192"
                  height="92"
                  rx="6"
                  className="fill-amber-50 dark:fill-amber-950/35 stroke-[#B45309] dark:stroke-amber-400"
                  strokeWidth="2.2"
                />
                <text x="430" y="203" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8.5px] font-bold tracking-widest">
                  SYNTHETIC HUB
                </text>
                <text x="430" y="229" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[15px] font-bold">
                  C₆H₅N₂⁺Cl⁻
                </text>
                <text x="430" y="248" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-sans text-[9.5px] font-semibold">
                  Benzenediazonium Chloride
                </text>
                <text x="430" y="263" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                  Resonance-stabilised at 0–5 °C
                </text>

                {/* ====== 4 LEFT BRANCHES (HALOGENATIONS — N₂ LOST) ====== */}
                {/* 1. Sandmeyer -> PhCl */}
                <line x1="342" y1="186" x2="196" y2="62" stroke="#1D4ED8" strokeWidth="1.7" markerEnd="url(#diazArrowBlue)" />
                <rect x="208" y="106" width="114" height="22" rx="3" className="fill-blue-50 dark:fill-blue-950/60 stroke-blue-500/50" strokeWidth="1" />
                <text x="265" y="120" textAnchor="middle" className="fill-blue-800 dark:fill-blue-300 font-mono text-[8.8px] font-bold">
                  Cu₂Cl₂ / HCl
                </text>
                <rect x="14" y="20" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#1D4ED8] dark:stroke-blue-500" strokeWidth="1.4" />
                <text x="103" y="38" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[8.2px] font-bold">
                  SANDMEYER REACTION
                </text>
                <text x="103" y="56" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₅Cl (PhCl)
                </text>
                <text x="103" y="72" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  Chlorobenzene + N₂↑
                </text>

                {/* 2. Gattermann -> PhBr */}
                <line x1="334" y1="212" x2="196" y2="165" stroke="#1D4ED8" strokeWidth="1.7" markerEnd="url(#diazArrowBlue)" />
                <rect x="208" y="176" width="114" height="22" rx="3" className="fill-blue-50 dark:fill-blue-950/60 stroke-blue-500/50" strokeWidth="1" />
                <text x="265" y="190" textAnchor="middle" className="fill-blue-800 dark:fill-blue-300 font-mono text-[8.8px] font-bold">
                  Cu powder / HBr
                </text>
                <rect x="14" y="130" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#1D4ED8] dark:stroke-blue-500" strokeWidth="1.4" />
                <text x="103" y="148" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[8.2px] font-bold">
                  GATTERMANN REACTION
                </text>
                <text x="103" y="166" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₅Br (PhBr)
                </text>
                <text x="103" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  Bromobenzene + N₂↑
                </text>

                {/* 3. KI -> PhI */}
                <line x1="334" y1="244" x2="196" y2="291" stroke="#6D28D9" strokeWidth="1.7" markerEnd="url(#diazArrowViolet)" />
                <rect x="208" y="256" width="114" height="22" rx="3" className="fill-violet-50 dark:fill-violet-950/60 stroke-violet-500/50" strokeWidth="1" />
                <text x="265" y="270" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 font-mono text-[8.8px] font-bold">
                  KI (shake/warm)
                </text>
                <rect x="14" y="264" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#6D28D9] dark:stroke-violet-400" strokeWidth="1.4" />
                <text x="103" y="282" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-400 font-mono text-[8.2px] font-bold">
                  IODINATION (NO Cu)
                </text>
                <text x="103" y="300" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₅I (PhI)
                </text>
                <text x="103" y="316" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  Iodobenzene + KCl + N₂↑
                </text>

                {/* 4. HBF4 / Δ -> PhF */}
                <line x1="342" y1="270" x2="196" y2="394" stroke="#6D28D9" strokeWidth="1.7" markerEnd="url(#diazArrowViolet)" />
                <rect x="208" y="326" width="114" height="22" rx="3" className="fill-violet-50 dark:fill-violet-950/60 stroke-violet-500/50" strokeWidth="1" />
                <text x="265" y="340" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 font-mono text-[8.8px] font-bold">
                  HBF₄, then Δ
                </text>
                <rect x="14" y="374" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#6D28D9] dark:stroke-violet-400" strokeWidth="1.4" />
                <text x="103" y="392" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-400 font-mono text-[8.2px] font-bold">
                  BALZ–SCHIEMANN
                </text>
                <text x="103" y="410" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₅F (PhF)
                </text>
                <text x="103" y="426" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  Fluorobenzene + BF₃ + N₂↑
                </text>

                {/* ====== 4 RIGHT BRANCHES (REDUCTION, HYDROLYSIS & 2 AZO COUPLINGS) ====== */}
                {/* 5. H3PO2 / H2O -> Benzene */}
                <line x1="518" y1="186" x2="664" y2="62" stroke="#047857" strokeWidth="1.7" markerEnd="url(#diazArrowEmerald)" />
                <rect x="538" y="106" width="118" height="22" rx="3" className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-500/50" strokeWidth="1" />
                <text x="597" y="120" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                  H₃PO₂ + H₂O
                </text>
                <rect x="668" y="20" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.4" />
                <text x="757" y="38" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.2px] font-bold">
                  DEAMINATION (REDUCTION)
                </text>
                <text x="757" y="56" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₆ (Benzene)
                </text>
                <text x="757" y="72" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  + H₃PO₃ + HCl + N₂↑
                </text>

                {/* 6. Warm H2O -> Phenol */}
                <line x1="526" y1="212" x2="664" y2="165" stroke="#047857" strokeWidth="1.7" markerEnd="url(#diazArrowEmerald)" />
                <rect x="538" y="176" width="118" height="22" rx="3" className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-500/50" strokeWidth="1" />
                <text x="597" y="190" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-mono text-[8.8px] font-bold">
                  Warm H₂O (283 K)
                </text>
                <rect x="668" y="130" width="178" height="62" rx="4" className="fill-white dark:fill-[#1A1D24] stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.4" />
                <text x="757" y="148" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.2px] font-bold">
                  HYDROLYSIS
                </text>
                <text x="757" y="166" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold">
                  C₆H₅OH (Phenol)
                </text>
                <text x="757" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.8px]">
                  + HCl + N₂↑
                </text>

                {/* 7. Phenol / OH- -> Orange Azo Dye */}
                <line x1="526" y1="244" x2="664" y2="291" stroke="#EA580C" strokeWidth="1.7" markerEnd="url(#diazArrowOrange)" />
                <rect x="534" y="256" width="126" height="22" rx="3" className="fill-orange-50 dark:fill-orange-950/60 stroke-orange-500/50" strokeWidth="1" />
                <text x="597" y="270" textAnchor="middle" className="fill-orange-800 dark:fill-orange-300 font-mono text-[8.6px] font-bold">
                  Phenol / OH⁻ (pH 9–10)
                </text>
                <rect x="668" y="264" width="178" height="62" rx="4" className="fill-orange-50/70 dark:fill-orange-950/30 stroke-[#EA580C] dark:stroke-orange-400" strokeWidth="1.5" />
                <text x="757" y="282" textAnchor="middle" className="fill-[#EA580C] dark:fill-orange-400 font-mono text-[8.2px] font-bold">
                  ORANGE AZO DYE (N₂ KEPT)
                </text>
                <text x="757" y="300" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.6px] font-bold">
                  p-HO–C₆H₄–N=N–C₆H₅
                </text>
                <text x="757" y="316" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-sans text-[8.6px]">
                  p-Hydroxyazobenzene
                </text>

                {/* 8. Aniline / H+ -> Yellow Azo Dye */}
                <line x1="518" y1="270" x2="664" y2="394" stroke="#B45309" strokeWidth="1.7" markerEnd="url(#diazArrowAmber)" />
                <rect x="534" y="326" width="126" height="22" rx="3" className="fill-amber-50 dark:fill-amber-950/60 stroke-amber-500/50" strokeWidth="1" />
                <text x="597" y="340" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono text-[8.6px] font-bold">
                  Aniline / H⁺ (pH 4–5)
                </text>
                <rect x="668" y="374" width="178" height="62" rx="4" className="fill-amber-50/75 dark:fill-amber-950/30 stroke-[#B45309] dark:stroke-amber-400" strokeWidth="1.5" />
                <text x="757" y="392" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
                  YELLOW AZO DYE (N₂ KEPT)
                </text>
                <text x="757" y="410" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.6px] font-bold">
                  p-H₂N–C₆H₄–N=N–C₆H₅
                </text>
                <text x="757" y="426" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-sans text-[8.6px]">
                  p-Aminoazobenzene
                </text>

                {/* BOTTOM KEY STRIP */}
                <rect
                  x="248"
                  y="398"
                  width="364"
                  height="52"
                  rx="4"
                  className="fill-stone-100/90 dark:fill-[#1A1D24] stroke-stone-300 dark:stroke-stone-700"
                  strokeWidth="1"
                />
                <text x="430" y="418" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-bold">
                  BOARD BONUS: CuCN / KCN → C₆H₅CN (Sandmeyer Nitrile)
                </text>
                <text x="430" y="436" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-sans text-[8.8px]">
                  Best route to convert Aniline → Benzoic Acid (C₆H₅CN + H₃O⁺ → C₆H₅COOH)
                </text>
              </svg>
            </div>
          </PlateShell>
        </div>
      );
    }

    /* CH 10 · BIOMOLECULES (2 Curatorial Plates: D-Glucose Fischer vs. Haworth Anomers + Zwitterion/Peptide & DNA Pairing) */
    case 'glucose-pyranose': {
      const renderHaworth = (isBeta: boolean, title: string, mp: string, accent: string) => (
        <div className="bg-white/75 dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2E323B] p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
            <span className={`text-[11px] font-mono font-bold ${accent}`}>{title}</span>
            <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400">{mp}</span>
          </div>
          <svg viewBox="0 0 330 198" className="w-full h-auto" role="img" aria-label={`${title} Haworth projection`}>
            {/* Haworth Pyranose Hexagon: C5(88,68) — O(186,68) — C1(224,104) — C2(186,140) — C3(88,140) — C4(52,104) */}
            <polygon
              points="88,68 186,68 224,104 186,140 88,140 52,104"
              fill="none"
              className="stroke-stone-700 dark:stroke-stone-300"
              strokeWidth="1.9"
            />
            <polyline
              points="52,104 88,140 186,140 224,104"
              fill="none"
              className="stroke-[#1A1918] dark:stroke-[#F5F3EF]"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            {/* Ring Oxygen */}
            <circle cx="186" cy="68" r="10.5" className="fill-white dark:fill-[#17191E]" />
            <text x="186" y="72" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[12.5px] font-bold">
              O
            </text>

            {/* Carbon numbers */}
            <text x="210" y="108" textAnchor="end" className="fill-stone-400 font-mono text-[8px]">C1</text>
            <text x="180" y="133" textAnchor="middle" className="fill-stone-400 font-mono text-[8px]">C2</text>
            <text x="94" y="133" textAnchor="middle" className="fill-stone-400 font-mono text-[8px]">C3</text>
            <text x="64" y="108" textAnchor="start" className="fill-stone-400 font-mono text-[8px]">C4</text>
            <text x="95" y="81" textAnchor="middle" className="fill-stone-400 font-mono text-[8px]">C5</text>

            {/* C5: CH2OH up, H down */}
            <line x1="88" y1="68" x2="88" y2="36" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" />
            <text x="88" y="29" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
              CH₂OH (C6)
            </text>
            <line x1="88" y1="68" x2="88" y2="92" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
            <text x="88" y="103" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">H</text>

            {/* C4: H up, OH down */}
            <line x1="52" y1="104" x2="52" y2="78" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
            <text x="52" y="72" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">H</text>
            <line x1="52" y1="104" x2="52" y2="132" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" />
            <text x="52" y="144" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px]">OH</text>

            {/* C3: OH up, H down */}
            <line x1="88" y1="140" x2="88" y2="117" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" />
            <text x="88" y="113" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px]">OH</text>
            <line x1="88" y1="140" x2="88" y2="166" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
            <text x="88" y="178" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">H</text>

            {/* C2: H up, OH down */}
            <line x1="186" y1="140" x2="186" y2="117" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
            <text x="186" y="113" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">H</text>
            <line x1="186" y1="140" x2="186" y2="166" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.5" />
            <text x="186" y="178" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px]">OH</text>

            {/* C1 ANOMERIC CARBON HIGHLIGHT */}
            <circle
              cx="224"
              cy="104"
              r="14"
              className={
                isBeta
                  ? 'fill-[#047857]/12 stroke-[#047857] dark:stroke-emerald-400'
                  : 'fill-[#1D4ED8]/12 stroke-[#1D4ED8] dark:stroke-[#60A5FA]'
              }
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
            <line
              x1="224"
              y1="104"
              x2="224"
              y2="74"
              className={isBeta ? 'stroke-[#047857] dark:stroke-emerald-400' : 'stroke-stone-500 dark:stroke-stone-400'}
              strokeWidth={isBeta ? '2.2' : '1.3'}
            />
            <line
              x1="224"
              y1="104"
              x2="224"
              y2="134"
              className={!isBeta ? 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]' : 'stroke-stone-500 dark:stroke-stone-400'}
              strokeWidth={!isBeta ? '2.2' : '1.3'}
            />
            <text
              x="224"
              y="66"
              textAnchor="middle"
              className={`font-mono text-[10.5px] font-bold ${
                isBeta ? 'fill-[#047857] dark:fill-emerald-400' : 'fill-stone-500 dark:fill-stone-400'
              }`}
            >
              {isBeta ? 'OH' : 'H'}
            </text>
            <text
              x="224"
              y="148"
              textAnchor="middle"
              className={`font-mono text-[10.5px] font-bold ${
                !isBeta ? 'fill-[#1D4ED8] dark:fill-[#60A5FA]' : 'fill-stone-500 dark:fill-stone-400'
              }`}
            >
              {isBeta ? 'H' : 'OH'}
            </text>

            {/* Anomeric Callout */}
            <text
              x="282"
              y="98"
              textAnchor="middle"
              className={`font-mono text-[8.8px] font-bold ${
                isBeta ? 'fill-[#047857] dark:fill-emerald-400' : 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
              }`}
            >
              Anomeric C1
            </text>
            <text x="282" y="112" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              {isBeta ? '–OH UP (cis)' : '–OH DOWN'}
            </text>
            <text x="282" y="125" textAnchor="middle" className="fill-stone-400 dark:fill-stone-500 font-mono text-[7.8px]">
              {isBeta ? 'to C6' : '(trans to C6)'}
            </text>
          </svg>
        </div>
      );

      return (
        <div className="space-y-6">
          {/* PLATE I: D-GLUCOSE OPEN CHAIN VS. α/β-D-GLUCOPYRANOSE HAWORTH ANOMERS */}
          <PlateShell
            plateLabel="PLATE I · CLASS XII · CH 10 BIOMOLECULES"
            accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
            title={
              <>
                D-(+)-Glucose Open-Chain Fischer Projection vs. <MathTex tex="\alpha/\beta" />-D-(+)-Glucopyranose Haworth Rings
              </>
            }
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#C2410C] inline-block" />
                  D-Config (C5–OH Right)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#1D4ED8] inline-block" />
                  α-Anomer (C1–OH Down)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#047857] inline-block" />
                  β-Anomer (C1–OH Up)
                </span>
              </>
            }
            caption={
              <span>
                Intramolecular hemiacetal cyclisation between the <MathTex tex="\text{C}_5\text{–OH}" /> group (whose right-hand orientation defines the <strong>D-configuration</strong>) and the <MathTex tex="\text{C}_1" /> aldehyde creates two cyclic six-membered pyranose <strong>anomers</strong> differing exclusively at the <strong>anomeric carbon (<MathTex tex="\text{C}_1" />)</strong>: <MathTex tex="\alpha" />-D-(+)-glucopyranose (–OH down) and <MathTex tex="\beta" />-D-(+)-glucopyranose (–OH up).
              </span>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* LEFT PANEL: OPEN-CHAIN FISCHER PROJECTION OF D-(+)-GLUCOSE */}
              <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (a) Open-Chain D-(+)-Glucose (Fischer)
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#C2410C] dark:text-amber-400">
                    Aldohexose (C₆H₁₂O₆)
                  </span>
                </div>
                <svg
                  viewBox="0 0 330 285"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Open-chain Fischer projection of D-glucose highlighting C1 aldehyde, C5 OH on the right for D-configuration, and C6 primary alcohol"
                >
                  <defs>
                    <marker id="glucCyclArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
                    </marker>
                  </defs>

                  {/* Vertical Carbon Spine C1(y=40) to C6(y=244) at x=112 */}
                  <line x1="112" y1="48" x2="112" y2="232" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />

                  {/* C1 Aldehyde Badge */}
                  <rect
                    x="80"
                    y="18"
                    width="64"
                    height="26"
                    rx="4"
                    className="fill-blue-50 dark:fill-blue-950/50 stroke-[#1D4ED8] dark:stroke-blue-400"
                    strokeWidth="1.4"
                  />
                  <text x="112" y="35" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-300 font-mono text-[11px] font-bold">
                    CHO
                  </text>
                  <text x="66" y="35" textAnchor="end" className="fill-stone-400 font-mono text-[9px] font-semibold">C1</text>
                  <text x="154" y="29" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[8.5px] font-bold">
                    Aldehyde (C1)
                  </text>
                  <text x="154" y="41" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.2px]">
                    Br₂/H₂O → Gluconic acid
                  </text>

                  {/* C2 (H left, OH right) */}
                  <line x1="78" y1="80" x2="146" y2="80" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="70" y="84" textAnchor="end" className="fill-stone-600 dark:fill-stone-400 font-mono text-[10.5px]">H</text>
                  <text x="154" y="84" textAnchor="start" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold">OH</text>
                  <text x="36" y="84" textAnchor="end" className="fill-stone-400 font-mono text-[8.5px]">C2</text>

                  {/* C3 (OH left, H right) */}
                  <line x1="78" y1="120" x2="146" y2="120" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="70" y="124" textAnchor="end" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold">HO</text>
                  <text x="154" y="124" textAnchor="start" className="fill-stone-600 dark:fill-stone-400 font-mono text-[10.5px]">H</text>
                  <text x="36" y="124" textAnchor="end" className="fill-stone-400 font-mono text-[8.5px]">C3</text>

                  {/* C4 (H left, OH right) */}
                  <line x1="78" y1="160" x2="146" y2="160" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="70" y="164" textAnchor="end" className="fill-stone-600 dark:fill-stone-400 font-mono text-[10.5px]">H</text>
                  <text x="154" y="164" textAnchor="start" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold">OH</text>
                  <text x="36" y="164" textAnchor="end" className="fill-stone-400 font-mono text-[8.5px]">C4</text>

                  {/* C5 (H left, HIGHLIGHTED OH right — Defines D-Configuration) */}
                  <rect
                    x="146"
                    y="186"
                    width="34"
                    height="24"
                    rx="3"
                    className="fill-amber-100/90 dark:fill-amber-950/60 stroke-[#C2410C] dark:stroke-amber-400"
                    strokeWidth="1.4"
                  />
                  <line x1="78" y1="198" x2="146" y2="198" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="70" y="202" textAnchor="end" className="fill-stone-600 dark:fill-stone-400 font-mono text-[10.5px]">H</text>
                  <text x="163" y="202" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[10.5px] font-bold">OH</text>
                  <text x="36" y="202" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">C5</text>

                  {/* D-Config Callout & Cyclisation Arc */}
                  <text x="188" y="195" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.6px] font-bold">
                    D-Configuration
                  </text>
                  <text x="188" y="208" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.2px]">
                    (Lowest chiral C5–OH RIGHT)
                  </text>
                  <path
                    d="M 180 188 C 232 154, 232 76, 150 38"
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                    markerEnd="url(#glucCyclArrow)"
                  />
                  <text x="234" y="114" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
                    Hemiacetal
                  </text>
                  <text x="234" y="125" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
                    ring closure
                  </text>

                  {/* C6 Primary Alcohol */}
                  <rect
                    x="74"
                    y="232"
                    width="76"
                    height="24"
                    rx="4"
                    className="fill-emerald-50 dark:fill-emerald-950/40 stroke-[#047857] dark:stroke-emerald-400"
                    strokeWidth="1.3"
                  />
                  <text x="112" y="248" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-300 font-mono text-[10.5px] font-bold">
                    CH₂OH
                  </text>
                  <text x="66" y="248" textAnchor="end" className="fill-stone-400 font-mono text-[9px] font-semibold">C6</text>
                  <text x="158" y="243" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.4px] font-bold">
                    1° Alcohol (C6)
                  </text>
                  <text x="158" y="255" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.1px]">
                    Conc. HNO₃ → Saccharic acid
                  </text>

                  <text x="165" y="278" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                    Pentaacetate fails NH₂OH → proves cyclic ring (no free –CHO)
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: α- AND β-D-GLUCOPYRANOSE HAWORTH ANOMERS */}
              <div className="lg:col-span-7 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (b) Cyclic Haworth Anomers (Differ ONLY at C1)
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#047857] dark:text-emerald-400">
                    Anomeric Carbon = C1
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {renderHaworth(false, 'α-D-(+)-Glucopyranose', 'm.p. 419 K', 'text-[#1D4ED8] dark:text-[#60A5FA]')}
                  {renderHaworth(true, 'β-D-(+)-Glucopyranose', 'm.p. 423 K', 'text-[#047857] dark:text-emerald-400')}
                </div>
                <div className="px-3 py-2 bg-stone-100/90 dark:bg-[#1A1D24] border border-stone-200 dark:border-stone-700 text-[11px] font-mono text-stone-700 dark:text-stone-300 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>ANOMERS:</strong> Stereoisomers differing only in C1–OH configuration
                  </span>
                  <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                    Starch = α(1→4) · Cellulose = β(1→4)
                  </span>
                </div>
              </div>
            </div>
          </PlateShell>

          {/* PLATE II: ZWITTERION, PEPTIDE LINKAGE & DNA COMPLEMENTARY BASE PAIRING */}
          <PlateShell
            plateLabel="PLATE II · CLASS XII · CH 10 BIOMOLECULES"
            accentClass="text-[#047857] dark:text-[#34D399]"
            title="Amino Acid Zwitterion, Peptide Linkage (–CO–NH–) & DNA Double-Helix Base Pairing"
            legend={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#C2410C] inline-block" />
                  Peptide Bond (–CO–NH–)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#047857] inline-block" />
                  A = T (2 H-Bonds)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#1D4ED8] inline-block" />
                  G ≡ C (3 H-Bonds)
                </span>
              </>
            }
            caption={
              <span>
                In aqueous solution, <MathTex tex="\alpha" />-amino acids exist as amphoteric <strong>zwitterions</strong> and condense with loss of <MathTex tex="\text{H}_2\text{O}" /> to form covalent <strong>peptide linkages</strong>. In DNA, two antiparallel <MathTex tex="3'\text{–}5'" /> phosphodiester sugar-phosphate strands are zipped together by specific Watson–Crick hydrogen bonding (<MathTex tex="\text{A}=\text{T}" /> with 2 H-bonds and <MathTex tex="\text{G}\equiv\text{C}" /> with 3 H-bonds).
              </span>
            }
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* LEFT PANEL: ZWITTERION & PEPTIDE LINKAGE */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (a) Zwitterion &amp; Peptide Linkage (Gly–Ala)
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#C2410C] dark:text-amber-400">
                    Amphoteric Salt + Amide Bond
                  </span>
                </div>
                <svg
                  viewBox="0 0 430 268"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Zwitterion dipolar structure of an alpha amino acid and peptide linkage joining glycine and alanine"
                >
                  {/* TOP BOX: ZWITTERION EQUILIBRIUM */}
                  <rect
                    x="8"
                    y="8"
                    width="414"
                    height="108"
                    rx="4"
                    className="fill-white/80 dark:fill-[#17191E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                    strokeWidth="1"
                  />
                  <text x="20" y="25" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[9px] font-bold tracking-wider">
                    1. DIPOLAR ZWITTERION (INTERNAL PROTON TRANSFER)
                  </text>

                  {/* Neutral Amino Acid */}
                  <rect x="18" y="38" width="150" height="44" rx="4" className="fill-stone-100 dark:fill-[#1E2128] stroke-stone-300 dark:stroke-stone-700" strokeWidth="1" />
                  <text x="93" y="59" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.8px] font-bold">
                    H₂N–CH(R)–COOH
                  </text>
                  <text x="93" y="74" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.4px]">
                    Neutral α-Amino Acid
                  </text>

                  {/* Equilibrium symbol */}
                  <text x="195" y="65" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[17px] font-bold">
                    ⇌
                  </text>

                  {/* Zwitterion Box */}
                  <rect x="222" y="36" width="190" height="48" rx="4" className="fill-blue-50/90 dark:fill-blue-950/40 stroke-[#1D4ED8] dark:stroke-blue-400" strokeWidth="1.5" />
                  <text x="317" y="58" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-300 font-mono text-[11.2px] font-bold">
                    ⁺H₃N–CH(R)–COO⁻
                  </text>
                  <text x="317" y="75" textAnchor="middle" className="fill-blue-900 dark:fill-blue-200 font-sans text-[8.6px] font-semibold">
                    Zwitterion (Amphoteric · High m.p.)
                  </text>

                  <text x="215" y="105" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.3px]">
                    Reacts with both acids (via –COO⁻) &amp; bases (via –NH₃⁺) · Glycine (R = H) is optically inactive
                  </text>

                  {/* BOTTOM BOX: PEPTIDE LINKAGE (GLY–ALA) */}
                  <rect
                    x="8"
                    y="128"
                    width="414"
                    height="132"
                    rx="4"
                    className="fill-white/80 dark:fill-[#17191E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                    strokeWidth="1"
                  />
                  <text x="20" y="146" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold tracking-wider">
                    2. PEPTIDE BOND (–CO–NH–) FORMING GLYCYLALANINE (Gly–Ala)
                  </text>

                  {/* Glycine fragment */}
                  <text x="48" y="196" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                    H₂N
                  </text>
                  <line x1="66" y1="192" x2="88" y2="192" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="108" y="196" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                    CH₂
                  </text>
                  <line x1="126" y1="192" x2="152" y2="192" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />

                  {/* Highlighted Peptide Linkage Box */}
                  <rect
                    x="152"
                    y="160"
                    width="112"
                    height="58"
                    rx="5"
                    className="fill-orange-50/90 dark:fill-orange-950/40 stroke-[#C2410C] dark:stroke-amber-400"
                    strokeWidth="1.6"
                    strokeDasharray="4 2.5"
                  />
                  {/* C=O */}
                  <text x="176" y="196" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[12px] font-bold">
                    C
                  </text>
                  <line x1="173" y1="184" x2="173" y2="171" stroke="#C2410C" strokeWidth="1.6" />
                  <line x1="179" y1="184" x2="179" y2="171" stroke="#C2410C" strokeWidth="1.6" />
                  <text x="176" y="168" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[10.5px] font-bold">
                    O
                  </text>
                  {/* C-N bond */}
                  <line x1="186" y1="192" x2="218" y2="192" stroke="#C2410C" strokeWidth="2.2" />
                  {/* N-H */}
                  <text x="232" y="196" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[12px] font-bold">
                    N
                  </text>
                  <line x1="232" y1="199" x2="232" y2="208" stroke="#C2410C" strokeWidth="1.6" />
                  <text x="232" y="216" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[9.5px] font-bold">
                    H
                  </text>

                  {/* Alanine fragment */}
                  <line x1="244" y1="192" x2="274" y2="192" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="308" y="196" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.8px] font-bold">
                    CH(CH₃)
                  </text>
                  <line x1="342" y1="192" x2="362" y2="192" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.8" />
                  <text x="388" y="196" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                    COOH
                  </text>

                  {/* Labels beneath Gly–Ala */}
                  <text x="78" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    Glycine (N-term)
                  </text>
                  <text x="208" y="236" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                    Peptide Linkage (−H₂O)
                  </text>
                  <text x="348" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                    Alanine (C-term)
                  </text>
                  <text x="215" y="252" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-sans text-[8.3px]">
                    Covalent amide linkage survives denaturation (1° structure remains intact!)
                  </text>
                </svg>
              </div>

              {/* RIGHT PANEL: DNA DOUBLE-HELIX COMPLEMENTARY BASE PAIRING */}
              <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
                  <span className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    (b) DNA Complementary Base Pairing
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#047857] dark:text-emerald-400">
                    3&apos;–5&apos; Phosphodiester Backbone
                  </span>
                </div>
                <svg
                  viewBox="0 0 430 268"
                  className="w-full h-auto"
                  role="img"
                  aria-label="DNA double helix schematic showing antiparallel 5 prime to 3 prime sugar-phosphate backbones linked by A equals T two hydrogen bonds and G triple C three hydrogen bonds"
                >
                  {/* Strand Direction Headers */}
                  <text x="58" y="20" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[10px] font-bold">
                    5&apos; End
                  </text>
                  <text x="372" y="20" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    3&apos; End
                  </text>
                  <text x="215" y="20" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.8px] font-semibold">
                    WATSON–CRICK H-BOND PAIRING
                  </text>

                  {/* Left Sugar-Phosphate Backbone Rail */}
                  <line x1="58" y1="28" x2="58" y2="236" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="3" />
                  {/* Right Sugar-Phosphate Backbone Rail */}
                  <line x1="372" y1="28" x2="372" y2="236" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="3" />

                  {/* Phosphate Beads (alternating between rungs) */}
                  {[36, 86, 136, 186, 232].map((py) => (
                    <g key={`p-${py}`}>
                      <circle cx="58" cy={py} r="9" className="fill-amber-100 dark:fill-amber-950/80 stroke-[#B45309] dark:stroke-amber-400" strokeWidth="1.3" />
                      <text x="58" y={py + 3.2} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold">P</text>
                      <circle cx="372" cy={py} r="9" className="fill-amber-100 dark:fill-amber-950/80 stroke-[#B45309] dark:stroke-amber-400" strokeWidth="1.3" />
                      <text x="372" y={py + 3.2} textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold">P</text>
                    </g>
                  ))}

                  {/* 4 Complementary Base-Pair Rungs */}
                  {[
                    { y: 61, left: 'A', right: 'T', bonds: 2, label: '2 H-bonds', color: '#047857', bg: 'fill-emerald-50 dark:fill-emerald-950/50 stroke-[#047857] dark:stroke-emerald-400', textCls: 'fill-emerald-800 dark:fill-emerald-300' },
                    { y: 111, left: 'G', right: 'C', bonds: 3, label: '3 H-bonds', color: '#1D4ED8', bg: 'fill-blue-50 dark:fill-blue-950/50 stroke-[#1D4ED8] dark:stroke-blue-400', textCls: 'fill-blue-800 dark:fill-blue-300' },
                    { y: 161, left: 'T', right: 'A', bonds: 2, label: '2 H-bonds', color: '#047857', bg: 'fill-emerald-50 dark:fill-emerald-950/50 stroke-[#047857] dark:stroke-emerald-400', textCls: 'fill-emerald-800 dark:fill-emerald-300' },
                    { y: 211, left: 'C', right: 'G', bonds: 3, label: '3 H-bonds', color: '#1D4ED8', bg: 'fill-blue-50 dark:fill-blue-950/50 stroke-[#1D4ED8] dark:stroke-blue-400', textCls: 'fill-blue-800 dark:fill-blue-300' },
                  ].map((r) => (
                    <g key={`rung-${r.y}`}>
                      {/* Left Deoxyribose sugar box */}
                      <rect x="44" y={r.y - 11} width="28" height="22" rx="3" className="fill-stone-100 dark:fill-[#1F232C] stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
                      <text x="58" y={r.y + 3.5} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">dR</text>
                      {/* Link to Left Base */}
                      <line x1="72" y1={r.y} x2="94" y2={r.y} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                      {/* Left Base Pill */}
                      <rect x="94" y={r.y - 12} width="56" height="24" rx="4" className={r.bg} strokeWidth="1.3" />
                      <text x="122" y={r.y + 4} textAnchor="middle" className={`font-mono text-[11px] font-bold ${r.textCls}`}>
                        {r.left}
                      </text>

                      {/* Dashed Hydrogen Bonds */}
                      {r.bonds === 2 ? (
                        <>
                          <line x1="154" y1={r.y - 5} x2="276" y2={r.y - 5} stroke={r.color} strokeWidth="1.7" strokeDasharray="4 3" />
                          <line x1="154" y1={r.y + 5} x2="276" y2={r.y + 5} stroke={r.color} strokeWidth="1.7" strokeDasharray="4 3" />
                        </>
                      ) : (
                        <>
                          <line x1="154" y1={r.y - 7} x2="276" y2={r.y - 7} stroke={r.color} strokeWidth="1.6" strokeDasharray="4 3" />
                          <line x1="154" y1={r.y} x2="276" y2={r.y} stroke={r.color} strokeWidth="1.6" strokeDasharray="4 3" />
                          <line x1="154" y1={r.y + 7} x2="276" y2={r.y + 7} stroke={r.color} strokeWidth="1.6" strokeDasharray="4 3" />
                        </>
                      )}
                      {/* Centered H-bond Count Label */}
                      <rect x="180" y={r.y - 9} width="70" height="18" rx="3" className="fill-[#FBF9F6] dark:fill-[#121316]" />
                      <text x="215" y={r.y + 3.2} textAnchor="middle" className={`font-mono text-[8.4px] font-bold ${r.textCls}`}>
                        {r.label}
                      </text>

                      {/* Right Base Pill */}
                      <rect x="280" y={r.y - 12} width="56" height="24" rx="4" className={r.bg} strokeWidth="1.3" />
                      <text x="308" y={r.y + 4} textAnchor="middle" className={`font-mono text-[11px] font-bold ${r.textCls}`}>
                        {r.right}
                      </text>
                      {/* Link to Right Sugar */}
                      <line x1="336" y1={r.y} x2="358" y2={r.y} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                      {/* Right Deoxyribose sugar box */}
                      <rect x="358" y={r.y - 11} width="28" height="22" rx="3" className="fill-stone-100 dark:fill-[#1F232C] stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" />
                      <text x="372" y={r.y + 3.5} textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">dR</text>
                    </g>
                  ))}

                  {/* Vertical Spine Labels */}
                  <text x="18" y="136" transform="rotate(-90 18 136)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    3&apos;–5&apos; Phosphodiester Spine
                  </text>
                  <text x="414" y="136" transform="rotate(90 414 136)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                    Antiparallel 3&apos;–5&apos; Spine
                  </text>

                  {/* Bottom Ends & RNA Note */}
                  <text x="58" y="253" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-blue-400 font-mono text-[10px] font-bold">
                    3&apos; End
                  </text>
                  <text x="372" y="253" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                    5&apos; End
                  </text>
                  <text x="215" y="254" textAnchor="middle" className="fill-stone-600 dark:fill-stone-400 font-mono text-[8.2px]">
                    DNA: A=T, G≡C (2-Deoxyribose) · RNA: Uracil replaces T
                  </text>
                </svg>
              </div>
            </div>
          </PlateShell>
        </div>
      );
    }
  }
};
