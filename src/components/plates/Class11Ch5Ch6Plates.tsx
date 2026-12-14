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

export const Class11Ch5Ch6Plates: React.FC<{ type: 'enthalpy-cycle' | 'equilibrium-ice' }> = ({
  type,
}) => {
  /* ======================================================================= */
  /* CH 05 · THERMODYNAMICS (Plate I: Born-Haber NaCl + Plate II: Gibbs 2x2) */
  /* ======================================================================= */
  if (type === 'enthalpy-cycle') {
    return (
      <div className="space-y-6">
        {/* CH 05 · PLATE I: BORN-HABER CYCLE FOR NaCl(s) */}
        <PlateShell
          plateLabel="CURATORIAL PLATE I · CLASS XI · CH 05 HESS'S LAW & BORN–HABER CYCLE"
          accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
          title={
            <>
              Born–Haber Thermochemical Cycle for <MathTex tex="\text{NaCl}(s)" /> (Hess&apos;s Law Visual)
            </>
          }
          legend={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
                Endothermic Steps (+ΔH)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
                Exothermic Steps (−ΔH)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
                Direct Formation
              </span>
            </>
          }
          caption="By Hess’s Law, direct formation of solid NaCl (−411.2 kJ mol⁻¹) equals the algebraic sum of all five indirect Born–Haber steps: +108.4 (sublimation) + 495.6 (IE₁) + 121.0 (½ bond dissociation) − 348.6 (electron gain) − 787.6 (lattice formation) = −411.2 kJ mol⁻¹."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 310"
              className="w-full h-auto"
              role="img"
              aria-label="Born-Haber thermodynamic cycle for solid sodium chloride illustrating Hess law direct enthalpy of formation minus 411.2 kJ per mol equalling five indirect steps ending with lattice enthalpy minus 788 kJ per mol"
            >
              <defs>
                <marker id="bhBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="bhRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
                </marker>
                <marker id="bhGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
                </marker>
              </defs>

              {/* Top Peak: Na+(g) + e- + Cl(g) */}
              <rect
                x="182"
                y="14"
                width="206"
                height="40"
                rx="6"
                className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="1.6"
              />
              <text x="285" y="38" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[11px] font-bold">
                Na⁺(g) + e⁻ + Cl(g)
              </text>

              {/* Top-Right Ion Pair: Na+(g) + Cl-(g) */}
              <rect
                x="472"
                y="76"
                width="186"
                height="42"
                rx="6"
                className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.6"
              />
              <text x="565" y="101" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
                Na⁺(g) + Cl⁻(g)
              </text>

              {/* Left Mid-High: Na(g) + Cl(g) */}
              <rect
                x="24"
                y="84"
                width="174"
                height="38"
                rx="6"
                className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/70 dark:stroke-amber-400/70"
                strokeWidth="1.4"
              />
              <text x="111" y="107" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold">
                Na(g) + Cl(g)
              </text>

              {/* Left Mid-Low: Na(g) + 1/2 Cl2(g) */}
              <rect
                x="24"
                y="152"
                width="174"
                height="38"
                rx="6"
                className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/70 dark:stroke-amber-400/70"
                strokeWidth="1.4"
              />
              <text x="111" y="175" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[10.5px] font-semibold">
                Na(g) + ½Cl₂(g)
              </text>

              {/* Bottom-Left Starting Elements: Na(s) + 1/2 Cl2(g) */}
              <rect
                x="24"
                y="224"
                width="186"
                height="44"
                rx="6"
                className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.8"
              />
              <text x="117" y="250" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
                Na(s) + ½Cl₂(g)
              </text>

              {/* Bottom-Right Product Crystal: NaCl(s) */}
              <rect
                x="472"
                y="224"
                width="186"
                height="44"
                rx="6"
                className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.8"
              />
              <text x="565" y="250" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11.5px] font-bold">
                NaCl(s) Crystal
              </text>

              {/* Step 1: Sublimation (Bottom-Left -> Mid-Low) */}
              <line x1="111" y1="222" x2="111" y2="194" stroke="#C2410C" strokeWidth="2" markerEnd="url(#bhRed)" />
              <text x="206" y="206" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                ① Δ<tspan dy="2" fontSize="6.8">sub</tspan><tspan dy="-2">H° = +108.4 kJ</tspan>
              </text>

              {/* Step 2: 1/2 Bond Dissociation (Mid-Low -> Mid-High) */}
              <line x1="111" y1="150" x2="111" y2="126" stroke="#C2410C" strokeWidth="2" markerEnd="url(#bhRed)" />
              <text x="206" y="140" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                ② ½Δ<tspan dy="2" fontSize="6.8">bond</tspan><tspan dy="-2">H° = +121.0 kJ</tspan>
              </text>

              {/* Step 3: Ionisation IE1 (Mid-High -> Top Peak) */}
              <path d="M 111 82 L 111 34 L 176 34" fill="none" stroke="#C2410C" strokeWidth="2" markerEnd="url(#bhRed)" />
              <text x="102" y="54" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
                ③ IE<tspan dy="2" fontSize="6.8">1</tspan>
              </text>
              <text x="102" y="68" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px]">
                +495.6 kJ
              </text>

              {/* Step 4: Electron Gain Enthalpy (Top Peak -> Top-Right) */}
              <path d="M 390 34 L 565 34 L 565 70" fill="none" stroke="#047857" strokeWidth="2" markerEnd="url(#bhGreen)" />
              <text x="530" y="25" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
                ④ Δ<tspan dy="2" fontSize="6.8">eg</tspan><tspan dy="-2">H° = −348.6 kJ</tspan>
              </text>

              {/* Step 5: Lattice Enthalpy (Top-Right -> Bottom-Right) */}
              <line x1="565" y1="120" x2="565" y2="218" stroke="#047857" strokeWidth="2.6" markerEnd="url(#bhGreen)" />
              <rect
                x="412"
                y="148"
                width="144"
                height="40"
                rx="5"
                className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/60"
                strokeWidth="1.2"
              />
              <text x="484" y="165" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
                ⑤ Lattice Enthalpy
              </text>
              <text x="484" y="180" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.2px] font-bold">
                Δ<tspan dy="2" fontSize="6.8">lattice</tspan><tspan dy="-2">H° = −788 kJ</tspan>
              </text>

              {/* Direct Route Bottom Arrow: Na(s) + 1/2 Cl2(g) -> NaCl(s) */}
              <line x1="214" y1="246" x2="464" y2="246" stroke="#1D4ED8" strokeWidth="2.6" markerEnd="url(#bhBlue)" />
              <text x="340" y="236" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.8px] font-bold">
                Direct Formation: Δ<tspan dy="2" fontSize="7">f</tspan><tspan dy="-2">H° = −411.2 kJ mol⁻¹</tspan>
              </text>

              {/* Center Hess Identity Summary Strip */}
              <rect
                x="156"
                y="274"
                width="368"
                height="26"
                rx="4"
                className="fill-[#F4F1EA] dark:fill-[#23262E] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1"
              />
              <text x="340" y="291" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-semibold">
                Hess Check: (+108.4 + 121.0 + 495.6 − 348.6 − 787.6) = −411.2 kJ mol⁻¹
              </text>
            </svg>
          </div>
        </PlateShell>

        {/* CH 05 · PLATE II: GIBBS ENERGY SPONTANEITY QUADRANT */}
        <PlateShell
          plateLabel="CURATORIAL PLATE II · CLASS XI · CH 05 GIBBS SPONTANEITY MATRIX"
          accentClass="text-[#047857] dark:text-emerald-400"
          title={
            <>
              Gibbs Energy Spontaneity Quadrant (<MathTex tex="\Delta G = \Delta H - T\Delta S" />)
            </>
          }
          caption="Spontaneity depends on the sign of ΔG = ΔH − TΔS (ΔG < 0 spontaneous). Opposite signs (−, +) and (+, −) are temperature-independent; matching signs (−, −) and (+, +) switch spontaneity across the crossover temperature T = ΔH / ΔS."
        >
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
            <svg
              viewBox="0 0 680 264"
              className="w-full h-auto"
              role="img"
              aria-label="Two by two Gibbs spontaneity matrix showing all four sign combinations of Delta H and Delta S: negative-positive always spontaneous, positive-negative never spontaneous, negative-negative spontaneous at low T, positive-positive spontaneous at high T"
            >
              {/* Column Headers: ΔS > 0 vs ΔS < 0 */}
              <rect x="122" y="10" width="268" height="28" rx="4" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8]/40" strokeWidth="1" />
              <text x="256" y="28" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                ΔS &gt; 0 (Disorder Increases · +)
              </text>

              <rect x="402" y="10" width="268" height="28" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/40" strokeWidth="1" />
              <text x="536" y="28" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                ΔS &lt; 0 (Disorder Decreases · −)
              </text>

              {/* Row Headers: ΔH < 0 vs ΔH > 0 */}
              <rect x="10" y="48" width="102" height="98" rx="4" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857]/40" strokeWidth="1" />
              <text x="61" y="92" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                ΔH &lt; 0
              </text>
              <text x="61" y="108" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Exothermic (−)
              </text>

              <rect x="10" y="156" width="102" height="98" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/40" strokeWidth="1" />
              <text x="61" y="200" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                ΔH &gt; 0
              </text>
              <text x="61" y="216" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Endothermic (+)
              </text>

              {/* Quadrant 1: (-, +) ALWAYS SPONTANEOUS */}
              <rect x="122" y="48" width="268" height="98" rx="6" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.7" />
              <text x="256" y="70" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
                (−, +) · ALWAYS SPONTANEOUS
              </text>
              <text x="256" y="89" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                ΔG = (−) − T(+) &lt; 0 at ALL T
              </text>
              <text x="256" y="108" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Both enthalpy &amp; entropy favour forward path
              </text>
              <text x="256" y="128" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                Ex: 2O₃(g) → 3O₂(g); combustion of fuels
              </text>

              {/* Quadrant 2: (-, -) SPONTANEOUS AT LOW T */}
              <rect x="402" y="48" width="268" height="98" rx="6" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
              <text x="536" y="70" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                (−, −) · SPONTANEOUS AT LOW T
              </text>
              <text x="536" y="89" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                ΔG &lt; 0 when T &lt; ΔH / ΔS
              </text>
              <text x="536" y="108" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Enthalpy-driven (|ΔH| &gt; |TΔS|)
              </text>
              <text x="536" y="128" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                Ex: H₂O(l) → H₂O(s); N₂ + 3H₂ → 2NH₃
              </text>

              {/* Quadrant 3: (+, +) SPONTANEOUS AT HIGH T */}
              <rect x="122" y="156" width="268" height="98" rx="6" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
              <text x="256" y="178" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
                (+, +) · SPONTANEOUS AT HIGH T
              </text>
              <text x="256" y="197" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                ΔG &lt; 0 when T &gt; ΔH / ΔS
              </text>
              <text x="256" y="216" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Entropy-driven (TΔS &gt; ΔH)
              </text>
              <text x="256" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                Ex: CaCO₃(s) → CaO(s) + CO₂(g); ice melting
              </text>

              {/* Quadrant 4: (+, -) NEVER SPONTANEOUS */}
              <rect x="402" y="156" width="268" height="98" rx="6" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.7" />
              <text x="536" y="178" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
                (+, −) · NEVER SPONTANEOUS
              </text>
              <text x="536" y="197" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                ΔG = (+) − T(−) &gt; 0 at ALL T
              </text>
              <text x="536" y="216" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                Reverse reaction is always spontaneous
              </text>
              <text x="536" y="236" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
                Ex: 3O₂(g) → 2O₃(g) (requires UV/discharge)
              </text>
            </svg>
          </div>
        </PlateShell>
      </div>
    );
  }

  /* ======================================================================= */
  /* CH 06 · EQUILIBRIUM (Plate I: Dynamic Eq + Qc/Kc + Plate II: Haber)     */
  /* ======================================================================= */
  return (
    <div className="space-y-6">
      {/* CH 06 · PLATE I: DYNAMIC EQUILIBRIUM & Qc vs Kc DIRECTION GAUGE */}
      <PlateShell
        plateLabel="CURATORIAL PLATE I · CLASS XI · CH 06 DYNAMIC EQUILIBRIUM & REACTION QUOTIENT"
        accentClass="text-[#1D4ED8] dark:text-[#60A5FA]"
        title={
          <>
            Dynamic Equilibrium (<MathTex tex="r_f = r_b,\ \Delta G = 0" />) &amp;{' '}
            <MathTex tex="Q_c" /> vs. <MathTex tex="K_c" /> Direction Gauge
          </>
        }
        legend={
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Forward Rate (r<sub className="text-[9px]">f</sub>)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
              Reverse Rate (r<sub className="text-[9px]">b</sub>)
            </span>
          </>
        }
        caption="Left: Chemical equilibrium is dynamic—reactions never stop; instead forward rate (rf) slows and reverse rate (rb) climbs until rf = rb at time teq (ΔG = 0). Right: Comparing instantaneous Qc against equilibrium constant Kc instantly predicts the net direction of shift."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 250"
            className="w-full h-auto"
            role="img"
            aria-label="Two-panel equilibrium plate: left shows forward rate rf and reverse rate rb converging to dynamic equilibrium Delta G equals zero; right shows three-zone Qc versus Kc gauge predicting forward, equilibrium, and backward shifts"
          >
            <defs>
              <marker id="c11EqAxis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-500 dark:fill-stone-400" />
              </marker>
              <marker id="c11EqBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="c11EqRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* ================= LEFT PANEL: RATE VS TIME ================= */}
            <rect x="10" y="10" width="350" height="230" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
            <text x="185" y="29" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
              (a) RATE VS. TIME · DYNAMIC EQUILIBRIUM
            </text>

            {/* Axes */}
            <line x1="54" y1="204" x2="54" y2="44" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#c11EqAxis)" />
            <line x1="54" y1="204" x2="344" y2="204" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#c11EqAxis)" />
            <text x="26" y="126" transform="rotate(-90 26 126)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold">
              Reaction Rate →
            </text>
            <text x="200" y="228" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px] font-semibold">
              Time (t) →
            </text>

            {/* Forward & Reverse Curves */}
            <path d="M 54 62 C 110 66, 152 126, 206 128 L 332 128" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2.6" />
            <path d="M 54 200 C 110 192, 152 130, 206 128 L 332 128" fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2.5" strokeDasharray="5 3" />

            {/* Equilibrium vertical marker */}
            <line x1="206" y1="48" x2="206" y2="204" stroke="#C2410C" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx="206" cy="128" r="4.5" className="fill-[#C2410C] dark:fill-amber-400 stroke-white dark:stroke-[#121316]" strokeWidth="1.5" />
            <text x="206" y="218" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
              t<tspan dy="2" fontSize="6.5">eq</tspan>
            </text>

            {/* Clean tspan Curve Labels */}
            <text x="64" y="58" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.2px] font-bold">
              r<tspan dy="2" fontSize="6.8">f</tspan><tspan dy="-2"> (Forward Rate)</tspan>
            </text>
            <text x="64" y="191" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.2px] font-bold">
              r<tspan dy="2" fontSize="6.8">b</tspan><tspan dy="-2"> (Reverse Rate)</tspan>
            </text>

            {/* Dynamic Equilibrium Callout Box */}
            <rect x="216" y="56" width="132" height="50" rx="4" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C]/55" strokeWidth="1.1" />
            <text x="282" y="73" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
              EQUILIBRIUM STATE
            </text>
            <text x="282" y="88" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-bold">
              r<tspan dy="2" fontSize="6.5">f</tspan><tspan dy="-2"> = r</tspan><tspan dy="2" fontSize="6.5">b</tspan><tspan dy="-2"> · ΔG = 0</tspan>
            </text>
            <text x="282" y="101" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              [Reactants], [Products] const.
            </text>

            {/* ================= RIGHT PANEL: Qc vs Kc GAUGE ================= */}
            <rect x="372" y="10" width="298" height="230" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
            <text x="521" y="29" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
              (b) Q<tspan dy="2" fontSize="7">c</tspan><tspan dy="-2"> VS. K</tspan><tspan dy="2" fontSize="7">c</tspan><tspan dy="-2"> DIRECTION GAUGE</tspan>
            </text>

            {/* Zone 1: Qc < Kc (Forward) */}
            <rect x="388" y="46" width="266" height="52" rx="5" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" />
            <text x="404" y="67" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              Q<tspan dy="2" fontSize="7">c</tspan><tspan dy="-2"> &lt; K</tspan><tspan dy="2" fontSize="7">c</tspan>
            </text>
            <line x1="474" y1="63" x2="546" y2="63" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#c11EqBlue)" />
            <text x="642" y="67" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.2px] font-bold">
              FORWARD →
            </text>
            <text x="521" y="88" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
              Too much reactant → shifts RIGHT to make products
            </text>

            {/* Zone 2: Qc = Kc (Equilibrium) */}
            <rect x="388" y="108" width="266" height="52" rx="5" className="fill-[#F0F9F4] dark:fill-[#13221C] stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="404" y="129" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              Q<tspan dy="2" fontSize="7">c</tspan><tspan dy="-2"> = K</tspan><tspan dy="2" fontSize="7">c</tspan>
            </text>
            <text x="521" y="129" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              ⇌
            </text>
            <text x="642" y="129" textAnchor="end" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.2px] font-bold">
              EQUILIBRIUM
            </text>
            <text x="521" y="150" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
              No net macroscopic change (ΔG = 0)
            </text>

            {/* Zone 3: Qc > Kc (Backward) */}
            <rect x="388" y="170" width="266" height="52" rx="5" className="fill-[#FEF5EE] dark:fill-[#261A14] stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.4" />
            <text x="404" y="191" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              Q<tspan dy="2" fontSize="7">c</tspan><tspan dy="-2"> &gt; K</tspan><tspan dy="2" fontSize="7">c</tspan>
            </text>
            <line x1="546" y1="187" x2="474" y2="187" stroke="#C2410C" strokeWidth="2.2" markerEnd="url(#c11EqRed)" />
            <text x="642" y="191" textAnchor="end" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.2px] font-bold">
              ← BACKWARD
            </text>
            <text x="521" y="212" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
              Excess product → shifts LEFT to reform reactants
            </text>
          </svg>
        </div>
      </PlateShell>

      {/* CH 06 · PLATE II: LE CHATELIER'S PRINCIPLE ON HABER PROCESS */}
      <PlateShell
        plateLabel="CURATORIAL PLATE II · CLASS XI · CH 06 LE CHATELIER'S INDUSTRIAL BLUEPRINT"
        accentClass="text-[#C2410C] dark:text-amber-400"
        title={
          <>
            Le Chatelier&apos;s Principle on the Haber Process (
            <MathTex tex="\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)" />)
          </>
        }
        caption="Ammonia synthesis converts 4 moles of gas into 2 moles of gas exothermically (ΔH = −92.4 kJ mol⁻¹). Industrial plants balance high pressure (~200 atm), optimum moderate temperature (~700 K), continuous liquefaction of NH₃, and an iron catalyst (which accelerates attainment without shifting K)."
      >
        <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 680 256"
            className="w-full h-auto"
            role="img"
            aria-label="Haber process Le Chatelier control schematic showing four industrial levers: high pressure favoring fewer gas moles, optimum low temperature favoring exothermic forward reaction, continuous removal of ammonia, and iron catalyst speeding equilibrium without changing K"
          >
            {/* Central Reaction Banner */}
            <rect x="64" y="14" width="552" height="52" rx="6" className="fill-[#EEF3FC] dark:fill-[#162033] stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.6" />
            <text x="340" y="36" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
              N₂(g) + 3H₂(g)  ⇌  2NH₃(g)     (ΔH° = −92.4 kJ mol⁻¹)
            </text>
            <text x="340" y="55" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px] font-semibold">
              Reactants: 4 mol gas  →  Products: 2 mol gas (Δn<tspan dy="2" fontSize="6.8">g</tspan><tspan dy="-2"> = −2 · Exothermic Forward)</tspan>
            </text>

            {/* Connecting Stems */}
            <line x1="172" y1="66" x2="172" y2="86" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />
            <line x1="508" y1="66" x2="508" y2="86" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />

            {/* Lever 1: High Pressure */}
            <rect x="16" y="86" width="316" height="72" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60" strokeWidth="1.4" />
            <text x="30" y="106" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              LEVER 1 · HIGH PRESSURE (~200 atm)
            </text>
            <text x="30" y="124" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-semibold">
              Shifts RIGHT → toward FEWER gas moles (4 → 2)
            </text>
            <text x="30" y="142" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Increases NH₃ yield; value of K<tspan dy="2" fontSize="6.5">p</tspan><tspan dy="-2"> stays unchanged</tspan>
            </text>

            {/* Lever 2: Optimum Low Temperature */}
            <rect x="348" y="86" width="316" height="72" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/60 dark:stroke-amber-400/60" strokeWidth="1.4" />
            <text x="362" y="106" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              LEVER 2 · OPTIMUM LOW T (~700 K)
            </text>
            <text x="362" y="124" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-semibold">
              Low T favours EXOTHERMIC forward path (K ↑)
            </text>
            <text x="362" y="142" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Compromise 700 K avoids sluggish kinetics at very low T
            </text>

            {/* Lever 3: Continuous Removal of NH3 */}
            <rect x="16" y="170" width="316" height="72" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#047857]/60 dark:stroke-emerald-400/60" strokeWidth="1.4" />
            <text x="30" y="190" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              LEVER 3 · CONTINUOUSLY REMOVE NH₃
            </text>
            <text x="30" y="208" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.8px] font-semibold">
              Liquefying NH₃ keeps Q<tspan dy="2" fontSize="6.5">c</tspan><tspan dy="-2"> &lt; K</tspan><tspan dy="2" fontSize="6.5">c</tspan><tspan dy="-2"> → pulls RIGHT</tspan>
            </text>
            <text x="30" y="226" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.2px]">
              Unreacted N₂ &amp; H₂ gases are recycled back to reactor
            </text>

            {/* Lever 4: Fe Catalyst + Mo Promoter */}
            <rect x="348" y="170" width="316" height="72" rx="6" className="fill-[#F4F1EA] dark:fill-[#23262E] stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.4" />
            <text x="362" y="190" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
              LEVER 4 · IRON CATALYST (+ Mo PROMOTER)
            </text>
            <text x="362" y="208" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-bold">
              NO SHIFT in equilibrium position · NO change in K!
            </text>
            <text x="362" y="226" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.2px]">
              Lowers E<tspan dy="2" fontSize="6.5">a</tspan><tspan dy="-2"> equally for r</tspan><tspan dy="2" fontSize="6.5">f</tspan><tspan dy="-2"> &amp; r</tspan><tspan dy="2" fontSize="6.5">b</tspan><tspan dy="-2"> → faster attainment</tspan>
            </text>
          </svg>
        </div>
      </PlateShell>
    </div>
  );
};
