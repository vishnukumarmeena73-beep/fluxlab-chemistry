import React, { useState } from 'react';

interface Benchmark {
  label: string;
  pH: number;
  note: string;
}

const BENCHMARKS: Benchmark[] = [
  { label: 'Gastric Juice (1.2)', pH: 1.2, note: 'Dilute HCl in stomach aids pepsin digestion.' },
  { label: 'Lemon Juice (2.2)', pH: 2.2, note: 'Rich in citric acid; strongly acidic.' },
  { label: 'Pure Water (7.0)', pH: 7.0, note: 'Strictly neutral: [H₃O⁺] = [OH⁻] = 10⁻⁷ M.' },
  { label: 'Blood (7.4)', pH: 7.4, note: 'Human physiological range is narrowly 7.0–7.8.' },
  { label: 'Milk of Magnesia (10.0)', pH: 10.0, note: 'Mild Mg(OH)₂ base used as stomach antacid.' },
  { label: 'NaOH (14.0)', pH: 14.0, note: 'Strong alkali with highest [OH⁻] concentration.' },
];

function getUniversalColor(pH: number): { hex: string; label: string } {
  if (pH < 1.5) return { hex: '#DC2626', label: 'Dark Red' };
  if (pH < 3.0) return { hex: '#EA580C', label: 'Red-Orange' };
  if (pH < 4.8) return { hex: '#F59E0B', label: 'Orange' };
  if (pH < 6.3) return { hex: '#EAB308', label: 'Yellow' };
  if (pH < 7.6) return { hex: '#16A34A', label: 'Green' };
  if (pH < 9.2) return { hex: '#0D9488', label: 'Blue-Green' };
  if (pH < 11.2) return { hex: '#2563EB', label: 'Navy Blue' };
  return { hex: '#6D28D9', label: 'Dark Violet' };
}

function getLitmusState(pH: number): { hex: string; label: string; stripNote: string } {
  if (pH < 6.8) return { hex: '#DC2626', label: 'Red', stripNote: 'Blue litmus → Red' };
  if (pH <= 7.2) return { hex: '#7C3AED', label: 'Purple (Neutral)', stripNote: 'No colour change' };
  return { hex: '#1D4ED8', label: 'Blue', stripNote: 'Red litmus → Blue' };
}

function getPhenolphthaleinState(pH: number): { hex: string; opacity: number; label: string } {
  if (pH < 8.2) return { hex: '#E2E8F0', opacity: 0.35, label: 'Colourless' };
  if (pH < 9.4) return { hex: '#F472B6', opacity: 0.55, label: 'Faint Pink' };
  return { hex: '#DB2777', opacity: 0.88, label: 'Vivid Pink' };
}

function getMethylOrangeState(pH: number): { hex: string; label: string } {
  if (pH < 3.2) return { hex: '#DC2626', label: 'Red' };
  if (pH < 4.5) return { hex: '#EA580C', label: 'Orange' };
  return { hex: '#EAB308', label: 'Yellow' };
}

export const IndicatorpHLabWidget: React.FC = () => {
  const [pH, setPH] = useState<number>(2.2);

  const universal = getUniversalColor(pH);
  const litmus = getLitmusState(pH);
  const phen = getPhenolphthaleinState(pH);
  const methyl = getMethylOrangeState(pH);

  const mediumClassification =
    pH < 6.8
      ? pH < 3
        ? 'Strongly Acidic (High H₃O⁺)'
        : 'Weakly Acidic'
      : pH <= 7.2
        ? 'Neutral ([H₃O⁺] = [OH⁻])'
        : pH > 11
          ? 'Strongly Basic / Alkaline (High OH⁻)'
          : 'Weakly Basic / Alkaline';

  const matchedBenchmark = BENCHMARKS.find((b) => Math.abs(b.pH - pH) < 0.15);

  const tubes = [
    {
      name: 'Universal Indicator',
      fill: universal.hex,
      opacity: 0.85,
      result: universal.label,
      sub: `pH ${pH.toFixed(1)} match`,
    },
    {
      name: 'Red / Blue Litmus',
      fill: litmus.hex,
      opacity: 0.78,
      result: litmus.label,
      sub: litmus.stripNote,
    },
    {
      name: 'Phenolphthalein',
      fill: phen.hex,
      opacity: phen.opacity,
      result: phen.label,
      sub: pH >= 8.2 ? 'Pink in base' : 'Clear in acid/neutral',
    },
    {
      name: 'Methyl Orange',
      fill: methyl.hex,
      opacity: 0.85,
      result: methyl.label,
      sub: pH < 3.2 ? 'Red in acid' : pH < 4.5 ? 'Transition zone' : 'Yellow in base/neutral',
    },
  ];

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE ANALYTICAL LAB · CH. 2 SØRENSEN pH BENCH
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Live 4-Indicator pH Test Tube Rack (pH 0 – 14)
          </h4>
        </div>
        <span className="text-xs font-mono tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          pH {pH.toFixed(1)} · {mediumClassification}
        </span>
      </div>

      {/* pH Spectrum Slider + Everyday Benchmarks */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <label htmlFor="ph-slider-c10" className="uppercase tracking-wider text-stone-500">
            Adjust Solution pH
          </label>
          <span className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            pH = {pH.toFixed(1)}
          </span>
        </div>

        {/* Rainbow Universal Reference Strip */}
        <div
          className="h-2 w-full rounded-[2px]"
          style={{
            background:
              'linear-gradient(90deg, #DC2626 0%, #EA580C 16%, #F59E0B 32%, #16A34A 50%, #0D9488 66%, #2563EB 82%, #6D28D9 100%)',
          }}
        />

        <input
          id="ph-slider-c10"
          type="range"
          min={0}
          max={14}
          step={0.2}
          value={pH}
          onChange={(e) => setPH(Number(e.target.value))}
          className="w-full accent-[#1A1918] dark:accent-[#F5F3EF] cursor-pointer"
        />

        <div className="flex flex-wrap gap-1.5 pt-1">
          {BENCHMARKS.map((bm) => {
            const active = Math.abs(bm.pH - pH) < 0.15;
            return (
              <button
                key={bm.label}
                type="button"
                onClick={() => setPH(bm.pH)}
                className={`px-2.5 py-1.5 text-[11px] font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                    : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {bm.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Live SVG Test Tubes */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tubes.map((tube) => (
          <div
            key={tube.name}
            className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 flex flex-col items-center text-center space-y-2.5"
          >
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
              {tube.name}
            </div>
            <svg viewBox="0 0 80 120" className="w-16 h-24" role="img" aria-label={`${tube.name} test tube showing ${tube.result}`}>
              {/* Liquid inside test tube */}
              <path
                d="M 24 44 L 56 44 L 56 92 A 16 16 0 0 1 24 92 Z"
                fill={tube.fill}
                fillOpacity={tube.opacity}
                style={{ transition: 'fill 180ms ease, fill-opacity 180ms ease' }}
              />
              {/* Meniscus highlight */}
              <ellipse
                cx="40"
                cy="44"
                rx="16"
                ry="3"
                fill={tube.fill}
                fillOpacity={Math.min(1, tube.opacity + 0.12)}
              />
              {/* Glass tube rim & outline */}
              <path
                d="M 20 12 L 24 12 L 24 92 A 16 16 0 0 0 56 92 L 56 12 L 60 12"
                fill="none"
                stroke="#64748B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Subtle vertical glass sheen */}
              <line x1="30" y1="22" x2="30" y2="88" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.45" />
            </svg>
            <div>
              <div className="text-xs font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {tube.result}
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                {tube.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Observation Strip */}
      <div className="p-3.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300">
        {matchedBenchmark
          ? `${matchedBenchmark.label}: ${matchedBenchmark.note}`
          : `At pH ${pH.toFixed(1)}, solution is ${mediumClassification.toLowerCase()} — lower pH signifies higher H₃O⁺ ion concentration per unit volume.`}
      </div>
    </div>
  );
};
