export type PolyatomicGroup =
  | 'Cations'
  | 'Common Oxyanions'
  | 'Nitrogen, Carbon & Halogen Ions'
  | 'Transition-Metal Oxyanions';

export interface LewisAtom {
  id: string;
  symbol: string;
  label?: string; // Optional short display label like "O₁" or "C(CH₃)"
  x: number; // SVG coordinates inside viewBox 0 0 420 280
  y: number;
  valenceV: number; // Neutral atom valence electrons (V)
  lonePairCount: number; // Number of lone pairs (L = 2 * lonePairCount)
  roleNote?: string;
}

export interface LewisBond {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

export interface LewisStructureForm {
  label: string;
  atoms: LewisAtom[];
  bonds: LewisBond[];
}

export interface OxidationTerm {
  id: string;
  symbol: string;
  count: number;
  correctState: number;
  hint: string;
  note?: string;
}

export interface PolyatomicIon {
  id: string;
  formulaPlain: string; // e.g. "SO₄²⁻"
  baseFormula: string; // e.g. "SO₄" (without charge)
  name: string;
  group: PolyatomicGroup;
  geometry: string;
  charge: number;
  valenceSupplySum: number; // Σ V of neutral atoms
  totalPlacedElectrons: number; // Bonds (2 × order) + Lone pairs (2 × LP)
  supportsModelToggle?: boolean;
  defaultModel?: 'octet' | 'expanded';
  octetForms?: LewisStructureForm[];
  expandedForms?: LewisStructureForm[];
  forms: LewisStructureForm[]; // Default active forms if no toggle
  octetModelNote?: string;
  expandedModelNote?: string;
  allowsElectronAdjust?: boolean;
  oxidationTerms: OxidationTerm[];
  examTrapTitle: string;
  examTrapBody: string;
  fcVsOsSummary: string;
  resonanceNote?: string;
}

/**
 * Helper to compute exact bonding electrons (B) and Formal Charge (FC = V - L - B/2)
 * for any atom inside a Lewis structure form.
 */
export function computeAtomFormalCharge(
  atom: LewisAtom,
  bonds: LewisBond[]
): { V: number; L: number; B: number; FC: number } {
  const V = atom.valenceV;
  const L = atom.lonePairCount * 2;
  const bondOrderSum = bonds.reduce((sum, b) => {
    if (b.from === atom.id || b.to === atom.id) return sum + b.order;
    return sum;
  }, 0);
  const B = bondOrderSum * 2;
  const FC = V - L - B / 2;
  return { V, L, B, FC };
}

export function computeFormElectrons(form: LewisStructureForm): {
  suppliedV: number;
  bondingE: number;
  lonePairE: number;
  placedE: number;
  formalSum: number;
} {
  const suppliedV = form.atoms.reduce((s, a) => s + a.valenceV, 0);
  const bondingE = form.bonds.reduce((s, b) => s + b.order * 2, 0);
  const lonePairE = form.atoms.reduce((s, a) => s + a.lonePairCount * 2, 0);
  const placedE = bondingE + lonePairE;
  const formalSum = form.atoms.reduce(
    (s, a) => s + computeAtomFormalCharge(a, form.bonds).FC,
    0
  );
  return { suppliedV, bondingE, lonePairE, placedE, formalSum };
}

// =========================================================================
// REUSABLE COORDINATE TEMPLATES (viewBox 0 0 420 280, centered at 210, 140)
// =========================================================================

// Trigonal planar (CO₃²⁻, NO₃⁻)
const TRI_C = { x: 210, y: 148 };
const TRI_O1 = { x: 210, y: 58 };
const TRI_O2 = { x: 126, y: 202 };
const TRI_O3 = { x: 294, y: 202 };

// Tetrahedral 2D projection (SO₄²⁻, PO₄³⁻, MnO₄⁻, NH₄⁺)
const TET_C = { x: 210, y: 142 };
const TET_T = { x: 210, y: 52 };
const TET_R = { x: 304, y: 142 };
const TET_B = { x: 210, y: 232 };
const TET_L = { x: 116, y: 142 };

const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';

function formatAtomSub(id: string): string {
  return id.replace(/\d/g, (d) => SUB_DIGITS[Number(d)]);
}

function makeSO4ExpandedForm(doubleIds: [string, string], idx: number): LewisStructureForm {
  const ids = ['O1', 'O2', 'O3', 'O4'] as const;
  const coords = { O1: TET_T, O2: TET_R, O3: TET_B, O4: TET_L };
  return {
    label: `Resonance ${idx} (${formatAtomSub(doubleIds[0])}=S=${formatAtomSub(doubleIds[1])})`,
    atoms: [
      { id: 'S', symbol: 'S', x: TET_C.x, y: TET_C.y, valenceV: 6, lonePairCount: 0, roleNote: 'Expanded octet (12 e⁻ around S via 3d participation); FC = 0.' },
      ...ids.map((id, i) => {
        const isDouble = doubleIds.includes(id);
        return {
          id,
          symbol: 'O',
          label: `O${'₁₂₃₄'[i]}`,
          x: coords[id].x,
          y: coords[id].y,
          valenceV: 6,
          lonePairCount: isDouble ? 2 : 3,
          roleNote: isDouble
            ? 'Double-bonded oxygen (=O) carries 2 lone pairs; FC = 0.'
            : 'Single-bonded oxygen (−O⁻) carries 3 lone pairs; FC = −1.',
        };
      }),
    ],
    bonds: ids.map((id) => ({
      from: 'S',
      to: id,
      order: doubleIds.includes(id) ? 2 : 1,
    })),
  };
}

function makePO4ExpandedForm(doubleId: string, idx: number): LewisStructureForm {
  const ids = ['O1', 'O2', 'O3', 'O4'] as const;
  const coords = { O1: TET_T, O2: TET_R, O3: TET_B, O4: TET_L };
  return {
    label: `Resonance ${idx} (P=${formatAtomSub(doubleId)})`,
    atoms: [
      { id: 'P', symbol: 'P', x: TET_C.x, y: TET_C.y, valenceV: 5, lonePairCount: 0, roleNote: 'Expanded octet (10 e⁻ around P); FC = 0.' },
      ...ids.map((id, i) => {
        const isDouble = id === doubleId;
        return {
          id,
          symbol: 'O',
          label: `O${'₁₂₃₄'[i]}`,
          x: coords[id].x,
          y: coords[id].y,
          valenceV: 6,
          lonePairCount: isDouble ? 2 : 3,
          roleNote: isDouble
            ? 'Double-bonded oxygen (=O) carries 2 lone pairs; FC = 0.'
            : 'Single-bonded oxygen (−O⁻) carries 3 lone pairs; FC = −1.',
        };
      }),
    ],
    bonds: ids.map((id) => ({
      from: 'P',
      to: id,
      order: id === doubleId ? 2 : 1,
    })),
  };
}

function makeMnO4Form(singleId: string, idx: number): LewisStructureForm {
  const ids = ['O1', 'O2', 'O3', 'O4'] as const;
  const coords = { O1: TET_T, O2: TET_R, O3: TET_B, O4: TET_L };
  return {
    label: `Resonance ${idx} (Mn−${formatAtomSub(singleId)})`,
    atoms: [
      { id: 'Mn', symbol: 'Mn', x: TET_C.x, y: TET_C.y, valenceV: 7, lonePairCount: 0, roleNote: 'd-block valence count: 3d⁵ 4s² = 7 e⁻; formal charge 0, oxidation state +7.' },
      ...ids.map((id, i) => {
        const isSingle = id === singleId;
        return {
          id,
          symbol: 'O',
          label: `O${'₁₂₃₄'[i]}`,
          x: coords[id].x,
          y: coords[id].y,
          valenceV: 6,
          lonePairCount: isSingle ? 3 : 2,
          roleNote: isSingle
            ? 'Single-bonded oxygen carries 3 lone pairs; FC = −1.'
            : 'Double-bonded oxygen carries 2 lone pairs; FC = 0.',
        };
      }),
    ],
    bonds: ids.map((id) => ({
      from: 'Mn',
      to: id,
      order: id === singleId ? 1 : 2,
    })),
  };
}

function makeTriResonanceForm(
  centerId: string,
  centerSymbol: string,
  centerV: number,
  centerLP: number,
  doubleId: string,
  idx: number,
  centerNote: string
): LewisStructureForm {
  const ids = ['O1', 'O2', 'O3'] as const;
  const coords = { O1: TRI_O1, O2: TRI_O2, O3: TRI_O3 };
  return {
    label: `Resonance ${idx} (${centerSymbol}=${formatAtomSub(doubleId)})`,
    atoms: [
      { id: centerId, symbol: centerSymbol, x: TRI_C.x, y: TRI_C.y, valenceV: centerV, lonePairCount: centerLP, roleNote: centerNote },
      ...ids.map((id, i) => {
        const isDouble = id === doubleId;
        return {
          id,
          symbol: 'O',
          label: `O${'₁₂₃'[i]}`,
          x: coords[id].x,
          y: coords[id].y,
          valenceV: 6,
          lonePairCount: isDouble ? 2 : 3,
          roleNote: isDouble
            ? 'Double-bonded oxygen (=O) has 2 lone pairs; FC = 0.'
            : 'Single-bonded oxygen (−O⁻) has 3 lone pairs; FC = −1.',
        };
      }),
    ],
    bonds: ids.map((id) => ({
      from: centerId,
      to: id,
      order: id === doubleId ? 2 : 1,
    })),
  };
}

function makeClO3ExpandedForm(singleId: string, idx: number): LewisStructureForm {
  const ids = ['O1', 'O2', 'O3'] as const;
  const coords = { O1: TRI_O1, O2: TRI_O2, O3: TRI_O3 };
  return {
    label: `Resonance ${idx} (Cl−${formatAtomSub(singleId)})`,
    atoms: [
      { id: 'Cl', symbol: 'Cl', x: TRI_C.x, y: TRI_C.y, valenceV: 7, lonePairCount: 1, roleNote: 'Expanded octet: 1 lone pair + 5 bond lines (12 e⁻); FC = 0.' },
      ...ids.map((id, i) => {
        const isSingle = id === singleId;
        return {
          id,
          symbol: 'O',
          label: `O${'₁₂₃'[i]}`,
          x: coords[id].x,
          y: coords[id].y,
          valenceV: 6,
          lonePairCount: isSingle ? 3 : 2,
          roleNote: isSingle
            ? 'Single-bonded oxygen carries 3 lone pairs; FC = −1.'
            : 'Double-bonded oxygen carries 2 lone pairs; FC = 0.',
        };
      }),
    ],
    bonds: ids.map((id) => ({
      from: 'Cl',
      to: id,
      order: id === singleId ? 1 : 2,
    })),
  };
}

export const POLYATOMIC_GROUPS: PolyatomicGroup[] = [
  'Cations',
  'Common Oxyanions',
  'Nitrogen, Carbon & Halogen Ions',
  'Transition-Metal Oxyanions',
];

export const POLYATOMIC_IONS: PolyatomicIon[] = [
  // =========================================================================
  // CATIONS (2)
  // =========================================================================
  {
    id: 'nh4',
    formulaPlain: 'NH₄⁺',
    baseFormula: 'NH₄',
    name: 'Ammonium',
    group: 'Cations',
    geometry: 'Tetrahedral (109.5°)',
    charge: 1,
    valenceSupplySum: 9,
    totalPlacedElectrons: 8,
    allowsElectronAdjust: true,
    forms: [
      {
        label: 'NH₄⁺ Tetrahedral',
        atoms: [
          { id: 'N', symbol: 'N', x: TET_C.x, y: TET_C.y, valenceV: 5, lonePairCount: 0, roleNote: 'Forms 4 N−H bonds (including 1 coordinate bond from NH₃ lone pair to H⁺); FC = +1.' },
          { id: 'H1', symbol: 'H', label: 'H₁', x: TET_T.x, y: TET_T.y, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet (2 shared e⁻); FC = 0.' },
          { id: 'H2', symbol: 'H', label: 'H₂', x: TET_R.x, y: TET_R.y, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet (2 shared e⁻); FC = 0.' },
          { id: 'H3', symbol: 'H', label: 'H₃', x: TET_B.x, y: TET_B.y, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet (2 shared e⁻); FC = 0.' },
          { id: 'H4', symbol: 'H', label: 'H₄', x: TET_L.x, y: TET_L.y, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet (2 shared e⁻); FC = 0.' },
        ],
        bonds: [
          { from: 'N', to: 'H1', order: 1 },
          { from: 'N', to: 'H2', order: 1 },
          { from: 'N', to: 'H3', order: 1 },
          { from: 'N', to: 'H4', order: 1 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'N', symbol: 'N', count: 1, correctState: -3, hint: 'Group-15 atom; more electronegative than H, so it draws shared bonding e⁻.' },
      { id: 'H', symbol: 'H', count: 4, correctState: 1, hint: 'Hydrogen bonded to non-metals usually takes a positive state.' },
    ],
    fcVsOsSummary: 'Formal Charge on N: +1 · Oxidation State of N: −3',
    examTrapTitle: 'Formal Charge (+1) vs. Oxidation State (−3) on Nitrogen',
    examTrapBody:
      'In NH₄⁺, nitrogen carries a formal charge of +1 (equal bond splitting: 5 − 0 − 4 = +1), yet its oxidation state is −3 because N is more electronegative than all four H atoms and claims all 8 shared electrons.',
  },
  {
    id: 'h3o',
    formulaPlain: 'H₃O⁺',
    baseFormula: 'H₃O',
    name: 'Hydronium',
    group: 'Cations',
    geometry: 'Trigonal Pyramidal (~107°)',
    charge: 1,
    valenceSupplySum: 9,
    totalPlacedElectrons: 8,
    allowsElectronAdjust: true,
    forms: [
      {
        label: 'H₃O⁺ Pyramidal',
        atoms: [
          { id: 'O', symbol: 'O', x: 210, y: 122, valenceV: 6, lonePairCount: 1, roleNote: '3 single bonds + 1 lone pair gives octet (8 e⁻) and FC = 6 − 2 − 3 = +1.' },
          { id: 'H1', symbol: 'H', label: 'H₁', x: 124, y: 196, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
          { id: 'H2', symbol: 'H', label: 'H₂', x: 210, y: 222, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
          { id: 'H3', symbol: 'H', label: 'H₃', x: 296, y: 196, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
        ],
        bonds: [
          { from: 'O', to: 'H1', order: 1 },
          { from: 'O', to: 'H2', order: 1 },
          { from: 'O', to: 'H3', order: 1 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'O', symbol: 'O', count: 1, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions and hydronium (except peroxides/OF₂).' },
      { id: 'H', symbol: 'H', count: 3, correctState: 1, hint: 'Hydrogen bonded to more electronegative oxygen takes a positive state.' },
    ],
    fcVsOsSummary: 'Formal Charge on O: +1 · Oxidation State of O: −2',
    examTrapTitle: 'Why Does H₃O⁺ Have Charge +1?',
    examTrapBody:
      'Neutral H₂O brings 8 valence electrons and H⁺ brings 0, giving 8 placed electrons vs. 9 valence electrons from neutral O + 3 H (9 − 8 = +1). Formal charge sits on O (+1), while oxidation state of O remains −2.',
  },

  // =========================================================================
  // COMMON OXYANIONS (6)
  // =========================================================================
  {
    id: 'oh',
    formulaPlain: 'OH⁻',
    baseFormula: 'OH',
    name: 'Hydroxide',
    group: 'Common Oxyanions',
    geometry: 'Linear',
    charge: -1,
    valenceSupplySum: 7,
    totalPlacedElectrons: 8,
    allowsElectronAdjust: true,
    forms: [
      {
        label: 'OH⁻ Linear',
        atoms: [
          { id: 'O', symbol: 'O', x: 158, y: 140, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond = 8 e⁻ octet; FC = 6 − 6 − 1 = −1.' },
          { id: 'H', symbol: 'H', x: 268, y: 140, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
        ],
        bonds: [{ from: 'O', to: 'H', order: 1 }],
      },
    ],
    oxidationTerms: [
      { id: 'O', symbol: 'O', count: 1, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions and hydroxides (except peroxides/OF₂).' },
      { id: 'H', symbol: 'H', count: 1, correctState: 1, hint: 'Hydrogen bonded to oxygen takes a positive state.' },
    ],
    fcVsOsSummary: 'Formal Charge on O: −1 · Oxidation State of O: −2',
    examTrapTitle: 'Formal Charge (−1) vs. Oxidation State (−2) on O',
    examTrapBody:
      'OH⁻ holds 1 extra electron beyond neutral O + H (7 − 8 = −1). Covalent bookkeeping gives O a formal charge of −1, while ionic electronegativity bookkeeping assigns O = −2 and H = +1.',
  },
  {
    id: 'co3',
    formulaPlain: 'CO₃²⁻',
    baseFormula: 'CO₃',
    name: 'Carbonate',
    group: 'Common Oxyanions',
    geometry: 'Trigonal Planar (120°)',
    charge: -2,
    valenceSupplySum: 22,
    totalPlacedElectrons: 24,
    allowsElectronAdjust: true,
    resonanceNote: 'All 3 C−O bonds are identical experimentally (bond order = 1⅓ = 1.33).',
    forms: [
      makeTriResonanceForm('C', 'C', 4, 0, 'O1', 1, 'Strict octet: 4 bond lines = 8 e⁻; FC = 4 − 0 − 4 = 0.'),
      makeTriResonanceForm('C', 'C', 4, 0, 'O2', 2, 'Strict octet: 4 bond lines = 8 e⁻; FC = 4 − 0 − 4 = 0.'),
      makeTriResonanceForm('C', 'C', 4, 0, 'O3', 3, 'Strict octet: 4 bond lines = 8 e⁻; FC = 4 − 0 − 4 = 0.'),
    ],
    oxidationTerms: [
      { id: 'C', symbol: 'C', count: 1, correctState: 4, hint: 'Group-14 central atom; bonding e⁻ are pulled toward the more electronegative oxygens.' },
      { id: 'O', symbol: 'O', count: 3, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on C: 0 · Oxidation State of C: +4',
    examTrapTitle: 'Bond Order Trap & FC vs. OS on Carbon',
    examTrapBody:
      'In CO₃²⁻, carbon has formal charge 0 (four shared bonds) but oxidation state +4. Also remember resonance equalises all three C−O bond lengths (average bond order = 4/3 ≈ 1.33).',
  },
  {
    id: 'hco3',
    formulaPlain: 'HCO₃⁻',
    baseFormula: 'HCO₃',
    name: 'Hydrogen Carbonate (Bicarbonate)',
    group: 'Common Oxyanions',
    geometry: 'Trigonal Planar at C (~120°)',
    charge: -1,
    valenceSupplySum: 23,
    totalPlacedElectrons: 24,
    allowsElectronAdjust: true,
    resonanceNote: 'Resonance delocalises the negative charge over the two unprotonated oxygens (O₁ & O₂), NOT the O−H oxygen.',
    forms: [
      {
        label: 'Resonance 1 (C=O₁)',
        atoms: [
          { id: 'C', symbol: 'C', x: 196, y: 148, valenceV: 4, lonePairCount: 0, roleNote: '4 bond lines = 8 e⁻; FC = 0.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 196, y: 58, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 112, y: 204, valenceV: 6, lonePairCount: 3, roleNote: 'Deprotonated single-bonded oxygen (−O⁻); FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: 282, y: 202, valenceV: 6, lonePairCount: 2, roleNote: 'Hydroxyl oxygen bonded to both C and H; 2 lone pairs, FC = 0.' },
          { id: 'H', symbol: 'H', x: 356, y: 170, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
        ],
        bonds: [
          { from: 'C', to: 'O1', order: 2 },
          { from: 'C', to: 'O2', order: 1 },
          { from: 'C', to: 'O3', order: 1 },
          { from: 'O3', to: 'H', order: 1 },
        ],
      },
      {
        label: 'Resonance 2 (C=O₂)',
        atoms: [
          { id: 'C', symbol: 'C', x: 196, y: 148, valenceV: 4, lonePairCount: 0, roleNote: '4 bond lines = 8 e⁻; FC = 0.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 196, y: 58, valenceV: 6, lonePairCount: 3, roleNote: 'Deprotonated single-bonded oxygen (−O⁻); FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 112, y: 204, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: 282, y: 202, valenceV: 6, lonePairCount: 2, roleNote: 'Hydroxyl oxygen bonded to both C and H; 2 lone pairs, FC = 0.' },
          { id: 'H', symbol: 'H', x: 356, y: 170, valenceV: 1, lonePairCount: 0, roleNote: 'Complete duplet; FC = 0.' },
        ],
        bonds: [
          { from: 'C', to: 'O1', order: 1 },
          { from: 'C', to: 'O2', order: 2 },
          { from: 'C', to: 'O3', order: 1 },
          { from: 'O3', to: 'H', order: 1 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'H', symbol: 'H', count: 1, correctState: 1, hint: 'Hydrogen bonded to oxygen takes a positive state.' },
      { id: 'C', symbol: 'C', count: 1, correctState: 4, hint: 'Group-14 central atom; adding H⁺ does not alter carbon’s bonding to O.' },
      { id: 'O', symbol: 'O', count: 3, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on C: 0 · Oxidation State of C: +4',
    examTrapTitle: 'Protonating CO₃²⁻ Does NOT Change Carbon’s Oxidation State',
    examTrapBody:
      'Adding H⁺ changes total charge from −2 to −1 and adds 1 electron to ΣV (22 → 23) while placed electrons stay 24. Carbon stays FC = 0 and oxidation state = +4.',
  },
  {
    id: 'so4',
    formulaPlain: 'SO₄²⁻',
    baseFormula: 'SO₄',
    name: 'Sulfate',
    group: 'Common Oxyanions',
    geometry: 'Tetrahedral (109.5°)',
    charge: -2,
    valenceSupplySum: 30,
    totalPlacedElectrons: 32,
    supportsModelToggle: true,
    defaultModel: 'expanded',
    allowsElectronAdjust: true,
    octetModelNote: 'Obeys the octet rule on S (8 e⁻), giving high formal charges: S (+2) and four O (−1).',
    expandedModelNote: 'Minimises formal charges using 2 S=O double bonds: S (0), two =O (0), and two −O (−1).',
    resonanceNote: '6 equivalent resonance structures share the 2 π-bonds across all 4 S−O bonds (average bond order = 1.5).',
    octetForms: [
      {
        label: 'Strict Octet (4 single bonds)',
        atoms: [
          { id: 'S', symbol: 'S', x: TET_C.x, y: TET_C.y, valenceV: 6, lonePairCount: 0, roleNote: 'Strict octet (8 e⁻ around S): FC = 6 − 0 − 4 = +2.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: TET_T.x, y: TET_T.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: TET_R.x, y: TET_R.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: TET_B.x, y: TET_B.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O4', symbol: 'O', label: 'O₄', x: TET_L.x, y: TET_L.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
        ],
        bonds: [
          { from: 'S', to: 'O1', order: 1 },
          { from: 'S', to: 'O2', order: 1 },
          { from: 'S', to: 'O3', order: 1 },
          { from: 'S', to: 'O4', order: 1 },
        ],
      },
    ],
    expandedForms: [
      makeSO4ExpandedForm(['O1', 'O2'], 1),
      makeSO4ExpandedForm(['O1', 'O3'], 2),
      makeSO4ExpandedForm(['O1', 'O4'], 3),
      makeSO4ExpandedForm(['O2', 'O3'], 4),
      makeSO4ExpandedForm(['O2', 'O4'], 5),
      makeSO4ExpandedForm(['O3', 'O4'], 6),
    ],
    forms: [
      makeSO4ExpandedForm(['O1', 'O2'], 1),
      makeSO4ExpandedForm(['O1', 'O3'], 2),
      makeSO4ExpandedForm(['O1', 'O4'], 3),
      makeSO4ExpandedForm(['O2', 'O3'], 4),
      makeSO4ExpandedForm(['O2', 'O4'], 5),
      makeSO4ExpandedForm(['O3', 'O4'], 6),
    ],
    oxidationTerms: [
      { id: 'S', symbol: 'S', count: 1, correctState: 6, hint: 'Group-16 central atom; oxidation state can reach its total valence e⁻.' },
      { id: 'O', symbol: 'O', count: 4, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on S: 0 (expanded) / +2 (strict octet) · Oxidation State of S: +6',
    examTrapTitle: 'Formal Charge (0 or +2) vs. Oxidation State (+6) on Sulfur',
    examTrapBody:
      'In SO₄²⁻, sulfur’s formal charge depends on the model (0 in the expanded-octet resonance structure, +2 in the strict octet structure), whereas its oxidation state is ALWAYS +6 because all four oxygens are more electronegative.',
  },
  {
    id: 'so3',
    formulaPlain: 'SO₃²⁻',
    baseFormula: 'SO₃',
    name: 'Sulfite',
    group: 'Common Oxyanions',
    geometry: 'Trigonal Pyramidal (~106°)',
    charge: -2,
    valenceSupplySum: 24,
    totalPlacedElectrons: 26,
    supportsModelToggle: true,
    defaultModel: 'expanded',
    octetModelNote: 'Keeps 8 e⁻ around S (1 LP + 3 single bonds): S (+1) and three O (−1).',
    expandedModelNote: 'Adds 1 S=O double bond to minimise formal charges: S (0), one =O (0), and two −O (−1).',
    resonanceNote: '3 equivalent resonance structures spread the π-bond across all three S−O bonds (bond order = 4/3 ≈ 1.33).',
    octetForms: [
      {
        label: 'Strict Octet (3 single bonds)',
        atoms: [
          { id: 'S', symbol: 'S', x: TRI_C.x, y: TRI_C.y, valenceV: 6, lonePairCount: 1, roleNote: '1 lone pair + 3 single bonds = 8 e⁻; FC = 6 − 2 − 3 = +1.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: TRI_O1.x, y: TRI_O1.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: TRI_O2.x, y: TRI_O2.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: TRI_O3.x, y: TRI_O3.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
        ],
        bonds: [
          { from: 'S', to: 'O1', order: 1 },
          { from: 'S', to: 'O2', order: 1 },
          { from: 'S', to: 'O3', order: 1 },
        ],
      },
    ],
    expandedForms: [
      makeTriResonanceForm('S', 'S', 6, 1, 'O1', 1, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
      makeTriResonanceForm('S', 'S', 6, 1, 'O2', 2, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
      makeTriResonanceForm('S', 'S', 6, 1, 'O3', 3, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
    ],
    forms: [
      makeTriResonanceForm('S', 'S', 6, 1, 'O1', 1, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
      makeTriResonanceForm('S', 'S', 6, 1, 'O2', 2, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
      makeTriResonanceForm('S', 'S', 6, 1, 'O3', 3, '1 lone pair + 4 bond lines = 10 e⁻ (expanded octet); FC = 6 − 2 − 4 = 0.'),
    ],
    oxidationTerms: [
      { id: 'S', symbol: 'S', count: 1, correctState: 4, hint: 'Group-16 central atom keeping one lone pair, so its state sits two below its maximum.' },
      { id: 'O', symbol: 'O', count: 3, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on S: 0 (expanded) / +1 (strict octet) · Oxidation State of S: +4',
    examTrapTitle: 'Don’t Confuse SO₃ (Neutral) with SO₃²⁻ (Sulfite)',
    examTrapBody:
      'Sulfur trioxide SO₃ is neutral and trigonal planar (S = +6, 24 e⁻). Sulfite SO₃²⁻ carries 2 extra electrons (26 e⁻) creating a lone pair on S, making it trigonal pyramidal with S = +4 (FC = 0 or +1).',
  },
  {
    id: 'po4',
    formulaPlain: 'PO₄³⁻',
    baseFormula: 'PO₄',
    name: 'Phosphate',
    group: 'Common Oxyanions',
    geometry: 'Tetrahedral (109.5°)',
    charge: -3,
    valenceSupplySum: 29,
    totalPlacedElectrons: 32,
    supportsModelToggle: true,
    defaultModel: 'expanded',
    octetModelNote: 'Keeps 8 e⁻ around P (4 single bonds): P (+1) and four O (−1), sum = −3.',
    expandedModelNote: 'Adds 1 P=O double bond to minimise formal charges: P (0), one =O (0), and three −O (−1), sum = −3.',
    resonanceNote: '4 equivalent resonance structures give every P−O bond an average bond order of 5/4 = 1.25.',
    octetForms: [
      {
        label: 'Strict Octet (4 single bonds)',
        atoms: [
          { id: 'P', symbol: 'P', x: TET_C.x, y: TET_C.y, valenceV: 5, lonePairCount: 0, roleNote: 'Strict octet (8 e⁻ around P): FC = 5 − 0 − 4 = +1.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: TET_T.x, y: TET_T.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: TET_R.x, y: TET_R.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: TET_B.x, y: TET_B.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O4', symbol: 'O', label: 'O₄', x: TET_L.x, y: TET_L.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
        ],
        bonds: [
          { from: 'P', to: 'O1', order: 1 },
          { from: 'P', to: 'O2', order: 1 },
          { from: 'P', to: 'O3', order: 1 },
          { from: 'P', to: 'O4', order: 1 },
        ],
      },
    ],
    expandedForms: [
      makePO4ExpandedForm('O1', 1),
      makePO4ExpandedForm('O2', 2),
      makePO4ExpandedForm('O3', 3),
      makePO4ExpandedForm('O4', 4),
    ],
    forms: [
      makePO4ExpandedForm('O1', 1),
      makePO4ExpandedForm('O2', 2),
      makePO4ExpandedForm('O3', 3),
      makePO4ExpandedForm('O4', 4),
    ],
    oxidationTerms: [
      { id: 'P', symbol: 'P', count: 1, correctState: 5, hint: 'Group-15 central atom bonded only to oxygens; state can reach its valence e⁻ total.' },
      { id: 'O', symbol: 'O', count: 4, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on P: 0 (expanded) / +1 (strict octet) · Oxidation State of P: +5',
    examTrapTitle: 'Formal Charge (0 or +1) vs. Oxidation State (+5) on P',
    examTrapBody:
      'Because neutral P + 4 O supply only 29 valence electrons while filling all four oxygen octets requires 32, PO₄³⁻ must gain 3 electrons (29 − 32 = −3). Oxidation state of P is +5; FC is 0 (expanded) or +1 (strict octet).',
  },

  // =========================================================================
  // NITROGEN, CARBON & HALOGEN IONS (5)
  // =========================================================================
  {
    id: 'no3',
    formulaPlain: 'NO₃⁻',
    baseFormula: 'NO₃',
    name: 'Nitrate',
    group: 'Nitrogen, Carbon & Halogen Ions',
    geometry: 'Trigonal Planar (120°)',
    charge: -1,
    valenceSupplySum: 23,
    totalPlacedElectrons: 24,
    allowsElectronAdjust: true,
    resonanceNote: 'Period-2 nitrogen CANNOT expand its octet (no 2d orbitals), so N stays strictly at 8 e⁻ with FC = +1!',
    forms: [
      makeTriResonanceForm('N', 'N', 5, 0, 'O1', 1, 'Strict octet ONLY (no 2d orbitals): 4 bond lines = 8 e⁻; FC = 5 − 0 − 4 = +1.'),
      makeTriResonanceForm('N', 'N', 5, 0, 'O2', 2, 'Strict octet ONLY (no 2d orbitals): 4 bond lines = 8 e⁻; FC = 5 − 0 − 4 = +1.'),
      makeTriResonanceForm('N', 'N', 5, 0, 'O3', 3, 'Strict octet ONLY (no 2d orbitals): 4 bond lines = 8 e⁻; FC = 5 − 0 − 4 = +1.'),
    ],
    oxidationTerms: [
      { id: 'N', symbol: 'N', count: 1, correctState: 5, hint: 'Group-15 central atom bonded only to oxygens; reaches its highest group state.' },
      { id: 'O', symbol: 'O', count: 3, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on N: +1 (strict octet only) · Oxidation State of N: +5',
    examTrapTitle: 'Why NO₃⁻ CANNOT Draw Two N=O Double Bonds',
    examTrapBody:
      'Unlike P or S (Period 3), Nitrogen is in Period 2 with no vacant d-orbitals—it can NEVER exceed 8 valence electrons. Therefore N keeps FC = +1, balanced by two O atoms at FC = −1 (sum = −1), while N’s oxidation state is +5.',
  },
  {
    id: 'no2',
    formulaPlain: 'NO₂⁻',
    baseFormula: 'NO₂',
    name: 'Nitrite',
    group: 'Nitrogen, Carbon & Halogen Ions',
    geometry: 'Bent (~115°)',
    charge: -1,
    valenceSupplySum: 17,
    totalPlacedElectrons: 18,
    resonanceNote: '2 equivalent resonance structures give each N−O bond a bond order of 1.5.',
    forms: [
      {
        label: 'Resonance 1 (N=O₁)',
        atoms: [
          { id: 'N', symbol: 'N', x: 210, y: 120, valenceV: 5, lonePairCount: 1, roleNote: '1 lone pair + 3 bond lines = 8 e⁻ octet; FC = 5 − 2 − 3 = 0.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 112, y: 196, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 308, y: 196, valenceV: 6, lonePairCount: 3, roleNote: 'Single-bonded oxygen (−O⁻); FC = −1.' },
        ],
        bonds: [
          { from: 'N', to: 'O1', order: 2 },
          { from: 'N', to: 'O2', order: 1 },
        ],
      },
      {
        label: 'Resonance 2 (N=O₂)',
        atoms: [
          { id: 'N', symbol: 'N', x: 210, y: 120, valenceV: 5, lonePairCount: 1, roleNote: '1 lone pair + 3 bond lines = 8 e⁻ octet; FC = 5 − 2 − 3 = 0.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 112, y: 196, valenceV: 6, lonePairCount: 3, roleNote: 'Single-bonded oxygen (−O⁻); FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 308, y: 196, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
        ],
        bonds: [
          { from: 'N', to: 'O1', order: 1 },
          { from: 'N', to: 'O2', order: 2 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'N', symbol: 'N', count: 1, correctState: 3, hint: 'Group-15 central atom keeping one lone pair; state sits two below its maximum.' },
      { id: 'O', symbol: 'O', count: 2, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on N: 0 · Oxidation State of N: +3',
    examTrapTitle: 'Bent Geometry vs. Linear NO₂⁺',
    examTrapBody:
      'In NO₂⁻, the lone pair on N compresses the O−N−O angle to ~115° (bent, sp²). Its formal charge on N is 0, while its oxidation state is +3.',
  },
  {
    id: 'cn',
    formulaPlain: 'CN⁻',
    baseFormula: 'CN',
    name: 'Cyanide',
    group: 'Nitrogen, Carbon & Halogen Ions',
    geometry: 'Linear',
    charge: -1,
    valenceSupplySum: 9,
    totalPlacedElectrons: 10,
    forms: [
      {
        label: 'CN⁻ Triple Bond',
        atoms: [
          { id: 'C', symbol: 'C', x: 146, y: 140, valenceV: 4, lonePairCount: 1, roleNote: '1 lone pair + triple bond = 8 e⁻; FC = 4 − 2 − 3 = −1 (strong σ-donor via C!).' },
          { id: 'N', symbol: 'N', x: 274, y: 140, valenceV: 5, lonePairCount: 1, roleNote: '1 lone pair + triple bond = 8 e⁻; FC = 5 − 2 − 3 = 0.' },
        ],
        bonds: [{ from: 'C', to: 'N', order: 3 }],
      },
    ],
    oxidationTerms: [
      { id: 'C', symbol: 'C', count: 1, correctState: 2, hint: 'N (3.0) is more electronegative than C (2.5); count how many shared pairs C yields.' },
      { id: 'N', symbol: 'N', count: 1, correctState: -3, hint: 'More electronegative atom claiming all three shared pairs to complete its octet.' },
    ],
    fcVsOsSummary: 'Formal Charge: C = −1, N = 0 · Oxidation State: C = +2, N = −3',
    examTrapTitle: 'Negative Formal Charge Sits on Carbon, Not Nitrogen!',
    examTrapBody:
      'FC(C) = −1 while FC(N) = 0, which explains why CN⁻ coordinates to transition metals mainly through the CARBON atom in coordination complexes (e.g., [Fe(CN)₆]⁴⁻).',
  },
  {
    id: 'ch3coo',
    formulaPlain: 'CH₃COO⁻',
    baseFormula: 'CH₃COO',
    name: 'Acetate (Ethanoate)',
    group: 'Nitrogen, Carbon & Halogen Ions',
    geometry: 'Tetrahedral (C₁) & Trigonal Planar (C₂)',
    charge: -1,
    valenceSupplySum: 23,
    totalPlacedElectrons: 24,
    resonanceNote: 'Equivalent carboxylate resonance makes both C−O bonds equal (~126 pm), stabilising the conjugate base of acetic acid.',
    forms: [
      {
        label: 'Resonance 1 (C=O₁)',
        atoms: [
          { id: 'H1', symbol: 'H', label: 'H', x: 64, y: 78, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'H2', symbol: 'H', label: 'H', x: 42, y: 148, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'H3', symbol: 'H', label: 'H', x: 64, y: 218, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'C1', symbol: 'C', label: 'C₁', x: 128, y: 148, valenceV: 4, lonePairCount: 0, roleNote: 'Methyl carbon (sp³); FC = 0, individual oxidation state = −3.' },
          { id: 'C2', symbol: 'C', label: 'C₂', x: 224, y: 148, valenceV: 4, lonePairCount: 0, roleNote: 'Carboxyl carbon (sp²); FC = 0, individual oxidation state = +3.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 306, y: 78, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 306, y: 218, valenceV: 6, lonePairCount: 3, roleNote: 'Single-bonded oxygen (−O⁻); FC = −1.' },
        ],
        bonds: [
          { from: 'C1', to: 'H1', order: 1 },
          { from: 'C1', to: 'H2', order: 1 },
          { from: 'C1', to: 'H3', order: 1 },
          { from: 'C1', to: 'C2', order: 1 },
          { from: 'C2', to: 'O1', order: 2 },
          { from: 'C2', to: 'O2', order: 1 },
        ],
      },
      {
        label: 'Resonance 2 (C=O₂)',
        atoms: [
          { id: 'H1', symbol: 'H', label: 'H', x: 64, y: 78, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'H2', symbol: 'H', label: 'H', x: 42, y: 148, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'H3', symbol: 'H', label: 'H', x: 64, y: 218, valenceV: 1, lonePairCount: 0, roleNote: 'Duplet complete; FC = 0.' },
          { id: 'C1', symbol: 'C', label: 'C₁', x: 128, y: 148, valenceV: 4, lonePairCount: 0, roleNote: 'Methyl carbon (sp³); FC = 0, individual oxidation state = −3.' },
          { id: 'C2', symbol: 'C', label: 'C₂', x: 224, y: 148, valenceV: 4, lonePairCount: 0, roleNote: 'Carboxyl carbon (sp²); FC = 0, individual oxidation state = +3.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 306, y: 78, valenceV: 6, lonePairCount: 3, roleNote: 'Single-bonded oxygen (−O⁻); FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 306, y: 218, valenceV: 6, lonePairCount: 2, roleNote: 'Double-bonded oxygen (=O); FC = 0.' },
        ],
        bonds: [
          { from: 'C1', to: 'H1', order: 1 },
          { from: 'C1', to: 'H2', order: 1 },
          { from: 'C1', to: 'H3', order: 1 },
          { from: 'C1', to: 'C2', order: 1 },
          { from: 'C2', to: 'O1', order: 1 },
          { from: 'C2', to: 'O2', order: 2 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'C', symbol: 'C', count: 2, correctState: 0, hint: 'Use the average oxidation state across the methyl carbon and carboxyl carbon.', note: 'CH₃ C = −3, COO⁻ C = +3' },
      { id: 'H', symbol: 'H', count: 3, correctState: 1, hint: 'Hydrogen is less electronegative than carbon.' },
      { id: 'O', symbol: 'O', count: 2, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on C₁, C₂: 0, 0 · Oxidation State: C₁ = −3, C₂ = +3 (avg. 0)',
    examTrapTitle: 'Average Oxidation State of Carbon Is 0!',
    examTrapBody:
      'Because C₁ (methyl) is −3 and C₂ (carboxyl) is +3, the average oxidation state of C in CH₃COO⁻ is 0 — while formal charge on BOTH carbons is 0.',
  },
  {
    id: 'clo3',
    formulaPlain: 'ClO₃⁻',
    baseFormula: 'ClO₃',
    name: 'Chlorate',
    group: 'Nitrogen, Carbon & Halogen Ions',
    geometry: 'Trigonal Pyramidal (~107°)',
    charge: -1,
    valenceSupplySum: 25,
    totalPlacedElectrons: 26,
    supportsModelToggle: true,
    defaultModel: 'expanded',
    octetModelNote: 'Keeps 8 e⁻ around Cl (1 LP + 3 single bonds): Cl (+2) and three O (−1).',
    expandedModelNote: 'Uses two Cl=O double bonds to minimise formal charges: Cl (0), two =O (0), and one −O (−1).',
    resonanceNote: '3 equivalent resonance forms give average Cl−O bond order = 5/3 ≈ 1.67.',
    octetForms: [
      {
        label: 'Strict Octet (3 single bonds)',
        atoms: [
          { id: 'Cl', symbol: 'Cl', x: TRI_C.x, y: TRI_C.y, valenceV: 7, lonePairCount: 1, roleNote: '1 lone pair + 3 single bonds = 8 e⁻; FC = 7 − 2 − 3 = +2.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: TRI_O1.x, y: TRI_O1.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: TRI_O2.x, y: TRI_O2.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: TRI_O3.x, y: TRI_O3.y, valenceV: 6, lonePairCount: 3, roleNote: '3 lone pairs + 1 single bond; FC = −1.' },
        ],
        bonds: [
          { from: 'Cl', to: 'O1', order: 1 },
          { from: 'Cl', to: 'O2', order: 1 },
          { from: 'Cl', to: 'O3', order: 1 },
        ],
      },
    ],
    expandedForms: [
      makeClO3ExpandedForm('O1', 1),
      makeClO3ExpandedForm('O2', 2),
      makeClO3ExpandedForm('O3', 3),
    ],
    forms: [
      makeClO3ExpandedForm('O1', 1),
      makeClO3ExpandedForm('O2', 2),
      makeClO3ExpandedForm('O3', 3),
    ],
    oxidationTerms: [
      { id: 'Cl', symbol: 'Cl', count: 1, correctState: 5, hint: 'Group-17 halogen bonded to more electronegative O with one lone pair left (positive state).' },
      { id: 'O', symbol: 'O', count: 3, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on Cl: 0 (expanded) / +2 (strict octet) · Oxidation State of Cl: +5',
    examTrapTitle: 'Chlorine Has Positive Oxidation State (+5)!',
    examTrapBody:
      'Although Cl is usually −1 in chlorides (NaCl), in chlorate ClO₃⁻ it is bonded to three MORE electronegative oxygen atoms, giving Cl an oxidation state of +5 (FC = 0 expanded or +2 strict octet).',
  },

  // =========================================================================
  // TRANSITION-METAL OXYANIONS (2)
  // =========================================================================
  {
    id: 'mno4',
    formulaPlain: 'MnO₄⁻',
    baseFormula: 'MnO₄',
    name: 'Permanganate',
    group: 'Transition-Metal Oxyanions',
    geometry: 'Tetrahedral (109.5°)',
    charge: -1,
    valenceSupplySum: 31,
    totalPlacedElectrons: 32,
    resonanceNote: 'Oxidation-state led d-block oxyanion: intense purple colour arises from Ligand-to-Metal Charge Transfer (O²⁻ → Mn⁷⁺), NOT d–d transitions (d⁰!).',
    forms: [
      makeMnO4Form('O1', 1),
      makeMnO4Form('O2', 2),
      makeMnO4Form('O3', 3),
      makeMnO4Form('O4', 4),
    ],
    oxidationTerms: [
      { id: 'Mn', symbol: 'Mn', count: 1, correctState: 7, hint: '3d transition metal (3d⁵ 4s²); can involve all d and s valence electrons.' },
      { id: 'O', symbol: 'O', count: 4, correctState: -2, hint: 'Oxygen is typically −2 in oxyanions (except peroxides/OF₂).' },
    ],
    fcVsOsSummary: 'Formal Charge on Mn: 0 (effective) · Oxidation State of Mn: +7',
    examTrapTitle: 'Why Is MnO₄⁻ Purple Despite Having d⁰ Configuration?',
    examTrapBody:
      'In MnO₄⁻, Mn is in its +7 oxidation state ([Ar] 3d⁰ — zero d electrons!). Its intense purple colour comes from charge-transfer (LMCT) transitions from O(2p) to vacant Mn(3d), while its effective Lewis FC on Mn is 0.',
  },
  {
    id: 'cr2o7',
    formulaPlain: 'Cr₂O₇²⁻',
    baseFormula: 'Cr₂O₇',
    name: 'Dichromate',
    group: 'Transition-Metal Oxyanions',
    geometry: 'Two corner-sharing CrO₄ tetrahedra (Cr−O−Cr ≈ 126°)',
    charge: -2,
    valenceSupplySum: 54,
    totalPlacedElectrons: 56,
    resonanceNote: 'Two tetrahedral Cr(+6) centres share one bridging oxygen (Cr−O−Cr ≈ 126°); all 6 terminal Cr−O bonds are equivalent by resonance.',
    forms: [
      {
        label: 'Bridged Dichromate Structure',
        atoms: [
          { id: 'Cr1', symbol: 'Cr', label: 'Cr₁', x: 122, y: 140, valenceV: 6, lonePairCount: 0, roleNote: 'd-block valence count 3d⁵ 4s¹ = 6 e⁻; effective FC = 0, oxidation state = +6.' },
          { id: 'Cr2', symbol: 'Cr', label: 'Cr₂', x: 298, y: 140, valenceV: 6, lonePairCount: 0, roleNote: 'd-block valence count 3d⁵ 4s¹ = 6 e⁻; effective FC = 0, oxidation state = +6.' },
          { id: 'Ob', symbol: 'O', label: 'O_b', x: 210, y: 112, valenceV: 6, lonePairCount: 2, roleNote: 'Bridging oxygen (Cr−O−Cr ≈ 126°): 2 single bonds + 2 LP; FC = 0.' },
          { id: 'O1', symbol: 'O', label: 'O₁', x: 74, y: 66, valenceV: 6, lonePairCount: 2, roleNote: 'Terminal =O; FC = 0.' },
          { id: 'O2', symbol: 'O', label: 'O₂', x: 46, y: 162, valenceV: 6, lonePairCount: 3, roleNote: 'Terminal −O⁻; FC = −1.' },
          { id: 'O3', symbol: 'O', label: 'O₃', x: 128, y: 226, valenceV: 6, lonePairCount: 2, roleNote: 'Terminal =O; FC = 0.' },
          { id: 'O4', symbol: 'O', label: 'O₄', x: 346, y: 66, valenceV: 6, lonePairCount: 2, roleNote: 'Terminal =O; FC = 0.' },
          { id: 'O5', symbol: 'O', label: 'O₅', x: 374, y: 162, valenceV: 6, lonePairCount: 3, roleNote: 'Terminal −O⁻; FC = −1.' },
          { id: 'O6', symbol: 'O', label: 'O₆', x: 292, y: 226, valenceV: 6, lonePairCount: 2, roleNote: 'Terminal =O; FC = 0.' },
        ],
        bonds: [
          { from: 'Cr1', to: 'Ob', order: 1 },
          { from: 'Cr2', to: 'Ob', order: 1 },
          { from: 'Cr1', to: 'O1', order: 2 },
          { from: 'Cr1', to: 'O2', order: 1 },
          { from: 'Cr1', to: 'O3', order: 2 },
          { from: 'Cr2', to: 'O4', order: 2 },
          { from: 'Cr2', to: 'O5', order: 1 },
          { from: 'Cr2', to: 'O6', order: 2 },
        ],
      },
    ],
    oxidationTerms: [
      { id: 'Cr', symbol: 'Cr', count: 2, correctState: 6, hint: 'Group-6 metal (3d⁵ 4s¹); solve 2x + 7(OS of O) = −2 for each Cr atom.' },
      { id: 'O', symbol: 'O', count: 7, correctState: -2, hint: 'Oxygen is typically −2 at both terminal and bridging sites here.' },
    ],
    fcVsOsSummary: 'Formal Charge on each Cr: 0 (effective) · Oxidation State of each Cr: +6',
    examTrapTitle: 'Don’t Forget There Are TWO Chromium Atoms!',
    examTrapBody:
      'Solve 2x + 7(−2) = −2 → 2x = +12 → x = +6 per Cr atom. Both Cr atoms are in +6 (d⁰) with orange colour from LMCT transitions; the bridging Cr−O bond (179 pm) is longer than the 6 equal terminal Cr−O bonds (163 pm).',
  },
];

export interface ChargeChallengeItem {
  ionId: string;
  baseFormula: string;
  name: string;
  correctCharge: number;
  clue: string;
  stepExplanation: string;
}

export const CHARGE_CHALLENGE_ITEMS: ChargeChallengeItem[] = [
  {
    ionId: 'so4',
    baseFormula: 'SO₄',
    name: 'Sulfate',
    correctCharge: -2,
    clue: 'Oxidation state clue: S = +6, four O = −2 each (or ΣV = 30 vs. 32 placed e⁻).',
    stepExplanation: '1×(+6) + 4×(−2) = +6 − 8 = −2 (SO₄²⁻).',
  },
  {
    ionId: 'po4',
    baseFormula: 'PO₄',
    name: 'Phosphate',
    correctCharge: -3,
    clue: 'Oxidation state clue: P = +5, four O = −2 each (or ΣV = 29 vs. 32 placed e⁻).',
    stepExplanation: '1×(+5) + 4×(−2) = +5 − 8 = −3 (PO₄³⁻).',
  },
  {
    ionId: 'nh4',
    baseFormula: 'NH₄',
    name: 'Ammonium',
    correctCharge: 1,
    clue: 'Lewis clue: N(5) + 4×H(1) = 9 valence e⁻ supplied, 8 e⁻ placed in 4 N−H bonds.',
    stepExplanation: '9 − 8 = +1 (or OS: −3 + 4×(+1) = +1 → NH₄⁺).',
  },
  {
    ionId: 'no3',
    baseFormula: 'NO₃',
    name: 'Nitrate',
    correctCharge: -1,
    clue: 'Lewis clue: Strict octet on N (+1), one =O (0), two −O (−1 each).',
    stepExplanation: 'FC sum: +1 + 0 − 1 − 1 = −1 (or OS: +5 + 3(−2) = −1 → NO₃⁻).',
  },
  {
    ionId: 'mno4',
    baseFormula: 'MnO₄',
    name: 'Permanganate',
    correctCharge: -1,
    clue: 'Oxidation state clue: Mn uses all 3d⁵ 4s² (+7) with four O (−2 each).',
    stepExplanation: '1×(+7) + 4×(−2) = +7 − 8 = −1 (MnO₄⁻).',
  },
  {
    ionId: 'cr2o7',
    baseFormula: 'Cr₂O₇',
    name: 'Dichromate',
    correctCharge: -2,
    clue: 'Oxidation state clue: Two Cr atoms at +6 each with seven O at −2 each.',
    stepExplanation: '2×(+6) + 7×(−2) = +12 − 14 = −2 (Cr₂O₇²⁻).',
  },
  {
    ionId: 'co3',
    baseFormula: 'CO₃',
    name: 'Carbonate',
    correctCharge: -2,
    clue: 'Lewis clue: C(4) + 3×O(6) = 22 supplied vs. 24 placed e⁻ (one C=O, two C−O).',
    stepExplanation: '22 − 24 = −2 (or OS: +4 + 3(−2) = −2 → CO₃²⁻).',
  },
  {
    ionId: 'h3o',
    baseFormula: 'H₃O',
    name: 'Hydronium',
    correctCharge: 1,
    clue: 'Lewis clue: O(6) + 3×H(1) = 9 supplied vs. 8 placed e⁻ (3 bonds + 1 lone pair).',
    stepExplanation: '9 − 8 = +1 (or OS: −2 + 3(+1) = +1 → H₃O⁺).',
  },
  {
    ionId: 'hco3',
    baseFormula: 'HCO₃',
    name: 'Hydrogen Carbonate',
    correctCharge: -1,
    clue: 'Oxidation state clue: H = +1, C = +4, three O = −2 each.',
    stepExplanation: '1 + 4 + 3(−2) = 5 − 6 = −1 (HCO₃⁻).',
  },
  {
    ionId: 'so3',
    baseFormula: 'SO₃',
    name: 'Sulfite',
    correctCharge: -2,
    clue: 'Lewis clue: S(6) + 3×O(6) = 24 supplied vs. 26 placed e⁻ (1 LP on S!).',
    stepExplanation: '24 − 26 = −2 (or OS: +4 + 3(−2) = −2 → SO₃²⁻).',
  },
  {
    ionId: 'cn',
    baseFormula: 'CN',
    name: 'Cyanide',
    correctCharge: -1,
    clue: 'Lewis clue: C≡N triple bond with 1 LP on C and 1 LP on N (10 placed e⁻ vs. 9 supplied).',
    stepExplanation: '9 − 10 = −1 (FC: C = −1, N = 0 → CN⁻).',
  },
  {
    ionId: 'oh',
    baseFormula: 'OH',
    name: 'Hydroxide',
    correctCharge: -1,
    clue: 'Lewis clue: O(6) + H(1) = 7 supplied vs. 8 placed e⁻ (1 bond + 3 lone pairs on O).',
    stepExplanation: '7 − 8 = −1 (or OS: −2 + 1 = −1 → OH⁻).',
  },
];

export const CHARGE_PILL_OPTIONS = [3, 2, 1, 0, -1, -2, -3] as const;

export function formatSignedChargePill(c: number): string {
  if (c === 0) return '0';
  return c > 0 ? `+${c}` : `−${Math.abs(c)}`;
}
