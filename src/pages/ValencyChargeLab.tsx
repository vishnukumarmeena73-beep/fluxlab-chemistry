import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  CheckCircle2,
  FlaskConical,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ElementCategory,
  MAIN_GROUP_ELEMENTS,
  PAIRING_METALS,
  PAIRING_NON_METALS,
  SHELL_NAMES,
  VALENCY_QUIZ_BANK,
  VARIABLE_VALENCY_ELEMENTS,
  ValencyElement,
  ValencyQuizQuestion,
  formatChargeSuperscript,
  formatIonWithCharge,
  toSubscript,
} from '../data/valencyElementsData';

const QUIZ_STORAGE_KEY = 'chematelier_valency_quiz_v1';

type LabMode = 'explore' | 'pair' | 'quiz';

interface StoredQuizStats {
  bestScore: number;
  roundsCompleted: number;
}

function readQuizStats(): StoredQuizStats {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return { bestScore: 0, roundsCompleted: 0 };
    const parsed = JSON.parse(raw);
    return {
      bestScore: typeof parsed?.bestScore === 'number' ? parsed.bestScore : 0,
      roundsCompleted: typeof parsed?.roundsCompleted === 'number' ? parsed.roundsCompleted : 0,
    };
  } catch {
    return { bestScore: 0, roundsCompleted: 0 };
  }
}

function writeQuizStats(stats: StoredQuizStats): void {
  try {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors
  }
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Computes exact live shells when removing or adding electrons (`delta = totalE - Z`)
 * while respecting transition-metal 4s-first removal for Fe, Cu, Zn, Ag, Pb, Sn!
 */
function computeAdjustedShells(el: ValencyElement, deltaE: number): number[] {
  if (el.variableIons && deltaE < 0) {
    const charge = -deltaE;
    const exactMatch = el.variableIons.find((vi) => vi.charge === charge);
    if (exactMatch) {
      return [...exactMatch.shellsAfter];
    }
  }

  const next = [...el.shells];
  if (deltaE < 0) {
    let toRemove = -deltaE;
    for (let i = next.length - 1; i >= 0 && toRemove > 0; i--) {
      const take = Math.min(next[i], toRemove);
      next[i] -= take;
      toRemove -= take;
    }
    while (next.length > 1 && next[next.length - 1] === 0) {
      next.pop();
    }
    return next;
  }

  if (deltaE > 0) {
    const caps = [2, 8, 18, 32, 32, 18];
    let toAdd = deltaE;
    let idx = next.length - 1;
    while (toAdd > 0) {
      const cap = el.isMainGroup && idx === 2 && el.z <= 20 ? 8 : caps[idx] ?? 18;
      const room = Math.max(0, cap - next[idx]);
      if (room > 0) {
        const put = Math.min(room, toAdd);
        next[idx] += put;
        toAdd -= put;
      } else {
        next.push(0);
        idx++;
      }
    }
  }

  return next;
}

const CATEGORY_DOT: Record<ElementCategory, string> = {
  Metal: 'bg-[#1D4ED8] dark:bg-[#60A5FA]',
  Metalloid: 'bg-[#D97706] dark:bg-amber-400',
  'Non-metal': 'bg-[#047857] dark:bg-emerald-400',
  'Noble Gas': 'bg-[#7C3AED] dark:bg-violet-400',
};

const CATEGORY_BADGE: Record<ElementCategory, string> = {
  Metal: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#C9DCF0] dark:bg-[#162235] dark:text-[#60A5FA] dark:border-[#2C4663]',
  Metalloid: 'bg-[#FEF3E7] text-[#9A4B16] border-[#F1D5B5] dark:bg-[#2F2116] dark:text-[#F2B57A] dark:border-[#533822]',
  'Non-metal': 'bg-[#ECFDF5] text-[#047857] border-[#C2E3D7] dark:bg-[#112620] dark:text-emerald-400 dark:border-[#285047]',
  'Noble Gas': 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE] dark:bg-[#241938] dark:text-violet-300 dark:border-[#4C3275]',
};

interface StabilityStatus {
  label: string;
  tone: 'emerald' | 'cobalt' | 'amber' | 'rose' | 'violet';
  detail: string;
}

function getStabilityStatus(el: ValencyElement, shells: number[], charge: number): StabilityStatus {
  const outer = shells[shells.length - 1] ?? 0;

  if (el.symbol === 'H') {
    if (charge === 0) {
      return {
        label: 'Reactive · Needs 1 e⁻ (or Covalent)',
        tone: 'amber',
        detail: 'Can lose 1 e⁻ (H⁺), gain 1 e⁻ for He duplet (H⁻), or share 1 pair.',
      };
    }
    if (charge === -1) {
      return {
        label: 'Duplet Achieved ✓ (H⁻ Hydride)',
        tone: 'emerald',
        detail: 'K-shell is full with 2 e⁻ (He configuration).',
      };
    }
    if (charge === 1) {
      return {
        label: 'Bare Proton H⁺ (Acidic Ion)',
        tone: 'cobalt',
        detail: 'Exists hydrated as H₃O⁺ in aqueous acids (empty K-shell).',
      };
    }
  }

  if (el.variableIons) {
    const matched = el.variableIons.find((vi) => vi.charge === charge);
    if (matched) {
      return {
        label: `${matched.symbol} Stable Ion ✓ (${matched.subshellConfig})`,
        tone: 'emerald',
        detail: matched.note,
      };
    }
    if (charge === 0) {
      return {
        label: `Neutral Atom (${el.subshellConfig})`,
        tone: 'cobalt',
        detail: 'Use − Remove e⁻ or click a target ion button to inspect valence-electron loss.',
      };
    }
  }

  if (el.bondingBehavior === 'covalent' && charge === 0) {
    return {
      label: 'Covalent Preference',
      tone: 'amber',
      detail: `${el.name} prefers sharing ${el.valency} e⁻ covalently rather than forming ${el.symbol}${formatChargeSuperscript(el.valency)} or ${el.symbol}${formatChargeSuperscript(-el.valency)}.`,
    };
  }

  if (el.bondingBehavior === 'covalent' && Math.abs(charge) >= 3) {
    return {
      label: 'Energetically Unfavourable Ion',
      tone: 'rose',
      detail: `Real ${el.name} compounds share electrons covalently instead of forming free ${formatIonWithCharge(el.symbol, charge)}.`,
    };
  }

  if (shells.length === 1 && outer === 2) {
    return {
      label: 'Duplet Achieved ✓',
      tone: 'emerald',
      detail: charge === 0 ? 'Complete K-shell (He inert gas).' : `Matches Helium duplet (2) as ${formatIonWithCharge(el.symbol, charge)}.`,
    };
  }

  if (shells.length >= 2 && outer === 8 && el.isMainGroup) {
    return {
      label: 'Octet Achieved ✓',
      tone: 'emerald',
      detail: charge === 0 ? 'Complete outer octet (noble gas).' : `Stable noble-gas octet (${shells.join(', ')}) as ${formatIonWithCharge(el.symbol, charge)}.`,
    };
  }

  return {
    label: 'Unstable',
    tone: 'amber',
    detail: `Outer ${SHELL_NAMES[shells.length - 1] ?? 'valence'} shell has ${outer} e⁻. Target is ${shells.length === 1 ? 'a duplet (2)' : 'an octet (8)'}.`,
  };
}

const STABILITY_TONE_CLASS: Record<StabilityStatus['tone'], string> = {
  emerald: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-[#112620] dark:text-emerald-300 dark:border-[#245746]',
  cobalt: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE] dark:bg-[#162235] dark:text-[#93C5FD] dark:border-[#2C4A70]',
  amber: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-[#2B1F11] dark:text-amber-300 dark:border-[#5D411E]',
  rose: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] dark:bg-[#2D1519] dark:text-rose-300 dark:border-[#63262F]',
  violet: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE] dark:bg-[#241938] dark:text-violet-300 dark:border-[#4C3275]',
};

// =========================================================================
// ANIMATED CONCENTRIC BOHR MODEL SVG
// =========================================================================
const BohrModelSVG: React.FC<{
  element: ValencyElement;
  shells: number[];
  originalShellCount: number;
  pulseEvent: { id: number; dir: 'add' | 'remove' | 'reset' } | null;
}> = ({ element, shells, originalShellCount, pulseEvent }) => {
  const cx = 190;
  const cy = 200;
  const visibleRings = Math.max(shells.length, originalShellCount);
  const maxRadius = 148;
  const minRadius = 54;
  const step = visibleRings > 1 ? (maxRadius - minRadius) / (visibleRings - 1) : 0;

  const outermostOccupiedIdx = (() => {
    for (let i = shells.length - 1; i >= 0; i--) {
      if (shells[i] > 0) return i;
    }
    return -1;
  })();

  const emptiedRingRadius =
    originalShellCount > shells.length
      ? minRadius + (originalShellCount - 1) * step
      : null;

  return (
    <svg
      viewBox="0 0 380 400"
      className="w-full h-auto max-w-[360px] mx-auto block select-none"
      role="img"
      aria-label={`Bohr shell diagram for ${element.name} showing electron configuration ${shells.join(', ')}`}
    >
      <defs>
        <radialGradient id="valency-nucleus-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#2563EB" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="valency-nucleus-core" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>
      </defs>

      {/* Ambient Nucleus Glow */}
      <circle cx={cx} cy={cy} r={66} fill="url(#valency-nucleus-glow)" />

      {/* Emptied outer shell ghost ring so Na+ dropping M-shell is unmistakably visible */}
      {emptiedRingRadius !== null && (
        <g className="transition-opacity duration-500 opacity-55">
          <circle
            cx={cx}
            cy={cy}
            r={emptiedRingRadius}
            fill="none"
            className="stroke-amber-500/45 dark:stroke-amber-400/40"
            strokeWidth="1.25"
            strokeDasharray="5 6"
          />
          <text
            x={cx}
            y={cy - emptiedRingRadius - 7}
            textAnchor="middle"
            className="fill-amber-700/80 dark:fill-amber-300/80 font-mono text-[9.5px] font-semibold"
          >
            {SHELL_NAMES[originalShellCount - 1]} emptied
          </text>
        </g>
      )}

      {/* Active Concentric Orbital Rings */}
      {shells.map((count, ringIdx) => {
        const r = minRadius + ringIdx * step;
        const isOutermost = ringIdx === outermostOccupiedIdx;
        const isEmpty = count === 0;
        return (
          <g key={`ring-${ringIdx}`} className="transition-all duration-500">
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              className={
                isEmpty
                  ? 'stroke-stone-300/40 dark:stroke-stone-700/40'
                  : isOutermost
                    ? 'stroke-amber-500/75 dark:stroke-amber-400/70'
                    : 'stroke-[#2563EB]/40 dark:stroke-[#60A5FA]/35'
              }
              strokeWidth={isOutermost && !isEmpty ? 2 : 1.4}
              strokeDasharray={isEmpty ? '4 5' : undefined}
            />
            <rect
              x={cx - 11}
              y={cy + r - 8}
              width={22}
              height={15}
              rx={7}
              className="fill-[#FAF8F6] dark:fill-[#121316]"
            />
            <text
              x={cx}
              y={cy + r + 3}
              textAnchor="middle"
              className={`font-mono text-[9.5px] font-bold ${
                isOutermost && !isEmpty
                  ? 'fill-[#B45309] dark:fill-amber-300'
                  : 'fill-stone-500 dark:fill-stone-400'
              }`}
            >
              {SHELL_NAMES[ringIdx]}
            </text>
          </g>
        );
      })}

      {/* Electron Dots evenly distributed around each occupied shell */}
      {shells.map((count, ringIdx) => {
        const r = minRadius + ringIdx * step;
        const isOutermost = ringIdx === outermostOccupiedIdx;
        const dotRadius = count > 20 ? 3.8 : count > 12 ? 4.8 : isOutermost ? 6.5 : 5.4;

        return Array.from({ length: count }).map((_, eIdx) => {
          const angle = (eIdx / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          return (
            <g
              key={`e-${ringIdx}-${eIdx}`}
              className="transition-all duration-500"
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              {isOutermost && (
                <circle
                  cx={x}
                  cy={y}
                  r={dotRadius + 3.5}
                  className="fill-amber-400/25 dark:fill-amber-300/25"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={dotRadius}
                className={
                  isOutermost
                    ? 'fill-[#D97706] dark:fill-[#FBBF24] stroke-white dark:stroke-[#121316]'
                    : 'fill-[#2563EB] dark:fill-[#60A5FA] stroke-white dark:stroke-[#121316]'
                }
                strokeWidth="1.4"
              />
            </g>
          );
        });
      })}

      {/* Departing / Arriving electron pulse ring */}
      {pulseEvent && pulseEvent.dir !== 'reset' && (
        <circle
          key={pulseEvent.id}
          cx={cx}
          cy={cy - maxRadius}
          r={10}
          className={
            pulseEvent.dir === 'remove'
              ? 'fill-amber-400/70 stroke-[#C2410C]'
              : 'fill-emerald-400/70 stroke-[#047857]'
          }
          strokeWidth="2"
        >
          <animate
            attributeName="cy"
            from={pulseEvent.dir === 'remove' ? cy - minRadius - Math.max(0, outermostOccupiedIdx) * step : 18}
            to={pulseEvent.dir === 'remove' ? 16 : cy - minRadius - Math.max(0, outermostOccupiedIdx) * step}
            dur="0.55s"
            fill="freeze"
          />
          <animate attributeName="opacity" from="1" to="0" dur="0.55s" fill="freeze" />
          <animate attributeName="r" from="6" to="14" dur="0.55s" fill="freeze" />
        </circle>
      )}

      {/* Glowing Nucleus Core */}
      <circle cx={cx} cy={cy} r={28} fill="url(#valency-nucleus-core)" />
      <circle
        cx={cx}
        cy={cy}
        r={28}
        fill="none"
        className="stroke-white/40"
        strokeWidth="1.5"
      />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        className="fill-white font-display text-[17px] font-bold"
      >
        {element.symbol}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        className="fill-sky-100 font-mono text-[10px] font-semibold"
      >
        {element.z} p⁺
      </text>
    </svg>
  );
};

// =========================================================================
// TWO-ELEMENT ELECTRON-TRANSFER PAIRING SUB-VIEW
// =========================================================================
const ElectronTransferPairingView: React.FC = () => {
  const [metalSym, setMetalSym] = useState<(typeof PAIRING_METALS)[number]>('Mg');
  const [nonMetalSym, setNonMetalSym] = useState<(typeof PAIRING_NON_METALS)[number]>('Cl');
  const [transferred, setTransferred] = useState(false);
  const [animRunId, setAnimRunId] = useState(0);

  const metal = MAIN_GROUP_ELEMENTS.find((e) => e.symbol === metalSym)!;
  const nonMetal = MAIN_GROUP_ELEMENTS.find((e) => e.symbol === nonMetalSym)!;

  const g = gcd(metal.valency, nonMetal.valency);
  const metalCount = nonMetal.valency / g;
  const nonMetalCount = metal.valency / g;
  const totalTransferred = metalCount * metal.valency;

  const formulaText = `${metal.symbol}${metalCount > 1 ? toSubscript(metalCount) : ''}${nonMetal.symbol}${nonMetalCount > 1 ? toSubscript(nonMetalCount) : ''}`;
  const metalIonFormula = `${metalCount > 1 ? `${metalCount} ` : ''}${formatIonWithCharge(metal.symbol, metal.valency)}`;
  const nonMetalIonFormula = `${nonMetalCount > 1 ? `${nonMetalCount} ` : ''}${formatIonWithCharge(nonMetal.symbol, -nonMetal.valency)}`;

  const handleTransfer = () => {
    setTransferred(true);
    setAnimRunId((id) => id + 1);
  };

  const handlePickPair = (m: (typeof PAIRING_METALS)[number], nm: (typeof PAIRING_NON_METALS)[number]) => {
    setMetalSym(m);
    setNonMetalSym(nm);
    setTransferred(false);
  };

  const metalAfterShells = metal.nobleTargetShells || computeAdjustedShells(metal, -metal.valency);
  const nonMetalAfterShells = nonMetal.nobleTargetShells || computeAdjustedShells(nonMetal, nonMetal.valency);

  // Build flying electron arcs from each metal copy to each non-metal copy
  const svgHeight = Math.max(metalCount, nonMetalCount) * 108 + 44;
  const metalPositions = Array.from({ length: metalCount }).map((_, i) => ({
    x: 112,
    y: (svgHeight / (metalCount + 1)) * (i + 1),
  }));
  const nonMetalPositions = Array.from({ length: nonMetalCount }).map((_, i) => ({
    x: 428,
    y: (svgHeight / (nonMetalCount + 1)) * (i + 1),
  }));

  const transfers: Array<{ from: { x: number; y: number }; to: { x: number; y: number }; idx: number }> = [];
  let mIdx = 0;
  let mUsed = 0;
  let nmIdx = 0;
  let nmUsed = 0;
  for (let i = 0; i < totalTransferred; i++) {
    transfers.push({ from: metalPositions[mIdx], to: nonMetalPositions[nmIdx], idx: i });
    mUsed++;
    nmUsed++;
    if (mUsed >= metal.valency) {
      mIdx = Math.min(mIdx + 1, metalCount - 1);
      mUsed = 0;
    }
    if (nmUsed >= nonMetal.valency) {
      nmIdx = Math.min(nmIdx + 1, nonMetalCount - 1);
      nmUsed = 0;
    }
  }

  return (
    <div className="space-y-5">
      {/* Pickers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            1. Pick Metal (Electron Donor)
          </div>
          <div className="flex flex-wrap gap-2">
            {PAIRING_METALS.map((sym) => {
              const el = MAIN_GROUP_ELEMENTS.find((e) => e.symbol === sym)!;
              const active = metalSym === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => handlePickPair(sym, nonMetalSym)}
                  className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                  }`}
                >
                  {sym} ({el.shells.join(',')})
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[20px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
            2. Pick Non-Metal (Electron Acceptor)
          </div>
          <div className="flex flex-wrap gap-2">
            {PAIRING_NON_METALS.map((sym) => {
              const el = MAIN_GROUP_ELEMENTS.find((e) => e.symbol === sym)!;
              const active = nonMetalSym === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => handlePickPair(metalSym, sym)}
                  className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#047857] text-white border-[#047857] dark:bg-emerald-500 dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#047857]'
                  }`}
                >
                  {sym} ({el.shells.join(',')})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Transfer Stage */}
      <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Electron-Transfer Stoichiometry
            </div>
            <div className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {metalCount} {metal.symbol} + {nonMetalCount} {nonMetal.symbol} →{' '}
              <span className="text-[#1D4ED8] dark:text-[#60A5FA]">
                {transferred ? formulaText : `${formulaText} (ready to transfer)`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleTransfer}
              className="min-h-[42px] px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 dark:text-amber-600" />
              <span>{transferred ? 'Replay Transfer' : 'Transfer Electrons'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTransferred(false)}
              className="min-h-[42px] px-3.5 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 hover:border-stone-400 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Pair</span>
            </button>
          </div>
        </div>

        <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] p-2 sm:p-4 overflow-x-auto">
          <svg
            key={`${metalSym}-${nonMetalSym}-${animRunId}`}
            viewBox={`0 0 540 ${svgHeight}`}
            className="w-full h-auto max-w-[540px] mx-auto block"
            role="img"
            aria-label={`Electron transfer from ${metalCount} ${metal.name} atoms to ${nonMetalCount} ${nonMetal.name} atoms forming ${formulaText}`}
          >
            {/* Transfer Arcs */}
            {transfers.map((tr) => {
              const midX = 270;
              const midY = (tr.from.y + tr.to.y) / 2 - 22 - (tr.idx % 3) * 14;
              const d = `M ${tr.from.x + 34} ${tr.from.y} Q ${midX} ${midY} ${tr.to.x - 34} ${tr.to.y}`;
              return (
                <g key={`arc-${tr.idx}`}>
                  <path
                    d={d}
                    fill="none"
                    className={
                      transferred
                        ? 'stroke-amber-500/80 dark:stroke-amber-400/75'
                        : 'stroke-stone-300 dark:stroke-stone-600'
                    }
                    strokeWidth="1.6"
                    strokeDasharray="5 4"
                  />
                  {transferred && (
                    <g>
                      <circle r="7" className="fill-amber-400/35" />
                      <circle r="4.5" className="fill-[#D97706] dark:fill-[#FBBF24] stroke-white dark:stroke-[#121316]" strokeWidth="1">
                        <animateMotion
                          dur={`${0.75 + (tr.idx % 3) * 0.12}s`}
                          fill="freeze"
                          path={d}
                        />
                      </circle>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Center transfer pill */}
            <rect
              x="212"
              y={svgHeight / 2 - 14}
              width="116"
              height="28"
              rx="14"
              className={
                transferred
                  ? 'fill-[#ECFDF5] dark:fill-[#112620] stroke-[#047857]/60 dark:stroke-emerald-400/60'
                  : 'fill-white dark:fill-[#1B1D22] stroke-[#E5E0D8] dark:stroke-[#2E323B]'
              }
              strokeWidth="1.3"
            />
            <text
              x="270"
              y={svgHeight / 2 + 4}
              textAnchor="middle"
              className={`font-mono text-[10.5px] font-bold ${
                transferred
                  ? 'fill-[#047857] dark:fill-emerald-300'
                  : 'fill-stone-600 dark:fill-stone-300'
              }`}
            >
              {transferred ? `${totalTransferred} e⁻ transferred ✓` : `${totalTransferred} e⁻ to transfer`}
            </text>

            {/* Metal Atom Nodes */}
            {metalPositions.map((pos, idx) => {
              const displayShells = transferred ? metalAfterShells : metal.shells;
              return (
                <g key={`m-${idx}`}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={38}
                    fill="none"
                    className={
                      transferred
                        ? 'stroke-[#047857] dark:stroke-emerald-400'
                        : 'stroke-[#1D4ED8]/60 dark:stroke-[#60A5FA]/60'
                    }
                    strokeWidth="2"
                  />
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={25}
                    className="fill-[#1D4ED8] dark:fill-[#2563EB]"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    textAnchor="middle"
                    className="fill-white font-display text-[15px] font-bold"
                  >
                    {transferred ? formatIonWithCharge(metal.symbol, metal.valency) : metal.symbol}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 52}
                    textAnchor="middle"
                    className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
                  >
                    {displayShells.join(', ')}
                  </text>
                </g>
              );
            })}

            {/* Non-Metal Atom Nodes */}
            {nonMetalPositions.map((pos, idx) => {
              const displayShells = transferred ? nonMetalAfterShells : nonMetal.shells;
              return (
                <g key={`nm-${idx}`}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={38}
                    fill="none"
                    className={
                      transferred
                        ? 'stroke-[#047857] dark:stroke-emerald-400'
                        : 'stroke-amber-500/70 dark:stroke-amber-400/70'
                    }
                    strokeWidth="2"
                  />
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={25}
                    className="fill-[#047857] dark:fill-emerald-600"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    textAnchor="middle"
                    className="fill-white font-display text-[15px] font-bold"
                  >
                    {transferred
                      ? formatIonWithCharge(nonMetal.symbol, -nonMetal.valency)
                      : nonMetal.symbol}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 52}
                    textAnchor="middle"
                    className="fill-stone-600 dark:fill-stone-300 font-mono text-[10px] font-semibold"
                  >
                    {displayShells.join(', ')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Balanced Ionic Equation Output */}
        <div className="rounded-2xl bg-[#F5FAF7] dark:bg-[#111C18] border border-[#C2E3D7] dark:border-[#26473B] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-bold">
              Balanced Ionic Formula &amp; Charge Check
            </div>
            <div className="text-base sm:text-lg font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {metalIonFormula} + {nonMetalIonFormula} → {formulaText}
            </div>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#16191F] border border-[#C2E3D7] dark:border-[#26473B] text-xs font-mono font-semibold text-[#047857] dark:text-emerald-300">
            Net Charge: {metalCount}(+{metal.valency}) + {nonMetalCount}(−{nonMetal.valency}) = 0 ✓
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// QUIZ CHALLENGE MODE (10 Randomized Shell-Reading Prompts)
// =========================================================================
const ValencyQuizView: React.FC = () => {
  const [questions, setQuestions] = useState<ValencyQuizQuestion[]>(() =>
    shuffle(VALENCY_QUIZ_BANK).slice(0, 10)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedValency, setPickedValency] = useState<string | null>(null);
  const [pickedCharge, setPickedCharge] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<StoredQuizStats>(() => readQuizStats());

  const current = questions[currentIdx];
  const isCorrect =
    submitted &&
    pickedValency === current.correctValency &&
    pickedCharge === current.correctCharge;

  const handleSubmit = () => {
    if (!pickedValency || !pickedCharge || submitted) return;
    setSubmitted(true);
    if (pickedValency === current.correctValency && pickedCharge === current.correctCharge) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const nextStats: StoredQuizStats = {
        bestScore: Math.max(stats.bestScore, score),
        roundsCompleted: stats.roundsCompleted + 1,
      };
      setStats(nextStats);
      writeQuizStats(nextStats);
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setPickedValency(null);
      setPickedCharge(null);
      setSubmitted(false);
    }
  };

  const startNewRound = () => {
    setQuestions(shuffle(VALENCY_QUIZ_BANK).slice(0, 10));
    setCurrentIdx(0);
    setPickedValency(null);
    setPickedCharge(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-8 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center">
          <Trophy className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Round Complete
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
            You scored {score} / {questions.length}
          </h3>
          <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Best Score: {stats.bestScore} / 10 · Rounds Completed: {stats.roundsCompleted}
          </p>
        </div>
        <button
          type="button"
          onClick={startNewRound}
          className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold cursor-pointer hover:opacity-90"
        >
          Start New 10-Question Round
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E0D8] dark:border-[#2E323B]">
        <div className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
          Question {currentIdx + 1} / {questions.length}
        </div>
        <div className="flex items-center gap-3 text-xs font-mono text-stone-600 dark:text-stone-300 tabular-nums">
          <span>Score: {score}</span>
          <span className="text-stone-400">·</span>
          <span>Best: {stats.bestScore}/10</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          <span>Z = {current.z}</span>
          <span className="text-stone-400">|</span>
          <span>Shells: {current.configText}</span>
        </div>
        <h3 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          {current.prompt}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
            Select Valency
          </div>
          <div className="grid grid-cols-2 gap-2">
            {current.valencyOptions.map((opt) => {
              const selected = pickedValency === opt;
              const highlight = submitted
                ? opt === current.correctValency
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : selected
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] opacity-60'
                : selected
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]';
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={submitted}
                  onClick={() => setPickedValency(opt)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer disabled:cursor-default ${highlight}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
            Select Ion Charge / Bonding
          </div>
          <div className="grid grid-cols-2 gap-2">
            {current.chargeOptions.map((opt) => {
              const selected = pickedCharge === opt;
              const highlight = submitted
                ? opt === current.correctCharge
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : selected
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] opacity-60'
                : selected
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                  : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]';
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={submitted}
                  onClick={() => setPickedCharge(opt)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer disabled:cursor-default ${highlight}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {submitted && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-2.5 text-sm ${
            isCorrect
              ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-200'
              : 'bg-[#FEF2F2] dark:bg-[#2D1519] border-[#FECACA] dark:border-[#63262F] text-[#991B1B] dark:text-rose-200'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <div className="font-mono text-xs font-bold">
              {isCorrect
                ? 'Correct!'
                : `Expected: Valency = ${current.correctValency}, Charge = ${current.correctCharge}`}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{current.explanation}</p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
        {!submitted ? (
          <button
            type="button"
            disabled={!pickedValency || !pickedCharge}
            onClick={handleSubmit}
            className="min-h-[42px] px-5 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold disabled:opacity-40 cursor-pointer"
          >
            Check Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="min-h-[42px] px-5 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{currentIdx + 1 >= questions.length ? 'Finish Round' : 'Next Question'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// MAIN PAGE: VALENCY & CHARGE DETECTOR LAB
// =========================================================================
export const ValencyChargeLab: React.FC = () => {
  const [mode, setMode] = useState<LabMode>('explore');
  const [group, setGroup] = useState<'main' | 'variable'>('main');
  const [selectedId, setSelectedId] = useState<string>('Na');
  const [electronDelta, setElectronDelta] = useState<number>(0);
  const [pulseEvent, setPulseEvent] = useState<{ id: number; dir: 'add' | 'remove' | 'reset' } | null>(null);
  const modeTabsRef = useRef<HTMLDivElement | null>(null);

  const handleModeChange = (nextMode: LabMode) => {
    setMode(nextMode);
    requestAnimationFrame(() => {
      const el = modeTabsRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 72) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  useEffect(() => {
    const prev = document.title;
    document.title = 'Valency & Charge Detector | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  const catalog = group === 'main' ? MAIN_GROUP_ELEMENTS : VARIABLE_VALENCY_ELEMENTS;
  const element = useMemo(
    () => catalog.find((e) => e.id === selectedId) || catalog[0],
    [catalog, selectedId]
  );

  const liveShells = useMemo(
    () => computeAdjustedShells(element, electronDelta),
    [element, electronDelta]
  );
  const currentElectrons = element.z + electronDelta;
  const netCharge = element.z - currentElectrons;
  const stability = useMemo(
    () => getStabilityStatus(element, liveShells, netCharge),
    [element, liveShells, netCharge]
  );

  const triggerPulse = (dir: 'add' | 'remove' | 'reset') => {
    setPulseEvent({ id: Date.now() + Math.random(), dir });
  };

  const handleSelectElement = (el: ValencyElement) => {
    setSelectedId(el.id);
    setElectronDelta(0);
    setPulseEvent(null);
  };

  const handleSwitchGroup = (next: 'main' | 'variable') => {
    setGroup(next);
    setSelectedId(next === 'main' ? 'Na' : 'Fe-var');
    setElectronDelta(0);
    setPulseEvent(null);
  };

  const handleRemoveElectron = () => {
    const maxLoss = element.isMainGroup ? Math.min(4, element.z) : 4;
    if (-electronDelta >= maxLoss || currentElectrons <= 0) return;
    setElectronDelta((d) => d - 1);
    triggerPulse('remove');
  };

  const handleAddElectron = () => {
    const maxGain = element.isMainGroup ? 4 : 2;
    if (electronDelta >= maxGain) return;
    setElectronDelta((d) => d + 1);
    triggerPulse('add');
  };

  const handleAutoStabilize = () => {
    if (element.bondingBehavior === 'noble' || element.bondingBehavior === 'covalent') {
      setElectronDelta(0);
      triggerPulse('reset');
      return;
    }
    if (element.symbol === 'H') {
      setElectronDelta(1); // H- duplet
      triggerPulse('add');
      return;
    }
    if (element.variableIons && element.variableIons.length > 0) {
      const target = element.variableIons[0];
      setElectronDelta(-target.charge);
      triggerPulse('remove');
      return;
    }
    const targetDelta = -element.primaryIonCharge;
    setElectronDelta(targetDelta);
    triggerPulse(targetDelta < 0 ? 'remove' : targetDelta > 0 ? 'add' : 'reset');
  };

  const ionLabel =
    netCharge === 0 ? element.symbol : formatIonWithCharge(element.symbol, netCharge);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Breadcrumb */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D8] dark:border-[#2A2D34]">
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <Link
            to="/labs"
            className="text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Labs</span>
          </Link>
          <span className="text-stone-400">/</span>
          <span className="uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
            Valency &amp; Charge Detector
          </span>
        </div>

        <Link
          to="/labs/polyatomic-charges"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#1D4ED8]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Polyatomic Ion Charge Lab</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-[#112620] border border-[#A7F3D0] dark:border-[#245746] text-[11px] font-mono font-semibold text-[#047857] dark:text-emerald-300">
            <Sparkles className="w-3 h-3" />
            <span>New · Foundation Lab</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Classes IX–XI · Bohr-Shell &amp; Variable Valency
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Element Valency &amp; Charge Detector
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Remove or add outer-shell electrons interactively, watch shells empty to reach duplets or octets, explore covalent exceptions (B, C, Si) and variable-valency metals (Fe, Cu, Pb, Sn), pair ions visually, and test your mastery.
        </p>
      </header>

      {/* Mode Switcher */}
      <div ref={modeTabsRef} className="scroll-mt-24 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'explore', label: 'Explore Mode', icon: Atom },
            { id: 'pair', label: 'Pair & Transfer', icon: Zap },
            { id: 'quiz', label: 'Quiz Challenge', icon: Trophy },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleModeChange(tab.id)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mode 1: Explore Bohr Shell */}
      {mode === 'explore' && (
        <div className="space-y-5">
          {/* Compact Periodic Selector Bar */}
          <section className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSwitchGroup('main')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                    group === 'main'
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                  }`}
                >
                  Main Group (Z = 1–20)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchGroup('variable')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                    group === 'variable'
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                  }`}
                >
                  Transition &amp; p-Block Ions (Fe, Cu, Zn, Ag, Pb, Sn, Al)
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-stone-500 dark:text-stone-400">
                {(['Metal', 'Metalloid', 'Non-metal', 'Noble Gas'] as ElementCategory[]).map((cat) => (
                  <span key={cat} className="inline-flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${CATEGORY_DOT[cat]}`} />
                    <span>{cat}</span>
                  </span>
                ))}
              </div>
            </div>

            <div
              className={
                group === 'main'
                  ? 'grid grid-cols-5 md:grid-cols-10 gap-1.5'
                  : 'grid grid-cols-4 sm:grid-cols-7 gap-1.5'
              }
            >
              {catalog.map((el) => {
                const active = el.id === element.id;
                return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => handleSelectElement(el)}
                    aria-pressed={active}
                    className={`w-full min-w-0 px-2 py-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] shadow-sm scale-[1.03]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[9px] font-mono opacity-75">
                      <span>{el.z}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT[el.category]}`} />
                    </div>
                    <div className="text-sm font-display font-bold leading-tight">{el.symbol}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Main Simulator Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: Bohr Shell Canvas */}
            <section className="lg:col-span-6 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Z = {element.z} · {element.name}
                  </div>
                  <div className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] flex items-center gap-2">
                    <span>{ionLabel}</span>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-semibold ${CATEGORY_BADGE[element.category]}`}>
                      {element.category}
                    </span>
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-stone-500 dark:text-stone-400">
                  <div>Outer valence</div>
                  <div className="text-base font-bold text-[#B45309] dark:text-amber-300">
                    {liveShells[liveShells.length - 1] ?? 0} e⁻
                  </div>
                </div>
              </div>

              <div className="rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] p-2 sm:p-4">
                <BohrModelSVG
                  element={element}
                  shells={liveShells}
                  originalShellCount={element.shells.length}
                  pulseEvent={pulseEvent}
                />
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleRemoveElectron}
                  disabled={currentElectrons <= 0 || -electronDelta >= 4}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#FEF3E7] dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-xs font-mono font-semibold text-[#9A4B16] dark:text-amber-300 hover:border-[#C2410C] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                  <span>Remove e⁻</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddElectron}
                  disabled={electronDelta >= (element.isMainGroup ? 4 : 2)}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#C9DCF0] dark:border-[#2C4663] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:border-[#1D4ED8] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add e⁻</span>
                </button>
                <button
                  type="button"
                  onClick={handleAutoStabilize}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316] text-xs font-mono font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Auto-Stabilize</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setElectronDelta(0);
                    triggerPulse('reset');
                  }}
                  className="min-h-[42px] px-3.5 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 hover:border-stone-400 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Neutral</span>
                </button>
              </div>
            </section>

            {/* Right: Charge Balance Meter & NCERT Chemistry Notes */}
            <section className="lg:col-span-6 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                {/* Live Charge Balance Meter */}
                <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                    Live Charge Balance Meter <span className="normal-case">(p⁺ − e⁻)</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center font-mono tabular-nums">
                    <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
                      <div className="text-[10px] text-stone-500 dark:text-stone-400">Protons</div>
                      <div className="text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                        +{element.z}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
                      <div className="text-[10px] text-stone-500 dark:text-stone-400">Electrons</div>
                      <div className="text-lg font-bold text-[#B45309] dark:text-amber-300">
                        −{currentElectrons}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
                      <div className="text-[10px] text-stone-500 dark:text-stone-400">Net Charge</div>
                      <div className="text-lg font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                        {netCharge > 0 ? `+${netCharge}` : netCharge < 0 ? `−${Math.abs(netCharge)}` : '0'}
                      </div>
                    </div>
                  </div>

                  {/* Stability Badge */}
                  <div className={`rounded-2xl border p-3 space-y-0.5 ${STABILITY_TONE_CLASS[stability.tone]}`}>
                    <div className="text-xs font-mono font-bold">{stability.label}</div>
                    <div className="text-xs opacity-90">{stability.detail}</div>
                  </div>
                </div>

                {/* Shell Breakdown Chips */}
                <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-500 dark:text-stone-400">
                    <span>Shell Configuration</span>
                    <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      {liveShells.join(', ')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {liveShells.map((cnt, i) => (
                      <div
                        key={i}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono tabular-nums"
                      >
                        <span className="text-stone-500">{SHELL_NAMES[i]}:</span>{' '}
                        <strong className="text-[#1A1918] dark:text-[#F5F3EF]">{cnt}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                      Valency
                    </div>
                    <div className="text-lg font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      {element.valencyLabel}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                      Primary Ion / Mode
                    </div>
                    <div className="text-lg font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {element.primaryIonSymbol}
                    </div>
                  </div>
                </div>

                {/* Variable Valency Ion Chips (Transition & p-block metals) */}
                {element.variableIons && element.variableIons.length > 0 && (
                  <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
                      Common Ion States ({element.subshellConfig})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {element.variableIons.map((vi) => {
                        const active = -electronDelta === vi.charge;
                        return (
                          <button
                            key={vi.symbol}
                            type="button"
                            onClick={() => {
                              setElectronDelta(-vi.charge);
                              triggerPulse('remove');
                            }}
                            className={`px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                                : 'bg-white dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                            }`}
                          >
                            <div className="text-xs font-mono font-bold">
                              {vi.symbol} · {vi.name}
                            </div>
                            <div className="text-[10px] font-mono opacity-85">
                              {vi.subshellConfig}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* NCERT Reasoning Note */}
              <div className="rounded-[20px] bg-[#F5FAF7] dark:bg-[#111C18] border border-[#C2E3D7] dark:border-[#26473B] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 p-4 space-y-1">
                <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-bold">
                  NCERT Chemical Reasoning
                </div>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                  {element.reasoningNote}
                </p>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Mode 2: Pair & Transfer */}
      {mode === 'pair' && <ElectronTransferPairingView />}

      {/* Mode 3: Quiz Challenge */}
      {mode === 'quiz' && <ValencyQuizView />}
    </div>
  );
};
