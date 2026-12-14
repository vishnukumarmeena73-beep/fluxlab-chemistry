import React from 'react';
import { MathTex } from '../MathTex';

export type Class11Ch7Ch8DiagramType = 'electrochemical-redox' | 'hyperconjugation-inductive';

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

export const Class11Ch7Ch8Plates: React.FC<{ type: Class11Ch7Ch8DiagramType }> = ({ type }) => {
  /* ========================================================================= */
  /* CLASS XI · CHAPTER 7: REDOX REACTIONS                                     */
  /* ========================================================================= */
  if (type === 'electrochemical-redox') {
    const scaleValues = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

    return (
      <div className="space-y-6">
        {/* CH 07 · PLATE I: OXIDATION NUMBER SCALE & DISPROPORTIONATION VISUAL */}
        <PlateShell
          plateLabel="CURATORIAL PLATE I · OXIDATION NUMBER CALCULUS & DISPROPORTIONATION"
          accentClass="text-[#C2410C] dark:text-amber-400"
          title="Oxidation Number Scale (−4 to +7) & Split-Arrow Disproportionation"
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Oxidation (ON ↑, Loss of e⁻)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#047857]" /> Reduction (ON ↓, Gain of e⁻)
              </span>
            </>
          }
          caption={
            <>
              Fig. 7.1 — Moving right along the oxidation number axis corresponds to{' '}
              <strong className="not-italic text-[#C2410C] dark:text-amber-400">oxidation</strong>{' '}
              (species acts as a reducing agent), whereas moving left corresponds to{' '}
              <strong className="not-italic text-[#047857] dark:text-emerald-400">reduction</strong>{' '}
              (species acts as an oxidising agent). Disproportionation requires an element in an intermediate oxidation state capable of simultaneously rising and falling.
            </>
          }
        >
          <svg
            viewBox="0 0 720 358"
            className="w-full h-auto"
            role="img"
            aria-label="Horizontal oxidation number scale from minus 4 to plus 7 showing oxidation and reduction arcs, plus split-arrow disproportionation diagrams for chlorine and white phosphorus"
          >
            <defs>
              <marker id="c11Ch7OxArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
              <marker id="c11Ch7RedArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
              <marker id="c11Ch7BlueArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {/* TOP PANEL: OXIDATION NUMBER SCALE (-4 to +7) */}
            <rect
              x="12"
              y="10"
              width="696"
              height="168"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text
              x="360"
              y="28"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold tracking-wider"
            >
              A. HORIZONTAL OXIDATION NUMBER SCALE (−4 TO +7)
            </text>

            {/* Oxidation Arc (Top) */}
            <path
              d="M 122 86 Q 360 28 598 86"
              fill="none"
              stroke="#C2410C"
              strokeWidth="2.2"
              markerEnd="url(#c11Ch7OxArr)"
            />
            <rect
              x="222"
              y="38"
              width="276"
              height="34"
              rx="4"
              className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/60"
              strokeWidth="1.1"
            />
            <text x="360" y="52" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              OXIDATION · LOSS OF e⁻ · ON INCREASES →
            </text>
            <text x="360" y="65" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[8px]">
              Species undergoing oxidation = Reducing Agent (Reductant)
            </text>

            {/* Main Axis Line */}
            <line
              x1="44"
              y1="98"
              x2="676"
              y2="98"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.8"
            />
            {scaleValues.map((val, idx) => {
              const x = 62 + idx * 54;
              const isZero = val === 0;
              return (
                <g key={val}>
                  <line
                    x1={x}
                    y1={isZero ? 88 : 92}
                    x2={x}
                    y2={isZero ? 108 : 104}
                    stroke={isZero ? '#1D4ED8' : undefined}
                    className={isZero ? '' : 'stroke-stone-600 dark:stroke-stone-300'}
                    strokeWidth={isZero ? 2.4 : 1.5}
                  />
                  {isZero && (
                    <circle
                      cx={x}
                      cy={98}
                      r="4"
                      className="fill-[#1D4ED8] dark:fill-[#60A5FA]"
                    />
                  )}
                  <text
                    x={x}
                    y="121"
                    textAnchor="middle"
                    className={`font-mono text-[10px] font-bold ${
                      isZero
                        ? 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
                        : val > 0
                        ? 'fill-[#C2410C] dark:fill-amber-400'
                        : 'fill-[#047857] dark:fill-emerald-400'
                    }`}
                  >
                    {val > 0 ? `+${val}` : val === 0 ? '0' : `−${Math.abs(val)}`}
                  </text>
                </g>
              );
            })}
            <text x="278" y="133" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.5px] font-semibold">
              Free Element
            </text>

            {/* Reduction Arc (Bottom) */}
            <path
              d="M 598 134 Q 360 176 122 134"
              fill="none"
              stroke="#047857"
              strokeWidth="2.2"
              markerEnd="url(#c11Ch7RedArr)"
            />
            <rect
              x="222"
              y="138"
              width="276"
              height="33"
              rx="4"
              className="fill-white dark:fill-[#1B1D22] stroke-[#047857]/60"
              strokeWidth="1.1"
            />
            <text x="360" y="152" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              ← REDUCTION · GAIN OF e⁻ · ON DECREASES
            </text>
            <text x="360" y="164" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[8px]">
              Species undergoing reduction = Oxidising Agent (Oxidant)
            </text>

            {/* BOTTOM LEFT: DISPROPORTIONATION OF Cl2 */}
            <rect
              x="12"
              y="192"
              width="342"
              height="156"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text
              x="183"
              y="211"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
            >
              B. DISPROPORTIONATION OF Cl₂ (COLD DIL. NaOH)
            </text>

            {/* Cl2 Source Box */}
            <rect
              x="28"
              y="246"
              width="86"
              height="52"
              rx="5"
              className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="1.5"
            />
            <text x="71" y="268" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
              Cl₂
            </text>
            <text x="71" y="286" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              ON = 0
            </text>

            {/* Split Arrows for Cl2 */}
            <path d="M 116 260 L 184 238" fill="none" stroke="#C2410C" strokeWidth="2" markerEnd="url(#c11Ch7OxArr)" />
            <text x="148" y="241" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
              +1 (Oxidation)
            </text>
            <path d="M 116 284 L 184 306" fill="none" stroke="#047857" strokeWidth="2" markerEnd="url(#c11Ch7RedArr)" />
            <text x="148" y="311" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
              −1 (Reduction)
            </text>

            {/* ClO- Product */}
            <rect
              x="192"
              y="220"
              width="146"
              height="40"
              rx="5"
              className="fill-[#C2410C]/10 dark:fill-amber-500/15 stroke-[#C2410C] dark:stroke-amber-400"
              strokeWidth="1.3"
            />
            <text x="265" y="237" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              ClO⁻ (ON = +1)
            </text>
            <text x="265" y="252" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8px]">
              Hypochlorite ion (Oxidised)
            </text>

            {/* Cl- Product */}
            <rect
              x="192"
              y="286"
              width="146"
              height="40"
              rx="5"
              className="fill-[#047857]/10 dark:fill-emerald-500/15 stroke-[#047857] dark:stroke-emerald-400"
              strokeWidth="1.3"
            />
            <text x="265" y="303" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              Cl⁻ (ON = −1)
            </text>
            <text x="265" y="318" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8px]">
              Chloride ion (Reduced)
            </text>
            <text x="183" y="340" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[7.8px]">
              Note: F₂ NEVER disproportionates (only −1 state; no positive ON)
            </text>

            {/* BOTTOM RIGHT: DISPROPORTIONATION OF P4 */}
            <rect
              x="366"
              y="192"
              width="342"
              height="156"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text
              x="537"
              y="211"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold"
            >
              C. DISPROPORTIONATION OF P₄ (AQUEOUS NaOH)
            </text>

            {/* P4 Source Box */}
            <rect
              x="382"
              y="246"
              width="86"
              height="52"
              rx="5"
              className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="1.5"
            />
            <text x="425" y="268" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[13px] font-bold">
              P₄(s)
            </text>
            <text x="425" y="286" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              ON = 0
            </text>

            {/* Split Arrows for P4 */}
            <path d="M 470 260 L 538 238" fill="none" stroke="#C2410C" strokeWidth="2" markerEnd="url(#c11Ch7OxArr)" />
            <text x="502" y="241" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
              +1 (Oxidation)
            </text>
            <path d="M 470 284 L 538 306" fill="none" stroke="#047857" strokeWidth="2" markerEnd="url(#c11Ch7RedArr)" />
            <text x="502" y="311" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
              −3 (Reduction)
            </text>

            {/* H2PO2- Product */}
            <rect
              x="546"
              y="220"
              width="146"
              height="40"
              rx="5"
              className="fill-[#C2410C]/10 dark:fill-amber-500/15 stroke-[#C2410C] dark:stroke-amber-400"
              strokeWidth="1.3"
            />
            <text x="619" y="237" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              H₂PO₂⁻ (ON = +1)
            </text>
            <text x="619" y="252" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8px]">
              Hypophosphite (Oxidised)
            </text>

            {/* PH3 Product */}
            <rect
              x="546"
              y="286"
              width="146"
              height="40"
              rx="5"
              className="fill-[#047857]/10 dark:fill-emerald-500/15 stroke-[#047857] dark:stroke-emerald-400"
              strokeWidth="1.3"
            />
            <text x="619" y="303" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              PH₃ (ON = −3)
            </text>
            <text x="619" y="318" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8px]">
              Phosphine gas (Reduced)
            </text>
            <text x="537" y="340" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[7.8px]">
              3 P atoms oxidise (0 → +1); 1 P atom reduces (0 → −3)
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                Chlorine in Cold Dilute Alkali
              </div>
              <MathTex tex="\overset{0}{\text{Cl}}_2 + 2\text{OH}^- \longrightarrow \overset{-1}{\text{Cl}}{}^- + \overset{+1}{\text{ClO}}{}^- + \text{H}_2\text{O}" />
            </div>
            <div className="p-2.5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                White Phosphorus in Aqueous Alkali
              </div>
              <MathTex tex="\overset{0}{\text{P}}_4 + 3\text{OH}^- + 3\text{H}_2\text{O} \longrightarrow \overset{-3}{\text{PH}}_3 + 3\text{H}_2\overset{+1}{\text{P}}\text{O}_2^-" />
            </div>
          </div>
        </PlateShell>

        {/* CH 07 · PLATE II: PARADOXICAL OXIDATION STATES STRUCTURAL PROOF */}
        <PlateShell
          plateLabel="CURATORIAL PLATE II · STRUCTURAL PROOF OF PARADOXICAL OXIDATION STATES"
          accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
          title="Peroxide Linkages & Fractional Oxidation States: CrO₅, H₂SO₅ & S₄O₆²⁻"
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Peroxo Oxygen (O = −1)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Oxo Oxygen (O = −2)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#047857]" /> Homonuclear Bond (0)
              </span>
            </>
          }
          caption={
            <>
              Fig. 7.2 — Blindly assigning <MathTex tex="\text{O} = -2" /> violates maximum group valency in peroxides (giving impossible <MathTex tex="+10" /> for Cr or <MathTex tex="+8" /> for S). Drawing the actual covalent structure reveals peroxide (<MathTex tex="\text{–O–O–}" />, each <MathTex tex="-1" />) and homonuclear (<MathTex tex="\text{–S–S–}" />, <MathTex tex="0" />) linkages.
            </>
          }
        >
          <svg
            viewBox="0 0 720 278"
            className="w-full h-auto"
            role="img"
            aria-label="Structural proofs of paradoxical oxidation states in butterfly peroxide CrO5 showing Cr plus 6, Caro's acid H2SO5 showing S plus 6, and tetrathionate ion S4O6 2 minus showing terminal S plus 5 and central S zero"
          >
            {/* PANEL 1: CrO5 BUTTERFLY PEROXIDE */}
            <rect
              x="10"
              y="10"
              width="216"
              height="258"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="118" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              1. CrO₅ (BUTTERFLY PEROXIDE)
            </text>

            {/* Top =O double bond */}
            <line x1="115" y1="80" x2="115" y2="118" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="121" y1="80" x2="121" y2="118" stroke="#1D4ED8" strokeWidth="1.8" />
            <circle cx="118" cy="68" r="14" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.5" />
            <text x="118" y="72" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              O
            </text>
            <text x="150" y="72" textAnchor="start" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              (−2)
            </text>

            {/* Left Peroxide Wing */}
            <line x1="103" y1="128" x2="66" y2="108" stroke="#C2410C" strokeWidth="1.8" />
            <line x1="103" y1="142" x2="66" y2="162" stroke="#C2410C" strokeWidth="1.8" />
            <line x1="56" y1="117" x2="56" y2="153" stroke="#C2410C" strokeWidth="2.2" strokeDasharray="3 2" />
            <circle cx="56" cy="105" r="13" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="56" y="109" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <circle cx="56" cy="165" r="13" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="56" y="169" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <text x="30" y="138" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">−1</text>

            {/* Right Peroxide Wing */}
            <line x1="133" y1="128" x2="170" y2="108" stroke="#C2410C" strokeWidth="1.8" />
            <line x1="133" y1="142" x2="170" y2="162" stroke="#C2410C" strokeWidth="1.8" />
            <line x1="180" y1="117" x2="180" y2="153" stroke="#C2410C" strokeWidth="2.2" strokeDasharray="3 2" />
            <circle cx="180" cy="105" r="13" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="180" y="109" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <circle cx="180" cy="165" r="13" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="180" y="169" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <text x="206" y="138" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">−1</text>

            {/* Central Cr */}
            <circle cx="118" cy="135" r="18" className="fill-white dark:fill-[#1B1D22] stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <text x="118" y="139" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[12px] font-bold">
              Cr
            </text>

            {/* Proof Badge */}
            <rect x="22" y="194" width="192" height="62" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <text x="118" y="211" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8.5px]">
              2 peroxide rings (4 O × −1) + 1 oxo (−2)
            </text>
            <text x="118" y="228" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
              Cr = +6  (NOT +10!)
            </text>
            <text x="118" y="245" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[8px]">
              Max group ON of Cr (Gr. 6) = +6
            </text>

            {/* PANEL 2: H2SO5 CARO'S ACID */}
            <rect
              x="238"
              y="10"
              width="216"
              height="258"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="346" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              2. H₂SO₅ (CARO’S ACID)
            </text>

            {/* Top =O and Bottom =O */}
            <line x1="333" y1="84" x2="333" y2="112" stroke="#1D4ED8" strokeWidth="1.7" />
            <line x1="339" y1="84" x2="339" y2="112" stroke="#1D4ED8" strokeWidth="1.7" />
            <circle cx="336" cy="72" r="12" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.4" />
            <text x="336" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>
            <text x="354" y="75" textAnchor="start" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">−2</text>

            <line x1="333" y1="146" x2="333" y2="170" stroke="#1D4ED8" strokeWidth="1.7" />
            <line x1="339" y1="146" x2="339" y2="170" stroke="#1D4ED8" strokeWidth="1.7" />
            <circle cx="336" cy="180" r="11" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.4" />
            <text x="336" y="184" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>
            <text x="354" y="183" textAnchor="start" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">−2</text>

            {/* Left H-O- */}
            <line x1="274" y1="129" x2="288" y2="129" className="stroke-stone-500" strokeWidth="1.6" />
            <line x1="306" y1="129" x2="320" y2="129" stroke="#1D4ED8" strokeWidth="1.7" />
            <text x="262" y="133" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">H</text>
            <circle cx="297" cy="129" r="11" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.4" />
            <text x="297" y="133" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>
            <text x="297" y="152" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">−2</text>

            {/* Right -O-O-H Peroxo linkage */}
            <line x1="352" y1="129" x2="366" y2="129" stroke="#C2410C" strokeWidth="1.8" />
            <line x1="388" y1="129" x2="402" y2="129" stroke="#C2410C" strokeWidth="2.2" strokeDasharray="3 2" />
            <line x1="424" y1="129" x2="434" y2="129" className="stroke-stone-500" strokeWidth="1.6" />
            <circle cx="377" cy="129" r="11" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="377" y="133" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <circle cx="413" cy="129" r="11" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.4" />
            <text x="413" y="133" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">O</text>
            <text x="443" y="133" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">H</text>
            <text x="395" y="111" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
              Peroxo (−1, −1)
            </text>

            {/* Central S */}
            <circle cx="336" cy="129" r="16" className="fill-white dark:fill-[#1B1D22] stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <text x="336" y="133" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[12px] font-bold">S</text>

            {/* Proof Badge */}
            <rect x="250" y="194" width="192" height="62" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <text x="346" y="211" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8.5px]">
              1 peroxo (2 O × −1) + 3 oxo (3 O × −2)
            </text>
            <text x="346" y="228" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
              S = +6  (NOT +8!)
            </text>
            <text x="346" y="245" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[8px]">
              Same rule gives S = +6 in H₂S₂O₈
            </text>

            {/* PANEL 3: S4O6 2- TETRATHIONATE ION */}
            <rect
              x="466"
              y="10"
              width="244"
              height="258"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.1"
            />
            <text x="588" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              3. S₄O₆²⁻ (TETRATHIONATE ION)
            </text>

            {/* Linear S-S-S-S Chain */}
            {/* Left O- */}
            <text x="486" y="128" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">⁻O</text>
            <line x1="497" y1="124" x2="511" y2="124" stroke="#1D4ED8" strokeWidth="1.6" />

            {/* Left Terminal S (+5) with =O top & bottom */}
            <line x1="522" y1="84" x2="522" y2="108" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="526" y1="84" x2="526" y2="108" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="524" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>
            <line x1="522" y1="140" x2="522" y2="162" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="526" y1="140" x2="526" y2="162" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="524" y="174" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>

            <circle cx="524" cy="124" r="14" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.5" />
            <text x="524" y="128" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">S</text>
            <text x="524" y="59" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">+5</text>

            {/* S-S-S-S Bridges */}
            <line x1="538" y1="124" x2="554" y2="124" stroke="#047857" strokeWidth="2" />
            <circle cx="568" cy="124" r="14" className="fill-[#047857]/15 stroke-[#047857]" strokeWidth="1.5" />
            <text x="568" y="128" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">S</text>
            <text x="568" y="102" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">0</text>

            <line x1="582" y1="124" x2="596" y2="124" stroke="#047857" strokeWidth="2" />
            <circle cx="610" cy="124" r="14" className="fill-[#047857]/15 stroke-[#047857]" strokeWidth="1.5" />
            <text x="610" y="128" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">S</text>
            <text x="610" y="102" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">0</text>

            <line x1="624" y1="124" x2="640" y2="124" stroke="#047857" strokeWidth="2" />

            {/* Right Terminal S (+5) with =O top & bottom */}
            <line x1="652" y1="84" x2="652" y2="108" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="656" y1="84" x2="656" y2="108" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="654" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>
            <line x1="652" y1="140" x2="652" y2="162" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="656" y1="140" x2="656" y2="162" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="654" y="174" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O</text>

            <circle cx="654" cy="124" r="14" className="fill-[#C2410C]/15 stroke-[#C2410C]" strokeWidth="1.5" />
            <text x="654" y="128" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">S</text>
            <text x="654" y="59" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">+5</text>

            {/* Right O- */}
            <line x1="668" y1="124" x2="682" y2="124" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="694" y="128" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">O⁻</text>

            {/* Proof Badge */}
            <rect x="478" y="194" width="220" height="62" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <text x="588" y="211" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8.5px]">
              2 terminal S (+5) + 2 central S (0)
            </text>
            <text x="588" y="228" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
              Average ON = (5 + 0 + 0 + 5) / 4 = +2.5
            </text>
            <text x="588" y="245" textAnchor="middle" className="fill-stone-500 dark:text-stone-400 font-mono text-[8px]">
              Fractional ON is an average of non-equivalent atoms
            </text>
          </svg>
        </PlateShell>
      </div>
    );
  }

  /* ========================================================================= */
  /* CLASS XI · CHAPTER 8: ORGANIC CHEMISTRY (GOC)                             */
  /* ========================================================================= */
  return (
    <div className="space-y-6">
      {/* CH 08 · PLATE I: ISOMERISM CLASSIFICATION TREE & INTERMEDIATE STABILITY */}
      <PlateShell
        plateLabel="CURATORIAL PLATE I · ISOMERISM TAXONOMY & REACTIVE INTERMEDIATES"
        accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
        title="Isomerism Classification Tree & Stability Ladders (Carbocations, Radicals & Carbanions)"
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#047857]" /> Most Stable
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Least Stable
            </span>
          </>
        }
        caption={
          <>
            Fig. 8.1 — Structural isomers differ in bond connectivity whereas stereoisomers share connectivity but differ in 3D spatial arrangement. For reactive intermediates, electron-donating alkyl groups (<MathTex tex="+I" /> &amp; hyperconjugation) stabilise electron-deficient carbocations and radicals (<MathTex tex="3^\circ > 2^\circ > 1^\circ > \text{CH}_3" />) but destabilise electron-rich carbanions (<MathTex tex="\text{CH}_3^- > 1^\circ > 2^\circ > 3^\circ" />).
          </>
        }
      >
        <svg
          viewBox="0 0 720 340"
          className="w-full h-auto"
          role="img"
          aria-label="Two-panel organic chemistry diagram showing isomerism classification tree on the left and stability ladders for carbocations, free radicals, and carbanions on the right"
        >
          {/* LEFT PANEL: ISOMERISM CLASSIFICATION TREE */}
          <rect
            x="10"
            y="10"
            width="318"
            height="320"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="169" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
            A. ISOMERISM CLASSIFICATION TREE
          </text>

          {/* Root Node */}
          <rect x="99" y="42" width="140" height="28" rx="4" className="fill-[#1A1918] dark:fill-[#F5F3EF]" />
          <text x="169" y="60" textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[10px] font-bold">
            ISOMERISM (Same Formula)
          </text>

          {/* Split Lines */}
          <path d="M 169 70 L 169 84 L 94 84 L 94 98" fill="none" className="stroke-stone-500" strokeWidth="1.4" />
          <path d="M 169 84 L 244 84 L 244 98" fill="none" className="stroke-stone-500" strokeWidth="1.4" />

          {/* Branch 1: Structural */}
          <rect x="24" y="98" width="140" height="30" rx="4" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.3" />
          <text x="94" y="112" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
            STRUCTURAL
          </text>
          <text x="94" y="123" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Different Connectivity
          </text>

          {/* 4 Structural Sub-nodes */}
          {[
            { y: 142, title: '1. Chain', ex: 'Pentane vs 2-Methylbutane' },
            { y: 184, title: '2. Position', ex: 'Propan-1-ol vs Propan-2-ol' },
            { y: 226, title: '3. Functional', ex: 'Ethanol vs Methoxymethane' },
            { y: 268, title: '4. Metamerism', ex: 'Ethoxyethane vs Methoxypropane' },
          ].map((node) => (
            <g key={node.title}>
              <line x1="36" y1="128" x2="36" y2={node.y + 16} className="stroke-[#1D4ED8]/50" strokeWidth="1.2" />
              <line x1="36" y1={node.y + 16} x2="46" y2={node.y + 16} className="stroke-[#1D4ED8]/50" strokeWidth="1.2" />
              <rect x="46" y={node.y} width="124" height="34" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
              <text x="54" y={node.y + 14} className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                {node.title}
              </text>
              <text x="54" y={node.y + 26} className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.1px]">
                {node.ex}
              </text>
            </g>
          ))}

          {/* Branch 2: Stereoisomerism */}
          <rect x="180" y="98" width="134" height="30" rx="4" className="fill-[#047857]/15 stroke-[#047857]" strokeWidth="1.3" />
          <text x="247" y="112" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
            STEREOISOMERISM
          </text>
          <text x="247" y="123" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Different 3D Orientation
          </text>

          {/* 2 Stereo Sub-nodes */}
          <line x1="194" y1="128" x2="194" y2="232" className="stroke-[#047857]/50" strokeWidth="1.2" />
          <line x1="194" y1="166" x2="204" y2="166" className="stroke-[#047857]/50" strokeWidth="1.2" />
          <rect x="204" y="142" width="110" height="52" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="212" y="158" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            1. Geometrical
          </text>
          <text x="212" y="172" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
            cis / trans across C=C
          </text>
          <text x="212" y="185" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.1px]">
            e.g. But-2-ene
          </text>

          <line x1="194" y1="232" x2="204" y2="232" className="stroke-[#047857]/50" strokeWidth="1.2" />
          <rect x="204" y="208" width="110" height="52" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="212" y="224" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            2. Optical
          </text>
          <text x="212" y="238" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
            Non-superimposable
          </text>
          <text x="212" y="251" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.1px]">
            Chiral mirror images
          </text>

          <rect x="180" y="274" width="134" height="42" rx="4" className="fill-[#C2410C]/10 stroke-[#C2410C]/40" strokeWidth="1" />
          <text x="247" y="291" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.8px] font-bold">
            EXAM TIP
          </text>
          <text x="247" y="305" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[7.2px]">
            Metamerism needs divalent
          </text>
          <text x="247" y="314" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[7.2px]">
            groups (–O–, –CO–, –NH–)
          </text>

          {/* RIGHT PANEL: STABILITY LADDERS */}
          <rect
            x="340"
            y="10"
            width="370"
            height="320"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="525" y="30" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
            B. REACTIVE INTERMEDIATE STABILITY LADDERS
          </text>

          {/* Ladder 1: Carbocations */}
          <rect x="354" y="42" width="342" height="84" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]/40" strokeWidth="1.2" />
          <text x="366" y="59" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
            1. CARBOCATIONS (6 e⁻, sp² Planar) · Stabilised by +I &amp; α-H
          </text>
          {[
            { x: 364, label: '3° (CH₃)₃C⁺', sub: '9 α-H', col: '#047857' },
            { x: 448, label: '2° (CH₃)₂CH⁺', sub: '6 α-H', col: '#1D4ED8' },
            { x: 532, label: '1° CH₃CH₂⁺', sub: '3 α-H', col: '#D97706' },
            { x: 616, label: 'CH₃⁺', sub: '0 α-H', col: '#C2410C' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="68" width="72" height="46" rx="4" fill="none" stroke={b.col} strokeWidth="1.3" />
              <text x={b.x + 36} y="87" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                {b.label}
              </text>
              <text x={b.x + 36} y="103" textAnchor="middle" fill={b.col} className="font-mono text-[8px] font-bold">
                {b.sub}
              </text>
              {i < 3 && (
                <text x={b.x + 78} y="95" textAnchor="middle" className="fill-stone-500 font-mono text-[11px] font-bold">
                  &gt;
                </text>
              )}
            </g>
          ))}

          {/* Ladder 2: Free Radicals */}
          <rect x="354" y="138" width="342" height="84" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#047857]/40" strokeWidth="1.2" />
          <text x="366" y="155" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
            2. ALKYL FREE RADICALS (7 e⁻, Odd e⁻) · Stabilised by Hyperconjugation
          </text>
          {[
            { x: 364, label: '3° (CH₃)₃C•', sub: '9 α-H', col: '#047857' },
            { x: 448, label: '2° (CH₃)₂CH•', sub: '6 α-H', col: '#1D4ED8' },
            { x: 532, label: '1° CH₃CH₂•', sub: '3 α-H', col: '#D97706' },
            { x: 616, label: 'CH₃•', sub: '0 α-H', col: '#C2410C' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="164" width="72" height="46" rx="4" fill="none" stroke={b.col} strokeWidth="1.3" />
              <text x={b.x + 36} y="183" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                {b.label}
              </text>
              <text x={b.x + 36} y="199" textAnchor="middle" fill={b.col} className="font-mono text-[8px] font-bold">
                {b.sub}
              </text>
              {i < 3 && (
                <text x={b.x + 78} y="191" textAnchor="middle" className="fill-stone-500 font-mono text-[11px] font-bold">
                  &gt;
                </text>
              )}
            </g>
          ))}

          {/* Ladder 3: Carbanions (REVERSED!) */}
          <rect x="354" y="234" width="342" height="84" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/45" strokeWidth="1.2" />
          <text x="366" y="251" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
            3. CARBANIONS (8 e⁻, sp³ Pyramidal) · REVERSED (+I Destabilises −ve!)
          </text>
          {[
            { x: 364, label: 'CH₃⁻', sub: '0 +I groups', col: '#047857' },
            { x: 448, label: '1° CH₃CH₂⁻', sub: '1 +I group', col: '#1D4ED8' },
            { x: 532, label: '2° (CH₃)₂CH⁻', sub: '2 +I groups', col: '#D97706' },
            { x: 616, label: '3° (CH₃)₃C⁻', sub: '3 +I groups', col: '#C2410C' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="260" width="72" height="46" rx="4" fill="none" stroke={b.col} strokeWidth="1.3" />
              <text x={b.x + 36} y="279" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                {b.label}
              </text>
              <text x={b.x + 36} y="295" textAnchor="middle" fill={b.col} className="font-mono text-[7.8px] font-bold">
                {b.sub}
              </text>
              {i < 3 && (
                <text x={b.x + 78} y="287" textAnchor="middle" className="fill-stone-500 font-mono text-[11px] font-bold">
                  &gt;
                </text>
              )}
            </g>
          ))}
        </svg>
      </PlateShell>

      {/* CH 08 · PLATE II: ELECTRONIC DISPLACEMENT EFFECTS VISUAL PLATE */}
      <PlateShell
        plateLabel="CURATORIAL PLATE II · ELECTRONIC DISPLACEMENT EFFECTS (I, R/M & HYPERCONJUGATION)"
        accentClass="text-[#047857] dark:text-emerald-400"
        title="Inductive Decay (σ), +R / −R Resonance (π) & σ–p Hyperconjugation"
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Electron Enrichment (δ⁻ / +R)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Electron Withdrawal (δ⁺ / −I, −R)
            </span>
          </>
        }
        caption={
          <>
            Fig. 8.2 — (a) Inductive polarisation transmits through <MathTex tex="\sigma" />-bonds and fades rapidly after <MathTex tex="\text{C}_3" />. (b) Resonance delocalises <MathTex tex="\pi" />/lone-pair electrons over the full conjugated ring (<MathTex tex="+R" /> enriches <em>ortho/para</em>; <MathTex tex="-R" /> depletes <em>ortho/para</em>). (c) Hyperconjugation delocalises <MathTex tex="\alpha\text{-C–H }\sigma" />-electrons into an adjacent vacant <MathTex tex="2p" /> orbital.
          </>
        }
      >
        <svg
          viewBox="0 0 720 296"
          className="w-full h-auto"
          role="img"
          aria-label="Three-panel schematic of electronic displacement effects: inductive effect decay along carbon chain, plus R resonance in aniline versus minus R resonance in nitrobenzene, and sigma-p hyperconjugation in ethyl carbocation"
        >
          <defs>
            <marker id="c11Ch8BlueArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
            </marker>
            <marker id="c11Ch8RedArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
            </marker>
            <marker id="c11Ch8GreenArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
            </marker>
          </defs>

          {/* PANEL A: INDUCTIVE EFFECT (TOP FULL-WIDTH BAR) */}
          <rect
            x="10"
            y="10"
            width="700"
            height="92"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="24" y="28" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
            (a) INDUCTIVE EFFECT (−I POLARISATION ALONG σ-CHAIN · DECAYS AFTER C₃)
          </text>

          {/* Carbon Chain C3 - C2 - C1 - Cl */}
          {[
            { x: 112, atom: 'CH₃', sub: 'C₃', charge: 'δδδ⁺', note: 'Negligible' },
            { x: 252, atom: 'CH₂', sub: 'C₂', charge: 'δδ⁺', note: 'Weak' },
            { x: 392, atom: 'CH₂', sub: 'C₁', charge: 'δ⁺', note: 'Strong' },
          ].map((c, idx) => (
            <g key={c.sub}>
              <text x={c.x} y="47" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                {c.charge}
              </text>
              <rect x={c.x - 32} y="53" width="64" height="26" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
              <text x={c.x} y="70" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                {c.atom}
              </text>
              <text x={c.x} y="92" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                {c.sub} ({c.note})
              </text>
              {/* Arrow to next */}
              <line
                x1={c.x + 36}
                y1="66"
                x2={c.x + 102}
                y2="66"
                stroke="#C2410C"
                strokeWidth={idx === 2 ? 2.4 : idx === 1 ? 1.8 : 1.3}
                markerEnd="url(#c11Ch8RedArr)"
              />
            </g>
          ))}

          {/* Terminal Cl (delta minus) */}
          <text x="532" y="47" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
            δ⁻
          </text>
          <rect x="500" y="53" width="64" height="26" rx="4" className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]" strokeWidth="1.5" />
          <text x="532" y="70" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11.5px] font-bold">
            Cl
          </text>
          <text x="532" y="92" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.8px] font-bold">
            −I Group
          </text>

          {/* Right Note Box */}
          <rect x="582" y="42" width="116" height="48" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="640" y="58" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
            −I: NO₂ &gt; CN &gt; F &gt; Cl
          </text>
          <text x="640" y="72" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
            +I: 3° &gt; 2° &gt; 1° &gt; CH₃
          </text>
          <text x="640" y="84" textAnchor="middle" className="fill-stone-500 font-mono text-[7.2px]">
            Permanent · σ-electrons
          </text>

          {/* PANEL B: +R VS -R RESONANCE (BOTTOM LEFT) */}
          <rect
            x="10"
            y="114"
            width="430"
            height="172"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="225" y="133" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
            (b) RESONANCE / MESOMERIC EFFECT (+R vs −R · PERMANENT π-SHIFT)
          </text>

          {/* Left Sub-ring: Aniline / Phenol (+R) */}
          <g transform="translate(115, 206)">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="none" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1="0" y1="-32" x2="0" y2="-48" stroke="#1D4ED8" strokeWidth="1.8" />
            <text x="0" y="-53" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              :NH₂ / :OH
            </text>
            {/* Donation Curved Arrow */}
            <path d="M 16 -50 Q 26 -38 14 -24" fill="none" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#c11Ch8BlueArr)" />
            {/* Ortho / Para delta minus */}
            <text x="-40" y="-12" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">δ⁻ (o)</text>
            <text x="40" y="-12" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">δ⁻ (o)</text>
            <text x="0" y="45" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">δ⁻ (p)</text>
            <text x="0" y="61" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.2px] font-bold">
              +R: Ring Activated (o/p-rich)
            </text>
          </g>

          {/* Divider */}
          <line x1="225" y1="146" x2="225" y2="274" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right Sub-ring: Nitrobenzene (-R) */}
          <g transform="translate(335, 206)">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="none" stroke="#C2410C" strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1="0" y1="-32" x2="0" y2="-48" stroke="#C2410C" strokeWidth="1.8" />
            <text x="0" y="-53" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              –NO₂ / –CHO
            </text>
            {/* Withdrawal Curved Arrow */}
            <path d="M 14 -24 Q 26 -38 16 -50" fill="none" stroke="#C2410C" strokeWidth="1.5" markerEnd="url(#c11Ch8RedArr)" />
            {/* Ortho / Para delta plus */}
            <text x="-40" y="-12" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">δ⁺ (o)</text>
            <text x="40" y="-12" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">δ⁺ (o)</text>
            <text x="0" y="45" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">δ⁺ (p)</text>
            <text x="0" y="61" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
              −R: Ring Deactivated (meta-dir)
            </text>
          </g>

          {/* PANEL C: HYPERCONJUGATION (BOTTOM RIGHT) */}
          <rect
            x="452"
            y="114"
            width="258"
            height="172"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="581" y="133" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
            (c) HYPERCONJUGATION (σ–p OVERLAP)
          </text>

          {/* Ethyl Carbocation Orbital Overlap */}
          {/* Filled C-H sigma lobe */}
          <ellipse cx="526" cy="176" rx="14" ry="24" className="fill-[#047857]/25 stroke-[#047857]" strokeWidth="1.5" />
          <text x="526" y="148" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
            H (α)
          </text>
          <text x="526" y="180" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            2e⁻ σ
          </text>

          {/* Vacant 2p dumbbell on C+ */}
          <ellipse cx="622" cy="176" rx="14" ry="24" className="fill-[#C2410C]/12 stroke-[#C2410C]" strokeWidth="1.5" strokeDasharray="3 2" />
          <ellipse cx="622" cy="234" rx="14" ry="22" className="fill-[#C2410C]/12 stroke-[#C2410C]" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="656" y="176" textAnchor="start" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
            Empty
          </text>
          <text x="656" y="187" textAnchor="start" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
            2p
          </text>

          {/* Lateral Overlap Curved Arrow */}
          <path d="M 542 169 Q 574 152 606 169" fill="none" stroke="#047857" strokeWidth="1.9" markerEnd="url(#c11Ch8GreenArr)" />
          <text x="574" y="156" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.8px] font-bold">
            Delocalisation
          </text>

          {/* C-C bond */}
          <line x1="538" y1="206" x2="606" y2="206" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="2.2" />
          <circle cx="526" cy="206" r="14" className="fill-white dark:fill-[#1B1D22] stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.5" />
          <text x="526" y="210" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">C</text>
          <text x="492" y="214" textAnchor="middle" className="fill-stone-500 font-mono text-[8.5px]">H₂</text>

          <circle cx="622" cy="206" r="14" className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]" strokeWidth="1.6" />
          <text x="622" y="210" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">C⁺</text>
          <text x="656" y="210" textAnchor="start" className="fill-stone-500 font-mono text-[8.5px]">H₂</text>

          <text x="581" y="274" textAnchor="middle" className="fill-stone-600 dark:text-stone-300 font-mono text-[8px] font-semibold">
            More α-H atoms ⇒ More no-bond structures ⇒ Higher stability
          </text>
        </svg>
      </PlateShell>
    </div>
  );
};
