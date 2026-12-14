import React from 'react';
import { MathTex } from '../MathTex';

export const Class10Ch1PlatesSVG: React.FC = () => {
  return (
    <div className="my-6 space-y-6">
      {/* =====================================================================
          PLATE I — ELECTROLYSIS OF WATER (NCERT ACTIVITY 1.7)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              CURATORIAL PLATE I · NCERT ACTIVITY 1.7
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Electrolytic Decomposition of Acidified Water (2 : 1 Volume Ratio)
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Cathode (−): <MathTex tex="\text{H}_2" /> (2 Vol)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C] dark:bg-amber-400 inline-block" />
              Anode (+): <MathTex tex="\text{O}_2" /> (1 Vol)
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 720 310"
            className="w-full h-auto"
            role="img"
            aria-label="NCERT Activity 1.7 Electrolysis of water apparatus showing 6V battery, graphite cathode with double volume of hydrogen gas and graphite anode with single volume of oxygen gas"
          >
            <defs>
              <linearGradient id="elecWaterGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.10" />
              </linearGradient>
              <linearGradient id="h2GasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="o2GasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C2410C" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#C2410C" stopOpacity="0.06" />
              </linearGradient>
              <marker id="volBracketBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="volBracketRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* Plastic Mug / Beaker Outer Body */}
            <rect
              x="212"
              y="76"
              width="296"
              height="146"
              fill="url(#elecWaterGrad)"
            />
            <polyline
              points="212,48 212,222 508,222 508,48"
              fill="none"
              className="stroke-stone-700 dark:stroke-stone-300"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Water Meniscus Line */}
            <line
              x1="212"
              y1="76"
              x2="508"
              y2="76"
              className="stroke-[#0284C7] dark:stroke-sky-400"
              strokeWidth="1.5"
              strokeDasharray="6 3"
            />
            <text
              x="360"
              y="206"
              textAnchor="middle"
              className="fill-[#0369A1] dark:fill-sky-300 font-mono text-[9.5px] font-semibold"
            >
              Water + Few Drops of Dil. H<tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" fontSize="7">4</tspan><tspan dy="-2"> (Increases Conductivity)</tspan>
            </text>

            {/* LEFT INVERTED TEST TUBE — CATHODE (−) · H2 GAS (2 VOLUMES) */}
            {/* Gas headspace: y=34 to y=114 (height = 80px => 2 Volumes!) */}
            <path
              d="M 272 114 L 272 48 A 22 22 0 0 1 316 48 L 316 114 Z"
              fill="url(#h2GasGrad)"
            />
            <path
              d="M 272 182 L 272 48 A 22 22 0 0 1 316 48 L 316 182"
              fill="none"
              className="stroke-stone-700 dark:stroke-stone-300"
              strokeWidth="2"
            />
            {/* Water level inside left test tube (lower because 2x gas displaced water) */}
            <line x1="272" y1="114" x2="316" y2="114" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.8" />
            <text x="294" y="68" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[12px] font-bold">
              H<tspan dy="2.5" fontSize="8.5">2</tspan><tspan dy="-2.5">(g)</tspan>
            </text>
            <text x="294" y="84" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-semibold">
              2 Volumes
            </text>
            {/* Bubbles rising inside left tube */}
            <circle cx="286" cy="144" r="3" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" />
            <circle cx="301" cy="132" r="2.6" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" />
            <circle cx="292" cy="123" r="2.2" fill="none" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" />

            {/* Volume 2x bracket on left of tube */}
            <line x1="256" y1="36" x2="256" y2="110" stroke="#1D4ED8" strokeWidth="1.4" markerStart="url(#volBracketBlue)" markerEnd="url(#volBracketBlue)" />
            <text x="248" y="76" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              2 V
            </text>

            {/* RIGHT INVERTED TEST TUBE — ANODE (+) · O2 GAS (1 VOLUME) */}
            {/* Gas headspace: y=34 to y=74 (height = 40px => 1 Volume!) */}
            <path
              d="M 404 74 L 404 48 A 22 22 0 0 1 448 48 L 448 74 Z"
              fill="url(#o2GasGrad)"
            />
            <path
              d="M 404 182 L 404 48 A 22 22 0 0 1 448 48 L 448 182"
              fill="none"
              className="stroke-stone-700 dark:stroke-stone-300"
              strokeWidth="2"
            />
            {/* Water level inside right test tube (higher because half as much gas) */}
            <line x1="404" y1="74" x2="448" y2="74" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.8" />
            <text x="426" y="54" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11.5px] font-bold">
              O<tspan dy="2.5" fontSize="8">2</tspan><tspan dy="-2.5">(g)</tspan>
            </text>
            <text x="426" y="67" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-semibold">
              1 Vol
            </text>
            {/* Bubbles rising inside right tube */}
            <circle cx="422" cy="128" r="2.6" fill="none" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />
            <circle cx="432" cy="102" r="2.2" fill="none" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" />

            {/* Volume 1x bracket on right of tube */}
            <line x1="464" y1="36" x2="464" y2="71" stroke="#C2410C" strokeWidth="1.4" markerStart="url(#volBracketRed)" markerEnd="url(#volBracketRed)" />
            <text x="472" y="57" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              1 V
            </text>

            {/* RUBBER STOPPERS & GRAPHITE ELECTRODES */}
            {/* Left Rubber Stopper */}
            <rect x="278" y="212" width="32" height="18" rx="2" className="fill-stone-500 dark:fill-stone-600 stroke-stone-700 dark:stroke-stone-400" strokeWidth="1.2" />
            {/* Left Graphite Electrode (Cathode −) */}
            <rect x="288" y="152" width="12" height="82" rx="1.5" className="fill-stone-800 dark:fill-stone-300" />

            {/* Right Rubber Stopper */}
            <rect x="410" y="212" width="32" height="18" rx="2" className="fill-stone-500 dark:fill-stone-600 stroke-stone-700 dark:stroke-stone-400" strokeWidth="1.2" />
            {/* Right Graphite Electrode (Anode +) */}
            <rect x="420" y="152" width="12" height="82" rx="1.5" className="fill-stone-800 dark:fill-stone-300" />

            {/* Electrode Labels */}
            <text x="274" y="246" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              Graphite Cathode (−)
            </text>
            <text x="446" y="246" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              Graphite Anode (+)
            </text>

            {/* EXTERNAL CIRCUIT + 6 V BATTERY + SWITCH */}
            <polyline
              points="294,234 294,280 330,280"
              fill="none"
              className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="2"
            />
            <polyline
              points="426,234 426,280 390,280"
              fill="none"
              className="stroke-[#C2410C] dark:stroke-amber-400"
              strokeWidth="2"
            />
            {/* Battery symbol: short thick (−) left, long thin (+) right */}
            <line x1="336" y1="270" x2="336" y2="290" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="3.5" />
            <line x1="348" y1="262" x2="348" y2="298" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2" />
            <line x1="362" y1="270" x2="362" y2="290" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="3.5" />
            <line x1="374" y1="262" x2="374" y2="298" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2" />
            <line x1="374" y1="280" x2="390" y2="280" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="2" />
            <line x1="330" y1="280" x2="336" y2="280" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="2" />
            <text x="326" y="266" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              −
            </text>
            <text x="384" y="266" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              +
            </text>
            <text x="358" y="306" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
              6 V Battery · Switch ON
            </text>

            {/* SIDE CONFIRMATORY TEST CALLOUT PLACARDS */}
            {/* Left Placard: Hydrogen Test */}
            <rect x="16" y="42" width="176" height="92" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50" strokeWidth="1.2" />
            <text x="28" y="61" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              CATHODE (−) TEST
            </text>
            <text x="28" y="78" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
              Gas: Hydrogen (H<tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">)</tspan>
            </text>
            <text x="28" y="95" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              • Volume = Double of O<tspan dy="2" fontSize="6.5">2</tspan>
            </text>
            <text x="28" y="110" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              • Burns with a &ldquo;pop&rdquo; sound
            </text>
            <text x="28" y="124" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              (Extinguishes burning candle)
            </text>

            {/* Right Placard: Oxygen Test */}
            <rect x="528" y="42" width="176" height="92" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#C2410C]/50 dark:stroke-amber-400/50" strokeWidth="1.2" />
            <text x="540" y="61" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              ANODE (+) TEST
            </text>
            <text x="540" y="78" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
              Gas: Oxygen (O<tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">)</tspan>
            </text>
            <text x="540" y="95" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              • Volume = Half of H<tspan dy="2" fontSize="6.5">2</tspan>
            </text>
            <text x="540" y="110" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              • Rekindles glowing splint
            </text>
            <text x="540" y="124" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              (Supporter of combustion)
            </text>
          </svg>

          <div className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Balanced Electrolytic Equation
            </span>
            <MathTex tex="2\text{H}_2\text{O}(l) \xrightarrow{\text{Electricity}} 2\text{H}_2(g)\;[\text{Cathode}] + \text{O}_2(g)\;[\text{Anode}]" />
          </div>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. I — Each water molecule (<MathTex tex="\text{H}_2\text{O}" />) contains hydrogen and oxygen in a{' '}
          <MathTex tex="2:1" /> molar ratio; hence, by Avogadro&apos;s law, twice the volume of <MathTex tex="\text{H}_2" /> collects at the cathode compared to <MathTex tex="\text{O}_2" /> at the anode.
        </figcaption>
      </figure>

      {/* =====================================================================
          PLATE II — THE 5 TYPES OF CHEMICAL REACTIONS VISUAL MAP
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CURATORIAL PLATE II · REACTION TAXONOMY MAP
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              The 5 Canonical Types of Chemical Reactions (CBSE Class X)
            </h4>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Visual Bond-Rearrangement Blueprint
          </span>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 720 355"
            className="w-full h-auto"
            role="img"
            aria-label="Visual taxonomy map of the five types of chemical reactions: combination, decomposition, displacement, double displacement precipitation, and redox"
          >
            <defs>
              <marker id="rxnMapArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-600 dark:fill-stone-400" />
              </marker>
              <marker id="redoxArcOx" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
              <marker id="redoxArcRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
            </defs>

            {/* ROW 1: COMBINATION (A + B -> AB) */}
            <rect x="12" y="10" width="696" height="60" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <rect x="12" y="10" width="4" height="60" rx="1" fill="#1D4ED8" />
            <text x="28" y="34" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              01 · COMBINATION
            </text>
            <text x="28" y="52" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              Usually Exothermic
            </text>
            {/* Visual: A + B -> AB */}
            <circle cx="232" cy="40" r="13" fill="#1D4ED8" />
            <text x="232" y="44" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">A</text>
            <text x="256" y="44" textAnchor="middle" className="fill-stone-500 font-mono text-[12px] font-bold">+</text>
            <circle cx="280" cy="40" r="13" fill="#047857" />
            <text x="280" y="44" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">B</text>
            <line x1="306" y1="40" x2="354" y2="40" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" markerEnd="url(#rxnMapArrow)" />
            <circle cx="382" cy="40" r="13" fill="#1D4ED8" />
            <text x="382" y="44" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">A</text>
            <circle cx="404" cy="40" r="13" fill="#047857" />
            <text x="404" y="44" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">B</text>
            <text x="442" y="35" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
              CaO(s) + H<tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">O(l) → Ca(OH)</tspan><tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">(aq) + Heat</tspan>
            </text>
            <text x="442" y="52" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Two or more reactants fuse into ONE product
            </text>

            {/* ROW 2: DECOMPOSITION (AB -> A + B) */}
            <rect x="12" y="78" width="696" height="60" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <rect x="12" y="78" width="4" height="60" rx="1" fill="#C2410C" />
            <text x="28" y="102" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              02 · DECOMPOSITION
            </text>
            <text x="28" y="120" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              Always Endothermic
            </text>
            {/* Visual: AB -> A + B */}
            <circle cx="242" cy="108" r="13" fill="#C2410C" />
            <text x="242" y="112" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">A</text>
            <circle cx="264" cy="108" r="13" fill="#D97706" />
            <text x="264" y="112" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">B</text>
            <line x1="292" y1="108" x2="354" y2="108" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" markerEnd="url(#rxnMapArrow)" />
            <text x="322" y="99" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
              Δ / hν / Elec.
            </text>
            <circle cx="378" cy="108" r="13" fill="#C2410C" />
            <text x="378" y="112" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">A</text>
            <text x="401" y="112" textAnchor="middle" className="fill-stone-500 font-mono text-[12px] font-bold">+</text>
            <circle cx="424" cy="108" r="13" fill="#D97706" />
            <text x="424" y="112" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">B</text>
            <text x="454" y="103" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
              CaCO<tspan dy="2" fontSize="7">3</tspan><tspan dy="-2">(s) → CaO(s) + CO</tspan><tspan dy="2" fontSize="7">2</tspan><tspan dy="-2">(g)</tspan>
            </text>
            <text x="454" y="120" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Thermal (Δ) · Electrolytic · Photolytic (Sunlight)
            </text>

            {/* ROW 3: DISPLACEMENT (A + BC -> AC + B) */}
            <rect x="12" y="146" width="696" height="60" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <rect x="12" y="146" width="4" height="60" rx="1" fill="#047857" />
            <text x="28" y="170" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              03 · DISPLACEMENT
            </text>
            <text x="28" y="188" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              More Reactive Replaces Less
            </text>
            {/* Visual: A + BC -> AC + B */}
            <circle cx="212" cy="176" r="12" fill="#047857" />
            <text x="212" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">A</text>
            <text x="234" y="180" textAnchor="middle" className="fill-stone-500 font-mono text-[12px] font-bold">+</text>
            <circle cx="256" cy="176" r="12" fill="#C2410C" />
            <text x="256" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">B</text>
            <circle cx="277" cy="176" r="12" fill="#1D4ED8" />
            <text x="277" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">C</text>
            <line x1="302" y1="176" x2="346" y2="176" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" markerEnd="url(#rxnMapArrow)" />
            <circle cx="368" cy="176" r="12" fill="#047857" />
            <text x="368" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">A</text>
            <circle cx="389" cy="176" r="12" fill="#1D4ED8" />
            <text x="389" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">C</text>
            <text x="410" y="180" textAnchor="middle" className="fill-stone-500 font-mono text-[12px] font-bold">+</text>
            <circle cx="430" cy="176" r="12" fill="#C2410C" />
            <text x="430" y="180" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">B</text>
            <text x="454" y="171" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
              Fe(s) + CuSO<tspan dy="2" fontSize="7">4</tspan><tspan dy="-2">(aq) → FeSO</tspan><tspan dy="2" fontSize="7">4</tspan><tspan dy="-2">(aq) + Cu(s)</tspan>
            </text>
            <text x="454" y="188" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Blue fades to pale green; brown Cu on nail
            </text>

            {/* ROW 4: DOUBLE DISPLACEMENT / PRECIPITATION (AB + CD -> AD↓ + CB) */}
            <rect x="12" y="214" width="696" height="60" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <rect x="12" y="214" width="4" height="60" rx="1" fill="#7C3AED" />
            <text x="28" y="238" className="fill-purple-700 dark:fill-purple-400 font-mono text-[10.5px] font-bold">
              04 · DOUBLE DISPLACEMENT
            </text>
            <text x="28" y="256" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              Ion Exchange · Precipitate (↓)
            </text>
            {/* Visual: AB + CD -> AD↓ + CB */}
            <circle cx="204" cy="244" r="11" fill="#1D4ED8" />
            <text x="204" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">A</text>
            <circle cx="223" cy="244" r="11" fill="#64748B" />
            <text x="223" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">B</text>
            <text x="242" y="248" textAnchor="middle" className="fill-stone-500 font-mono text-[11px] font-bold">+</text>
            <circle cx="260" cy="244" r="11" fill="#7C3AED" />
            <text x="260" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">C</text>
            <circle cx="279" cy="244" r="11" fill="#D97706" />
            <text x="279" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">D</text>
            <line x1="300" y1="244" x2="338" y2="244" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" markerEnd="url(#rxnMapArrow)" />
            <circle cx="356" cy="244" r="11" fill="#1D4ED8" />
            <text x="356" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">A</text>
            <circle cx="375" cy="244" r="11" fill="#D97706" />
            <text x="375" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">D</text>
            <text x="392" y="248" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">↓</text>
            <text x="405" y="248" textAnchor="middle" className="fill-stone-500 font-mono text-[11px] font-bold">+</text>
            <circle cx="422" cy="244" r="11" fill="#7C3AED" />
            <text x="422" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">C</text>
            <circle cx="441" cy="244" r="11" fill="#64748B" />
            <text x="441" y="248" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">B</text>
            <text x="462" y="239" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9px] font-semibold">
              Na<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" fontSize="6.5">4</tspan><tspan dy="-2"> + BaCl</tspan><tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2"> → BaSO</tspan><tspan dy="2" fontSize="6.5">4</tspan><tspan dy="-2">↓ + 2NaCl</tspan>
            </text>
            <text x="462" y="256" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              White BaSO<tspan dy="2" fontSize="6.5">4</tspan><tspan dy="-2">↓ (or Yellow PbI</tspan><tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">↓ with KI)</tspan>
            </text>

            {/* ROW 5: REDOX (Simultaneous Oxidation & Reduction) */}
            <rect x="12" y="282" width="696" height="64" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
            <rect x="12" y="282" width="4" height="64" rx="1" fill="#0F766E" />
            <text x="28" y="307" className="fill-teal-700 dark:fill-teal-400 font-mono text-[10.5px] font-bold">
              05 · REDOX REACTION
            </text>
            <text x="28" y="325" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              Oxidation + Reduction Together
            </text>

            {/* Equation with Curved Reduction / Oxidation Arcs */}
            <text x="228" y="319" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              CuO
            </text>
            <text x="258" y="319" textAnchor="middle" className="fill-stone-500 font-mono text-[11px]">+</text>
            <text x="284" y="319" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              H<tspan dy="2" fontSize="7.5">2</tspan>
            </text>
            <line x1="304" y1="315" x2="342" y2="315" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" markerEnd="url(#rxnMapArrow)" />
            <text x="322" y="309" textAnchor="middle" className="fill-stone-500 font-mono text-[8px]">Δ</text>
            <text x="364" y="319" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              Cu
            </text>
            <text x="392" y="319" textAnchor="middle" className="fill-stone-500 font-mono text-[11px]">+</text>
            <text x="424" y="319" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              H<tspan dy="2" fontSize="7.5">2</tspan><tspan dy="-2">O</tspan>
            </text>

            {/* Top Arc: CuO -> Cu (Reduction: Loss of O) */}
            <path d="M 228 304 Q 296 284 360 304" fill="none" stroke="#047857" strokeWidth="1.4" markerEnd="url(#redoxArcRed)" />
            <text x="294" y="294" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
              −O (Reduction)
            </text>

            {/* Bottom Arc: H2 -> H2O (Oxidation: Gain of O) */}
            <path d="M 284 326 Q 354 344 418 326" fill="none" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#redoxArcOx)" />
            <text x="352" y="343" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
              +O (Oxidation)
            </text>

            <text x="462" y="309" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-semibold">
              CuO reduced → Oxidising Agent
            </text>
            <text x="462" y="326" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-semibold">
              H<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2"> oxidised → Reducing Agent</tspan>
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. II — Structural overview of all five CBSE Board reaction classes showing bond formation, bond cleavage, single displacement, mutual ion exchange, and coupled oxygen/electron transfer.
        </figcaption>
      </figure>
    </div>
  );
};

export const Class10Ch2PlatesSVG: React.FC = () => {
  return (
    <div className="my-6 space-y-6">
      {/* =====================================================================
          PLATE I — CHLOR-ALKALI MEMBRANE CELL (NCERT FIG. 2.8)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              CURATORIAL PLATE I · NCERT FIG. 2.8
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Chlor-Alkali Electrolytic Membrane Cell (Electrolysis of Brine)
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309] dark:bg-amber-400 inline-block" />
              Anode (+): <MathTex tex="\text{Cl}_2(g)" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Cathode (−): <MathTex tex="\text{H}_2(g)" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#047857] dark:bg-emerald-400 inline-block" />
              Near Cathode: <MathTex tex="\text{NaOH}(aq)" />
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 740 315"
            className="w-full h-auto"
            role="img"
            aria-label="Chlor-alkali membrane cell diagram showing brine entering the anode compartment, chlorine gas evolving at anode, hydrogen gas evolving at cathode, and sodium hydroxide solution exiting near cathode with industrial uses"
          >
            <defs>
              <linearGradient id="brineAnodeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="alkaliCathodeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#047857" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.07" />
              </linearGradient>
              <marker id="chlorArrowAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#B45309" />
              </marker>
              <marker id="chlorArrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="chlorArrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
            </defs>

            {/* DC Power Supply at Top */}
            <rect x="314" y="14" width="112" height="28" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
            <text x="370" y="32" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
              DC ELECTRICITY
            </text>
            {/* Wires to Anode (+) and Cathode (-) */}
            <path d="M 314 28 L 288 28 L 288 102" fill="none" stroke="#B45309" strokeWidth="2" />
            <path d="M 426 28 L 452 28 L 452 102" fill="none" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="288" cy="60" r="9" fill="#B45309" />
            <text x="288" y="64" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">+</text>
            <circle cx="452" cy="60" r="9" fill="#1D4ED8" />
            <text x="452" y="64" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">−</text>

            {/* Main Electrolyser Cell Body */}
            <rect x="220" y="84" width="300" height="196" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-stone-700 dark:stroke-stone-300" strokeWidth="2" />

            {/* Anode Compartment Fill (Left) */}
            <rect x="222" y="128" width="146" height="150" fill="url(#brineAnodeGrad)" />
            {/* Cathode Compartment Fill (Right) */}
            <rect x="372" y="128" width="146" height="150" fill="url(#alkaliCathodeGrad)" />

            {/* Ion-Exchange Membrane (Center Vertical Divider) */}
            <line x1="370" y1="86" x2="370" y2="278" stroke="#64748B" strokeWidth="3" strokeDasharray="6 4" />
            <rect x="333" y="242" width="74" height="24" rx="3" className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500" strokeWidth="1" />
            <text x="370" y="257" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8px] font-bold">
              MEMBRANE
            </text>

            {/* Na+ ion crossing membrane arrow */}
            <line x1="346" y1="212" x2="394" y2="212" stroke="#047857" strokeWidth="1.5" markerEnd="url(#chlorArrowGreen)" />
            <text x="370" y="205" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
              Na⁺ ions
            </text>

            {/* Anode Plate (+) */}
            <rect x="276" y="102" width="24" height="128" rx="3" fill="#B45309" fillOpacity="0.85" />
            <text x="288" y="170" textAnchor="middle" transform="rotate(-90 288 170)" className="fill-white font-mono text-[9px] font-bold tracking-wider">
              ANODE (+)
            </text>

            {/* Cathode Plate (-) */}
            <rect x="440" y="102" width="24" height="128" rx="3" fill="#1D4ED8" fillOpacity="0.85" />
            <text x="452" y="170" textAnchor="middle" transform="rotate(-90 452 170)" className="fill-white font-mono text-[9px] font-bold tracking-wider">
              CATHODE (−)
            </text>

            {/* Gas Bubbles */}
            <g fill="none" stroke="#B45309" strokeWidth="1.3">
              <circle cx="266" cy="148" r="3" />
              <circle cx="258" cy="134" r="3.5" />
              <circle cx="264" cy="116" r="3" />
            </g>
            <g fill="none" stroke="#1D4ED8" strokeWidth="1.3">
              <circle cx="474" cy="148" r="3" />
              <circle cx="482" cy="134" r="3.5" />
              <circle cx="476" cy="116" r="3" />
            </g>

            {/* INLET: Brine (Left Bottom) */}
            <line x1="158" y1="234" x2="216" y2="234" stroke="#B45309" strokeWidth="2.2" markerEnd="url(#chlorArrowAmber)" />
            <rect x="14" y="204" width="144" height="62" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#D97706]/70" strokeWidth="1.2" />
            <text x="86" y="222" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              BRINE INLET
            </text>
            <text x="86" y="238" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9px]">
              Conc. NaCl(aq)
            </text>
            <text x="86" y="254" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              (Salt + Water)
            </text>

            {/* OUTLET 1: Cl2 Gas (Top Left) */}
            <line x1="220" y1="108" x2="164" y2="108" stroke="#B45309" strokeWidth="2.2" markerEnd="url(#chlorArrowAmber)" />
            <rect x="14" y="66" width="144" height="92" rx="4" fill="rgba(217, 119, 6, 0.08)" stroke="#B45309" strokeWidth="1.3" />
            <text x="86" y="84" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[10px] font-bold">
              Cl₂(g) AT ANODE
            </text>
            <text x="86" y="102" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Water treatment
            </text>
            <text x="86" y="117" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • PVC &amp; Disinfectants
            </text>
            <text x="86" y="132" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Bleaching Powder
            </text>
            <text x="86" y="147" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • CFCs &amp; Pesticides
            </text>

            {/* OUTLET 2: H2 Gas (Top Right) */}
            <line x1="520" y1="108" x2="576" y2="108" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#chlorArrowBlue)" />
            <rect x="582" y="66" width="144" height="92" rx="4" fill="rgba(29, 78, 216, 0.08)" stroke="#1D4ED8" strokeWidth="1.3" />
            <text x="654" y="84" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
              H₂(g) AT CATHODE
            </text>
            <text x="654" y="104" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Rocket &amp; clean fuels
            </text>
            <text x="654" y="121" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Margarine (oils)
            </text>
            <text x="654" y="138" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Ammonia (fertilisers)
            </text>

            {/* OUTLET 3: NaOH(aq) (Bottom Right) */}
            <line x1="520" y1="234" x2="576" y2="234" stroke="#047857" strokeWidth="2.2" markerEnd="url(#chlorArrowGreen)" />
            <rect x="582" y="186" width="144" height="96" rx="4" fill="rgba(4, 120, 87, 0.08)" stroke="#047857" strokeWidth="1.3" />
            <text x="654" y="204" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              NaOH(aq) NEAR CATHODE
            </text>
            <text x="654" y="222" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • De-greasing metals
            </text>
            <text x="654" y="238" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Soaps &amp; detergents
            </text>
            <text x="654" y="254" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Paper making
            </text>
            <text x="654" y="270" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              • Artificial fibres
            </text>

            {/* Bottom Caption inside SVG */}
            <text x="370" y="302" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Membrane prevents Cl₂(g) and NaOH(aq) from mixing and reacting prematurely
            </text>
          </svg>
        </div>

        <div className="mt-3 p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
          <MathTex
            tex="2\text{NaCl}(aq) + 2\text{H}_2\text{O}(l) \xrightarrow{\text{Electricity}} 2\text{NaOH}(aq)\;[\text{near cathode}] + \text{Cl}_2(g)\;[\text{anode}] + \text{H}_2(g)\;[\text{cathode}]"
            block
          />
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. I — Industrial Chlor-Alkali membrane electrolyser showing the simultaneous formation of chlorine at the anode, hydrogen at the cathode, and caustic soda near the cathode.
        </figcaption>
      </figure>

      {/* =====================================================================
          PLATE II — EVERYDAY pH SPECTRUM (0 TO 14)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CURATORIAL PLATE II · NCERT FIG. 2.6 &amp; 2.7
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Universal Indicator pH Spectrum (0 – 14) &amp; CBSE Everyday Benchmarks
            </h4>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Higher <MathTex tex="[\text{H}_3\text{O}^+]" /> → Lower pH
          </span>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 740 272"
            className="w-full h-auto"
            role="img"
            aria-label="Universal indicator pH spectrum from 0 to 14 marking gastric juice 1.2, lemon juice 2.2, tooth decay threshold 5.5, acid rain below 5.6, pure water and blood 7.0 to 7.4, milk of magnesia 10, and sodium hydroxide 14"
          >
            <defs>
              <linearGradient id="editorialPhGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="16%" stopColor="#EA580C" />
                <stop offset="32%" stopColor="#F59E0B" />
                <stop offset="44%" stopColor="#84CC16" />
                <stop offset="50%" stopColor="#16A34A" />
                <stop offset="64%" stopColor="#0D9488" />
                <stop offset="78%" stopColor="#2563EB" />
                <stop offset="92%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#6D28D9" />
              </linearGradient>
              <marker id="phLeftArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#DC2626" />
              </marker>
              <marker id="phRightArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#4F46E5" />
              </marker>
            </defs>

            {/* Scale bounds: x = 40 (pH 0) to x = 700 (pH 14) => 47.14 px per unit */}
            {/* Top Direction Banner */}
            <line x1="340" y1="22" x2="54" y2="22" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#phLeftArr)" />
            <text x="196" y="16" textAnchor="middle" className="fill-[#DC2626] dark:fill-red-400 font-mono text-[9px] font-bold">
              INCREASING ACIDITY (HIGHER H⁺ CONC.)
            </text>

            <text x="370" y="25" textAnchor="middle" className="fill-[#16A34A] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              NEUTRAL
            </text>

            <line x1="400" y1="22" x2="686" y2="22" stroke="#4F46E5" strokeWidth="1.5" markerEnd="url(#phRightArr)" />
            <text x="544" y="16" textAnchor="middle" className="fill-[#4F46E5] dark:fill-indigo-400 font-mono text-[9px] font-bold">
              INCREASING BASICITY (HIGHER OH⁻ CONC.)
            </text>

            {/* TOP CALLOUTS: Gastric (1.2), Tooth Decay (5.5), Pure Water/Blood (7.0-7.4), NaOH (14) */}
            {/* 1. Gastric Juice: pH 1.2 -> x = 40 + 1.2*47.14 = 96.6 */}
            <line x1="97" y1="126" x2="97" y2="76" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="97" cy="126" r="3.5" fill="#DC2626" />
            <rect x="26" y="42" width="132" height="34" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#DC2626]/70" strokeWidth="1.1" />
            <text x="92" y="56" textAnchor="middle" className="fill-[#DC2626] dark:fill-red-400 font-mono text-[9px] font-bold">
              Gastric Juice (1.2)
            </text>
            <text x="92" y="69" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Dilute HCl in stomach
            </text>

            {/* 2. Tooth Decay Threshold: pH 5.5 -> x = 40 + 5.5*47.14 = 299.3 */}
            <line x1="299" y1="126" x2="275" y2="76" stroke="#D97706" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="299" cy="126" r="3.5" fill="#D97706" />
            <rect x="192" y="42" width="142" height="34" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#D97706]/70" strokeWidth="1.1" />
            <text x="263" y="56" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[9px] font-bold">
              Tooth Decay (&lt; 5.5)
            </text>
            <text x="263" y="69" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Enamel starts corroding
            </text>

            {/* 3. Pure Water / Blood: pH 7.0–7.4 -> x = 370..389 */}
            <line x1="378" y1="126" x2="416" y2="76" stroke="#16A34A" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="378" cy="126" r="3.5" fill="#16A34A" />
            <rect x="352" y="42" width="166" height="34" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#16A34A]/70" strokeWidth="1.1" />
            <text x="435" y="56" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
              Pure Water / Blood (7.0–7.4)
            </text>
            <text x="435" y="69" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Human body range: 7.0–7.8
            </text>

            {/* 4. Sodium Hydroxide: pH 14 -> x = 700 */}
            <line x1="700" y1="126" x2="660" y2="76" stroke="#6D28D9" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="700" cy="126" r="3.5" fill="#6D28D9" />
            <rect x="572" y="42" width="148" height="34" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#6D28D9]/70" strokeWidth="1.1" />
            <text x="646" y="56" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-400 font-mono text-[9px] font-bold">
              NaOH Solution (~14.0)
            </text>
            <text x="646" y="69" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Strong alkali (max OH⁻)
            </text>

            {/* Main Gradient Bar */}
            <rect x="40" y="126" width="660" height="28" rx="6" fill="url(#editorialPhGrad)" />

            {/* Integer Ticks 0..14 */}
            {Array.from({ length: 15 }, (_, pH) => {
              const x = 40 + pH * (660 / 14);
              return (
                <g key={pH}>
                  <line
                    x1={x}
                    y1="126"
                    x2={x}
                    y2="154"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth={pH === 7 ? '2' : '1'}
                  />
                  <text
                    x={x}
                    y="170"
                    textAnchor="middle"
                    className={`font-mono text-[9.5px] ${
                      pH === 7
                        ? 'fill-[#047857] dark:fill-emerald-400 font-bold'
                        : 'fill-stone-600 dark:fill-stone-300 font-semibold'
                    }`}
                  >
                    {pH}
                  </text>
                </g>
              );
            })}

            {/* BOTTOM CALLOUTS: Lemon Juice (2.2), Acid Rain (<5.6), Milk of Magnesia (10.0) */}
            {/* 5. Lemon Juice: pH 2.2 -> x = 40 + 2.2*47.14 = 143.7 */}
            <line x1="144" y1="154" x2="144" y2="210" stroke="#EA580C" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="144" cy="154" r="3.5" fill="#EA580C" />
            <rect x="64" y="210" width="156" height="38" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#EA580C]/70" strokeWidth="1.1" />
            <text x="142" y="226" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9px] font-bold">
              Lemon Juice (2.2)
            </text>
            <text x="142" y="240" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Citric acid (weak organic acid)
            </text>

            {/* 6. Acid Rain: pH < 5.6 -> x = 40 + 5.6*47.14 = 304 */}
            <line x1="304" y1="154" x2="340" y2="210" stroke="#84CC16" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="304" cy="154" r="3.5" fill="#65A30D" />
            <rect x="266" y="210" width="166" height="38" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#65A30D]/70" strokeWidth="1.1" />
            <text x="349" y="226" textAnchor="middle" className="fill-[#4D7C0F] dark:fill-lime-400 font-mono text-[9px] font-bold">
              Acid Rain (pH &lt; 5.6)
            </text>
            <text x="349" y="240" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Threatens aquatic river life
            </text>

            {/* 7. Milk of Magnesia: pH 10.0 -> x = 40 + 10*47.14 = 511.4 */}
            <line x1="511" y1="154" x2="544" y2="210" stroke="#2563EB" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="511" cy="154" r="3.5" fill="#2563EB" />
            <rect x="464" y="210" width="194" height="38" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#2563EB]/70" strokeWidth="1.1" />
            <text x="561" y="226" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              Milk of Magnesia (pH 10.0)
            </text>
            <text x="561" y="240" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
              Mild antacid: Mg(OH)₂
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. II — Universal indicator pH scale (0–14) highlighting exact NCERT physiological and environmental thresholds tested in CBSE Board Case-Based Questions.
        </figcaption>
      </figure>
    </div>
  );
};

export const Class10Ch3PlatesSVG: React.FC = () => {
  return (
    <div className="my-6 space-y-6">
      {/* =====================================================================
          PLATE I — ELECTROLYTIC REFINING OF COPPER (NCERT FIG. 3.12)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              CURATORIAL PLATE I · NCERT FIG. 3.12
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Electrolytic Refining of Impure Copper (Acidified <MathTex tex="\text{CuSO}_4" /> Bath)
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9A3412] inline-block" />
              Anode (+): Impure Cu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] inline-block" />
              Cathode (−): Pure Cu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Electrolyte: Acidified <MathTex tex="\text{CuSO}_4" />
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 740 315"
            className="w-full h-auto"
            role="img"
            aria-label="Electrolytic refining of copper tank showing thick impure copper anode, thin pure copper cathode, acidified copper sulphate electrolyte, Cu2+ ion migration arrows toward cathode, and precious metal anode mud beneath the anode"
          >
            <defs>
              <linearGradient id="cuBathGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.12" />
              </linearGradient>
              <marker id="cuIonArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="cuElectronArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* DC Battery & External Circuit */}
            <rect x="308" y="14" width="124" height="28" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.5" />
            <text x="370" y="32" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
              DC BATTERY &amp; KEY
            </text>

            {/* Connecting Wires */}
            <path d="M 308 28 L 246 28 L 246 92" fill="none" stroke="#9A3412" strokeWidth="2.2" />
            <path d="M 432 28 L 496 28 L 496 92" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />

            {/* Electron flow indicator along top wire */}
            <line x1="262" y1="20" x2="300" y2="20" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#cuElectronArr)" />
            <text x="281" y="13" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
              e⁻ flow
            </text>

            {/* Polarity Badges */}
            <circle cx="246" cy="60" r="10" fill="#9A3412" />
            <text x="246" y="64" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">+</text>
            <circle cx="496" cy="60" r="10" fill="#1D4ED8" />
            <text x="496" y="64" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">−</text>

            {/* Glass Electrolytic Tank */}
            <rect x="160" y="114" width="420" height="148" fill="url(#cuBathGrad)" />
            <polyline points="160,86 160,262 580,262 580,86" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.2" />
            <line x1="160" y1="114" x2="580" y2="114" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="5 3" />

            {/* Thick Impure Copper Anode (+) */}
            <rect x="220" y="92" width="52" height="122" rx="3" fill="#9A3412" stroke="#7C2D12" strokeWidth="1.5" />
            {/* Eroded notches on impure anode */}
            <circle cx="234" cy="144" r="3" fill="#FDE68A" fillOpacity="0.65" />
            <circle cx="256" cy="176" r="2.8" fill="#E5E7EB" fillOpacity="0.65" />
            <circle cx="242" cy="196" r="2.5" fill="#FDE68A" fillOpacity="0.65" />
            <text x="246" y="148" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
              IMPURE
            </text>
            <text x="246" y="162" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
              Cu (+)
            </text>
            <text x="246" y="176" textAnchor="middle" className="fill-amber-100 font-mono text-[7.5px]">
              (Dissolves)
            </text>

            {/* Thin Pure Copper Cathode (-) + Deposited Pure Copper Layer */}
            <rect x="488" y="92" width="16" height="122" rx="2" fill="#EA580C" stroke="#9A3412" strokeWidth="1.4" />
            {/* Newly plated pure copper halo */}
            <rect x="482" y="116" width="28" height="98" rx="3" fill="#F97316" fillOpacity="0.32" stroke="#EA580C" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="496" y="84" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
              Gets Thicker
            </text>

            {/* Cu2+ Migration Arrows from Anode to Cathode */}
            <line x1="286" y1="142" x2="466" y2="142" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#cuIonArr)" />
            <rect x="330" y="128" width="90" height="20" rx="10" className="fill-white dark:fill-[#1B1D22] stroke-[#1D4ED8]" strokeWidth="1.1" />
            <text x="375" y="141" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              Cu²⁺ ions
            </text>

            <line x1="286" y1="176" x2="466" y2="176" stroke="#1D4ED8" strokeWidth="1.7" strokeDasharray="5 3" markerEnd="url(#cuIonArr)" />
            <text x="375" y="194" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              Acidified CuSO₄(aq) Electrolyte
            </text>

            {/* Anode Mud Directly Beneath Anode */}
            <ellipse cx="246" cy="252" rx="44" ry="8" className="fill-stone-700/85 dark:fill-stone-400/80" />
            <circle cx="234" cy="251" r="2.2" fill="#FBBF24" />
            <circle cx="252" cy="253" r="2" fill="#E5E7EB" />
            <circle cx="264" cy="251" r="2.2" fill="#FBBF24" />

            {/* Left Callout Placard — Anode */}
            <rect x="12" y="102" width="136" height="66" rx="4" fill="rgba(154, 52, 18, 0.08)" stroke="#9A3412" strokeWidth="1.2" />
            <text x="80" y="120" textAnchor="middle" className="fill-[#9A3412] dark:fill-amber-400 font-mono text-[9px] font-bold">
              ANODE (+) · OXIDATION
            </text>
            <text x="80" y="136" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              Thick impure Cu strip
            </text>
            <text x="80" y="152" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              Cu → Cu²⁺ + 2e⁻
            </text>

            {/* Left Bottom Callout — Anode Mud */}
            <line x1="148" y1="234" x2="202" y2="249" stroke="#57534E" strokeWidth="1.2" strokeDasharray="3 2" />
            <rect x="12" y="198" width="136" height="64" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.2" />
            <text x="80" y="216" textAnchor="middle" className="fill-stone-800 dark:fill-stone-100 font-mono text-[9px] font-bold">
              ANODE MUD
            </text>
            <text x="80" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              Insoluble impurities
            </text>
            <text x="80" y="246" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              (Au, Ag, Pt) settle below
            </text>

            {/* Right Callout Placard — Cathode */}
            <rect x="592" y="102" width="136" height="66" rx="4" fill="rgba(4, 120, 87, 0.08)" stroke="#047857" strokeWidth="1.2" />
            <text x="660" y="120" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px] font-bold">
              CATHODE (−) · REDUCTION
            </text>
            <text x="660" y="136" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.5px]">
              Thin pure Cu strip
            </text>
            <text x="660" y="152" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              Cu²⁺ + 2e⁻ → Cu(s)
            </text>

            {/* Right Bottom Callout — Soluble Impurities */}
            <rect x="592" y="198" width="136" height="64" rx="4" fill="rgba(29, 78, 216, 0.07)" stroke="#1D4ED8" strokeWidth="1.2" />
            <text x="660" y="216" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-bold">
              SOLUBLE IMPURITIES
            </text>
            <text x="660" y="232" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              More reactive ions (Fe, Zn)
            </text>
            <text x="660" y="246" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              stay dissolved in bath
            </text>

            {/* Bottom Caption inside SVG */}
            <text x="370" y="294" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Pure Cu²⁺ ions from electrolyte deposit on cathode while an equal mass dissolves from impure anode
            </text>
          </svg>
        </div>

        <div className="mt-3 p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
          <MathTex
            tex="\text{Anode (+): }\text{Cu}(s) \longrightarrow \text{Cu}^{2+}(aq) + 2e^- \qquad | \qquad \text{Cathode (−): }\text{Cu}^{2+}(aq) + 2e^- \longrightarrow \text{Cu}(s)\;[\text{99.9\% pure}]"
            block
          />
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. I — Electrolytic refining apparatus for copper (and similarly Zn, Sn, Ni, Ag, Au) separating soluble impurities into the bath and precious insoluble impurities into anode mud.
        </figcaption>
      </figure>

      {/* =====================================================================
          PLATE II — CONDITIONS FOR RUSTING OF IRON (NCERT ACTIVITY 3.14)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
              CURATORIAL PLATE II · NCERT ACTIVITY 3.14
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Controlled 3-Tube Proof: Both Air (<MathTex tex="\text{O}_2" />) &amp; Moisture (<MathTex tex="\text{H}_2\text{O}" />) Cause Rusting
            </h4>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Rust: <MathTex tex="\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}" />
          </span>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
          <svg
            viewBox="0 0 740 278"
            className="w-full h-auto"
            role="img"
            aria-label="Three test tubes proving conditions for rusting of iron: Tube A with air and water shows rusted iron nail, Tube B with boiled distilled water and oil layer shows no rust, Tube C with dry air and anhydrous calcium chloride shows no rust"
          >
            {/* ================= TUBE A: AIR + WATER -> RUSTS ================= */}
            <g>
              <rect x="20" y="14" width="218" height="250" rx="6" fill="rgba(194, 65, 12, 0.06)" stroke="#C2410C" strokeWidth="1.2" />
              <text x="129" y="34" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                TUBE A · AIR + WATER
              </text>

              {/* Cork */}
              <rect x="103" y="48" width="52" height="14" rx="2" fill="#A16207" fillOpacity="0.72" />
              {/* Tube outline */}
              <path
                d="M 105 62 L 105 170 Q 105 190 129 190 Q 153 190 153 170 L 153 62"
                fill="none"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="2"
              />
              {/* Tap Water fill */}
              <path
                d="M 107 122 L 151 122 L 151 170 Q 151 188 129 188 Q 107 188 107 170 Z"
                fill="rgba(14, 165, 233, 0.22)"
              />
              {/* Air label inside tube */}
              <text x="129" y="96" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-semibold">
                Air (O₂)
              </text>
              {/* Rusted Iron Nail */}
              <line x1="120" y1="108" x2="138" y2="176" stroke="#9A3412" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx="122" cy="134" r="3" fill="#C2410C" />
              <circle cx="132" cy="154" r="3.5" fill="#B45309" />
              <circle cx="129" cy="166" r="2.8" fill="#C2410C" />

              {/* Result Badge */}
              <rect x="44" y="204" width="170" height="48" rx="4" fill="rgba(194, 65, 12, 0.14)" stroke="#C2410C" strokeWidth="1.2" />
              <text x="129" y="222" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                NAIL RUSTS (FLAKY BROWN)
              </text>
              <text x="129" y="238" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8px]">
                Both O₂ &amp; H₂O present
              </text>
            </g>

            {/* ================= TUBE B: BOILED WATER + OIL LAYER -> NO RUST ================= */}
            <g>
              <rect x="261" y="14" width="218" height="250" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
              <text x="370" y="34" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                TUBE B · NO DISSOLVED AIR
              </text>

              {/* Cork */}
              <rect x="344" y="48" width="52" height="14" rx="2" fill="#A16207" fillOpacity="0.72" />
              {/* Tube outline */}
              <path
                d="M 346 62 L 346 170 Q 346 190 370 190 Q 394 190 394 170 L 394 62"
                fill="none"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="2"
              />
              {/* Oil Layer */}
              <rect x="348" y="106" width="44" height="14" fill="#F59E0B" fillOpacity="0.75" />
              <text x="434" y="116" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8px] font-bold">
                Oil Layer
              </text>
              <line x1="394" y1="113" x2="408" y2="113" stroke="#B45309" strokeWidth="1" />
              {/* Boiled Distilled Water */}
              <path
                d="M 348 120 L 392 120 L 392 170 Q 392 188 370 188 Q 348 188 348 170 Z"
                fill="rgba(29, 78, 216, 0.14)"
              />
              {/* Clean Shiny Nail */}
              <line x1="362" y1="130" x2="378" y2="178" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />

              {/* Result Badge */}
              <rect x="285" y="204" width="170" height="48" rx="4" fill="rgba(4, 120, 87, 0.10)" stroke="#047857" strokeWidth="1.2" />
              <text x="370" y="222" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
                NO RUST (SHINY NAIL)
              </text>
              <text x="370" y="238" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                Oil blocks air from boiled H₂O
              </text>
            </g>

            {/* ================= TUBE C: DRY AIR + ANHYDROUS CaCl2 -> NO RUST ================= */}
            <g>
              <rect x="502" y="14" width="218" height="250" rx="6" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.2" />
              <text x="611" y="34" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                TUBE C · DRY AIR ONLY
              </text>

              {/* Cork */}
              <rect x="585" y="48" width="52" height="14" rx="2" fill="#A16207" fillOpacity="0.72" />
              {/* Tube outline */}
              <path
                d="M 587 62 L 587 170 Q 587 190 611 190 Q 635 190 635 170 L 635 62"
                fill="none"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="2"
              />
              <text x="611" y="92" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Dry Air
              </text>
              {/* Clean Shiny Nail */}
              <line x1="603" y1="106" x2="619" y2="154" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
              {/* Anhydrous CaCl2 Drying Granules */}
              {[596, 606, 616, 626, 601, 611, 621].map((cx, i) => (
                <circle key={i} cx={cx} cy={i < 4 ? 176 : 168} r="4" className="fill-stone-300 dark:fill-stone-500 stroke-stone-500" strokeWidth="0.8" />
              ))}
              <text x="674" y="174" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px] font-semibold">
                CaCl₂
              </text>

              {/* Result Badge */}
              <rect x="526" y="204" width="170" height="48" rx="4" fill="rgba(4, 120, 87, 0.10)" stroke="#047857" strokeWidth="1.2" />
              <text x="611" y="222" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
                NO RUST (SHINY NAIL)
              </text>
              <text x="611" y="238" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                Anhydrous CaCl₂ absorbs moisture
              </text>
            </g>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. II — NCERT Activity 3.14 controlled experiment proving iron rusts ONLY when simultaneously exposed to oxygen (air) and moisture (water).
        </figcaption>
      </figure>
    </div>
  );
};

/* ============================================================================
   CLASS X · CHAPTER 4: CARBON AND ITS COMPOUNDS
   Plate I: Allotropes of Carbon Trio (Diamond, Graphite, C₆₀ Fullerene)
   Plate II: Structural Isomers (n-Butane vs Isobutane) & Ring Hydrocarbons
   ============================================================================ */
export const Class10Ch4PlatesSVG: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* PLATE I — ALLOTROPES OF CARBON TRIO */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              CURATORIAL PLATE I · NCERT FIG. 4.1
            </span>
            <h4 className="text-base sm:text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] mt-0.5">
              Allotropes of Carbon: Diamond, Graphite &amp; C₆₀ Buckminsterfullerene
            </h4>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Same Element (C) · Distinct Bonding Geometries
          </span>
        </div>

        <div className="mt-4 w-full max-w-full">
          <svg
            viewBox="0 0 740 278"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Three-panel scientific plate comparing Diamond 3D tetrahedral network, Graphite layered hexagonal sheets with weak interlayer forces and free electrons, and C60 Buckminsterfullerene geodesic soccer-ball cage"
          >
            {/* === PANEL 1: DIAMOND === */}
            <rect
              x="12"
              y="12"
              width="230"
              height="254"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="127" y="34" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10.5px] font-bold">
              01 · DIAMOND
            </text>
            <text x="127" y="48" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              3D Rigid Tetrahedral Network
            </text>

            {/* Diamond 3D Tetrahedral Lattice */}
            <g className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2">
              {/* Primary tetrahedron from central C (127, 118) */}
              <line x1="127" y1="118" x2="127" y2="76" />
              <line x1="127" y1="118" x2="86" y2="144" />
              <line x1="127" y1="118" x2="168" y2="144" />
              <line x1="127" y1="118" x2="127" y2="162" />
              {/* Secondary network bonds */}
              <line x1="127" y1="76" x2="94" y2="62" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="127" y1="76" x2="160" y2="62" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="86" y1="144" x2="58" y2="128" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="86" y1="144" x2="72" y2="176" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="168" y1="144" x2="196" y2="128" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="168" y1="144" x2="182" y2="176" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="127" y1="162" x2="104" y2="184" strokeOpacity="0.65" strokeWidth="1.6" />
              <line x1="127" y1="162" x2="150" y2="184" strokeOpacity="0.65" strokeWidth="1.6" />
            </g>
            {/* Carbon spheres */}
            {[
              [94, 62, 5],
              [160, 62, 5],
              [58, 128, 5],
              [72, 176, 5],
              [196, 128, 5],
              [182, 176, 5],
              [104, 184, 5],
              [150, 184, 5],
            ].map(([cx, cy, r], i) => (
              <circle key={`d-outer-${i}`} cx={cx} cy={cy} r={r} className="fill-stone-500 dark:fill-stone-400" />
            ))}
            {[
              [127, 76],
              [86, 144],
              [168, 144],
              [127, 162],
            ].map(([cx, cy], i) => (
              <circle key={`d-mid-${i}`} cx={cx} cy={cy} r="7" className="fill-stone-700 dark:fill-stone-200" />
            ))}
            <circle cx="127" cy="118" r="9.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            <text x="127" y="121.5" textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[8.5px] font-bold">
              C
            </text>
            <text x="151" y="101" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
              109.5°
            </text>

            {/* Diamond Summary Box */}
            <rect x="24" y="204" width="206" height="50" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="127" y="220" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[8.5px] font-bold">
              Each C bonded to 4 C atoms
            </text>
            <text x="127" y="234" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              Hardest natural substance
            </text>
            <text x="127" y="246" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
              No free e⁻ → Electrical Insulator
            </text>

            {/* === PANEL 2: GRAPHITE === */}
            <rect
              x="255"
              y="12"
              width="230"
              height="254"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="370" y="34" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-bold">
              02 · GRAPHITE
            </text>
            <text x="370" y="48" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              2D Hexagonal Layered Sheets
            </text>

            {/* Top hexagonal sheet */}
            <g fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2">
              <polygon points="295,84 320,72 345,84 345,102 320,114 295,102" />
              <polygon points="345,84 370,72 395,84 395,102 370,114 345,102" />
              <polygon points="395,84 420,72 445,84 445,102 420,114 395,102" />
            </g>
            {/* Weak interlayer dashed forces */}
            {[295, 345, 395, 445].map((x) => (
              <line
                key={`g-vdw-${x}`}
                x1={x}
                y1="104"
                x2={x}
                y2="146"
                stroke="#C2410C"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
            ))}
            {/* Bottom hexagonal sheet */}
            <g fill="none" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="2">
              <polygon points="295,148 320,136 345,148 345,166 320,178 295,166" />
              <polygon points="345,148 370,136 395,148 395,166 370,178 345,166" />
              <polygon points="395,148 420,136 445,148 445,166 420,178 395,166" />
            </g>
            {/* Vertex dots + free delocalised electrons */}
            {[
              [295, 84],
              [345, 84],
              [395, 84],
              [445, 84],
              [320, 114],
              [370, 114],
              [420, 114],
              [295, 148],
              [345, 148],
              [395, 148],
              [445, 148],
              [320, 178],
              [370, 178],
              [420, 178],
            ].map(([cx, cy], i) => (
              <circle key={`g-c-${i}`} cx={cx} cy={cy} r="3.4" className="fill-stone-800 dark:fill-stone-200" />
            ))}
            {/* Delocalised e- badges */}
            <circle cx="320" cy="93" r="6" fill="rgba(29, 78, 216, 0.16)" stroke="#1D4ED8" strokeWidth="1" />
            <text x="320" y="96" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7px] font-bold">
              e⁻
            </text>
            <circle cx="420" cy="157" r="6" fill="rgba(29, 78, 216, 0.16)" stroke="#1D4ED8" strokeWidth="1" />
            <text x="420" y="160" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7px] font-bold">
              e⁻
            </text>

            <text x="370" y="130" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.8px] font-bold">
              Weak interlayer forces (layers slide)
            </text>

            {/* Graphite Summary Box */}
            <rect x="267" y="204" width="206" height="50" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="370" y="220" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[8.5px] font-bold">
              Each C bonded to 3 C + 1 double bond
            </text>
            <text x="370" y="234" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              Smooth &amp; slippery dry lubricant
            </text>
            <text x="370" y="246" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
              Free delocalised e⁻ → Good Conductor
            </text>

            {/* === PANEL 3: C60 BUCKMINSTERFULLERENE === */}
            <rect
              x="498"
              y="12"
              width="230"
              height="254"
              rx="6"
              className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="613" y="34" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-bold">
              03 · C₆₀ FULLERENE
            </text>
            <text x="613" y="48" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Geodesic Soccer-Ball Cage
            </text>

            {/* Geodesic Sphere Outline */}
            <circle
              cx="613"
              cy="126"
              r="58"
              fill="rgba(194, 65, 12, 0.06)"
              className="stroke-stone-400 dark:stroke-stone-500"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            {/* Central Pentagon (bold) */}
            <polygon
              points="613,104 634,119 626,143 600,143 592,119"
              fill="rgba(194, 65, 12, 0.16)"
              stroke="#C2410C"
              strokeWidth="2"
            />
            {/* Surrounding Hexagonal Cage Struts */}
            <g className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" fill="none">
              {/* Top hex struts */}
              <polyline points="613,104 613,82 590,72 572,88 574,112 592,119" />
              <polyline points="613,82 636,72 654,88 652,112 634,119" />
              {/* Lower right & left hex struts */}
              <polyline points="652,112 666,134 654,158 634,164 626,143" />
              <polyline points="574,112 560,134 572,158 592,164 600,143" />
              {/* Bottom pentagon/hex link */}
              <polyline points="592,164 613,178 634,164" />
            </g>
            {/* Geodesic C vertices */}
            {[
              [613, 104],
              [634, 119],
              [626, 143],
              [600, 143],
              [592, 119],
              [613, 82],
              [590, 72],
              [636, 72],
              [572, 88],
              [654, 88],
              [574, 112],
              [652, 112],
              [560, 134],
              [666, 134],
              [572, 158],
              [654, 158],
              [592, 164],
              [634, 164],
              [613, 178],
            ].map(([cx, cy], i) => (
              <circle
                key={`f-c-${i}`}
                cx={cx}
                cy={cy}
                r={i < 5 ? 3.5 : 2.8}
                className={i < 5 ? 'fill-[#C2410C] dark:fill-amber-400' : 'fill-stone-700 dark:fill-stone-200'}
              />
            ))}

            {/* Fullerene Summary Box */}
            <rect x="510" y="204" width="206" height="50" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="613" y="220" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[8.5px] font-bold">
              60 Carbon atoms in hollow sphere
            </text>
            <text x="613" y="234" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              12 pentagons + 20 hexagons
            </text>
            <text x="613" y="246" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
              Named after architect B. Fuller
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. I — Structural comparison of carbon’s three NCERT allotropes: rigid 3D diamond, layered conducting graphite, and geodesic C₆₀ fullerene.
        </figcaption>
      </figure>

      {/* PLATE II — STRUCTURAL ISOMERS & RING HYDROCARBONS */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CURATORIAL PLATE II · CHAINS, BRANCHES &amp; RINGS
            </span>
            <h4 className="text-base sm:text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] mt-0.5">
              Structural Isomers of Butane (C₄H₁₀) &amp; Cyclic Hydrocarbons (C₆H₁₂ vs. C₆H₆)
            </h4>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Every C Satisfies Tetravalency (4 Bonds)
          </span>
        </div>

        <div className="mt-4 w-full max-w-full">
          <svg
            viewBox="0 0 740 310"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Structural formulas comparing n-butane and isobutane structural isomers of C4H10 alongside saturated cyclohexane C6H12 and aromatic benzene C6H6 with alternating double bonds"
          >
            {/* === TOP LEFT: n-BUTANE (C4H10) === */}
            <rect x="12" y="12" width="350" height="134" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="187" y="31" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              (a) n-BUTANE · STRAIGHT CHAIN (C₄H₁₀)
            </text>
            {/* C-C backbone */}
            <line x1="92" y1="84" x2="282" y2="84" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.2" />
            {/* Terminal H bonds */}
            <line x1="62" y1="84" x2="82" y2="84" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
            <line x1="292" y1="84" x2="312" y2="84" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
            <text x="54" y="88" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">H</text>
            <text x="320" y="88" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">H</text>
            {[92, 155, 218, 282].map((cx, i) => (
              <g key={`nb-${i}`}>
                <line x1={cx} y1="60" x2={cx} y2="74" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                <line x1={cx} y1="94" x2={cx} y2="108" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.5" />
                <text x={cx} y="54" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">H</text>
                <text x={cx} y="120" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9.5px]">H</text>
                <circle cx={cx} cy="84" r="10.5" className="fill-[#1D4ED8]/15 dark:fill-[#60A5FA]/20 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" />
                <text x={cx} y="87.5" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">C</text>
              </g>
            ))}
            <text x="187" y="138" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              CH₃—CH₂—CH₂—CH₃ · Unbranched skeleton
            </text>

            {/* === TOP RIGHT: ISOBUTANE (C4H10) === */}
            <rect x="378" y="12" width="350" height="134" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="553" y="31" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              (b) ISOBUTANE · 2-METHYLPROPANE (C₄H₁₀)
            </text>
            {/* Main 3-C chain */}
            <line x1="478" y1="74" x2="628" y2="74" className="stroke-stone-800 dark:stroke-stone-200" strokeWidth="2.2" />
            {/* Branch down from central C (553, 74) to (553, 114) */}
            <line x1="553" y1="84" x2="553" y2="104" stroke="#C2410C" strokeWidth="2.2" />
            {/* H bonds on left & right terminal C */}
            <line x1="450" y1="74" x2="467" y2="74" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
            <line x1="639" y1="74" x2="656" y2="74" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
            <text x="442" y="78" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
            <text x="664" y="78" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
            {[478, 553, 628].map((cx, i) => (
              <g key={`ib-${i}`}>
                <line x1={cx} y1="52" x2={cx} y2="63" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
                <text x={cx} y="47" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
                {i !== 1 && (
                  <>
                    <line x1={cx} y1="85" x2={cx} y2="96" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
                    <text x={cx} y="106" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
                  </>
                )}
                <circle cx={cx} cy="74" r="10" className="fill-[#1D4ED8]/15 dark:fill-[#60A5FA]/20 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" />
                <text x={cx} y="77.5" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">C</text>
              </g>
            ))}
            {/* Branched CH3 carbon */}
            <circle cx="553" cy="114" r="10" fill="rgba(194, 65, 12, 0.16)" stroke="#C2410C" strokeWidth="1.5" />
            <text x="553" y="117.5" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">C</text>
            <line x1="527" y1="114" x2="542" y2="114" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
            <line x1="564" y1="114" x2="579" y2="114" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
            <text x="520" y="118" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
            <text x="586" y="118" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[9px]">H</text>
            <text x="553" y="138" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              Same formula C₄H₁₀ · Branched Structural Isomer
            </text>

            {/* === BOTTOM LEFT: CYCLOHEXANE (C6H12) === */}
            <rect x="12" y="158" width="350" height="140" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="187" y="177" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
              (c) CYCLOHEXANE · SATURATED RING (C₆H₁₂)
            </text>
            {/* Hexagon ring */}
            <polygon
              points="187,198 225,214 225,248 187,264 149,248 149,214"
              fill="rgba(4, 120, 87, 0.06)"
              className="stroke-[#047857] dark:stroke-emerald-400"
              strokeWidth="2.2"
            />
            {[
              { cx: 187, cy: 198, lx: 187, ly: 189, lbl: 'CH₂' },
              { cx: 225, cy: 214, lx: 254, ly: 214, lbl: 'CH₂' },
              { cx: 225, cy: 248, lx: 254, ly: 252, lbl: 'CH₂' },
              { cx: 187, cy: 264, lx: 187, ly: 280, lbl: 'CH₂' },
              { cx: 149, cy: 248, lx: 120, ly: 252, lbl: 'CH₂' },
              { cx: 149, cy: 214, lx: 120, ly: 214, lbl: 'CH₂' },
            ].map((v, i) => (
              <g key={`cy-${i}`}>
                <circle cx={v.cx} cy={v.cy} r="6.5" className="fill-[#047857] dark:fill-emerald-400" />
                <text x={v.cx} y={v.cy + 2.8} textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[7.5px] font-bold">
                  C
                </text>
                <text x={v.lx} y={v.ly} textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
                  {v.lbl}
                </text>
              </g>
            ))}
            <text x="187" y="292" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              All C—C single bonds · 18 covalent bonds total
            </text>

            {/* === BOTTOM RIGHT: BENZENE (C6H6) === */}
            <rect x="378" y="158" width="350" height="140" rx="6" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="553" y="177" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              (d) BENZENE · UNSATURATED AROMATIC RING (C₆H₆)
            </text>
            {/* Outer single hexagon */}
            <polygon
              points="553,198 591,214 591,248 553,264 515,248 515,214"
              fill="rgba(194, 65, 12, 0.06)"
              className="stroke-stone-800 dark:stroke-stone-200"
              strokeWidth="2"
            />
            {/* Three alternating double bonds (inner parallel bars in terracotta) */}
            <line x1="556" y1="205" x2="585" y2="217" stroke="#C2410C" strokeWidth="2.2" />
            <line x1="585" y1="244" x2="556" y2="257" stroke="#C2410C" strokeWidth="2.2" />
            <line x1="521" y1="244" x2="521" y2="218" stroke="#C2410C" strokeWidth="2.2" />
            {/* C vertices & single outward H atoms */}
            {[
              { cx: 553, cy: 198, hx: 553, hy: 185 },
              { cx: 591, cy: 214, hx: 612, hy: 207 },
              { cx: 591, cy: 248, hx: 612, hy: 255 },
              { cx: 553, cy: 264, hx: 553, hy: 278 },
              { cx: 515, cy: 248, hx: 494, hy: 255 },
              { cx: 515, cy: 214, hx: 494, hy: 207 },
            ].map((v, i) => (
              <g key={`bz-${i}`}>
                <line x1={v.cx} y1={v.cy} x2={v.hx} y2={v.hy} className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.3" />
                <circle cx={v.cx} cy={v.cy} r="6.5" className="fill-[#C2410C] dark:fill-amber-500" />
                <text x={v.cx} y={v.cy + 2.8} textAnchor="middle" className="fill-white dark:fill-[#121316] font-mono text-[7.5px] font-bold">
                  C
                </text>
                <text
                  x={v.hx + (v.hx > 553 ? 7 : v.hx < 553 ? -7 : 0)}
                  y={v.hy + (v.hy > 240 ? 4 : 2)}
                  textAnchor="middle"
                  className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-bold"
                >
                  H
                </text>
              </g>
            ))}
            <text x="553" y="292" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              3 alternating C=C double bonds · 9 single + 3 double bonds
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Fig. II — Structural isomerism in C₄H₁₀ (straight vs. branched chains) contrasted with saturated ring cyclohexane (C₆H₁₂) and unsaturated benzene (C₆H₆).
        </figcaption>
      </figure>
    </div>
  );
};



