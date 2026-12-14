import React from 'react';
import { MathTex } from '../MathTex';

export const SolutionsPlatesSVG: React.FC = () => {
  return (
    <div className="my-6 space-y-6">
      {/* PLATE I — RAOULT'S LAW & DEVIATION TRIO */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              PLATE I · RAOULT&apos;S LAW &amp; DEVIATION TRIO
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Vapour Pressure vs. Mole Fraction (<MathTex tex="x_2" />) for Binary Liquid Solutions
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#1A1918] dark:bg-[#F5F3EF] inline-block" />
              <MathTex tex="p_{\text{total}}" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              <MathTex tex="p_1" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
              <MathTex tex="p_2" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 border-t border-dashed border-stone-400 inline-block" />
              Ideal Baseline
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Panel (a): Ideal Solution */}
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5 flex flex-col">
            <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] mb-2">
              (a) Ideal Solution
            </div>
            <svg
              viewBox="0 0 250 205"
              className="w-full h-auto"
              role="img"
              aria-label="Ideal solution vapour pressure versus mole fraction graph showing straight linear Raoult's law lines"
            >
              {/* Plot frame: left x=36, right x=214, top y=24, bottom y=162 */}
              <line x1="36" y1="24" x2="36" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="214" y1="24" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="36" y1="162" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />

              {/* Ideal straight dashed partial pressures p1 and p2 */}
              <line
                x1="36"
                y1="96"
                x2="214"
                y2="162"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              <line
                x1="36"
                y1="162"
                x2="214"
                y2="52"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />

              {/* Total pressure straight line */}
              <line
                x1="36"
                y1="96"
                x2="214"
                y2="52"
                className="stroke-[#1A1918] dark:stroke-[#F5F3EF]"
                strokeWidth="2.3"
              />

              {/* Endpoint dots */}
              <circle cx="36" cy="96" r="3" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
              <circle cx="214" cy="52" r="3" className="fill-[#047857] dark:fill-emerald-400" />

              {/* Axis & Curve Labels */}
              <text x="12" y="98" transform="rotate(-90 12 98)" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
                Vapour Pressure
              </text>
              <text x="30" y="99" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">1</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>
              <text x="220" y="55" textAnchor="start" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">2</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>

              <text x="125" y="64" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-semibold">
                p<tspan dy="2" fontSize="7">total</tspan><tspan dy="-2"> = p</tspan><tspan dy="2" fontSize="7">1</tspan><tspan dy="-2"> + p</tspan><tspan dy="2" fontSize="7">2</tspan>
              </text>
              <text x="74" y="128" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px]">
                p<tspan dy="2" fontSize="7">1</tspan>
              </text>
              <text x="168" y="106" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9px]">
                p<tspan dy="2" fontSize="7">2</tspan>
              </text>

              {/* X-axis endpoints */}
              <text x="36" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=1</tspan>
              </text>
              <text x="36" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="125" y="183" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Mole Fraction (x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">) →</tspan>
              </text>
              <text x="214" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="214" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=1</tspan>
              </text>
            </svg>
            <div className="mt-auto pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] text-[11px] text-stone-600 dark:text-stone-400 space-y-0.5">
              <div>
                <MathTex tex="\Delta_{\text{mix}}H = 0,\; \Delta_{\text{mix}}V = 0" />
              </div>
              <div className="font-mono text-[10px] text-stone-500">
                e.g., n-Hexane + n-Heptane
              </div>
            </div>
          </div>

          {/* Panel (b): Positive Deviation */}
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5 flex flex-col">
            <div className="text-xs font-mono font-semibold text-[#C2410C] dark:text-amber-400 mb-2">
              (b) Positive Deviation
            </div>
            <svg
              viewBox="0 0 250 205"
              className="w-full h-auto"
              role="img"
              aria-label="Positive deviation from Raoult's law showing vapour pressure curves bowed upward above ideal dashed lines"
            >
              {/* Plot frame */}
              <line x1="36" y1="24" x2="36" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="214" y1="24" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="36" y1="162" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />

              {/* Ideal dashed reference lines */}
              <line x1="36" y1="96" x2="214" y2="52" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />
              <line x1="36" y1="96" x2="214" y2="162" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />
              <line x1="36" y1="162" x2="214" y2="52" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />

              {/* Upward bowed positive deviation curves */}
              <path
                d="M 36 96 Q 128 16 214 52"
                fill="none"
                className="stroke-[#C2410C] dark:stroke-amber-400"
                strokeWidth="2.4"
              />
              <path
                d="M 36 96 Q 116 108 214 162"
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.8"
              />
              <path
                d="M 36 162 Q 112 72 214 52"
                fill="none"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.8"
              />

              {/* Peak marker */}
              <circle cx="140" cy="44" r="3" className="fill-[#C2410C] dark:fill-amber-400" />
              <text x="135" y="34" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-semibold">
                p &gt; p<tspan dy="2" fontSize="6.5">ideal</tspan>
              </text>

              {/* Endpoints */}
              <circle cx="36" cy="96" r="2.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
              <circle cx="214" cy="52" r="2.8" className="fill-[#047857] dark:fill-emerald-400" />

              <text x="30" y="99" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">1</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>
              <text x="220" y="55" textAnchor="start" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">2</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>

              {/* X-axis endpoints */}
              <text x="36" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=1</tspan>
              </text>
              <text x="36" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="125" y="183" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Min.-Boiling Azeotrope
              </text>
              <text x="214" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="214" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=1</tspan>
              </text>
            </svg>
            <div className="mt-auto pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] text-[11px] text-stone-600 dark:text-stone-400 space-y-0.5">
              <div>
                <MathTex tex="\Delta_{\text{mix}}H > 0,\; \Delta_{\text{mix}}V > 0" />
              </div>
              <div className="font-mono text-[10px] text-stone-500">
                e.g., Ethanol + Acetone
              </div>
            </div>
          </div>

          {/* Panel (c): Negative Deviation */}
          <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3.5 flex flex-col">
            <div className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] mb-2">
              (c) Negative Deviation
            </div>
            <svg
              viewBox="0 0 250 205"
              className="w-full h-auto"
              role="img"
              aria-label="Negative deviation from Raoult's law showing vapour pressure curves bowed downward below ideal dashed lines"
            >
              {/* Plot frame */}
              <line x1="36" y1="24" x2="36" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="214" y1="24" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="36" y1="162" x2="214" y2="162" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.4" />

              {/* Ideal dashed reference lines */}
              <line x1="36" y1="96" x2="214" y2="52" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />
              <line x1="36" y1="96" x2="214" y2="162" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />
              <line x1="36" y1="162" x2="214" y2="52" className="stroke-stone-400 dark:stroke-stone-600" strokeWidth="1.1" strokeDasharray="3 3" />

              {/* Downward bowed negative deviation curves */}
              <path
                d="M 36 96 Q 118 122 214 52"
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="2.4"
              />
              <path
                d="M 36 96 Q 112 146 214 162"
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="1.6"
                strokeOpacity="0.8"
              />
              <path
                d="M 36 162 Q 138 134 214 52"
                fill="none"
                className="stroke-[#047857] dark:stroke-emerald-400"
                strokeWidth="1.8"
              />

              {/* Minimum dip marker */}
              <circle cx="116" cy="98" r="3" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
              <text x="122" y="88" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-semibold">
                p &lt; p<tspan dy="2" fontSize="6.5">ideal</tspan>
              </text>

              {/* Endpoints */}
              <circle cx="36" cy="96" r="2.8" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
              <circle cx="214" cy="52" r="2.8" className="fill-[#047857] dark:fill-emerald-400" />

              <text x="30" y="99" textAnchor="end" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">1</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>
              <text x="220" y="55" textAnchor="start" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
                p<tspan dy="2.5" fontSize="7.5">2</tspan><tspan dy="-5" fontSize="8">°</tspan>
              </text>

              {/* X-axis endpoints */}
              <text x="36" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=1</tspan>
              </text>
              <text x="36" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="125" y="183" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                Max.-Boiling Azeotrope
              </text>
              <text x="214" y="177" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">1</tspan><tspan dy="-2">=0</tspan>
              </text>
              <text x="214" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
                x<tspan dy="2" fontSize="6.5">2</tspan><tspan dy="-2">=1</tspan>
              </text>
            </svg>
            <div className="mt-auto pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] text-[11px] text-stone-600 dark:text-stone-400 space-y-0.5">
              <div>
                <MathTex tex="\Delta_{\text{mix}}H < 0,\; \Delta_{\text{mix}}V < 0" />
              </div>
              <div className="font-mono text-[10px] text-stone-500">
                e.g., Chloroform + Acetone
              </div>
            </div>
          </div>
        </div>

        <figcaption className="mt-4 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Plate I — Comparison of vapour pressure isotherms for ideal solutions and positive/negative deviations from Raoult&apos;s law (CBSE Class XII NCERT, Unit 1).
        </figcaption>
      </figure>

      {/* PLATE II — BOILING POINT ELEVATION & FREEZING POINT DEPRESSION */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
              PLATE II · COLLIGATIVE PHASE-EQUILIBRIUM CURVES
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Boiling Point Elevation (<MathTex tex="\Delta T_b" />) &amp; Freezing Point Depression (<MathTex tex="\Delta T_f" />)
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              Pure Solvent
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#C2410C] dark:bg-amber-400 inline-block" />
              Solution
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#047857] dark:bg-emerald-400 inline-block" />
              Frozen Solvent
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4">
          <svg
            viewBox="0 0 720 300"
            className="w-full h-auto"
            role="img"
            aria-label="Vapour pressure versus temperature diagram illustrating freezing point depression Delta Tf and boiling point elevation Delta Tb when a non-volatile solute is dissolved in a pure solvent"
          >
            <defs>
              <marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
              <marker id="arrowTerracotta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="68" y1="24" x2="68" y2="246" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
            <line x1="68" y1="246" x2="685" y2="246" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />

            {/* Axis Titles */}
            <text x="24" y="138" transform="rotate(-90 24 138)" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold">
              Vapour Pressure (p) →
            </text>
            <text x="380" y="290" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold">
              Temperature (T / K) →
            </text>

            {/* 1 atm horizontal line */}
            <line
              x1="68"
              y1="72"
              x2="670"
              y2="72"
              className="stroke-stone-500 dark:stroke-stone-400"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
            <text x="76" y="64" className="fill-stone-700 dark:fill-stone-300 font-mono text-[10.5px] font-semibold">
              1 atm (1.013 bar) — Atmospheric Pressure
            </text>

            {/* Frozen Solvent (Solid) sublimation curve: passes through Tf=(196, 198) and Tf°=(262, 168) */}
            <path
              d="M 122 232 Q 162 216 196 198 Q 230 182 262 168"
              fill="none"
              className="stroke-[#047857] dark:stroke-emerald-400"
              strokeWidth="2.4"
            />
            <text x="148" y="200" textAnchor="end" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-semibold">
              Frozen Solvent
            </text>
            <text x="148" y="213" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[9px]">
              (Solid)
            </text>

            {/* Pure Liquid Solvent curve: from Tf°=(262,168) up through Tb°=(516,72) and beyond */}
            <path
              d="M 262 168 C 350 156, 444 122, 516 72 C 542 54, 560 40, 574 28"
              fill="none"
              className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="2.6"
            />
            <text x="385" y="114" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-semibold">
              Pure Liquid Solvent
            </text>

            {/* Solution curve (lower vapour pressure at every T): from Tf=(196,198) up through Tb=(604,72) and beyond */}
            <path
              d="M 196 198 C 330 188, 502 146, 604 72 C 626 56, 642 42, 654 30"
              fill="none"
              className="stroke-[#C2410C] dark:stroke-amber-400"
              strokeWidth="2.6"
            />
            <text x="456" y="172" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-semibold">
              Solution (Non-volatile Solute)
            </text>

            {/* Vertical drop lines to T-axis */}
            {/* Tf */}
            <line x1="196" y1="198" x2="196" y2="246" className="stroke-[#047857] dark:stroke-emerald-400" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="196" cy="198" r="4" className="fill-[#047857] dark:fill-emerald-400" />
            <text x="196" y="264" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[11px] font-bold">
              T<tspan dy="3" fontSize="8">f</tspan>
            </text>

            {/* Tf° */}
            <line x1="262" y1="168" x2="262" y2="246" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="262" cy="168" r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            <text x="262" y="264" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              T<tspan dy="3" fontSize="8">f</tspan><tspan dy="-6" fontSize="9">°</tspan>
            </text>

            {/* Tb° */}
            <line x1="516" y1="72" x2="516" y2="246" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="516" cy="72" r="4" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            <text x="516" y="264" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[11px] font-bold">
              T<tspan dy="3" fontSize="8">b</tspan><tspan dy="-6" fontSize="9">°</tspan>
            </text>

            {/* Tb */}
            <line x1="604" y1="72" x2="604" y2="246" className="stroke-[#C2410C] dark:stroke-amber-400" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="604" cy="72" r="4" className="fill-[#C2410C] dark:fill-amber-400" />
            <text x="604" y="264" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[11px] font-bold">
              T<tspan dy="3" fontSize="8">b</tspan>
            </text>

            {/* ΔTf Bracket */}
            <line
              x1="201"
              y1="230"
              x2="257"
              y2="230"
              stroke="#047857"
              strokeWidth="1.6"
              markerStart="url(#arrowEmerald)"
              markerEnd="url(#arrowEmerald)"
            />
            <rect x="172" y="130" width="124" height="28" rx="2" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#047857]/40 dark:stroke-emerald-400/40" strokeWidth="1" />
            <text x="234" y="148" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10.5px] font-semibold">
              ΔT<tspan dy="2.5" fontSize="7.5">f</tspan><tspan dy="-2.5"> = T</tspan><tspan dy="2.5" fontSize="7.5">f</tspan><tspan dy="-5.5" fontSize="8">°</tspan><tspan dy="3"> − T</tspan><tspan dy="2.5" fontSize="7.5">f</tspan>
            </text>

            {/* ΔTb Bracket */}
            <line
              x1="521"
              y1="230"
              x2="599"
              y2="230"
              stroke="#C2410C"
              strokeWidth="1.6"
              markerStart="url(#arrowTerracotta)"
              markerEnd="url(#arrowTerracotta)"
            />
            <rect x="498" y="200" width="126" height="24" rx="2" className="fill-white/95 dark:fill-[#1B1D22] stroke-[#C2410C]/40 dark:stroke-amber-400/40" strokeWidth="1" />
            <text x="561" y="216" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10.5px] font-semibold">
              ΔT<tspan dy="2.5" fontSize="7.5">b</tspan><tspan dy="-2.5"> = T</tspan><tspan dy="2.5" fontSize="7.5">b</tspan><tspan dy="-2.5"> − T</tspan><tspan dy="2.5" fontSize="7.5">b</tspan><tspan dy="-5.5" fontSize="8">°</tspan>
            </text>

            {/* Vapour pressure lowering arrow between curves */}
            <line x1="455" y1="106" x2="455" y2="148" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="2 2" />
            <text x="462" y="131" className="fill-stone-600 dark:fill-stone-400 font-mono text-[9px]">
              Δp lowering
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
          Plate II — Adding a non-volatile solute lowers the vapour pressure curve across all temperatures, shifting the boiling point upward (<MathTex tex="T_b > T_b^\circ" />) and the freezing point downward (<MathTex tex="T_f < T_f^\circ" />).
        </figcaption>
      </figure>
    </div>
  );
};
