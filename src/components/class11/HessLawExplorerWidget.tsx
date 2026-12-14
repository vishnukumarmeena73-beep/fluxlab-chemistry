import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ArrowLeftRight } from 'lucide-react';
import { MathTex } from '../MathTex';

interface HessStep {
  id: string;
  label: string;
  forwardTex: string;
  reverseTex: string;
  deltaH: number; // kJ/mol
  targetMultiplier: number; // e.g., 1, 2, -1
}

interface HessPreset {
  id: string;
  title: string;
  badge: string;
  targetTex: string;
  targetDeltaH: number;
  steps: HessStep[];
  insight: string;
}

const HESS_PRESETS: HessPreset[] = [
  {
    id: 'methanol',
    title: 'Formation of Methanol (NCERT Ex. 5.14)',
    badge: '3-MARK BOARD CLASSIC',
    targetTex: '\\text{C}(s) + 2\\text{H}_2(g) + \\tfrac{1}{2}\\text{O}_2(g) \\longrightarrow \\text{CH}_3\\text{OH}(l)',
    targetDeltaH: -239,
    steps: [
      {
        id: 'c-comb',
        label: 'Step 1 · Combustion of C(graphite)',
        forwardTex: '\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)',
        reverseTex: '\\text{CO}_2(g) \\rightarrow \\text{C}(s) + \\text{O}_2(g)',
        deltaH: -393,
        targetMultiplier: 1,
      },
      {
        id: 'h2-comb',
        label: 'Step 2 · Combustion of H₂(g)',
        forwardTex: '\\text{H}_2(g) + \\tfrac{1}{2}\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{O}(l)',
        reverseTex: '\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2(g) + \\tfrac{1}{2}\\text{O}_2(g)',
        deltaH: -286,
        targetMultiplier: 2,
      },
      {
        id: 'meoh-comb',
        label: 'Step 3 · Combustion of CH₃OH(l)',
        forwardTex: '\\text{CH}_3\\text{OH}(l) + \\tfrac{3}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)',
        reverseTex: '\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{CH}_3\\text{OH}(l) + \\tfrac{3}{2}\\text{O}_2(g)',
        deltaH: -726,
        targetMultiplier: -1,
      },
    ],
    insight:
      'Keep Step 1 (×1), double Step 2 (×2) to supply 2 mol H₂, and reverse Step 3 (×−1) so CO₂ and 2H₂O cancel cleanly: −393 + 2(−286) + (+726) = −239 kJ mol⁻¹.',
  },
  {
    id: 'co2-two-step',
    title: 'Two-Step Carbon Oxidation (C → CO → CO₂)',
    badge: 'STATE FUNCTION PROOF',
    targetTex: '\\text{C}(s) + \\text{O}_2(g) \\longrightarrow \\text{CO}_2(g)',
    targetDeltaH: -393.5,
    steps: [
      {
        id: 'c-to-co',
        label: 'Step 1 · Partial Oxidation to CO(g)',
        forwardTex: '\\text{C}(s) + \\tfrac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CO}(g)',
        reverseTex: '\\text{CO}(g) \\rightarrow \\text{C}(s) + \\tfrac{1}{2}\\text{O}_2(g)',
        deltaH: -110.5,
        targetMultiplier: 1,
      },
      {
        id: 'co-to-co2',
        label: 'Step 2 · Oxidation of CO(g) to CO₂(g)',
        forwardTex: '\\text{CO}(g) + \\tfrac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g)',
        reverseTex: '\\text{CO}_2(g) \\rightarrow \\text{CO}(g) + \\tfrac{1}{2}\\text{O}_2(g)',
        deltaH: -283.0,
        targetMultiplier: 1,
      },
    ],
    insight:
      'Direct combustion of graphite releases −393.5 kJ mol⁻¹. Going via intermediate CO (−110.5 kJ) and then to CO₂ (−283.0 kJ) sums to the exact same −393.5 kJ mol⁻¹.',
  },
  {
    id: 'nacl-born-haber',
    title: 'Born–Haber Cycle for NaCl(s) Crystal',
    badge: 'LATTICE ENTHALPY',
    targetTex: '\\text{Na}(s) + \\tfrac{1}{2}\\text{Cl}_2(g) \\longrightarrow \\text{NaCl}(s)',
    targetDeltaH: -411.2,
    steps: [
      {
        id: 'na-sub-ie',
        label: 'Steps 1–2 · Atomise & Ionise Na(s) → Na⁺(g)',
        forwardTex: '\\text{Na}(s) \\rightarrow \\text{Na}^+(g) + e^-',
        reverseTex: '\\text{Na}^+(g) + e^- \\rightarrow \\text{Na}(s)',
        deltaH: 604.0,
        targetMultiplier: 1,
      },
      {
        id: 'cl-diss-eg',
        label: 'Steps 3–4 · Dissociate ½Cl₂ & Gain e⁻ → Cl⁻(g)',
        forwardTex: '\\tfrac{1}{2}\\text{Cl}_2(g) + e^- \\rightarrow \\text{Cl}^-(g)',
        reverseTex: '\\text{Cl}^-(g) \\rightarrow \\tfrac{1}{2}\\text{Cl}_2(g) + e^-',
        deltaH: -227.6,
        targetMultiplier: 1,
      },
      {
        id: 'nacl-lattice',
        label: 'Step 5 · Crystal Lattice Formation',
        forwardTex: '\\text{Na}^+(g) + \\text{Cl}^-(g) \\rightarrow \\text{NaCl}(s)',
        reverseTex: '\\text{NaCl}(s) \\rightarrow \\text{Na}^+(g) + \\text{Cl}^-(g)',
        deltaH: -787.6,
        targetMultiplier: 1,
      },
    ],
    insight:
      'Endothermic cation formation (+604.0 kJ) is outweighed by anion formation (−227.6 kJ) and massive crystal lattice stabilisation (−787.6 kJ), yielding ΔfH° = −411.2 kJ mol⁻¹.',
  },
];

export const HessLawExplorerWidget: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('methanol');
  const preset = HESS_PRESETS.find((p) => p.id === presetId) ?? HESS_PRESETS[0];

  const [multipliers, setMultipliers] = useState<Record<string, number>>(() => ({
    'c-comb': 1,
    'h2-comb': 1,
    'meoh-comb': 1,
    'c-to-co': 1,
    'co-to-co2': 1,
    'na-sub-ie': 1,
    'cl-diss-eg': 1,
    'nacl-lattice': 1,
  }));

  const currentSum = preset.steps.reduce((acc, s) => {
    const m = multipliers[s.id] ?? 1;
    return acc + s.deltaH * m;
  }, 0);

  const isMatched =
    preset.steps.every((s) => (multipliers[s.id] ?? 1) === s.targetMultiplier) &&
    Math.abs(currentSum - preset.targetDeltaH) < 0.05;

  const setStepMultiplier = (stepId: string, val: number) => {
    setMultipliers((prev) => ({ ...prev, [stepId]: val }));
  };

  const handleAutoSolve = () => {
    const next = { ...multipliers };
    preset.steps.forEach((s) => {
      next[s.id] = s.targetMultiplier;
    });
    setMultipliers(next);
  };

  const handleReset = () => {
    const next = { ...multipliers };
    preset.steps.forEach((s) => {
      next[s.id] = 1;
    });
    setMultipliers(next);
  };

  // Compute cumulative enthalpy trajectory for the live enthalpy ladder bar chart
  const runningLevels: { label: string; value: number; stepDelta: number }[] = [
    { label: 'Start (0)', value: 0, stepDelta: 0 },
  ];
  let running = 0;
  preset.steps.forEach((s, i) => {
    const d = s.deltaH * (multipliers[s.id] ?? 1);
    running += d;
    runningLevels.push({
      label: `After Step ${i + 1}`,
      value: running,
      stepDelta: d,
    });
  });

  const minVal = Math.min(...runningLevels.map((l) => l.value), preset.targetDeltaH, 0) - 80;
  const maxVal = Math.max(...runningLevels.map((l) => l.value), preset.targetDeltaH, 0) + 80;
  const mapY = (v: number) => 165 - ((v - minVal) / Math.max(1, maxVal - minVal)) * 135;

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
      {/* Preset Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div className="flex flex-wrap gap-2">
          {HESS_PRESETS.map((p) => {
            const active = p.id === preset.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`px-3 py-1.5 text-xs font-mono transition-colors border cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316] dark:border-[#60A5FA] font-semibold'
                    : 'bg-[#FBF9F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E7E4DF] dark:border-[#2E323B] hover:border-[#1D4ED8]/50'
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAutoSolve}
            className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider border border-[#047857]/50 text-[#047857] dark:text-emerald-400 hover:bg-[#047857] hover:text-white transition-colors cursor-pointer"
          >
            Match Target Path
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-stone-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Target Equation Placard */}
      <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            TARGET REACTION · {preset.badge}
          </span>
          <div className="mt-1 text-sm sm:text-base overflow-x-auto">
            <MathTex tex={preset.targetTex} />
          </div>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Target ΔH°
          </div>
          <div className="text-sm sm:text-base font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
            {preset.targetDeltaH > 0 ? `+${preset.targetDeltaH}` : preset.targetDeltaH} kJ mol⁻¹
          </div>
        </div>
      </div>

      {/* Interactive Thermochemical Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          {preset.steps.map((step) => {
            const m = multipliers[step.id] ?? 1;
            const effectiveH = step.deltaH * m;
            const isReversed = m < 0;
            const coeff = Math.abs(m);
            return (
              <div
                key={step.id}
                className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono font-semibold text-stone-600 dark:text-stone-300">
                    {step.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[-1, 1, 2].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setStepMultiplier(step.id, val)}
                        className={`px-2 py-0.5 text-[10px] font-mono border transition-colors cursor-pointer ${
                          m === val
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                            : 'bg-white dark:bg-[#1B1D22] text-stone-600 dark:text-stone-300 border-[#E7E4DF] dark:border-[#2E323B] hover:border-[#1D4ED8]/50'
                        }`}
                      >
                        {val === -1 ? (
                          <span className="inline-flex items-center gap-0.5">
                            <ArrowLeftRight className="w-2.5 h-2.5" />
                            Flip (−1)
                          </span>
                        ) : (
                          `×${val}`
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="overflow-x-auto">
                    {coeff > 1 && (
                      <span className="font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA] mr-1">
                        {coeff} × [
                      </span>
                    )}
                    <MathTex tex={isReversed ? step.reverseTex : step.forwardTex} />
                    {coeff > 1 && (
                      <span className="font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA] ml-1">]</span>
                    )}
                  </div>
                  <span
                    className={`font-mono text-xs font-bold shrink-0 ${
                      effectiveH < 0
                        ? 'text-[#047857] dark:text-emerald-400'
                        : 'text-[#C2410C] dark:text-amber-400'
                    }`}
                  >
                    {effectiveH > 0 ? `+${effectiveH.toFixed(1)}` : effectiveH.toFixed(1)} kJ
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Enthalpy Ladder SVG */}
        <div className="lg:col-span-5 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold mb-2">
            LIVE ENTHALPY LEVEL LADDER (kJ mol⁻¹)
          </div>
          <svg
            viewBox="0 0 320 190"
            className="w-full h-auto"
            role="img"
            aria-label="Interactive enthalpy ladder summing selected Hess law steps against target reaction enthalpy"
          >
            {/* Zero reference line */}
            <line
              x1="28"
              y1={mapY(0)}
              x2="302"
              y2={mapY(0)}
              className="stroke-stone-300 dark:stroke-stone-600"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x="24" y={mapY(0) + 3} textAnchor="end" className="fill-stone-400 font-mono text-[8px]">
              0
            </text>

            {/* Target level dashed line */}
            <line
              x1="28"
              y1={mapY(preset.targetDeltaH)}
              x2="302"
              y2={mapY(preset.targetDeltaH)}
              className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="1.2"
              strokeDasharray="5 3"
            />
            <text
              x="300"
              y={mapY(preset.targetDeltaH) - 4}
              textAnchor="end"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold"
            >
              Target ({preset.targetDeltaH} kJ)
            </text>

            {/* Stepwise Path */}
            {runningLevels.map((lvl, idx) => {
              const x = 44 + (idx / Math.max(1, runningLevels.length - 1)) * 230;
              const y = mapY(lvl.value);
              const prev = idx > 0 ? runningLevels[idx - 1] : null;
              const prevX = prev ? 44 + ((idx - 1) / Math.max(1, runningLevels.length - 1)) * 230 : x;
              const prevY = prev ? mapY(prev.value) : y;
              return (
                <g key={lvl.label}>
                  {prev && (
                    <line
                      x1={prevX}
                      y1={prevY}
                      x2={x}
                      y2={y}
                      stroke={lvl.stepDelta < 0 ? '#047857' : '#C2410C'}
                      strokeWidth="2.2"
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r="4.2"
                    className={
                      idx === runningLevels.length - 1 && isMatched
                        ? 'fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]'
                        : 'fill-[#1D4ED8] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]'
                    }
                    strokeWidth="1.4"
                  />
                  <text
                    x={x}
                    y={y - 8}
                    textAnchor="middle"
                    className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8px] font-semibold"
                  >
                    {lvl.value.toFixed(0)}
                  </text>
                  <text
                    x={x}
                    y="182"
                    textAnchor="middle"
                    className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]"
                  >
                    {idx === 0 ? 'Start' : `S${idx}`}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Sum Result Strip */}
          <div
            className={`mt-2 p-2.5 border text-xs font-mono flex items-center justify-between gap-2 ${
              isMatched
                ? 'bg-[#F0F9F4] dark:bg-[#13221C] border-[#047857]/50 text-[#047857] dark:text-emerald-400'
                : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              {isMatched && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
              Σ ΔH° (Your Path):
            </span>
            <span className="font-bold">
              {currentSum > 0 ? `+${currentSum.toFixed(1)}` : currentSum.toFixed(1)} kJ mol⁻¹
            </span>
          </div>
        </div>
      </div>

      {/* Curatorial Insight */}
      <p className="text-xs font-serif italic text-stone-600 dark:text-stone-400 pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B]">
        {preset.insight}
      </p>
    </div>
  );
};
