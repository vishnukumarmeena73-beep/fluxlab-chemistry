import React, { useState } from 'react';
import { Flashlight } from 'lucide-react';

type BeakerFocus = 'all' | 'solution' | 'colloid' | 'suspension';

const EXPLANATIONS: Record<BeakerFocus, string> = {
  all: 'Laser ON: Invisible inside NaCl true solution (< 1 nm), forms a vivid scattered Tyndall cone inside dilute milk (1–1000 nm), and dims/blocks across coarse settling chalk particles (> 1000 nm).',
  solution:
    'True Solution (NaCl in water): Solute ions (< 1 nm) are far smaller than visible light wavelengths, so the beam passes straight through with ZERO visible path.',
  colloid:
    'Colloid (Dilute Milk): Dispersed fat & protein droplets (1–1000 nm) match visible light wavelengths, scattering the laser sideways into a luminous Tyndall cone.',
  suspension:
    'Suspension (Chalk in water): Coarse particles (> 1000 nm) obstruct and irregularly scatter the beam while gradually settling to the beaker floor under gravity.',
};

export const TyndallBeamWidget: React.FC = () => {
  const [laserOn, setLaserOn] = useState(false);
  const [focus, setFocus] = useState<BeakerFocus>('all');

  return (
    <div className="border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            INLINE LAB SPECIMEN · CH. 5 OPTICAL DIAGNOSTIC
          </div>
          <h4 className="mt-0.5 text-lg font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Tyndall Beam Optical Bench
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setLaserOn((prev) => !prev)}
          aria-pressed={laserOn}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            laserOn
              ? 'bg-[#C2410C] text-white hover:bg-[#9A3412]'
              : 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316] hover:opacity-90'
          }`}
        >
          <Flashlight className="w-3.5 h-3.5" />
          {laserOn ? 'Switch Off Laser Beam' : 'Switch On Laser Beam'}
        </button>
      </div>

      {/* Optical Bench SVG Stage */}
      <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 overflow-x-auto">
        <svg
          viewBox="0 0 680 215"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label="Tyndall effect laser optical bench comparing salt solution, dilute milk colloid, and chalk suspension"
        >
          <defs>
            <linearGradient id="tyndallConeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="suspensionDimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#D97706" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Bench table line */}
          <line x1="14" y1="176" x2="666" y2="176" stroke="#94A3B8" strokeWidth="1.2" opacity="0.55" />

          {/* Laser Emitter Housing on Left */}
          <g transform="translate(18, 96)">
            <rect x="0" y="0" width="54" height="28" rx="3" fill="#1A1918" className="dark:fill-[#2A2E37]" />
            <rect x="54" y="6" width="8" height="16" rx="1" fill={laserOn ? '#C2410C' : '#64748B'} />
            <text x="27" y="17" textAnchor="middle" fill="#F5F3EF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              LASER
            </text>
          </g>

          {/* BEAKER 1: Salt Solution (< 1 nm) */}
          <g
            onClick={() => setFocus('solution')}
            className="cursor-pointer"
            transform="translate(115, 44)"
          >
            {/* Liquid fill */}
            <rect x="6" y="34" width="128" height="94" fill="#1D4ED8" fillOpacity="0.07" />
            {/* Beaker glass walls */}
            <path d="M 2 10 L 6 10 L 6 128 Q 6 132 10 132 L 130 132 Q 134 132 134 128 L 134 10 L 138 10" fill="none" stroke="#64748B" strokeWidth="1.8" />
            {/* Meniscus */}
            <line x1="6" y1="34" x2="134" y2="34" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.45" />
            {/* Sub-nanometer ions (tiny faint dots) */}
            {[
              [28, 56], [62, 74], [104, 52], [44, 108], [92, 98], [116, 114],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.4" fill={i % 2 === 0 ? '#C2410C' : '#1D4ED8'} opacity="0.5" />
            ))}
            <text x="70" y="150" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              1. Salt Solution
            </text>
            <text x="70" y="164" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
              True Solution (&lt; 1 nm)
            </text>
          </g>

          {/* BEAKER 2: Dilute Milk Colloid (1–1000 nm) */}
          <g
            onClick={() => setFocus('colloid')}
            className="cursor-pointer"
            transform="translate(295, 44)"
          >
            <rect x="6" y="34" width="128" height="94" fill="#E7E4DF" fillOpacity="0.55" className="dark:fill-stone-400/20" />
            <path d="M 2 10 L 6 10 L 6 128 Q 6 132 10 132 L 130 132 Q 134 132 134 128 L 134 10 L 138 10" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <line x1="6" y1="34" x2="134" y2="34" stroke="#94A3B8" strokeWidth="1.2" opacity="0.7" />
            {/* Colloidal droplets (1-1000 nm) */}
            {[
              [24, 52], [48, 66], [76, 54], [108, 64], [34, 88], [66, 94], [96, 84], [118, 98], [46, 114], [84, 116],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.6" fill="#64748B" opacity="0.45" />
            ))}
            <text x="70" y="150" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              2. Dilute Milk
            </text>
            <text x="70" y="164" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Colloid (1–1000 nm)
            </text>
          </g>

          {/* BEAKER 3: Chalk Suspension (> 1000 nm) */}
          <g
            onClick={() => setFocus('suspension')}
            className="cursor-pointer"
            transform="translate(475, 44)"
          >
            <rect x="6" y="34" width="128" height="94" fill="#94A3B8" fillOpacity="0.16" />
            <path d="M 2 10 L 6 10 L 6 128 Q 6 132 10 132 L 130 132 Q 134 132 134 128 L 134 10 L 138 10" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <line x1="6" y1="34" x2="134" y2="34" stroke="#64748B" strokeWidth="1.2" opacity="0.6" />
            {/* Suspended & settling coarse chalk grains */}
            {[
              [28, 62], [58, 72], [86, 66], [42, 92], [74, 88], [108, 96],
            ].map(([x, y], i) => (
              <circle key={`susp-${i}`} cx={x} cy={y} r="4.2" fill="#64748B" opacity="0.65" />
            ))}
            {/* Settled sediment layer at bottom */}
            <path d="M 8 124 Q 40 117 70 122 Q 100 118 132 124 L 132 130 L 8 130 Z" fill="#64748B" opacity="0.82" />
            <text x="70" y="150" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              3. Chalk in Water
            </text>
            <text x="70" y="164" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Suspension (&gt; 1000 nm)
            </text>
          </g>

          {/* LASER BEAM OVERLAY (Active when laserOn === true) */}
          {laserOn && (
            <g>
              {/* Beam from emitter to Beaker 1 */}
              <line x1="80" y1="110" x2="121" y2="110" stroke="#EA580C" strokeWidth="2.5" opacity="0.85" />
              {/* Inside Beaker 1 (True Solution): Invisible path — faintest dotted reference + glass entry/exit points */}
              <line x1="121" y1="110" x2="249" y2="110" stroke="#EA580C" strokeWidth="1" strokeDasharray="3 5" opacity="0.22" />
              <circle cx="121" cy="110" r="3" fill="#EA580C" />
              <circle cx="249" cy="110" r="3" fill="#EA580C" />
              <text x="185" y="100" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                NO SCATTERING
              </text>

              {/* Gap between Beaker 1 & Beaker 2 */}
              <line x1="249" y1="110" x2="301" y2="110" stroke="#EA580C" strokeWidth="2.5" opacity="0.85" />

              {/* Inside Beaker 2 (Colloid): Vivid glowing Tyndall cone */}
              <polygon
                points="301,104 429,98 429,122 301,116"
                fill="url(#tyndallConeGrad)"
              />
              <line x1="301" y1="110" x2="429" y2="110" stroke="#FEF08A" strokeWidth="3" opacity="0.95" />
              {[320, 344, 368, 392, 412].map((sx, idx) => (
                <circle
                  key={`sc-${idx}`}
                  cx={sx}
                  cy={110 + (idx % 2 === 0 ? -3 : 3)}
                  r="3"
                  fill="#FFFBEB"
                  opacity="0.95"
                />
              ))}
              <text x="365" y="92" textAnchor="middle" fill="#B45309" className="dark:fill-amber-300" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                TYNDALL CONE
              </text>

              {/* Gap between Beaker 2 & Beaker 3 */}
              <line x1="429" y1="110" x2="481" y2="110" stroke="#EA580C" strokeWidth="2" opacity="0.7" />

              {/* Inside Beaker 3 (Suspension): Diffused/blocked beam */}
              <polygon
                points="481,102 585,92 585,128 481,118"
                fill="url(#suspensionDimGrad)"
              />
              {/* Deflected scatter rays off coarse chalk particles */}
              <line x1="514" y1="110" x2="532" y2="94" stroke="#F59E0B" strokeWidth="1.2" opacity="0.7" />
              <line x1="538" y1="110" x2="554" y2="128" stroke="#F59E0B" strokeWidth="1.2" opacity="0.55" />
              <text x="545" y="88" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                BLOCKED / OPAQUE
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Clickable Beaker Focus Tabs & Live 1-Line Explanation */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            ['all', 'Compare All'],
            ['solution', 'Salt Solution'],
            ['colloid', 'Dilute Milk'],
            ['suspension', 'Chalk Suspension'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFocus(key)}
              className={`px-2.5 py-1 text-[11px] font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focus === key
                  ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
          Beam status: {laserOn ? 'ACTIVE' : 'STANDBY'}
        </span>
      </div>

      <div className="p-3.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        {laserOn
          ? EXPLANATIONS[focus]
          : 'Click “Switch On Laser Beam” above to pass light through all three beakers and observe particle-size scattering.'}
      </div>
    </div>
  );
};
