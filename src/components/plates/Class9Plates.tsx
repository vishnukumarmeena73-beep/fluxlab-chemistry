import React from 'react';
import { MathTex } from '../MathTex';

export const Class9Ch5PlatesSVG: React.FC = () => {
  return (
    <div className="my-6 space-y-6">
      {/* =====================================================================
          PLATE I — TRUE SOLUTION vs. COLLOID vs. SUSPENSION (PARTICLE SCALE & TYNDALL BEAM)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              CURATORIAL PLATE I · EXPLORATION CH. 5 · PARTICLE SCALE &amp; OPTICS
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              True Solution vs. Colloid vs. Suspension (Microscopic Scale &amp; Tyndall Beam)
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] inline-block" />
              True Solution (&lt; 1 nm)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706] dark:bg-amber-400 inline-block" />
              Colloid (1–1000 nm)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#64748B] inline-block" />
              Suspension (&gt; 1000 nm)
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-2.5 sm:p-4 max-w-full">
          <svg
            viewBox="0 0 740 366"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Three-panel scientific comparison of True Solution, Colloid, and Suspension showing magnified microscopic particle insets and the glowing Tyndall light cone in the colloid beaker"
          >
            <defs>
              <linearGradient id="c9TyndallGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#FDE047" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="c9SuspBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.52" />
                <stop offset="60%" stopColor="#D97706" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.04" />
              </linearGradient>
              <marker
                id="c9RayArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706" />
              </marker>
              <marker
                id="c9GravArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="4.5"
                markerHeight="4.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748B" />
              </marker>
            </defs>

            {/* Subtle horizontal reference bench line */}
            <line
              x1="16"
              y1="296"
              x2="724"
              y2="296"
              className="stroke-stone-300 dark:stroke-stone-700"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Left Torch / Laser Source */}
            <g transform="translate(14, 216)">
              <rect x="0" y="0" width="54" height="30" rx="4" className="fill-[#1A1918] dark:fill-stone-700" />
              <rect x="54" y="6" width="9" height="18" rx="1.5" fill="#EA580C" />
              <text x="27" y="13" textAnchor="middle" fill="#F5F3EF" className="font-mono text-[7.5px] font-bold">
                LIGHT
              </text>
              <text x="27" y="23" textAnchor="middle" fill="#FDE68A" className="font-mono text-[7px]">
                BEAM
              </text>
            </g>

            {/* PANEL 1: TRUE SOLUTION (< 1 nm) */}
            <rect x="92" y="12" width="196" height="340" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
            <text x="190" y="32" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
              (1) TRUE SOLUTION
            </text>
            <text x="190" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Aqueous NaCl / Sugar (&lt; 1 nm)
            </text>

            <g transform="translate(190, 92)">
              <circle cx="0" cy="0" r="36" fill="#1D4ED8" fillOpacity="0.06" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.5" strokeDasharray="3 2" />
              <line x1="-30" y1="0" x2="26" y2="0" stroke="#D97706" strokeWidth="1.4" markerEnd="url(#c9RayArrow)" opacity="0.7" />
              {[[-18,-16],[12,-18],[-20,14],[16,15],[-4,-10],[4,12],[-12,-2],[20,-4],[0,-22],[-6,22]].map(([px, py], i) => (
                <circle key={`ts-${i}`} cx={px} cy={py} r="1.7" fill={i % 2 === 0 ? '#1D4ED8' : '#0284C7'} />
              ))}
            </g>
            <text x="190" y="144" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-semibold">
              Ions &lt; 1 nm
            </text>
            <line x1="190" y1="150" x2="190" y2="180" className="stroke-[#1D4ED8]/50 dark:stroke-[#60A5FA]/50" strokeWidth="1" strokeDasharray="2 2" />

            <g transform="translate(126, 176)">
              <rect x="6" y="20" width="116" height="96" fill="#1D4ED8" fillOpacity="0.07" />
              <line x1="6" y1="20" x2="122" y2="20" stroke="#1D4ED8" strokeWidth="1.1" opacity="0.45" />
              <path d="M 2 4 L 6 4 L 6 114 Q 6 118 10 118 L 118 118 Q 122 118 122 114 L 122 4 L 126 4" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" />
              <line x1="6" y1="55" x2="122" y2="55" stroke="#EA580C" strokeWidth="1.1" strokeDasharray="3 5" opacity="0.28" />
              <circle cx="6" cy="55" r="2.8" fill="#EA580C" />
              <circle cx="122" cy="55" r="2.8" fill="#EA580C" />
              <text x="64" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                BEAM INVISIBLE
              </text>
              <text x="64" y="106" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.5px]">
                Crystal Clear · Stable
              </text>
            </g>

            <text x="190" y="317" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
              Homogeneous · No Tyndall
            </text>
            <text x="190" y="332" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              Passes through filter paper
            </text>

            {/* PANEL 2: COLLOID (1–1000 nm) */}
            <rect x="312" y="12" width="196" height="340" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#D97706]/55 dark:stroke-amber-500/45" strokeWidth="1.3" />
            <text x="410" y="32" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[10px] font-bold">
              (2) COLLOIDAL SOL
            </text>
            <text x="410" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Dilute Milk / Starch (1–1000 nm)
            </text>

            <g transform="translate(410, 92)">
              <circle cx="0" cy="0" r="36" fill="#F59E0B" fillOpacity="0.09" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
              <line x1="-30" y1="0" x2="-4" y2="0" stroke="#D97706" strokeWidth="1.8" />
              <line x1="-2" y1="0" x2="22" y2="-16" stroke="#D97706" strokeWidth="1.3" markerEnd="url(#c9RayArrow)" />
              <line x1="-2" y1="0" x2="24" y2="14" stroke="#D97706" strokeWidth="1.3" markerEnd="url(#c9RayArrow)" />
              <line x1="-2" y1="0" x2="10" y2="-24" stroke="#F59E0B" strokeWidth="1.1" markerEnd="url(#c9RayArrow)" />
              {[[-16,-15],[14,-14],[-15,16],[15,14],[-2,0],[2,-20]].map(([px, py], i) => (
                <circle key={`col-${i}`} cx={px} cy={py} r={i === 4 ? 4.4 : 3.4} fill="#D97706" fillOpacity={i === 4 ? 0.92 : 0.6} />
              ))}
            </g>
            <text x="410" y="144" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8px] font-semibold">
              Light Scattered!
            </text>
            <line x1="410" y1="150" x2="410" y2="180" stroke="#D97706" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 2" />

            <g transform="translate(346, 176)">
              <rect x="6" y="20" width="116" height="96" fill="#E7E4DF" fillOpacity="0.55" className="dark:fill-stone-400/20" />
              <line x1="6" y1="20" x2="122" y2="20" stroke="#94A3B8" strokeWidth="1.1" opacity="0.7" />
              {[[22,34],[50,38],[88,32],[108,42],[26,86],[60,94],[96,88],[112,76]].map(([cx, cy], i) => (
                <circle key={`cb-${i}`} cx={cx} cy={cy} r="2.1" fill="#78716C" opacity="0.45" />
              ))}
              <polygon points="6,48 122,42 122,68 6,62" fill="url(#c9TyndallGlow)" />
              <line x1="6" y1="55" x2="122" y2="55" stroke="#FEF9C3" strokeWidth="2.8" opacity="0.95" />
              {[24,46,68,90,108].map((sx, i) => (
                <circle key={`tyn-${i}`} cx={sx} cy={55 + (i % 2 === 0 ? -3 : 3)} r="2.6" fill="#FFFBEB" opacity="0.95" />
              ))}
              <path d="M 2 4 L 6 4 L 6 114 Q 6 118 10 118 L 118 118 Q 122 118 122 114 L 122 4 L 126 4" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" />
              <text x="64" y="36" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8px] font-bold">
                TYNDALL CONE
              </text>
              <text x="64" y="106" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px]">
                Does Not Settle
              </text>
            </g>

            <text x="410" y="317" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8.5px] font-semibold">
              Heterogeneous · Vivid Beam
            </text>
            <text x="410" y="332" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              Separated by centrifugation
            </text>

            {/* PANEL 3: SUSPENSION (> 1000 nm) */}
            <rect x="532" y="12" width="196" height="340" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
            <text x="630" y="32" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[10px] font-bold">
              (3) SUSPENSION
            </text>
            <text x="630" y="45" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Chalk / Mud in Water (&gt; 1000 nm)
            </text>

            <g transform="translate(630, 92)">
              <circle cx="0" cy="0" r="36" fill="#64748B" fillOpacity="0.09" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
              <polygon points="-18,-14 -8,-18 -4,-6 -16,-4" fill="#64748B" opacity="0.82" />
              <polygon points="8,-16 20,-10 16,2 4,-2" fill="#475569" opacity="0.82" />
              <polygon points="-14,6 -2,4 2,16 -12,18" fill="#64748B" opacity="0.78" />
              <polygon points="10,8 22,12 16,22 6,18" fill="#475569" opacity="0.78" />
              <line x1="-11" y1="-2" x2="-11" y2="6" stroke="#64748B" strokeWidth="1.2" markerEnd="url(#c9GravArrow)" />
              <line x1="12" y1="2" x2="12" y2="10" stroke="#64748B" strokeWidth="1.2" markerEnd="url(#c9GravArrow)" />
            </g>
            <text x="630" y="144" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px] font-semibold">
              Settles Under Gravity
            </text>
            <line x1="630" y1="150" x2="630" y2="180" stroke="#64748B" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 2" />

            <g transform="translate(566, 176)">
              <rect x="6" y="20" width="116" height="96" fill="#94A3B8" fillOpacity="0.16" />
              <line x1="6" y1="20" x2="122" y2="20" stroke="#64748B" strokeWidth="1.1" opacity="0.6" />
              <polygon points="6,48 92,38 92,72 6,62" fill="url(#c9SuspBeam)" />
              {[[26,44],[54,54],[84,48],[40,74],[72,70],[102,78],[30,94],[88,92]].map(([cx, cy], i) => (
                <circle key={`sp-${i}`} cx={cx} cy={cy} r="3.8" fill="#64748B" opacity="0.72" />
              ))}
              <path d="M 7 110 Q 38 102 64 107 Q 92 103 121 110 L 121 117 L 7 117 Z" fill="#475569" opacity="0.88" />
              <path d="M 2 4 L 6 4 L 6 114 Q 6 118 10 118 L 118 118 Q 122 118 122 114 L 122 4 L 126 4" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.8" />
              <text x="64" y="36" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px] font-semibold">
                SCATTERED / ATTENUATED
              </text>
              <text x="64" y="102" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[7px] font-semibold">
                Settled Sediment
              </text>
            </g>

            <text x="630" y="317" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-semibold">
              Unstable · Visible Grains
            </text>
            <text x="630" y="332" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              Retained on filter paper
            </text>

            {/* Continuous Horizontal Light Beam */}
            <line x1="77" y1="231" x2="132" y2="231" stroke="#EA580C" strokeWidth="2.6" />
            <line x1="248" y1="231" x2="352" y2="231" stroke="#EA580C" strokeWidth="2.6" />
            <line x1="468" y1="231" x2="572" y2="231" stroke="#EA580C" strokeWidth="2.1" opacity="0.75" />
          </svg>
        </div>

        <figcaption className="mt-3 text-xs text-stone-600 dark:text-stone-400 leading-relaxed flex flex-wrap items-center justify-between gap-2">
          <span>
            Optical diagnostic across particle regimes: True solutions (&lt; 1 nm) transmit light invisibly; colloids (1–1000 nm) exhibit a persistent Tyndall cone; suspensions (&gt; 1000 nm) settle out and are trapped by filter paper. <em>Freshly stirred suspensions also scatter light until particles settle.</em>
          </span>
        </figcaption>
      </figure>

      {/* =====================================================================
          PLATE II — FOUR CORE SEPARATION APPARATUS SCHEMATIC (2x2 GRID)
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              CURATORIAL PLATE II · SEPARATION APPARATUS ATLAS
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Four Core Separation Apparatus Schematics (Exploration Lab)
            </h4>
          </div>
          <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Density · Sublimation · Solubility · Boiling Point
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-2.5 sm:p-4 max-w-full">
          <svg
            viewBox="0 0 740 492"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Four-panel separation apparatus schematic showing Separating Funnel, Sublimation Setup, Paper Chromatography, and Simple Distillation"
          >
            <defs>
              <marker
                id="c9SepArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker
                id="c9VapArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* ===============================================================
                SUB-PANEL (a): SEPARATING FUNNEL (TOP-LEFT)
               =============================================================== */}
            <g transform="translate(12, 12)">
              <rect
                x="0"
                y="0"
                width="350"
                height="214"
                rx="6"
                className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.1"
              />
              <text x="14" y="22" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                (a) SEPARATING FUNNEL
              </text>
              <text x="336" y="22" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Immiscible Liquids
              </text>

              {/* Retort Stand */}
              <line x1="56" y1="192" x2="122" y2="192" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.5" />
              <line x1="68" y1="42" x2="68" y2="192" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.2" />
              <line x1="68" y1="104" x2="112" y2="104" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2" />

              {/* Pear-Shaped Funnel Body */}
              {/* Upper Oil Layer (Amber) */}
              <path
                d="M 103 68 Q 103 52 135 52 Q 167 52 167 68 Q 167 82 161 92 L 109 92 Q 103 82 103 68 Z"
                fill="#F59E0B"
                fillOpacity="0.48"
              />
              {/* Lower Water Layer (Blue) */}
              <path
                d="M 109 92 L 161 92 L 140 132 L 130 132 Z"
                fill="#0284C7"
                fillOpacity="0.34"
              />
              {/* Sharp Phase Boundary */}
              <line x1="109" y1="92" x2="161" y2="92" stroke="#B45309" strokeWidth="1.3" />
              {/* Funnel Glass Outline */}
              <path
                d="M 127 36 L 127 48 Q 100 54 102 72 Q 104 92 130 132 L 130 162 M 143 36 L 143 48 Q 170 54 168 72 Q 166 92 140 132 L 140 162"
                fill="none"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="1.7"
              />
              {/* Glass Stopper */}
              <rect x="128" y="31" width="14" height="7" rx="2" className="fill-stone-400 dark:fill-stone-500" />
              {/* Stopcock Valve */}
              <rect x="124" y="138" width="22" height="7" rx="2" fill="#1D4ED8" />
              <circle cx="151" cy="141.5" r="3.5" fill="#1D4ED8" />
              {/* Water Drop */}
              <circle cx="135" cy="169" r="2.2" fill="#0284C7" />
              {/* Receiving Beaker */}
              <path
                d="M 116 168 L 116 194 L 154 194 L 154 168"
                fill="none"
                className="stroke-stone-600 dark:stroke-stone-400"
                strokeWidth="1.5"
              />
              <rect x="117" y="182" width="36" height="11" fill="#0284C7" fillOpacity="0.35" />

              {/* Callout Labels */}
              <line x1="168" y1="72" x2="204" y2="72" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1" />
              <text x="208" y="70" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                Kerosene / Oil
              </text>
              <text x="208" y="81" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Less dense (floats on top)
              </text>

              <line x1="154" y1="108" x2="204" y2="108" stroke="#0284C7" strokeWidth="1" />
              <text x="208" y="106" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                Water Layer
              </text>
              <text x="208" y="117" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Denser (tapped first)
              </text>

              <line x1="156" y1="142" x2="204" y2="142" className="stroke-stone-400" strokeWidth="1" />
              <text x="208" y="145" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8px] font-semibold">
                Stopcock Valve
              </text>

              <text x="196" y="180" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.6px] font-semibold">
                Principle: Density difference
              </text>
              <text x="196" y="192" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                of immiscible liquids
              </text>
            </g>

            {/* ===============================================================
                SUB-PANEL (b): SUBLIMATION SETUP (TOP-RIGHT)
               =============================================================== */}
            <g transform="translate(378, 12)">
              <rect
                x="0"
                y="0"
                width="350"
                height="214"
                rx="6"
                className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.1"
              />
              <text x="14" y="22" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                (b) SUBLIMATION SETUP
              </text>
              <text x="336" y="22" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                NH₄Cl + NaCl
              </text>

              {/* Cotton Plug at Top of Inverted Funnel */}
              <ellipse cx="122" cy="48" rx="9" ry="6" fill="#E7E4DF" className="stroke-stone-500 dark:fill-stone-300" strokeWidth="1.2" />

              {/* Inverted Glass Funnel */}
              <path
                d="M 116 52 L 116 74 L 74 134 L 170 134 L 128 74 L 128 52"
                fill="#1D4ED8"
                fillOpacity="0.04"
                className="stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="1.7"
              />
              {/* Solidified White NH4Cl Sublimate Crust on Cool Upper Inner Funnel Walls */}
              <path d="M 113 80 L 96 105 L 103 107 L 117 85 Z" fill="#94A3B8" opacity="0.72" />
              <path d="M 131 80 L 148 105 L 141 107 L 127 85 Z" fill="#94A3B8" opacity="0.72" />

              {/* Rising Vapour Arrows */}
              <line x1="114" y1="124" x2="114" y2="98" stroke="#C2410C" strokeWidth="1.3" strokeDasharray="2 2" markerEnd="url(#c9VapArrow)" />
              <line x1="130" y1="124" x2="130" y2="98" stroke="#C2410C" strokeWidth="1.3" strokeDasharray="2 2" markerEnd="url(#c9VapArrow)" />

              {/* China Dish */}
              <path
                d="M 68 134 Q 72 152 122 152 Q 172 152 176 134 Z"
                className="fill-[#F4F1EA] dark:fill-stone-700 stroke-stone-700 dark:stroke-stone-300"
                strokeWidth="1.6"
              />
              {/* Solid Mixture Mound inside Dish */}
              <path d="M 90 138 Q 122 126 154 138 Z" fill="#D6D3D1" className="dark:fill-stone-400" />

              {/* Wire Gauze & Tripod */}
              <line x1="62" y1="154" x2="182" y2="154" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="2.4" />
              <line x1="76" y1="154" x2="68" y2="196" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.8" />
              <line x1="168" y1="154" x2="176" y2="196" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="1.8" />

              {/* Gentle Burner Flame */}
              <path d="M 116 178 Q 122 158 128 178 Z" fill="#EA580C" opacity="0.88" />
              <path d="M 119 178 Q 122 166 125 178 Z" fill="#FDE047" />
              <rect x="115" y="178" width="14" height="18" className="fill-stone-600 dark:fill-stone-500" />

              {/* Callout Labels */}
              <line x1="133" y1="48" x2="196" y2="48" className="stroke-stone-400" strokeWidth="1" />
              <text x="200" y="51" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8px] font-bold">
                Cotton Plug (traps vapours)
              </text>

              <line x1="146" y1="92" x2="196" y2="92" stroke="#1D4ED8" strokeWidth="1" />
              <text x="200" y="90" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-bold">
                Solidified NH₄Cl
              </text>
              <text x="200" y="101" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Deposited on cool funnel wall
              </text>

              <line x1="176" y1="140" x2="196" y2="140" className="stroke-stone-400" strokeWidth="1" />
              <text x="200" y="138" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8px] font-bold">
                China Dish (NaCl stays)
              </text>
              <text x="200" y="149" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Non-sublimable residue
              </text>

              <text x="200" y="180" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
                Solid ⇌ Vapour (no liquid)
              </text>
              <text x="200" y="192" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Also camphor, naphthalene, I₂
              </text>
            </g>

            {/* SUB-PANEL (c): PAPER CHROMATOGRAPHY (BOTTOM-LEFT) */}
            <g transform="translate(12, 240)">
              <rect x="0" y="0" width="350" height="240" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
              <text x="14" y="22" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                (c) PAPER CHROMATOGRAPHY
              </text>
              <text x="336" y="22" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Dyes in Black Ink
              </text>

              <rect x="44" y="42" width="112" height="136" rx="3" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.7" />
              <line x1="36" y1="42" x2="164" y2="42" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.4" />
              <rect x="45" y="156" width="110" height="21" fill="#0284C7" fillOpacity="0.22" />
              <line x1="45" y1="156" x2="155" y2="156" stroke="#0284C7" strokeWidth="1.2" />

              <rect x="70" y="44" width="60" height="122" className="fill-[#FAF8F6] dark:fill-[#242830] stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.2" />
              <line x1="70" y1="64" x2="130" y2="64" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
              <line x1="70" y1="142" x2="130" y2="142" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.2" strokeDasharray="2 2" />
              <circle cx="100" cy="142" r="2.8" className="fill-stone-400 dark:fill-stone-500" opacity="0.65" />

              <ellipse cx="100" cy="80" rx="11" ry="5.5" fill="#F59E0B" fillOpacity="0.9" />
              <ellipse cx="100" cy="103" rx="11" ry="5.5" fill="#1D4ED8" fillOpacity="0.86" />
              <ellipse cx="100" cy="124" rx="11" ry="5.5" fill="#047857" fillOpacity="0.86" />
              <line x1="58" y1="148" x2="58" y2="69" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#c9SepArrow)" />

              <line x1="132" y1="64" x2="174" y2="64" stroke="#1D4ED8" strokeWidth="1" />
              <text x="178" y="67" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
                Solvent Front (H₂O rises)
              </text>
              <line x1="113" y1="80" x2="174" y2="88" stroke="#D97706" strokeWidth="1" />
              <text x="178" y="90" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8px] font-bold">
                Most Soluble Dye (top)
              </text>
              <line x1="113" y1="103" x2="174" y2="112" stroke="#1D4ED8" strokeWidth="1" />
              <text x="178" y="114" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8px]">
                Separated Dye Bands
              </text>
              <line x1="132" y1="142" x2="174" y2="142" stroke="#94A3B8" strokeWidth="1" />
              <text x="178" y="140" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8px] font-bold">
                Pencil Line (above water)
              </text>
              <text x="178" y="151" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                Never ink; keep spot dry
              </text>
              <text x="178" y="170" className="fill-sky-700 dark:fill-sky-400 font-mono text-[7.5px]">
                Shallow Solvent Pool
              </text>

              <line x1="18" y1="194" x2="332" y2="194" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
              <text x="175" y="211" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.2px] font-semibold">
                Principle: Differential solubility &amp; paper affinity
              </text>
              <text x="175" y="225" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.6px]">
                R<tspan fontSize="5.8" dy="1.8">f</tspan><tspan dy="-1.8"> = d(spot) / d(solvent front)  ·  0 &lt; R</tspan><tspan fontSize="5.8" dy="1.8">f</tspan><tspan dy="-1.8"> &lt; 1</tspan>
              </text>
            </g>

            {/* SUB-PANEL (d): SIMPLE DISTILLATION (BOTTOM-RIGHT) */}
            <g transform="translate(378, 240)">
              <rect x="0" y="0" width="350" height="240" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
              <text x="14" y="22" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                (d) SIMPLE DISTILLATION
              </text>
              <text x="336" y="22" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
                Δb.p. ≥ 25 °C (Acetone + H₂O)
              </text>

              {/* Round-Bottom Distillation Flask (~50% full with meniscus + boiling bubbles) */}
              <circle cx="74" cy="146" r="28" className="fill-[#FBF9F6] dark:fill-[#242830] stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
              <path d="M 47 146 A 27 27 0 0 0 101 146 Z" fill="#0284C7" fillOpacity="0.34" />
              <line x1="47" y1="146" x2="101" y2="146" stroke="#0284C7" strokeWidth="1.2" opacity="0.85" />
              <circle cx="66" cy="158" r="2.2" fill="#FFFFFF" opacity="0.92" />
              <circle cx="79" cy="154" r="2.6" fill="#FFFFFF" opacity="0.92" />
              <circle cx="72" cy="148" r="1.9" fill="#FFFFFF" opacity="0.85" />
              <circle cx="70" cy="134" r="1.8" fill="#0284C7" opacity="0.62" />
              <circle cx="78" cy="126" r="1.6" fill="#0284C7" opacity="0.55" />
              <path d="M 67 74 L 67 119 M 81 74 L 81 119" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
              <rect x="66" y="69" width="16" height="8" rx="1.5" className="fill-stone-500" />
              <line x1="74" y1="40" x2="74" y2="96" stroke="#C2410C" strokeWidth="2" />
              <circle cx="74" cy="96" r="3" fill="#C2410C" />

              {/* Burner under Flask */}
              <path d="M 68 190 Q 74 174 80 190 Z" fill="#EA580C" opacity="0.88" />
              <rect x="67" y="190" width="14" height="16" className="fill-stone-600 dark:fill-stone-500" />

              {/* Side Delivery Tube & Liebig Condenser */}
              <line x1="81" y1="95" x2="256" y2="144" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="2.4" />
              <g transform="rotate(15.6, 168, 120)">
                <rect x="112" y="109" width="116" height="22" rx="4" fill="#0284C7" fillOpacity="0.16" stroke="#0284C7" strokeWidth="1.4" />
              </g>

              {/* Water Jacket Ports */}
              <line x1="128" y1="74" x2="128" y2="98" stroke="#EA580C" strokeWidth="1.4" />
              <line x1="212" y1="145" x2="212" y2="170" stroke="#0284C7" strokeWidth="1.4" />

              {/* Conical Receiving Flask */}
              <circle cx="262" cy="153" r="2.3" fill="#047857" />
              <path d="M 256 158 L 242 204 L 294 204 L 280 158 Z" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
              <path d="M 246 189 L 290 189 L 293 203 L 243 203 Z" fill="#047857" fillOpacity="0.3" />

              {/* Crisp Non-Overlapping Labels */}
              <line x1="77" y1="48" x2="90" y2="48" stroke="#C2410C" strokeWidth="1" />
              <text x="94" y="51" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
                56 °C (329 K)
              </text>
              <text x="134" y="72" className="fill-[#EA580C] dark:fill-amber-400 font-mono text-[7.6px] font-semibold">
                Warm H₂O OUT (top) ↑
              </text>
              <text x="184" y="92" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
                Liebig Condenser
              </text>
              <line x1="184" y1="95" x2="180" y2="112" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="2 1.5" />
              <text x="196" y="182" textAnchor="middle" className="fill-[#0284C7] dark:fill-sky-400 font-mono text-[7.6px] font-semibold">
                Cold H₂O IN (bottom) ↑
              </text>
              <text x="300" y="186" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
                Pure
              </text>
              <text x="300" y="197" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
                Acetone
              </text>
              <text x="74" y="218" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Mixture Flask (~50% full)
              </text>
              <text x="268" y="218" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                Distillate
              </text>
            </g>
          </svg>
        </div>

        <figcaption className="mt-3 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
          Match the governing physical property to the apparatus: (a) density gap in immiscible liquids, (b) direct solid-to-vapour sublimation (NH<sub>4</sub>Cl), (c) differential dye solubility &amp; paper affinity in chromatography, and (d) boiling-point difference (Δb.p. ≥ 25 °C) in simple distillation.
        </figcaption>
      </figure>

      {/* =====================================================================
          PLATE III — SOLUBILITY–TEMPERATURE CURVE + CENTRIFUGATION & COAGULATION
          ===================================================================== */}
      <figure className="max-w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#B45309] dark:text-amber-400 font-semibold">
              CURATORIAL PLATE III · SOLUBILITY &amp; MODERN SEPARATION
            </div>
            <h4 className="mt-0.5 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Solubility vs. Temperature (Crystallisation) &amp; Centrifugation / Coagulation
            </h4>
          </div>
          <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Solids vs. Gases · Blood Plasma · Alum Loading
          </div>
        </div>

        <div className="mt-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-2.5 sm:p-4 max-w-full">
          <svg
            viewBox="0 0 740 284"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Two-panel schematic showing solubility vs temperature curves with cooling crystallisation arrow, and centrifugation of blood alongside alum coagulation of muddy water"
          >
            <defs>
              <marker id="c9CoolArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#047857" />
              </marker>
              <marker id="c9CentArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
            </defs>

            {/* PANEL (a): SOLUBILITY vs. TEMPERATURE & CRYSTALLISATION */}
            <g transform="translate(12, 12)">
              <rect x="0" y="0" width="350" height="260" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
              <text x="14" y="22" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                (a) SOLUBILITY vs. TEMPERATURE
              </text>
              <text x="336" y="22" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.8px]">
                Crystallisation
              </text>

              <line x1="54" y1="212" x2="322" y2="212" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.4" />
              <line x1="54" y1="212" x2="54" y2="48" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.4" />
              {[172, 132, 92].map((gy) => (
                <line key={gy} x1="54" y1={gy} x2="318" y2={gy} className="stroke-stone-200 dark:stroke-stone-800" strokeWidth="0.9" strokeDasharray="3 3" />
              ))}

              <text x="48" y="215" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">0</text>
              <text x="48" y="175" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">30</text>
              <text x="48" y="135" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">60</text>
              <text x="48" y="95" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">90</text>
              <text x="48" y="55" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">120</text>

              {[[54,'0'],[107,'20'],[160,'40'],[213,'60'],[266,'80'],[318,'100']].map(([tx, lbl]) => (
                <text key={String(tx)} x={Number(tx)} y="226" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
                  {lbl}
                </text>
              ))}

              <text x="188" y="244" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.2px] font-semibold">
                Temperature (°C)
              </text>
              <text x="18" y="130" textAnchor="middle" transform="rotate(-90, 18, 130)" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8px] font-semibold">
                Solubility (g / 100 g H₂O)
              </text>

              <path d="M 54 188 Q 145 170 213 118 T 308 58" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
              <text x="272" y="48" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.8px] font-bold">
                Solid (CuSO₄ / KNO₃) ↑
              </text>

              <path d="M 54 166 Q 130 184 213 196 T 314 205" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
              <text x="262" y="191" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[7.5px] font-semibold">
                Gas (O₂ / CO₂) ↓
              </text>

              <circle cx="213" cy="118" r="3.4" fill="#1D4ED8" />
              <circle cx="160" cy="153" r="3.4" fill="#047857" />
              <line x1="213" y1="118" x2="164" y2="118" stroke="#047857" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="213" y1="118" x2="213" y2="149" stroke="#047857" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#c9CoolArrow)" />
              <text x="220" y="135" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.4px] font-bold">
                Excess solute
              </text>
              <text x="220" y="145" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.4px] font-bold">
                crystallises out!
              </text>
              <text x="158" y="166" textAnchor="end" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7px]">
                60 °C → 40 °C
              </text>
            </g>

            {/* PANEL (b): CENTRIFUGATION & COAGULATION */}
            <g transform="translate(378, 12)">
              <rect x="0" y="0" width="350" height="260" rx="6" className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1.1" />
              <text x="14" y="22" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[10px] font-bold">
                (b) CENTRIFUGATION &amp; COAGULATION
              </text>
              <line x1="176" y1="36" x2="176" y2="246" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" strokeDasharray="3 3" />

              {/* Left: Centrifuge Tube */}
              <text x="88" y="42" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.2px] font-bold">
                Centrifugation (Blood)
              </text>
              <path d="M 38 66 Q 58 54 78 60" fill="none" stroke="#C2410C" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.6" />
              <path d="M 96 60 Q 116 54 136 66" fill="none" stroke="#C2410C" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.6" />

              <g transform="rotate(-24, 86, 134)">
                <rect x="64" y="80" width="24" height="46" rx="2" fill="#F59E0B" fillOpacity="0.4" />
                <rect x="64" y="126" width="24" height="8" fill="#E5E7EB" className="dark:fill-stone-300" />
                <path d="M 64 134 L 88 134 L 88 172 Q 88 184 76 184 Q 64 184 64 172 Z" fill="#C2410C" fillOpacity="0.72" />
                <path d="M 62 74 L 64 74 L 64 172 Q 64 184 76 184 Q 88 184 88 172 L 88 74 L 90 74" fill="none" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="1.6" />
                <rect x="63" y="66" width="26" height="8" rx="2" className="fill-stone-500" />
              </g>

              <text x="108" y="96" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[7.6px] font-bold">
                Plasma (top)
              </text>
              <text x="112" y="132" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.1px] font-semibold">
                WBCs + Platelets
              </text>
              <text x="116" y="168" className="fill-[#C2410C] dark:fill-orange-400 font-mono text-[7.6px] font-bold">
                RBCs (dense)
              </text>
              <line x1="46" y1="128" x2="66" y2="178" stroke="#C2410C" strokeWidth="1.3" markerEnd="url(#c9CentArrow)" />
              <text x="88" y="216" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                High-speed spin pushes dense
              </text>
              <text x="88" y="227" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                cells to tip (also Paperfuge!)
              </text>

              {/* Right: Coagulation (Loading) */}
              <text x="263" y="42" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[8.2px] font-bold">
                Coagulation (Loading)
              </text>
              <polygon points="256,56 266,52 272,62 260,66" fill="#0284C7" fillOpacity="0.45" stroke="#0284C7" strokeWidth="1.1" />
              <line x1="263" y1="68" x2="263" y2="88" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="2 2" markerEnd="url(#c9SepArrow)" />
              <text x="278" y="61" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.2px] font-bold">
                Alum (Al³⁺)
              </text>

              <g transform="translate(212, 86)">
                <rect x="6" y="16" width="90" height="44" fill="#0284C7" fillOpacity="0.1" />
                <rect x="6" y="60" width="90" height="44" fill="#92400E" fillOpacity="0.16" />
                <line x1="6" y1="16" x2="96" y2="16" stroke="#0284C7" strokeWidth="1.1" opacity="0.5" />
                {[[22,68],[46,72],[72,66],[34,84],[60,86],[80,82]].map(([fx, fy], i) => (
                  <g key={`floc-${i}`}>
                    <circle cx={fx} cy={fy} r="3.4" fill="#78350F" opacity="0.72" />
                    <circle cx={fx + 3} cy={fy + 2} r="2.6" fill="#92400E" opacity="0.65" />
                  </g>
                ))}
                <path d="M 7 96 Q 30 92 52 95 Q 74 91 95 96 L 95 103 L 7 103 Z" fill="#78350F" opacity="0.82" />
                <line x1="28" y1="54" x2="28" y2="62" stroke="#78350F" strokeWidth="1" />
                <line x1="68" y1="54" x2="68" y2="62" stroke="#78350F" strokeWidth="1" />
                <path d="M 2 2 L 6 2 L 6 100 Q 6 104 10 104 L 92 104 Q 96 104 96 100 L 96 2 L 100 2" fill="none" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="1.6" />
                <text x="51" y="34" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7px] font-semibold">
                  Clearer Water
                </text>
              </g>

              <text x="263" y="216" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                Al³⁺ neutralises clay colloids;
              </text>
              <text x="263" y="227" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.3px]">
                heavier flocs sink rapidly
              </text>
            </g>
          </svg>
        </div>

        <figcaption className="mt-3 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
          (a) Solubility of most solids increases with temperature (allowing pure crystals to precipitate on cooling), whereas gases (O<sub>2</sub>, CO<sub>2</sub>) become less soluble as temperature rises. (b) Rapid spinning separates blood plasma from denser RBCs, and alum (Al<sup>3+</sup>) coagulates fine clay colloids into settling flocs.
        </figcaption>
      </figure>
    </div>
  );
};

/**
 * Class IX Chapter 8: Journey Inside the Atom
 * Plate I  — Evolution of Atomic Models (1897 -> 1913): Thomson, Rutherford Gold Foil, Bohr Discrete Shells
 * Plate II — Isotopes of Hydrogen (Protium, Deuterium, Tritium) vs. Isobars (Argon-40 & Calcium-40)
 * Strict particle color coding: Terracotta (#C2410C) = Protons, Cobalt (#1D4ED8) = Electrons, Slate (#64748B) = Neutrons
 */
export const Class9Ch8PlatesSVG: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* PLATE I: EVOLUTION OF ATOMIC MODELS (1897 -> 1913)                    */}
      {/* ===================================================================== */}
      <figure className="max-w-full overflow-hidden border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C2410C] dark:text-amber-400 font-semibold">
              Curatorial Plate I · Atomic Architecture (1897 → 1913)
            </p>
            <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
              Evolution of Atomic Models: Thomson, Rutherford &amp; Bohr
            </h4>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
            NCERT EXPLORATION CH. 8 · FIGS. 8.1–8.4
          </span>
        </div>

        <div className="w-full max-w-full">
          <svg
            viewBox="0 0 820 320"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Three-panel evolution of atomic models from Thomson Plum Pudding (1897) to Rutherford Gold Foil scattering (1911) to Bohr discrete stationary shells (1913)"
          >
            <defs>
              <marker id="c9ch8AlphaArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#C2410C" />
              </marker>
              <marker id="c9ch8StepArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" className="fill-stone-400 dark:fill-stone-500" />
              </marker>
              <radialGradient id="c9ch8ThomsonGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#C2410C" stopOpacity="0.22" />
              </radialGradient>
            </defs>

            {/* Shared Particle Legend Strip */}
            <rect
              x="14"
              y="8"
              width="792"
              height="24"
              rx="3"
              className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1"
            />
            <text x="26" y="23.5" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px] font-bold">
              PARTICLE COLOUR CODE:
            </text>
            <circle cx="176" cy="20" r="4.5" fill="#C2410C" />
            <text x="186" y="23.5" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-semibold">
              Protons (p⁺) &amp; α-Particles (+)
            </text>
            <circle cx="388" cy="20" r="4.5" fill="#1D4ED8" />
            <text x="398" y="23.5" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8.5px] font-semibold">
              Electrons (e⁻, Negative)
            </text>
            <circle cx="574" cy="20" r="4.5" fill="#64748B" />
            <text x="584" y="23.5" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              Neutrons (n⁰, Neutral)
            </text>

            {/* =========================================================== */}
            {/* PANEL 1: THOMSON'S MODEL (1897)                             */}
            {/* =========================================================== */}
            <g transform="translate(14, 42)">
              <rect
                x="0"
                y="0"
                width="244"
                height="266"
                rx="4"
                className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <rect x="0" y="0" width="244" height="28" rx="4" fill="#C2410C" fillOpacity="0.10" />
              <text x="122" y="18" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
                1. THOMSON’S MODEL (1897)
              </text>

              {/* Positive Sphere */}
              <circle cx="122" cy="126" r="66" fill="url(#c9ch8ThomsonGrad)" stroke="#C2410C" strokeWidth="1.8" />
              {/* Positive charge distribution marks */}
              {[
                [122, 82],
                [84, 108],
                [160, 108],
                [122, 126],
                [88, 152],
                [156, 152],
                [122, 174],
              ].map(([px, py], idx) => (
                <text
                  key={`t-plus-${idx}`}
                  x={px}
                  y={py}
                  textAnchor="middle"
                  className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[13px] font-bold opacity-80"
                >
                  +
                </text>
              ))}

              {/* Embedded Electrons (Plums / Watermelon seeds) */}
              {[
                [98, 92],
                [146, 90],
                [76, 130],
                [144, 132],
                [102, 148],
                [168, 128],
                [108, 166],
                [142, 166],
              ].map(([ex, ey], idx) => (
                <g key={`t-elec-${idx}`}>
                  <circle cx={ex} cy={ey} r="6.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1" />
                  <text x={ex} y={ey + 3} textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                    −
                  </text>
                </g>
              ))}

              {/* Callout annotations */}
              <text x="122" y="210" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                “Plum Pudding” / Watermelon
              </text>
              <line x1="18" y1="220" x2="226" y2="220" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
              <text x="122" y="236" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                Uniform (+) sphere + embedded e⁻
              </text>
              <text x="122" y="250" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
                Explained electrical neutrality only
              </text>
            </g>

            {/* Connecting arrow 1 -> 2 */}
            <line
              x1="261"
              y1="175"
              x2="275"
              y2="175"
              className="stroke-stone-400 dark:stroke-stone-500"
              strokeWidth="1.6"
              markerEnd="url(#c9ch8StepArrow)"
            />

            {/* =========================================================== */}
            {/* PANEL 2: RUTHERFORD'S GOLD FOIL EXPERIMENT (1911)           */}
            {/* =========================================================== */}
            <g transform="translate(280, 42)">
              <rect
                x="0"
                y="0"
                width="260"
                height="266"
                rx="4"
                className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <rect x="0" y="0" width="260" height="28" rx="4" fill="#1D4ED8" fillOpacity="0.10" />
              <text x="130" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
                2. RUTHERFORD GOLD FOIL (1911)
              </text>

              {/* Lead Source Box */}
              <rect x="10" y="106" width="32" height="36" rx="2" className="fill-stone-600 dark:fill-stone-500" />
              <text x="26" y="122" textAnchor="middle" className="fill-white font-mono text-[7px] font-bold">
                α
              </text>
              <text x="26" y="132" textAnchor="middle" className="fill-amber-200 font-mono text-[6.5px]">
                He²⁺
              </text>
              <text x="26" y="153" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7px]">
                Source
              </text>

              {/* Ultra-thin Gold Foil (3 atomic circles stacked vertically) */}
              <rect x="122" y="42" width="38" height="162" fill="#F59E0B" fillOpacity="0.10" stroke="#D97706" strokeWidth="0.9" strokeDasharray="3 2" />
              <text x="141" y="54" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                Au Foil
              </text>

              {/* 3 Gold Atoms with tiny nuclei */}
              {[84, 126, 168].map((ay, idx) => (
                <g key={`au-atom-${idx}`}>
                  <circle cx="141" cy={ay} r="18" fill="none" stroke="#1D4ED8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 2" />
                  {/* Tiny dense nucleus: Terracotta protons + Slate neutrons */}
                  <circle cx="140" cy={ay - 1} r="3.2" fill="#C2410C" />
                  <circle cx="142.5" cy={ay + 1} r="2.6" fill="#64748B" />
                </g>
              ))}

              {/* ZnS Detector Arc on Right */}
              <path
                d="M 226 52 A 76 76 0 0 1 226 196"
                fill="none"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.4"
              />
              <text x="242" y="126" transform="rotate(-90 242 126)" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.5px] font-bold">
                ZnS Screen
              </text>

              {/* (a) Straight-through undeflected rays (Most alpha particles) */}
              <line x1="44" y1="68" x2="220" y2="68" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#c9ch8AlphaArrow)" />
              <line x1="44" y1="104" x2="226" y2="104" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#c9ch8AlphaArrow)" />
              <line x1="44" y1="146" x2="226" y2="146" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#c9ch8AlphaArrow)" />
              <line x1="44" y1="184" x2="216" y2="184" stroke="#C2410C" strokeWidth="1.4" markerEnd="url(#c9ch8AlphaArrow)" />

              {/* (b) Small-angle deflection ray */}
              <path
                d="M 44 92 L 136 92 Q 146 92 158 84 L 214 54"
                fill="none"
                stroke="#EA580C"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                markerEnd="url(#c9ch8AlphaArrow)"
              />

              {/* (c) Rare 180-degree head-on rebound (1 in 12,000) */}
              <path
                d="M 44 125 L 133 125 C 136 125 136 131 131 131 L 60 131"
                fill="none"
                stroke="#C2410C"
                strokeWidth="2"
                markerEnd="url(#c9ch8AlphaArrow)"
              />

              {/* Compact observation callouts */}
              <text x="192" y="79" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7px] font-semibold">
                Straight (void)
              </text>
              <text x="195" y="48" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7px] font-bold">
                Small angle
              </text>
              <text x="86" y="140" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                180° (1 in 12,000)
              </text>

              {/* Bottom Summary Strip */}
              <text x="130" y="210" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                Dense Tiny Positive Nucleus
              </text>
              <line x1="16" y1="220" x2="244" y2="220" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
              <text x="130" y="236" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                Mostly empty space · r(nuc) ≈ 10⁻⁵ r(atom)
              </text>
              <text x="130" y="250" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-semibold">
                Drawback: Could not explain stability
              </text>
            </g>

            {/* Connecting arrow 2 -> 3 */}
            <line
              x1="543"
              y1="175"
              x2="557"
              y2="175"
              className="stroke-stone-400 dark:stroke-stone-500"
              strokeWidth="1.6"
              markerEnd="url(#c9ch8StepArrow)"
            />

            {/* =========================================================== */}
            {/* PANEL 3: BOHR'S DISCRETE SHELLS (1913)                      */}
            {/* =========================================================== */}
            <g transform="translate(562, 42)">
              <rect
                x="0"
                y="0"
                width="244"
                height="266"
                rx="4"
                className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <rect x="0" y="0" width="244" height="28" rx="4" fill="#047857" fillOpacity="0.10" />
              <text x="122" y="18" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[9.5px] font-bold">
                3. BOHR’S DISCRETE SHELLS (1913)
              </text>

              {/* Concentric Quantised Shells K, L, M, N */}
              <circle cx="116" cy="126" r="24" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
              <circle cx="116" cy="126" r="42" fill="none" stroke="#1D4ED8" strokeOpacity="0.8" strokeWidth="1.35" />
              <circle cx="116" cy="126" r="60" fill="none" stroke="#047857" strokeOpacity="0.8" strokeWidth="1.25" strokeDasharray="4 2" />
              <circle cx="116" cy="126" r="78" fill="none" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1.15" strokeDasharray="3 3" />

              {/* Central Nucleus (Terracotta protons + Slate neutrons) */}
              <circle cx="116" cy="126" r="11" fill="#C2410C" fillOpacity="0.18" stroke="#C2410C" strokeWidth="1.2" />
              <circle cx="113" cy="124" r="3.6" fill="#C2410C" />
              <circle cx="119" cy="124" r="3.4" fill="#64748B" />
              <circle cx="116" cy="129" r="3.6" fill="#C2410C" />
              <circle cx="112" cy="129" r="3" fill="#64748B" />

              {/* Cobalt Electrons positioned on discrete orbits */}
              {/* K-shell (2 e-) */}
              <circle cx="92" cy="126" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              <circle cx="140" cy="126" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              {/* L-shell sample e- */}
              <circle cx="116" cy="84" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              <circle cx="116" cy="168" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              <circle cx="74" cy="126" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              {/* M-shell sample e- */}
              <circle cx="73" cy="84" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />
              {/* N-shell sample e- */}
              <circle cx="62" cy="182" r="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.9" />

              {/* Clean right-hand shell ladder labels */}
              <line x1="138" y1="114" x2="174" y2="96" className="stroke-stone-400" strokeWidth="0.8" />
              <text x="177" y="99" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
                K (n=1)
              </text>

              <line x1="154" y1="112" x2="174" y2="114" className="stroke-stone-400" strokeWidth="0.8" />
              <text x="177" y="117" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
                L (n=2)
              </text>

              <line x1="172" y1="132" x2="180" y2="132" className="stroke-stone-400" strokeWidth="0.8" />
              <text x="182" y="135" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
                M (n=3)
              </text>

              <line x1="186" y1="154" x2="192" y2="154" className="stroke-stone-400" strokeWidth="0.8" />
              <text x="194" y="157" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px] font-bold">
                N (n=4)
              </text>

              {/* Bottom Summary Strip */}
              <text x="122" y="210" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
                Non-Radiating Stationary Orbits
              </text>
              <line x1="16" y1="220" x2="228" y2="220" className="stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
              <text x="122" y="236" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                Max capacity = 2n² (2, 8, 18, 32)
              </text>
              <text x="122" y="250" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-semibold">
                Explained atomic stability cleanly
              </text>
            </g>
          </svg>
        </div>

        <figcaption className="mt-3 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
          From Thomson’s uniform positive sphere (1897) to Rutherford’s nuclear discovery via gold-foil <MathTex tex="\alpha" />-scattering (1911) to Bohr’s quantized stationary shells <MathTex tex="K, L, M, N" /> (1913) that resolved atomic stability.
        </figcaption>
      </figure>

      {/* ===================================================================== */}
      {/* PLATE II: ISOTOPES VS. ISOBARS VISUAL COMPARISON                      */}
      {/* ===================================================================== */}
      <figure className="max-w-full overflow-hidden border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              Curatorial Plate II · Nuclear Classification
            </p>
            <h4 className="font-serif text-base sm:text-lg text-[#1A1918] dark:text-[#F5F3EF]">
              Isotopes of Hydrogen vs. Isobars (Argon-40 &amp; Calcium-40)
            </h4>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
            SAME Z vs. SAME A = 40
          </span>
        </div>

        <div className="w-full max-w-full">
          <svg
            viewBox="0 0 820 300"
            className="w-full max-w-full h-auto block"
            role="img"
            aria-label="Visual nuclear comparison of Hydrogen isotopes Protium, Deuterium, and Tritium versus Isobars Argon-40 and Calcium-40"
          >
            {/* =========================================================== */}
            {/* LEFT HALF: ISOTOPES OF HYDROGEN (SAME Z = 1, DIFFERENT A)   */}
            {/* =========================================================== */}
            <g transform="translate(14, 14)">
              <rect
                x="0"
                y="0"
                width="414"
                height="272"
                rx="4"
                className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <rect x="0" y="0" width="414" height="30" rx="4" fill="#1D4ED8" fillOpacity="0.10" />
              <text x="207" y="19" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[10px] font-bold">
                (a) ISOTOPES OF HYDROGEN · SAME Z = 1, DIFFERENT A
              </text>

              {/* 1. Protium 1H */}
              <g transform="translate(16, 44)">
                <rect x="0" y="0" width="118" height="170" rx="4" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="59" y="19" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                  Protium (¹₁H)
                </text>
                {/* K-shell orbit */}
                <circle cx="59" cy="76" r="36" fill="none" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
                {/* 1 Electron */}
                <circle cx="59" cy="40" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1" />
                {/* Nucleus: 1p, 0n */}
                <circle cx="59" cy="76" r="8" fill="#C2410C" />
                <text x="59" y="79" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                  p⁺
                </text>
                <text x="59" y="132" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                  1 p⁺ · 0 n⁰
                </text>
                <text x="59" y="146" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px]">
                  1 e⁻ (K = 1)
                </text>
                <text x="59" y="160" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                  Z = 1 · A = 1
                </text>
              </g>

              {/* 2. Deuterium 2H */}
              <g transform="translate(148, 44)">
                <rect x="0" y="0" width="118" height="170" rx="4" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="59" y="19" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                  Deuterium (²₁H)
                </text>
                <circle cx="59" cy="76" r="36" fill="none" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
                <circle cx="59" cy="40" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1" />
                {/* Nucleus: 1p, 1n */}
                <circle cx="52" cy="76" r="7.5" fill="#C2410C" />
                <text x="52" y="79" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">
                  p⁺
                </text>
                <circle cx="66" cy="76" r="7.5" fill="#64748B" />
                <text x="66" y="79" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">
                  n⁰
                </text>
                <text x="59" y="132" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                  1 p⁺ · 1 n⁰
                </text>
                <text x="59" y="146" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px]">
                  1 e⁻ (K = 1)
                </text>
                <text x="59" y="160" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                  Z = 1 · A = 2
                </text>
              </g>

              {/* 3. Tritium 3H */}
              <g transform="translate(280, 44)">
                <rect x="0" y="0" width="118" height="170" rx="4" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="59" y="19" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                  Tritium (³₁H)
                </text>
                <circle cx="59" cy="76" r="36" fill="none" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="3 2" />
                <circle cx="59" cy="40" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1" />
                {/* Nucleus: 1p, 2n */}
                <circle cx="59" cy="70" r="7.2" fill="#C2410C" />
                <text x="59" y="73" textAnchor="middle" className="fill-white font-mono text-[7px] font-bold">
                  p⁺
                </text>
                <circle cx="51" cy="82" r="7.2" fill="#64748B" />
                <text x="51" y="85" textAnchor="middle" className="fill-white font-mono text-[7px] font-bold">
                  n⁰
                </text>
                <circle cx="67" cy="82" r="7.2" fill="#64748B" />
                <text x="67" y="85" textAnchor="middle" className="fill-white font-mono text-[7px] font-bold">
                  n⁰
                </text>
                <text x="59" y="132" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                  1 p⁺ · 2 n⁰
                </text>
                <text x="59" y="146" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px]">
                  1 e⁻ (K = 1)
                </text>
                <text x="59" y="160" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px] font-semibold">
                  Z = 1 · A = 3
                </text>
              </g>

              {/* Footer takeaway */}
              <rect x="16" y="226" width="382" height="34" rx="3" fill="#047857" fillOpacity="0.08" />
              <text x="207" y="241" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold">
                Identical Chemical Properties (all have Z = 1, 1 valence e⁻)
              </text>
              <text x="207" y="253" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px]">
                Only neutron count (0, 1, 2) &amp; physical properties (mass, density) differ
              </text>
            </g>

            {/* =========================================================== */}
            {/* RIGHT HALF: ISOBARS (DIFFERENT Z, SAME A = 40)              */}
            {/* =========================================================== */}
            <g transform="translate(442, 14)">
              <rect
                x="0"
                y="0"
                width="364"
                height="272"
                rx="4"
                className="fill-white dark:fill-[#1A1C21] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
                strokeWidth="1.2"
              />
              <rect x="0" y="0" width="364" height="30" rx="4" fill="#C2410C" fillOpacity="0.10" />
              <text x="182" y="19" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
                (b) ISOBARS · DIFFERENT Z, SAME A = 40
              </text>

              {/* Argon-40 */}
              <g transform="translate(16, 44)">
                <rect x="0" y="0" width="158" height="170" rx="4" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="79" y="19" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                  Argon (⁴⁰₁₈Ar)
                </text>

                {/* 3 shells: K=2, L=8, M=8 */}
                <circle cx="79" cy="76" r="24" fill="none" stroke="#1D4ED8" strokeOpacity="0.5" strokeWidth="1.1" />
                <circle cx="79" cy="76" r="34" fill="none" stroke="#1D4ED8" strokeOpacity="0.7" strokeWidth="1.1" />
                <circle cx="79" cy="76" r="44" fill="none" stroke="#047857" strokeWidth="1.35" />

                {/* Nucleus badge */}
                <circle cx="79" cy="76" r="16" fill="#C2410C" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1.2" />
                <text x="79" y="73" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                  18 p⁺
                </text>
                <text x="79" y="84" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px] font-bold">
                  22 n⁰
                </text>

                {/* Sample outer electrons */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={`ar-${deg}`}
                      cx={79 + 44 * Math.cos(rad)}
                      cy={76 + 44 * Math.sin(rad)}
                      r="2.6"
                      fill="#1D4ED8"
                    />
                  );
                })}

                <text x="79" y="135" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-semibold">
                  Shells: 2, 8, 8 (Inert Gas)
                </text>
                <text x="79" y="149" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                  Z = 18 · Valency = 0
                </text>
                <text x="79" y="162" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                  A = 18 + 22 = 40
                </text>
              </g>

              {/* Calcium-40 */}
              <g transform="translate(190, 44)">
                <rect x="0" y="0" width="158" height="170" rx="4" className="fill-[#FBF9F6] dark:fill-[#121316] stroke-[#E7E4DF] dark:stroke-[#2E323B]" strokeWidth="1" />
                <text x="79" y="19" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[9.5px] font-bold">
                  Calcium (⁴⁰₂₀Ca)
                </text>

                {/* 4 shells: K=2, L=8, M=8, N=2 */}
                <circle cx="79" cy="76" r="22" fill="none" stroke="#1D4ED8" strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="79" cy="76" r="30" fill="none" stroke="#1D4ED8" strokeOpacity="0.6" strokeWidth="1" />
                <circle cx="79" cy="76" r="38" fill="none" stroke="#1D4ED8" strokeOpacity="0.75" strokeWidth="1.1" />
                <circle cx="79" cy="76" r="46" fill="none" stroke="#C2410C" strokeWidth="1.35" strokeDasharray="3 2" />

                {/* Nucleus badge */}
                <circle cx="79" cy="76" r="16" fill="#C2410C" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1.2" />
                <text x="79" y="73" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7.5px] font-bold">
                  20 p⁺
                </text>
                <text x="79" y="84" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px] font-bold">
                  20 n⁰
                </text>

                {/* 2 outer valence electrons on N-shell */}
                <circle cx="33" cy="76" r="3.4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.8" />
                <circle cx="125" cy="76" r="3.4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="0.8" />

                <text x="79" y="135" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-semibold">
                  Shells: 2, 8, 8, 2 (Metal)
                </text>
                <text x="79" y="149" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
                  Z = 20 · Valency = 2
                </text>
                <text x="79" y="162" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                  A = 20 + 20 = 40
                </text>
              </g>

              {/* Footer takeaway */}
              <rect x="16" y="226" width="332" height="34" rx="3" fill="#C2410C" fillOpacity="0.08" />
              <text x="182" y="241" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold">
                Different Chemical Properties (Z = 18 vs. Z = 20)
              </text>
              <text x="182" y="253" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px]">
                Only total nucleon sum (p⁺ + n⁰ = 40) is identical
              </text>
            </g>
          </svg>
        </div>

        <figcaption className="mt-3 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
          <strong>Memory Anchor:</strong> Iso-to<em>p</em>es share the same <strong>protons (<MathTex tex="Z" />)</strong> and identical chemical behaviour (<MathTex tex="{}^{1}_{1}\text{H}, {}^{2}_{1}\text{H}, {}^{3}_{1}\text{H}" />), whereas Iso-b<em>a</em>rs share the same <strong>mass number (<MathTex tex="A = 40" />)</strong> across different elements (<MathTex tex="{}^{40}_{18}\text{Ar}" /> and <MathTex tex="{}^{40}_{20}\text{Ca}" />).
        </figcaption>
      </figure>
    </div>
  );
};

