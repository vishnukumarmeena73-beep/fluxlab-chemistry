export type HalfCellId = 'Mg' | 'Al' | 'Zn' | 'Fe' | 'Ni' | 'Sn' | 'Cu' | 'Fe32' | 'Ag' | 'Au';

export interface HalfCellDef {
  id: HalfCellId;
  symbol: string; // short pill label, e.g. "Zn" or "Fe³⁺/Fe²⁺"
  coupleLabel: string; // e.g. "Zn²⁺ / Zn"
  name: string;
  e0: number; // V at 298 K (NCERT Table 2.1)
  n: 1 | 2 | 3;
  isRedoxPt: boolean; // inert Pt electrode (Fe³⁺/Fe²⁺)
  ionFormula: string; // e.g. "Zn²⁺"
  metalFormula: string; // e.g. "Zn"
  electrolyteFormula: string; // e.g. "ZnSO₄(aq)"
  electrolyteColorNote: string;
  saltBridgeDefault: 'KCl' | 'KNO3';
  saltBridgeNote?: string;
  // Visual colors (light / dark safe)
  solutionFillLight: string;
  solutionFillDark: string;
  solutionStroke: string;
  electrodeFill: string;
  electrodeHighlight: string;
  electrodeBorder: string;
  dotColor: string; // swatch color for element selector
  // Exact half-cell equation templates (without coefficient multipliers)
  reductionEq: string;
  oxidationEq: string;
  // Notation segments
  cellRightNotation: (concLabel: string) => string; // e.g. "Zn²⁺(aq, 1.0 M) | Zn(s)"
  cellLeftNotation: (concLabel: string) => string; // e.g. "Zn(s) | Zn²⁺(aq, 1.0 M)"
}

export const FARADAY_C = 96500; // C mol⁻¹
export const NERNST_FACTOR_298 = 0.0591; // V at 298 K

export const HALF_CELLS: HalfCellDef[] = [
  {
    id: 'Mg',
    symbol: 'Mg',
    coupleLabel: 'Mg²⁺ / Mg',
    name: 'Magnesium',
    e0: -2.36,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Mg²⁺',
    metalFormula: 'Mg',
    electrolyteFormula: 'MgSO₄(aq)',
    electrolyteColorNote: 'Colourless',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(226, 232, 240, 0.38)',
    solutionFillDark: 'rgba(148, 163, 184, 0.16)',
    solutionStroke: '#94A3B8',
    electrodeFill: '#9CA3AF',
    electrodeHighlight: '#E5E7EB',
    electrodeBorder: '#4B5563',
    dotColor: '#9CA3AF',
    reductionEq: 'Mg²⁺(aq) + 2e⁻ → Mg(s)',
    oxidationEq: 'Mg(s) → Mg²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Mg²⁺(aq, ${c}) | Mg(s)`,
    cellLeftNotation: (c) => `Mg(s) | Mg²⁺(aq, ${c})`,
  },
  {
    id: 'Al',
    symbol: 'Al',
    coupleLabel: 'Al³⁺ / Al',
    name: 'Aluminium',
    e0: -1.66,
    n: 3,
    isRedoxPt: false,
    ionFormula: 'Al³⁺',
    metalFormula: 'Al',
    electrolyteFormula: 'Al₂(SO₄)₃(aq)',
    electrolyteColorNote: 'Colourless',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(226, 232, 240, 0.38)',
    solutionFillDark: 'rgba(148, 163, 184, 0.16)',
    solutionStroke: '#94A3B8',
    electrodeFill: '#B8C1CC',
    electrodeHighlight: '#F1F5F9',
    electrodeBorder: '#64748B',
    dotColor: '#CBD5E1',
    reductionEq: 'Al³⁺(aq) + 3e⁻ → Al(s)',
    oxidationEq: 'Al(s) → Al³⁺(aq) + 3e⁻',
    cellRightNotation: (c) => `Al³⁺(aq, ${c}) | Al(s)`,
    cellLeftNotation: (c) => `Al(s) | Al³⁺(aq, ${c})`,
  },
  {
    id: 'Zn',
    symbol: 'Zn',
    coupleLabel: 'Zn²⁺ / Zn',
    name: 'Zinc',
    e0: -0.76,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Zn²⁺',
    metalFormula: 'Zn',
    electrolyteFormula: 'ZnSO₄(aq)',
    electrolyteColorNote: 'Colourless',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(219, 234, 254, 0.36)',
    solutionFillDark: 'rgba(148, 163, 184, 0.17)',
    solutionStroke: '#94A3B8',
    electrodeFill: '#7C8BA1',
    electrodeHighlight: '#CBD5E1',
    electrodeBorder: '#475569',
    dotColor: '#64748B',
    reductionEq: 'Zn²⁺(aq) + 2e⁻ → Zn(s)',
    oxidationEq: 'Zn(s) → Zn²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Zn²⁺(aq, ${c}) | Zn(s)`,
    cellLeftNotation: (c) => `Zn(s) | Zn²⁺(aq, ${c})`,
  },
  {
    id: 'Fe',
    symbol: 'Fe',
    coupleLabel: 'Fe²⁺ / Fe',
    name: 'Iron',
    e0: -0.44,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Fe²⁺',
    metalFormula: 'Fe',
    electrolyteFormula: 'FeSO₄(aq)',
    electrolyteColorNote: 'Pale green',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(187, 247, 208, 0.50)',
    solutionFillDark: 'rgba(52, 211, 153, 0.22)',
    solutionStroke: '#34D399',
    electrodeFill: '#6B7280',
    electrodeHighlight: '#9CA3AF',
    electrodeBorder: '#374151',
    dotColor: '#34D399',
    reductionEq: 'Fe²⁺(aq) + 2e⁻ → Fe(s)',
    oxidationEq: 'Fe(s) → Fe²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Fe²⁺(aq, ${c}) | Fe(s)`,
    cellLeftNotation: (c) => `Fe(s) | Fe²⁺(aq, ${c})`,
  },
  {
    id: 'Ni',
    symbol: 'Ni',
    coupleLabel: 'Ni²⁺ / Ni',
    name: 'Nickel',
    e0: -0.25,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Ni²⁺',
    metalFormula: 'Ni',
    electrolyteFormula: 'NiSO₄(aq)',
    electrolyteColorNote: 'Emerald green',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(110, 231, 183, 0.52)',
    solutionFillDark: 'rgba(16, 185, 129, 0.30)',
    solutionStroke: '#10B981',
    electrodeFill: '#94A3B8',
    electrodeHighlight: '#E2E8F0',
    electrodeBorder: '#475569',
    dotColor: '#10B981',
    reductionEq: 'Ni²⁺(aq) + 2e⁻ → Ni(s)',
    oxidationEq: 'Ni(s) → Ni²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Ni²⁺(aq, ${c}) | Ni(s)`,
    cellLeftNotation: (c) => `Ni(s) | Ni²⁺(aq, ${c})`,
  },
  {
    id: 'Sn',
    symbol: 'Sn',
    coupleLabel: 'Sn²⁺ / Sn',
    name: 'Tin',
    e0: -0.14,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Sn²⁺',
    metalFormula: 'Sn',
    electrolyteFormula: 'SnCl₂(aq)',
    electrolyteColorNote: 'Colourless',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(226, 232, 240, 0.38)',
    solutionFillDark: 'rgba(148, 163, 184, 0.16)',
    solutionStroke: '#94A3B8',
    electrodeFill: '#9CA3AF',
    electrodeHighlight: '#F3F4F6',
    electrodeBorder: '#6B7280',
    dotColor: '#94A3B8',
    reductionEq: 'Sn²⁺(aq) + 2e⁻ → Sn(s)',
    oxidationEq: 'Sn(s) → Sn²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Sn²⁺(aq, ${c}) | Sn(s)`,
    cellLeftNotation: (c) => `Sn(s) | Sn²⁺(aq, ${c})`,
  },
  {
    id: 'Cu',
    symbol: 'Cu',
    coupleLabel: 'Cu²⁺ / Cu',
    name: 'Copper',
    e0: 0.34,
    n: 2,
    isRedoxPt: false,
    ionFormula: 'Cu²⁺',
    metalFormula: 'Cu',
    electrolyteFormula: 'CuSO₄(aq)',
    electrolyteColorNote: 'Sky blue',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(56, 189, 248, 0.42)',
    solutionFillDark: 'rgba(14, 165, 233, 0.34)',
    solutionStroke: '#0EA5E9',
    electrodeFill: '#B45309',
    electrodeHighlight: '#F59E0B',
    electrodeBorder: '#78350F',
    dotColor: '#0EA5E9',
    reductionEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
    oxidationEq: 'Cu(s) → Cu²⁺(aq) + 2e⁻',
    cellRightNotation: (c) => `Cu²⁺(aq, ${c}) | Cu(s)`,
    cellLeftNotation: (c) => `Cu(s) | Cu²⁺(aq, ${c})`,
  },
  {
    id: 'Fe32',
    symbol: 'Fe³⁺/Fe²⁺',
    coupleLabel: 'Fe³⁺ / Fe²⁺',
    name: 'Ferric / Ferrous (Pt)',
    e0: 0.77,
    n: 1,
    isRedoxPt: true,
    ionFormula: 'Fe³⁺',
    metalFormula: 'Pt',
    electrolyteFormula: 'Fe³⁺ / Fe²⁺(aq)',
    electrolyteColorNote: 'Amber yellow',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(252, 211, 77, 0.42)',
    solutionFillDark: 'rgba(245, 158, 11, 0.28)',
    solutionStroke: '#F59E0B',
    electrodeFill: '#CBD5E1',
    electrodeHighlight: '#FFFFFF',
    electrodeBorder: '#475569',
    dotColor: '#F59E0B',
    reductionEq: 'Fe³⁺(aq) + e⁻ → Fe²⁺(aq)',
    oxidationEq: 'Fe²⁺(aq) → Fe³⁺(aq) + e⁻',
    cellRightNotation: (ratio) => `Fe³⁺, Fe²⁺(ratio ${ratio}) | Pt(s)`,
    cellLeftNotation: (ratio) => `Pt(s) | Fe²⁺, Fe³⁺(ratio ${ratio})`,
  },
  {
    id: 'Ag',
    symbol: 'Ag',
    coupleLabel: 'Ag⁺ / Ag',
    name: 'Silver',
    e0: 0.8,
    n: 1,
    isRedoxPt: false,
    ionFormula: 'Ag⁺',
    metalFormula: 'Ag',
    electrolyteFormula: 'AgNO₃(aq)',
    electrolyteColorNote: 'Colourless',
    saltBridgeDefault: 'KNO3',
    saltBridgeNote: 'KNO₃ used instead of KCl to avoid AgCl precipitate!',
    solutionFillLight: 'rgba(226, 232, 240, 0.42)',
    solutionFillDark: 'rgba(203, 213, 225, 0.18)',
    solutionStroke: '#94A3B8',
    electrodeFill: '#D1D5DB',
    electrodeHighlight: '#FFFFFF',
    electrodeBorder: '#6B7280',
    dotColor: '#E5E7EB',
    reductionEq: 'Ag⁺(aq) + e⁻ → Ag(s)',
    oxidationEq: 'Ag(s) → Ag⁺(aq) + e⁻',
    cellRightNotation: (c) => `Ag⁺(aq, ${c}) | Ag(s)`,
    cellLeftNotation: (c) => `Ag(s) | Ag⁺(aq, ${c})`,
  },
  {
    id: 'Au',
    symbol: 'Au',
    coupleLabel: 'Au³⁺ / Au',
    name: 'Gold',
    e0: 1.4,
    n: 3,
    isRedoxPt: false,
    ionFormula: 'Au³⁺',
    metalFormula: 'Au',
    electrolyteFormula: 'AuCl₃(aq)',
    electrolyteColorNote: 'Pale gold',
    saltBridgeDefault: 'KCl',
    solutionFillLight: 'rgba(253, 230, 138, 0.46)',
    solutionFillDark: 'rgba(234, 179, 8, 0.24)',
    solutionStroke: '#EAB308',
    electrodeFill: '#EAB308',
    electrodeHighlight: '#FEF08A',
    electrodeBorder: '#A16207',
    dotColor: '#EAB308',
    reductionEq: 'Au³⁺(aq) + 3e⁻ → Au(s)',
    oxidationEq: 'Au(s) → Au³⁺(aq) + 3e⁻',
    cellRightNotation: (c) => `Au³⁺(aq, ${c}) | Au(s)`,
    cellLeftNotation: (c) => `Au(s) | Au³⁺(aq, ${c})`,
  },
];

export const HALF_CELLS_BY_ID: Record<HalfCellId, HalfCellDef> = HALF_CELLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<HalfCellId, HalfCellDef>
);

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Evaluates half-cell reduction potential E at 298 K using the Nernst equation.
 * For metal couples Mⁿ⁺/M, concOrRatio is [Mⁿ⁺] in mol L⁻¹.
 * For Fe³⁺/Fe²⁺, concOrRatio is [Fe³⁺] / [Fe²⁺].
 */
export function evalHalfCellPotential(hc: HalfCellDef, concOrRatio: number): number {
  const safeVal = Math.max(1e-6, concOrRatio);
  return hc.e0 + (NERNST_FACTOR_298 / hc.n) * Math.log10(safeVal);
}

export function formatCoeff(mult: number): string {
  return mult === 1 ? '' : String(mult);
}

export function buildBalancedNetEquation(anode: HalfCellDef, cathode: HalfCellDef): {
  nTotal: number;
  mAnode: number;
  mCathode: number;
  anodeHalf: string;
  cathodeHalf: string;
  netEquation: string;
} {
  const nTotal = lcm(anode.n, cathode.n);
  const mAnode = nTotal / anode.n;
  const mCathode = nTotal / cathode.n;

  const scaleHalf = (hc: HalfCellDef, mult: number, isOx: boolean): string => {
    const c = formatCoeff(mult);
    const eStr = `${formatCoeff(nTotal)}e⁻`;
    if (hc.isRedoxPt) {
      return isOx
        ? `${c}Fe²⁺(aq) → ${c}Fe³⁺(aq) + ${eStr}`
        : `${c}Fe³⁺(aq) + ${eStr} → ${c}Fe²⁺(aq)`;
    }
    return isOx
      ? `${c}${hc.metalFormula}(s) → ${c}${hc.ionFormula}(aq) + ${eStr}`
      : `${c}${hc.ionFormula}(aq) + ${eStr} → ${c}${hc.metalFormula}(s)`;
  };

  const lhsAnode = anode.isRedoxPt
    ? `${formatCoeff(mAnode)}Fe²⁺(aq)`
    : `${formatCoeff(mAnode)}${anode.metalFormula}(s)`;
  const rhsAnode = anode.isRedoxPt
    ? `${formatCoeff(mAnode)}Fe³⁺(aq)`
    : `${formatCoeff(mAnode)}${anode.ionFormula}(aq)`;

  const lhsCathode = cathode.isRedoxPt
    ? `${formatCoeff(mCathode)}Fe³⁺(aq)`
    : `${formatCoeff(mCathode)}${cathode.ionFormula}(aq)`;
  const rhsCathode = cathode.isRedoxPt
    ? `${formatCoeff(mCathode)}Fe²⁺(aq)`
    : `${formatCoeff(mCathode)}${cathode.metalFormula}(s)`;

  return {
    nTotal,
    mAnode,
    mCathode,
    anodeHalf: scaleHalf(anode, mAnode, true),
    cathodeHalf: scaleHalf(cathode, mCathode, false),
    netEquation: `${lhsAnode} + ${lhsCathode} → ${rhsAnode} + ${rhsCathode}`,
  };
}

// =========================================================================
// 10 CBSE CLASS XII SHE & EMF DRILL QUESTIONS
// =========================================================================
export interface SheDrillQuestion {
  id: number;
  code: string;
  tag: string;
  prompt: string;
  inputMode: 'mcq' | 'numeric';
  options?: Array<{ id: string; label: string }>;
  correctOptionId?: string;
  numericLabel?: string;
  numericUnit?: string;
  numericPlaceholder?: string;
  correctValue?: number;
  tolerance?: number;
  keyReadout: string;
  steps: string[];
  examNote: string;
}

export const SHE_DRILL_QUESTIONS: SheDrillQuestion[] = [
  {
    id: 1,
    code: 'Q01',
    tag: 'Sign of E° from SHE',
    prompt:
      'In the cell Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M) || Zn²⁺(aq, 1 M) | Zn(s), the voltmeter reads −0.76 V. Which electrode is the anode and which way do electrons flow?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Zn is the anode (−); electrons flow from Zn → SHE through the wire' },
      { id: 'b', label: 'SHE is the anode (−); electrons flow from SHE → Zn through the wire' },
      { id: 'c', label: 'Zn is the cathode (+); electrons flow from SHE → Zn through the wire' },
      { id: 'd', label: 'No electron flow occurs because the voltmeter reading is negative' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Zn = Anode (−) · e⁻ flow: Zn → SHE',
    steps: [
      'By IUPAC convention, E(measured) = E°(right) − E°(left) = E°(Zn²⁺/Zn) − 0.00 = −0.76 V.',
      'The negative sign tells us the right electrode (Zn) undergoes oxidation more readily than H₂.',
      'Hence Zn acts as the anode (−) and electrons flow spontaneously from Zn → SHE in the external circuit.',
    ],
    examNote:
      'The negative sign of E°(Zn²⁺/Zn) does NOT mean the cell stops working — it tells you Zn is stronger than H₂ as a reducing agent.',
  },
  {
    id: 2,
    code: 'Q02',
    tag: 'SHE as Anode vs. Cathode',
    prompt:
      'When a Cu²⁺/Cu half-cell (E° = +0.34 V) is coupled with the Standard Hydrogen Electrode (SHE), what happens at the Pt-black foil of the SHE?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'H₂(g) is oxidized to H⁺(aq): H₂ → 2H⁺ + 2e⁻ (SHE acts as Anode)' },
      { id: 'b', label: 'H⁺(aq) is reduced to H₂(g): 2H⁺ + 2e⁻ → H₂↑ (SHE acts as Cathode)' },
      { id: 'c', label: 'No reaction takes place at the Pt surface because Pt is inert' },
      { id: 'd', label: 'Copper metal deposits directly onto the Pt foil' },
    ],
    correctOptionId: 'a',
    keyReadout: 'SHE = Anode (−): H₂(g) → 2H⁺(aq) + 2e⁻',
    steps: [
      'Comparing standard reduction potentials: E°(Cu²⁺/Cu) = +0.34 V > E°(H⁺/H₂) = 0.00 V.',
      'Cu²⁺ has the stronger tendency to get reduced (Cathode +), so SHE is forced to act as the Anode (−).',
      'At the Pt-black foil, hydrogen gas dissolves and oxidizes: H₂(g) → 2H⁺(aq) + 2e⁻.',
    ],
    examNote:
      'Remember: Pt-black is chemically inert but catalyses the fast equilibrium H₂(g) ⇌ 2H⁺(aq) + 2e⁻.',
  },
  {
    id: 3,
    code: 'Q03',
    tag: 'SHE Standard Conditions',
    prompt:
      'Which exact set of conditions defines E°(SHE) = 0.00 V at all reference calibrations in NCERT?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'H₂(g) at 1 bar,  [H⁺] = 1 mol L⁻¹,  T = 298 K' },
      { id: 'b', label: 'H₂(g) at 1 bar,  [H⁺] = 0.1 mol L⁻¹,  T = 273 K' },
      { id: 'c', label: 'H₂(g) at 2 bar,  pH = 7.0,  T = 298 K' },
      { id: 'd', label: 'H₂(g) at 10 bar,  [H⁺] = 1 mol L⁻¹,  T = 300 K' },
    ],
    correctOptionId: 'a',
    keyReadout: '1 bar H₂(g) · 1 mol L⁻¹ H⁺(aq) (pH = 0) · 298 K',
    steps: [
      'The Standard Hydrogen Electrode uses pure H₂ gas bubbled at 1 bar pressure.',
      'The electrolyte is an acid solution with unit H⁺ activity ([H⁺] = 1 mol L⁻¹, pH = 0).',
      'By universal convention, E°(H⁺/H₂) is assigned 0.00 V at 298 K.',
    ],
    examNote:
      'If pH increases above 0, E(SHE) shifts negatively according to E = −0.0591 × pH.',
  },
  {
    id: 4,
    code: 'Q04',
    tag: 'Daniell Cell E°cell',
    prompt:
      'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, calculate the standard EMF E°cell (in V) of the spontaneous Daniell cell.',
    inputMode: 'numeric',
    numericLabel: 'Standard E°cell',
    numericUnit: 'V',
    numericPlaceholder: 'e.g. 1.10',
    correctValue: 1.1,
    tolerance: 0.02,
    keyReadout: 'E°cell = +1.10 V',
    steps: [
      'Higher E° is cathode: Cu²⁺/Cu (+0.34 V). Lower E° is anode: Zn²⁺/Zn (−0.76 V).',
      'E°cell = E°cathode − E°anode = (+0.34) − (−0.76) = +1.10 V.',
    ],
    examNote:
      'Always subtract E°anode from E°cathode using standard REDUCTION potentials — never flip the sign twice!',
  },
  {
    id: 5,
    code: 'Q05',
    tag: 'Storage Trap · NCERT Ex. 2.4',
    prompt:
      'Can aqueous CuSO₄ solution be safely stored in a zinc (Zn) vessel? Use E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V.',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'No — E°cell = +1.10 V > 0, so Zn spontaneously displaces Cu²⁺ and corrodes' },
      { id: 'b', label: 'Yes — Zn is less reactive than Cu, so no reaction occurs' },
      { id: 'c', label: 'Yes — Cu²⁺ cannot oxidize solid Zn without a salt bridge' },
      { id: 'd', label: 'No — E°cell = −1.10 V, making the storage vessel unstable' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Cannot store — spontaneous displacement (E°cell = +1.10 V > 0)',
    steps: [
      'Test reaction: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).',
      'E°cell = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 0.34 − (−0.76) = +1.10 V > 0.',
      'Since ΔrG° = −nFE°cell < 0, the reaction is spontaneous and the Zn pot dissolves.',
    ],
    examNote:
      'A solution of a metal ion can only be stored in a container whose E° is HIGHER (less reactive) than the ion.',
  },
  {
    id: 6,
    code: 'Q06',
    tag: 'Reducing & Oxidizing Power',
    prompt:
      'Given E° values: Mg²⁺/Mg (−2.36 V), Zn²⁺/Zn (−0.76 V), Cu²⁺/Cu (+0.34 V), Ag⁺/Ag (+0.80 V). Identify the strongest reducing agent AND the strongest oxidizing agent.',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Strongest reducing agent: Mg  |  Strongest oxidizing agent: Ag⁺' },
      { id: 'b', label: 'Strongest reducing agent: Ag  |  Strongest oxidizing agent: Mg²⁺' },
      { id: 'c', label: 'Strongest reducing agent: Mg²⁺  |  Strongest oxidizing agent: Ag' },
      { id: 'd', label: 'Strongest reducing agent: Zn  |  Strongest oxidizing agent: Cu²⁺' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Reducing: Mg (lowest E°) · Oxidizing: Ag⁺ (highest E°)',
    steps: [
      'Lower (more negative) E° means greater ease of oxidation → stronger reducing agent: Mg(s) (−2.36 V).',
      'Higher (more positive) E° means greater ease of reduction → stronger oxidizing agent: Ag⁺(aq) (+0.80 V).',
    ],
    examNote:
      'Be exact with species! Solid metals (Mg) are reducing agents; cations (Ag⁺) are oxidizing agents.',
  },
  {
    id: 7,
    code: 'Q07',
    tag: 'Salt Bridge Ion Migration',
    prompt:
      'In a working spontaneous Daniell cell (Zn | Zn²⁺ || Cu²⁺ | Cu) with a KCl agar-agar salt bridge, which ions migrate from the salt bridge into the ZnSO₄ anode compartment?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Cl⁻ anions (to balance excess Zn²⁺ produced at the anode)' },
      { id: 'b', label: 'K⁺ cations (to carry electrons into the Zn beaker)' },
      { id: 'c', label: 'Both K⁺ and Cl⁻ move exclusively into the CuSO₄ cathode beaker' },
      { id: 'd', label: 'Electrons travel directly through the agar-agar salt bridge' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Cl⁻ anions → Anode beaker (ZnSO₄) · K⁺ cations → Cathode beaker (CuSO₄)',
    steps: [
      'At the anode, Zn → Zn²⁺ + 2e⁻ generates excess positive charge (Zn²⁺ ions).',
      'To maintain electrical neutrality, negative Cl⁻ ions migrate from the KCl salt bridge into the ZnSO₄ beaker.',
      'Meanwhile, K⁺ cations enter the CuSO₄ cathode beaker to replace deposited Cu²⁺ ions.',
    ],
    examNote:
      'Easy memory hook: Anions → Anode, Cations → Cathode. (And remember: ions move in the salt bridge, never electrons!)',
  },
  {
    id: 8,
    code: 'Q08',
    tag: 'Nernst Shift of SHE · NCERT Ex. 2.10',
    prompt:
      'Calculate the reduction potential E(H⁺/H₂) (in V) of a hydrogen electrode at 298 K (1 bar H₂) in contact with a solution of pH = 10.',
    inputMode: 'numeric',
    numericLabel: 'E(H⁺/H₂) at pH 10',
    numericUnit: 'V',
    numericPlaceholder: 'e.g. -0.591',
    correctValue: -0.591,
    tolerance: 0.01,
    keyReadout: 'E(H⁺/H₂) = −0.591 V',
    steps: [
      'For pH = 10, [H⁺] = 10⁻¹⁰ mol L⁻¹.',
      'E = E° − (0.0591 / 2) log₁₀(1 / [H⁺]²) = 0 − 0.0591 × pH.',
      'Substituting pH = 10 gives E = −0.0591 × 10 = −0.591 V.',
    ],
    examNote:
      'Include the minus sign! Every +1 unit increase in pH drops the hydrogen electrode potential by 59.1 mV.',
  },
  {
    id: 9,
    code: 'Q09',
    tag: 'Non-Standard Half-Cell Potential',
    prompt:
      'Given E°(Cu²⁺/Cu) = +0.34 V at 298 K, calculate the electrode potential E(Cu²⁺/Cu) (in V) when [Cu²⁺] = 0.01 mol L⁻¹.',
    inputMode: 'numeric',
    numericLabel: 'E(Cu²⁺/Cu)',
    numericUnit: 'V',
    numericPlaceholder: 'e.g. 0.281',
    correctValue: 0.281,
    tolerance: 0.008,
    keyReadout: 'E(Cu²⁺/Cu) = +0.281 V',
    steps: [
      'For Cu²⁺(aq) + 2e⁻ → Cu(s), n = 2.',
      'E = E° − (0.0591 / 2) log₁₀(1 / [Cu²⁺]) = 0.34 − 0.02955 × log₁₀(100).',
      'Since log₁₀(100) = 2: E = 0.34 − 0.0591 = +0.281 V.',
    ],
    examNote:
      'Diluting the metal ion decreases its reduction potential (fewer Cu²⁺ ions pushing to deposit).',
  },
  {
    id: 10,
    code: 'Q10',
    tag: 'Standard Gibbs Energy ΔrG°',
    prompt:
      'For the Daniell cell (Zn + Cu²⁺ → Zn²⁺ + Cu), E°cell = 1.10 V and n = 2. Calculate ΔrG° in kJ mol⁻¹ (use F = 96500 C mol⁻¹).',
    inputMode: 'numeric',
    numericLabel: 'Standard ΔrG°',
    numericUnit: 'kJ mol⁻¹',
    numericPlaceholder: 'e.g. -212.3',
    correctValue: -212.3,
    tolerance: 1.5,
    keyReadout: 'ΔrG° = −212.3 kJ mol⁻¹',
    steps: [
      'Formula: ΔrG° = −n · F · E°cell.',
      'ΔrG° = −2 × 96500 C mol⁻¹ × 1.10 V = −212,300 J mol⁻¹.',
      'Dividing by 1000 gives ΔrG° = −212.3 kJ mol⁻¹ (negative → spontaneous).',
    ],
    examNote:
      'Unit Trap: nFE° always yields J mol⁻¹. Always divide by 1000 before reporting kJ mol⁻¹!',
  },
];
