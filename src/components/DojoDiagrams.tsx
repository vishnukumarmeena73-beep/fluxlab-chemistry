import React from 'react';
import { DojoDiagramId } from '../data/physicalChemNumericals';

interface DojoDiagramProps {
  diagramId: DojoDiagramId;
}

interface GalvanicCellProps {
  uid: string;
  title: string;
  anodeMetal: string;
  anodeIon: string;
  anodeOxidation: string;
  cathodeMetal: string;
  cathodeIon: string;
  cathodeReduction: string;
  voltmeterText: string;
  isShe?: boolean;
}

const GalvanicCellDiagram: React.FC<GalvanicCellProps> = ({
  uid,
  title,
  anodeMetal,
  anodeIon,
  anodeOxidation,
  cathodeMetal,
  cathodeIon,
  cathodeReduction,
  voltmeterText,
  isShe = false,
}) => {
  const eArrowId = `e-arrow-${uid}`;
  const gasArrowId = `gas-arrow-${uid}`;

  return (
    <svg
      viewBox="0 0 580 268"
      className="w-full h-auto max-w-[580px] mx-auto block"
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id={eArrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
        </marker>
        <marker
          id={gasArrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#047857] dark:fill-emerald-400" />
        </marker>
      </defs>

      {/* External Circuit Wire */}
      <polyline
        points="128,82 128,46 254,46"
        fill="none"
        className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
        strokeWidth="2"
      />
      <polyline
        points="326,46 452,46 452,82"
        fill="none"
        className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
        strokeWidth="2"
      />

      {/* Electron flow arrows */}
      <line
        x1="158"
        y1="32"
        x2="226"
        y2="32"
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.8"
        markerEnd={`url(#${eArrowId})`}
      />
      <text
        x="192"
        y="24"
        textAnchor="middle"
        className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
      >
        e⁻ flow
      </text>

      <line
        x1="354"
        y1="32"
        x2="422"
        y2="32"
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.8"
        markerEnd={`url(#${eArrowId})`}
      />
      <text
        x="388"
        y="24"
        textAnchor="middle"
        className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
      >
        e⁻ flow
      </text>

      {/* Voltmeter Pill */}
      <rect
        x="248"
        y="28"
        width="84"
        height="34"
        rx="17"
        className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="2"
      />
      <text
        x="290"
        y="49"
        textAnchor="middle"
        className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11.5px] font-bold"
      >
        {voltmeterText}
      </text>

      {/* Left Anode Beaker */}
      <rect
        x="54"
        y="108"
        width="172"
        height="122"
        rx="8"
        className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
        strokeWidth="1.8"
      />
      <rect
        x="56"
        y="138"
        width="168"
        height="90"
        rx="6"
        className="fill-amber-500/10 dark:fill-amber-400/12"
      />
      {/* Anode Badge */}
      <rect
        x="54"
        y="76"
        width="64"
        height="22"
        rx="11"
        className="fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/60 dark:stroke-amber-400/60"
        strokeWidth="1.2"
      />
      <text
        x="86"
        y="90.5"
        textAnchor="middle"
        className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold"
      >
        (−) Anode
      </text>

      {/* Anode Electrode Strip */}
      <rect
        x="114"
        y="80"
        width="28"
        height="112"
        rx="3"
        className="fill-stone-300 dark:fill-stone-600 stroke-stone-600 dark:stroke-stone-300"
        strokeWidth="1.5"
      />
      <text
        x="128"
        y="124"
        textAnchor="middle"
        className="fill-[#1A1918] dark:fill-white font-mono text-[11px] font-bold"
      >
        {anodeMetal}
      </text>

      <text
        x="140"
        y="214"
        textAnchor="middle"
        className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold"
      >
        {anodeIon}
      </text>
      <text
        x="140"
        y="252"
        textAnchor="middle"
        className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px]"
      >
        {anodeOxidation}
      </text>

      {/* Right Cathode Beaker */}
      <rect
        x="354"
        y="108"
        width="172"
        height="122"
        rx="8"
        className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
        strokeWidth="1.8"
      />
      <rect
        x="356"
        y="138"
        width="168"
        height="90"
        rx="6"
        className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/12"
      />
      {/* Cathode Badge */}
      <rect
        x="456"
        y="76"
        width="72"
        height="22"
        rx="11"
        className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
        strokeWidth="1.2"
      />
      <text
        x="492"
        y="90.5"
        textAnchor="middle"
        className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
      >
        (+) Cathode
      </text>

      {isShe ? (
        <>
          {/* SHE Glass Gas Tube + Pt Foil */}
          <path
            d="M 432 82 L 472 82 L 472 98 L 494 98 L 494 114 L 472 114 L 472 188 L 432 188 Z"
            className="fill-emerald-500/8 dark:fill-emerald-400/10 stroke-stone-500 dark:stroke-stone-300"
            strokeWidth="1.5"
          />
          {/* Pt Wire & Foil */}
          <line
            x1="452"
            y1="82"
            x2="452"
            y2="162"
            className="stroke-stone-600 dark:stroke-stone-300"
            strokeWidth="1.6"
          />
          <rect
            x="441"
            y="162"
            width="22"
            height="22"
            rx="2"
            className="fill-stone-700 dark:fill-stone-200 stroke-stone-900 dark:stroke-white"
            strokeWidth="1.2"
          />
          <text
            x="452"
            y="177"
            textAnchor="middle"
            className="fill-white dark:fill-[#121316] font-mono text-[9px] font-bold"
          >
            Pt
          </text>
          {/* H2 gas inlet */}
          <line
            x1="548"
            y1="106"
            x2="498"
            y2="106"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.8"
            markerEnd={`url(#${gasArrowId})`}
          />
          <text
            x="524"
            y="99"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
          >
            H₂ (1 bar)
          </text>
          {/* Gas bubbles */}
          <circle cx="445" cy="150" r="2.2" className="fill-[#047857]/60 dark:fill-emerald-400/70" />
          <circle cx="458" cy="144" r="2.5" className="fill-[#047857]/60 dark:fill-emerald-400/70" />
          <circle cx="449" cy="134" r="2" className="fill-[#047857]/60 dark:fill-emerald-400/70" />
        </>
      ) : (
        <>
          <rect
            x="438"
            y="80"
            width="28"
            height="112"
            rx="3"
            className="fill-stone-300 dark:fill-stone-600 stroke-stone-600 dark:stroke-stone-300"
            strokeWidth="1.5"
          />
          <text
            x="452"
            y="124"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-white font-mono text-[11px] font-bold"
          >
            {cathodeMetal}
          </text>
        </>
      )}

      <text
        x="440"
        y="214"
        textAnchor="middle"
        className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold"
      >
        {cathodeIon}
      </text>
      <text
        x="440"
        y="252"
        textAnchor="middle"
        className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px]"
      >
        {cathodeReduction}
      </text>

      {/* Salt Bridge U-Tube */}
      <path
        d="M 186 174 L 186 106 Q 186 92 200 92 L 380 92 Q 394 92 394 106 L 394 174"
        fill="none"
        className="stroke-stone-300 dark:stroke-stone-600"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M 186 174 L 186 106 Q 186 92 200 92 L 380 92 Q 394 92 394 106 L 394 174"
        fill="none"
        className="stroke-[#FAF8F6] dark:stroke-[#1B1D22]"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <text
        x="290"
        y="96"
        textAnchor="middle"
        className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold"
      >
        Salt Bridge
      </text>
    </svg>
  );
};

export const DojoDiagram: React.FC<DojoDiagramProps> = ({ diagramId }) => {
  if (diagramId === 'q31-table') {
    const rows = [
      { exp: '1', a: '0.1', b: '0.1', rate: '6.0 × 10⁻³' },
      { exp: '2', a: '0.3', b: '0.2', rate: '7.2 × 10⁻²' },
      { exp: '3', a: '0.3', b: '0.4', rate: '2.88 × 10⁻¹' },
      { exp: '4', a: '0.4', b: '0.1', rate: '2.40 × 10⁻²' },
    ];
    return (
      <div className="my-3 rounded-[18px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5 sm:p-4">
        <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
          Experimental Initial-Rate Data Table · 2A + B → C
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#E5E0D8] dark:border-[#2E323B]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
            <thead>
              <tr className="bg-[#F2EFEA] dark:bg-[#1B1D22] border-b border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF]">
                <th className="px-3.5 py-2.5 font-mono text-[11px] font-semibold">Exp</th>
                <th className="px-3.5 py-2.5 font-mono text-[11px] font-semibold">[A] (mol L⁻¹)</th>
                <th className="px-3.5 py-2.5 font-mono text-[11px] font-semibold">[B] (mol L⁻¹)</th>
                <th className="px-3.5 py-2.5 font-mono text-[11px] font-semibold">
                  Initial Rate (mol L⁻¹ min⁻¹)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] bg-white dark:bg-[#16181D]">
              {rows.map((r) => (
                <tr key={r.exp} className="hover:bg-[#FAF8F6] dark:hover:bg-[#1E2128]">
                  <td className="px-3.5 py-2 font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    {r.exp}
                  </td>
                  <td className="px-3.5 py-2 font-mono text-[#1A1918] dark:text-[#F5F3EF]">{r.a}</td>
                  <td className="px-3.5 py-2 font-mono text-[#1A1918] dark:text-[#F5F3EF]">{r.b}</td>
                  <td className="px-3.5 py-2 font-mono font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                    {r.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (diagramId === 'q57-table') {
    const rows = [
      { t: '0', conc: '0.55' },
      { t: '30', conc: '0.31' },
      { t: '60', conc: '0.17' },
    ];
    return (
      <div className="my-3 rounded-[18px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5 sm:p-4">
        <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
          Experimental Ester Hydrolysis Data Table · Pseudo-First-Order Kinetics
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#E5E0D8] dark:border-[#2E323B]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
            <thead>
              <tr className="bg-[#F2EFEA] dark:bg-[#1B1D22] border-b border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF]">
                <th className="px-4 py-2.5 font-mono text-[11px] font-semibold">t (s)</th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-semibold">
                  [Ester] (mol L⁻¹)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] bg-white dark:bg-[#16181D]">
              {rows.map((r) => (
                <tr key={r.t} className="hover:bg-[#FAF8F6] dark:hover:bg-[#1E2128]">
                  <td className="px-4 py-2 font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    {r.t}
                  </td>
                  <td className="px-4 py-2 font-mono font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                    {r.conc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  let caption = '';
  let graphic: React.ReactNode = null;

  switch (diagramId) {
    case 'q3-raoult': {
      caption = "Raoult's Law Ideal Vapour Pressure Plot · p_total = 600 mm Hg at x_B = 0.60";
      graphic = (
        <svg
          viewBox="0 0 580 285"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Ideal solution Raoult's law plot of vapour pressure versus mole fraction x_B"
        >
          {/* Plot Axes */}
          <rect
            x="92"
            y="42"
            width="388"
            height="184"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.5"
          />

          {/* Y-axis label */}
          <text
            x="24"
            y="134"
            textAnchor="middle"
            transform="rotate(-90 24 134)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Vapour Pressure (mm Hg)
          </text>

          {/* Dashed partial pressure lines */}
          {/* p_A: (92, 122.5) to (480, 226) */}
          <line
            x1="92"
            y1="122.5"
            x2="480"
            y2="226"
            className="stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          {/* p_B: (92, 226) to (480, 65) */}
          <line
            x1="92"
            y1="226"
            x2="480"
            y2="65"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          {/* p_total: (92, 122.5) to (480, 65) */}
          <line
            x1="92"
            y1="122.5"
            x2="480"
            y2="65"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.8"
          />

          {/* Vertical marker at x_B = 0.60 => x = 92 + 0.60 * 388 = 324.8 */}
          <line
            x1="325"
            y1="226"
            x2="325"
            y2="88"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line
            x1="92"
            y1="88"
            x2="325"
            y2="88"
            className="stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Endpoints & Operating Points */}
          <circle cx="92" cy="122.5" r="4" className="fill-[#C2410C] dark:fill-amber-400" />
          <circle cx="480" cy="65" r="4" className="fill-[#047857] dark:fill-emerald-400" />
          <circle cx="325" cy="88" r="5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx="325" cy="129.4" r="3.8" className="fill-[#047857] dark:fill-emerald-400" />
          <circle cx="325" cy="184.6" r="3.8" className="fill-[#C2410C] dark:fill-amber-400" />

          {/* Annotations */}
          <text
            x="84"
            y="126"
            textAnchor="end"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            p°_A = 450
          </text>
          <text
            x="488"
            y="68"
            textAnchor="start"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
          >
            p°_B = 700
          </text>
          <text
            x="84"
            y="91"
            textAnchor="end"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            600
          </text>

          {/* Callout Box for p_total = 600 */}
          <rect
            x="220"
            y="24"
            width="202"
            height="24"
            rx="12"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.2"
          />
          <text
            x="321"
            y="39.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            p_total = 600 mm Hg (x_B = 0.60)
          </text>
          <line
            x1="325"
            y1="48"
            x2="325"
            y2="82"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.2"
          />

          {/* Line labels */}
          <text
            x="362"
            y="112"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-semibold"
          >
            p_B = 420
          </text>
          <text
            x="362"
            y="196"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-semibold"
          >
            p_A = 180
          </text>
          <text
            x="164"
            y="95"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            p_total = p_A + p_B
          </text>

          {/* X-axis ticks */}
          <text
            x="92"
            y="244"
            textAnchor="middle"
            className="fill-stone-700 dark:fill-stone-300 font-mono text-[10px]"
          >
            x_B = 0 (x_A = 1)
          </text>
          <text
            x="325"
            y="244"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            x_B = 0.60
          </text>
          <text
            x="480"
            y="244"
            textAnchor="middle"
            className="fill-stone-700 dark:fill-stone-300 font-mono text-[10px]"
          >
            x_B = 1 (x_A = 0)
          </text>
          <text
            x="286"
            y="268"
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]"
          >
            Mole Fraction in Liquid Phase
          </text>
        </svg>
      );
      break;
    }

    case 'q4-dimer': {
      caption = 'Benzoic Acid Cyclic Dimerisation in Benzene · n = 2, i = 1 − α/2';
      graphic = (
        <svg
          viewBox="0 0 580 232"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Benzoic acid cyclic hydrogen-bonded dimer schematic showing two O...H hydrogen bonds and n=2"
        >
          {/* Top Equilibrium Pill */}
          <rect
            x="120"
            y="14"
            width="340"
            height="28"
            rx="14"
            className="fill-white dark:fill-[#1B1D22] stroke-[#E5E0D8] dark:stroke-[#2E323B]"
            strokeWidth="1.2"
          />
          <text
            x="290"
            y="32"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold"
          >
            2 C₆H₅COOH  ⇌  (C₆H₅COOH)₂    |    n = 2
          </text>

          {/* Left Benzene Ring */}
          <polygon
            points="72,102 104,120 104,156 72,174 40,156 40,120"
            className="fill-amber-500/8 dark:fill-amber-400/10 stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <circle
            cx="72"
            cy="138"
            r="16"
            fill="none"
            className="stroke-[#1A1918]/70 dark:stroke-[#E5E0D8]/70"
            strokeWidth="1.4"
          />
          <text
            x="72"
            y="142"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
          >
            Ph
          </text>

          {/* Left Carboxylic Acid Group */}
          <line
            x1="104"
            y1="138"
            x2="152"
            y2="138"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <text
            x="165"
            y="142"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold"
          >
            C
          </text>
          {/* C=O top */}
          <line
            x1="172"
            y1="126"
            x2="202"
            y2="98"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.6"
          />
          <line
            x1="178"
            y1="131"
            x2="208"
            y2="103"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.6"
          />
          <text
            x="216"
            y="99"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold"
          >
            O
          </text>
          {/* C-O-H bottom */}
          <line
            x1="175"
            y1="147"
            x2="202"
            y2="173"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <text
            x="216"
            y="184"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold"
          >
            O
          </text>
          <line
            x1="227"
            y1="179"
            x2="255"
            y2="179"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <text
            x="266"
            y="184"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[13px] font-bold"
          >
            H
          </text>

          {/* Dashed Hydrogen Bonds */}
          <line
            x1="230"
            y1="94"
            x2="300"
            y2="94"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />
          <text
            x="265"
            y="72"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            O ··· H (H-bond)
          </text>

          <line
            x1="278"
            y1="179"
            x2="348"
            y2="179"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />
          <text
            x="313"
            y="207"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            H ··· O (H-bond)
          </text>

          {/* Right Carboxylic Acid Group */}
          <text
            x="312"
            y="99"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[13px] font-bold"
          >
            H
          </text>
          <line
            x1="323"
            y1="94"
            x2="351"
            y2="94"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <text
            x="364"
            y="99"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold"
          >
            O
          </text>
          <line
            x1="376"
            y1="103"
            x2="404"
            y2="128"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          {/* Bottom O=C */}
          <text
            x="364"
            y="184"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold"
          >
            O
          </text>
          <line
            x1="374"
            y1="170"
            x2="402"
            y2="144"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.6"
          />
          <line
            x1="379"
            y1="175"
            x2="408"
            y2="149"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.6"
          />

          <text
            x="415"
            y="142"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold"
          >
            C
          </text>
          <line
            x1="428"
            y1="138"
            x2="476"
            y2="138"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />

          {/* Right Benzene Ring */}
          <polygon
            points="508,102 540,120 540,156 508,174 476,156 476,120"
            className="fill-amber-500/8 dark:fill-amber-400/10 stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="1.8"
          />
          <circle
            cx="508"
            cy="138"
            r="16"
            fill="none"
            className="stroke-[#1A1918]/70 dark:stroke-[#E5E0D8]/70"
            strokeWidth="1.4"
          />
          <text
            x="508"
            y="142"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
          >
            Ph
          </text>
        </svg>
      );
      break;
    }

    case 'q16-cell': {
      caption = 'Galvanic Cell Schematic · Mg(s) | Mg²⁺ (0.001 M) || Cu²⁺ (0.0001 M) | Cu(s)';
      graphic = (
        <GalvanicCellDiagram
          uid="q16"
          title="Magnesium copper galvanic cell schematic"
          anodeMetal="Mg"
          anodeIon="Mg²⁺ (0.001 M)"
          anodeOxidation="Mg → Mg²⁺ + 2e⁻"
          cathodeMetal="Cu"
          cathodeIon="Cu²⁺ (0.0001 M)"
          cathodeReduction="Cu²⁺ + 2e⁻ → Cu"
          voltmeterText="E_cell = ?"
        />
      );
      break;
    }

    case 'q21-cell': {
      caption = 'Galvanic Cell Schematic · Mg(s) | Mg²⁺ (0.130 M) || Ag⁺ (0.0001 M) | Ag(s)';
      graphic = (
        <GalvanicCellDiagram
          uid="q21"
          title="Magnesium silver galvanic cell schematic"
          anodeMetal="Mg"
          anodeIon="Mg²⁺ (0.130 M)"
          anodeOxidation="Mg → Mg²⁺ + 2e⁻"
          cathodeMetal="Ag"
          cathodeIon="Ag⁺ (0.0001 M)"
          cathodeReduction="2Ag⁺ + 2e⁻ → 2Ag"
          voltmeterText="E° = 3.17 V"
        />
      );
      break;
    }

    case 'q25-cell': {
      caption = 'Galvanic Cell Schematic · Voltmeter Reading E_cell = 0.3305 V';
      graphic = (
        <GalvanicCellDiagram
          uid="q25"
          title="Zinc cadmium galvanic cell with 0.3305 V voltmeter reading"
          anodeMetal="Zn"
          anodeIon="Zn²⁺ (0.1 M)"
          anodeOxidation="Zn → Zn²⁺ + 2e⁻"
          cathodeMetal="Cd"
          cathodeIon="Cd²⁺ (x M)"
          cathodeReduction="Cd²⁺ + 2e⁻ → Cd"
          voltmeterText="0.3305 V"
        />
      );
      break;
    }

    case 'q26-she': {
      caption = 'Tin – Hydrogen Electrode Cell · Sn(s) | Sn²⁺ (0.050 M) || H⁺ (0.020 M) | H₂ (1 bar), Pt(s)';
      graphic = (
        <GalvanicCellDiagram
          uid="q26"
          title="Tin anode paired with Pt foil hydrogen electrode cathode"
          anodeMetal="Sn"
          anodeIon="Sn²⁺ (0.050 M)"
          anodeOxidation="Sn → Sn²⁺ + 2e⁻"
          cathodeMetal="Pt"
          cathodeIon="H⁺ (0.020 M)"
          cathodeReduction="2H⁺ + 2e⁻ → H₂(g)"
          voltmeterText="E_cell = ?"
          isShe
        />
      );
      break;
    }

    case 'q20-series': {
      caption = 'Electrolytic Cells in Series · Identical Current I = 1.5 A & Charge Q = I·t';
      const sArrowId = 'series-arrow-q20';
      graphic = (
        <svg
          viewBox="0 0 580 255"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Two electrolytic cells AgNO3 and CuSO4 wired in series to a 1.5 A DC source"
        >
          <defs>
            <marker
              id={sArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
          </defs>

          {/* DC Source */}
          <rect
            x="212"
            y="18"
            width="156"
            height="34"
            rx="17"
            className="fill-[#1A1918] dark:fill-[#F5F3EF]"
          />
          <text
            x="290"
            y="39"
            textAnchor="middle"
            className="fill-white dark:fill-[#121316] font-mono text-[11px] font-bold"
          >
            DC Source · I = 1.5 A
          </text>

          {/* Outer Series Loop */}
          <polyline
            points="212,35 110,35 110,88"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />
          <polyline
            points="196,88 196,58 384,58 384,88"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />
          <polyline
            points="470,88 470,35 368,35"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />

          {/* Current arrow on series bridge */}
          <line
            x1="242"
            y1="72"
            x2="338"
            y2="72"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.8"
            markerEnd={`url(#${sArrowId})`}
          />
          <text
            x="290"
            y="88"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
          >
            Same I &amp; Q
          </text>

          {/* Cell 1: AgNO3 */}
          <rect
            x="66"
            y="108"
            width="174"
            height="104"
            rx="8"
            className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.8"
          />
          <rect
            x="68"
            y="134"
            width="170"
            height="76"
            rx="6"
            className="fill-[#1D4ED8]/8 dark:fill-[#60A5FA]/10"
          />
          <rect x="102" y="88" width="16" height="84" rx="2" className="fill-stone-400 dark:fill-stone-500" />
          <rect x="188" y="88" width="16" height="84" rx="2" className="fill-stone-300 dark:fill-stone-300" />
          <text x="110" y="102" textAnchor="middle" className="fill-[#1A1918] font-mono text-[10px] font-bold">
            +
          </text>
          <text x="196" y="102" textAnchor="middle" className="fill-[#1A1918] font-mono text-[10px] font-bold">
            −
          </text>
          <text
            x="153"
            y="190"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            AgNO₃(aq) · n = 1
          </text>
          <text
            x="153"
            y="204"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-semibold"
          >
            m_Ag = 1.45 g
          </text>

          {/* Cell 2: CuSO4 */}
          <rect
            x="340"
            y="108"
            width="174"
            height="104"
            rx="8"
            className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.8"
          />
          <rect
            x="342"
            y="134"
            width="170"
            height="76"
            rx="6"
            className="fill-sky-500/12 dark:fill-sky-400/15"
          />
          <rect x="376" y="88" width="16" height="84" rx="2" className="fill-stone-400 dark:fill-stone-500" />
          <rect x="462" y="88" width="16" height="84" rx="2" className="fill-amber-600/80 dark:fill-amber-500/80" />
          <text x="384" y="102" textAnchor="middle" className="fill-[#1A1918] font-mono text-[10px] font-bold">
            +
          </text>
          <text x="470" y="102" textAnchor="middle" className="fill-[#1A1918] font-mono text-[10px] font-bold">
            −
          </text>
          <text
            x="427"
            y="190"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            CuSO₄(aq) · n = 2
          </text>
          <text
            x="427"
            y="204"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-semibold"
          >
            m_Cu = ?
          </text>

          {/* Bottom Faraday Series Note */}
          <rect
            x="104"
            y="224"
            width="372"
            height="24"
            rx="12"
            className="fill-[#F2EFEA] dark:fill-[#1B1D22] stroke-[#E5E0D8] dark:stroke-[#2E323B]"
            strokeWidth="1.2"
          />
          <text
            x="290"
            y="239.5"
            textAnchor="middle"
            className="fill-stone-700 dark:fill-stone-200 font-mono text-[10px] font-semibold"
          >
            Series Connection ⟹ Identical Current (I = 1.5 A) &amp; Charge (Q = I · t)
          </text>
        </svg>
      );
      break;
    }

    case 'q30-column': {
      caption = 'Cylindrical NaOH Conductivity Column · d = 1 cm, l = 50 cm, R = 5.55 × 10³ Ω';
      const dArrowId = 'dim-arrow-q30';
      graphic = (
        <svg
          viewBox="0 0 580 218"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Cylindrical 0.05 M NaOH column between two circular electrodes with diameter 1 cm and length 50 cm"
        >
          <defs>
            <marker
              id={dArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
          </defs>

          {/* Top Resistance Bridge */}
          <polyline
            points="132,76 132,36 226,36"
            fill="none"
            className="stroke-stone-500 dark:stroke-stone-400"
            strokeWidth="1.6"
          />
          <polyline
            points="354,36 446,36 446,76"
            fill="none"
            className="stroke-stone-500 dark:stroke-stone-400"
            strokeWidth="1.6"
          />
          <rect
            x="220"
            y="22"
            width="140"
            height="28"
            rx="14"
            className="fill-white dark:fill-[#1B1D22] stroke-[#E5E0D8] dark:stroke-[#2E323B]"
            strokeWidth="1.4"
          />
          <text
            x="290"
            y="40"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            R = 5.55 × 10³ Ω
          </text>

          {/* Cylinder Body */}
          <path
            d="M 132 76 L 446 76 A 18 42 0 0 1 446 160 L 132 160 A 18 42 0 0 1 132 76 Z"
            className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/14 stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.6"
          />

          {/* Left Circular Electrode */}
          <ellipse
            cx="132"
            cy="118"
            rx="18"
            ry="42"
            className="fill-stone-300/75 dark:fill-stone-600/75 stroke-stone-700 dark:stroke-stone-200"
            strokeWidth="2"
          />

          {/* Right Circular Electrode */}
          <ellipse
            cx="446"
            cy="118"
            rx="18"
            ry="42"
            className="fill-stone-300/60 dark:fill-stone-600/60 stroke-stone-700 dark:stroke-stone-200"
            strokeWidth="2"
          />

          {/* Solution Label */}
          <text
            x="289"
            y="114"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[12px] font-bold"
          >
            0.05 M NaOH Solution
          </text>
          <text
            x="289"
            y="132"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px]"
          >
            Cross-section A = πr² = 0.785 cm²
          </text>

          {/* Diameter dimension on left */}
          <line
            x1="88"
            y1="80"
            x2="88"
            y2="156"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.5"
            markerStart={`url(#${dArrowId})`}
            markerEnd={`url(#${dArrowId})`}
          />
          <line x1="82" y1="76" x2="128" y2="76" className="stroke-stone-400" strokeDasharray="3 3" />
          <line x1="82" y1="160" x2="128" y2="160" className="stroke-stone-400" strokeDasharray="3 3" />
          <text
            x="48"
            y="115"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            d = 1 cm
          </text>
          <text
            x="48"
            y="130"
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
          >
            (r = 0.5 cm)
          </text>

          {/* Length dimension at bottom */}
          <line
            x1="138"
            y1="186"
            x2="440"
            y2="186"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.6"
            markerStart={`url(#${dArrowId})`}
            markerEnd={`url(#${dArrowId})`}
          />
          <line x1="132" y1="164" x2="132" y2="194" className="stroke-stone-400" strokeDasharray="3 3" />
          <line x1="446" y1="164" x2="446" y2="194" className="stroke-stone-400" strokeDasharray="3 3" />
          <text
            x="289"
            y="206"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold"
          >
            Length l = 50 cm
          </text>
        </svg>
      );
      break;
    }

    case 'q39-catalyst': {
      caption = 'Catalyst Potential Energy Profile · Uncatalysed vs. Catalysed Pathway';
      const catArrowId = 'cat-arrow-q39';
      graphic = (
        <svg
          viewBox="0 0 580 264"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Potential energy diagram comparing uncatalysed Ea 75.0 kJ/mol and catalysed Ea 63.5 kJ/mol pathways"
        >
          <defs>
            <marker
              id={catArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
            </marker>
          </defs>

          {/* Axes */}
          <polyline
            points="72,30 72,226 528,226"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.6"
          />
          <text
            x="26"
            y="128"
            textAnchor="middle"
            transform="rotate(-90 26 128)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Potential Energy
          </text>
          <text
            x="300"
            y="250"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Reaction Coordinate
          </text>

          {/* Reactant baseline guide */}
          <line
            x1="88"
            y1="176"
            x2="375"
            y2="176"
            className="stroke-stone-300 dark:stroke-stone-600"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Uncatalysed Pathway */}
          <path
            d="M 88 176 L 154 176 C 204 176, 224 54, 286 54 C 348 54, 370 208, 420 208 L 502 208"
            fill="none"
            className="stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="2.5"
          />

          {/* Catalysed Pathway */}
          <path
            d="M 154 176 C 204 176, 232 98, 286 98 C 340 98, 370 208, 420 208"
            fill="none"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="2.5"
            strokeDasharray="7 4"
          />

          {/* Activation Energy Vertical Arrows */}
          <line
            x1="286"
            y1="173"
            x2="286"
            y2="60"
            className="stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="1.4"
            markerStart={`url(#${catArrowId})`}
            markerEnd={`url(#${catArrowId})`}
          />
          <line
            x1="316"
            y1="173"
            x2="316"
            y2="103"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.4"
            markerStart={`url(#${catArrowId})`}
            markerEnd={`url(#${catArrowId})`}
          />

          {/* Labels */}
          <text
            x="120"
            y="166"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            Reactants
          </text>
          <text
            x="462"
            y="198"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            Products
          </text>

          <rect
            x="184"
            y="22"
            width="204"
            height="24"
            rx="12"
            className="fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/60 dark:stroke-amber-400/60"
            strokeWidth="1.1"
          />
          <text
            x="286"
            y="37.5"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            Uncatalysed: E_a = 75.0 kJ mol⁻¹
          </text>

          <rect
            x="332"
            y="84"
            width="196"
            height="24"
            rx="12"
            className="fill-[#ECFDF5] dark:fill-[#112620] stroke-[#047857]/60 dark:stroke-emerald-400/60"
            strokeWidth="1.1"
          />
          <text
            x="430"
            y="99.5"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
          >
            Catalysed: E_a,cat = 63.5 kJ mol⁻¹
          </text>

          <text
            x="462"
            y="219"
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]"
          >
            (ΔH unchanged)
          </text>
        </svg>
      );
      break;
    }

    case 'q43-zero-order': {
      caption = 'Zero-Order Kinetics · Linear [R] vs. t Plot ([R]₀ = 0.4 M, Slope = −k)';
      graphic = (
        <svg
          viewBox="0 0 580 252"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Linear concentration versus time plot for a zero-order reaction marking t_1/2 and t_75%"
        >
          {/* Axes */}
          <polyline
            points="86,32 86,204 510,204"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.6"
          />
          <text
            x="28"
            y="118"
            textAnchor="middle"
            transform="rotate(-90 28 118)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            [R] (mol L⁻¹)
          </text>
          <text
            x="298"
            y="240"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Time t (s)
          </text>

          {/* Linear Line: (86, 56) -> (446, 204) */}
          <line
            x1="86"
            y1="56"
            x2="446"
            y2="204"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.6"
          />

          {/* t_1/2 (x = 266, y = 130) */}
          <line
            x1="86"
            y1="130"
            x2="266"
            y2="130"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <line
            x1="266"
            y1="130"
            x2="266"
            y2="204"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />

          {/* t_75% (x = 356, y = 167) */}
          <line
            x1="86"
            y1="167"
            x2="356"
            y2="167"
            className="stroke-[#047857]/60 dark:stroke-emerald-400/60"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <line
            x1="356"
            y1="167"
            x2="356"
            y2="204"
            className="stroke-[#047857]/60 dark:stroke-emerald-400/60"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />

          {/* Key Dots */}
          <circle cx="86" cy="56" r="4.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx="266" cy="130" r="4.5" className="fill-[#C2410C] dark:fill-amber-400" />
          <circle cx="356" cy="167" r="4.5" className="fill-[#047857] dark:fill-emerald-400" />

          {/* Y ticks */}
          <text
            x="76"
            y="60"
            textAnchor="end"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            [R]₀ = 0.4 M
          </text>
          <text
            x="76"
            y="134"
            textAnchor="end"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            0.2 M
          </text>
          <text
            x="76"
            y="171"
            textAnchor="end"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
          >
            0.1 M
          </text>

          {/* X ticks */}
          <text
            x="266"
            y="220"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            t₁/₂ = 100 s
          </text>
          <text
            x="356"
            y="220"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
          >
            t₇₅% = 150 s
          </text>

          {/* Slope Callout */}
          <rect
            x="220"
            y="46"
            width="160"
            height="24"
            rx="12"
            className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50"
            strokeWidth="1.2"
          />
          <text
            x="300"
            y="61.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            Constant Slope = −k
          </text>
        </svg>
      );
      break;
    }

    case 'q44-arrhenius': {
      caption = 'Arrhenius Linear Plot · log k vs. 1/T';
      graphic = (
        <svg
          viewBox="0 0 580 245"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Straight line plot of log k versus 1/T with slope -5000 K and y-intercept 10"
        >
          {/* Axes */}
          <polyline
            points="92,28 92,202 514,202"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.6"
          />
          <text
            x="34"
            y="116"
            textAnchor="middle"
            transform="rotate(-90 34 116)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold"
          >
            log k
          </text>
          <text
            x="302"
            y="230"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold"
          >
            1 / T (K⁻¹)
          </text>

          {/* Straight Arrhenius Line */}
          <line
            x1="92"
            y1="56"
            x2="474"
            y2="188"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.8"
          />

          {/* Intercept Point */}
          <circle cx="92" cy="56" r="5" className="fill-[#C2410C] dark:fill-amber-400" />
          <rect
            x="110"
            y="26"
            width="156"
            height="24"
            rx="12"
            className="fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/60 dark:stroke-amber-400/60"
            strokeWidth="1.2"
          />
          <text
            x="188"
            y="41.5"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            y-intercept = 10 (= log A)
          </text>

          {/* Slope Triangle */}
          <polyline
            points="232,104 232,148 358,148"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <rect
            x="294"
            y="84"
            width="158"
            height="24"
            rx="12"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.2"
          />
          <text
            x="373"
            y="99.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            Slope = −5000 K
          </text>
        </svg>
      );
      break;
    }

    case 'q45-boltzmann': {
      caption = 'Maxwell–Boltzmann Kinetic Energy Distribution at T = 581 K';
      const bArrowId = 'boltz-arrow-q45';
      graphic = (
        <svg
          viewBox="0 0 580 250"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Maxwell-Boltzmann kinetic energy distribution at 581 K with threshold Ea = 209.5 kJ/mol and shaded tail x = exp(-Ea/RT)"
        >
          <defs>
            <marker
              id={bArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
          </defs>

          {/* Axes */}
          <polyline
            points="78,28 78,204 522,204"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.6"
          />
          <text
            x="30"
            y="116"
            textAnchor="middle"
            transform="rotate(-90 30 116)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
          >
            Fraction of Molecules
          </text>
          <text
            x="300"
            y="236"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Kinetic Energy (E)
          </text>

          {/* Shaded Boltzmann Tail for E >= Ea (x >= 352) */}
          <path
            d="M 352 146 C 386 174, 434 194, 514 202 L 514 204 L 352 204 Z"
            className="fill-[#1D4ED8]/28 dark:fill-[#60A5FA]/32"
          />

          {/* Maxwell-Boltzmann Curve */}
          <path
            d="M 78 204 C 122 198, 152 62, 206 62 C 260 62, 304 106, 352 146 C 386 174, 434 194, 514 202"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#F5F3EF]"
            strokeWidth="2.4"
          />

          {/* Threshold Vertical Line at Ea */}
          <line
            x1="352"
            y1="56"
            x2="352"
            y2="204"
            className="stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <text
            x="352"
            y="46"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold"
          >
            E_a = 209.5 kJ mol⁻¹
          </text>

          {/* Temperature Pill */}
          <rect
            x="434"
            y="24"
            width="86"
            height="24"
            rx="12"
            className="fill-white dark:fill-[#1B1D22] stroke-[#E5E0D8] dark:stroke-[#2E323B]"
            strokeWidth="1.2"
          />
          <text
            x="477"
            y="39.5"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold"
          >
            T = 581 K
          </text>

          {/* Tail Callout */}
          <rect
            x="378"
            y="108"
            width="142"
            height="26"
            rx="13"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.2"
          />
          <text
            x="449"
            y="124.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            x = e^(−E_a / RT)
          </text>
          <line
            x1="418"
            y1="134"
            x2="392"
            y2="178"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.4"
            markerEnd={`url(#${bArrowId})`}
          />
        </svg>
      );
      break;
    }

    case 'q51-br-she': {
      caption = 'Bromine – Hydrogen Cell · Pt | Br⁻ (0.010 M) | Br₂(l) || H⁺ (0.030 M) | H₂ (1 bar) | Pt';
      const eArrowId = 'e-arrow-q51';
      const gasArrowId = 'gas-arrow-q51';
      graphic = (
        <svg
          viewBox="0 0 580 272"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Galvanic cell with Pt Br- Br2(l) left beaker, salt bridge, and SHE H+ H2 Pt right beaker"
        >
          <defs>
            <marker
              id={eArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
            <marker
              id={gasArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#047857] dark:fill-emerald-400" />
            </marker>
          </defs>

          {/* External Circuit Wire */}
          <polyline
            points="128,82 128,46 250,46"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />
          <polyline
            points="330,46 452,46 452,82"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />

          {/* Electron Flow Arrows */}
          <line
            x1="158"
            y1="32"
            x2="226"
            y2="32"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.8"
            markerEnd={`url(#${eArrowId})`}
          />
          <text
            x="192"
            y="24"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            e⁻ (written)
          </text>
          <line
            x1="354"
            y1="32"
            x2="422"
            y2="32"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.8"
            markerEnd={`url(#${eArrowId})`}
          />
          <text
            x="388"
            y="24"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            e⁻ flow
          </text>

          {/* Voltmeter */}
          <rect
            x="248"
            y="28"
            width="84"
            height="34"
            rx="17"
            className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2"
          />
          <text
            x="290"
            y="49"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold"
          >
            E_cell = ?
          </text>

          {/* Left Beaker: Pt | Br-(0.010 M) | Br2(l) */}
          <rect
            x="54"
            y="108"
            width="172"
            height="122"
            rx="8"
            className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.8"
          />
          <rect
            x="56"
            y="138"
            width="168"
            height="90"
            rx="6"
            className="fill-amber-600/12 dark:fill-amber-500/14"
          />
          {/* Liquid Br2 pool at bottom */}
          <path
            d="M 58 206 Q 92 200 128 207 T 222 206 L 222 224 Q 222 228 218 228 L 62 228 Q 58 228 58 224 Z"
            className="fill-[#B45309]/45 dark:fill-amber-600/50"
          />
          <text
            x="174"
            y="221"
            textAnchor="middle"
            className="fill-[#7C2D12] dark:fill-amber-200 font-mono text-[9.5px] font-bold"
          >
            Br₂(l)
          </text>

          {/* Left Pt Wire & Foil */}
          <line
            x1="128"
            y1="82"
            x2="128"
            y2="162"
            className="stroke-stone-600 dark:stroke-stone-300"
            strokeWidth="1.8"
          />
          <rect
            x="116"
            y="162"
            width="24"
            height="24"
            rx="2"
            className="fill-stone-700 dark:fill-stone-200 stroke-stone-900 dark:stroke-white"
            strokeWidth="1.2"
          />
          <text
            x="128"
            y="178"
            textAnchor="middle"
            className="fill-white dark:fill-[#121316] font-mono text-[9.5px] font-bold"
          >
            Pt
          </text>

          <rect
            x="54"
            y="76"
            width="64"
            height="22"
            rx="11"
            className="fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/60 dark:stroke-amber-400/60"
            strokeWidth="1.2"
          />
          <text
            x="86"
            y="90.5"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold"
          >
            Left (Ox)
          </text>

          <text
            x="110"
            y="200"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-semibold"
          >
            Br⁻ (0.010 M)
          </text>
          <text
            x="140"
            y="254"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px]"
          >
            2Br⁻ → Br₂(l) + 2e⁻
          </text>

          {/* Right Beaker: SHE H+(0.030 M) | H2(1 bar) | Pt */}
          <rect
            x="354"
            y="108"
            width="172"
            height="122"
            rx="8"
            className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.8"
          />
          <rect
            x="356"
            y="138"
            width="168"
            height="90"
            rx="6"
            className="fill-[#1D4ED8]/10 dark:fill-[#60A5FA]/12"
          />
          <rect
            x="456"
            y="76"
            width="72"
            height="22"
            rx="11"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.2"
          />
          <text
            x="492"
            y="90.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
          >
            SHE (Red)
          </text>

          {/* SHE Glass Gas Tube + Pt Foil */}
          <path
            d="M 432 82 L 472 82 L 472 98 L 494 98 L 494 114 L 472 114 L 472 188 L 432 188 Z"
            className="fill-emerald-500/8 dark:fill-emerald-400/10 stroke-stone-500 dark:stroke-stone-300"
            strokeWidth="1.5"
          />
          <line
            x1="452"
            y1="82"
            x2="452"
            y2="162"
            className="stroke-stone-600 dark:stroke-stone-300"
            strokeWidth="1.6"
          />
          <rect
            x="441"
            y="162"
            width="22"
            height="22"
            rx="2"
            className="fill-stone-700 dark:fill-stone-200 stroke-stone-900 dark:stroke-white"
            strokeWidth="1.2"
          />
          <text
            x="452"
            y="177"
            textAnchor="middle"
            className="fill-white dark:fill-[#121316] font-mono text-[9px] font-bold"
          >
            Pt
          </text>
          <line
            x1="548"
            y1="106"
            x2="498"
            y2="106"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.8"
            markerEnd={`url(#${gasArrowId})`}
          />
          <text
            x="524"
            y="99"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
          >
            H₂ (1 bar)
          </text>
          <circle cx="445" cy="150" r="2.2" className="fill-[#047857]/60 dark:fill-emerald-400/70" />
          <circle cx="458" cy="144" r="2.5" className="fill-[#047857]/60 dark:fill-emerald-400/70" />
          <circle cx="449" cy="134" r="2" className="fill-[#047857]/60 dark:fill-emerald-400/70" />

          <text
            x="440"
            y="214"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold"
          >
            H⁺ (0.030 M)
          </text>
          <text
            x="440"
            y="254"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px]"
          >
            2H⁺ + 2e⁻ → H₂(g)
          </text>

          {/* Salt Bridge */}
          <path
            d="M 186 174 L 186 106 Q 186 92 200 92 L 380 92 Q 394 92 394 106 L 394 174"
            fill="none"
            className="stroke-stone-300 dark:stroke-stone-600"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M 186 174 L 186 106 Q 186 92 200 92 L 380 92 Q 394 92 394 106 L 394 174"
            fill="none"
            className="stroke-[#FAF8F6] dark:stroke-[#1B1D22]"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <text
            x="290"
            y="96"
            textAnchor="middle"
            className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold"
          >
            Salt Bridge
          </text>
        </svg>
      );
      break;
    }

    case 'q54-plating': {
      caption = 'Silver Electroplating Bath · AgNO₃(aq), I = 3.0 A, Area A = 80 cm², Thickness = 0.005 cm';
      const pArrowId = 'plate-arrow-q54';
      graphic = (
        <svg
          viewBox="0 0 580 264"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Silver electroplating bath with 3.0 A DC source, AgNO3(aq), anode, and cathode plate labelled 80 cm^2 and 0.005 cm thickness"
        >
          <defs>
            <marker
              id={pArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
          </defs>

          {/* DC Source */}
          <rect
            x="156"
            y="18"
            width="156"
            height="32"
            rx="16"
            className="fill-[#1A1918] dark:fill-[#F5F3EF]"
          />
          <text
            x="234"
            y="38"
            textAnchor="middle"
            className="fill-white dark:fill-[#121316] font-mono text-[11px] font-bold"
          >
            DC Source · I = 3.0 A
          </text>

          {/* Circuit Wires */}
          <polyline
            points="156,34 116,34 116,86"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />
          <polyline
            points="312,34 334,34 334,86"
            fill="none"
            className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
            strokeWidth="2"
          />

          {/* Bath Beaker */}
          <rect
            x="58"
            y="96"
            width="346"
            height="136"
            rx="10"
            className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.8"
          />
          <rect
            x="60"
            y="122"
            width="342"
            height="108"
            rx="8"
            className="fill-[#1D4ED8]/8 dark:fill-[#60A5FA]/10"
          />

          {/* Left Ag Anode */}
          <rect
            x="104"
            y="84"
            width="24"
            height="104"
            rx="3"
            className="fill-stone-300 dark:fill-stone-500 stroke-stone-700 dark:stroke-stone-200"
            strokeWidth="1.6"
          />
          <text
            x="116"
            y="76"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            (+) Ag Anode
          </text>
          <text
            x="116"
            y="206"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]"
          >
            Ag → Ag⁺ + e⁻
          </text>

          {/* Ag+ Ion Migration Arrow */}
          <line
            x1="154"
            y1="158"
            x2="266"
            y2="158"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="1.8"
            markerEnd={`url(#${pArrowId})`}
          />
          <text
            x="210"
            y="148"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            Ag⁺(aq)
          </text>
          <text
            x="210"
            y="218"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold"
          >
            AgNO₃(aq) Bath
          </text>

          {/* Right Cathode Metal Plate with Thick Highlighted Silver Coating */}
          <rect
            x="306"
            y="84"
            width="56"
            height="104"
            rx="4"
            className="fill-stone-400/50 dark:fill-stone-700 stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="4.5"
          />
          <text
            x="334"
            y="76"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            (−) Cathode Plate
          </text>
          <text
            x="334"
            y="142"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold"
          >
            Metal
          </text>
          <text
            x="334"
            y="206"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
          >
            Ag⁺ + e⁻ → Ag
          </text>

          {/* Right Specification Callout Panel */}
          <rect
            x="420"
            y="96"
            width="148"
            height="136"
            rx="12"
            className="fill-white dark:fill-[#1B1D22] stroke-[#047857]/55 dark:stroke-emerald-400/55"
            strokeWidth="1.4"
          />
          <text
            x="494"
            y="118"
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
          >
            PLATING TARGET
          </text>
          <text
            x="494"
            y="142"
            textAnchor="middle"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            Area A = 80 cm²
          </text>
          <text
            x="494"
            y="164"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            Thickness = 0.005 cm
          </text>
          <text
            x="494"
            y="186"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px]"
          >
            ρ_Ag = 10.5 g cm⁻³
          </text>
          <text
            x="494"
            y="210"
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
          >
            V = 0.40 cm³ → 4.20 g
          </text>

          {/* Leader line from cathode coating to specification panel */}
          <line
            x1="420"
            y1="160"
            x2="366"
            y2="160"
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            markerEnd={`url(#${pArrowId})`}
          />
        </svg>
      );
      break;
    }

    case 'q55-onsager': {
      caption = 'Debye–Hückel–Onsager Plot for Strong Electrolyte KCl · Λ_m vs. √c';
      graphic = (
        <svg
          viewBox="0 0 580 260"
          className="w-full h-auto max-w-[580px] mx-auto block"
          role="img"
          aria-label="Linear Debye-Huckel-Onsager plot of molar conductivity versus square root of concentration for KCl"
        >
          {/* Axes */}
          <polyline
            points="96,30 96,206 516,206"
            fill="none"
            className="stroke-stone-400 dark:stroke-stone-500"
            strokeWidth="1.6"
          />
          <text
            x="28"
            y="118"
            textAnchor="middle"
            transform="rotate(-90 28 118)"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            Λ_m (S cm² mol⁻¹)
          </text>
          <text
            x="306"
            y="244"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10.5px] font-semibold"
          >
            √c (mol L⁻¹)^½
          </text>

          {/* Dashed Extrapolation to y-axis: (96, 69.8) -> (248, 108.6) */}
          <line
            x1="96"
            y1="69.8"
            x2="248"
            y2="108.6"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />
          {/* Solid Line through measured points: (248, 108.6) -> (461, 163) */}
          <line
            x1="248"
            y1="108.6"
            x2="461"
            y2="163"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.8"
          />

          {/* Guide Lines for (0.1, 141.3) and (0.2, 132.8) */}
          <line
            x1="248"
            y1="108.6"
            x2="248"
            y2="206"
            className="stroke-stone-300 dark:stroke-stone-600"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line
            x1="400"
            y1="147.5"
            x2="400"
            y2="206"
            className="stroke-stone-300 dark:stroke-stone-600"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Intercept & Data Points */}
          <circle
            cx="96"
            cy="69.8"
            r="5"
            className="fill-white dark:fill-[#121316] stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="2.5"
          />
          <circle cx="248" cy="108.6" r="4.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
          <circle cx="400" cy="147.5" r="4.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />

          {/* Point & Axis Labels */}
          <rect
            x="110"
            y="28"
            width="168"
            height="24"
            rx="12"
            className="fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/60 dark:stroke-amber-400/60"
            strokeWidth="1.2"
          />
          <text
            x="194"
            y="43.5"
            textAnchor="middle"
            className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold"
          >
            y-intercept = Λ_m°
          </text>
          <line
            x1="126"
            y1="52"
            x2="103"
            y2="65"
            className="stroke-[#C2410C] dark:stroke-amber-400"
            strokeWidth="1.2"
          />

          <text
            x="252"
            y="95"
            textAnchor="start"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            (0.1, 141.3)
          </text>
          <text
            x="404"
            y="134"
            textAnchor="start"
            className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold"
          >
            (0.2, 132.8)
          </text>

          {/* Slope Badge */}
          <rect
            x="336"
            y="42"
            width="174"
            height="26"
            rx="13"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60"
            strokeWidth="1.2"
          />
          <text
            x="423"
            y="58.5"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
          >
            Slope = −A (Λ_m = Λ_m° − A√c)
          </text>

          {/* X Ticks */}
          <text
            x="96"
            y="222"
            textAnchor="middle"
            className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px]"
          >
            0
          </text>
          <text
            x="248"
            y="222"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            0.1
          </text>
          <text
            x="400"
            y="222"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
          >
            0.2
          </text>
        </svg>
      );
      break;
    }
  }

  return (
    <figure className="my-3 rounded-[18px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5 sm:p-4 overflow-hidden">
      <figcaption className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
        {caption}
      </figcaption>
      {graphic}
    </figure>
  );
};
