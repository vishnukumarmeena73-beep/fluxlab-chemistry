import { ChapterData } from '../types/chemistry';

export const WING_11_CHAPTERS: ChapterData[] = [
  {
    id: 'c11-ch1',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 1,
    title: 'Some Basic Concepts of Chemistry',
    subtitle:
      'Laws of chemical combination, significant figures, Avogadro mole hub, empirical & molecular formulas, limiting reagent stoichiometry, and concentration terms',
    accessionCode: 'ACC. XI.01 · QUANTITATIVE FOUNDATIONS',
    linkedSpecimenId: 'titration-lab',
    diagramType: 'mole-stoichiometry',
    headerMeta: [
      'CBSE Class XI Foundation',
      '5 Core Modules',
      '2 Visual Plates',
      'Mole Hub & Limiting Reagent',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'law of conservation of mass',
      'definite proportions',
      'multiple proportions',
      'Gay-Lussac’s law',
      'Avogadro’s law',
      'significant figures',
      'scientific notation',
      'unified mass',
      'Avogadro constant',
      'molar mass',
      'empirical formula',
      'molecular formula',
      'limiting reagent',
      'excess reagent',
      'stoichiometry',
      'molarity',
      'molality',
      'mole fraction',
      'temperature-dependent',
      'temperature-independent',
      'dilution law',
    ],
    curatorialLead:
      'One mole of any substance bridges the sub-nanometer realm of atoms and the macroscopic balance pan of the laboratory, uniting exactly $6.022 \\times 10^{23}$ elementary entities. Mastering significant figures, empirical formulas, limiting reagents, and temperature-independent concentration units builds the quantitative backbone for all of Class XI and XII chemistry.',
    sections: [
      // MODULE 01
      {
        heading: '01. Laws of Chemical Combination & Dalton’s Atomic Theory',
        prose: [
          'Every chemical reaction obeys five quantitative laws established between 1789 and 1811. These empirical regularities led John Dalton (1808) to propose that matter consists of indivisible atoms that combine in fixed whole-number ratios without being created or destroyed.',
        ],
        tables: [
          {
            title: 'Master Reference Table · Five Laws of Chemical Combination (NCERT Class XI)',
            columns: ['Law & Scientist', 'Core Statement', 'Classic NCERT Illustration'],
            rows: [
              [
                'Law of Conservation of Mass (Antoine Lavoisier, 1789)',
                'Matter can neither be created nor destroyed in a chemical reaction; total mass of reactants equals total mass of products.',
                'Burning $12\\text{ g}$ $\\text{C}$ in $32\\text{ g}$ $\\text{O}_2$ yields exactly $44\\text{ g}$ $\\text{CO}_2$.',
              ],
              [
                'Law of Definite Proportions (Joseph Proust)',
                'A given chemical compound always contains exactly the same proportion of elements by weight, regardless of its source.',
                'Natural and synthetic cupric carbonate ($\\text{CuCO}_3$) both contain $51.35\\%$ $\\text{Cu}$, $9.74\\%$ $\\text{C}$, and $38.91\\%$ $\\text{O}$.',
              ],
              [
                'Law of Multiple Proportions (John Dalton, 1803)',
                'If two elements combine to form more than one compound, the masses of one element combining with a fixed mass of the other bear a ratio of small whole numbers.',
                '$\\text{H}_2\\text{O}$ ($2\\text{ g H} : 16\\text{ g O}$) vs. $\\text{H}_2\\text{O}_2$ ($2\\text{ g H} : 32\\text{ g O}$) $\\implies$ O ratio $= 16:32 = 1:2$; similarly $\\text{CO}$ vs. $\\text{CO}_2$ gives $1:2$.',
              ],
              [
                'Gay-Lussac’s Law of Gaseous Volumes (1808)',
                'When gases combine or are produced in a chemical reaction, they do so in a simple ratio by volume provided all gases are at the same temperature and pressure.',
                '$100\\text{ mL}$ $\\text{H}_2(g) + 50\\text{ mL}$ $\\text{O}_2(g) \\rightarrow 100\\text{ mL}$ $\\text{H}_2\\text{O}(g)$ (simple volume ratio $2:1:2$).',
              ],
              [
                'Avogadro’s Law (Amedeo Avogadro, 1811)',
                'Equal volumes of all gases under the same conditions of temperature and pressure contain equal number of molecules.',
                'Explained Gay-Lussac’s volume ratios by distinguishing polyatomic molecules ($\\text{H}_2, \\text{O}_2$) from individual atoms.',
              ],
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'DALTON’S ATOMIC THEORY (1808) · CORE POSTULATES & SCOPE',
            title: 'Why Dalton Explained Mass Laws but Not Gaseous Volumes',
            body: 'Dalton postulated that matter consists of indivisible atoms, all atoms of a given element have identical mass and properties, compounds form when atoms of different elements combine in fixed ratios, and chemical reactions merely reorganise atoms. While this elegantly explained conservation, definite, and multiple proportions, it could not explain Gay-Lussac’s law of gaseous volumes until Avogadro distinguished atoms from molecules.',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · 2 MARKS',
            question:
              'Show how carbon monoxide ($\\text{CO}$) and carbon dioxide ($\\text{CO}_2$) illustrate the Law of Multiple Proportions.',
            points: [
              'In $\\text{CO}$, $12\\text{ g}$ of carbon combines with $16\\text{ g}$ of oxygen; in $\\text{CO}_2$, the same fixed mass ($12\\text{ g}$) of carbon combines with $32\\text{ g}$ of oxygen.',
              'The masses of oxygen combining with a fixed mass ($12\\text{ g}$) of carbon stand in the simple whole-number ratio $16 : 32 = 1 : 2$, verifying Dalton’s Law of Multiple Proportions.',
            ],
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Significant Figures, Scientific Notation & SI Base Units',
        prose: [
          'Experimental chemistry measurements carry inherent instrumental uncertainty. Expressing numbers in scientific notation ($N \\times 10^n$, where $1.000\\dots \\le N < 10$) and applying significant figures ensures calculated answers never claim false precision beyond the least accurate instrument reading.',
        ],
        miniCards: {
          heading: 'FIVE GOLDEN RULES FOR COUNTING SIGNIFICANT FIGURES',
          columns: 3,
          items: [
            {
              badge: 'RULE 01 · NON-ZERO DIGITS',
              title: 'All Non-Zero Digits Are Significant',
              body: 'Every digit from $1$ to $9$ counts as significant regardless of decimal placement.',
              highlight: '$285\\text{ cm} \\rightarrow 3\\text{ SF}$ · $0.25\\text{ mL} \\rightarrow 2\\text{ SF}$',
            },
            {
              badge: 'RULE 02 · LEADING ZEROS',
              title: 'Zeros Before First Non-Zero Digit Never Count',
              body: 'Leading zeros merely locate the decimal point and carry no measurement precision.',
              highlight: '$0.03 \\rightarrow 1\\text{ SF}$ · $0.0052 \\rightarrow 2\\text{ SF}$',
            },
            {
              badge: 'RULE 03 · CAPTIVE ZEROS',
              title: 'Zeros Between Non-Zero Digits Always Count',
              body: 'Any zero trapped between two non-zero digits is strictly significant.',
              highlight: '$2.005 \\rightarrow 4\\text{ SF}$ · $5005 \\rightarrow 4\\text{ SF}$',
            },
            {
              badge: 'RULE 04 · TRAILING ZEROS',
              title: 'Right-End Zeros Count Only After a Decimal Point',
              body: 'Trailing zeros to the right of a decimal point are significant; without a decimal, use scientific notation to remove ambiguity.',
              highlight: '$0.200\\text{ g} \\rightarrow 3\\text{ SF}$ · $1.00 \\times 10^2 \\rightarrow 3\\text{ SF}$',
            },
            {
              badge: 'RULE 05 · EXACT NUMBERS',
              title: 'Counted Objects Have Infinite Significant Figures',
              body: 'Exact integers like $2$ balls, $20$ eggs, or defined constants ($1\\text{ m} = 100\\text{ cm}$) never limit significant figures in calculations.',
              highlight: '$2\\text{ balls} = 2.000\\dots \\rightarrow \\infty\\text{ SF}$',
            },
            {
              badge: 'ARITHMETIC RULE',
              title: 'Add/Subtract vs. Multiply/Divide',
              body: 'For addition & subtraction, match the least number of decimal places. For multiplication & division, match the least number of significant figures.',
              highlight: '$12.11 + 18.0 + 1.012 = 31.1$ · $2.5 \\times 1.25 = 3.1$',
            },
          ],
        },
        tables: [
          {
            title: 'Seven Fundamental SI Base Physical Quantities & Units',
            columns: ['Base Physical Quantity', 'Quantity Symbol', 'SI Unit Name', 'Unit Symbol'],
            rows: [
              ['Length', '$l$', 'metre', '$\\text{m}$'],
              ['Mass', '$m$', 'kilogram', '$\\text{kg}$'],
              ['Time', '$t$', 'second', '$\\text{s}$'],
              ['Electric Current', '$I$', 'ampere', '$\\text{A}$'],
              ['Thermodynamic Temperature', '$T$', 'kelvin ($\\text{K} = ^\\circ\\text{C} + 273.15$)', '$\\text{K}$'],
              ['Amount of Substance', '$n$', 'mole', '$\\text{mol}$'],
              ['Luminous Intensity', '$I_v$', 'candela', '$\\text{cd}$'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Exam Trap: Precision vs. Accuracy & Ambiguous Zeros',
            warning:
              'Precision means closeness of repeated measurements to each other; Accuracy means closeness to the true value. Also, writing $100$ without a decimal point has only $1\\text{ SF}$, whereas $100.$ has $3\\text{ SF}$ and $1.00 \\times 10^2$ unambiguously communicates $3\\text{ SF}$.',
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Atomic Mass, Molecular Mass & The Mole Concept',
        prose: [
          'Because individual atoms weigh on the order of $10^{-24}\\text{ g}$, chemists define relative masses against the carbon-12 ($^{12}\\text{C}$) isotope standard. One mole is the amount of substance containing as many elementary entities as there are atoms in exactly $12\\text{ g}$ of $^{12}\\text{C}$—giving the Avogadro constant $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · UNIFIED ATOMIC MASS UNIT',
            title: 'One Unified Mass Unit ($1\\text{ u}$ or $1\\text{ amu}$)',
            body: 'One atomic mass unit is defined as a mass exactly equal to one-twelfth ($\\frac{1}{12}$) the mass of one carbon-12 ($^{12}\\text{C}$) atom.',
            equation: '1\\text{ u} = \\frac{1}{12} \\times \\text{Mass of one } ^{12}\\text{C atom} = 1.66056 \\times 10^{-24}\\text{ g}',
          },
        ],
        formulaCards: [
          {
            heading: 'STACKED MOLE CONCEPT & AVERAGE ATOMIC MASS FORMULAS',
            items: [
              {
                label: 'Average Atomic Mass (Isotopic Abundance Weighted)',
                latex: '\\text{Average Atomic Mass} = \\frac{\\sum (\\%\\text{ Abundance}_i \\times \\text{Isotopic Mass}_i)}{100}',
                units: 'u (e.g., $\\text{Cl} = 35.5\\text{ u}$, $\\text{C} = 12.011\\text{ u}$)',
              },
              {
                label: 'Moles from Given Mass ($w$) & Molar Mass ($M$)',
                latex: 'n = \\frac{\\text{Given Mass } (w)}{\\text{Molar Mass } (M)}',
                units: 'mol',
              },
              {
                label: 'Moles from Number of Particles ($N$)',
                latex: 'n = \\frac{N}{N_A}, \\qquad N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}',
                units: 'mol',
              },
              {
                label: 'Moles of Ideal Gas at STP',
                latex: 'n = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}\\;(1\\text{ atm},\\ 273\\text{ K}) \\quad\\text{or}\\quad \\frac{V_{\\text{STP}}}{22.7\\text{ L}}\\;(1\\text{ bar},\\ 273.15\\text{ K})',
                units: 'mol (gases only)',
                note: 'Never apply the $22.4\\text{ L}$ / $22.7\\text{ L}$ molar volume formula to liquids (like $\\text{H}_2\\text{O}(l)$) or solids!',
              },
            ],
            variableLegend: [
              { symbol: 'n', meaning: 'Number of moles of substance', unit: 'mol' },
              { symbol: 'w,\\ M', meaning: 'Sample mass in grams and molar mass in $\\text{g mol}^{-1}$', unit: 'g, g mol⁻¹' },
              { symbol: 'N_A', meaning: 'Avogadro constant ($6.02214076 \\times 10^{23}$)', unit: 'mol⁻¹' },
            ],
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Percentage Composition, Empirical & Molecular Formula',
        prose: [
          'The empirical formula expresses the simplest whole-number ratio of atoms present in a compound (e.g., $\\text{CH}_2\\text{O}$ for glucose), whereas the molecular formula reveals the exact number of each type of atom in one molecule ($\\text{C}_6\\text{H}_{12}\\text{O}_6$). Determining both from elemental mass-percentage data is a guaranteed 3-mark Class XI numerical.',
        ],
        formulaCards: [
          {
            heading: 'PERCENTAGE COMPOSITION & EMPIRICAL-TO-MOLECULAR BRIDGE',
            items: [
              {
                label: 'Mass Percentage of an Element in a Compound',
                latex: '\\text{Mass }\\%\\text{ of Element} = \\frac{\\text{Mass of that element in } 1\\text{ mol compound}}{\\text{Molar mass of compound}} \\times 100',
                units: '%',
              },
              {
                label: 'Whole-Number Multiplier ($n$) & Molecular Formula',
                latex: 'n = \\frac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}}, \\qquad \\text{Molecular Formula} = n \\times \\text{Empirical Formula}',
                units: 'n is a positive integer (1, 2, 3, …)',
                note: 'When vapour density ($\\text{VD}$) is given instead of molar mass, use $\\text{Molar Mass} = 2 \\times \\text{Vapour Density}$.',
              },
            ],
          },
        ],
        tables: [
          {
            title: '4-Step Board Table Method · Empirical Formula Walkthrough (C = 24.27%, H = 4.07%, Cl = 71.65%)',
            columns: [
              'Element',
              'Step 1: Mass in $100\\text{ g}$',
              'Step 2: Moles ($\\frac{\\text{Mass}}{\\text{Atomic Mass}}$)',
              'Step 3: Divide by Smallest ($2.021$)',
              'Step 4: Simplest Whole Ratio',
            ],
            rows: [
              ['Carbon ($\\text{C}$)', '$24.27\\text{ g}$', '$\\frac{24.27}{12.01} = 2.021$', '$\\frac{2.021}{2.021} = 1.00$', '$1$'],
              ['Hydrogen ($\\text{H}$)', '$4.07\\text{ g}$', '$\\frac{4.07}{1.008} = 4.038$', '$\\frac{4.038}{2.021} = 2.00$', '$2$'],
              ['Chlorine ($\\text{Cl}$)', '$71.65\\text{ g}$', '$\\frac{71.65}{35.453} = 2.021$', '$\\frac{2.021}{2.021} = 1.00$', '$1$'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Fractional Ratio Trap (e.g., 1 : 1.5 or 1 : 1.33)',
            warning:
              'Never round a Step-3 ratio like $1.5$ up to $2$ or $1.33$ down to $1$! Multiply ALL elements in the row by $2$ (for $.5$) or by $3$ (for $.33$ / $.67$) to obtain the true smallest whole-number ratio (e.g., $\\text{Fe}:\\text{O} = 1:1.5 \\xrightarrow{\\times 2} \\text{Fe}_2\\text{O}_3$).',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Stoichiometry, Limiting Reagent & Concentration Terms',
        prose: [
          'Stoichiometry uses balanced chemical equations to connect moles, masses, and gas volumes of reactants and products. When reactants are mixed in non-stoichiometric proportions, the reactant that runs out completely first is the limiting reagent—it strictly controls the maximum theoretical yield of every product.',
        ],
        tables: [
          {
            title: 'Master Concentration Terms & Solution Formula Table (CBSE High-Yield)',
            columns: ['Concentration Term', 'Stacked KaTeX Formula', 'Unit', 'Temperature Effect'],
            rows: [
              [
                'Mass Percent ($w/w$)',
                '$\\text{Mass }\\% = \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100$',
                '$\\text{\\%}$',
                'Temperature-independent',
              ],
              [
                'Mole Fraction ($x$)',
                '$x_A = \\frac{n_A}{n_A + n_B}, \\quad x_A + x_B = 1$',
                'Dimensionless',
                'Temperature-independent',
              ],
              [
                'Molarity ($M$)',
                '$M = \\frac{n_{\\text{solute}}}{V_{\\text{solution (L)}}} = \\frac{w_B \\times 1000}{M_B \\times V_{\\text{mL}}}$',
                '$\\text{mol L}^{-1}$ ($\\text{M}$)',
                'Temperature-dependent (volume changes with $T$)',
              ],
              [
                'Molality ($m$)',
                '$m = \\frac{n_{\\text{solute}}}{w_{\\text{solvent (kg)}}} = \\frac{w_B \\times 1000}{M_B \\times w_{\\text{solvent (g)}}}$',
                '$\\text{mol kg}^{-1}$ ($\\text{m}$)',
                'Temperature-independent (mass invariant)',
              ],
              [
                'Dilution Law & Density Shortcut',
                '$M_1 V_1 = M_2 V_2, \\qquad M = \\frac{10 \\times (\\%\\ w/w) \\times d}{M_{\\text{solute}}}$',
                '$\\text{M}$ ($d$ in $\\text{g mL}^{-1}$)',
                'Valid at constant temperature',
              ],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Exam Trap Alert: Molarity vs. Molality Temperature Sensitivity',
            warning:
              'Molarity ($M$) changes with temperature because it depends on solution volume, which expands on heating ($V \\uparrow \\implies M \\downarrow$). Molality ($m$) and Mole Fraction ($x$) depend exclusively on mass and remain strictly temperature-independent!',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · 2 MARKS',
            question:
              'Why is a $1\\text{ M}$ aqueous solution more concentrated than a $1\\text{ m}$ aqueous solution of the same solute?',
            points: [
              'A $1\\text{ M}$ aqueous solution contains $1\\text{ mole}$ of solute in $1000\\text{ mL}$ of total solution, which means the volume (and mass) of solvent water present is strictly less than $1000\\text{ g}$.',
              'A $1\\text{ m}$ aqueous solution contains $1\\text{ mole}$ of solute dissolved in a full $1000\\text{ g}$ of pure solvent water. Since the same $1\\text{ mole}$ is packed into less solvent in $1\\text{ M}$, the $1\\text{ M}$ solution is more concentrated.',
            ],
          },
        ],
      },
    ],
    examinerChecklist: [
      'Did you convert all masses to grams ($\\text{kg} \\to \\text{g}$) and volumes to litres ($\\text{mL} \\to \\text{L}$) before substituting into mole or molarity formulas?',
      'In Limiting Reagent problems, did you divide available moles by each reactant’s balanced stoichiometric coefficient to identify the smallest ratio first?',
      'In Empirical Formula tables, did you check for fractional ratios like $1.5$ or $1.33$ and multiply the entire row by $2$ or $3$ instead of rounding carelessly?',
      'In Molality calculations, did you use the mass of PURE SOLVENT ($w_{\\text{solution}} - w_{\\text{solute}}$) in kg in the denominator—not total solution mass?',
      'Did you state final units ($\\text{g mol}^{-1}$, $\\text{mol L}^{-1}$, $\\text{mol kg}^{-1}$) and round to proper significant figures?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'Five laws of chemical combination: Conservation of Mass (Lavoisier), Definite Proportions (Proust), Multiple Proportions (Dalton), Gaseous Volumes (Gay-Lussac), and Avogadro’s Law.',
        'One mole $= 6.022 \\times 10^{23}$ entities $= \\text{Molar mass in g} = 22.4\\text{ L}$ gas at $1\\text{ atm}, 273\\text{ K}$ ($22.7\\text{ L}$ at $1\\text{ bar}, 273.15\\text{ K}$).',
        'Limiting reagent is consumed completely first and governs total product mass; excess reagent remains partly unreacted.',
        'Molality ($m$), Mole Fraction ($x$), and Mass % are temperature-independent; Molarity ($M$) decreases as temperature increases.',
      ],
      definitions: [
        {
          term: 'Law of Multiple Proportions',
          text: 'When two elements form more than one compound, the masses of one element combining with a fixed mass of the other bear a simple whole-number ratio (e.g., $\\text{H}_2\\text{O}$ & $\\text{H}_2\\text{O}_2$, O ratio $1:2$).',
        },
        {
          term: 'Limiting Reagent',
          text: 'The reactant present in the least stoichiometric amount that is completely exhausted first and limits the amount of product formed.',
        },
        {
          term: 'Empirical vs. Molecular Formula',
          text: 'Empirical formula shows the simplest whole-number ratio of atoms; Molecular formula $= n \\times \\text{Empirical Formula}$ shows exact atom counts.',
          latex: 'n = \\frac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}}',
        },
      ],
      formulas: [
        {
          label: 'Mole Hub Equations',
          latex: 'n = \\frac{w}{M} = \\frac{N}{6.022 \\times 10^{23}} = \\frac{V_{\\text{STP (L)}}}{22.4} = M \\times V_{\\text{(L)}}',
          note: 'Use $22.7\\text{ L}$ at IUPAC STP ($1\\text{ bar}, 273.15\\text{ K}$).',
        },
        {
          label: 'Molarity, Molality & Density Bridge',
          latex: 'M = \\frac{10 \\times (\\%\\ w/w) \\times d}{M_{\\text{solute}}}, \\qquad m = \\frac{1000 M}{1000 d - M \\cdot M_{\\text{solute}}}',
          note: 'Here $d$ is solution density in $\\text{g mL}^{-1}$.',
        },
        {
          label: 'Dilution Law',
          latex: 'M_1 V_1 = M_2 V_2',
          note: 'Moles of solute remain unchanged on adding pure solvent.',
        },
      ],
      comparisonTable: {
        title: 'Molarity ($M$) vs. Molality ($m$) Quick Distinction',
        columns: ['Criterion', 'Molarity ($M$)', 'Molality ($m$)'],
        rows: [
          ['Denominator', 'Volume of solution in Litres ($\\text{L}$)', 'Mass of pure solvent in Kilograms ($\\text{kg}$)'],
          ['SI Unit', '$\\text{mol L}^{-1}$ ($\\text{M}$)', '$\\text{mol kg}^{-1}$ ($\\text{m}$)'],
          ['Effect of Heating', 'Decreases (temperature-dependent)', 'Unchanged (temperature-independent)'],
        ],
      },
      examPointers: [
        {
          title: 'Addition vs. Multiplication Significant Figures',
          detail:
            'In addition/subtraction, round to the fewest decimal places; in multiplication/division, round to the fewest total significant figures.',
        },
        {
          title: 'Ethanol Mole Fraction to Molarity (NCERT 1.29)',
          detail:
            'Assume $1\\text{ L}$ of dilute aqueous solution $\\approx 1000\\text{ g}$ water ($55.55\\text{ mol}$), then solve $x = \\frac{n}{n + 55.55}$ for $n$ directly.',
        },
      ],
    },
    deepDives: [
      {
        title: 'Why Molality & Mole Fraction Are Preferred Over Molarity in Thermodynamics',
        tag: 'THERMODYNAMIC DERIVATION',
        explanation:
          'Liquid volume expands with rising temperature due to thermal expansion ($V \\propto T$), causing Molarity ($\\text{mol L}^{-1}$) to decrease on heating even when no solute is lost. Mass, however, is invariant with temperature.',
        equations: [
          'm = \\frac{w_B \\times 1000}{M_B \\times w_A(\\text{g})}',
          'M = \\frac{10 \\times (\\%\\ w/w) \\times d}{M_{\\text{solute}}}',
        ],
        keyTakeaway:
          'Always use molality ($m$) and mole fraction ($x$) for colligative properties across varying temperatures.',
      },
    ],
    ncertSolutions: [
      {
        id: 'c11-1-q1',
        questionNumber: 'NCERT EXAMPLE 1.2',
        badgeTag: '★ #1 Most-Repeated 3-Mark',
        question:
          'A compound contains $4.07\\%$ hydrogen, $24.27\\%$ carbon, and $71.65\\%$ chlorine. Its molar mass is $98.96\\text{ g mol}^{-1}$. What are its empirical and molecular formulas?',
        solutionSteps: [
          'Given: $\\%\\text{ H} = 4.07\\%$, $\\%\\text{ C} = 24.27\\%$, $\\%\\text{ Cl} = 71.65\\%$; Molar mass $= 98.96\\text{ g mol}^{-1}$. Assume $100\\text{ g}$ of compound so percentages equal masses in grams.',
          'Convert masses to moles: $n_{\\text{H}} = \\frac{4.07}{1.008} = 4.04\\text{ mol}$; $n_{\\text{C}} = \\frac{24.27}{12.01} = 2.021\\text{ mol}$; $n_{\\text{Cl}} = \\frac{71.65}{35.453} = 2.021\\text{ mol}$.',
          'Divide each mole value by the smallest ($2.021$): $\\text{H} = \\frac{4.04}{2.021} = 2$; $\\text{C} = \\frac{2.021}{2.021} = 1$; $\\text{Cl} = \\frac{2.021}{2.021} = 1$. Hence Empirical Formula $= \\text{CH}_2\\text{Cl}$.',
          'Empirical formula mass $= 12.01 + 2(1.008) + 35.453 = 49.48\\text{ g mol}^{-1}$.',
          'Find multiplier $n = \\frac{\\text{Molar mass}}{\\text{Empirical formula mass}} = \\frac{98.96}{49.48} = 2$. Therefore Molecular Formula $= 2 \\times (\\text{CH}_2\\text{Cl}) = \\text{C}_2\\text{H}_4\\text{Cl}_2$.',
        ],
        equation: '\\text{Empirical Formula} = \\text{CH}_2\\text{Cl}, \\qquad n = \\frac{98.96}{49.48} = 2 \\implies \\text{Molecular Formula} = \\text{C}_2\\text{H}_4\\text{Cl}_2',
      },
      {
        id: 'c11-1-q2',
        questionNumber: 'NCERT EXAMPLE 1.5',
        badgeTag: '★ High-Yield 3-Mark',
        question:
          '$50.0\\text{ kg}$ of $\\text{N}_2(g)$ and $10.0\\text{ kg}$ of $\\text{H}_2(g)$ are mixed to produce $\\text{NH}_3(g)$. Calculate the amount of $\\text{NH}_3(g)$ formed and identify the limiting reagent in this situation.',
        solutionSteps: [
          'Balanced equation: $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ (stoichiometric ratio $1\\text{ mol N}_2 : 3\\text{ mol H}_2 : 2\\text{ mol NH}_3$).',
          'Given masses converted to grams: $w(\\text{N}_2) = 50.0 \\times 10^3\\text{ g}$, $w(\\text{H}_2) = 10.0 \\times 10^3\\text{ g}$.',
          'Calculate moles: $n(\\text{N}_2) = \\frac{50,000\\text{ g}}{28.0\\text{ g mol}^{-1}} = 17.86 \\times 10^2\\text{ mol}$; $n(\\text{H}_2) = \\frac{10,000\\text{ g}}{2.016\\text{ g mol}^{-1}} = 4.96 \\times 10^3\\text{ mol}$.',
          'Check limiting reagent: $17.86 \\times 10^2\\text{ mol}$ of $\\text{N}_2$ requires $3 \\times 17.86 \\times 10^2 = 5.36 \\times 10^3\\text{ mol}$ of $\\text{H}_2$. Only $4.96 \\times 10^3\\text{ mol}$ of $\\text{H}_2$ is available, so $\\text{H}_2$ is the limiting reagent.',
          'Calculate $\\text{NH}_3$ formed from $\\text{H}_2$: $n(\\text{NH}_3) = \\frac{2}{3} \\times 4.96 \\times 10^3 = 3.30 \\times 10^3\\text{ mol}$. Mass $= 3.30 \\times 10^3\\text{ mol} \\times 17.0\\text{ g mol}^{-1} = 56.1 \\times 10^3\\text{ g} = 56.1\\text{ kg}$.',
        ],
        equation: '\\text{Limiting Reagent} = \\text{H}_2(g), \\qquad m(\\text{NH}_3) = 3.30 \\times 10^3 \\times 17 = 56.1\\text{ kg}',
      },
      {
        id: 'c11-1-q3',
        questionNumber: 'NCERT EXERCISE 1.6',
        badgeTag: '★ High-Yield Exam',
        question:
          'Calculate the concentration of nitric acid in moles per litre ($\\text{mol L}^{-1}$) in a sample which has a density of $1.41\\text{ g mL}^{-1}$ and the mass per cent of nitric acid in it being $69\\%$.',
        solutionSteps: [
          'Given: Mass percent of $\\text{HNO}_3 = 69\\%\\ (w/w)$, density $d = 1.41\\text{ g mL}^{-1}$. Molar mass of $\\text{HNO}_3 = 1 + 14 + 3(16) = 63\\text{ g mol}^{-1}$.',
          'In $100\\text{ g}$ of solution: mass of $\\text{HNO}_3 = 69\\text{ g} \\implies n(\\text{HNO}_3) = \\frac{69}{63} = 1.095\\text{ mol}$.',
          'Volume of $100\\text{ g}$ solution: $V = \\frac{\\text{Mass}}{\\text{Density}} = \\frac{100\\text{ g}}{1.41\\text{ g mL}^{-1}} = 70.92\\text{ mL} = 0.07092\\text{ L}$.',
          'Substitute into Molarity formula: $M = \\frac{n}{V_{\\text{L}}} = \\frac{1.095}{0.07092} = 15.44\\text{ mol L}^{-1}$ (or directly via $M = \\frac{10 \\times 69 \\times 1.41}{63} = 15.44\\text{ M}$).',
        ],
        equation: 'M = \\frac{10 \\times 69 \\times 1.41}{63} = 15.44\\text{ mol L}^{-1}\\;(15.44\\text{ M})',
      },
      {
        id: 'c11-1-q4',
        questionNumber: 'NCERT EXERCISE 1.10',
        badgeTag: '★ High-Yield Exam',
        question:
          'In $3\\text{ moles}$ of ethane ($\\text{C}_2\\text{H}_6$), calculate the following: (i) Number of moles of carbon atoms, (ii) Number of moles of hydrogen atoms, (iii) Number of molecules of ethane.',
        solutionSteps: [
          'Given: $n(\\text{C}_2\\text{H}_6) = 3\\text{ mol}$. One molecule of $\\text{C}_2\\text{H}_6$ contains $2$ carbon atoms and $6$ hydrogen atoms.',
          '(i) Number of moles of carbon atoms $= 3 \\times 2 = 6\\text{ moles of C atoms}$.',
          '(ii) Number of moles of hydrogen atoms $= 3 \\times 6 = 18\\text{ moles of H atoms}$.',
          '(iii) Number of ethane molecules $= n \\times N_A = 3 \\times 6.022 \\times 10^{23} = 1.807 \\times 10^{24}\\text{ molecules}$.',
        ],
        equation: 'n(\\text{C}) = 6\\text{ mol}, \\quad n(\\text{H}) = 18\\text{ mol}, \\quad N(\\text{C}_2\\text{H}_6) = 1.807 \\times 10^{24}\\text{ molecules}',
      },
      {
        id: 'c11-1-q5',
        questionNumber: 'NCERT EXERCISE 1.29',
        badgeTag: '★ High-Yield Exam',
        question:
          'Calculate the molarity of a solution of ethanol in water in which the mole fraction of ethanol is $0.040$ (assume the density of water to be $1\\text{ g mL}^{-1}$).',
        solutionSteps: [
          'Given: $x_{\\text{C}_2\\text{H}_5\\text{OH}} = 0.040$, density of water $= 1\\text{ g mL}^{-1}$. For a dilute aqueous solution, $1\\text{ L}$ of solution contains approximately $1\\text{ L}$ ($1000\\text{ g}$) of water.',
          'Moles of water in $1000\\text{ g}$: $n_{\\text{H}_2\\text{O}} = \\frac{1000\\text{ g}}{18\\text{ g mol}^{-1}} = 55.55\\text{ mol}$.',
          'Formula: $x_{\\text{ethanol}} = \\frac{n_{\\text{ethanol}}}{n_{\\text{ethanol}} + n_{\\text{H}_2\\text{O}}} \\implies 0.040 = \\frac{n_{\\text{ethanol}}}{n_{\\text{ethanol}} + 55.55}$.',
          'Solve for $n_{\\text{ethanol}}$: $0.040\\,n_{\\text{ethanol}} + 2.222 = n_{\\text{ethanol}} \\implies 0.960\\,n_{\\text{ethanol}} = 2.222 \\implies n_{\\text{ethanol}} = \\frac{2.222}{0.960} = 2.31\\text{ mol}$.',
          'Since this amount is present in $1\\text{ L}$ of solution, Molarity $M = 2.31\\text{ mol L}^{-1}$ ($2.31\\text{ M}$).',
        ],
        equation: 'n_{\\text{ethanol}} = \\frac{0.040 \\times 55.55}{1 - 0.040} = 2.31\\text{ mol} \\implies M = 2.31\\text{ M}',
      },
      {
        id: 'c11-1-q6',
        questionNumber: 'NCERT EXERCISE 1.35',
        badgeTag: '★ High-Yield Exam',
        question:
          'Calcium carbonate reacts with aqueous $\\text{HCl}$ according to $\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{CaCl}_2(aq) + \\text{CO}_2(g) + \\text{H}_2\\text{O}(l)$. What mass of $\\text{CaCO}_3$ is required to react completely with $25\\text{ mL}$ of $0.75\\text{ M}$ $\\text{HCl}$?',
        solutionSteps: [
          'Given: $V(\\text{HCl}) = 25\\text{ mL} = 0.025\\text{ L}$, $M(\\text{HCl}) = 0.75\\text{ mol L}^{-1}$. Molar mass of $\\text{CaCO}_3 = 40 + 12 + 3(16) = 100\\text{ g mol}^{-1}$.',
          'Moles of $\\text{HCl}$ present: $n(\\text{HCl}) = M \\times V_{\\text{L}} = 0.75 \\times 0.025 = 0.01875\\text{ mol}$.',
          'From the balanced stoichiometry, $2\\text{ mol HCl}$ reacts with $1\\text{ mol CaCO}_3$, so $n(\\text{CaCO}_3) = \\frac{1}{2} \\times 0.01875 = 0.009375\\text{ mol}$.',
          'Mass of $\\text{CaCO}_3$ required: $w = n \\times M = 0.009375\\text{ mol} \\times 100\\text{ g mol}^{-1} = 0.9375\\text{ g}$.',
        ],
        equation: 'w(\\text{CaCO}_3) = \\frac{1}{2} \\times (0.75 \\times 0.025) \\times 100 = 0.9375\\text{ g}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-1-ep1',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Molality ($m$) of a solution does not change with temperature, whereas Molarity ($M$) decreases on heating. Reason (R): Molality is defined in terms of mass of solvent, whereas Molarity is defined in terms of volume of solution, and liquid volume expands with temperature.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A. (b) Both A and R are true but R is not the correct explanation of A. (c) A is true but R is false. (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Molality $m = \\frac{n_{\\text{solute}}}{w_{\\text{solvent (kg)}}}$ depends strictly on mass, which is invariant with temperature.',
          'Molarity $M = \\frac{n_{\\text{solute}}}{V_{\\text{solution (L)}}}$ has solution volume in the denominator; heating increases $V$, lowering $M$.',
          'Both A and R are true, and R correctly explains A.',
        ],
        finalAnswer: '(a) Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-1-ep2',
        code: 'SIGNIFICANT FIGURES DRILL · 2 MARKS · CBSE CLASS XI',
        questionType: 'Board Numerical',
        marks: 2,
        scenario:
          'A chemistry student records analytical measurements and performs a density calculation requiring strict significant-figure rounding rules.',
        question:
          '(a) State the number of significant figures in: (i) $0.0025$, (ii) $208$, (iii) $2.0034$, (iv) $1.26 \\times 10^5$. [1 Mark] (b) Report the final answer of $(12.11 + 18.0 + 1.012)$ and $\\frac{2.5 \\times 1.25}{0.50}$ to proper significant figures. [1 Mark]',
        stepByStepAnalysis: [
          '(a) [1 Mark — 0.25 each] (i) $0.0025 \\rightarrow 2\\text{ SF}$ (leading zeros excluded); (ii) $208 \\rightarrow 3\\text{ SF}$ (captive zero counts); (iii) $2.0034 \\rightarrow 5\\text{ SF}$; (iv) $1.26 \\times 10^5 \\rightarrow 3\\text{ SF}$.',
          '(b) [1 Mark — 0.5 each] Addition: $12.11 + 18.0 + 1.012 = 31.122 \\rightarrow 31.1$ (1 decimal place, matching $18.0$). Multiply/Divide: $\\frac{2.5 \\times 1.25}{0.50} = 6.25 \\rightarrow 6.2$ (2 SF, matching $2.5$ and $0.50$, applying round-to-even).',
        ],
        finalAnswer: '(a) 2, 3, 5, 3 SF; (b) $31.1$ and $6.2$ (or $6.3$ by simple half-up).',
      },
      {
        id: 'c11-1-ep3',
        code: 'CASE-BASED QUESTION · 4 MARKS · LIMITING REAGENT & % YIELD',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'In a chemical pilot plant, $20.0\\text{ g}$ of magnesium ribbon ($\\text{Mg}$, atomic mass $24\\text{ g mol}^{-1}$) is reacted with $16.0\\text{ g}$ of dioxygen ($\\text{O}_2$, molar mass $32\\text{ g mol}^{-1}$) according to $2\\text{Mg}(s) + \\text{O}_2(g) \\longrightarrow 2\\text{MgO}(s)$. After the reaction completes, the engineer collects $30.0\\text{ g}$ of pure $\\text{MgO}$ ($M = 40\\text{ g mol}^{-1}$).',
        question:
          '(i) Calculate the initial moles of $\\text{Mg}$ and $\\text{O}_2$. [1 Mark] (ii) Identify the limiting reagent and the mass of excess reagent left unreacted. [2 Marks] (iii) Calculate the percentage yield of $\\text{MgO}$. [1 Mark]',
        stepByStepAnalysis: [
          '(i) [1 Mark] $n(\\text{Mg}) = \\frac{20.0}{24} = 0.833\\text{ mol}$; $n(\\text{O}_2) = \\frac{16.0}{32} = 0.500\\text{ mol}$.',
          '(ii) [2 Marks] Stoichiometry requires $1\\text{ mol O}_2$ per $2\\text{ mol Mg}$. Thus $0.833\\text{ mol Mg}$ needs only $\\frac{0.833}{2} = 0.417\\text{ mol O}_2$. Since $0.500\\text{ mol O}_2$ is available, $\\text{Mg}$ is the limiting reagent. Excess $\\text{O}_2$ left $= (0.500 - 0.417) \\times 32 = 2.67\\text{ g}$.',
          '(iii) [1 Mark] Theoretical yield of $\\text{MgO} = 0.833\\text{ mol} \\times 40\\text{ g mol}^{-1} = 33.33\\text{ g}$. Percentage yield $= \\frac{30.0}{33.33} \\times 100 = 90.0\\%$.',
        ],
        finalAnswer: '(i) $0.833\\text{ mol Mg},\\ 0.500\\text{ mol O}_2$; (ii) $\\text{Mg}$ limiting, $2.67\\text{ g O}_2$ excess; (iii) $90.0\\%$ yield.',
        equation: '\\%\\text{ Yield} = \\frac{\\text{Actual Yield}}{\\text{Theoretical Yield}} \\times 100 = \\frac{30.0}{33.33} \\times 100 = 90.0\\%',
      },
      {
        id: 'c11-1-ep4',
        code: 'EMPIRICAL FORMULA NUMERICAL · 3 MARKS · CBSE CLASS XI',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'A welding fuel gas contains carbon and hydrogen only. Burning a small sample of it in oxygen gives $3.38\\text{ g}$ carbon dioxide, $0.690\\text{ g}$ of water, and no other products. A volume of $10.0\\text{ L}$ (measured at STP, $22.4\\text{ L mol}^{-1}$) of this welding gas is found to weigh $11.6\\text{ g}$.',
        question:
          'Calculate (i) the empirical formula, (ii) the molar mass of the gas, and (iii) the molecular formula. [3 Marks]',
        stepByStepAnalysis: [
          '(i) [1.5 Marks] Mass of $\\text{C}$ in $3.38\\text{ g CO}_2 = \\frac{12}{44} \\times 3.38 = 0.9218\\text{ g}$ ($n_{\\text{C}} = \\frac{0.9218}{12} = 0.0768\\text{ mol}$). Mass of $\\text{H}$ in $0.690\\text{ g H}_2\\text{O} = \\frac{2}{18} \\times 0.690 = 0.0767\\text{ g}$ ($n_{\\text{H}} = \\frac{0.0767}{1} = 0.0767\\text{ mol}$). Ratio $\\text{C}:\\text{H} = 1:1 \\implies$ Empirical Formula $= \\text{CH}$ (mass $= 13\\text{ g mol}^{-1}$).',
          '(ii) [0.75 Mark] $10.0\\text{ L}$ at STP weighs $11.6\\text{ g} \\implies$ Molar mass ($22.4\\text{ L}$) $= \\frac{11.6}{10.0} \\times 22.4 = 26.0\\text{ g mol}^{-1}$.',
          '(iii) [0.75 Mark] $n = \\frac{26.0}{13} = 2 \\implies$ Molecular Formula $= \\text{C}_2\\text{H}_2$ (ethyne / acetylene).',
        ],
        finalAnswer: '(i) $\\text{CH}$; (ii) $26.0\\text{ g mol}^{-1}$; (iii) $\\text{C}_2\\text{H}_2$ (acetylene).',
        equation: 'n = \\frac{26.0}{13.0} = 2 \\implies \\text{Molecular Formula} = \\text{C}_2\\text{H}_2',
      },
    ],
  },
  {
    id: 'c11-ch2',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 2,
    title: 'Structure of Atom',
    subtitle:
      'Planck’s quantum theory, photoelectric effect, Bohr hydrogen spectrum, de Broglie duality, Heisenberg uncertainty, 4 quantum numbers, nodes, and electronic configuration exceptions',
    accessionCode: 'ACC. XI.02 · QUANTUM MECHANICS',
    linkedSpecimenId: 'atom-isotope-builder',
    diagramType: 'quantum-numbers',
    headerMeta: [
      'CBSE Class XI High-Weightage',
      '5 Core Modules',
      '2 Visual Plates',
      'Hydrogen Spectrum & Quantum Orbitals',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'Planck’s quantum',
      'photoelectric effect',
      'threshold frequency',
      'work function',
      'kinetic energy',
      'quantised angular momentum',
      'Rydberg formula',
      'Lyman',
      'Balmer',
      'Zeeman effect',
      'Stark effect',
      'de Broglie wavelength',
      'Heisenberg’s uncertainty principle',
      'orbital',
      'principal quantum number',
      'azimuthal quantum number',
      'magnetic quantum number',
      'spin quantum number',
      'radial nodes',
      'angular nodes',
      'Aufbau principle',
      'Pauli exclusion principle',
      'Hund’s rule',
      'exchange energy',
      'symmetrical distribution',
    ],
    curatorialLead:
      'Classical electromagnetism predicted that a Rutherford atom should spiral into collapse in $10^{-8}\\text{ s}$. Quantum mechanics resolved the paradox—first through Planck’s photons and Bohr’s quantised energy shells, and ultimately by replacing fixed planetary orbits with three-dimensional Schrödinger orbitals governed by four quantum numbers ($n, l, m_l, m_s$).',
    sections: [
      // MODULE 01
      {
        heading: '01. Electromagnetic Waves, Planck’s Quantum Theory & Photoelectric Effect',
        prose: [
          'Electromagnetic radiation travels at $c = 3.0 \\times 10^8\\text{ m s}^{-1}$ in vacuum and exhibits dual wave–particle character. Max Planck (1900) explained black-body radiation by proposing that energy is emitted or absorbed discretely in packets called quanta (photons), and Albert Einstein (1905) used this quantum theory to explain the instantaneous ejection of electrons from metal surfaces in the photoelectric effect.',
        ],
        formulaCards: [
          {
            heading: 'ELECTROMAGNETIC RADIATION, PLANCK & PHOTOELECTRIC EQUATIONS',
            items: [
              {
                label: 'Wave Speed & Wavenumber Relations',
                latex: 'c = \\nu\\lambda, \\qquad \\bar{\\nu} = \\frac{1}{\\lambda}',
                units: '$c = 3.0 \\times 10^8\\text{ m s}^{-1}$, $\\nu$ in $\\text{Hz}$ ($\\text{s}^{-1}$), $\\bar{\\nu}$ in $\\text{m}^{-1}$ or $\\text{cm}^{-1}$',
              },
              {
                label: 'Planck’s Photon Energy Equation',
                latex: 'E = h\\nu = \\frac{hc}{\\lambda}, \\qquad h = 6.626 \\times 10^{-34}\\text{ J s}',
                units: 'J (per photon); multiply by $N_A$ for $\\text{J mol}^{-1}$',
              },
              {
                label: 'Einstein’s Photoelectric Equation',
                latex: 'h\\nu = h\\nu_0 + \\frac{1}{2}m_e v^2 \\iff \\text{KE}_{\\text{max}} = h(\\nu - \\nu_0) = h\\nu - W_0',
                units: 'J (Work function $W_0 = h\\nu_0$)',
                note: 'Ejection occurs instantaneously ONLY when incident frequency $\\nu \\ge \\nu_0$ (threshold frequency), regardless of light intensity.',
              },
            ],
            variableLegend: [
              { symbol: '\\nu_0', meaning: 'Threshold frequency characteristic of the metal', unit: 's⁻¹ (Hz)' },
              { symbol: 'W_0', meaning: 'Work function (minimum energy to eject an electron)', unit: 'J or eV' },
              { symbol: 'm_e', meaning: 'Mass of an electron ($9.11 \\times 10^{-31}\\text{ kg}$)', unit: 'kg' },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Exam Trap Alert: Intensity vs. Frequency in Photoelectric Effect',
            warning:
              'Increasing the intensity (brightness) of light increases ONLY the number of photoelectrons emitted per second—it has ZERO effect on their kinetic energy. Increasing the frequency ($\\nu > \\nu_0$) linearly increases the kinetic energy of each ejected electron!',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Bohr’s Model of Hydrogen Atom & Rydberg Spectrum',
        prose: [
          'Niels Bohr (1913) explained the line spectrum of hydrogen by postulating that an electron revolves only in selected stationary orbits where its angular momentum is an integral multiple of $\\frac{h}{2\\pi}$ ($m_e v r = \\frac{nh}{2\\pi}$). Energy is emitted or absorbed only when an electron jumps between two stationary states ($\\Delta E = E_f - E_i = h\\nu$).',
        ],
        formulaCards: [
          {
            heading: 'BOHR ORBIT RADIUS, ENERGY & RYDBERG SPECTRUM FORMULAS',
            items: [
              {
                label: 'Quantised Angular Momentum Postulate',
                latex: 'm_e v r = n \\cdot \\frac{h}{2\\pi} \\qquad (n = 1, 2, 3, \\dots)',
                units: 'kg m² s⁻¹ (J s)',
              },
              {
                label: 'Bohr Radius & Stationary State Energy (Hydrogen & H-like Ions $\\text{He}^+, \\text{Li}^{2+}$)',
                latex: 'r_n = 52.9\\,\\frac{n^2}{Z}\\text{ pm}, \\qquad E_n = -2.18 \\times 10^{-18}\\,\\frac{Z^2}{n^2}\\text{ J} = -13.6\\,\\frac{Z^2}{n^2}\\text{ eV}',
                units: 'pm; J or eV ($1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$)',
                note: 'Negative sign means the bound electron has lower energy than a free electron at $n = \\infty$ ($E_\\infty = 0$).',
              },
              {
                label: 'Rydberg Wavenumber Formula (Hydrogen Emission Lines)',
                latex: '\\bar{\\nu} = \\frac{1}{\\lambda} = 109,677\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)\\text{ cm}^{-1}',
                units: 'cm⁻¹ (multiply by $Z^2$ for $\\text{He}^+, \\text{Li}^{2+}$)',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'Hydrogen Atomic Emission Spectral Series (n₂ → n₁)',
            columns: ['Spectral Series', 'Lower Level ($n_1$)', 'Higher Levels ($n_2$)', 'Electromagnetic Region'],
            rows: [
              ['Lyman Series', '$n_1 = 1$', '$2, 3, 4, \\dots$', 'Ultraviolet (UV)'],
              ['Balmer Series', '$n_1 = 2$', '$3, 4, 5, \\dots$', 'Visible ($410\\text{–}656\\text{ nm}$ — only visible series!)'],
              ['Paschen Series', '$n_1 = 3$', '$4, 5, 6, \\dots$', 'Infrared (Near-IR)'],
              ['Brackett Series', '$n_1 = 4$', '$5, 6, 7, \\dots$', 'Infrared (IR)'],
              ['Pfund Series', '$n_1 = 5$', '$6, 7, 8, \\dots$', 'Infrared (Far-IR)'],
            ],
          },
        ],
        miniCards: {
          heading: 'FOUR MANDATORY LIMITATIONS OF BOHR’S ATOMIC MODEL (2-MARK BOARD QUESTION)',
          columns: 2,
          items: [
            {
              badge: 'LIMITATION 01',
              title: 'Fails for Multi-Electron Atoms',
              body: 'Cannot explain the spectra of atoms or ions containing more than one electron (even $\\text{He}$ with $2e^-$) or fine doublet structure in hydrogen.',
            },
            {
              badge: 'LIMITATION 02',
              title: 'No Zeeman or Stark Effect',
              body: 'Unable to account for splitting of spectral lines in a magnetic field (Zeeman effect) or an electric field (Stark effect).',
            },
            {
              badge: 'LIMITATION 03',
              title: 'Violates Heisenberg & de Broglie',
              body: 'Assumes simultaneous exact position (fixed circular orbit radius $r$) and exact momentum ($mvr$), contradicting Heisenberg’s uncertainty principle.',
            },
            {
              badge: 'LIMITATION 04',
              title: 'Cannot Explain Chemical Bonding',
              body: 'Fails to explain how atoms combine to form directional covalent molecules or molecular geometries.',
            },
          ],
        },
      },

      // MODULE 03
      {
        heading: '03. Dual Nature of Matter (de Broglie) & Heisenberg’s Uncertainty Principle',
        prose: [
          'Two landmark breakthroughs in the 1920s dismantled the classical planetary model of the atom and paved the way for Schrödinger’s wave mechanics: Louis de Broglie (1924) proved that moving matter possesses an associated wavelength, and Werner Heisenberg (1927) proved a fundamental quantum limit on measuring position and momentum simultaneously.',
        ],
        formulaCards: [
          {
            heading: 'MATTER WAVES & UNCERTAINTY PRINCIPLE',
            items: [
              {
                label: 'de Broglie Wavelength Relation',
                latex: '\\lambda = \\frac{h}{mv} = \\frac{h}{p} = \\frac{h}{\\sqrt{2m\\,\\text{KE}}}',
                units: 'm ($h = 6.626 \\times 10^{-34}\\text{ J s}$)',
              },
              {
                label: 'Heisenberg’s Uncertainty Principle',
                latex: '\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} \\qquad \\text{or} \\qquad \\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}',
                units: '$\\Delta x$ in $\\text{m}$, $\\Delta v$ in $\\text{m s}^{-1}$, $m$ in $\\text{kg}$',
                note: 'Important: $h / (4\\pi) = 5.27 \\times 10^{-35}\\text{ J s}$; rules out exact Bohr trajectories for electrons.',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · 2 MARKS',
            question:
              '(a) Why is de Broglie wavelength insignificant for a moving cricket ball? (b) Why does Heisenberg’s uncertainty principle rule out well-defined Bohr orbits?',
            points: [
              '(a) Because $\\lambda = \\frac{h}{mv}$ is inversely proportional to mass $m$, a macroscopic cricket ball ($m \\sim 0.1\\text{ kg}$) yields $\\lambda \\sim 10^{-34}\\text{ m}$—far too tiny to be detected experimentally—whereas an electron ($m = 9.11 \\times 10^{-31}\\text{ kg}$) has a measurable wavelength ($\\sim 10^{-10}\\text{ m}$).',
              '(b) Defining a fixed Bohr orbit requires knowing the electron’s exact position ($\\Delta x \\to 0$) and exact velocity ($\\Delta v \\to 0$) simultaneously, which violates $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$. Hence we can speak only of probability regions (orbitals).',
            ],
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Quantum Mechanical Model, The 4 Quantum Numbers & Nodes',
        prose: [
          'Solving Schrödinger’s wave equation ($\\hat{H}\\psi = E\\psi$) yields discrete wavefunctions called atomic orbitals, where $|\\psi|^2$ gives the electron probability density. Every orbital is uniquely addressed by three spatial quantum numbers ($n, l, m_l$), while a fourth spin quantum number ($m_s$) specifies the electron’s intrinsic spin.',
        ],
        tables: [
          {
            title: 'Master Reference Table · The Four Quantum Numbers (n, l, mₗ, mₛ)',
            columns: ['Quantum Number', 'Symbol', 'Allowed Values', 'Physical Significance & Capacity'],
            rows: [
              [
                'Principal Quantum Number',
                '$n$',
                '$1, 2, 3, 4, \\dots$ ($K, L, M, N$ shells)',
                'Determines shell size & energy (for H); max orbitals $= n^2$; max electrons $= 2n^2$.',
              ],
              [
                'Azimuthal (Angular Momentum)',
                '$l$',
                '$0, 1, 2, \\dots, (n - 1)$',
                'Defines 3D subshell shape: $l=0\\ (s)$, $1\\ (p)$, $2\\ (d)$, $3\\ (f)$; orbital angular momentum $= \\sqrt{l(l+1)}\\frac{h}{2\\pi}$.',
              ],
              [
                'Magnetic Orbital Quantum Number',
                '$m_l$',
                '$-l, \\dots, 0, \\dots, +l$ (total $2l+1$ values)',
                'Defines spatial orientation of orbitals in a subshell ($s$: 1, $p$: 3, $d$: 5, $f$: 7 orbitals).',
              ],
              [
                'Electron Spin Quantum Number',
                '$m_s$',
                '$+\\frac{1}{2}\\ (\\uparrow)$ or $-\\frac{1}{2}\\ (\\downarrow)$',
                'Specifies intrinsic spin orientation; an orbital accommodates at most $2$ electrons with opposite spins.',
              ],
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'NODES FORMULA CARD · GUARANTEED 1–2 MARK CBSE QUESTION',
            items: [
              {
                label: 'Radial (Spherical) Nodes',
                latex: '\\text{Radial Nodes} = n - l - 1',
                note: 'Number of concentric spherical surfaces where radial probability density $|\\psi|^2 = 0$.',
              },
              {
                label: 'Angular (Planar / Conical) Nodes',
                latex: '\\text{Angular Nodes} = l',
                note: '$s$ has $0$, $p$ has $1$, $d$ has $2$, and $f$ has $3$ angular nodes.',
              },
              {
                label: 'Total Nodes in Any Orbital',
                latex: '\\text{Total Nodes} = (n - l - 1) + l = n - 1',
                note: 'Example: $3p\\ (n=3, l=1) \\implies 1\\text{ radial},\\ 1\\text{ angular},\\ 2\\text{ total}$; $4d\\ (n=4, l=2) \\implies 1\\text{ radial},\\ 2\\text{ angular},\\ 3\\text{ total}$; $5s\\ (n=5, l=0) \\implies 4\\text{ radial},\\ 0\\text{ angular},\\ 4\\text{ total}$.',
              },
            ],
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Orbital Filling Rules & Electronic Configuration Exceptions',
        prose: [
          'In multi-electron atoms, orbital energies depend on both $n$ and $l$ due to shielding by inner electrons. Ground-state electronic configurations follow three strict rules—Aufbau principle, Pauli exclusion principle, and Hund’s rule—with two celebrated exceptions in the $3d$ series: Chromium ($\\text{Cr}, Z = 24$) and Copper ($\\text{Cu}, Z = 29$).',
        ],
        miniCards: {
          heading: 'THREE GOVERNING RULES FOR FILLING ATOMIC ORBITALS',
          columns: 3,
          items: [
            {
              badge: 'RULE 01 · AUFBAU & (n + l)',
              title: 'Aufbau Principle & Bohr–Bury $(n + l)$ Rule',
              body: 'Orbitals fill in order of increasing $(n + l)$. If two subshells have the same $(n + l)$, the one with lower $n$ fills first.',
              highlight: '$4s\\ (4+0=4)$ fills BEFORE $3d\\ (3+2=5)$; $3p\\ (4)$ fills before $4s\\ (4)$',
            },
            {
              badge: 'RULE 02 · PAULI EXCLUSION',
              title: 'Pauli Exclusion Principle',
              body: 'No two electrons in the same atom can have the same set of all four quantum numbers ($n, l, m_l, m_s$).',
              highlight: 'Max $2e^-$ per orbital, strictly with opposite spins ($\\uparrow\\downarrow$)',
            },
            {
              badge: 'RULE 03 · HUND’S RULE',
              title: 'Hund’s Rule of Maximum Multiplicity',
              body: 'Pairing of electrons in degenerate orbitals ($p, d, f$) does not begin until each orbital in that subshell is singly occupied with parallel spins.',
              highlight: 'Nitrogen $2p^3$: $[\\uparrow][\\uparrow][\\uparrow]$ (3 unpaired $e^-$)',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'GUARANTEED 2-MARK QUESTION · HALF-FILLED & FULLY FILLED STABILITY',
            question:
              'Why are the ground-state configurations of Chromium ($Z=24$) and Copper ($Z=29$) written as $[\\text{Ar}]3d^5 4s^1$ and $[\\text{Ar}]3d^{10} 4s^1$ instead of $[\\text{Ar}]3d^4 4s^2$ and $[\\text{Ar}]3d^9 4s^2$?',
            points: [
              'Symmetrical Distribution of Electrons: Exactly half-filled ($3d^5$) and completely filled ($3d^{10}$) subshells possess a symmetrical spherical charge distribution, reducing mutual electron–electron shielding and allowing stronger nuclear attraction.',
              'Higher Exchange Energy: Electrons with parallel spins in degenerate $d$-orbitals can exchange positions, releasing stabilising exchange energy. The $3d^5$ configuration has $\\frac{5 \\times 4}{2} = 10$ exchange pairs (vs. only $6$ in $3d^4$), maximising stability.',
            ],
          },
        ],
        examTraps: [
          {
            title: 'Cation Ionisation Trap: Remove 4s Electrons BEFORE 3d!',
            warning:
              'Although $4s$ fills before $3d$ during Aufbau building, once occupied the $4s$ orbital is the outermost shell ($n=4$). When forming transition-metal cations, ALWAYS remove $4s$ electrons first: $\\text{Fe}\\ ([\\text{Ar}]3d^6 4s^2) \\rightarrow \\text{Fe}^{2+}\\ ([\\text{Ar}]3d^6,\\ 4\\text{ unpaired } e^-)$ and $\\text{Cu}^+\\ ([\\text{Ar}]3d^{10},\\ 0\\text{ unpaired } e^-)$.',
          },
        ],
      },
    ],
    examinerChecklist: [
      'In Photoelectric problems, did you keep $h\\nu$, $W_0$, and $\\text{KE}$ all in Joules ($1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$) and convert $\\lambda$ from $\\text{nm}$ or $\\text{\\AA}$ to metres?',
      'In Bohr / Rydberg numericals, did you check $Z$ ($Z=1$ for $\\text{H}$, $Z=2$ for $\\text{He}^+$, $Z=3$ for $\\text{Li}^{2+}$) and verify whether the transition emits ($n_2 \\to n_1$) or absorbs?',
      'In de Broglie and Heisenberg numericals, did you convert mass to **kg** ($m_e = 9.11 \\times 10^{-31}\\text{ kg}$) and distance to **m** ($1\\text{ \\AA} = 10^{-10}\\text{ m}$)?',
      'For Quantum Number validity, did you check all three constraints: $n \\ge 1$, $0 \\le l \\le n-1$, and $-l \\le m_l \\le +l$?',
      'For Nodes questions, did you distinguish Radial ($n-l-1$), Angular ($l$), and Total ($n-1$) clearly—and for transition-metal ions, did you remove $4s$ electrons before $3d$?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'Photoelectric effect: $h\\nu = h\\nu_0 + \\frac{1}{2}m_e v^2$. Intensity controls electron count; frequency ($\\nu > \\nu_0$) controls kinetic energy.',
        'Bohr model: $r_n = 52.9\\frac{n^2}{Z}\\text{ pm}$, $E_n = -2.18 \\times 10^{-18}\\frac{Z^2}{n^2}\\text{ J} = -13.6\\frac{Z^2}{n^2}\\text{ eV}$. Balmer ($n_1=2$) is the only visible H-spectrum series.',
        'de Broglie $\\lambda = \\frac{h}{mv}$ and Heisenberg $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$ invalidate fixed classical Bohr orbits.',
        'Nodes: Radial $= n - l - 1$, Angular $= l$, Total $= n - 1$. Exceptions: $\\text{Cr} = [\\text{Ar}]3d^5 4s^1$, $\\text{Cu} = [\\text{Ar}]3d^{10} 4s^1$.',
      ],
      definitions: [
        {
          term: 'Threshold Frequency ($\\nu_0$) & Work Function ($W_0$)',
          text: 'The minimum frequency ($\\nu_0$) and minimum energy ($W_0 = h\\nu_0$) required to eject an electron from a metal surface without imparting kinetic energy.',
        },
        {
          term: 'Atomic Orbital vs. Bohr Orbit',
          text: 'An orbit is a flat 2D circular path (violates Heisenberg), whereas an orbital is a 3D region around the nucleus where probability of finding an electron is maximum ($|\\psi|^2 \\ge 90\\%$).',
        },
        {
          term: 'Pauli Exclusion & Hund’s Rule',
          text: 'Pauli forbids identical $(n, l, m_l, m_s)$ for any two electrons; Hund mandates parallel single occupancy across degenerate orbitals before pairing.',
        },
      ],
      formulas: [
        {
          label: 'Planck & Einstein Photoelectric Equation',
          latex: 'E = h\\nu = \\frac{hc}{\\lambda}, \\qquad h\\nu = h\\nu_0 + \\frac{1}{2}m_e v^2',
          note: '$h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$.',
        },
        {
          label: 'Bohr Energy, Radius & Rydberg Wavenumber',
          latex: 'r_n = 52.9\\frac{n^2}{Z}\\text{ pm}, \\quad E_n = -2.18 \\times 10^{-18}\\frac{Z^2}{n^2}\\text{ J}, \\quad \\bar{\\nu} = 109677\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)\\text{ cm}^{-1}',
        },
        {
          label: 'de Broglie, Heisenberg & Orbital Nodes',
          latex: '\\lambda = \\frac{h}{mv}, \\quad \\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}, \\quad \\text{Nodes: Radial} = n-l-1,\\ \\text{Angular} = l',
        },
      ],
      comparisonTable: {
        title: 'Quick Reference · Orbital Subshell Codes & Nodal Counts',
        columns: ['Orbital', '$n$', '$l$', 'Radial ($n-l-1$)', 'Angular ($l$)', 'Total ($n-1$)'],
        rows: [
          ['$1s$', '$1$', '$0$', '$0$', '$0$', '$0$'],
          ['$2s$', '$2$', '$0$', '$1$', '$0$', '$1$'],
          ['$3p$', '$3$', '$1$', '$1$', '$1$', '$2$'],
          ['$4d$', '$4$', '$2$', '$1$', '$2$', '$3$'],
          ['$5s$', '$5$', '$0$', '$4$', '$0$', '$4$'],
        ],
      },
      examPointers: [
        {
          title: 'Chromium ($Z=24$) & Copper ($Z=29$) Stability Mantra',
          detail:
            'Always cite BOTH keywords for full 2 marks: (1) Symmetrical distribution of electrons and (2) Higher exchange energy of parallel spins.',
        },
        {
          title: 'Removing Electrons to Form Transition-Metal Ions',
          detail:
            'Always remove $4s$ electrons before $3d$: $\\text{Fe}^{2+} = [\\text{Ar}]3d^6$ (4 unpaired $e^-$), $\\text{Cu}^+ = [\\text{Ar}]3d^{10}$ (0 unpaired $e^-$).',
        },
      ],
    },
    deepDives: [
      {
        title: 'Derivation of Radial & Angular Nodal Surfaces from Wavefunction Ψ(n, l, mₗ)',
        tag: 'SCHRÖDINGER WAVE ANALYSIS',
        explanation:
          'A node is a locus where probability density $|\\psi|^2$ drops to zero. For any hydrogenic orbital, total nodes equal $(n - 1)$, partitioned into $l$ angular nodal planes/cones and $(n - l - 1)$ spherical radial nodes.',
        equations: [
          '\\text{Angular Nodes} = l, \\quad \\text{Radial Nodes} = n - l - 1, \\quad \\text{Total Nodes} = n - 1',
        ],
        keyTakeaway:
          'A $3p$ orbital ($n=3, l=1$) has $1$ angular nodal plane and $3 - 1 - 1 = 1$ spherical radial node.',
      },
    ],
    ncertSolutions: [
      {
        id: 'c11-2-q1',
        questionNumber: 'NCERT EXAMPLE 2.9',
        badgeTag: '★ High-Yield Exam',
        question:
          'The threshold frequency $\\nu_0$ for a metal is $7.0 \\times 10^{14}\\text{ s}^{-1}$. Calculate the kinetic energy of an electron emitted when radiation of frequency $\\nu = 1.0 \\times 10^{15}\\text{ s}^{-1}$ hits the metal.',
        solutionSteps: [
          'Given: $\\nu_0 = 7.0 \\times 10^{14}\\text{ s}^{-1}$, $\\nu = 1.0 \\times 10^{15}\\text{ s}^{-1} = 10.0 \\times 10^{14}\\text{ s}^{-1}$, $h = 6.626 \\times 10^{-34}\\text{ J s}$.',
          'Formula (Einstein’s photoelectric equation): $\\text{KE} = h(\\nu - \\nu_0)$.',
          'Substitute values: $\\text{KE} = 6.626 \\times 10^{-34}\\text{ J s} \\times (10.0 \\times 10^{14} - 7.0 \\times 10^{14})\\text{ s}^{-1}$.',
          'Simplify: $\\text{KE} = 6.626 \\times 10^{-34} \\times 3.0 \\times 10^{14} = 1.988 \\times 10^{-19}\\text{ J}$.',
        ],
        equation: '\\text{KE} = 6.626 \\times 10^{-34} \\times (1.0 \\times 10^{15} - 7.0 \\times 10^{14}) = 1.988 \\times 10^{-19}\\text{ J}',
      },
      {
        id: 'c11-2-q2',
        questionNumber: 'NCERT EXAMPLE 2.11',
        badgeTag: '★ High-Yield 3-Mark',
        question:
          'What are the frequency and wavelength of a photon emitted during a transition from $n = 5$ state to the $n = 2$ state in the hydrogen atom?',
        solutionSteps: [
          'Given: $n_i = 5$, $n_f = 2$, $Z = 1$ (hydrogen atom). Transition ends at $n = 2$ (Balmer visible series).',
          'Energy change: $\\Delta E = 2.18 \\times 10^{-18}\\left(\\frac{1}{n_i^2} - \\frac{1}{n_f^2}\\right) = 2.18 \\times 10^{-18}\\left(\\frac{1}{25} - \\frac{1}{4}\\right) = -4.58 \\times 10^{-19}\\text{ J}$ (negative sign denotes emission).',
          'Frequency of emitted photon: $\\nu = \\frac{|\\Delta E|}{h} = \\frac{4.58 \\times 10^{-19}\\text{ J}}{6.626 \\times 10^{-34}\\text{ J s}} = 6.91 \\times 10^{14}\\text{ Hz}$.',
          'Wavelength: $\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{6.91 \\times 10^{14}\\text{ s}^{-1}} = 4.34 \\times 10^{-7}\\text{ m} = 434\\text{ nm}$ (blue line in the Balmer visible spectrum).',
        ],
        equation: '\\Delta E = -4.58 \\times 10^{-19}\\text{ J}, \\quad \\nu = 6.91 \\times 10^{14}\\text{ Hz}, \\quad \\lambda = 434\\text{ nm (Blue Balmer)}',
      },
      {
        id: 'c11-2-q3',
        questionNumber: 'NCERT EXAMPLE 2.12 & 2.13',
        badgeTag: '★ High-Yield Exam',
        question:
          '(a) What will be the wavelength of a ball of mass $0.1\\text{ kg}$ moving with a velocity of $10\\text{ m s}^{-1}$? (b) The mass of an electron is $9.1 \\times 10^{-31}\\text{ kg}$. If its $\\text{KE}$ is $3.0 \\times 10^{-25}\\text{ J}$, calculate its de Broglie wavelength.',
        solutionSteps: [
          '(a) Given: $m = 0.1\\text{ kg}$, $v = 10\\text{ m s}^{-1}$. Using $\\lambda = \\frac{h}{mv} = \\frac{6.626 \\times 10^{-34}\\text{ J s}}{0.1\\text{ kg} \\times 10\\text{ m s}^{-1}} = 6.626 \\times 10^{-34}\\text{ m}$ (unobservably small!).',
          '(b) Given for electron: $m = 9.1 \\times 10^{-31}\\text{ kg}$, $\\text{KE} = 3.0 \\times 10^{-25}\\text{ J}$. Since $\\text{KE} = \\frac{1}{2}mv^2$, velocity $v = \\sqrt{\\frac{2\\,\\text{KE}}{m}} = \\sqrt{\\frac{2 \\times 3.0 \\times 10^{-25}}{9.1 \\times 10^{-31}}} = 812\\text{ m s}^{-1}$.',
          'Substitute into de Broglie relation: $\\lambda = \\frac{6.626 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 812} = 8.967 \\times 10^{-7}\\text{ m} = 8967\\text{ \\AA}$.',
        ],
        equation: '\\lambda_{\\text{ball}} = 6.626 \\times 10^{-34}\\text{ m}, \\qquad \\lambda_{e^-} = 8.967 \\times 10^{-7}\\text{ m} = 8967\\text{ \\AA}',
      },
      {
        id: 'c11-2-q4',
        questionNumber: 'NCERT EXAMPLE 2.15',
        badgeTag: '★ High-Yield Exam',
        question:
          'A microscope using suitable photons is employed to locate an electron in an atom within a distance of $0.1\\text{ \\AA}$. What is the uncertainty involved in the measurement of its velocity?',
        solutionSteps: [
          'Given: Position uncertainty $\\Delta x = 0.1\\text{ \\AA} = 0.1 \\times 10^{-10}\\text{ m} = 10^{-11}\\text{ m}$; mass of electron $m = 9.11 \\times 10^{-31}\\text{ kg}$.',
          'Formula (Heisenberg’s uncertainty principle): $\\Delta x \\cdot m\\Delta v = \\frac{h}{4\\pi} \\implies \\Delta v = \\frac{h}{4\\pi m \\Delta x}$.',
          'Substitute values: $\\Delta v = \\frac{6.626 \\times 10^{-34}\\text{ kg m}^2\\text{ s}^{-1}}{4 \\times 3.1416 \\times 9.11 \\times 10^{-31}\\text{ kg} \\times 10^{-11}\\text{ m}}$.',
          'Compute: $\\Delta v = \\frac{6.626 \\times 10^{-34}}{1.145 \\times 10^{-40}} = 5.79 \\times 10^6\\text{ m s}^{-1}$ (huge uncertainty proving exact Bohr paths are impossible!).',
        ],
        equation: '\\Delta v = \\frac{6.626 \\times 10^{-34}}{4\\pi \\times 9.11 \\times 10^{-31} \\times 10^{-11}} = 5.79 \\times 10^6\\text{ m s}^{-1}',
      },
      {
        id: 'c11-2-q5',
        questionNumber: 'NCERT EXERCISE 2.29 & 2.30',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          '(a) Using $s, p, d, f$ notations, describe the orbital with quantum numbers: (i) $n=2, l=1$, (ii) $n=4, l=0$, (iii) $n=5, l=3$, (iv) $n=3, l=2$. (b) Explain giving reasons which of the sets $(n=0, l=0, m_l=0)$ and $(n=1, l=1, m_l=0)$ are NOT permissible.',
        solutionSteps: [
          '(a) Recall subshell codes $l = 0\\ (s),\\ 1\\ (p),\\ 2\\ (d),\\ 3\\ (f)$: (i) $n=2, l=1 \\rightarrow 2p$; (ii) $n=4, l=0 \\rightarrow 4s$; (iii) $n=5, l=3 \\rightarrow 5f$; (iv) $n=3, l=2 \\rightarrow 3d$.',
          '(b) Set $(n=0, l=0, m_l=0)$ is NOT possible because principal quantum number $n$ can only take positive integer values $1, 2, 3, \\dots$ ($n \\neq 0$).',
          'Set $(n=1, l=1, m_l=0)$ is NOT possible because azimuthal quantum number $l$ ranges only from $0$ to $(n - 1)$; for $n = 1$, $l$ can only be $0$ ($1s$), never $1$ (no $1p$ orbital exists).',
        ],
        equation: '(2,1)\\to 2p,\\quad (4,0)\\to 4s,\\quad (5,3)\\to 5f,\\quad (3,2)\\to 3d',
      },
      {
        id: 'c11-2-q6',
        questionNumber: 'NCERT EXERCISE 2.57',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          'Calculate the total number of angular nodes, radial (spherical) nodes, and total nodes present in $3p$, $4d$, and $5s$ orbitals.',
        solutionSteps: [
          'Formulas: Radial nodes $= n - l - 1$, Angular nodes $= l$, Total nodes $= n - 1$.',
          'For $3p$ ($n=3, l=1$): Radial $= 3 - 1 - 1 = 1$; Angular $= 1$; Total $= 2$.',
          'For $4d$ ($n=4, l=2$): Radial $= 4 - 2 - 1 = 1$; Angular $= 2$; Total $= 3$.',
          'For $5s$ ($n=5, l=0$): Radial $= 5 - 0 - 1 = 4$; Angular $= 0$; Total $= 4$.',
        ],
        equation: '3p: (1\\text{ rad}, 1\\text{ ang}), \\quad 4d: (1\\text{ rad}, 2\\text{ ang}), \\quad 5s: (4\\text{ rad}, 0\\text{ ang})',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-2-ep1',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Chromium ($Z=24$) has the ground-state electronic configuration $[\\text{Ar}]3d^5 4s^1$ rather than $[\\text{Ar}]3d^4 4s^2$. Reason (R): Exactly half-filled $3d^5$ subshells gain extra stability from symmetrical electron distribution and higher exchange energy, while still obeying Pauli’s exclusion principle.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A. (b) Both A and R are true but R is not the correct explanation of A. (c) A is true but R is false. (d) A is false but R is true.',
        stepByStepAnalysis: [
          'In $[\\text{Ar}]3d^5 4s^1$, all five $3d$ orbitals are singly occupied with parallel spins, creating a symmetrical spherical charge cloud and $10$ stabilising exchange pairs (compared to $6$ in $3d^4$).',
          'Because each $3d$ electron occupies a distinct $m_l$ value ($-2, -1, 0, +1, +2$), no two electrons share all four quantum numbers, fully satisfying Pauli’s exclusion principle.',
        ],
        finalAnswer: '(a) Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-2-ep2',
        code: 'BOHR MODEL NUMERICAL · 2 MARKS · He⁺ ION (Z = 2)',
        questionType: 'Board Numerical',
        marks: 2,
        scenario:
          'Bohr’s radius and energy formulas apply to any single-electron hydrogen-like species such as $\\text{He}^+$ ($Z=2$) and $\\text{Li}^{2+}$ ($Z=3$).',
        question:
          'Calculate (i) the energy associated with the first orbit of $\\text{He}^+$ ($Z=2$) and (ii) the radius of this orbit in $\\text{pm}$ and $\\text{nm}$. [2 Marks]',
        stepByStepAnalysis: [
          '(i) [1 Mark] $E_n = -2.18 \\times 10^{-18}\\frac{Z^2}{n^2}\\text{ J}$. For $\\text{He}^+$ ($Z=2, n=1$): $E_1 = -2.18 \\times 10^{-18} \\times \\frac{2^2}{1^2} = -8.72 \\times 10^{-18}\\text{ J}$ (or $-54.4\\text{ eV}$).',
          '(ii) [1 Mark] $r_n = 52.9\\frac{n^2}{Z}\\text{ pm}$. For $Z=2, n=1$: $r_1 = 52.9 \\times \\frac{1^2}{2} = 26.45\\text{ pm} = 0.02645\\text{ nm}$.',
        ],
        finalAnswer: '(i) $E_1(\\text{He}^+) = -8.72 \\times 10^{-18}\\text{ J}$; (ii) $r_1(\\text{He}^+) = 26.45\\text{ pm}$ ($0.02645\\text{ nm}$).',
        equation: 'E_1(\\text{He}^+) = -8.72 \\times 10^{-18}\\text{ J}, \\qquad r_1(\\text{He}^+) = 26.45\\text{ pm}',
      },
      {
        id: 'c11-2-ep3',
        code: 'CASE-BASED QUESTION · 4 MARKS · PHOTOELECTRIC EFFECT',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'A clean potassium metal plate ($W_0 = 2.25\\text{ eV}$, threshold frequency $\\nu_0 = 5.44 \\times 10^{14}\\text{ Hz}$) is illuminated inside an evacuated phototube. Red light ($\\nu = 4.5 \\times 10^{14}\\text{ Hz}$) of very high brightness produces zero photocurrent, whereas dim violet light ($\\nu = 7.5 \\times 10^{14}\\text{ Hz}$) immediately triggers an electric current.',
        question:
          '(i) Why does intense red light fail to eject even a single electron from potassium? [1 Mark] (ii) How does doubling the intensity of the violet light affect (a) the number of emitted photoelectrons and (b) their maximum kinetic energy? [2 Marks] (iii) Calculate the maximum kinetic energy of photoelectrons ejected by the violet light ($h = 6.626 \\times 10^{-34}\\text{ J s}$). [1 Mark]',
        stepByStepAnalysis: [
          '(i) [1 Mark] The frequency of red light ($4.5 \\times 10^{14}\\text{ Hz}$) is below potassium’s threshold frequency ($\\nu_0 = 5.44 \\times 10^{14}\\text{ Hz}$); individual photons lack the minimum work function energy $W_0$ regardless of intensity.',
          '(ii) [2 Marks] Doubling intensity (a) doubles the number of photoelectrons emitted per second (more photons strike per second), while (b) maximum kinetic energy remains completely unchanged because frequency $\\nu$ is unchanged.',
          '(iii) [1 Mark] $\\text{KE}_{\\text{max}} = h(\\nu - \\nu_0) = 6.626 \\times 10^{-34} \\times (7.5 - 5.44) \\times 10^{14} = 1.365 \\times 10^{-19}\\text{ J}$.',
        ],
        finalAnswer: '(i) $\\nu_{\\text{red}} < \\nu_0$; (ii) count doubles, $\\text{KE}_{\\text{max}}$ unchanged; (iii) $1.365 \\times 10^{-19}\\text{ J}$.',
        equation: '\\text{KE}_{\\text{max}} = 6.626 \\times 10^{-34} \\times 2.06 \\times 10^{14} = 1.365 \\times 10^{-19}\\text{ J}',
      },
      {
        id: 'c11-2-ep4',
        code: 'ORBITAL FILLING & UNPAIRED ELECTRONS DRILL · 3 MARKS',
        questionType: 'Ion Configuration',
        marks: 3,
        scenario:
          'Writing accurate ground-state configurations and counting unpaired electrons is essential for predicting paramagnetism and magnetic moments across Classes XI and XII.',
        question:
          'Write the complete valence electronic configurations and find the number of unpaired electrons in: (i) $\\text{Fe}^{2+}$ ($Z=26$), (ii) $\\text{Cr}$ ($Z=24$), and (iii) $\\text{Cu}^+$ ($Z=29$). [3 Marks]',
        stepByStepAnalysis: [
          '(i) [1 Mark] $\\text{Fe}\\ (Z=26): [\\text{Ar}]3d^6 4s^2$. Removing two $4s$ electrons gives $\\text{Fe}^{2+}: [\\text{Ar}]3d^6 \\rightarrow [\\uparrow\\downarrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow] = 4\\text{ unpaired electrons}$.',
          '(ii) [1 Mark] $\\text{Cr}\\ (Z=24)$ adopts the half-filled exception $[\\text{Ar}]3d^5 4s^1 \\rightarrow 5$ unpaired $3d$ electrons $+ 1$ unpaired $4s$ electron $= 6\\text{ unpaired electrons}$.',
          '(iii) [1 Mark] $\\text{Cu}\\ (Z=29): [\\text{Ar}]3d^{10} 4s^1$. Removing the single $4s$ electron gives $\\text{Cu}^+: [\\text{Ar}]3d^{10} \\rightarrow 0\\text{ unpaired electrons}$ (diamagnetic).',
        ],
        finalAnswer: '(i) $\\text{Fe}^{2+}: [\\text{Ar}]3d^6$ ($4$ unpaired); (ii) $\\text{Cr}: [\\text{Ar}]3d^5 4s^1$ ($6$ unpaired); (iii) $\\text{Cu}^+: [\\text{Ar}]3d^{10}$ ($0$ unpaired).',
      },
    ],
  },
  {
    id: 'c11-ch3',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 3,
    title: 'Classification of Elements and Periodicity in Properties',
    subtitle:
      'Moseley’s modern periodic law, s/p/d/f block architecture, IUPAC Z > 100 naming, atomic/isoelectronic radii, ionisation & electron-gain anomalies, diagonal relationships, and Period-3 oxides',
    accessionCode: 'ACC. XI.03 · PERIODIC ARCHITECTURE',
    linkedSpecimenId: 'atom-isotope-builder',
    diagramType: 'periodic-trends',
    headerMeta: [
      'CBSE Class XI Core',
      '5 Core Modules',
      '2 Visual Plates',
      'Periodic Trends & Anomalies',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'Modern Periodic Law',
      'atomic number',
      'effective nuclear charge',
      'screening effect',
      'shielding effect',
      'isoelectronic species',
      'ionisation enthalpy',
      'penetration effect',
      'half-filled subshell',
      'inter-electronic repulsion',
      'noble-gas core',
      'electron gain enthalpy',
      'electronegativity',
      'Pauling scale',
      'anomalous behaviour',
      'diagonal relationship',
      'polarising power',
      'vacant d-orbitals',
      'amphoteric oxide',
      'neutral oxides',
      'IUPAC nomenclature',
    ],
    curatorialLead:
      'Henry Moseley’s X-ray spectra proved that atomic number $Z$—not atomic mass—is the fundamental periodic coordinate of matter. Across every period and down every group, the tug-of-war between effective nuclear charge ($Z_{\\text{eff}}$) and inner-shell shielding sculpts atomic radii, ionisation jumps, halogen electron-gain traps, diagonal partnerships, and the acid–base spectrum of oxides.',
    sections: [
      // MODULE 01
      {
        heading: '01. Modern Periodic Law, Four Blocks (s, p, d, f) & IUPAC Naming (Z > 100)',
        prose: [
          'In 1913, Henry Moseley observed that plotting the square root of characteristic X-ray frequency ($\\sqrt{\\nu}$) against atomic number $Z$ gives a straight line ($\\sqrt{\\nu} = a(Z - b)$), whereas plotting against atomic mass does not. This established the Modern Periodic Law: the physical and chemical properties of elements are periodic functions of their atomic numbers.',
          'The long form of the Periodic Table organises 118 elements into 7 horizontal periods (matching the valence principal quantum number $n$) and 18 vertical groups divided into four blocks ($s, p, d, f$) based on the subshell receiving the differentiating (last) electron.',
        ],
        equations: [
          {
            label: 'Moseley’s X-Ray Frequency Law (Resolves Ar/K & Te/I Mass Inversions)',
            latex: '\\sqrt{\\nu} = a(Z - b)',
          },
        ],
        tables: [
          {
            title: 'Master Reference Table · Four Blocks of the Modern Periodic Table',
            columns: ['Block', 'Groups', 'General Valence Configuration', 'Key Chemical Signature'],
            rows: [
              [
                '$s$-Block',
                'Groups 1–2',
                '$ns^{1\\text{–}2}$',
                'Soft reactive metals, low $\\Delta_i H$, fixed $+1$/$+2$ oxidation states, strongly basic oxides (except $\\text{BeO}$).',
              ],
              [
                '$p$-Block',
                'Groups 13–18',
                '$ns^2 np^{1\\text{–}6}$ (He: $1s^2$)',
                'Includes metals, metalloids, non-metals, halogens, and noble gases; forms covalent molecules and acidic/amphoteric oxides.',
              ],
              [
                '$d$-Block (Transition)',
                'Groups 3–12',
                '$(n-1)d^{1\\text{–}10} ns^{0\\text{–}2}$',
                'Variable oxidation states, coloured paramagnetic ions, alloy & catalyst formation ($\\text{Zn, Cd, Hg}$ have full $d^{10}$).',
              ],
              [
                '$f$-Block (Inner Transition)',
                'Lanthanoids & Actinoids',
                '$(n-2)f^{1\\text{–}14} (n-1)d^{0\\text{–}1} ns^2$',
                'Heavy metals placed below the main table; $4f$ ($Z = 58\\text{–}71$) and radioactive $5f$ ($Z = 90\\text{–}103$) series.',
              ],
            ],
          },
          {
            title: 'IUPAC Systematic Nomenclature for Superheavy Elements (Z > 100)',
            columns: ['Digit', 'Root', 'Symbol', 'Digit', 'Root', 'Symbol'],
            rows: [
              ['$0$', 'nil', 'n', '$5$', 'pent', 'p'],
              ['$1$', 'un', 'u', '$6$', 'hex', 'h'],
              ['$2$', 'bi', 'b', '$7$', 'sept', 's'],
              ['$3$', 'tri', 't', '$8$', 'oct', 'o'],
              ['$4$', 'quad', 'q', '$9$', 'enn', 'e'],
            ],
          },
        ],
        miniCards: {
          heading: 'WORKED IUPAC NAMING EXAMPLES (GUARANTEED 1-MARK EXAM DRILL)',
          columns: 3,
          items: [
            {
              badge: 'Z = 104',
              title: 'Unnilquadium (Unq)',
              body: 'Digits $1\\text{–}0\\text{–}4$ $\\rightarrow$ un + nil + quad + ium. Official IUPAC name: **Rutherfordium** ($\\text{Rf}$).',
            },
            {
              badge: 'Z = 118',
              title: 'Ununoctium (Uuo)',
              body: 'Digits $1\\text{–}1\\text{–}8$ $\\rightarrow$ un + un + oct + ium. Official IUPAC name: **Oganesson** ($\\text{Og}$, Group 18).',
            },
            {
              badge: 'Z = 120 (Predicted)',
              title: 'Unbinilium (Ubn)',
              body: 'Digits $1\\text{–}2\\text{–}0$ $\\rightarrow$ un + bi + nil + ium. Would enter Period 8, Group 2 ($8s^2$ alkaline earth metal).',
            },
          ],
        },
        examTraps: [
          {
            title: 'IUPAC Spelling Elision Rules (bi + ium & enn + nil)',
            warning:
              'Drop one “i” when “bi” or “tri” precedes “-ium” ($Z=102$: Unnilbium, NOT Unnilbiium; $Z=103$: Unniltrium) and drop one “n” when “enn” precedes “nil” ($Z=190$: Unennilium, NOT Unennnilium).',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Atomic Radii, Ionic Radii & Isoelectronic Species',
        prose: [
          'Because an electron cloud has no sharp boundary, atomic size is measured from internuclear distances as covalent radius (half the single-bond distance between identical non-metal atoms), metallic radius (half the distance between adjacent metal nuclei in a crystal), or van der Waals radius (half the distance between non-bonded adjacent molecules). For the same element, $r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}$.',
          'Across a period (left to right), electrons enter the same valence shell ($n$ constant) while nuclear charge $Z$ rises by $+1$ per step. Inner-shell shielding changes minimally, so effective nuclear charge $Z_{\\text{eff}}$ increases and pulls the valence shell tightly inward—causing atomic radius to decrease steadily (with noble gases showing a sudden jump because only their larger van der Waals radius is measured).',
          'Down a group (top to bottom), each step adds a brand-new principal energy shell ($n$ increases) and extra inner screening shells, which outweighs the rise in $Z$—so atomic radius increases regularly.',
        ],
        equations: [
          {
            label: 'Effective Nuclear Charge (Higher Effective Nuclear Pull Contracts Valence Shell)',
            latex: 'Z_{\\text{eff}} = Z - \\sigma',
          },
          {
            label: 'Master 10-Electron Isoelectronic Radius Order (171 pm down to 50 pm)',
            latex: 'r(\\text{N}^{3-}) > r(\\text{O}^{2-}) > r(\\text{F}^-) > r(\\text{Na}^+) > r(\\text{Mg}^{2+}) > r(\\text{Al}^{3+})',
          },
        ],
        tables: [
          {
            title: 'Quantitative Proof · 10-Electron Isoelectronic Series (Z vs. Ionic Radius)',
            columns: ['Species', 'Electrons ($e^-$)', 'Protons ($Z$)', '$Z/e$ Ratio', 'Ionic Radius (pm)'],
            rows: [
              ['$\\text{N}^{3-}$', '$10$', '$7$', '$0.70$', '$171$ (Largest)'],
              ['$\\text{O}^{2-}$', '$10$', '$8$', '$0.80$', '$140$'],
              ['$\\text{F}^-$', '$10$', '$9$', '$0.90$', '$136$'],
              ['$\\text{Na}^+$', '$10$', '$11$', '$1.10$', '$95$'],
              ['$\\text{Mg}^{2+}$', '$10$', '$12$', '$1.20$', '$65$'],
              ['$\\text{Al}^{3+}$', '$10$', '$13$', '$1.30$', '$50$ (Smallest)'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · 2 MARKS',
            question:
              'Why is a cation always smaller than its parent atom, whereas an anion is always larger than its parent atom?',
            points: [
              'Cation ($r_{\\text{Na}^+} = 95\\text{ pm} < r_{\\text{Na}} = 186\\text{ pm}$): Loss of valence electron(s) increases effective nuclear charge per remaining electron (and often removes the entire outermost shell), pulling electrons closer to the nucleus.',
              'Anion ($r_{\\text{F}^-} = 136\\text{ pm} > r_{\\text{F}} = 64\\text{ pm}$): Addition of electron(s) heightens inter-electronic repulsion and lowers $Z_{\\text{eff}}$ per electron, causing the electron cloud to expand.',
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Ionisation Enthalpy (ΔᵢH) & Two Famous Period-2 Anomalies',
        prose: [
          'Ionisation enthalpy ($\\Delta_i H$) is the minimum energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state to form a gaseous cation. Removing electrons is always endothermic ($\\Delta_i H > 0$). Successive ionisation enthalpies always increase sharply ($\\Delta_i H_1 < \\Delta_i H_2 < \\Delta_i H_3$) because removing an electron from an already positively charged ion requires overcoming much stronger nuclear attraction.',
          'Across Period 2, $\\Delta_i H_1$ generally climbs from $\\text{Li}$ ($520\\text{ kJ mol}^{-1}$) to $\\text{Ne}$ ($2080\\text{ kJ mol}^{-1}$) as atomic radius shrinks and $Z_{\\text{eff}}$ increases. However, two celebrated NCERT exceptions break the smooth climb—shown in Curatorial Plate II above.',
        ],
        equations: [
          {
            label: 'First & Second Ionisation Processes (Always Endothermic)',
            latex: '\\text{X}(g) \\xrightarrow{\\Delta_i H_1} \\text{X}^+(g) + e^-, \\qquad \\text{X}^+(g) \\xrightarrow{\\Delta_i H_2} \\text{X}^{2+}(g) + e^-',
          },
          {
            label: 'Observed Period-2 First Ionisation Enthalpy Sequence (Be > B & N > O)',
            latex: '\\text{Li} < \\mathbf{\\text{B} < \\text{Be}} < \\text{C} < \\mathbf{\\text{O} < \\text{N}} < \\text{F} < \\text{Ne}',
          },
        ],
        miniCards: {
          heading: 'TWO MANDATORY CBSE IONISATION ANOMALIES',
          columns: 2,
          items: [
            {
              badge: 'ANOMALY 01 · PENETRATION EFFECT',
              title: 'Be (899 kJ/mol) > B (801 kJ/mol)',
              body: '$\\text{Be}$ ($1s^2 2s^2$) loses a deeply penetrating, strongly held $2s$ electron. $\\text{B}$ ($1s^2 2s^2 2p^1$) loses a higher-energy $2p$ electron that is effectively shielded from the nucleus by the inner $2s^2$ electrons.',
            },
            {
              badge: 'ANOMALY 02 · HALF-FILLED STABILITY',
              title: 'N (1402 kJ/mol) > O (1314 kJ/mol)',
              body: '$\\text{N}$ ($1s^2 2s^2 2p_x^1 2p_y^1 2p_z^1$) has an extra-stable, symmetrically half-filled $2p^3$ subshell. $\\text{O}$ ($2p_x^2 2p_y^1 2p_z^1$) has two paired electrons in one $2p$ orbital whose inter-electronic repulsion makes removing the fourth electron easier.',
            },
          ],
        },
        examTraps: [
          {
            title: 'The Successive Ionisation Flip: Na vs. Mg (ΔᵢH₁ vs. ΔᵢH₂)',
            warning:
              '$\\Delta_i H_1(\\text{Na}, 496) < \\Delta_i H_1(\\text{Mg}, 737)$ because $\\text{Mg}$ has smaller size and paired $3s^2$. Yet $\\Delta_i H_2(\\text{Na}, 4562\\text{ kJ mol}^{-1}) \\gg \\Delta_i H_2(\\text{Mg}, 1451\\text{ kJ mol}^{-1})$ because after losing one electron, $\\text{Na}^+$ achieves a closed noble-gas $[\\text{Ne}]$ core ($2s^2 2p^6$), whereas $\\text{Mg}^+$ ($[\\text{Ne}]3s^1$) readily loses its second $3s$ electron to attain $[\\text{Ne}]$.',
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Electron Gain Enthalpy (ΔₑgH) & Electronegativity (EN)',
        prose: [
          'Electron gain enthalpy ($\\Delta_{eg} H$) is the enthalpy change when a neutral isolated gaseous atom accepts an electron to form a gaseous anion: $\\text{X}(g) + e^- \\rightarrow \\text{X}^-(g)$. For halogens, $\\Delta_{eg} H$ is highly negative (exothermic) because accepting one electron completes a noble-gas octet. For noble gases (and $\\text{Be}, \\text{Mg}, \\text{N}$), $\\Delta_{eg} H$ is positive (endothermic) because the added electron must enter a higher-energy shell or disrupt a stable filled/half-filled subshell.',
          'Electronegativity ($\\text{EN}$) is NOT a directly measurable thermodynamic enthalpy; it is the qualitative tendency of an atom in a covalent molecule to attract the shared pair of electrons toward itself. On the Pauling scale, Fluorine ($4.0$) is the most electronegative element, followed by Oxygen ($3.5$) and Nitrogen/Chlorine ($3.0$).',
        ],
        equations: [
          {
            label: 'Halogen & Chalcogen Electron Gain Anomalies (Cl −349 vs. F −328; S −200 vs. O −141 kJ/mol)',
            latex: '|\\Delta_{eg}H(\\text{Cl})| > |\\Delta_{eg}H(\\text{F})| > |\\Delta_{eg}H(\\text{Br})| > |\\Delta_{eg}H(\\text{I})|, \\qquad |\\Delta_{eg}H(\\text{S})| > |\\Delta_{eg}H(\\text{O})|',
          },
          {
            label: 'Second Electron Gain Enthalpy of Oxygen (Always Endothermic)',
            latex: '\\text{O}(g) + e^- \\to \\text{O}^-(g)\\ (\\Delta_{eg}H_1 = -141\\text{ kJ mol}^{-1}), \\qquad \\text{O}^-(g) + e^- \\to \\text{O}^{2-}(g)\\ (\\Delta_{eg}H_2 = +780\\text{ kJ mol}^{-1})',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'GUARANTEED BOARD TRAP · 2 MARKS',
            question:
              'Why is the electron gain enthalpy of Chlorine ($-349\\text{ kJ mol}^{-1}$) more negative than that of Fluorine ($-328\\text{ kJ mol}^{-1}$), even though Fluorine is more electronegative?',
            points: [
              'In Fluorine, the incoming electron enters the compact, crowded $2p$ subshell ($n = 2$), where it suffers strong inter-electronic repulsion from the seven densely packed valence electrons.',
              'In Chlorine, the incoming electron enters the larger, more diffused $3p$ subshell ($n = 3$), where inter-electronic repulsion is much lower—releasing more net energy upon electron capture. (Identical reason explains why $\\text{S} > \\text{O}$.)',
            ],
          },
        ],
        tables: [
          {
            title: 'Exam Comparison · Electron Gain Enthalpy vs. Electronegativity',
            columns: ['Property', 'Electron Gain Enthalpy ($\\Delta_{eg}H$)', 'Electronegativity ($\\text{EN}$)'],
            rows: [
              ['Context', 'Isolated gaseous atom', 'Atom bonded inside a covalent molecule'],
              ['Nature & Units', 'Experimentally measurable energy ($\\text{kJ mol}^{-1}$ or $\\text{eV}$)', 'Relative dimensionless number (Pauling scale)'],
              ['Highest Element', 'Chlorine ($\\text{Cl}, -349\\text{ kJ mol}^{-1}$)', 'Fluorine ($\\text{F}, 4.0$)'],
              ['Constancy', 'Constant for a given element', 'Varies with oxidation state and hybridisation ($sp > sp^2 > sp^3$)'],
            ],
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Anomalous 2nd-Period Behaviour, Diagonal Relationship & Oxides Across Period 3',
        prose: [
          'The first member of each $s$- and $p$-block group ($\\text{Li, Be, B, C, N, O, F}$) behaves markedly differently from the heavier elements of its own group. Four root causes explain every Period-2 anomaly: (1) exceptionally small atomic size, (2) high charge-to-radius ratio (polarising power), (3) high electronegativity, and (4) complete absence of vacant $d$-orbitals in the $n=2$ valence shell—restricting maximum covalency to $4$ (hence $[\\text{BF}_4]^-$ exists, whereas $[\\text{BF}_6]^{3-}$ does not, while aluminium readily forms $[\\text{AlF}_6]^{3-}$ using $3d$ orbitals).',
          'Because atomic radius decreases across a period and increases down a group, moving diagonally down-right produces nearly opposing effects that cancel out. Consequently, three diagonal pairs—$\\text{Li–Mg}$, $\\text{Be–Al}$, and $\\text{B–Si}$—share remarkably similar charge/radius ratios, electronegativities, and chemical properties (Diagonal Relationship).',
        ],
        miniCards: {
          heading: 'THREE CLASSIC DIAGONAL PARTNERSHIPS',
          columns: 3,
          items: [
            {
              badge: 'PAIR 01 · GROUP 1 & 2',
              title: 'Li ↔ Mg',
              body: 'Both form covalent organometallics, yield monoxides ($\\text{Li}_2\\text{O}, \\text{MgO}$) and nitrides ($\\text{Li}_3\\text{N}, \\text{Mg}_3\\text{N}_2$), and have thermally unstable carbonates.',
            },
            {
              badge: 'PAIR 02 · GROUP 2 & 13',
              title: 'Be ↔ Al',
              body: 'Both form amphoteric oxides ($\\text{BeO}, \\text{Al}_2\\text{O}_3$), covalent polymeric chlorides, and become passive in conc. $\\text{HNO}_3$.',
            },
            {
              badge: 'PAIR 03 · GROUP 13 & 14',
              title: 'B ↔ Si',
              body: 'Both are hard non-metallic semiconductors forming acidic oxides ($\\text{B}_2\\text{O}_3, \\text{SiO}_2$) and volatile covalent hydrides.',
            },
          ],
        },
        tables: [
          {
            title: 'Master Acid–Base Spectrum · Oxides Across Period 3 & Neutral Oxides',
            columns: ['Oxide', 'Character', 'Reaction with Water / Acid / Base'],
            rows: [
              ['$\\text{Na}_2\\text{O}$', 'Strongly Basic', '$\\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH}$ (strong alkali)'],
              ['$\\text{MgO}$', 'Basic', '$\\text{MgO} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2$ (weak base)'],
              ['$\\text{Al}_2\\text{O}_3$', 'Amphoteric', 'Reacts with both $\\text{HCl}$ (gives $\\text{AlCl}_3$) and $\\text{NaOH}$ (gives $\\text{NaAlO}_2$)'],
              ['$\\text{SiO}_2$', 'Weakly Acidic', 'Dissolves in hot $\\text{NaOH}$ to yield sodium silicate ($\\text{Na}_2\\text{SiO}_3$)'],
              ['$\\text{P}_4\\text{O}_{10}$', 'Acidic', '$\\text{P}_4\\text{O}_{10} + 6\\text{H}_2\\text{O} \\rightarrow 4\\text{H}_3\\text{PO}_4$'],
              ['$\\text{SO}_3$', 'Strongly Acidic', '$\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4$'],
              ['$\\text{Cl}_2\\text{O}_7$', 'Most Strongly Acidic', '$\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$ (perchloric acid)'],
              ['$\\text{CO},\\ \\text{NO},\\ \\text{N}_2\\text{O}$', 'Neutral Oxides', 'Show neither acidic nor basic behaviour with acids, bases, or litmus'],
            ],
          },
        ],
        equations: [
          {
            label: 'Chemical Proof of Amphoteric Nature of Al₂O₃ (Mandatory Exam Equations)',
            latex: '\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}, \\qquad \\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}',
          },
        ],
      },
    ],
    examinerChecklist: [
      'For Isoelectronic species, did you verify that all ions have the exact same electron count first, then rank radius inversely with proton count $Z$ ($\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$)?',
      'For Period-2 $\\Delta_i H_1$ anomalies, did you write “$2s$ penetration & shielding” for $\\text{Be} > \\text{B}$ and “half-filled $2p^3$ stability vs. paired $2p^4$ repulsion” for $\\text{N} > \\text{O}$?',
      'For $\\Delta_{eg} H$ of $\\text{Cl} > \\text{F}$ (and $\\text{S} > \\text{O}$), did you specify “inter-electronic repulsion in the compact $2p$ subshell” instead of vaguely saying “small size”?',
      'For IUPAC names ($Z > 100$), did you apply the elision rules ($\\text{bi} + \\text{ium} = \\text{bium}$, $\\text{enn} + \\text{nil} = \\text{ennil}$) and write the 3-letter symbol with only the first letter capitalised?',
      'For Oxide classification, did you memorise the three Neutral Oxides ($\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$) and the balanced amphoteric equations of $\\text{Al}_2\\text{O}_3$ with $\\text{HCl}$ and $\\text{NaOH}$?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'Across Period ($\\rightarrow$): $Z_{\\text{eff}} \\uparrow$, Atomic Radius $\\downarrow$, $\\Delta_i H \\uparrow$ (exceptions $\\text{Be}>\\text{B}$ and $\\text{N}>\\text{O}$), $\\text{EN} \\uparrow$, Metallic character $\\downarrow$, Oxide acidity $\\uparrow$.',
        'Down Group ($\\downarrow$): Shells ($n$) $\\uparrow$, Atomic Radius $\\uparrow$, $\\Delta_i H \\downarrow$, $\\text{EN} \\downarrow$, Metallic character $\\uparrow$, Oxide basicity $\\uparrow$.',
        'Top 2 Exam Traps: $|\\Delta_{eg} H(\\text{Cl})| > |\\Delta_{eg} H(\\text{F})|$ (compact $2p$ repulsion) and $\\Delta_i H_2(\\text{Na}) \\gg \\Delta_i H_2(\\text{Mg})$ ($\\text{Na}^+$ has closed $[\\text{Ne}]$ core).',
        'Period-3 Oxides: $\\text{Na}_2\\text{O}, \\text{MgO}$ (basic) $\\rightarrow$ $\\text{Al}_2\\text{O}_3$ (amphoteric) $\\rightarrow$ $\\text{SiO}_2, \\text{P}_4\\text{O}_{10}, \\text{SO}_3, \\text{Cl}_2\\text{O}_7$ (acidic). Neutral: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$.',
      ],
      definitions: [
        {
          term: 'Isoelectronic Species',
          text: 'Atoms or ions containing the exact same total number of electrons; their radius decreases strictly as nuclear charge ($Z$) increases.',
        },
        {
          term: 'Ionisation Enthalpy ($\\Delta_i H$) vs. Electron Gain Enthalpy ($\\Delta_{eg} H$)',
          text: '$\\Delta_i H$ is energy absorbed to remove an electron from an isolated gaseous atom (always positive); $\\Delta_{eg} H$ is enthalpy change when a gaseous atom gains an electron (negative for halogens, positive for noble gases).',
        },
        {
          term: 'Diagonal Relationship',
          text: 'Close chemical resemblance between diagonally adjacent Period-2 and Period-3 pairs ($\\text{Li–Mg}$, $\\text{Be–Al}$, $\\text{B–Si}$) due to similar polarising power (charge/radius ratio) and electronegativity.',
        },
      ],
      formulas: [
        {
          label: 'Isoelectronic Size & Halogen Electron Gain Hierarchies',
          latex: '\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}, \\qquad |\\Delta_{eg}H|: \\text{Cl} > \\text{F} > \\text{Br} > \\text{I}',
        },
        {
          label: 'Period-2 First Ionisation Order (Both Anomalies Highlighted)',
          latex: '\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}',
        },
      ],
      comparisonTable: {
        title: 'Quick Reference · Periodic Trends Compass',
        columns: ['Property', 'Across Period ($\\rightarrow$)', 'Down Group ($\\downarrow$)', 'Key Exception'],
        rows: [
          ['Atomic Radius', 'Decreases', 'Increases', 'Noble gases (van der Waals radius)'],
          ['Ionisation Enthalpy ($\\Delta_i H_1$)', 'Increases', 'Decreases', '$\\text{Be} > \\text{B}$ and $\\text{N} > \\text{O}$'],
          ['Electron Gain ($|\\Delta_{eg} H|$)', 'More negative', 'Less negative', '$\\text{Cl} > \\text{F}$ and $\\text{S} > \\text{O}$'],
          ['Electronegativity ($\\text{EN}$)', 'Increases (max $\\text{F} = 4.0$)', 'Decreases', 'Noble gases assigned $\\approx 0$'],
          ['Metallic Character', 'Decreases', 'Increases', 'Metalloids along zig-zag line'],
        ],
      },
      examPointers: [
        {
          title: 'Period-2 Maximum Covalency Rule',
          detail:
            'Period-2 elements have only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$) and NO $2d$ orbitals—so maximum covalency is $4$ ($[\\text{BF}_4]^-$ exists; $[\\text{AlF}_6]^{3-}$ uses $3d$).',
        },
        {
          title: 'Neutral vs. Amphoteric Oxide Instant Recall',
          detail:
            'Neutral = $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$. Amphoteric = $\\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{BeO}, \\text{As}_2\\text{O}_3, \\text{PbO}$.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-3-q1',
        questionNumber: 'NCERT EXERCISE 3.11',
        badgeTag: '★ High-Yield Exam',
        question:
          'What do you understand by isoelectronic species? Name a species that will be isoelectronic with each of the following atoms or ions: (i) $\\text{F}^-$, (ii) $\\text{Ar}$, (iii) $\\text{Mg}^{2+}$, (iv) $\\text{Rb}^+$.',
        solutionSteps: [
          'Definition: Isoelectronic species are atoms, ions, or molecules that possess the exact same total number of electrons.',
          '(i) $\\text{F}^-$ has $9 + 1 = 10\\text{ electrons}$ $\\rightarrow$ isoelectronic with $\\text{Ne}$, $\\text{Na}^+$, $\\text{O}^{2-}$, $\\text{N}^{3-}$, or $\\text{Mg}^{2+}$.',
          '(ii) $\\text{Ar}$ has $18\\text{ electrons}$ $\\rightarrow$ isoelectronic with $\\text{Cl}^-$, $\\text{S}^{2-}$, $\\text{K}^+$, or $\\text{Ca}^{2+}$.',
          '(iii) $\\text{Mg}^{2+}$ has $12 - 2 = 10\\text{ electrons}$ $\\rightarrow$ isoelectronic with $\\text{Ne}$, $\\text{Na}^+$, $\\text{Al}^{3+}$, or $\\text{F}^-$.',
          '(iv) $\\text{Rb}^+$ has $37 - 1 = 36\\text{ electrons}$ $\\rightarrow$ isoelectronic with $\\text{Kr}$, $\\text{Br}^-$, $\\text{Se}^{2-}$, or $\\text{Sr}^{2+}$.',
        ],
        equation: '\\text{F}^-,\\ \\text{Mg}^{2+} \\ (10e^-):\\ \\text{Ne}; \\quad \\text{Ar}\\ (18e^-):\\ \\text{K}^+; \\quad \\text{Rb}^+\\ (36e^-):\\ \\text{Kr}',
      },
      {
        id: 'c11-3-q2',
        questionNumber: 'NCERT EXERCISE 3.16',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          'Among the second-period elements, the actual first ionisation enthalpies follow the order $\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}$. Explain why (i) $\\text{Be}$ has higher $\\Delta_i H_1$ than $\\text{B}$, and (ii) $\\text{O}$ has lower $\\Delta_i H_1$ than $\\text{N}$ and $\\text{F}$.',
        solutionSteps: [
          '(i) $\\text{Be} > \\text{B}$: Electronic configurations are $\\text{Be} = 1s^2 2s^2$ and $\\text{B} = 1s^2 2s^2 2p^1$. The $2s$ electron in $\\text{Be}$ penetrates closer to the nucleus and is more tightly held than the $2p$ electron in $\\text{B}$, which is effectively shielded by the filled $2s^2$ subshell.',
          '(ii) $\\text{O} < \\text{N}$: $\\text{N}$ ($1s^2 2s^2 2p_x^1 2p_y^1 2p_z^1$) possesses an extra-stable, symmetrically half-filled $2p^3$ subshell. In $\\text{O}$ ($1s^2 2s^2 2p_x^2 2p_y^1 2p_z^1$), pairing two electrons in the same $2p$ orbital introduces inter-electronic repulsion, making the fourth $2p$ electron easier to remove.',
          '(iii) $\\text{O} < \\text{F}$: Moving from $\\text{O}$ ($Z=8$) to $\\text{F}$ ($Z=9$), effective nuclear charge increases and atomic radius shrinks without introducing extra shielding, so $\\text{F}$ binds its $2p$ electrons much more strongly.',
        ],
        equation: '\\Delta_i H_1:\\ \\text{Be}\\ (899) > \\text{B}\\ (801), \\qquad \\text{N}\\ (1402) > \\text{O}\\ (1314)\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-3-q3',
        questionNumber: 'NCERT EXERCISE 3.20',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          'How would you explain the fact that the electron gain enthalpy of $\\text{O}$ or $\\text{F}$ is less negative than that of the succeeding element ($\\text{S}$ or $\\text{Cl}$)?',
        solutionSteps: [
          'In $\\text{O}$ and $\\text{F}$, the added electron enters the small, compact $n = 2$ ($2p$) quantum shell.',
          'Because the $2p$ subshell has a very small spatial volume, the incoming electron experiences strong inter-electronic repulsion from the valence electrons already crowded there, lowering the net energy released.',
          'In $\\text{S}$ and $\\text{Cl}$, the added electron occupies the larger, more spacious $n = 3$ ($3p$) subshell where electron–electron repulsion is much weaker, making $\\Delta_{eg} H$ significantly more negative.',
        ],
        equation: '\\Delta_{eg}H(\\text{Cl}) = -349 < \\Delta_{eg}H(\\text{F}) = -328\\text{ kJ mol}^{-1}; \\quad \\text{S}\\ (-200) < \\text{O}\\ (-141)',
      },
      {
        id: 'c11-3-q4',
        questionNumber: 'NCERT EXERCISE 3.14',
        badgeTag: '★ High-Yield Concept',
        question:
          'What is the basic difference between the terms electron gain enthalpy and electronegativity?',
        solutionSteps: [
          'Electron gain enthalpy ($\\Delta_{eg} H$) measures the quantitative tendency of an isolated gaseous atom to accept an additional electron to form a gaseous anion, expressed in $\\text{kJ mol}^{-1}$ or $\\text{eV atom}^{-1}$.',
          'Electronegativity ($\\text{EN}$) measures the relative qualitative tendency of an atom inside a covalently bonded molecule to attract the shared pair of electrons toward itself; it is dimensionless (Pauling scale).',
          'While $\\Delta_{eg} H$ is a fixed measurable value for an element, $\\text{EN}$ depends on the element’s chemical environment (oxidation state and hybridisation).',
        ],
      },
      {
        id: 'c11-3-q5',
        questionNumber: 'NCERT EXERCISE 3.28',
        badgeTag: '★ High-Yield Exam',
        question:
          '(a) Arrange the elements $\\text{B, Al, Mg, K}$ in increasing order of metallic character, and $\\text{B, C, N, F, Si}$ in increasing order of non-metallic character. (b) Write the IUPAC systematic name and symbol for $Z = 104$ and $Z = 118$.',
        solutionSteps: [
          '(a) Metallic character decreases across a period and increases down a group: $\\text{B} < \\text{Al} < \\text{Mg} < \\text{K}$.',
          'Non-metallic character increases across a period and decreases down a group: $\\text{Si} < \\text{B} < \\text{C} < \\text{N} < \\text{F}$.',
          '(b) $Z = 104$ ($1=\\text{un}, 0=\\text{nil}, 4=\\text{quad}$): **Unnilquadium** ($\\text{Unq}$, Rutherfordium).',
          '$Z = 118$ ($1=\\text{un}, 1=\\text{un}, 8=\\text{oct}$): **Ununoctium** ($\\text{Uuo}$, Oganesson).',
        ],
        equation: '\\text{Metallic: } \\text{B} < \\text{Al} < \\text{Mg} < \\text{K}, \\qquad \\text{Non-metallic: } \\text{Si} < \\text{B} < \\text{C} < \\text{N} < \\text{F}',
      },
      {
        id: 'c11-3-q6',
        questionNumber: 'NCERT EXERCISE 3.31 & 3.32',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          'Show by balanced chemical reactions with water, acid, or base that $\\text{Na}_2\\text{O}$ is a basic oxide, $\\text{Cl}_2\\text{O}_7$ is an acidic oxide, and $\\text{Al}_2\\text{O}_3$ is an amphoteric oxide.',
        solutionSteps: [
          'Basic oxide ($\\text{Na}_2\\text{O}$): Dissolves vigorously in water to form a strong alkali ($\\text{NaOH}$) that turns red litmus blue: $\\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH}$.',
          'Acidic oxide ($\\text{Cl}_2\\text{O}_7$): Dissolves in water to form perchloric acid ($\\text{HClO}_4$), a strong acid turning blue litmus red: $\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$.',
          'Amphoteric oxide ($\\text{Al}_2\\text{O}_3$): Reacts as a base with hydrochloric acid ($\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}$) and as an acid with sodium hydroxide ($\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}$).',
        ],
        equation: '\\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\to 2\\text{NaOH}, \\qquad \\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\to 2\\text{HClO}_4',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-3-cbq1',
        code: 'ASSERTION–REASON · XI-03 · ELECTRON GAIN ANOMALY',
        scenario:
          'Assertion (A): The electron gain enthalpy of Chlorine is more negative than that of Fluorine.\nReason (R): An incoming electron added to the compact $2p$ subshell of Fluorine experiences much greater inter-electronic repulsion than one entering the larger $3p$ subshell of Chlorine.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation; (C) A is true, R is false; (D) A is false, R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): $\\Delta_{eg} H(\\text{Cl}) = -349\\text{ kJ mol}^{-1}$ vs. $\\Delta_{eg} H(\\text{F}) = -328\\text{ kJ mol}^{-1}$. Thus Chlorine has a more negative electron gain enthalpy — Assertion (A) is TRUE.',
          'Verify Reason (R): Fluorine’s $n = 2$ ($2p$) subshell is extremely compact, creating intense inter-electronic repulsion on an added electron compared to Chlorine’s diffused $3p$ subshell — Reason (R) is TRUE and directly explains (A).',
        ],
        finalAnswer: 'Option (A) — Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-3-cbq2',
        code: '2-MARK EXAM REASONING · XI-03 · Na VS Mg IONISATION',
        scenario:
          'Experimental ionisation enthalpies (in $\\text{kJ mol}^{-1}$) are: $\\text{Na}: \\Delta_i H_1 = 496,\\ \\Delta_i H_2 = 4562$; $\\text{Mg}: \\Delta_i H_1 = 737,\\ \\Delta_i H_2 = 1451$.',
        question:
          'Explain why the first ionisation enthalpy of sodium is lower than that of magnesium, whereas its second ionisation enthalpy is more than three times higher than that of magnesium.',
        stepByStepAnalysis: [
          'First Ionisation ($\\Delta_i H_1$) [1 Mark]: $\\text{Na}$ ($[\\text{Ne}]3s^1$) has a larger atomic radius and lower nuclear charge than $\\text{Mg}$ ($[\\text{Ne}]3s^2$), which also enjoys a completely filled $3s^2$ subshell. Hence $\\Delta_i H_1(\\text{Na}) < \\Delta_i H_1(\\text{Mg})$.',
          'Second Ionisation ($\\Delta_i H_2$) [1 Mark]: After losing one electron, $\\text{Na}^+$ attains the exceptionally stable closed-shell noble-gas configuration $[\\text{Ne}]$ ($1s^2 2s^2 2p^6$). Disrupting this inner $2p^6$ core demands huge energy ($4562\\text{ kJ mol}^{-1}$), whereas $\\text{Mg}^+$ ($[\\text{Ne}]3s^1$) easily loses its remaining $3s$ electron to attain $[\\text{Ne}]$.',
        ],
        finalAnswer:
          '$\\Delta_i H_1(\\text{Na}) < \\Delta_i H_1(\\text{Mg})$ due to smaller size and filled $3s^2$ of $\\text{Mg}$; $\\Delta_i H_2(\\text{Na}) \\gg \\Delta_i H_2(\\text{Mg})$ because $\\text{Na}^+$ possesses a stable noble-gas $[\\text{Ne}]$ core.',
      },
      {
        id: 'c11-3-cbq3',
        code: 'CASE-BASED QUESTION · XI-03 · ISOELECTRONIC & DIAGONAL PAIRS',
        scenario:
          'A Periodic Table exhibit displays six $10$-electron ions—$\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$—alongside two diagonally paired Period-2/Period-3 couples: $\\text{Li–Mg}$ and $\\text{Be–Al}$.',
        question:
          '(i) Identify the largest and smallest ions in the $10$-electron series and state the governing principle. (ii) Why do $\\text{Be}$ and $\\text{Al}$ show a diagonal relationship? (iii) Why can $\\text{Al}$ form $[\\text{AlF}_6]^{3-}$ while $\\text{B}$ is limited to $[\\text{BF}_4]^-$?',
        stepByStepAnalysis: [
          '(i) [1 Mark] Largest ion $= \\text{N}^{3-}$ ($Z = 7$); smallest ion $= \\text{Al}^{3+}$ ($Z = 13$). In an isoelectronic series, higher nuclear charge pulls the same $10$-electron cloud closer, shrinking ionic radius.',
          '(ii) [1 Mark] Moving right from $\\text{Be}$ to $\\text{B}$ shrinks size and raises charge; moving down to $\\text{Al}$ enlarges size. The two effects cancel, giving $\\text{Be}^{2+}$ and $\\text{Al}^{3+}$ nearly identical charge-to-radius ratios (polarising power) and electronegativities.',
          '(iii) [2 Marks] Boron ($n = 2$) has only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$) and lacks vacant $d$-orbitals, capping its covalency at $4$ ($[\\text{BF}_4]^-$). Aluminium ($n = 3$) possesses vacant $3d$ orbitals and can expand its octet to covalency $6$ ($[\\text{AlF}_6]^{3-}$).',
        ],
        finalAnswer:
          '(i) Largest: $\\text{N}^{3-}$, Smallest: $\\text{Al}^{3+}$; (ii) Nearly identical charge/radius ratio (polarising power); (iii) $\\text{B}$ lacks vacant $d$-orbitals (max covalency $4$), whereas $\\text{Al}$ uses vacant $3d$ orbitals.',
      },
      {
        id: 'c11-3-cbq4',
        code: 'OXIDE CLASSIFICATION DRILL · XI-03 · 3 MARKS',
        scenario:
          'A chemistry stockroom contains seven oxides: $\\text{Na}_2\\text{O}$, $\\text{Al}_2\\text{O}_3$, $\\text{CO}$, $\\text{SO}_3$, $\\text{NO}$, $\\text{Cl}_2\\text{O}_7$, and $\\text{N}_2\\text{O}$.',
        question:
          '(i) Classify each oxide as strongly basic, amphoteric, strongly acidic, or neutral. (ii) Which oxide yields the strongest oxyacid upon dissolving in water? Write the balanced equation.',
        stepByStepAnalysis: [
          '(i) [2 Marks] Strongly Basic: $\\text{Na}_2\\text{O}$; Amphoteric: $\\text{Al}_2\\text{O}_3$; Strongly Acidic: $\\text{SO}_3$ and $\\text{Cl}_2\\text{O}_7$; Neutral Oxides: $\\text{CO}$, $\\text{NO}$, and $\\text{N}_2\\text{O}$.',
          '(ii) [1 Mark] $\\text{Cl}_2\\text{O}_7$ (highest oxidation state $+7$, extreme right of Period 3) yields perchloric acid—the strongest mineral oxyacid: $\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$.',
        ],
        finalAnswer:
          'Basic: $\\text{Na}_2\\text{O}$; Amphoteric: $\\text{Al}_2\\text{O}_3$; Acidic: $\\text{SO}_3, \\text{Cl}_2\\text{O}_7$; Neutral: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$. Strongest acid from $\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$.',
      },
    ],
  },
  {
    id: 'c11-ch4',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 4,
    title: 'Chemical Bonding and Molecular Structure',
    subtitle:
      'Kossel–Lewis formal charges, Fajans’ rules, resonance & dipole vectors, VSEPR 3D geometries, valence bond hybridisation, LCAO Molecular Orbital Theory, and hydrogen bonding',
    accessionCode: 'ACC. XI.04 · MOLECULAR GEOMETRY',
    linkedSpecimenId: 'vsepr-3d',
    diagramType: 'molecular-orbital',
    headerMeta: [
      'CBSE Class XI Highest-Weightage',
      '5 Core Modules',
      '2 Visual Plates',
      'VSEPR 3D & MOT Diagrams',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'octet rule',
      'formal charge',
      'Fajans’ rules',
      'polarising power',
      'polarisability',
      'resonance',
      'bond order',
      'dipole moment',
      'orbital dipole',
      'VSEPR theory',
      'lone pair–lone pair repulsion',
      'electron-pair geometry',
      'molecular shape',
      'axial bonds',
      'equatorial bonds',
      'sigma bond',
      'pi bond',
      'hybridisation',
      'LCAO',
      'Molecular Orbital Theory',
      's–p mixing',
      'paramagnetic',
      'diamagnetic',
      'intermolecular hydrogen bonding',
      'intramolecular hydrogen bonding',
    ],
    curatorialLead:
      'Why is liquid dioxygen paramagnetic while dinitrogen is diamagnetic? Why does ammonia carry six times the dipole moment of nitrogen trifluoride despite fluorine’s supreme electronegativity? VSEPR repulsion geometry, hybridisation, and Molecular Orbital Theory decode the 3D architecture and stability of every chemical bond.',
    sections: [
      // MODULE 01
      {
        heading: '01. Kossel–Lewis Theory, Formal Charge, Octet Limitations & Fajans’ Rules',
        prose: [
          'Kossel and Lewis proposed that atoms achieve stability by attaining an eight-electron noble-gas valence shell (Octet Rule) either by complete electron transfer (electrovalent / ionic bond) or by mutual electron sharing (covalent bond). When multiple plausible Lewis structures exist for a polyatomic molecule or ion, the most stable structure is chosen using Formal Charge ($\\text{FC}$)—the structure with the smallest formal charges and negative charge placed on the most electronegative atom.',
          'No chemical bond is $100\\%$ ionic or $100\\%$ covalent. According to Fajans’ Rules, a small, highly charged cation distorts (polarises) the electron cloud of a large, highly charged anion, pulling electron density into the internuclear region and imparting covalent character to an ionic bond.',
        ],
        equations: [
          {
            label: 'Formal Charge Formula (V = Valence e⁻, L = Lone-Pair e⁻, S = Shared e⁻)',
            latex: '\\text{FC} = V - L - \\frac{1}{2}S',
          },
          {
            label: 'Formal Charges on Ozone (O=O⁺–O⁻ · Net Charge = 0)',
            latex: '\\text{FC}(\\text{O}_{\\text{central}}) = 6 - 2 - \\frac{6}{2} = +1, \\quad \\text{FC}(\\text{O}_{\\text{double}}) = 6 - 4 - \\frac{4}{2} = 0, \\quad \\text{FC}(\\text{O}_{\\text{single}}) = 6 - 6 - \\frac{2}{2} = -1',
          },
        ],
        miniCards: {
          heading: 'THREE LIMITATIONS OF THE OCTET RULE (DIRECT 3-MARK QUESTION)',
          columns: 3,
          items: [
            {
              badge: 'TYPE 01 · ELECTRON-DEFICIENT',
              title: 'Incomplete Octet (< 8e⁻)',
              body: 'Central atom has fewer than four valence electrons: $\\text{LiCl}$ ($2e^-$), $\\text{BeH}_2$ ($4e^-$), $\\text{BF}_3$ and $\\text{AlCl}_3$ ($6e^-$).',
            },
            {
              badge: 'TYPE 02 · ODD-ELECTRON',
              title: 'Paramagnetic Odd-e⁻ Species',
              body: 'Molecules with an odd total valence electron count cannot pair every electron: $\\text{NO}$ ($11e^-$) and $\\text{NO}_2$ ($17e^-$).',
            },
            {
              badge: 'TYPE 03 · HYPERVALENT',
              title: 'Expanded Octet (> 8e⁻)',
              body: 'Period-3 and heavier elements use vacant $d$-orbitals to hold $10$ or $12$ valence electrons: $\\text{PF}_5$ ($10e^-$), $\\text{SF}_6$ ($12e^-$), $\\text{H}_2\\text{SO}_4$ ($12e^-$).',
            },
          ],
        },
        tables: [
          {
            title: 'Fajans’ Rules · Factors Increasing Covalent Character in Ionic Compounds',
            columns: ['Factor', 'Condition Favouring Covalent Character', 'Classic NCERT Trend'],
            rows: [
              ['Size of Cation', 'Smaller cation $\\rightarrow$ higher charge density & polarising power', '$\\text{LiCl} > \\text{NaCl} > \\text{KCl}$'],
              ['Size of Anion', 'Larger anion $\\rightarrow$ loosely held electron cloud (higher polarisability)', '$\\text{LiI} > \\text{LiBr} > \\text{LiCl} > \\text{LiF}$'],
              ['Magnitude of Charge', 'Higher charge on cation or anion increases distortion', '$\\text{AlCl}_3 > \\text{MgCl}_2 > \\text{NaCl}$'],
              ['Electronic Configuration', 'Pseudo-noble gas $(n-1)d^{10}$ cations polarise far better than $ns^2 np^6$ cations of similar size', '$\\text{CuCl}$ (covalent) $> \\text{NaCl}$ (ionic)'],
            ],
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Bond Parameters, Resonance & Dipole Moment (μ = q × d)',
        prose: [
          'Every covalent bond is quantified by four interrelated parameters: Bond Length (equilibrium internuclear distance), Bond Angle, Bond Enthalpy (energy needed to break one mole of bonds in the gaseous state), and Bond Order (number of bonds between two atoms). Higher bond order produces shorter bond length and larger bond enthalpy: $\\text{C}\\equiv\\text{C}\\ (120\\text{ pm}, 839\\text{ kJ mol}^{-1})$ is far shorter and stronger than $\\text{C=C}\\ (133\\text{ pm})$ and $\\text{C–C}\\ (154\\text{ pm})$.',
          'When a single Lewis structure cannot reproduce experimentally equal bond lengths—as in Ozone ($\\text{O}_3$, where both $\\text{O–O}$ bonds measure $128\\text{ pm}$, intermediate between $148\\text{ pm}$ single and $121\\text{ pm}$ double bonds) or Carbonate ($\\text{CO}_3^{2-}$, three identical $\\text{C–O}$ bonds with $\\text{BO} = 4/3 = 1.33$)—the real molecule is a lower-energy Resonance Hybrid of its canonical structures.',
          'Dipole moment ($\\mu = q \\times d$, expressed in Debye, $1\\text{ D} = 3.33564 \\times 10^{-30}\\text{ C m}$) is a vector quantity directed from the positive to the negative pole (or lone pair). In symmetric molecules like linear $\\text{BeF}_2$ and $\\text{CO}_2$, trigonal planar $\\text{BF}_3$, and tetrahedral $\\text{CCl}_4$, individual polar bond dipoles cancel completely so net $\\mu = 0\\text{ D}$.',
        ],
        equations: [
          {
            label: 'Dipole Moment Vector Magnitude & Debye Conversion',
            latex: '\\mu = q \\times d, \\qquad 1\\text{ D} = 3.33564 \\times 10^{-30}\\text{ C m}',
          },
          {
            label: 'Resonance Bond Order Formula (Applied to CO₃²⁻)',
            latex: '\\text{Bond Order} = \\frac{\\text{Total bonds between pairs}}{\\text{Total equivalent bond positions}} = \\frac{4}{3} = 1.33\\ (\\text{for } \\text{CO}_3^{2-})',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'MOST-ASKED CBSE QUESTION · 2 MARKS',
            question:
              'Why is the dipole moment of $\\text{NH}_3$ ($1.47\\text{ D}$) much higher than that of $\\text{NF}_3$ ($0.23\\text{ D}$), even though $\\text{N–F}$ is more polar than $\\text{N–H}$? (Refer to Plate II above)',
            points: [
              'Both $\\text{NH}_3$ and $\\text{NF}_3$ are trigonal pyramidal with one lone pair on nitrogen whose orbital dipole points upward away from the base.',
              'In $\\text{NH}_3$ ($\\text{EN}: \\text{N} > \\text{H}$), the resultant of the three $\\text{N–H}$ bond dipoles also points upward toward $\\text{N}$, REINFORCING the lone-pair dipole ($\\mu = 1.47\\text{ D}$).',
              'In $\\text{NF}_3$ ($\\text{EN}: \\text{F} > \\text{N}$), the resultant of the three $\\text{N–F}$ bond dipoles points downward toward $\\text{F}$, OPPOSING and partially cancelling the lone-pair dipole ($\\mu = 0.23\\text{ D}$).',
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. VSEPR Theory & Master Molecular Geometry Reference (Interactive 3D Lab)',
        prose: [
          'Valence Shell Electron Pair Repulsion (VSEPR) Theory predicts 3D molecular shapes from one geometric rule: electron pairs (both bond pairs $\\text{BP}$ and lone pairs $\\text{LP}$) around a central atom repel one another and orient themselves as far apart as possible to minimise electrostatic repulsion.',
          'Because a lone pair is localised solely on the central nucleus and occupies a wider angular region than a bond pair stretched between two nuclei, repulsion follows the strict hierarchy $\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}$. This progressively compresses tetrahedral bond angles from $\\text{CH}_4$ ($109.5^\\circ$, $0\\text{ LP}$) to $\\text{NH}_3$ ($107^\\circ$, $1\\text{ LP}$) to $\\text{H}_2\\text{O}$ ($104.5^\\circ$, $2\\text{ LP}$).',
        ],
        equations: [
          {
            label: 'VSEPR Repulsion Hierarchy & Tetrahedral Angle Compression',
            latex: '\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP} \\implies \\angle(\\text{CH}_4, 109.5^\\circ) > \\angle(\\text{NH}_3, 107^\\circ) > \\angle(\\text{H}_2\\text{O}, 104.5^\\circ)',
          },
        ],
        tables: [
          {
            title: 'Master VSEPR Table · All 11 Mandatory NCERT Molecular Shapes',
            columns: ['Molecule', 'BP + LP', 'Electron-Pair Geometry', 'Molecular Shape', 'Bond Angle'],
            rows: [
              ['$\\text{BeCl}_2$', '$2 + 0$', 'Linear', 'Linear', '$180^\\circ$'],
              ['$\\text{BF}_3$', '$3 + 0$', 'Trigonal planar', 'Trigonal planar', '$120^\\circ$'],
              ['$\\text{CH}_4$', '$4 + 0$', 'Tetrahedral', 'Tetrahedral', '$109.5^\\circ$'],
              ['$\\text{NH}_3$', '$3 + 1$', 'Tetrahedral', 'Trigonal pyramidal', '$107^\\circ$'],
              ['$\\text{H}_2\\text{O}$', '$2 + 2$', 'Tetrahedral', 'Bent / V-shaped', '$104.5^\\circ$'],
              ['$\\text{PCl}_5$', '$5 + 0$', 'Trigonal bipyramidal', 'Trigonal bipyramidal', '$90^\\circ,\\ 120^\\circ$'],
              ['$\\text{SF}_4$', '$4 + 1$', 'Trigonal bipyramidal', 'See-saw (LP equatorial)', '$<90^\\circ,\\ <120^\\circ$'],
              ['$\\text{ClF}_3$', '$3 + 2$', 'Trigonal bipyramidal', 'T-shaped (2 LP equatorial)', '$87.5^\\circ$'],
              ['$\\text{SF}_6$', '$6 + 0$', 'Octahedral', 'Octahedral', '$90^\\circ$'],
              ['$\\text{BrF}_5$', '$5 + 1$', 'Octahedral', 'Square pyramidal', '$84.8^\\circ$'],
              ['$\\text{XeF}_4$', '$4 + 2$', 'Octahedral', 'Square planar (LP trans)', '$90^\\circ$'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Never Confuse Electron-Pair Geometry with Molecular Shape!',
            warning:
              'In $\\text{SF}_4$ ($4\\text{ BP} + 1\\text{ LP}$) and $\\text{ClF}_3$ ($3\\text{ BP} + 2\\text{ LP}$), the electron-pair geometry is trigonal bipyramidal, and lone pairs ALWAYS occupy **equatorial** sites (only two $90^\\circ$ neighbours instead of three), yielding See-saw and T-shaped molecular shapes respectively.',
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Valence Bond Theory (σ vs. π) & Hybridisation (sp to sp³d²)',
        prose: [
          'Valence Bond Theory (VBT) explains covalent bonding through directional overlap of half-filled atomic orbitals with opposite electron spins. Head-on (end-to-end) overlap along the internuclear axis creates a strong, cylindrically symmetrical sigma ($\\sigma$) bond permitting free rotation; lateral (sideways) overlap of parallel $p$-orbitals creates a weaker pi ($\\pi$) bond with electron density above and below the nodal plane, restricting rotation.',
          'To explain equivalent bond lengths and observed 3D angles (such as four identical $\\text{C–H}$ bonds at $109.5^\\circ$ in $\\text{CH}_4$), Linus Pauling introduced Hybridisation: the intermixing of atomic orbitals of slightly different energies on the same atom to form an equal number of identical, energetically equivalent hybrid orbitals oriented for minimum repulsion.',
        ],
        tables: [
          {
            title: 'Contrast Table · Sigma (σ) Bond vs. Pi (π) Bond',
            columns: ['Feature', 'Sigma ($\\sigma$) Bond', 'Pi ($\\pi$) Bond'],
            rows: [
              ['Mode of Overlap', 'Head-on (axial) overlap: $s\\text{–}s$, $s\\text{–}p$, $p\\text{–}p$, or hybrid', 'Sideways (lateral) overlap of parallel $p\\text{–}p$ orbitals'],
              ['Bond Strength', 'Stronger (larger extent of overlap)', 'Weaker (smaller lateral overlap)'],
              ['Independent Existence', 'Can exist independently (every single bond is $1\\sigma$)', 'Always accompanies a $\\sigma$ bond (double $= 1\\sigma + 1\\pi$; triple $= 1\\sigma + 2\\pi$)'],
              ['Free Rotation', 'Free rotation around internuclear axis possible', 'Rotation restricted (twisting breaks lateral overlap)'],
            ],
          },
          {
            title: 'Master Hybridisation Blueprint (Steric Number 2 to 6)',
            columns: ['Hybridisation', 'Orbitals Mixed', 'Geometry & Ideal Angles', 'NCERT Examples'],
            rows: [
              ['$sp$', '$1s + 1p$', 'Linear ($180^\\circ$)', '$\\text{BeCl}_2$, $\\text{C}_2\\text{H}_2$ (ethyne), $\\text{CO}_2$'],
              ['$sp^2$', '$1s + 2p$', 'Trigonal planar ($120^\\circ$)', '$\\text{BCl}_3$, $\\text{C}_2\\text{H}_4$ (ethene), $\\text{CO}_3^{2-}$'],
              ['$sp^3$', '$1s + 3p$', 'Tetrahedral ($109.5^\\circ$)', '$\\text{CH}_4$, $\\text{NH}_3$, $\\text{H}_2\\text{O}$, $\\text{C}_2\\text{H}_6$'],
              ['$sp^3d$', '$1s + 3p + 1d_{z^2}$', 'Trigonal bipyramidal ($90^\\circ, 120^\\circ$)', '$\\text{PCl}_5$, $\\text{SF}_4$, $\\text{ClF}_3$'],
              ['$sp^3d^2$', '$1s + 3p + 2d$', 'Octahedral ($90^\\circ$)', '$\\text{SF}_6$, $\\text{BrF}_5$, $\\text{XeF}_4$'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'MANDATORY BOARD QUESTION · 2 MARKS',
            question:
              'Why are the two axial $\\text{P–Cl}$ bonds ($240\\text{ pm}$) in $\\text{PCl}_5$ longer and weaker than the three equatorial $\\text{P–Cl}$ bonds ($202\\text{ pm}$)?',
            points: [
              '$\\text{PCl}_5$ is $sp^3d$ hybridised with trigonal bipyramidal geometry: three equatorial bonds lie in a plane at $120^\\circ$, and two axial bonds stand perpendicular ($90^\\circ$) to that plane.',
              'Each axial bond pair suffers **three** close $90^\\circ$ bond-pair repulsions from the equatorial bonds, whereas each equatorial bond pair suffers only **two** $90^\\circ$ repulsions from the axial bonds.',
              'Greater repulsion elongates and weakens the two axial bonds ($240\\text{ pm}$ vs. $202\\text{ pm}$), explaining why $\\text{PCl}_5$ readily loses $\\text{Cl}_2$ on heating to form $\\text{PCl}_3$.',
            ],
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Molecular Orbital Theory (MOT) & Hydrogen Bonding',
        prose: [
          'Valence Bond Theory mistakenly predicts dioxygen ($\\text{O}_2$) to be diamagnetic with all electrons paired. Linear Combination of Atomic Orbitals (LCAO–MOT) resolves this triumphantly: atomic orbitals combine constructively into lower-energy bonding MOs ($\\sigma, \\pi$) and destructively into higher-energy antibonding MOs ($\\sigma^*, \\pi^*$) containing a nodal plane. Electrons fill these molecule-wide orbitals by Aufbau, Pauli, and Hund’s rules.',
          'Crucially, for lighter diatomics up to $14$ electrons ($\\text{Li}_2, \\text{Be}_2, \\text{B}_2, \\text{C}_2, \\text{N}_2$), $2s\\text{–}2p$ orbital mixing pushes $\\sigma_{2p_z}$ ABOVE degenerate $\\pi_{2p_x} = \\pi_{2p_y}$ (making $\\text{B}_2$ paramagnetic!). Beyond $14$ electrons ($\\text{O}_2, \\text{F}_2$), $\\sigma_{2p_z}$ lies BELOW $\\pi_{2p_x} = \\pi_{2p_y}$, placing the last two electrons of $\\text{O}_2$ unpaired in $\\pi^*_{2p_x}{}^1 = \\pi^*_{2p_y}{}^1$ (Curatorial Plate I).',
          'Finally, when hydrogen is covalently bonded to a tiny, highly electronegative atom ($\\text{F, O, or N}$), it forms an electrostatic Hydrogen Bond ($\\text{X}^{\\delta-}\\text{–H}^{\\delta+}\\cdots\\text{Y}^{\\delta-}$). Intermolecular H-bonding links neighbouring molecules (raising boiling points of $\\text{H}_2\\text{O}, \\text{HF}, \\text{NH}_3$, and *p*-nitrophenol), whereas Intramolecular H-bonding closes a ring within a single molecule (*o*-nitrophenol), preventing association and lowering boiling point.',
        ],
        equations: [
          {
            label: 'MOT Bond Order & Non-Existence Criterion',
            latex: '\\text{Bond Order (BO)} = \\frac{1}{2}(N_b - N_a), \\qquad \\text{He}_2,\\ \\text{Be}_2: \\text{BO} = 0\\ (\\text{unstable / do not exist})',
          },
          {
            label: 'MO Energy Order ≤ 14e⁻ (B₂, C₂, N₂ — s–p Mixing)',
            latex: '\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}',
          },
          {
            label: 'MO Energy Order > 14e⁻ (O₂, F₂ — Standard Order)',
            latex: '\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < \\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y}) < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}',
          },
        ],
        tables: [
          {
            title: 'Master Dioxygen MOT Table · Stability, Bond Length & Magnetism',
            columns: ['Species', 'Total $e^-$', '$N_b,\\ N_a$', 'Bond Order', 'Unpaired $e^-$', 'Magnetic Nature'],
            rows: [
              ['$\\text{O}_2^+$ (dioxygenyl)', '$15$', '$10,\\ 5$', '$2.5$ (Strongest)', '$1$', 'Paramagnetic'],
              ['$\\text{O}_2$ (dioxygen)', '$16$', '$10,\\ 6$', '$2.0$', '$2$', 'Paramagnetic'],
              ['$\\text{O}_2^-$ (superoxide)', '$17$', '$10,\\ 7$', '$1.5$', '$1$', 'Paramagnetic'],
              ['$\\text{O}_2^{2-}$ (peroxide)', '$18$', '$10,\\ 8$', '$1.0$ (Longest)', '$0$', 'Diamagnetic'],
            ],
          },
        ],
        miniCards: {
          heading: 'HYDROGEN BONDING · INTERMOLECULAR VS. INTRAMOLECULAR',
          columns: 2,
          items: [
            {
              badge: 'INTERMOLECULAR H-BONDING',
              title: 'Between Different Molecules (H₂O, HF, p-Nitrophenol)',
              body: 'Creates an extended associated network, dramatically elevating boiling point (explaining why $\\text{H}_2\\text{O}$ is liquid while $\\text{H}_2\\text{S}$ is a gas) and increasing water solubility.',
            },
            {
              badge: 'INTRAMOLECULAR H-BONDING',
              title: 'Within the Same Molecule (o-Nitrophenol)',
              body: 'Forms a 6-membered chelate ring between adjacent $-\\text{OH}$ and $-\\text{NO}_2$ groups, suppressing intermolecular association so *o*-nitrophenol has a lower boiling point and is steam-volatile.',
            },
          ],
        },
      },
    ],
    examinerChecklist: [
      'For Formal Charge, did you write $\\text{FC} = V - L - \\frac{1}{2}S$ explicitly and verify that the sum of all atomic formal charges equals the total charge on the molecule or ion?',
      'For Dipole Moment comparisons ($\\text{NH}_3$ vs. $\\text{NF}_3$), did you draw both the lone-pair orbital dipole and bond dipoles showing reinforcement ($1.47\\text{ D}$) vs. opposition ($0.23\\text{ D}$)?',
      'For VSEPR questions, did you state BOTH the electron-pair geometry and the final molecular shape, placing lone pairs in **equatorial** sites for trigonal bipyramidal species ($\\text{SF}_4, \\text{ClF}_3$)?',
      'For MOT configurations, did you switch the $\\sigma_{2p_z}$ and $\\pi_{2p}$ crossover right at $14$ electrons ($\\text{B}_2, \\text{C}_2, \\text{N}_2$ vs. $\\text{O}_2, \\text{F}_2$)?',
      'For $\\text{O}_2$ stability orders, did you link higher Bond Order directly to higher bond dissociation enthalpy and SHORTER bond length ($\\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^- > \\text{O}_2^{2-}$)?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'Formal Charge $\\text{FC} = V - L - \\frac{1}{2}S$. Fajans’ covalent character increases with small high-charge cations and large high-charge anions.',
        'Dipole moment: $\\mu(\\text{NH}_3) = 1.47\\text{ D} > \\mu(\\text{NF}_3) = 0.23\\text{ D}$ (reinforcing vs. opposing lone-pair dipole); $\\mu(\\text{BeF}_2, \\text{CO}_2, \\text{BF}_3, \\text{CCl}_4) = 0\\text{ D}$.',
        'VSEPR: $\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP} \\implies \\text{CH}_4\\ (109.5^\\circ) > \\text{NH}_3\\ (107^\\circ) > \\text{H}_2\\text{O}\\ (104.5^\\circ)$. $\\text{PCl}_5$ axial bonds ($240\\text{ pm}$) $>$ equatorial ($202\\text{ pm}$).',
        'MOT: $\\text{BO} = \\frac{1}{2}(N_b - N_a)$. Swap $\\sigma_{2p_z}$ above $\\pi_{2p}$ for $\\le 14e^-$. Stability: $\\text{O}_2^+\\ (2.5) > \\text{O}_2\\ (2.0) > \\text{O}_2^-\\ (1.5) > \\text{O}_2^{2-}\\ (1.0)$.',
      ],
      definitions: [
        {
          term: 'Resonance Hybrid',
          text: 'The actual, lowest-energy electronic structure of a molecule (e.g. $\\text{O}_3, \\text{CO}_3^{2-}$) represented as a delocalised weighted blend of equivalent Lewis canonical structures.',
        },
        {
          term: 'Hybridisation',
          text: 'Intermixing of atomic orbitals of comparable energy on the same atom to produce an equal number of identical, directionally oriented hybrid orbitals.',
        },
        {
          term: 'Bond Order (MOT)',
          text: 'Half the difference between bonding and antibonding electrons: $\\text{BO} = \\frac{1}{2}(N_b - N_a)$. Positive $\\text{BO}$ denotes stability; $\\text{BO} = 0$ ($\\text{He}_2, \\text{Be}_2$) means the molecule does not exist.',
        },
      ],
      formulas: [
        {
          label: 'Formal Charge, Dipole Moment & MOT Bond Order',
          latex: '\\text{FC} = V - L - \\frac{1}{2}S, \\qquad \\mu = q \\times d, \\qquad \\text{BO} = \\frac{1}{2}(N_b - N_a)',
        },
        {
          label: 'Dioxygen Species Stability & Bond-Length Trend',
          latex: '\\text{Stability: } \\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^- > \\text{O}_2^{2-}, \\qquad \\text{Bond Length: } \\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}',
        },
      ],
      comparisonTable: {
        title: 'Quick Reference · High-Yield Irregular VSEPR Shapes',
        columns: ['Species', 'BP + LP', 'Hybridisation', 'Molecular Shape'],
        rows: [
          ['$\\text{NH}_3$', '$3 + 1$', '$sp^3$', 'Trigonal pyramidal ($107^\\circ$)'],
          ['$\\text{H}_2\\text{O}$', '$2 + 2$', '$sp^3$', 'Bent / V-shaped ($104.5^\\circ$)'],
          ['$\\text{SF}_4$', '$4 + 1$', '$sp^3d$', 'See-saw'],
          ['$\\text{ClF}_3$', '$3 + 2$', '$sp^3d$', 'T-shaped'],
          ['$\\text{BrF}_5$', '$5 + 1$', '$sp^3d^2$', 'Square pyramidal'],
          ['$\\text{XeF}_4$', '$4 + 2$', '$sp^3d^2$', 'Square planar'],
        ],
      },
      examPointers: [
        {
          title: 'Two Famous Paramagnetic Surprises in MOT',
          detail:
            'Both $\\text{B}_2$ ($10e^-$, $\\pi_{2p_x}^1 = \\pi_{2p_y}^1$ due to $s\\text{–}p$ mixing) and $\\text{O}_2$ ($16e^-$, $\\pi^*_{2p_x}{}^1 = \\pi^*_{2p_y}{}^1$) have $2$ unpaired electrons and are paramagnetic!',
        },
        {
          title: 'Hydrogen Bonding Boiling-Point Order',
          detail:
            'Strong intermolecular H-bonding makes $\\text{H}_2\\text{O} > \\text{HF} > \\text{NH}_3$ far higher boiling than their heavier group hydrides ($\\text{H}_2\\text{S}, \\text{HCl}, \\text{PH}_3$).',
        },
      ],
    },
    deepDives: [
      {
        title: 'Molecular Orbital Energy Ordering: s–p Mixing in B₂, C₂, N₂ vs. O₂, F₂',
        tag: 'LCAO-MOT DERIVATION',
        explanation:
          'For homonuclear diatomic molecules up to $\\text{N}_2$ ($\\le 14e^-$), the small energy separation between $2s$ and $2p_z$ orbitals permits $s\\text{–}p$ mixing, pushing $\\sigma_{2p_z}$ higher in energy than $\\pi_{2p_x} = \\pi_{2p_y}$. For $\\text{O}_2$ and $\\text{F}_2$ ($> 14e^-$), the larger nuclear charge widens the $2s\\text{–}2p$ gap, restoring $\\sigma_{2p_z} < \\pi_{2p_x} = \\pi_{2p_y}$.',
        equations: [
          '\\text{N}_2\\ (14e^-):\\ \\sigma_{1s}^2 \\sigma^*_{1s}{}^2 \\sigma_{2s}^2 \\sigma^*_{2s}{}^2 (\\pi_{2p_x}^2 = \\pi_{2p_y}^2)\\sigma_{2p_z}^2 \\implies \\text{BO} = 3.0\\ (\\text{diamagnetic})',
          '\\text{O}_2\\ (16e^-):\\ \\sigma_{1s}^2 \\sigma^*_{1s}{}^2 \\sigma_{2s}^2 \\sigma^*_{2s}{}^2 \\sigma_{2p_z}^2 (\\pi_{2p_x}^2 = \\pi_{2p_y}^2)(\\pi^*_{2p_x}{}^1 = \\pi^*_{2p_y}{}^1) \\implies \\text{BO} = 2.0\\ (\\text{paramagnetic})',
        ],
        keyTakeaway:
          'Removing an antibonding $\\pi^*$ electron from $\\text{O}_2$ forms $\\text{O}_2^+$ ($\\text{BO} = 2.5$, stronger and shorter); adding $\\pi^*$ electrons lowers bond order ($\\text{O}_2^- = 1.5$, $\\text{O}_2^{2-} = 1.0$).',
      },
    ],
    ncertSolutions: [
      {
        id: 'c11-4-q1',
        questionNumber: 'NCERT EXERCISE 4.7',
        badgeTag: '★ High-Yield Exam',
        question:
          'Discuss the shape of the following molecules using the VSEPR model: $\\text{BeCl}_2$, $\\text{BCl}_3$, $\\text{SiCl}_4$, $\\text{AsF}_5$, $\\text{H}_2\\text{S}$, $\\text{PH}_3$.',
        solutionSteps: [
          '$\\text{BeCl}_2$: $2\\text{ BP} + 0\\text{ LP}$ ($\\text{AB}_2$) $\\rightarrow$ **Linear** ($180^\\circ$).',
          '$\\text{BCl}_3$: $3\\text{ BP} + 0\\text{ LP}$ ($\\text{AB}_3$) $\\rightarrow$ **Trigonal planar** ($120^\\circ$).',
          '$\\text{SiCl}_4$: $4\\text{ BP} + 0\\text{ LP}$ ($\\text{AB}_4$) $\\rightarrow$ **Tetrahedral** ($109.5^\\circ$).',
          '$\\text{AsF}_5$: $5\\text{ BP} + 0\\text{ LP}$ ($\\text{AB}_5$) $\\rightarrow$ **Trigonal bipyramidal** ($90^\\circ, 120^\\circ$).',
          '$\\text{H}_2\\text{S}$: $2\\text{ BP} + 2\\text{ LP}$ ($\\text{AB}_2\\text{E}_2$) $\\rightarrow$ **Bent / V-shaped** ($\\approx 92^\\circ$).',
          '$\\text{PH}_3$: $3\\text{ BP} + 1\\text{ LP}$ ($\\text{AB}_3\\text{E}$) $\\rightarrow$ **Trigonal pyramidal** ($\\approx 93.5^\\circ$).',
        ],
      },
      {
        id: 'c11-4-q2',
        questionNumber: 'NCERT EXERCISE 4.8',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          'Although geometries of $\\text{NH}_3$ and $\\text{H}_2\\text{O}$ molecules are distorted tetrahedral, the bond angle in water ($104.5^\\circ$) is less than that of ammonia ($107^\\circ$). Discuss.',
        solutionSteps: [
          'Both $\\text{N}$ in $\\text{NH}_3$ and $\\text{O}$ in $\\text{H}_2\\text{O}$ are $sp^3$ hybridised with tetrahedral electron-pair geometry ($4$ total electron pairs).',
          '$\\text{NH}_3$ has $3\\text{ BP} + 1\\text{ LP}$, so $\\text{LP–BP}$ repulsion compresses the ideal $109.5^\\circ$ tetrahedral angle slightly to $107^\\circ$.',
          '$\\text{H}_2\\text{O}$ has $2\\text{ BP} + 2\\text{ LP}$; the much stronger $\\text{LP–LP}$ repulsion pushes the two $\\text{O–H}$ bond pairs closer together, compressing the angle further to $104.5^\\circ$.',
        ],
        equation: '\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP} \\implies \\angle\\text{H–O–H}\\ (104.5^\\circ) < \\angle\\text{H–N–H}\\ (107^\\circ)',
      },
      {
        id: 'c11-4-q3',
        questionNumber: 'NCERT EXERCISE 4.19',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          'Arrange the bonds in order of increasing ionic character in $\\text{LiF, K}_2\\text{O, N}_2, \\text{SO}_2, \\text{ClF}_3$, and explain why $\\text{NH}_3$ has a higher dipole moment than $\\text{NF}_3$.',
        solutionSteps: [
          'Ionic character increases with electronegativity difference ($\\Delta\\text{EN}$): $\\text{N}_2$ ($\\Delta\\text{EN}=0$, pure covalent) $< \\text{SO}_2 < \\text{ClF}_3 < \\text{K}_2\\text{O} < \\text{LiF}$ (highest $\\Delta\\text{EN}$).',
          'In $\\text{NH}_3$, the three $\\text{N–H}$ bond dipoles point toward $\\text{N}$ in the SAME direction as the lone-pair orbital dipole, giving a large resultant ($\\mu = 1.47\\text{ D}$).',
          'In $\\text{NF}_3$, fluorine is more electronegative than nitrogen, so the three $\\text{N–F}$ bond dipoles point away from $\\text{N}$ OPPOSING the lone-pair dipole, reducing the resultant to $0.23\\text{ D}$.',
        ],
        equation: '\\text{Ionic: } \\text{N}_2 < \\text{SO}_2 < \\text{ClF}_3 < \\text{K}_2\\text{O} < \\text{LiF}; \\qquad \\mu(\\text{NH}_3) = 1.47\\text{ D} > \\mu(\\text{NF}_3) = 0.23\\text{ D}',
      },
      {
        id: 'c11-4-q4',
        questionNumber: 'NCERT EXERCISE 4.21 & 4.22',
        badgeTag: '★ High-Yield Exam',
        question:
          'Distinguish between a sigma ($\\sigma$) and a pi ($\\pi$) bond. Explain the hybridisation of carbon atoms in ethene ($\\text{C}_2\\text{H}_4$) and ethyne ($\\text{C}_2\\text{H}_2$) with $\\sigma$ and $\\pi$ bond counts.',
        solutionSteps: [
          '$\\sigma$ bond forms by axial (head-on) overlap along the internuclear axis and is stronger with free rotation; $\\pi$ bond forms by lateral (sideways) overlap of parallel $p$-orbitals, is weaker, and restricts rotation.',
          'Ethene ($\\text{CH}_2\\text{=CH}_2$): Each carbon is $sp^2$ hybridised ($120^\\circ$ planar). Total bonds $= 5\\sigma$ ($4\\text{ C–H} + 1\\text{ C–C}$) and $1\\pi$ (from unhybridised $2p$ overlap).',
          'Ethyne ($\\text{HC}\\equiv\\text{CH}$): Each carbon is $sp$ hybridised ($180^\\circ$ linear). Total bonds $= 3\\sigma$ ($2\\text{ C–H} + 1\\text{ C–C}$) and $2\\pi$ (from two orthogonal unhybridised $2p$ overlaps).',
        ],
        equation: '\\text{C}_2\\text{H}_4\\ (sp^2):\\ 5\\sigma + 1\\pi; \\qquad \\text{C}_2\\text{H}_2\\ (sp):\\ 3\\sigma + 2\\pi',
      },
      {
        id: 'c11-4-q5',
        questionNumber: 'NCERT EXERCISE 4.23',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          'Describe the hybridisation in the case of $\\text{PCl}_5$. Why are the axial bonds longer as compared to equatorial bonds?',
        solutionSteps: [
          'Ground-state $\\text{P}$ ($[\\text{Ne}]3s^2 3p^3$) promotes one $3s$ electron to a vacant $3d$ orbital ($3s^1 3p^3 3d^1$), undergoing $sp^3d$ hybridisation to form five hybrid orbitals in a trigonal bipyramidal geometry.',
          'Three $\\text{P–Cl}$ bonds occupy the equatorial plane at $120^\\circ$ to each other ($202\\text{ pm}$); two axial bonds stand perpendicular ($90^\\circ$) above and below the plane ($240\\text{ pm}$).',
          'Because each axial bond pair suffers three $90^\\circ$ repulsions from equatorial bond pairs (vs. only two $90^\\circ$ repulsions felt by each equatorial bond), the axial bonds elongate to $240\\text{ pm}$ and are weaker.',
        ],
        equation: '\\text{PCl}_5\\ (sp^3d):\\ r_{\\text{axial}} = 240\\text{ pm} > r_{\\text{equatorial}} = 202\\text{ pm}',
      },
      {
        id: 'c11-4-q6',
        questionNumber: 'NCERT EXERCISE 4.36 & 4.38',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          '(a) Compare the relative stability and magnetic properties of $\\text{O}_2$, $\\text{O}_2^+$, $\\text{O}_2^-$, and $\\text{O}_2^{2-}$. (b) Use Molecular Orbital Theory to explain why $\\text{Be}_2$ and $\\text{He}_2$ molecules do not exist.',
        solutionSteps: [
          '(a) Using the $> 14e^-$ MO ladder: $\\text{O}_2^+$ ($15e^-$, $N_b=10, N_a=5$) $\\rightarrow \\text{BO} = 2.5$ ($1$ unpaired $e^-$, paramagnetic); $\\text{O}_2$ ($16e^-$) $\\rightarrow \\text{BO} = 2.0$ ($2$ unpaired $e^-$, paramagnetic).',
          '$\\text{O}_2^-$ ($17e^-$) $\\rightarrow \\text{BO} = 1.5$ ($1$ unpaired $e^-$, paramagnetic); $\\text{O}_2^{2-}$ ($18e^-$) $\\rightarrow \\text{BO} = 1.0$ ($0$ unpaired $e^-$, diamagnetic).',
          'Relative stability follows Bond Order directly: $\\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^- > \\text{O}_2^{2-}$.',
          '(b) $\\text{He}_2$ ($4e^-$): $\\sigma_{1s}^2 \\sigma^*_{1s}{}^2 \\implies \\text{BO} = \\frac{1}{2}(2 - 2) = 0$. $\\text{Be}_2$ ($8e^-$): $\\sigma_{1s}^2 \\sigma^*_{1s}{}^2 \\sigma_{2s}^2 \\sigma^*_{2s}{}^2 \\implies \\text{BO} = \\frac{1}{2}(4 - 4) = 0$. Zero bond order means no net stabilisation, so neither exists.',
        ],
        equation: '\\text{Stability: } \\text{O}_2^+(2.5) > \\text{O}_2(2.0) > \\text{O}_2^-(1.5) > \\text{O}_2^{2-}(1.0); \\qquad \\text{BO}(\\text{He}_2, \\text{Be}_2) = 0',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-4-cbq1',
        code: 'ASSERTION–REASON · XI-04 · PCl₅ AXIAL VS EQUATORIAL',
        scenario:
          'Assertion (A): In trigonal bipyramidal $\\text{PCl}_5$, the two axial $\\text{P–Cl}$ bonds are longer and thermally weaker than the three equatorial $\\text{P–Cl}$ bonds.\nReason (R): Each axial bond pair experiences three $90^\\circ$ bond-pair repulsions from equatorial bonds, whereas each equatorial bond pair experiences only two $90^\\circ$ repulsions from axial bonds.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation; (C) A is true, R is false; (D) A is false, R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): X-ray diffraction confirms axial $\\text{P–Cl} = 240\\text{ pm}$ vs. equatorial $\\text{P–Cl} = 202\\text{ pm}$, and $\\text{PCl}_5$ readily cleaves its axial bonds on heating to form $\\text{PCl}_3 + \\text{Cl}_2$ — TRUE.',
          'Verify Reason (R): $90^\\circ$ repulsions dominate over $120^\\circ$ repulsions; having $3$ versus $2$ right-angle neighbours directly causes axial elongation — TRUE and exact explanation.',
        ],
        finalAnswer: 'Option (A) — Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-4-cbq2',
        code: '2-MARK BOND-COUNT DRILL · XI-04 · CH₂=CH–C≡CH',
        scenario:
          'Consider the conjugated enyne hydrocarbon but-1-en-3-yne: $\\overset{1}{\\text{C}}\\text{H}_2\\text{=}\\overset{2}{\\text{C}}\\text{H–}\\overset{3}{\\text{C}}\\equiv\\overset{4}{\\text{C}}\\text{H}$.',
        question:
          '(i) State the hybridisation state of every carbon atom ($\\text{C}_1, \\text{C}_2, \\text{C}_3, \\text{C}_4$). (ii) Count the exact total number of $\\sigma$ and $\\pi$ bonds in the molecule.',
        stepByStepAnalysis: [
          '(i) Hybridisation [1 Mark]: $\\text{C}_1$ has $3\\sigma$ regions ($sp^2$); $\\text{C}_2$ has $3\\sigma$ regions ($sp^2$); $\\text{C}_3$ has $2\\sigma$ regions ($sp$); $\\text{C}_4$ has $2\\sigma$ regions ($sp$).',
          '(ii) $\\sigma$ Bond Count [0.5 Mark]: $4\\text{ C–H}$ single bonds ($4\\sigma$) $+ 3\\text{ C–C}$ frameworks ($3\\sigma$) $= 7\\sigma\\text{ bonds}$.',
          '(iii) $\\pi$ Bond Count [0.5 Mark]: $1\\text{ double bond}$ ($1\\pi$) $+ 1\\text{ triple bond}$ ($2\\pi$) $= 3\\pi\\text{ bonds}$.',
        ],
        finalAnswer:
          'Hybridisation: $\\text{C}_1 = sp^2,\\ \\text{C}_2 = sp^2,\\ \\text{C}_3 = sp,\\ \\text{C}_4 = sp$; Total bonds $= 7\\sigma$ and $3\\pi$.',
      },
      {
        id: 'c11-4-cbq3',
        code: 'CASE-BASED QUESTION · XI-04 · MOT PARAMAGNETISM OF O₂ & B₂',
        scenario:
          'When liquid dioxygen ($\\text{O}_2$) is poured between the poles of a strong electromagnet, it clings suspended in mid-air—proving it is paramagnetic. Similarly, gas-phase spectroscopy shows diboron ($\\text{B}_2$, $10e^-$) is paramagnetic, whereas dicarbon ($\\text{C}_2$, $12e^-$) and dinitrogen ($\\text{N}_2$, $14e^-$) are diamagnetic.',
        question:
          '(i) Write the MO electronic configuration of $\\text{O}_2$ and explain why it is paramagnetic. (ii) Explain why $\\text{B}_2$ is paramagnetic using $s\\text{–}p$ mixing. (iii) Predict whether $\\text{N}_2^+$ or $\\text{O}_2^+$ becomes stronger relative to its neutral parent molecule.',
        stepByStepAnalysis: [
          '(i) [1.5 Marks] $\\text{O}_2\\ (16e^-):\\ \\sigma_{1s}^2 \\sigma^*_{1s}{}^2 \\sigma_{2s}^2 \\sigma^*_{2s}{}^2 \\sigma_{2p_z}^2 (\\pi_{2p_x}^2 = \\pi_{2p_y}^2)(\\pi^*_{2p_x}{}^1 = \\pi^*_{2p_y}{}^1)$. By Hund’s rule, the last two electrons remain unpaired in degenerate $\\pi^*_{2p}$ orbitals $\\rightarrow$ paramagnetic.',
          '(ii) [1.5 Marks] For $\\text{B}_2\\ (10e^- \\le 14e^-)$, $s\\text{–}p$ mixing places $(\\pi_{2p_x} = \\pi_{2p_y})$ BELOW $\\sigma_{2p_z}$. Thus the last two electrons enter $\\pi_{2p_x}^1 = \\pi_{2p_y}^1$ singly with parallel spins $\\rightarrow$ paramagnetic! (Without $s\\text{–}p$ mixing, $\\sigma_{2p_z}^2$ would wrongly predict diamagnetism.)',
          '(iii) [1 Mark] $\\text{O}_2^+$ becomes stronger ($\\text{BO}$ rises from $2.0 \\to 2.5$ because an antibonding $\\pi^*$ electron is removed), whereas $\\text{N}_2^+$ becomes weaker ($\\text{BO}$ drops from $3.0 \\to 2.5$ because a bonding $\\sigma_{2p_z}$ electron is removed).',
        ],
        finalAnswer:
          '(i) $\\text{O}_2$ has $2$ unpaired $\\pi^*_{2p}$ electrons; (ii) $s\\text{–}p$ mixing places $\\pi_{2p_x}^1 = \\pi_{2p_y}^1$ lowest in $\\text{B}_2$; (iii) $\\text{O}_2^+$ strengthens ($\\text{BO}: 2.0 \\to 2.5$) while $\\text{N}_2^+$ weakens ($3.0 \\to 2.5$).',
      },
      {
        id: 'c11-4-cbq4',
        code: 'FORMAL CHARGE NUMERICAL · XI-04 · O₃ & CO₃²⁻',
        scenario:
          'Using the Lewis structures $\\text{O}_a\\text{=O}_b\\text{–O}_c$ for Ozone ($\\text{O}_3$) and one canonical structure of the Carbonate ion ($\\text{CO}_3^{2-}$) containing one $\\text{C=O}$ double bond and two $\\text{C–O}$ single bonds:',
        question:
          'Calculate the formal charge on every atom in (i) $\\text{O}_3$ and (ii) $\\text{CO}_3^{2-}$, and verify the net charge in both cases.',
        stepByStepAnalysis: [
          'Formula: $\\text{FC} = V - L - \\frac{1}{2}S$.',
          '(i) Ozone ($\\text{O}_3$, $V = 6$ for each $\\text{O}$) [1.5 Marks]: Double-bonded $\\text{O}_a$: $6 - 4 - \\frac{4}{2} = 0$; Central $\\text{O}_b$: $6 - 2 - \\frac{6}{2} = +1$; Single-bonded $\\text{O}_c$: $6 - 6 - \\frac{2}{2} = -1$. Sum $= 0 + 1 - 1 = 0$.',
          '(ii) Carbonate ($\\text{CO}_3^{2-}$) [1.5 Marks]: Central $\\text{C}$ ($V=4$): $4 - 0 - \\frac{8}{2} = 0$; Double-bonded $\\text{O}$: $6 - 4 - \\frac{4}{2} = 0$; Each of the two single-bonded $\\text{O}$ atoms: $6 - 6 - \\frac{2}{2} = -1$. Sum $= 0 + 0 + (-1) + (-1) = -2$.',
        ],
        finalAnswer:
          '(i) $\\text{O}_3$: $\\text{O}_a = 0,\\ \\text{O}_b = +1,\\ \\text{O}_c = -1$ (sum $= 0$); (ii) $\\text{CO}_3^{2-}$: $\\text{C} = 0$, double-bonded $\\text{O} = 0$, each single-bonded $\\text{O} = -1$ (sum $= -2$).',
      },
    ],
  },
  {
    id: 'c11-ch5',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 5,
    title: 'Thermodynamics',
    subtitle:
      'Systems & state functions, First Law work calculations, enthalpy & heat capacities, Hess’s law & Born–Haber lattice cycles, entropy, and Gibbs spontaneity & equilibrium',
    accessionCode: 'ACC. XI.05 · ENERGETICS & ENTROPY',
    linkedSpecimenId: 'le-chatelier',
    diagramType: 'enthalpy-cycle',
    headerMeta: [
      'CBSE Class XI High-Weightage',
      '5 Core Modules',
      '2 Visual Plates',
      'Born–Haber Cycle & Hess’s Law Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'open system',
      'closed system',
      'isolated system',
      'extensive property',
      'intensive property',
      'state function',
      'path function',
      'First Law of Thermodynamics',
      'IUPAC sign convention',
      'isothermal reversible expansion',
      'enthalpy',
      'bomb calorimeter',
      'heat capacity',
      'Hess’s law',
      'standard enthalpy of formation',
      'reference state',
      'bond enthalpy',
      'Born–Haber cycle',
      'lattice enthalpy',
      'entropy',
      'Second Law of Thermodynamics',
      'Third Law of Thermodynamics',
      'Gibbs energy',
      'spontaneous',
      'crossover temperature',
    ],
    curatorialLead:
      'Thermodynamics governs the ultimate feasibility of every chemical transformation. From the First Law accounting of heat and work, through Hess’s Law and Born–Haber lattice cycles, to the decisive Gibbs balance $\\Delta G = \\Delta H - T\\Delta S$, five foundational principles predict both heat flow and spontaneous direction.',
    sections: [
      // MODULE 01
      {
        heading: '01. Thermodynamic Terms & First Law of Thermodynamics',
        prose: [
          'The universe is partitioned into the System (the region under study) and the Surroundings, separated by a real or imaginary boundary. An Open System exchanges both matter and energy (a boiling beaker); a Closed System exchanges only energy (a sealed copper vessel); an Isolated System exchanges neither matter nor energy (an ideal thermos flask).',
          'Thermodynamic properties divide cleanly into State Functions ($U, H, S, G, P, V, T$—changes depend solely on initial and final states) and Path Functions (heat $q$ and work $w$—depend on the exact pathway taken). Likewise, Extensive properties scale with the quantity of matter, whereas Intensive properties remain invariant regardless of sample size.',
          'The First Law of Thermodynamics expresses conservation of energy using the mandatory IUPAC sign convention: $\\Delta U = q + w$, where heat absorbed by the system is $+q$, work done ON the system (compression) is $+w$, and work done BY the system (expansion) is $-w$.',
        ],
        tables: [
          {
            title: 'Master Comparison · Extensive vs. Intensive Properties (Guaranteed 1-Mark)',
            columns: ['Criterion', 'Extensive Properties', 'Intensive Properties'],
            rows: [
              ['Dependence on Matter', 'Depend on quantity / size of the system', 'Independent of quantity / size of the system'],
              ['Additivity', 'Additive when two identical subsystems combine', 'Non-additive (remains identical when divided)'],
              ['Classic NCERT Examples', 'Mass ($m$), Volume ($V$), Internal Energy ($U$), Enthalpy ($H$), Entropy ($S$), Gibbs Energy ($G$), Heat Capacity ($C$)', 'Temperature ($T$), Pressure ($P$), Density ($\\rho$), Molarity, $\\text{pH}$, Refractive Index, Standard EMF ($E^\\circ$), Molar Heat Capacity ($C_m$)'],
              ['Ratio Rule', 'Ratio of two extensive properties yields an intensive property (e.g. $\\rho = m/V$, $C_m = C/n$).', 'All “molar” and “specific” properties are intensive!'],
            ],
          },
        ],
        equations: [
          {
            label: 'First Law of Thermodynamics (IUPAC Sign Convention)',
            latex: '\\Delta U = q + w',
          },
          {
            label: 'Irreversible Pressure–Volume Work (Against Constant External Pressure)',
            latex: 'w_{\\text{irrev}} = -p_{\\text{ex}}\\Delta V = -p_{\\text{ex}}(V_2 - V_1)',
          },
          {
            label: 'Isothermal Reversible Expansion Work of an Ideal Gas (Maximum Work)',
            latex: 'w_{\\text{rev}} = -2.303\\,nRT\\log\\frac{V_2}{V_1} = -2.303\\,nRT\\log\\frac{p_1}{p_2}',
          },
        ],
        examTraps: [
          {
            title: 'Free Expansion in Vacuum & Isothermal Ideal-Gas Identity',
            warning:
              'For free expansion into vacuum ($p_{\\text{ex}} = 0$), work $w = 0$. For any isothermal process of an ideal gas ($\\Delta T = 0$), $\\Delta U = 0$ and therefore $q = -w$.',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Enthalpy (H), Calorimetry & Heat Capacities (Cₚ − Cᵥ = R)',
        prose: [
          'Most laboratory and biological reactions occur in open vessels at constant atmospheric pressure rather than constant volume. Defining the state function Enthalpy as $H = U + pV$ directly captures the heat exchanged at constant pressure: $q_p = \\Delta H$, whereas heat measured inside a rigid sealed Bomb Calorimeter at constant volume equals $q_v = \\Delta U$.',
          'For reactions involving ideal gases, substituting $p\\Delta V = \\Delta n_g RT$ links enthalpy and internal energy cleanly: $\\Delta H = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g = n_p(\\text{gas}) - n_r(\\text{gas})$ counts ONLY gaseous stoichiometric moles (ignoring solids and liquids).',
          'For one mole of an ideal gas, heating at constant pressure requires extra energy to perform expansion work against the atmosphere, establishing Mayer’s relation $C_p - C_v = R$.',
        ],
        equations: [
          {
            label: 'Enthalpy Definition & Constant-Volume vs. Constant-Pressure Heat',
            latex: 'H = U + pV, \\qquad q_v = \\Delta U\\ (\\text{Bomb Calorimeter}), \\qquad q_p = \\Delta H',
          },
          {
            label: 'Exact Relation Between ΔH and ΔU for Gaseous Reactions',
            latex: '\\Delta H = \\Delta U + \\Delta n_g RT, \\qquad \\Delta n_g = \\sum n_{\\text{products}}(g) - \\sum n_{\\text{reactants}}(g)',
          },
          {
            label: 'Mayer’s Molar Heat Capacity Relation (1 Mole Ideal Gas)',
            latex: 'C_p - C_v = R \\qquad (R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1})',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · 2 MARKS',
            question:
              'Why is molar heat capacity at constant pressure ($C_p$) always greater than molar heat capacity at constant volume ($C_v$) for an ideal gas?',
            points: [
              'At constant volume ($\\Delta V = 0$), no expansion work is performed ($w = 0$), so all supplied heat goes solely into raising internal energy ($\\Delta U$) and temperature.',
              'At constant pressure, part of the supplied heat raises internal energy and the remaining energy performs expansion work ($p\\Delta V = R\\Delta T$ for $1\\text{ mol}$), so $C_p = C_v + R > C_v$.',
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Hess’s Law, Standard Enthalpies & Born–Haber Cycle (Interactive Lab)',
        prose: [
          'Because enthalpy $H$ is a state function, Hess’s Law of Constant Heat Summation guarantees that the total enthalpy change of a chemical reaction is identical whether it proceeds in a single step or across a sequence of intermediate steps: $\\Delta_r H = \\Delta H_1 + \\Delta H_2 + \\Delta H_3$. This lets chemists treat thermochemical equations just like algebraic equations—reversing a reaction flips the sign of $\\Delta H$, and multiplying coefficients multiplies $\\Delta H$.',
          'Standard enthalpy of formation ($\\Delta_f H^\\circ$) is the enthalpy change when $1\\text{ mol}$ of a compound forms from its constituent elements in their most stable reference states ($298\\text{ K}, 1\\text{ bar}$). By convention, $\\Delta_f H^\\circ = 0$ for elements in their standard reference states: $\\text{C}_{\\text{graphite}}$ (NOT diamond), $\\text{O}_2(g)$, $\\text{H}_2(g)$, $\\text{S}_{\\text{rhombic}}$ (NOT monoclinic), and $\\text{Br}_2(l)$.',
        ],
        equations: [
          {
            label: 'Reaction Enthalpy from Standard Enthalpies of Formation',
            latex: '\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{products}) - \\sum \\Delta_f H^\\circ(\\text{reactants})',
          },
          {
            label: 'Reaction Enthalpy from Bond Dissociation Enthalpies (Reactants MINUS Products!)',
            latex: '\\Delta_r H^\\circ = \\sum \\Delta_{\\text{bond}} H^\\circ(\\text{reactants}) - \\sum \\Delta_{\\text{bond}} H^\\circ(\\text{products})',
          },
          {
            label: 'Enthalpy of Solution via Lattice & Hydration Enthalpies',
            latex: '\\Delta_{\\text{sol}} H^\\circ = \\Delta_{\\text{lattice}} H^\\circ(\\text{dissociation}) + \\Delta_{\\text{hyd}} H^\\circ',
          },
        ],
        miniCards: {
          heading: 'FOUR MANDATORY STANDARD ENTHALPY DEFINITIONS',
          columns: 2,
          items: [
            {
              badge: 'ΔfH° · FORMATION',
              title: '1 Mole Compound from Reference Elements',
              body: 'Reference states with $\\Delta_f H^\\circ = 0$: $\\text{C}_{\\text{graphite}}$, $\\text{S}_{\\text{rhombic}}$, $\\text{O}_2(g)$, $\\text{Cl}_2(g)$, $\\text{Br}_2(l)$, $\\text{I}_2(s)$.',
            },
            {
              badge: 'ΔcH° · COMBUSTION',
              title: '1 Mole Substance Completely Burnt in O₂',
              body: 'Always exothermic ($\\Delta_c H^\\circ < 0$); forms $\\text{CO}_2(g)$ and $\\text{H}_2\\text{O}(l)$ for organic compounds.',
            },
            {
              badge: 'ΔbondH° · BOND ENTHALPY',
              title: 'Breaking 1 Mole Gaseous Bonds Homolytically',
              body: 'Watch the reversed order: $\\Delta_r H^\\circ = \\sum \\text{BE}(\\text{reactants broken}) - \\sum \\text{BE}(\\text{products formed})$.',
            },
            {
              badge: 'BORN–HABER CYCLE',
              title: 'Indirect Determination of Lattice Enthalpy',
              body: 'Lattice enthalpy of $\\text{NaCl}(s)$ cannot be measured directly; Hess’s cycle combines $\\Delta_{\\text{sub}} H^\\circ$, $\\text{IE}_1$, $\\frac{1}{2}\\Delta_{\\text{bond}} H^\\circ$, $\\Delta_{eg} H^\\circ$, and $\\Delta_f H^\\circ$ (Plate I).',
            },
          ],
        },
      },

      // MODULE 04
      {
        heading: '04. Entropy (S), Second Law & Third Law of Thermodynamics',
        prose: [
          'Enthalpy alone cannot predict spontaneity—endothermic processes like ice melting or $\\text{NH}_4\\text{Cl}$ dissolving occur spontaneously because randomness increases. Entropy ($S$) is the extensive state function quantifying molecular disorder or randomness: $S_{\\text{gas}} \\gg S_{\\text{liquid}} > S_{\\text{solid}}$. Raising temperature, melting, vaporisation, dissolution of solids, and reactions where gaseous moles increase ($\\Delta n_g > 0$) all give $\\Delta S > 0$.',
          'Quantitatively, for a reversible heat transfer at temperature $T$, $\\Delta S = \\frac{q_{\\text{rev}}}{T}$. The Second Law of Thermodynamics declares that for every spontaneous (irreversible) process, the total entropy of the universe strictly increases: $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ (and equals $0$ at reversible equilibrium).',
          'The Third Law of Thermodynamics anchors the absolute entropy scale: the entropy of any perfectly crystalline pure substance approaches zero as temperature approaches absolute zero ($0\\text{ K}$).',
        ],
        equations: [
          {
            label: 'Entropy Change, Second Law Criterion & Phase-Transition Entropy',
            latex: '\\Delta S = \\frac{q_{\\text{rev}}}{T}, \\qquad \\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0\\ (\\text{spontaneous})',
          },
          {
            label: 'Third Law Absolute Entropy Reference',
            latex: '\\lim_{T \\to 0\\text{ K}} S(\\text{perfect crystal}) = 0',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Gibbs Energy (ΔG), Spontaneity & Equilibrium Constant (K)',
        prose: [
          'Tracking surroundings entropy in $\\Delta S_{\\text{total}}$ is inconvenient in laboratory work. Willard Gibbs combined system enthalpy and system entropy into a single master state function—Gibbs Energy ($G = H - TS$). At constant temperature and pressure, $\\Delta G = \\Delta H - T\\Delta S = -T\\Delta S_{\\text{total}}$.',
          'Therefore, spontaneity is read directly from the sign of $\\Delta G$: $\\Delta G < 0$ means spontaneous, $\\Delta G = 0$ means dynamic equilibrium, and $\\Delta G > 0$ means non-spontaneous. When $\\Delta H$ and $\\Delta S$ share the same sign, the reaction switches spontaneity across the crossover temperature $T = \\frac{\\Delta H}{\\Delta S}$ (see Curatorial Plate II).',
          'At chemical equilibrium ($\\Delta_r G = 0$), the standard Gibbs energy change links thermodynamics directly to the equilibrium constant $K$: $\\Delta_r G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$.',
        ],
        equations: [
          {
            label: 'Gibbs–Helmholtz Equation & Crossover Temperature',
            latex: '\\Delta G = \\Delta H - T\\Delta S, \\qquad T_{\\text{crossover}} = \\frac{\\Delta H}{\\Delta S}\\ (\\text{at } \\Delta G = 0)',
          },
          {
            label: 'Thermodynamic Bridge to Equilibrium Constant (K)',
            latex: '\\Delta_r G^\\circ = -2.303\\,RT\\log K \\qquad (K > 1 \\iff \\Delta_r G^\\circ < 0)',
          },
        ],
        examTraps: [
          {
            title: '#1 Most Common Numerical Mistake: kJ vs. J Unit Mismatch in ΔG = ΔH − TΔS!',
            warning:
              'NCERT problems almost ALWAYS give $\\Delta H$ in $\\text{kJ mol}^{-1}$ and $\\Delta S$ in $\\text{J K}^{-1}\\text{ mol}^{-1}$! Before subtracting $T\\Delta S$ from $\\Delta H$, ALWAYS divide $\\Delta S$ by $1000$ to convert it to $\\text{kJ K}^{-1}\\text{ mol}^{-1}$ (or multiply $\\Delta H$ by $1000$ to Joules), and use $R = 8.314 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{ mol}^{-1}$!',
          },
        ],
      },
    ],
    examinerChecklist: [
      'In $\\Delta G = \\Delta H - T\\Delta S$ and $\\Delta H = \\Delta U + \\Delta n_g RT$, did you match units of $\\Delta H$ ($\\text{kJ}$), $\\Delta S$ ($\\text{J K}^{-1} \\div 1000$), and $R$ ($8.314 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{ mol}^{-1}$)?',
      'When calculating $\\Delta n_g = n_p(g) - n_r(g)$, did you count ONLY gaseous species and strictly exclude solids $(s)$ and liquids $(l)$?',
      'In Bond Enthalpy problems, did you subtract $\\sum \\text{BE}(\\text{products})$ FROM $\\sum \\text{BE}(\\text{reactants})$, whereas in Formation Enthalpy problems you subtract reactants from products?',
      'In First Law work numericals, did you follow IUPAC signs (expansion $w < 0$, compression $w > 0$) and convert Celsius to Kelvin ($T = t + 273.15\\text{ K}$)?',
      'For crossover temperature $T = \\Delta H / \\Delta S$, did you state whether spontaneity occurs ABOVE $T$ (for $+, +$) or BELOW $T$ (for $-, -$)?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'First Law (IUPAC): $\\Delta U = q + w$; $w_{\\text{irrev}} = -p_{\\text{ex}}\\Delta V$; $w_{\\text{rev}} = -2.303\\,nRT\\log(V_2/V_1)$. State functions: $U, H, S, G$; Path functions: $q, w$.',
        'Enthalpy: $\\Delta H = \\Delta U + \\Delta n_g RT$ (gases only!); $q_v = \\Delta U$, $q_p = \\Delta H$, $C_p - C_v = R$.',
        'Hess’s Law: $\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(P) - \\sum \\Delta_f H^\\circ(R) = \\sum \\text{BE}(R) - \\sum \\text{BE}(P)$.',
        'Gibbs & Equilibrium: $\\Delta G = \\Delta H - T\\Delta S$ ($<0$ spontaneous) and $\\Delta_r G^\\circ = -2.303\\,RT\\log K$. Always convert $\\Delta S$ from $\\text{J}$ to $\\text{kJ}$!',
      ],
      definitions: [
        {
          term: 'Extensive vs. Intensive Properties',
          text: 'Extensive properties ($m, V, U, H, S, G$) depend on the amount of matter; intensive properties ($T, P, \\rho, \\text{pH}, E^\\circ$, molar quantities) do not.',
        },
        {
          term: 'Hess’s Law of Constant Heat Summation',
          text: 'The total enthalpy change of a reaction is independent of the path and equals the algebraic sum of enthalpy changes of all intermediate steps.',
        },
        {
          term: 'Second & Third Laws of Thermodynamics',
          text: 'Second Law: $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ for every spontaneous process. Third Law: $S = 0$ for a perfect crystal at $0\\text{ K}$.',
        },
      ],
      formulas: [
        {
          label: 'First Law, Reversible Work & Enthalpy–Internal Energy Bridge',
          latex: '\\Delta U = q + w, \\quad w_{\\text{rev}} = -2.303\\,nRT\\log\\frac{V_2}{V_1}, \\quad \\Delta H = \\Delta U + \\Delta n_g RT',
        },
        {
          label: 'Gibbs Spontaneity & Equilibrium Constant Relation',
          latex: '\\Delta G = \\Delta H - T\\Delta S, \\qquad \\Delta_r G^\\circ = -2.303\\,RT\\log K',
          note: 'Convert $\\Delta S$ from $\\text{J K}^{-1}$ to $\\text{kJ K}^{-1}$ by dividing by $1000$ before combining with $\\Delta H$ in $\\text{kJ}$.',
        },
      ],
      comparisonTable: {
        title: 'Quick Reference · Gibbs Spontaneity Sign Table',
        columns: ['$\\Delta H$', '$\\Delta S$', '$\\Delta G = \\Delta H - T\\Delta S$', 'Spontaneity Verdict'],
        rows: [
          ['$-$', '$+$', 'Always $< 0$', 'Spontaneous at ALL temperatures'],
          ['$+$', '$-$', 'Always $> 0$', 'Non-spontaneous at ALL temperatures'],
          ['$-$', '$-$', '$< 0$ at low $T$', 'Spontaneous below $T = \\Delta H/\\Delta S$'],
          ['$+$', '$+$', '$< 0$ at high $T$', 'Spontaneous above $T = \\Delta H/\\Delta S$'],
        ],
      },
      examPointers: [
        {
          title: 'Reference States with Zero Standard Enthalpy of Formation',
          detail:
            '$\\Delta_f H^\\circ = 0$ for $\\text{C}_{\\text{graphite}}$ (not diamond), $\\text{S}_{\\text{rhombic}}$ (not monoclinic), $\\text{O}_2(g)$, $\\text{H}_2(g)$, $\\text{N}_2(g)$, $\\text{Br}_2(l)$, and $\\text{I}_2(s)$.',
        },
        {
          title: 'Enthalpy of Solution Sign Check',
          detail:
            '$\\Delta_{\\text{sol}} H^\\circ = \\Delta_{\\text{lattice}} H^\\circ(\\text{positive, breaking crystal}) + \\Delta_{\\text{hyd}} H^\\circ(\\text{negative, solvating ions})$.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-5-q1',
        questionNumber: 'NCERT EXAMPLE 5.7',
        badgeTag: '★ High-Yield Exam',
        question:
          'If water vapour is assumed to be a perfect gas, molar enthalpy change for vaporisation of $1\\text{ mol}$ of water at $1\\text{ bar}$ and $100^\\circ\\text{C}$ is $41\\text{ kJ mol}^{-1}$. Calculate the internal energy change ($\\Delta U$) when $1\\text{ mol}$ of water is vaporised at $1\\text{ bar}$ pressure and $100^\\circ\\text{C}$.',
        solutionSteps: [
          'Given: $\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{O}(g)$; $\\Delta H = 41\\text{ kJ mol}^{-1}$, $T = 100 + 273 = 373\\text{ K}$, $R = 8.3\\text{ J K}^{-1}\\text{ mol}^{-1} = 8.3 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{ mol}^{-1}$.',
          'Calculate $\\Delta n_g$: $\\Delta n_g = n_{\\text{products}}(g) - n_{\\text{reactants}}(g) = 1 - 0 = +1\\text{ mol}$ (liquid water excluded).',
          'Formula: $\\Delta H = \\Delta U + \\Delta n_g RT \\implies \\Delta U = \\Delta H - \\Delta n_g RT$.',
          'Substitute & Solve: $\\Delta U = 41\\text{ kJ mol}^{-1} - (1)(8.3 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{ mol}^{-1})(373\\text{ K}) = 41 - 3.096 = 37.904\\text{ kJ mol}^{-1}$.',
        ],
        equation: '\\Delta U = 41 - (1)(8.3 \\times 10^{-3})(373) = 37.904\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-5-q2',
        questionNumber: 'NCERT EXERCISE 5.14',
        badgeTag: '★ #1 Most-Repeated 3-Mark',
        question:
          'Calculate the standard enthalpy of formation of $\\text{CH}_3\\text{OH}(l)$ from the following data: $\\Delta_c H^\\circ(\\text{CH}_3\\text{OH}, l) = -726\\text{ kJ mol}^{-1}$, $\\Delta_c H^\\circ(\\text{C}_{\\text{graphite}}) = -393\\text{ kJ mol}^{-1}$, and $\\Delta_c H^\\circ(\\text{H}_2, g) = -286\\text{ kJ mol}^{-1}$.',
        solutionSteps: [
          'Target Formation Equation: $\\text{C}(s) + 2\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CH}_3\\text{OH}(l)$, $\\Delta_f H^\\circ = ?$',
          'Write the three given combustion equations: (i) $\\text{CH}_3\\text{OH}(l) + \\frac{3}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$, $\\Delta H_1 = -726\\text{ kJ}$; (ii) $\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$, $\\Delta H_2 = -393\\text{ kJ}$; (iii) $\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{O}(l)$, $\\Delta H_3 = -286\\text{ kJ}$.',
          'Apply Hess’s Law: Compute $\\text{Eq.(ii)} + 2 \\times \\text{Eq.(iii)} - \\text{Eq.(i)}$ so $\\text{CO}_2$ and $2\\text{H}_2\\text{O}$ cancel cleanly.',
          'Substitute: $\\Delta_f H^\\circ = (-393) + 2(-286) - (-726) = -393 - 572 + 726 = -239\\text{ kJ mol}^{-1}$.',
        ],
        equation: '\\Delta_f H^\\circ(\\text{CH}_3\\text{OH}, l) = -393 + 2(-286) - (-726) = -239\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-5-q3',
        questionNumber: 'NCERT EXERCISE 5.17',
        badgeTag: '★ High-Yield Exam',
        question:
          'For a reaction at $298\\text{ K}$, $\\Delta H = 400\\text{ kJ mol}^{-1}$ and $\\Delta S = 0.2\\text{ kJ K}^{-1}\\text{ mol}^{-1}$. At what temperature will the reaction become spontaneous, assuming $\\Delta H$ and $\\Delta S$ remain constant over the temperature range?',
        solutionSteps: [
          'Given: $\\Delta H = +400\\text{ kJ mol}^{-1}$ (endothermic), $\\Delta S = +0.2\\text{ kJ K}^{-1}\\text{ mol}^{-1}$ (already in $\\text{kJ}$!).',
          'Formula: $\\Delta G = \\Delta H - T\\Delta S$. At equilibrium crossover, $\\Delta G = 0 \\implies T = \\frac{\\Delta H}{\\Delta S}$.',
          'Substitute: $T = \\frac{400\\text{ kJ mol}^{-1}}{0.2\\text{ kJ K}^{-1}\\text{ mol}^{-1}} = 2000\\text{ K}$.',
          'Conclusion: Because both $\\Delta H > 0$ and $\\Delta S > 0$, $\\Delta G$ becomes negative ($T\\Delta S > \\Delta H$) at all temperatures **above $2000\\text{ K}$** ($T > 2000\\text{ K}$).',
        ],
        equation: 'T = \\frac{\\Delta H}{\\Delta S} = \\frac{400}{0.2} = 2000\\text{ K} \\implies \\text{Spontaneous for } T > 2000\\text{ K}',
      },
      {
        id: 'c11-5-q4',
        questionNumber: 'NCERT EXERCISE 5.19',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          'For the reaction $2A(g) + B(g) \\rightarrow 2D(g)$, $\\Delta U^\\circ = -10.5\\text{ kJ}$ and $\\Delta S^\\circ = -44.1\\text{ J K}^{-1}$. Calculate $\\Delta G^\\circ$ for the reaction at $298\\text{ K}$, and predict whether the reaction may occur spontaneously.',
        solutionSteps: [
          'Given: $\\Delta U^\\circ = -10.5\\text{ kJ}$, $\\Delta S^\\circ = -44.1\\text{ J K}^{-1} = -0.0441\\text{ kJ K}^{-1}$, $T = 298\\text{ K}$, $R = 8.314 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{ mol}^{-1}$.',
          'Step 1 ($\\Delta n_g$ & $\\Delta H^\\circ$): $\\Delta n_g = 2 - (2 + 1) = -1\\text{ mol}$. $\\Delta H^\\circ = \\Delta U^\\circ + \\Delta n_g RT = -10.5 + (-1)(8.314 \\times 10^{-3})(298) = -10.5 - 2.48 = -12.98\\text{ kJ}$.',
          'Step 2 ($\\Delta G^\\circ$): $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -12.98 - (298)(-0.0441) = -12.98 + 13.14 = +0.16\\text{ kJ}$.',
          'Conclusion: Since $\\Delta G^\\circ > 0$ ($+0.16\\text{ kJ}$), the reaction is **non-spontaneous** at $298\\text{ K}$.',
        ],
        equation: '\\Delta H^\\circ = -12.98\\text{ kJ}, \\qquad \\Delta G^\\circ = -12.98 + 13.14 = +0.16\\text{ kJ}\\ (\\text{Non-spontaneous})',
      },
      {
        id: 'c11-5-q5',
        questionNumber: 'NCERT EXERCISE 5.20',
        badgeTag: '★ High-Yield Exam',
        question:
          'The equilibrium constant for a reaction is $10$. What will be the value of $\\Delta G^\\circ$ at $300\\text{ K}$? (Given $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$.)',
        solutionSteps: [
          'Given: $K = 10$, $T = 300\\text{ K}$, $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\log 10 = 1$.',
          'Formula: $\\Delta_r G^\\circ = -2.303\\,RT\\log K$.',
          'Substitute: $\\Delta_r G^\\circ = -2.303 \\times 8.314\\text{ J K}^{-1}\\text{ mol}^{-1} \\times 300\\text{ K} \\times \\log 10$.',
          'Calculate: $\\Delta_r G^\\circ = -5744.1\\text{ J mol}^{-1} = -5.744\\text{ kJ mol}^{-1}$ (negative value confirms products are favoured).',
        ],
        equation: '\\Delta_r G^\\circ = -2.303 \\times 8.314 \\times 300 \\times 1 = -5.744\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-5-q6',
        questionNumber: 'NCERT EXERCISE 5.11 & 5.12',
        badgeTag: '★ High-Yield Exam',
        question:
          'Enthalpies of formation of $\\text{CO}(g)$, $\\text{CO}_2(g)$, $\\text{N}_2\\text{O}(g)$, and $\\text{N}_2\\text{O}_4(g)$ are $-110$, $-393$, $+81$, and $+9.7\\text{ kJ mol}^{-1}$ respectively. Find $\\Delta_r H^\\circ$ for the reaction: $\\text{N}_2\\text{O}_4(g) + 3\\text{CO}(g) \\rightarrow \\text{N}_2\\text{O}(g) + 3\\text{CO}_2(g)$.',
        solutionSteps: [
          'Formula: $\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{products}) - \\sum \\Delta_f H^\\circ(\\text{reactants})$.',
          'Products sum: $\\Delta_f H^\\circ(\\text{N}_2\\text{O}) + 3\\,\\Delta_f H^\\circ(\\text{CO}_2) = (+81) + 3(-393) = 81 - 1179 = -1098\\text{ kJ mol}^{-1}$.',
          'Reactants sum: $\\Delta_f H^\\circ(\\text{N}_2\\text{O}_4) + 3\\,\\Delta_f H^\\circ(\\text{CO}) = (+9.7) + 3(-110) = 9.7 - 330 = -320.3\\text{ kJ mol}^{-1}$.',
          'Subtract carefully: $\\Delta_r H^\\circ = -1098 - (-320.3) = -777.7\\text{ kJ mol}^{-1} \\approx -778\\text{ kJ mol}^{-1}$.',
        ],
        equation: '\\Delta_r H^\\circ = [81 + 3(-393)] - [9.7 + 3(-110)] = -777.7 \\approx -778\\text{ kJ mol}^{-1}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-5-cbq1',
        code: 'ASSERTION–REASON · XI-05 · EXTENSIVE VS INTENSIVE & STATE FUNCTIONS',
        scenario:
          'Assertion (A): Internal energy ($U$) and enthalpy ($H$) are extensive state functions, whereas heat ($q$) and work ($w$) are path functions.\nReason (R): Although $q$ and $w$ individually depend on the path taken between two states, their sum $(q + w) = \\Delta U$ depends only on the initial and final states.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation; (C) A is true, R is false; (D) A is false, R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Both $U$ and $H$ scale with sample size (extensive) and depend only on state variables, while $q$ and $w$ depend on whether expansion is reversible or irreversible (path functions) — TRUE.',
          'Verify Reason (R): By the First Law, $\\Delta U = q + w$ is strictly path-independent even though $q$ and $w$ vary with the path — TRUE and directly illuminates why $U$ is a state function.',
        ],
        finalAnswer: 'Option (A) — Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-5-cbq2',
        code: '2-MARK ENTROPY DRILL · XI-05 · SIGN OF ΔS PREDICTION',
        scenario:
          'Predict whether entropy increases ($\\Delta S > 0$) or decreases ($\\Delta S < 0$) in each of the following four NCERT transformations, giving a brief one-line justification:',
        question:
          '(i) A liquid crystallises into a solid. (ii) Temperature of a crystalline solid is raised from $0\\text{ K}$ to $115\\text{ K}$. (iii) $2\\text{NaHCO}_3(s) \\rightarrow \\text{Na}_2\\text{CO}_3(s) + \\text{CO}_2(g) + \\text{H}_2\\text{O}(g)$. (iv) $\\text{H}_2(g) \\rightarrow 2\\text{H}(g)$.',
        stepByStepAnalysis: [
          '(i) [0.5 Mark] $\\Delta S < 0$ (decreases): Molecules lock into an ordered crystalline lattice with far less translational freedom.',
          '(ii) [0.5 Mark] $\\Delta S > 0$ (increases): Thermal energy excites lattice vibrations above the perfectly ordered $0\\text{ K}$ state.',
          '(iii) [0.5 Mark] $\\Delta S > 0$ (increases): A solid decomposes to produce $2\\text{ moles}$ of disordered gaseous products ($\\Delta n_g = +2$).',
          '(iv) [0.5 Mark] $\\Delta S > 0$ (increases): $1\\text{ mol}$ of gaseous molecules dissociates into $2\\text{ mol}$ of gaseous atoms ($\\Delta n_g = +1$).',
        ],
        finalAnswer: '(i) $\\Delta S < 0$; (ii) $\\Delta S > 0$; (iii) $\\Delta S > 0$; (iv) $\\Delta S > 0$.',
      },
      {
        id: 'c11-5-cbq3',
        code: 'CASE-BASED QUESTION · XI-05 · BORN–HABER CYCLE & LATTICE ENTHALPY',
        scenario:
          'A thermochemistry student constructs a Born–Haber cycle for $\\text{NaCl}(s)$ using experimental values: $\\Delta_f H^\\circ(\\text{NaCl}) = -411.2\\text{ kJ}$, $\\Delta_{\\text{sub}} H^\\circ(\\text{Na}) = +108.4\\text{ kJ}$, $\\text{IE}_1(\\text{Na}) = +495.6\\text{ kJ}$, $\\Delta_{\\text{bond}} H^\\circ(\\text{Cl}_2) = +242.0\\text{ kJ}$, and $\\Delta_{eg} H^\\circ(\\text{Cl}) = -348.6\\text{ kJ mol}^{-1}$.',
        question:
          '(i) Why is the bond dissociation enthalpy of $\\text{Cl}_2$ multiplied by $\\frac{1}{2}$ in the cycle? (ii) Calculate the lattice enthalpy of formation of $\\text{NaCl}(s)$. (iii) Given $\\Delta_{\\text{hyd}} H^\\circ(\\text{NaCl}) = -784\\text{ kJ mol}^{-1}$, calculate $\\Delta_{\\text{sol}} H^\\circ$ and comment on whether dissolution is endothermic or exothermic.',
        stepByStepAnalysis: [
          '(i) [1 Mark] Standard formation of $1\\text{ mol}$ $\\text{NaCl}(s)$ requires only $1\\text{ mol}$ of $\\text{Cl}(g)$ atoms, which comes from $\\frac{1}{2}\\text{ mol}$ of $\\text{Cl}_2(g)$ ($\\frac{1}{2} \\times 242.0 = +121.0\\text{ kJ}$).',
          '(ii) [2 Marks] By Hess’s Law: $-411.2 = 108.4 + 495.6 + 121.0 - 348.6 + \\Delta_{\\text{lattice}} H^\\circ_{\\text{form}} \\implies \\Delta_{\\text{lattice}} H^\\circ_{\\text{form}} = -411.2 - 376.4 = -787.6\\text{ kJ mol}^{-1}$ (dissociation lattice enthalpy $= +787.6 \\approx +788\\text{ kJ mol}^{-1}$).',
          '(iii) [1 Mark] $\\Delta_{\\text{sol}} H^\\circ = \\Delta_{\\text{lattice}} H^\\circ(\\text{dissoc.}) + \\Delta_{\\text{hyd}} H^\\circ = +788 + (-784) = +4\\text{ kJ mol}^{-1}$ (slightly endothermic, yet dissolves spontaneously because $\\Delta S_{\\text{sol}} > 0$!).',
        ],
        finalAnswer:
          '(i) Only $1\\text{ mol}$ $\\text{Cl}(g)$ atoms is needed from $\\frac{1}{2}\\text{Cl}_2(g)$; (ii) Lattice formation $= -787.6\\text{ kJ mol}^{-1}$ ($+788\\text{ kJ}$ to break lattice); (iii) $\\Delta_{\\text{sol}} H^\\circ = +4\\text{ kJ mol}^{-1}$ (slightly endothermic).',
      },
      {
        id: 'c11-5-cbq4',
        code: '3-MARK NUMERICAL · XI-05 · ISOTHERMAL REVERSIBLE WORK',
        scenario:
          'Two moles of an ideal gas are expanded isothermally and reversibly from an initial volume of $10\\text{ L}$ to a final volume of $100\\text{ L}$ at $300\\text{ K}$.',
        question:
          'Calculate (i) the work done ($w_{\\text{rev}}$), (ii) the internal energy change ($\\Delta U$), and (iii) the heat absorbed ($q$) during this expansion. ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$.)',
        stepByStepAnalysis: [
          '(i) Reversible Expansion Work [1.5 Marks]: $w_{\\text{rev}} = -2.303\\,nRT\\log\\frac{V_2}{V_1} = -2.303 \\times 2 \\times 8.314 \\times 300 \\times \\log\\left(\\frac{100}{10}\\right) = -11488.3\\text{ J} = -11.49\\text{ kJ}$ (negative sign = work done BY the gas).',
          '(ii) Internal Energy Change [0.5 Mark]: For an ideal gas at constant temperature ($\\Delta T = 0$), $\\Delta U = 0$.',
          '(iii) Heat Absorbed [1 Mark]: By First Law $\\Delta U = q + w \\implies 0 = q + (-11.49\\text{ kJ}) \\implies q = +11.49\\text{ kJ}$ (heat absorbed from surroundings equals work performed).',
        ],
        finalAnswer: '(i) $w_{\\text{rev}} = -11.49\\text{ kJ}$; (ii) $\\Delta U = 0$; (iii) $q = +11.49\\text{ kJ}$.',
      },
    ],
  },
  {
    id: 'c11-ch6',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 6,
    title: 'Equilibrium',
    subtitle:
      'Law of mass action, K<sub>p</sub> vs. K<sub>c</sub>, reaction quotient Q<sub>c</sub>, Le Chatelier’s principle, Brønsted–Lowry & Lewis acids/bases, pH, common ion effect, buffers, and solubility product K<sub>sp</sub>',
    accessionCode: 'ACC. XI.06 · DYNAMIC EQUILIBRIUM',
    linkedSpecimenId: 'le-chatelier',
    diagramType: 'equilibrium-ice',
    headerMeta: [
      'CBSE Class XI Highest-Weightage',
      '5 Core Modules',
      '2 Visual Plates',
      'Le Chatelier & Ionic Equilibrium',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'dynamic equilibrium',
      'Law of Mass Action',
      'reaction quotient',
      'heterogeneous equilibrium',
      'Le Chatelier’s principle',
      'inert gas',
      'catalyst',
      'Arrhenius',
      'Brønsted–Lowry',
      'conjugate acid–base pair',
      'amphoteric',
      'Lewis acid',
      'Lewis base',
      'ionic product of water',
      'Ostwald dilution',
      'common ion effect',
      'buffer solution',
      'Henderson–Hasselbalch',
      'solubility product',
      'precipitation',
    ],
    curatorialLead:
      'Chemical equilibrium is a vibrant dynamic balance where forward and reverse velocities match perfectly ($r_f = r_b$, $\\Delta G = 0$). Mastering $K_p/K_c$ conversions, Le Chatelier’s industrial levers, conjugate & Lewis acid–base pairs, Henderson–Hasselbalch buffers, and $K_{sp}$ solubility suppression unlocks the highest-weightage chapter of Class XI.',
    sections: [
      // MODULE 01
      {
        heading: '01. Law of Mass Action, Kₚ vs. Kc & Reaction Quotient (Qc)',
        prose: [
          'For a general reversible reaction $aA + bB \\rightleftharpoons cC + dD$ at constant temperature, the equilibrium constant $K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$ depends ONLY on temperature. For gaseous reactions expressed in partial pressures ($\\text{bar}$), $K_p$ connects to $K_c$ via $K_p = K_c(RT)^{\\Delta n_g}$, where $R = 0.0831\\text{ L bar K}^{-1}\\text{ mol}^{-1}$ and $\\Delta n_g = (c + d) - (a + b)$ counts gaseous moles only.',
          'In Heterogeneous Equilibria, the molar concentration (active mass) of any pure solid or pure liquid remains constant and is set equal to $1$ in the equilibrium expression. For thermal decomposition of limestone, $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, $K_p = p_{\\text{CO}_2}$ and $K_c = [\\text{CO}_2]$.',
          'Comparing the instantaneous Reaction Quotient ($Q_c$) with $K_c$ predicts direction instantly (Curatorial Plate I): $Q_c < K_c \\rightarrow$ Forward shift; $Q_c = K_c \\rightarrow$ Equilibrium; $Q_c > K_c \\rightarrow$ Backward shift.',
        ],
        equations: [
          {
            label: 'Kp–Kc Conversion Formula (R = 0.0831 L bar K⁻¹ mol⁻¹)',
            latex: 'K_p = K_c(RT)^{\\Delta n_g}, \\qquad \\Delta n_g = \\sum n_{\\text{products}}(g) - \\sum n_{\\text{reactants}}(g)',
          },
          {
            label: 'Heterogeneous Equilibrium Rule (Pure Solids & Liquids = 1)',
            latex: '\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g) \\implies K_p = p_{\\text{CO}_2}, \\quad K_c = [\\text{CO}_2]',
          },
          {
            label: 'Stoichiometric Algebra of Equilibrium Constants',
            latex: '\\text{Reverse} \\Rightarrow \\frac{1}{K}, \\qquad \\text{Multiply by } n \\Rightarrow K^n, \\qquad \\text{Add two steps} \\Rightarrow K_{\\text{net}} = K_1 \\times K_2',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Le Chatelier’s Principle (Factors Affecting Equilibrium · Interactive Lab)',
        prose: [
          'Le Chatelier’s Principle states that if a system at dynamic equilibrium is subjected to a change in concentration, pressure, or temperature, the equilibrium shifts in the direction that tends to counteract or undo the imposed stress. Crucially, while concentration and pressure shifts alter equilibrium composition, **ONLY a change in temperature alters the numerical value of $K_c$ or $K_p$**.',
        ],
        tables: [
          {
            title: 'Master 5-Factor Le Chatelier Matrix (CBSE 2026–27 Guaranteed Marks)',
            columns: ['Imposed Stress', 'Direction of Equilibrium Shift', 'Effect on $K_c / K_p$'],
            rows: [
              [
                'Increase [Reactant] or Remove [Product]',
                'Shifts **Forward** (right) to consume added reactant / replenish product',
                'No change in $K$',
              ],
              [
                'Increase Pressure (Decrease Volume)',
                'Shifts toward side with **FEWER moles of gas** (no shift if $\\Delta n_g = 0$, e.g. $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$)',
                'No change in $K$',
              ],
              [
                'Increase Temperature ($T \\uparrow$)',
                'Favours the **ENDOTHERMIC** direction (shifts backward for exothermic Haber process; forward for endothermic $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$)',
                '**CHANGES $K$!** ($K \\downarrow$ for exothermic; $K \\uparrow$ for endothermic)',
              ],
              [
                'Add Inert Gas ($\\text{He}, \\text{Ar}$)',
                'At **constant $V$**: **NO SHIFT** (partial pressures unchanged). At **constant $P$**: volume expands $\\rightarrow$ shifts toward **MORE moles of gas**',
                'No change in $K$',
              ],
              [
                'Add a Catalyst (e.g. $\\text{Fe}$ in Haber)',
                '**NO SHIFT** in equilibrium position; lowers $E_a$ equally for forward and reverse paths so equilibrium is reached faster',
                'No change in $K$',
              ],
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Acid–Base Theories (Arrhenius, Brønsted–Lowry & Lewis)',
        prose: [
          'Chemistry uses three progressively broader acid–base frameworks. Arrhenius defines acids as aqueous $\\text{H}^+$ donors and bases as $\\text{OH}^-$ donors—limited solely to water. Brønsted–Lowry expands this to any solvent: an acid is a proton ($\\text{H}^+$) donor and a base is a proton acceptor, always paired into **Conjugate Acid–Base Pairs** differing by exactly one $\\text{H}^+$.',
          'A vital Brønsted–Lowry rule: a strong acid ($\text{HCl}, \\text{HClO}_4$) always yields a very weak conjugate base ($\\text{Cl}^-, \\text{ClO}_4^-$), while a weak acid ($\\text{CH}_3\\text{COOH}$) yields a comparatively strong conjugate base ($\\text{CH}_3\\text{COO}^-$). Species like $\\text{H}_2\\text{O}$, $\\text{HCO}_3^-$, and $\\text{HSO}_4^-$ can both donate and accept $\\text{H}^+$ and are termed **amphoteric (amphiprotic)**.',
          'G. N. Lewis generalised acid–base chemistry even to proton-free reactions: a **Lewis Acid** is an electron-pair acceptor (electron-deficient molecules like $\\text{BF}_3, \\text{AlCl}_3$, cations like $\\text{H}^+, \\text{Co}^{3+}, \\text{Mg}^{2+}$), while a **Lewis Base** is an electron-pair donor (lone-pair carriers like $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{OH}^-, \\text{CN}^-, \\text{F}^-$).',
        ],
        tables: [
          {
            title: 'Master Reference · Conjugate Acid–Base Pairs & Lewis Classification',
            columns: ['Species', 'Conjugate Acid ($+\\text{H}^+$)', 'Conjugate Base ($-\\text{H}^+$)', 'Lewis Classification'],
            rows: [
              ['$\\text{H}_2\\text{O}$ (amphoteric)', '$\\text{H}_3\\text{O}^+$', '$\\text{OH}^-$', 'Lewis Base (2 lone pairs on $\\text{O}$)'],
              ['$\\text{HCO}_3^-$ (amphoteric)', '$\\text{H}_2\\text{CO}_3$', '$\\text{CO}_3^{2-}$', 'Lewis Base'],
              ['$\\text{HSO}_4^-$ (amphoteric)', '$\\text{H}_2\\text{SO}_4$', '$\\text{SO}_4^{2-}$', 'Lewis Base'],
              ['$\\text{NH}_3$', '$\\text{NH}_4^+$', '$\\text{NH}_2^-$', 'Lewis Base (lone pair on $\\text{N}$)'],
              ['$\\text{BF}_3,\\ \\text{AlCl}_3,\\ \\text{H}^+,\\ \\text{Co}^{3+}$', '—', '—', '**Lewis Acids** (vacant orbital / electron-pair acceptors)'],
            ],
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Ionisation of Water (Kw), pH, Common Ion Effect & Buffers',
        prose: [
          'Pure water self-ionises slightly ($2\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{OH}^-$) with ionic product $K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}$ at $298\\text{ K}$, giving $\\text{pH} + \\text{pOH} = 14$ and $K_a \\times K_b = K_w$ for any conjugate acid–base pair. Because self-ionisation is endothermic, raising temperature increases $K_w$ (so neutral water has $\\text{pH} < 7$ at $60^\\circ\\text{C}$, yet remains strictly neutral because $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-]$!).',
          'For a weak monobasic acid $\\text{HA}$ of concentration $c$ and degree of dissociation $\\alpha$, Ostwald’s dilution law gives $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$. When $\\alpha < 0.05$, $1 - \\alpha \\approx 1$, simplifying to $\\alpha = \\sqrt{\\frac{K_a}{c}}$ and $[\\text{H}^+] = c\\alpha = \\sqrt{K_a c}$.',
          'Adding a strong electrolyte sharing a common ion (such as $\\text{CH}_3\\text{COONa}$ added to $\\text{CH}_3\\text{COOH}$) suppresses the weak electrolyte’s ionisation (**Common Ion Effect**)—creating an **Acidic Buffer** ($\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$) or **Basic Buffer** ($\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$) that resists sharp pH swings upon adding small amounts of acid or alkali.',
        ],
        equations: [
          {
            label: 'Water Ionic Product, pH Scale & Conjugate Ka × Kb Identity (298 K)',
            latex: 'K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}, \\qquad \\text{pH} + \\text{pOH} = 14, \\qquad K_a \\times K_b = K_w',
          },
          {
            label: 'Weak Acid Ostwald Ionisation & [H⁺] Shortcut',
            latex: 'K_a = \\frac{c\\alpha^2}{1 - \\alpha} \\approx c\\alpha^2, \\qquad [\\text{H}^+] = \\sqrt{K_a c}',
          },
          {
            label: 'Henderson–Hasselbalch Buffer Equations (Acidic & Basic)',
            latex: '\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\qquad \\text{pOH} = pK_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}',
          },
        ],
        examTraps: [
          {
            title: 'The 10⁻⁸ M HCl pH Trap (NEVER Answer pH = 8!)',
            warning:
              'An acidic solution can NEVER have $\\text{pH} > 7$! When strong acid concentration falls below $10^{-6}\\text{ M}$ (e.g., $10^{-8}\\text{ M}$ $\\text{HCl}$), you MUST include $[\\text{H}_3\\text{O}^+] = 10^{-7}\\text{ M}$ from water auto-ionisation, giving $\\text{pH} = 6.98$!',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Solubility Product (Ksp) & Precipitation Condition',
        prose: [
          'For a sparingly soluble ionic salt $A_x B_y(s) \\rightleftharpoons xA^{y+}(aq) + yB^{x-}(aq)$ in saturated equilibrium, the Solubility Product Constant $K_{sp} = [A^{y+}]^x[B^{x-}]^y = x^x y^y S^{x+y}$ depends solely on temperature. Comparing the instantaneous Ionic Product ($Q_{sp}$) against $K_{sp}$ determines whether a precipitate forms:',
        ],
        equations: [
          {
            label: 'General Solubility Product & Precipitation Criterion',
            latex: 'K_{sp} = x^x y^y S^{x+y}, \\qquad Q_{sp} > K_{sp} \\implies \\text{Precipitation Occurs}; \\quad Q_{sp} < K_{sp} \\implies \\text{No Precipitate}',
          },
        ],
        tables: [
          {
            title: 'Master Ksp vs. Molar Solubility (S) Reference Table (Guaranteed Numerical)',
            columns: ['Salt Type', 'NCERT Examples', 'Dissociation Equilibrium', '$K_{sp}$ in Terms of $S$'],
            rows: [
              ['$AB$ ($1:1$)', '$\\text{AgCl},\\ \\text{BaSO}_4,\\ \\text{ZnS}$', '$AB(s) \\rightleftharpoons A^+ + B^-$', '$K_{sp} = S^2$'],
              ['$AB_2$ or $A_2B$ ($1:2$)', '$\\text{PbCl}_2,\\ \\text{CaF}_2,\\ \\text{Ag}_2\\text{CrO}_4,\\ \\text{Ni(OH)}_2$', '$AB_2(s) \\rightleftharpoons A^{2+} + 2B^-$', '$K_{sp} = (S)(2S)^2 = 4S^3$'],
              ['$AB_3$ ($1:3$)', '$\\text{Fe(OH)}_3,\\ \\text{Al(OH)}_3$', '$AB_3(s) \\rightleftharpoons A^{3+} + 3B^-$', '$K_{sp} = (S)(3S)^3 = 27S^4$'],
              ['$A_2B_3$ ($2:3$)', '$\\text{Ca}_3(\\text{PO}_4)_2,\\ \\text{Bi}_2\\text{S}_3$', '$A_2B_3(s) \\rightleftharpoons 2A^{3+} + 3B^{2-}$', '$K_{sp} = (2S)^2(3S)^3 = 108S^5$'],
            ],
          },
        ],
      },
    ],
    examinerChecklist: [
      'In $K_p = K_c(RT)^{\\Delta n_g}$, did you use $R = 0.0831\\text{ L bar K}^{-1}\\text{ mol}^{-1}$ (not $8.314$) and count ONLY gaseous moles in $\\Delta n_g$?',
      'For Le Chatelier questions, did you remember that ONLY Temperature changes $K$, a Catalyst causes ZERO shift, and an Inert Gas has NO effect at constant $V$?',
      'When writing weak-acid $\\alpha$ or pH, did you check if $\\alpha > 5\\%$ (like NCERT Ex. 6.18 for $\\text{HF}$, where $\\alpha = 12\\%$) and solve the quadratic instead of dropping $(1 - \\alpha)$ blindly?',
      'For dilute strong acids ($10^{-7}$ or $10^{-8}\\text{ M}$ $\\text{HCl}$), did you add water’s $\\text{H}_3\\text{O}^+$ contribution so the pH stays just below $7$ ($6.98$)?',
      'In Common-Ion $K_{sp}$ problems (e.g. $\\text{Ni(OH)}_2$ in $0.10\\text{ M}$ $\\text{NaOH}$), did you set $[\\text{OH}^-] = 0.10 + 2S \\approx 0.10\\text{ M}$ and remember to SQUARE $[\\text{OH}^-]$?',
    ],
    shortNotes: {
      examLabel: 'CLASS XI CBSE 2026–27 · LAST-NIGHT REVISION SHEET',
      tabLabel: 'Short Notes',
      boardStyle: true,
      snapshot: [
        'Gas Equilibrium: $K_p = K_c(RT)^{\\Delta n_g}$ ($R = 0.0831$). Pure solids/liquids $= 1$. $Q_c < K_c \\to$ Forward; $Q_c > K_c \\to$ Backward.',
        'Le Chatelier Traps: ONLY Temperature changes $K$; Catalyst causes NO shift; Inert gas at constant $V$ causes NO shift (at constant $P$, shifts toward MORE gas moles).',
        'Ionic Equilibrium: $K_w = 10^{-14}$ ($298\\text{ K}$), $\\text{pH} + \\text{pOH} = 14$, $K_a K_b = K_w$, Henderson $\\text{pH} = pK_a + \\log([\\text{Salt}]/[\\text{Acid}])$.',
        'Solubility Product: $AB \\to S^2$, $AB_2 \\to 4S^3$, $AB_3 \\to 27S^4$, $A_2B_3 \\to 108S^5$. Precipitate forms iff $Q_{sp} > K_{sp}$.',
      ],
      definitions: [
        {
          term: 'Brønsted–Lowry vs. Lewis Acid/Base',
          text: 'Brønsted acid donates $\\text{H}^+$ and base accepts $\\text{H}^+$; Lewis acid accepts an electron pair ($\\text{BF}_3, \\text{AlCl}_3, \\text{H}^+$) and Lewis base donates an electron pair ($\\text{NH}_3, \\text{OH}^-, \\text{CN}^-$).',
        },
        {
          term: 'Common Ion Effect',
          text: 'Suppression of dissociation of a weak electrolyte ($\\text{CH}_3\\text{COOH}$ or $\\text{H}_2\\text{S}$) or sparingly soluble salt upon adding a strong electrolyte containing a common ion.',
        },
        {
          term: 'Buffer Solution',
          text: 'A solution (weak acid + its salt, or weak base + its salt) that resists appreciable pH change on dilution or addition of small quantities of strong acid or base.',
        },
      ],
      formulas: [
        {
          label: 'Equilibrium Constants & Buffer Equation',
          latex: 'K_p = K_c(RT)^{\\Delta n_g}, \\qquad K_a = \\frac{c\\alpha^2}{1 - \\alpha}, \\qquad \\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}',
        },
        {
          label: 'Solubility Product Family',
          latex: 'AB: S^2, \\quad AB_2: 4S^3, \\quad AB_3: 27S^4, \\quad A_2B_3: 108S^5',
        },
      ],
      comparisonTable: {
        title: 'Quick Reference · Inert Gas & Catalyst Verdict',
        columns: ['Perturbation', 'Equilibrium Shift', 'Effect on $K$'],
        rows: [
          ['Inert gas at constant Volume ($V$)', 'No shift', 'Unchanged'],
          ['Inert gas at constant Pressure ($P$)', 'Toward MORE gas moles', 'Unchanged'],
          ['Catalyst added', 'No shift (faster attainment)', 'Unchanged'],
          ['Temperature raised ($T \\uparrow$)', 'Toward ENDOTHERMIC side', 'Changes!'],
        ],
      },
      examPointers: [
        {
          title: 'Qualitative Salt Analysis Classic Question',
          detail:
            'Group II uses dil. $\\text{HCl} + \\text{H}_2\\text{S}$ (common $\\text{H}^+$ suppresses $[\\text{S}^{2-}]$ so only ultra-low $K_{sp}$ Group II sulphides precipitate); Group IV uses $\\text{NH}_4\\text{OH} + \\text{H}_2\\text{S}$ ($\\text{OH}^-$ raises $[\\text{S}^{2-}]$ to precipitate $\\text{ZnS}, \\text{MnS}$).',
        },
        {
          title: 'pH of 10⁻⁸ M HCl Instant Memory Hook',
          detail:
            'Always include water auto-ionisation ($[\\text{H}^+]_{\\text{water}} \\approx 10^{-7}\\text{ M}$): exact charge balance gives $\\text{pH} = 6.98$ (slightly acidic, never $8$).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-6-q1',
        questionNumber: 'NCERT EXAMPLE 6.4',
        badgeTag: '★ High-Yield Exam',
        question:
          'For the equilibrium $2\\text{NOCl}(g) \\rightleftharpoons 2\\text{NO}(g) + \\text{Cl}_2(g)$, the value of the equilibrium constant $K_c$ is $3.75 \\times 10^{-6}$ at $1069\\text{ K}$. Calculate $K_p$ for the reaction at this temperature.',
        solutionSteps: [
          'Given: $K_c = 3.75 \\times 10^{-6}$, $T = 1069\\text{ K}$, $R = 0.0831\\text{ L bar K}^{-1}\\text{ mol}^{-1}$.',
          'Calculate $\\Delta n_g$: $\\Delta n_g = n_p(g) - n_r(g) = (2 + 1) - 2 = +1$.',
          'Formula: $K_p = K_c(RT)^{\\Delta n_g}$.',
          'Substitute & Solve: $K_p = (3.75 \\times 10^{-6}) \\times (0.0831 \\times 1069)^1 = 3.75 \\times 10^{-6} \\times 88.83 = 3.33 \\times 10^{-4}$.',
        ],
        equation: 'K_p = (3.75 \\times 10^{-6})(0.0831 \\times 1069)^1 = 3.33 \\times 10^{-4}',
      },
      {
        id: 'c11-6-q2',
        questionNumber: 'NCERT EXAMPLE 6.8',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          '$3.00\\text{ mol}$ of $\\text{PCl}_5$ kept in a $1\\text{ L}$ closed reaction vessel was allowed to attain equilibrium at $380\\text{ K}$: $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$. Calculate composition of the mixture at equilibrium given $K_c = 1.80$.',
        solutionSteps: [
          'Set up ICE table (volume $= 1\\text{ L}$, so moles $=$ molarity): Initial $[\\text{PCl}_5] = 3.00\\text{ M}$, $[\\text{PCl}_3] = [\\text{Cl}_2] = 0$. At equilibrium: $[\\text{PCl}_5] = 3.00 - x$, $[\\text{PCl}_3] = x$, $[\\text{Cl}_2] = x$.',
          'Equilibrium expression: $K_c = \\frac{[\\text{PCl}_3][\\text{Cl}_2]}{[\\text{PCl}_5]} = \\frac{x^2}{3.00 - x} = 1.80$.',
          'Rearrange into quadratic: $x^2 + 1.80x - 5.40 = 0 \\implies x = \\frac{-1.80 + \\sqrt{(1.80)^2 + 4(1)(5.40)}}{2} = \\frac{-1.80 + 4.984}{2} = 1.59\\text{ M}$ (discard negative root).',
          'Equilibrium concentrations: $[\\text{PCl}_3] = [\\text{Cl}_2] = 1.59\\text{ M}$, and $[\\text{PCl}_5] = 3.00 - 1.59 = 1.41\\text{ M}$.',
        ],
        equation: '[\\text{PCl}_5] = 1.41\\text{ M}, \\qquad [\\text{PCl}_3] = [\\text{Cl}_2] = 1.59\\text{ M}',
      },
      {
        id: 'c11-6-q3',
        questionNumber: 'NCERT EXERCISE 6.38 & 6.39',
        badgeTag: '★ Guaranteed 2-Mark',
        question:
          '(a) Write the conjugate acid and conjugate base for each amphiprotic species: $\\text{H}_2\\text{O}$, $\\text{HCO}_3^-$, $\\text{HSO}_4^-$, $\\text{NH}_3$. (b) Classify $\\text{OH}^-$, $\\text{F}^-$, $\\text{H}^+$, and $\\text{BCl}_3$ as Lewis acids or Lewis bases.',
        solutionSteps: [
          '(a) Conjugate Acid (add $\\text{H}^+$) / Conjugate Base (remove $\\text{H}^+$):',
          '$\\text{H}_2\\text{O} \\rightarrow$ Acid: $\\text{H}_3\\text{O}^+$, Base: $\\text{OH}^-$; $\\text{HCO}_3^- \\rightarrow$ Acid: $\\text{H}_2\\text{CO}_3$, Base: $\\text{CO}_3^{2-}$.',
          '$\\text{HSO}_4^- \\rightarrow$ Acid: $\\text{H}_2\\text{SO}_4$, Base: $\\text{SO}_4^{2-}$; $\\text{NH}_3 \\rightarrow$ Acid: $\\text{NH}_4^+$, Base: $\\text{NH}_2^-$.',
          '(b) Lewis Bases (electron-pair donors): $\\text{OH}^-$ and $\\text{F}^-$. Lewis Acids (electron-pair acceptors): $\\text{H}^+$ (vacant $1s$) and $\\text{BCl}_3$ (incomplete $6e^-$ octet).',
        ],
      },
      {
        id: 'c11-6-q4',
        questionNumber: 'NCERT EXAMPLE 6.18',
        badgeTag: '★ High-Yield 3-Mark',
        question:
          'The ionisation constant of $\\text{HF}$ is $3.2 \\times 10^{-4}$. Calculate the degree of dissociation ($\\alpha$) of $\\text{HF}$ in its $0.02\\text{ M}$ solution and calculate the pH of the solution.',
        solutionSteps: [
          'Given: $K_a = 3.2 \\times 10^{-4}$, $c = 0.02\\text{ M}$. Equilibrium: $\\text{HF} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{F}^-$.',
          'Exact Ostwald equation: $K_a = \\frac{c\\alpha^2}{1 - \\alpha} \\implies \\frac{0.02\\alpha^2}{1 - \\alpha} = 3.2 \\times 10^{-4} \\implies \\alpha^2 + 0.016\\alpha - 0.016 = 0$.',
          'Solve quadratic (since $\\alpha > 5\\%$): $\\alpha = \\frac{-0.016 + \\sqrt{(0.016)^2 + 4(0.016)}}{2} = \\frac{-0.016 + 0.2535}{2} = 0.119 \\approx 0.12$.',
          'Hydronium ion & pH: $[\\text{H}_3\\text{O}^+] = c\\alpha = 0.02 \\times 0.12 = 2.4 \\times 10^{-3}\\text{ M} \\implies \\text{pH} = -\\log(2.4 \\times 10^{-3}) = 3 - 0.38 = 2.62$.',
        ],
        equation: '\\alpha = 0.12, \\qquad [\\text{H}_3\\text{O}^+] = 2.4 \\times 10^{-3}\\text{ M}, \\qquad \\text{pH} = 2.62',
      },
      {
        id: 'c11-6-q5',
        questionNumber: 'NCERT EXAMPLE 6.26',
        badgeTag: '★ High-Yield Exam',
        question:
          'Calculate the solubility of $A_2X_3$ in pure water, assuming that neither kind of ion reacts with water. The solubility product of $A_2X_3$ is $K_{sp} = 1.1 \\times 10^{-23}$.',
        solutionSteps: [
          'Dissociation equilibrium: $A_2X_3(s) \\rightleftharpoons 2A^{3+}(aq) + 3X^{2-}(aq)$. If molar solubility is $S$, then $[A^{3+}] = 2S$ and $[X^{2-}] = 3S$.',
          'Formula: $K_{sp} = [A^{3+}]^2[X^{2-}]^3 = (2S)^2(3S)^3 = 4S^2 \\times 27S^3 = 108 S^5$.',
          'Substitute: $108 S^5 = 1.1 \\times 10^{-23} \\implies S^5 = \\frac{1.1 \\times 10^{-23}}{108} \\approx 1.0 \\times 10^{-25}$.',
          'Take fifth root: $S = (1.0 \\times 10^{-25})^{1/5} = 1.0 \\times 10^{-5}\\text{ mol L}^{-1}$.',
        ],
        equation: 'K_{sp} = 108 S^5 = 1.1 \\times 10^{-23} \\implies S = 1.0 \\times 10^{-5}\\text{ mol L}^{-1}',
      },
      {
        id: 'c11-6-q6',
        questionNumber: 'NCERT EXAMPLE 6.27',
        badgeTag: '★ Classic 3-Mark Common Ion',
        question:
          'Calculate the molar solubility of $\\text{Ni(OH)}_2$ in $0.10\\text{ M}$ $\\text{NaOH}$. The ionic product (solubility product) of $\\text{Ni(OH)}_2$ is $K_{sp} = 2.0 \\times 10^{-15}$.',
        solutionSteps: [
          'Dissociation: $\\text{Ni(OH)}_2(s) \\rightleftharpoons \\text{Ni}^{2+}(aq) + 2\\text{OH}^-(aq)$. Strong electrolyte $0.10\\text{ M}$ $\\text{NaOH}$ supplies $0.10\\text{ M}$ common $\\text{OH}^-$ ions.',
          'Let molar solubility of $\\text{Ni(OH)}_2$ in $\\text{NaOH}$ be $S$: $[\\text{Ni}^{2+}] = S$ and $[\\text{OH}^-] = 0.10 + 2S$.',
          'Because $K_{sp} = 2.0 \\times 10^{-15}$ is tiny, $2S \\ll 0.10$, so $[\\text{OH}^-] \\approx 0.10\\text{ M}$.',
          'Substitute into $K_{sp} = [\\text{Ni}^{2+}][\\text{OH}^-]^2$: $2.0 \\times 10^{-15} = S \\times (0.10)^2 \\implies S = \\frac{2.0 \\times 10^{-15}}{1.0 \\times 10^{-2}} = 2.0 \\times 10^{-13}\\text{ M}$.',
        ],
        equation: 'S = \\frac{K_{sp}}{(0.10)^2} = \\frac{2.0 \\times 10^{-15}}{10^{-2}} = 2.0 \\times 10^{-13}\\text{ M}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-6-cbq1',
        code: 'ASSERTION–REASON · XI-06 · INERT GAS AT CONSTANT V VS CONSTANT P',
        scenario:
          'Assertion (A): Addition of an inert gas (like argon) at constant volume to the equilibrium $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ produces NO shift in equilibrium.\nReason (R): At constant volume, adding an inert gas does not change the molar concentration or partial pressure of any reacting gas, whereas at constant pressure it increases container volume and shifts equilibrium toward more gaseous moles.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation; (C) A is true, R is false; (D) A is false, R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): At constant $V$, $n_i/V$ for $\\text{PCl}_5, \\text{PCl}_3, \\text{Cl}_2$ stays fixed so $Q_c = K_c$ remains undisturbed — TRUE.',
          'Verify Reason (R): Partial pressures depend only on each gas’s moles and total volume ($p_i = n_i RT / V$), so constant $V$ causes no shift while constant $P$ dilutes gases and shifts toward higher $\\sum n_g$ — TRUE and directly explains (A).',
        ],
        finalAnswer: 'Option (A) — Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c11-6-cbq2',
        code: '2-MARK SHIFT TABLE · XI-06 · N₂O₄ ⇌ 2NO₂ (ENDOTHERMIC)',
        scenario:
          'Consider the endothermic gas-phase equilibrium between colourless dinitrogen tetroxide and reddish-brown nitrogen dioxide: $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)\\ (\\Delta H^\\circ = +57.2\\text{ kJ mol}^{-1})$.',
        question:
          'Predict the shift direction and visible colour change when: (i) Temperature is increased, (ii) Total pressure is increased by halving volume, (iii) More $\\text{NO}_2$ gas is injected, and (iv) A catalyst is introduced.',
        stepByStepAnalysis: [
          '(i) Temperature $\\uparrow$ [0.5 Mark]: Shifts **Forward** (endothermic direction) $\\rightarrow$ brown colour **deepens** ($K_p$ increases).',
          '(ii) Pressure $\\uparrow$ [0.5 Mark]: Shifts **Backward** toward fewer gas moles ($2\\text{ mol} \\to 1\\text{ mol}$) $\\rightarrow$ brown colour **fades**.',
          '(iii) Add $\\text{NO}_2$ [0.5 Mark]: Shifts **Backward** to consume added product ($Q_c > K_c$).',
          '(iv) Add Catalyst [0.5 Mark]: **No shift** in equilibrium or final colour; equilibrium is simply reached faster.',
        ],
        finalAnswer:
          '(i) Forward (darker brown); (ii) Backward (paler); (iii) Backward; (iv) No shift.',
      },
      {
        id: 'c11-6-cbq3',
        code: 'CASE-BASED QUESTION · XI-06 · BLOOD BUFFER & SALT ANALYSIS',
        scenario:
          'Human arterial blood maintains a narrow physiological $\\text{pH} = 7.40$ using the carbonic acid–bicarbonate buffer ($\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$). Meanwhile, in the inorganic salt-analysis lab, $\\text{H}_2\\text{S}$ gas is passed in the presence of dilute $\\text{HCl}$ to precipitate Group II sulphides ($\\text{CuS}, \\text{CdS}$), but in the presence of $\\text{NH}_4\\text{OH}$ to precipitate Group IV sulphides ($\\text{ZnS}, \\text{MnS}$).',
        question:
          '(i) Explain how the blood buffer neutralises a sudden surge of metabolic $\\text{H}^+$ ions. (ii) Why does dilute $\\text{HCl}$ prevent Group IV cations ($\\text{Zn}^{2+}$) from precipitating in Group II? (iii) How does $\\text{NH}_4\\text{OH}$ enable precipitation in Group IV?',
        stepByStepAnalysis: [
          '(i) [1.5 Marks] Added $\\text{H}^+$ ions react with the basic bicarbonate reservoir ($\\text{HCO}_3^- + \\text{H}^+ \\rightarrow \\text{H}_2\\text{CO}_3 \\rightarrow \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$), preventing a sharp drop in blood pH.',
          '(ii) [1.5 Marks] $\\text{H}^+$ from strong acid $\\text{HCl}$ suppresses the ionisation of weak acid $\\text{H}_2\\text{S}$ ($\\text{H}_2\\text{S} \\rightleftharpoons 2\\text{H}^+ + \\text{S}^{2-}$) via the **Common Ion Effect**. The resulting tiny $[\\text{S}^{2-}]$ makes $Q_{sp} > K_{sp}$ only for ultra-low-$K_{sp}$ Group II sulphides, leaving higher-$K_{sp}$ Group IV ions dissolved.',
          '(iii) [1 Mark] In Group IV, $\\text{OH}^-$ from $\\text{NH}_4\\text{OH}$ neutralises $\\text{H}^+$ to form $\\text{H}_2\\text{O}$, pulling $\\text{H}_2\\text{S}$ dissociation forward to raise $[\\text{S}^{2-}]$ until $Q_{sp} > K_{sp}$ for $\\text{ZnS}$ and $\\text{MnS}$.',
        ],
        finalAnswer:
          '(i) $\\text{HCO}_3^-$ consumes excess $\\text{H}^+$ to form $\\text{H}_2\\text{CO}_3$; (ii) $\\text{HCl}$ suppresses $[\\text{S}^{2-}]$ by common ion effect so only low-$K_{sp}$ Group II sulphides precipitate; (iii) $\\text{NH}_4\\text{OH}$ removes $\\text{H}^+$ to boost $[\\text{S}^{2-}]$ for Group IV.',
      },
      {
        id: 'c11-6-cbq4',
        code: 'CLASSIC BOARD TRAP · XI-06 · pH OF 10⁻⁸ M HCl',
        scenario:
          'A student naively applies $\\text{pH} = -\\log[\\text{H}^+]$ directly to $1.0 \\times 10^{-8}\\text{ M}$ $\\text{HCl}$ and writes $\\text{pH} = 8$, implying an acid solution is alkaline!',
        question:
          'Identify the conceptual error and calculate the exact pH of $1.0 \\times 10^{-8}\\text{ M}$ aqueous $\\text{HCl}$ at $298\\text{ K}$.',
        stepByStepAnalysis: [
          'Error [0.5 Mark]: At such extreme dilution ($10^{-8}\\text{ M}$), the $[\\text{H}_3\\text{O}^+]$ contributed by the auto-ionisation of water ($\\approx 10^{-7}\\text{ M}$) is ten times larger than the $\\text{HCl}$ concentration and cannot be ignored.',
          'Exact Charge Balance [1.5 Marks]: Let $x = [\\text{OH}^-] = [\\text{H}_3\\text{O}^+]_{\\text{from water}}$. Then $[\\text{H}_3\\text{O}^+]_{\\text{total}} = (10^{-8} + x)$, and $K_w = (10^{-8} + x)(x) = 1.0 \\times 10^{-14} \\implies x^2 + 10^{-8}x - 10^{-14} = 0$.',
          'Solve Quadratic [1 Mark]: $x = \\frac{-10^{-8} + \\sqrt{10^{-16} + 4 \\times 10^{-14}}}{2} = 0.951 \\times 10^{-7}\\text{ M} \\implies [\\text{H}_3\\text{O}^+]_{\\text{total}} = 1.051 \\times 10^{-7}\\text{ M}$.',
          'Calculate pH: $\\text{pH} = -\\log(1.051 \\times 10^{-7}) = 7 - 0.022 = 6.98$ (just slightly acidic, as physically required!).',
        ],
        finalAnswer: 'Exact $\\text{pH} = 6.98$ (NOT $8$), accounting for water’s auto-ionisation.',
      },
    ],
  },
  {
    id: 'c11-ch7',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 7,
    title: 'Redox Reactions',
    subtitle:
      'Electronic concept of redox, oxidation number rules, Stock notation, paradoxical peroxide structures, disproportionation, ion-electron balancing, and standard electrode potential E°',
    accessionCode: 'ACC. XI.07 · ELECTRON TRANSFER',
    linkedSpecimenId: 'galvanic-cell',
    diagramType: 'electrochemical-redox',
    headerMeta: [
      'CBSE Class XI Core',
      '5 Core Modules',
      '2 Visual Plates',
      'Ion-Electron Balancing & Paradoxical ON',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'oxidation',
      'reduction',
      'oxidising agent',
      'reducing agent',
      'oxidation number',
      'peroxide',
      'superoxide',
      'Stock notation',
      'paradoxical oxidation state',
      'disproportionation',
      'combination',
      'decomposition',
      'displacement',
      'ion-electron method',
      'half-reaction',
      'acidic medium',
      'basic medium',
      'redox couple',
      'standard electrode potential',
      'electrochemical series',
    ],
    examinerChecklist: [
      'Never quote Cr = +10 in CrO₅ or S = +8 in H₂SO₅ — draw the butterfly/peroxo structure to prove Cr = +6 and S = +6.',
      'State clearly why F₂ never disproportionates: fluorine is the most electronegative element and exhibits only −1 (never a positive ON).',
      'In Ion-Electron balancing, balance O with H₂O and H with H⁺ first; for basic medium, add equal OH⁻ to both sides to convert H⁺ into H₂O.',
      'Verify both atom balance AND net ionic charge balance on both sides before boxing your final balanced redox equation.',
      'Remember the sign convention of E°: higher positive E° = stronger oxidising agent (F₂, +2.87 V); more negative E° = stronger reducing agent (Li, −3.05 V).',
    ],
    curatorialLead:
      'Every combustion flame, corrosion pit, and galvanic cell is governed by simultaneous electron transfer. By pairing oxidation number calculus and Stock notation with structural peroxide proofs and the five-step ion-electron balancing protocol, even complex acidic and alkaline titrations resolve with algebraic certainty.',
    sections: [
      // MODULE 01
      {
        heading: '01. Electronic Concept of Redox & Oxidising / Reducing Agents',
        prose: [
          'In modern electronic terms, **oxidation** is the loss of one or more electrons (OIL — Oxidation Is Loss, leading to an increase in oxidation number), whereas **reduction** is the gain of electrons (RIG — Reduction Is Gain, leading to a decrease in oxidation number). Because free electrons cannot accumulate in solution, oxidation and reduction always occur simultaneously as a coupled redox reaction.',
          'The species that donates electrons and gets oxidised is the **reducing agent** (reductant), while the species that accepts electrons and gets reduced is the **oxidising agent** (oxidant). A classic laboratory proof is the competitive electron-transfer series among metals: dipping a zinc rod into blue aqueous $\\text{CuSO}_4$ discharges the blue colour and deposits reddish-brown copper because $\\text{Zn}$ loses electrons more readily than $\\text{Cu}$, whereas dipping a copper rod into $\\text{AgNO}_3$ turns the solution blue as silver plates out—establishing the electron-releasing order $\\text{Zn} > \\text{Cu} > \\text{Ag}$.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT ELECTRONIC DEFINITION',
            title: 'Oxidant, Reductant & Competitive Electron Transfer',
            body: 'Oxidation is loss of electrons (increase in oxidation number); Reduction is gain of electrons (decrease in oxidation number). A Reducing Agent (Reductant) donates electrons and gets oxidised; an Oxidising Agent (Oxidant) accepts electrons and gets reduced.',
            equation:
              '\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\longrightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s) \\qquad (\\text{Zn = Reductant},\\; \\text{Cu}^{2+} = \\text{Oxidant})',
            variableLegend: [
              { symbol: '\\text{Zn} \\to \\text{Zn}^{2+} + 2e^-', meaning: 'Oxidation half-reaction (electron loss)' },
              { symbol: '\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}', meaning: 'Reduction half-reaction (electron gain)' },
              { symbol: '\\text{Zn} > \\text{Cu} > \\text{Ag}', meaning: 'Metal electron-donating tendency order' },
            ],
          },
        ],
        equations: [
          {
            label: 'Zinc–Copper(II) Competitive Displacement (Blue Colour Fades)',
            latex: '\\overset{0}{\\text{Zn}}(s) + \\overset{+2}{\\text{Cu}}{}^{2+}(aq) \\longrightarrow \\overset{+2}{\\text{Zn}}{}^{2+}(aq) + \\overset{0}{\\text{Cu}}(s)',
          },
          {
            label: 'Copper–Silver(I) Competitive Displacement (Solution Turns Blue)',
            latex: '\\overset{0}{\\text{Cu}}(s) + 2\\overset{+1}{\\text{Ag}}{}^+(aq) \\longrightarrow \\overset{+2}{\\text{Cu}}{}^{2+}(aq) + 2\\overset{0}{\\text{Ag}}(s)',
          },
        ],
        tables: [
          {
            title: 'Electronic Identification Matrix — Oxidation vs. Reduction',
            columns: ['Parameter', 'Oxidation', 'Reduction'],
            rows: [
              ['Electron Transfer', 'Loss of electrons (e⁻ released)', 'Gain of electrons (e⁻ accepted)'],
              ['Oxidation Number (ON)', 'Increases (moves right on ON scale)', 'Decreases (moves left on ON scale)'],
              ['Classical Meaning', 'Addition of O / electronegative element or removal of H', 'Addition of H / electropositive element or removal of O'],
              ['Role of the Species', 'Acts as Reducing Agent (Reductant)', 'Acts as Oxidising Agent (Oxidant)'],
              ['Classic Example', '$\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-$', '$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$'],
            ],
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Oxidation Number Rules, Stock Notation & Paradoxical Compounds',
        prose: [
          'The **oxidation number** (ON) of an element in a compound is the residual charge an atom would bear if all shared electron pairs in covalent bonds were assigned completely to the more electronegative atom. Applying six systematic NCERT rules lets us track electron flow even in covalent molecules where no complete ionic transfer occurs.',
          'German chemist Alfred Stock introduced **Stock notation**, in which the oxidation state of a metal is written as a Roman numeral in parentheses immediately after the metal name—for example, $\\text{Fe}_2\\text{O}_3$ is Iron(III) oxide, $\\text{Cu}_2\\text{O}$ is Copper(I) oxide, and $\\text{MnO}_2$ is Manganese(IV) oxide.',
          'Whenever algebraic calculation yields an oxidation number higher than the element’s maximum group number (e.g., $+10$ for Cr in $\\text{CrO}_5$ or $+8$ for S in $\\text{H}_2\\text{SO}_5$) or a fraction (e.g., $+2.5$ for S in $\\text{S}_4\\text{O}_6^{2-}$, $+4/3$ for C in $\\text{C}_3\\text{O}_2$, or $+16/3$ for Br in $\\text{Br}_3\\text{O}_8$), the true state MUST be determined from the **covalent structure** (Curatorial Plate II).',
        ],
        tables: [
          {
            title: 'The 6 Canonical NCERT Oxidation Number Rules (With Board Exceptions)',
            columns: ['Rule #', 'Species / Context', 'Assigned ON', 'Critical Board Exceptions'],
            rows: [
              ['Rule 1', 'Elements in free / uncombined state ($\\text{H}_2, \\text{O}_2, \\text{P}_4, \\text{S}_8, \\text{Fe}$)', '$0$', 'Applies to all allotropes (diamond, graphite, $\\text{O}_3$)'],
              ['Rule 2', 'Monoatomic ions ($\\text{Na}^+, \\text{Mg}^{2+}, \\text{Cl}^-, \\text{O}^{2-}$)', 'Equal to ionic charge', 'Alkali metals always $+1$; alkaline earth metals always $+2$ in compounds'],
              ['Rule 3', 'Oxygen in most oxides & oxoanions', '$-2$', 'Peroxides ($\\text{H}_2\\text{O}_2, \\text{Na}_2\\text{O}_2, \\text{BaO}_2$): **$-1$**; Superoxides ($\\text{KO}_2, \\text{RbO}_2$): **$-\\frac{1}{2}$**; $\\text{OF}_2$: **$+2$**; $\\text{O}_2\\text{F}_2$: **$+1$**'],
              ['Rule 4', 'Hydrogen in covalent compounds', '$+1$', 'Binary metal hydrides ($\\text{LiH}, \\text{NaH}, \\text{CaH}_2, \\text{NaBH}_4$): **$-1$**'],
              ['Rule 5', 'Fluorine in ALL compounds', '$-1$ (strictly)', 'Never positive! Other halogens ($\\text{Cl}, \\text{Br}, \\text{I}$) show $+1, +3, +5, +7$ in oxoacids/oxoanions'],
              ['Rule 6', 'Algebraic sum of ON in neutral molecule / polyatomic ion', '$0$ / net ion charge', 'e.g., in $\\text{Cr}_2\\text{O}_7^{2-}$: $2x + 7(-2) = -2 \\implies x = +6$'],
            ],
          },
          {
            title: 'Paradoxical & Fractional Oxidation States — Structural Resolution Vault',
            columns: ['Compound / Ion', 'Naive Formula Value', 'True Structural ON', 'Structural Reason'],
            rows: [
              ['$\\text{CrO}_5$ (Butterfly Peroxide)', '$+10$ (Impossible)', '$\\text{Cr} = +6$', 'Two peroxo linkages ($4\\text{ O}$ at $-1$) + one oxo ($=\\text{O}$ at $-2$)'],
              ['$\\text{H}_2\\text{SO}_5$ (Caro’s Acid)', '$+8$ (Impossible)', '$\\text{S} = +6$', 'One peroxo bridge ($\\text{–O–O–H}$, two O at $-1$) + three oxo O ($-2$)'],
              ['$\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall’s Acid)', '$+7$ (Impossible)', 'Both $\\text{S} = +6$', 'Central $\\text{–O–O–}$ peroxo bridge ($2\\text{ O}$ at $-1$) + $6\\text{ O}$ at $-2$'],
              ['$\\text{S}_4\\text{O}_6^{2-}$ (Tetrathionate)', '$+2.5$ (Average)', 'Terminal $\\text{S} = +5$; Central $\\text{S} = 0$', 'Linear chain ${}^-\\text{O}_3\\text{S–S–S–SO}_3^-$; homonuclear $\\text{S–S}$ bonds contribute $0$'],
              ['$\\text{C}_3\\text{O}_2$ (Carbon Suboxide)', '$+4/3$ (Average)', 'Terminal $\\text{C} = +2$; Central $\\text{C} = 0$', 'Linear $\\text{O=C=C=C=O}$; central C is bonded only to two C atoms'],
              ['$\\text{Br}_3\\text{O}_8$ (Tribromooctaoxide)', '$+16/3$ (Average)', 'Terminal $\\text{Br} = +6$; Central $\\text{Br} = +4$', 'Linear $\\text{O}_3\\text{Br–BrO}_2\\text{–BrO}_3$ chain'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Trap Alert — Never Exceed Maximum Group Oxidation State!',
            warning:
              'Chromium (Group 6) cannot exceed $+6$ and sulphur (Group 16) cannot exceed $+6$. Whenever the naive equation $x + 5(-2) = 0$ gives an absurd number like $+10$, immediately suspect peroxide ($\\text{–O–O–}$) linkages where each peroxo oxygen carries $-1$.',
            equations: [
              {
                label: 'Correct Structural Calculation for CrO₅',
                latex: 'x + 4(-1)_{\\text{peroxo}} + 1(-2)_{\\text{oxo}} = 0 \\implies x = +6',
              },
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Four Types of Redox Reactions & Disproportionation',
        prose: [
          'NCERT classifies redox reactions into four primary categories: **Combination** ($A + B \\rightarrow C$, where at least one reactant is an element), **Decomposition** ($C \\rightarrow A + B$, where at least one product is an element—note that $\\text{CaCO}_3 \\rightarrow \\text{CaO} + \\text{CO}_2$ is NOT a redox reaction because no ON changes!), **Displacement** (metal or non-metal replacement $X + YZ \\rightarrow XZ + Y$), and **Disproportionation**.',
          'In a **disproportionation reaction**, an element in a single intermediate oxidation state is simultaneously oxidised to a higher state and reduced to a lower state. Therefore, an element capable of disproportionation must exist in **at least three distinct oxidation states** (lower, intermediate, and higher), as seen in $\\text{H}_2\\text{O}_2$ ($\\text{O}: -1 \\rightarrow -2, 0$), $\\text{Cl}_2$ ($0 \\rightarrow -1, +1$), and $\\text{P}_4$ ($0 \\rightarrow -3, +1$).',
        ],
        tables: [
          {
            title: 'Four NCERT Types of Redox Reactions — Instant Comparison',
            columns: ['Reaction Type', 'Defining Pattern', 'Balanced NCERT Example', 'Redox Check'],
            rows: [
              ['1. Combination', '$A + B \\rightarrow C$ (at least one element)', '$\\text{C}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} \\text{CO}_2(g)$', '$\\text{C}: 0 \\to +4$; $\\text{O}: 0 \\to -2$'],
              ['2. Decomposition', '$AB \\rightarrow A + B$ (yields an element)', '$2\\text{KClO}_3(s) \\xrightarrow{\\Delta} 2\\text{KCl}(s) + 3\\text{O}_2(g)$', '$\\text{Cl}: +5 \\to -1$; $\\text{O}: -2 \\to 0$'],
              ['3. Displacement', '$X + YZ \\rightarrow XZ + Y$ (metal/halogen)', '$\\text{Cl}_2(g) + 2\\text{Br}^-(aq) \\rightarrow 2\\text{Cl}^-(aq) + \\text{Br}_2(l)$', '$\\text{Cl}: 0 \\to -1$; $\\text{Br}: -1 \\to 0$'],
              ['4. Disproportionation', 'One element both oxidised & reduced', '$2\\text{H}_2\\text{O}_2(aq) \\rightarrow 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g)$', '$\\text{O}: -1 \\to -2$ & $-1 \\to 0$'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GIVE REASON · HIGH-YIELD',
            question: 'Why does fluorine (F₂) NOT undergo disproportionation in alkali whereas Cl₂, Br₂, and I₂ do?',
            points: [
              'Disproportionation requires an element to simultaneously increase its oxidation number (oxidation) and decrease its oxidation number (reduction).',
              'Fluorine is the most electronegative element in the periodic table and lacks vacant d-orbitals; consequently, it can NEVER exhibit a positive oxidation state—only $0$ in $\\text{F}_2$ and $-1$ in all compounds.',
              'With alkali, fluorine instead oxidises water/hydroxide to oxygen difluoride or oxygen ($2\\text{F}_2 + 2\\text{OH}^- \\rightarrow 2\\text{F}^- + \\text{OF}_2 + \\text{H}_2\\text{O}$) without disproportionating.',
            ],
          },
        ],
        equations: [
          {
            label: 'Fluorine with Dilute Alkali (No Disproportionation — F goes 0 → −1 only)',
            latex: '2\\overset{0}{\\text{F}}_2(g) + 2\\text{OH}^-(aq) \\longrightarrow 2\\overset{-1}{\\text{F}}{}^-(aq) + \\overset{+2}{\\text{O}}\\overset{-1}{\\text{F}}_2(g) + \\text{H}_2\\text{O}(l)',
          },
          {
            label: 'Halogen Displacement Power Order (Layer Test Basis)',
            latex: '\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2',
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Step-by-Step Balancing of Redox Equations',
        prose: [
          'Two rigorous algebraic methods balance any ionic redox equation: the **Oxidation Number Method** (equating total increase in ON to total decrease in ON) and the **Ion-Electron (Half-Reaction) Method** (splitting the skeleton equation into separate oxidation and reduction half-reactions, balancing atoms and charge independently, then adding them so electrons cancel).',
          'In CBSE Class XI exams, the **5-step Ion-Electron Method** is the gold standard because it handles both **Acidic Medium** (using $\\text{H}_2\\text{O}$ and $\\text{H}^+$) and **Basic Medium** (adding $\\text{OH}^-$ to both sides to convert $\\text{H}^+$ into $\\text{H}_2\\text{O}$) with zero trial-and-error guesswork.',
        ],
        tables: [
          {
            title: '5-Step Ion-Electron (Half-Reaction) Balancing Protocol — Acidic vs. Basic Medium',
            columns: ['Step', 'Action Performed', 'Acidic Medium Rule', 'Basic Medium Modification'],
            rows: [
              ['Step 1', 'Split into two half-reactions', 'Separate Oxidation half (ON ↑) & Reduction half (ON ↓)', 'Identical to acidic medium'],
              ['Step 2', 'Balance atoms other than O and H', 'Insert stoichiometric coefficients for metals / non-metals', 'Identical to acidic medium'],
              ['Step 3', 'Balance O and H atoms', 'Add $1\\text{ H}_2\\text{O}$ per missing O; then add $1\\text{ H}^+$ per missing H', 'Balance as in acidic medium first, then add equal $\\text{OH}^-$ to BOTH sides for every $\\text{H}^+$ ($\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O}$) and cancel extra $\\text{H}_2\\text{O}$'],
              ['Step 4', 'Balance net electrical charge', 'Add electrons ($e^-$) to the more positive side of each half', 'Add $e^-$ to the more positive side of each half'],
              ['Step 5', 'Equalise electrons & add halves', 'Multiply halves by integers so $e^-$ lost = $e^-$ gained; cancel common terms', 'Verify final atom count AND total ionic charge on LHS = RHS'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'WORKED PROTOCOL · BASIC MEDIUM BALANCING',
            question: 'Balance MnO₄⁻(aq) + Br⁻(aq) → MnO₂(s) + BrO₃⁻(aq) in alkaline solution step by step:',
            points: [
              'Step 1 (Split Half-Reactions): Reduction: $\\text{MnO}_4^- \\rightarrow \\text{MnO}_2$ ($\\text{Mn}: +7 \\to +4$); Oxidation: $\\text{Br}^- \\rightarrow \\text{BrO}_3^-$ ($\\text{Br}: -1 \\to +5$).',
              'Step 2–3 (Balance O & H in Basic Medium): Reduction: $\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\rightarrow \\text{MnO}_2 + 4\\text{OH}^-$. Oxidation: $\\text{Br}^- + 6\\text{OH}^- \\rightarrow \\text{BrO}_3^- + 3\\text{H}_2\\text{O} + 6e^-$.',
              'Step 4 (Equalise Electrons): Multiply reduction half by $2$ ($6e^-$ gained = $6e^-$ lost): $2\\text{MnO}_4^- + 4\\text{H}_2\\text{O} + 6e^- \\rightarrow 2\\text{MnO}_2 + 8\\text{OH}^-$.',
              'Step 5 (Add & Cancel): Cancel $6e^-$, $3\\text{H}_2\\text{O}$, and $6\\text{OH}^-$ → Final balanced equation: $2\\text{MnO}_4^-(aq) + \\text{Br}^-(aq) + \\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{MnO}_2(s) + \\text{BrO}_3^-(aq) + 2\\text{OH}^-(aq)$ (LHS charge = $-3$, RHS = $-3$).',
            ],
          },
        ],
        equations: [
          {
            label: 'Oxidation Number Method Check (Total ΔON Increase = Total ΔON Decrease)',
            latex: '2(\\Delta\\text{ON}_{\\text{Mn}} = -3) + 1(\\Delta\\text{ON}_{\\text{Br}} = +6) = 0',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Redox Couples & Standard Electrode Potential (E°)',
        prose: [
          'A **redox couple** combines the oxidised and reduced forms of a substance participating in a half-reaction, written as $\\text{Ox}/\\text{Red}$ (e.g., $\\text{Zn}^{2+}/\\text{Zn}$ or $\\text{Cu}^{2+}/\\text{Cu}$). When two redox couples are separated into two half-cells connected by a metallic wire and a **salt bridge** (an inverted U-tube filled with inert electrolyte like $\\text{KCl}$ or $\\text{KNO}_3$ in agar-agar), chemical energy converts directly into electrical work—forming a **Daniell (Galvanic) cell**.',
          'The potential of any electrode measured at $298\\text{ K}$, $1\\text{ M}$ ion concentration, and $1\\text{ bar}$ gas pressure against the **Standard Hydrogen Electrode** (SHE, assigned $E^\\circ = 0.00\\text{ V}$) is its **Standard Electrode Potential** ($E^\\circ$, IUPAC reduction convention). A more **positive $E^\\circ$** indicates a stronger tendency to gain electrons (stronger **oxidising agent**, topped by $\\text{F}_2$ at $+2.87\\text{ V}$); a more **negative $E^\\circ$** indicates a stronger tendency to lose electrons (stronger **reducing agent**, bottomed by $\\text{Li}$ at $-3.05\\text{ V}$).',
        ],
        formulaCards: [
          {
            heading: 'ELECTROCHEMICAL CELL & E° PREDICTIONS',
            items: [
              {
                label: 'Standard Cell Potential (EMF of a Galvanic Cell)',
                latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (reduction)}} - E^\\circ_{\\text{anode (oxidation)}}',
                units: 'Volts (V)',
                note: 'Reaction is spontaneous if E°cell > 0. For Daniell cell: +0.34 − (−0.76) = +1.10 V.',
              },
              {
                label: 'Daniell Cell Symbolic Representation (LOAN Rule)',
                latex: '\\text{Zn}(s)\\,|\\,\\text{Zn}^{2+}(1\\text{ M})\\;\\|\\;\\text{Cu}^{2+}(1\\text{ M})\\,|\\,\\text{Cu}(s)',
                note: 'LOAN: Left = Oxidation = Anode = Negative electrode.',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'Selected Standard Electrode Potentials (298 K) — Electrochemical Series Trends',
            columns: ['Redox Couple (Reduction Half)', 'E° (V)', 'Redox Strength Trend'],
            rows: [
              ['$\\text{F}_2(g) + 2e^- \\rightarrow 2\\text{F}^-$', '$+2.87$', 'Strongest Oxidising Agent (weakest RA: $\\text{F}^-$)'],
              ['$\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}(s)$', '$+0.80$', 'Noble metal; does not displace $\\text{H}_2$ from dilute acids'],
              ['$\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}(s)$', '$+0.34$', 'Positive $E^\\circ$; cannot liberate $\\text{H}_2$ from dil. $\\text{HCl}$'],
              ['$2\\text{H}^+ + 2e^- \\rightarrow \\text{H}_2(g)$ (SHE)', '$0.00$', 'Reference zero electrode'],
              ['$\\text{Fe}^{2+} + 2e^- \\rightarrow \\text{Fe}(s)$', '$-0.44$', 'Displaces $\\text{H}_2$ from dilute acids & $\\text{Cu}$ from $\\text{CuSO}_4$'],
              ['$\\text{Zn}^{2+} + 2e^- \\rightarrow \\text{Zn}(s)$', '$-0.76$', 'Stronger reducing agent than Fe, Cu, Ag'],
              ['$\\text{Li}^+ + e^- \\rightarrow \\text{Li}(s)$', '$-3.05$', 'Strongest Reducing Agent in aqueous solution'],
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Redox Couple',
            definition:
              'Pair of oxidised and reduced forms of the same element taking part in an oxidation or reduction half-reaction, e.g., $\\text{Fe}^{3+}/\\text{Fe}^{2+}$.',
          },
          {
            term: 'Salt Bridge',
            definition:
              'Inverted U-tube containing inert electrolyte ($\\text{KCl}/\\text{KNO}_3$ gel) that completes the internal circuit and maintains electrical neutrality in both half-cells.',
          },
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class XI · Chapter 7 Rapid Revision Sheet',
      boardStyle: true,
      snapshot: [
        'OIL RIG: Oxidation = Loss of e⁻ (ON ↑, Reducing Agent); Reduction = Gain of e⁻ (ON ↓, Oxidising Agent).',
        'Oxygen Exceptions: Peroxides (−1), Superoxides (−½), OF₂ (+2), O₂F₂ (+1); Metal Hydrides: H = −1; Fluorine: ALWAYS −1.',
        'Paradoxical ON must be proved by structure: CrO₅ (Cr = +6, 2 peroxo rings), H₂SO₅ (S = +6, 1 peroxo), S₄O₆²⁻ (terminal S = +5, central S = 0, avg +2.5).',
        'Disproportionation needs ≥ 3 ON states; F₂ NEVER disproportionates; ClO₄⁻ (+7) cannot disproportionate.',
        'Higher E° (+2.87 V for F₂) = Strongest Oxidant; Most negative E° (−3.05 V for Li) = Strongest Reductant.',
      ],
      definitions: [
        {
          term: 'Oxidation Number',
          text: 'Apparent charge assigned to an atom in a molecule or ion assuming shared electrons belong completely to the more electronegative bonded atom.',
        },
        {
          term: 'Stock Notation',
          text: 'Naming convention placing the metal’s oxidation state as a Roman numeral in parentheses, e.g., $\\text{Fe}_2\\text{O}_3 =$ Iron(III) oxide.',
        },
        {
          term: 'Disproportionation Reaction',
          text: 'Redox reaction in which one element in an intermediate oxidation state is simultaneously oxidised and reduced.',
          latex: '\\overset{0}{\\text{Cl}}_2 + 2\\text{OH}^- \\longrightarrow \\overset{-1}{\\text{Cl}}{}^- + \\overset{+1}{\\text{ClO}}{}^- + \\text{H}_2\\text{O}',
        },
      ],
      formulas: [
        {
          label: 'Acidic Dichromate + Iron(II)',
          latex: '\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}',
          note: 'Orange Cr₂O₇²⁻ turns green Cr³⁺.',
        },
        {
          label: 'Basic Permanganate + Iodide',
          latex: '2\\text{MnO}_4^- + 6\\text{I}^- + 4\\text{H}_2\\text{O} \\longrightarrow 2\\text{MnO}_2 + 3\\text{I}_2 + 8\\text{OH}^-',
          note: 'In alkaline/neutral medium MnO₄⁻ reduces to brown MnO₂ (+4), not Mn²⁺.',
        },
        {
          label: 'Standard Cell Potential (EMF)',
          latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}',
          note: 'Spontaneous when E°cell > 0.',
        },
      ],
      comparisonTable: {
        title: 'Acidic vs. Basic Medium Ion-Electron Balancing Quick Reference',
        columns: ['Step', 'Acidic Medium', 'Basic Medium'],
        rows: [
          ['Balance O atoms', 'Add $1\\text{ H}_2\\text{O}$ per missing O', 'Add $1\\text{ H}_2\\text{O}$ per missing O'],
          ['Balance H atoms', 'Add $1\\text{ H}^+$ per missing H', 'Add $\\text{H}^+$, then add equal $\\text{OH}^-$ to BOTH sides ($\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$)'],
          ['Final Species Allowed', '$\\text{H}^+$ and $\\text{H}_2\\text{O}$ (NO $\\text{OH}^-$)', '$\\text{OH}^-$ and $\\text{H}_2\\text{O}$ (NO $\\text{H}^+$)'],
          ['MnO₄⁻ Reduction Product', '$\\text{Mn}^{2+}$ (colourless, $5e^-$)', '$\\text{MnO}_2$ (brown ppt, $3e^-$)'],
        ],
      },
      examPointers: [
        {
          title: 'Dual OA/RA Test',
          detail: 'Species in intermediate ON ($\\text{SO}_2, \\text{H}_2\\text{O}_2, \\text{HNO}_2$) act as BOTH oxidising and reducing agents; species at max ON ($\\text{HNO}_3, \\text{H}_2\\text{SO}_4, \\text{KMnO}_4$) act ONLY as oxidising agents.',
        },
        {
          title: 'Storage of Salt Solutions',
          detail: 'Never store $\\text{CuSO}_4$ in a zinc or iron vessel because $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$, so the container dissolves spontaneously!',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-7-q1',
        questionNumber: 'NCERT EXERCISE 7.1',
        badgeTag: '★ High-Yield Exam',
        question:
          'Assign oxidation numbers to the underlined elements in each of the following species: (a) $\\text{NaH}_2\\underline{\\text{P}}\\text{O}_4$, (b) $\\text{NaH}\\underline{\\text{S}}\\text{O}_4$, (c) $\\text{H}_4\\underline{\\text{P}}_2\\text{O}_7$, (d) $\\text{K}_2\\underline{\\text{Mn}}\\text{O}_4$, (e) $\\text{Ca}\\underline{\\text{O}}_2$, (f) $\\text{Na}\\underline{\\text{B}}\\text{H}_4$, (g) $\\text{H}_2\\underline{\\text{S}}_2\\text{O}_7$.',
        solutionSteps: [
          '(a) $\\text{NaH}_2\\text{PO}_4$: $(+1) + 2(+1) + x + 4(-2) = 0 \\implies x = +5$.',
          '(b) $\\text{NaHSO}_4$: $(+1) + (+1) + x + 4(-2) = 0 \\implies x = +6$.',
          '(c) $\\text{H}_4\\text{P}_2\\text{O}_7$: $4(+1) + 2x + 7(-2) = 0 \\implies 2x = +10 \\implies x = +5$.',
          '(d) $\\text{K}_2\\text{MnO}_4$: $2(+1) + x + 4(-2) = 0 \\implies x = +6$.',
          '(e) $\\text{CaO}_2$ (calcium peroxide, Group 2 Ca is strictly $+2$): $(+2) + 2x = 0 \\implies x = -1$.',
          '(f) $\\text{NaBH}_4$ (metal hydride, so $\\text{H} = -1$): $(+1) + x + 4(-1) = 0 \\implies x = +3$.',
          '(g) $\\text{H}_2\\text{S}_2\\text{O}_7$ (oleum, no peroxo bond): $2(+1) + 2x + 7(-2) = 0 \\implies 2x = +12 \\implies x = +6$.',
        ],
        equation: '\\text{P}=+5,\\; \\text{S}=+6,\\; \\text{P}=+5,\\; \\text{Mn}=+6,\\; \\text{O}=-1,\\; \\text{B}=+3,\\; \\text{S}=+6',
      },
      {
        id: 'c11-7-q2',
        questionNumber: 'NCERT EXERCISE 7.8 & 7.11',
        badgeTag: '★ Conceptual Favourite',
        question:
          'While sulphur dioxide ($\\text{SO}_2$) and hydrogen peroxide ($\\text{H}_2\\text{O}_2$) can act as both oxidising and reducing agents in their reactions, ozone ($\\text{O}_3$) and nitric acid ($\\text{HNO}_3$) act only as oxidants. Why?',
        solutionSteps: [
          'In $\\text{SO}_2$, the ON of sulphur is $+4$, which lies between its minimum ($-2$) and maximum ($+6$) states. Hence S can either increase to $+6$ (acting as RA) or decrease to $0/-2$ (acting as OA).',
          'In $\\text{H}_2\\text{O}_2$, oxygen has an intermediate ON of $-1$, lying between $-2$ ($\\text{H}_2\\text{O}$) and $0$ ($\\text{O}_2$). Thus it can both gain electrons (OA) and lose electrons (RA).',
          'In $\\text{HNO}_3$, nitrogen is already in its **maximum possible ON of $+5$** (Group 15). It can only decrease its ON (accept electrons), so $\\text{HNO}_3$ acts exclusively as an **oxidising agent**.',
          'In $\\text{O}_3$, oxygen is at $0$ and readily decomposes to $\\text{O}_2$ + nascent oxygen $[\\text{O}]$ which reduces to $-2$; oxygen cannot be oxidised further to a positive state by ordinary reagents, making $\\text{O}_3$ strictly an **oxidising agent**.',
        ],
        equation: '\\text{S}: -2 \\leftarrow \\underset{\\text{SO}_2}{+4} \\rightarrow +6, \\qquad \\text{O}: -2 \\leftarrow \\underset{\\text{H}_2\\text{O}_2}{-1} \\rightarrow 0, \\qquad \\text{N in HNO}_3: +5\\ (\\text{Max})',
      },
      {
        id: 'c11-7-q3',
        questionNumber: 'NCERT EXAMPLE 7.8 & EXERCISE 7.18(a)',
        badgeTag: '★ #1 Most-Repeated 3-Mark',
        question:
          'Balance the following redox reactions in **acidic medium** by the Ion-Electron (Half-Reaction) Method: (i) $\\text{Cr}_2\\text{O}_7^{2-} + \\text{Fe}^{2+} \\rightarrow \\text{Cr}^{3+} + \\text{Fe}^{3+}$; (ii) $\\text{MnO}_4^- + \\text{SO}_2 \\rightarrow \\text{Mn}^{2+} + \\text{HSO}_4^-$.',
        solutionSteps: [
          '(i) Reduction half: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$. Oxidation half: $\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-$.',
          'Multiply oxidation half by $6$ and add: $\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+ \\rightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$ (Net charge LHS = $+24$, RHS = $+24$).',
          '(ii) Reduction half: $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$. Oxidation half: $\\text{SO}_2 + 2\\text{H}_2\\text{O} \\rightarrow \\text{HSO}_4^- + 3\\text{H}^+ + 2e^-$.',
          'Multiply reduction half by $2$ and oxidation half by $5$ ($10e^-$ cancel), then cancel $15\\text{H}^+$ and $8\\text{H}_2\\text{O}$: $2\\text{MnO}_4^- + 5\\text{SO}_2 + 2\\text{H}_2\\text{O} + \\text{H}^+ \\rightarrow 2\\text{Mn}^{2+} + 5\\text{HSO}_4^-$ (Charge LHS = $-1$, RHS = $-1$).',
        ],
        equation: '2\\text{MnO}_4^- + 5\\text{SO}_2 + 2\\text{H}_2\\text{O} + \\text{H}^+ \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{HSO}_4^-',
      },
      {
        id: 'c11-7-q4',
        questionNumber: 'NCERT EXAMPLE 7.9 & EXERCISE 7.18(b)',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          'Balance the following ionic equations in **basic medium** using the Ion-Electron Method: (i) $\\text{MnO}_4^- + \\text{I}^- \\rightarrow \\text{MnO}_2 + \\text{I}_2$; (ii) $\\text{P}_4(s) + \\text{OH}^-(aq) \\rightarrow \\text{PH}_3(g) + \\text{H}_2\\text{PO}_2^-(aq)$.',
        solutionSteps: [
          '(i) Oxidation half: $2\\text{I}^- \\rightarrow \\text{I}_2 + 2e^-$. Reduction half (basic): $\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\rightarrow \\text{MnO}_2 + 4\\text{OH}^-$.',
          'Multiply oxidation by $3$ and reduction by $2$ ($6e^-$ cancel) to get: $2\\text{MnO}_4^- + 6\\text{I}^- + 4\\text{H}_2\\text{O} \\rightarrow 2\\text{MnO}_2 + 3\\text{I}_2 + 8\\text{OH}^-$ (LHS charge = $-8$, RHS = $-8$).',
          '(ii) Disproportionation of $\\text{P}_4$: Reduction half: $\\text{P}_4 + 12\\text{H}_2\\text{O} + 12e^- \\rightarrow 4\\text{PH}_3 + 12\\text{OH}^-$. Oxidation half: $\\text{P}_4 + 8\\text{OH}^- \\rightarrow 4\\text{H}_2\\text{PO}_2^- + 4e^-$.',
          'Multiply oxidation half by $3$ ($12e^-$ cancel), add, and divide the entire equation by $4$: $\\text{P}_4 + 3\\text{OH}^- + 3\\text{H}_2\\text{O} \\rightarrow \\text{PH}_3 + 3\\text{H}_2\\text{PO}_2^-$ (Charge LHS = $-3$, RHS = $-3$).',
        ],
        equation: '\\text{P}_4(s) + 3\\text{OH}^-(aq) + 3\\text{H}_2\\text{O}(l) \\longrightarrow \\text{PH}_3(g) + 3\\text{H}_2\\text{PO}_2^-(aq)',
      },
      {
        id: 'c11-7-q5',
        questionNumber: 'NCERT EXERCISE 7.12',
        badgeTag: '★ High-Yield Exam',
        question:
          'Among the four oxoanions of chlorine — $\\text{ClO}^-, \\text{ClO}_2^-, \\text{ClO}_3^-$, and $\\text{ClO}_4^-$ — which one does NOT show disproportionation reaction and why? Write disproportionation equations for the remaining three.',
        solutionSteps: [
          'Assign ON of Cl: $\\text{ClO}^-$ ($+1$), $\\text{ClO}_2^-$ ($+3$), $\\text{ClO}_3^-$ ($+5$), and $\\text{ClO}_4^-$ ($+7$).',
          'Since chlorine is in Group 17 with $7$ valence electrons, $+7$ is its maximum possible oxidation state.',
          'Therefore, **perchlorate ion ($\\text{ClO}_4^-$)** cannot be oxidised further and **does NOT disproportionate**.',
          'Disproportionation of the other three: $3\\text{ClO}^- \\rightarrow 2\\text{Cl}^- + \\text{ClO}_3^-$; $6\\text{ClO}_2^- \\rightarrow 4\\text{ClO}_3^- + 2\\text{Cl}^-$; $4\\text{ClO}_3^- \\rightarrow \\text{Cl}^- + 3\\text{ClO}_4^-$.',
        ],
        equation: '3\\overset{+1}{\\text{ClO}}{}^- \\longrightarrow 2\\overset{-1}{\\text{Cl}}{}^- + \\overset{+5}{\\text{ClO}}_3^-, \\qquad 4\\overset{+5}{\\text{ClO}}_3^- \\longrightarrow \\overset{-1}{\\text{Cl}}{}^- + 3\\overset{+7}{\\text{ClO}}_4^-',
      },
      {
        id: 'c11-7-q6',
        questionNumber: 'NCERT EXERCISE 7.21',
        badgeTag: '★ Stock Notation + Structure',
        question:
          'Represent the following compounds using Stock notation: $\\text{HAuCl}_4, \\text{Tl}_2\\text{O}, \\text{FeO}, \\text{Fe}_2\\text{O}_3, \\text{CuI}, \\text{MnO}_2$. Also explain the paradoxical oxidation states in $\\text{CrO}_5$ and $\\text{S}_4\\text{O}_6^{2-}$.',
        solutionSteps: [
          'Stock Notation: $\\text{HAuCl}_4 \\rightarrow \\text{HAu(III)Cl}_4$ ($\\text{Au} = +3$); $\\text{Tl}_2\\text{O} \\rightarrow \\text{Tl}_2\\text{(I)O}$ ($\\text{Tl} = +1$); $\\text{FeO} \\rightarrow \\text{Fe(II)O}$ ($\\text{Fe} = +2$).',
          '$\\text{Fe}_2\\text{O}_3 \\rightarrow \\text{Fe}_2\\text{(III)O}_3$ ($\\text{Fe} = +3$); $\\text{CuI} \\rightarrow \\text{Cu(I)I}$ ($\\text{Cu} = +1$); $\\text{MnO}_2 \\rightarrow \\text{Mn(IV)O}_2$ ($\\text{Mn} = +4$).',
          'Paradox in $\\text{CrO}_5$: Butterfly peroxide contains two peroxo linkages ($4$ O atoms at $-1$) and one oxo group ($=\\text{O}$ at $-2$), so $x + 4(-1) + (-2) = 0 \\implies \\text{Cr} = +6$ (not $+10$).',
          'Paradox in $\\text{S}_4\\text{O}_6^{2-}$: In ${}^-\\text{O}_3\\text{S–S–S–SO}_3^-$, the two terminal S atoms have $+5$ while the two central bridged S atoms have $0$; the fractional value $+2.5$ is purely their average: $(5 + 0 + 0 + 5)/4 = +2.5$.',
        ],
        equation: '\\text{CrO}_5: \\text{Cr} = +6, \\qquad \\text{S}_4\\text{O}_6^{2-}: \\text{S} = (+5,\\; 0,\\; 0,\\; +5) \\implies \\text{Avg} = +2.5',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-7-cbq1',
        code: 'ASSERTION–REASON · XI-07 · FLUORINE & CrO₅',
        scenario:
          '(a) Assertion (A): Fluorine ($\\text{F}_2$) does not undergo disproportionation reaction in alkaline medium. Reason (R): Fluorine is the most electronegative element and cannot show any positive oxidation state. (b) Assertion (A): The oxidation number of chromium in $\\text{CrO}_5$ is $+6$, not $+10$. Reason (R): $\\text{CrO}_5$ contains two peroxide ($\\text{–O–O–}$) linkages.',
        question:
          'Evaluate both Assertion–Reason pairs (Choose: Both A & R true with R explaining A / Both true without explanation / A true R false / A false R true).',
        stepByStepAnalysis: [
          'Pair (a) [1 Mark]: Both A and R are true, and R is the exact explanation of A. Disproportionation requires both an increase and decrease in ON; because fluorine can only go from $0$ to $-1$, it can never disproportionate.',
          'Pair (b) [1 Mark]: Both A and R are true, and R is the correct explanation of A. Four peroxo oxygens ($-1$ each) plus one oxo oxygen ($-2$) yield $x - 4 - 2 = 0 \\implies \\text{Cr} = +6$.',
        ],
        finalAnswer:
          'Both (a) and (b): **Both A and R are true, and R is the correct explanation of A**.',
      },
      {
        id: 'c11-7-cbq2',
        code: 'ACIDIC HALF-REACTION BALANCE · XI-07 · 3 MARKS',
        scenario:
          'Acidified potassium dichromate oxidises oxalate ions ($\\text{C}_2\\text{O}_4^{2-}$) to carbon dioxide gas while orange dichromate reduces to green $\\text{Cr}^{3+}$ ions.',
        question:
          'Balance the ionic equation $\\text{Cr}_2\\text{O}_7^{2-}(aq) + \\text{C}_2\\text{O}_4^{2-}(aq) \\rightarrow \\text{Cr}^{3+}(aq) + \\text{CO}_2(g)$ in acidic medium using the Ion-Electron Method.',
        stepByStepAnalysis: [
          'Step 1 (Oxidation half, $\\text{C}: +3 \\to +4$) [1 Mark]: $\\text{C}_2\\text{O}_4^{2-} \\rightarrow 2\\text{CO}_2 + 2e^-$.',
          'Step 2 (Reduction half, $\\text{Cr}: +6 \\to +3$) [1 Mark]: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$.',
          'Step 3 (Equalise electrons & add) [1 Mark]: Multiply oxidation half by $3$ ($6e^-$ cancel) and sum: $\\text{Cr}_2\\text{O}_7^{2-} + 3\\text{C}_2\\text{O}_4^{2-} + 14\\text{H}^+ \\rightarrow 2\\text{Cr}^{3+} + 6\\text{CO}_2 + 7\\text{H}_2\\text{O}$. Charge check: LHS = $-2 - 6 + 14 = +6$; RHS = $2(+3) = +6$.',
        ],
        finalAnswer:
          '$\\text{Cr}_2\\text{O}_7^{2-} + 3\\text{C}_2\\text{O}_4^{2-} + 14\\text{H}^+ \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{CO}_2 + 7\\text{H}_2\\text{O}$.',
      },
      {
        id: 'c11-7-cbq3',
        code: 'BASIC DISPROPORTIONATION BALANCE · XI-07 · 3 MARKS',
        scenario:
          'When chlorine gas is bubbled through hot concentrated sodium hydroxide solution, it disproportionates into chloride and chlorate ions.',
        question:
          'Balance $\\text{Cl}_2(g) \\rightarrow \\text{Cl}^-(aq) + \\text{ClO}_3^-(aq)$ in basic medium step by step.',
        stepByStepAnalysis: [
          'Reduction half ($0 \\to -1$) [1 Mark]: $\\text{Cl}_2 + 2e^- \\rightarrow 2\\text{Cl}^-$.',
          'Oxidation half ($0 \\to +5$ in basic medium) [1 Mark]: $\\text{Cl}_2 + 12\\text{OH}^- \\rightarrow 2\\text{ClO}_3^- + 6\\text{H}_2\\text{O} + 10e^-$.',
          'Multiply reduction half by $5$ ($10e^-$ cancel), add, and divide by $2$ [1 Mark]: $3\\text{Cl}_2 + 6\\text{OH}^- \\rightarrow 5\\text{Cl}^- + \\text{ClO}_3^- + 3\\text{H}_2\\text{O}$. Charge check: LHS = $-6$; RHS = $-5 - 1 = -6$.',
        ],
        finalAnswer:
          '$3\\text{Cl}_2(g) + 6\\text{OH}^-(aq) \\longrightarrow 5\\text{Cl}^-(aq) + \\text{ClO}_3^-(aq) + 3\\text{H}_2\\text{O}(l)$.',
      },
      {
        id: 'c11-7-cbq4',
        code: 'CASE-BASED QUESTION · XI-07 · ELECTROCHEMICAL SERIES',
        scenario:
          'Given standard electrode potentials at $298\\text{ K}$: $E^\\circ(\\text{Ag}^+/\\text{Ag}) = +0.80\\text{ V}$, $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$, $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V}$, and $E^\\circ(\\text{Mg}^{2+}/\\text{Mg}) = -2.36\\text{ V}$.',
        question:
          '(i) Arrange the metals $\\text{Ag}, \\text{Cu}, \\text{Zn}, \\text{Mg}$ in increasing order of reducing power. (ii) Can a $1\\text{ M}$ $\\text{CuSO}_4$ solution be stored safely in a zinc vessel? Justify with $E^\\circ_{\\text{cell}}$. (iii) Which of these metals will NOT liberate $\\text{H}_2$ gas from dilute $\\text{HCl}$?',
        stepByStepAnalysis: [
          '(i) [1 Mark] More negative $E^\\circ$ means greater electron-donating (reducing) power. Increasing reducing power order: $\\text{Ag} < \\text{Cu} < \\text{Zn} < \\text{Mg}$.',
          '(ii) [2 Marks] NO. If $\\text{CuSO}_4$ is stored in a $\\text{Zn}$ vessel, $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$ has $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}} - E^\\circ_{\\text{Zn}} = +0.34 - (-0.76) = +1.10\\text{ V} > 0$. The reaction is spontaneous, so the zinc vessel develops holes.',
          '(iii) [1 Mark] $\\text{Cu}$ ($+0.34\\text{ V}$) and $\\text{Ag}$ ($+0.80\\text{ V}$) have positive $E^\\circ$ values higher than SHE ($0.00\\text{ V}$), so they cannot reduce $\\text{H}^+$ to $\\text{H}_2$ gas.',
        ],
        finalAnswer:
          '(i) $\\text{Ag} < \\text{Cu} < \\text{Zn} < \\text{Mg}$; (ii) No ($E^\\circ_{\\text{cell}} = +1.10\\text{ V}$, spontaneous corrosion); (iii) $\\text{Cu}$ and $\\text{Ag}$.',
      },
    ],
  },
  {
    id: 'c11-ch8',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 8,
    title: 'Organic Chemistry: Some Basic Principles and Techniques',
    subtitle:
      'Hybridisation, IUPAC functional group priority, structural & stereoisomerism, bond fission, electronic effects (I, R, E, hyperconjugation), purification, and Lassaigne’s analysis',
    accessionCode: 'ACC. XI.08 · MECHANISTIC GRAMMAR',
    linkedSpecimenId: 'cft-sn-explorer',
    diagramType: 'hyperconjugation-inductive',
    headerMeta: [
      'CBSE Class XI Organic Foundation',
      '5 Core Modules',
      '2 Visual Plates',
      'IUPAC Sandbox & Electronic Effects',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'hybridisation',
      'IUPAC',
      'principal functional group',
      'structural isomerism',
      'metamerism',
      'stereoisomerism',
      'homolytic fission',
      'heterolytic fission',
      'electrophile',
      'nucleophile',
      'carbocation',
      'carbanion',
      'free radical',
      'inductive effect',
      'resonance',
      'electromeric effect',
      'hyperconjugation',
      'steam distillation',
      'distillation under reduced pressure',
      'chromatography',
      'Lassaigne’s extract',
      'Prussian blue',
      'Kjeldahl',
      'Carius',
    ],
    examinerChecklist: [
      'Memorise the top of the IUPAC priority ladder: −COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH > −NH₂ > C=C > C≡C.',
      'Explain why carbanion stability (CH₃⁻ > 1° > 2° > 3°) is the exact reverse of carbocation and radical stability (3° > 2° > 1° > CH₃).',
      'Always distinguish permanent effects (Inductive, Resonance, Hyperconjugation) from the temporary Electromeric effect (only in presence of an attacking reagent).',
      'In Lassaigne’s halogen test, always state WHY the extract is boiled with conc. HNO₃ first: to decompose NaCN (as HCN) and Na₂S (as H₂S) so they do not form interfering AgCN/Ag₂S precipitates.',
      'Remember the Kjeldahl Exam Trap: Kjeldahl’s method FAILS for nitro compounds, azo compounds, and ring nitrogen (e.g., pyridine) because their N cannot convert to (NH₄)₂SO₄.',
    ],
    curatorialLead:
      'General Organic Chemistry is the architectural grammar behind every Class XI and XII synthesis. From sp³/sp²/sp geometry and polyfunctional IUPAC naming to inductive polarisation, resonance delocalisation, σ–p hyperconjugation, and Lassaigne’s sodium fusion tests, these five modules unify structure with reactivity.',
    sections: [
      // MODULE 01
      {
        heading: '01. Hybridisation (sp³, sp², sp) & IUPAC Nomenclature Priority Table',
        prose: [
          'The hybridisation of any carbon atom in an organic molecule is read instantly from its $\\pi$-bonds: a carbon with **0 $\\pi$-bonds** (4 $\\sigma$-bonds) is **$sp^3$** (tetrahedral, $109.5^\\circ$, $25\\%$ $s$-character); **1 $\\pi$-bond** (3 $\\sigma$-bonds) is **$sp^2$** (trigonal planar, $120^\\circ$, $33.3\\%$ $s$-character); and **2 $\\pi$-bonds** (2 $\\sigma$-bonds) is **$sp$** (linear, $180^\\circ$, $50\\%$ $s$-character). Higher $s$-character holds electrons closer to the nucleus, so electronegativity follows $sp > sp^2 > sp^3$.',
          'For **polyfunctional compounds**, select the highest-ranking group from the NCERT **IUPAC Priority Table** as the **Principal Functional Group** (written as the secondary suffix and given the lowest possible locant). All lower-ranking functional groups are treated as substituents and named alphabetically using their prefixes.',
        ],
        tables: [
          {
            title: 'NCERT IUPAC Functional Group Priority Ladder (Decreasing Priority Top → Bottom)',
            columns: ['Priority', 'Class & Formula', 'Prefix (Subordinate)', 'Suffix (Principal)', 'NCERT Example'],
            rows: [
              ['1 (Highest)', 'Carboxylic acid ($\\text{–COOH}$)', 'carboxy-', '-oic acid', '4-Oxopentanoic acid'],
              ['2', 'Sulphonic acid ($\\text{–SO}_3\\text{H}$)', 'sulpho-', '-sulphonic acid', 'Benzenesulphonic acid'],
              ['3', 'Ester ($\\text{–COOR}$)', 'alkoxycarbonyl-', 'alkyl ... -oate', 'Methyl propanoate'],
              ['4', 'Acid halide ($\\text{–COCl}$)', 'haloformyl-', '-oyl chloride', 'Ethanoyl chloride'],
              ['5', 'Amide ($\\text{–CONH}_2$)', 'carbamoyl-', '-amide', 'Propanamide'],
              ['6', 'Nitrile ($\\text{–C}\\equiv\\text{N}$)', 'cyano-', '-nitrile', 'Prop-2-enenitrile'],
              ['7', 'Aldehyde ($\\text{–CHO}$)', 'formyl- / oxo-', '-al', '3-Chloropropanal'],
              ['8', 'Ketone ($>\\text{C=O}$)', 'oxo- (or keto-)', '-one', '4-Hydroxypentan-2-one'],
              ['9', 'Alcohol ($\\text{–OH}$)', 'hydroxy-', '-ol', 'Pent-4-en-2-ol'],
              ['10', 'Amine ($\\text{–NH}_2$)', 'amino-', '-amine', 'Propan-1-amine'],
              ['11 / 12', 'Alkene ($\\text{C=C}$) & Alkyne ($\\text{C}\\equiv\\text{C}$)', '—', '-ene / -yne', 'Hex-2-en-4-yne ($\\text{C=C}$ beats $\\text{C}\\equiv\\text{C}$ on tie)'],
            ],
          },
        ],
        equations: [
          {
            label: 'Carbon s-Character & Electronegativity Order',
            latex: 'sp\\;(50\\%\\,s) > sp^2\\;(33.3\\%\\,s) > sp^3\\;(25\\%\\,s)',
          },
          {
            label: 'IUPAC Name Skeleton Formula',
            latex: '\\text{Secondary Prefix (Substituents)} + \\text{Word Root (Chain)} + \\text{Primary Suffix (ane/ene/yne)} + \\text{Secondary Suffix (Principal Group)}',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Structural & Stereoisomerism',
        prose: [
          'Compounds having the same molecular formula but different physical or chemical properties are called **isomers**. **Structural isomers** differ in the connectivity (sequence of bonding) of atoms, whereas **stereoisomers** share identical connectivity but differ in the three-dimensional spatial arrangement of atoms or groups (Curatorial Plate I).',
          'CBSE Class XI focuses closely on four structural classes—**Chain**, **Position**, **Functional Group**, and **Metamerism**—alongside the conceptual distinction between **Geometrical (cis/trans)** and **Optical** stereoisomerism. Use the interactive **Isomerism & IUPAC Priority Sandbox** embedded below to inspect pairs and test polyfunctional naming rules live.',
        ],
        tables: [
          {
            title: 'Structural Isomerism Master Matrix (NCERT Benchmarks)',
            columns: ['Type', 'What Differs?', 'Molecular Formula', 'Classic NCERT Isomer Pair'],
            rows: [
              ['Chain Isomerism', 'Carbon skeleton length / branching', '$\\text{C}_5\\text{H}_{12}$', 'Pentane, 2-Methylbutane (isopentane), 2,2-Dimethylpropane (neopentane)'],
              ['Position Isomerism', 'Locant of functional group or multiple bond', '$\\text{C}_3\\text{H}_8\\text{O}$', 'Propan-1-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$) vs. Propan-2-ol ($\\text{CH}_3\\text{CH(OH)CH}_3$)'],
              ['Functional Isomerism', 'Nature of the functional group itself', '$\\text{C}_3\\text{H}_6\\text{O}$', 'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) vs. Propanone ($\\text{CH}_3\\text{COCH}_3$)'],
              ['Metamerism', 'Alkyl chain sizes flanking a divalent group ($\\text{–O–, –CO–, –NH–}$)', '$\\text{C}_4\\text{H}_{10}\\text{O}$', 'Ethoxyethane ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$) vs. 1-Methoxypropane ($\\text{CH}_3\\text{OC}_3\\text{H}_7$)'],
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Geometrical Isomerism',
            definition:
              'Stereoisomerism caused by restricted rotation around a $\\text{C=C}$ double bond when each double-bonded carbon bears two different groups (e.g., *cis*- and *trans*-but-2-ene).',
          },
          {
            term: 'Optical Isomerism',
            definition:
              'Stereoisomerism in chiral molecules that form non-superimposable mirror images (enantiomers) rotating plane-polarised light in opposite directions.',
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Bond Fission, Electrophiles, Nucleophiles & Reaction Intermediates',
        prose: [
          'A covalent bond can cleave in two fundamentally different ways: **Homolytic fission** (symmetrical cleavage, 1 electron to each atom, promoted by UV light, heat, or peroxides) generates neutral, odd-electron **free radicals**, whereas **Heterolytic fission** (unsymmetrical cleavage, both electrons go to the more electronegative atom) generates **carbocations** (positively charged, sextet of $6\\,e^-$, $sp^2$ planar) or **carbanions** (negatively charged, octet of $8\\,e^-$, $sp^3$ pyramidal).',
          'Attacking reagents are classified by their electron appetite: **Electrophiles** ("electron-loving" Lewis acids: electron-deficient cations like $\\text{NO}_2^+, \\text{CH}_3^+, \\text{Cl}^+$ or incomplete-octet neutrals like $\\text{BF}_3, \\text{AlCl}_3, \\text{SO}_3$) accept an electron pair, whereas **Nucleophiles** ("nucleus-loving" Lewis bases: anions like $\\text{OH}^-, \\text{CN}^-, \\text{HS}^-, \\text{C}_2\\text{H}_5\\text{O}^-$ or lone-pair neutrals like $\\text{NH}_3, \\text{H}_2\\text{O}, (\\text{CH}_3)_3\\text{N}$) donate an electron pair.',
        ],
        tables: [
          {
            title: 'Reactive Intermediates & Attacking Reagents Quick-Comparison',
            columns: ['Intermediate / Reagent', 'Valence e⁻ & Geometry', 'Fission Origin', 'Stability Order / Examples'],
            rows: [
              ['Carbocation ($\\text{R}_3\\text{C}^+$)', '$6\\,e^-$ (sextet), $sp^2$ trigonal planar', 'Heterolytic', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$ (stabilised by $+I$ & hyperconjugation)'],
              ['Alkyl Free Radical ($\\text{R}_3\\text{C}^\\bullet$)', '$7\\,e^-$ (odd $e^-$), $sp^2$ planar', 'Homolytic', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^\\bullet$ (stabilised by hyperconjugation)'],
              ['Carbanion ($\\text{R}_3\\text{C}^-$)', '$8\\,e^-$ (octet + lone pair), $sp^3$ pyramidal', 'Heterolytic', '$\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$ (**REVERSED** — $+I$ intensifies negative charge)'],
              ['Electrophile ($E^+$)', 'Electron-deficient (Lewis acid)', 'Attacks high $e^-$ density', '$\\text{NO}_2^+, \\text{Cl}^+, \\text{CH}_3\\text{C}^+\\text{=O}, \\text{BF}_3, \\text{AlCl}_3$'],
              ['Nucleophile ($\\text{Nu}^-$)', 'Electron-rich (Lewis base)', 'Attacks $\\delta^+$ carbon', '$\\text{OH}^-, \\text{CN}^-, \\text{HS}^-, \\text{C}_2\\text{H}_5\\text{O}^-, \\text{NH}_3, (\\text{CH}_3)_3\\text{N}$'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GIVE REASON · HIGH-YIELD',
            question: 'Why is the stability order of alkyl carbanions (CH₃⁻ > 1° > 2° > 3°) opposite to that of carbocations (3° > 2° > 1° > CH₃⁺)?',
            points: [
              'In a **carbocation**, the central carbon is electron-deficient ($6\\,e^-$). Alkyl groups exert electron-donating $+I$ effect and $\\sigma$–$p$ hyperconjugation, dispersing the positive charge and stabilising $3^\\circ$ most strongly.',
              'In a **carbanion**, the central carbon already carries an excess negative charge ($8\\,e^-$). Electron-donating $+I$ alkyl groups push additional electron density onto the negative carbon, intensifying charge concentration and destabilising $3^\\circ$ most severely.',
            ],
          },
        ],
        equations: [
          {
            label: 'Homolytic vs. Heterolytic Cleavage',
            latex: '\\text{A–B} \\xrightarrow{\\text{Homolysis}} \\text{A}^\\bullet + \\text{B}^\\bullet, \\qquad \\text{A–B} \\xrightarrow{\\text{Heterolysis}} \\text{A}^+ + \\text{B}^-',
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Electronic Displacement Effects (I, R, E & Hyperconjugation)',
        prose: [
          'Reactivity, acidity, basicity, and regioselectivity in organic chemistry are governed by four electronic displacement effects (Curatorial Plate II): three **permanent effects** operating in the ground state (**Inductive $I$**, **Resonance/Mesomeric $R$ or $M$**, and **Hyperconjugation**) and one **temporary effect** (**Electromeric $E$**) that appears solely on demand when an attacking reagent approaches a multiple bond.',
          'When resonance and inductive effects oppose each other, resonance generally dominates (except for halogens on benzene, where $-I$ slightly outweighs $+R$ for reactivity while $+R$ still controls *ortho/para* orientation). In **hyperconjugation** ("no-bond resonance"), $\\alpha$-C–H $\\sigma$-electrons delocalise into an adjacent empty $p$-orbital (carbocations) or antibonding $\\pi^*$-orbital (alkenes): the greater the number of $\\alpha$-hydrogens, the greater the stability.',
        ],
        tables: [
          {
            title: 'The Four Electronic Displacement Effects — Master Comparison Table',
            columns: ['Effect', 'Permanent / Temporary', 'Electrons Involved', 'Types & Key Groups', 'Defining Feature'],
            rows: [
              ['Inductive ($I$)', 'Permanent', '$\\sigma$-electrons (partial shift)', '$-I$: $\\text{–NO}_2 > \\text{–CN} > \\text{–COOH} > \\text{–F} > \\text{–Cl}$; $+I$: $3^\\circ > 2^\\circ > 1^\\circ > \\text{–CH}_3$', 'Distance-dependent; virtually vanishes after $\\text{C}_3$'],
              ['Resonance ($R/M$)', 'Permanent', '$\\pi$ / lone-pair electrons (complete delocalisation)', '$+R$: $\\text{–NH}_2, \\text{–OH}, \\text{–OR}, \\text{–X}$ (*o/p*-enriching); $-R$: $\\text{–NO}_2, \\text{–CHO}, \\text{–CN}, \\text{–COOH}$ (*meta*-directing)', 'Transmits over the entire conjugated $\\pi$-system without fading'],
              ['Electromeric ($E$)', 'Temporary (needs reagent)', '$\\pi$-electrons of $\\text{C=C}$ or $\\text{C=O}$', '$+E$: $\\pi$-pair shifts toward atom bonded to attacking reagent ($\\text{H}^+$ on alkene); $-E$: shifts away ($\\text{CN}^-$ on $\\text{C=O}$)', 'Disappears instantly when the attacking reagent is removed'],
              ['Hyperconjugation', 'Permanent', '$\\alpha$-C–H $\\sigma$-electrons into vacant $p$ or $\\pi^*$ orbital', 'No-bond resonance; proportional to count of $\\alpha$-H atoms', 'Explains stability of carbocations ($9 > 6 > 3 > 0\\,\\alpha\\text{-H}$) & substituted alkenes'],
            ],
          },
        ],
        equations: [
          {
            label: 'Hyperconjugation Stability Order of Substituted Alkenes (by α-H Count)',
            latex: '(\\text{CH}_3)_2\\text{C=C}(\\text{CH}_3)_2\\;(12\\,\\alpha\\text{-H}) > (\\text{CH}_3)_2\\text{C=CHCH}_3\\;(9\\,\\alpha\\text{-H}) > \\text{CH}_3\\text{CH=CHCH}_3\\;(6\\,\\alpha\\text{-H}) > \\text{CH}_3\\text{CH=CH}_2\\;(3\\,\\alpha\\text{-H}) > \\text{CH}_2\\text{=CH}_2\\;(0\\,\\alpha\\text{-H})',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Purification Methods & Lassaigne’s Qualitative / Quantitative Analysis',
        prose: [
          'Before structure elucidation, an organic sample must be purified using a technique matched to its physical constants—boiling point difference, thermal stability, steam volatility, or differential adsorption on a stationary phase (chromatography, quantified by Retardation Factor $R_f$).',
          'Because organic $\\text{C–N}$, $\\text{C–S}$, and $\\text{C–X}$ bonds are covalent and unreactive toward aqueous ionic reagents, **Lassaigne’s Test** fuses the compound with metallic sodium to convert elements into water-soluble ionic salts ($\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$). Quantitative elemental percentages are then determined by **Liebig’s method** (C & H), **Dumas vs. Kjeldahl’s method** (N), and **Carius method** (halogens & sulphur).',
        ],
        tables: [
          {
            title: 'NCERT Organic Purification Methods Cheat Table',
            columns: ['Purification Method', 'Core Principle', 'Textbook NCERT Application'],
            rows: [
              ['Sublimation', 'Solid converts directly to vapour on heating', 'Camphor, naphthalene, benzoic acid from non-volatile impurities'],
              ['Crystallisation', 'Difference in solubility in a chosen solvent at hot vs. cold $T$', 'Purifying impure benzoic acid or sugar crystals'],
              ['Simple Distillation', 'Volatile liquids with wide b.p. gap ($> 25\\text{–}30\\text{ K}$)', 'Chloroform ($334\\text{ K}$) + Aniline ($457\\text{ K}$)'],
              ['Fractional Distillation', 'Miscible liquids with close boiling points', 'Crude petroleum fractions; benzene + toluene'],
              ['Distillation under Reduced Pressure', 'Lowering external pressure lowers b.p. below decomposition $T$', '**Glycerol** separated from spent-lye in soap industry'],
              ['Steam Distillation', 'Steam-volatile & water-immiscible liquids boil below $373\\text{ K}$ ($p_1 + p_2 = p_{\\text{atm}}$)', '**Aniline–water** mixture; ***o*-nitrophenol** (steam-volatile, intramolecular H-bond) from ***p*-nitrophenol**'],
              ['Differential Extraction', 'Greater solubility in an immiscible organic solvent', 'Extracting benzoic acid from water using diethyl ether'],
              ['Chromatography ($R_f$)', 'Differential adsorption / partition between stationary & mobile phases', 'Separating plant pigments (chlorophyll/xanthophyll); $R_f = \\frac{\\text{Distance by solute}}{\\text{Distance by solvent front}}$'],
            ],
          },
          {
            title: 'Lassaigne’s Sodium Fusion Extract — Qualitative Detection Vault',
            columns: ['Element', 'Sodium Fusion Salt', 'Confirmatory Test & Colour', 'Key Formula'],
            rows: [
              ['Nitrogen (N)', '$\\text{NaCN}$', 'Boil with $\\text{FeSO}_4$, acidify with conc. $\\text{H}_2\\text{SO}_4$ → **Prussian Blue**', '$\\text{Fe}_4[\\text{Fe(CN)}_6]_3$'],
              ['Sulphur (S)', '$\\text{Na}_2\\text{S}$', '(a) Sodium nitroprusside → **Violet**; (b) Acetic acid + lead acetate → **Black ppt**', '$[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$ / $\\text{PbS}$'],
              ['Both N & S Together', '$\\text{NaSCN}$ (limited Na)', 'Neutral $\\text{FeCl}_3$ → **Blood-Red** colouration (excess Na splits it to $\\text{NaCN} + \\text{Na}_2\\text{S}$)', '$[\\text{Fe(SCN)}]^{2+}$'],
              ['Halogens (Cl, Br, I)', '$\\text{NaX}$', 'Boil with conc. $\\text{HNO}_3$, add $\\text{AgNO}_3$: $\\text{AgCl}$ (white, soluble in $\\text{NH}_4\\text{OH}$); $\\text{AgBr}$ (pale yellow, sparingly soluble); $\\text{AgI}$ (yellow, insoluble)', '$\\text{Ag}^+ + \\text{X}^- \\rightarrow \\text{AgX}\\downarrow$'],
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'QUANTITATIVE ELEMENTAL ESTIMATION FORMULAS (NCERT)',
            items: [
              {
                label: 'Liebig’s Method — % Carbon & % Hydrogen',
                latex: '\\%\\text{C} = \\frac{12}{44} \\times \\frac{m_{\\text{CO}_2}}{m} \\times 100, \\qquad \\%\\text{H} = \\frac{2}{18} \\times \\frac{m_{\\text{H}_2\\text{O}}}{m} \\times 100',
                note: 'm = mass of organic compound taken (g).',
              },
              {
                label: 'Dumas Method — % Nitrogen (Volume of N₂ at STP)',
                latex: '\\%\\text{N} = \\frac{28}{22400} \\times \\frac{V_{\\text{N}_2\\text{ at STP (mL)}}}{m} \\times 100',
                note: 'Works for ALL nitrogenous organic compounds.',
              },
              {
                label: 'Kjeldahl’s Method — % Nitrogen (Volumetric Acid Titration)',
                latex: '\\%\\text{N} = \\frac{1.4 \\times M \\times 2\\left(V - \\frac{V_1}{2}\\right)}{m}',
                note: 'M = molarity of H₂SO₄, V = mL H₂SO₄ taken, V₁ = mL NaOH of molarity M for back-titration.',
              },
              {
                label: 'Carius Method — % Halogen (X) & % Sulphur (S)',
                latex: '\\%\\text{X} = \\frac{\\text{Atomic mass of X}}{\\text{Molar mass of AgX}} \\times \\frac{m_{\\text{AgX}}}{m} \\times 100, \\qquad \\%\\text{S} = \\frac{32}{233} \\times \\frac{m_{\\text{BaSO}_4}}{m} \\times 100',
                note: 'AgCl = 143.5, AgBr = 188, AgI = 235, BaSO₄ = 233 g mol⁻¹.',
              },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Kjeldahl’s Method Failure Trap — Guaranteed Assertion–Reason!',
            warning:
              'Kjeldahl’s method is **NOT applicable** to compounds containing nitrogen in a **nitro group ($\\text{–NO}_2$, e.g., nitrobenzene)**, an **azo group ($\\text{–N=N–}$, e.g., azobenzene)**, or **inside an aromatic ring (e.g., pyridine)** because the nitrogen in these structures does NOT convert quantitatively into ammonium sulphate, $(\\text{NH}_4)_2\\text{SO}_4$, upon heating with conc. $\\text{H}_2\\text{SO}_4$. Use **Dumas method** instead!',
          },
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class XI · Chapter 8 (GOC) Rapid Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Hybridisation Shortcut: 0 π-bonds = sp³ (109.5°); 1 π-bond = sp² (120°); 2 π-bonds = sp (180°). Electronegativity: sp > sp² > sp³.',
        'IUPAC Top Priority: −COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH > −NH₂ > C=C > C≡C.',
        'Intermediate Stability: Carbocations & Radicals = 3° > 2° > 1° > CH₃ (more α-H); Carbanions = CH₃⁻ > 1° > 2° > 3° (reversed!).',
        'Permanent Effects: I (σ-chain, fades after C₃), R/M (π-conjugation), Hyperconjugation (α-C–H σ–p overlap). Temporary Effect: Electromeric (E).',
        'Lassaigne’s Colours: N = Prussian blue Fe₄[Fe(CN)₆]₃; S = Violet [Fe(CN)₅NOS]⁴⁻ / Black PbS; N+S = Blood-red [Fe(SCN)]²⁺.',
      ],
      definitions: [
        {
          term: 'Hyperconjugation',
          text: 'Permanent delocalisation of $\\sigma$-electrons of an $\\alpha$-C–H bond of an alkyl group directly attached to an unsaturated system or an atom with a vacant $p$-orbital ("no-bond resonance").',
        },
        {
          term: 'Metamerism',
          text: 'Structural isomerism arising from unequal sizes of alkyl chains on either side of a divalent functional group (e.g., $\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$ and $\\text{CH}_3\\text{OC}_3\\text{H}_7$).',
        },
        {
          term: 'Retardation Factor (Rf)',
          text: 'Ratio of distance travelled by a component from the baseline to the distance travelled by the solvent front in paper or thin-layer chromatography.',
          latex: 'R_f = \\frac{\\text{Distance moved by substance from base line}}{\\text{Distance moved by solvent from base line}}',
        },
      ],
      formulas: [
        {
          label: 'Lassaigne’s Prussian Blue (Nitrogen)',
          latex: '6\\text{CN}^- + \\text{Fe}^{2+} \\longrightarrow [\\text{Fe(CN)}_6]^{4-} \\xrightarrow{\\text{Fe}^{3+}} \\text{Fe}_4[\\text{Fe(CN)}_6]_3\\;(\\text{Prussian Blue})',
          note: 'Confirms N in organic sample.',
        },
        {
          label: 'Carius Chlorine Percentage',
          latex: '\\%\\text{Cl} = \\frac{35.5}{143.5} \\times \\frac{m_{\\text{AgCl}}}{m_{\\text{compound}}} \\times 100',
          note: 'Use 80/188 for Br and 127/235 for I.',
        },
        {
          label: 'Carius Sulphur Percentage',
          latex: '\\%\\text{S} = \\frac{32}{233} \\times \\frac{m_{\\text{BaSO}_4}}{m_{\\text{compound}}} \\times 100',
          note: 'Sulphur oxidised by fuming HNO₃ and precipitated as BaSO₄.',
        },
      ],
      comparisonTable: {
        title: 'Steam Distillation vs. Distillation Under Reduced Pressure',
        columns: ['Feature', 'Steam Distillation', 'Distillation Under Reduced Pressure'],
        rows: [
          ['Ideal For', 'Steam-volatile & water-immiscible liquids', 'High-boiling liquids that decompose near their normal b.p.'],
          ['Key Mechanism', 'Boils when $p_{\\text{organic}} + p_{\\text{steam}} = p_{\\text{atm}}$ ($< 373\\text{ K}$)', 'Vacuum pump lowers external pressure so b.p. drops sharply'],
          ['NCERT Example', 'Aniline–water; *o*-nitrophenol vs. *p*-nitrophenol', 'Glycerol recovered from spent-lye in soap industry'],
        ],
      },
      examPointers: [
        {
          title: 'Boil with conc. HNO₃ Before AgNO₃',
          detail: 'Decomposes $\\text{NaCN} \\to \\text{HCN}\\uparrow$ and $\\text{Na}_2\\text{S} \\to \\text{H}_2\\text{S}\\uparrow$; otherwise white $\\text{AgCN}$ or black $\\text{Ag}_2\\text{S}$ falsifies the halogen precipitate.',
        },
        {
          title: 'Kjeldahl vs. Dumas Selection',
          detail: 'Pyridine, nitrobenzene, and azobenzene fail Kjeldahl’s test; use Dumas method for them.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-8-q1',
        questionNumber: 'NCERT EXERCISE 8.1 & 8.2',
        badgeTag: '★ High-Yield Exam',
        question:
          'What are the hybridisation states of each carbon atom and the total number of $\\sigma$ and $\\pi$ bonds in: (a) $\\text{CH}_2\\text{=C=O}$, (b) $\\text{CH}_3\\text{CH=CH}_2$, (c) $(\\text{CH}_3)_2\\text{CO}$, (d) $\\text{CH}_2\\text{=CHCN}$, (e) $\\text{C}_6\\text{H}_6$?',
        solutionSteps: [
          '(a) $\\overset{1}{\\text{C}}\\text{H}_2\\text{=}\\overset{2}{\\text{C}}\\text{=O}$ (Ketene): $\\text{C}_1$ ($1\\,\\pi$) is **$sp^2$**; $\\text{C}_2$ ($2\\,\\pi$) is **$sp$**. Bonds: **$4\\,\\sigma, 2\\,\\pi$**.',
          '(b) $\\overset{3}{\\text{C}}\\text{H}_3\\text{–}\\overset{2}{\\text{C}}\\text{H=}\\overset{1}{\\text{C}}\\text{H}_2$ (Propene): $\\text{C}_3$ is **$sp^3$**; $\\text{C}_2$ and $\\text{C}_1$ are **$sp^2$**. Bonds: **$8\\,\\sigma, 1\\,\\pi$**.',
          '(c) $(\\text{CH}_3)_2\\text{C=O}$ (Propanone): Both methyl carbons are **$sp^3$**; carbonyl carbon is **$sp^2$**. Bonds: **$9\\,\\sigma, 1\\,\\pi$**.',
          '(d) $\\overset{3}{\\text{C}}\\text{H}_2\\text{=}\\overset{2}{\\text{C}}\\text{H–}\\overset{1}{\\text{C}}\\equiv\\text{N}$ (Prop-2-enenitrile): $\\text{C}_3, \\text{C}_2$ are **$sp^2$**; $\\text{C}_1$ ($2\\,\\pi$) is **$sp$**. Bonds: **$6\\,\\sigma, 3\\,\\pi$**.',
          '(e) $\\text{C}_6\\text{H}_6$ (Benzene): All 6 ring carbons have $1\\,\\pi$ bond each → all **$sp^2$**. Bonds: **$12\\,\\sigma$** ($6\\text{ C–C} + 6\\text{ C–H}$) and **$3\\,\\pi$**.',
        ],
        equation: '\\text{C}_6\\text{H}_6: 6\\times sp^2\\ (12\\,\\sigma,\\; 3\\,\\pi), \\qquad \\text{CH}_2\\text{=CHCN}: sp^2, sp^2, sp\\ (6\\,\\sigma,\\; 3\\,\\pi)',
      },
      {
        id: 'c11-8-q2',
        questionNumber: 'NCERT EXERCISE 8.4 & 8.5',
        badgeTag: '★ Guaranteed 3-Mark',
        question:
          'Write the IUPAC names of these six classic NCERT compounds: (i) $\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{COOH}$, (ii) $\\text{CH}_3\\text{CH}_2\\text{CH(C}_2\\text{H}_5\\text{)CH(CH}_3\\text{)CH}_2\\text{CH}_2\\text{CH}_3$, (iii) *o*-$\\text{HO–C}_6\\text{H}_4\\text{–COOH}$, (iv) $\\text{CH}_2\\text{=CHCH}_2\\text{CH(OH)CH}_3$, (v) $\\text{ClCH}_2\\text{CH}_2\\text{CHO}$, (vi) $\\text{CH}_3\\text{CH=CHCH}_2\\text{COOH}$.',
        solutionSteps: [
          '(i) $\\text{–COOH}$ beats $>\\text{C=O}$ (prefix *oxo-*). Numbering from $\\text{COOH}$ gives **4-Oxopentanoic acid**.',
          '(ii) Longest chain = 7 carbons (heptane); ethyl at C-3 beats methyl at C-4 alphabetically → **3-Ethyl-4-methylheptane**.',
          '(iii) $\\text{–COOH}$ is principal group (C-1), $\\text{–OH}$ is prefix *hydroxy-* at C-2 → **2-Hydroxybenzoic acid** (salicylic acid).',
          '(iv) $\\text{–OH}$ has higher priority than $\\text{C=C}$, so number from the right end to give $\\text{–OH}$ locant 2 → **Pent-4-en-2-ol**.',
          '(v) $\\text{–CHO}$ is C-1, chloro at C-3 → **3-Chloropropanal**.',
          '(vi) $\\text{–COOH}$ is C-1, double bond starts at C-3 → **Pent-3-enoic acid**.',
        ],
        equation: '(i)\\;\\text{4-Oxopentanoic acid}, \\quad (iii)\\;\\text{2-Hydroxybenzoic acid}, \\quad (iv)\\;\\text{Pent-4-en-2-ol}',
      },
      {
        id: 'c11-8-q3',
        questionNumber: 'NCERT EXERCISE 8.12 & 8.13',
        badgeTag: '★ High-Yield Exam',
        question:
          '(a) Identify the electrophiles and nucleophiles among: $\\text{HS}^-, \\text{BF}_3, \\text{C}_2\\text{H}_5\\text{O}^-, (\\text{CH}_3)_3\\text{N}, \\text{Cl}^+, \\text{CH}_3\\text{C}^+\\text{=O}, \\text{NO}_2^+$. (b) Explain why $(\\text{CH}_3)_3\\text{C}^+$ is more stable than $\\text{CH}_3\\text{CH}_2^+$, and why $\\text{O}_2\\text{NCH}_2\\text{CH}_2\\text{O}^-$ is more stable than $\\text{CH}_3\\text{CH}_2\\text{O}^-$.',
        solutionSteps: [
          '(a) **Nucleophiles** (electron-rich anions / lone-pair donors): $\\text{HS}^-, \\text{C}_2\\text{H}_5\\text{O}^-, (\\text{CH}_3)_3\\text{N}$.',
          '**Electrophiles** (electron-deficient cations / incomplete octet Lewis acids): $\\text{BF}_3$ (sextet on B), $\\text{Cl}^+, \\text{CH}_3\\text{C}^+\\text{=O}, \\text{NO}_2^+$.',
          '(b) $(\\text{CH}_3)_3\\text{C}^+$ ($3^\\circ$) has **9 $\\alpha$-H atoms** (9 hyperconjugative structures) and three $+I$ methyl groups dispersing its positive charge, whereas $\\text{CH}_3\\text{CH}_2^+$ ($1^\\circ$) has only **3 $\\alpha$-H atoms** and one $+I$ group.',
          'In $\\text{O}_2\\text{NCH}_2\\text{CH}_2\\text{O}^-$, the strong electron-withdrawing **$-I$ nitro group** pulls negative charge away from oxygen and stabilises the anion, whereas the $+I$ methyl group in $\\text{CH}_3\\text{CH}_2\\text{O}^-$ intensifies the negative charge and destabilises it.',
        ],
        equation: '(\\text{CH}_3)_3\\text{C}^+\\;(9\\,\\alpha\\text{-H}) > \\text{CH}_3\\text{CH}_2^+\\;(3\\,\\alpha\\text{-H}), \\qquad \\text{O}_2\\text{NCH}_2\\text{CH}_2\\text{O}^- > \\text{CH}_3\\text{CH}_2\\text{O}^-',
      },
      {
        id: 'c11-8-q4',
        questionNumber: 'NCERT EXERCISE 8.18',
        badgeTag: '★ Purification Techniques',
        question:
          'Explain the working principle and one NCERT application of: (i) Distillation under reduced pressure, (ii) Steam distillation, and (iii) Chromatography (with $R_f$ value).',
        solutionSteps: [
          '(i) **Distillation under reduced pressure**: A liquid boils when its vapour pressure equals external pressure. Reducing pressure with a vacuum pump makes high-boiling liquids boil well below their thermal decomposition temperature. *Application*: Separating **glycerol** from spent-lye in the soap industry.',
          '(ii) **Steam distillation**: Used for steam-volatile, water-immiscible liquids. The mixture boils below $373\\text{ K}$ when $p_{\\text{organic}} + p_{\\text{steam}} = p_{\\text{atm}}$. *Application*: Separating **aniline–water** mixture or ***o*-nitrophenol** from ***p*-nitrophenol**.',
          '(iii) **Chromatography**: Components of a mixture partition or adsorb differently between a stationary phase and a moving mobile phase, causing them to travel at distinct rates. Each component is identified by its Retardation Factor $R_f = \\frac{\\text{Distance travelled by solute}}{\\text{Distance travelled by solvent front}} < 1$.',
        ],
        equation: 'p_{\\text{organic}} + p_{\\text{steam}} = p_{\\text{atm}}, \\qquad R_f = \\frac{x}{y} < 1',
      },
      {
        id: 'c11-8-q5',
        questionNumber: 'NCERT EXERCISE 8.21 & 8.22',
        badgeTag: '★ #1 Lassaigne’s Give-Reason',
        question:
          'Why is it necessary to use metallic sodium for preparing Lassaigne’s extract, and why is the extract boiled with concentrated $\\text{HNO}_3$ before testing for halogens with $\\text{AgNO}_3$?',
        solutionSteps: [
          'Organic compounds hold N, S, and halogens via strong **covalent bonds** that do not ionise in water; fusing with metallic sodium converts them into water-soluble ionic salts ($\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$) that respond to ionic tests.',
          'If nitrogen or sulphur is also present in the organic compound, Lassaigne’s extract contains $\\text{NaCN}$ and/or $\\text{Na}_2\\text{S}$.',
          'Without prior treatment, $\\text{AgNO}_3$ would precipitate white $\\text{AgCN}$ or black $\\text{Ag}_2\\text{S}$, interfering with the detection of $\\text{AgCl}/\\text{AgBr}/\\text{AgI}$.',
          'Boiling with conc. $\\text{HNO}_3$ decomposes $\\text{NaCN}$ into volatile $\\text{HCN}(g)$ and $\\text{Na}_2\\text{S}$ into $\\text{H}_2\\text{S}(g)$, expelling both cleanly before adding $\\text{AgNO}_3$.',
        ],
        equation: '\\text{NaCN} + \\text{HNO}_3 \\xrightarrow{\\Delta} \\text{NaNO}_3 + \\text{HCN}\\uparrow, \\qquad \\text{Na}_2\\text{S} + 2\\text{HNO}_3 \\xrightarrow{\\Delta} 2\\text{NaNO}_3 + \\text{H}_2\\text{S}\\uparrow',
      },
      {
        id: 'c11-8-q6',
        questionNumber: 'NCERT EXAMPLE 8.21 / EXERCISE 8.28',
        badgeTag: '★ Guaranteed Carius Numerical',
        question:
          'In Carius method of estimation of halogen, $0.3780\\text{ g}$ of an organic chloro compound gave $0.5740\\text{ g}$ of silver chloride ($\\text{AgCl}$). Find the percentage of chlorine in the compound.',
        solutionSteps: [
          'Given: Mass of organic compound $m = 0.3780\\text{ g}$; Mass of $\\text{AgCl}$ formed $m_{\\text{AgCl}} = 0.5740\\text{ g}$.',
          'Molar mass of $\\text{AgCl} = 108 + 35.5 = 143.5\\text{ g mol}^{-1}$ (contains $35.5\\text{ g}$ of Cl).',
          'Apply Carius Formula: $\\%\\text{Cl} = \\frac{35.5}{143.5} \\times \\frac{m_{\\text{AgCl}}}{m} \\times 100$.',
          'Substitute & Solve: $\\%\\text{Cl} = \\frac{35.5 \\times 0.5740 \\times 100}{143.5 \\times 0.3780} = \\frac{2037.7}{54.243} = 37.57\\%$.',
        ],
        equation: '\\%\\text{Cl} = \\frac{35.5}{143.5} \\times \\frac{0.5740}{0.3780} \\times 100 = 37.57\\%',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-8-cbq1',
        code: 'ASSERTION–REASON · XI-08 · KJELDAHL LIMITATION',
        scenario:
          'Assertion (A): Kjeldahl’s method cannot be used to estimate the percentage of nitrogen in nitrobenzene and pyridine. Reason (R): Nitrogen present in nitro ($\\text{–NO}_2$) groups and aromatic heterocyclic rings does not change into ammonium sulphate when heated with concentrated sulphuric acid.',
        question:
          'Select the correct option and name the alternative NCERT method used for estimating nitrogen in these compounds.',
        stepByStepAnalysis: [
          'Assertion (A) is **true**: Kjeldahl’s method fails for nitro, azo, and ring-nitrogen compounds like nitrobenzene, azobenzene, and pyridine.',
          'Reason (R) is **true** and directly explains (A): quantitative conversion of organic N to $(\\text{NH}_4)_2\\text{SO}_4$ does not occur for these structures.',
          'Alternative method: **Dumas method** (heating with $\\text{CuO}$ in $\\text{CO}_2$ atmosphere to liberate free $\\text{N}_2$ gas) works universally for all nitrogen-containing organic compounds.',
        ],
        finalAnswer:
          '**Both A and R are true, and R is the correct explanation of A**. Use **Dumas method** instead.',
      },
      {
        id: 'c11-8-cbq2',
        code: 'HYPERCONJUGATION STABILITY · XI-08 · 2 MARKS',
        scenario:
          'Four isomeric/homologous alkenes are given: (I) $\\text{CH}_2\\text{=CH}_2$, (II) $\\text{CH}_3\\text{CH=CH}_2$, (III) $\\text{CH}_3\\text{CH=CHCH}_3$, and (IV) $(\\text{CH}_3)_2\\text{C=C}(\\text{CH}_3)_2$.',
        question:
          'Arrange these alkenes in increasing order of thermodynamic stability by counting their $\\alpha$-hydrogen atoms, and name the electronic effect responsible.',
        stepByStepAnalysis: [
          'Count $\\alpha$-H atoms (hydrogens on $sp^3$ carbons directly attached to the $\\text{C=C}$ double bond): (I) Ethene = $0\\,\\alpha\\text{-H}$; (II) Propene = $3\\,\\alpha\\text{-H}$; (III) But-2-ene = $6\\,\\alpha\\text{-H}$; (IV) 2,3-Dimethylbut-2-ene = $12\\,\\alpha\\text{-H}$.',
          'By **Hyperconjugation** ("no-bond resonance"), more $\\alpha$-C–H bonds mean more delocalised hyperconjugative structures and lower potential energy.',
          'Increasing stability order: $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.',
        ],
        finalAnswer:
          'Increasing stability: $\\text{CH}_2\\text{=CH}_2\\ (0\\,\\alpha\\text{-H}) < \\text{CH}_3\\text{CH=CH}_2\\ (3) < \\text{CH}_3\\text{CH=CHCH}_3\\ (6) < (\\text{CH}_3)_2\\text{C=C}(\\text{CH}_3)_2\\ (12)$ due to **hyperconjugation**.',
      },
      {
        id: 'c11-8-cbq3',
        code: 'CASE-BASED QUESTION · XI-08 · LASSAIGNE’S BLOOD-RED TEST',
        scenario:
          'A student fused an organic compound (thiourea, $\\text{NH}_2\\text{CSNH}_2$) with a limited quantity of sodium metal and boiled the fused mass in distilled water. Upon adding neutral $\\text{FeCl}_3$ solution to the filtrate, instead of Prussian blue, an intense **blood-red colouration** appeared. When the student repeated the fusion using **excess sodium metal**, the extract gave separate positive Prussian blue and violet nitroprusside tests.',
        question:
          '(i) Identify the ionic species formed during limited-sodium fusion and write the equation for the blood-red complex. (ii) Explain why excess sodium eliminates the blood-red colour and restores individual N and S tests.',
        stepByStepAnalysis: [
          '(i) [2 Marks] When both N and S are present with limited sodium, sodium thiocyanate ($\\text{NaSCN}$) forms: $\\text{Na} + \\text{C} + \\text{N} + \\text{S} \\xrightarrow{\\Delta} \\text{NaSCN}$. With $\\text{Fe}^{3+}$, it yields the blood-red iron(III) thiocyanate complex: $\\text{Fe}^{3+} + \\text{SCN}^- \\rightarrow [\\text{Fe(SCN)}]^{2+}$ (blood-red).',
          '(ii) [2 Marks] Excess metallic sodium decomposes $\\text{NaSCN}$ into separate cyanide and sulphide ions: $\\text{NaSCN} + 2\\text{Na} \\xrightarrow{\\Delta} \\text{NaCN} + \\text{Na}_2\\text{S}$. Consequently, $\\text{NaCN}$ now gives Prussian blue ($\\text{Fe}_4[\\text{Fe(CN)}_6]_3$) and $\\text{Na}_2\\text{S}$ gives violet $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$ independently.',
        ],
        finalAnswer:
          '(i) $\\text{NaSCN}$ forms blood-red $[\\text{Fe(SCN)}]^{2+}$ with $\\text{Fe}^{3+}$; (ii) Excess Na splits $\\text{NaSCN} + 2\\text{Na} \\to \\text{NaCN} + \\text{Na}_2\\text{S}$, giving individual N and S tests.',
      },
      {
        id: 'c11-8-cbq4',
        code: 'RESONANCE & DIRECTING EFFECTS · XI-08 · 3 MARKS',
        scenario:
          'Both phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) and nitrobenzene ($\\text{C}_6\\text{H}_5\\text{NO}_2$) contain a benzene ring attached to an electronegative heteroatom, yet phenol undergoes electrophilic substitution rapidly at *ortho/para* positions whereas nitrobenzene reacts slowly at the *meta* position.',
        question:
          'Account for the opposite charge distribution in phenol vs. nitrobenzene using $+R$ and $-R$ resonance effects.',
        stepByStepAnalysis: [
          'Phenol ($+R$ Effect) [1.5 Marks]: The oxygen atom of $\\text{–OH}$ donates a lone pair into the benzene $\\pi$-system. Resonance structures place **negative charges ($\\delta^-$)** specifically at the two *ortho* (C-2, C-6) and one *para* (C-4) ring carbons, activating the ring toward electrophiles at *o/p* sites.',
          'Nitrobenzene ($-R$ Effect) [1.5 Marks]: The $\\text{–NO}_2$ group withdraws $\\pi$-electron density from the ring onto its electronegative oxygen atoms. Resonance structures place **positive charges ($\\delta^+$)** at the *ortho* and *para* carbons, strongly deactivating the ring and leaving the *meta* (C-3, C-5) positions comparatively least electron-deficient.',
        ],
        finalAnswer:
          '$\\text{–OH}$ exerts $+R$ resonance enriching *ortho/para* positions ($\\delta^-$); $\\text{–NO}_2$ exerts $-R$ resonance placing $\\delta^+$ at *ortho/para*, forcing electrophiles to the *meta* position.',
      },
    ],
  },
  {
    id: 'c11-ch9',
    classId: '11',
    wingLabel: 'WING III · CLASS XI',
    chapterNumber: 9,
    title: 'Hydrocarbons',
    subtitle:
      'Alkanes & Newman conformations, cis/trans alkenes, Lindlar vs. Birch reduction, Markovnikov vs. Kharash peroxide effect, ozonolysis, alkyne acidity, Hückel aromaticity, and EAS directive influence',
    accessionCode: 'ACC. XI.09 · HYDROCARBON SYNTHESIS',
    linkedSpecimenId: 'vsepr-3d',
    diagramType: 'aromatic-electrophilic',
    headerMeta: [
      'CBSE Class XI Organic Finale',
      '5 Core Modules',
      '2 Visual Plates',
      'Conformations, Markovnikov & Aromaticity',
    ],
    examModeLabel: 'Exam Mode: Highlight Exam Keywords',
    examKeywords: [
      'Wurtz reaction',
      'soda-lime decarboxylation',
      'Kolbe’s electrolytic method',
      'aromatisation',
      'torsional strain',
      'staggered',
      'eclipsed',
      'geometrical isomerism',
      'Lindlar’s catalyst',
      'Markovnikov’s rule',
      'peroxide effect',
      'Kharash effect',
      'ozonolysis',
      'Baeyer’s test',
      's-character',
      'tautomerism',
      'cyclic polymerisation',
      'Hückel’s rule',
      'arenium ion',
      'Friedel–Crafts',
      'Gammaxane',
      'ortho/para-directing',
      'meta-directing',
    ],
    examinerChecklist: [
      'State clearly why Wurtz reaction fails for odd-carbon alkanes: using two different alkyl halides (R–X + R′–X) yields a hard-to-separate mixture of three alkanes (R–R, R′–R′, and R–R′).',
      'Memorise the Peroxide Effect Exam Trap: anti-Markovnikov free-radical addition works ONLY with HBr — NEVER with HCl (high H–Cl bond dissociation energy) or HI (endothermic radical propagation + I• dimerises to I₂).',
      'Use the Ozonolysis Reverse Shortcut: line up the carbonyl =O + O= of the two products and replace both oxygen atoms with a single C=C double bond.',
      'For alkynes, always connect acidity to sp-hybridisation (50% s-character ⇒ highest electronegativity) and remember Lindlar’s catalyst → cis-alkene vs. Na / liquid NH₃ → trans-alkene.',
      'Explain the halogen paradox on benzene in one crisp line: halogens (–Cl, –Br) deactivate the ring via strong –I effect, yet direct incoming electrophiles to ortho/para positions via +R resonance.',
    ],
    curatorialLead:
      'Hydrocarbons form the carbon skeleton of all organic chemistry—from the staggered 60° symmetry of ethane and the stereoselective alkene additions of Markovnikov and Kharash, to the 50% s-character acidity of terminal alkynes and the (4n + 2)π aromatic fortress of benzene.',
    sections: [
      // MODULE 01
      {
        heading: '01. Alkanes — Preparation, Reactions & Conformations',
        prose: [
          'Alkanes ($\\text{C}_n\\text{H}_{2n+2}$, all $sp^3$ tetrahedral carbons) are relatively inert ("paraffins") under mild conditions, yet four signature NCERT synthesis routes build them cleanly: catalytic **hydrogenation** of alkenes/alkynes ($\\text{Ni/Pd/Pt}$), the **Wurtz reaction** ($\\text{Na / dry ether}$, which doubles the carbon chain for symmetrical even-carbon alkanes), **soda-lime decarboxylation** (removes one carbon as $\\text{Na}_2\\text{CO}_3$), and **Kolbe’s electrolytic method** (liberates even-carbon alkanes and $\\text{CO}_2$ at the anode).',
          'Under energetic conditions, alkanes undergo **free-radical halogenation** (Initiation $\\rightarrow$ Propagation $\\rightarrow$ Termination; reactivity $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$), controlled catalytic oxidation, **isomerisation** ($\\text{Anhyd. AlCl}_3/\\text{HCl}$), and **aromatisation** (*n*-hexane cyclises and dehydrogenates over $\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3$ at $773\\text{ K}, 10\\text{–}20\\text{ atm}$ into **benzene**).',
          'Because rotation about the $\\text{C–C}$ $\\sigma$-bond is nearly free, ethane adopts infinite **conformations** (Curatorial Plate I): **Staggered** ($\\theta = 60^\\circ$, minimum **torsional strain**, most stable) and **Eclipsed** ($\\theta = 0^\\circ$, maximum electron-cloud repulsion, $+12.5\\text{ kJ mol}^{-1}$ higher in energy).',
        ],
        formulaCards: [
          {
            heading: 'ALKANE PREPARATION & SIGNATURE REACTIONS (HIDE-PRODUCTS READY)',
            items: [
              {
                label: 'Catalytic Hydrogenation of Alkenes (Sabatier–Senderens)',
                latex: '\\text{CH}_2\\text{=CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Pt/Pd/Ni}} \\text{CH}_3\\text{–CH}_3',
                note: 'Pt and Pd work at room temperature; Ni requires ~473–573 K.',
              },
              {
                label: 'Wurtz Reaction (Symmetrical Even-Carbon Alkanes Only)',
                latex: '2\\text{CH}_3\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{CH}_3\\text{–CH}_3 + 2\\text{NaBr}',
                note: 'Chain length doubles; NOT suitable for methane or odd-carbon alkanes.',
              },
              {
                label: 'Soda-Lime Decarboxylation (Step-Down by 1 Carbon)',
                latex: '\\text{CH}_3\\text{COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\;\\Delta} \\text{CH}_4 + \\text{Na}_2\\text{CO}_3',
                note: 'Soda-lime = NaOH + CaO (3:1); yields alkane with one fewer carbon.',
              },
              {
                label: 'Kolbe’s Electrolytic Method (Anode: Alkane + CO₂; Cathode: H₂)',
                latex: '2\\text{CH}_3\\text{COONa} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{Electrolysis}} \\text{CH}_3\\text{–CH}_3 + 2\\text{CO}_2 + \\text{H}_2 + 2\\text{NaOH}',
                note: 'Cannot prepare methane; yields symmetrical even-carbon alkanes at anode.',
              },
              {
                label: 'Aromatisation (Reforming) of n-Hexane to Benzene',
                latex: '\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3 \\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3,\\;773\\text{ K},\\;10\\text{–}20\\text{ atm}} \\text{C}_6\\text{H}_6\\;(\\text{Benzene}) + 4\\text{H}_2',
                note: 'n-Heptane similarly yields toluene (methylbenzene).',
              },
              {
                label: 'Isomerisation of n-Hexane',
                latex: '\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3 \\xrightarrow{\\text{Anhyd. AlCl}_3/\\text{HCl}} \\text{2-Methylpentane} + \\text{3-Methylpentane}',
                note: 'Converts straight-chain alkanes into branched isomers.',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GIVE REASON · HIGH-YIELD',
            question: 'Why is the Wurtz reaction NOT suitable for preparing odd-carbon alkanes such as propane?',
            points: [
              'To prepare an odd-carbon alkane like propane ($\\text{C}_3\\text{H}_8$), two different alkyl halides ($\\text{CH}_3\\text{Br} + \\text{C}_2\\text{H}_5\\text{Br}$) must be reacted with sodium in dry ether.',
              'Because the halides react both with themselves and with each other, a mixture of **three alkanes**—ethane ($\\text{C}_2\\text{H}_6$), propane ($\\text{C}_3\\text{H}_8$), and *n*-butane ($\\text{C}_4\\text{H}_{10}$)—forms simultaneously.',
              'Their boiling points are too close for easy fractional distillation, resulting in poor yield and difficult separation.',
            ],
          },
        ],
        tables: [
          {
            title: 'Free-Radical Chlorination of Methane (3-Step Mechanism) & Controlled Oxidation',
            columns: ['Stage / Reaction', 'Conditions', 'Key Chemical Equation'],
            rows: [
              ['1. Initiation', '$h\\nu$ (UV light)', '$\\text{Cl–Cl} \\xrightarrow{h\\nu} 2\\text{Cl}^\\bullet$ (homolytic fission)'],
              ['2. Propagation', 'Chain cycle', '$\\text{CH}_4 + \\text{Cl}^\\bullet \\rightarrow \\text{CH}_3^\\bullet + \\text{HCl}$; then $\\text{CH}_3^\\bullet + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$'],
              ['3. Termination', 'Radical pairing', '$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\rightarrow \\text{Cl}_2$; $\\text{CH}_3^\\bullet + \\text{CH}_3^\\bullet \\rightarrow \\text{C}_2\\text{H}_6$; $\\text{CH}_3^\\bullet + \\text{Cl}^\\bullet \\rightarrow \\text{CH}_3\\text{Cl}$'],
              ['Controlled Oxidation (Methanol)', '$\\text{Cu}, 523\\text{ K}, 100\\text{ atm}$', '$2\\text{CH}_4 + \\text{O}_2 \\longrightarrow 2\\text{CH}_3\\text{OH}$'],
              ['Controlled Oxidation (Methanal)', '$\\text{Mo}_2\\text{O}_3, \\Delta$', '$\\text{CH}_4 + \\text{O}_2 \\longrightarrow \\text{HCHO} + \\text{H}_2\\text{O}$'],
            ],
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Alkenes — Geometrical Isomerism, Markovnikov vs. Peroxide Effect & Ozonolysis',
        prose: [
          'Restricted rotation around the rigid $\\text{C=C}$ $\\pi$-bond gives rise to **geometrical (*cis–trans*) isomerism** whenever each doubly bonded carbon carries two different groups (e.g., *cis*- and *trans*-but-2-ene). In ***cis*-but-2-ene**, the two methyl dipoles reinforce one another ($\\mu = 0.33\\text{ D}$), giving a **higher boiling point** ($277\\text{ K}$), whereas ***trans*-but-2-ene** is symmetrical ($\\mu \\approx 0$), packing more tightly in the crystal lattice to give a **higher melting point** ($167\\text{ K}$ vs. $134\\text{ K}$).',
          'Partial hydrogenation of internal alkynes is exquisitely **stereoselective**: **Lindlar’s catalyst** (palladised charcoal partially deactivated with sulphur/quinoline + $\\text{H}_2$) delivers *syn*-addition to produce a ***cis*-alkene**, whereas **sodium in liquid ammonia** ($\\text{Na / liq. NH}_3$, Birch-type reduction) delivers *anti*-addition to produce a ***trans*-alkene**.',
          'Addition of $\\text{HBr}$ to unsymmetrical alkenes follows **Markovnikov’s rule** (ionic mechanism via the more stable **$2^\\circ$ carbocation** $\\rightarrow$ 2-bromopropane) in the absence of peroxide, but switches completely to **Anti-Markovnikov addition (Kharash Peroxide Effect)** via a free-radical chain mechanism (more stable **$2^\\circ$ alkyl free radical** $\\rightarrow$ 1-bromopropane) in the presence of benzoyl peroxide.',
        ],
        formulaCards: [
          {
            heading: 'STEREOCONTROL, MARKOVNIKOV, PEROXIDE EFFECT & OZONOLYSIS',
            items: [
              {
                label: 'Stereoselective Alkyne Reduction: Lindlar’s Catalyst → cis-Alkene',
                latex: '\\text{CH}_3\\text{–C}\\equiv\\text{C–CH}_3 + \\text{H}_2 \\xrightarrow{\\text{Pd/C (Lindlar’s)}} \\textit{cis}\\text{-But-2-ene}',
                note: 'Syn-addition of H₂ across the triple bond.',
              },
              {
                label: 'Stereoselective Alkyne Reduction: Na / liq. NH₃ → trans-Alkene',
                latex: '\\text{CH}_3\\text{–C}\\equiv\\text{C–CH}_3 + \\text{H}_2 \\xrightarrow{\\text{Na / liq. NH}_3} \\textit{trans}\\text{-But-2-ene}',
                note: 'Anti-addition yields the symmetrical trans isomer.',
              },
              {
                label: 'Markovnikov Addition (Ionic — via 2° Carbocation)',
                latex: '\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr} \\xrightarrow{\\text{No Peroxide}} \\text{CH}_3\\text{CH(Br)CH}_3\\;(\\text{2-Bromopropane, Major})',
                note: 'Negative part (Br⁻) adds to the C=C carbon carrying fewer H atoms.',
              },
              {
                label: 'Kharash Peroxide Effect (Free-Radical — via 2° Radical)',
                latex: '\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr} \\xrightarrow{(\\text{C}_6\\text{H}_5\\text{CO})_2\\text{O}_2} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}\\;(\\text{1-Bromopropane, Major})',
                note: 'Works STRICTLY with HBr (never HCl or HI).',
              },
              {
                label: 'Reductive Ozonolysis (Cleaves C=C into Carbonyls)',
                latex: '\\text{CH}_3\\text{CH=C(CH}_3)_2 \\xrightarrow{\\text{1. O}_3,\\;\\text{2. Zn/H}_2\\text{O}} \\text{CH}_3\\text{CHO}\\;(\\text{Ethanal}) + (\\text{CH}_3)_2\\text{C=O}\\;(\\text{Propanone})',
                note: 'Reverse shortcut: join =O and O= directly into a C=C double bond!',
              },
              {
                label: 'Baeyer’s Test for Unsaturation (Cold Dil. Alk. KMnO₄)',
                latex: '3\\text{CH}_2\\text{=CH}_2 + 2\\text{KMnO}_4 + 4\\text{H}_2\\text{O} \\xrightarrow{273\\text{ K}} 3\\text{HOCH}_2\\text{–CH}_2\\text{OH} + 2\\text{MnO}_2\\downarrow + 2\\text{KOH}',
                note: 'Pink colour of KMnO₄ discharges immediately → confirms C=C double bond.',
              },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Exam Trap — Why Peroxide Effect Operates ONLY with HBr (NOT HCl or HI)?',
            warning:
              'The free-radical chain requires BOTH propagation steps to be exothermic. With **$\\text{HCl}$**, the $\\text{H–Cl}$ bond ($430.5\\text{ kJ mol}^{-1}$) is too strong to be cleaved homolytically by an alkyl radical (endothermic). With **$\\text{HI}$**, the $\\text{H–I}$ bond breaks easily, but addition of $\\text{I}^\\bullet$ to $\\text{C=C}$ is endothermic, so two $\\text{I}^\\bullet$ radicals preferentially combine to form $\\text{I}_2$ instead of propagating the chain.',
          },
        ],
        tables: [
          {
            title: 'cis-But-2-ene vs. trans-But-2-ene — Physical Properties Contrast',
            columns: ['Property', 'cis-But-2-ene', 'trans-But-2-ene', 'Reason'],
            rows: [
              ['Dipole Moment ($\\mu$)', '$0.33\\text{ D}$ (Polar)', '$0\\text{ D}$ (Non-polar)', 'Opposite methyl dipoles cancel in *trans*'],
              ['Boiling Point', '**Higher** ($277\\text{ K}$)', 'Lower ($274\\text{ K}$)', 'Stronger dipole–dipole attractions in *cis*'],
              ['Melting Point', 'Lower ($134\\text{ K}$)', '**Higher** ($167\\text{ K}$)', 'Symmetrical *trans* packs more efficiently in crystal lattice'],
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Alkynes — Acidic Character, Hydration & Cyclic Polymerisation',
        prose: [
          'Alkynes ($\\text{C}_n\\text{H}_{2n-2}$) contain an $sp$-hybridised linear carbon–carbon triple bond ($1\\,\\sigma + 2\\,\\pi$, $180^\\circ$). Industrially, ethyne (acetylene) is generated by hydrolysing **calcium carbide** ($\\text{CaC}_2$); in the laboratory, double dehydrohalogenation of **vicinal dihalides** using alcoholic $\\text{KOH}$ followed by strong base $\\text{NaNH}_2$ installs the triple bond cleanly.',
          'Unlike alkenes and alkanes, **terminal alkynes** ($\\text{R–C}\\equiv\\text{C–H}$ and $\\text{HC}\\equiv\\text{CH}$) are distinctly **acidic**, liberating $\\text{H}_2$ gas with molten sodium and forming sodium acetylides with sodamide ($\\text{NaNH}_2$). Meanwhile, acid-catalysed **hydration** ($\\text{HgSO}_4 / \\text{dil. H}_2\\text{SO}_4$ at $333\\text{ K}$) adds water via an unstable enol that tautomerises to an aldehyde or ketone, and passing ethyne through a **red-hot iron tube at $873\\text{ K}$** performs **cyclic polymerisation** directly into **benzene**!',
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GIVE REASON · GUARANTEED 2-MARK',
            question: 'Why is ethyne (HC≡CH) more acidic than ethene (CH₂=CH₂) and ethane (CH₃–CH₃)?',
            points: [
              'The carbon atoms in ethyne, ethene, and ethane are **$sp$** ($50\\%$ $s$-character), **$sp^2$** ($33.3\\%$ $s$-character), and **$sp^3$** ($25\\%$ $s$-character) hybridised, respectively.',
              'Because $s$-electrons lie closer to the nucleus, the $sp$-hybridised carbon in ethyne has the **highest electronegativity** and pulls the shared $\\text{C–H}$ bonding electron pair strongly toward itself.',
              'Consequently, ethyne releases a proton ($\\text{H}^+$) much more readily to strong bases like $\\text{Na}$ or $\\text{NaNH}_2$, giving the acidity order $\\text{HC}\\equiv\\text{CH} > \\text{CH}_2\\text{=CH}_2 > \\text{CH}_3\\text{–CH}_3$.',
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'ALKYNE PREPARATION, ACIDITY, HYDRATION & AROMATIC CYCLISATION',
            items: [
              {
                label: 'Industrial Preparation from Calcium Carbide',
                latex: '\\text{CaC}_2 + 2\\text{H}_2\\text{O} \\longrightarrow \\text{HC}\\equiv\\text{CH}\\;(\\text{Ethyne}) + \\text{Ca(OH)}_2',
                note: 'CaC₂ is made by heating quicklime (CaO) with coke.',
              },
              {
                label: 'Laboratory Preparation from Vicinal Dihalide (2-Step Elimination)',
                latex: '\\text{CH}_2\\text{Br–CH}_2\\text{Br} \\xrightarrow{\\text{alc. KOH}} \\text{CH}_2\\text{=CHBr} \\xrightarrow{\\text{NaNH}_2} \\text{HC}\\equiv\\text{CH}',
                note: 'Stronger base NaNH₂ is needed to eliminate the second HBr.',
              },
              {
                label: 'Acidic Reaction of Ethyne with Sodium Metal',
                latex: '\\text{HC}\\equiv\\text{CH} + \\text{Na} \\longrightarrow \\text{HC}\\equiv\\text{C}^-\\text{Na}^+ + \\frac{1}{2}\\text{H}_2\\uparrow',
                note: 'Internal alkynes (CH₃–C≡C–CH₃) lack terminal ≡C–H and do NOT react!',
              },
              {
                label: 'Hydration of Ethyne (Kucherov Reaction + Keto–Enol Tautomerism)',
                latex: '\\text{HC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+}/\\text{H}^+,\\;333\\text{ K}} [\\text{CH}_2\\text{=CH–OH}] \\xrightarrow{\\text{Tautomerism}} \\text{CH}_3\\text{CHO}\\;(\\text{Ethanal})',
                note: 'Ethyne is the ONLY alkyne that hydrates to an aldehyde.',
              },
              {
                label: 'Hydration of Propyne (Markovnikov + Tautomerism → Ketone)',
                latex: '\\text{CH}_3\\text{–C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+}/\\text{H}^+,\\;333\\text{ K}} [\\text{CH}_3\\text{C(OH)=CH}_2] \\xrightarrow{\\text{Tautomerism}} \\text{CH}_3\\text{COCH}_3\\;(\\text{Propanone})',
                note: 'All higher alkynes hydrate to ketones.',
              },
              {
                label: 'Cyclic Polymerisation of Ethyne → Benzene (Top Board Conversion!)',
                latex: '3\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{Red hot Fe tube},\\;873\\text{ K}} \\text{C}_6\\text{H}_6\\;(\\text{Benzene})',
                note: 'Direct bridge from aliphatic to aromatic conversions.',
              },
            ],
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. Aromatic Hydrocarbons — Benzene, Hückel’s Rule & Electrophilic Substitution',
        prose: [
          'Benzene ($\\text{C}_6\\text{H}_6$) is a perfectly regular planar hexagon with all six $\\text{C–C}$ bond lengths identical ($139\\text{ pm}$, intermediate between single $154\\text{ pm}$ and double $133\\text{ pm}$). Its extraordinary stability arises from complete delocalisation of $6\\,\\pi$-electrons above and below the ring plane, governed universally by **Hückel’s Rule** (Curatorial Plate II).',
          'Because addition would permanently destroy aromaticity, benzene prefers **Electrophilic Aromatic Substitution (EAS)**—proceeding via (1) generation of the electrophile $\\text{E}^+$, (2) slow formation of the resonance-stabilised **arenium ion ($\\sigma$-complex)**, and (3) fast loss of $\\text{H}^+$ to restore the $6\\,\\pi$ sextet. Only under vigorous conditions (UV light or high $T$/$P$ catalyst) does benzene undergo addition, such as photochlorination to **BHC / Gammaxane ($\\text{C}_6\\text{H}_6\\text{Cl}_6$)**.',
        ],
        definitionPlacards: [
          {
            label: 'HÜCKEL’S RULE OF AROMATICITY (NCERT CRITERIA)',
            title: 'Three Necessary Conditions for Aromaticity',
            body: 'A cyclic species is aromatic if and only if it satisfies ALL three conditions: (1) Planarity (cyclic ring of sp²/sp atoms), (2) Complete delocalisation of π-electrons across every ring atom, and (3) Presence of (4n + 2)π electrons in the ring where n is a non-negative integer (0, 1, 2, 3...).',
            equation: '\\text{Number of }\\pi\\text{ electrons} = (4n + 2), \\qquad n = 0, 1, 2, 3 \\implies 2, 6, 10, 14\\,\\pi\\ e^-',
            variableLegend: [
              { symbol: 'n = 1\\;(6\\pi)', meaning: 'Benzene, Cyclopentadienyl anion (C₅H₅⁻), Pyridine' },
              { symbol: 'n = 2\\;(10\\pi)', meaning: 'Naphthalene (C₁₀H₈)' },
              { symbol: 'n = 3\\;(14\\pi)', meaning: 'Anthracene & Phenanthrene (C₁₄H₁₀)' },
            ],
          },
        ],
        tables: [
          {
            title: '5 Core Electrophilic Aromatic Substitutions (EAS) of Benzene',
            columns: ['Reaction', 'Reagents & Conditions', 'Active Electrophile', 'Major Product'],
            rows: [
              ['1. Nitration', '$\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4$, $323\\text{–}333\\text{ K}$', '$\\text{NO}_2^+$ (Nitronium ion)', 'Nitrobenzene ($\\text{C}_6\\text{H}_5\\text{NO}_2$)'],
              ['2. Halogenation', '$\\text{Cl}_2$ / $\\text{Anhyd. AlCl}_3$ (or $\\text{FeCl}_3$), dark, cold', '$\\text{Cl}^+$ (Chloronium ion)', 'Chlorobenzene ($\\text{C}_6\\text{H}_5\\text{Cl}$)'],
              ['3. Sulphonation', 'Fuming $\\text{H}_2\\text{SO}_4$ (oleum, $\\text{H}_2\\text{SO}_4 + \\text{SO}_3$)', '$\\text{SO}_3$ (Neutral electrophile)', 'Benzenesulphonic acid ($\\text{C}_6\\text{H}_5\\text{SO}_3\\text{H}$)'],
              ['4. Friedel–Crafts Alkylation', '$\\text{R–Cl}$ / $\\text{Anhyd. AlCl}_3$', '$\\text{R}^+$ (Carbocation)', 'Alkylbenzene (e.g., Toluene with $\\text{CH}_3\\text{Cl}$)'],
              ['5. Friedel–Crafts Acylation', '$\\text{RCOCl}$ (or $(\\text{RCO})_2\\text{O}$) / $\\text{Anhyd. AlCl}_3$', '$\\text{R–C}^+\\text{=O}$ (Acylium ion)', 'Acylbenzene (e.g., Acetophenone with $\\text{CH}_3\\text{COCl}$)' ],
            ],
          },
        ],
        equations: [
          {
            label: 'Addition Under Vigorous UV Conditions → Benzene Hexachloride (BHC / Gammaxane / Lindane)',
            latex: '\\text{C}_6\\text{H}_6 + 3\\text{Cl}_2 \\xrightarrow{\\text{UV},\\;500\\text{ K}} \\text{C}_6\\text{H}_6\\text{Cl}_6\\;(\\text{1,2,3,4,5,6-Hexachlorocyclohexane / Gammaxane})',
          },
          {
            label: 'Complete Catalytic Hydrogenation of Benzene → Cyclohexane',
            latex: '\\text{C}_6\\text{H}_6 + 3\\text{H}_2 \\xrightarrow{\\text{Ni},\\;473\\text{ K},\\;\\text{High }P} \\text{C}_6\\text{H}_{12}\\;(\\text{Cyclohexane})',
          },
        ],
      },

      // MODULE 05
      {
        heading: '05. Directive Influence of Functional Groups in Monosubstituted Benzene',
        prose: [
          'When a monosubstituted benzene ($\\text{C}_6\\text{H}_5\\text{–G}$) undergoes a second electrophilic substitution, the existing group **$\\text{G}$** controls BOTH the **reaction rate** (activating vs. deactivating compared to benzene) and the **orientation** of the incoming electrophile (*ortho/para* vs. *meta*).',
          'Mastering this three-category classification is essential for Class XI and XII multi-step organic conversions: order of reagent addition completely determines whether you obtain an *ortho/para* isomer or a *meta* isomer!',
        ],
        tables: [
          {
            title: 'Directive Influence & Ring Reactivity Classification Table',
            columns: ['Category', 'Substituent Groups', 'Electronic Mechanism & Orientation Effect'],
            rows: [
              ['1. *o,p*-Directing & Activating', '$\\text{–OH, –NH}_2\\text{, –NHR, –OCH}_3\\text{, –CH}_3\\text{, –C}_2\\text{H}_5$', '$+R$ resonance (or hyperconjugation for $\\text{–CH}_3$) pushes electron density into the ring, specifically enriching **ortho and para** positions ($\\delta^-$); faster than benzene'],
              ['2. *o,p*-Directing & Deactivating (Exam Classic!)', 'Halogens: $\\text{–F, –Cl, –Br, –I}$', '**Strong $-I$ effect** withdraws overall electron density (deactivates ring, slower than benzene), while **$+R$ lone-pair resonance** stabilises *o,p* arenium intermediates (directs incoming $\\text{E}^+$ to ***o,p***)'],
              ['3. *meta*-Directing & Deactivating', '$\\text{–NO}_2\\text{, –CN, –CHO, –COOH, –COOR, –SO}_3\\text{H}$', 'Strong $-R$ and $-I$ effects withdraw electron density sharply from *ortho* and *para* carbons ($\\delta^+$), strongly deactivating the ring and leaving the ***meta*** position comparatively least depleted'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD CONVERSION STRATEGY · ORDER MATTERS!',
            question: 'Why does preparing p-nitrobromobenzene vs. m-nitrochlorobenzene from benzene require reversing the order of nitration and halogenation?',
            points: [
              'For ***p*-nitrobromobenzene**: Brominate FIRST ($\\text{Br}_2/\\text{FeBr}_3 \\rightarrow$ bromobenzene, since $\\text{–Br}$ is *o,p*-directing), THEN nitrate ($\\text{conc. HNO}_3/\\text{H}_2\\text{SO}_4$) to place $\\text{–NO}_2$ at *para*.',
              'For ***m*-nitrochlorobenzene**: Nitrate FIRST ($\\text{conc. HNO}_3/\\text{H}_2\\text{SO}_4 \\rightarrow$ nitrobenzene, since $\\text{–NO}_2$ is *meta*-directing), THEN chlorinate ($\\text{Cl}_2/\\text{Anhyd. AlCl}_3$) to place $\\text{–Cl}$ at *meta*.',
            ],
          },
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class XI · Chapter 9 (Hydrocarbons) Rapid Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Ethane Conformers: Staggered (θ = 60°, min torsional strain, most stable) vs. Eclipsed (θ = 0°, +12.5 kJ mol⁻¹, least stable).',
        'Alkyne → Alkene Stereocontrol: Lindlar’s Catalyst (Pd/C) → cis-alkene; Na / liq. NH₃ → trans-alkene.',
        'Markovnikov (ionic, 2° C⁺) → 2-bromopropane; Kharash Peroxide (radical, 2° C•, HBr ONLY!) → 1-bromopropane.',
        'Alkyne Acidity: HC≡CH (sp, 50% s) > CH₂=CH₂ (sp², 33.3% s) > CH₃–CH₃ (sp³, 25% s). Hydration: Ethyne → Ethanal; Propyne → Propanone.',
        'Hückel’s Rule: Cyclic + Planar + Delocalised + (4n + 2)π e⁻. Halogens on benzene: –I deactivates, +R directs o,p.',
      ],
      definitions: [
        {
          term: 'Torsional Strain',
          text: 'Slight repulsive interaction between electron clouds of adjacent $\\text{C–H}$ bonds as one carbon rotates relative to the other in ethane ($12.5\\text{ kJ mol}^{-1}$ maximum in eclipsed form).',
        },
        {
          term: 'Markovnikov’s Rule',
          text: 'During ionic addition of an unsymmetrical addendum ($\\text{HX}$) to an unsymmetrical alkene, the negative part attaches to the doubly bonded carbon bearing fewer hydrogen atoms.',
        },
        {
          term: 'Hückel’s Rule',
          text: 'A cyclic, planar, completely conjugated molecule or ion containing $(4n + 2)\\pi$ electrons ($n = 0, 1, 2...$) exhibits exceptional aromatic stability.',
          latex: '\\pi\\text{ electrons} = 4n + 2 \\quad (n = 0, 1, 2, \\dots)',
        },
      ],
      formulas: [
        {
          label: 'Wurtz vs. Soda-Lime Decarboxylation',
          latex: '2\\text{R–X} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{R–R}, \\qquad \\text{RCOONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\,\\Delta} \\text{R–H} + \\text{Na}_2\\text{CO}_3',
          note: 'Wurtz doubles chain; soda-lime steps down by 1 C.',
        },
        {
          label: 'Ethyne Cyclic Polymerisation → Benzene',
          latex: '3\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{Red hot Fe tube},\\;873\\text{ K}} \\text{C}_6\\text{H}_6',
          note: 'Key bridge from alkynes to benzene derivatives.',
        },
        {
          label: 'Friedel–Crafts Acylation → Acetophenone',
          latex: '\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}',
          note: 'No carbocation rearrangement unlike F–C alkylation!',
        },
      ],
      comparisonTable: {
        title: 'Markovnikov Addition vs. Kharash Peroxide Effect',
        columns: ['Feature', 'Markovnikov Addition', 'Peroxide (Kharash) Effect'],
        rows: [
          ['Reagent Scope', '$\\text{HCl, HBr, HI, H}_2\\text{O/H}^+$', '**Strictly $\\text{HBr}$ ONLY** (in organic peroxide)'],
          ['Mechanism & Intermediate', 'Ionic electrophilic ($2^\\circ$ carbocation)', 'Free-radical chain ($2^\\circ$ carbon radical)'],
          ['Product with Propene', '2-Bromopropane', '1-Bromopropane'],
        ],
      },
      examPointers: [
        {
          title: 'Friedel–Crafts Rearrangement Trap',
          detail: 'Benzene + 1-chloropropane + $\\text{Anhyd. AlCl}_3$ gives **isopropylbenzene (cumene)** as the major product—NOT *n*-propylbenzene—because the $1^\\circ$ propyl cation rearranges via a 1,2-hydride shift to the more stable $2^\\circ$ isopropyl cation.',
        },
        {
          title: 'Friedel–Crafts Fails on Nitrobenzene',
          detail: 'Strongly deactivating $\\text{–NO}_2$ prevents Friedel–Crafts alkylation/acylation (nitrobenzene is even used as an inert solvent for Friedel–Crafts reactions!).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c11-9-q1',
        questionNumber: 'NCERT EXERCISE 9.6',
        badgeTag: '★ High-Yield Exam',
        question:
          'Why is Wurtz reaction not preferred for the preparation of alkanes containing an odd number of carbon atoms? Illustrate your answer by taking one example (1-bromopropane + 1-bromoethane).',
        solutionSteps: [
          'In the Wurtz reaction, alkyl halides react with sodium in dry ether to couple alkyl chains ($2\\text{R–X} + 2\\text{Na} \\rightarrow \\text{R–R} + 2\\text{NaX}$).',
          'To synthesise an odd-carbon alkane like pentane ($\\text{C}_5\\text{H}_{12}$), we must use a mixture of two different halides: 1-bromopropane ($\\text{C}_3\\text{H}_7\\text{Br}$) and 1-bromoethane ($\\text{C}_2\\text{H}_5\\text{Br}$).',
          'Self-coupling and cross-coupling occur simultaneously, yielding a **mixture of three alkanes**: *n*-butane ($\\text{C}_4\\text{H}_{10}$), *n*-pentane ($\\text{C}_5\\text{H}_{12}$), and *n*-hexane ($\\text{C}_6\\text{H}_{14}$).',
          'Because their boiling points are fairly close, separating pure *n*-pentane is difficult and its yield is very low.',
        ],
        equation: '\\text{C}_3\\text{H}_7\\text{Br} + \\text{C}_2\\text{H}_5\\text{Br} + \\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_4\\text{H}_{10} + \\text{C}_5\\text{H}_{12} + \\text{C}_6\\text{H}_{14}',
      },
      {
        id: 'c11-9-q2',
        questionNumber: 'NCERT EXERCISE 9.7',
        badgeTag: '★ Guaranteed 2–3 Mark',
        question:
          'An alkene ‘A’ on ozonolysis gives a mixture of ethanal and pentan-3-one. Write structure and IUPAC name of ‘A’.',
        solutionSteps: [
          'Write the two carbonyl products facing each other: Ethanal ($\\text{CH}_3\\text{–CH=O}$) and Pentan-3-one ($\\text{O=C(CH}_2\\text{CH}_3)_2$).',
          'Apply the **Ozonolysis Reverse Shortcut**: remove both carbonyl oxygen atoms ($\\text{=O}$ and $\\text{O=}$) and join the two carbonyl carbons directly with a $\\text{C=C}$ double bond.',
          'This yields the alkene structure: $\\text{CH}_3\\text{–CH=C(CH}_2\\text{CH}_3)_2$.',
          'Numbering the longest 5-carbon chain containing the double bond from the left end gives locant 2 to $\\text{C=C}$ and an ethyl substituent at C-3 → **3-Ethylpent-2-ene**.',
        ],
        equation: '\\text{CH}_3\\text{–CH=C(C}_2\\text{H}_5)_2\\;(\\text{3-Ethylpent-2-ene}) \\xrightarrow{\\text{1. O}_3,\\;\\text{2. Zn/H}_2\\text{O}} \\text{CH}_3\\text{CHO} + (\\text{C}_2\\text{H}_5)_2\\text{C=O}',
      },
      {
        id: 'c11-9-q3',
        questionNumber: 'NCERT EXERCISE 9.8 & 9.9',
        badgeTag: '★ High-Yield Exam',
        question:
          '(a) An alkene on ozonolysis yields propanal and pentan-3-one—deduce its IUPAC name. (b) Explain why *cis*-but-2-ene has a higher boiling point than *trans*-but-2-ene. (c) Compare the staggered and eclipsed Newman projections of ethane.',
        solutionSteps: [
          '(a) Joining propanal ($\\text{CH}_3\\text{CH}_2\\text{CH=O}$) and pentan-3-one ($\\text{O=C(C}_2\\text{H}_5)_2$) via $\\text{C=C}$ gives $\\text{CH}_3\\text{CH}_2\\text{CH=C(C}_2\\text{H}_5)_2$ → **3-Ethylhex-3-ene**.',
          '(b) In ***cis*-but-2-ene**, both $\\text{–CH}_3$ groups lie on the same side of $\\text{C=C}$, producing a net dipole moment ($\\mu = 0.33\\text{ D}$) and stronger dipole–dipole forces, raising its boiling point ($277\\text{ K}$) above non-polar ***trans*-but-2-ene** ($\\mu = 0$, $274\\text{ K}$).',
          '(c) In **Staggered ethane** (Newman $\\theta = 60^\\circ$), $\\text{C–H}$ bonds on front and rear carbons are maximally separated (minimum torsional strain, most stable). In **Eclipsed ethane** ($\\theta = 0^\\circ$), $\\text{C–H}$ bonds align directly behind one another, creating $+12.5\\text{ kJ mol}^{-1}$ of torsional strain (least stable).',
        ],
        equation: '\\text{CH}_3\\text{CH}_2\\text{CH=C(C}_2\\text{H}_5)_2\\;(\\text{3-Ethylhex-3-ene}), \\qquad \\Delta E_{\\text{torsional}}(\\text{ethane}) = 12.5\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-9-q4',
        questionNumber: 'NCERT EXERCISE 9.10 & 9.11',
        badgeTag: '★ #1 Most-Repeated 3-Mark',
        question:
          'Write the mechanisms of addition of $\\text{HBr}$ to propene in the absence and presence of benzoyl peroxide, and explain why the peroxide effect is NOT observed with $\\text{HCl}$ and $\\text{HI}$.',
        solutionSteps: [
          '**Without Peroxide (Markovnikov, Ionic)**: Step 1: $\\text{H}^+$ adds to terminal $\\text{CH}_2$ of propene to form the more stable **$2^\\circ$ isopropyl carbocation** ($\\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H–CH}_3$) rather than $1^\\circ$ $\\text{CH}_3\\text{CH}_2\\text{CH}_2^+$. Step 2: $\\text{Br}^-$ attacks the $2^\\circ$ carbocation to yield **2-bromopropane**.',
          '**With Benzoyl Peroxide (Kharash, Free-Radical)**: Step 1: Peroxide homolyses to $\\text{C}_6\\text{H}_5^\\bullet$, which abstracts $\\text{H}^\\bullet$ from $\\text{HBr}$ to generate $\\text{Br}^\\bullet$. Step 2: $\\text{Br}^\\bullet$ adds to terminal $\\text{CH}_2$ to form the more stable **$2^\\circ$ free radical** ($\\text{CH}_3\\text{–}\\dot{\\text{C}}\\text{H–CH}_2\\text{Br}$). Step 3: This radical abstracts $\\text{H}^\\bullet$ from $\\text{HBr}$ to give **1-bromopropane** + $\\text{Br}^\\bullet$.',
          '**Why NOT HCl or HI**: The $\\text{H–Cl}$ bond ($430.5\\text{ kJ mol}^{-1}$) is too strong for homolytic cleavage by carbon radicals; for $\\text{HI}$, addition of $\\text{I}^\\bullet$ to the double bond is endothermic, so $\\text{I}^\\bullet$ radicals combine to form $\\text{I}_2$ instead of propagating.',
        ],
        equation: '\\text{Propene} + \\text{HBr} \\xrightarrow{\\text{Ionic}} \\text{2-Bromopropane} \\quad\\text{vs.}\\quad \\xrightarrow{\\text{R}_2\\text{O}_2\\;(\\text{Radical})} \\text{1-Bromopropane}',
      },
      {
        id: 'c11-9-q5',
        questionNumber: 'NCERT EXERCISE 9.13',
        badgeTag: '★ High-Yield Exam',
        question:
          'Arrange benzene, *n*-hexane, and ethyne in decreasing order of acidic behaviour. Also give reason why terminal alkynes react with sodium metal while alkenes and alkanes do not.',
        solutionSteps: [
          'Inspect carbon hybridisation and $s$-character: **Ethyne** = $sp$ ($50\\%$ $s$), **Benzene** = $sp^2$ ($33.3\\%$ $s$), ***n*-Hexane** = $sp^3$ ($25\\%$ $s$).',
          'Higher $s$-character increases carbon electronegativity, pulling $\\text{C–H}$ bonding electrons closer to carbon and making $\\text{H}^+$ liberation easier.',
          'Therefore, decreasing order of acidity: **Ethyne $>$ Benzene $>$ *n*-Hexane**.',
          'Because only terminal alkynes possess an $sp$-hybridised $\\equiv\\text{C–H}$ bond with $50\\%$ $s$-character, they release $\\text{H}_2$ with sodium ($2\\text{RC}\\equiv\\text{CH} + 2\\text{Na} \\rightarrow 2\\text{RC}\\equiv\\text{CNa} + \\text{H}_2$), whereas $sp^2$ alkenes and $sp^3$ alkanes are too weakly acidic to react.',
        ],
        equation: '\\text{HC}\\equiv\\text{CH}\\;(sp,\\;50\\%\\,s) > \\text{C}_6\\text{H}_6\\;(sp^2,\\;33.3\\%\\,s) > \\text{C}_6\\text{H}_{14}\\;(sp^3,\\;25\\%\\,s)',
      },
      {
        id: 'c11-9-q6',
        questionNumber: 'NCERT EXERCISE 9.15',
        badgeTag: '★ Top 5 CBSE Conversions',
        question:
          'How will you convert benzene into (i) *p*-nitrobromobenzene, (ii) *m*-nitrochlorobenzene, (iii) *p*-nitrotoluene, (iv) acetophenone, and (v) how will you convert ethyne into benzene?',
        solutionSteps: [
          '(i) **Benzene $\\rightarrow$ *p*-Nitrobromobenzene**: Step 1: $\\text{Br}_2 / \\text{Anhyd. FeBr}_3 \\rightarrow$ Bromobenzene (*o,p*-director). Step 2: $\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4 \\rightarrow$ *p*-Nitrobromobenzene (major, separated from *o*-isomer).',
          '(ii) **Benzene $\\rightarrow$ *m*-Nitrochlorobenzene**: Step 1: $\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4 \\rightarrow$ Nitrobenzene (*meta*-director). Step 2: $\\text{Cl}_2 / \\text{Anhyd. AlCl}_3 \\rightarrow$ *m*-Nitrochlorobenzene.',
          '(iii) **Benzene $\\rightarrow$ *p*-Nitrotoluene**: Step 1: $\\text{CH}_3\\text{Cl} / \\text{Anhyd. AlCl}_3$ (Friedel–Crafts alkylation) $\\rightarrow$ Toluene (*o,p*-director). Step 2: $\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4 \\rightarrow$ *p*-Nitrotoluene.',
          '(iv) **Benzene $\\rightarrow$ Acetophenone**: Direct Friedel–Crafts acylation using $\\text{CH}_3\\text{COCl} / \\text{Anhyd. AlCl}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}$.',
          '(v) **Ethyne $\\rightarrow$ Benzene**: Pass ethyne through a red-hot iron tube at $873\\text{ K}$ ($3\\text{C}_2\\text{H}_2 \\rightarrow \\text{C}_6\\text{H}_6$).',
        ],
        equation: '\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{Br}_2/\\text{FeBr}_3} \\text{C}_6\\text{H}_5\\text{Br} \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4} p\\text{-O}_2\\text{NC}_6\\text{H}_4\\text{Br}',
      },
      {
        id: 'c11-9-q7',
        questionNumber: 'NCERT EXERCISE 9.17 & 9.18',
        badgeTag: '★ High-Yield Exam',
        question:
          'What are the necessary conditions for any system to be aromatic? Explain why benzene is extraordinarily stable though it contains three double bonds.',
        solutionSteps: [
          '**Three Conditions for Aromaticity (Hückel’s Rule)**: (1) The molecule/ion must be **cyclic and planar**; (2) It must have **complete delocalisation** of $\\pi$-electrons around the entire ring; (3) It must contain **$(4n + 2)\\pi$ electrons** ($n = 0, 1, 2...$, i.e., $2, 6, 10, 14\\pi\\ e^-$).',
          '**Why Benzene is Extraordinarily Stable**: All 6 carbon atoms in benzene are $sp^2$ hybridised, each contributing one unhybridised $2p_z$ orbital perpendicular to the ring.',
          'Continuous sideways overlap of all six $2p_z$ orbitals forms two continuous doughnut-shaped electron clouds above and below the ring plane.',
          'This complete $\\pi$-delocalisation lowers benzene’s energy by a huge **resonance energy ($\\approx 150\\text{ kJ mol}^{-1}$)** compared to hypothetical cyclohexatriene, making benzene resist addition and prefer substitution.',
        ],
        equation: '6\\,\\pi\\ e^- = 4(1) + 2 \\implies \\text{Resonance Stabilisation Energy} \\approx 150\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c11-9-q8',
        questionNumber: 'NCERT EXERCISE 9.21',
        badgeTag: '★ Guaranteed 3-Mark Mechanism',
        question:
          'Write the 3-step mechanism of nitration of benzene, and explain why $\\text{–NO}_2$ is *meta*-directing whereas $\\text{–Cl}$ is *ortho/para*-directing yet deactivating.',
        solutionSteps: [
          '**Step 1 (Electrophile Generation)**: $\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightleftharpoons \\text{NO}_2^+\\;(\\text{nitronium ion}) + \\text{H}_3\\text{O}^+ + 2\\text{HSO}_4^-$.',
          '**Step 2 (Arenium Ion Formation — Slow RDS)**: $\\text{NO}_2^+$ attacks the benzene $\\pi$-cloud to form a resonance-stabilised carbocation (arenium ion / $\\sigma$-complex) with one $sp^3$ carbon holding both $\\text{H}$ and $\\text{NO}_2$.',
          '**Step 3 (Proton Loss — Fast)**: $\\text{HSO}_4^-$ abstracts the proton from the $sp^3$ carbon to regenerate $\\text{H}_2\\text{SO}_4$ and restore the aromatic ring as **nitrobenzene** ($\\text{C}_6\\text{H}_5\\text{NO}_2$).',
          '**Directive Influence**: $\\text{–NO}_2$ exerts strong $-R$ and $-I$ effects placing $\\delta^+$ at *ortho* and *para* carbons, leaving *meta* relatively richer (*meta*-directing deactivator). For $\\text{–Cl}$, its **strong $-I$ effect** reduces overall ring electron density (deactivating), while its **$+R$ lone-pair donation** preferentially stabilises the *ortho/para* arenium intermediates (*o,p*-directing).',
        ],
        equation: '\\text{C}_6\\text{H}_6 + \\text{NO}_2^+ \\xrightarrow{\\text{Slow}} [\\text{C}_6\\text{H}_6\\text{NO}_2]^+ \\xrightarrow[-\\text{H}^+]{\\text{Fast}} \\text{C}_6\\text{H}_5\\text{NO}_2',
      },
    ],
    competencyQuestions: [
      {
        id: 'c11-9-cbq1',
        code: 'ASSERTION–REASON · XI-09 · PEROXIDE EFFECT SCOPE',
        scenario:
          'Assertion (A): Addition of $\\text{HBr}$ to propene in the presence of benzoyl peroxide yields 1-bromopropane, whereas addition of $\\text{HCl}$ under identical peroxide conditions still gives 2-chloropropane. Reason (R): The $\\text{H–Cl}$ bond dissociation energy ($430.5\\text{ kJ mol}^{-1}$) is much higher than $\\text{H–Br}$ ($363.7\\text{ kJ mol}^{-1}$), so $\\text{HCl}$ cannot undergo homolytic cleavage to sustain the free-radical chain.',
        question:
          'Choose the correct Assertion–Reason relationship and justify briefly.',
        stepByStepAnalysis: [
          'Assertion (A) is **true**: the Kharash peroxide effect works exclusively with $\\text{HBr}$; $\\text{HCl}$ still follows ionic Markovnikov addition to give 2-chloropropane.',
          'Reason (R) is **true** and directly explains (A): high $\\text{H–Cl}$ bond strength makes the chain-propagation step endothermic, shutting down the free-radical pathway.',
        ],
        finalAnswer:
          '**Both A and R are true, and R is the correct explanation of A**.',
      },
      {
        id: 'c11-9-cbq2',
        code: 'ASSERTION–REASON · XI-09 · HALOGEN PARADOX ON BENZENE',
        scenario:
          'Assertion (A): Chlorobenzene undergoes nitration more slowly than benzene, yet gives *ortho*- and *para*-chloronitrobenzene as major products. Reason (R): The $\\text{–Cl}$ group deactivates the benzene ring through its strong $-I$ inductive effect, while directing incoming electrophiles to *ortho/para* positions through its $+R$ resonance effect.',
        question:
          'Evaluate the Assertion–Reason pair.',
        stepByStepAnalysis: [
          'Assertion (A) is **true**: halobenzenes are less reactive than benzene toward EAS, yet strictly *o,p*-directing.',
          'Reason (R) is **true** and is the exact NCERT explanation: reactivity is controlled by the stronger $-I$ withdrawal, whereas orientation is controlled by $+R$ stabilisation of the *o,p* arenium ions.',
        ],
        finalAnswer:
          '**Both A and R are true, and R is the correct explanation of A**.',
      },
      {
        id: 'c11-9-cbq3',
        code: 'STEREOSELECTIVE REDUCTION · XI-09 · 2 MARKS',
        scenario:
          'But-2-yne ($\\text{CH}_3\\text{–C}\\equiv\\text{C–CH}_3$) is treated separately with: (a) $\\text{H}_2$ over Lindlar’s catalyst (partially deactivated palladised charcoal), and (b) $\\text{Na}$ in liquid $\\text{NH}_3$.',
        question:
          'Identify products (a) and (b), state which has the higher boiling point, and state which has the higher melting point.',
        stepByStepAnalysis: [
          'Product (a) [0.5 Mark]: ***cis*-But-2-ene** (*syn*-addition on Pd surface).',
          'Product (b) [0.5 Mark]: ***trans*-But-2-ene** (*anti*-addition via dissolving-metal reduction).',
          'Physical Comparison [1 Mark]: ***cis*-But-2-ene** has the **higher boiling point** (polar, $\\mu = 0.33\\text{ D}$), whereas ***trans*-But-2-ene** has the **higher melting point** (symmetrical, superior crystal packing).',
        ],
        finalAnswer:
          '(a) *cis*-But-2-ene (higher b.p.); (b) *trans*-But-2-ene (higher m.p.).',
      },
      {
        id: 'c11-9-cbq4',
        code: 'COMPLETE THE REACTIONS · XI-09 · 3 MARKS',
        scenario:
          'Write the major organic product and IUPAC name for each of the following NCERT reactions: (i) $\\text{HC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+}/\\text{H}^+,\\;333\\text{ K}}$ ?  (ii) $\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3 \\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3,\\;773\\text{ K},\\;10\\text{–}20\\text{ atm}}$ ?  (iii) $\\text{C}_6\\text{H}_6 + 3\\text{Cl}_2 \\xrightarrow{\\text{UV},\\;500\\text{ K}}$ ?',
        question:
          'Complete all three equations clearly.',
        stepByStepAnalysis: [
          '(i) [1 Mark] Hydration + tautomerism of ethyne yields **Ethanal** ($\\text{CH}_3\\text{CHO}$).',
          '(ii) [1 Mark] Aromatisation (reforming) of *n*-hexane yields **Benzene** ($\\text{C}_6\\text{H}_6 + 4\\text{H}_2$).',
          '(iii) [1 Mark] Free-radical photochlorination of benzene yields **1,2,3,4,5,6-Hexachlorocyclohexane** ($\\text{C}_6\\text{H}_6\\text{Cl}_6$, BHC / Gammaxane).',
        ],
        finalAnswer:
          '(i) Ethanal ($\\text{CH}_3\\text{CHO}$); (ii) Benzene ($\\text{C}_6\\text{H}_6$); (iii) BHC / Gammaxane ($\\text{C}_6\\text{H}_6\\text{Cl}_6$).',
      },
      {
        id: 'c11-9-cbq5',
        code: 'CASE-BASED QUESTION · XI-09 · OZONOLYSIS, BAEYER’S TEST & ISOMERISM · 4 MARKS',
        scenario:
          'An unsaturated hydrocarbon **X** ($\\text{C}_4\\text{H}_8$) instantaneously decolourises cold dilute alkaline $\\text{KMnO}_4$ (Baeyer’s reagent). Upon reductive ozonolysis ($\\text{O}_3$, then $\\text{Zn/H}_2\\text{O}$), **X** gives **only one single organic product**, ethanal ($\\text{CH}_3\\text{CHO}$). Moreover, **X** exists as two distinct stereoisomers **X₁** (b.p. $277\\text{ K}$) and **X₂** (b.p. $274\\text{ K}$).',
        question:
          '(i) Identify hydrocarbon **X** and write the ozonolysis equation. (ii) What product forms when **X** reacts with Baeyer’s reagent? (iii) Identify **X₁** and **X₂** and state why **X** exhibits geometrical isomerism whereas its position isomer but-1-ene does not.',
        stepByStepAnalysis: [
          '(i) [1.5 Marks] Joining two ethanal fragments ($\\text{CH}_3\\text{CH=O} + \\text{O=CHCH}_3$) gives **But-2-ene** ($\\text{CH}_3\\text{CH=CHCH}_3$). Equation: $\\text{CH}_3\\text{CH=CHCH}_3 \\xrightarrow{\\text{1. O}_3,\\;\\text{2. Zn/H}_2\\text{O}} 2\\text{CH}_3\\text{CHO}$.',
          '(ii) [1 Mark] Cold dilute alkaline $\\text{KMnO}_4$ oxidises but-2-ene to the vicinal diol **Butane-2,3-diol** ($\\text{CH}_3\\text{CH(OH)–CH(OH)CH}_3$) while discharging pink colour.',
          '(iii) [1.5 Marks] **X₁** ($277\\text{ K}$) = ***cis*-But-2-ene**; **X₂** ($274\\text{ K}$) = ***trans*-But-2-ene**. But-2-ene shows geometrical isomerism because each $\\text{C=C}$ carbon carries two different groups ($\\text{–H}$ and $\\text{–CH}_3$), whereas but-1-ene ($\\text{CH}_2\\text{=CHCH}_2\\text{CH}_3$) has two identical $\\text{–H}$ atoms on C-1.',
        ],
        finalAnswer:
          '(i) **X** = But-2-ene; (ii) Butane-2,3-diol; (iii) **X₁** = *cis*-but-2-ene, **X₂** = *trans*-but-2-ene (but-1-ene has two identical H atoms on C-1).',
      },
      {
        id: 'c11-9-cbq6',
        code: 'FRIEDEL–CRAFTS REARRANGEMENT & REACTIVITY · XI-09 · 3 MARKS',
        scenario:
          '(a) Benzene is treated with 1-chloropropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}$) in the presence of anhydrous $\\text{AlCl}_3$. (b) Three monosubstituted benzenes—toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$), benzene ($\\text{C}_6\\text{H}_6$), and nitrobenzene ($\\text{C}_6\\text{H}_5\\text{NO}_2$)—are subjected to nitration.',
        question:
          '(a) Predict the major product of reaction (a) and explain why *n*-propylbenzene is NOT the major product. (b) Arrange the three aromatic rings in decreasing order of reactivity toward electrophilic nitration.',
        stepByStepAnalysis: [
          '(a) [2 Marks] The initial $1^\\circ$ *n*-propyl carbocation ($\\text{CH}_3\\text{CH}_2\\text{CH}_2^+$) undergoes a rapid **1,2-hydride shift** to the far more stable **$2^\\circ$ isopropyl carbocation** ($\\text{CH}_3\\overset{+}{\\text{C}}\\text{HCH}_3$). Attack on benzene therefore gives **isopropylbenzene (cumene)** as the major product!',
          '(b) [1 Mark] Electron-donating $\\text{–CH}_3$ activates the ring ($+I$ / hyperconjugation), whereas electron-withdrawing $\\text{–NO}_2$ ($-R/-I$) strongly deactivates it: **Toluene $>$ Benzene $>$ Nitrobenzene**.',
        ],
        finalAnswer:
          '(a) **Isopropylbenzene (Cumene)** via 1,2-hydride shift from $1^\\circ$ to $2^\\circ$ carbocation; (b) **Toluene $>$ Benzene $>$ Nitrobenzene**.',
      },
    ],
  },
];
