import React, { useState } from 'react';
import { MathTex } from '../MathTex';

const MICELLE_STEPS = [
  {
    step: 1,
    tab: '01. Soap in Water',
    title: 'Amphipathic Soap Molecules Orient at the Water Interface',
    caption:
      'Each soap molecule (R—COO⁻Na⁺) has two opposite ends: a long non-polar hydrophobic hydrocarbon tail (oil-loving, water-fearing) and a polar hydrophilic carboxylate head (—COO⁻Na⁺, water-loving).',
  },
  {
    step: 2,
    tab: '02. Tails Attach to Grease',
    title: 'Hydrophobic Hydrocarbon Tails Anchor Inside the Oil Droplet',
    caption:
      'When soap contacts a greasy fabric stain, the hydrophobic tails dissolve directly into the oily dirt droplet while the ionic —COO⁻Na⁺ heads remain outside in the surrounding water.',
  },
  {
    step: 3,
    tab: '03. Spherical Micelle Lifts Dirt',
    title: 'Charged Micelle Emulsifies & Lifts Grease Away on Rinsing',
    caption:
      'Soap molecules form a spherical colloidal cluster (micelle) trapping grease at its core. Mutual repulsion between negatively charged —COO⁻ outer shells prevents clumping so water rinses the dirt away cleanly.',
  },
];

export const MicelleActionWidget: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const current = MICELLE_STEPS[step - 1];

  return (
    <div className="space-y-4">
      <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#047857] dark:text-emerald-400 font-semibold">
              INLINE COLLOIDAL MECHANISM · CH. 4 CLEANSING ACTION OF SOAP
            </div>
            <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              3-Step Soap Micelle Formation Visualizer
            </h4>
          </div>
          <span className="text-xs font-mono text-stone-500">Step {step} of 3</span>
        </div>

        {/* 3-Step Toggle Buttons */}
        <div className="flex flex-wrap gap-2">
          {MICELLE_STEPS.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStep(s.step)}
              className={`px-3.5 py-2 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                step === s.step
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              {s.tab}
            </button>
          ))}
        </div>

        {/* Interactive SVG Stage */}
        <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 overflow-x-auto">
          <svg
            viewBox="0 0 560 205"
            className="w-full min-w-[460px] h-auto"
            role="img"
            aria-label={current.title}
          >
            {/* Water background tint */}
            <rect x="12" y="16" width="536" height="172" rx="4" fill="#1D4ED8" fillOpacity="0.06" stroke="#94A3B8" strokeWidth="1" />
            <text x="26" y="34" className="fill-blue-700 dark:fill-blue-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              AQUEOUS MEDIUM (H₂O)
            </text>

            {/* STEP 1: Single detailed soap molecule + free floating molecules */}
            {step === 1 && (
              <g>
                {/* Detailed Anatomy of 1 Soap Molecule */}
                <path
                  d="M 110 105 L 130 95 L 150 115 L 170 95 L 190 115 L 210 95 L 230 115 L 250 95 L 270 115 L 290 105"
                  fill="none"
                  stroke="#C2410C"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="308" cy="105" r="18" fill="#1D4ED8" />
                <text x="308" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  COO⁻
                </text>
                <text x="308" y="114" textAnchor="middle" fill="#DBEAFE" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  Na⁺
                </text>

                {/* Labels & Callouts */}
                <line x1="195" y1="90" x2="195" y2="62" stroke="#C2410C" strokeWidth="1.2" strokeDasharray="3 2" />
                <text x="195" y="54" textAnchor="middle" fill="#C2410C" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Hydrophobic Hydrocarbon Tail (Oil-Soluble)
                </text>

                <line x1="308" y1="126" x2="355" y2="154" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="3 2" />
                <text x="360" y="164" textAnchor="start" fill="#1D4ED8" className="dark:fill-blue-400" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Hydrophilic Ionic Head (—COO⁻Na⁺, Water-Soluble)
                </text>

                {/* Extra smaller soap molecules floating */}
                {[
                  [440, 62], [472, 102],
                ].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x}, ${y}) rotate(${i === 0 ? -20 : 15})`}>
                    <path d="M -32 0 L -22 -6 L -12 6 L -2 -6 L 8 0" fill="none" stroke="#C2410C" strokeWidth="2" />
                    <circle cx="15" cy="0" r="6.5" fill="#1D4ED8" />
                  </g>
                ))}
              </g>
            )}

            {/* STEP 2: Hydrophobic tails attach to grease on cloth */}
            {step === 2 && (
              <g>
                {/* Cloth / fabric weave at bottom */}
                <rect x="24" y="152" width="512" height="24" fill="#64748B" fillOpacity="0.22" stroke="#64748B" strokeWidth="1.2" />
                <text x="280" y="168" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  FABRIC SURFACE
                </text>

                {/* Oil / Grease stain dome on fabric */}
                <path d="M 210 152 Q 280 78 350 152 Z" fill="#D97706" fillOpacity="0.72" stroke="#B45309" strokeWidth="1.6" />
                <text x="280" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  GREASE / OIL
                </text>

                {/* Soap molecules embedding tails into the grease dome */}
                {[-65, -42, -18, 8, 32, 56].map((deg, idx) => {
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const innerX = 280 + Math.cos(rad) * 32;
                  const innerY = 142 + Math.sin(rad) * 32;
                  const outerX = 280 + Math.cos(rad) * 84;
                  const outerY = 142 + Math.sin(rad) * 84;
                  return (
                    <g key={idx}>
                      <line x1={innerX} y1={innerY} x2={outerX} y2={outerY} stroke="#C2410C" strokeWidth="2.4" strokeDasharray="5 2" />
                      <circle cx={outerX} cy={outerY} r="8" fill="#1D4ED8" />
                      <text x={outerX} y={outerY + 3} textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="JetBrains Mono, monospace">−</text>
                    </g>
                  );
                })}

                <text x="112" y="76" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Hydrophobic tails pierce oil
                </text>
                <text x="448" y="76" textAnchor="middle" fill="#1D4ED8" className="dark:fill-blue-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Ionic heads stay in water
                </text>
              </g>
            )}

            {/* STEP 3: Spherical Micelle lifted off clean fabric */}
            {step === 3 && (
              <g>
                {/* Clean Fabric at Bottom */}
                <rect x="24" y="160" width="512" height="18" fill="#047857" fillOpacity="0.16" stroke="#047857" strokeWidth="1.2" />
                <text x="280" y="172.5" textAnchor="middle" fill="#047857" className="dark:fill-emerald-400" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  CLEAN FABRIC (OIL LIFTED INTO EMULSION)
                </text>

                {/* Spherical Micelle floating in water */}
                <g transform="translate(280, 92)">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * Math.PI * 2;
                    const x1 = Math.cos(angle) * 20;
                    const y1 = Math.sin(angle) * 20;
                    const x2 = Math.cos(angle) * 52;
                    const y2 = Math.sin(angle) * 52;
                    return (
                      <g key={i}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C2410C" strokeWidth="2.2" />
                        <circle cx={x2} cy={y2} r="7.5" fill="#1D4ED8" />
                        <text x={x2} y={y2 + 2.8} textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="JetBrains Mono, monospace">−</text>
                      </g>
                    );
                  })}
                  <circle cx="0" cy="0" r="22" fill="#D97706" stroke="#B45309" strokeWidth="1.5" />
                  <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                    OIL
                  </text>
                </g>

                <text x="115" y="96" textAnchor="middle" fill="#1D4ED8" className="dark:fill-blue-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Outer —COO⁻Na⁺ shell
                </text>
                <text x="448" y="90" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  Emulsified Micelle
                </text>
                <text x="448" y="105" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  Rinses away in water
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="p-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1">
          <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            {current.title}
          </div>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            {current.caption}
          </p>
        </div>
      </div>

      {/* Compact Esterification vs. Saponification Board Comparison Card */}
      <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22]">
        <div className="px-5 py-3 bg-[#F4F1EA] dark:bg-[#23262E] border-b border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
          ESTERIFICATION vs. SAPONIFICATION · TWIN BOARD EQUATIONS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E7E4DF] dark:divide-[#2E323B]">
          <div className="p-5 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              Esterification (Acid + Alcohol → Ester)
            </div>
            <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
              <MathTex
                tex={'\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}'}
                block
              />
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
              Produces sweet fruity-smelling ethyl ethanoate used in perfumes and flavouring agents; conc. H₂SO₄ acts as catalyst &amp; dehydrating agent.
            </p>
          </div>

          <div className="p-5 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
              Saponification (Ester + Alkali → Soap Salt + Alcohol)
            </div>
            <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
              <MathTex
                tex={'\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}'}
                block
              />
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
              Alkaline hydrolysis of an ester with NaOH regenerates ethanol and sodium ethanoate — the foundational reaction for commercial soap making.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
