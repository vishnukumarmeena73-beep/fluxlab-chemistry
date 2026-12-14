import React from 'react';
import { ChapterData } from '../../types/chemistry';
import { MathTex } from '../MathTex';
import { Class11Ch5Ch6Plates } from './Class11Ch5Ch6Plates';
import { Class11Ch7Ch8Plates } from './Class11Ch7Ch8Plates';
import { Class11Ch9Plates } from './Class11Ch9Plates';

export type Class11PlateDiagramType =
  | 'mole-stoichiometry'
  | 'quantum-numbers'
  | 'periodic-trends'
  | 'molecular-orbital'
  | 'enthalpy-cycle'
  | 'equilibrium-ice'
  | 'electrochemical-redox'
  | 'hyperconjugation-inductive'
  | 'aromatic-electrophilic';

export function isClass11PlateDiagramType(
  type: ChapterData['diagramType']
): type is Class11PlateDiagramType {
  return (
    type === 'mole-stoichiometry' ||
    type === 'quantum-numbers' ||
    type === 'periodic-trends' ||
    type === 'molecular-orbital' ||
    type === 'enthalpy-cycle' ||
    type === 'equilibrium-ice' ||
    type === 'electrochemical-redox' ||
    type === 'hyperconjugation-inductive' ||
    type === 'aromatic-electrophilic'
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

export const Class11Plates: React.FC<{ type: Class11PlateDiagramType }> = ({ type }) => {
  if (type === 'aromatic-electrophilic') {
    return <Class11Ch9Plates />;
  }

  if (type === 'electrochemical-redox' || type === 'hyperconjugation-inductive') {
    return <Class11Ch7Ch8Plates type={type} />;
  }

  if (type === 'enthalpy-cycle' || type === 'equilibrium-ice') {
    return <Class11Ch5Ch6Plates type={type} />;
  }

  if (type === 'periodic-trends' || type === 'molecular-orbital') {
    return <Class11Ch3Ch4Plates type={type} />;
  }

  if (type === 'mole-stoichiometry') {
    return (
      <div className="space-y-6">
        {/* ================================================================= */}
        {/* CH 01 · PLATE I: THE MOLE CONCEPT HUB WHEEL                       */}
        {/* ================================================================= */}
        <PlateShell
          plateLabel="CURATORIAL PLATE I · CLASS XI · CH 01 MOLE CONCEPT"
          accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
          title={
            <>
              The Mole Concept Hub Wheel (<MathTex tex="1\text{ mol} = 6.022 \times 10^{23}" /> Entities)
            </>
          }
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                Multiply from Moles
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-[#047857] dark:border-emerald-400 inline-block" />
                Divide to Find Moles
              </span>
            </>
          }
          caption="Every stoichiometric calculation passes through the central hub of Moles (n): divide given mass, particles, or STP gas volume to enter the hub, then multiply along any other arm to reach the target quantity."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 368"
              className="w-full h-auto"
              role="img"
              aria-label="The Mole Concept Hub Wheel connecting 1 Mole at center to Particles, Mass, Gas Volume at STP, and Solution Molarity with multiply and divide conversion arrows"
            >
              <defs>
                <marker
                  id="c11MoleOut"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                </marker>
                <marker
                  id="c11MoleIn"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-[#047857] dark:fill-emerald-400" />
                </marker>
              </defs>

              {/* Subtle radial guide ring */}
              <circle
                cx="340"
                cy="184"
                r="116"
                fill="none"
                className="stroke-[#E7E4DF] dark:stroke-[#2A2D34]"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* ================= TOP ARM: PARTICLES ================= */}
              <rect
                x="220"
                y="12"
                width="240"
                height="62"
                rx="8"
                className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.4"
              />
              <text
                x="340"
                y="32"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold"
              >
                NUMBER OF PARTICLES (N)
              </text>
              <text
                x="340"
                y="50"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-sans text-[12px] font-semibold"
              >
                6.022 × 10²³ atoms / molecules / ions
              </text>
              <text
                x="340"
                y="65"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                Avogadro Constant (N
                <tspan dy="2" fontSize="7.5">
                  A
                </tspan>
                <tspan dy="-2">)</tspan>
              </text>

              {/* Top arrows: left = outward (× NA), right = inward (÷ NA) */}
              <line
                x1="326"
                y1="130"
                x2="326"
                y2="78"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.7"
                markerEnd="url(#c11MoleOut)"
              />
              <line
                x1="354"
                y1="78"
                x2="354"
                y2="130"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.7"
                strokeDasharray="4 2.5"
                markerEnd="url(#c11MoleIn)"
              />
              <text
                x="318"
                y="107"
                textAnchor="end"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
              >
                × 6.022 × 10²³
              </text>
              <text
                x="362"
                y="107"
                textAnchor="start"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
              >
                ÷ 6.022 × 10²³
              </text>

              {/* ================= BOTTOM ARM: GAS VOLUME AT STP ================= */}
              <rect
                x="180"
                y="292"
                width="320"
                height="64"
                rx="8"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="1.4"
              />
              <text
                x="340"
                y="311"
                textAnchor="middle"
                className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold"
              >
                IDEAL GAS VOLUME AT STP
              </text>
              <text
                x="340"
                y="329"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-sans text-[11.5px] font-semibold"
              >
                22.4 L (1 atm, 273 K) · 22.7 L (1 bar, 273.15 K)
              </text>
              <text
                x="340"
                y="345"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                Valid for gases only (Avogadro’s Law)
              </text>

              {/* Bottom arrows */}
              <line
                x1="326"
                y1="238"
                x2="326"
                y2="288"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.7"
                markerEnd="url(#c11MoleOut)"
              />
              <line
                x1="354"
                y1="288"
                x2="354"
                y2="238"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.7"
                strokeDasharray="4 2.5"
                markerEnd="url(#c11MoleIn)"
              />
              <text
                x="318"
                y="266"
                textAnchor="end"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
              >
                × 22.4 L (or 22.7 L)
              </text>
              <text
                x="362"
                y="266"
                textAnchor="start"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
              >
                ÷ 22.4 L (or 22.7 L)
              </text>

              {/* ================= RIGHT ARM: MASS IN GRAMS ================= */}
              <rect
                x="492"
                y="148"
                width="176"
                height="72"
                rx="8"
                className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.4"
              />
              <text
                x="580"
                y="168"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold"
              >
                MASS IN GRAMS (w)
              </text>
              <text
                x="580"
                y="187"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-sans text-[12px] font-semibold"
              >
                Molar Mass (M in g mol⁻¹)
              </text>
              <text
                x="580"
                y="205"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                e.g. H₂O = 18 g · CO₂ = 44 g
              </text>

              {/* Right arrows */}
              <line
                x1="398"
                y1="172"
                x2="488"
                y2="172"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.7"
                markerEnd="url(#c11MoleOut)"
              />
              <line
                x1="488"
                y1="196"
                x2="398"
                y2="196"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.7"
                strokeDasharray="4 2.5"
                markerEnd="url(#c11MoleIn)"
              />
              <text
                x="443"
                y="164"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
              >
                × Molar Mass
              </text>
              <text
                x="443"
                y="211"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
              >
                ÷ Molar Mass
              </text>

              {/* ================= LEFT ARM: AQUEOUS SOLUTION ================= */}
              <rect
                x="12"
                y="148"
                width="176"
                height="72"
                rx="8"
                className="fill-[#F5F2FC] dark:fill-[#1D1829] stroke-[#6D28D9] dark:stroke-violet-400"
                strokeWidth="1.4"
              />
              <text
                x="100"
                y="168"
                textAnchor="middle"
                className="fill-[#6D28D9] dark:fill-violet-400 font-mono text-[10.5px] font-bold"
              >
                SOLUTION MOLARITY
              </text>
              <text
                x="100"
                y="187"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-sans text-[12px] font-semibold"
              >
                n = M × V (in Litres)
              </text>
              <text
                x="100"
                y="205"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                Dilution: M₁V₁ = M₂V₂
              </text>

              {/* Left arrows */}
              <line
                x1="282"
                y1="172"
                x2="192"
                y2="172"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.7"
                markerEnd="url(#c11MoleOut)"
              />
              <line
                x1="192"
                y1="196"
                x2="282"
                y2="196"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.7"
                strokeDasharray="4 2.5"
                markerEnd="url(#c11MoleIn)"
              />
              <text
                x="237"
                y="164"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
              >
                ÷ V (L) → M
              </text>
              <text
                x="237"
                y="211"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold"
              >
                M × V (L) → n
              </text>

              {/* ================= CENTER HUB: 1 MOLE ================= */}
              <circle
                cx="340"
                cy="184"
                r="54"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="2.5"
              />
              <text
                x="340"
                y="175"
                textAnchor="middle"
                className="fill-[#FBF9F6] dark:fill-[#121316] font-serif text-[18px] font-bold"
              >
                1 MOLE
              </text>
              <text
                x="340"
                y="194"
                textAnchor="middle"
                className="fill-stone-300 dark:fill-stone-600 font-mono text-[10px] font-semibold"
              >
                (n = 1.0 mol)
              </text>
              <text
                x="340"
                y="209"
                textAnchor="middle"
                className="fill-amber-300 dark:fill-[#C2410C] font-mono text-[8.5px]"
              >
                SI AMOUNT HUB
              </text>
            </svg>
          </div>
        </PlateShell>

        {/* ================================================================= */}
        {/* CH 01 · PLATE II: LIMITING REAGENT STOICHIOMETRY VISUAL           */}
        {/* ================================================================= */}
        <PlateShell
          plateLabel="CURATORIAL PLATE II · CLASS XI · CH 01 STOICHIOMETRY"
          accentClass="text-[#047857] dark:text-emerald-400"
          title={
            <>
              Limiting Reagent Stoichiometry Visual (<MathTex tex="\text{N}_2 + 3\text{H}_2 \longrightarrow 2\text{NH}_3" />)
            </>
          }
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] inline-block" />
                Nitrogen (N)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block" />
                Hydrogen (H)
              </span>
            </>
          }
          caption="Stoichiometric requirement is 3 H₂ per 1 N₂. With 2 N₂ and 3 H₂ present initially, all 3 H₂ molecules are consumed completely to build 2 NH₃ molecules—leaving 1 N₂ molecule unreacted in excess. Thus H₂ is the limiting reagent."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 250"
              className="w-full h-auto"
              role="img"
              aria-label="Before and after molecular diagram of 2 N2 plus 3 H2 forming 2 NH3 plus 1 excess N2, showing H2 as the limiting reagent"
            >
              <defs>
                <marker
                  id="c11LimArrow"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
                </marker>
              </defs>

              {/* LEFT PANEL: BEFORE REACTION */}
              <rect
                x="14"
                y="14"
                width="274"
                height="222"
                rx="6"
                className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <text
                x="151"
                y="34"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold"
              >
                BEFORE REACTION · INITIAL MIXTURE
              </text>
              <text
                x="151"
                y="49"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                2 mol N₂ + 3 mol H₂
              </text>

              {/* 2 N2 molecules (left column of initial box) */}
              {[94, 152].map((cy, i) => (
                <g key={`n2-init-${i}`}>
                  <line x1="68" y1={cy - 3} x2="96" y2={cy - 3} stroke="#1D4ED8" strokeWidth="1.5" />
                  <line x1="68" y1={cy} x2="96" y2={cy} stroke="#1D4ED8" strokeWidth="1.5" />
                  <line x1="68" y1={cy + 3} x2="96" y2={cy + 3} stroke="#1D4ED8" strokeWidth="1.5" />
                  <circle cx="62" cy={cy} r="13" fill="#1D4ED8" />
                  <circle cx="102" cy={cy} r="13" fill="#1D4ED8" />
                  <text x="62" y={cy + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    N
                  </text>
                  <text x="102" y={cy + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    N
                  </text>
                </g>
              ))}
              <text
                x="82"
                y="186"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-semibold"
              >
                2 N₂ (Excess)
              </text>

              {/* 3 H2 molecules (right column of initial box) */}
              {[84, 124, 164].map((cy, i) => (
                <g key={`h2-init-${i}`}>
                  <line x1="196" y1={cy} x2="220" y2={cy} stroke="#D97706" strokeWidth="2.4" />
                  <circle cx="192" cy={cy} r="9" fill="#D97706" />
                  <circle cx="224" cy={cy} r="9" fill="#D97706" />
                  <text x="192" y={cy + 3.5} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">
                    H
                  </text>
                  <text x="224" y={cy + 3.5} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">
                    H
                  </text>
                </g>
              ))}
              <text
                x="208"
                y="186"
                textAnchor="middle"
                className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-semibold"
              >
                3 H₂ (Limiting)
              </text>

              {/* Bottom highlight strip inside Left Panel */}
              <rect
                x="28"
                y="200"
                width="246"
                height="24"
                rx="4"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/40 dark:stroke-amber-400/40"
                strokeWidth="1"
              />
              <text
                x="151"
                y="216"
                textAnchor="middle"
                className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[9px] font-semibold"
              >
                Need 6 H₂ for 2 N₂ → Only 3 H₂ available!
              </text>

              {/* CENTER REACTION ARROW */}
              <line
                x1="300"
                y1="126"
                x2="378"
                y2="126"
                className="stroke-[#1A1918] dark:stroke-[#F5F3EF]"
                strokeWidth="2.2"
                markerEnd="url(#c11LimArrow)"
              />
              <text
                x="340"
                y="108"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold"
              >
                N₂ + 3H₂
              </text>
              <text
                x="340"
                y="146"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
              >
                → 2NH₃
              </text>
              <text
                x="340"
                y="162"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]"
              >
                Ratio 1 : 3 : 2
              </text>

              {/* RIGHT PANEL: AFTER REACTION */}
              <rect
                x="392"
                y="14"
                width="274"
                height="222"
                rx="6"
                className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <text
                x="529"
                y="34"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold"
              >
                AFTER REACTION · FINAL PRODUCTS
              </text>
              <text
                x="529"
                y="49"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px]"
              >
                2 mol NH₃ Formed + 1 mol N₂ Unreacted
              </text>

              {/* 2 NH3 molecules */}
              {[98, 158].map((cy, i) => (
                <g key={`nh3-prod-${i}`}>
                  <line x1="462" y1={cy} x2="438" y2={cy - 14} stroke="#64748B" strokeWidth="2" />
                  <line x1="462" y1={cy} x2="438" y2={cy + 14} stroke="#64748B" strokeWidth="2" />
                  <line x1="462" y1={cy} x2="492" y2={cy} stroke="#64748B" strokeWidth="2" />
                  <circle cx="462" cy={cy} r="13" fill="#047857" />
                  <text x="462" y={cy + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    N
                  </text>
                  <circle cx="436" cy={cy - 14} r="8" fill="#D97706" />
                  <text x="436" y={cy - 11} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    H
                  </text>
                  <circle cx="436" cy={cy + 14} r="8" fill="#D97706" />
                  <text x="436" y={cy + 17} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    H
                  </text>
                  <circle cx="494" cy={cy} r="8" fill="#D97706" />
                  <text x="494" y={cy + 3} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    H
                  </text>
                </g>
              ))}
              <text
                x="462"
                y="191"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-semibold"
              >
                2 NH₃ Product
              </text>

              {/* Dashed box for 1 Excess N2 */}
              <rect
                x="540"
                y="78"
                width="110"
                height="94"
                rx="6"
                fill="none"
                className="stroke-stone-400 dark:stroke-stone-500"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <line x1="581" y1="117" x2="609" y2="117" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="581" y1="120" x2="609" y2="120" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="581" y1="123" x2="609" y2="123" stroke="#1D4ED8" strokeWidth="1.5" />
              <circle cx="575" cy="120" r="13" fill="#1D4ED8" opacity="0.88" />
              <circle cx="615" cy="120" r="13" fill="#1D4ED8" opacity="0.88" />
              <text x="575" y="124" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                N
              </text>
              <text x="615" y="124" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                N
              </text>
              <text
                x="595"
                y="153"
                textAnchor="middle"
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px] font-semibold"
              >
                1 N₂ Left Over
              </text>
              <text
                x="595"
                y="165"
                textAnchor="middle"
                className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]"
              >
                (Excess Reagent)
              </text>

              {/* Bottom takeaway strip inside Right Panel */}
              <rect
                x="406"
                y="200"
                width="246"
                height="24"
                rx="4"
                className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/40 dark:stroke-emerald-400/40"
                strokeWidth="1"
              />
              <text
                x="529"
                y="216"
                textAnchor="middle"
                className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9px] font-semibold"
              >
                0 H₂ remains → Limiting Reagent dictates yield!
              </text>
            </svg>
          </div>
        </PlateShell>
      </div>
    );
  }

  /* ======================================================================= */
  /* CH 02 · STRUCTURE OF ATOM (Plate I: Hydrogen Spectrum + Plate II: s/p/d)*/
  /* ======================================================================= */
  const levels = [
    { n: '∞', y: 36, energy: '0.00 eV', dashed: true },
    { n: '6', y: 58, energy: '−0.38 eV', dashed: false },
    { n: '5', y: 80, energy: '−0.54 eV', dashed: false },
    { n: '4', y: 108, energy: '−0.85 eV', dashed: false },
    { n: '3', y: 146, energy: '−1.51 eV', dashed: false },
    { n: '2', y: 202, energy: '−3.40 eV', dashed: false },
    { n: '1', y: 274, energy: '−13.60 eV', dashed: false },
  ];

  const yOf = (n: number) =>
    n === 1 ? 274 : n === 2 ? 202 : n === 3 ? 146 : n === 4 ? 108 : n === 5 ? 80 : 58;

  return (
    <div className="space-y-6">
      {/* =================================================================== */}
      {/* CH 02 · PLATE I: HYDROGEN ATOMIC EMISSION SPECTRUM                  */}
      {/* =================================================================== */}
      <PlateShell
        plateLabel="CURATORIAL PLATE I · CLASS XI · CH 02 STRUCTURE OF ATOM"
        accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
        title={
          <>
            Hydrogen Atomic Emission Spectrum (<MathTex tex="n = 1 \text{ to } \infty" /> Spectral Series)
          </>
        }
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6D28D9] inline-block" />
              Lyman (UV)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] inline-block" />
              Balmer (Visible)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] inline-block" />
              Paschen / Brackett / Pfund (IR)
            </span>
          </>
        }
        caption="Quantised electron transitions from higher shells (n₂) to lower stationary states (n₁) emit discrete photons obeying the Rydberg equation. Only the Balmer series (n₁ = 2) falls in the visible region (410–656 nm)."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 322"
            className="w-full h-auto"
            role="img"
            aria-label="Hydrogen atomic emission spectrum energy level ladder from n=1 to infinity showing Lyman UV, Balmer Visible, Paschen IR, Brackett IR, and Pfund IR series"
          >
            <defs>
              <marker id="lymanArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#6D28D9" />
              </marker>
              <marker id="balmerRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#DC2626" />
              </marker>
              <marker id="balmerCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
              <marker id="balmerBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="balmerViolet" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#7C3AED" />
              </marker>
              <marker id="paschenArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
              <marker id="brackettArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
              <marker id="pfundArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#B45309" />
              </marker>
              <marker id="axisUp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-500 dark:fill-stone-400" />
              </marker>
            </defs>

            {/* Left Energy Axis */}
            <line
              x1="44"
              y1="286"
              x2="44"
              y2="24"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.5"
              markerEnd="url(#axisUp)"
            />
            <text
              x="24"
              y="156"
              transform="rotate(-90 24 156)"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400 font-mono text-[9.5px] font-semibold"
            >
              Energy E (eV)
            </text>

            {/* Horizontal Stationary Energy Levels */}
            {levels.map((lv) => (
              <g key={lv.n}>
                <line
                  x1="62"
                  y1={lv.y}
                  x2="574"
                  y2={lv.y}
                  className={
                    lv.n === '1'
                      ? 'stroke-[#1A1918] dark:stroke-[#F5F3EF]'
                      : lv.n === '2'
                        ? 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]'
                        : 'stroke-stone-400 dark:stroke-stone-600'
                  }
                  strokeWidth={lv.n === '1' || lv.n === '2' ? '1.8' : '1.1'}
                  strokeDasharray={lv.dashed ? '4 4' : undefined}
                />
                <text
                  x="582"
                  y={lv.y + 3.5}
                  className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold"
                >
                  n = {lv.n}
                </text>
                <text
                  x="620"
                  y={lv.y + 3.5}
                  className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.8px]"
                >
                  {lv.energy}
                </text>
              </g>
            ))}

            {/* 1. LYMAN SERIES (n1 = 1, UV) */}
            {[2, 3, 4, 5, 6].map((n2, idx) => (
              <line
                key={`ly-${n2}`}
                x1={84 + idx * 18}
                y1={yOf(n2)}
                x2={84 + idx * 18}
                y2={yOf(1) - 4}
                stroke="#6D28D9"
                strokeWidth="1.6"
                markerEnd="url(#lymanArr)"
              />
            ))}
            <rect
              x="72"
              y="282"
              width="98"
              height="30"
              rx="4"
              className="fill-[#F5F2FC] dark:fill-[#1D1829] stroke-[#6D28D9]/50"
              strokeWidth="1"
            />
            <text x="121" y="295" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-400 font-mono text-[9px] font-bold">
              LYMAN (UV)
            </text>
            <text x="121" y="307" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              n₁ = 1 · n₂ ≥ 2
            </text>

            {/* 2. BALMER SERIES (n1 = 2, Visible) */}
            {[
              { n2: 3, color: '#DC2626', marker: 'url(#balmerRed)', wl: '656' },
              { n2: 4, color: '#0284C7', marker: 'url(#balmerCyan)', wl: '486' },
              { n2: 5, color: '#1D4ED8', marker: 'url(#balmerBlue)', wl: '434' },
              { n2: 6, color: '#7C3AED', marker: 'url(#balmerViolet)', wl: '410' },
            ].map((tr, idx) => (
              <g key={`ba-${tr.n2}`}>
                <line
                  x1={212 + idx * 24}
                  y1={yOf(tr.n2)}
                  x2={212 + idx * 24}
                  y2={yOf(2) - 4}
                  stroke={tr.color}
                  strokeWidth="1.8"
                  markerEnd={tr.marker}
                />
                <text
                  x={212 + idx * 24}
                  y="217"
                  textAnchor="middle"
                  fill={tr.color}
                  className="font-mono text-[8px] font-bold"
                >
                  {tr.wl}
                </text>
              </g>
            ))}
            <text
              x="248"
              y="228"
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]"
            >
              (wavelength in nm)
            </text>
            <rect
              x="194"
              y="236"
              width="108"
              height="30"
              rx="4"
              className="fill-[#FEF2F2] dark:fill-[#2A1517] stroke-[#DC2626]/50"
              strokeWidth="1"
            />
            <text x="248" y="249" textAnchor="middle" className="fill-[#DC2626] dark:fill-rose-400 font-mono text-[9px] font-bold">
              BALMER (VISIBLE)
            </text>
            <text x="248" y="261" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              n₁ = 2 · n₂ ≥ 3
            </text>

            {/* 3. PASCHEN SERIES (n1 = 3, IR) */}
            {[4, 5, 6].map((n2, idx) => (
              <line
                key={`pa-${n2}`}
                x1={342 + idx * 20}
                y1={yOf(n2)}
                x2={342 + idx * 20}
                y2={yOf(3) - 4}
                stroke="#C2410C"
                strokeWidth="1.6"
                markerEnd="url(#paschenArr)"
              />
            ))}
            <rect
              x="324"
              y="156"
              width="78"
              height="30"
              rx="4"
              className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/50"
              strokeWidth="1"
            />
            <text x="363" y="169" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
              PASCHEN (IR)
            </text>
            <text x="363" y="181" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              n₁ = 3
            </text>

            {/* 4. BRACKETT SERIES (n1 = 4, IR) */}
            {[5, 6].map((n2, idx) => (
              <line
                key={`br-${n2}`}
                x1={444 + idx * 22}
                y1={yOf(n2)}
                x2={444 + idx * 22}
                y2={yOf(4) - 4}
                stroke="#047857"
                strokeWidth="1.6"
                markerEnd="url(#brackettArr)"
              />
            ))}
            <rect
              x="416"
              y="116"
              width="78"
              height="30"
              rx="4"
              className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/50"
              strokeWidth="1"
            />
            <text x="455" y="129" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
              BRACKETT (IR)
            </text>
            <text x="455" y="141" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              n₁ = 4
            </text>

            {/* 5. PFUND SERIES (n1 = 5, Far-IR) */}
            <line
              x1={536}
              y1={yOf(6)}
              x2={536}
              y2={yOf(5) - 4}
              stroke="#B45309"
              strokeWidth="1.6"
              markerEnd="url(#pfundArr)"
            />
            <rect
              x="500"
              y="88"
              width="70"
              height="28"
              rx="4"
              className="fill-[#FEF9EC] dark:fill-[#262012] stroke-[#B45309]/50"
              strokeWidth="1"
            />
            <text x="535" y="100" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8.5px] font-bold">
              PFUND (IR)
            </text>
            <text x="535" y="111" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              n₁ = 5
            </text>
          </svg>
        </div>
      </PlateShell>

      {/* =================================================================== */}
      {/* CH 02 · PLATE II: SHAPES OF s, p, d ORBITALS & NODAL PLANES         */}
      {/* =================================================================== */}
      <PlateShell
        plateLabel="CURATORIAL PLATE II · CLASS XI · CH 02 QUANTUM ORBITALS"
        accentClass="text-[#047857] dark:text-emerald-400"
        title={
          <>
            Boundary Surface Shapes of <MathTex tex="s,\; p,\; d" /> Orbitals &amp; Nodal Planes
          </>
        }
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]/80 inline-block" />
              Positive Phase (+Ψ)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]/80 inline-block" />
              Negative Phase (−Ψ)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 border-t-2 border-dashed border-stone-500 inline-block" />
              Nodal Plane / Cone
            </span>
          </>
        }
        caption="Top row: Spherically symmetric 1s orbital (l = 0, zero angular nodes) and three mutually perpendicular 2p dumbbell orbitals (l = 1, one nodal plane each). Bottom row: Three characteristic 3d orbitals (l = 2, two angular nodes)—note the axial lobes of 3dx²−y² vs. inter-axial 3dxy and the equatorial torus of 3dz²."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 356"
            className="w-full h-auto"
            role="img"
            aria-label="Boundary surface shapes of 1s, 2px, 2py, 2pz, 3dxy, 3dx2-y2, and 3dz2 atomic orbitals showing positive and negative lobes and dashed nodal planes"
          >
            {/* ==================== ROW 1: 1s, 2px, 2py, 2pz ==================== */}
            {/* 1s Orbital */}
            <rect
              x="12"
              y="12"
              width="154"
              height="146"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="89" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              1s (l = 0)
            </text>
            <line x1="89" y1="42" x2="89" y2="128" className="stroke-stone-300 dark:stroke-stone-600" strokeWidth="1" />
            <line x1="46" y1="85" x2="132" y2="85" className="stroke-stone-300 dark:stroke-stone-600" strokeWidth="1" />
            <circle cx="89" cy="85" r="28" fill="#1D4ED8" fillOpacity="0.24" stroke="#1D4ED8" strokeWidth="1.8" />
            <text x="89" y="89" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              +
            </text>
            <text x="89" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Spherical · 0 Nodes
            </text>

            {/* 2px Orbital */}
            <rect
              x="179"
              y="12"
              width="154"
              height="146"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="256" y="30" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              2p
              <tspan dy="2" fontSize="8">
                x
              </tspan>
              <tspan dy="-2"> (l = 1)</tspan>
            </text>
            <line x1="204" y1="85" x2="308" y2="85" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1" />
            <text x="312" y="88" className="fill-stone-500 font-mono text-[8px]">x</text>
            {/* Nodal plane yz */}
            <line
              x1="256"
              y1="44"
              x2="256"
              y2="126"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.3"
              strokeDasharray="3.5 3"
            />
            <ellipse cx="280" cy="85" rx="23" ry="14" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.6" />
            <ellipse cx="232" cy="85" rx="23" ry="14" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.6" />
            <text x="282" y="89" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">+</text>
            <text x="230" y="89" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
            <text x="256" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Nodal Plane: yz
            </text>

            {/* 2py Orbital */}
            <rect
              x="346"
              y="12"
              width="154"
              height="146"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="423" y="30" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              2p
              <tspan dy="2" fontSize="8">
                y
              </tspan>
              <tspan dy="-2"> (l = 1)</tspan>
            </text>
            <line x1="382" y1="112" x2="464" y2="58" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1" />
            <text x="468" y="56" className="fill-stone-500 font-mono text-[8px]">y</text>
            {/* Nodal plane xz */}
            <line
              x1="384"
              y1="60"
              x2="462"
              y2="110"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.3"
              strokeDasharray="3.5 3"
            />
            <g transform="rotate(-33 423 85)">
              <ellipse cx="446" cy="85" rx="22" ry="13" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.6" />
              <ellipse cx="400" cy="85" rx="22" ry="13" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.6" />
            </g>
            <text x="444" y="74" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">+</text>
            <text x="402" y="102" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
            <text x="423" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Nodal Plane: xz
            </text>

            {/* 2pz Orbital */}
            <rect
              x="513"
              y="12"
              width="155"
              height="146"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="590" y="30" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              2p
              <tspan dy="2" fontSize="8">
                z
              </tspan>
              <tspan dy="-2"> (l = 1)</tspan>
            </text>
            <line x1="590" y1="40" x2="590" y2="128" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1" />
            <text x="596" y="45" className="fill-stone-500 font-mono text-[8px]">z</text>
            {/* Nodal plane xy */}
            <line
              x1="540"
              y1="85"
              x2="640"
              y2="85"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.3"
              strokeDasharray="3.5 3"
            />
            <ellipse cx="590" cy="63" rx="14" ry="21" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.6" />
            <ellipse cx="590" cy="107" rx="14" ry="21" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.6" />
            <text x="590" y="66" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">+</text>
            <text x="590" y="111" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">−</text>
            <text x="590" y="144" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Nodal Plane: xy
            </text>

            {/* ==================== ROW 2: 3dxy, 3dx2-y2, 3dz2 ==================== */}
            {/* 3dxy Orbital */}
            <rect
              x="12"
              y="170"
              width="210"
              height="148"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="117" y="188" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              3d
              <tspan dy="2" fontSize="8">
                xy
              </tspan>
              <tspan dy="-2"> · Between Axes</tspan>
            </text>
            {/* Dashed nodal planes along x and y axes */}
            <line x1="117" y1="200" x2="117" y2="294" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" strokeDasharray="3.5 3" />
            <line x1="65" y1="247" x2="169" y2="247" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" strokeDasharray="3.5 3" />
            <text x="172" y="250" className="fill-stone-500 font-mono text-[8px]">x</text>
            <text x="122" y="206" className="fill-stone-500 font-mono text-[8px]">y</text>
            {/* 4 diagonal lobes */}
            <g transform="rotate(-45 117 247)">
              <ellipse cx="141" cy="247" rx="22" ry="11" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.5" />
              <ellipse cx="93" cy="247" rx="22" ry="11" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.5" />
            </g>
            <g transform="rotate(45 117 247)">
              <ellipse cx="141" cy="247" rx="22" ry="11" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.5" />
              <ellipse cx="93" cy="247" rx="22" ry="11" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.5" />
            </g>
            <text x="135" y="232" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">+</text>
            <text x="99" y="268" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">+</text>
            <text x="99" y="232" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">−</text>
            <text x="135" y="268" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">−</text>
            <text x="117" y="307" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              2 Nodal Planes (xz, yz)
            </text>

            {/* 3dx2-y2 Orbital */}
            <rect
              x="235"
              y="170"
              width="210"
              height="148"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="340" y="188" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              3d
              <tspan dy="2" fontSize="8">
                x²−y²
              </tspan>
              <tspan dy="-2"> · Along Axes</tspan>
            </text>
            {/* Solid x/y axes */}
            <line x1="340" y1="200" x2="340" y2="294" className="stroke-stone-300 dark:stroke-stone-600" strokeWidth="1" />
            <line x1="288" y1="247" x2="392" y2="247" className="stroke-stone-300 dark:stroke-stone-600" strokeWidth="1" />
            <text x="395" y="250" className="fill-stone-500 font-mono text-[8px]">x</text>
            <text x="345" y="206" className="fill-stone-500 font-mono text-[8px]">y</text>
            {/* Diagonal dashed nodal planes */}
            <line x1="298" y1="205" x2="382" y2="289" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="3.5 3" />
            <line x1="382" y1="205" x2="298" y2="289" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="3.5 3" />
            {/* 4 axial lobes */}
            <ellipse cx="364" cy="247" rx="22" ry="11" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.5" />
            <ellipse cx="316" cy="247" rx="22" ry="11" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.5" />
            <ellipse cx="340" cy="223" rx="11" ry="22" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.5" />
            <ellipse cx="340" cy="271" rx="11" ry="22" fill="#C2410C" fillOpacity="0.24" stroke="#C2410C" strokeWidth="1.5" />
            <text x="366" y="250" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">+</text>
            <text x="314" y="250" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">+</text>
            <text x="340" y="226" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">−</text>
            <text x="340" y="274" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">−</text>
            <text x="340" y="307" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              2 Diagonal Nodal Planes
            </text>

            {/* 3dz2 Orbital */}
            <rect
              x="458"
              y="170"
              width="210"
              height="148"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="563" y="188" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              3d
              <tspan dy="2" fontSize="8">
                z²
              </tspan>
              <tspan dy="-2"> · Dumbbell + Torus</tspan>
            </text>
            <line x1="563" y1="200" x2="563" y2="294" className="stroke-stone-300 dark:stroke-stone-600" strokeWidth="1" />
            <text x="569" y="206" className="fill-stone-500 font-mono text-[8px]">z</text>
            {/* 2 Conical nodal surfaces */}
            <line x1="524" y1="214" x2="602" y2="280" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="3.5 3" />
            <line x1="602" y1="214" x2="524" y2="280" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="3.5 3" />
            {/* z-axis lobes */}
            <ellipse cx="563" cy="222" rx="13" ry="22" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.6" />
            <ellipse cx="563" cy="272" rx="13" ry="22" fill="#1D4ED8" fillOpacity="0.26" stroke="#1D4ED8" strokeWidth="1.6" />
            {/* Equatorial torus / donut ring */}
            <ellipse cx="563" cy="247" rx="34" ry="11" fill="#C2410C" fillOpacity="0.28" stroke="#C2410C" strokeWidth="1.6" />
            <ellipse cx="563" cy="247" rx="14" ry="4.5" className="fill-white dark:fill-[#1B1D22]" stroke="#C2410C" strokeWidth="1" />
            <text x="563" y="224" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">+</text>
            <text x="563" y="276" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">+</text>
            <text x="589" y="250" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">−</text>
            <text x="563" y="307" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              2 Conical Nodal Surfaces (0 Planes)
            </text>

            {/* Bottom Master Node Formula Strip */}
            <rect
              x="12"
              y="326"
              width="656"
              height="22"
              rx="4"
              className="fill-[#F4F1EA] dark:fill-[#23262E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1"
            />
            <text
              x="340"
              y="340.5"
              textAnchor="middle"
              className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold"
            >
              NODES FORMULA:   Radial (Spherical) = n − l − 1   ·   Angular (Planar) = l   ·   Total Nodes = n − 1
            </text>
          </svg>
        </div>
      </PlateShell>
    </div>
  );
};

// Note: Below helper is rendered when type === 'periodic-trends' or 'molecular-orbital'
export const Class11Ch3Ch4Plates: React.FC<{
  type: 'periodic-trends' | 'molecular-orbital';
}> = ({ type }) => {
  if (type === 'periodic-trends') {
    // Exact NCERT Period 2 IE1 data (kJ mol⁻¹): Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081
    const iePoints = [
      { sym: 'Li', z: 3, val: 520, x: 96, y: 214, anomaly: false },
      { sym: 'Be', z: 4, val: 899, x: 170, y: 173, anomaly: true },
      { sym: 'B', z: 5, val: 801, x: 244, y: 184, anomaly: true },
      { sym: 'C', z: 6, val: 1086, x: 318, y: 152, anomaly: false },
      { sym: 'N', z: 7, val: 1402, x: 392, y: 118, anomaly: true },
      { sym: 'O', z: 8, val: 1314, x: 466, y: 128, anomaly: true },
      { sym: 'F', z: 9, val: 1681, x: 540, y: 88, anomaly: false },
      { sym: 'Ne', z: 10, val: 2081, x: 614, y: 44, anomaly: false },
    ];
    const polyPts = iePoints.map((p) => `${p.x},${p.y}`).join(' ');

    return (
      <div className="space-y-6">
        {/* ================================================================= */}
        {/* CH 03 · PLATE I: PERIODIC TRENDS COMPASS MAP                      */}
        {/* ================================================================= */}
        <PlateShell
          plateLabel="CURATORIAL PLATE I · CLASS XI · CH 03 PERIODICITY"
          accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
          title={
            <>
              Periodic Trends Compass Map (<MathTex tex="r,\; \Delta_i H,\; \Delta_{eg} H,\; \text{EN}" />)
            </>
          }
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                Across Period (→)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                Down Group (↓)
              </span>
            </>
          }
          caption="Across a period (left → right), rising effective nuclear charge contracts atomic radius and increases ionisation enthalpy, electronegativity, and non-metallic character. Down a group (top ↓ bottom), added principal shells enlarge radius and boost metallic character."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 318"
              className="w-full h-auto"
              role="img"
              aria-label="Periodic table compass map showing trends across a period and down a group for atomic radius, ionisation enthalpy, electron gain enthalpy, electronegativity, and metallic character"
            >
              <defs>
                <marker id="c11PtRight" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
                </marker>
                <marker id="c11PtDown" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-[#C2410C] dark:fill-amber-400" />
                </marker>
              </defs>

              {/* Top Banner: Across Period -> */}
              <rect
                x="118"
                y="10"
                width="536"
                height="42"
                rx="6"
                className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8]/45 dark:stroke-[#60A5FA]/45"
                strokeWidth="1.2"
              />
              <line
                x1="134"
                y1="25"
                x2="634"
                y2="25"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="2"
                markerEnd="url(#c11PtRight)"
              />
              <text
                x="384"
                y="21"
                textAnchor="middle"
                className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
              >
                ACROSS A PERIOD (LEFT → RIGHT · Z
                <tspan dy="2" fontSize="7">eff</tspan>
                <tspan dy="-2"> INCREASES)</tspan>
              </text>
              <text
                x="384"
                y="43"
                textAnchor="middle"
                className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-semibold"
              >
                Radius ↓ · Δ
                <tspan dy="2" fontSize="7">i</tspan>
                <tspan dy="-2">H ↑ · (−Δ</tspan>
                <tspan dy="2" fontSize="7">eg</tspan>
                <tspan dy="-2">H) ↑ · Electronegativity ↑ · Metallic ↓</tspan>
              </text>

              {/* Left Sidebar: Down Group ↓ */}
              <rect
                x="14"
                y="66"
                width="90"
                height="182"
                rx="6"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/45 dark:stroke-amber-400/45"
                strokeWidth="1.2"
              />
              <line
                x1="88"
                y1="82"
                x2="88"
                y2="234"
                className="stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="2"
                markerEnd="url(#c11PtDown)"
              />
              <text
                x="48"
                y="92"
                textAnchor="middle"
                className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold"
              >
                DOWN
              </text>
              <text
                x="48"
                y="104"
                textAnchor="middle"
                className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold"
              >
                GROUP ↓
              </text>
              <text x="48" y="128" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
                Radius ↑
              </text>
              <text x="48" y="148" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
                Metallic ↑
              </text>
              <text x="48" y="172" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Δ
                <tspan dy="2" fontSize="6.5">i</tspan>
                <tspan dy="-2">H ↓</tspan>
              </text>
              <text x="48" y="192" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                EN ↓
              </text>
              <text x="48" y="212" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                (−Δ
                <tspan dy="2" fontSize="6.5">eg</tspan>
                <tspan dy="-2">H) ↓</tspan>
              </text>
              <text x="48" y="232" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                (n shells ↑)
              </text>

              {/* Periodic Table Block Silhouettes */}
              {/* H & He caps */}
              <rect x="118" y="66" width="38" height="24" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />
              <text x="137" y="82" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-300 font-mono text-[9.5px] font-bold">H</text>

              <rect x="616" y="66" width="38" height="24" rx="3" className="fill-[#F5F2FC] dark:fill-[#1D1829] stroke-[#6D28D9] dark:stroke-violet-400" strokeWidth="1.2" />
              <text x="635" y="82" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-300 font-mono text-[9.5px] font-bold">He</text>

              {/* s-block (Groups 1-2) */}
              <rect x="118" y="94" width="78" height="154" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" />
              <text x="157" y="148" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">s-Block</text>
              <text x="157" y="164" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">Groups 1–2</text>
              <text x="157" y="179" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">ns¹⁻²</text>
              {/* Bottom-left pin: Cs/Fr */}
              <rect x="124" y="216" width="66" height="26" rx="3" className="fill-[#C2410C] dark:fill-amber-500" />
              <text x="157" y="228" textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[8px] font-bold">Cs / Fr</text>
              <text x="157" y="238" textAnchor="middle" className="fill-amber-100 dark:fill-[#121316] font-mono text-[7px]">Max Radius</text>

              {/* d-block (Groups 3-12) */}
              <rect x="204" y="138" width="236" height="110" rx="4" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.4" />
              <text x="322" y="182" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                d-Block (Transition Elements)
              </text>
              <text x="322" y="199" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Groups 3–12 · (n − 1)d¹⁻¹⁰ ns⁰⁻²
              </text>
              <text x="322" y="216" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Bridge between reactive metals &amp; non-metals
              </text>

              {/* p-block (Groups 13-18) */}
              <rect x="448" y="94" width="206" height="154" rx="4" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" />
              <text x="551" y="168" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">p-Block</text>
              <text x="551" y="184" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">Groups 13–18 · ns² np¹⁻⁶</text>
              {/* Top-right pins: F & Cl */}
              <rect x="458" y="102" width="90" height="32" rx="3" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
              <text x="503" y="115" textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[8px] font-bold">F (EN = 4.0)</text>
              <text x="503" y="127" textAnchor="middle" className="fill-blue-100 dark:fill-[#121316] font-mono text-[7.2px]">Max Electronegativity</text>

              <rect x="556" y="102" width="90" height="32" rx="3" className="fill-[#047857] dark:fill-emerald-400" />
              <text x="601" y="115" textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[8px] font-bold">Cl (−349 kJ)</text>
              <text x="601" y="127" textAnchor="middle" className="fill-emerald-100 dark:fill-[#121316] font-mono text-[7.2px]">Most Negative ΔegH</text>

              <text x="551" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Basic Oxides (Left) → Amphoteric → Acidic (Right)
              </text>

              {/* f-block (Lanthanoids & Actinoids) */}
              <rect x="186" y="262" width="380" height="44" rx="4" className="fill-[#F5F2FC] dark:fill-[#1D1829] stroke-[#6D28D9] dark:stroke-violet-400" strokeWidth="1.3" />
              <text x="376" y="280" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-300 font-mono text-[10px] font-bold">
                f-Block (Inner Transition · Lanthanoids 4f &amp; Actinoids 5f)
              </text>
              <text x="376" y="296" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                (n − 2)f¹⁻¹⁴ (n − 1)d⁰⁻¹ ns² · Group 3 (Periods 6 &amp; 7)
              </text>
            </svg>
          </div>
        </PlateShell>

        {/* ================================================================= */}
        {/* CH 03 · PLATE II: PERIOD 2 IE1 ANOMALIES GRAPH                    */}
        {/* ================================================================= */}
        <PlateShell
          plateLabel="CURATORIAL PLATE II · CLASS XI · CH 03 IONISATION ANOMALIES"
          accentClass="text-[#C2410C] dark:text-amber-400"
          title={
            <>
              Second Period First Ionisation Enthalpy (<MathTex tex="\Delta_i H_1" />) Anomalies (<MathTex tex="\text{Li} \to \text{Ne}" />)
            </>
          }
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                General Rising Trend
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                Exam Anomalies (Be &gt; B, N &gt; O)
              </span>
            </>
          }
          caption="Exact NCERT ΔᵢH₁ values (kJ mol⁻¹) across Period 2. Rising nuclear charge drives the overall climb from Li (520) to Ne (2081), punctuated by two mandatory CBSE dips: Be → B (2s² penetration vs. shielded 2p¹) and N → O (extra-stable half-filled 2p³ vs. paired 2p⁴ repulsion)."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 286"
              className="w-full h-auto"
              role="img"
              aria-label="Line graph of second period first ionisation enthalpy from Lithium to Neon showing anomalous dips from Beryllium to Boron and Nitrogen to Oxygen"
            >
              {/* Grid lines */}
              {[
                { label: '2200', y: 32 },
                { label: '1700', y: 86 },
                { label: '1200', y: 140 },
                { label: '700', y: 194 },
                { label: '200', y: 248 },
              ].map((g) => (
                <g key={g.label}>
                  <line
                    x1="64"
                    y1={g.y}
                    x2="646"
                    y2={g.y}
                    className="stroke-[#E7E4DF] dark:stroke-[#2A2D34]"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="56"
                    y={g.y + 3.5}
                    textAnchor="end"
                    className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.8px]"
                  >
                    {g.label}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1="64" y1="248" x2="648" y2="248" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
              <line x1="64" y1="248" x2="64" y2="22" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
              <text
                x="18"
                y="136"
                transform="rotate(-90 18 136)"
                textAnchor="middle"
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
              >
                ΔᵢH₁ (kJ mol⁻¹)
              </text>
              <text
                x="356"
                y="278"
                textAnchor="middle"
                className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px] font-semibold"
              >
                Period 2 Elements (Atomic Number Z = 3 → 10)
              </text>

              {/* Main trend polyline */}
              <polyline
                points={polyPts}
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="2.4"
              />

              {/* Highlight anomalous dip segments in terracotta */}
              <line x1="170" y1="173" x2="244" y2="184" stroke="#C2410C" strokeWidth="3.2" />
              <line x1="392" y1="118" x2="466" y2="128" stroke="#C2410C" strokeWidth="3.2" />

              {/* Anomaly Callout 1: Be > B */}
              <rect
                x="110"
                y="96"
                width="174"
                height="44"
                rx="5"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="1.2"
              />
              <text x="197" y="113" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                ANOMALY 1: Be (899) &gt; B (801)
              </text>
              <text x="197" y="129" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                Penetrating 2s² &gt; shielded 2p¹
              </text>
              <line x1="197" y1="140" x2="207" y2="176" stroke="#C2410C" strokeWidth="1.1" strokeDasharray="3 2" />

              {/* Anomaly Callout 2: N > O */}
              <rect
                x="320"
                y="34"
                width="184"
                height="44"
                rx="5"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="1.2"
              />
              <text x="412" y="51" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                ANOMALY 2: N (1402) &gt; O (1314)
              </text>
              <text x="412" y="67" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
                Half-filled 2p³ &gt; paired 2p⁴ repulsion
              </text>
              <line x1="412" y1="78" x2="424" y2="119" stroke="#C2410C" strokeWidth="1.1" strokeDasharray="3 2" />

              {/* Data Nodes & X-Axis Labels */}
              {iePoints.map((pt) => (
                <g key={pt.sym}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    className={
                      pt.anomaly
                        ? 'fill-[#C2410C] dark:fill-amber-400 stroke-white dark:stroke-[#121316]'
                        : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]'
                    }
                    strokeWidth="1.6"
                  />
                  <text
                    x={pt.x}
                    y={pt.sym === 'B' || pt.sym === 'O' ? pt.y + 18 : pt.y - 10}
                    textAnchor="middle"
                    className={
                      pt.anomaly
                        ? 'fill-[#C2410C] dark:fill-amber-300 font-mono text-[8.5px] font-bold'
                        : 'fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold'
                    }
                  >
                    {pt.val}
                  </text>
                  <text
                    x={pt.x}
                    y="262"
                    textAnchor="middle"
                    className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold"
                  >
                    {pt.sym}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </PlateShell>
      </div>
    );
  }

  /* ======================================================================= */
  /* CH 04 · CHEMICAL BONDING (Plate I: MO N2 vs O2 + Plate II: Dipoles)     */
  /* ======================================================================= */
  return (
    <div className="space-y-6">
      {/* =================================================================== */}
      {/* CH 04 · PLATE I: MO ENERGY DIAGRAMS (N2 vs. O2 — s-p MIXING)        */}
      {/* =================================================================== */}
      <PlateShell
        plateLabel="CURATORIAL PLATE I · CLASS XI · CH 04 MOLECULAR ORBITAL THEORY"
        accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
        title={
          <>
            Molecular Orbital Energy Ladders: <MathTex tex="\text{N}_2\ (\le 14e^-)" /> vs.{' '}
            <MathTex tex="\text{O}_2\ (> 14e^-)" /> (<MathTex tex="s\text{–}p" /> Mixing Crossover)
          </>
        }
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Bonding MO (σ, π)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
              Antibonding MO (σ*, π*)
            </span>
          </>
        }
        caption="Left: Up to 14 electrons (B₂, C₂, N₂), s–p mixing lifts σ2pz ABOVE degenerate π2px = π2py; N₂ has Bond Order = 3.0 and zero unpaired electrons (diamagnetic). Right: Beyond 14 electrons (O₂, F₂), σ2pz lies BELOW π2px = π2py; O₂ places two parallel electrons in π*2px and π*2py (BO = 2.0, paramagnetic)."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 342"
            className="w-full h-auto"
            role="img"
            aria-label="Side-by-side Molecular Orbital energy level diagrams for N2 with s-p mixing crossover and O2 showing two unpaired electrons in pi star 2p orbitals"
          >
            <defs>
              <marker id="c11MoAxis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-500 dark:fill-stone-400" />
              </marker>
            </defs>

            {/* Shared Energy Axis */}
            <line x1="26" y1="316" x2="26" y2="24" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" markerEnd="url(#c11MoAxis)" />
            <text x="14" y="172" transform="rotate(-90 14 172)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold">
              Energy (2p MOs)
            </text>

            {/* ================= LEFT PANEL: N2 (<= 14 e-) ================= */}
            <rect
              x="42"
              y="12"
              width="284"
              height="318"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="184" y="32" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              (a) N₂ (14e⁻) · s–p Mixing (≤ 14e⁻)
            </text>
            <text x="184" y="46" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              π2p<tspan dy="2" fontSize="6.5">x</tspan><tspan dy="-2"> = π2p</tspan><tspan dy="2" fontSize="6.5">y</tspan><tspan dy="-2"> lies BELOW σ2p</tspan><tspan dy="2" fontSize="6.5">z</tspan>
            </text>

            {/* σ*2pz (empty) */}
            <rect x="150" y="64" width="68" height="22" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/70" strokeWidth="1.3" />
            <text x="226" y="79" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-semibold">
              σ*2p<tspan dy="2" fontSize="7">z</tspan>
            </text>

            {/* π*2px = π*2py (empty) */}
            <rect x="108" y="106" width="66" height="22" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/70" strokeWidth="1.3" />
            <rect x="194" y="106" width="66" height="22" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/70" strokeWidth="1.3" />
            <text x="184" y="142" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-semibold">
              π*2p<tspan dy="2" fontSize="6.8">x</tspan><tspan dy="-2"> = π*2p</tspan><tspan dy="2" fontSize="6.8">y</tspan><tspan dy="-2"> (empty)</tspan>
            </text>

            {/* σ2pz (ABOVE π2p in N2! Filled ⇅) */}
            <rect x="150" y="160" width="68" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <text x="184" y="176" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
              ↑↓
            </text>
            <text x="226" y="176" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              σ2p<tspan dy="2" fontSize="7">z</tspan>
            </text>

            {/* π2px = π2py (BELOW σ2pz in N2! Filled ⇅ ⇅) */}
            <rect x="108" y="206" width="66" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <rect x="194" y="206" width="66" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <text x="141" y="222" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">↑↓</text>
            <text x="227" y="222" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">↑↓</text>
            <text x="184" y="245" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              π2p<tspan dy="2" fontSize="6.8">x</tspan><tspan dy="-2"> = π2p</tspan><tspan dy="2" fontSize="6.8">y</tspan><tspan dy="-2"> (4e⁻)</tspan>
            </text>

            {/* Core note + Result strip */}
            <text x="184" y="268" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Core: σ1s² σ*1s² σ2s² σ*2s² (N<tspan dy="2" fontSize="6.5">b</tspan><tspan dy="-2"> = 10, N</tspan><tspan dy="2" fontSize="6.5">a</tspan><tspan dy="-2"> = 4)</tspan>
            </text>
            <rect x="58" y="280" width="252" height="36" rx="4" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/50" strokeWidth="1.1" />
            <text x="184" y="295" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              N₂: Bond Order = ½(10 − 4) = 3.0
            </text>
            <text x="184" y="309" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              0 Unpaired Electrons → DIAMAGNETIC
            </text>

            {/* ================= CENTER CROSSOVER INDICATOR ================= */}
            <line x1="330" y1="172" x2="380" y2="218" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" strokeDasharray="3 2.5" />
            <line x1="330" y1="218" x2="380" y2="172" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" strokeDasharray="3 2.5" />
            <rect x="331" y="132" width="48" height="28" rx="4" className="fill-[#F4F1EA] dark:fill-[#23262E] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <text x="355" y="144" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[7.5px] font-bold">s–p</text>
            <text x="355" y="155" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.2px] font-bold">SWAP</text>

            {/* ================= RIGHT PANEL: O2 (> 14 e-) ================= */}
            <rect
              x="384"
              y="12"
              width="284"
              height="318"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="526" y="32" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              (b) O₂ (16e⁻) · Standard Order (&gt; 14e⁻)
            </text>
            <text x="526" y="46" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              σ2p<tspan dy="2" fontSize="6.5">z</tspan><tspan dy="-2"> lies BELOW π2p</tspan><tspan dy="2" fontSize="6.5">x</tspan><tspan dy="-2"> = π2p</tspan><tspan dy="2" fontSize="6.5">y</tspan>
            </text>

            {/* σ*2pz (empty) */}
            <rect x="492" y="64" width="68" height="22" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/70" strokeWidth="1.3" />
            <text x="568" y="79" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-semibold">
              σ*2p<tspan dy="2" fontSize="7">z</tspan>
            </text>

            {/* π*2px = π*2py (2 UNPAIRED ELECTRONS ↑ ↑!) */}
            <rect x="450" y="106" width="66" height="24" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2" />
            <rect x="536" y="106" width="66" height="24" rx="3" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2" />
            <text x="483" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">↑</text>
            <text x="569" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold">↑</text>
            <text x="526" y="144" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
              π*2p<tspan dy="2" fontSize="6.8">x</tspan><tspan dy="-2">¹ = π*2p</tspan><tspan dy="2" fontSize="6.8">y</tspan><tspan dy="-2">¹ (2 Unpaired!)</tspan>
            </text>

            {/* π2px = π2py (ABOVE σ2pz in O2! Filled ⇅ ⇅) */}
            <rect x="450" y="160" width="66" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <rect x="536" y="160" width="66" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <text x="483" y="176" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">↑↓</text>
            <text x="569" y="176" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">↑↓</text>
            <text x="526" y="198" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              π2p<tspan dy="2" fontSize="6.8">x</tspan><tspan dy="-2"> = π2p</tspan><tspan dy="2" fontSize="6.8">y</tspan><tspan dy="-2"> (4e⁻)</tspan>
            </text>

            {/* σ2pz (BELOW π2p in O2! Filled ⇅) */}
            <rect x="492" y="210" width="68" height="24" rx="3" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <text x="526" y="226" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
              ↑↓
            </text>
            <text x="568" y="226" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              σ2p<tspan dy="2" fontSize="7">z</tspan>
            </text>

            {/* Core note + Result strip */}
            <text x="526" y="268" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Core: σ1s² σ*1s² σ2s² σ*2s² (N<tspan dy="2" fontSize="6.5">b</tspan><tspan dy="-2"> = 10, N</tspan><tspan dy="2" fontSize="6.5">a</tspan><tspan dy="-2"> = 6)</tspan>
            </text>
            <rect x="400" y="280" width="252" height="36" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/55" strokeWidth="1.1" />
            <text x="526" y="295" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              O₂: Bond Order = ½(10 − 6) = 2.0
            </text>
            <text x="526" y="309" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              2 Unpaired in π*2p → PARAMAGNETIC!
            </text>
          </svg>
        </div>
      </PlateShell>

      {/* =================================================================== */}
      {/* CH 04 · PLATE II: DIPOLE MOMENT VECTOR CANCELLATION                 */}
      {/* =================================================================== */}
      <PlateShell
        plateLabel="CURATORIAL PLATE II · CLASS XI · CH 04 DIPOLE VECTORS"
        accentClass="text-[#047857] dark:text-emerald-400"
        title={
          <>
            Dipole Moment Vector Reinforcement vs. Cancellation (<MathTex tex="\text{NH}_3" /> vs.{' '}
            <MathTex tex="\text{NF}_3" /> &amp; <MathTex tex="\text{BeF}_2" />)
          </>
        }
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Lone-Pair Orbital Dipole
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
              Reinforcing Bond Dipoles
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
              Opposing Bond Dipoles
            </span>
          </>
        }
        caption="In NH₃ (left), electronegativity N > H makes the three N–H bond dipoles point upward—reinforcing the lone-pair orbital dipole (μ = 1.47 D). In NF₃ (center), F > N reverses the three N–F bond dipoles downward—partially cancelling the lone-pair dipole (μ = 0.23 D). In linear BeF₂ (right), equal opposite dipoles cancel completely (μ = 0 D)."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 264"
            className="w-full h-auto"
            role="img"
            aria-label="Vector arrow comparison of dipole moments in NH3 reinforcing to 1.47 D, NF3 opposing to 0.23 D, and linear BeF2 cancelling to 0 D"
          >
            <defs>
              <marker id="c11DipBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="c11DipGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
              <marker id="c11DipRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* ================= PANEL 1: NH3 (REINFORCING) ================= */}
            <rect x="12" y="12" width="210" height="240" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
            <text x="117" y="32" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              (a) NH₃ · μ = 1.47 D
            </text>
            <text x="117" y="46" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Vectors ADD (N &gt; H)
            </text>

            {/* Lone pair lobe + upward dipole */}
            <ellipse cx="117" cy="74" rx="12" ry="18" fill="#1D4ED8" fillOpacity="0.14" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx="113" cy="69" r="2.2" fill="#1D4ED8" />
            <circle cx="121" cy="69" r="2.2" fill="#1D4ED8" />
            <line x1="150" y1="98" x2="150" y2="62" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#c11DipBlue)" />
            <text x="160" y="78" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.8px] font-bold">LP ↑</text>

            {/* N-H bonds */}
            <line x1="117" y1="112" x2="68" y2="162" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            <line x1="117" y1="112" x2="117" y2="174" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            <line x1="117" y1="112" x2="166" y2="162" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            {/* Bond dipole arrows pointing UP toward N */}
            <line x1="76" y1="154" x2="102" y2="128" stroke="#047857" strokeWidth="2" markerEnd="url(#c11DipGreen)" />
            <line x1="117" y1="164" x2="117" y2="132" stroke="#047857" strokeWidth="2" markerEnd="url(#c11DipGreen)" />
            <line x1="158" y1="154" x2="132" y2="128" stroke="#047857" strokeWidth="2" markerEnd="url(#c11DipGreen)" />

            {/* Atoms */}
            <circle cx="117" cy="112" r="14" fill="#1D4ED8" />
            <text x="117" y="116" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">N</text>
            {[
              { x: 64, y: 166 },
              { x: 117, y: 178 },
              { x: 170, y: 166 },
            ].map((h, i) => (
              <g key={`nh3-h-${i}`}>
                <circle cx={h.x} cy={h.y} r="9.5" fill="#047857" />
                <text x={h.x} y={h.y + 3.5} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">H</text>
              </g>
            ))}

            {/* Net resultant badge */}
            <rect x="26" y="204" width="182" height="36" rx="4" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/45" strokeWidth="1" />
            <text x="117" y="219" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.8px] font-bold">
              LP ↑  +  3 (N←H) ↑
            </text>
            <text x="117" y="233" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              High Net μ = 4.90 × 10⁻³⁰ C m
            </text>

            {/* ================= PANEL 2: NF3 (OPPOSING) ================= */}
            <rect x="235" y="12" width="210" height="240" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
            <text x="340" y="32" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              (b) NF₃ · μ = 0.23 D
            </text>
            <text x="340" y="46" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Vectors OPPOSE (F &gt; N)
            </text>

            {/* Lone pair lobe + upward dipole */}
            <ellipse cx="340" cy="74" rx="12" ry="18" fill="#1D4ED8" fillOpacity="0.14" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx="336" cy="69" r="2.2" fill="#1D4ED8" />
            <circle cx="344" cy="69" r="2.2" fill="#1D4ED8" />
            <line x1="373" y1="98" x2="373" y2="62" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#c11DipBlue)" />
            <text x="383" y="78" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.8px] font-bold">LP ↑</text>

            {/* N-F bonds */}
            <line x1="340" y1="112" x2="291" y2="162" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            <line x1="340" y1="112" x2="340" y2="174" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            <line x1="340" y1="112" x2="389" y2="162" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2" />
            {/* Bond dipole arrows pointing DOWN toward F */}
            <line x1="325" y1="128" x2="299" y2="154" stroke="#C2410C" strokeWidth="2" markerEnd="url(#c11DipRed)" />
            <line x1="340" y1="130" x2="340" y2="162" stroke="#C2410C" strokeWidth="2" markerEnd="url(#c11DipRed)" />
            <line x1="355" y1="128" x2="381" y2="154" stroke="#C2410C" strokeWidth="2" markerEnd="url(#c11DipRed)" />

            {/* Atoms */}
            <circle cx="340" cy="112" r="14" fill="#1D4ED8" />
            <text x="340" y="116" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">N</text>
            {[
              { x: 287, y: 166 },
              { x: 340, y: 178 },
              { x: 393, y: 166 },
            ].map((f, i) => (
              <g key={`nf3-f-${i}`}>
                <circle cx={f.x} cy={f.y} r="10.5" fill="#C2410C" />
                <text x={f.x} y={f.y + 3.5} textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">F</text>
              </g>
            ))}

            {/* Net resultant badge */}
            <rect x="249" y="204" width="182" height="36" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/45" strokeWidth="1" />
            <text x="340" y="219" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
              LP ↑  −  3 (N→F) ↓
            </text>
            <text x="340" y="233" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              Low Net μ = 0.80 × 10⁻³⁰ C m
            </text>

            {/* ================= PANEL 3: BeF2 (COMPLETE CANCELLATION) ================= */}
            <rect x="458" y="12" width="210" height="240" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
            <text x="563" y="32" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-bold">
              (c) BeF₂ · μ = 0 D
            </text>
            <text x="563" y="46" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Linear 180° · Exact Cancellation
            </text>

            {/* Linear BeF2 */}
            <line x1="494" y1="130" x2="632" y2="130" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2.4" />
            {/* Opposite dipole arrows */}
            <line x1="546" y1="106" x2="500" y2="106" stroke="#C2410C" strokeWidth="2.2" markerEnd="url(#c11DipRed)" />
            <line x1="580" y1="106" x2="626" y2="106" stroke="#C2410C" strokeWidth="2.2" markerEnd="url(#c11DipRed)" />
            <text x="524" y="96" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">← μ₁</text>
            <text x="602" y="96" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">μ₂ →</text>

            <circle cx="563" cy="130" r="14" fill="#6D28D9" />
            <text x="563" y="134" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">Be</text>
            <circle cx="490" cy="130" r="11.5" fill="#C2410C" />
            <text x="490" y="134" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">F</text>
            <circle cx="636" cy="130" r="11.5" fill="#C2410C" />
            <text x="636" y="134" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">F</text>

            <text x="563" y="168" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Same for CO₂, BF₃, CCl₄, CH₄
            </text>

            {/* Net resultant badge */}
            <rect x="472" y="204" width="182" height="36" rx="4" className="fill-[#F4F1EA] dark:fill-[#23262E] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <text x="563" y="219" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-bold">
              μ₁ + (−μ₂) = 0 D
            </text>
            <text x="563" y="233" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              Non-polar despite polar bonds!
            </text>
          </svg>
        </div>
      </PlateShell>
    </div>
  );
};
