import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Atom,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  CHARGE_CHALLENGE_ITEMS,
  CHARGE_PILL_OPTIONS,
  ChargeChallengeItem,
  LewisAtom,
  LewisBond,
  LewisStructureForm,
  POLYATOMIC_GROUPS,
  POLYATOMIC_IONS,
  PolyatomicGroup,
  PolyatomicIon,
  computeAtomFormalCharge,
  computeFormElectrons,
  formatSignedChargePill,
} from '../data/polyatomicIonsData';
import { formatChargeSuperscript } from '../data/valencyElementsData';

const MASTERY_STORAGE_KEY = 'fluxlab_polyatomic_mastery_v1';

type LabTab = 'lewis' | 'oxidation' | 'challenge';

function readPolyMastery(): string[] {
  try {
    const raw = localStorage.getItem(MASTERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writePolyMastery(ids: string[]): void {
  try {
    localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // Ignore storage errors
  }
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
 * Computes clean angular positions for 1–3 lone pairs on an atom so dots sit
 * comfortably in open sectors AWAY from all incident bond directions.
 */
function getLonePairAngles(atom: LewisAtom, allAtoms: LewisAtom[], bonds: LewisBond[]): number[] {
  const count = atom.lonePairCount;
  if (count <= 0) return [];

  const bondAngles: number[] = [];
  for (const b of bonds) {
    if (b.from === atom.id || b.to === atom.id) {
      const otherId = b.from === atom.id ? b.to : b.from;
      const other = allAtoms.find((a) => a.id === otherId);
      if (other) {
        bondAngles.push(Math.atan2(other.y - atom.y, other.x - atom.x));
      }
    }
  }

  if (bondAngles.length === 0) {
    return Array.from({ length: count }).map((_, i) => (i / count) * Math.PI * 2 - Math.PI / 2);
  }

  // Case: 1 bond (terminal atom like =O, -O⁻, CN⁻) — distribute symmetrically opposite the bond!
  if (bondAngles.length === 1) {
    const opp = bondAngles[0] + Math.PI;
    if (count === 1) return [opp];
    if (count === 2) return [opp - 0.58, opp + 0.58];
    return [opp - 1.05, opp, opp + 1.05];
  }

  // Case: >=2 bonds — find the largest angular gap between consecutive sorted bond angles
  const normalized = bondAngles
    .map((a) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2))
    .sort((a, b) => a - b);

  let bestStart = 0;
  let bestGap = -1;
  for (let i = 0; i < normalized.length; i++) {
    const a = normalized[i];
    const b = i + 1 < normalized.length ? normalized[i + 1] : normalized[0] + Math.PI * 2;
    const gap = b - a;
    if (gap > bestGap) {
      bestGap = gap;
      bestStart = a;
    }
  }

  return Array.from({ length: count }).map(
    (_, idx) => bestStart + (bestGap * (idx + 1)) / (count + 1)
  );
}

function getFormalChargeBadgeColors(fc: number): {
  bg: string;
  text: string;
  border: string;
  svgFill: string;
  svgStroke: string;
  svgText: string;
} {
  if (fc > 0) {
    return {
      bg: 'bg-[#EFF6FF] dark:bg-[#162235]',
      text: 'text-[#1D4ED8] dark:text-[#93C5FD]',
      border: 'border-[#BFDBFE] dark:border-[#2C4A70]',
      svgFill: '#DBEAFE',
      svgStroke: '#1D4ED8',
      svgText: '#1E3A8A',
    };
  }
  if (fc < 0) {
    return {
      bg: 'bg-[#FEF2F2] dark:bg-[#2D1519]',
      text: 'text-[#B91C1C] dark:text-rose-300',
      border: 'border-[#FECACA] dark:border-[#63262F]',
      svgFill: '#FEE2E2',
      svgStroke: '#B91C1C',
      svgText: '#7F1D1D',
    };
  }
  return {
    bg: 'bg-[#F2EFEA] dark:bg-[#23262F]',
    text: 'text-stone-600 dark:text-stone-300',
    border: 'border-[#E5E0D8] dark:border-[#343844]',
    svgFill: '#F1F5F9',
    svgStroke: '#64748B',
    svgText: '#334155',
  };
}

function extractAtomIndex(atom: LewisAtom): string | null {
  if (!atom.label) return null;
  if (atom.label === 'O_b') return 'b';
  if (atom.label.length > atom.symbol.length && atom.label.startsWith(atom.symbol)) {
    return atom.label.slice(atom.symbol.length);
  }
  return null;
}

function renderAtomLabelHtml(label?: string, fallback?: string): React.ReactNode {
  const raw = label || fallback || '';
  if (raw === 'O_b') {
    return (
      <>
        O<sub>b</sub>
      </>
    );
  }
  return raw;
}

function angularDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % (Math.PI * 2);
  return diff > Math.PI ? Math.PI * 2 - diff : diff;
}

function getBestIndexPosition(
  atom: LewisAtom,
  r: number,
  lpAngles: number[],
  allAtoms: LewisAtom[],
  bonds: LewisBond[],
  hasFcPill: boolean
): { x: number; y: number } {
  const obstacles: number[] = [...lpAngles];
  for (const b of bonds) {
    if (b.from === atom.id || b.to === atom.id) {
      const otherId = b.from === atom.id ? b.to : b.from;
      const other = allAtoms.find((a) => a.id === otherId);
      if (other) {
        obstacles.push(Math.atan2(other.y - atom.y, other.x - atom.x));
      }
    }
  }
  if (hasFcPill) {
    obstacles.push(-Math.PI / 4);
  }

  // Prefer bottom-right first when tied, then bottom-left, top-left, top-right
  const candidates = [
    Math.PI / 4,
    (3 * Math.PI) / 4,
    (-3 * Math.PI) / 4,
    -Math.PI / 4,
  ];
  let bestAngle = Math.PI / 4;
  let bestScore = -1;
  for (const cand of candidates) {
    const minSep =
      obstacles.length === 0
        ? Math.PI
        : Math.min(...obstacles.map((o) => angularDistance(cand, o)));
    if (minSep > bestScore + 0.05) {
      bestScore = minSep;
      bestAngle = cand;
    }
  }
  const dist = r + 15;
  return {
    x: atom.x + Math.cos(bestAngle) * dist,
    y: atom.y + Math.sin(bestAngle) * dist + 3.5,
  };
}

function getBadgePosition(
  atom: LewisAtom,
  r: number,
  lpAngles: number[]
): { x: number; y: number } {
  const ang = -Math.PI / 4; // 45° top-right diagonal
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const lpDist = atom.symbol.length > 1 ? 30 : 28;
  const minClearDist = 10 + 3.2 + 2.5; // badge r=10, lone-pair dot r=3.2, 2.5px gap
  let d = r + 11; // ~6px further radially outward than the old (r-3, -r+2) offset

  for (const lpAng of lpAngles) {
    const mx = Math.cos(lpAng) * lpDist;
    const my = Math.sin(lpAng) * lpDist;
    const tx = -Math.sin(lpAng) * 4.4;
    const ty = Math.cos(lpAng) * 4.4;
    for (const [px, py] of [
      [mx - tx, my - ty],
      [mx + tx, my + ty],
    ]) {
      const proj = px * ux + py * uy;
      const perpSq = Math.max(0, px * px + py * py - proj * proj);
      if (perpSq < minClearDist * minClearDist) {
        const req = proj + Math.sqrt(minClearDist * minClearDist - perpSq);
        if (req > d) d = req;
      }
    }
  }

  return { x: atom.x + ux * d, y: atom.y + uy * d };
}

// =========================================================================
// 2D LEWIS STRUCTURE SVG
// =========================================================================
const LewisStructureSVG: React.FC<{
  ion: PolyatomicIon;
  form: LewisStructureForm;
  selectedAtomId: string;
  onSelectAtom: (id: string) => void;
  displayCharge: number;
  isBalanced: boolean;
}> = ({ ion, form, selectedAtomId, onSelectAtom, displayCharge, isBalanced }) => {
  const atomMap = useMemo(() => {
    const map = new Map<string, LewisAtom>();
    for (const a of form.atoms) map.set(a.id, a);
    return map;
  }, [form.atoms]);

  return (
    <svg
      viewBox="0 -16 420 312"
      className="w-full h-auto max-w-[460px] mx-auto block select-none"
      role="img"
      aria-label={`Lewis structure of ${ion.name} (${ion.formulaPlain}), ${form.label}`}
    >
      {/* Subtle Square Ion Brackets */}
      <path
        d="M 28 20 L 16 20 L 16 262 L 28 262"
        fill="none"
        className={
          isBalanced
            ? 'stroke-stone-400/75 dark:stroke-stone-500/75'
            : 'stroke-amber-500/80 dark:stroke-amber-400/80'
        }
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 374 20 L 386 20 L 386 262 L 374 262"
        fill="none"
        className={
          isBalanced
            ? 'stroke-stone-400/75 dark:stroke-stone-500/75'
            : 'stroke-amber-500/80 dark:stroke-amber-400/80'
        }
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Superscript Net Charge outside right bracket */}
      <text
        x="394"
        y="36"
        textAnchor="start"
        className={`font-mono text-[18px] font-bold ${
          !isBalanced
            ? 'fill-[#B45309] dark:fill-amber-300'
            : displayCharge > 0
              ? 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
              : displayCharge < 0
                ? 'fill-[#B91C1C] dark:fill-rose-400'
                : 'fill-stone-500 dark:fill-stone-400'
        }`}
      >
        {displayCharge === 0 ? '0' : formatChargeSuperscript(displayCharge)}
      </text>

      {/* Bonds (single, double, triple with crisp perpendicular spacing) */}
      {form.bonds.map((bond, idx) => {
        const a = atomMap.get(bond.from);
        const b = atomMap.get(bond.to);
        if (!a || !b) return null;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const offsets =
          bond.order === 1 ? [0] : bond.order === 2 ? [-4.2, 4.2] : [-6.5, 0, 6.5];

        return (
          <g key={`bond-${idx}`}>
            {offsets.map((off, oIdx) => (
              <line
                key={oIdx}
                x1={a.x + nx * off}
                y1={a.y + ny * off}
                x2={b.x + nx * off}
                y2={b.y + ny * off}
                className="stroke-[#1A1918] dark:stroke-[#E5E0D8]"
                strokeWidth={bond.order === 3 ? 2.1 : 2.5}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}

      {/* Lone-Pair Dots (placed cleanly in open sectors away from bonds) */}
      {form.atoms.map((atom) => {
        const angles = getLonePairAngles(atom, form.atoms, form.bonds);
        const dist = atom.symbol.length > 1 ? 30 : 28;
        return (
          <g key={`lp-${atom.id}`}>
            {angles.map((ang, lpIdx) => {
              const mx = atom.x + Math.cos(ang) * dist;
              const my = atom.y + Math.sin(ang) * dist;
              const tx = -Math.sin(ang) * 4.4;
              const ty = Math.cos(ang) * 4.4;
              return (
                <g key={lpIdx}>
                  <circle
                    cx={mx - tx}
                    cy={my - ty}
                    r={3.2}
                    className="fill-[#D97706] dark:fill-[#FBBF24]"
                  />
                  <circle
                    cx={mx + tx}
                    cy={my + ty}
                    r={3.2}
                    className="fill-[#D97706] dark:fill-[#FBBF24]"
                  />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Clickable / Hoverable Atoms + Index Subscripts + Formal Charge Badges */}
      {form.atoms.map((atom) => {
        const { FC } = computeAtomFormalCharge(atom, form.bonds);
        const colors = getFormalChargeBadgeColors(FC);
        const selected = atom.id === selectedAtomId;
        const r = atom.symbol === 'H' ? 16 : atom.symbol.length > 1 ? 22 : 20;
        const idxSub = extractAtomIndex(atom);
        const lpAngles = getLonePairAngles(atom, form.atoms, form.bonds);
        const idxPos = idxSub
          ? getBestIndexPosition(atom, r, lpAngles, form.atoms, form.bonds, FC !== 0)
          : null;
        const badgePos = FC !== 0 ? getBadgePosition(atom, r, lpAngles) : null;

        return (
          <g
            key={atom.id}
            onClick={() => onSelectAtom(atom.id)}
            onMouseEnter={() => onSelectAtom(atom.id)}
            className="cursor-pointer group outline-none focus:outline-none focus-visible:outline-none"
            style={{ outline: 'none' }}
            role="button"
            tabIndex={0}
            aria-label={`${atom.label === 'O_b' ? 'O bridging' : atom.label || atom.symbol} atom, formal charge ${FC > 0 ? `+${FC}` : FC < 0 ? `−${Math.abs(FC)}` : '0'}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectAtom(atom.id);
              }
            }}
          >
            {selected && (
              <circle
                cx={atom.x}
                cy={atom.y}
                r={r + 6}
                fill="none"
                className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            )}
            <circle
              cx={atom.x}
              cy={atom.y}
              r={r}
              className={
                selected
                  ? 'fill-[#1A1918] dark:fill-[#F5F3EF] stroke-[#1D4ED8] dark:stroke-[#60A5FA]'
                  : atom.symbol === 'H'
                    ? 'fill-[#FAF8F6] dark:fill-[#1F222A] stroke-stone-400 dark:stroke-stone-500'
                    : 'fill-white dark:fill-[#1B1D22] stroke-[#1A1918]/75 dark:stroke-[#E5E0D8]/75'
              }
              strokeWidth={selected ? 2.2 : 1.7}
            />
            <text
              x={atom.x}
              y={atom.y + 5}
              textAnchor="middle"
              className={`font-display font-bold ${
                atom.symbol.length > 1 ? 'text-[13px]' : 'text-[15px]'
              } ${
                selected
                  ? 'fill-white dark:fill-[#121316]'
                  : 'fill-[#1A1918] dark:fill-[#F5F3EF]'
              }`}
            >
              {atom.symbol}
            </text>

            {/* Subtle muted atom index matching Σ FC pills (O₁, O₂, O₃, O₄, H₁–H₄, C₁/C₂, Cr₁/Cr₂, b) */}
            {idxSub && idxPos && (
              <text
                x={idxPos.x}
                y={idxPos.y}
                textAnchor="middle"
                style={{ paintOrder: 'stroke' }}
                strokeWidth="3"
                strokeLinejoin="round"
                className={`font-mono font-bold stroke-[#FAF8F6] dark:stroke-[#121316] ${
                  idxSub === 'b' ? 'text-[9.5px] italic' : 'text-[11px]'
                } ${
                  selected
                    ? 'fill-[#1D4ED8] dark:fill-[#60A5FA]'
                    : 'fill-stone-500 dark:fill-stone-400'
                }`}
              >
                {idxSub}
              </text>
            )}

            {/* Formal Charge mini pill when FC != 0 */}
            {FC !== 0 && badgePos && (
              <g transform={`translate(${badgePos.x}, ${badgePos.y})`}>
                <circle
                  r={10}
                  fill={colors.svgFill}
                  stroke={colors.svgStroke}
                  strokeWidth="1.5"
                />
                <text
                  y={3.5}
                  textAnchor="middle"
                  fill={colors.svgText}
                  className="font-mono text-[9.5px] font-bold"
                >
                  {FC > 0 ? `+${FC}` : `−${Math.abs(FC)}`}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

// =========================================================================
// SVG TILT BALANCE METER (Electron Ledger Aha! Visual)
// =========================================================================
const TiltBalanceMeter: React.FC<{
  delta: number;
  suppliedV: number;
  placedE: number;
  formulaLabel: string;
}> = ({ delta, suppliedV, placedE, formulaLabel }) => {
  const isBalanced = delta === 0;
  // Positive delta = excess placed e- (tilts right), negative delta = missing e- (tilts left)
  const angle = Math.max(-14, Math.min(14, delta * 7));

  return (
    <div className="space-y-2">
      <svg
        viewBox="0 -14 360 116"
        className="w-full h-auto max-w-[360px] mx-auto block"
        role="img"
        aria-label={`Electron ledger balance meter showing ${suppliedV} supplied versus ${placedE} placed electrons`}
      >
        {/* Base & Fulcrum */}
        <line
          x1="120"
          y1="82"
          x2="240"
          y2="82"
          className="stroke-stone-400 dark:stroke-stone-500"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon
          points="180,46 164,82 196,82"
          className={
            isBalanced
              ? 'fill-[#047857] dark:fill-emerald-400'
              : 'fill-amber-500 dark:fill-amber-400'
          }
        />

        {/* Tilting Beam */}
        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: '180px 46px',
            transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <line
            x1="48"
            y1="46"
            x2="312"
            y2="46"
            className={
              isBalanced
                ? 'stroke-[#047857] dark:stroke-emerald-400'
                : 'stroke-[#1A1918] dark:stroke-[#F5F3EF]'
            }
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Left Pan: ΣV */}
          <rect
            x="14"
            y="14"
            width="102"
            height="28"
            rx="10"
            className="fill-[#EFF6FF] dark:fill-[#162235] stroke-[#1D4ED8]/70 dark:stroke-[#60A5FA]/70"
            strokeWidth="1.5"
          />
          <text
            x="65"
            y="32"
            textAnchor="middle"
            className="fill-[#1D4ED8] dark:fill-[#93C5FD] font-mono text-[10.5px] font-bold"
          >
            ΣV = {suppliedV} e⁻
          </text>

          {/* Right Pan: Placed */}
          <rect
            x="244"
            y="14"
            width="102"
            height="28"
            rx="10"
            className={
              isBalanced
                ? 'fill-[#ECFDF5] dark:fill-[#112620] stroke-[#047857]/70 dark:stroke-emerald-400/70'
                : 'fill-[#FEF3E7] dark:fill-[#2F2116] stroke-[#C2410C]/70 dark:stroke-amber-400/70'
            }
            strokeWidth="1.5"
          />
          <text
            x="295"
            y="32"
            textAnchor="middle"
            className={
              isBalanced
                ? 'fill-[#047857] dark:fill-emerald-300 font-mono text-[10.5px] font-bold'
                : 'fill-[#9A4B16] dark:fill-amber-300 font-mono text-[10.5px] font-bold'
            }
          >
            Placed = {placedE} e⁻
          </text>
        </g>

        <circle
          cx="180"
          cy="46"
          r="5"
          className="fill-white dark:fill-[#121316] stroke-[#1A1918] dark:stroke-[#F5F3EF]"
          strokeWidth="2"
        />
      </svg>

      <div
        className={`rounded-2xl border px-3.5 py-2.5 text-center text-xs font-mono font-bold transition-colors ${
          isBalanced
            ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746] text-[#047857] dark:text-emerald-300'
            : delta < 0
              ? 'bg-[#FFFBEB] dark:bg-[#2B1F11] border-[#FDE68A] dark:border-[#5D411E] text-[#B45309] dark:text-amber-300'
              : 'bg-[#FEF2F2] dark:bg-[#2D1519] border-[#FECACA] dark:border-[#63262F] text-[#B91C1C] dark:text-rose-300'
        }`}
      >
        {isBalanced
          ? `Stable Octets/Duplets Achieved ✓ (${formulaLabel})`
          : delta < 0
            ? `Electron-deficient (${Math.abs(delta)} e⁻ missing) — octets incomplete! Click + Add e⁻`
            : `${delta} excess e⁻ placed — unstable! Click − Remove e⁻`}
      </div>
    </div>
  );
};

// =========================================================================
// TAB C: FIND-THE-CHARGE CHALLENGE (12 Randomized Questions)
// =========================================================================
const ChargeChallengeView: React.FC = () => {
  const [deck, setDeck] = useState<ChargeChallengeItem[]>(() =>
    shuffle(CHARGE_CHALLENGE_ITEMS)
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => readPolyMastery());
  const [roundScore, setRoundScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = deck[idx];
  const answered = picked !== null;
  const isCorrect = answered && picked === current.correctCharge;

  const handlePick = (chargeVal: number) => {
    if (answered) return;
    setPicked(chargeVal);
    if (chargeVal === current.correctCharge) {
      setRoundScore((s) => s + 1);
      if (!masteredIds.includes(current.ionId)) {
        const next = [...masteredIds, current.ionId];
        setMasteredIds(next);
        writePolyMastery(next);
      }
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restartRound = () => {
    setDeck(shuffle(CHARGE_CHALLENGE_ITEMS));
    setIdx(0);
    setPicked(null);
    setRoundScore(0);
    setFinished(false);
  };

  const resetMastery = () => {
    setMasteredIds([]);
    try {
      localStorage.removeItem(MASTERY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="space-y-4">
      {/* Mastery Bar */}
      <div className="rounded-[22px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[200px]">
          <span className="text-xs sm:text-sm font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
            Mastery: {masteredIds.length} / {CHARGE_CHALLENGE_ITEMS.length} Ions
          </span>
          <div className="flex-1 max-w-xs h-2 rounded-full bg-[#EFECE6] dark:bg-[#23262F] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#047857] dark:from-[#60A5FA] dark:to-emerald-400 transition-all duration-300"
              style={{
                width: `${Math.round((masteredIds.length / CHARGE_CHALLENGE_ITEMS.length) * 100)}%`,
              }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={resetMastery}
          disabled={masteredIds.length === 0}
          className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 hover:border-[#B91C1C] hover:text-[#B91C1C] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Mastery</span>
        </button>
      </div>

      {finished ? (
        <div className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-8 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-[#047857] dark:text-emerald-300 flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
              12-Ion Challenge Complete
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              Round Score: {roundScore} / {deck.length}
            </h3>
            <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Lifetime Mastered: {masteredIds.length} / {CHARGE_CHALLENGE_ITEMS.length}
            </p>
          </div>
          <button
            type="button"
            onClick={restartRound}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold cursor-pointer"
          >
            Play Shuffled Round Again
          </button>
        </div>
      ) : (
        <div className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400 pb-4 border-b border-[#E5E0D8] dark:border-[#2E323B] tabular-nums">
            <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              Challenge {idx + 1} / {deck.length}
            </span>
            <span>Round Score: {roundScore}</span>
          </div>

          <div className="text-center space-y-3 py-2">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
              Predict the Net Charge · {current.name}
            </div>
            <div className="inline-flex items-baseline gap-1 px-6 py-4 rounded-[24px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]">
              <span className="text-4xl sm:text-5xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                {current.baseFormula}
              </span>
              <span
                className={`text-2xl sm:text-3xl font-mono font-bold -translate-y-4 px-2 py-0.5 rounded-xl border ${
                  !answered
                    ? 'bg-amber-100/80 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 border-amber-400/60'
                    : isCorrect
                      ? 'bg-[#ECFDF5] dark:bg-[#112620] text-[#047857] dark:text-emerald-300 border-[#047857]/50'
                      : 'bg-[#FEF2F2] dark:bg-[#2D1519] text-[#B91C1C] dark:text-rose-300 border-[#B91C1C]/50'
                }`}
              >
                {answered ? formatChargeSuperscript(current.correctCharge) : '[?]'}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-xl mx-auto leading-relaxed">
              {current.clue}
            </p>
          </div>

          {/* Clickable Charge Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CHARGE_PILL_OPTIONS.map((val) => {
              const selected = picked === val;
              const style = answered
                ? val === current.correctCharge
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : selected
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-500 border-[#E5E0D8] dark:border-[#2E323B] opacity-55'
                : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]';
              return (
                <button
                  key={val}
                  type="button"
                  disabled={answered}
                  onClick={() => handlePick(val)}
                  className={`min-w-[54px] min-h-[44px] px-4 py-2 rounded-full border text-sm font-mono font-bold transition-colors cursor-pointer disabled:cursor-default ${style}`}
                >
                  {formatSignedChargePill(val)}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-2xl border p-4 flex items-start gap-2.5 text-sm ${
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
                    ? 'Exact Match! Ion added to your mastery count.'
                    : `Correct Charge: ${formatSignedChargePill(current.correctCharge)}`}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{current.stepExplanation}</p>
              </div>
            </div>
          )}

          {answered && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[42px] px-5 py-2 rounded-full bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] text-xs font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{idx + 1 >= deck.length ? 'See Round Results' : 'Next Ion'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// MAIN PAGE: POLYATOMIC ION CHARGE LAB
// =========================================================================
export const PolyatomicChargeLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('lewis');
  const [selectedIonId, setSelectedIonId] = useState<string>('so4');
  const [modelMode, setModelMode] = useState<'octet' | 'expanded'>('expanded');
  const [resonanceIdx, setResonanceIdx] = useState<number>(0);
  const [selectedAtomId, setSelectedAtomId] = useState<string>('S');
  const [userElectronDelta, setUserElectronDelta] = useState<number>(0);
  const [oxStates, setOxStates] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const modeTabsRef = useRef<HTMLDivElement | null>(null);

  const handleTabChange = (nextTab: LabTab) => {
    setActiveTab(nextTab);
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
    document.title = 'Polyatomic Ion Charge Lab | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  const ion: PolyatomicIon = useMemo(
    () => POLYATOMIC_IONS.find((i) => i.id === selectedIonId) || POLYATOMIC_IONS[0],
    [selectedIonId]
  );

  // Sync default atom selection, model mode, resonance index, and oxidation states when switching ion
  useEffect(() => {
    const nextModel = ion.supportsModelToggle ? (ion.defaultModel || 'expanded') : 'expanded';
    setModelMode(nextModel);
    setResonanceIdx(0);
    setUserElectronDelta(0);

    const activeForms = ion.supportsModelToggle
      ? nextModel === 'octet'
        ? ion.octetForms || ion.forms
        : ion.expandedForms || ion.forms
      : ion.forms;
    setSelectedAtomId(activeForms[0]?.atoms[0]?.id || '');

    const initialOx: Record<string, number> = {};
    for (const term of ion.oxidationTerms) {
      initialOx[term.id] = term.correctState;
    }
    setOxStates(initialOx);
    setRevealedHints({});
  }, [ion]);

  const activeForms = useMemo(() => {
    if (ion.supportsModelToggle) {
      return modelMode === 'octet'
        ? ion.octetForms || ion.forms
        : ion.expandedForms || ion.forms;
    }
    return ion.forms;
  }, [ion, modelMode]);

  const currentForm = activeForms[Math.min(resonanceIdx, activeForms.length - 1)] || activeForms[0];
  const electronTotals = useMemo(() => computeFormElectrons(currentForm), [currentForm]);

  const inspectedAtom = useMemo(
    () => currentForm.atoms.find((a) => a.id === selectedAtomId) || currentForm.atoms[0],
    [currentForm, selectedAtomId]
  );
  const inspectedFC = useMemo(
    () => computeAtomFormalCharge(inspectedAtom, currentForm.bonds),
    [inspectedAtom, currentForm.bonds]
  );

  const livePlacedE = electronTotals.placedE + userElectronDelta;
  const liveNetCharge = electronTotals.suppliedV - livePlacedE;
  const liveDisplayFormula =
    liveNetCharge === 0
      ? ion.baseFormula
      : `${ion.baseFormula}${formatChargeSuperscript(liveNetCharge)}`;

  const oxSum = useMemo(
    () =>
      ion.oxidationTerms.reduce(
        (sum, term) => sum + term.count * (oxStates[term.id] ?? 0),
        0
      ),
    [ion, oxStates]
  );
  const oxMatchesIon = oxSum === ion.charge;

  const groupedIons = useMemo(() => {
    const map: Record<PolyatomicGroup, PolyatomicIon[]> = {
      Cations: [],
      'Common Oxyanions': [],
      'Nitrogen, Carbon & Halogen Ions': [],
      'Transition-Metal Oxyanions': [],
    };
    for (const entry of POLYATOMIC_IONS) {
      map[entry.group].push(entry);
    }
    return map;
  }, []);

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
            Polyatomic Ion Charge Lab
          </span>
        </div>

        <Link
          to="/labs/valency-charge"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#047857] dark:text-emerald-400 hover:border-[#047857]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <Atom className="w-3.5 h-3.5" />
          <span>Valency &amp; Charge Detector</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Header */}
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            <Sparkles className="w-3 h-3" />
            <span>New · Foundation Lab</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Classes IX–XII · 15 Essential CBSE Ions
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Polyatomic Ion Charge Lab
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Discover <strong>why</strong> SO₄²⁻ is −2, PO₄³⁻ is −3, and NH₄⁺ is +1 by inspecting real Lewis formal charges (FC = V − L − ½B), stepping through resonance forms, balancing the electron ledger, and contrasting formal charge with oxidation state.
        </p>
      </header>

      {/* Primary Mode Tabs */}
      <div ref={modeTabsRef} className="scroll-mt-24 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'lewis', label: 'A · Lewis Formal Charge', icon: Atom },
            { id: 'oxidation', label: 'B · Oxidation-Number Sum', icon: Scale },
            { id: 'challenge', label: 'C · Find-the-Charge (12)', icon: Trophy },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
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

      {/* Grouped 15-Ion Selector (Visible in Tab A & Tab B) */}
      {activeTab !== 'challenge' && (
        <section className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {POLYATOMIC_GROUPS.map((grp) => (
              <div key={grp} className="space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                  {grp}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {groupedIons[grp].map((item) => {
                    const active = item.id === ion.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIonId(item.id)}
                        aria-pressed={active}
                        className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                            : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                        }`}
                      >
                        {item.formulaPlain}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB A: LEWIS FORMAL CHARGE SIMULATOR */}
      {activeTab === 'lewis' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Lewis Structure SVG + Controls */}
          <section className="lg:col-span-7 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {ion.group} · {ion.geometry}
                    <span className="normal-case tracking-normal text-stone-400 dark:text-stone-500">
                      {' '}(2D Lewis projection)
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                    {ion.name} ({ion.formulaPlain})
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
                  Click any atom to inspect FC
                </span>
              </div>

              {/* Strict Octet vs Expanded-Octet Toggle (SO₄²⁻, SO₃²⁻, PO₄³⁻, ClO₃⁻) */}
              {ion.supportsModelToggle && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModelMode('octet');
                      setResonanceIdx(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      modelMode === 'octet'
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                    }`}
                  >
                    Strict Octet Model
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModelMode('expanded');
                      setResonanceIdx(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      modelMode === 'expanded'
                        ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                    }`}
                  >
                    Expanded-Octet Resonance Model
                  </button>
                </div>
              )}

              {/* Canvas */}
              <div className="rounded-[22px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] p-2 sm:p-4">
                <LewisStructureSVG
                  ion={ion}
                  form={currentForm}
                  selectedAtomId={inspectedAtom.id}
                  onSelectAtom={setSelectedAtomId}
                  displayCharge={liveNetCharge}
                  isBalanced={userElectronDelta === 0}
                />
              </div>

              {/* Resonance Stepper */}
              {activeForms.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setResonanceIdx((i) => (i - 1 + activeForms.length) % activeForms.length)
                    }
                    className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono font-semibold inline-flex items-center gap-1 hover:border-[#1D4ED8] cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <div className="text-center">
                    <div className="text-xs font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      Resonance Structure {resonanceIdx + 1} / {activeForms.length}
                    </div>
                    <div className="text-[10.5px] font-mono text-stone-500 dark:text-stone-400">
                      {currentForm.label}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResonanceIdx((i) => (i + 1) % activeForms.length)}
                    className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono font-semibold inline-flex items-center gap-1 hover:border-[#1D4ED8] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Live Atom Formal Charge Inspector */}
            {(() => {
              const badgeStyle = getFormalChargeBadgeColors(inspectedFC.FC);
              return (
                <div className={`rounded-[20px] border p-4 space-y-2.5 ${badgeStyle.bg} ${badgeStyle.border}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                      Selected Atom:{' '}
                      <span className="normal-case">
                        {renderAtomLabelHtml(inspectedAtom.label, inspectedAtom.symbol)}
                      </span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full border font-mono text-xs font-bold ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}>
                      FC = {inspectedFC.FC > 0 ? `+${inspectedFC.FC}` : inspectedFC.FC < 0 ? `−${Math.abs(inspectedFC.FC)}` : '0'}
                    </span>
                  </div>
                  <div className="text-sm font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                    FC = V − L − ½B = {inspectedFC.V} − {inspectedFC.L} − ½({inspectedFC.B}) ={' '}
                    <span className={badgeStyle.text}>
                      {inspectedFC.FC > 0 ? `+${inspectedFC.FC}` : inspectedFC.FC < 0 ? `−${Math.abs(inspectedFC.FC)}` : '0'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
                    <div className="rounded-xl bg-white/80 dark:bg-[#121316]/80 px-2 py-1.5">
                      <span className="text-stone-500">Valence V:</span>{' '}
                      <strong className="text-[#1A1918] dark:text-[#F5F3EF]">{inspectedFC.V}</strong>
                    </div>
                    <div className="rounded-xl bg-white/80 dark:bg-[#121316]/80 px-2 py-1.5">
                      <span className="text-stone-500">Lone e⁻ L:</span>{' '}
                      <strong className="text-[#B45309] dark:text-amber-300">{inspectedFC.L}</strong>
                    </div>
                    <div className="rounded-xl bg-white/80 dark:bg-[#121316]/80 px-2 py-1.5">
                      <span className="text-stone-500">Bond e⁻ B:</span>{' '}
                      <strong className="text-[#1D4ED8] dark:text-[#60A5FA]">{inspectedFC.B}</strong>
                    </div>
                  </div>
                  {inspectedAtom.roleNote && (
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      {inspectedAtom.roleNote}
                    </p>
                  )}
                </div>
              );
            })()}
          </section>

          {/* Right: Electron Ledger, Tilt Balance Meter & Model Explanation */}
          <section className="lg:col-span-5 rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Electron Ledger */}
              <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
                  Electron Ledger · Why Charge Is {formatSignedChargePill(ion.charge)}
                </div>
                <div className="space-y-2 text-xs sm:text-sm font-mono tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-600 dark:text-stone-300">
                      Neutral Valence Supply (Σ V)
                    </span>
                    <strong className="text-[#1D4ED8] dark:text-[#60A5FA]">
                      {electronTotals.suppliedV} e⁻
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-600 dark:text-stone-300">
                      Bonding e⁻ + Lone-Pair e⁻
                    </span>
                    <span className="text-stone-700 dark:text-stone-200">
                      {electronTotals.bondingE} + {electronTotals.lonePairE} ={' '}
                      <strong>{electronTotals.placedE} e⁻</strong>
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between gap-2 whitespace-nowrap">
                    <span className="text-[#1A1918] dark:text-[#F5F3EF] text-xs sm:text-sm font-semibold">
                      Net Charge (ΣV − Placed)
                    </span>
                    <strong className="text-[#047857] dark:text-emerald-400 text-sm sm:text-base">
                      {electronTotals.suppliedV} − {livePlacedE} = {formatSignedChargePill(liveNetCharge)}
                    </strong>
                  </div>
                </div>

                {/* Live Adjustment Toggle */}
                <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setUserElectronDelta((d) => Math.max(-2, d - 1))}
                    disabled={userElectronDelta <= -2}
                    className="px-3 py-1.5 rounded-full bg-[#FEF3E7] dark:bg-[#2F2116] border border-[#F1D5B5] dark:border-[#533822] text-xs font-mono font-semibold text-[#9A4B16] dark:text-amber-300 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                    <span>Remove e⁻</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserElectronDelta((d) => Math.min(2, d + 1))}
                    disabled={userElectronDelta >= 2}
                    className="px-3 py-1.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#C9DCF0] dark:border-[#2C4663] text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD] disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add e⁻</span>
                  </button>
                  {userElectronDelta !== 0 && (
                    <button
                      type="button"
                      onClick={() => setUserElectronDelta(0)}
                      className="px-3 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-600 dark:text-stone-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {/* Tilt Balance Meter */}
                <TiltBalanceMeter
                  delta={userElectronDelta}
                  suppliedV={electronTotals.suppliedV}
                  placedE={livePlacedE}
                  formulaLabel={liveDisplayFormula}
                />
              </div>

              {/* Sum of Formal Charges */}
              <div className="rounded-[20px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-4 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  Sum of All Formal Charges (Σ FC)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentForm.atoms.map((a) => {
                    const { FC } = computeAtomFormalCharge(a, currentForm.bonds);
                    const s = getFormalChargeBadgeColors(FC);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setSelectedAtomId(a.id)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold cursor-pointer ${s.bg} ${s.text} ${s.border}`}
                      >
                        {renderAtomLabelHtml(a.label, a.symbol)}:{' '}
                        {FC > 0 ? `+${FC}` : FC < 0 ? `−${Math.abs(FC)}` : '0'}
                      </button>
                    );
                  })}
                </div>
                <div className="text-xs font-mono text-stone-600 dark:text-stone-300 pt-1">
                  Total Σ FC = <strong>{formatSignedChargePill(electronTotals.formalSum)}</strong> (matches {ion.formulaPlain}!)
                </div>
              </div>
            </div>

            {/* Model & Resonance Notes */}
            <div className="space-y-2.5">
              {ion.supportsModelToggle && (
                <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-3.5 text-xs text-stone-700 dark:text-stone-200 leading-relaxed">
                  <strong className="font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
                    {modelMode === 'octet' ? 'Strict Octet Model: ' : 'Expanded-Octet Model: '}
                  </strong>
                  {modelMode === 'octet' ? ion.octetModelNote : ion.expandedModelNote}
                </div>
              )}
              {ion.resonanceNote && (
                <div className="rounded-2xl bg-[#F5FAF7] dark:bg-[#111C18] border border-[#C2E3D7] dark:border-[#26473B] p-3.5 text-xs text-stone-700 dark:text-stone-200 leading-relaxed">
                  <strong className="font-mono text-[#047857] dark:text-emerald-400">
                    CBSE Resonance Note:{' '}
                  </strong>
                  {ion.resonanceNote}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB B: OXIDATION-NUMBER SUM BUILDER */}
      {activeTab === 'oxidation' && (
        <div className="space-y-5">
          <section className="rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                  Interactive Oxidation-State Equation
                </div>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  {ion.name} ({ion.formulaPlain})
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const zeros: Record<string, number> = {};
                    ion.oxidationTerms.forEach((t) => (zeros[t.id] = 0));
                    setOxStates(zeros);
                  }}
                  className="px-3.5 py-2 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono text-stone-700 dark:text-stone-300 cursor-pointer"
                >
                  Zero All
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const exact: Record<string, number> = {};
                    ion.oxidationTerms.forEach((t) => (exact[t.id] = t.correctState));
                    setOxStates(exact);
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-mono font-semibold cursor-pointer"
                >
                  Show Correct States
                </button>
              </div>
            </div>

            {/* Element Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ion.oxidationTerms.map((term) => {
                const val = oxStates[term.id] ?? 0;
                const isExact = val === term.correctState;
                return (
                  <div
                    key={term.id}
                    className={`rounded-[22px] border p-4 space-y-3 transition-colors ${
                      isExact
                        ? 'bg-[#F5FAF7] dark:bg-[#111C18] border-[#A7F3D0] dark:border-[#245746]'
                        : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-10 h-10 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center font-display font-bold text-base text-[#1A1918] dark:text-[#F5F3EF]">
                          {term.symbol}
                        </span>
                        <div className="font-mono text-xs">
                          <div className="font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                            [{term.symbol}] × {term.count}
                          </div>
                          {term.note && (
                            <div className="text-[10px] text-stone-500">{term.note}</div>
                          )}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-stone-500 tabular-nums">
                        = {formatSignedChargePill(term.count * val)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] rounded-full p-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setOxStates((prev) => ({
                            ...prev,
                            [term.id]: Math.max(-4, (prev[term.id] ?? 0) - 1),
                          }))
                        }
                        aria-label={`Decrease oxidation state of ${term.symbol}`}
                        className="w-9 h-9 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center cursor-pointer hover:border-[#1D4ED8]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span
                        className={`font-mono text-lg font-bold tabular-nums ${
                          val > 0
                            ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                            : val < 0
                              ? 'text-[#B91C1C] dark:text-rose-400'
                              : 'text-stone-600 dark:text-stone-300'
                        }`}
                      >
                        {formatSignedChargePill(val)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOxStates((prev) => ({
                            ...prev,
                            [term.id]: Math.min(8, (prev[term.id] ?? 0) + 1),
                          }))
                        }
                        aria-label={`Increase oxidation state of ${term.symbol}`}
                        className="w-9 h-9 rounded-full bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-center cursor-pointer hover:border-[#1D4ED8]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <button
                        type="button"
                        aria-expanded={Boolean(revealedHints[term.id])}
                        onClick={() =>
                          setRevealedHints((prev) => ({
                            ...prev,
                            [term.id]: !prev[term.id],
                          }))
                        }
                        className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        {revealedHints[term.id] ? 'Hide Hint' : 'Show Hint'}
                      </button>
                      {revealedHints[term.id] && (
                        <p className="text-[11.5px] text-stone-600 dark:text-stone-300 leading-relaxed">
                          {term.hint}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Equation Sum Bar */}
            <div
              className={`rounded-[22px] border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 ${
                oxMatchesIon
                  ? 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746]'
                  : 'bg-[#FFFBEB] dark:bg-[#2B1F11] border-[#FDE68A] dark:border-[#5D411E]'
              }`}
            >
              <div className="font-mono text-sm sm:text-base font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                {ion.oxidationTerms
                  .map(
                    (t) => `${t.count} × (${formatSignedChargePill(oxStates[t.id] ?? 0)})`
                  )
                  .join(' + ')}{' '}
                = {formatSignedChargePill(oxSum)}
                <span className="ml-2 text-[#1D4ED8] dark:text-[#60A5FA]">
                  → {ion.baseFormula}
                  {oxSum === 0 ? '' : formatChargeSuperscript(oxSum)}
                </span>
              </div>
              <div
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold ${
                  oxMatchesIon
                    ? 'bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316]'
                    : 'bg-amber-600 text-white dark:bg-amber-400 dark:text-[#121316]'
                }`}
              >
                {oxMatchesIon
                  ? `Matches ${ion.formulaPlain} ✓`
                  : `Target Charge: ${formatSignedChargePill(ion.charge)}`}
              </div>
            </div>

            {/* Compact Formal Charge vs. Oxidation State Comparison Strip */}
            <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] px-4 py-2.5 text-xs font-mono text-stone-700 dark:text-stone-300 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="uppercase tracking-wider text-[10px] font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                FC vs. OS
              </span>
              <span className="text-stone-400">·</span>
              <span>{ion.fcVsOsSummary}</span>
            </div>
          </section>

          {/* Side-by-Side Exam Trap Callout: Formal Charge vs Oxidation State */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-[#FFF9F3] dark:bg-[#211811] border border-[#F1D5B5] dark:border-[#533822] border-l-[3px] border-l-[#C2410C] dark:border-l-amber-400 p-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-[#9A4B16] dark:text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Common Exam Trap · {ion.examTrapTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {ion.examTrapBody}
              </p>
            </div>

            <div className="rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                Formal Charge vs. Oxidation State Cheat Sheet
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3 space-y-1">
                  <div className="font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                    Formal Charge
                  </div>
                  <p className="text-stone-600 dark:text-stone-300 leading-snug">
                    Covalent bookkeeping: assumes <strong>equal sharing</strong> of every bond (FC = V − L − ½B).
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3 space-y-1">
                  <div className="font-mono font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                    Oxidation State
                  </div>
                  <p className="text-stone-600 dark:text-stone-300 leading-snug">
                    Hypothetical ionic accounting: assigns 100% of bonded e⁻ to the <strong>more electronegative</strong> atom.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB C: FIND-THE-CHARGE CHALLENGE */}
      {activeTab === 'challenge' && <ChargeChallengeView />}
    </div>
  );
};
