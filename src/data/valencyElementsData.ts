export type ElementCategory = 'Metal' | 'Metalloid' | 'Non-metal' | 'Noble Gas';

export type BondingBehavior = 'ionic-lose' | 'ionic-gain' | 'noble' | 'covalent' | 'amphoteric-h';

export interface VariableIonState {
  symbol: string;
  charge: number;
  name: string;
  subshellConfig: string;
  shellsAfter: number[];
  note: string;
}

export interface ValencyElement {
  id: string;
  z: number;
  symbol: string;
  name: string;
  shells: number[]; // K, L, M, N, (O, P)
  valenceElectrons: number;
  category: ElementCategory;
  bondingBehavior: BondingBehavior;
  primaryIonSymbol: string;
  primaryIonCharge: number;
  valency: number;
  valencyLabel: string;
  isMainGroup: boolean;
  isTransitionOrVariable?: boolean;
  subshellConfig?: string;
  nobleTargetShells?: number[];
  nobleTargetLabel?: string;
  reasoningNote: string;
  variableIons?: VariableIonState[];
}

export const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P'] as const;

export const MAIN_GROUP_ELEMENTS: ValencyElement[] = [
  {
    id: 'H',
    z: 1,
    symbol: 'H',
    name: 'Hydrogen',
    shells: [1],
    valenceElectrons: 1,
    category: 'Non-metal',
    bondingBehavior: 'amphoteric-h',
    primaryIonSymbol: 'H⁺ / H⁻',
    primaryIonCharge: 1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2],
    nobleTargetLabel: 'He duplet (2) or bare proton H⁺',
    reasoningNote:
      'Hydrogen is unique: it can lose 1 e⁻ to form H⁺ (in aqueous acids, as H₃O⁺), gain 1 e⁻ to form hydride H⁻ (in metal hydrides like NaH, reaching the He duplet), or share 1 electron pair covalently (H₂, H₂O, CH₄).',
  },
  {
    id: 'He',
    z: 2,
    symbol: 'He',
    name: 'Helium',
    shells: [2],
    valenceElectrons: 2,
    category: 'Noble Gas',
    bondingBehavior: 'noble',
    primaryIonSymbol: 'He',
    primaryIonCharge: 0,
    valency: 0,
    valencyLabel: '0',
    isMainGroup: true,
    nobleTargetShells: [2],
    nobleTargetLabel: 'Complete K-shell duplet (2)',
    reasoningNote:
      'The first (K) shell can hold at most 2 electrons. Because Helium already has a complete duplet, it is chemically inert with valency 0 and charge 0.',
  },
  {
    id: 'Li',
    z: 3,
    symbol: 'Li',
    name: 'Lithium',
    shells: [2, 1],
    valenceElectrons: 1,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Li⁺',
    primaryIonCharge: 1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2],
    nobleTargetLabel: 'He duplet (2)',
    reasoningNote:
      'Losing 1 outer L-shell electron is far easier than gaining 7. Lithium forms Li⁺ with a stable He duplet configuration (2).',
  },
  {
    id: 'Be',
    z: 4,
    symbol: 'Be',
    name: 'Beryllium',
    shells: [2, 2],
    valenceElectrons: 2,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Be²⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2',
    isMainGroup: true,
    nobleTargetShells: [2],
    nobleTargetLabel: 'He duplet (2)',
    reasoningNote:
      'Beryllium has 2 valence electrons (valency 2). Removing both reaches the He duplet (Be²⁺ in ionic limit), though its very small size gives its real compounds (e.g., BeCl₂) strong covalent character.',
  },
  {
    id: 'B',
    z: 5,
    symbol: 'B',
    name: 'Boron',
    shells: [2, 3],
    valenceElectrons: 3,
    category: 'Metalloid',
    bondingBehavior: 'covalent',
    primaryIonSymbol: 'Covalent (no B³⁺)',
    primaryIonCharge: 0,
    valency: 3,
    valencyLabel: '3',
    isMainGroup: true,
    nobleTargetLabel: 'Covalent sharing (e.g., BF₃)',
    reasoningNote:
      'Because Boron is very small, the sum of its first three ionisation enthalpies is extremely high. It shares 3 electrons covalently (BF₃, BCl₃) rather than forming a free B³⁺ ion.',
  },
  {
    id: 'C',
    z: 6,
    symbol: 'C',
    name: 'Carbon',
    shells: [2, 4],
    valenceElectrons: 4,
    category: 'Non-metal',
    bondingBehavior: 'covalent',
    primaryIonSymbol: 'Covalent (no C⁴±)',
    primaryIonCharge: 0,
    valency: 4,
    valencyLabel: '4',
    isMainGroup: true,
    nobleTargetLabel: 'Covalent sharing of 4 e⁻ (CH₄, CO₂)',
    reasoningNote:
      'Carbon (2, 4) does NOT readily form C⁴⁺ or C⁴⁻: gaining 4 e⁻ makes 10 e⁻ hard for 6 protons to hold, while losing 4 e⁻ demands enormous ionisation energy. Therefore Carbon achieves an octet by sharing 4 electrons covalently.',
  },
  {
    id: 'N',
    z: 7,
    symbol: 'N',
    name: 'Nitrogen',
    shells: [2, 5],
    valenceElectrons: 5,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'N³⁻',
    primaryIonCharge: -3,
    valency: 3,
    valencyLabel: '3',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'With 5 valence electrons, Nitrogen needs 8 − 5 = 3 electrons to complete its octet. It forms nitride N³⁻ with active metals (Mg₃N₂) and shares 3 electron pairs covalently in NH₃ and N₂.',
  },
  {
    id: 'O',
    z: 8,
    symbol: 'O',
    name: 'Oxygen',
    shells: [2, 6],
    valenceElectrons: 6,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'O²⁻',
    primaryIonCharge: -2,
    valency: 2,
    valencyLabel: '2',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'With 6 valence electrons, Oxygen gains 8 − 6 = 2 electrons to form oxide O²⁻ (2, 8) in ionic compounds like MgO and Na₂O, or shares 2 pairs covalently (H₂O, O₂).',
  },
  {
    id: 'F',
    z: 9,
    symbol: 'F',
    name: 'Fluorine',
    shells: [2, 7],
    valenceElectrons: 7,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'F⁻',
    primaryIonCharge: -1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'Fluorine is the most electronegative element. It readily gains 8 − 7 = 1 electron to form fluoride F⁻ with a stable Ne octet (2, 8).',
  },
  {
    id: 'Ne',
    z: 10,
    symbol: 'Ne',
    name: 'Neon',
    shells: [2, 8],
    valenceElectrons: 8,
    category: 'Noble Gas',
    bondingBehavior: 'noble',
    primaryIonSymbol: 'Ne',
    primaryIonCharge: 0,
    valency: 0,
    valencyLabel: '0',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Complete octet (2, 8)',
    reasoningNote:
      'Neon has a completely filled outer L-shell octet (2, 8). It has virtually zero tendency to lose, gain, or share electrons — valency 0, charge 0.',
  },
  {
    id: 'Na',
    z: 11,
    symbol: 'Na',
    name: 'Sodium',
    shells: [2, 8, 1],
    valenceElectrons: 1,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Na⁺',
    primaryIonCharge: 1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'Sodium loses its lone 3s (M-shell) electron effortlessly. Removing it clears the M-shell completely, leaving Na⁺ with the stable 2, 8 Neon configuration.',
  },
  {
    id: 'Mg',
    z: 12,
    symbol: 'Mg',
    name: 'Magnesium',
    shells: [2, 8, 2],
    valenceElectrons: 2,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Mg²⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'Magnesium loses both M-shell valence electrons to form Mg²⁺ (2, 8), emptying the third shell to match the stable Neon octet.',
  },
  {
    id: 'Al',
    z: 13,
    symbol: 'Al',
    name: 'Aluminium',
    shells: [2, 8, 3],
    valenceElectrons: 3,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Al³⁺',
    primaryIonCharge: 3,
    valency: 3,
    valencyLabel: '3',
    isMainGroup: true,
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'Aluminium loses 3 M-shell electrons to form Al³⁺ (2, 8) in ionic compounds like Al₂O₃ and AlF₃. (Note: anhydrous AlCl₃ is largely covalent due to high polarising power of Al³⁺.)',
  },
  {
    id: 'Si',
    z: 14,
    symbol: 'Si',
    name: 'Silicon',
    shells: [2, 8, 4],
    valenceElectrons: 4,
    category: 'Metalloid',
    bondingBehavior: 'covalent',
    primaryIonSymbol: 'Covalent (no Si⁴±)',
    primaryIonCharge: 0,
    valency: 4,
    valencyLabel: '4',
    isMainGroup: true,
    nobleTargetLabel: 'Covalent sharing of 4 e⁻ (SiO₂, SiCl₄)',
    reasoningNote:
      'Like Carbon, Silicon (2, 8, 4) has 4 valence electrons. Neither losing 4 e⁻ nor gaining 4 e⁻ is energetically favourable, so it achieves an octet by sharing 4 electrons covalently.',
  },
  {
    id: 'P',
    z: 15,
    symbol: 'P',
    name: 'Phosphorus',
    shells: [2, 8, 5],
    valenceElectrons: 5,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'P³⁻',
    primaryIonCharge: -3,
    valency: 3,
    valencyLabel: '3 (or 5)',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Ar octet (2, 8, 8)',
    reasoningNote:
      'With 5 valence electrons, Phosphorus gains 8 − 5 = 3 e⁻ in phosphides (P³⁻, 2, 8, 8). Using vacant 3d orbitals, it can also show covalency 5 (e.g., PCl₅) in higher classes.',
  },
  {
    id: 'S',
    z: 16,
    symbol: 'S',
    name: 'Sulfur',
    shells: [2, 8, 6],
    valenceElectrons: 6,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'S²⁻',
    primaryIonCharge: -2,
    valency: 2,
    valencyLabel: '2 (or 4, 6)',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Ar octet (2, 8, 8)',
    reasoningNote:
      'Sulfur gains 8 − 6 = 2 electrons to form sulfide S²⁻ (2, 8, 8) in ionic salts like Na₂S. In covalent compounds (SO₂, SF₆) it exhibits expanded covalencies of 4 and 6.',
  },
  {
    id: 'Cl',
    z: 17,
    symbol: 'Cl',
    name: 'Chlorine',
    shells: [2, 8, 7],
    valenceElectrons: 7,
    category: 'Non-metal',
    bondingBehavior: 'ionic-gain',
    primaryIonSymbol: 'Cl⁻',
    primaryIonCharge: -1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Ar octet (2, 8, 8)',
    reasoningNote:
      'With 7 valence electrons, Chlorine needs just 8 − 7 = 1 electron to fill its M-shell octet, forming chloride Cl⁻ with the stable Argon configuration (2, 8, 8).',
  },
  {
    id: 'Ar',
    z: 18,
    symbol: 'Ar',
    name: 'Argon',
    shells: [2, 8, 8],
    valenceElectrons: 8,
    category: 'Noble Gas',
    bondingBehavior: 'noble',
    primaryIonSymbol: 'Ar',
    primaryIonCharge: 0,
    valency: 0,
    valencyLabel: '0',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Complete octet (2, 8, 8)',
    reasoningNote:
      'Argon has 8 electrons in its outermost M-shell (2, 8, 8). It is chemically inert with valency 0 and charge 0.',
  },
  {
    id: 'K',
    z: 19,
    symbol: 'K',
    name: 'Potassium',
    shells: [2, 8, 8, 1],
    valenceElectrons: 1,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'K⁺',
    primaryIonCharge: 1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Ar octet (2, 8, 8)',
    reasoningNote:
      'Potassium begins filling the fourth (N) shell with 1 electron after the M-shell hits 8 (Bohr–Bury octet rule). Losing that single 4s e⁻ forms K⁺ (2, 8, 8).',
  },
  {
    id: 'Ca',
    z: 20,
    symbol: 'Ca',
    name: 'Calcium',
    shells: [2, 8, 8, 2],
    valenceElectrons: 2,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Ca²⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2',
    isMainGroup: true,
    nobleTargetShells: [2, 8, 8],
    nobleTargetLabel: 'Ar octet (2, 8, 8)',
    reasoningNote:
      'Calcium loses both outer 4s (N-shell) electrons to form Ca²⁺ (2, 8, 8), emptying the fourth shell to match the Argon configuration.',
  },
];

export const VARIABLE_VALENCY_ELEMENTS: ValencyElement[] = [
  {
    id: 'Fe-var',
    z: 26,
    symbol: 'Fe',
    name: 'Iron',
    shells: [2, 8, 14, 2],
    valenceElectrons: 2,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Fe²⁺ / Fe³⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2, 3',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Ar] 3d⁶ 4s²',
    nobleTargetShells: [2, 8, 14],
    nobleTargetLabel: 'Loses 4s first → Fe²⁺ (3d⁶), then 1×3d → Fe³⁺ (half-filled 3d⁵)',
    reasoningNote:
      'Iron (3d⁶ 4s²) loses its outermost 4s² electrons FIRST to form Fe²⁺ (ferrous). Losing one more 3d electron yields Fe³⁺ (ferric), which gains extra exchange-energy stability from the half-filled 3d⁵ subshell.',
    variableIons: [
      {
        symbol: 'Fe²⁺',
        charge: 2,
        name: 'Iron(II) / Ferrous',
        subshellConfig: '[Ar] 3d⁶',
        shellsAfter: [2, 8, 14],
        note: 'Both 4s electrons removed first.',
      },
      {
        symbol: 'Fe³⁺',
        charge: 3,
        name: 'Iron(III) / Ferric',
        subshellConfig: '[Ar] 3d⁵',
        shellsAfter: [2, 8, 13],
        note: 'Half-filled 3d⁵ subshell gives extra stability.',
      },
    ],
  },
  {
    id: 'Cu-var',
    z: 29,
    symbol: 'Cu',
    name: 'Copper',
    shells: [2, 8, 18, 1],
    valenceElectrons: 1,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Cu⁺ / Cu²⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '1, 2',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Ar] 3d¹⁰ 4s¹',
    nobleTargetShells: [2, 8, 18],
    nobleTargetLabel: 'Cu⁺ (3d¹⁰) or hydrated Cu²⁺ (3d⁹)',
    reasoningNote:
      'Copper has the anomalous ground-state configuration [Ar] 3d¹⁰ 4s¹. Removing 4s¹ gives colourless Cu⁺ (cuprous, 3d¹⁰). In aqueous solution, Cu²⁺ (cupric, blue, 3d⁹) is more stable because its much higher hydration enthalpy outweighs the second ionisation enthalpy.',
    variableIons: [
      {
        symbol: 'Cu⁺',
        charge: 1,
        name: 'Copper(I) / Cuprous',
        subshellConfig: '[Ar] 3d¹⁰',
        shellsAfter: [2, 8, 18],
        note: 'Filled 3d¹⁰; disproportionates in water.',
      },
      {
        symbol: 'Cu²⁺',
        charge: 2,
        name: 'Copper(II) / Cupric',
        subshellConfig: '[Ar] 3d⁹',
        shellsAfter: [2, 8, 17],
        note: 'Dominant in water due to high hydration enthalpy.',
      },
    ],
  },
  {
    id: 'Zn-var',
    z: 30,
    symbol: 'Zn',
    name: 'Zinc',
    shells: [2, 8, 18, 2],
    valenceElectrons: 2,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Zn²⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Ar] 3d¹⁰ 4s²',
    nobleTargetShells: [2, 8, 18],
    nobleTargetLabel: 'Stable filled 3d¹⁰ pseudo-noble core',
    reasoningNote:
      'Zinc loses only its two 4s electrons to form Zn²⁺ ([Ar] 3d¹⁰). Because the 3d¹⁰ subshell is completely filled, Zn is not regarded as a typical variable-valency transition metal and shows only +2.',
    variableIons: [
      {
        symbol: 'Zn²⁺',
        charge: 2,
        name: 'Zinc(II)',
        subshellConfig: '[Ar] 3d¹⁰',
        shellsAfter: [2, 8, 18],
        note: 'Completely filled 3d¹⁰ remains intact.',
      },
    ],
  },
  {
    id: 'Ag-var',
    z: 47,
    symbol: 'Ag',
    name: 'Silver',
    shells: [2, 8, 18, 18, 1],
    valenceElectrons: 1,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Ag⁺',
    primaryIonCharge: 1,
    valency: 1,
    valencyLabel: '1',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Kr] 4d¹⁰ 5s¹',
    nobleTargetShells: [2, 8, 18, 18],
    nobleTargetLabel: 'Stable filled 4d¹⁰ core',
    reasoningNote:
      'Silver has [Kr] 4d¹⁰ 5s¹. Losing its single 5s electron leaves a completely filled 4d¹⁰ subshell in Ag⁺ (common in AgNO₃ and AgCl precipitates).',
    variableIons: [
      {
        symbol: 'Ag⁺',
        charge: 1,
        name: 'Silver(I)',
        subshellConfig: '[Kr] 4d¹⁰',
        shellsAfter: [2, 8, 18, 18],
        note: 'Primary stable state in NCERT chemistry.',
      },
    ],
  },
  {
    id: 'Pb-var',
    z: 82,
    symbol: 'Pb',
    name: 'Lead',
    shells: [2, 8, 18, 32, 18, 4],
    valenceElectrons: 4,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Pb²⁺ / Pb⁴⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2, 4',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²',
    nobleTargetShells: [2, 8, 18, 32, 18, 2],
    nobleTargetLabel: 'Inert-pair effect favours Pb²⁺ (6s² retained)',
    reasoningNote:
      'Lead is a heavy Group 14 p-block metal. Poor shielding by 4f and 5d electrons keeps the 6s² pair tightly held (inert-pair effect), so Pb²⁺ is far more stable than Pb⁴⁺ (PbO₂ acts as a strong oxidising agent).',
    variableIons: [
      {
        symbol: 'Pb²⁺',
        charge: 2,
        name: 'Lead(II) / Plumbous',
        subshellConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s²',
        shellsAfter: [2, 8, 18, 32, 18, 2],
        note: 'Most stable due to inert-pair effect.',
      },
      {
        symbol: 'Pb⁴⁺',
        charge: 4,
        name: 'Lead(IV) / Plumbic',
        subshellConfig: '[Xe] 4f¹⁴ 5d¹⁰',
        shellsAfter: [2, 8, 18, 32, 18],
        note: 'Strong oxidising state (easily reduced to Pb²⁺).',
      },
    ],
  },
  {
    id: 'Sn-var',
    z: 50,
    symbol: 'Sn',
    name: 'Tin',
    shells: [2, 8, 18, 18, 4],
    valenceElectrons: 4,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Sn²⁺ / Sn⁴⁺',
    primaryIonCharge: 2,
    valency: 2,
    valencyLabel: '2, 4',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Kr] 4d¹⁰ 5s² 5p²',
    nobleTargetShells: [2, 8, 18, 18],
    nobleTargetLabel: 'Sn⁴⁺ is more stable than Sn²⁺ (reducing agent)',
    reasoningNote:
      'Unlike Lead, the inert-pair effect is much weaker in Tin. Therefore Sn⁴⁺ is generally more stable than Sn²⁺, making Sn²⁺ salts (like SnCl₂) useful reducing agents.',
    variableIons: [
      {
        symbol: 'Sn²⁺',
        charge: 2,
        name: 'Tin(II) / Stannous',
        subshellConfig: '[Kr] 4d¹⁰ 5s²',
        shellsAfter: [2, 8, 18, 18, 2],
        note: 'Acts as a reducing agent (readily oxidised to Sn⁴⁺).',
      },
      {
        symbol: 'Sn⁴⁺',
        charge: 4,
        name: 'Tin(IV) / Stannic',
        subshellConfig: '[Kr] 4d¹⁰',
        shellsAfter: [2, 8, 18, 18],
        note: 'More stable oxidation state for tin.',
      },
    ],
  },
  {
    id: 'Al-var',
    z: 13,
    symbol: 'Al',
    name: 'Aluminium',
    shells: [2, 8, 3],
    valenceElectrons: 3,
    category: 'Metal',
    bondingBehavior: 'ionic-lose',
    primaryIonSymbol: 'Al³⁺',
    primaryIonCharge: 3,
    valency: 3,
    valencyLabel: '3',
    isMainGroup: false,
    isTransitionOrVariable: true,
    subshellConfig: '[Ne] 3s² 3p¹',
    nobleTargetShells: [2, 8],
    nobleTargetLabel: 'Ne octet (2, 8)',
    reasoningNote:
      'Aluminium is a Group 13 p-block metal that shows a fixed +3 oxidation state in ionic solids (Al₂O₃, AlF₃), losing 3s² 3p¹ to reach the stable [Ne] core.',
    variableIons: [
      {
        symbol: 'Al³⁺',
        charge: 3,
        name: 'Aluminium(III)',
        subshellConfig: '[Ne]',
        shellsAfter: [2, 8],
        note: 'Single common group oxidation state (+3).',
      },
    ],
  },
];

export const PAIRING_METALS = ['Na', 'Mg', 'Ca', 'Al'] as const;
export const PAIRING_NON_METALS = ['Cl', 'O', 'F', 'N', 'S'] as const;

export function toSubscript(num: number): string {
  const map: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };
  return String(num)
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('');
}

export function formatChargeSuperscript(charge: number): string {
  if (charge === 0) return '0';
  const supMap: Record<string, string> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
  };
  const abs = Math.abs(charge);
  const digits =
    abs === 1
      ? ''
      : String(abs)
          .split('')
          .map((ch) => supMap[ch] ?? ch)
          .join('');
  return `${digits}${charge > 0 ? '⁺' : '⁻'}`;
}

export function formatIonWithCharge(symbol: string, charge: number): string {
  if (charge === 0) return symbol;
  return `${symbol}${formatChargeSuperscript(charge)}`;
}

export interface ValencyQuizQuestion {
  id: string;
  z: number;
  configText: string;
  prompt: string;
  correctValency: string;
  valencyOptions: string[];
  correctCharge: string;
  chargeOptions: string[];
  explanation: string;
}

export const VALENCY_QUIZ_BANK: ValencyQuizQuestion[] = [
  {
    id: 'vq-na',
    z: 11,
    configText: '2, 8, 1',
    prompt: 'Element X (Z = 11) has shell configuration 2, 8, 1. Predict its valency and ion charge.',
    correctValency: '1',
    valencyOptions: ['0', '1', '2', '3'],
    correctCharge: '+1',
    chargeOptions: ['+2', '+1', '0', '−1'],
    explanation: 'Sodium has 1 outer e⁻ in the M-shell; losing it yields Na⁺ (2, 8) with valency 1.',
  },
  {
    id: 'vq-s',
    z: 16,
    configText: '2, 8, 6',
    prompt: 'Element X (Z = 16) has configuration 2, 8, 6. Predict its valency and primary ion charge.',
    correctValency: '2',
    valencyOptions: ['1', '2', '4', '6'],
    correctCharge: '−2',
    chargeOptions: ['+2', '0', '−1', '−2'],
    explanation: 'Sulfur has 6 valence e⁻, so it gains 8 − 6 = 2 e⁻ to form S²⁻ (2, 8, 8); valency = 2.',
  },
  {
    id: 'vq-c',
    z: 6,
    configText: '2, 4',
    prompt: 'Element X (Z = 6) has configuration 2, 4. Predict its valency and bonding preference.',
    correctValency: '4',
    valencyOptions: ['2', '3', '4', '0'],
    correctCharge: '0 (Covalent)',
    chargeOptions: ['+4', '−4', '0 (Covalent)', '−2'],
    explanation: 'Carbon shares 4 electrons covalently; forming C⁴⁺ or C⁴⁻ is energetically unfavourable.',
  },
  {
    id: 'vq-al',
    z: 13,
    configText: '2, 8, 3',
    prompt: 'Element X (Z = 13) has configuration 2, 8, 3. Predict its valency and ionic charge.',
    correctValency: '3',
    valencyOptions: ['1', '2', '3', '5'],
    correctCharge: '+3',
    chargeOptions: ['+3', '+1', '−3', '−5'],
    explanation: 'Aluminium loses 3 M-shell electrons to form Al³⁺ (2, 8) with valency 3.',
  },
  {
    id: 'vq-ne',
    z: 10,
    configText: '2, 8',
    prompt: 'Element X (Z = 10) has configuration 2, 8. Predict its valency and net ion charge.',
    correctValency: '0',
    valencyOptions: ['0', '1', '2', '8'],
    correctCharge: '0 (Inert)',
    chargeOptions: ['+2', '0 (Inert)', '−2', '−1'],
    explanation: 'Neon already possesses a complete L-shell octet (2, 8), so valency = 0 and charge = 0.',
  },
  {
    id: 'vq-n',
    z: 7,
    configText: '2, 5',
    prompt: 'Element X (Z = 7) has configuration 2, 5. Predict its valency and nitride ion charge.',
    correctValency: '3',
    valencyOptions: ['2', '3', '5', '1'],
    correctCharge: '−3',
    chargeOptions: ['+3', '−1', '−2', '−3'],
    explanation: 'Nitrogen gains 8 − 5 = 3 electrons to reach the Ne octet (N³⁻); valency = 3.',
  },
  {
    id: 'vq-cl',
    z: 17,
    configText: '2, 8, 7',
    prompt: 'Element X (Z = 17) has configuration 2, 8, 7. Predict its valency and ion charge.',
    correctValency: '1',
    valencyOptions: ['0', '1', '2', '7'],
    correctCharge: '−1',
    chargeOptions: ['+1', '0', '−1', '−2'],
    explanation: 'Chlorine gains 8 − 7 = 1 electron to reach the Ar octet (2, 8, 8), forming Cl⁻.',
  },
  {
    id: 'vq-ca',
    z: 20,
    configText: '2, 8, 8, 2',
    prompt: 'Element X (Z = 20) has configuration 2, 8, 8, 2. Predict its valency and ion charge.',
    correctValency: '2',
    valencyOptions: ['1', '2', '3', '4'],
    correctCharge: '+2',
    chargeOptions: ['+2', '+1', '0', '−2'],
    explanation: 'Calcium loses its 2 N-shell electrons to attain the Ar octet (2, 8, 8) as Ca²⁺.',
  },
  {
    id: 'vq-he',
    z: 2,
    configText: '2',
    prompt: 'Element X (Z = 2) has configuration 2. Predict its valency and net ion charge.',
    correctValency: '0',
    valencyOptions: ['0', '1', '2', '6'],
    correctCharge: '0 (Inert)',
    chargeOptions: ['+2', '0 (Inert)', '−2', '−1'],
    explanation: 'Helium fills the K-shell with a complete duplet (2 electrons), so valency = 0.',
  },
  {
    id: 'vq-o',
    z: 8,
    configText: '2, 6',
    prompt: 'Element X (Z = 8) has configuration 2, 6. Predict its valency and oxide ion charge.',
    correctValency: '2',
    valencyOptions: ['1', '2', '4', '6'],
    correctCharge: '−2',
    chargeOptions: ['+2', '−1', '−2', '−3'],
    explanation: 'Oxygen gains 8 − 6 = 2 electrons to form O²⁻ (2, 8); valency = 2.',
  },
  {
    id: 'vq-k',
    z: 19,
    configText: '2, 8, 8, 1',
    prompt: 'Element X (Z = 19) has configuration 2, 8, 8, 1. Predict its valency and ion charge.',
    correctValency: '1',
    valencyOptions: ['0', '1', '2', '3'],
    correctCharge: '+1',
    chargeOptions: ['+2', '+1', '0', '−1'],
    explanation: 'Potassium loses 1 N-shell electron to form K⁺ (2, 8, 8), valency = 1.',
  },
  {
    id: 'vq-si',
    z: 14,
    configText: '2, 8, 4',
    prompt: 'Element X (Z = 14) has configuration 2, 8, 4. Predict its valency and bonding preference.',
    correctValency: '4',
    valencyOptions: ['2', '3', '4', '0'],
    correctCharge: '0 (Covalent)',
    chargeOptions: ['+4', '−4', '0 (Covalent)', '+2'],
    explanation: 'Silicon shares 4 electrons covalently (SiO₂, SiCl₄) rather than forming Si⁴⁺ or Si⁴⁻.',
  },
];
