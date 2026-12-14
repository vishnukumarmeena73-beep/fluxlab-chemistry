import React from 'react';
import { MathTex } from '../MathTex';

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

export const Class11Ch9Plates: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* ================================================================= */}
      {/* CH 09 · PLATE I: ETHANE CONFORMATIONS (SAWHORSE & NEWMAN)         */}
      {/* ================================================================= */}
      <PlateShell
        plateLabel="CURATORIAL PLATE I · CONFORMATIONAL ISOMERISM OF ETHANE (C₂H₆)"
        accentClass="text-[#C2410C] dark:text-amber-400"
        title="Ethane Conformations: Eclipsed (θ = 0°) vs. Staggered (θ = 60°) in Sawhorse & Newman Projections"
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Front Carbon (C₁)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Rear Carbon (C₂)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#047857]" /> Lowest Energy (Most Stable)
            </span>
          </>
        }
        caption={
          <>
            Fig. 9.1 — Rotation around the <MathTex tex="\text{C–C}" /> single <MathTex tex="\sigma" />-bond generates infinite skew conformations bounded by two extremes: the high-energy{' '}
            <strong className="not-italic text-[#C2410C] dark:text-amber-400">Eclipsed</strong> conformation (<MathTex tex="\theta = 0^\circ" />, maximum bond-pair repulsion / torsional strain) and the low-energy{' '}
            <strong className="not-italic text-[#047857] dark:text-emerald-400">Staggered</strong> conformation (<MathTex tex="\theta = 60^\circ" />). The <MathTex tex="12.5\text{ kJ mol}^{-1}" /> barrier is easily overcome at room temperature.
          </>
        }
      >
        <svg
          viewBox="0 0 720 330"
          className="w-full h-auto"
          role="img"
          aria-label="Two-panel conformational diagram of ethane comparing Eclipsed conformation at 0 degrees with 12.5 kilojoules per mole torsional strain on the left and Staggered conformation at 60 degrees with minimum strain on the right, each shown in Sawhorse and Newman projections"
        >
          {/* LEFT PANEL: ECLIPSED CONFORMATION */}
          <rect
            x="10"
            y="10"
            width="342"
            height="268"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#C2410C]/45"
            strokeWidth="1.2"
          />
          <text x="181" y="30" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
            A. ECLIPSED CONFORMATION (θ = 0° · LEAST STABLE)
          </text>
          <text x="181" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
            H atoms aligned · Maximum Torsional Strain (+12.5 kJ mol⁻¹)
          </text>

          {/* Left Sub-box: Sawhorse Eclipsed */}
          <rect x="22" y="56" width="154" height="176" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="99" y="73" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-bold">
            SAWHORSE PROJECTION
          </text>

          {/* Sawhorse C1 (front-left) to C2 (rear-right) */}
          <line x1="76" y1="168" x2="124" y2="122" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="2.4" />
          {/* Rear C2 (C2) — Y upright */}
          <line x1="124" y1="122" x2="124" y2="90" stroke="#C2410C" strokeWidth="1.9" />
          <line x1="124" y1="122" x2="152" y2="138" stroke="#C2410C" strokeWidth="1.9" />
          <line x1="124" y1="122" x2="98" y2="138" stroke="#C2410C" strokeWidth="1.9" />
          <text x="124" y="85" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="160" y="143" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="90" y="142" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <circle cx="124" cy="122" r="3.5" fill="#C2410C" />

          {/* Front C1 — Parallel Y upright (eclipsing!) */}
          <line x1="76" y1="168" x2="76" y2="136" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="76" y1="168" x2="104" y2="184" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="76" y1="168" x2="48" y2="184" stroke="#1D4ED8" strokeWidth="2.1" />
          <text x="76" y="130" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="112" y="191" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="40" y="191" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <circle cx="76" cy="168" r="3.5" fill="#1D4ED8" />

          <text x="99" y="219" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Both C–H tripods aligned
          </text>

          {/* Right Sub-box: Newman Eclipsed */}
          <rect x="186" y="56" width="154" height="176" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="263" y="73" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-bold">
            NEWMAN PROJECTION
          </text>

          {/* Rear C2 circle + slightly offset rear H bonds for visibility */}
          <circle cx="263" cy="148" r="27" className="fill-[#C2410C]/8 stroke-[#C2410C]" strokeWidth="1.8" />
          {/* Rear bonds (offset by ~10 deg for visual clarity) */}
          <line x1="268" y1="121" x2="274" y2="95" stroke="#C2410C" strokeWidth="1.8" />
          <line x1="284" y1="166" x2="306" y2="181" stroke="#C2410C" strokeWidth="1.8" />
          <line x1="238" y1="157" x2="214" y2="167" stroke="#C2410C" strokeWidth="1.8" />
          <text x="279" y="92" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="315" y="187" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="206" y="170" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>

          {/* Front C1 dot + front H bonds (0°, 120°, 240°) */}
          <line x1="263" y1="148" x2="263" y2="95" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="263" y1="148" x2="308" y2="174" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="263" y1="148" x2="218" y2="174" stroke="#1D4ED8" strokeWidth="2.1" />
          <circle cx="263" cy="148" r="4" fill="#1D4ED8" />
          <text x="260" y="90" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="317" y="174" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="210" y="185" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>

          <text x="263" y="219" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
            θ = 0° (Max Repulsion)
          </text>

          {/* Left Footer Pill */}
          <rect x="22" y="240" width="318" height="28" rx="4" className="fill-[#C2410C]/10 stroke-[#C2410C]/40" strokeWidth="1" />
          <text x="181" y="258" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
            Energy: +12.5 kJ mol⁻¹ · Max Repulsion
          </text>

          {/* RIGHT PANEL: STAGGERED CONFORMATION */}
          <rect
            x="368"
            y="10"
            width="342"
            height="268"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#047857]/45"
            strokeWidth="1.2"
          />
          <text x="539" y="30" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
            B. STAGGERED CONFORMATION (θ = 60° · MOST STABLE)
          </text>
          <text x="539" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
            H atoms maximally spaced · Minimum Torsional Strain (0.0 kJ mol⁻¹)
          </text>

          {/* Left Sub-box: Sawhorse Staggered */}
          <rect x="380" y="56" width="154" height="176" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="457" y="73" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-bold">
            SAWHORSE PROJECTION
          </text>

          {/* Sawhorse C1 to C2 */}
          <line x1="434" y1="168" x2="482" y2="122" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="2.4" />
          {/* Rear C2 — INVERTED Y (staggered!) */}
          <line x1="482" y1="122" x2="482" y2="154" stroke="#C2410C" strokeWidth="1.9" />
          <line x1="482" y1="122" x2="510" y2="106" stroke="#C2410C" strokeWidth="1.9" />
          <line x1="482" y1="122" x2="454" y2="106" stroke="#C2410C" strokeWidth="1.9" />
          <text x="482" y="165" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="518" y="105" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="446" y="105" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <circle cx="482" cy="122" r="3.5" fill="#C2410C" />

          {/* Front C1 — Upright Y */}
          <line x1="434" y1="168" x2="434" y2="136" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="434" y1="168" x2="462" y2="184" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="434" y1="168" x2="406" y2="184" stroke="#1D4ED8" strokeWidth="2.1" />
          <text x="434" y="130" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="470" y="191" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="398" y="191" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <circle cx="434" cy="168" r="3.5" fill="#1D4ED8" />

          <text x="457" y="219" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Front &amp; rear tripods inverted
          </text>

          {/* Right Sub-box: Newman Staggered */}
          <rect x="544" y="56" width="154" height="176" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="621" y="73" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-bold">
            NEWMAN PROJECTION
          </text>

          {/* Rear C2 circle + staggered rear H bonds (60°, 180°, 300°) */}
          <circle cx="621" cy="148" r="27" className="fill-[#047857]/8 stroke-[#C2410C]" strokeWidth="1.8" />
          {/* 60° (top-right) */}
          <line x1="644" y1="135" x2="665" y2="123" stroke="#C2410C" strokeWidth="1.9" />
          {/* 180° (straight down) */}
          <line x1="621" y1="175" x2="621" y2="198" stroke="#C2410C" strokeWidth="1.9" />
          {/* 300° (top-left) */}
          <line x1="598" y1="135" x2="577" y2="123" stroke="#C2410C" strokeWidth="1.9" />
          <text x="674" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="621" y="209" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>
          <text x="568" y="122" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">H</text>

          {/* Front C1 dot + front H bonds (0°, 120°, 240°) */}
          <line x1="621" y1="148" x2="621" y2="95" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="621" y1="148" x2="665" y2="174" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="621" y1="148" x2="577" y2="174" stroke="#1D4ED8" strokeWidth="2.1" />
          <circle cx="621" cy="148" r="4" fill="#1D4ED8" />
          <text x="621" y="90" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="674" y="182" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>
          <text x="568" y="182" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">H</text>

          {/* 60 deg angle arc */}
          <path d="M 621 112 A 36 36 0 0,1 652 130" fill="none" stroke="#047857" strokeWidth="1.3" strokeDasharray="2 2" />
          <text x="646" y="112" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            60°
          </text>

          <text x="621" y="224" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.5px] font-bold">
            θ = 60° (Min Repulsion)
          </text>

          {/* Right Footer Pill */}
          <rect x="380" y="240" width="318" height="28" rx="4" className="fill-[#047857]/10 stroke-[#047857]/40" strokeWidth="1" />
          <text x="539" y="258" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            Energy: 0.0 kJ mol⁻¹ · Most Stable
          </text>

          {/* BOTTOM FULL-WIDTH SUMMARY BAR */}
          <rect x="10" y="286" width="700" height="34" rx="5" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <text x="360" y="307" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px] font-semibold">
            Barrier: 12.5 kJ mol⁻¹ · Intermediate angles (0° &lt; θ &lt; 60°) = Skew
          </text>
        </svg>
      </PlateShell>

      {/* ================================================================= */}
      {/* CH 09 · PLATE II: HÜCKEL AROMATICITY & 3-STEP EAS MECHANISM       */}
      {/* ================================================================= */}
      <PlateShell
        plateLabel="CURATORIAL PLATE II · HÜCKEL'S (4n + 2)π RULE & ELECTROPHILIC AROMATIC SUBSTITUTION"
        accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
        title="Planar Aromatic Ring Gallery & Three-Step Electrophilic Substitution on Benzene"
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Aromatic (4n + 2)π System
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" /> Arenium σ-Complex (RDS)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#047857]" /> Restored Aromatic Product
            </span>
          </>
        }
        caption={
          <>
            Fig. 9.2 — Benzene resists addition reactions to preserve its large delocalisation (resonance) energy (<MathTex tex="\approx 150\text{ kJ mol}^{-1}" />). Instead, electrophiles substitute a ring proton via a resonance-stabilised{' '}
            <strong className="not-italic text-[#C2410C] dark:text-amber-400">arenium ion (<MathTex tex="\sigma" />-complex)</strong> followed by fast deprotonation.
          </>
        }
      >
        <svg
          viewBox="0 0 720 318"
          className="w-full h-auto"
          role="img"
          aria-label="Two-panel aromatic chemistry diagram showing Hückel 4n plus 2 pi aromatic ring gallery (benzene, cyclopentadienyl anion, naphthalene) on the left and the 3-step electrophilic aromatic substitution mechanism via resonance-stabilised arenium sigma complex on the right"
        >
          <defs>
            <marker id="c11Ch9BlueArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
            </marker>
            <marker id="c11Ch9GreenArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
            </marker>
            <marker id="c11Ch9RedArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
            </marker>
          </defs>

          {/* LEFT PANEL: HÜCKEL AROMATIC RING GALLERY */}
          <rect
            x="10"
            y="10"
            width="256"
            height="298"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="138" y="30" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
            A. HÜCKEL (4n + 2)π RING GALLERY
          </text>

          {/* Ring 1: Benzene (6 pi, n = 1) */}
          <rect x="22" y="42" width="232" height="68" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <g transform="translate(64, 76)">
            <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="12" fill="none" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" />
          </g>
          <text x="102" y="64" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
            Benzene (C₆H₆)
          </text>
          <text x="102" y="79" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.8px] font-bold">
            6π e⁻  (n = 1) · Planar
          </text>
          <text x="102" y="94" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
            All 6 C–C bonds equal (139 pm)
          </text>

          {/* Ring 2: Cyclopentadienyl Anion (6 pi, n = 1) */}
          <rect x="22" y="118" width="232" height="68" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <g transform="translate(64, 154)">
            <polygon points="0,-21 20,-7 12,17 -12,17 -20,-7" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <circle cx="0" cy="1" r="10.5" fill="none" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="0" y="4" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              −
            </text>
          </g>
          <text x="102" y="140" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
            Cyclopentadienyl Anion
          </text>
          <text x="102" y="155" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.8px] font-bold">
            6π e⁻  (n = 1) · Planar
          </text>
          <text x="102" y="170" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
            2 π-bonds (4e⁻) + lone pair (2e⁻)
          </text>

          {/* Ring 3: Naphthalene (10 pi, n = 2) */}
          <rect x="22" y="194" width="232" height="68" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
          <g transform="translate(49, 228)">
            <polygon points="0,-18 15,-9 15,9 0,18 -15,9 -15,-9" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.7" />
            <circle cx="0" cy="0" r="9.5" fill="none" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
            <polygon points="30,-18 45,-9 45,9 30,18 15,9 15,-9" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.7" />
            <circle cx="30" cy="0" r="9.5" fill="none" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
          </g>
          <text x="108" y="216" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10px] font-bold">
            Naphthalene (C₁₀H₈)
          </text>
          <text x="108" y="231" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.8px] font-bold">
            10π e⁻  (n = 2) · Planar
          </text>
          <text x="108" y="246" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
            Fused bicyclic conjugated ring
          </text>

          {/* Hückel Rule Pill */}
          <rect x="22" y="270" width="232" height="28" rx="4" className="fill-[#1D4ED8]/10 stroke-[#1D4ED8]/40" strokeWidth="1" />
          <text x="138" y="288" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
            Criteria: Cyclic + Planar + Delocalised + (4n + 2)π
          </text>

          {/* RIGHT PANEL: 3-STEP EAS MECHANISM */}
          <rect
            x="278"
            y="10"
            width="432"
            height="298"
            rx="6"
            className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="494" y="30" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
            B. 3-STEP ELECTROPHILIC AROMATIC SUBSTITUTION (EAS) ON BENZENE
          </text>

          {/* STEP 1 BAR */}
          <rect x="292" y="42" width="404" height="44" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]/40" strokeWidth="1.1" />
          <text x="304" y="59" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
            STEP 1 · GENERATION OF ELECTROPHILE (E⁺)
          </text>
          <text x="304" y="76" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.3px]">
            HNO₃ + 2H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2HSO₄⁻   |   Cl₂ + AlCl₃ → Cl⁺ + [AlCl₄]⁻
          </text>

          {/* STEP 2 BOX (ARENIUM ION / SIGMA COMPLEX) */}
          <rect x="292" y="96" width="404" height="122" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/45" strokeWidth="1.2" />
          <text x="304" y="113" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
            STEP 2 · FORMATION OF ARENIUM ION / σ-COMPLEX (SLOW · RATE-DETERMINING STEP)
          </text>

          {/* Benzene Reactant */}
          <g transform="translate(332, 162)">
            <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill="none" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="12" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="0" y="34" textAnchor="middle" className="fill-stone-500 font-mono text-[7.5px]">Benzene</text>
          </g>

          {/* Arrow + E+ */}
          <line x1="360" y1="162" x2="404" y2="162" stroke="#C2410C" strokeWidth="1.8" markerEnd="url(#c11Ch9RedArr)" />
          <text x="382" y="152" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">+ E⁺</text>
          <text x="382" y="176" textAnchor="middle" className="fill-stone-500 font-mono text-[7.5px]">Slow (RDS)</text>

          {/* Resonance Bracket Start */}
          <path d="M 418 126 L 412 126 L 412 198 L 418 198" fill="none" className="stroke-stone-400" strokeWidth="1.4" />

          {/* Canonical 1 (ortho +) */}
          <g transform="translate(446, 165)">
            <polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="none" stroke="#C2410C" strokeWidth="1.6" />
            <line x1="0" y1="-20" x2="-9" y2="-31" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.4" />
            <line x1="0" y1="-20" x2="9" y2="-31" stroke="#C2410C" strokeWidth="1.4" />
            <text x="-12" y="-33" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8px] font-bold">H</text>
            <text x="12" y="-33" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">E</text>
            <line x1="13" y1="-7" x2="13" y2="7" stroke="#C2410C" strokeWidth="1.4" />
            <line x1="-13" y1="7" x2="-2" y2="15" stroke="#C2410C" strokeWidth="1.4" />
            <text x="-11" y="-4" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">+</text>
          </g>

          <text x="480" y="168" textAnchor="middle" className="fill-stone-500 font-mono text-[10px]">↔</text>

          {/* Canonical 2 (para +) */}
          <g transform="translate(514, 165)">
            <polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="none" stroke="#C2410C" strokeWidth="1.6" />
            <line x1="0" y1="-20" x2="-9" y2="-31" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.4" />
            <line x1="0" y1="-20" x2="9" y2="-31" stroke="#C2410C" strokeWidth="1.4" />
            <text x="-12" y="-33" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8px] font-bold">H</text>
            <text x="12" y="-33" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">E</text>
            <line x1="-13" y1="-7" x2="-13" y2="7" stroke="#C2410C" strokeWidth="1.4" />
            <line x1="13" y1="-7" x2="13" y2="7" stroke="#C2410C" strokeWidth="1.4" />
            <text x="0" y="15" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">+</text>
          </g>

          <text x="548" y="168" textAnchor="middle" className="fill-stone-500 font-mono text-[10px]">↔</text>

          {/* Resonance Hybrid (sigma complex) */}
          <g transform="translate(592, 165)">
            <polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="none" stroke="#C2410C" strokeWidth="1.8" />
            <path d="M -9,-6 A 11,11 0 1,0 9,-6" fill="none" stroke="#C2410C" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="0" y="4" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">+</text>
            <line x1="0" y1="-20" x2="-9" y2="-31" className="stroke-[#1A1918] dark:stroke-[#F5F3EF]" strokeWidth="1.4" />
            <line x1="0" y1="-20" x2="9" y2="-31" stroke="#C2410C" strokeWidth="1.4" />
            <text x="-12" y="-33" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8px] font-bold">H</text>
            <text x="12" y="-33" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">E</text>
          </g>

          {/* Resonance Bracket End */}
          <path d="M 616 126 L 622 126 L 622 198 L 616 198" fill="none" className="stroke-stone-400" strokeWidth="1.4" />

          <text x="658" y="155" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
            sp³ C breaks
          </text>
          <text x="658" y="168" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.2px] font-bold">
            aromaticity
          </text>
          <text x="658" y="182" textAnchor="middle" className="fill-stone-500 font-mono text-[7.5px]">
            (σ-Complex)
          </text>

          {/* STEP 3 BOX (LOSS OF PROTON) */}
          <rect x="292" y="228" width="404" height="70" rx="5" className="fill-white dark:fill-[#1B1D22] stroke-[#047857]/45" strokeWidth="1.2" />
          <text x="304" y="245" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
            STEP 3 · LOSS OF PROTON (−H⁺, FAST) → AROMATICITY RESTORED
          </text>

          <text x="358" y="274" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
            Arenium Ion + Base (B⁻)
          </text>
          <line x1="432" y1="270" x2="496" y2="270" stroke="#047857" strokeWidth="1.9" markerEnd="url(#c11Ch9GreenArr)" />
          <text x="464" y="262" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
            Fast (−H⁺)
          </text>

          {/* Final Substituted Benzene */}
          <g transform="translate(534, 271)">
            <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="none" stroke="#047857" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="8.5" fill="none" stroke="#047857" strokeWidth="1.4" />
            <line x1="14" y1="0" x2="26" y2="0" stroke="#047857" strokeWidth="1.6" />
            <text x="34" y="4" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">E</text>
          </g>
          <text x="632" y="274" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.8px] font-bold">
            + H–B  (6π Restored!)
          </text>
        </svg>
      </PlateShell>
    </div>
  );
};
