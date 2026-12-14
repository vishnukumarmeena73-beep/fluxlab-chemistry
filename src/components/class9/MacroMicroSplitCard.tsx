import React from 'react';
import { MacroMicroDiagramKey, MacroMicroFigure } from '../../types/chemistry';
import { ExamKeywordText } from './ExamKeywordText';

interface MacroMicroSplitCardProps {
  figures: MacroMicroFigure[];
}

const MicroParticleSVG: React.FC<{ diagramKey: MacroMicroDiagramKey }> = ({ diagramKey }) => {
  switch (diagramKey) {
    case 'salt-dissolution-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Microscopic view of hydrated Na+ and Cl- ions in water">
          {/* Subtle solvent matrix dots */}
          {[
            [36, 38], [88, 28], [148, 34], [210, 26], [272, 36], [326, 44],
            [42, 96], [108, 102], [176, 92], [244, 106], [312, 98],
            [52, 162], [122, 158], [192, 166], [262, 154], [320, 162],
          ].map(([cx, cy], idx) => (
            <g key={idx} opacity="0.45">
              <circle cx={cx} cy={cy} r="5" fill="#64748B" />
              <circle cx={cx - 5} cy={cy + 4} r="2.3" fill="#94A3B8" />
              <circle cx={cx + 5} cy={cy + 4} r="2.3" fill="#94A3B8" />
            </g>
          ))}
          {/* Light beam passing straight through without scattering */}
          <line x1="12" y1="100" x2="348" y2="100" stroke="#D97706" strokeWidth="2.2" strokeDasharray="6 4" opacity="0.7" />
          <polygon points="348,100 338,95 338,105" fill="#D97706" opacity="0.7" />
          <text x="20" y="88" className="fill-amber-700 dark:fill-amber-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Light ray (λ ≈ 500 nm) — undeflected
          </text>
          {/* Na+ Cations (#C2410C Terracotta) */}
          {[
            [74, 62], [164, 134], [248, 66], [296, 134],
          ].map(([cx, cy], idx) => (
            <g key={`na-${idx}`}>
              <circle cx={cx} cy={cy} r="10.5" fill="#C2410C" />
              <text x={cx} y={cy + 3.2} textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                Na⁺
              </text>
            </g>
          ))}
          {/* Cl- Anions (#1D4ED8 Cobalt) */}
          {[
            [128, 64], [84, 138], [216, 134], [308, 66],
          ].map(([cx, cy], idx) => (
            <g key={`cl-${idx}`}>
              <circle cx={cx} cy={cy} r="12" fill="#1D4ED8" />
              <text x={cx} y={cy + 3.2} textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                Cl⁻
              </text>
            </g>
          ))}
          <text x="180" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Ion diameter &lt; 1 nm — uniform true solution
          </text>
        </svg>
      );

    case 'alum-coagulation-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Al3+ cations neutralizing negatively charged clay colloids">
          {/* Left panel: Repelling negative clay colloids */}
          <text x="86" y="20" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            BEFORE ALUM (REPULSION)
          </text>
          {[
            [52, 66], [116, 58], [84, 108], [46, 136], [122, 132],
          ].map(([cx, cy], idx) => (
            <g key={`clay-${idx}`}>
              <circle cx={cx} cy={cy} r="13" fill="#1D4ED8" fillOpacity="0.16" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                Clay⁻
              </text>
            </g>
          ))}
          {/* Divider arrow */}
          <line x1="168" y1="30" x2="168" y2="176" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 154 96 L 184 96" stroke="#C2410C" strokeWidth="2" />
          <polygon points="187,96 179,91 179,101" fill="#C2410C" />
          <text x="170" y="84" textAnchor="middle" fill="#C2410C" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            +Al³⁺
          </text>

          {/* Right panel: Neutralized floc settling */}
          <text x="272" y="20" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            AFTER ALUM (COAGULATION)
          </text>
          {/* Clear supernatant top */}
          <text x="272" y="54" textAnchor="middle" className="fill-stone-400 dark:fill-stone-500" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Clear water above
          </text>
          {/* Settling arrow */}
          <line x1="272" y1="68" x2="272" y2="104" stroke="#64748B" strokeWidth="1.6" />
          <polygon points="272,110 267,101 277,101" fill="#64748B" />
          {/* Neutralized floc cluster at bottom */}
          <g transform="translate(222, 126)">
            <circle cx="24" cy="24" r="14" fill="#64748B" fillOpacity="0.3" stroke="#64748B" strokeWidth="1.4" />
            <circle cx="50" cy="28" r="15" fill="#64748B" fillOpacity="0.3" stroke="#64748B" strokeWidth="1.4" />
            <circle cx="76" cy="24" r="14" fill="#64748B" fillOpacity="0.3" stroke="#64748B" strokeWidth="1.4" />
            <circle cx="38" cy="14" r="7.5" fill="#C2410C" />
            <text x="38" y="16.8" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="JetBrains Mono, monospace">Al³⁺</text>
            <circle cx="64" cy="16" r="7.5" fill="#C2410C" />
            <text x="64" y="18.8" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="JetBrains Mono, monospace">Al³⁺</text>
            <circle cx="24" cy="24" r="5" fill="#1D4ED8" />
            <circle cx="50" cy="30" r="5" fill="#1D4ED8" />
            <circle cx="76" cy="24" r="5" fill="#1D4ED8" />
          </g>
          <text x="272" y="189" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Neutralized heavy clay flocs settle
          </text>
        </svg>
      );

    case 'gold-foil-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Rutherford gold foil atomic scattering diagram">
          {/* Sparse Cobalt Electron Space */}
          <circle cx="205" cy="100" r="76" fill="#1D4ED8" fillOpacity="0.06" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="4 4" />
          {[
            [156, 54], [256, 58], [150, 142], [254, 146], [205, 28], [205, 172],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#1D4ED8" />
          ))}

          {/* Tiny Dense Gold Nucleus (Terracotta protons + Slate neutrons) */}
          <g transform="translate(205, 100)">
            <circle cx="-4" cy="-3" r="4.5" fill="#C2410C" />
            <circle cx="4" cy="-2" r="4.5" fill="#64748B" />
            <circle cx="-2" cy="4" r="4.5" fill="#64748B" />
            <circle cx="4" cy="4" r="4.5" fill="#C2410C" />
            <circle cx="0" cy="0" r="4.5" fill="#C2410C" />
          </g>

          {/* Undeflected alpha rays (top & bottom) */}
          <line x1="18" y1="42" x2="342" y2="42" stroke="#C2410C" strokeWidth="1.8" />
          <polygon points="344,42 335,38 335,46" fill="#C2410C" />

          <line x1="18" y1="158" x2="342" y2="158" stroke="#C2410C" strokeWidth="1.8" />
          <polygon points="344,158 335,154 335,162" fill="#C2410C" />

          {/* Slightly deflected ray */}
          <path d="M 18 76 L 195 76 Q 212 76 232 62 L 336 22" fill="none" stroke="#C2410C" strokeWidth="1.8" />
          <polygon points="340,20 330,20 334,27" fill="#C2410C" />

          {/* 180-degree rebounded ray (1 in 12,000) */}
          <path d="M 18 100 L 182 100 Q 190 100 182 108 L 40 112" fill="none" stroke="#C2410C" strokeWidth="2.2" strokeDasharray="4 2" />
          <polygon points="35,112 44,107 44,117" fill="#C2410C" />

          <text x="18" y="28" fill="#C2410C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            α-particles (He²⁺)
          </text>
          <text x="64" y="128" fill="#C2410C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            1 in 12,000 rebounds 180°
          </text>
          <text x="205" y="191" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Dense +ve nucleus · 99.99% empty electron volume
          </text>
        </svg>
      );

    case 'chlorine-isotopes-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Comparison of Chlorine-35 and Chlorine-37 isotopes">
          {/* Left: Cl-35 */}
          <g transform="translate(95, 96)">
            <circle cx="0" cy="0" r="62" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.5" />
            <circle cx="0" cy="0" r="44" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.65" />
            <circle cx="0" cy="0" r="26" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.8" />
            {/* Valence electrons preview */}
            {[0, 51, 102, 154, 205, 257, 308].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return <circle key={deg} cx={Math.cos(rad) * 62} cy={Math.sin(rad) * 62} r="3.2" fill="#1D4ED8" />;
            })}
            <circle cx="0" cy="0" r="18" fill="#C2410C" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1.6" />
            <text x="0" y="-2" textAnchor="middle" fill="#C2410C" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              17 p⁺
            </text>
            <text x="0" y="9" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              18 n⁰
            </text>
          </g>
          <text x="95" y="20" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ³⁵₁₇Cl · 75% Abundance
          </text>
          <text x="95" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Shells: 2, 8, 7 (Valency 1)
          </text>

          {/* Divider */}
          <line x1="180" y1="24" x2="180" y2="176" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right: Cl-37 */}
          <g transform="translate(265, 96)">
            <circle cx="0" cy="0" r="62" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.5" />
            <circle cx="0" cy="0" r="44" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.65" />
            <circle cx="0" cy="0" r="26" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.8" />
            {[0, 51, 102, 154, 205, 257, 308].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return <circle key={deg} cx={Math.cos(rad) * 62} cy={Math.sin(rad) * 62} r="3.2" fill="#1D4ED8" />;
            })}
            <circle cx="0" cy="0" r="19" fill="#64748B" fillOpacity="0.22" stroke="#C2410C" strokeWidth="1.6" />
            <text x="0" y="-2" textAnchor="middle" fill="#C2410C" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              17 p⁺
            </text>
            <text x="0" y="9" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              20 n⁰
            </text>
          </g>
          <text x="265" y="20" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ³⁷₁₇Cl · 25% Abundance
          </text>
          <text x="265" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Shells: 2, 8, 7 (Valency 1)
          </text>
        </svg>
      );

    case 'sealed-flask-conservation-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Atom conservation during BaCl2 and Na2SO4 reaction">
          {/* Reactants box */}
          <rect x="16" y="34" width="136" height="122" rx="4" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="84" y="24" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            REACTANTS (112.40 g)
          </text>
          {/* BaCl2 pair */}
          <circle cx="52" cy="70" r="12" fill="#C2410C" />
          <text x="52" y="73" textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="JetBrains Mono, monospace">Ba²⁺</text>
          <circle cx="80" cy="60" r="9" fill="#1D4ED8" />
          <text x="80" y="63" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Cl⁻</text>
          <circle cx="80" cy="82" r="9" fill="#1D4ED8" />
          <text x="80" y="85" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Cl⁻</text>
          {/* Na2SO4 group */}
          <circle cx="116" cy="126" r="13.5" fill="#1D4ED8" />
          <text x="116" y="129" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">SO₄²⁻</text>
          <circle cx="84" cy="118" r="9" fill="#C2410C" />
          <text x="84" y="121" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Na⁺</text>
          <circle cx="84" cy="138" r="9" fill="#C2410C" />
          <text x="84" y="141" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Na⁺</text>

          {/* Center conservation arrow */}
          <path d="M 162 95 L 194 95" stroke="#64748B" strokeWidth="2" />
          <polygon points="198,95 190,90 190,100" fill="#64748B" />
          <text x="180" y="84" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            SWAP
          </text>

          {/* Products box */}
          <rect x="208" y="34" width="136" height="122" rx="4" fill="none" stroke="#64748B" strokeWidth="1.2" />
          <text x="276" y="24" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            PRODUCTS (112.40 g)
          </text>
          {/* BaSO4 precipitate */}
          <rect x="220" y="48" width="112" height="44" rx="3" fill="#64748B" fillOpacity="0.12" />
          <circle cx="256" cy="70" r="12" fill="#C2410C" />
          <text x="256" y="73" textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="JetBrains Mono, monospace">Ba²⁺</text>
          <circle cx="286" cy="70" r="13.5" fill="#1D4ED8" />
          <text x="286" y="73" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">SO₄²⁻</text>
          {/* 2 NaCl aqueous */}
          <circle cx="242" cy="126" r="9" fill="#C2410C" />
          <text x="242" y="129" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Na⁺</text>
          <circle cx="262" cy="126" r="9" fill="#1D4ED8" />
          <text x="262" y="129" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Cl⁻</text>

          <circle cx="294" cy="126" r="9" fill="#C2410C" />
          <text x="294" y="129" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Na⁺</text>
          <circle cx="314" cy="126" r="9" fill="#1D4ED8" />
          <text x="314" y="129" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Cl⁻</text>

          <text x="180" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
            Count check: 1 Ba²⁺ · 2 Na⁺ · 2 Cl⁻ · 1 SO₄²⁻ on BOTH sides
          </text>
        </svg>
      );

    case 'ionic-vs-covalent-micro':
      return (
        <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Ionic NaCl crystal lattice versus discrete covalent H2O molecules">
          {/* Left: NaCl Lattice */}
          <text x="90" y="22" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            IONIC LATTICE (NaCl)
          </text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const cx = 44 + c * 46;
              const cy = 54 + r * 42;
              const isCation = (r + c) % 2 === 0;
              return (
                <g key={`lat-${r}-${c}`}>
                  {c < 2 && <line x1={cx} y1={cy} x2={cx + 46} y2={cy} stroke="#64748B" strokeWidth="1.2" opacity="0.6" />}
                  {r < 2 && <line x1={cx} y1={cy} x2={cx} y2={cy + 42} stroke="#64748B" strokeWidth="1.2" opacity="0.6" />}
                  <circle cx={cx} cy={cy} r={isCation ? 10 : 12.5} fill={isCation ? '#C2410C' : '#1D4ED8'} />
                  <text x={cx} y={cy + 3} textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    {isCation ? 'Na⁺' : 'Cl⁻'}
                  </text>
                </g>
              );
            })
          )}
          <text x="90" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Formula Unit Mass = 58.5 u
          </text>

          {/* Divider */}
          <line x1="180" y1="20" x2="180" y2="182" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right: Discrete H2O Molecules */}
          <text x="270" y="22" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            COVALENT MOLECULES (H₂O)
          </text>
          {[
            [236, 66], [306, 86], [250, 134],
          ].map(([cx, cy], idx) => (
            <g key={`h2o-${idx}`}>
              <line x1={cx} y1={cy} x2={cx - 16} y2={cy + 13} stroke="#64748B" strokeWidth="2" />
              <line x1={cx} y1={cy} x2={cx + 16} y2={cy + 13} stroke="#64748B" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="11" fill="#1D4ED8" />
              <text x={cx} y={cy + 3.2} textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                O
              </text>
              <circle cx={cx - 16} cy={cy + 13} r="7" fill="#C2410C" />
              <text x={cx - 16} y={cy + 15.6} textAnchor="middle" fill="#FFF" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                H
              </text>
              <circle cx={cx + 16} cy={cy + 13} r="7" fill="#C2410C" />
              <text x={cx + 16} y={cy + 15.6} textAnchor="middle" fill="#FFF" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                H
              </text>
            </g>
          ))}
          <text x="270" y="182" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Molecular Mass = 18 u
          </text>
        </svg>
      );
  }
};

export const MacroMicroSplitCard: React.FC<MacroMicroSplitCardProps> = ({ figures }) => {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
          MACRO-TO-MICRO CURATORIAL PLATES
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 inline-block rounded-full bg-[#C2410C]" /> Protons / Cations
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 inline-block rounded-full bg-[#1D4ED8]" /> Electrons / Anions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 inline-block rounded-full bg-[#64748B]" /> Neutrons / Neutral
          </span>
        </div>
      </div>

      <div className="space-y-5">
        {figures.map((fig) => (
          <figure
            key={fig.id}
            className="max-w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]"
          >
            {/* Left Macro Placard */}
            <div className="md:col-span-5 p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E7E4DF] dark:border-[#2E323B] min-w-0">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
                  {fig.figureNumber} · MACROSCOPIC VIEW
                </div>
                <h4 className="mt-1.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  <ExamKeywordText text={fig.macroTitle} active={false} />
                </h4>
                <div className="mt-1 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <ExamKeywordText text={fig.macroContext} active={false} />
                </div>
                <p className="mt-3 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <ExamKeywordText text={fig.macroObservation} active={false} />
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5">
                {fig.legendItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] font-mono text-stone-600 dark:text-stone-300">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>
                      <ExamKeywordText text={item.label} active={false} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Micro Particle View */}
            <div className="md:col-span-7 p-4 sm:p-6 bg-[#FFFFFF] dark:bg-[#1B1D22] flex flex-col justify-between min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold mb-2">
                MICROSCOPIC PARTICLE MODEL · <ExamKeywordText text={fig.microTitle} active={false} />
              </div>
              <div className="my-1 w-full max-w-full">
                <MicroParticleSVG diagramKey={fig.diagramKey} />
              </div>
              <figcaption className="mt-3 pt-2.5 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-600 dark:text-stone-300 leading-relaxed">
                <ExamKeywordText text={fig.microCaption} active={false} />
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
};
