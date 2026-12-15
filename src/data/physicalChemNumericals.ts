/**
 * 23-Mark Physical Chemistry Numericals Dojo — Strict CBSE/NCERT 2026–27 Dataset
 * Chapters 1–3 (Class XII): Solutions (Q1–Q15 + HOTS Q46–Q50), Electrochemistry (Q16–Q30 + HOTS Q51–Q55), Chemical Kinetics (Q31–Q45 + HOTS Q56–Q60).
 *
 * HOW TO APPEND QUESTION #61+ LATER WITHOUT MODIFYING UI CODE:
 * 1. Append a new `PhysicalChemNumerical` object at the end of `PHYSICAL_CHEM_NUMERICALS` below
 *    with `number: 61` (and sequential `id: 'q61'`, `chapterNumber: 1 | 2 | 3`, etc.).
 * 2. If the question needs a new visual schematic, add its `diagramId` to `DojoDiagramId` and
 *    implement the SVG/table case in `src/components/DojoDiagrams.tsx`.
 * 3. Filter pill counts, mastery progress (`X / N Mastered`), and search index update automatically.
 */

export type PhysicalChemChapterNumber = 1 | 2 | 3;

export type DojoDiagramId =
  | 'q3-raoult'
  | 'q4-dimer'
  | 'q16-cell'
  | 'q20-series'
  | 'q21-cell'
  | 'q25-cell'
  | 'q26-she'
  | 'q30-column'
  | 'q31-table'
  | 'q39-catalyst'
  | 'q43-zero-order'
  | 'q44-arrhenius'
  | 'q45-boltzmann'
  | 'q51-br-she'
  | 'q54-plating'
  | 'q55-onsager'
  | 'q57-table';

export interface DojoStep {
  label: string;
  marks: string;
  content: string;
}

export interface PhysicalChemNumerical {
  id: string;
  number: number;
  chapterNumber: PhysicalChemChapterNumber;
  chapterTitle: string;
  title: string;
  badge: string;
  marks: 2 | 3;
  isHots?: boolean;
  question: string;
  diagramId?: DojoDiagramId;
  diagramPlacement?: 'question' | 'hint1';
  hint1Formula: string;
  hint2Setup: string;
  steps: DojoStep[];
  finalAnswer: string;
}

export const PHYSICAL_CHEM_NUMERICALS: PhysicalChemNumerical[] = [
  // =========================================================================
  // CHAPTER 1: SOLUTIONS (Q1 – Q15)
  // =========================================================================
  {
    id: 'q1',
    number: 1,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Concentration Interconversion',
    badge: 'CBSE PYQ · NCERT Intext 1.5',
    marks: 2,
    question:
      'Calculate (a) molality and (b) molarity of a $20\\%\\text{ (w/w)}$ aqueous $\\text{KI}$ solution with density $1.202\\text{ g mL}^{-1}$. ($M_{\\text{KI}} = 166\\text{ g mol}^{-1}$)',
    hint1Formula:
      '$m = \\dfrac{n_2}{w_1\\text{ (kg)}}$ and $M = \\dfrac{n_2}{V\\text{ (L)}}$, using $V = \\dfrac{\\text{mass of solution}}{\\text{density}}$.',
    hint2Setup:
      'Take $100\\text{ g}$ solution $\\implies w_2 = 20\\text{ g}$, $w_1 = 80\\text{ g} = 0.080\\text{ kg}$, $n_2 = \\dfrac{20}{166} = 0.1205\\text{ mol}$, $V = \\dfrac{100}{1.202} = 83.20\\text{ mL}$.',
    steps: [
      {
        label: 'Molality',
        marks: '1M',
        content: '$m = \\dfrac{0.1205}{0.080} = 1.51\\text{ mol kg}^{-1}$',
      },
      {
        label: 'Molarity',
        marks: '1M',
        content: '$V = 0.0832\\text{ L} \\implies M = \\dfrac{0.1205}{0.0832} = 1.45\\text{ mol L}^{-1}$',
      },
    ],
    finalAnswer: '$m = 1.51\\text{ mol kg}^{-1}$, $M = 1.45\\text{ mol L}^{-1}$',
  },
  {
    id: 'q2',
    number: 2,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Henry's Law & Gas Solubility",
    badge: 'CBSE PYQ · JEE Main Level',
    marks: 2,
    question:
      'How many millimoles of $\\text{N}_2$ gas dissolve in $1\\text{ L}$ of water at $293\\text{ K}$ if $p_{\\text{N}_2} = 0.987\\text{ bar}$ and $K_H = 76.48\\text{ kbar}$?',
    hint1Formula:
      "Apply Henry's law $p = K_H \\cdot x_{\\text{N}_2}$ after matching pressure units ($1\\text{ kbar} = 1000\\text{ bar}$).",
    hint2Setup:
      '$x_{\\text{N}_2} = \\dfrac{0.987}{76480} = 1.29 \\times 10^{-5}$; in $1\\text{ L}$ water, $n_{\\text{H}_2\\text{O}} = \\dfrac{1000}{18} = 55.55\\text{ mol}$, and $x_{\\text{N}_2} \\approx \\dfrac{n_{\\text{N}_2}}{55.55}$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$p = K_H \\cdot x_{\\text{N}_2}$',
      },
      {
        label: 'Mole Fraction',
        marks: '1M',
        content:
          '$x_{\\text{N}_2} = \\dfrac{0.987}{76480} = 1.29 \\times 10^{-5}$; $n_{\\text{H}_2\\text{O}} = 55.55\\text{ mol}$',
      },
      {
        label: 'Millimoles',
        marks: '½M',
        content:
          '$n_{\\text{N}_2} \\approx 1.29 \\times 10^{-5} \\times 55.55 = 7.17 \\times 10^{-4}\\text{ mol} = 0.717\\text{ mmol}$',
      },
    ],
    finalAnswer: '$0.717\\text{ mmol}$',
  },
  {
    id: 'q3',
    number: 3,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Raoult's Law — Liquid & Vapour Phase Composition",
    badge: 'CBSE · NEET PYQ',
    marks: 3,
    question:
      'Pure liquids $A$ and $B$ have vapour pressures $p_A^\\circ = 450\\text{ mm Hg}$ and $p_B^\\circ = 700\\text{ mm Hg}$ at $350\\text{ K}$. Find liquid ($x_A, x_B$) and vapour ($y_A, y_B$) compositions if $p_{\\text{total}} = 600\\text{ mm Hg}$.',
    diagramId: 'q3-raoult',
    diagramPlacement: 'hint1',
    hint1Formula:
      "Use $p_{\\text{total}} = p_A^\\circ + (p_B^\\circ - p_A^\\circ)x_B$ for liquid phase and Dalton's law $y_A = \\dfrac{p_A}{p_{\\text{total}}}$ for vapour phase.",
    hint2Setup:
      '$600 = 450 + (700 - 450)x_B \\implies 250x_B = 150$; then compute $p_A = p_A^\\circ x_A$ and $p_B = p_B^\\circ x_B$.',
    steps: [
      {
        label: 'Liquid Phase',
        marks: '1½M',
        content: '$600 = 450 + 250x_B \\implies x_B = 0.60,\\; x_A = 0.40$',
      },
      {
        label: 'Vapour Phase',
        marks: '1½M',
        content:
          '$p_A = 450(0.40) = 180\\text{ mm Hg}$, $p_B = 700(0.60) = 420\\text{ mm Hg} \\implies y_A = \\dfrac{180}{600} = 0.30,\\; y_B = 0.70$',
      },
    ],
    finalAnswer: '$x_A = 0.40, x_B = 0.60$; $y_A = 0.30, y_B = 0.70$',
  },
  {
    id: 'q4',
    number: 4,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Freezing Point Depression + van't Hoff Factor & % Association",
    badge: '#1 Most-Repeated CBSE 3M · JEE Main',
    marks: 3,
    question:
      '$2.0\\text{ g}$ of benzoic acid ($M = 122\\text{ g mol}^{-1}$) in $25\\text{ g}$ of benzene lowers the freezing point by $1.62\\text{ K}$ ($K_f = 4.9\\text{ K kg mol}^{-1}$). Find percentage association if it dimerises.',
    diagramId: 'q4-dimer',
    diagramPlacement: 'hint1',
    hint1Formula:
      'Find observed molar mass $M_{\\text{obs}} = \\dfrac{K_f \\cdot w_2 \\cdot 1000}{\\Delta T_f \\cdot w_1}$, then $i = \\dfrac{M_{\\text{normal}}}{M_{\\text{obs}}}$, and for dimerisation ($n=2$), $i = 1 - \\dfrac{\\alpha}{2}$.',
    hint2Setup:
      '$M_{\\text{obs}} = \\dfrac{4.9 \\times 2.0 \\times 1000}{1.62 \\times 25} = 241.98\\text{ g mol}^{-1}$; substitute into $i = \\dfrac{122}{M_{\\text{obs}}}$.',
    steps: [
      {
        label: 'Observed Molar Mass',
        marks: '1M',
        content:
          '$M_{\\text{obs}} = \\dfrac{4.9 \\times 2.0 \\times 1000}{1.62 \\times 25} = 241.98\\text{ g mol}^{-1}$',
      },
      {
        label: "van't Hoff Factor",
        marks: '1M',
        content: '$i = \\dfrac{122}{241.98} = 0.504$',
      },
      {
        label: '% Association',
        marks: '1M',
        content: '$i = 1 - \\dfrac{\\alpha}{2} \\implies \\alpha = 2(1 - 0.504) = 0.992 \\implies 99.2\\%$',
      },
    ],
    finalAnswer: '$99.2\\%$',
  },
  {
    id: 'q5',
    number: 5,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Osmotic Pressure with Electrolyte van't Hoff Factor",
    badge: 'CBSE · NEET PYQ',
    marks: 2,
    question:
      'Find the mass of $\\text{CaCl}_2$ ($M = 111\\text{ g mol}^{-1}, i = 2.47$) dissolved in $2.5\\text{ L}$ of water to give $\\Pi = 0.75\\text{ atm}$ at $27^\\circ\\text{C}$ ($R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$).',
    hint1Formula:
      'Use $\\Pi = i \\dfrac{w_2 R T}{M_2 V}$ with $T$ in Kelvin ($27 + 273 = 300\\text{ K}$).',
    hint2Setup:
      'Rearrange for mass: $w_2 = \\dfrac{\\Pi \\cdot M_2 \\cdot V}{i \\cdot R \\cdot T} = \\dfrac{0.75 \\times 111 \\times 2.5}{2.47 \\times 0.0821 \\times 300}$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$\\Pi = i \\dfrac{w_2 R T}{M_2 V}$, with $T = 300\\text{ K}$',
      },
      {
        label: 'Substitution & Answer',
        marks: '1½M',
        content: '$w_2 = \\dfrac{0.75 \\times 111 \\times 2.5}{2.47 \\times 0.0821 \\times 300} = 3.42\\text{ g}$',
      },
    ],
    finalAnswer: '$3.42\\text{ g}$',
  },
  {
    id: 'q6',
    number: 6,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Relative Lowering of Vapour Pressure — Molar Mass',
    badge: 'CBSE PYQ · NCERT Ex. 1.6',
    marks: 2,
    question:
      'The vapour pressure of pure benzene at a given temperature is $0.850\\text{ bar}$. Adding $0.5\\text{ g}$ of a non-volatile, non-electrolyte solid to $39.0\\text{ g}$ of benzene ($M = 78\\text{ g mol}^{-1}$) lowers the vapour pressure to $0.845\\text{ bar}$. Find the molar mass of the solid.',
    hint1Formula:
      'For dilute solutions, $\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = \\dfrac{w_2 \\cdot M_1}{M_2 \\cdot w_1}$.',
    hint2Setup:
      '$\\Delta p = 0.850 - 0.845 = 0.005\\text{ bar}$, and $\\dfrac{w_2 M_1}{w_1} = \\dfrac{0.5 \\times 78}{39.0} = 1$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = \\dfrac{w_2 \\cdot M_1}{M_2 \\cdot w_1}$',
      },
      {
        label: 'Substitution & Answer',
        marks: '1½M',
        content:
          '$\\dfrac{0.850 - 0.845}{0.850} = \\dfrac{0.5 \\times 78}{M_2 \\times 39.0} \\implies \\dfrac{0.005}{0.850} = \\dfrac{1}{M_2} \\implies M_2 = 170\\text{ g mol}^{-1}$',
      },
    ],
    finalAnswer: '$170\\text{ g mol}^{-1}$',
  },
  {
    id: 'q7',
    number: 7,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Boiling Point Elevation ($\\Delta T_b$) — Molar Mass',
    badge: 'CBSE PYQ · NCERT Ex. 1.8',
    marks: 2,
    question:
      'Pure benzene boils at $353.23\\text{ K}$. When $1.80\\text{ g}$ of a non-volatile solute is dissolved in $90\\text{ g}$ of benzene, the boiling point rises to $354.11\\text{ K}$. Calculate the molar mass of the solute ($K_b = 2.53\\text{ K kg mol}^{-1}$).',
    hint1Formula:
      '$\\Delta T_b = T_b - T_b^\\circ$ and $M_2 = \\dfrac{K_b \\cdot w_2 \\cdot 1000}{\\Delta T_b \\cdot w_1}$.',
    hint2Setup:
      '$\\Delta T_b = 354.11 - 353.23 = 0.88\\text{ K}$; plug $w_2 = 1.80\\text{ g}$ and $w_1 = 90\\text{ g}$.',
    steps: [
      {
        label: 'Elevation in Boiling Point',
        marks: '½M',
        content: '$\\Delta T_b = 354.11 - 353.23 = 0.88\\text{ K}$',
      },
      {
        label: 'Formula & Answer',
        marks: '1½M',
        content: '$M_2 = \\dfrac{2.53 \\times 1.80 \\times 1000}{0.88 \\times 90} = 57.5\\text{ g mol}^{-1}$',
      },
    ],
    finalAnswer: '$57.5\\text{ g mol}^{-1}$',
  },
  {
    id: 'q8',
    number: 8,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Freezing Point Depression with Electrolyte Dissociation ($\\alpha$)',
    badge: 'CBSE · NEET PYQ',
    marks: 3,
    question:
      'Calculate the freezing point of a solution containing $0.5\\text{ g}$ of $\\text{KCl}$ ($M = 74.5\\text{ g mol}^{-1}$) in $100\\text{ g}$ of water, assuming $\\text{KCl}$ is $92\\%$ ionised ($K_f = 1.86\\text{ K kg mol}^{-1}$).',
    hint1Formula:
      'Compute $i = 1 + (n - 1)\\alpha$ for $\\text{KCl}$ ($n=2$), then $\\Delta T_f = i K_f m$ and $T_f = 273.15 - \\Delta T_f$.',
    hint2Setup:
      '$i = 1 + 0.92 = 1.92$; $m = \\dfrac{0.5 \\times 1000}{74.5 \\times 100} = 0.0671\\text{ mol kg}^{-1}$.',
    steps: [
      {
        label: "van't Hoff Factor",
        marks: '1M',
        content:
          'For $\\text{KCl} \\to \\text{K}^+ + \\text{Cl}^-$ ($n=2$), $i = 1 + (2 - 1)(0.92) = 1.92$',
      },
      {
        label: 'Freezing Point Depression',
        marks: '1M',
        content:
          '$\\Delta T_f = 1.92 \\times 1.86 \\times \\dfrac{0.5 \\times 1000}{74.5 \\times 100} = 0.24\\text{ K}$',
      },
      {
        label: 'Freezing Point',
        marks: '1M',
        content: '$T_f = 273.15 - 0.24 = 272.91\\text{ K}$ (or $-0.24^\\circ\\text{C}$)',
      },
    ],
    finalAnswer: '$272.91\\text{ K}$ (or $-0.24^\\circ\\text{C}$)',
  },
  {
    id: 'q9',
    number: 9,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Isotonic Solutions — Unknown Molar Mass',
    badge: 'CBSE · NEET PYQ',
    marks: 2,
    question:
      'A $5\\%\\text{ (w/v)}$ aqueous solution of cane sugar ($M = 342\\text{ g mol}^{-1}$) is isotonic with a $0.877\\%\\text{ (w/v)}$ solution of an unknown non-electrolyte $X$ at the same temperature. Find the molar mass of $X$.',
    hint1Formula:
      'Isotonic non-electrolyte solutions at the same $T$ have equal osmotic pressures and equal molarities: $C_1 = C_2$.',
    hint2Setup:
      'In $100\\text{ mL}$ ($0.1\\text{ L}$), $\\dfrac{5}{342 \\times 0.1} = \\dfrac{0.877}{M_X \\times 0.1}$.',
    steps: [
      {
        label: 'Isotonic Condition',
        marks: '½M',
        content: '$\\Pi_1 = \\Pi_2 \\implies C_1 = C_2$',
      },
      {
        label: 'Calculation',
        marks: '1½M',
        content: '$\\dfrac{5}{342} = \\dfrac{0.877}{M_X} \\implies M_X = \\dfrac{0.877 \\times 342}{5} = 60\\text{ g mol}^{-1}$',
      },
    ],
    finalAnswer: '$60\\text{ g mol}^{-1}$',
  },
  {
    id: 'q10',
    number: 10,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Simultaneous Freezing Point Equations — Atomic Masses',
    badge: 'NCERT Ex. 1.21 · JEE Main PYQ',
    marks: 3,
    question:
      'Two elements $A$ and $B$ form $AB_2$ and $AB_4$. Dissolved in $20\\text{ g}$ of benzene, $1.0\\text{ g}$ of $AB_2$ lowers the freezing point by $2.3\\text{ K}$, while $1.0\\text{ g}$ of $AB_4$ lowers it by $1.3\\text{ K}$ ($K_f = 5.1\\text{ K kg mol}^{-1}$). Find the atomic masses of $A$ and $B$.',
    hint1Formula:
      'Find $M(AB_2)$ and $M(AB_4)$ separately via $M_2 = \\dfrac{K_f \\cdot w_2 \\cdot 1000}{\\Delta T_f \\cdot w_1}$, then solve $a + 2b = M(AB_2)$ and $a + 4b = M(AB_4)$.',
    hint2Setup:
      '$M(AB_2) = \\dfrac{5.1 \\times 1000}{2.3 \\times 20} = 110.87$ and $M(AB_4) = \\dfrac{5.1 \\times 1000}{1.3 \\times 20} = 196.15$; subtract to get $2b$.',
    steps: [
      {
        label: 'Molar Masses',
        marks: '1½M',
        content: '$M(AB_2) = 110.87\\text{ g mol}^{-1}$; $M(AB_4) = 196.15\\text{ g mol}^{-1}$',
      },
      {
        label: 'Simultaneous Solution',
        marks: '1½M',
        content:
          '$a + 2b = 110.87$ and $a + 4b = 196.15 \\implies 2b = 85.28 \\implies B = 42.64\\text{ u},\\; A = 25.59\\text{ u}$',
      },
    ],
    finalAnswer: '$A = 25.59\\text{ u},\\; B = 42.64\\text{ u}$',
  },
  {
    id: 'q11',
    number: 11,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Molarity & Density to Molality Interconversion',
    badge: 'JEE Main 2023 · NCERT Ex. 1.28',
    marks: 2,
    question:
      'The density of a $3\\text{ M}$ aqueous solution of $\\text{NaCl}$ is $1.25\\text{ g mL}^{-1}$. Calculate the molality of the solution ($M_{\\text{NaCl}} = 58.5\\text{ g mol}^{-1}$).',
    hint1Formula:
      'Take $1\\text{ L}$ ($1000\\text{ mL}$) of solution, find total solution mass via $m = V \\cdot d$, subtract solute mass to get solvent mass $w_1$, then $m = \\dfrac{n_2}{w_1\\text{ (kg)}}$.',
    hint2Setup:
      'Mass of solution $= 1000 \\times 1.25 = 1250\\text{ g}$; mass of $\\text{NaCl} = 3 \\times 58.5 = 175.5\\text{ g}$; $w_1 = 1250 - 175.5 = 1074.5\\text{ g}$.',
    steps: [
      {
        label: 'Mass of Solution & Solute',
        marks: '1M',
        content: 'In $1\\text{ L}$, solution mass $= 1250\\text{ g}$; solute mass $= 3 \\times 58.5 = 175.5\\text{ g}$',
      },
      {
        label: 'Solvent Mass & Molality',
        marks: '1M',
        content:
          '$w_1 = 1250 - 175.5 = 1074.5\\text{ g} = 1.0745\\text{ kg} \\implies m = \\dfrac{3}{1.0745} = 2.79\\text{ mol kg}^{-1}$',
      },
    ],
    finalAnswer: '$2.79\\text{ mol kg}^{-1}$',
  },
  {
    id: 'q12',
    number: 12,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Exact Raoult's Law — Vapour Pressure Lowering of Urea Solution",
    badge: 'NEET 2019 · JEE Main 2022',
    marks: 3,
    question:
      'The vapour pressure of pure water at $298\\text{ K}$ is $23.8\\text{ mm Hg}$. $50\\text{ g}$ of urea ($\\text{NH}_2\\text{CONH}_2$, $M = 60\\text{ g mol}^{-1}$) is dissolved in $850\\text{ g}$ of water. Calculate (a) the relative lowering of vapour pressure and (b) the vapour pressure of water for this solution.',
    hint1Formula:
      '$\\text{RLVP} = \\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2 = \\dfrac{n_2}{n_1 + n_2}$, then solve for $p_1 = p_1^\\circ(1 - x_2)$.',
    hint2Setup:
      '$n_2 = \\dfrac{50}{60} = 0.833\\text{ mol}$ and $n_1 = \\dfrac{850}{18} = 47.22\\text{ mol}$.',
    steps: [
      {
        label: 'Moles & RLVP',
        marks: '1½M',
        content:
          '$n_2 = 0.833\\text{ mol}$, $n_1 = 47.22\\text{ mol} \\implies x_2 = \\dfrac{0.833}{47.22 + 0.833} = 0.0173$',
      },
      {
        label: 'Vapour Pressure',
        marks: '1½M',
        content:
          '$\\dfrac{23.8 - p_1}{23.8} = 0.0173 \\implies p_1 = 23.8(1 - 0.0173) = 23.39\\text{ mm Hg}$',
      },
    ],
    finalAnswer: '(a) $0.0173$; (b) $23.39\\text{ mm Hg}$',
  },
  {
    id: 'q13',
    number: 13,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Freezing Point Depression — Mass of Solute Required',
    badge: 'NCERT Intext 1.11 · CBSE & NEET PYQ',
    marks: 2,
    question:
      'Calculate the mass of ascorbic acid (Vitamin C, $\\text{C}_6\\text{H}_8\\text{O}_6$, $M = 176\\text{ g mol}^{-1}$) to be dissolved in $75\\text{ g}$ of acetic acid to lower its melting point by $1.5^\\circ\\text{C}$ ($K_f = 3.9\\text{ K kg mol}^{-1}$).',
    hint1Formula:
      'Use $\\Delta T_f = \\dfrac{K_f \\cdot w_2 \\cdot 1000}{M_2 \\cdot w_1}$ and solve directly for $w_2$.',
    hint2Setup:
      '$\\Delta T_f = 1.5\\text{ K}$, $M_2 = 176\\text{ g mol}^{-1}$, $w_1 = 75\\text{ g}$, $K_f = 3.9\\text{ K kg mol}^{-1}$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$w_2 = \\dfrac{\\Delta T_f \\cdot M_2 \\cdot w_1}{K_f \\cdot 1000}$',
      },
      {
        label: 'Substitution & Answer',
        marks: '1½M',
        content: '$w_2 = \\dfrac{1.5 \\times 176 \\times 75}{3.9 \\times 1000} = \\dfrac{19800}{3900} = 5.08\\text{ g}$',
      },
    ],
    finalAnswer: '$5.08\\text{ g}$',
  },
  {
    id: 'q14',
    number: 14,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Boiling Point Elevation with Polyvalent Electrolyte Dissociation',
    badge: 'JEE Main 2021 · NEET PYQ',
    marks: 3,
    question:
      '$1.0\\text{ g}$ of $\\text{MgCl}_2$ ($M = 95\\text{ g mol}^{-1}$) is dissolved in $50\\text{ g}$ of water. If $\\text{MgCl}_2$ is $80\\%$ dissociated, calculate the boiling point of the solution ($K_b = 0.52\\text{ K kg mol}^{-1}$, $T_b^\\circ = 373.15\\text{ K}$).',
    hint1Formula:
      'For $\\text{MgCl}_2 \\to \\text{Mg}^{2+} + 2\\text{Cl}^-$ ($n = 3$), find $i = 1 + (n - 1)\\alpha$, then $\\Delta T_b = i K_b m$ and $T_b = T_b^\\circ + \\Delta T_b$.',
    hint2Setup:
      '$i = 1 + 2(0.80) = 2.60$; $m = \\dfrac{1.0 \\times 1000}{95 \\times 50} = 0.2105\\text{ mol kg}^{-1}$.',
    steps: [
      {
        label: "van't Hoff Factor",
        marks: '1M',
        content: '$n = 3 \\implies i = 1 + (3 - 1)(0.80) = 2.60$',
      },
      {
        label: 'Elevation in Boiling Point',
        marks: '1M',
        content: '$\\Delta T_b = 2.60 \\times 0.52 \\times \\dfrac{1.0 \\times 1000}{95 \\times 50} = 0.285\\text{ K}$',
      },
      {
        label: 'Boiling Point',
        marks: '1M',
        content: '$T_b = 373.15 + 0.285 = 373.44\\text{ K}$',
      },
    ],
    finalAnswer: '$373.44\\text{ K}$',
  },
  {
    id: 'q15',
    number: 15,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Osmotic Pressure — Molar Mass of a Protein Macromolecule',
    badge: 'NEET 2019 · JEE Main 2021',
    marks: 2,
    question:
      '$200\\text{ cm}^3$ of an aqueous solution of a protein contains $1.26\\text{ g}$ of the protein. The osmotic pressure at $300\\text{ K}$ is $2.57 \\times 10^{-3}\\text{ bar}$. Calculate the molar mass of the protein ($R = 0.083\\text{ L bar K}^{-1}\\text{ mol}^{-1}$).',
    hint1Formula:
      'Use $M_2 = \\dfrac{w_2 R T}{\\Pi V}$ after converting $V$ from $\\text{cm}^3$ to litres ($1\\text{ L} = 1000\\text{ cm}^3$).',
    hint2Setup:
      '$V = 0.200\\text{ L}$, $w_2 = 1.26\\text{ g}$, $T = 300\\text{ K}$, $\\Pi = 2.57 \\times 10^{-3}\\text{ bar}$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$M_2 = \\dfrac{w_2 R T}{\\Pi V}$ with $V = 0.200\\text{ L}$',
      },
      {
        label: 'Substitution & Answer',
        marks: '1½M',
        content:
          '$M_2 = \\dfrac{1.26 \\times 0.083 \\times 300}{2.57 \\times 10^{-3} \\times 0.200} = 61,039\\text{ g mol}^{-1}$ ($6.10 \\times 10^4\\text{ g mol}^{-1}$)',
      },
    ],
    finalAnswer: '$61,039\\text{ g mol}^{-1}$ ($6.10 \\times 10^4\\text{ g mol}^{-1}$)',
  },

  // =========================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (Q16 – Q30)
  // =========================================================================
  {
    id: 'q16',
    number: 16,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Nernst Equation for Cell EMF',
    badge: '#1 Most-Repeated CBSE 3M · NEET PYQ',
    marks: 3,
    question:
      'Calculate $E_{\\text{cell}}$ at $298\\text{ K}$ for $\\text{Mg}(s) \\mid \\text{Mg}^{2+}(0.001\\text{ M}) \\parallel \\text{Cu}^{2+}(0.0001\\text{ M}) \\mid \\text{Cu}(s)$, given $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.36\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$.',
    diagramId: 'q16-cell',
    diagramPlacement: 'question',
    hint1Formula:
      '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$, then $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]}$.',
    hint2Setup:
      '$E^\\circ_{\\text{cell}} = 0.34 - (-2.36) = 2.70\\text{ V}$, $n = 2$, and $\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} = \\dfrac{10^{-3}}{10^{-4}} = 10$.',
    steps: [
      {
        label: 'Standard Cell EMF',
        marks: '1M',
        content: '$E^\\circ_{\\text{cell}} = 0.34 - (-2.36) = 2.70\\text{ V}$ ($n = 2$)',
      },
      {
        label: 'Nernst Equation',
        marks: '1M',
        content: '$E_{\\text{cell}} = 2.70 - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]}$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content: '$E_{\\text{cell}} = 2.70 - 0.0295\\log(10) = 2.70 - 0.0295 = 2.67\\text{ V}$',
      },
    ],
    finalAnswer: '$2.67\\text{ V}$',
  },
  {
    id: 'q17',
    number: 17,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Standard Gibbs Energy ($\\Delta_r G^\\circ$) & Equilibrium Constant ($K_c$)',
    badge: 'CBSE · JEE Main PYQ',
    marks: 2,
    question:
      'For $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ at $298\\text{ K}$. Calculate $\\Delta_r G^\\circ$ and $\\log K_c$ ($F = 96500\\text{ C mol}^{-1}$).',
    hint1Formula:
      'Use $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}}$ and $\\log K_c = \\dfrac{n E^\\circ_{\\text{cell}}}{0.059}$ at $298\\text{ K}$.',
    hint2Setup:
      'Here $n = 2$; convert $\\Delta_r G^\\circ$ from $\\text{J mol}^{-1}$ to $\\text{kJ mol}^{-1}$ by dividing by $1000$.',
    steps: [
      {
        label: 'Standard Gibbs Energy',
        marks: '1M',
        content:
          '$\\Delta_r G^\\circ = -2 \\times 96500 \\times 1.10 = -212,300\\text{ J mol}^{-1} = -212.3\\text{ kJ mol}^{-1}$',
      },
      {
        label: 'Equilibrium Constant',
        marks: '1M',
        content: '$\\log K_c = \\dfrac{2 \\times 1.10}{0.059} = 37.29$ ($K_c \\approx 1.95 \\times 10^{37}$)',
      },
    ],
    finalAnswer: '$\\Delta_r G^\\circ = -212.3\\text{ kJ mol}^{-1}$, $\\log K_c = 37.29$',
  },
  {
    id: 'q18',
    number: 18,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Cell Constant ($G^*$), Conductivity ($\\kappa$) & Molar Conductivity ($\\Lambda_m$)',
    badge: 'CBSE PYQ',
    marks: 3,
    question:
      'A cell with $0.1\\text{ M KCl}$ ($\\kappa = 1.29\\text{ S m}^{-1}$) has $R = 100\\ \\Omega$. The same cell with $0.02\\text{ M KCl}$ has $R = 520\\ \\Omega$. Calculate $\\kappa$ and $\\Lambda_m$ of $0.02\\text{ M KCl}$.',
    hint1Formula:
      'First find $G^* = R \\cdot \\kappa$ (same for both solutions), convert to $\\text{cm}^{-1}$, then $\\kappa = \\dfrac{G^*}{R}$ and $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{M}$.',
    hint2Setup:
      '$G^* = 100 \\times 1.29 = 129\\text{ m}^{-1} = 1.29\\text{ cm}^{-1}$; divide by $520\\ \\Omega$ for $\\kappa$ in $\\text{S cm}^{-1}$.',
    steps: [
      {
        label: 'Cell Constant',
        marks: '1M',
        content: '$G^* = 100 \\times 1.29 = 129\\text{ m}^{-1} = 1.29\\text{ cm}^{-1}$',
      },
      {
        label: 'Conductivity',
        marks: '1M',
        content: '$\\kappa = \\dfrac{1.29}{520} = 2.48 \\times 10^{-3}\\text{ S cm}^{-1}$',
      },
      {
        label: 'Molar Conductivity',
        marks: '1M',
        content: '$\\Lambda_m = \\dfrac{2.48 \\times 10^{-3} \\times 1000}{0.02} = 124\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
    ],
    finalAnswer: '$\\kappa = 2.48 \\times 10^{-3}\\text{ S cm}^{-1}$, $\\Lambda_m = 124\\text{ S cm}^2\\text{ mol}^{-1}$',
  },
  {
    id: 'q19',
    number: 19,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Kohlrausch's Law — $\\alpha$ & Dissociation Constant $K_a$",
    badge: 'CBSE · JEE Main PYQ',
    marks: 3,
    question:
      'Conductivity of $0.001028\\text{ M CH}_3\\text{COOH}$ is $4.95 \\times 10^{-5}\\text{ S cm}^{-1}$. Find $K_a$ if $\\Lambda_m^\\circ = 390.5\\text{ S cm}^2\\text{ mol}^{-1}$.',
    hint1Formula:
      'Chain three formulas: $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}$, $\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}$, and $K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}$.',
    hint2Setup:
      '$\\Lambda_m = \\dfrac{4.95 \\times 10^{-5} \\times 1000}{0.001028} = 48.15\\text{ S cm}^2\\text{ mol}^{-1}$, giving $\\alpha = \\dfrac{48.15}{390.5} = 0.1233$.',
    steps: [
      {
        label: 'Molar Conductivity & α',
        marks: '1½M',
        content: '$\\Lambda_m = 48.15\\text{ S cm}^2\\text{ mol}^{-1} \\implies \\alpha = \\dfrac{48.15}{390.5} = 0.1233$',
      },
      {
        label: 'Dissociation Constant',
        marks: '1½M',
        content: '$K_a = \\dfrac{0.001028 \\times (0.1233)^2}{1 - 0.1233} = 1.78 \\times 10^{-5}\\text{ mol L}^{-1}$',
      },
    ],
    finalAnswer: '$K_a = 1.78 \\times 10^{-5}\\text{ mol L}^{-1}$',
  },
  {
    id: 'q20',
    number: 20,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Faraday's Laws — Electrolytic Cells in Series",
    badge: 'CBSE · NEET PYQ',
    marks: 3,
    question:
      'A current of $1.5\\text{ A}$ passes through $\\text{AgNO}_3$ and $\\text{CuSO}_4$ cells in series until $1.45\\text{ g}$ of $\\text{Ag}$ deposits ($M_{\\text{Ag}} = 108$, $M_{\\text{Cu}} = 63.5$). Find (i) time $t$ and (ii) mass of $\\text{Cu}$ deposited.',
    diagramId: 'q20-series',
    diagramPlacement: 'question',
    hint1Formula:
      'Cells in series receive the exact same charge $Q = I \\cdot t$; use $m = \\dfrac{M \\cdot Q}{n \\cdot F}$ with $n_{\\text{Ag}} = 1$ and $n_{\\text{Cu}} = 2$.',
    hint2Setup:
      '$Q = \\dfrac{1.45}{108} \\times 96500 = 1295.6\\text{ C}$; then $t = \\dfrac{Q}{1.5}$ and $m_{\\text{Cu}} = \\dfrac{63.5 \\times Q}{2 \\times 96500}$.',
    steps: [
      {
        label: 'Charge & Time',
        marks: '1½M',
        content:
          '$Q = \\dfrac{1.45}{108} \\times 96500 = 1295.6\\text{ C} \\implies t = \\dfrac{1295.6}{1.5} = 863.7\\text{ s}$ ($14.4\\text{ min}$)',
      },
      {
        label: 'Mass of Cu',
        marks: '1½M',
        content: '$m_{\\text{Cu}} = \\dfrac{63.5 \\times 1295.6}{2 \\times 96500} = 0.426\\text{ g}$',
      },
    ],
    finalAnswer: '$t = 863.7\\text{ s}$ ($14.4\\text{ min}$), $m_{\\text{Cu}} = 0.426\\text{ g}$',
  },
  {
    id: 'q21',
    number: 21,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Nernst Equation with Unequal Stoichiometry ($[\\text{Ag}^+]^2$ Trap)',
    badge: 'CBSE 3M · NCERT Ex. 2.1',
    marks: 3,
    question:
      'Calculate $E_{\\text{cell}}$ at $298\\text{ K}$ for $\\text{Mg}(s) + 2\\text{Ag}^+(0.0001\\text{ M}) \\to \\text{Mg}^{2+}(0.130\\text{ M}) + 2\\text{Ag}(s)$, given $E^\\circ_{\\text{cell}} = 3.17\\text{ V}$ ($\\log 1.3 = 0.1139$).',
    diagramId: 'q21-cell',
    diagramPlacement: 'question',
    hint1Formula:
      'Watch the stoichiometric power: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Ag}^+]^2}$.',
    hint2Setup:
      '$Q = \\dfrac{0.130}{(10^{-4})^2} = 1.3 \\times 10^7 \\implies \\log Q = 7 + 0.1139 = 7.1139$.',
    steps: [
      {
        label: 'Nernst Setup',
        marks: '1M',
        content: '$n = 2$; $E_{\\text{cell}} = 3.17 - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Ag}^+]^2}$',
      },
      {
        label: 'Reaction Quotient',
        marks: '1M',
        content: '$Q = \\dfrac{0.130}{(10^{-4})^2} = 1.3 \\times 10^7 \\implies \\log Q = 7.1139$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content: '$E_{\\text{cell}} = 3.17 - 0.0295(7.1139) = 3.17 - 0.21 = 2.96\\text{ V}$',
      },
    ],
    finalAnswer: '$2.96\\text{ V}$',
  },
  {
    id: 'q22',
    number: 22,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Hydrogen Electrode Potential from pH',
    badge: 'NCERT Intext 2.4 · CBSE & NEET PYQ',
    marks: 2,
    question:
      'Calculate the potential of a hydrogen electrode in contact with a solution of $\\text{pH} = 10$ at $298\\text{ K}$ ($p_{\\text{H}_2} = 1\\text{ bar}$).',
    hint1Formula:
      'For $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$, $E^\\circ = 0$ and $E = -\\dfrac{0.059}{1}\\log\\dfrac{1}{[\\text{H}^+]} = -0.059 \\times \\text{pH}$.',
    hint2Setup:
      'Substitute $\\text{pH} = 10$ (i.e., $[\\text{H}^+] = 10^{-10}\\text{ M}$) directly into $E = -0.059 \\times \\text{pH}$.',
    steps: [
      {
        label: 'Half-Reaction & Formula',
        marks: '1M',
        content:
          '$\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$; $E = 0 - 0.059\\log\\dfrac{1}{[\\text{H}^+]} = -0.059 \\times \\text{pH}$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content: '$E_{\\text{H}^+/\\text{H}_2} = -0.059 \\times 10 = -0.59\\text{ V}$',
      },
    ],
    finalAnswer: '$-0.59\\text{ V}$',
  },
  {
    id: 'q23',
    number: 23,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Kohlrausch's Law of Independent Migration — $\\Lambda_m^\\circ$ of Weak Acid",
    badge: 'CBSE · NCERT Ex. 2.7',
    marks: 2,
    question:
      'Calculate $\\Lambda_m^\\circ$ for $\\text{CH}_3\\text{COOH}$ given $\\Lambda_m^\\circ(\\text{HCl}) = 425.9$, $\\Lambda_m^\\circ(\\text{NaCl}) = 126.4$, and $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 91.0\\text{ S cm}^2\\text{ mol}^{-1}$.',
    hint1Formula:
      'Combine the strong electrolytes so $\\text{Na}^+$ and $\\text{Cl}^-$ cancel out, leaving $\\lambda^\\circ(\\text{CH}_3\\text{COO}^-) + \\lambda^\\circ(\\text{H}^+)$.',
    hint2Setup:
      '$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$.',
    steps: [
      {
        label: 'Law Application',
        marks: '1M',
        content:
          '$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content: '$\\Lambda_m^\\circ = 91.0 + 425.9 - 126.4 = 390.5\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
    ],
    finalAnswer: '$390.5\\text{ S cm}^2\\text{ mol}^{-1}$',
  },
  {
    id: 'q24',
    number: 24,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Faraday's Law — Charge for Oxyanion Reduction",
    badge: 'NCERT Ex. 2.13 · CBSE PYQ',
    marks: 2,
    question:
      'Calculate the charge in Faradays and Coulombs needed to reduce $1\\text{ mol}$ of (a) $\\text{Cr}_2\\text{O}_7^{2-}$ to $\\text{Cr}^{3+}$ and (b) $\\text{MnO}_4^-$ to $\\text{Mn}^{2+}$ in acidic medium ($F = 96500\\text{ C mol}^{-1}$).',
    hint1Formula:
      'Count total electrons transferred per mole of oxyanion from the balanced reduction half-reaction ($n$ electrons $\\implies n\\text{ F} = n \\times 96500\\text{ C}$).',
    hint2Setup:
      'In $\\text{Cr}_2\\text{O}_7^{2-}$, two $\\text{Cr}(+6) \\to 2\\text{Cr}(+3)$ needs $6e^-$; in $\\text{MnO}_4^-$, $\\text{Mn}(+7) \\to \\text{Mn}(+2)$ needs $5e^-$.',
    steps: [
      {
        label: 'Part (a)',
        marks: '1M',
        content:
          '$\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O} \\implies Q = 6\\text{ F} = 5.79 \\times 10^5\\text{ C}$',
      },
      {
        label: 'Part (b)',
        marks: '1M',
        content:
          '$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O} \\implies Q = 5\\text{ F} = 4.825 \\times 10^5\\text{ C}$',
      },
    ],
    finalAnswer: '(a) $6\\text{ F} = 5.79 \\times 10^5\\text{ C}$; (b) $5\\text{ F} = 4.825 \\times 10^5\\text{ C}$',
  },
  {
    id: 'q25',
    number: 25,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Reverse Nernst Equation — Finding Unknown Ion Concentration',
    badge: 'CBSE 3M · JEE Main PYQ',
    marks: 3,
    question:
      'The EMF of $\\text{Zn}(s) \\mid \\text{Zn}^{2+}(0.1\\text{ M}) \\parallel \\text{Cd}^{2+}(x\\text{ M}) \\mid \\text{Cd}(s)$ is $0.3305\\text{ V}$ at $298\\text{ K}$. Find $x$ given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E^\\circ_{\\text{Cd}^{2+}/\\text{Cd}} = -0.40\\text{ V}$.',
    diagramId: 'q25-cell',
    diagramPlacement: 'question',
    hint1Formula:
      'Find $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cd}^{2+}/\\text{Cd}} - E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}}$, then isolate $\\log\\dfrac{[\\text{Zn}^{2+}]}{[\\text{Cd}^{2+}]}$ from the Nernst equation.',
    hint2Setup:
      '$E^\\circ_{\\text{cell}} = +0.36\\text{ V}$, $n = 2$; $0.3305 = 0.36 - 0.0295\\log\\dfrac{0.1}{x}$.',
    steps: [
      {
        label: 'Standard EMF',
        marks: '1M',
        content: '$E^\\circ_{\\text{cell}} = -0.40 - (-0.76) = +0.36\\text{ V}$ ($n = 2$)',
      },
      {
        label: 'Log Term',
        marks: '1M',
        content:
          '$0.3305 = 0.36 - 0.0295\\log\\dfrac{0.1}{x} \\implies \\log\\dfrac{0.1}{x} = \\dfrac{0.0295}{0.0295} = 1$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content: '$\\dfrac{0.1}{x} = 10 \\implies x = 0.01\\text{ M}$',
      },
    ],
    finalAnswer: '$x = 0.01\\text{ M}$',
  },
  {
    id: 'q26',
    number: 26,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Nernst Equation with Hydrogen Electrode & $[\\text{H}^+]^2$',
    badge: 'NCERT Ex. 2.5(iii) · CBSE 3M PYQ',
    marks: 3,
    question:
      'Calculate the EMF at $298\\text{ K}$ for $\\text{Sn}(s) \\mid \\text{Sn}^{2+}(0.050\\text{ M}) \\parallel \\text{H}^+(0.020\\text{ M}) \\mid \\text{H}_2(1\\text{ bar}),\\,\\text{Pt}(s)$, given $E^\\circ_{\\text{Sn}^{2+}/\\text{Sn}} = -0.14\\text{ V}$ ($\\log 125 = 2.0969$).',
    diagramId: 'q26-she',
    diagramPlacement: 'question',
    hint1Formula:
      'Write the balanced cell reaction $\\text{Sn} + 2\\text{H}^+ \\to \\text{Sn}^{2+} + \\text{H}_2$ ($n = 2$), note $E^\\circ_{\\text{H}^+/\\text{H}_2} = 0.00\\text{ V}$, and square $[\\text{H}^+]$ in $Q$.',
    hint2Setup:
      '$E^\\circ_{\\text{cell}} = 0.00 - (-0.14) = +0.14\\text{ V}$; $Q = \\dfrac{0.050}{(0.020)^2} = 125 \\implies \\log Q = 2.0969$.',
    steps: [
      {
        label: 'Cell Reaction & Standard EMF',
        marks: '1M',
        content:
          '$\\text{Sn}(s) + 2\\text{H}^+(aq) \\to \\text{Sn}^{2+}(aq) + \\text{H}_2(g)$ ($n = 2$); $E^\\circ_{\\text{cell}} = +0.14\\text{ V}$',
      },
      {
        label: 'Reaction Quotient',
        marks: '1M',
        content:
          '$Q = \\dfrac{[\\text{Sn}^{2+}]}{[\\text{H}^+]^2} = \\dfrac{0.050}{(0.020)^2} = 125 \\implies \\log Q = 2.0969$',
      },
      {
        label: 'Nernst Answer',
        marks: '1M',
        content: '$E_{\\text{cell}} = 0.14 - \\dfrac{0.059}{2}(2.0969) = 0.14 - 0.062 = +0.078\\text{ V}$',
      },
    ],
    finalAnswer: '$+0.078\\text{ V}$',
  },
  {
    id: 'q27',
    number: 27,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Multi-Electron ($n = 6$) $\\Delta_r G^\\circ$ & Equilibrium Constant $K_c$',
    badge: 'NCERT Ex. 2.4(i) · CBSE & NEET PYQ',
    marks: 3,
    question:
      'For $2\\text{Cr}(s) + 3\\text{Cd}^{2+}(aq) \\to 2\\text{Cr}^{3+}(aq) + 3\\text{Cd}(s)$, calculate $E^\\circ_{\\text{cell}}$, $\\Delta_r G^\\circ$, and $\\log K_c$ at $298\\text{ K}$ given $E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}} = -0.74\\text{ V}$ and $E^\\circ_{\\text{Cd}^{2+}/\\text{Cd}} = -0.40\\text{ V}$ ($F = 96500\\text{ C mol}^{-1}$).',
    hint1Formula:
      '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ is intensive (do NOT multiply by 2 or 3), while $n = 6$ enters $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}}$ and $\\log K_c = \\dfrac{nE^\\circ_{\\text{cell}}}{0.059}$.',
    hint2Setup:
      '$E^\\circ_{\\text{cell}} = -0.40 - (-0.74) = +0.34\\text{ V}$; substitute $n = 6$ into both expressions.',
    steps: [
      {
        label: 'Standard EMF & n',
        marks: '1M',
        content:
          '$n = 6$ (two $\\text{Cr} \\to 2\\text{Cr}^{3+} + 6e^-$); $E^\\circ_{\\text{cell}} = -0.40 - (-0.74) = +0.34\\text{ V}$',
      },
      {
        label: 'Standard Gibbs Energy',
        marks: '1M',
        content: '$\\Delta_r G^\\circ = -6 \\times 96500 \\times 0.34 = -196.86\\text{ kJ mol}^{-1}$',
      },
      {
        label: 'Equilibrium Constant',
        marks: '1M',
        content: '$\\log K_c = \\dfrac{6 \\times 0.34}{0.059} = 34.58$',
      },
    ],
    finalAnswer:
      '$E^\\circ_{\\text{cell}} = +0.34\\text{ V}$, $\\Delta_r G^\\circ = -196.86\\text{ kJ mol}^{-1}$, $\\log K_c = 34.58$',
  },
  {
    id: 'q28',
    number: 28,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Kohlrausch's Law with Divalent Ions ($\\frac{1}{2}$ Factor Trap)",
    badge: 'JEE Main 2020 · NEET 2021',
    marks: 2,
    question:
      'Calculate $\\Lambda_m^\\circ$ for $\\text{NH}_4\\text{OH}$ given $\\Lambda_m^\\circ(\\text{Ba(OH)}_2) = 523.28$, $\\Lambda_m^\\circ(\\text{BaCl}_2) = 280.00$, and $\\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) = 129.80\\text{ S cm}^2\\text{ mol}^{-1}$.',
    hint1Formula:
      'Each formula unit of $\\text{Ba(OH)}_2$ supplies two $\\text{OH}^-$ ions, so divide $\\text{Ba(OH)}_2$ and $\\text{BaCl}_2$ by $2$ to isolate one $\\text{OH}^-$ and cancel $\\text{Ba}^{2+}$ and $\\text{Cl}^-$.',
    hint2Setup:
      '$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) + \\dfrac{1}{2}\\Lambda_m^\\circ(\\text{Ba(OH)}_2) - \\dfrac{1}{2}\\Lambda_m^\\circ(\\text{BaCl}_2)$.',
    steps: [
      {
        label: 'Ion Cancellation Formula',
        marks: '1M',
        content:
          '$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) + \\dfrac{1}{2}\\Lambda_m^\\circ(\\text{Ba(OH)}_2) - \\dfrac{1}{2}\\Lambda_m^\\circ(\\text{BaCl}_2)$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content:
          '$\\Lambda_m^\\circ = 129.80 + \\dfrac{523.28 - 280.00}{2} = 129.80 + 121.64 = 251.44\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
    ],
    finalAnswer: '$251.44\\text{ S cm}^2\\text{ mol}^{-1}$',
  },
  {
    id: 'q29',
    number: 29,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Faraday's First Law — Mass Deposited from $\\text{Ni(NO}_3)_2$",
    badge: 'NCERT Ex. 2.15 · CBSE & JEE Main PYQ',
    marks: 2,
    question:
      'A solution of $\\text{Ni(NO}_3)_2$ is electrolysed between platinum electrodes using a current of $5\\text{ A}$ for $20\\text{ minutes}$. Calculate the mass of $\\text{Ni}$ deposited at the cathode ($M_{\\text{Ni}} = 58.7\\text{ g mol}^{-1}$, $F = 96500\\text{ C mol}^{-1}$).',
    hint1Formula:
      'Convert time to seconds for $Q = I \\cdot t$, then use $m = \\dfrac{M \\cdot Q}{n \\cdot F}$ with $n = 2$ for $\\text{Ni}^{2+} + 2e^- \\to \\text{Ni}$.',
    hint2Setup:
      '$Q = 5 \\times 20 \\times 60 = 6000\\text{ C}$; $m = \\dfrac{58.7 \\times 6000}{2 \\times 96500}$.',
    steps: [
      {
        label: 'Charge Passed',
        marks: '1M',
        content: '$Q = I \\cdot t = 5 \\times (20 \\times 60) = 6000\\text{ C}$',
      },
      {
        label: 'Mass Deposited',
        marks: '1M',
        content:
          'For $\\text{Ni}^{2+} + 2e^- \\to \\text{Ni}$ ($n = 2$), $m = \\dfrac{58.7 \\times 6000}{2 \\times 96500} = 1.825\\text{ g}$',
      },
    ],
    finalAnswer: '$1.825\\text{ g}$',
  },
  {
    id: 'q30',
    number: 30,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Resistivity ($\\rho$), Conductivity ($\\kappa$) & Molar Conductivity ($\\Lambda_m$)',
    badge: 'NCERT Example 2.4 · CBSE 3M & NEET PYQ',
    marks: 3,
    question:
      'The electrical resistance of a column of $0.05\\text{ mol L}^{-1}\\text{ NaOH}$ solution of diameter $1\\text{ cm}$ and length $50\\text{ cm}$ is $5.55 \\times 10^3\\ \\Omega$. Calculate its resistivity ($\\rho$), conductivity ($\\kappa$), and molar conductivity ($\\Lambda_m$).',
    diagramId: 'q30-column',
    diagramPlacement: 'question',
    hint1Formula:
      'Find cross-sectional area $A = \\pi r^2$ (with $r = 0.5\\text{ cm}$), then $\\rho = \\dfrac{R \\cdot A}{l}$, $\\kappa = \\dfrac{1}{\\rho}$, and $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}$.',
    hint2Setup:
      '$A = 3.14 \\times (0.5)^2 = 0.785\\text{ cm}^2$; $\\rho = \\dfrac{5.55 \\times 10^3 \\times 0.785}{50} = 87.135\\ \\Omega\\text{ cm}$.',
    steps: [
      {
        label: 'Area & Resistivity',
        marks: '1M',
        content:
          '$A = 3.14 \\times (0.5)^2 = 0.785\\text{ cm}^2 \\implies \\rho = \\dfrac{5.55 \\times 10^3 \\times 0.785}{50} = 87.135\\ \\Omega\\text{ cm}$',
      },
      {
        label: 'Conductivity',
        marks: '1M',
        content: '$\\kappa = \\dfrac{1}{\\rho} = \\dfrac{1}{87.135} = 0.01148\\text{ S cm}^{-1}$',
      },
      {
        label: 'Molar Conductivity',
        marks: '1M',
        content: '$\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c} = \\dfrac{0.01148 \\times 1000}{0.05} = 229.6\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
    ],
    finalAnswer:
      '$\\rho = 87.135\\ \\Omega\\text{ cm}$, $\\kappa = 0.01148\\text{ S cm}^{-1}$, $\\Lambda_m = 229.6\\text{ S cm}^2\\text{ mol}^{-1}$',
  },

  // =========================================================================
  // CHAPTER 3: CHEMICAL KINETICS (Q31 – Q45)
  // =========================================================================
  {
    id: 'q31',
    number: 31,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Initial-Rate Table — Order & Rate Constant',
    badge: 'CBSE · JEE Main PYQ',
    marks: 3,
    question:
      'For the reaction $2A + B \\rightarrow C$, determine the rate law and rate constant $k$ from the initial-rate data table below.',
    diagramId: 'q31-table',
    diagramPlacement: 'question',
    hint1Formula:
      'Compare two experiments where one concentration stays constant: Exp 4/1 isolates $x$ (order in $A$) and Exp 3/2 isolates $y$ (order in $B$).',
    hint2Setup:
      '$\\dfrac{2.40 \\times 10^{-2}}{6.0 \\times 10^{-3}} = \\left(\\dfrac{0.4}{0.1}\\right)^x$ and $\\dfrac{2.88 \\times 10^{-1}}{7.2 \\times 10^{-2}} = \\left(\\dfrac{0.4}{0.2}\\right)^y$; plug $x, y$ into Exp 1 to find $k$.',
    steps: [
      {
        label: 'Orders & Rate Law',
        marks: '1½M',
        content:
          'Exp 4/1 $\\implies 4 = 4^x \\Rightarrow x = 1$; Exp 3/2 $\\implies 4 = 2^y \\Rightarrow y = 2$. $\\text{Rate} = k[A][B]^2$',
      },
      {
        label: 'Rate Constant',
        marks: '1½M',
        content: '$k = \\dfrac{6.0 \\times 10^{-3}}{(0.1)(0.1)^2} = 6.0\\text{ L}^2\\text{ mol}^{-2}\\text{ min}^{-1}$',
      },
    ],
    finalAnswer: '$\\text{Rate} = k[A][B]^2$, $k = 6.0\\text{ L}^2\\text{ mol}^{-2}\\text{ min}^{-1}$',
  },
  {
    id: 'q32',
    number: 32,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Proof: $t_{99.9\\%} = 10 \\times t_{1/2}$',
    badge: '#1 Most-Repeated CBSE 2M · NEET PYQ',
    marks: 2,
    question: 'Prove that for a first-order reaction, $t_{99.9\\%} = 10\\,t_{1/2}$.',
    hint1Formula:
      'Write $t = \\dfrac{2.303}{k}\\log\\dfrac{[R]_0}{[R]}$ for $99.9\\%$ completion ($[R] = 0.1\\%$ of $[R]_0$) and divide by $t_{1/2} = \\dfrac{0.693}{k}$.',
    hint2Setup:
      '$\\log\\dfrac{100}{0.1} = \\log(10^3) = 3$, so $t_{99.9\\%} = \\dfrac{2.303 \\times 3}{k} = \\dfrac{6.909}{k}$.',
    steps: [
      {
        label: 'Expression for t99.9%',
        marks: '1M',
        content: '$t_{99.9\\%} = \\dfrac{2.303}{k}\\log\\dfrac{100}{0.1} = \\dfrac{2.303 \\times 3}{k} = \\dfrac{6.909}{k}$',
      },
      {
        label: 'Ratio with Half-Life',
        marks: '1M',
        content:
          'Since $t_{1/2} = \\dfrac{0.693}{k}$, $\\dfrac{t_{99.9\\%}}{t_{1/2}} = \\dfrac{6.909}{0.693} \\approx 10 \\implies t_{99.9\\%} = 10\\,t_{1/2}$',
      },
    ],
    finalAnswer: 'Proved: $t_{99.9\\%} \\approx 10\\,t_{1/2}$',
  },
  {
    id: 'q33',
    number: 33,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Partial Decomposition to Half-Life',
    badge: 'CBSE · JEE Main PYQ',
    marks: 3,
    question:
      'A first-order reaction takes $40\\text{ min}$ for $30\\%$ decomposition. Calculate $t_{1/2}$ ($\\log 10 = 1, \\log 7 = 0.8451$).',
    hint1Formula:
      '$30\\%$ decomposed means $70\\%$ remains; find $k = \\dfrac{2.303}{t}\\log\\dfrac{100}{70}$, then $t_{1/2} = \\dfrac{0.693}{k}$.',
    hint2Setup:
      '$\\log\\dfrac{100}{70} = \\log 10 - \\log 7 = 0.1549$, so $k = \\dfrac{2.303 \\times 0.1549}{40}$.',
    steps: [
      {
        label: 'Rate Constant',
        marks: '1½M',
        content:
          '$k = \\dfrac{2.303}{40}\\log\\dfrac{100}{70} = \\dfrac{2.303 \\times 0.1549}{40} = 8.92 \\times 10^{-3}\\text{ min}^{-1}$',
      },
      {
        label: 'Half-Life',
        marks: '1½M',
        content: '$t_{1/2} = \\dfrac{0.693}{8.92 \\times 10^{-3}} = 77.7\\text{ min}$',
      },
    ],
    finalAnswer: '$77.7\\text{ min}$',
  },
  {
    id: 'q34',
    number: 34,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Gas-Phase Pressure Kinetics',
    badge: 'CBSE · JEE Main PYQ',
    marks: 2,
    question:
      'For $A(g) \\rightarrow B(g) + C(g)$, initial pressure $p_i = 0.5\\text{ atm}$ rises to $p_t = 0.6\\text{ atm}$ in $100\\text{ s}$. Calculate $k$ ($\\log 1.25 = 0.0969$).',
    hint1Formula:
      'For $A(g) \\to B(g) + C(g)$, partial pressure of $A$ at time $t$ is $p_A = 2p_i - p_t$, giving $k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}$.',
    hint2Setup:
      '$2p_i - p_t = 2(0.5) - 0.6 = 0.4\\text{ atm}$, so $\\dfrac{p_i}{2p_i - p_t} = \\dfrac{0.5}{0.4} = 1.25$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}$',
      },
      {
        label: 'Answer',
        marks: '1½M',
        content:
          '$k = \\dfrac{2.303}{100}\\log\\dfrac{0.5}{1.0 - 0.6} = 0.02303 \\times 0.0969 = 2.23 \\times 10^{-3}\\text{ s}^{-1}$',
      },
    ],
    finalAnswer: '$2.23 \\times 10^{-3}\\text{ s}^{-1}$',
  },
  {
    id: 'q35',
    number: 35,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Arrhenius Two-Temperature Activation Energy $E_a$',
    badge: '#1 Kinetics Numerical · NEET & JEE Main',
    marks: 3,
    question:
      'The rate of a reaction quadruples when temperature increases from $293\\text{ K}$ to $313\\text{ K}$. Calculate $E_a$ ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}, \\log 4 = 0.6021$).',
    hint1Formula:
      'Use $\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]$ with $\\dfrac{k_2}{k_1} = 4$.',
    hint2Setup:
      '$2.303 R = 19.147$, $T_2 - T_1 = 20\\text{ K}$, $T_1 T_2 = 293 \\times 313 = 91709$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]$',
      },
      {
        label: 'Substitution',
        marks: '1½M',
        content: '$0.6021 = \\dfrac{E_a}{2.303 \\times 8.314}\\left[\\dfrac{313 - 293}{293 \\times 313}\\right]$',
      },
      {
        label: 'Answer',
        marks: '1M',
        content:
          '$E_a = \\dfrac{0.6021 \\times 19.147 \\times 91709}{20} = 52,863\\text{ J mol}^{-1} = 52.86\\text{ kJ mol}^{-1}$',
      },
    ],
    finalAnswer: '$52.86\\text{ kJ mol}^{-1}$',
  },
  {
    id: 'q36',
    number: 36,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Zero-Order Reaction — Rates of Product Formation',
    badge: 'NCERT Ex. 3.4 · CBSE PYQ',
    marks: 2,
    question:
      'Decomposition of $\\text{NH}_3$ on platinum, $2\\text{NH}_3(g) \\xrightarrow{\\text{Pt}} \\text{N}_2(g) + 3\\text{H}_2(g)$, is zero-order with $k = 2.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$. Find the rates of production of $\\text{N}_2$ and $\\text{H}_2$.',
    hint1Formula:
      'For zero-order, $\\text{Rate} = k = +\\dfrac{d[\\text{N}_2]}{dt} = +\\dfrac{1}{3}\\dfrac{d[\\text{H}_2]}{dt}$.',
    hint2Setup:
      '$\\dfrac{d[\\text{N}_2]}{dt} = k$ directly, and $\\dfrac{d[\\text{H}_2]}{dt} = 3k$.',
    steps: [
      {
        label: 'Rate Expression',
        marks: '1M',
        content: '$\\text{Rate} = k = +\\dfrac{d[\\text{N}_2]}{dt} = +\\dfrac{1}{3}\\dfrac{d[\\text{H}_2]}{dt}$',
      },
      {
        label: 'Answers',
        marks: '1M',
        content:
          '$\\dfrac{d[\\text{N}_2]}{dt} = 2.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$; $\\dfrac{d[\\text{H}_2]}{dt} = 3 \\times 2.5 \\times 10^{-4} = 7.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
      },
    ],
    finalAnswer: '$\\text{N}_2: 2.5 \\times 10^{-4}$, $\\text{H}_2: 7.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
  },
  {
    id: 'q37',
    number: 37,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Radiocarbon ($^{14}\\text{C}$) Dating',
    badge: 'NCERT Ex. 3.14 · CBSE & NEET PYQ',
    marks: 3,
    question:
      'The half-life of $^{14}\\text{C}$ is $5730\\text{ years}$. A wood artifact retains $80\\%$ of the $^{14}\\text{C}$ found in living trees. Estimate the age of the sample ($\\log 1.25 = 0.0969$).',
    hint1Formula:
      'Radioactive decay is first-order: $k = \\dfrac{0.693}{t_{1/2}}$ and $t = \\dfrac{2.303}{k}\\log\\dfrac{100}{80}$.',
    hint2Setup:
      '$t = \\dfrac{2.303 \\times 5730}{0.693} \\times \\log(1.25) = 19042 \\times 0.0969$.',
    steps: [
      {
        label: 'Rate Constant',
        marks: '1M',
        content: '$k = \\dfrac{0.693}{5730}\\text{ yr}^{-1}$',
      },
      {
        label: 'Age Calculation',
        marks: '2M',
        content:
          '$t = \\dfrac{2.303 \\times 5730}{0.693}\\log\\dfrac{100}{80} = 19042 \\times 0.0969 = 1845\\text{ years}$',
      },
    ],
    finalAnswer: '$1845\\text{ years}$',
  },
  {
    id: 'q38',
    number: 38,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Arrhenius $\\log k$ Equation — $E_a$ & Temperature for Given $t_{1/2}$',
    badge: 'NCERT Ex. 3.27 · CBSE 3M',
    marks: 3,
    question:
      'For first-order decomposition of $\\text{H}_2\\text{O}_2$, $\\log k = 14.34 - \\dfrac{1.25 \\times 10^4\\text{ K}}{T}$. Calculate (a) $E_a$ and (b) the temperature at which $t_{1/2} = 256\\text{ min}$ ($\\log 4.51 = 0.6542$).',
    hint1Formula:
      'Compare with $\\log k = \\log A - \\dfrac{E_a}{2.303 R T}$; for part (b), convert $t_{1/2}$ to seconds to find $k = \\dfrac{0.693}{t_{1/2}}$.',
    hint2Setup:
      '$E_a = 1.25 \\times 10^4 \\times 19.147$; $k = \\dfrac{0.693}{256 \\times 60} = 4.51 \\times 10^{-5}\\text{ s}^{-1} \\implies \\log k = 0.6542 - 5 = -4.3458$.',
    steps: [
      {
        label: 'Activation Energy',
        marks: '1M',
        content: '$E_a = 1.25 \\times 10^4 \\times 2.303 \\times 8.314 = 239.34\\text{ kJ mol}^{-1}$',
      },
      {
        label: 'Rate Constant at t1/2',
        marks: '1M',
        content:
          '$k = \\dfrac{0.693}{256 \\times 60} = 4.51 \\times 10^{-5}\\text{ s}^{-1} \\implies \\log k = -4.3458$',
      },
      {
        label: 'Temperature',
        marks: '1M',
        content:
          '$-4.3458 = 14.34 - \\dfrac{1.25 \\times 10^4}{T} \\implies T = \\dfrac{12500}{18.6858} = 669\\text{ K}$',
      },
    ],
    finalAnswer: '$E_a = 239.34\\text{ kJ mol}^{-1}$, $T = 669\\text{ K}$',
  },
  {
    id: 'q39',
    number: 39,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Catalyst Lowering $E_a$ — Rate Constant Increase Factor',
    badge: 'CBSE · JEE Main PYQ',
    marks: 2,
    question:
      'A catalyst lowers $E_a$ from $75.0\\text{ kJ mol}^{-1}$ to $63.5\\text{ kJ mol}^{-1}$ at $300\\text{ K}$ with $A$ unchanged. By what factor does the rate constant increase? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)',
    diagramId: 'q39-catalyst',
    diagramPlacement: 'hint1',
    hint1Formula:
      'Subtract the uncatalysed and catalysed Arrhenius equations: $\\log\\dfrac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\dfrac{E_a - E_{a,\\text{cat}}}{2.303 R T}$.',
    hint2Setup:
      '$\\Delta E_a = 11.5\\text{ kJ mol}^{-1} = 11500\\text{ J mol}^{-1}$; denominator is $2.303 \\times 8.314 \\times 300 = 5744.1$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$\\log\\dfrac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\dfrac{E_a - E_{a,\\text{cat}}}{2.303 R T}$',
      },
      {
        label: 'Substitution & Answer',
        marks: '1½M',
        content:
          '$\\log\\dfrac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\dfrac{11500}{2.303 \\times 8.314 \\times 300} = 2.002 \\implies \\dfrac{k_{\\text{cat}}}{k_{\\text{uncat}}} \\approx 100\\text{ times}$',
      },
    ],
    finalAnswer: '$\\approx 100\\text{ times}$',
  },
  {
    id: 'q40',
    number: 40,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Half-Life — Time for 75% Completion & Fraction Left',
    badge: 'CBSE · NEET PYQ',
    marks: 2,
    question:
      'The half-life of a first-order reaction is $20\\text{ min}$. Calculate (a) the time for $75\\%$ completion and (b) the fraction of reactant left after $60\\text{ min}$.',
    hint1Formula:
      'After $n$ half-lives, fraction remaining is $\\left(\\dfrac{1}{2}\\right)^n$ and elapsed time is $t = n \\cdot t_{1/2}$.',
    hint2Setup:
      '$75\\%$ complete leaves $25\\% = \\dfrac{1}{4} = \\left(\\dfrac{1}{2}\\right)^2$ ($n = 2$); $60\\text{ min}$ equals $n = \\dfrac{60}{20} = 3$ half-lives.',
    steps: [
      {
        label: 'Part (a)',
        marks: '1M',
        content:
          '$75\\%$ completion leaves $\\dfrac{1}{4} = \\left(\\dfrac{1}{2}\\right)^2$ ($2$ half-lives) $\\implies t_{75\\%} = 2 \\times 20 = 40\\text{ min}$',
      },
      {
        label: 'Part (b)',
        marks: '1M',
        content:
          '$n = \\dfrac{60}{20} = 3$ half-lives $\\implies \\text{Fraction left} = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$ ($12.5\\%$)',
      },
    ],
    finalAnswer: '(a) $40\\text{ min}$; (b) $\\dfrac{1}{8}$ ($12.5\\%$)',
  },
  {
    id: 'q41',
    number: 41,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Stoichiometric Rates of Appearance & Disappearance',
    badge: 'NEET 2019 · JEE Main 2021',
    marks: 3,
    question:
      'For $2\\text{N}_2\\text{O}_5(g) \\to 4\\text{NO}_2(g) + \\text{O}_2(g)$, $[\\text{NO}_2]$ increases by $2.0 \\times 10^{-2}\\text{ mol L}^{-1}$ in $5\\text{ s}$. Calculate (a) the rate of reaction, (b) the rate of disappearance of $\\text{N}_2\\text{O}_5$, and (c) the rate of appearance of $\\text{O}_2$.',
    hint1Formula:
      'Write $\\text{Rate} = -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{N}_2\\text{O}_5]}{\\Delta t} = +\\dfrac{1}{4}\\dfrac{\\Delta[\\text{NO}_2]}{\\Delta t} = +\\dfrac{\\Delta[\\text{O}_2]}{\\Delta t}$.',
    hint2Setup:
      'First find $\\dfrac{\\Delta[\\text{NO}_2]}{\\Delta t} = \\dfrac{2.0 \\times 10^{-2}}{5} = 4.0 \\times 10^{-3}\\text{ M s}^{-1}$; divide by $4$ for overall reaction rate.',
    steps: [
      {
        label: 'Rate Relation',
        marks: '1M',
        content:
          '$\\text{Rate} = -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{N}_2\\text{O}_5]}{\\Delta t} = +\\dfrac{1}{4}\\dfrac{\\Delta[\\text{NO}_2]}{\\Delta t} = +\\dfrac{\\Delta[\\text{O}_2]}{\\Delta t}$, with $\\dfrac{\\Delta[\\text{NO}_2]}{\\Delta t} = 4.0 \\times 10^{-3}\\text{ M s}^{-1}$',
      },
      {
        label: 'Calculated Rates',
        marks: '2M',
        content:
          '(a) $\\text{Rate} = 1.0 \\times 10^{-3}\\text{ M s}^{-1}$; (b) $-\\dfrac{\\Delta[\\text{N}_2\\text{O}_5]}{\\Delta t} = 2.0 \\times 10^{-3}\\text{ M s}^{-1}$; (c) $+\\dfrac{\\Delta[\\text{O}_2]}{\\Delta t} = 1.0 \\times 10^{-3}\\text{ M s}^{-1}$',
      },
    ],
    finalAnswer:
      '(a) $1.0 \\times 10^{-3}$, (b) $2.0 \\times 10^{-3}$, (c) $1.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
  },
  {
    id: 'q42',
    number: 42,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Effect of Concentration & Vessel Volume on Reaction Rate',
    badge: 'NEET 2021 · JEE Main 2022',
    marks: 2,
    question:
      'For $A + 2B \\to C$, the rate law is $\\text{Rate} = k[A][B]^2$. By what factor does the rate change if (a) $[A]$ is halved and $[B]$ is tripled, and (b) the volume of the vessel is reduced to half of its initial value?',
    hint1Formula:
      'Substitute the new concentrations into $\\text{Rate} = k[A][B]^2$; halving vessel volume doubles every molar concentration ($C = n/V$).',
    hint2Setup: 'Part (a): $\\left(\\dfrac{1}{2}\\right)(3)^2$; Part (b): $(2)(2)^2$.',
    steps: [
      {
        label: 'Part (a)',
        marks: '1M',
        content:
          '$\\text{Rate}\' = k\\left(\\dfrac{[A]}{2}\\right)(3[B])^2 = \\dfrac{9}{2}\\,k[A][B]^2 \\implies 4.5\\text{ times}$',
      },
      {
        label: 'Part (b)',
        marks: '1M',
        content:
          "Halving volume doubles $[A]$ and $[B]$: $\\text{Rate}'' = k(2[A])(2[B])^2 = 8\\,k[A][B]^2 \\implies 8\\text{ times}$",
      },
    ],
    finalAnswer: '(a) $4.5\\text{ times}$; (b) $8\\text{ times}$',
  },
  {
    id: 'q43',
    number: 43,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Zero-Order Reaction — Half-Life & Time for $75\\%$ Completion',
    badge: 'NEET 2020 · JEE Main 2023',
    marks: 2,
    question:
      'For a zero-order reaction, $[R]_0 = 0.4\\text{ mol L}^{-1}$ and $k = 2.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$. Calculate (a) $t_{1/2}$ and (b) the time required for $75\\%$ completion.',
    diagramId: 'q43-zero-order',
    diagramPlacement: 'hint1',
    hint1Formula:
      'For zero-order kinetics, $t_{1/2} = \\dfrac{[R]_0}{2k}$ and $t = \\dfrac{[R]_0 - [R]}{k}$.',
    hint2Setup:
      'At $75\\%$ completion, $[R] = 0.25 \\times 0.4 = 0.1\\text{ mol L}^{-1}$ (so $0.3\\text{ mol L}^{-1}$ has reacted).',
    steps: [
      {
        label: 'Half-Life',
        marks: '1M',
        content: '$t_{1/2} = \\dfrac{0.4}{2 \\times 2.0 \\times 10^{-3}} = 100\\text{ s}$',
      },
      {
        label: 'Time for 75% Completion',
        marks: '1M',
        content: '$t_{75\\%} = \\dfrac{0.4 - 0.1}{2.0 \\times 10^{-3}} = 150\\text{ s}$',
      },
    ],
    finalAnswer: '(a) $100\\text{ s}$; (b) $150\\text{ s}$',
  },
  {
    id: 'q44',
    number: 44,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Arrhenius Plot Slope & Intercept — $E_a$ and Pre-Exponential Factor $A$',
    badge: 'JEE Main 2021 · NEET 2020',
    marks: 2,
    question:
      'For a first-order reaction, a plot of $\\log k$ versus $1/T$ gives a straight line with slope $-5000\\text{ K}$ and y-intercept $10$. Calculate (a) activation energy $E_a$ and (b) frequency factor $A$ ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$).',
    diagramId: 'q44-arrhenius',
    diagramPlacement: 'question',
    hint1Formula:
      'Match $\\log k = \\log A - \\dfrac{E_a}{2.303 R}\\left(\\dfrac{1}{T}\\right)$ against $y = c + mx$ to identify slope $= -\\dfrac{E_a}{2.303 R}$ and intercept $= \\log A$.',
    hint2Setup:
      '$E_a = 5000 \\times 2.303 \\times 8.314\\text{ J mol}^{-1}$; $\\log A = 10 \\implies A = 10^{10}$.',
    steps: [
      {
        label: 'Activation Energy',
        marks: '1M',
        content:
          '$-\\dfrac{E_a}{2.303 R} = -5000 \\implies E_a = 5000 \\times 2.303 \\times 8.314 = 95.74\\text{ kJ mol}^{-1}$',
      },
      {
        label: 'Frequency Factor',
        marks: '1M',
        content: '$\\log A = 10 \\implies A = 10^{10}\\text{ s}^{-1}$',
      },
    ],
    finalAnswer: '$E_a = 95.74\\text{ kJ mol}^{-1}$, $A = 10^{10}\\text{ s}^{-1}$',
  },
  {
    id: 'q45',
    number: 45,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Boltzmann Factor — Fraction of Molecules with Energy $\\ge E_a$',
    badge: 'JEE Main 2021 · NCERT Ex. 3.26',
    marks: 2,
    question:
      'The activation energy of a reaction is $209.5\\text{ kJ mol}^{-1}$ at $581\\text{ K}$. Calculate the fraction of reactant molecules having energy equal to or greater than $E_a$ ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\text{antilog}(0.168) = 1.47$).',
    diagramId: 'q45-boltzmann',
    diagramPlacement: 'hint1',
    hint1Formula:
      'The Boltzmann fraction is $x = e^{-E_a / RT}$, so take base-10 log: $\\log x = -\\dfrac{E_a}{2.303 R T}$ with $E_a$ in $\\text{J mol}^{-1}$.',
    hint2Setup:
      '$\\log x = -\\dfrac{209500}{2.303 \\times 8.314 \\times 581} = -18.832 = -19 + 0.168$.',
    steps: [
      {
        label: 'Formula',
        marks: '½M',
        content: '$x = e^{-E_a / RT} \\implies \\log x = -\\dfrac{E_a}{2.303 R T}$',
      },
      {
        label: 'Calculation',
        marks: '1½M',
        content:
          '$\\log x = -\\dfrac{209500}{2.303 \\times 8.314 \\times 581} = -18.832 = -19 + 0.168 \\implies x = 1.47 \\times 10^{-19}$',
      },
    ],
    finalAnswer: '$1.47 \\times 10^{-19}$',
  },

  // =========================================================================
  // HIGH-DIFFICULTY (HOTS) — CHAPTER 1: SOLUTIONS (Q46 – Q50)
  // =========================================================================
  {
    id: 'q46',
    number: 46,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Weak Acid Dissociation Constant ($K_a$) from Freezing Point Depression',
    badge: 'NCERT Ex. 1.33 · CBSE HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      '$19.5\\text{ g}$ of $\\text{CH}_2\\text{FCOOH}$ ($M = 78\\text{ g mol}^{-1}$) is dissolved in $500\\text{ g}$ of water. The observed depression in freezing point is $1.0^\\circ\\text{C}$. Calculate (a) the van\'t Hoff factor $i$ and (b) the dissociation constant $K_a$ of fluoroacetic acid ($K_f = 1.86\\text{ K kg mol}^{-1}$).',
    hint1Formula:
      'Calculate theoretical $\\Delta T_f = K_f \\cdot m$, find $i = \\dfrac{\\Delta T_{f,\\text{obs}}}{\\Delta T_{f,\\text{calc}}}$, get $\\alpha = i - 1$ for a monobasic weak acid ($n = 2$), and apply $K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}$ (taking $c \\approx m$).',
    hint2Setup:
      '$n_2 = \\dfrac{19.5}{78} = 0.25\\text{ mol}$, $m = \\dfrac{0.25}{0.500} = 0.50\\text{ mol kg}^{-1}$, and theoretical $\\Delta T_f = 1.86 \\times 0.50 = 0.93\\text{ K}$.',
    steps: [
      {
        label: "Molality & van't Hoff Factor",
        marks: '1½M',
        content:
          '$n_2 = \\dfrac{19.5}{78} = 0.25\\text{ mol} \\implies m = \\dfrac{0.25}{0.500} = 0.50\\text{ mol kg}^{-1}$; theoretical $\\Delta T_f = 1.86 \\times 0.50 = 0.93\\text{ K} \\implies i = \\dfrac{1.0}{0.93} = 1.0753$',
      },
      {
        label: 'Degree of Dissociation & Ka',
        marks: '1½M',
        content:
          'For $\\text{CH}_2\\text{FCOOH} \\rightleftharpoons \\text{CH}_2\\text{FCOO}^- + \\text{H}^+$ ($n = 2$), $\\alpha = i - 1 = 0.0753$. Taking $c \\approx m = 0.50\\text{ M}$: $K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.50 \\times (0.0753)^2}{1 - 0.0753} = 3.07 \\times 10^{-3}\\text{ mol L}^{-1}$',
      },
    ],
    finalAnswer: '(a) $i = 1.0753$; (b) $K_a = 3.07 \\times 10^{-3}\\text{ mol L}^{-1}$',
  },
  {
    id: 'q47',
    number: 47,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Two-Component Volatile Mixture — Masses to Total Pressure & Vapour Composition',
    badge: 'NCERT Example 1.5 · CBSE 3M HOTS',
    marks: 3,
    isHots: true,
    question:
      'Vapour pressures of chloroform ($\\text{CHCl}_3$, $M = 119.5\\text{ g mol}^{-1}$) and dichloromethane ($\\text{CH}_2\\text{Cl}_2$, $M = 85\\text{ g mol}^{-1}$) at $298\\text{ K}$ are $200\\text{ mm Hg}$ and $415\\text{ mm Hg}$ respectively. Calculate (a) the vapour pressure of a solution prepared by mixing $25.5\\text{ g}$ of $\\text{CHCl}_3$ and $40.0\\text{ g}$ of $\\text{CH}_2\\text{Cl}_2$ at $298\\text{ K}$, and (b) the mole fraction of each component in the vapour phase.',
    hint1Formula:
      'Convert both masses into moles to get liquid mole fractions ($x_1, x_2$), compute $p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2$, and then apply Dalton\'s law $y_i = \\dfrac{p_i}{p_{\\text{total}}}$ for the vapour phase.',
    hint2Setup:
      '$n_{\\text{CHCl}_3} = \\dfrac{25.5}{119.5} = 0.2134\\text{ mol}$ and $n_{\\text{CH}_2\\text{Cl}_2} = \\dfrac{40.0}{85} = 0.4706\\text{ mol}$ ($n_{\\text{total}} = 0.6840\\text{ mol}$).',
    steps: [
      {
        label: 'Liquid Mole Fractions',
        marks: '1M',
        content:
          '$n_{\\text{CHCl}_3} = 0.2134\\text{ mol}$, $n_{\\text{CH}_2\\text{Cl}_2} = 0.4706\\text{ mol}$, $n_{\\text{total}} = 0.6840\\text{ mol} \\implies x_{\\text{CH}_2\\text{Cl}_2} = 0.688,\\; x_{\\text{CHCl}_3} = 0.312$',
      },
      {
        label: 'Total Vapour Pressure',
        marks: '1M',
        content: '$p_{\\text{total}} = 200 + (415 - 200)(0.688) = 347.9\\text{ mm Hg}$',
      },
      {
        label: 'Vapour Phase Composition',
        marks: '1M',
        content:
          '$p_{\\text{CH}_2\\text{Cl}_2} = 415(0.688) = 285.5\\text{ mm Hg}$, $p_{\\text{CHCl}_3} = 200(0.312) = 62.4\\text{ mm Hg} \\implies y_{\\text{CH}_2\\text{Cl}_2} = \\dfrac{285.5}{347.9} = 0.821,\\; y_{\\text{CHCl}_3} = 0.179$',
      },
    ],
    finalAnswer: '(a) $347.9\\text{ mm Hg}$; (b) $y_{\\text{CH}_2\\text{Cl}_2} = 0.821,\\; y_{\\text{CHCl}_3} = 0.179$',
  },
  {
    id: 'q48',
    number: 48,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Henry's Law with Air Mixture — Simultaneous Solubility of $\\text{O}_2$ & $\\text{N}_2$",
    badge: 'NCERT Ex. 1.35 · CBSE HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'Air is a mixture of $20\\%\\ \\text{O}_2$ and $79\\%\\ \\text{N}_2$ by volume. Water is in equilibrium with air at a total pressure of $10\\text{ atm}$ at $298\\text{ K}$. Calculate the mole fractions of $\\text{O}_2$ and $\\text{N}_2$ dissolved in water given $K_H(\\text{O}_2) = 3.30 \\times 10^7\\text{ mm Hg}$ and $K_H(\\text{N}_2) = 6.51 \\times 10^7\\text{ mm Hg}$ ($1\\text{ atm} = 760\\text{ mm Hg}$).',
    hint1Formula:
      'Convert total pressure to $\\text{mm Hg}$ to match $K_H$, compute each gas\'s partial pressure from its volume percentage ($p_i = \\text{vol fraction} \\times P_{\\text{total}}$), then apply Henry\'s law $x_i = \\dfrac{p_i}{K_H}$.',
    hint2Setup:
      '$P_{\\text{total}} = 10 \\times 760 = 7600\\text{ mm Hg}$; $p_{\\text{O}_2} = 0.20 \\times 7600 = 1520\\text{ mm Hg}$ and $p_{\\text{N}_2} = 0.79 \\times 7600 = 6004\\text{ mm Hg}$.',
    steps: [
      {
        label: 'Partial Pressures',
        marks: '1M',
        content:
          '$P_{\\text{total}} = 10 \\times 760 = 7600\\text{ mm Hg} \\implies p_{\\text{O}_2} = 0.20 \\times 7600 = 1520\\text{ mm Hg}$, $p_{\\text{N}_2} = 0.79 \\times 7600 = 6004\\text{ mm Hg}$',
      },
      {
        label: 'Dissolved Mole Fractions',
        marks: '2M',
        content:
          '$x_{\\text{O}_2} = \\dfrac{1520}{3.30 \\times 10^7} = 4.61 \\times 10^{-5}$; $x_{\\text{N}_2} = \\dfrac{6004}{6.51 \\times 10^7} = 9.22 \\times 10^{-5}$',
      },
    ],
    finalAnswer: '$x_{\\text{O}_2} = 4.61 \\times 10^{-5}$, $x_{\\text{N}_2} = 9.22 \\times 10^{-5}$',
  },
  {
    id: 'q49',
    number: 49,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: "Sequential Dilution & Exact Raoult's Law — Unknown Molar Mass & Pure Solvent $p^\\circ$",
    badge: 'NCERT Ex. 1.19 · CBSE 3M HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'A solution containing $30\\text{ g}$ of a non-volatile solute in $90\\text{ g}$ of water has a vapour pressure of $2.8\\text{ kPa}$ at $298\\text{ K}$. Further, $18\\text{ g}$ of water is added to the solution and the new vapour pressure becomes $2.9\\text{ kPa}$ at $298\\text{ K}$. Calculate (a) the molar mass of the solute and (b) the vapour pressure of pure water at $298\\text{ K}$.',
    hint1Formula:
      'Do NOT use the dilute-solution approximation here. Write the exact Raoult relation $\\dfrac{p^\\circ}{p} = \\dfrac{n_1 + n_2}{n_1} = 1 + \\dfrac{n_2}{n_1}$ for both states and divide the two equations to eliminate $p^\\circ$.',
    hint2Setup:
      '$n_2 = \\dfrac{30}{M}$; initially $n_1 = \\dfrac{90}{18} = 5\\text{ mol} \\implies \\dfrac{p^\\circ}{2.8} = 1 + \\dfrac{6}{M}$. After adding $18\\text{ g}$ water ($n_1\' = 6\\text{ mol}$): $\\dfrac{p^\\circ}{2.9} = 1 + \\dfrac{5}{M}$.',
    steps: [
      {
        label: 'Two Exact Raoult Equations',
        marks: '1M',
        content:
          'Initially ($n_1 = 5\\text{ mol}$): $\\dfrac{p^\\circ}{2.8} = 1 + \\dfrac{30/M}{5} = 1 + \\dfrac{6}{M}$. After dilution ($n_1\' = 6\\text{ mol}$): $\\dfrac{p^\\circ}{2.9} = 1 + \\dfrac{30/M}{6} = 1 + \\dfrac{5}{M}$',
      },
      {
        label: 'Molar Mass of Solute',
        marks: '1M',
        content:
          'Dividing equations: $\\dfrac{2.9}{2.8} = \\dfrac{M + 6}{M + 5} \\implies 2.9M + 14.5 = 2.8M + 16.8 \\implies 0.1M = 2.3 \\implies M = 23\\text{ g mol}^{-1}$',
      },
      {
        label: 'Vapour Pressure of Pure Water',
        marks: '1M',
        content: '$p^\\circ = 2.9\\left(1 + \\dfrac{5}{23}\\right) = 2.9 \\times \\dfrac{28}{23} = 3.53\\text{ kPa}$',
      },
    ],
    finalAnswer: '(a) $M = 23\\text{ g mol}^{-1}$; (b) $p^\\circ = 3.53\\text{ kPa}$',
  },
  {
    id: 'q50',
    number: 50,
    chapterNumber: 1,
    chapterTitle: 'Solutions',
    title: 'Osmotic Pressure of a Mixed Electrolyte + Non-Electrolyte Solution',
    badge: 'NEET & JEE Main PYQ · CBSE HOTS',
    marks: 3,
    isHots: true,
    question:
      '$100\\text{ mL}$ of $0.1\\text{ M}$ aqueous urea is mixed with $100\\text{ mL}$ of $0.1\\text{ M}$ aqueous $\\text{K}_2\\text{SO}_4$ ($80\\%$ dissociated) at $27^\\circ\\text{C}$. Calculate the osmotic pressure of the resulting mixture ($R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$).',
    hint1Formula:
      'Mixing equal volumes doubles total volume and halves each solute\'s molarity. Compute $i_2 = 1 + (n - 1)\\alpha$ for $\\text{K}_2\\text{SO}_4$ ($n = 3$) and add effective particle concentrations: $\\Pi = (i_1 C_1 + i_2 C_2)RT$.',
    hint2Setup:
      'Total volume $= 200\\text{ mL} \\implies C_{\\text{urea}} = 0.05\\text{ M}$ ($i_1 = 1$), $C_{\\text{K}_2\\text{SO}_4} = 0.05\\text{ M}$, $i_2 = 1 + 2(0.80) = 2.60$, and $T = 300\\text{ K}$.',
    steps: [
      {
        label: "Post-Mixing Molarities & van't Hoff Factor",
        marks: '1½M',
        content:
          'Total volume $= 200\\text{ mL}$, so $C_{\\text{urea}} = 0.05\\text{ M}$ ($i_1 = 1$) and $C_{\\text{K}_2\\text{SO}_4} = 0.05\\text{ M}$. For $\\text{K}_2\\text{SO}_4 \\to 2\\text{K}^+ + \\text{SO}_4^{2-}$ ($n = 3$), $i_2 = 1 + (3 - 1)(0.80) = 2.60$',
      },
      {
        label: 'Resultant Osmotic Pressure',
        marks: '1½M',
        content:
          '$\\Pi = (i_1 C_1 + i_2 C_2)RT = [1(0.05) + 2.60(0.05)] \\times 0.0821 \\times 300 = 0.18 \\times 24.63 = 4.43\\text{ atm}$',
      },
    ],
    finalAnswer: '$4.43\\text{ atm}$',
  },

  // =========================================================================
  // HIGH-DIFFICULTY (HOTS) — CHAPTER 2: ELECTROCHEMISTRY (Q51 – Q55)
  // =========================================================================
  {
    id: 'q51',
    number: 51,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Nernst Equation with Both Ions in Denominator & Spontaneity Check',
    badge: 'NCERT Ex. 2.5(iv) · CBSE 3M HOTS',
    marks: 3,
    isHots: true,
    question:
      'Calculate the EMF at $298\\text{ K}$ for the cell $\\text{Pt}(s) \\mid \\text{Br}^-(0.010\\text{ M}) \\mid \\text{Br}_2(l) \\parallel \\text{H}^+(0.030\\text{ M}) \\mid \\text{H}_2(1\\text{ bar}) \\mid \\text{Pt}(s)$, given $E^\\circ_{\\text{Br}_2/\\text{Br}^-} = +1.09\\text{ V}$ ($\\log 1.111 = 0.0457$). Is the cell reaction spontaneous as written?',
    diagramId: 'q51-br-she',
    diagramPlacement: 'question',
    hint1Formula:
      'Write the balanced cell reaction $2\\text{Br}^-(aq) + 2\\text{H}^+(aq) \\to \\text{Br}_2(l) + \\text{H}_2(g)$ ($n = 2$). Pure liquid $\\text{Br}_2(l)$ and $1\\text{ bar H}_2(g)$ both have unit activity, placing both ions in the denominator of $Q = \\dfrac{1}{[\\text{Br}^-]^2[\\text{H}^+]^2}$.',
    hint2Setup:
      '$E^\\circ_{\\text{cell}} = 0.00 - 1.09 = -1.09\\text{ V}$; $Q = \\dfrac{1}{(0.010)^2(0.030)^2} = 1.111 \\times 10^7 \\implies \\log Q = 7.0457$.',
    steps: [
      {
        label: 'Cell Reaction & Standard EMF',
        marks: '1M',
        content:
          '$2\\text{Br}^-(aq) + 2\\text{H}^+(aq) \\to \\text{Br}_2(l) + \\text{H}_2(g)$ ($n = 2$); $E^\\circ_{\\text{cell}} = E^\\circ_c - E^\\circ_a = 0.00 - 1.09 = -1.09\\text{ V}$',
      },
      {
        label: 'Reaction Quotient',
        marks: '1M',
        content:
          '$Q = \\dfrac{1}{[\\text{Br}^-]^2[\\text{H}^+]^2} = \\dfrac{1}{(0.010)^2(0.030)^2} = 1.111 \\times 10^7 \\implies \\log Q = 7.0457$',
      },
      {
        label: 'Nernst EMF & Feasibility',
        marks: '1M',
        content:
          '$E_{\\text{cell}} = -1.09 - \\dfrac{0.059}{2}(7.0457) = -1.09 - 0.208 = -1.298\\text{ V}$. Since $E_{\\text{cell}} < 0$, the reaction is non-spontaneous as written.',
      },
    ],
    finalAnswer: '$E_{\\text{cell}} = -1.298\\text{ V}$ (Non-spontaneous as written)',
  },
  {
    id: 'q52',
    number: 52,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Non-Standard Gibbs Energy ($\\Delta_r G$) vs. Equilibrium Constant ($K_c$) Trap',
    badge: 'NCERT Ex. 2.5(ii) Extended · CBSE 3M HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'For the galvanic cell $\\text{Fe}(s) \\mid \\text{Fe}^{2+}(0.001\\text{ M}) \\parallel \\text{H}^+(0.01\\text{ M}) \\mid \\text{H}_2(1\\text{ bar}),\\,\\text{Pt}(s)$ at $298\\text{ K}$, given $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$ and $F = 96500\\text{ C mol}^{-1}$, calculate (a) $E_{\\text{cell}}$, (b) non-standard Gibbs energy $\\Delta_r G$, and (c) $\\log K_c$.',
    hint1Formula:
      'Watch the distinction: non-standard $\\Delta_r G = -nFE_{\\text{cell}}$ uses $E_{\\text{cell}}$, whereas $\\log K_c = \\dfrac{nE^\\circ_{\\text{cell}}}{0.059}$ ALWAYS uses standard $E^\\circ_{\\text{cell}}$.',
    hint2Setup:
      '$\\text{Fe} + 2\\text{H}^+ \\to \\text{Fe}^{2+} + \\text{H}_2$ ($n = 2$); $E^\\circ_{\\text{cell}} = 0.00 - (-0.44) = +0.44\\text{ V}$; $Q = \\dfrac{[\\text{Fe}^{2+}]}{[\\text{H}^+]^2} = \\dfrac{10^{-3}}{(10^{-2})^2} = 10$.',
    steps: [
      {
        label: 'Cell EMF',
        marks: '1M',
        content:
          '$E^\\circ_{\\text{cell}} = +0.44\\text{ V}$ ($n = 2$); $E_{\\text{cell}} = 0.44 - \\dfrac{0.059}{2}\\log\\dfrac{10^{-3}}{(10^{-2})^2} = 0.44 - 0.0295\\log(10) = +0.4105\\text{ V}$',
      },
      {
        label: 'Non-Standard Gibbs Energy',
        marks: '1M',
        content:
          '$\\Delta_r G = -nFE_{\\text{cell}} = -2 \\times 96500 \\times 0.4105 = -79,227\\text{ J mol}^{-1} = -79.23\\text{ kJ mol}^{-1}$',
      },
      {
        label: 'Equilibrium Constant',
        marks: '1M',
        content: '$\\log K_c = \\dfrac{nE^\\circ_{\\text{cell}}}{0.059} = \\dfrac{2 \\times 0.44}{0.059} = 14.92$',
      },
    ],
    finalAnswer: '(a) $+0.4105\\text{ V}$; (b) $\\Delta_r G = -79.23\\text{ kJ mol}^{-1}$; (c) $\\log K_c = 14.92$',
  },
  {
    id: 'q53',
    number: 53,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Four-Step Bridge: Cell Constant ($G^*$) $\\to \\kappa \\to \\Lambda_m \\to \\alpha \\to K_a$',
    badge: 'CBSE 3M HOTS · NEET & JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'A conductivity cell filled with $0.1\\text{ M KCl}$ ($\\kappa = 1.29 \\times 10^{-2}\\text{ S cm}^{-1}$) has resistance $R = 100\\ \\Omega$. When filled with $0.02\\text{ M}$ methanoic acid ($\\text{HCOOH}$), its resistance is $1600\\ \\Omega$. Given $\\lambda^\\circ(\\text{H}^+) = 349.6\\text{ S cm}^2\\text{ mol}^{-1}$ and $\\lambda^\\circ(\\text{HCOO}^-) = 54.6\\text{ S cm}^2\\text{ mol}^{-1}$, calculate (a) $\\Lambda_m$, (b) degree of dissociation $\\alpha$, and (c) dissociation constant $K_a$ of methanoic acid.',
    hint1Formula:
      'Follow the 4-link chain: $G^* = R_{\\text{KCl}}\\kappa_{\\text{KCl}} \\to \\kappa_{\\text{acid}} = \\dfrac{G^*}{R_{\\text{acid}}} \\to \\Lambda_m = \\dfrac{\\kappa \\times 1000}{c} \\to \\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ} \\to K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}$.',
    hint2Setup:
      '$G^* = 100 \\times 1.29 \\times 10^{-2} = 1.29\\text{ cm}^{-1}$; $\\Lambda_m^\\circ(\\text{HCOOH}) = 349.6 + 54.6 = 404.2\\text{ S cm}^2\\text{ mol}^{-1}$.',
    steps: [
      {
        label: 'Cell Constant & Molar Conductivity',
        marks: '1M',
        content:
          '$G^* = 1.29\\text{ cm}^{-1} \\implies \\kappa = \\dfrac{1.29}{1600} = 8.0625 \\times 10^{-4}\\text{ S cm}^{-1} \\implies \\Lambda_m = \\dfrac{8.0625 \\times 10^{-4} \\times 1000}{0.02} = 40.31\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
      {
        label: 'Limiting Molar Conductivity & α',
        marks: '1M',
        content:
          '$\\Lambda_m^\\circ = 349.6 + 54.6 = 404.2\\text{ S cm}^2\\text{ mol}^{-1} \\implies \\alpha = \\dfrac{40.31}{404.2} = 0.0997$ ($9.97\\%$)',
      },
      {
        label: 'Dissociation Constant Ka',
        marks: '1M',
        content:
          '$K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.02 \\times (0.0997)^2}{1 - 0.0997} = 2.21 \\times 10^{-4}\\text{ mol L}^{-1}$',
      },
    ],
    finalAnswer:
      '(a) $40.31\\text{ S cm}^2\\text{ mol}^{-1}$; (b) $\\alpha = 0.0997$ ($9.97\\%$); (c) $K_a = 2.21 \\times 10^{-4}\\text{ mol L}^{-1}$',
  },
  {
    id: 'q54',
    number: 54,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: "Faraday's First Law — Electroplating Time for Target Coating Thickness",
    badge: 'JEE Main PYQ · CBSE HOTS',
    marks: 3,
    isHots: true,
    question:
      'A metal surface of area $80\\text{ cm}^2$ is to be electroplated with silver ($\\text{Ag}$, $M = 108\\text{ g mol}^{-1}$, density $\\rho = 10.5\\text{ g cm}^{-3}$) to a uniform thickness of $0.005\\text{ cm}$ using a current of $3.0\\text{ A}$ through aqueous $\\text{AgNO}_3$. Calculate the time required ($F = 96500\\text{ C mol}^{-1}$).',
    diagramId: 'q54-plating',
    diagramPlacement: 'question',
    hint1Formula:
      'Find the volume of the silver layer ($V = \\text{Area} \\times \\text{thickness}$), multiply by density to get mass $m = V \\cdot \\rho$, then apply Faraday\'s first law $m = \\dfrac{M \\cdot I \\cdot t}{n \\cdot F}$ ($n = 1$ for $\\text{Ag}^+$).',
    hint2Setup:
      '$V = 80 \\times 0.005 = 0.40\\text{ cm}^3 \\implies m = 0.40 \\times 10.5 = 4.20\\text{ g}$; compute $Q = \\dfrac{4.20}{108} \\times 96500$ and divide by $I = 3.0\\text{ A}$.',
    steps: [
      {
        label: 'Mass of Silver Required',
        marks: '1M',
        content:
          '$V = A \\times \\text{thickness} = 80 \\times 0.005 = 0.40\\text{ cm}^3 \\implies m = V \\cdot \\rho = 0.40 \\times 10.5 = 4.20\\text{ g}$',
      },
      {
        label: 'Charge & Time Required',
        marks: '2M',
        content:
          'For $\\text{Ag}^+ + e^- \\to \\text{Ag}$ ($n = 1$), $Q = \\dfrac{4.20}{108} \\times 96500 = 3752.8\\text{ C} \\implies t = \\dfrac{3752.8}{3.0} = 1251\\text{ s}$ ($20.85\\text{ min}$)',
      },
    ],
    finalAnswer: '$1251\\text{ s}$ ($20.85\\text{ min}$)',
  },
  {
    id: 'q55',
    number: 55,
    chapterNumber: 2,
    chapterTitle: 'Electrochemistry',
    title: 'Debye–Hückel–Onsager Strong Electrolyte Equation ($\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$)',
    badge: 'NCERT Eq. 2.23 · JEE Main & CBSE HOTS',
    marks: 2,
    isHots: true,
    question:
      'For aqueous $\\text{KCl}$ at $298\\text{ K}$, the molar conductivity is $141.3\\text{ S cm}^2\\text{ mol}^{-1}$ at $c_1 = 0.01\\text{ M}$ and $132.8\\text{ S cm}^2\\text{ mol}^{-1}$ at $c_2 = 0.04\\text{ M}$. Using the Debye–Hückel–Onsager equation $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$, determine (a) the constant $A$ and (b) the limiting molar conductivity $\\Lambda_m^\\circ$.',
    diagramId: 'q55-onsager',
    diagramPlacement: 'question',
    hint1Formula:
      'Substitute both $(\\sqrt{c}, \\Lambda_m)$ pairs into $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$ and subtract the two linear equations to solve for slope constant $A$ and y-intercept $\\Lambda_m^\\circ$.',
    hint2Setup:
      '$\\sqrt{0.01} = 0.1$ and $\\sqrt{0.04} = 0.2$, giving $141.3 = \\Lambda_m^\\circ - 0.1A$ and $132.8 = \\Lambda_m^\\circ - 0.2A$.',
    steps: [
      {
        label: 'Simultaneous Equations',
        marks: '1M',
        content:
          '$\\sqrt{0.01} = 0.1$ and $\\sqrt{0.04} = 0.2 \\implies 141.3 = \\Lambda_m^\\circ - 0.1A$ and $132.8 = \\Lambda_m^\\circ - 0.2A$',
      },
      {
        label: 'Solving for A & Limiting Molar Conductivity',
        marks: '1M',
        content:
          'Subtracting gives $8.5 = 0.1A \\implies A = 85\\text{ S cm}^2\\text{ mol}^{-1}\\text{ (mol L}^{-1})^{-1/2}$; $\\Lambda_m^\\circ = 141.3 + 0.1(85) = 149.8\\text{ S cm}^2\\text{ mol}^{-1}$',
      },
    ],
    finalAnswer:
      '(a) $A = 85\\text{ S cm}^2\\text{ mol}^{-1}\\text{ (mol L}^{-1})^{-1/2}$; (b) $\\Lambda_m^\\circ = 149.8\\text{ S cm}^2\\text{ mol}^{-1}$',
  },

  // =========================================================================
  // HIGH-DIFFICULTY (HOTS) — CHAPTER 3: CHEMICAL KINETICS (Q56 – Q60)
  // =========================================================================
  {
    id: 'q56',
    number: 56,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Gas Kinetics with $2 \\to 3$ Stoichiometry Trap',
    badge: 'NCERT Ex. 3.21 · CBSE 3M HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'For the first-order thermal decomposition $2\\text{N}_2\\text{O}_5(g) \\to 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$ at constant volume, the initial pressure is $p_i = 0.50\\text{ atm}$ and the total pressure after $100\\text{ s}$ is $p_t = 0.512\\text{ atm}$. Calculate the rate constant $k$ ($\\log 1.0504 = 0.0214$).',
    hint1Formula:
      'Do NOT blindly use $2p_i - p_t$ (that applies only to $1 \\to 2$ reactions). Build an ICE pressure table for $2\\text{N}_2\\text{O}_5 \\to 2\\text{N}_2\\text{O}_4 + \\text{O}_2$ with pressure drop $2x$ to derive $p_{\\text{N}_2\\text{O}_5} = 3p_i - 2p_t$.',
    hint2Setup:
      '$p_t = (p_i - 2x) + 2x + x = p_i + x \\implies x = p_t - p_i = 0.012\\text{ atm}$; therefore $p_{\\text{N}_2\\text{O}_5} = 0.50 - 2(0.012) = 0.476\\text{ atm}$.',
    steps: [
      {
        label: 'ICE Pressure Derivation',
        marks: '1½M',
        content:
          'If $2x$ of $\\text{N}_2\\text{O}_5$ decomposes, $p_t = (p_i - 2x) + 2x + x = p_i + x \\implies x = p_t - p_i$. Thus $p_{\\text{N}_2\\text{O}_5} = p_i - 2x = 3p_i - 2p_t = 3(0.50) - 2(0.512) = 0.476\\text{ atm}$',
      },
      {
        label: 'Rate Constant',
        marks: '1½M',
        content:
          '$k = \\dfrac{2.303}{100}\\log\\dfrac{0.50}{0.476} = 0.02303 \\times \\log(1.0504) = 0.02303 \\times 0.0214 = 4.93 \\times 10^{-4}\\text{ s}^{-1}$',
      },
    ],
    finalAnswer: '$k = 4.93 \\times 10^{-4}\\text{ s}^{-1}$',
  },
  {
    id: 'q57',
    number: 57,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: "Pseudo-First-Order Ester Hydrolysis — Average Rate & Verifying Constant $k'$",
    badge: 'NCERT Ex. 3.9 · CBSE 3M HOTS',
    marks: 3,
    isHots: true,
    question:
      'In the pseudo-first-order hydrolysis of an ester in water, the ester concentration is $0.55\\text{ mol L}^{-1}$ at $t = 0\\text{ s}$, $0.31\\text{ mol L}^{-1}$ at $t = 30\\text{ s}$, and $0.17\\text{ mol L}^{-1}$ at $t = 60\\text{ s}$. Calculate (a) the average rate of reaction between the time interval $30\\text{ s}$ to $60\\text{ s}$, and (b) the pseudo-first-order rate constant $k\'$ for the hydrolysis ($\\log 1.774 = 0.2490$, $\\log 3.235 = 0.5099$).',
    diagramId: 'q57-table',
    diagramPlacement: 'question',
    hint1Formula:
      'Average rate is $-\\dfrac{C_2 - C_1}{t_2 - t_1}$. For part (b), evaluate $k\' = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}$ at both $t = 30\\text{ s}$ and $t = 60\\text{ s}$ to verify constancy and take their mean.',
    hint2Setup:
      '$\\Delta C = 0.17 - 0.31 = -0.14\\text{ M}$ over $\\Delta t = 30\\text{ s}$; $\\dfrac{0.55}{0.31} = 1.774$ and $\\dfrac{0.55}{0.17} = 3.235$.',
    steps: [
      {
        label: 'Average Rate (30 s to 60 s)',
        marks: '1M',
        content:
          '$\\text{Average Rate} = -\\dfrac{0.17 - 0.31}{60 - 30} = \\dfrac{0.14}{30} = 4.67 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$',
      },
      {
        label: "Pseudo-First-Order Constant k'",
        marks: '2M',
        content:
          '$k_1\' = \\dfrac{2.303}{30}\\log\\dfrac{0.55}{0.31} = \\dfrac{2.303 \\times 0.2490}{30} = 1.91 \\times 10^{-2}\\text{ s}^{-1}$; $k_2\' = \\dfrac{2.303}{60}\\log\\dfrac{0.55}{0.17} = \\dfrac{2.303 \\times 0.5099}{60} = 1.96 \\times 10^{-2}\\text{ s}^{-1} \\implies \\text{Mean } k\' = 1.94 \\times 10^{-2}\\text{ s}^{-1}$',
      },
    ],
    finalAnswer: "(a) $4.67 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$; (b) $k' = 1.94 \\times 10^{-2}\\text{ s}^{-1}$",
  },
  {
    id: 'q58',
    number: 58,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Reverse Arrhenius Equation — Solving for Unknown Temperature $T_2$',
    badge: 'NCERT Ex. 3.28 · CBSE 3M HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'The decomposition of $A$ into product has rate constant $k_1 = 4.5 \\times 10^3\\text{ s}^{-1}$ at $10^\\circ\\text{C}$ and activation energy $E_a = 60\\text{ kJ mol}^{-1}$. At what temperature would the rate constant be $k_2 = 1.5 \\times 10^4\\text{ s}^{-1}$? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\log 3.333 = 0.5229$)',
    hint1Formula:
      'Use the separated reciprocal form $\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$ with $T_1$ in Kelvin ($283\\text{ K}$) and $E_a$ in $\\text{J mol}^{-1}$ ($60,000\\text{ J mol}^{-1}$).',
    hint2Setup:
      '$\\dfrac{k_2}{k_1} = \\dfrac{1.5 \\times 10^4}{4.5 \\times 10^3} = 3.333$ and $\\dfrac{E_a}{2.303 R} = \\dfrac{60000}{19.147} = 3133.6\\text{ K}$; isolate $\\dfrac{1}{T_2}$ before inverting.',
    steps: [
      {
        label: 'Arrhenius Setup',
        marks: '1M',
        content:
          '$T_1 = 283\\text{ K}$, $\\dfrac{k_2}{k_1} = 3.333 \\implies 0.5229 = \\dfrac{60000}{2.303 \\times 8.314}\\left(\\dfrac{1}{283} - \\dfrac{1}{T_2}\\right)$',
      },
      {
        label: 'Solving for T2',
        marks: '2M',
        content:
          '$\\dfrac{1}{283} - \\dfrac{1}{T_2} = \\dfrac{0.5229}{3133.6} = 1.669 \\times 10^{-4} \\implies \\dfrac{1}{T_2} = 3.5336 \\times 10^{-3} - 0.1669 \\times 10^{-3} = 3.3667 \\times 10^{-3} \\implies T_2 = 297\\text{ K}$ ($24^\\circ\\text{C}$)',
      },
    ],
    finalAnswer: '$297\\text{ K}$ ($24^\\circ\\text{C}$)',
  },
  {
    id: 'q59',
    number: 59,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'Equal Time for Different Fractional Completions at Two Temperatures — $E_a$',
    badge: 'NCERT Ex. 3.29 · CBSE 3M HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'The time required for $10\\%$ completion of a first-order reaction at $298\\text{ K}$ is equal to the time required for $25\\%$ completion at $308\\text{ K}$. Calculate the activation energy $E_a$ of the reaction ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\log 1.111 = 0.0458$, $\\log 1.333 = 0.1249$, $\\log 2.727 = 0.4357$).',
    hint1Formula:
      'Equate the first-order time expressions at both temperatures ($t_{10\\%}$ at $298\\text{ K}$ and $t_{25\\%}$ at $308\\text{ K}$) to obtain the ratio $\\dfrac{k_{308}}{k_{298}}$, then plug that ratio into the two-temperature Arrhenius equation.',
    hint2Setup:
      '$\\dfrac{2.303}{k_{298}}\\log\\dfrac{100}{90} = \\dfrac{2.303}{k_{308}}\\log\\dfrac{100}{75} \\implies \\dfrac{k_{308}}{k_{298}} = \\dfrac{\\log 1.333}{\\log 1.111} = \\dfrac{0.1249}{0.0458} = 2.727$.',
    steps: [
      {
        label: 'Rate Constant Ratio',
        marks: '1½M',
        content:
          'Equating $t = \\dfrac{2.303}{k_{298}}\\log\\dfrac{100}{90} = \\dfrac{2.303}{k_{308}}\\log\\dfrac{100}{75}$ gives $\\dfrac{k_{308}}{k_{298}} = \\dfrac{0.1249}{0.0458} = 2.727$',
      },
      {
        label: 'Activation Energy',
        marks: '1½M',
        content:
          '$\\log(2.727) = \\dfrac{E_a}{2.303 \\times 8.314}\\left[\\dfrac{308 - 298}{298 \\times 308}\\right] \\implies E_a = \\dfrac{0.4357 \\times 19.147 \\times 91784}{10} = 76,570\\text{ J mol}^{-1} = 76.57\\text{ kJ mol}^{-1}$',
      },
    ],
    finalAnswer: '$E_a = 76.57\\text{ kJ mol}^{-1}$',
  },
  {
    id: 'q60',
    number: 60,
    chapterNumber: 3,
    chapterTitle: 'Chemical Kinetics',
    title: 'First-Order Non-Integer Half-Life (Antilog) & Time for $80\\%$ Decomposition',
    badge: 'NCERT Ex. 3.22 Extended · CBSE HOTS · JEE Main PYQ',
    marks: 3,
    isHots: true,
    question:
      'Acid hydrolysis of sucrose is a first-order reaction with half-life $t_{1/2} = 3.00\\text{ hours}$. Calculate (a) the fraction of sucrose remaining after $8\\text{ hours}$ and (b) the time required for $80\\%$ decomposition of sucrose ($\\text{antilog}(0.8024) = 6.345$, $\\log 5 = 0.6990$).',
    hint1Formula:
      'Because $8\\text{ hours}$ is not an integer multiple of $3.00\\text{ hours}$, find $k = \\dfrac{0.693}{t_{1/2}}$, compute $\\log\\dfrac{[R]_0}{[R]} = \\dfrac{k t}{2.303}$, take the antilog, and invert for $\\dfrac{[R]}{[R]_0}$. For part (b), $80\\%$ decomposed leaves $20\\%$ remaining.',
    hint2Setup:
      '$k = \\dfrac{0.693}{3.00} = 0.231\\text{ h}^{-1}$; at $t = 8\\text{ h}$, $\\log\\dfrac{[R]_0}{[R]} = \\dfrac{0.231 \\times 8}{2.303} = 0.8024$.',
    steps: [
      {
        label: 'Rate Constant & Fraction Left (8 h)',
        marks: '2M',
        content:
          '$k = \\dfrac{0.693}{3.00} = 0.231\\text{ h}^{-1}$; $\\log\\dfrac{[R]_0}{[R]} = \\dfrac{0.231 \\times 8}{2.303} = 0.8024 \\implies \\dfrac{[R]_0}{[R]} = 6.345 \\implies \\text{Fraction left} = \\dfrac{1}{6.345} = 0.158$ ($15.8\\%$)',
      },
      {
        label: 'Time for 80% Decomposition',
        marks: '1M',
        content:
          'For $80\\%$ decomposition ($20\\%$ remaining), $t_{80\\%} = \\dfrac{2.303}{0.231}\\log\\dfrac{100}{20} = \\dfrac{2.303 \\times 0.6990}{0.231} = 6.97\\text{ hours}$',
      },
    ],
    finalAnswer: '(a) $0.158$ ($15.8\\%$); (b) $6.97\\text{ hours}$',
  },
];
