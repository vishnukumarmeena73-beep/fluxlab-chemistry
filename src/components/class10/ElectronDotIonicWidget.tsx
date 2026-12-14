import React, { useState } from 'react';
import { MathTex } from '../MathTex';

type IonicCompoundId = 'nacl' | 'mgcl2' | 'na2o' | 'mgo';

interface IonicDotSpec {
  id: IonicCompoundId;
  formulaLabel: string;
  name: string;
  metalConfig: string;
  nonMetalConfig: string;
  transferNote: string;
  ionicLatex: string;
}

const IONIC_SPECS: IonicDotSpec[] = [
  {
    id: 'nacl',
    formulaLabel: 'NaCl',
    name: 'Sodium Chloride',
    metalConfig: 'Na (2, 8, 1) → Na⁺ (2, 8) + 1e⁻',
    nonMetalConfig: 'Cl (2, 8, 7) + 1e⁻ → Cl⁻ (2, 8, 8)',
    transferNote: 'Sodium transfers its single M-shell valence electron to Chlorine, forming an electrostatic Na⁺Cl⁻ ion pair.',
    ionicLatex: '\\text{Na}^+\\,[:\\!\\ddot{\\text{Cl}}\\!:]^- \\quad \\longrightarrow \\quad \\text{NaCl}',
  },
  {
    id: 'mgcl2',
    formulaLabel: 'MgCl₂',
    name: 'Magnesium Chloride',
    metalConfig: 'Mg (2, 8, 2) → Mg²⁺ (2, 8) + 2e⁻',
    nonMetalConfig: '2 Cl (2, 8, 7) + 2e⁻ → 2 Cl⁻ (2, 8, 8)',
    transferNote: 'One Magnesium atom donates 1 valence electron to EACH of two Chlorine atoms to complete all octets.',
    ionicLatex: '\\text{Mg}^{2+}\\,\\bigl[:\\!\\ddot{\\text{Cl}}\\!:\\bigr]^-_2 \\quad \\longrightarrow \\quad \\text{MgCl}_2',
  },
  {
    id: 'na2o',
    formulaLabel: 'Na₂O',
    name: 'Sodium Oxide',
    metalConfig: '2 Na (2, 8, 1) → 2 Na⁺ (2, 8) + 2e⁻',
    nonMetalConfig: 'O (2, 6) + 2e⁻ → O²⁻ (2, 8)',
    transferNote: 'Two Sodium atoms each donate 1 valence electron to a single Oxygen atom (6 valence e⁻ → stable octet of 8).',
    ionicLatex: '(\\text{Na}^+)_2\\,[:\\!\\ddot{\\text{O}}\\!:]^{2-} \\quad \\longrightarrow \\quad \\text{Na}_2\\text{O}',
  },
  {
    id: 'mgo',
    formulaLabel: 'MgO',
    name: 'Magnesium Oxide',
    metalConfig: 'Mg (2, 8, 2) → Mg²⁺ (2, 8) + 2e⁻',
    nonMetalConfig: 'O (2, 6) + 2e⁻ → O²⁻ (2, 8)',
    transferNote: 'Magnesium transfers both of its M-shell valence electrons directly to one Oxygen atom, producing a doubly charged Mg²⁺O²⁻ lattice.',
    ionicLatex: '\\text{Mg}^{2+}\\,[:\\!\\ddot{\\text{O}}\\!:]^{2-} \\quad \\longrightarrow \\quad \\text{MgO}',
  },
];

const ElectronDotSVG: React.FC<{ id: IonicCompoundId }> = ({ id }) => {
  return (
    <svg viewBox="0 0 540 165" className="w-full min-w-[440px] h-auto" role="img" aria-label={`Electron dot transfer diagram for ${id}`}>
      <defs>
        <marker id="dotArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0 0, 6 3, 0 6" fill="#C2410C" />
        </marker>
      </defs>

      {id === 'nacl' && (
        <g>
          {/* Na with 1 valence dot */}
          <text x="64" y="88" textAnchor="middle" fill="#C2410C" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">Na</text>
          <circle cx="88" cy="81" r="4" fill="#C2410C" />
          <text x="64" y="114" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 8, 1</text>

          {/* Transfer arrow */}
          <path d="M 94 75 Q 134 40 168 74" fill="none" stroke="#C2410C" strokeWidth="1.8" markerEnd="url(#dotArrow)" />
          <text x="132" y="47" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">1e⁻ transfer</text>

          {/* Cl with 7 valence dots */}
          <text x="196" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">Cl</text>
          {/* Top pair, bottom pair, right pair, left single */}
          {[[190, 62], [202, 62], [190, 99], [202, 99], [218, 76], [218, 86], [174, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="#1D4ED8" />
          ))}
          <text x="196" y="120" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 8, 7</text>

          {/* Result arrow */}
          <line x1="252" y1="82" x2="292" y2="82" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="296,82 288,77 288,87" fill="#64748B" />

          {/* Resulting Electrostatic Pair */}
          <rect x="312" y="42" width="208" height="82" rx="3" fill="#64748B" fillOpacity="0.06" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
          <text x="358" y="88" textAnchor="middle" fill="#C2410C" fontSize="20" fontFamily="Playfair Display, serif" fontWeight="700">[Na]⁺</text>
          <text x="448" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="20" fontFamily="Playfair Display, serif" fontWeight="700">[ Cl ]⁻</text>
          {/* Full octet around Cl (7 Cobalt + 1 transferred Terracotta) */}
          {[[442, 62], [454, 62], [442, 99], [454, 99], [468, 76], [468, 86], [428, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.7" fill="#1D4ED8" />
          ))}
          <circle cx="428" cy="76" r="3.3" fill="#C2410C" />
          <text x="416" y="142" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Electrostatic attraction → NaCl
          </text>
        </g>
      )}

      {id === 'mgcl2' && (
        <g>
          {/* Mg with 2 dots */}
          <text x="64" y="88" textAnchor="middle" fill="#C2410C" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">Mg</text>
          <circle cx="88" cy="74" r="3.8" fill="#C2410C" />
          <circle cx="88" cy="88" r="3.8" fill="#C2410C" />
          <text x="64" y="114" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 8, 2</text>

          {/* Two curved arrows to top Cl and bottom Cl */}
          <path d="M 94 72 Q 134 32 172 44" fill="none" stroke="#C2410C" strokeWidth="1.6" markerEnd="url(#dotArrow)" />
          <path d="M 94 90 Q 134 128 172 118" fill="none" stroke="#C2410C" strokeWidth="1.6" markerEnd="url(#dotArrow)" />
          <text x="132" y="84" textAnchor="middle" fill="#C2410C" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">1e⁻ each</text>

          {/* Top Cl & Bottom Cl */}
          {[46, 120].map((cy, cIdx) => (
            <g key={cIdx}>
              <text x="198" y={cy + 6} textAnchor="middle" fill="#1D4ED8" fontSize="18" fontFamily="Playfair Display, serif" fontWeight="700">Cl</text>
              {[[192, cy - 13], [204, cy - 13], [192, cy + 16], [204, cy + 16], [216, cy - 4], [216, cy + 5], [178, cy + 5]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="2.5" fill="#1D4ED8" />
              ))}
            </g>
          ))}

          {/* Arrow */}
          <line x1="252" y1="82" x2="290" y2="82" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="294,82 286,77 286,87" fill="#64748B" />

          {/* Result [Mg]2+ 2[Cl]- */}
          <rect x="308" y="38" width="216" height="88" rx="3" fill="#64748B" fillOpacity="0.06" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
          <text x="364" y="88" textAnchor="middle" fill="#C2410C" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">[Mg]²⁺</text>
          <text x="458" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">2 [ Cl ]⁻</text>
          {[[456, 62], [468, 62], [456, 98], [468, 98], [481, 76], [481, 86], [443, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.4" fill="#1D4ED8" />
          ))}
          <circle cx="443" cy="76" r="3.1" fill="#C2410C" />
          <text x="416" y="144" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            1 Mg²⁺ + 2 Cl⁻ → MgCl₂
          </text>
        </g>
      )}

      {id === 'na2o' && (
        <g>
          {/* Two Na atoms on left */}
          {[46, 118].map((cy, nIdx) => (
            <g key={nIdx}>
              <text x="64" y={cy + 6} textAnchor="middle" fill="#C2410C" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">Na</text>
              <circle cx="86" cy={cy} r="3.6" fill="#C2410C" />
            </g>
          ))}
          <path d="M 92 46 Q 136 46 172 74" fill="none" stroke="#C2410C" strokeWidth="1.6" markerEnd="url(#dotArrow)" />
          <path d="M 92 118 Q 136 118 172 90" fill="none" stroke="#C2410C" strokeWidth="1.6" markerEnd="url(#dotArrow)" />

          {/* Single O atom with 6 dots */}
          <text x="198" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">O</text>
          {[[192, 62], [204, 62], [192, 99], [204, 99], [218, 76], [218, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="#1D4ED8" />
          ))}
          <text x="198" y="122" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 6</text>

          {/* Arrow */}
          <line x1="252" y1="82" x2="290" y2="82" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="294,82 286,77 286,87" fill="#64748B" />

          {/* Result 2[Na]+ [O]2- */}
          <rect x="308" y="38" width="216" height="88" rx="3" fill="#64748B" fillOpacity="0.06" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
          <text x="364" y="88" textAnchor="middle" fill="#C2410C" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">2 [Na]⁺</text>
          <text x="458" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">[ O ]²⁻</text>
          {[[450, 62], [462, 62], [450, 99], [462, 99], [474, 76], [474, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#1D4ED8" />
          ))}
          <circle cx="439" cy="76" r="3.1" fill="#C2410C" />
          <circle cx="439" cy="86" r="3.1" fill="#C2410C" />
          <text x="416" y="144" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            2 Na⁺ + 1 O²⁻ → Na₂O
          </text>
        </g>
      )}

      {id === 'mgo' && (
        <g>
          {/* Mg with 2 valence dots */}
          <text x="64" y="88" textAnchor="middle" fill="#C2410C" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">Mg</text>
          <circle cx="89" cy="74" r="3.8" fill="#C2410C" />
          <circle cx="89" cy="88" r="3.8" fill="#C2410C" />
          <text x="64" y="114" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 8, 2</text>

          {/* 2e- transfer arrow */}
          <path d="M 96 72 Q 134 38 172 72" fill="none" stroke="#C2410C" strokeWidth="1.8" markerEnd="url(#dotArrow)" />
          <path d="M 96 90 Q 134 124 172 90" fill="none" stroke="#C2410C" strokeWidth="1.8" markerEnd="url(#dotArrow)" />
          <text x="134" y="45" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">2e⁻ transfer</text>

          {/* O with 6 valence dots */}
          <text x="198" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="22" fontFamily="Playfair Display, serif" fontWeight="700">O</text>
          {[[192, 62], [204, 62], [192, 99], [204, 99], [218, 76], [218, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="#1D4ED8" />
          ))}
          <text x="198" y="122" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2, 6</text>

          {/* Arrow */}
          <line x1="252" y1="82" x2="290" y2="82" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="294,82 286,77 286,87" fill="#64748B" />

          {/* Result [Mg]2+ [O]2- */}
          <rect x="308" y="38" width="216" height="88" rx="3" fill="#64748B" fillOpacity="0.06" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
          <text x="364" y="88" textAnchor="middle" fill="#C2410C" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">[Mg]²⁺</text>
          <text x="458" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="19" fontFamily="Playfair Display, serif" fontWeight="700">[ O ]²⁻</text>
          {[[450, 62], [462, 62], [450, 99], [462, 99], [474, 76], [474, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#1D4ED8" />
          ))}
          <circle cx="439" cy="76" r="3.1" fill="#C2410C" />
          <circle cx="439" cy="86" r="3.1" fill="#C2410C" />
          <text x="416" y="144" textAnchor="middle" className="fill-stone-500" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Strong Mg²⁺–O²⁻ ionic bond → MgO
          </text>
        </g>
      )}
    </svg>
  );
};

export const ElectronDotIonicWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<IonicCompoundId>('mgcl2');
  const spec = IONIC_SPECS.find((s) => s.id === selectedId) || IONIC_SPECS[0];

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE LEWIS DOT STUDIO · ELECTROVALENT BONDING
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Ionic Electron-Dot Transfer Visualizer
          </h4>
        </div>
        <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
          {spec.name} ({spec.formulaLabel})
        </span>
      </div>

      {/* 4 Compound Selector Buttons */}
      <div className="flex flex-wrap gap-2">
        {IONIC_SPECS.map((item) => {
          const active = item.id === spec.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 py-2 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                  : 'bg-[#FFFFFF] dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
              }`}
            >
              {item.formulaLabel} · {item.name}
            </button>
          );
        })}
      </div>

      {/* SVG Electron-Dot Diagram */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 overflow-x-auto">
        <ElectronDotSVG id={spec.id} />
      </div>

      {/* Half-Steps & Board Equation */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-2 text-xs font-mono">
          <div className="text-[#C2410C] dark:text-amber-400 font-semibold">
            Metal Oxidation: {spec.metalConfig}
          </div>
          <div className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            Non-metal Reduction: {spec.nonMetalConfig}
          </div>
          <p className="font-sans text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed pt-1">
            {spec.transferNote}
          </p>
        </div>
        <div className="md:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col justify-center overflow-x-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-1">
            Board Dot Representation
          </div>
          <MathTex tex={spec.ionicLatex} block />
        </div>
      </div>
    </div>
  );
};
