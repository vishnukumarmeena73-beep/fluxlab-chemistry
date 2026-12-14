import React from 'react';

export const HistoricalAtomicTimeline: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
          HISTORICAL DISCOVERY PLACARDS · EVOLUTION OF THE ATOM (1897–1913)
        </div>
        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
          3 Landmark NCERT Atomic Models
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* 1. Thomson 1897 */}
        <article className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] flex flex-col justify-between">
          <div className="p-4 border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
              1897 · PLUM PUDDING MODEL
            </div>
            <h4 className="mt-1 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              J.J. Thomson
            </h4>
            <svg viewBox="0 0 180 110" className="w-full h-24 mt-2" role="img" aria-label="Thomson Plum Pudding atomic model">
              <circle cx="90" cy="55" r="40" fill="#C2410C" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1.5" />
              <text x="90" y="29" textAnchor="middle" fill="#C2410C" fontSize="9" fontFamily="JetBrains Mono, monospace">+ + +</text>
              {[
                [70, 42], [110, 44], [88, 56], [68, 70], [108, 72], [90, 82],
              ].map(([cx, cy], idx) => (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="5.5" fill="#1D4ED8" />
                  <text x={cx} y={cy + 3} textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="JetBrains Mono, monospace">−</text>
                </g>
              ))}
            </svg>
          </div>
          <div className="p-4 space-y-2.5 text-xs leading-relaxed">
            <div>
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#047857] dark:text-emerald-400 font-semibold block">
                Breakthrough
              </span>
              <p className="text-stone-700 dark:text-stone-300 mt-0.5">
                Proved atoms are divisible and explained electrical neutrality (equal +ve sphere and embedded −ve electrons).
              </p>
            </div>
            <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold block">
                Limitation
              </span>
              <p className="text-stone-600 dark:text-stone-400 mt-0.5">
                Could not explain Rutherford’s large-angle α-particle deflections in the gold-foil experiment.
              </p>
            </div>
          </div>
        </article>

        {/* 2. Rutherford 1911 */}
        <article className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] flex flex-col justify-between">
          <div className="p-4 border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400 font-semibold">
              1911 · NUCLEAR GOLD FOIL MODEL
            </div>
            <h4 className="mt-1 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Ernest Rutherford
            </h4>
            <svg viewBox="0 0 180 110" className="w-full h-24 mt-2" role="img" aria-label="Rutherford nuclear planetary atomic model">
              <ellipse cx="90" cy="55" rx="46" ry="20" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.65" transform="rotate(-25 90 55)" />
              <ellipse cx="90" cy="55" rx="46" ry="20" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.65" transform="rotate(35 90 55)" />
              <circle cx="90" cy="55" r="7.5" fill="#C2410C" />
              <text x="90" y="58.5" textAnchor="middle" fill="#FFF" fontSize="9" fontFamily="JetBrains Mono, monospace">+</text>
              <circle cx="52" cy="40" r="4" fill="#1D4ED8" />
              <circle cx="128" cy="70" r="4" fill="#1D4ED8" />
              {/* Spiral warning dashed arc */}
              <path d="M 122 36 Q 108 42 100 50" fill="none" stroke="#C2410C" strokeWidth="1.2" strokeDasharray="2 2" />
            </svg>
          </div>
          <div className="p-4 space-y-2.5 text-xs leading-relaxed">
            <div>
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#047857] dark:text-emerald-400 font-semibold block">
                Breakthrough
              </span>
              <p className="text-stone-700 dark:text-stone-300 mt-0.5">
                Discovered the tiny, dense positively charged nucleus containing nearly all atomic mass; proved atom is mostly empty space.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold block">
                Limitation
              </span>
              <p className="text-stone-600 dark:text-stone-400 mt-0.5">
                Failed to explain atomic stability: accelerating orbiting electrons should radiate energy and spiral into the nucleus.
              </p>
            </div>
          </div>
        </article>

        {/* 3. Bohr 1913 */}
        <article className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FFFFFF] dark:bg-[#1B1D22] flex flex-col justify-between">
          <div className="p-4 border-b border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
              1913 · QUANTIZED SHELL MODEL
            </div>
            <h4 className="mt-1 text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              Niels Bohr
            </h4>
            <svg viewBox="0 0 180 110" className="w-full h-24 mt-2" role="img" aria-label="Bohr quantized stationary shells atomic model">
              <circle cx="90" cy="55" r="42" fill="none" stroke="#D97706" strokeWidth="1.4" />
              <circle cx="90" cy="55" r="28" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.7" />
              <circle cx="90" cy="55" r="16" fill="none" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.8" />
              <circle cx="90" cy="55" r="6.5" fill="#C2410C" />
              {/* Electrons */}
              <circle cx="90" cy="39" r="3" fill="#1D4ED8" />
              <circle cx="90" cy="71" r="3" fill="#1D4ED8" />
              <circle cx="118" cy="55" r="3" fill="#1D4ED8" />
              <circle cx="62" cy="55" r="3" fill="#1D4ED8" />
              <circle cx="132" cy="55" r="3.6" fill="#D97706" />
              <text x="142" y="34" className="fill-stone-500 dark:fill-stone-400" fontSize="8" fontFamily="JetBrains Mono, monospace">K, L, M</text>
            </svg>
          </div>
          <div className="p-4 space-y-2.5 text-xs leading-relaxed">
            <div>
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#047857] dark:text-emerald-400 font-semibold block">
                Breakthrough
              </span>
              <p className="text-stone-700 dark:text-stone-300 mt-0.5">
                Restricted electrons to discrete non-radiating stationary shells (K, L, M, N) with 2n² capacity, explaining atomic stability.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
              <span className="font-mono uppercase text-[10px] tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold block">
                CBSE Legacy
              </span>
              <p className="text-stone-600 dark:text-stone-400 mt-0.5">
                Forms the foundation of Class IX electronic configuration, octet rule, and chemical valency across Z = 1–20.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
