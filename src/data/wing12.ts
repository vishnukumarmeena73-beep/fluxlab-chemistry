import { ChapterData } from '../types/chemistry';

export const WING_12_CHAPTERS: ChapterData[] = [
  {
    id: 'c12-ch1',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 1,
    title: 'Solutions',
    subtitle:
      'Concentration units, Henry’s law, Raoult’s law, azeotropes, four colligative properties, osmosis, and van’t Hoff factor $i$',
    accessionCode: 'ACC. XII.01 · COLLIGATIVE THERMODYNAMICS',
    linkedSpecimenId: 'le-chatelier',
    diagramType: 'raoult-vapor',
    headerMeta: [
      'CBSE Weightage: 7 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      '100% Rationalised NCERT',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    examKeywords: [
      'temperature-independent',
      'temperature-dependent',
      'mole fraction',
      'partial pressure',
      'Henry’s law constant',
      'lower solubility',
      'anoxia',
      'bends',
      'Raoult’s law',
      'ideal solution',
      'positive deviation',
      'negative deviation',
      'minimum-boiling azeotrope',
      'maximum-boiling azeotrope',
      'constant-boiling mixtures',
      'fractional distillation',
      'colligative properties',
      'number of solute particles',
      'non-volatile solute',
      'ebullioscopic constant',
      'cryoscopic constant',
      'osmotic pressure',
      'isotonic',
      'hypertonic',
      'hypotonic',
      'plasmolysis',
      'hemolysis',
      'reverse osmosis',
      'cellulose acetate',
      'semipermeable membrane',
      'abnormal molar mass',
      'van’t Hoff factor',
      'association',
      'dissociation',
      'dimerization',
      'hydrogen bonding',
    ],
    curatorialLead:
      'Why do deep-sea divers breathe helium-diluted air to prevent the bends, and why does sprinkling $\\text{CaCl}_2$ clear highway ice below $0\\,^\\circ\\text{C}$? From Henry’s law to osmotic pressure, the thermodynamics of liquid mixtures depends fundamentally on intermolecular forces and the sheer number of solute particles.',
    sections: [
      // MODULE 01
      {
        heading: '01. Concentration Terms & Temperature Dependence',
        prose: [
          'A binary solution consists of a solvent (the component present in the largest quantity, determining the physical state of the solution) and a solute. Quantitative description of composition relies on six standard NCERT concentration terms, divided strictly by whether they involve solution volume or component mass.',
        ],
        tables: [
          {
            title: 'Master Reference Table · NCERT Concentration Terms, Formulas & Units',
            columns: ['Concentration Term', 'Formula (KaTeX)', 'SI / Common Unit', 'Temp. Dependent?'],
            rows: [
              [
                'Mass Percentage ($w/w$)',
                '$\\frac{\\text{Mass of component}}{\\text{Total mass of solution}} \\times 100$',
                'Dimensionless ($\\%$)',
                'No (mass-based)',
              ],
              [
                'Volume Percentage ($v/v$)',
                '$\\frac{\\text{Volume of component}}{\\text{Total volume of solution}} \\times 100$',
                'Dimensionless ($\\%$)',
                'Yes (volume-based)',
              ],
              [
                'Parts per Million ($\\text{ppm}$)',
                '$\\frac{\\text{No. of parts of component}}{\\text{Total parts of all components}} \\times 10^6$',
                '$\\text{ppm}$ (trace pollutants / water hardness)',
                'No (if $w/w$)',
              ],
              [
                'Mole Fraction ($x$)',
                '$x_A = \\frac{n_A}{n_A + n_B},\\quad x_A + x_B = 1$',
                'Dimensionless',
                'No (temperature-independent)',
              ],
              [
                'Molarity ($M$)',
                '$M = \\frac{\\text{Moles of solute } (n_2)}{\\text{Volume of solution in L } (V)} = \\frac{w_2 \\times 1000}{M_2 \\times V_{\\text{mL}}}$',
                '$\\text{mol L}^{-1}$ ($\\text{M}$)',
                'Yes (temperature-dependent)',
              ],
              [
                'Molality ($m$)',
                '$m = \\frac{\\text{Moles of solute } (n_2)}{\\text{Mass of solvent in kg } (W_1)} = \\frac{w_2 \\times 1000}{M_2 \\times w_1\\text{ (g)}}$',
                '$\\text{mol kg}^{-1}$ ($\\text{m}$)',
                'No (temperature-independent)',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question:
              'Why are Molality ($m$) and Mole Fraction ($x$) preferred over Molarity ($M$) for expressing the concentration of solutions in thermodynamic calculations?',
            points: [
              'Molarity ($M$) is defined per unit volume of solution, and liquid volume expands or contracts with temperature—making $M$ temperature-dependent.',
              'Molality ($m$) and mole fraction ($x$) depend solely on the mass of solute and solvent; since mass does not change with temperature, both $m$ and $x$ are temperature-independent.',
            ],
          },
        ],
        examTraps: [
          {
            title: 'Denominator Trap: Solution Volume vs. Solvent Mass',
            warning:
              'In Board numericals with mass-percent data (e.g., $20\\%\\ w/w\\ \\text{KI}$), students routinely substitute $100\\text{ g}$ (total solution mass) as $w_1$ in molality. Always subtract solute mass first: $w_1 = 100\\text{ g} - w_2$ (mass of pure solvent only).',
          },
        ],
      },

      // MODULE 02
      {
        heading: '02. Solubility of Gases & Henry’s Law',
        prose: [
          'The solubility of a gas in a liquid increases markedly with external pressure and decreases with rising temperature because gas dissolution is an exothermic process ($\\Delta_{\\text{sol}}H < 0$).',
          'At a given pressure, a higher value of Henry’s law constant ($K_H$) implies lower solubility of the gas. Because $K_H$ increases with increase in temperature, gas solubility decreases as temperature rises.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · HENRY’S LAW',
            title: 'Henry’s Law (Partial Pressure–Solubility Relation)',
            body: 'At a constant temperature, the partial pressure of a gas in vapour phase ($p$) is directly proportional to the mole fraction of the gas ($x$) in the solution.',
            equation: 'p = K_H \\cdot x',
            variableLegend: [
              { symbol: 'p', meaning: 'Partial pressure of gas in vapour phase', unit: 'bar or atm' },
              { symbol: 'K_H', meaning: 'Henry’s law constant (gas- & temperature-specific)', unit: 'bar or kbar' },
              { symbol: 'x', meaning: 'Mole fraction of dissolved gas in liquid', unit: 'dimensionless' },
            ],
          },
        ],
        miniCards: {
          heading: 'THREE HIGH-YIELD CBSE BOARD APPLICATIONS OF HENRY’S LAW',
          columns: 3,
          items: [
            {
              badge: 'APPLICATION 01',
              title: 'Carbonated Beverages',
              body: 'Soft-drink and soda-water bottles are sealed under high $\\text{CO}_2$ pressure to increase the solubility of $\\text{CO}_2$ gas in water according to $p = K_H x$.',
              highlight: 'High $p_{\\text{CO}_2} \\implies$ high $x_{\\text{CO}_2}$',
            },
            {
              badge: 'APPLICATION 02',
              title: 'Scuba Divers (“The Bends”)',
              body: 'High underwater pressure dissolves excess $\\text{N}_2$ in blood. On rapid ascent, pressure drops and dissolved $\\text{N}_2$ escapes as painful bubbles blocking capillaries (bends).',
              highlight: 'Tanks diluted with He: $11.7\\%\\ \\text{He},\\ 56.2\\%\\ \\text{N}_2,\\ 32.1\\%\\ \\text{O}_2$',
            },
            {
              badge: 'APPLICATION 03',
              title: 'High-Altitude Anoxia',
              body: 'At high altitudes, the partial pressure of $\\text{O}_2$ is lower than at ground level, reducing dissolved oxygen in blood and tissues so climbers feel weak and unable to think clearly.',
              highlight: 'Low $p_{\\text{O}_2} \\implies$ cerebral anoxia',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why are aquatic species more comfortable in cold water rather than in warm water?',
            points: [
              'For a given gas, Henry’s law constant ($K_H$) increases with increase in temperature ($T$).',
              'Since $x = p / K_H$, a lower $K_H$ in cold water gives higher dissolved $\\text{O}_2$ solubility, providing aquatic organisms with a richer oxygen supply.',
            ],
          },
        ],
      },

      // MODULE 03
      {
        heading: '03. Raoult’s Law, Ideal vs. Non-Ideal Solutions & Azeotropes',
        prose: [
          'For a solution of volatile liquids, Raoult’s law states that the partial vapour pressure of each component is directly proportional to its mole fraction in the solution. When a non-volatile solute is dissolved in a volatile solvent, the total vapour pressure arises solely from the solvent ($p_1 = p_1^\\circ x_1$).',
          'Raoult’s Law as a Special Case of Henry’s Law: Comparing Henry’s law ($p = K_H \\cdot x$) with Raoult’s law ($p_1 = p_1^\\circ \\cdot x_1$) reveals that the partial pressure of the volatile component is directly proportional to its mole fraction in both laws; Raoult’s law simply becomes a special case of Henry’s law when the proportionality constant $K_H$ equals $p_1^\\circ$.',
        ],
        formulaCards: [
          {
            heading: 'RAOULT’S LAW · VOLATILE BINARY MIXTURES & NON-VOLATILE SOLUTES',
            items: [
              {
                label: 'Volatile Liquid–Liquid Solution (Total Vapour Pressure)',
                latex: 'p_1 = p_1^\\circ x_1,\\quad p_2 = p_2^\\circ x_2,\\quad p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2',
                units: 'mm Hg, bar, or atm',
                note: 'Vapour-phase composition via Dalton’s law: $y_1 = p_1 / p_{\\text{total}}$ and $y_2 = p_2 / p_{\\text{total}}$.',
              },
              {
                label: 'Solution Containing a Non-Volatile Solute',
                latex: "p_{\\text{solution}} = p_1 = p_1^\\circ x_1 \\quad \\text{(when } K_H = p_1^\\circ\\text{, Raoult's law is a special case of Henry's law)}",
                units: 'mm Hg, bar, or atm',
              },
            ],
            variableLegend: [
              { symbol: 'p_1^\\circ,\\ p_2^\\circ', meaning: 'Vapour pressures of pure components 1 and 2', unit: 'bar / mm Hg' },
              { symbol: 'x_1,\\ x_2', meaning: 'Mole fractions in the liquid phase', unit: 'dimensionless' },
              { symbol: 'y_1,\\ y_2', meaning: 'Mole fractions in the equilibrium vapour phase', unit: 'dimensionless' },
            ],
          },
        ],
        tables: [
          {
            title: '3-Column Board Comparison · Ideal Solution vs. Positive & Negative Deviations',
            columns: ['Property / Criterion', 'Ideal Solution', 'Positive Deviation', 'Negative Deviation'],
            rows: [
              [
                'Intermolecular Forces',
                '$A\\text{–}B \\approx A\\text{–}A$ and $B\\text{–}B$',
                '$A\\text{–}B < A\\text{–}A,\\ B\\text{–}B$ (weaker forces; easier escape)',
                '$A\\text{–}B > A\\text{–}A,\\ B\\text{–}B$ (stronger forces, e.g., H-bonding)',
              ],
              [
                'Enthalpy of Mixing ($\\Delta_{\\text{mix}}H$)',
                '$\\Delta_{\\text{mix}}H = 0$',
                '$\\Delta_{\\text{mix}}H > 0$ (endothermic)',
                '$\\Delta_{\\text{mix}}H < 0$ (exothermic)',
              ],
              [
                'Volume of Mixing ($\\Delta_{\\text{mix}}V$)',
                '$\\Delta_{\\text{mix}}V = 0$',
                '$\\Delta_{\\text{mix}}V > 0$ (slight expansion)',
                '$\\Delta_{\\text{mix}}V < 0$ (slight contraction)',
              ],
              [
                'Vapour Pressure',
                'Obeys $p_i = p_i^\\circ x_i$ at all compositions',
                '$p_{\\text{obs}} > p_1^\\circ x_1 + p_2^\\circ x_2$ (upward curve)',
                '$p_{\\text{obs}} < p_1^\\circ x_1 + p_2^\\circ x_2$ (downward curve)',
              ],
              [
                'Azeotrope Formed',
                'None (separable by fractional distillation)',
                'Minimum-boiling azeotrope (large deviation)',
                'Maximum-boiling azeotrope (large deviation)',
              ],
              [
                'NCERT Examples',
                '$n$-hexane + $n$-heptane; bromoethane + chloroethane; benzene + toluene',
                'Ethanol + acetone; $\\text{CS}_2$ + acetone; ethanol + water',
                'Chloroform + acetone; $\\text{HNO}_3$ + water; phenol + aniline',
              ],
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · AZEOTROPES',
            title: 'Azeotropes (Constant-Boiling Mixtures)',
            body: 'Binary mixtures having the exact same composition in liquid and vapour phase and boiling at a constant temperature. Because liquid and vapour share identical composition, components cannot be separated by fractional distillation. Minimum-boiling azeotrope: $95\\%$ ethanol + $5\\%$ water by volume (large positive deviation). Maximum-boiling azeotrope: $68\\%\\ \\text{HNO}_3 + 32\\%$ water by mass, b.p. $393.5\\text{ K}$ (large negative deviation).',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question:
              'Why does mixing chloroform ($\\text{CHCl}_3$) and acetone ($\\text{CH}_3\\text{COCH}_3$) exhibit negative deviation from Raoult’s law and release heat?',
            points: [
              'Chloroform forms a new intermolecular hydrogen bond with the carbonyl oxygen of acetone: $\\text{Cl}_3\\text{C–H}\\cdots\\text{O=C(CH}_3)_2$.',
              'Because $A\\text{–}B$ attractions become stronger than pure $A\\text{–}A$ and $B\\text{–}B$ interactions, escaping tendency decreases ($p < p_{\\text{ideal}}$) and mixing is exothermic ($\\Delta_{\\text{mix}}H < 0$).',
            ],
          },
        ],
      },

      // MODULE 04
      {
        heading: '04. The Four Colligative Properties & Osmosis',
        prose: [
          'Adding a non-volatile solute lowers the solvent’s vapour pressure across every temperature (Plate II), which simultaneously raises the boiling point, lowers the freezing point, and generates osmotic pressure across a semipermeable membrane.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · COLLIGATIVE PROPERTIES',
            title: 'Colligative Properties of Dilute Solutions',
            body: 'Properties of dilute solutions containing a non-volatile solute that depend solely on the number of solute particles relative to the total number of particles present in the solution, irrespective of their chemical nature.',
          },
        ],
        formulaCards: [
          {
            heading: 'THE FOUR COLLIGATIVE PROPERTIES & MOLAR MASS ($M_2$) EQUATIONS',
            items: [
              {
                label: '1. Relative Lowering of Vapour Pressure (RLVP)',
                latex: '\\frac{p_1^\\circ - p_1}{p_1^\\circ} = x_2 = \\frac{n_2}{n_1 + n_2} \\approx \\frac{w_2 \\cdot M_1}{M_2 \\cdot w_1}',
                units: 'Dimensionless',
                note: 'Valid for dilute solutions where $n_2 \\ll n_1$.',
              },
              {
                label: '2. Elevation in Boiling Point ($\\Delta T_b = T_b - T_b^\\circ$)',
                latex: '\\Delta T_b = K_b \\cdot m = \\frac{K_b \\cdot w_2 \\cdot 1000}{M_2 \\cdot w_1} \\implies M_2 = \\frac{K_b \\cdot w_2 \\cdot 1000}{\\Delta T_b \\cdot w_1}',
                units: '$\\Delta T_b$ in $\\text{K}$; $K_b$ (ebullioscopic constant) in $\\text{K kg mol}^{-1}$',
                note: 'For water: $K_b = 0.52\\text{ K kg mol}^{-1}$, $T_b^\\circ = 373.15\\text{ K}$.',
              },
              {
                label: '3. Depression in Freezing Point ($\\Delta T_f = T_f^\\circ - T_f$)',
                latex: '\\Delta T_f = K_f \\cdot m = \\frac{K_f \\cdot w_2 \\cdot 1000}{M_2 \\cdot w_1} \\implies M_2 = \\frac{K_f \\cdot w_2 \\cdot 1000}{\\Delta T_f \\cdot w_1}',
                units: '$\\Delta T_f$ in $\\text{K}$; $K_f$ (cryoscopic constant) in $\\text{K kg mol}^{-1}$',
                note: 'For water: $K_f = 1.86\\text{ K kg mol}^{-1}$. Applied in de-icing roads with $\\text{NaCl}/\\text{CaCl}_2$ and ethylene glycol car antifreeze.',
              },
              {
                label: '4. Osmotic Pressure ($\\Pi$)',
                latex: '\\Pi = C R T = \\frac{n_2}{V} R T = \\frac{w_2 R T}{M_2 V} \\implies M_2 = \\frac{w_2 R T}{\\Pi V}',
                units: '$\\Pi$ in $\\text{atm}$ (or $\\text{bar}$); $R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$ or $0.083\\text{ L bar K}^{-1}\\text{ mol}^{-1}$',
              },
            ],
            variableLegend: [
              { symbol: 'w_1,\\ w_2', meaning: 'Mass of solvent (1) and solute (2) in grams', unit: 'g' },
              { symbol: 'M_1,\\ M_2', meaning: 'Molar mass of solvent (1) and solute (2)', unit: 'g mol⁻¹' },
              { symbol: 'V', meaning: 'Volume of solution in litres', unit: 'L' },
              { symbol: 'T', meaning: 'Absolute temperature ($t\\,^\\circ\\text{C} + 273.15$)', unit: 'K' },
            ],
          },
        ],
        miniCards: {
          heading: 'CLINICAL & PRACTICAL OSMOSIS · NCERT HIGH-YIELD CARDS',
          columns: 2,
          items: [
            {
              badge: 'ISOTONIC',
              title: 'Isotonic Solutions ($\\Pi_1 = \\Pi_2$)',
              body: 'Two solutions having the same osmotic pressure at a given temperature undergo zero net osmosis across a semipermeable membrane. Intravenous injections use $0.9\\%\\ (w/v)\\ \\text{NaCl}$ normal saline, isotonic with fluid inside red blood cells (RBCs).',
              highlight: '$0.9\\%\\ (w/v)\\ \\text{NaCl}$ = Safe IV Fluid',
            },
            {
              badge: 'HYPERTONIC',
              title: 'Hypertonic Solution ($> 0.9\\%\\ \\text{NaCl}$)',
              body: 'A solution with higher osmotic pressure than cell sap draws water out of RBCs across the cell membrane, causing the cells to shrink and shrivel—known as plasmolysis (crenation). Same principle preserves pickles in brine.',
              highlight: 'Water exits cell $\\implies$ RBC shrinkage (plasmolysis)',
            },
            {
              badge: 'HYPOTONIC',
              title: 'Hypotonic Solution ($< 0.9\\%\\ \\text{NaCl}$)',
              body: 'A solution with lower osmotic pressure than cell fluid causes water to flow into the RBCs by endosmosis, making the cells swell and eventually burst (hemolysis).',
              highlight: 'Water enters cell $\\implies$ RBC swelling (hemolysis)',
            },
            {
              badge: 'REVERSE OSMOSIS (RO)',
              title: 'Desalination via Reverse Osmosis',
              body: 'Applying external pressure greater than the osmotic pressure ($P_{\\text{applied}} > \\Pi$) on the solution side reverses solvent flow—forcing pure water from seawater across a cellulose acetate semipermeable membrane.',
              highlight: '$P_{\\text{applied}} > \\Pi$ + cellulose acetate membrane',
            },
          ],
        },
      },

      // MODULE 05
      {
        heading: '05. Abnormal Molar Mass & van’t Hoff Factor ($i$)',
        prose: [
          'When ionic solutes dissociate in polar solvents (like $\\text{NaCl}$ in water) or covalent solutes associate in non-polar solvents (like ethanoic or benzoic acid in benzene), the actual number of solute particles differs from the nominal formula count—producing an abnormal molar mass. Jacobus van’t Hoff introduced the factor $i$ to correct all four colligative equations.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · VAN’T HOFF FACTOR',
            title: 'van’t Hoff Factor ($i$) — Three Equivalent Board Forms',
            body: 'The ratio of normal (theoretical) molar mass to abnormal (experimentally observed) molar mass, equivalently expressed via colligative properties or total particle count after equilibrium.',
            equation:
              'i = \\frac{\\text{Normal molar mass}}{\\text{Abnormal molar mass}} = \\frac{\\text{Observed colligative property}}{\\text{Calculated colligative property}} = \\frac{\\text{Total moles after association/dissociation}}{\\text{Moles before association/dissociation}}',
          },
        ],
        tables: [
          {
            title: 'Association ($i < 1$) vs. Dissociation ($i > 1$) · Degree $\\alpha$ & Electrolytes',
            columns: ['Phenomenon', 'Value of $i$', 'Observed $M_2$', 'Degree ($\\alpha$) Formula', 'Classic NCERT Examples'],
            rows: [
              [
                'Association (e.g., dimerization via H-bonding)',
                '$i < 1$ (e.g., $i \\approx 0.5$ for dimer)',
                'Higher than normal (doubles for complete dimer)',
                '$\\alpha = \\frac{i - 1}{\\frac{1}{n} - 1}$',
                '$\\text{CH}_3\\text{COOH}$ or $\\text{C}_6\\text{H}_5\\text{COOH}$ in benzene ($n = 2$)',
              ],
              [
                'Dissociation (strong & weak electrolytes)',
                '$i > 1$',
                'Lower than normal (halves for $1:1$ salt)',
                '$\\alpha = \\frac{i - 1}{n - 1}$',
                '$\\text{NaCl}\\ (i=2)$, $\\text{CaCl}_2\\ (i=3)$, $\\text{K}_2\\text{SO}_4\\ (i=3)$, $\\text{K}_4[\\text{Fe(CN)}_6]\\ (i=5)$',
              ],
              [
                'No association / dissociation',
                '$i = 1$',
                'Normal molar mass',
                '$\\alpha = 0$',
                'Urea, Glucose, Sucrose in water',
              ],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Never Forget $i$ for Electrolytes in Board Numericals!',
            warning:
              'The single most common 1-mark deduction in Class XII Solutions numericals is omitting $i$ when the solute is an ionic salt ($\\text{NaCl},\\ \\text{Na}_2\\text{SO}_4,\\ \\text{CaCl}_2,\\ \\text{K}_2\\text{SO}_4$) or an associating carboxylic acid in benzene. Always write the modified colligative equations first:',
            equations: [
              {
                label: 'Modified Colligative Equations with van’t Hoff Factor $i$',
                latex:
                  '\\frac{p_1^\\circ - p_1}{p_1^\\circ} = i \\cdot x_2, \\qquad \\Delta T_b = i \\cdot K_b \\cdot m, \\qquad \\Delta T_f = i \\cdot K_f \\cdot m, \\qquad \\Pi = i \\cdot C R T',
              },
            ],
          },
        ],
      },
    ],
    deepDives: [
      {
        title: 'Why Osmotic Pressure ($\\Pi = iCRT$) Is Superior for Proteins & Polymers',
        tag: 'BOARD DERIVATION',
        explanation:
          'Unlike $\\Delta T_b$ and $\\Delta T_f$, osmotic pressure is measured around room temperature—preventing thermal denaturation of delicate biomolecules like proteins—and uses Molarity ($C$) instead of molality ($m$). Even for very dilute $10^{-4}\\text{ M}$ macromolecular solutions where $\\Delta T_b$ or $\\Delta T_f$ would be too tiny to measure accurately, $\\Pi$ produces a large, easily measurable hydrostatic pressure head.',
        equations: ['M_2 = \\frac{w_2 R T}{\\Pi V}'],
        keyTakeaway:
          'Osmometry is the gold-standard colligative method for determining the molar masses of proteins, polymers, and macromolecules (frequently tested 2-mark CBSE question).',
      },
    ],
    ncertSolutions: [
      {
        id: 'c12-1-q1',
        questionNumber: 'NCERT Intext 1.5 · Molality, Molarity & Mole Fraction of Aqueous KI',
        question:
          'Calculate (a) molality, (b) molarity, and (c) mole fraction of $\\text{KI}$ if the density of $20\\%\\ (w/w)$ aqueous $\\text{KI}$ is $1.202\\text{ g mL}^{-1}$. (Molar mass of $\\text{KI} = 166\\text{ g mol}^{-1}$.)',
        solutionSteps: [
          'In $100\\text{ g}$ of $20\\%\\ (w/w)$ aqueous $\\text{KI}$ solution: Mass of solute ($\\text{KI}$), $w_2 = 20\\text{ g}$; Mass of solvent ($\\text{H}_2\\text{O}$), $w_1 = 100 - 20 = 80\\text{ g} = 0.080\\text{ kg}$.',
          'Moles of $\\text{KI}$: $n_2 = \\frac{w_2}{M_2} = \\frac{20}{166} = 0.1205\\text{ mol}$. Moles of water: $n_1 = \\frac{80}{18} = 4.444\\text{ mol}$.',
          '(a) Molality: $m = \\frac{n_2}{W_1\\text{ (kg)}} = \\frac{0.1205}{0.080} = 1.51\\text{ mol kg}^{-1}$.',
          '(b) Volume of $100\\text{ g}$ solution: $V = \\frac{\\text{Mass}}{\\text{Density}} = \\frac{100\\text{ g}}{1.202\\text{ g mL}^{-1}} = 83.20\\text{ mL} = 0.0832\\text{ L}$. Therefore, Molarity $M = \\frac{0.1205}{0.0832} = 1.45\\text{ mol L}^{-1}$.',
          '(c) Mole fraction of $\\text{KI}$: $x_{\\text{KI}} = \\frac{n_2}{n_1 + n_2} = \\frac{0.1205}{4.444 + 0.1205} = \\frac{0.1205}{4.5645} = 0.0264$.',
        ],
        equation: 'm = 1.51\\text{ mol kg}^{-1}, \\quad M = 1.45\\text{ mol L}^{-1}, \\quad x_{\\text{KI}} = 0.0264',
      },
      {
        id: 'c12-1-q2',
        questionNumber: 'NCERT Example 1.4 · Henry’s Law Solubility of N₂ Gas in Water',
        question:
          'If $\\text{N}_2$ gas is bubbled through water at $293\\text{ K}$, how many millimoles of $\\text{N}_2$ gas would dissolve in $1\\text{ litre}$ of water? Assume that $\\text{N}_2$ exerts a partial pressure of $0.987\\text{ bar}$. Given that Henry’s law constant $K_H$ for $\\text{N}_2$ at $293\\text{ K}$ is $76.48\\text{ kbar}$.',
        solutionSteps: [
          'Convert $K_H$ into bar: $K_H = 76.48\\text{ kbar} = 76,480\\text{ bar}$. Partial pressure $p_{\\text{N}_2} = 0.987\\text{ bar}$.',
          'Apply Henry’s law ($p = K_H \\cdot x$): $x_{\\text{N}_2} = \\frac{p_{\\text{N}_2}}{K_H} = \\frac{0.987\\text{ bar}}{76,480\\text{ bar}} = 1.29 \\times 10^{-5}$.',
          '$1\\text{ L}$ of water weighs $1000\\text{ g}$, so moles of water $n_{\\text{H}_2\\text{O}} = \\frac{1000\\text{ g}}{18\\text{ g mol}^{-1}} = 55.5\\text{ mol}$.',
          'Since dissolved $n_{\\text{N}_2} \\ll 55.5$: $x_{\\text{N}_2} = \\frac{n_{\\text{N}_2}}{n_{\\text{N}_2} + 55.5} \\approx \\frac{n_{\\text{N}_2}}{55.5}$.',
          'Moles of $\\text{N}_2$ dissolved: $n_{\\text{N}_2} = 1.29 \\times 10^{-5} \\times 55.5 = 7.16 \\times 10^{-4}\\text{ mol} = 0.716\\text{ mmol}$.',
        ],
        equation: 'n_{\\text{N}_2} = 1.29 \\times 10^{-5} \\times 55.5 = 7.16 \\times 10^{-4}\\text{ mol} = 0.716\\text{ mmol}',
      },
      {
        id: 'c12-1-q3',
        questionNumber: 'NCERT Example 1.5 · Raoult’s Law (Chloroform + Dichloromethane)',
        question:
          'Vapour pressures of chloroform ($\\text{CHCl}_3$) and dichloromethane ($\\text{CH}_2\\text{Cl}_2$) at $298\\text{ K}$ are $200\\text{ mm Hg}$ and $415\\text{ mm Hg}$ respectively. Calculate (i) the vapour pressure of the solution prepared by mixing $25.5\\text{ g}$ of $\\text{CHCl}_3$ and $40\\text{ g}$ of $\\text{CH}_2\\text{Cl}_2$ at $298\\text{ K}$, and (ii) the mole fractions of each component in the vapour phase.',
        solutionSteps: [
          'Molar masses: $M(\\text{CHCl}_3) = 119.5\\text{ g mol}^{-1}$ and $M(\\text{CH}_2\\text{Cl}_2) = 85\\text{ g mol}^{-1}$.',
          'Moles: $n(\\text{CHCl}_3) = \\frac{25.5}{119.5} = 0.213\\text{ mol}$; $n(\\text{CH}_2\\text{Cl}_2) = \\frac{40}{85} = 0.471\\text{ mol}$; Total moles $= 0.684\\text{ mol}$.',
          'Liquid-phase mole fractions: $x(\\text{CH}_2\\text{Cl}_2) = \\frac{0.471}{0.684} = 0.688$ and $x(\\text{CHCl}_3) = 1 - 0.688 = 0.312$.',
          '(i) Total vapour pressure: $p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2 = 200 + (415 - 200)(0.688) = 347.9\\text{ mm Hg}$.',
          '(ii) Partial pressure $p(\\text{CH}_2\\text{Cl}_2) = 415 \\times 0.688 = 285.5\\text{ mm Hg} \\implies y(\\text{CH}_2\\text{Cl}_2) = \\frac{285.5}{347.9} = 0.821$ and $y(\\text{CHCl}_3) = 1 - 0.821 = 0.179$.',
        ],
        equation: 'p_{\\text{total}} = 347.9\\text{ mm Hg}, \\quad y_{\\text{CH}_2\\text{Cl}_2} = 0.821, \\quad y_{\\text{CHCl}_3} = 0.179',
      },
      {
        id: 'c12-1-q4',
        questionNumber: 'NCERT Example 1.6 · Relative Lowering of Vapour Pressure (Molar Mass)',
        question:
          'The vapour pressure of pure benzene at a certain temperature is $0.850\\text{ bar}$. A non-volatile, non-electrolyte solid weighing $0.5\\text{ g}$ when added to $39.0\\text{ g}$ of benzene (molar mass $78\\text{ g mol}^{-1}$) lowers the vapour pressure of the solution to $0.845\\text{ bar}$. What is the molar mass of the solid substance?',
        solutionSteps: [
          'Given: $p_1^\\circ = 0.850\\text{ bar}$, $p_1 = 0.845\\text{ bar}$, mass of solute $w_2 = 0.5\\text{ g}$, mass of solvent (benzene) $w_1 = 39.0\\text{ g}$, and $M_1 = 78\\text{ g mol}^{-1}$.',
          'For a dilute solution containing a non-volatile non-electrolyte solute, $\\frac{p_1^\\circ - p_1}{p_1^\\circ} = \\frac{w_2 \\cdot M_1}{M_2 \\cdot w_1}$.',
          'Substitute values: $\\frac{0.850 - 0.845}{0.850} = \\frac{0.5 \\times 78}{M_2 \\times 39.0} \\implies \\frac{0.005}{0.850} = \\frac{1.0}{M_2}$.',
          'Solving for $M_2$: $M_2 = \\frac{0.850}{0.005} = 170\\text{ g mol}^{-1}$.',
        ],
        equation: 'M_2 = \\frac{p_1^\\circ \\cdot w_2 \\cdot M_1}{(p_1^\\circ - p_1) \\cdot w_1} = \\frac{0.850 \\times 0.5 \\times 78}{0.005 \\times 39.0} = 170\\text{ g mol}^{-1}',
      },
      {
        id: 'c12-1-q5',
        questionNumber: 'NCERT Example 1.8 · Boiling Point Elevation & Solute Molar Mass',
        question:
          'The boiling point of benzene is $353.23\\text{ K}$. When $1.80\\text{ g}$ of a non-volatile solute was dissolved in $90\\text{ g}$ of benzene, the boiling point was raised to $354.11\\text{ K}$. Calculate the molar mass of the solute. ($K_b$ for benzene is $2.53\\text{ K kg mol}^{-1}$.)',
        solutionSteps: [
          'Elevation in boiling point: $\\Delta T_b = T_b - T_b^\\circ = 354.11\\text{ K} - 353.23\\text{ K} = 0.88\\text{ K}$.',
          'Given: $w_2 = 1.80\\text{ g}$, $w_1 = 90\\text{ g}$, and $K_b = 2.53\\text{ K kg mol}^{-1}$.',
          'Use the molar mass relation: $M_2 = \\frac{K_b \\cdot w_2 \\cdot 1000}{\\Delta T_b \\cdot w_1}$.',
          'Substitute values: $M_2 = \\frac{2.53 \\times 1.80 \\times 1000}{0.88 \\times 90} = \\frac{4554}{79.2} = 57.5\\text{ g mol}^{-1}$.',
        ],
        equation: '\\Delta T_b = 0.88\\text{ K} \\implies M_2 = \\frac{2.53 \\times 1.80 \\times 1000}{0.88 \\times 90} = 57.5\\text{ g mol}^{-1}',
      },
      {
        id: 'c12-1-q6',
        questionNumber: 'NCERT Example 1.9 · Freezing Point Depression (Ethylene Glycol Antifreeze)',
        question:
          '$45\\text{ g}$ of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, $M = 62\\text{ g mol}^{-1}$) is mixed with $600\\text{ g}$ of water. Calculate (a) the freezing point depression and (b) the freezing point of the solution. ($K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$.)',
        solutionSteps: [
          'Moles of ethylene glycol (non-electrolyte, $i = 1$): $n_2 = \\frac{45\\text{ g}}{62\\text{ g mol}^{-1}} = 0.726\\text{ mol}$.',
          'Mass of water in kg: $W_1 = \\frac{600}{1000} = 0.600\\text{ kg}$.',
          'Molality: $m = \\frac{0.726\\text{ mol}}{0.600\\text{ kg}} = 1.21\\text{ mol kg}^{-1}$.',
          '(a) Freezing point depression: $\\Delta T_f = K_f \\cdot m = 1.86\\text{ K kg mol}^{-1} \\times 1.21\\text{ mol kg}^{-1} = 2.25\\text{ K}$.',
          '(b) Freezing point of aqueous solution: $T_f = T_f^\\circ - \\Delta T_f = 273.15 - 2.25 = 270.90\\text{ K}$ ($-2.25\\,^\\circ\\text{C}$).',
        ],
        equation: '\\Delta T_f = 2.25\\text{ K}, \\qquad T_f = 270.90\\text{ K}',
      },
      {
        id: 'c12-1-q7',
        questionNumber: 'NCERT Ex. 1.40 · Osmotic Pressure of CaCl₂ Solution with van’t Hoff Factor',
        question:
          'Determine the amount of $\\text{CaCl}_2$ ($i = 2.47$) dissolved in $2.5\\text{ litre}$ of water such that its osmotic pressure is $0.75\\text{ atm}$ at $27\\,^\\circ\\text{C}$. (Molar mass of $\\text{CaCl}_2 = 111\\text{ g mol}^{-1}$, $R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$.)',
        solutionSteps: [
          'Given: $\\Pi = 0.75\\text{ atm}$, $V = 2.5\\text{ L}$, $i = 2.47$, $T = 27 + 273 = 300\\text{ K}$, and $M_2(\\text{CaCl}_2) = 40 + 2(35.5) = 111\\text{ g mol}^{-1}$.',
          'Apply modified osmotic pressure equation: $\\Pi = i \\cdot \\frac{n_2}{V} \\cdot R \\cdot T = i \\cdot \\frac{w_2}{M_2 \\cdot V} \\cdot R \\cdot T$.',
          'Rearrange for mass $w_2$: $w_2 = \\frac{\\Pi \\cdot M_2 \\cdot V}{i \\cdot R \\cdot T}$.',
          'Substitute values: $w_2 = \\frac{0.75 \\times 111 \\times 2.5}{2.47 \\times 0.0821 \\times 300} = \\frac{208.125}{60.836} = 3.42\\text{ g}$.',
        ],
        equation: 'w_2 = \\frac{0.75 \\times 111 \\times 2.5}{2.47 \\times 0.0821 \\times 300} = 3.42\\text{ g of } \\text{CaCl}_2',
      },
      {
        id: 'c12-1-q8',
        questionNumber: 'NCERT Example 1.12 · van’t Hoff Factor & Dimerization of Benzoic Acid',
        question:
          '$2\\text{ g}$ of benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$, $M = 122\\text{ g mol}^{-1}$) dissolved in $25\\text{ g}$ of benzene shows a depression in freezing point equal to $1.62\\text{ K}$. Molal depression constant for benzene is $4.9\\text{ K kg mol}^{-1}$. What is the percentage association of acid if it forms a dimer in solution?',
        solutionSteps: [
          'Calculate observed (abnormal) molar mass: $M_{\\text{obs}} = \\frac{K_f \\cdot w_2 \\cdot 1000}{\\Delta T_f \\cdot w_1} = \\frac{4.9 \\times 2 \\times 1000}{1.62 \\times 25} = \\frac{9800}{40.5} = 241.98\\text{ g mol}^{-1}$.',
          'Calculate van’t Hoff factor: $i = \\frac{M_{\\text{normal}}}{M_{\\text{obs}}} = \\frac{122}{241.98} = 0.504$.',
          'For dimerization ($2\\text{C}_6\\text{H}_5\\text{COOH} \\rightleftharpoons (\\text{C}_6\\text{H}_5\\text{COOH})_2$, so $n = 2$), total moles at equilibrium $= 1 - \\alpha + \\frac{\\alpha}{2} = 1 - \\frac{\\alpha}{2} = i$.',
          'Degree of association: $\\alpha = \\frac{i - 1}{\\frac{1}{n} - 1} = 2(1 - i) = 2(1 - 0.504) = 0.992$.',
          'Percentage association $= 0.992 \\times 100 = 99.2\\%$.',
        ],
        equation: 'i = 0.504, \\qquad \\alpha = 2(1 - 0.504) = 0.992 \\;(99.2\\%\\text{ dimerized})',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-1-bp1',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Molarity ($M$) of a solution in liquid state changes with temperature. Reason (R): The volume of a solution changes with change in temperature.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A. (b) Both A and R are true but R is not the correct explanation of A. (c) A is true but R is false. (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Molarity is defined as $M = \\frac{\\text{moles of solute}}{\\text{volume of solution in litres}}$.',
          'Because liquid volume expands upon heating (and contracts on cooling) while moles of solute stay fixed, molarity decreases as temperature increases.',
          'Therefore, both Assertion (A) and Reason (R) are true, and (R) directly explains (A).',
        ],
        finalAnswer: '(a) Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c12-1-bp2',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): A mixture of chloroform and acetone forms a maximum-boiling azeotrope at a specific composition. Reason (R): Chloroform forms hydrogen bonds with acetone, leading to a negative deviation from Raoult’s law.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A. (b) Both A and R are true but R is not the correct explanation of A. (c) A is true but R is false. (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Chloroform ($\\text{CHCl}_3$) forms intermolecular hydrogen bonds with the carbonyl oxygen of acetone, making $A\\text{–}B$ interactions stronger than pure $A\\text{–}A$ and $B\\text{–}B$ forces.',
          'Stronger attractions lower the escaping tendency of molecules (negative deviation: $p < p_{\\text{ideal}}$), so a higher temperature is needed to reach $1\\text{ atm}$ vapour pressure—producing a maximum-boiling azeotrope.',
        ],
        finalAnswer: '(a) Both A and R are true and R is the correct explanation of A.',
      },
      {
        id: 'c12-1-bp3',
        code: 'GIVE REASON · 2 MARKS · CBSE BOARD',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'Two everyday applications of Henry’s law and vapour pressure equilibrium frequently appear together as a 2-mark reasoning pair in CBSE Board examinations.',
        question:
          'Give reasons for the following: (a) Scuba divers use air diluted with helium in their breathing cylinders. (b) Cooking food takes longer at high altitudes in an open vessel.',
        stepByStepAnalysis: [
          '(a) [1 Mark] Underwater pressure is very high, increasing solubility of atmospheric $\\text{N}_2$ in blood (Henry’s law). During ascent, sudden pressure drop releases $\\text{N}_2$ bubbles blocking capillaries (“the bends”). Diluting air with low-solubility Helium ($11.7\\%\\ \\text{He}$) reduces the partial pressure of $\\text{N}_2$ and prevents bends.',
          '(b) [1 Mark] At high altitudes, atmospheric pressure is lower than $1\\text{ atm}$, so water boils at a temperature lower than $373.15\\text{ K}$ ($100\\,^\\circ\\text{C}$). Because less thermal energy is available at the lower boiling point, food takes longer to cook in an open vessel.',
        ],
        finalAnswer:
          '(a) Helium dilution lowers $p_{\\text{N}_2}$ to prevent nitrogen bubble formation (“the bends”); (b) lower atmospheric pressure lowers the boiling point of water.',
      },
      {
        id: 'c12-1-bp4',
        code: 'GIVE REASON · 2 MARKS · CBSE BOARD',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'Osmotic pressure is uniquely suited to biological systems, from protein molar mass measurements to food preservation.',
        question:
          'Account for the following: (a) Measurement of osmotic pressure is preferred over elevation in boiling point for determining the molar mass of proteins. (b) A raw mango shrivels when placed in concentrated salt water (brine).',
        stepByStepAnalysis: [
          '(a) [1 Mark] Osmotic pressure is measured near room temperature (so proteins do not denature, unlike boiling-point methods) and produces a large, accurately measurable pressure even for dilute macromolecular solutions.',
          '(b) [1 Mark] Concentrated salt water is hypertonic relative to the cell sap inside the mango; water moves out of the mango cells into the brine by exosmosis across the semipermeable cell membranes, causing the mango to shrivel.',
        ],
        finalAnswer:
          '(a) Room-temperature measurement avoids protein denaturation and yields high precision at low concentration; (b) water leaves the mango into hypertonic brine by osmosis.',
      },
      {
        id: 'c12-1-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · CLINICAL OSMOSIS & RO',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'In hospital intravenous therapy, the osmotic pressure of the fluid inside human red blood cells (RBCs) matches that of a $0.9\\%\\ (w/v)\\ \\text{NaCl}$ aqueous solution (normal saline). Meanwhile, coastal desalination plants purify seawater using semipermeable cellulose acetate membranes under high hydraulic pressure.',
        question:
          '(i) What happens to human RBCs if they are inadvertently suspended in (a) $1.5\\%\\ (w/v)\\ \\text{NaCl}$ and (b) $0.4\\%\\ (w/v)\\ \\text{NaCl}$? [2 Marks] (ii) Define isotonic solutions. [1 Mark] (iii) State the pressure condition required for desalination of seawater via reverse osmosis. [1 Mark]',
        stepByStepAnalysis: [
          '(i)(a) [1 Mark] $1.5\\%\\ (w/v)\\ \\text{NaCl}$ is hypertonic compared to RBC fluid ($0.9\\%$): water flows out of the RBCs, causing them to shrink (plasmolysis).',
          '(i)(b) [1 Mark] $0.4\\%\\ (w/v)\\ \\text{NaCl}$ is hypotonic: water flows into the RBCs, causing them to swell and potentially burst (hemolysis).',
          '(ii) [1 Mark] Solutions having the same osmotic pressure at a given temperature are called isotonic solutions (no net osmosis occurs between them).',
          '(iii) [1 Mark] External pressure greater than the osmotic pressure of seawater ($P_{\\text{applied}} > \\Pi$) must be applied on the seawater side to force pure water through the cellulose acetate membrane.',
        ],
        finalAnswer:
          '(i)(a) RBCs shrink (hypertonic); (i)(b) RBCs swell/burst (hypotonic); (ii) Solutions with equal $\\Pi$ at the same $T$; (iii) $P_{\\text{applied}} > \\Pi$.',
      },
      {
        id: 'c12-1-bp6',
        code: 'BOARD NUMERICAL · 3 MARKS · VAN’T HOFF DISSOCIATION',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'Magnesium chloride ($\\text{MgCl}_2$, molar mass $= 95\\text{ g mol}^{-1}$) is a strong electrolyte used for de-icing winter highways. An aqueous sample is prepared by dissolving $0.95\\text{ g}$ of $\\text{MgCl}_2$ in $100\\text{ g}$ of pure water ($K_f = 1.86\\text{ K kg mol}^{-1}$).',
        question:
          'Calculate the freezing point of this solution assuming $\\text{MgCl}_2$ undergoes $80\\%$ dissociation in water. (Freezing point of pure water $T_f^\\circ = 273.15\\text{ K}$.)',
        stepByStepAnalysis: [
          'Step 1 [1 Mark — van’t Hoff Factor]: $\\text{MgCl}_2(aq) \\rightleftharpoons \\text{Mg}^{2+}(aq) + 2\\text{Cl}^-(aq) \\implies n = 3$ ions. With $\\alpha = 0.80$: $i = 1 + (n - 1)\\alpha = 1 + (3 - 1)(0.80) = 2.60$.',
          'Step 2 [1 Mark — Molality]: $n_2 = \\frac{0.95\\text{ g}}{95\\text{ g mol}^{-1}} = 0.01\\text{ mol}$; $W_1 = 0.100\\text{ kg}$; $m = \\frac{0.01}{0.100} = 0.10\\text{ mol kg}^{-1}$.',
          'Step 3 [1 Mark — $\\Delta T_f$ & $T_f$]: $\\Delta T_f = i \\cdot K_f \\cdot m = 2.60 \\times 1.86 \\times 0.10 = 0.484\\text{ K}$. Therefore, $T_f = 273.15 - 0.484 = 272.67\\text{ K}$ ($-0.484\\,^\\circ\\text{C}$).',
        ],
        finalAnswer: '$i = 2.60$; $\\Delta T_f = 0.484\\text{ K}$; Freezing point $T_f = 272.67\\text{ K}$ ($-0.484\\,^\\circ\\text{C}$).',
        equation: 'i = 1 + 2(0.80) = 2.60 \\implies \\Delta T_f = 2.60 \\times 1.86 \\times 0.10 = 0.484\\text{ K}',
      },
    ],
  },
  {
    id: 'c12-ch2',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 2,
    title: 'Electrochemistry',
    subtitle:
      'Galvanic cells, SHE, Nernst equation, Gibbs energy & equilibrium constant, conductivity & Kohlrausch’s law, Faraday’s electrolysis, commercial batteries, fuel cells, and corrosion',
    accessionCode: 'ACC. XII.02 · ELECTROCHEMICAL POTENTIALS',
    linkedSpecimenId: 'galvanic-cell',
    diagramType: 'galvanic-cell-diagram',
    headerMeta: [
      'CBSE Weightage: 9 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'Nernst, Kohlrausch & Faraday Labs',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'Galvanic cells harvest the Gibbs free energy of spontaneous redox reactions as electrical work, whereas electrolytic cells drive non-spontaneous transformations with external voltage. Carrying 9 marks in CBSE Board examinations, Electrochemistry unites Nernst potentials, Kohlrausch’s ion migration, Faraday’s stoichiometry, and clean energy cells.',
    sections: [
      {
        heading: '01. Galvanic Cells, Cell Representation, SHE & $E^\\circ_{\\text{cell}}$',
        prose: [
          'An electrochemical (Galvanic or Voltaic) cell converts the chemical energy of a spontaneous redox reaction ($\\Delta_r G < 0$) directly into electrical energy. In the classic Daniell cell, a Zinc rod immersed in $1\\text{ M }\\text{ZnSO}_4(aq)$ undergoes oxidation while a Copper rod immersed in $1\\text{ M }\\text{CuSO}_4(aq)$ undergoes reduction, generating a standard EMF of $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ at $298\\text{ K}$.',
          'Because the absolute potential of an individual half-cell cannot be measured in isolation, IUPAC assigns the Standard Hydrogen Electrode (SHE) an exact reference potential of $0.00\\text{ V}$ at all temperatures and ranks every redox couple in the Electrochemical Series by its standard reduction potential ($E^\\circ$).',
        ],
        definitionPlacards: [
          {
            label: 'IUPAC CONVENTION · LOAN RULE',
            title: 'Galvanic Cell Polarity, Cell Notation & Functions of Salt Bridge',
            body: 'Remember LOAN: Left · Oxidation · Anode · Negative. In IUPAC notation, a single vertical bar ($\\mid$) separates phase boundaries and a double vertical bar ($\\parallel$) denotes the salt bridge (inert $\\text{KCl}/\\text{KNO}_3$ in agar-agar). Two Board Functions of a Salt Bridge: (1) completes the internal electrical circuit by allowing ion migration; (2) maintains electrical neutrality in both half-cell solutions (preventing liquid-junction potential build-up).',
            equation: '\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq,\\;1\\text{ M}) \\parallel \\text{Cu}^{2+}(aq,\\;1\\text{ M}) \\mid \\text{Cu}(s), \\qquad E^\\circ_{\\text{cell}} = +1.10\\text{ V}',
          },
          {
            label: 'PRIMARY REFERENCE · 298 K',
            title: 'Standard Hydrogen Electrode (SHE)',
            body: 'Consists of a platinised platinum electrode coated with platinum black, dipped in $1\\text{ M }\\text{H}^+(aq)$ solution while pure $\\text{H}_2(g)$ is bubbled at $1\\text{ bar}$ pressure. Assigned $E^\\circ(\\text{H}^+/\\text{H}_2) = 0.00\\text{ V}$ by convention; acts as anode or cathode depending on the paired half-cell.',
            equation: '\\text{Pt}(s) \\mid \\text{H}_2(g,\\;1\\text{ bar}) \\mid \\text{H}^+(aq,\\;1\\text{ M}), \\qquad \\text{H}^+(aq) + e^- \\rightleftharpoons \\dfrac{1}{2}\\text{H}_2(g)',
          },
        ],
        miniCards: {
          heading: 'Electrochemical Series · High-Yield Board Deduction Rules',
          columns: 2,
          items: [
            {
              badge: 'HIGHEST E° · +2.87 V',
              title: 'Stronger Oxidising Agent ($\\text{F}_2$)',
              body: 'Higher (more positive) standard reduction potential $E^\\circ$ means greater tendency of the oxidised species to gain electrons and get reduced—making it a stronger oxidising agent.',
              highlight: 'F₂ (+2.87 V) is the strongest oxidising agent',
            },
            {
              badge: 'LOWEST E° · −3.05 V',
              title: 'Stronger Reducing Agent ($\\text{Li}$)',
              body: 'Lower (more negative) standard reduction potential $E^\\circ$ means greater tendency of the reduced metal to lose electrons and get oxidised—making it a stronger reducing agent.',
              highlight: 'Li (−3.05 V) is the strongest reducing agent',
            },
          ],
        },
      },
      {
        heading: '02. Nernst Equation, Equilibrium Constant ($K_c$) & Gibbs Energy ($\\Delta_r G^\\circ$)',
        prose: [
          'Standard potentials apply strictly when every aqueous ion has unit molarity ($1\\text{ M}$) and gases are at $1\\text{ bar}$. For any non-standard concentration at temperature $T$, the Nernst equation links the observed cell EMF ($E_{\\text{cell}}$) to the standard EMF ($E^\\circ_{\\text{cell}}$) and the reaction quotient ($Q$).',
          'As a galvanic cell discharges, reactant ions deplete and product ions accumulate until dynamic equilibrium is reached ($E_{\\text{cell}} = 0$ and $Q = K_c$). Simultaneously, the maximum useful electrical work extracted equals the decrease in Gibbs free energy ($\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}$).',
        ],
        formulaCards: [
          {
            heading: 'Core Board Equations · Nernst, Equilibrium Constant & Gibbs Energy',
            items: [
              {
                label: 'Standard Cell Potential (Reduction Potentials)',
                latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = E^\\circ_{\\text{right}} - E^\\circ_{\\text{left}}',
                units: 'V',
              },
              {
                label: 'Nernst Equation at 298 K',
                latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log\\dfrac{[\\text{Products}]}{[\\text{Reactants}]}',
                units: 'V',
                note: 'Exact factor at 298 K: 2.303RT/F = 0.0591 V (NCERT uses 0.059 V)',
              },
              {
                label: 'Equilibrium Constant at 298 K (Ecell = 0)',
                latex: 'E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log K_c \\implies \\log K_c = \\dfrac{n\\, E^\\circ_{\\text{cell}}}{0.059}',
                units: 'Dimensionless',
              },
              {
                label: 'Standard Gibbs Energy Change',
                latex: '\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -2.303 R T \\log K_c',
                units: 'J mol⁻¹ (divide by 1000 for kJ mol⁻¹)',
                note: 'F = 96487 C mol⁻¹ ≈ 96500 C mol⁻¹; spontaneous when E°cell > 0 and ΔrG° < 0',
              },
            ],
            variableLegend: [
              { symbol: 'n', meaning: 'Number of moles of electrons transferred in the balanced cell reaction' },
              { symbol: 'F', meaning: 'Faraday constant ($96487 \\approx 96500\\text{ C mol}^{-1}$)' },
              { symbol: 'K_c', meaning: 'Equilibrium constant of the cell reaction' },
              { symbol: '\\Delta_r G^\\circ', meaning: 'Standard Gibbs energy change (extensive property)' },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Critical Board Exam Trap · Pure Solids in $Q$ & Intensive vs. Extensive Property',
            warning:
              '(1) Never include pure solids (e.g., $\\text{Zn}(s), \\text{Ag}(s)$) or pure liquids in the Nernst reaction quotient $Q$—their active mass is unity ($1$). (2) NEVER multiply $E^\\circ$ by a stoichiometric coefficient when balancing half-cell electrons: electrode potential $E^\\circ$ is an intensive property, whereas $\\Delta_r G^\\circ = -n F E^\\circ$ is an extensive property (so combine half-reactions via $\\Delta_r G^\\circ$, never by adding $E^\\circ$ directly when $n$ differs!).',
            equations: [
              {
                label: 'Correct Nernst Form for Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s) (n = 2)',
                latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Ag}^+]^2}',
              },
            ],
          },
        ],
      },
      {
        heading: '03. Conductance, Conductivity ($\\kappa$), Molar Conductivity ($\\Lambda_m$) & Kohlrausch’s Law',
        prose: [
          'Unlike metallic conductors where electrons carry charge, electrolytic solutions conduct electricity via mobile hydrated cations and anions. Measuring the resistance ($R$) of an ionic solution inside a conductivity cell of fixed cell constant ($G^* = l/A$) yields its specific conductivity ($\\kappa$) and molar conductivity ($\\Lambda_m$).',
          'While $\\Lambda_m^\\circ$ (limiting molar conductivity at infinite dilution, $c \\to 0$) of strong electrolytes like $\\text{KCl}$ is read directly from the y-intercept of a linear $\\Lambda_m$ vs. $\\sqrt{c}$ plot, weak electrolytes like $\\text{CH}_3\\text{COOH}$ curve sharply upward as $\\alpha \\to 1$ and require Kohlrausch’s Law.',
        ],
        formulaCards: [
          {
            heading: 'Electrolytic Conductance, Kohlrausch’s Law & Weak Electrolyte $K_a$',
            items: [
              {
                label: 'Resistance, Resistivity & Cell Constant',
                latex: 'R = \\rho\\dfrac{l}{A}, \\qquad G^* = \\dfrac{l}{A} = R \\cdot \\kappa',
                units: 'R: Ω · ρ: Ω cm · G*: cm⁻¹ · κ: S cm⁻¹',
              },
              {
                label: 'Molar Conductivity (CGS / NCERT Standard)',
                latex: '\\Lambda_m = \\dfrac{\\kappa \\times 1000}{M}',
                units: 'S cm² mol⁻¹ (with κ in S cm⁻¹ and M in mol L⁻¹)',
              },
              {
                label: 'Kohlrausch’s Law Application (Acetic Acid)',
                latex: '\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})',
                units: 'S cm² mol⁻¹',
              },
              {
                label: 'Degree of Dissociation & Dissociation Constant',
                latex: '\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}',
                units: 'α: dimensionless · Ka: mol L⁻¹',
              },
            ],
            variableLegend: [
              { symbol: '\\kappa', meaning: 'Specific conductivity ($1/\\rho$, conductance of $1\\text{ cm}^3$ solution)' },
              { symbol: '\\Lambda_m', meaning: 'Molar conductivity of solution containing $1\\text{ mol}$ electrolyte' },
              { symbol: '\\Lambda_m^\\circ', meaning: 'Limiting molar conductivity at zero concentration ($c \\to 0$)' },
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'NCERT STATEMENT · KOHLRAUSCH’S LAW',
            title: 'Kohlrausch’s Law of Independent Migration of Ions',
            body: 'Limiting molar conductivity of an electrolyte can be represented as the sum of the individual contributions of the anion and cation of the electrolyte at infinite dilution (where inter-ionic attractions vanish completely).',
            equation: '\\Lambda_m^\\circ(\\text{A}_x\\text{B}_y) = x\\,\\lambda^\\circ(\\text{A}^{y+}) + y\\,\\lambda^\\circ(\\text{B}^{x-})',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS · GUARANTEED',
            question: 'Why does conductivity ($\\kappa$) decrease with dilution, while molar conductivity ($\\Lambda_m$) increases on dilution?',
            points: [
              'Conductivity ($\\kappa$) is the conductance of all ions present in unit volume ($1\\text{ cm}^3$) of solution. Upon dilution, the number of current-carrying ions per unit volume decreases, so $\\kappa$ always decreases for both strong and weak electrolytes.',
              'Molar conductivity ($\\Lambda_m = \\kappa \\cdot V$) is the conductance of the total volume $V$ containing $1\\text{ mole}$ of electrolyte. On dilution, the increase in volume $V$ far outweighs the decrease in $\\kappa$—and for weak electrolytes, degree of dissociation ($\\alpha$) also rises sharply—so $\\Lambda_m$ increases.',
            ],
          },
        ],
      },
      {
        heading: '04. Electrolytic Cells, Faraday’s Laws & Products of Electrolysis',
        prose: [
          'In an electrolytic cell, an external DC power supply forces a non-spontaneous redox reaction to occur (note polarity: Anode is positive, Cathode is negative—oxidation STILL occurs at the anode and reduction at the cathode). Michael Faraday established two exact quantitative laws governing the mass of substance deposited or liberated at each electrode.',
          'When multiple competing ions and water molecules are present in an aqueous solution, the species with the higher standard reduction potential ($E^\\circ$) is preferentially reduced at the cathode, while the species with the lower reduction potential is oxidised at the anode—unless kinetic overpotential shifts the anode product.',
        ],
        formulaCards: [
          {
            heading: 'Faraday’s Quantitative Laws of Electrolysis',
            items: [
              {
                label: 'Faraday’s First Law (Mass Deposited ∝ Charge Q = It)',
                latex: 'w = Z \\cdot I \\cdot t = \\dfrac{M \\cdot I \\cdot t}{n \\cdot F}',
                units: 'w: g · I: A · t: s · F = 96500 C mol⁻¹',
                note: '1 Faraday (96500 C) = charge carried by 1 mole of electrons; deposits 1 gram-equivalent',
              },
              {
                label: 'Faraday’s Second Law (Electrolytic Cells Connected in Series)',
                latex: '\\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2} = \\dfrac{M_1 / n_1}{M_2 / n_2}',
                note: 'Equal quantity of electricity Q passes through all cells in series',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'High-Yield CBSE Board Table · Products of Electrolysis',
            columns: ['Electrolyte', 'Electrodes', 'Cathode Product (Reduction)', 'Anode Product (Oxidation)'],
            rows: [
              ['Molten $\\text{NaCl}$', 'Inert ($\\text{Pt}$)', '$\\text{Na}(l)$ metal', '$\\text{Cl}_2(g)$ gas'],
              [
                'Aqueous $\\text{NaCl}$ (Brine)',
                'Inert ($\\text{Pt}$)',
                '$\\text{H}_2(g)$ ($\\text{H}_2\\text{O}$ reduced over $\\text{Na}^+$)',
                '$\\text{Cl}_2(g)$ (preferred over $\\text{O}_2$ due to overpotential of $\\text{O}_2$)',
              ],
              ['Aqueous $\\text{CuSO}_4$', 'Inert ($\\text{Pt}$)', '$\\text{Cu}(s)$ metal', '$\\text{O}_2(g)$ gas (oxidation of $\\text{H}_2\\text{O}$)'],
              ['Aqueous $\\text{CuSO}_4$', 'Active ($\\text{Cu}$)', '$\\text{Cu}(s)$ deposited', '$\\text{Cu}(s)$ dissolves as $\\text{Cu}^{2+}(aq)$'],
              [
                'Aqueous $\\text{AgNO}_3$',
                '$\\text{Pt}$ vs. $\\text{Ag}$',
                '$\\text{Ag}(s)$ deposited in both cases',
                'With $\\text{Pt}$: $\\text{O}_2(g)$ liberated; With $\\text{Ag}$: $\\text{Ag}(s)$ dissolves as $\\text{Ag}^+(aq)$',
              ],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Board Favourite Reasoning · Why Aqueous $\\text{NaCl}$ Gives $\\text{Cl}_2(g)$ Instead of $\\text{O}_2(g)$',
            warning:
              'Thermodynamically, oxidation of water ($E^\\circ = +1.23\\text{ V}$) has a lower $E^\\circ$ than oxidation of $\\text{Cl}^-$ ($E^\\circ = +1.36\\text{ V}$). However, liberating $\\text{O}_2$ at a platinum anode is kinetically slow and requires extra voltage called overpotential (overvoltage), so $\\text{Cl}^-$ is oxidised preferentially to $\\text{Cl}_2(g)$!',
          },
        ],
      },
      {
        heading: '05. Commercial Batteries, $\\text{H}_2\\text{–O}_2$ Fuel Cell & Corrosion',
        prose: [
          'Commercial batteries are practical galvanic cells grouped into primary cells (non-rechargeable, reaction occurs once—such as the Dry Cell and Mercury Cell), secondary cells (rechargeable by reversing current—such as the Lead Storage Battery and Nickel–Cadmium cell), and fuel cells (converting combustion energy of fuels like $\\text{H}_2$ directly into electricity continuously).',
          'Corrosion—most notably the rusting of iron—is itself a miniature spontaneous electrochemical cell formed when moisture containing dissolved $\\text{CO}_2$ acts as an electrolyte across iron surfaces.',
        ],
        tables: [
          {
            title: '4-Battery CBSE Board Master Reference Table',
            columns: ['Cell / Battery', 'Type & Voltage', 'Anode (Oxidation)', 'Cathode (Reduction) & Electrolyte'],
            rows: [
              [
                'Dry Cell (Leclanché)',
                'Primary ($\\approx 1.5\\text{ V}$)',
                'Zinc container ($\\text{Zn} \\to \\text{Zn}^{2+} + 2e^-$)',
                'Graphite rod + $\\text{MnO}_2$ + carbon; Moist $\\text{NH}_4\\text{Cl} + \\text{ZnCl}_2$ paste',
              ],
              [
                'Mercury Cell',
                'Primary (Constant $1.35\\text{ V}$)',
                '$\\text{Zn–Hg}$ amalgam',
                '$\\text{HgO} + \\text{C}$ paste; Moist $\\text{KOH} + \\text{ZnO}$ electrolyte',
              ],
              [
                'Lead Storage Battery',
                'Secondary ($2\\text{ V}$/cell; $12\\text{ V}$ pack)',
                'Lead grid ($\\text{Pb}$)',
                'Lead grid packed with $\\text{PbO}_2$; $38\\%$ aqueous $\\text{H}_2\\text{SO}_4$ electrolyte',
              ],
              [
                '$\\text{H}_2\\text{–O}_2$ Fuel Cell',
                'Fuel Cell ($\\approx 70\\%$ efficiency)',
                'Porous carbon + $\\text{Pt/Pd}$ catalyst ($\\text{H}_2$ gas)',
                'Porous carbon + catalyst ($\\text{O}_2$ gas); Conc. aqueous $\\text{NaOH/KOH}$ (Apollo spacecraft)',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS · HIGHLY REPEATED',
            question: 'Why does a Mercury cell provide a constant voltage ($1.35\\text{ V}$) throughout its working life?',
            points: [
              'The overall cell reaction is $\\text{Zn(Hg)} + \\text{HgO}(s) \\longrightarrow \\text{ZnO}(s) + \\text{Hg}(l)$.',
              'Because the overall reaction involves NO ion in solution whose concentration changes during its lifetime, the Nernst log term remains unchanged and cell potential stays constant at $1.35\\text{ V}$.',
            ],
          },
        ],
        equations: [
          {
            label: 'Lead Storage Battery — Complete Discharging Reaction (Reverses on Recharging)',
            latex: '\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\xrightleftharpoons[\\text{Recharging}]{\\text{Discharging}} 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)',
          },
          {
            label: 'H₂–O₂ Fuel Cell — Anode & Cathode Half-Reactions (Alkaline Electrolyte)',
            latex: '\\text{Anode: } 2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\longrightarrow 4\\text{H}_2\\text{O}(l) + 4e^- \\quad|\\quad \\text{Cathode: } \\text{O}_2(g) + 2\\text{H}_2\\text{O}(l) + 4e^- \\longrightarrow 4\\text{OH}^-(aq)',
          },
          {
            label: 'Electrochemical Theory of Corrosion (Rusting of Iron)',
            latex: '\\text{Anode: } 2\\text{Fe}(s) \\longrightarrow 2\\text{Fe}^{2+}(aq) + 4e^- \\quad|\\quad \\text{Cathode: } \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\longrightarrow 2\\text{H}_2\\text{O}(l)',
          },
          {
            label: 'Atmospheric Oxidation of Fe²⁺ to Hydrated Ferric Oxide (Rust)',
            latex: '4\\text{Fe}^{2+}(aq) + \\text{O}_2(g) + (4 + 2x)\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}(s) + 8\\text{H}^+(aq)',
          },
        ],
        keyTerms: [
          {
            term: 'Sacrificial Protection (Cathodic Protection)',
            definition:
              'Coating or connecting iron with a more electropositive (more negative $E^\\circ$) metal such as Zinc (galvanisation) or Magnesium blocks. The sacrificial metal oxidises preferentially, keeping iron protected as the cathode.',
          },
          {
            term: 'Advantages of $\\text{H}_2\\text{–O}_2$ Fuel Cell',
            definition:
              '(1) High thermodynamic efficiency ($\\approx 70\\%$ vs. $\\approx 40\\%$ for thermal power plants); (2) Pollution-free (only product is pure water, drunk by Apollo astronauts); (3) Runs continuously as long as reactants are supplied.',
          },
        ],
      },
    ],
    confusedTermPairs: [
      {
        termA: '$E^\\circ_{\\text{cell}}$ (Intensive)',
        termB: '$\\Delta_r G^\\circ$ (Extensive)',
        distinction:
          'Standard electrode potential $E^\\circ$ is independent of the number of electrons balanced (never multiply $E^\\circ$ by $2$). Gibbs energy $\\Delta_r G^\\circ = -n F E^\\circ$ scales directly with $n$ and MUST be used when combining half-reactions with different electron counts.',
      },
      {
        termA: 'Conductivity ($\\kappa$)',
        termB: 'Molar Conductivity ($\\Lambda_m$)',
        distinction:
          '$\\kappa$ (unit $\\text{S cm}^{-1}$) measures conductance per $1\\text{ cm}^3$ and DECREASES on dilution as ions per unit volume drop. $\\Lambda_m = 1000\\kappa / M$ (unit $\\text{S cm}^2\\text{ mol}^{-1}$) measures conductance of $1\\text{ mole}$ of electrolyte and INCREASES on dilution.',
      },
      {
        termA: 'Galvanic Cell ($E_{\\text{ext}} < 1.1\\text{ V}$)',
        termB: 'Electrolytic Cell ($E_{\\text{ext}} > 1.1\\text{ V}$)',
        distinction:
          'Galvanic cells convert spontaneous redox energy ($\\Delta G < 0$) to electricity with Anode $(-)$ and Cathode $(+)$. Electrolytic cells consume external DC power ($\\Delta G > 0$) with Anode $(+)$ and Cathode $(-)$—yet oxidation ALWAYS occurs at the anode.',
      },
      {
        termA: 'Primary Battery',
        termB: 'Secondary Battery',
        distinction:
          'Primary cells (Dry cell, Mercury cell) undergo irreversible redox and become dead once reactants are consumed. Secondary cells (Lead storage, $\\text{Ni–Cd}$) can be recharged repeatedly by passing opposing external DC current.',
      },
    ],
    examinerChecklist: [
      'Always write the balanced redox equation first to confirm the exact value of $n$ before substituting into the Nernst equation or $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}$.',
      'Check powers in the Nernst quotient $Q$: for $\\text{Mg} + 2\\text{Ag}^+ \\to \\text{Mg}^{2+} + 2\\text{Ag}$, write $[\\text{Ag}^+]^2$ in the denominator—never omit stoichiometric exponents or include solids.',
      'Convert time from minutes/hours to seconds ($t$ in $\\text{s}$) before applying Faraday’s law $w = M I t / (n F)$, and state SI units ($\\text{V}, \\text{kJ mol}^{-1}, \\text{S cm}^{-1}, \\text{S cm}^2\\text{ mol}^{-1}, \\text{g}$) in every final answer.',
      'For Conductivity vs. Molar Conductivity on dilution, mention BOTH “number of ions per unit volume decreases” ($\\kappa$) and “volume containing $1\\text{ mol}$ increases / degree of dissociation $\\alpha$ rises” ($\\Lambda_m$).',
      'For Mercury cell constant voltage ($1.35\\text{ V}$), quote the exact overall reaction $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$ and state “no ion in solution whose concentration changes”.',
      'For Lead Storage Battery, remember that $\\text{H}_2\\text{SO}_4$ is consumed during discharging (acid density falls) and regenerated during recharging.',
    ],
    examKeywords: [
      'LOAN',
      'salt bridge',
      'electrical neutrality',
      'Standard Hydrogen Electrode',
      'oxidising agent',
      'reducing agent',
      'Nernst equation',
      'intensive property',
      'extensive property',
      'conductivity',
      'molar conductivity',
      'limiting molar conductivity',
      'Kohlrausch’s Law',
      'degree of dissociation',
      'Faraday’s First Law',
      'Faraday’s Second Law',
      'overpotential',
      'Mercury cell',
      'constant voltage',
      'Lead Storage Battery',
      'Fuel Cell',
      'Apollo',
      'corrosion',
      'sacrificial protection',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · CLASS XII CH. 2',
      tabLabel: 'Exam Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Galvanic cell ($\\Delta G < 0$, LOAN: Left-Oxidation-Anode-Negative) converts chemical energy to electricity; $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ with SHE $= 0.00\\text{ V}$.',
        'Nernst equation at $298\\text{ K}$: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log Q$; at equilibrium $E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log K_c$ and $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}$.',
        'On dilution, $\\kappa$ decreases (fewer ions per unit volume) while $\\Lambda_m = 1000\\kappa / M$ increases; Kohlrausch’s Law determines $\\Lambda_m^\\circ$, $\\alpha = \\Lambda_m/\\Lambda_m^\\circ$, and $K_a = c\\alpha^2/(1-\\alpha)$ for weak electrolytes.',
        'Faraday’s Laws ($w = M I t / nF$ and $w_1/w_2 = E_1/E_2$), overpotential in aqueous $\\text{NaCl}$ ($\\text{Cl}_2$ at anode), commercial batteries (Dry, Mercury, Lead Storage, $\\text{H}_2\\text{–O}_2$ Fuel Cell), and electrochemical rusting complete the 9-mark chapter.',
      ],
      definitions: [
        {
          term: 'Kohlrausch’s Law of Independent Migration of Ions',
          text: 'At infinite dilution, each ion makes a definite contribution to the limiting molar conductivity of an electrolyte regardless of the nature of the other ion with which it is associated.',
          latex: '\\Lambda_m^\\circ(\\text{A}_x\\text{B}_y) = x\\,\\lambda^\\circ(\\text{A}^{y+}) + y\\,\\lambda^\\circ(\\text{B}^{x-})',
        },
        {
          term: 'Faraday’s First & Second Laws of Electrolysis',
          text: 'First Law: Mass of substance deposited/liberated at an electrode is directly proportional to the quantity of electricity ($Q = I t$) passed. Second Law: When the same charge passes through different electrolytes in series, masses deposited are proportional to their chemical equivalent weights.',
          latex: 'w = \\dfrac{M \\cdot I \\cdot t}{n \\cdot F}, \\qquad \\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2}',
        },
        {
          term: 'Fuel Cell ($\\text{H}_2\\text{–O}_2$)',
          text: 'Galvanic cell designed to convert the energy of combustion of fuels like $\\text{H}_2, \\text{CH}_4$, or $\\text{CH}_3\\text{OH}$ directly into electrical energy continuously at $\\approx 70\\%$ efficiency with zero pollution.',
        },
      ],
      formulas: [
        {
          label: 'Nernst Equation & Equilibrium Constant (298 K)',
          latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log\\dfrac{[\\text{Products}]}{[\\text{Reactants}]}, \\qquad \\log K_c = \\dfrac{n\\, E^\\circ_{\\text{cell}}}{0.059}',
        },
        {
          label: 'Gibbs Free Energy & Faraday Constant',
          latex: '\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -2.303 R T \\log K_c \\quad (F = 96487 \\approx 96500\\text{ C mol}^{-1})',
        },
        {
          label: 'Cell Constant, Molar Conductivity & Weak Electrolyte Ka',
          latex: 'G^* = R\\kappa, \\qquad \\Lambda_m = \\dfrac{\\kappa \\times 1000}{M}, \\qquad \\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}',
        },
        {
          label: 'Lead Storage Battery Discharging / Recharging',
          latex: '\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\xrightleftharpoons[\\text{Charge}]{\\text{Discharge}} 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)',
        },
      ],
      comparisonTable: {
        title: 'Strong vs. Weak Electrolytes on Dilution',
        columns: ['Property', 'Strong Electrolyte ($\\text{KCl}, \\text{NaCl}$)', 'Weak Electrolyte ($\\text{CH}_3\\text{COOH}, \\text{NH}_4\\text{OH}$)'],
        rows: [
          ['Ionisation', 'Nearly $100\\%$ dissociated at all concentrations', 'Partially dissociated ($\\alpha \\ll 1$ at moderate $c$)'],
          ['$\\Lambda_m$ vs. $\\sqrt{c}$ Plot', 'Linear descending line ($\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$)', 'Steeply rising curve as $c \\to 0$'],
          ['Reason for $\\Lambda_m$ Rise', 'Weakening of inter-ionic attractions; higher mobility', 'Sharp increase in degree of dissociation ($\\alpha \\to 1$)'],
          ['Finding $\\Lambda_m^\\circ$', 'Direct linear extrapolation to y-intercept ($c \\to 0$)', 'Cannot extrapolate; computed via Kohlrausch’s Law'],
        ],
      },
      examPointers: [
        {
          title: 'Intensive $E^\\circ$ vs. Extensive $\\Delta_r G^\\circ$ Shortcut',
          detail:
            'If combining two half-reactions ($n_1, E_1^\\circ$ and $n_2, E_2^\\circ$) to get a third half-reaction ($n_3, E_3^\\circ$), always compute $E_3^\\circ = \\dfrac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3}$ via Gibbs energy additivity.',
          latex: 'n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ',
        },
        {
          title: 'Electrolysis Product Priority Rule',
          detail:
            'Cathode favours higher $E^\\circ$ (easier reduction); Anode favours lower $E^\\circ$ (easier oxidation) — EXCEPT aqueous $\\text{NaCl}$ where overpotential of $\\text{O}_2$ causes $\\text{Cl}_2(g)$ evolution.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-2-q1',
        questionNumber: 'NCERT EXAMPLE 2.1',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Represent the cell in which the following reaction takes place: $\\text{Mg}(s) + 2\\text{Ag}^+(0.0001\\text{ M}) \\longrightarrow \\text{Mg}^{2+}(0.130\\text{ M}) + 2\\text{Ag}(s)$. Calculate its $E_{\\text{cell}}$ if $E^\\circ_{\\text{cell}} = 3.17\\text{ V}$.',
        solutionSteps: [
          'Cell Representation (LOAN Rule): $\\text{Mg}(s) \\mid \\text{Mg}^{2+}(0.130\\text{ M}) \\parallel \\text{Ag}^+(0.0001\\text{ M}) \\mid \\text{Ag}(s)$.',
          'Given: $E^\\circ_{\\text{cell}} = 3.17\\text{ V}$, $n = 2$ moles of electrons, $[\\text{Mg}^{2+}] = 0.130\\text{ M}$, $[\\text{Ag}^+] = 0.0001\\text{ M} = 10^{-4}\\text{ M}$.',
          'Formula (Nernst Equation at $298\\text{ K}$): $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{0.059}{n}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Ag}^+]^2}$.',
          'Substitution: $E_{\\text{cell}} = 3.17 - \\dfrac{0.059}{2}\\log\\dfrac{0.130}{(10^{-4})^2} = 3.17 - 0.0295 \\log(1.30 \\times 10^7)$.',
          'Calculation: $\\log(1.30 \\times 10^7) = 7 + 0.1139 = 7.1139 \\implies E_{\\text{cell}} = 3.17 - (0.0295 \\times 7.1139) = 3.17 - 0.21 = 2.96\\text{ V}$.',
        ],
        equation: 'E_{\\text{cell}} = 3.17 - \\dfrac{0.059}{2}\\log\\dfrac{0.130}{(10^{-4})^2} = 3.17 - 0.21 = 2.96\\text{ V}',
      },
      {
        id: 'c12-2-q2',
        questionNumber: 'NCERT EXAMPLE 2.2',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Calculate the equilibrium constant ($K_c$) of the reaction: $\\text{Cu}(s) + 2\\text{Ag}^+(aq) \\longrightarrow \\text{Cu}^{2+}(aq) + 2\\text{Ag}(s)$, given $E^\\circ_{\\text{cell}} = 0.46\\text{ V}$.',
        solutionSteps: [
          'Given: $E^\\circ_{\\text{cell}} = 0.46\\text{ V}$; from $\\text{Cu} \\to \\text{Cu}^{2+} + 2e^-$, number of electrons transferred $n = 2$.',
          'Formula (at $298\\text{ K}$, equilibrium $E_{\\text{cell}} = 0$): $E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log K_c$.',
          'Substitution: $0.46 = \\dfrac{0.059}{2}\\log K_c \\implies \\log K_c = \\dfrac{0.46 \\times 2}{0.059} = \\dfrac{0.92}{0.059} = 15.6$.',
          'Final Answer: Taking antilog on both sides, $K_c = \\text{antilog}(15.6) = 3.92 \\times 10^{15}$.',
        ],
        equation: '\\log K_c = \\dfrac{2 \\times 0.46}{0.059} = 15.6 \\implies K_c = 3.92 \\times 10^{15}',
      },
      {
        id: 'c12-2-q3',
        questionNumber: 'NCERT INTEXT 2.5',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Calculate the EMF of the cell in which the following reaction takes place at $298\\text{ K}$: $\\text{Mg}(s) \\mid \\text{Mg}^{2+}(0.001\\text{ M}) \\parallel \\text{Cu}^{2+}(0.0001\\text{ M}) \\mid \\text{Cu}(s)$. Given $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.36\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$. Also state $\\Delta_r G^\\circ$ and $\\log K_c$.',
        solutionSteps: [
          'Given: Anode $= \\text{Mg}$ ($-2.36\\text{ V}$), Cathode $= \\text{Cu}$ ($+0.34\\text{ V}$), $[\\text{Mg}^{2+}] = 10^{-3}\\text{ M}$, $[\\text{Cu}^{2+}] = 10^{-4}\\text{ M}$, $n = 2$.',
          'Step 1 — Standard EMF: $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-2.36) = 2.70\\text{ V}$.',
          'Step 2 — Nernst Equation: $E_{\\text{cell}} = 2.70 - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} = 2.70 - 0.0295\\log\\left(\\dfrac{10^{-3}}{10^{-4}}\\right)$.',
          'Since $\\log(10) = 1$, $E_{\\text{cell}} = 2.70 - 0.0295 = 2.6705 \\approx 2.67\\text{ V}$.',
          'Step 3 — Thermodynamics: $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 2.70 = -521{,}100\\text{ J mol}^{-1} = -521.1\\text{ kJ mol}^{-1}$; $\\log K_c = \\dfrac{2 \\times 2.70}{0.059} = 91.53$.',
        ],
        equation: 'E^\\circ_{\\text{cell}} = 2.70\\text{ V}, \\qquad E_{\\text{cell}} = 2.70 - 0.0295\\log(10) = 2.67\\text{ V}',
      },
      {
        id: 'c12-2-q4',
        questionNumber: 'NCERT EXAMPLE 2.5',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The electrical resistance of a column of $0.05\\text{ mol L}^{-1}$ $\\text{NaOH}$ solution of diameter $1\\text{ cm}$ and length $50\\text{ cm}$ is $5.55 \\times 10^3\\;\\Omega$. Calculate its resistivity ($\\rho$), conductivity ($\\kappa$), and molar conductivity ($\\Lambda_m$).',
        solutionSteps: [
          'Given: $M = 0.05\\text{ mol L}^{-1}$, diameter $d = 1\\text{ cm} \\implies r = 0.5\\text{ cm}$, length $l = 50\\text{ cm}$, $R = 5.55 \\times 10^3\\;\\Omega$.',
          'Step 1 — Cross-sectional Area: $A = \\pi r^2 = 3.14 \\times (0.5\\text{ cm})^2 = 0.785\\text{ cm}^2$.',
          'Step 2 — Resistivity ($\\rho$): $\\rho = \\dfrac{R \\cdot A}{l} = \\dfrac{5.55 \\times 10^3 \\times 0.785}{50} = 87.135\\;\\Omega\\text{ cm}$.',
          'Step 3 — Conductivity ($\\kappa$): $\\kappa = \\dfrac{1}{\\rho} = \\dfrac{1}{87.135} = 0.01148\\text{ S cm}^{-1}$.',
          'Step 4 — Molar Conductivity ($\\Lambda_m$): $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{M} = \\dfrac{0.01148 \\times 1000}{0.05} = 229.6\\text{ S cm}^2\\text{ mol}^{-1}$.',
        ],
        equation: '\\rho = 87.135\\;\\Omega\\text{ cm}, \\qquad \\kappa = 0.01148\\text{ S cm}^{-1}, \\qquad \\Lambda_m = 229.6\\text{ S cm}^2\\text{ mol}^{-1}',
      },
      {
        id: 'c12-2-q5',
        questionNumber: 'NCERT EXAMPLE 2.9',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The conductivity of $0.001028\\text{ mol L}^{-1}$ acetic acid is $4.95 \\times 10^{-5}\\text{ S cm}^{-1}$. Calculate its dissociation constant ($K_a$) if $\\Lambda_m^\\circ$ for acetic acid is $390.5\\text{ S cm}^2\\text{ mol}^{-1}$.',
        solutionSteps: [
          'Given: $c = 0.001028\\text{ mol L}^{-1}$, $\\kappa = 4.95 \\times 10^{-5}\\text{ S cm}^{-1}$, $\\Lambda_m^\\circ = 390.5\\text{ S cm}^2\\text{ mol}^{-1}$.',
          'Step 1 — Molar Conductivity ($\\Lambda_m$): $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c} = \\dfrac{4.95 \\times 10^{-5} \\times 1000}{0.001028} = 48.15\\text{ S cm}^2\\text{ mol}^{-1}$.',
          'Step 2 — Degree of Dissociation ($\\alpha$): $\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ} = \\dfrac{48.15}{390.5} = 0.1233$.',
          'Step 3 — Dissociation Constant ($K_a$): $K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.001028 \\times (0.1233)^2}{1 - 0.1233} = \\dfrac{1.563 \\times 10^{-5}}{0.8767} = 1.78 \\times 10^{-5}\\text{ mol L}^{-1}$.',
        ],
        equation: '\\Lambda_m = 48.15\\text{ S cm}^2\\text{ mol}^{-1}, \\qquad \\alpha = 0.1233, \\qquad K_a = 1.78 \\times 10^{-5}\\text{ mol L}^{-1}',
      },
      {
        id: 'c12-2-q6',
        questionNumber: 'NCERT EXAMPLE 2.10',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'A solution of $\\text{CuSO}_4$ is electrolysed for $10\\text{ minutes}$ with a current of $1.5\\text{ amperes}$. What is the mass of copper deposited at the cathode? (Molar mass of $\\text{Cu} = 63.5\\text{ g mol}^{-1}$.)',
        solutionSteps: [
          'Given: $I = 1.5\\text{ A}$, $t = 10\\text{ min} = 10 \\times 60 = 600\\text{ s}$, $M_{\\text{Cu}} = 63.5\\text{ g mol}^{-1}$, $F = 96487\\text{ C mol}^{-1}$.',
          'Step 1 — Total Charge Passed: $Q = I \\times t = 1.5\\text{ A} \\times 600\\text{ s} = 900\\text{ C}$.',
          'Step 2 — Cathode Half-Reaction: $\\text{Cu}^{2+}(aq) + 2e^- \\longrightarrow \\text{Cu}(s) \\implies n = 2$ moles of electrons deposit $1\\text{ mol}$ ($63.5\\text{ g}$) of $\\text{Cu}$.',
          'Step 3 — Faraday’s First Law: $m = \\dfrac{M \\cdot Q}{n \\cdot F} = \\dfrac{63.5 \\times 900}{2 \\times 96487} = 0.296\\text{ g}$.',
        ],
        equation: 'Q = 900\\text{ C} \\implies m_{\\text{Cu}} = \\dfrac{63.5 \\times 900}{2 \\times 96487} = 0.296\\text{ g}',
      },
      {
        id: 'c12-2-q7',
        questionNumber: 'NCERT EXERCISE 2.15',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Three electrolytic cells A, B, and C containing solutions of $\\text{ZnSO}_4$, $\\text{AgNO}_3$, and $\\text{CuSO}_4$ respectively are connected in series. A steady current of $1.5\\text{ amperes}$ was passed through them until $1.45\\text{ g}$ of silver deposited at the cathode of cell B. How long did the current flow? What mass of copper and of zinc were deposited? ($M_{\\text{Ag}} = 108, M_{\\text{Cu}} = 63.5, M_{\\text{Zn}} = 65.3\\text{ g mol}^{-1}$.)',
        solutionSteps: [
          'Given: $I = 1.5\\text{ A}$, $m_{\\text{Ag}} = 1.45\\text{ g}$, $F = 96500\\text{ C mol}^{-1}$. Cathode reactions: $\\text{Ag}^+ + e^- \\to \\text{Ag}$ ($n=1$); $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ ($n=2$); $\\text{Zn}^{2+} + 2e^- \\to \\text{Zn}$ ($n=2$).',
          'Step 1 — Charge & Time from Cell B ($\\text{AgNO}_3$): $Q = \\dfrac{m_{\\text{Ag}} \\cdot n \\cdot F}{M_{\\text{Ag}}} = \\dfrac{1.45 \\times 1 \\times 96500}{108} = 1295.6\\text{ C}$. Time $t = \\dfrac{Q}{I} = \\dfrac{1295.6}{1.5} = 863.7\\text{ s}$ ($14.4\\text{ min}$).',
          'Step 2 — Mass of Copper (Cell C, same $Q$ in series): $m_{\\text{Cu}} = \\dfrac{M_{\\text{Cu}} \\cdot Q}{2F} = \\dfrac{63.5 \\times 1295.6}{2 \\times 96500} = 0.426\\text{ g}$.',
          'Step 3 — Mass of Zinc (Cell A, same $Q$ in series): $m_{\\text{Zn}} = \\dfrac{M_{\\text{Zn}} \\cdot Q}{2F} = \\dfrac{65.3 \\times 1295.6}{2 \\times 96500} = 0.438\\text{ g}$.',
        ],
        equation: 't = 863.7\\text{ s } (14.4\\text{ min}), \\qquad m_{\\text{Cu}} = 0.426\\text{ g}, \\qquad m_{\\text{Zn}} = 0.438\\text{ g}',
      },
      {
        id: 'c12-2-q8',
        questionNumber: 'NCERT EXERCISE 2.18',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Predict the products of electrolysis in each of the following: (i) An aqueous solution of $\\text{AgNO}_3$ with silver electrodes, (ii) An aqueous solution of $\\text{AgNO}_3$ with platinum electrodes, (iii) A dilute solution of $\\text{H}_2\\text{SO}_4$ with platinum electrodes, (iv) An aqueous solution of $\\text{CuCl}_2$ with platinum electrodes.',
        solutionSteps: [
          '(i) Aqueous $\\text{AgNO}_3$ with $\\text{Ag}$ (active) electrodes: Cathode $\\to \\text{Ag}(s)$ deposits ($\\text{Ag}^+ + e^- \\to \\text{Ag}$, higher $E^\\circ = +0.80\\text{ V}$ than $\\text{H}_2\\text{O}$). Anode $\\to$ silver electrode itself oxidises and dissolves as $\\text{Ag}^+(aq)$ ($\\text{Ag} \\to \\text{Ag}^+ + e^-$).',
          '(ii) Aqueous $\\text{AgNO}_3$ with $\\text{Pt}$ (inert) electrodes: Cathode $\\to \\text{Ag}(s)$ deposits. Anode $\\to \\text{O}_2(g)$ is liberated by oxidation of water ($2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$) because $\\text{NO}_3^-$ is harder to oxidise.',
          '(iii) Dilute $\\text{H}_2\\text{SO}_4$ with $\\text{Pt}$ electrodes: Cathode $\\to \\text{H}_2(g)$ gas ($2\\text{H}^+ + 2e^- \\to \\text{H}_2$). Anode $\\to \\text{O}_2(g)$ gas ($2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$).',
          '(iv) Aqueous $\\text{CuCl}_2$ with $\\text{Pt}$ electrodes: Cathode $\\to \\text{Cu}(s)$ deposits ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, $E^\\circ = +0.34\\text{ V}$). Anode $\\to \\text{Cl}_2(g)$ gas is liberated ($2\\text{Cl}^- \\to \\text{Cl}_2 + 2e^-$) due to overpotential of $\\text{O}_2$.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-2-bp1',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Mercury cell gives a constant potential of $1.35\\text{ V}$ throughout its entire working life.\nReason (R): The overall cell reaction $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$ does not involve any ion in solution whose concentration changes during its operation.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'By the Nernst equation, cell potential changes over time only when the concentrations of aqueous ions in the reaction quotient $Q$ vary during discharge.',
          'Because all reactants and products in the Mercury cell overall reaction are pure solids/liquids, $Q$ stays constant and $E_{\\text{cell}} = 1.35\\text{ V}$ throughout its life.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c12-2-bp2',
        code: 'ASSERTION–REASON · 1 MARK · CBSE 2026–27',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Conductivity ($\\kappa$) of an electrolytic solution decreases on dilution.\nReason (R): On dilution, the total number of ions in the entire solution decreases for both strong and weak electrolytes.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: conductivity ($\\kappa$) is the conductance per unit volume ($1\\text{ cm}^3$), which falls on dilution as the concentration of ions per unit volume decreases.',
          'Reason (R) is FALSE: dilution NEVER decreases the total number of ions in the whole solution—it keeps them constant for strong electrolytes and increases them for weak electrolytes (higher $\\alpha$).',
        ],
        finalAnswer: '(c) A is true, but R is false.',
      },
      {
        id: 'c12-2-bp3',
        code: 'GIVE REASON · 2 MARKS · CONDUCTIVITY VS. MOLAR CONDUCTIVITY',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'A student dilutes two $0.1\\text{ M}$ aqueous solutions—potassium chloride ($\\text{KCl}$) and acetic acid ($\\text{CH}_3\\text{COOH}$)—ten-fold with conductivity water and records both $\\kappa$ and $\\Lambda_m$.',
        question:
          'Explain why (a) $\\kappa$ decreases with dilution for both solutions, whereas (b) $\\Lambda_m$ increases gently for $\\text{KCl}$ but steeply for $\\text{CH}_3\\text{COOH}$ upon dilution.',
        stepByStepAnalysis: [
          '(a) [1 Mark] Conductivity ($\\kappa$) depends on the number of current-carrying ions present per unit volume ($1\\text{ cm}^3$). Adding solvent lowers the number of ions per unit volume in both solutions, so $\\kappa$ decreases.',
          '(b) [1 Mark] Molar conductivity ($\\Lambda_m = \\kappa V$) increases because total volume $V$ containing $1\\text{ mol}$ increases more than $\\kappa$ drops. For strong $\\text{KCl}$, $\\Lambda_m$ rises gently as inter-ionic attractions weaken (Debye–Hückel–Onsager). For weak $\\text{CH}_3\\text{COOH}$, dilution sharply raises the degree of dissociation ($\\alpha$) and total ion count, causing a steep rise in $\\Lambda_m$.',
        ],
        finalAnswer:
          '(a) Ions per unit volume fall on dilution (κ ↓); (b) KCl rises gently due to higher ionic mobility, while CH₃COOH rises steeply as degree of dissociation α increases sharply.',
      },
      {
        id: 'c12-2-bp4',
        code: 'BOARD SHORT ANSWER · 3 MARKS · LEAD STORAGE BATTERY',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'Automobile inverters and starter batteries commonly employ $12\\text{ V}$ lead-acid secondary battery packs containing $38\\%$ aqueous $\\text{H}_2\\text{SO}_4$.',
        question:
          'Write the anode, cathode, and overall chemical equations occurring when a Lead Storage Battery is (a) discharging, and (b) being recharged. State what happens to the density of $\\text{H}_2\\text{SO}_4$ during discharging.',
        stepByStepAnalysis: [
          '(a) Discharging [1.5 Marks]: Anode: $\\text{Pb}(s) + \\text{SO}_4^{2-}(aq) \\longrightarrow \\text{PbSO}_4(s) + 2e^-$. Cathode: $\\text{PbO}_2(s) + \\text{SO}_4^{2-}(aq) + 4\\text{H}^+(aq) + 2e^- \\longrightarrow \\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$. Overall: $\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\longrightarrow 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$.',
          '(b) Recharging [1 Mark]: Applying an opposing external voltage reverses both electrode reactions: $2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq)$.',
          '(c) Density Change [0.5 Mark]: During discharging, $\\text{H}_2\\text{SO}_4$ is consumed and water is formed, so the density of the sulphuric acid electrolyte decreases.',
        ],
        finalAnswer:
          'Discharging: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O (reverses on recharging); H₂SO₄ density falls during discharge.',
        equation: '\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\xrightleftharpoons[\\text{Recharging}]{\\text{Discharging}} 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)',
      },
      {
        id: 'c12-2-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · FUEL CELLS, MERCURY CELLS & CORROSION',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'During the Apollo lunar missions, electrical power was supplied by $\\text{H}_2\\text{–O}_2$ fuel cells operating at nearly $70\\%$ efficiency while providing clean drinking water for astronauts. Meanwhile, coastal bridges attach sacrificial magnesium blocks to submerged iron pylons to suppress rusting, and medical hearing aids rely on compact $1.35\\text{ V}$ mercury cells.',
        question:
          '(a) Write the overall cell reaction of the $\\text{H}_2\\text{–O}_2$ fuel cell and state two advantages over thermal power plants. [2 Marks]\n(b) Explain how sacrificial Magnesium blocks protect submerged iron pylons from corrosion. [1 Mark]\n(c) Why are Mercury cells preferred in hearing aids over Dry cells? [1 Mark]',
        stepByStepAnalysis: [
          '(a) [2 Marks] Overall reaction: $2\\text{H}_2(g) + \\text{O}_2(g) \\longrightarrow 2\\text{H}_2\\text{O}(l)$ (from Anode $2\\text{H}_2 + 4\\text{OH}^- \\to 4\\text{H}_2\\text{O} + 4e^-$ and Cathode $\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\to 4\\text{OH}^-$). Advantages: (1) Much higher efficiency ($\\approx 70\\%$ vs. $\\approx 40\\%$); (2) Completely pollution-free with continuous operation.',
          '(b) [1 Mark] Magnesium has a more negative standard reduction potential ($E^\\circ = -2.36\\text{ V}$) than iron ($-0.44\\text{ V}$), so $\\text{Mg}$ oxidises sacrificially as the anode and forces iron to act as the protected cathode.',
          '(c) [1 Mark] Mercury cell maintains a strictly constant voltage of $1.35\\text{ V}$ throughout its working life (no solution ion changes concentration), whereas Dry cell voltage drops steadily during use.',
        ],
        finalAnswer:
          '(a) 2H₂ + O₂ → 2H₂O; ~70% efficiency & pollution-free; (b) Mg has more negative E° so it corrodes sacrificially as anode; (c) Constant 1.35 V output throughout life.',
      },
      {
        id: 'c12-2-bp6',
        code: 'BOARD NUMERICAL · 3 MARKS · GIBBS ENERGY & EQUILIBRIUM CONSTANT',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'Consider the redox reaction $2\\text{Fe}^{3+}(aq) + 2\\text{I}^-(aq) \\longrightarrow 2\\text{Fe}^{2+}(aq) + \\text{I}_2(s)$ which has a standard cell potential $E^\\circ_{\\text{cell}} = 0.236\\text{ V}$ at $298\\text{ K}$.',
        question:
          'Calculate (a) the standard Gibbs energy change ($\\Delta_r G^\\circ$) in $\\text{kJ mol}^{-1}$, and (b) the equilibrium constant ($K_c$) of the cell reaction at $298\\text{ K}$. ($F = 96500\\text{ C mol}^{-1}$; $\\text{antilog}(7.983) = 9.616 \\times 10^7$.)',
        stepByStepAnalysis: [
          'Given: $E^\\circ_{\\text{cell}} = 0.236\\text{ V}$, $F = 96500\\text{ C mol}^{-1}$. From $2\\text{Fe}^{3+} + 2e^- \\to 2\\text{Fe}^{2+}$, $n = 2$.',
          'Step 1 [1.5 Marks — $\\Delta_r G^\\circ$]: $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 0.236 = -45{,}548\\text{ J mol}^{-1} = -45.55\\text{ kJ mol}^{-1}$.',
          'Step 2 [1.5 Marks — $K_c$]: $\\log K_c = \\dfrac{n\\, E^\\circ_{\\text{cell}}}{0.059} = \\dfrac{2 \\times 0.236}{0.059} = \\dfrac{0.472}{0.059} = 8.00$ (using $0.0591$: $7.986 \\approx 7.983$). Taking antilog: $K_c = 9.616 \\times 10^7$ (or $1.0 \\times 10^8$ with $0.059$).',
        ],
        finalAnswer: 'ΔrG° = −45.55 kJ mol⁻¹; log Kc = 7.983 ⇒ Kc = 9.616 × 10⁷.',
        equation: '\\Delta_r G^\\circ = -2(96500)(0.236) = -45.55\\text{ kJ mol}^{-1}, \\qquad K_c = 9.616 \\times 10^7',
      },
    ],
  },
  {
    id: 'c12-ch3',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 3,
    title: 'Chemical Kinetics',
    subtitle:
      'Rate of reaction, order vs. molecularity, integrated zero & first-order laws, pseudo first-order reactions, Arrhenius temperature dependence, catalysis, and collision theory',
    accessionCode: 'ACC. XII.03 · TEMPORAL RATES',
    linkedSpecimenId: 'kinetics-arrhenius',
    diagramType: 'activation-barrier',
    headerMeta: [
      'CBSE Weightage: 7 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'First-Order & Arrhenius Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'Thermodynamics proves that diamond is spontaneously convertible into graphite ($\\Delta G < 0$), yet a diamond never turns into pencil lead on a velvet tray. Carrying 7 marks in CBSE Board examinations, Chemical Kinetics explains how activation energy barriers ($E_a$), reaction order, temperature, and catalysts govern how fast reactions proceed.',
    sections: [
      {
        heading: '01. Rate of Reaction, Rate Law, Order & Molecularity',
        prose: [
          'The rate of a chemical reaction measures the change in molar concentration of a reactant or product per unit time (units: $\\text{mol L}^{-1}\\text{ s}^{-1}$, or $\\text{atm s}^{-1}$ for gaseous systems). Because reactant concentrations fall continuously as a reaction progresses, the average rate ($r_{\\text{av}} = -\\Delta[R]/\\Delta t$) differs from the instantaneous rate ($r_{\\text{inst}} = -d[R]/dt$) at any exact moment—the latter equals the negative tangent slope on a $[R]$ vs. $t$ curve.',
          'To ensure a single, unambiguous reaction rate regardless of which species is monitored, the rate of disappearance of each reactant and rate of appearance of each product is divided by its stoichiometric coefficient. Meanwhile, the experimentally determined rate law relates reaction rate to reactant concentrations raised to empirical powers whose sum gives the overall order of reaction.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · CH 3.2',
            title: 'Rate Law & Rate Constant ($k$)',
            body:
              'For a general reaction $a\\text{A} + b\\text{B} \\longrightarrow c\\text{C} + d\\text{D}$, the rate law is the experimental expression $\\text{Rate} = k[\\text{A}]^x[\\text{B}]^y$, where $x$ and $y$ may or may not equal $a$ and $b$. The sum $(x + y)$ is the overall order of reaction ($n$), and $k$ is the specific reaction rate (rate when every reactant concentration is unity, $1\\text{ mol L}^{-1}$).',
            equation:
              '\\text{Rate} = -\\dfrac{1}{a}\\dfrac{d[\\text{A}]}{dt} = -\\dfrac{1}{b}\\dfrac{d[\\text{B}]}{dt} = +\\dfrac{1}{c}\\dfrac{d[\\text{C}]}{dt} = +\\dfrac{1}{d}\\dfrac{d[\\text{D}]}{dt} = k[\\text{A}]^x[\\text{B}]^y',
          },
          {
            label: 'BOARD HIGH-YIELD CONCEPT',
            title: 'Rate-Determining Step (Complex Reactions)',
            body:
              'A reaction taking place in a single step is an elementary reaction, whereas a sequence of elementary steps forms a complex reaction. In any complex mechanism, the overall rate of the reaction is governed strictly by the slowest step, known as the Rate-Determining Step (RDS).',
          },
        ],
        formulaCards: [
          {
            heading: 'GENERAL FORMULA FOR UNITS OF RATE CONSTANT (k)',
            items: [
              {
                label: 'General $n^{\\text{th}}$-Order Unit of $k$',
                latex:
                  '\\text{Units of } k = \\dfrac{\\text{Rate}}{[\\text{Concentration}]^n} = (\\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}',
                note: 'CBSE Shortcut: Identify reaction order in 2 seconds simply by reading the unit of $k$ given in the question!',
              },
            ],
            variableLegend: [
              { symbol: 'n', meaning: 'Overall order of the reaction ($x + y$)', unit: 'dimensionless' },
              { symbol: 'k', meaning: 'Rate constant (depends ONLY on temperature & catalyst)', unit: 'varies with n' },
            ],
          },
        ],
        tables: [
          {
            title: 'Units of Rate Constant ($k$) Quick-Lookup Table (CBSE 1–2 Mark Favourite)',
            columns: ['Reaction Order ($n$)', 'Rate Law Form', 'SI / Common Unit of $k$', 'Gaseous Unit of $k$'],
            rows: [
              ['Zero Order ($n = 0$)', '$\\text{Rate} = k[R]^0 = k$', '$\\text{mol L}^{-1}\\text{ s}^{-1}$', '$\\text{atm s}^{-1}$'],
              ['First Order ($n = 1$)', '$\\text{Rate} = k[R]^1$', '$\\text{s}^{-1}$ (or $\\text{min}^{-1}, \\text{yr}^{-1}$)', '$\\text{s}^{-1}$'],
              ['Second Order ($n = 2$)', '$\\text{Rate} = k[R]^2$', '$\\text{mol}^{-1}\\text{ L s}^{-1}$', '$\\text{atm}^{-1}\\text{ s}^{-1}$'],
              ['$n^{\\text{th}}$ Order (General)', '$\\text{Rate} = k[R]^n$', '$(\\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}$', '$\\text{atm}^{1 - n}\\text{ s}^{-1}$'],
            ],
          },
          {
            title: 'Order of Reaction vs. Molecularity of Reaction (4-Point CBSE Board Distinction)',
            columns: ['Criterion', 'Order of Reaction ($n$)', 'Molecularity of Reaction'],
            rows: [
              [
                '1. Definition & Nature',
                'Sum of powers of concentration terms in the rate law; purely an experimental quantity.',
                'Number of reacting species taking part in an elementary step colliding simultaneously; a theoretical concept.',
              ],
              [
                '2. Allowed Values',
                'Can be zero, a positive integer, or even a fraction (e.g. $0, 1, 2, 1.5, 3/2$).',
                'Always a small positive integer ($1, 2$, or $3$); can NEVER be zero, negative, fractional, or greater than $3$.',
              ],
              [
                '3. Applicability',
                'Applicable to both elementary reactions and complex (multi-step) reactions.',
                'Meaningful ONLY for elementary reactions; has no meaning for an overall complex reaction.',
              ],
              [
                '4. Complex Mechanism Link',
                'Determined experimentally and equals the molecularity of the slowest (Rate-Determining) step.',
                'Each individual elementary step has its own molecularity; simultaneous collision of $>3$ molecules is virtually impossible.',
              ],
            ],
          },
        ],
      },
      {
        heading: '02. Integrated Rate Equations & Half-Life ($t_{1/2}$)',
        prose: [
          'Differential rate equations express instantaneous rates as tangent slopes, which are difficult to measure directly with precision. Integrating the differential rate law yields direct algebraic relationships between reactant concentration $[R]$ and elapsed time $t$, enabling exact calculation of rate constants ($k$) and half-lives ($t_{1/2}$ — the time required for reactant concentration to drop to half its initial value $[R]_0/2$).',
          'For CBSE numericals, recognise the two canonical signatures instantly: in a zero-order reaction, half-life is directly proportional to initial concentration ($t_{1/2} \\propto [R]_0$); in a first-order reaction, half-life is strictly independent of initial concentration ($t_{1/2} = 0.693/k$), and all natural and artificial radioactive decays follow first-order kinetics.',
        ],
        formulaCards: [
          {
            heading: 'ZERO-ORDER, FIRST-ORDER & GAS-PHASE INTEGRATED RATE LAWS',
            items: [
              {
                label: 'Zero-Order Integrated Rate Law & Half-Life',
                latex:
                  'k = \\dfrac{[R]_0 - [R]}{t}, \\qquad [R] = -kt + [R]_0, \\qquad t_{1/2} = \\dfrac{[R]_0}{2k}',
                units: 'k in mol L⁻¹ s⁻¹',
                note: 'NCERT Zero-Order Examples: Decomposition of gaseous $\\text{NH}_3$ on hot Platinum at high pressure; thermal decomposition of $\\text{HI}$ on gold surface.',
              },
              {
                label: 'First-Order Integrated Rate Law & Half-Life',
                latex:
                  'k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}, \\qquad \\ln[R] = -kt + \\ln[R]_0, \\qquad t_{1/2} = \\dfrac{0.693}{k}',
                units: 'k in s⁻¹',
                note: 'Half-life $t_{1/2}$ is completely independent of $[R]_0$. Examples: All radioactive decays, hydrogenation of ethene, decomposition of $\\text{N}_2\\text{O}_5$ & $\\text{H}_2\\text{O}_2$.',
              },
              {
                label: 'First-Order Gas-Phase Reaction: $\\text{A}(g) \\longrightarrow \\text{B}(g) + \\text{C}(g)$',
                latex: 'k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}',
                units: 'pᵢ, pₜ in atm or bar',
                note: 'Watch stoichiometry! For $2\\text{N}_2\\text{O}_5(g) \\to 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$, $p_t = p_i + x$ gives $p_{\\text{N}_2\\text{O}_5} = p_i - 2x = 3p_i - 2p_t$. Always derive from an ICE pressure table.',
              },
            ],
            variableLegend: [
              { symbol: '[R]_0', meaning: 'Initial molar concentration of reactant at $t = 0$', unit: 'mol L⁻¹' },
              { symbol: '[R]', meaning: 'Molar concentration of reactant remaining at time $t$', unit: 'mol L⁻¹' },
              { symbol: 'p_i', meaning: 'Initial pressure of pure gaseous reactant $\\text{A}$ at $t = 0$', unit: 'atm / bar' },
              { symbol: 'p_t', meaning: 'Total gas pressure of the vessel at time $t$', unit: 'atm / bar' },
            ],
          },
        ],
        equations: [
          {
            label: 'Zero-Order Example: Ammonia Decomposition on Hot Platinum Surface ($1130\\text{ K}$)',
            latex: '2\\text{NH}_3(g) \\xrightarrow[\\text{Pt catalyst}]{1130\\text{ K}} \\text{N}_2(g) + 3\\text{H}_2(g) \\quad (\\text{Rate} = k[\\text{NH}_3]^0 = k)',
          },
          {
            label: 'First-Order Example: Hydrogenation of Ethene',
            latex: '\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\longrightarrow \\text{C}_2\\text{H}_6(g) \\quad (\\text{Rate} = k[\\text{C}_2\\text{H}_4])',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why is the decomposition of $\\text{NH}_3$ on a hot Platinum surface zero-order at high pressure?',
            points: [
              'At high pressure, the entire Platinum catalyst surface becomes completely saturated (covered) with adsorbed $\\text{NH}_3$ molecules.',
              'Further increasing the concentration or pressure of $\\text{NH}_3$ cannot increase the surface coverage of adsorbed molecules, so the reaction rate becomes independent of $[\\text{NH}_3]$ (zero order).',
            ],
          },
        ],
      },
      {
        heading: '03. Pseudo First-Order Reactions',
        prose: [
          'Some bimolecular reactions appear to be second-order from their stoichiometric equations, yet experimentally follow first-order kinetics under specific concentration conditions. Whenever one of the reactants is present in large excess (typically the solvent, such as water), its concentration changes negligibly during the reaction and gets absorbed into an effective rate constant $k$.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · CH 3.4',
            title: 'Pseudo First-Order Reaction',
            body:
              'A chemical reaction of higher molecularity (typically bimolecular, molecularity $= 2$) that is not truly of first order, but behaves as a first-order reaction under altered experimental conditions where one reactant is taken in large excess so its concentration remains practically constant.',
            equation:
              '\\text{Rate} = k\'[\\text{A}][\\text{B}]_{\\text{excess}} = k[\\text{A}] \\quad \\text{where } k = k\'[\\text{B}]_{\\text{excess}}',
          },
        ],
        equations: [
          {
            label: 'Example 1 · Acid-Catalysed Hydrolysis of Ethyl Acetate ($\\text{H}_2\\text{O}$ in large excess)',
            latex:
              '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\text{ (excess)} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\quad (\\text{Rate} = k[\\text{CH}_3\\text{COOC}_2\\text{H}_5])',
          },
          {
            label: 'Example 2 · Inversion of Cane Sugar (Sucrose Hydrolysis in excess $\\text{H}_2\\text{O}$)',
            latex:
              '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O}\\text{ (excess)} \\xrightarrow{\\text{H}^+} \\underbrace{\\text{C}_6\\text{H}_{12}\\text{O}_6}_{\\text{Glucose}} + \\underbrace{\\text{C}_6\\text{H}_{12}\\text{O}_6}_{\\text{Fructose}} \\quad (\\text{Rate} = k[\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}])',
          },
        ],
        miniCards: {
          heading: 'WHY IT IS CALLED “INVERSION” & CBSE EXAM CHECK',
          columns: 2,
          items: [
            {
              title: 'Why Water Disappears from the Rate Law',
              badge: 'EXCESS REACTANT',
              body:
                'In $0.01\\text{ mol}$ ethyl acetate hydrolysed in $10\\text{ mol}$ water, $[\\text{H}_2\\text{O}]$ drops only from $10.00$ to $9.99\\text{ mol}$ ($0.1\\%$ change), so $k\'[\\text{H}_2\\text{O}]$ stays constant as $k$.',
            },
            {
              title: 'Molecularity vs. Order Here',
              badge: 'BOARD 1-MARK Q',
              body:
                'Both ester hydrolysis and cane sugar inversion have Molecularity $= 2$ (two molecules react), but Order $= 1$ (Pseudo First-Order).',
            },
          ],
        },
      },
      {
        heading: '04. Temperature Dependence, Arrhenius Equation & Effect of Catalyst',
        prose: [
          'Most chemical reactions accelerate dramatically on heating: for a typical chemical reaction, every $10^\\circ\\text{C}$ (or $10\\text{ K}$) rise in temperature nearly doubles the rate constant $k$ (temperature coefficient $k_{T+10}/k_T \\approx 2$ to $3$). As shown in Plate II(b), heating broadens the Maxwell–Boltzmann kinetic energy distribution and shifts its peak to higher energy, roughly doubling the shaded fraction of molecules ($e^{-E_a/RT}$) that possess kinetic energy greater than or equal to the activation energy $E_a$.',
          'Svante Arrhenius quantified this exponential dependence through the Arrhenius equation. Plotting $\\log k$ against $1/T$ produces a straight line of negative slope $-E_a / (2.303 R)$ and y-intercept $\\log A$, while comparing rate constants at two temperatures $T_1$ and $T_2$ eliminates the pre-exponential factor $A$.',
        ],
        formulaCards: [
          {
            heading: 'ARRHENIUS EQUATION FORMS (CBSE MOST-TESTED NUMERICAL FORMULAS)',
            items: [
              {
                label: 'Exponential & Linear Logarithmic Forms',
                latex:
                  'k = A\\,e^{-E_a / R T} \\qquad \\Longleftrightarrow \\qquad \\log k = \\log A - \\dfrac{E_a}{2.303\\, R T}',
                note: 'Plot $\\log k$ vs. $1/T$: straight line with $\\text{Slope} = -\\dfrac{E_a}{2.303 R}$ and $\\text{Intercept} = \\log A$. (For $\\ln k$ vs. $1/T$, $\\text{Slope} = -E_a / R$ and $\\text{Intercept} = \\ln A$.)',
              },
              {
                label: 'Two-Temperature Arrhenius Form ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)',
                latex:
                  '\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303\\, R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]',
                units: 'T₁, T₂ in K; Eₐ in J mol⁻¹',
              },
            ],
            variableLegend: [
              { symbol: 'A', meaning: 'Arrhenius frequency factor (pre-exponential factor; same units as $k$)', unit: 'same as k' },
              { symbol: 'E_a', meaning: 'Activation energy (extra energy needed to reach activated complex)', unit: 'J mol⁻¹ or kJ mol⁻¹' },
              { symbol: 'R', meaning: 'Universal gas constant $= 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$', unit: 'J K⁻¹ mol⁻¹' },
              { symbol: 'e^{-E_a / R T}', meaning: 'Boltzmann fraction of molecules with kinetic energy $\\ge E_a$', unit: 'dimensionless' },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · CATALYST RULES',
            question: 'How does a catalyst speed up a reaction, and why does it NOT alter $\\Delta G$ or the equilibrium constant $K$?',
            points: [
              'A positive catalyst increases reaction rate by providing an alternate reaction mechanism (pathway) of lower activation energy ($E_a\' < E_a$), allowing a larger fraction of molecules to cross the potential energy barrier.',
              'It does NOT alter the Gibbs free energy ($\\Delta G$) or enthalpy ($\\Delta H$) of reactants and products, nor can it initiate a non-spontaneous reaction.',
              'Because it lowers the activation barrier of both forward and backward reactions by the exact same amount, it catalyses both directions equally—helping equilibrium arrive faster without changing the equilibrium constant ($K$) or final yield.',
            ],
          },
        ],
      },
      {
        heading: '05. Collision Theory of Chemical Reactions',
        prose: [
          'Developed by Max Trautz and William Lewis, Collision Theory models reactant molecules as hard spheres and states that a reaction occurs only when reactant molecules collide effectively. The number of collisions per second per unit volume of the reaction mixture is the collision frequency $Z_{AB}$ (typically $10^{25}$ to $10^{28}$ in gases at ordinary temperature and pressure).',
          'Yet not every collision produces products—otherwise all reactions would complete instantaneously! For a collision to be an effective collision that breaks old bonds and forms new ones, colliding molecules must simultaneously overcome TWO mandatory barriers: the Energy Barrier and the Orientation Barrier.',
        ],
        definitionPlacards: [
          {
            label: 'COLLISION THEORY · CH 3.6',
            title: 'Two Mandatory Barriers for Effective Collisions',
            body:
              '(1) Energy Barrier: Colliding molecules must possess kinetic energy equal to or greater than the Threshold Energy ($E_{\\text{threshold}} = E_{\\text{reactants}} + E_a$). (2) Orientation Barrier: Even energetic molecules must collide with proper spatial geometry so reactive centres align (e.g., in $\\text{CH}_3\\text{Br} + \\text{OH}^- \\to \\text{CH}_3\\text{OH} + \\text{Br}^-$, $\\text{OH}^-$ must attack carbon from the backside opposite to $\\text{Br}$, not from the bromine face).',
            equation:
              '\\text{Rate} = P\\, Z_{AB}\\, e^{-E_a / R T}',
          },
        ],
        formulaCards: [
          {
            heading: 'MODIFIED COLLISION THEORY RATE EQUATION',
            items: [
              {
                label: 'Steric-Corrected Collision Rate Law',
                latex: '\\text{Rate} = P \\cdot Z_{AB} \\cdot e^{-E_a / R T}',
                note: 'Limitation of Collision Theory: Treating molecules as rigid hard spheres ignores their internal structural details and vibrational modes.',
              },
            ],
            variableLegend: [
              { symbol: 'P', meaning: 'Probability or steric factor (accounts for proper orientation of colliding molecules)', unit: 'dimensionless' },
              { symbol: 'Z_{AB}', meaning: 'Collision frequency of reactants $\\text{A}$ and $\\text{B}$', unit: 'collisions m⁻³ s⁻¹' },
              { symbol: 'e^{-E_a / R T}', meaning: 'Fraction of molecules with kinetic energy $\\ge E_a$', unit: 'dimensionless' },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Kelvin Temperature & $E_a$ Unit Mismatch Trap in Arrhenius Numericals',
            warning:
              'The #1 calculation mistake in CBSE Chemical Kinetics numericals is plugging Celsius temperatures directly into $T_1 T_2$ OR mixing $E_a$ in $\\text{kJ mol}^{-1}$ with $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$ (causing a $1000\\times$ error!). Always convert $T(\\text{K}) = t(^\\circ\\text{C}) + 273$, compute $E_a$ in $\\text{J mol}^{-1}$ first using $2.303 \\times 8.314 = 19.147\\text{ J K}^{-1}\\text{ mol}^{-1}$, and divide by $1000$ at the very end to report $\\text{kJ mol}^{-1}$.',
            equations: [
              {
                label: 'Safe Unit-Matched Substitution',
                latex: '2.303 \\times R = 19.147\\text{ J K}^{-1}\\text{ mol}^{-1} \\implies E_a(\\text{kJ mol}^{-1}) = \\dfrac{E_a(\\text{J mol}^{-1})}{1000}',
              },
            ],
          },
        ],
      },
    ],
    confusedTermPairs: [
      {
        termA: 'Order of Reaction ($n$)',
        termB: 'Molecularity',
        distinction:
          'Order is purely experimental, can be zero or fractional, and applies to complex reactions. Molecularity is theoretical, counts colliding species in an elementary step, and can ONLY be $1, 2$, or $3$ (never zero or fractional).',
      },
      {
        termA: 'Rate of Reaction',
        termB: 'Rate Constant ($k$)',
        distinction:
          'Rate of reaction changes continuously as reactant concentration drops and always has units $\\text{mol L}^{-1}\\text{ s}^{-1}$. Rate constant $k$ is independent of reactant concentration (depends only on $T$ and catalyst) and its units change with reaction order $n$.',
      },
      {
        termA: 'Zero-Order $t_{1/2}$',
        termB: 'First-Order $t_{1/2}$',
        distinction:
          'For zero order, $t_{1/2} = [R]_0 / (2k)$ is directly proportional to initial concentration $[R]_0$. For first order, $t_{1/2} = 0.693 / k$ is completely independent of $[R]_0$.',
      },
      {
        termA: 'Activation Energy ($E_a$)',
        termB: 'Threshold Energy ($E_{\\text{th}}$)',
        distinction:
          'Threshold energy is the total minimum energy colliding molecules must possess to react. Activation energy is the extra energy supplied above the average energy of reactants: $E_a = E_{\\text{th}} - E_{\\text{reactants}}$.',
      },
    ],
    examinerChecklist: [
      'Before solving any kinetics numerical, inspect the units of $k$ ($\\text{mol L}^{-1}\\text{ s}^{-1} \\to$ zero order; $\\text{s}^{-1}$ or $\\text{min}^{-1} \\to$ first order; $\\text{mol}^{-1}\\text{ L s}^{-1} \\to$ second order).',
      'For first-order percentage completion problems, NEVER plug the reacted percentage directly into $[R]$ — if $30\\%$ decomposes, the remaining reactant is $[R] = 70\\%$, so use $\\log(100/70)$.',
      'In gas-phase first-order problems, always write an ICE pressure table first: $\\text{A} \\to \\text{B} + \\text{C}$ gives $p_{\\text{A}} = 2p_i - p_t$, whereas $2\\text{N}_2\\text{O}_5 \\to 2\\text{N}_2\\text{O}_4 + \\text{O}_2$ gives $p_{\\text{N}_2\\text{O}_5} = p_i - 2(p_t - p_i)$.',
      'In Arrhenius two-temperature problems, ALWAYS convert $T_1, T_2$ into Kelvin ($\\text{K}$) and keep $E_a$ in $\\text{J mol}^{-1}$ when using $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$.',
      'When explaining catalysis, state BOTH halves for full marks: (1) catalyst lowers $E_a$ via an alternate pathway, and (2) it does NOT change $\\Delta G, \\Delta H$, or equilibrium constant $K$.',
      'When writing Collision Theory conditions for an effective collision, explicitly state BOTH energy barrier ($E \\ge E_a$) AND orientation barrier (steric factor $P$).',
    ],
    examKeywords: [
      'rate law',
      'order of reaction',
      'molecularity',
      'Rate-Determining Step',
      'elementary reaction',
      'complex reaction',
      'zero-order',
      'first-order',
      'half-life',
      'independent of initial concentration',
      'radioactive decay',
      'Pseudo First-Order',
      'large excess',
      'Arrhenius equation',
      'activation energy',
      'Maxwell–Boltzmann',
      'alternate reaction mechanism',
      'equilibrium constant',
      'effective collision',
      'Threshold Energy',
      'Orientation Barrier',
      'steric factor',
      'collision frequency',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · CLASS XII CH. 3',
      tabLabel: 'Exam Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Order ($n$) is experimental (zero, integer, or fractional); Molecularity is theoretical for an elementary step ($1, 2, 3$ only). Units of $k = (\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$.',
        'Zero-order: $k = ([R]_0 - [R])/t$ and $t_{1/2} = [R]_0 / (2k)$. First-order: $k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}$ and $t_{1/2} = \\dfrac{0.693}{k}$ (independent of $[R]_0$).',
        'Pseudo first-order reactions (acid hydrolysis of ethyl acetate, inversion of cane sugar) are bimolecular ($\\text{molecularity} = 2$) but first-order because $\\text{H}_2\\text{O}$ is in large excess.',
        'Arrhenius: $k = A e^{-E_a / RT}$; every $10\\text{ K}$ rise nearly doubles $k$. A catalyst lowers $E_a$ via an alternate pathway without changing $\\Delta G$ or $K$. Collision Theory: $\\text{Rate} = P Z_{AB} e^{-E_a / RT}$.',
      ],
      definitions: [
        {
          term: 'Pseudo First-Order Reaction',
          text: 'A higher-order (bimolecular) reaction that behaves as a first-order reaction when one reactant (e.g. water) is taken in large excess so its concentration remains practically constant.',
          latex: '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O (excess)} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}',
        },
        {
          term: 'Activation Energy ($E_a$)',
          text: 'The minimum extra kinetic energy required by reactant molecules over their average energy to form the unstable intermediate (activated complex) and convert into products.',
          latex: 'E_a = E_{\\text{threshold}} - E_{\\text{reactants}}',
        },
        {
          term: 'Effective Collision (Collision Theory)',
          text: 'A collision between reactant molecules that leads to product formation because it satisfies both the Energy Barrier ($E \\ge E_{\\text{threshold}}$) and the Orientation Barrier (proper steric geometry $P$).',
          latex: '\\text{Rate} = P\\, Z_{AB}\\, e^{-E_a / R T}',
        },
      ],
      formulas: [
        {
          label: 'Zero-Order Integrated Law & Half-Life',
          latex: 'k = \\dfrac{[R]_0 - [R]}{t}, \\qquad t_{1/2} = \\dfrac{[R]_0}{2k}',
        },
        {
          label: 'First-Order Integrated Law, Half-Life & Gas-Phase Pressure Form',
          latex: 'k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}, \\qquad t_{1/2} = \\dfrac{0.693}{k}, \\qquad k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}',
        },
        {
          label: 'Arrhenius Linear & Two-Temperature Equations',
          latex: '\\log k = \\log A - \\dfrac{E_a}{2.303 R T}, \\qquad \\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]',
        },
      ],
      comparisonTable: {
        title: 'Zero-Order vs. First-Order Kinetics At-a-Glance',
        columns: ['Feature', 'Zero-Order ($n = 0$)', 'First-Order ($n = 1$)'],
        rows: [
          ['Unit of $k$', '$\\text{mol L}^{-1}\\text{ s}^{-1}$', '$\\text{s}^{-1}$ (or $\\text{min}^{-1}$ / $\\text{yr}^{-1}$)'],
          ['Linear Graph & Slope', '$[R]$ vs. $t$; $\\text{Slope} = -k$', '$\\log([R]_0/[R])$ vs. $t$; $\\text{Slope} = k/2.303$'],
          ['Half-Life ($t_{1/2}$)', '$t_{1/2} = [R]_0 / (2k) \\propto [R]_0$', '$t_{1/2} = 0.693 / k$ (independent of $[R]_0$)'],
          ['Classic NCERT Examples', '$\\text{NH}_3$ on hot Pt; $\\text{HI}$ on Au', 'Radioactive decay; $\\text{N}_2\\text{O}_5$; $\\text{C}_2\\text{H}_4 + \\text{H}_2$'],
        ],
      },
      examPointers: [
        {
          title: 'First-Order Milestone Ratios',
          detail:
            'Memorise two classic Board proofs: $t_{99.9\\%} = 10 \\times t_{1/2}$ and $t_{75\\%} = 2 \\times t_{1/2}$ (since $75\\%$ gone leaves $25\\% = (1/2)^2$, which takes exactly 2 half-lives).',
          latex: 't_{75\\%} = 2\\,t_{1/2}, \\qquad t_{99.9\\%} = 10\\,t_{1/2}',
        },
        {
          title: 'Graphical Slope Shortcut for Arrhenius Plot',
          detail:
            'If a question gives $\\text{Slope} = -4250\\text{ K}$ for a $\\log k$ vs. $1/T$ graph, immediately compute $E_a = -\\text{Slope} \\times 2.303 \\times 8.314\\text{ J mol}^{-1}$.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-3-q1',
        questionNumber: 'NCERT EXAMPLE 3.8',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Show that in a first-order reaction, the time required for completion of $99.9\\%$ is $10$ times the half-life ($t_{1/2}$) of the reaction.',
        solutionSteps: [
          'Given: First-order reaction. Let initial concentration be $[R]_0 = 100$.',
          'Step 1 — Time for $99.9\\%$ completion ($t_{99.9\\%}$): Remaining concentration $[R] = 100 - 99.9 = 0.1 = [R]_0 / 1000$. Using $t = \\dfrac{2.303}{k}\\log\\dfrac{[R]_0}{[R]}$:',
          'Substitution: $t_{99.9\\%} = \\dfrac{2.303}{k}\\log\\left(\\dfrac{100}{0.1}\\right) = \\dfrac{2.303}{k}\\log(10^3) = \\dfrac{2.303 \\times 3}{k} = \\dfrac{6.909}{k}$.',
          'Step 2 — Half-life ($t_{1/2}$, $50\\%$ completion): $[R] = 50 \\implies t_{1/2} = \\dfrac{2.303}{k}\\log\\left(\\dfrac{100}{50}\\right) = \\dfrac{2.303 \\times 0.3010}{k} = \\dfrac{0.693}{k}$.',
          'Final Answer (Ratio): $\\dfrac{t_{99.9\\%}}{t_{1/2}} = \\dfrac{6.909 / k}{0.693 / k} = 9.97 \\approx 10$. Hence proved: $t_{99.9\\%} = 10 \\times t_{1/2}$.',
        ],
        equation: '\\dfrac{t_{99.9\\%}}{t_{1/2}} = \\dfrac{6.909 / k}{0.693 / k} = 9.97 \\approx 10 \\implies t_{99.9\\%} = 10\\,t_{1/2}',
      },
      {
        id: 'c12-3-q2',
        questionNumber: 'NCERT EXERCISE 3.16',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The rate constant for a first-order reaction is $60\\text{ s}^{-1}$. How much time will it take to reduce the initial concentration of the reactant to its $1/16\\text{th}$ value?',
        solutionSteps: [
          'Given: First-order rate constant $k = 60\\text{ s}^{-1}$; final remaining concentration $[R] = \\dfrac{[R]_0}{16} \\implies \\dfrac{[R]_0}{[R]} = 16$.',
          'Formula: $t = \\dfrac{2.303}{k}\\log\\dfrac{[R]_0}{[R]}$.',
          'Substitution: $t = \\dfrac{2.303}{60\\text{ s}^{-1}}\\log(16) = \\dfrac{2.303}{60} \\times \\log(2^4) = \\dfrac{2.303 \\times 4 \\times 0.3010}{60}$.',
          'Calculation: $t = \\dfrac{2.773}{60} = 0.0462\\text{ s} = 4.62 \\times 10^{-2}\\text{ s}$.',
          'Final Answer: Time required $= 4.62 \\times 10^{-2}\\text{ s}$ (also verifiable as exactly $4$ half-lives: $4 \\times 0.693 / 60 = 4.62 \\times 10^{-2}\\text{ s}$).',
        ],
        equation: 't = \\dfrac{2.303}{60}\\log(16) = \\dfrac{2.303 \\times 1.2041}{60} = 4.62 \\times 10^{-2}\\text{ s}',
      },
      {
        id: 'c12-3-q3',
        questionNumber: 'NCERT EXERCISE 3.17',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The half-life for radioactive decay of $^{14}\\text{C}$ is $5730\\text{ years}$. An archaeological artifact containing wood had only $80\\%$ of the $^{14}\\text{C}$ found in a living tree. Estimate the age of the sample.',
        solutionSteps: [
          'Given: Radioactive decay follows first-order kinetics; $t_{1/2} = 5730\\text{ years}$; $[R]_0 = 100$, remaining $[R] = 80$.',
          'Step 1 — Decay Constant ($k$): $k = \\dfrac{0.693}{t_{1/2}} = \\dfrac{0.693}{5730\\text{ years}} = 1.209 \\times 10^{-4}\\text{ year}^{-1}$.',
          'Step 2 — Integrated First-Order Formula: $t = \\dfrac{2.303}{k}\\log\\dfrac{[R]_0}{[R]} = \\dfrac{2.303 \\times 5730}{0.693}\\log\\left(\\dfrac{100}{80}\\right)$.',
          'Substitution: Since $\\log(1.25) = 0.09691$, $t = 19042 \\times 0.09691 = 1845.4\\text{ years}$.',
          'Final Answer: Estimated age of the wooden artifact $= 1845\\text{ years}$.',
        ],
        equation: 't = \\dfrac{2.303 \\times 5730}{0.693}\\log\\left(\\dfrac{100}{80}\\right) = 1845\\text{ years}',
      },
      {
        id: 'c12-3-q4',
        questionNumber: 'NCERT EXERCISE 3.19',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'A first-order reaction takes $40\\text{ minutes}$ for $30\\%$ decomposition. Calculate $t_{1/2}$. (Given: $\\log 1.428 = 0.1548$.)',
        solutionSteps: [
          'Given: $t = 40\\text{ min}$; let $[R]_0 = 100$. Since $30\\%$ decomposes, remaining concentration $[R] = 100 - 30 = 70$.',
          'Step 1 — Rate Constant ($k$): $k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]} = \\dfrac{2.303}{40\\text{ min}}\\log\\left(\\dfrac{100}{70}\\right) = \\dfrac{2.303}{40}\\log(1.428)$.',
          'Substitution: $k = \\dfrac{2.303 \\times 0.1548}{40} = \\dfrac{0.3565}{40} = 8.91 \\times 10^{-3}\\text{ min}^{-1}$.',
          'Step 2 — Half-Life ($t_{1/2}$): $t_{1/2} = \\dfrac{0.693}{k} = \\dfrac{0.693}{8.91 \\times 10^{-3}\\text{ min}^{-1}} = 77.78\\text{ min}$.',
          'Final Answer: $k = 8.91 \\times 10^{-3}\\text{ min}^{-1}$ and half-life $t_{1/2} = 77.78\\text{ min}$.',
        ],
        equation: 'k = 8.91 \\times 10^{-3}\\text{ min}^{-1}, \\qquad t_{1/2} = \\dfrac{0.693}{8.91 \\times 10^{-3}} = 77.78\\text{ min}',
      },
      {
        id: 'c12-3-q5',
        questionNumber: 'NCERT EXAMPLE 3.6',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The following data were obtained during the first-order thermal decomposition of $\\text{N}_2\\text{O}_5(g)$ at constant volume: $2\\text{N}_2\\text{O}_5(g) \\longrightarrow 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$. At $t = 0\\text{ s}$, total pressure $p_i = 0.5\\text{ atm}$; at $t = 100\\text{ s}$, total pressure $p_t = 0.512\\text{ atm}$. Calculate the rate constant $k$.',
        solutionSteps: [
          'Given: $2\\text{N}_2\\text{O}_5(g) \\longrightarrow 2\\text{N}_2\\text{O}_4(g) + \\text{O}_2(g)$; initial pressure $p_i = 0.5\\text{ atm}$; total pressure at $t = 100\\text{ s}$ is $p_t = 0.512\\text{ atm}$.',
          'Step 1 — ICE Pressure Table: If partial pressure of $\\text{N}_2\\text{O}_5$ drops by $2x$, then $p_{\\text{N}_2\\text{O}_5} = 0.5 - 2x$, $p_{\\text{N}_2\\text{O}_4} = 2x$, and $p_{\\text{O}_2} = x$.',
          'Step 2 — Relate $x$ to Total Pressure ($p_t$): $p_t = (0.5 - 2x) + 2x + x = 0.5 + x \\implies x = p_t - 0.5 = 0.512 - 0.5 = 0.012\\text{ atm}$.',
          'Step 3 — Partial Pressure of $\\text{N}_2\\text{O}_5$ at $100\\text{ s}$: $p_{\\text{N}_2\\text{O}_5} = 0.5 - 2(0.012) = 0.476\\text{ atm}$.',
          'Step 4 — Rate Constant ($k$): $k = \\dfrac{2.303}{100\\text{ s}}\\log\\left(\\dfrac{0.5}{0.476}\\right) = 0.02303 \\times 0.0216 = 4.98 \\times 10^{-4}\\text{ s}^{-1}$ (official NCERT rounded value; $4.92 \\times 10^{-4}\\text{ s}^{-1}$ unrounded).',
        ],
        equation: 'p_{\\text{N}_2\\text{O}_5} = 0.476\\text{ atm} \\implies k = \\dfrac{2.303}{100}\\log\\left(\\dfrac{0.5}{0.476}\\right) = 4.98 \\times 10^{-4}\\text{ s}^{-1}',
      },
      {
        id: 'c12-3-q6',
        questionNumber: 'NCERT EXAMPLE 3.10',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The rate constants of a reaction at $500\\text{ K}$ and $700\\text{ K}$ are $0.02\\text{ s}^{-1}$ and $0.07\\text{ s}^{-1}$ respectively. Calculate the values of activation energy ($E_a$) and pre-exponential factor ($A$).',
        solutionSteps: [
          'Given: $T_1 = 500\\text{ K}$, $k_1 = 0.02\\text{ s}^{-1}$; $T_2 = 700\\text{ K}$, $k_2 = 0.07\\text{ s}^{-1}$; $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$.',
          'Step 1 — Arrhenius Two-Temperature Formula: $\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]$.',
          'Substitution: $\\log\\left(\\dfrac{0.07}{0.02}\\right) = \\log(3.5) = 0.5441 = \\dfrac{E_a}{2.303 \\times 8.314}\\left[\\dfrac{700 - 500}{500 \\times 700}\\right]$.',
          'Solve for $E_a$: $E_a = \\dfrac{0.5441 \\times 19.147 \\times 350000}{200} = 18{,}231\\text{ J mol}^{-1} = 18.23\\text{ kJ mol}^{-1}$.',
          'Step 2 — Frequency Factor ($A$): From $k_1 = A\\,e^{-E_a / R T_1}$, $0.02 = A\\,e^{-18231 / (8.314 \\times 500)} = A\\,e^{-4.386} = A(0.01245) \\implies A = \\dfrac{0.02}{0.01245} = 1.61\\text{ s}^{-1}$.',
        ],
        equation: 'E_a = 18.23\\text{ kJ mol}^{-1}, \\qquad A = 1.61\\text{ s}^{-1}',
      },
      {
        id: 'c12-3-q7',
        questionNumber: 'NCERT EXERCISE 3.26',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The decomposition of a hydrocarbon follows the equation $k = (4.5 \\times 10^{11}\\text{ s}^{-1})\\,e^{-28000\\text{ K}/T}$. Calculate the activation energy ($E_a$).',
        solutionSteps: [
          'Given equation: $k = (4.5 \\times 10^{11}\\text{ s}^{-1})\\,e^{-28000\\text{ K}/T}$.',
          'Formula — Standard Arrhenius Equation: $k = A\\,e^{-E_a / (R T)}$.',
          'Step 1 — Compare Exponents: Equating the exponents directly gives $\\dfrac{E_a}{R} = 28000\\text{ K}$ (and $A = 4.5 \\times 10^{11}\\text{ s}^{-1}$).',
          'Step 2 — Substitution ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$): $E_a = 28000\\text{ K} \\times 8.314\\text{ J K}^{-1}\\text{ mol}^{-1} = 232{,}792\\text{ J mol}^{-1}$.',
          'Final Answer: $E_a = 232.79\\text{ kJ mol}^{-1}$.',
        ],
        equation: '\\dfrac{E_a}{R} = 28000\\text{ K} \\implies E_a = 28000 \\times 8.314 = 232.79\\text{ kJ mol}^{-1}',
      },
      {
        id: 'c12-3-q8',
        questionNumber: 'NCERT EXERCISE 3.29',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'The time required for $10\\%$ completion of a first-order reaction at $298\\text{ K}$ is equal to that required for its $25\\%$ completion at $308\\text{ K}$. If the value of $A$ is $4 \\times 10^{10}\\text{ s}^{-1}$, calculate $k$ at $318\\text{ K}$ and $E_a$.',
        solutionSteps: [
          'Given: $T_1 = 298\\text{ K}$ ($10\\%$ done $\\implies 90\\%$ left); $T_2 = 308\\text{ K}$ ($25\\%$ done $\\implies 75\\%$ left); $t_1 = t_2$; $A = 4 \\times 10^{10}\\text{ s}^{-1}$.',
          'Step 1 — Ratio $k_2 / k_1$: $t = \\dfrac{2.303}{k_1}\\log\\dfrac{100}{90} = \\dfrac{2.303}{k_2}\\log\\dfrac{100}{75} \\implies \\dfrac{k_2}{k_1} = \\dfrac{\\log(1.333)}{\\log(1.111)} = \\dfrac{0.1249}{0.0458} = 2.728$.',
          'Step 2 — Activation Energy ($E_a$): $\\log(2.728) = 0.4358 = \\dfrac{E_a}{2.303 \\times 8.314}\\left[\\dfrac{308 - 298}{298 \\times 308}\\right] \\implies E_a = 76{,}640\\text{ J mol}^{-1} = 76.64\\text{ kJ mol}^{-1}$.',
          'Step 3 — Rate Constant $k$ at $318\\text{ K}$: $\\log k = \\log(4 \\times 10^{10}) - \\dfrac{76640}{2.303 \\times 8.314 \\times 318} = 10.6021 - 12.5872 = -1.9851$.',
          'Final Answer: $E_a = 76.64\\text{ kJ mol}^{-1}$; taking antilog, $k_{318\\text{ K}} = \\text{antilog}(-1.9851) = 1.04 \\times 10^{-2}\\text{ s}^{-1}$.',
        ],
        equation: 'E_a = 76.64\\text{ kJ mol}^{-1}, \\qquad k_{318\\text{ K}} = 1.04 \\times 10^{-2}\\text{ s}^{-1}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-3-bp1',
        code: 'ASSERTION–REASON · 1 MARK · ORDER VS. MOLECULARITY',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Read the Assertion (A) and Reason (R) carefully and choose the correct CBSE Board option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is NOT the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        question:
          'Assertion (A): Order of a reaction can be zero or fractional, whereas molecularity of an elementary reaction is always a positive integer ($1, 2$, or $3$). Reason (R): Order is an experimentally determined quantity from the rate law, while molecularity represents the number of reacting species colliding simultaneously in an elementary step.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Experimental rate laws regularly yield zero-order ($\\text{NH}_3$ on hot Pt) or fractional-order ($\\text{CH}_3\\text{CHO}$ pyrolysis, $n = 1.5$) kinetics, whereas a fraction or zero number of molecules cannot simultaneously collide.',
          'Reason (R) is TRUE and directly explains why order can take zero/fractional values while molecularity is strictly restricted to small positive integers.',
          'CBSE Marking Scheme [1 Mark]: Option (a).',
        ],
        finalAnswer: '(a) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-3-bp2',
        code: 'ASSERTION–REASON · 1 MARK · CATALYST & EQUILIBRIUM',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Read the Assertion (A) and Reason (R) carefully and choose the correct CBSE Board option (a / b / c / d).',
        question:
          'Assertion (A): Adding a positive catalyst increases the rate of a reversible reaction without changing its Gibbs free energy ($\\Delta G$) or equilibrium constant ($K$). Reason (R): A positive catalyst provides an alternate reaction pathway of lower activation energy for BOTH the forward and backward reactions equally.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Catalysts affect only kinetic speed, never thermodynamic state functions ($\\Delta H, \\Delta G$) or the equilibrium constant $K$.',
          'Reason (R) is TRUE and directly explains Assertion (A): Lowering $E_a$ by the exact same amount for forward and reverse pathways accelerates $k_f$ and $k_b$ by the same factor, keeping $K = k_f / k_b$ unchanged.',
          'CBSE Marking Scheme [1 Mark]: Option (a).',
        ],
        finalAnswer: '(a) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-3-bp3',
        code: 'SHORT ANSWER · 2 MARKS · IDENTIFYING ORDER FROM UNITS OF k',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'The rate constant $k$ for two different reactions is reported experimentally as: (i) $k = 2.3 \\times 10^{-5}\\text{ L mol}^{-1}\\text{ s}^{-1}$ and (ii) $k = 3 \\times 10^{-4}\\text{ s}^{-1}$.',
        question:
          '(a) Identify the order of reaction for (i) and (ii) using the general unit formula. [1 Mark] (b) For reaction (ii), how does the half-life ($t_{1/2}$) change if the initial concentration of reactant is doubled? [1 Mark]',
        stepByStepAnalysis: [
          '(a) [1 Mark] General unit of $k = (\\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}$. For (i), $\\text{L mol}^{-1}\\text{ s}^{-1} = (\\text{mol L}^{-1})^{-1}\\text{ s}^{-1} \\implies 1 - n = -1 \\implies n = 2$ (Second-order reaction). For (ii), $\\text{s}^{-1} = (\\text{mol L}^{-1})^{0}\\text{ s}^{-1} \\implies 1 - n = 0 \\implies n = 1$ (First-order reaction).',
          '(b) [1 Mark] Because reaction (ii) is first-order, its half-life $t_{1/2} = 0.693 / k$ is completely independent of initial concentration $[R]_0$. Therefore, doubling $[R]_0$ produces NO change in $t_{1/2}$.',
        ],
        finalAnswer: '(a) (i) Second order ($n = 2$), (ii) First order ($n = 1$); (b) $t_{1/2}$ remains unchanged (independent of $[R]_0$).',
      },
      {
        id: 'c12-3-bp4',
        code: 'INITIAL-RATE DATA TABLE · 3 MARKS · RATE LAW & k',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'The following initial-rate data were collected for the reaction $2\\text{A} + \\text{B} \\longrightarrow \\text{C} + \\text{D}$: Exp I: $[\\text{A}]=0.1\\text{ M}, [\\text{B}]=0.1\\text{ M}, \\text{Rate}=6.0 \\times 10^{-3}\\text{ M min}^{-1}$; Exp II: $[\\text{A}]=0.3\\text{ M}, [\\text{B}]=0.2\\text{ M}, \\text{Rate}=7.2 \\times 10^{-2}\\text{ M min}^{-1}$; Exp III: $[\\text{A}]=0.3\\text{ M}, [\\text{B}]=0.4\\text{ M}, \\text{Rate}=2.88 \\times 10^{-1}\\text{ M min}^{-1}$; Exp IV: $[\\text{A}]=0.4\\text{ M}, [\\text{B}]=0.1\\text{ M}, \\text{Rate}=2.40 \\times 10^{-2}\\text{ M min}^{-1}$.',
        question:
          'Determine (i) the order with respect to $\\text{A}$ and $\\text{B}$, (ii) the rate law expression and overall order, and (iii) the rate constant $k$ with proper units.',
        stepByStepAnalysis: [
          'Step 1 [1 Mark — Order in $\\text{A}$]: Let $\\text{Rate} = k[\\text{A}]^x[\\text{B}]^y$. Divide Exp IV by Exp I (where $[\\text{B}] = 0.1\\text{ M}$ cancels): $\\dfrac{2.40 \\times 10^{-2}}{6.0 \\times 10^{-3}} = \\left(\\dfrac{0.4}{0.1}\\right)^x \\implies 4 = 4^x \\implies x = 1$.',
          'Step 2 [1 Mark — Order in $\\text{B}$ & Rate Law]: Divide Exp III by Exp II (where $[\\text{A}] = 0.3\\text{ M}$ cancels): $\\dfrac{2.88 \\times 10^{-1}}{7.2 \\times 10^{-2}} = \\left(\\dfrac{0.4}{0.2}\\right)^y \\implies 4 = 2^y \\implies y = 2$. Rate Law: $\\text{Rate} = k[\\text{A}]^1[\\text{B}]^2$; overall order $= 1 + 2 = 3$.',
          'Step 3 [1 Mark — Rate Constant $k$]: Substitute Exp I into rate law: $k = \\dfrac{6.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ min}^{-1}}{(0.1\\text{ mol L}^{-1})(0.1\\text{ mol L}^{-1})^2} = \\dfrac{6.0 \\times 10^{-3}}{10^{-3}} = 6.0\\text{ mol}^{-2}\\text{ L}^2\\text{ min}^{-1}$.',
        ],
        finalAnswer: 'Order in $\\text{A} = 1$, Order in $\\text{B} = 2$; $\\text{Rate} = k[\\text{A}][\\text{B}]^2$ (overall order $= 3$); $k = 6.0\\text{ mol}^{-2}\\text{ L}^2\\text{ min}^{-1}$.',
        equation: '\\text{Rate} = k[\\text{A}][\\text{B}]^2, \\qquad k = 6.0\\text{ mol}^{-2}\\text{ L}^2\\text{ min}^{-1}',
      },
      {
        id: 'c12-3-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · RADIOACTIVE DECAY & PSEUDO FIRST-ORDER',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'First-order kinetics governs processes across vastly different timescales—from medical radioisotopes like $^{131}\\text{I}$ ($t_{1/2} = 8\\text{ days}$) used in thyroid imaging to the acid-catalysed hydrolysis of ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) carried out in large excess of aqueous solvent.',
        question:
          '(i) Why is the acid-catalysed hydrolysis of ethyl acetate classified as a Pseudo First-Order reaction even though two molecules participate? [1 Mark] (ii) State the molecularity and order of ethyl acetate hydrolysis. [1 Mark] (iii) For a hospital sample of $^{131}\\text{I}$ ($t_{1/2} = 8\\text{ days}$), what fraction remains after $24\\text{ days}$, and how does its half-life change if the initial dose is tripled? [2 Marks]',
        stepByStepAnalysis: [
          '(i) [1 Mark] Water is present in such large excess that its concentration remains practically unchanged throughout hydrolysis. Hence $[\\text{H}_2\\text{O}]$ merges into $k\'$ to give an apparent first-order rate law $\\text{Rate} = k[\\text{CH}_3\\text{COOC}_2\\text{H}_5]$.',
          '(ii) [1 Mark] Molecularity $= 2$ (bimolecular), Order $= 1$ (pseudo first-order).',
          '(iii) [2 Marks] Number of half-lives in $24\\text{ days} = 24 / 8 = 3$. Remaining fraction $= (1/2)^3 = 1/8$ ($12.5\\%$). Because radioactive decay is strictly first-order ($t_{1/2} = 0.693/k$), tripling the initial dose does NOT change the half-life (remains $8\\text{ days}$).',
        ],
        finalAnswer:
          '(i) Excess $\\text{H}_2\\text{O}$ stays virtually constant; (ii) Molecularity $= 2$, Order $= 1$; (iii) $1/8$ ($12.5\\%$) remains after $24\\text{ days}$, and $t_{1/2}$ stays $8\\text{ days}$ (independent of initial dose).',
      },
      {
        id: 'c12-3-bp6',
        code: 'BOARD NUMERICAL · 3 MARKS · ARRHENIUS ACTIVATION ENERGY',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'Raising the temperature of a chemical reaction shifts the Maxwell–Boltzmann distribution rightward and accelerates the rate constant exponentially.',
        question:
          'The rate of a chemical reaction doubles when its temperature is increased from $293\\text{ K}$ to $313\\text{ K}$. Calculate the activation energy ($E_a$) of the reaction in $\\text{kJ mol}^{-1}$. (Given: $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\log 2 = 0.3010$.)',
        stepByStepAnalysis: [
          'Step 1 [1 Mark — Given & Formula]: $T_1 = 293\\text{ K}$, $T_2 = 313\\text{ K}$, $\\dfrac{k_2}{k_1} = 2$. Using $\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303 R}\\left[\\dfrac{T_2 - T_1}{T_1 T_2}\\right]$.',
          'Step 2 [1 Mark — Substitution]: $\\log 2 = \\dfrac{E_a}{2.303 \\times 8.314}\\left[\\dfrac{313 - 293}{293 \\times 313}\\right] \\implies 0.3010 = \\dfrac{E_a}{19.147} \\times \\dfrac{20}{91709}$.',
          'Step 3 [1 Mark — Calculation & SI Units]: $E_a = \\dfrac{0.3010 \\times 19.147 \\times 91709}{20} = 26{,}427\\text{ J mol}^{-1} = 26.43\\text{ kJ mol}^{-1}$.',
        ],
        finalAnswer: 'Activation energy $E_a = 26.43\\text{ kJ mol}^{-1}$.',
        equation: 'E_a = \\dfrac{0.3010 \\times 2.303 \\times 8.314 \\times 293 \\times 313}{20} = 26.43\\text{ kJ mol}^{-1}',
      },
    ],
  },
  {
    id: 'c12-ch4',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 4,
    title: 'd- and f-Block Elements',
    subtitle:
      'Electronic configuration anomalies, periodic trends & E° reasoning vault, spin-only magnetic moment, K₂Cr₂O₇ & KMnO₄ redox chemistry, and lanthanoid vs. actinoid contraction',
    accessionCode: 'ACC. XII.04 · TRANSITION METALS',
    linkedSpecimenId: 'cft-sn-explorer',
    diagramType: 'lanthanoid-contraction',
    headerMeta: [
      'CBSE Weightage: 7 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'Redox Equations & Give-Reason Vault',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'Incompletely filled $(n-1)d$ subshells transform the central block of the periodic table into a showcase of vivid hues, high enthalpies of atomisation, catalytic mastery, and versatile redox chemistry. Carrying 7 marks in CBSE Board examinations, d- and f-Block Elements rewards sharp conceptual reasoning on $E^\\circ$ anomalies, balanced dichromate/permanganate ionic equations, and lanthanoid contraction.',
    sections: [
      {
        heading: '01. Electronic Configuration, Definition & Anomalies',
        prose: [
          'The $d$-block occupies Groups 3 to 12 in the middle of the periodic table, comprising four transition series ($3d$: $\\text{Sc}$ to $\\text{Zn}$; $4d$: $\\text{Y}$ to $\\text{Cd}$; $5d$: $\\text{La}, \\text{Hf}$ to $\\text{Hg}$; $6d$: $\\text{Ac}, \\text{Rf}$ to $\\text{Cn}$) with general outer electronic configuration $(n-1)d^{1\\text{–}10}\\,ns^{1\\text{–}2}$. Because $(n-1)d$ and $ns$ orbitals lie very close in energy, both sets of electrons participate in chemical bonding and metallic cohesion.',
          'When transition metals form cations, electrons are ALWAYS lost first from the outermost $ns$ orbital before any $(n-1)d$ electrons are removed (for example, $\\text{Fe} = [\\text{Ar}]3d^6 4s^2 \\implies \\text{Fe}^{2+} = [\\text{Ar}]3d^6$ and $\\text{Fe}^{3+} = [\\text{Ar}]3d^5$). Two famous ground-state configuration exceptions appear in the $3d$ series: Chromium ($Z = 24$) and Copper ($Z = 29$).',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · CH 4.1',
            title: 'Transition Element (Strict IUPAC & NCERT Criterion)',
            body:
              'A transition element is defined as a $d$-block element that has incompletely filled $d$-orbitals in its ground state OR in any one of its common oxidation states.',
            equation:
              '\\text{Cr }(Z=24): [\\text{Ar}]\\,3d^5 4s^1, \\qquad \\text{Cu }(Z=29): [\\text{Ar}]\\,3d^{10} 4s^1 \\implies \\text{Cu}^{2+}: [\\text{Ar}]\\,3d^9',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS (MOST REPEATED)',
            question: 'Why are $\\text{Zn, Cd}$, and $\\text{Hg}$ NOT regarded as transition elements, whereas $\\text{Cu}$ (and $\\text{Ag}$) ARE transition elements?',
            points: [
              'Group 12 metals ($\\text{Zn, Cd, Hg}$) have completely filled $(n-1)d^{10}$ subshells in BOTH their ground state ($d^{10}s^2$) and their only common $+2$ oxidation state ($\\text{Zn}^{2+} = 3d^{10}, \\text{Cd}^{2+} = 4d^{10}, \\text{Hg}^{2+} = 5d^{10}$). Therefore, they are $d$-block elements but NOT transition elements.',
              'Although Copper ($3d^{10}4s^1$) and Silver ($4d^{10}5s^1$) have filled $d^{10}$ subshells in the ground state, they exhibit $+2$ oxidation states ($\\text{Cu}^{2+} = 3d^9$ and $\\text{Ag}^{2+} = 4d^9$) with an incompletely filled $d$-subshell—so they ARE true transition elements.',
            ],
          },
          {
            marksLabel: 'BOARD GIVE REASON · 1–2 MARKS',
            question: 'Why do $\\text{Cr}$ ($[\\text{Ar}]3d^5 4s^1$) and $\\text{Cu}$ ($[\\text{Ar}]3d^{10} 4s^1$) exhibit exceptional ground-state electronic configurations?',
            points: [
              'Half-filled ($3d^5$) and completely filled ($3d^{10}$) degenerate $d$-subshells possess extra stability due to (i) symmetrical electron distribution around the nucleus and (ii) maximum exchange energy arising from parallel-spin electrons.',
              'The tiny energy gap between $3d$ and $4s$ orbitals allows one $4s$ electron to shift into $3d$, lowering the overall energy of the atom.',
            ],
          },
        ],
      },
      {
        heading: '02. Periodic Trends & The High-Yield “Give Reason” Vault ($E^\\circ$ Values)',
        prose: [
          'Across the $3d$ series from $\\text{Sc}$ to $\\text{Zn}$, metallic radii decrease initially as nuclear charge rises, remain nearly constant across $\\text{Fe–Co–Ni}$ (where increased shielding by added $d$-electrons balances nuclear attraction), and rise slightly at $\\text{Cu–Zn}$ due to $d$-electron inter-electronic repulsion. Enthalpies of atomisation ($\\Delta_a H^\\circ$) are remarkably high because both $(n-1)d$ and $ns$ electrons engage in strong metallic bonding—except sharp dips at $\\text{Mn}$ ($3d^5 4s^2$) and $\\text{Zn}$ ($3d^{10} 4s^2$) where stable subshells restrict $d$-orbital participation.',
          'The standard electrode potential $E^\\circ(\\text{M}^{2+}/\\text{M})$ is governed by the net sum of three enthalpy terms: enthalpy of atomisation ($\\Delta_a H^\\circ$), sum of first and second ionisation enthalpies ($\\Delta_i H_1 + \\Delta_i H_2$), and hydration enthalpy ($\\Delta_{\\text{hyd}} H^\\circ$). Master the five canonical CBSE Board reasoning questions below—at least two appear in virtually every Board paper.',
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'VAULT 01 · POSITIVE E° OF COPPER (2 MARKS)',
            question: 'Why is the $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})$ value positive ($+0.34\\text{ V}$), unlike all other $3d$ metals?',
            points: [
              'Transforming solid $\\text{Cu}(s)$ to hydrated $\\text{Cu}^{2+}(aq)$ requires a high enthalpy of atomisation ($\\Delta_a H^\\circ$) and high sum of ionisation enthalpies ($\\Delta_i H_1 + \\Delta_i H_2$).',
              'The negative hydration enthalpy ($\\Delta_{\\text{hyd}} H^\\circ$) released upon hydrating $\\text{Cu}^{2+}$ is NOT sufficient to balance this high energy input, leaving $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ positive (so $\\text{Cu}$ cannot liberate $\\text{H}_2$ from dilute acids).',
            ],
          },
          {
            marksLabel: 'VAULT 02 · Cr²⁺ REDUCING vs. Mn³⁺ OXIDISING (2 MARKS)',
            question: 'Why is $\\text{Cr}^{2+}$ strongly reducing while $\\text{Mn}^{3+}$ is strongly oxidising, even though both have a $3d^4$ configuration?',
            points: [
              '$\\text{Cr}^{2+}$ ($3d^4$) readily loses an electron to form $\\text{Cr}^{3+}$ ($3d^3$) because in aqueous octahedral complexes, $d^3$ has an extra-stable half-filled $t_{2g}^3$ level ($E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}^{2+}} = -0.41\\text{ V}$)—making $\\text{Cr}^{2+}$ a strong reducing agent.',
              'Conversely, $\\text{Mn}^{3+}$ ($3d^4$) readily gains an electron to form $\\text{Mn}^{2+}$ ($3d^5$) because $3d^5$ is an extra-stable half-filled $d$-subshell ($E^\\circ_{\\text{Mn}^{3+}/\\text{Mn}^{2+}} = +1.57\\text{ V}$)—making $\\text{Mn}^{3+}$ a strong oxidising agent.',
            ],
          },
          {
            marksLabel: 'VAULT 03 · DISPROPORTIONATION OF Cu⁺ (2 MARKS)',
            question: 'Why is $\\text{Cu}^+$ ($3d^{10}$) unstable and undergoes disproportionation in aqueous solution?',
            points: [
              'In water, $\\text{Cu}^+$ spontaneously disproportionates: $2\\text{Cu}^+(aq) \\longrightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$.',
              'Although removing the second electron requires high $\\Delta_i H_2$, the much more negative hydration enthalpy ($\\Delta_{\\text{hyd}} H^\\circ$) of the smaller, doubly charged $\\text{Cu}^{2+}$ ion more than compensates for $\\Delta_i H_2$, making $\\text{Cu}^{2+}(aq)$ thermodynamically much more stable than $\\text{Cu}^+(aq)$.',
            ],
          },
          {
            marksLabel: 'VAULT 04 · OXIDES vs. FLUORIDES (2 MARKS)',
            question: 'Why are the highest oxidation states of transition metals exhibited in oxides (like $\\text{Mn}_2\\text{O}_7$) rather than in fluorides (like $\\text{MnF}_4$)?',
            points: [
              'Oxygen can form multiple bonds ($p\\pi\\text{–}d\\pi$ double bonds) with transition metal atoms, allowing a single metal centre to reach its maximum oxidation state (e.g., $\\text{Mn}$ achieves $+7$ in $\\text{Mn}_2\\text{O}_7$).',
              'Fluorine can form only single bonds ($\\sigma$ bonds) with metals; steric crowding limits Manganese to $\\text{MnF}_4$ ($+4$) in fluorides.',
            ],
          },
          {
            marksLabel: 'VAULT 05 · Zr & Hf IDENTICAL RADII (1–2 MARKS)',
            question: 'Why do Zirconium ($4d$, $\\text{Zr} = 160\\text{ pm}$) and Hafnium ($5d$, $\\text{Hf} = 159\\text{ pm}$) possess almost identical atomic radii and chemical properties?',
            points: [
              'Between $\\text{La}$ ($Z = 57$) and $\\text{Hf}$ ($Z = 72$), 14 electrons fill the inner $4f$ subshell, causing Lanthanoid Contraction due to poor shielding by $4f$ electrons.',
              'The expected increase in atomic size from the $4d$ series to the $5d$ series is almost exactly cancelled out by lanthanoid contraction, making $\\text{Zr}$ and $\\text{Hf}$ (and $\\text{Nb/Ta}$) chemical twins.',
            ],
          },
        ],
      },
      {
        heading: '03. Magnetic Moment, Colour, Catalysis, Interstitial Compounds & Alloys',
        prose: [
          'Most transition metal ions are paramagnetic because they contain one or more unpaired electrons in their $(n-1)d$ orbitals. For first-row ($3d$) transition ions, orbital contribution to magnetism is quenched by the surrounding ligand field, so magnetic moment is calculated accurately using the spin-only formula expressed in Bohr Magnetons ($\\text{BM}$).',
          'Similarly, the iconic colours of hydrated transition ions arise from $d\\text{–}d$ electronic transitions: visible light promotes an unpaired electron from a lower-energy $d$-orbital to a higher-energy $d$-orbital, transmitting the complementary colour. Ions with empty $d^0$ ($\\text{Sc}^{3+}, \\text{Ti}^{4+}$) or completely filled $d^{10}$ ($\\text{Cu}^+, \\text{Zn}^{2+}$) subshells cannot undergo $d\\text{–}d$ transitions and are strictly colourless.',
        ],
        formulaCards: [
          {
            heading: 'SPIN-ONLY MAGNETIC MOMENT FORMULA (3d SERIES)',
            items: [
              {
                label: 'Spin-Only Magnetic Moment ($\\mu$)',
                latex: '\\mu = \\sqrt{n(n + 2)}\\text{ BM}',
                units: 'BM (Bohr Magneton)',
                note: 'Always remove $4s$ electrons FIRST before counting unpaired $3d$ electrons ($n$) using Hund’s rule!',
              },
            ],
            variableLegend: [
              { symbol: 'n', meaning: 'Number of unpaired electrons in the $(n-1)d$ subshell ($0$ to $5$)', unit: 'integer' },
              { symbol: '\\mu', meaning: 'Spin-only magnetic moment ($n = 0 \\implies$ diamagnetic; $n \\ge 1 \\implies$ paramagnetic)', unit: 'BM' },
            ],
          },
        ],
        tables: [
          {
            title: 'Spin-Only Magnetic Moment ($\\mu$) & Colour Quick-Lookup Table',
            columns: ['Unpaired $e^-$ ($n$)', 'Configuration(s)', 'Spin-Only $\\mu = \\sqrt{n(n+2)}$', 'Classic $3d$ Ion Examples & Colour'],
            rows: [
              ['$n = 0$', '$3d^0$ or $3d^{10}$', '$0.00\\text{ BM}$ (Diamagnetic)', '$\\text{Sc}^{3+}, \\text{Ti}^{4+}, \\text{Cu}^+, \\text{Zn}^{2+}$ — Colourless'],
              ['$n = 1$', '$3d^1$ or $3d^9$', '$\\sqrt{3} = 1.73\\text{ BM}$', '$\\text{Ti}^{3+}$ (Purple), $\\text{Cu}^{2+}$ (Blue)'],
              ['$n = 2$', '$3d^2$ or $3d^8$', '$\\sqrt{8} = 2.84\\text{ BM}$', '$\\text{V}^{3+}$ (Green), $\\text{Ni}^{2+}$ (Green)'],
              ['$n = 3$', '$3d^3$ or $3d^7$', '$\\sqrt{15} = 3.87\\text{ BM}$', '$\\text{V}^{2+}$ (Violet), $\\text{Cr}^{3+}$ (Violet), $\\text{Co}^{2+}$ (Pink)'],
              ['$n = 4$', '$3d^4$ or $3d^6$', '$\\sqrt{24} = 4.90\\text{ BM}$', '$\\text{Cr}^{2+}$ (Blue), $\\text{Mn}^{3+}$ (Violet), $\\text{Fe}^{2+}$ (Pale Green)'],
              ['$n = 5$', '$3d^5$', '$\\sqrt{35} = 5.92\\text{ BM}$', '$\\text{Mn}^{2+}$ (Pale Pink), $\\text{Fe}^{3+}$ (Yellow)'],
            ],
          },
        ],
        miniCards: {
          heading: 'FOUR SIGNATURE PROPERTIES OF TRANSITION METALS (BOARD SHORT NOTES)',
          columns: 2,
          items: [
            {
              badge: 'COLOUR & d–d TRANSITIONS',
              title: 'Why $d^1\\text{–}d^9$ Ions Are Coloured',
              body:
                'When visible light hits a hydrated $d^1\\text{–}d^9$ ion, an unpaired electron absorbs a specific wavelength to jump between split $d$-orbitals ($d\\text{–}d$ transition), showing the complementary colour. $d^0$ and $d^{10}$ ions are colourless (except LMCT oxoanions like $\\text{MnO}_4^-$ & $\\text{Cr}_2\\text{O}_7^{2-}$).',
            },
            {
              badge: 'CATALYTIC ACTIVITY',
              title: 'Why Transition Metals Act as Good Catalysts',
              body:
                'They adopt variable oxidation states (providing an alternate lower-$E_a$ path), form unstable reaction intermediates/complexes using vacant $d$-orbitals, and offer large surface area for adsorption. Examples: $\\text{V}_2\\text{O}_5$ (Contact Process), finely divided $\\text{Fe}$ (Haber Process), $\\text{Ni}$ (Hydrogenation).',
            },
            {
              badge: 'INTERSTITIAL COMPOUNDS',
              title: 'Non-Stoichiometric Interstitial Lattices',
              body:
                'Small non-metal atoms ($\\text{H, C, N, B}$) become trapped inside interstitial voids of metal crystal lattices (e.g. $\\text{TiC, Mn}_4\\text{N, Fe}_3\\text{H, VH}_{0.56}$). Characteristics: very high melting points, extreme hardness (some approach diamond), chemically inert, yet retain metallic conductivity.',
            },
            {
              badge: 'ALLOY FORMATION',
              title: 'Why Transition Metals Readily Form Alloys',
              body:
                'Transition metals possess very similar atomic radii (within $\\sim 15\\%$) and comparable crystal structures, allowing atoms of one metal to substitute smoothly for another in the metallic lattice (e.g., Brass: $\\text{Cu + Zn}$; Bronze: $\\text{Cu + Sn}$; Stainless steel: $\\text{Fe + Cr + Ni}$).',
            },
          ],
        },
      },
      {
        heading: '04. Potassium Dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) & Potassium Permanganate ($\\text{KMnO}_4$)',
        prose: [
          'Potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$, orange crystals, $\\text{Cr}$ in $+6$) and potassium permanganate ($\\text{KMnO}_4$, dark purple crystals, $\\text{Mn}$ in $+7$) are the two premier laboratory and industrial oxidising agents in Class XII chemistry. Both owe their intense colours to Ligand-to-Metal Charge Transfer (LMCT) despite containing $d^0$ metal centres.',
          'Use the Hide Products toggle above to drill every preparation step and all 11 CBSE-favourite balanced ionic redox equations until you can write every stoichiometric coefficient from memory.',
        ],
        equations: [
          {
            label: 'Preparation of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ · Step 1 (Roasting Chromite Ore with $\\text{Na}_2\\text{CO}_3$ in Excess Air)',
            latex: '4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\longrightarrow 8\\text{Na}_2\\text{CrO}_4\\text{ (Yellow)} + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2',
          },
          {
            label: 'Preparation of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ · Step 2 (Acidification) & Step 3 (Double Decomposition with $\\text{KCl}$)',
            latex: '2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\longrightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{Na}^+ + \\text{H}_2\\text{O}; \\qquad \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\longrightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7\\text{ (Orange)} + 2\\text{NaCl}',
          },
          {
            label: 'Preparation of $\\text{KMnO}_4$ from Pyrolusite ($\\text{MnO}_2$) · Step 1 (Alkaline Oxidative Fusion) & Step 2 (Acid Disproportionation)',
            latex: '2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\longrightarrow 2\\text{K}_2\\text{MnO}_4\\text{ (Dark Green)} + 2\\text{H}_2\\text{O}; \\qquad 3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\longrightarrow 2\\text{MnO}_4^-\\text{ (Purple)} + \\text{MnO}_2 + 2\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{Cr}_2\\text{O}_7^{2-}$ (1) · Oxidises Iodide ($\\text{I}^-$) to Iodine ($\\text{I}_2$)',
            latex: '\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{I}^- \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{I}_2 + 7\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{Cr}_2\\text{O}_7^{2-}$ (2) · Oxidises Ferrous ($\\text{Fe}^{2+}$) to Ferric ($\\text{Fe}^{3+}$)',
            latex: '\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{Cr}_2\\text{O}_7^{2-}$ (3) · Oxidises Hydrogen Sulphide ($\\text{H}_2\\text{S}$) to Sulphur ($\\text{S}$)',
            latex: '\\text{Cr}_2\\text{O}_7^{2-} + 8\\text{H}^+ + 3\\text{H}_2\\text{S} \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{S} + 7\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{Cr}_2\\text{O}_7^{2-}$ (4) · Oxidises Stannous ($\\text{Sn}^{2+}$) to Stannic ($\\text{Sn}^{4+}$)',
            latex: '\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 3\\text{Sn}^{2+} \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{Sn}^{4+} + 7\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{MnO}_4^-$ (1) · Oxidises Oxalate ($\\text{C}_2\\text{O}_4^{2-}$) to $\\text{CO}_2$ (at $333\\text{ K}$)',
            latex: '2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{C}_2\\text{O}_4^{2-} \\longrightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{MnO}_4^-$ (2) · Oxidises Ferrous ($\\text{Fe}^{2+}$) to Ferric ($\\text{Fe}^{3+}$)',
            latex: '\\text{MnO}_4^- + 8\\text{H}^+ + 5\\text{Fe}^{2+} \\longrightarrow \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{MnO}_4^-$ (3) · Oxidises Iodide ($\\text{I}^-$) to Iodine ($\\text{I}_2$)',
            latex: '2\\text{MnO}_4^- + 16\\text{H}^+ + 10\\text{I}^- \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{MnO}_4^-$ (4) · Oxidises Nitrite ($\\text{NO}_2^-$) to Nitrate ($\\text{NO}_3^-$)',
            latex: '2\\text{MnO}_4^- + 6\\text{H}^+ + 5\\text{NO}_2^- \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{NO}_3^- + 3\\text{H}_2\\text{O}',
          },
          {
            label: 'Acidified $\\text{MnO}_4^-$ (5) · Oxidises Sulphite ($\\text{SO}_3^{2-}$) to Sulphate ($\\text{SO}_4^{2-}$)',
            latex: '2\\text{MnO}_4^- + 6\\text{H}^+ + 5\\text{SO}_3^{2-} \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{SO}_4^{2-} + 3\\text{H}_2\\text{O}',
          },
          {
            label: 'Neutral / Faintly Alkaline $\\text{MnO}_4^-$ (1) · Oxidises Iodide ($\\text{I}^-$) to Iodate ($\\text{IO}_3^-$)',
            latex: '2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\longrightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-',
          },
          {
            label: 'Neutral / Faintly Alkaline $\\text{MnO}_4^-$ (2) · Oxidises Thiosulphate ($\\text{S}_2\\text{O}_3^{2-}$) to Sulphate ($\\text{SO}_4^{2-}$)',
            latex: '8\\text{MnO}_4^- + 3\\text{S}_2\\text{O}_3^{2-} + \\text{H}_2\\text{O} \\longrightarrow 8\\text{MnO}_2 + 6\\text{SO}_4^{2-} + 2\\text{OH}^-',
          },
        ],
        examTraps: [
          {
            title: 'Iodide Medium Trap ($\\text{I}_2$ vs. $\\text{IO}_3^-$) & Why $\\text{HCl}$ Is NEVER Used with $\\text{KMnO}_4$',
            warning:
              '(1) Always check the medium for $\\text{KMnO}_4 + \\text{I}^-$: in ACIDIC medium, $\\text{I}^-$ is oxidised to $\\text{I}_2$ (and $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$); in NEUTRAL or FAINTLY ALKALINE medium, $\\text{I}^-$ is oxidised all the way to iodate $\\text{IO}_3^-$ (and $\\text{MnO}_4^- \\to \\text{MnO}_2$)! (2) $\\text{HCl}$ is NEVER used to acidify $\\text{KMnO}_4$ in titrations because $\\text{KMnO}_4$ oxidises $\\text{HCl}$ itself to $\\text{Cl}_2(g)$; always use dilute $\\text{H}_2\\text{SO}_4$.',
            equations: [
              {
                label: 'Unwanted Side Reaction if HCl Is Used with KMnO₄',
                latex: '2\\text{MnO}_4^- + 16\\text{H}^+ + 10\\text{Cl}^- \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{Cl}_2(g) + 8\\text{H}_2\\text{O}',
              },
            ],
          },
        ],
      },
      {
        heading: '05. Inner Transition Elements — Lanthanoids ($4f$) & Actinoids ($5f$)',
        prose: [
          'The $f$-block comprises two inner transition series placed beneath the main periodic table: the Lanthanoids ($4f$ series, $\\text{Ce}$ $Z=58$ to $\\text{Lu}$ $Z=71$, following $\\text{La}$) and the Actinoids ($5f$ series, $\\text{Th}$ $Z=90$ to $\\text{Lr}$ $Z=103$, following $\\text{Ac}$). All lanthanoids are silvery-white soft metals whose chemistry is overwhelmingly dominated by the $+3$ oxidation state.',
          'Because $4f$ orbitals are diffuse and lie deep inside the atom, they exert very poor shielding of outer valence electrons from the steadily increasing nuclear charge—generating the celebrated Lanthanoid Contraction whose consequences echo across the entire $5d$ block.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT CORE CONCEPT · CH 4.5',
            title: 'Lanthanoid Contraction & Its Three Board Consequences',
            body:
              'The steady, regular decrease in atomic and ionic ($\\text{Ln}^{3+}$) radii across the lanthanoid series from Lanthanum ($\\text{La}^{3+} = 106\\text{ pm}$) to Lutetium ($\\text{Lu}^{3+} = 85\\text{ pm}$) due to the imperfect (poor) shielding of one $4f$ electron by another against rising nuclear charge. Three Consequences: (1) Identical radii of $4d$ & $5d$ pairs—$\\text{Zr}$ ($160\\text{ pm}$) $\\approx \\text{Hf}$ ($159\\text{ pm}$) and $\\text{Nb} \\approx \\text{Ta}$; (2) Decreasing basicity of hydroxides from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic) as covalent character increases with smaller $\\text{Ln}^{3+}$ size (Fajans’ rule); (3) Extreme difficulty in separating individual lanthanoids in pure state.',
          },
        ],
        miniCards: {
          heading: 'HIGH-YIELD LANTHANOID IONS & MISCHMETALL',
          columns: 3,
          items: [
            {
              badge: 'STRONG OXIDISING AGENT',
              title: 'Cerium(IV): $\\text{Ce}^{4+}$ ($4f^0$)',
              body:
                'Although $\\text{Ce}^{4+}$ attains a noble-gas $4f^0$ configuration, its high $E^\\circ(\\text{Ce}^{4+}/\\text{Ce}^{3+}) = +1.74\\text{ V}$ makes it a strong oxidising agent that readily reverts to the more stable common $+3$ lanthanoid state.',
            },
            {
              badge: 'STRONG REDUCING AGENT',
              title: 'Europium(II): $\\text{Eu}^{2+}$ ($4f^7$)',
              body:
                '$\\text{Eu}^{2+}$ gains stability from its half-filled $4f^7$ configuration, yet still acts as a strong reducing agent because it strongly prefers oxidising back to the characteristic $+3$ state ($\\text{Eu}^{3+}$).',
            },
            {
              badge: 'LANTHANOID ALLOY',
              title: 'Mischmetall',
              body:
                'Composition: $\\approx 95\\%$ Lanthanoid metal + $\\approx 5\\%$ Iron ($\\text{Fe}$) + traces of $\\text{S, C, Ca, Al}$. Used in $\\text{Mg}$-based alloys to manufacture bullets, shells, and lighter flints.',
            },
          ],
        },
        tables: [
          {
            title: 'Lanthanoids ($4f$) vs. Actinoids ($5f$) — 4-Point CBSE Comparison Table',
            columns: ['Property', 'Lanthanoids ($4f$ Series)', 'Actinoids ($5f$ Series)'],
            rows: [
              [
                '1. Orbitals Filled & Shielding',
                'Differentiating electron enters $4f$ orbitals; poor $4f$ shielding causes Lanthanoid Contraction.',
                'Differentiating electron enters $5f$ orbitals; $5f$ electrons shield even MORE poorly than $4f$, making Actinoid Contraction greater from element to element.',
              ],
              [
                '2. Oxidation States',
                'Predominantly $+3$, with occasional $+2$ ($\\text{Eu, Yb}$) and $+4$ ($\\text{Ce, Tb}$) states.',
                'Much wider range of oxidation states ($+3, +4, +5, +6, +7$, e.g. $\\text{Np, Pu}$) due to comparable energies of $5f, 6d$, and $7s$ subshells.',
              ],
              [
                '3. Radioactivity',
                'All lanthanoids are non-radioactive EXCEPT Promethium ($\\text{Pm}$).',
                'ALL actinoids are radioactive (and post-uranium elements are synthetic/transuranic).',
              ],
              [
                '4. Complex Formation & Oxocations',
                'Less tendency to form coordination complexes; do NOT form oxocations.',
                'Much greater tendency to form complexes; readily form oxocations such as $\\text{UO}_2^{2+}, \\text{PuO}_2^{2+}, \\text{UO}^+$.',
              ],
            ],
          },
        ],
      },
    ],
    confusedTermPairs: [
      {
        termA: 'Chromate ($\\text{CrO}_4^{2-}$)',
        termB: 'Dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$)',
        distinction:
          'Chromate is YELLOW and dominates in ALKALINE medium ($\\text{pH} > 7$, single tetrahedron). Dichromate is ORANGE and dominates in ACIDIC medium ($\\text{pH} < 4$, two corner-sharing tetrahedra with $\\text{Cr–O–Cr} = 126^\\circ$). Chromium is $+6$ in both.',
      },
      {
        termA: 'Permanganate ($\\text{MnO}_4^-$)',
        termB: 'Manganate ($\\text{MnO}_4^{2-}$)',
        distinction:
          'Permanganate ($\\text{MnO}_4^-$) is DEEP PURPLE, $\\text{Mn}(+7)$, $3d^0$ (diamagnetic, colour by LMCT). Manganate ($\\text{MnO}_4^{2-}$) is DARK GREEN, $\\text{Mn}(+6)$, $3d^1$ (paramagnetic, $\\mu = 1.73\\text{ BM}$).',
      },
      {
        termA: '$\\text{KMnO}_4 + \\text{I}^-$ (Acidic)',
        termB: '$\\text{KMnO}_4 + \\text{I}^-$ (Neutral/Alkaline)',
        distinction:
          'In acidic medium, $\\text{MnO}_4^-$ reduces to $\\text{Mn}^{2+}$ and oxidises $\\text{I}^-$ to iodine ($\\text{I}_2$). In neutral or faintly alkaline medium, $\\text{MnO}_4^-$ reduces to $\\text{MnO}_2$ and oxidises $\\text{I}^-$ to iodate ($\\text{IO}_3^-$).',
      },
      {
        termA: '$\\text{Ce}^{4+}$ ($4f^0$)',
        termB: '$\\text{Eu}^{2+}$ ($4f^7$)',
        distinction:
          'Both tend to revert to the characteristic lanthanoid $+3$ oxidation state: $\\text{Ce}^{4+}$ gains $1e^-$ to become $\\text{Ce}^{3+}$ (strong OXIDISING agent), whereas $\\text{Eu}^{2+}$ loses $1e^-$ to become $\\text{Eu}^{3+}$ (strong REDUCING agent).',
      },
    ],
    examinerChecklist: [
      'When writing electronic configurations of $3d$ cations, ALWAYS remove $4s$ electrons FIRST before touching $3d$ electrons (e.g. $\\text{Mn}^{2+} = [\\text{Ar}]3d^5$, NOT $3d^3 4s^2$).',
      'For $\\text{Cr}^{2+}$ vs. $\\text{Mn}^{3+}$ Board reasoning, explicitly write BOTH configurations: $\\text{Cr}^{2+}(d^4) \\to \\text{Cr}^{3+}(t_{2g}^3\\text{ half-filled})$ and $\\text{Mn}^{3+}(d^4) \\to \\text{Mn}^{2+}(d^5\\text{ half-filled})$.',
      'Never attribute the purple colour of $\\text{KMnO}_4$ or orange colour of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ to $d\\text{–}d$ transitions—both are $d^0$ ions coloured by Ligand-to-Metal Charge Transfer (LMCT).',
      'Double-check BOTH atom balance and total ionic charge balance on LHS vs. RHS for every $\\text{Cr}_2\\text{O}_7^{2-}$ and $\\text{MnO}_4^-$ equation—and check whether $\\text{I}^-$ is in acidic ($\\to \\text{I}_2$) or neutral/alkaline ($\\to \\text{IO}_3^-$) medium.',
      'For Lanthanoid Contraction vs. Actinoid Contraction, name the exact cause: “poor shielding of $4f$ electrons” vs. “even poorer shielding of $5f$ electrons” (plus “comparable energies of $5f, 6d, 7s$” for wider actinoid oxidation states).',
      'Always state units ($\\text{BM}$) when calculating spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$.',
    ],
    examKeywords: [
      'incompletely filled',
      'half-filled',
      'exchange energy',
      'enthalpy of atomisation',
      'hydration enthalpy',
      'ionisation enthalpy',
      'disproportionation',
      'Lanthanoid Contraction',
      'poor shielding',
      'spin-only magnetic moment',
      'Bohr Magneton',
      'd–d transitions',
      'charge transfer',
      'variable oxidation states',
      'interstitial compounds',
      'Chromite ore',
      'Pyrolusite',
      'iodate',
      'Mischmetall',
      'Actinoid Contraction',
      'comparable energies',
      'basicity of hydroxides',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · CLASS XII CH. 4',
      tabLabel: 'Exam Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Transition metals have incompletely filled $(n-1)d$ orbitals in ground state or common oxidation state ($\\text{Zn, Cd, Hg}$ excluded; $\\text{Cu, Ag}$ included). Exceptions: $\\text{Cr} = 3d^5 4s^1$, $\\text{Cu} = 3d^{10} 4s^1$.',
        'Key $E^\\circ$ reasoning: $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ (low hydration enthalpy); $\\text{Cr}^{2+} \\to \\text{Cr}^{3+}$ ($t_{2g}^3$, reducing) vs. $\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$ ($d^5$, oxidising); $2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$.',
        'Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$; $d^0/d^{10}$ ions are colourless; $\\text{KMnO}_4$ ($3d^0$) & $\\text{K}_2\\text{Cr}_2\\text{O}_7$ ($3d^0$) are coloured via LMCT; $\\text{KMnO}_4 + \\text{I}^-$ gives $\\text{I}_2$ (acid) vs. $\\text{IO}_3^-$ (neutral/alkaline).',
        'Lanthanoid Contraction (poor $4f$ shielding) makes $\\text{Zr} \\approx \\text{Hf}$ and lowers basicity from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$; actinoids show wider oxidation states ($5f, 6d, 7s$ comparable energies) and stronger contraction.',
      ],
      definitions: [
        {
          term: 'Transition Element',
          text: 'An element whose atom has an incompletely filled $d$-subshell in its ground state or in any one of its common oxidation states.',
        },
        {
          term: 'Lanthanoid Contraction',
          text: 'The steady decrease in atomic and ionic radii from $\\text{La}$ to $\\text{Lu}$ caused by imperfect shielding of one $4f$ electron by another as nuclear charge increases.',
        },
        {
          term: 'Mischmetall',
          text: 'A lanthanoid-based alloy containing $\\approx 95\\%$ lanthanoid metal, $\\approx 5\\%$ iron, and traces of $\\text{S, C, Ca, Al}$ used in $\\text{Mg}$-based alloys for bullets, shells, and lighter flints.',
        },
      ],
      formulas: [
        {
          label: 'Spin-Only Magnetic Moment',
          latex: '\\mu = \\sqrt{n(n + 2)}\\text{ BM} \\quad (n = 1\\to 1.73,\\; 2\\to 2.84,\\; 3\\to 3.87,\\; 4\\to 4.90,\\; 5\\to 5.92)',
        },
        {
          label: 'Chromate (Yellow) ⇌ Dichromate (Orange) pH Equilibrium',
          latex: '2\\text{CrO}_4^{2-}\\text{ (Yellow)} + 2\\text{H}^+ \\xrightleftharpoons[\\text{OH}^-]{\\text{H}^+} \\text{Cr}_2\\text{O}_7^{2-}\\text{ (Orange)} + \\text{H}_2\\text{O}',
        },
        {
          label: 'Must-Know Redox Pair: Acidified vs. Neutral KMnO₄ with I⁻',
          latex: '2\\text{MnO}_4^- + 16\\text{H}^+ + 10\\text{I}^- \\to 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}; \\qquad 2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\to 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-',
        },
      ],
      comparisonTable: {
        title: 'Key Colour & Magnetic Signatures in Chapter 4',
        columns: ['Species', 'Metal $d$-Config', 'Magnetic Nature', 'Origin of Colour'],
        rows: [
          ['$\\text{Sc}^{3+}, \\text{Ti}^{4+}, \\text{Zn}^{2+}, \\text{Cu}^+$', '$3d^0$ or $3d^{10}$', 'Diamagnetic ($\\mu = 0$)', 'Colourless (no $d\\text{–}d$ transition)'],
          ['$\\text{Cu}^{2+}(aq)$', '$3d^9$ ($n = 1$)', 'Paramagnetic ($1.73\\text{ BM}$)', 'Blue ($d\\text{–}d$ transition)'],
          ['$\\text{Mn}^{2+}(aq)$', '$3d^5$ ($n = 5$)', 'Paramagnetic ($5.92\\text{ BM}$)', 'Pale pink (spin-forbidden $d\\text{–}d$)'],
          ['$\\text{MnO}_4^-$ / $\\text{Cr}_2\\text{O}_7^{2-}$', '$3d^0$ ($n = 0$)', 'Diamagnetic ($\\mu = 0$)', 'Deep purple / Orange (LMCT, NOT $d\\text{–}d$)'],
        ],
      },
      examPointers: [
        {
          title: 'Quick Ion Balancing Trick for Acidified $\\text{MnO}_4^-$ & $\\text{Cr}_2\\text{O}_7^{2-}$',
          detail:
            'Memorise the two half-reactions: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$ (6-electron oxidant) and $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ (5-electron oxidant). Cross-multiply electrons with any reductant to balance every equation in 15 seconds!',
          latex: '\\text{Cr}_2\\text{O}_7^{2-}: 6e^- \\text{ gain}, \\qquad \\text{MnO}_4^-(\\text{acid}): 5e^- \\text{ gain}, \\qquad \\text{MnO}_4^-(\\text{neutral}): 3e^- \\text{ gain}',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-4-q1',
        questionNumber: 'NCERT INTEXT 4.1 & 4.2',
        badgeTag: '★ CBSE Most Repeated',
        question:
          '(a) Silver atom has completely filled $d$-orbitals ($4d^{10}$) in its ground state. How can you say that it is a transition element? (b) In the series $\\text{Sc}$ ($Z = 21$) to $\\text{Zn}$ ($Z = 30$), why do transition elements have high enthalpies of atomisation (while $\\text{Zn}$ has the lowest)?',
        solutionSteps: [
          '(a) Silver ($Z = 47$) has ground-state configuration $[\\text{Kr}]4d^{10} 5s^1$. However, in its $+2$ oxidation state (e.g., in $\\text{AgF}_2$ and $\\text{AgO}$), the $\\text{Ag}^{2+}$ ion has electronic configuration $[\\text{Kr}]4d^9$, which contains an incompletely filled $d$-orbital. Hence, by IUPAC/NCERT definition, Silver IS a transition element.',
          '(b) Transition metals possess a large number of unpaired electrons in their $(n-1)d$ orbitals in addition to valence $ns$ electrons. Because both $(n-1)d$ and $ns$ electrons participate in strong interatomic metallic bonding, their enthalpies of atomisation ($\\Delta_a H^\\circ$) are very high.',
          'In Zinc ($3d^{10} 4s^2$), there are NO unpaired $d$-electrons available for metallic bonding, so only weak $4s$ metallic bonds form—giving $\\text{Zn}$ the lowest enthalpy of atomisation ($126\\text{ kJ mol}^{-1}$) in the $3d$ series.',
        ],
        equation: '\\text{Ag}: [\\text{Kr}]4d^{10}5s^1 \\longrightarrow \\text{Ag}^{2+}: [\\text{Kr}]4d^9\\text{ (incompletely filled }d\\text{-subshell)}',
      },
      {
        id: 'c12-4-q2',
        questionNumber: 'NCERT INTEXT 4.6',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Why is the $E^\\circ$ value for the $\\text{Mn}^{3+}/\\text{Mn}^{2+}$ couple ($+1.57\\text{ V}$) much more positive than that for $\\text{Cr}^{3+}/\\text{Cr}^{2+}$ ($-0.41\\text{ V}$) or $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($+0.77\\text{ V}$)? Explain.',
        solutionSteps: [
          'The $E^\\circ(\\text{M}^{3+}/\\text{M}^{2+})$ value depends critically on the third ionisation enthalpy ($\\Delta_i H_3$) and the relative electronic stability of the $+2$ versus $+3$ ions.',
          'For $\\text{Mn}^{3+}/\\text{Mn}^{2+}$: Removing the 3rd electron from $\\text{Mn}^{2+}$ ($3d^5$) disrupts an extra-stable half-filled $3d^5$ configuration to produce $\\text{Mn}^{3+}$ ($3d^4$). Because $\\Delta_i H_3$ of $\\text{Mn}$ is exceptionally large, the reverse reduction $\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$ is highly favoured—giving a strongly positive $E^\\circ = +1.57\\text{ V}$.',
          'For $\\text{Cr}^{3+}/\\text{Cr}^{2+}$: Oxidising $\\text{Cr}^{2+}$ ($3d^4$) to $\\text{Cr}^{3+}$ ($3d^3$) attains a stable half-filled $t_{2g}^3$ level in aqueous medium, so $E^\\circ = -0.41\\text{ V}$ is negative.',
          'For $\\text{Fe}^{3+}/\\text{Fe}^{2+}$: Oxidising $\\text{Fe}^{2+}$ ($3d^6$) to $\\text{Fe}^{3+}$ ($3d^5$) achieves a stable half-filled $3d^5$ configuration, so $\\Delta_i H_3$ is comparatively low and $E^\\circ = +0.77\\text{ V}$ is much less positive than for $\\text{Mn}$.',
        ],
        equation: '\\text{Mn}^{3+}(3d^4) + e^- \\longrightarrow \\text{Mn}^{2+}(3d^5\\text{ half-filled}), \\qquad E^\\circ = +1.57\\text{ V}',
      },
      {
        id: 'c12-4-q3',
        questionNumber: 'NCERT INTEXT 4.7',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Calculate the spin-only magnetic moment of a divalent ion in aqueous solution if its atomic number is $25$.',
        solutionSteps: [
          'Given: Atomic number $Z = 25$ corresponds to Manganese ($\\text{Mn}$).',
          'Step 1 — Electronic Configuration: Neutral $\\text{Mn}$ ($Z = 25$) $= [\\text{Ar}]3d^5 4s^2$. Removing two $4s$ electrons gives the divalent ion $\\text{Mn}^{2+} = [\\text{Ar}]3d^5$.',
          'Step 2 — Count Unpaired Electrons ($n$): By Hund’s rule, all $5$ electrons occupy the five $3d$ orbitals singly with parallel spins $\\implies n = 5$.',
          'Step 3 — Spin-Only Formula: $\\mu = \\sqrt{n(n + 2)}\\text{ BM} = \\sqrt{5(5 + 2)} = \\sqrt{35} = 5.92\\text{ BM}$.',
          'Final Answer: Spin-only magnetic moment of $\\text{Mn}^{2+}(aq) = 5.92\\text{ BM}$.',
        ],
        equation: '\\text{Mn}^{2+}: [\\text{Ar}]3d^5\\ (n = 5) \\implies \\mu = \\sqrt{5(5+2)} = \\sqrt{35} = 5.92\\text{ BM}',
      },
      {
        id: 'c12-4-q4',
        questionNumber: 'NCERT INTEXT 4.10',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'What is lanthanoid contraction? What are the major consequences of lanthanoid contraction?',
        solutionSteps: [
          'Definition: Lanthanoid contraction is the steady, regular decrease in atomic and ionic ($\\text{Ln}^{3+}$) radii across the lanthanoid series from Lanthanum ($Z = 57$) to Lutetium ($Z = 71$) caused by the poor (imperfect) shielding of one $4f$ electron by another against increasing nuclear charge.',
          'Consequence 1 — Similarity of $4d$ and $5d$ Transition Pairs: The atomic radii of $5d$ transition elements are virtually identical to their $4d$ congeners (e.g. $\\text{Zr} = 160\\text{ pm}$ vs. $\\text{Hf} = 159\\text{ pm}$; $\\text{Nb} = 146\\text{ pm}$ vs. $\\text{Ta} = 146\\text{ pm}$), giving them nearly identical chemical properties.',
          'Consequence 2 — Decreasing Basicity of Hydroxides: As $\\text{Ln}^{3+}$ size decreases from $\\text{La}^{3+}$ to $\\text{Lu}^{3+}$, covalent character of the $\\text{Ln–OH}$ bond increases (Fajans’ rule), so basic strength decreases steadily from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic).',
          'Consequence 3 — Difficulty in Separation: Because adjacent lanthanoids have almost identical ionic radii and $+3$ chemistry, separating them in pure form requires ion-exchange chromatography.',
        ],
      },
      {
        id: 'c12-4-q5',
        questionNumber: 'NCERT EXERCISE 4.11',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Explain giving reasons: (i) Transition metals and many of their compounds show paramagnetic behaviour; (ii) The enthalpies of atomisation of the transition metals are high; (iii) The transition metals generally form coloured compounds; (iv) Transition metals and their many compounds act as good catalysts.',
        solutionSteps: [
          '(i) Paramagnetism: Transition metals and their ions contain one or more unpaired electrons in their $(n-1)d$ orbitals; each unpaired electron has a spin magnetic moment that aligns with an external magnetic field.',
          '(ii) High Enthalpy of Atomisation: Due to the presence of a large number of unpaired $(n-1)d$ electrons along with $ns$ electrons, transition metals form very strong interatomic metallic bonds requiring large energy to break into gaseous atoms.',
          '(iii) Coloured Compounds: Transition metal ions with partially filled $d$-orbitals ($d^1\\text{–}d^9$) undergo $d\\text{–}d$ electronic transitions by absorbing light in the visible region and reflecting/transmitting the complementary colour.',
          '(iv) Catalytic Activity: Transition metals act as good catalysts because they can adopt variable oxidation states to form unstable intermediates (providing an alternate lower-$E_a$ pathway), possess vacant $d$-orbitals for complex formation, and provide a large surface area for reactant adsorption.',
        ],
      },
      {
        id: 'c12-4-q6',
        questionNumber: 'NCERT EXERCISE 4.14',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Describe the preparation of potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) from iron chromite ore ($\\text{FeCr}_2\\text{O}_4$). What is the effect of increasing $\\text{pH}$ on a solution of potassium dichromate?',
        solutionSteps: [
          'Step 1 — Fusion with Sodium Carbonate in Excess Air: Powdered chromite ore is roasted with $\\text{Na}_2\\text{CO}_3$ in free access of air to form yellow sodium chromate: $4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\longrightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$.',
          'Step 2 — Acidification of Yellow $\\text{Na}_2\\text{CrO}_4$: The filtered yellow solution of sodium chromate is acidified with $\\text{H}_2\\text{SO}_4$ to form orange sodium dichromate: $2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\longrightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{Na}^+ + \\text{H}_2\\text{O}$.',
          'Step 3 — Conversion to Less-Soluble $\\text{K}_2\\text{Cr}_2\\text{O}_7$: Treating concentrated $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ with $\\text{KCl}$ precipitates orange crystals of $\\text{K}_2\\text{Cr}_2\\text{O}_7$: $\\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\longrightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7 + 2\\text{NaCl}$.',
          'Effect of Increasing $\\text{pH}$ (Adding Alkali $\\text{OH}^-$): Orange dichromate ions convert reversibly into yellow chromate ions: $\\text{Cr}_2\\text{O}_7^{2-}\\text{ (Orange)} + 2\\text{OH}^- \\longrightarrow 2\\text{CrO}_4^{2-}\\text{ (Yellow)} + \\text{H}_2\\text{O}$. Thus, the solution turns from orange to yellow.',
        ],
        equation: '\\text{Cr}_2\\text{O}_7^{2-}\\text{ (Orange)} + 2\\text{OH}^- \\xrightarrow{\\text{pH }\\uparrow} 2\\text{CrO}_4^{2-}\\text{ (Yellow)} + \\text{H}_2\\text{O}',
      },
      {
        id: 'c12-4-q7',
        questionNumber: 'NCERT EXERCISE 4.15',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Complete and balance the ionic equations for acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ with (i) $\\text{I}^-$, (ii) $\\text{Fe}^{2+}$, (iii) $\\text{H}_2\\text{S}$; acidified $\\text{KMnO}_4$ with (iv) $\\text{C}_2\\text{O}_4^{2-}$; and neutral/faintly alkaline $\\text{KMnO}_4$ with (v) $\\text{I}^-$.',
        solutionSteps: [
          '(i) Acidified $\\text{Cr}_2\\text{O}_7^{2-} + \\text{I}^-$: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{I}^- \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{I}_2 + 7\\text{H}_2\\text{O}$.',
          '(ii) Acidified $\\text{Cr}_2\\text{O}_7^{2-} + \\text{Fe}^{2+}$: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$.',
          '(iii) Acidified $\\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{S}$: $\\text{Cr}_2\\text{O}_7^{2-} + 8\\text{H}^+ + 3\\text{H}_2\\text{S} \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{S} + 7\\text{H}_2\\text{O}$.',
          '(iv) Acidified $\\text{MnO}_4^- + \\text{C}_2\\text{O}_4^{2-}$: $2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{C}_2\\text{O}_4^{2-} \\longrightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$.',
          '(v) Neutral/Alkaline $\\text{MnO}_4^- + \\text{I}^-$: $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\longrightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$ (iodate ion!).',
        ],
        equation: '2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{C}_2\\text{O}_4^{2-} \\longrightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}',
      },
      {
        id: 'c12-4-q8',
        questionNumber: 'NCERT EXERCISE 4.21 & 4.24',
        badgeTag: '★ CBSE Most Repeated',
        question:
          '(a) Why is actinoid contraction greater from element to element than lanthanoid contraction? (b) Compare the chemistry of actinoids with that of lanthanoids with reference to (i) electronic configuration, (ii) oxidation states, and (iii) chemical reactivity.',
        solutionSteps: [
          '(a) Greater Actinoid Contraction: $5f$ orbitals extend further in space and are even more diffuse than $4f$ orbitals; therefore, $5f$ electrons provide MUCH POORER shielding from the nuclear charge than $4f$ electrons. Consequently, the effective nuclear charge rises more sharply per step, making actinoid contraction greater from element to element.',
          '(b)(i) Electronic Configuration: Lanthanoids fill the $4f$ subshell ($[\\text{Xe}]4f^{1\\text{–}14} 5d^{0\\text{–}1} 6s^2$); Actinoids fill the $5f$ subshell ($[\\text{Rn}]5f^{1\\text{–}14} 6d^{0\\text{–}1} 7s^2$).',
          '(b)(ii) Oxidation States: Lanthanoids predominantly show $+3$ (with a few $+2, +4$ states). Actinoids exhibit a much wider range of oxidation states ($+3, +4, +5, +6, +7$) because the $5f, 6d$, and $7s$ subshells have very comparable energies.',
          '(b)(iii) Chemical Reactivity: Actinoids are generally more reactive than lanthanoids (especially when finely divided), react vigorously with boiling water and acids, are ALL radioactive, and form coordination complexes and oxocations ($\\text{UO}_2^{2+}$) far more readily than lanthanoids.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-4-bp1',
        code: 'ASSERTION–REASON · 1 MARK · Cu⁺ DISPROPORTIONATION',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Read the Assertion (A) and Reason (R) carefully and choose the correct CBSE Board option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is NOT the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        question:
          'Assertion (A): $\\text{Cu}^+$ ion is unstable in aqueous solution and undergoes disproportionation to $\\text{Cu}^{2+}(aq)$ and $\\text{Cu}(s)$. Reason (R): The much more negative hydration enthalpy ($\\Delta_{\\text{hyd}} H^\\circ$) of $\\text{Cu}^{2+}(aq)$ more than compensates for the high second ionisation enthalpy ($\\Delta_i H_2$) of copper.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: $2\\text{Cu}^+(aq) \\longrightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$ occurs spontaneously in water despite $\\text{Cu}^+$ having a filled $3d^{10}$ subshell.',
          'Reason (R) is TRUE and directly explains Assertion (A): $\\text{Cu}^{2+}$ has higher charge density and far more negative $\\Delta_{\\text{hyd}} H^\\circ$, outweighing $\\Delta_i H_2$.',
          'CBSE Marking Scheme [1 Mark]: Option (a).',
        ],
        finalAnswer: '(a) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-4-bp2',
        code: 'ASSERTION–REASON · 1 MARK · ORIGIN OF KMnO₄ COLOUR',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Read the Assertion (A) and Reason (R) carefully and choose the correct CBSE Board option (a / b / c / d).',
        question:
          'Assertion (A): Potassium permanganate ($\\text{KMnO}_4$) exhibits an intense purple colour even though Manganese in $\\text{MnO}_4^-$ has a $3d^0$ configuration. Reason (R): The intense purple colour of $\\text{MnO}_4^-$ is caused by $d\\text{–}d$ electronic transitions between split $3d$ orbitals.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: In $\\text{MnO}_4^-$, Manganese is in the $+7$ state ($[\\text{Ar}]3d^0$), yet the ion is intensely purple.',
          'Reason (R) is FALSE: Because there are ZERO $d$-electrons ($3d^0$), $d\\text{–}d$ transitions are impossible! The colour arises from Ligand-to-Metal Charge Transfer (LMCT) from filled $\\text{O}^{2-}$ $2p$ orbitals to empty $\\text{Mn}$ $3d$ orbitals.',
          'CBSE Marking Scheme [1 Mark]: Option (c).',
        ],
        finalAnswer: '(c) Assertion (A) is true, but Reason (R) is false (colour arises from LMCT, not $d\\text{–}d$ transitions).',
      },
      {
        id: 'c12-4-bp3',
        code: 'REDOX EQUATIONS · 3 MARKS · COMPLETE & BALANCE IONIC EQUATIONS',
        questionType: 'CBQ',
        marks: 3,
        scenario:
          'Balancing ionic redox equations of acidified $\\text{Cr}_2\\text{O}_7^{2-}$ and $\\text{MnO}_4^-$ across acidic and neutral/alkaline media is a guaranteed 3-mark CBSE Board question.',
        question:
          'Complete and balance the following ionic equations: (i) $\\text{Cr}_2\\text{O}_7^{2-} + \\text{H}^+ + \\text{Fe}^{2+} \\longrightarrow$ [1 Mark]; (ii) $\\text{MnO}_4^- + \\text{H}^+ + \\text{C}_2\\text{O}_4^{2-} \\longrightarrow$ [1 Mark]; (iii) $\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\longrightarrow$ [1 Mark].',
        stepByStepAnalysis: [
          '(i) [1 Mark] $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$ (Charge check: $+24 = +24$).',
          '(ii) [1 Mark] $2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{C}_2\\text{O}_4^{2-} \\longrightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$ (Charge check: $+4 = +4$).',
          '(iii) [1 Mark] $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\longrightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$ (Neutral medium oxidises $\\text{I}^-$ to iodate $\\text{IO}_3^-$; Charge check: $-3 = -3$).',
        ],
        finalAnswer:
          '(i) $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$; (ii) $2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$; (iii) $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\to 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$.',
        equation: '2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\longrightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-',
      },
      {
        id: 'c12-4-bp4',
        code: 'MAGNETISM & COLOUR · 3 MARKS · SPIN-ONLY MOMENT & COLOURLESS IONS',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'Four aqueous $3d$ metal ions are placed in unlabeled test tubes: $\\text{Sc}^{3+}$ ($Z = 21$), $\\text{Ti}^{3+}$ ($Z = 22$), $\\text{V}^{2+}$ ($Z = 23$), and $\\text{Zn}^{2+}$ ($Z = 30$).',
        question:
          '(a) Identify which two ions are colourless in aqueous solution and state why. [1 Mark] (b) Calculate the spin-only magnetic moment ($\\mu$) of $\\text{Ti}^{3+}$ and $\\text{V}^{2+}$ in Bohr Magnetons ($\\text{BM}$). [2 Marks]',
        stepByStepAnalysis: [
          '(a) [1 Mark] $\\text{Sc}^{3+}$ ($[\\text{Ar}]3d^0$, $n = 0$) and $\\text{Zn}^{2+}$ ($[\\text{Ar}]3d^{10}$, $n = 0$) are COLOURLESS because they have zero unpaired $d$-electrons and cannot undergo $d\\text{–}d$ transitions.',
          '(b)(i) [1 Mark] $\\text{Ti}$ ($Z=22$) $= [\\text{Ar}]3d^2 4s^2 \\implies \\text{Ti}^{3+} = [\\text{Ar}]3d^1$ ($n = 1$). $\\mu = \\sqrt{1(1 + 2)} = \\sqrt{3} = 1.73\\text{ BM}$.',
          '(b)(ii) [1 Mark] $\\text{V}$ ($Z=23$) $= [\\text{Ar}]3d^3 4s^2 \\implies \\text{V}^{2+} = [\\text{Ar}]3d^3$ ($n = 3$). $\\mu = \\sqrt{3(3 + 2)} = \\sqrt{15} = 3.87\\text{ BM}$.',
        ],
        finalAnswer:
          '(a) $\\text{Sc}^{3+}$ ($3d^0$) and $\\text{Zn}^{2+}$ ($3d^{10}$) are colourless; (b) $\\mu(\\text{Ti}^{3+}) = 1.73\\text{ BM}$, $\\mu(\\text{V}^{2+}) = 3.87\\text{ BM}$.',
        equation: '\\mu(\\text{Ti}^{3+}) = \\sqrt{3} = 1.73\\text{ BM}, \\qquad \\mu(\\text{V}^{2+}) = \\sqrt{15} = 3.87\\text{ BM}',
      },
      {
        id: 'c12-4-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · CHROMITE METALLURGY & CrO₄²⁻/Cr₂O₇²⁻ pH SHIFT',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'When powdered iron chromite ore ($\\text{FeCr}_2\\text{O}_4$) is fused with $\\text{Na}_2\\text{CO}_3$ in free access of air, a yellow compound ‘A’ is formed along with $\\text{Fe}_2\\text{O}_3$. On acidifying the aqueous solution of ‘A’ with dilute $\\text{H}_2\\text{SO}_4$, an orange compound ‘B’ is obtained. Treating concentrated ‘B’ with $\\text{KCl}$ yields orange crystals of ‘C’, which turns yellow again when aqueous $\\text{NaOH}$ is added.',
        question:
          '(i) Identify compounds ‘A’, ‘B’, and ‘C’. [1.5 Marks] (ii) Write the balanced chemical equation for the formation of ‘A’ from chromite ore. [1 Mark] (iii) Write the ionic equilibrium showing why orange ‘C’ turns yellow on adding $\\text{NaOH}$, and state the $\\text{Cr–O–Cr}$ bond angle in the orange anion. [1.5 Marks]',
        stepByStepAnalysis: [
          '(i) [1.5 Marks] ‘A’ $= \\text{Na}_2\\text{CrO}_4$ (sodium chromate, yellow); ‘B’ $= \\text{Na}_2\\text{Cr}_2\\text{O}_7$ (sodium dichromate, orange); ‘C’ $= \\text{K}_2\\text{Cr}_2\\text{O}_7$ (potassium dichromate, orange).',
          '(ii) [1 Mark] $4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\longrightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$.',
          '(iii) [1.5 Marks] Adding $\\text{NaOH}$ ($\\text{OH}^-$) shifts equilibrium toward yellow chromate: $\\text{Cr}_2\\text{O}_7^{2-}\\text{ (Orange)} + 2\\text{OH}^- \\longrightarrow 2\\text{CrO}_4^{2-}\\text{ (Yellow)} + \\text{H}_2\\text{O}$. The bridging $\\text{Cr–O–Cr}$ bond angle in $\\text{Cr}_2\\text{O}_7^{2-}$ is $126^\\circ$ (two corner-sharing tetrahedra).',
        ],
        finalAnswer:
          '(i) A = $\\text{Na}_2\\text{CrO}_4$, B = $\\text{Na}_2\\text{Cr}_2\\text{O}_7$, C = $\\text{K}_2\\text{Cr}_2\\text{O}_7$; (ii) Chromite roasting equation; (iii) $\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\to 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}$, angle $= 126^\\circ$.',
      },
      {
        id: 'c12-4-bp6',
        code: 'GIVE REASON · 3 MARKS · Ce⁴⁺ vs. Eu²⁺ & Cr²⁺ vs. Mn³⁺',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'Electronic stability of half-filled and empty subshells governs redox strengths across both the $3d$ transition series and the $4f$ lanthanoid series.',
        question:
          'Account for the following observations: (a) $\\text{Ce}^{4+}$ is a strong oxidising agent whereas $\\text{Eu}^{2+}$ is a strong reducing agent. [1.5 Marks] (b) Among $d^4$ ions, $\\text{Cr}^{2+}$ is strongly reducing whereas $\\text{Mn}^{3+}$ is strongly oxidising. [1.5 Marks]',
        stepByStepAnalysis: [
          '(a) [1.5 Marks] The most stable common oxidation state for all lanthanoids is $+3$. Therefore, $\\text{Ce}^{4+}$ ($4f^0$) readily gains an electron to revert to $\\text{Ce}^{3+}$ ($E^\\circ = +1.74\\text{ V}$, strong oxidising agent), whereas $\\text{Eu}^{2+}$ ($4f^7$) readily loses an electron to attain the characteristic $+3$ state $\\text{Eu}^{3+}$ (strong reducing agent).',
          '(b) [1.5 Marks] $\\text{Cr}^{2+}$ ($3d^4$) oxidises to $\\text{Cr}^{3+}$ ($3d^3$) to gain the extra stability of a half-filled $t_{2g}^3$ level in aqueous medium (strong reducing agent). Conversely, $\\text{Mn}^{3+}$ ($3d^4$) reduces to $\\text{Mn}^{2+}$ ($3d^5$) to attain an extra-stable half-filled $3d^5$ subshell (strong oxidising agent).',
        ],
        finalAnswer:
          '(a) Both $\\text{Ce}^{4+}$ and $\\text{Eu}^{2+}$ revert toward the stable lanthanoid $+3$ state; (b) $\\text{Cr}^{2+} \\to \\text{Cr}^{3+}$ attains stable $t_{2g}^3$ while $\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$ attains stable $3d^5$.',
      },
    ],
  },
  {
    id: 'c12-ch5',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 5,
    title: 'Coordination Compounds',
    subtitle: 'Werner’s theory, IUPAC nomenclature, geometrical/optical isomerism, VBT master table, CFT splitting, and metal carbonyls',
    accessionCode: 'ACC. XII.05 · COORDINATION SPHERES',
    linkedSpecimenId: 'cft-sn-explorer',
    diagramType: 'werner-octahedral',
    headerMeta: [
      'CBSE Weightage: 7 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'VBT Master Table & CFT Studio',
    ],
    curatorialLead:
      'Alfred Werner decoded how transition metal ions coordinate neutral molecules and anions inside a stable inner sphere—launching modern inorganic stereochemistry. From IUPAC naming and optical chirality to Valence Bond hybridisation, Crystal Field splitting, and metal carbonyl synergic bonding, this 7-mark chapter rewards crisp rule mastery.',
    sections: [
      {
        heading: '01. Werner’s Theory, Double Salts vs. Complexes & Ligand Types',
        prose: [
          'In 1898, Alfred Werner proposed that transition metals in coordination compounds exhibit two distinct types of valency: Primary Valency (ionisable, corresponding to oxidation state) and Secondary Valency (non-ionisable, corresponding to fixed Coordination Number and 3D geometry).',
          'Unlike double salts such as Mohr’s salt or Carnallite that break completely into simple constituent ions in water, a coordination compound retains its complex entity intact in solution—giving distinct precipitation counts with excess $\\text{AgNO}_3$.',
        ],
        tables: [
          {
            title: 'Werner’s Postulates — Primary vs. Secondary Valency',
            columns: ['Feature', 'Primary Valency', 'Secondary Valency'],
            rows: [
              ['Nature & Ionisability', 'Ionisable (outside square brackets)', 'Non-ionisable (inside square brackets)'],
              ['Equivalent To', 'Oxidation State of central metal', 'Coordination Number (fixed for a metal)'],
              ['Satisfied By', 'Negative ions (anions) only', 'Neutral molecules OR negative ions (ligands)'],
              ['Spatial Character', 'Non-directional', 'Directional — defines 3D geometry (octahedral, tetrahedral, square planar)'],
            ],
          },
          {
            title: 'Classic Werner AgCl Precipitation Deduction Table (1 mol Complex + Excess AgNO₃)',
            columns: ['Empirical Formula', 'Colour', 'Moles of AgCl Precipitated', 'Werner Coordination Formula & Total Ions'],
            rows: [
              ['$\\text{CoCl}_3\\cdot 6\\text{NH}_3$', 'Yellow', '$3\\text{ mol AgCl}$', '$[\\text{Co(NH}_3)_6]\\text{Cl}_3$ ($4$ ions: $1$ cation + $3\\text{ Cl}^-$)'],
              ['$\\text{CoCl}_3\\cdot 5\\text{NH}_3$', 'Purple', '$2\\text{ mol AgCl}$', '$[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ ($3$ ions: $1$ cation + $2\\text{ Cl}^-$)'],
              ['$\\text{CoCl}_3\\cdot 4\\text{NH}_3$', 'Green / Violet', '$1\\text{ mol AgCl}$', '$[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ ($2$ ions: $1$ cation + $1\\text{ Cl}^-$)'],
            ],
          },
          {
            title: 'Double Salt vs. Coordination Compound (CBSE 2-Mark Distinction)',
            columns: ['Property', 'Double Salt (e.g. Mohr’s Salt, Carnallite)', 'Coordination Compound (e.g. K₄[Fe(CN)₆])'],
            rows: [
              [
                'Dissociation in Water',
                'Dissociates completely into simple ions: $\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$ gives $\\text{Fe}^{2+},\\ \\text{NH}_4^+,\\ \\text{SO}_4^{2-}$.',
                'Does NOT dissociate into simple metal ions: $\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$.',
              ],
              [
                'Identity in Solution',
                'Loses its solid-state identity; gives positive qualitative tests for every constituent ion.',
                'Retains its complex entity $[\\text{Fe(CN)}_6]^{4-}$ in solution; does NOT give tests for free $\\text{Fe}^{2+}$ or $\\text{CN}^-$.',
              ],
            ],
          },
        ],
        miniCards: {
          heading: 'LIGAND CLASSIFICATION & KEY COORDINATION TERMS',
          columns: 3,
          items: [
            {
              badge: 'DENTACITY = 1',
              title: 'Unidentate Ligands',
              body:
                'Bind to the central metal atom through a single donor atom. Examples: $\\text{NH}_3$ (N), $\\text{H}_2\\text{O}$ (O), $\\text{Cl}^-$, $\\text{CO}$ (C).',
            },
            {
              badge: 'DENTACITY = 2',
              title: 'Bidentate Ligands (en, ox)',
              body:
                'Coordinate through two donor atoms simultaneously to form a stable 5-membered ring: ethane-1,2-diamine ($\\text{en} = \\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$) and oxalate ($\\text{ox} = \\text{C}_2\\text{O}_4^{2-}$).',
            },
            {
              badge: 'DENTACITY = 6',
              title: 'Hexadentate Ligand (EDTA⁴⁻)',
              body:
                'Ethylenediaminetetraacetate ion ($\\text{EDTA}^{4-}$) binds via $2$ nitrogen and $4$ oxygen donor atoms, wrapping a single metal ion in five chelate rings.',
            },
            {
              badge: 'TWO DONOR OPTIONS',
              title: 'Ambidentate Ligands',
              body:
                'Unidentate ligands capable of ligating through either of two different donor atoms (one at a time): $\\text{NO}_2^-$ (nitrito-N) / $\\text{ONO}^-$ (nitrito-O), $\\text{SCN}^-$ / $\\text{NCS}^-$, and $\\text{CN}^-$ / $\\text{NC}^-$.',
            },
            {
              badge: 'STABILITY BOOST',
              title: 'Chelate Effect',
              body:
                'When a di- or polydentate ligand forms a closed ring with the central metal, the resulting chelate complex is thermodynamically much more stable than an analogous unidentate complex (favourable entropy increase).',
            },
            {
              badge: 'LIGAND UNIFORMITY',
              title: 'Homoleptic vs. Heteroleptic',
              body:
                'Homoleptic complexes contain only ONE kind of ligand, e.g. $[\\text{Co(NH}_3)_6]^{3+}$. Heteroleptic complexes contain more than one kind of donor group, e.g. $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$.',
            },
          ],
        },
      },
      {
        heading: '02. IUPAC Nomenclature of Coordination Compounds',
        prose: [
          'IUPAC naming is a guaranteed 2-to-3-mark CBSE Board question every single year. Follow the five rules below in strict order, then switch on the Hide Products toggle to drill all 10 high-yield Board complexes from memory.',
        ],
        definitionPlacards: [
          {
            label: 'CBSE BOARD 5-RULE CHECKLIST · IUPAC 2005',
            title: 'Five Golden Rules for Naming Any Coordination Compound',
            body:
              '(1) Cation is always named BEFORE anion (with a space between cation and anion; no space inside the complex name). (2) Ligands are named in ALPHABETICAL ORDER before the central metal, ignoring multiplicative prefixes (di, tri, tetra). (3) Anionic ligands end in “-o” (chlorido, cyanido, hydroxido, oxalato, nitrito-N/O); neutral ligands keep special names (ammine for $\\text{NH}_3$, aqua for $\\text{H}_2\\text{O}$, carbonyl for $\\text{CO}$). (4) Use bis-, tris-, tetrakis- with parentheses when a ligand name already contains a numerical prefix—e.g. bis(ethane-1,2-diamine). (5) If the coordination sphere is an ANION, the metal name ends in “-ate” (ferrate, cuprate, cobaltate, platinate, zincate, chromate, aluminate), followed immediately by the metal’s oxidation state in Roman numerals in parentheses.',
          },
        ],
        equations: [
          {
            label: 'IUPAC Drill 01 · Cationic Octahedral Complex',
            latex: '[\\text{Co(NH}_3)_6]\\text{Cl}_3 \\longrightarrow \\text{Hexaamminecobalt(III) chloride}',
          },
          {
            label: 'IUPAC Drill 02 · Anionic Cyano Complex (-ate ending: ferrate)',
            latex: '\\text{K}_3[\\text{Fe(CN)}_6] \\longrightarrow \\text{Potassium hexacyanidoferrate(III)}',
          },
          {
            label: 'IUPAC Drill 03 · Tris-Oxalato Anionic Complex',
            latex: '\\text{K}_3[\\text{Fe(C}_2\\text{O}_4)_3] \\longrightarrow \\text{Potassium trioxalatoferrate(III)}',
          },
          {
            label: 'IUPAC Drill 04 · Heteroleptic Neutral Complex with Ambidentate Ligand',
            latex: '[\\text{Pt(NH}_3)_2\\text{Cl(NO}_2)] \\longrightarrow \\text{Diamminechloridonitrito-N-platinum(II)}',
          },
          {
            label: 'IUPAC Drill 05 · Bidentate ‘en’ Prefix (bis- Rule)',
            latex: '[\\text{CoCl}_2(\\text{en})_2]\\text{Cl} \\longrightarrow \\text{Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride}',
          },
          {
            label: 'IUPAC Drill 06 · Zero Oxidation State Metal Carbonyl',
            latex: '[\\text{Ni(CO)}_4] \\longrightarrow \\text{Tetracarbonylnickel(0)}',
          },
          {
            label: 'IUPAC Drill 07 · Anionic Hydroxido Complex (zincate)',
            latex: '\\text{K}_2[\\text{Zn(OH)}_4] \\longrightarrow \\text{Potassium tetrahydroxidozincate(II)}',
          },
          {
            label: 'IUPAC Drill 08 · Alphabetical Order: aqua before chlorido',
            latex: '[\\text{Cr(H}_2\\text{O)}_4\\text{Cl}_2]\\text{Cl} \\longrightarrow \\text{Tetraaquadichloridochromium(III) chloride}',
          },
          {
            label: 'IUPAC Drill 09 · Ambidentate Thiocyanato-S Anionic Complex',
            latex: '\\text{Hg}[\\text{Co(SCN)}_4] \\longrightarrow \\text{Mercury(I) tetrathiocyanato-S-cobaltate(III)}',
          },
          {
            label: 'IUPAC Drill 10 · Cationic Aqua Complex (Iron stays ‘iron’, NOT ferrate)',
            latex: '[\\text{Fe(H}_2\\text{O)}_6]\\text{Cl}_3 \\longrightarrow \\text{Hexaaquairon(III) chloride}',
          },
        ],
        examTraps: [
          {
            title: 'Top 3 CBSE IUPAC Half-Mark Deductions to Avoid',
            warning:
              '(1) Always spell $\\text{NH}_3$ as “ammine” (DOUBLE “m”—“amine” is organic!). (2) Do NOT write “di” or “tri” for counter-ions outside brackets: $[\\text{Co(NH}_3)_6]\\text{Cl}_3$ is “chloride”, NEVER “trichloride”, and $\\text{K}_3[\\text{Fe(CN)}_6]$ is “Potassium”, NEVER “Tripotassium”. (3) Alphabetise by the ligand’s root letter: tetraaqua comes BEFORE dichlorido (a before c), and diammine comes BEFORE chlorido (a before c).',
          },
        ],
      },
      {
        heading: '03. Isomerism in Coordination Compounds',
        prose: [
          'Coordination compounds exhibit two principal classes of isomerism: Structural Isomerism (different chemical bonds or counter-ions) and Stereoisomerism (identical chemical bonds but different spatial arrangements around the central metal).',
          'CBSE frequently tests exact NCERT structural isomer pairs alongside chemical identification tests ($\\text{AgNO}_3$ vs. $\\text{BaCl}_2$), geometrical cis/trans and fac/mer drawings, and why only the cis-form of $[\\text{Co(en)}_2\\text{Cl}_2]^+$ is optically active.',
        ],
        tables: [
          {
            title: 'Four Types of Structural Isomerism — Exact NCERT Board Pairs',
            columns: ['Type', 'Cause / Mechanism', 'Exact NCERT Isomer Pair & Distinguishing Clue'],
            rows: [
              [
                '1. Ionisation Isomerism',
                'Exchange of a potential ligand inside the sphere with a counter-ion outside.',
                '$[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ (gives pale yellow $\\text{AgBr}$ ppt with $\\text{AgNO}_3$) & $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ (gives white $\\text{BaSO}_4$ ppt with $\\text{BaCl}_2$).',
              ],
              [
                '2. Linkage Isomerism',
                'Presence of an ambidentate ligand binding via different donor atoms.',
                '$[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ (yellow, N-bound nitrito-N) & $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ (red, O-bound nitrito-O).',
              ],
              [
                '3. Coordination Isomerism',
                'Interchange of ligands between cationic and anionic coordination entities.',
                '$[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ & $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$.',
              ],
              [
                '4. Solvate (Hydrate) Isomerism',
                'Water molecules differ in whether they act as coordinated ligands or free lattice water.',
                '$[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ (violet, $3\\text{ AgCl}$) & $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ (grey-green, $2\\text{ AgCl}$).',
              ],
            ],
          },
        ],
        miniCards: {
          heading: 'STEREOISOMERISM — GEOMETRICAL & OPTICAL ARCHITECTURE',
          columns: 3,
          items: [
            {
              badge: 'GEOMETRICAL · CN = 4',
              title: 'Square Planar MA₂B₂ (Cisplatin)',
              body:
                'In $[\\text{Pt(NH}_3)_2\\text{Cl}_2]$, identical ligands at $90^\\circ$ give the cis-isomer (anti-cancer drug Cisplatin) and at $180^\\circ$ give the trans-isomer. A square planar $\\text{MABCD}$ complex gives $3$ geometrical isomers.',
            },
            {
              badge: 'GEOMETRICAL · CN = 6',
              title: 'Octahedral cis/trans & fac/mer',
              body:
                '$[\\text{MA}_4\\text{B}_2]$ and $[\\text{M(AA)}_2\\text{B}_2]$ show cis/trans isomerism. $[\\text{MA}_3\\text{B}_3]$ (e.g. $[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$) exhibits facial (fac — three identical ligands on one triangular face) and meridional (mer — spanning the meridian).',
            },
            {
              badge: 'OPTICAL CHIRALITY',
              title: 'Non-Superimposable Enantiomers',
              body:
                'Common in octahedral didentate chelates lacking a plane of symmetry: $[\\text{Co(en)}_3]^{3+}$, $[\\text{PtCl}_2(\\text{en})_2]^{2+}$, and cis-$[\\text{Co(en)}_2\\text{Cl}_2]^+$ exist as $d$- and $l$-enantiomers; trans-$[\\text{Co(en)}_2\\text{Cl}_2]^+$ has an internal mirror plane and is optically inactive.',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why do tetrahedral complexes NOT show geometrical (cis–trans) isomerism?',
            points: [
              'In a regular tetrahedron (bond angle $109.5^\\circ$), the relative positions of all four unidentate ligands attached to the central metal atom are completely equivalent and equidistant (adjacent) to one another.',
              'Since no two distinct spatial orientations (such as $90^\\circ$ cis vs. $180^\\circ$ trans) exist, tetrahedral complexes cannot exhibit geometrical isomerism.',
            ],
          },
        ],
      },
      {
        heading: '04. Valence Bond Theory (VBT) & Crystal Field Theory (CFT)',
        prose: [
          'Valence Bond Theory (VBT) predicts hybridisation, geometry, inner/outer orbital character, and spin-only magnetic moment ($\\mu = \\sqrt{n(n+2)}\\text{ BM}$), while Crystal Field Theory (CFT) explains ligand strength via the Spectrochemical Series, high-spin vs. low-spin configurations, and the vivid colours of transition metal complexes.',
          'Memorise the 7-complex Master VBT Table below—nearly every CBSE 3-mark bonding question draws directly from these seven canonical entities—then experiment with the live Crystal Field Splitting Studio embedded at the bottom of this module.',
        ],
        tables: [
          {
            title: 'Master VBT Table of the 7 Most-Repeated CBSE Board Complexes',
            columns: ['Complex & Metal Ion', 'Hybridisation', 'Geometry', 'Orbital Type / Spin', 'Unpaired e⁻ (n) & Magnetism'],
            rows: [
              [
                '$[\\text{Ni(CN)}_4]^{2-}$ ($\\text{Ni}^{2+}: 3d^8$, strong $\\text{CN}^-$)',
                '$dsp^2$',
                'Square Planar',
                'Inner Orbital (Paired)',
                '$n = 0$ · Diamagnetic ($0\\text{ BM}$)',
              ],
              [
                '$[\\text{NiCl}_4]^{2-}$ ($\\text{Ni}^{2+}: 3d^8$, weak $\\text{Cl}^-$)',
                '$sp^3$',
                'Tetrahedral',
                'Outer Orbital (Unpaired)',
                '$n = 2$ · Paramagnetic ($2.83\\text{ BM}$)',
              ],
              [
                '$[\\text{Ni(CO)}_4]$ ($\\text{Ni}^0: 3d^8 4s^2 \\to 3d^{10}$)',
                '$sp^3$',
                'Tetrahedral',
                'All $3d$ Paired ($4s^2$ pushed into $3d$)',
                '$n = 0$ · Diamagnetic ($0\\text{ BM}$)',
              ],
              [
                '$[\\text{Co(NH}_3)_6]^{3+}$ ($\\text{Co}^{3+}: 3d^6$, strong $\\text{NH}_3$)',
                '$d^2sp^3$',
                'Octahedral',
                'Inner Orbital (Low Spin)',
                '$n = 0$ · Diamagnetic ($0\\text{ BM}$)',
              ],
              [
                '$[\\text{CoF}_6]^{3-}$ ($\\text{Co}^{3+}: 3d^6$, weak $\\text{F}^-$)',
                '$sp^3d^2$',
                'Octahedral',
                'Outer Orbital (High Spin)',
                '$n = 4$ · Paramagnetic ($4.90\\text{ BM}$)',
              ],
              [
                '$[\\text{Fe(CN)}_6]^{4-}$ ($\\text{Fe}^{2+}: 3d^6$) & $[\\text{Fe(CN)}_6]^{3-}$ ($\\text{Fe}^{3+}: 3d^5$)',
                '$d^2sp^3$ (both)',
                'Octahedral',
                'Inner Orbital (Low Spin)',
                '$[\\text{Fe(CN)}_6]^{4-}$: $n=0$ (Diamagnetic); $[\\text{Fe(CN)}_6]^{3-}$: $n=1$ ($1.73\\text{ BM}$, Weakly paramagnetic)',
              ],
              [
                '$[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ ($\\text{Fe}^{2+}: 3d^6$, weak $\\text{H}_2\\text{O}$)',
                '$sp^3d^2$',
                'Octahedral',
                'Outer Orbital (High Spin)',
                '$n = 4$ · Strongly Paramagnetic ($4.90\\text{ BM}$)',
              ],
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'SPECTROCHEMICAL SERIES & CFT SPLITTING RELATIONS',
            items: [
              {
                label: 'Spectrochemical Series (Increasing Crystal Field Splitting Strength)',
                latex: '\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}',
                note: 'Weak-field ligands (left, halides/H₂O) produce small Δo (High Spin); Strong-field ligands (right, NH₃/en/CN⁻/CO) produce large Δo (Low Spin).',
              },
              {
                label: 'Octahedral vs. Tetrahedral Splitting & CFSE',
                latex: '\\Delta_t = \\frac{4}{9}\\Delta_o, \\qquad \\text{CFSE}_{\\text{oct}} = (-0.4\\,x_{t_{2g}} + 0.6\\,y_{e_g})\\Delta_o',
                note: 'Since Δt is only 4/9 of Δo, Δt < P always—so low-spin tetrahedral complexes are rarely observed.',
              },
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'CFT COLOUR MECHANISM · NCERT HIGH-YIELD',
            title: 'Why [Ti(H₂O)₆]³⁺ Is Violet in Solution but Colourless on Heating',
            body:
              'In $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$, $\\text{Ti}^{3+}$ has a $3d^1$ configuration ($t_{2g}^1 e_g^0$). It absorbs blue-green light ($\\lambda \\approx 498\\text{ nm}$) to promote its single electron from $t_{2g}$ to $e_g$ ($t_{2g}^1 e_g^0 \\to t_{2g}^0 e_g^1$), transmitting the complementary VIOLET colour. When heated strongly, water molecules are lost—in the absence of ligands, NO crystal field splitting occurs, $d\\text{–}d$ transition is impossible, and anhydrous $\\text{TiCl}_3$ becomes COLOURLESS. Similarly, anhydrous $\\text{CuSO}_4$ is white while hydrated $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ is blue.',
          },
        ],
      },
      {
        heading: '05. Metal Carbonyls & Biological / Industrial Applications',
        prose: [
          'Homoleptic metal carbonyls—such as tetrahedral $[\\text{Ni(CO)}_4]$, trigonal bipyramidal $[\\text{Fe(CO)}_5]$, and octahedral $[\\text{Cr(CO)}_6]$—contain transition metals in the ZERO oxidation state, stabilised by mutual synergic bonding between the metal and carbon monoxide.',
          'Beyond organometallic catalysis, coordination spheres underpin life itself (chlorophyll, haemoglobin, vitamin $\\text{B}_{12}$), targeted cancer chemotherapy (Cisplatin), analytical water-hardness titrations ($\\text{EDTA}^{4-}$), and precious-metal hydrometallurgy.',
        ],
        definitionPlacards: [
          {
            label: 'BOARD 2-MARK CONCEPT · METAL CARBONYLS',
            title: 'Synergic Bonding in Metal Carbonyls (M–C≡O)',
            body:
              'The $\\text{M–C}$ bond in metal carbonyls possesses both $\\sigma$ and $\\pi$ character: (1) The $\\text{M}\\leftarrow\\text{C}$ $\\sigma$-bond forms by donation of the lone pair on the carbonyl carbon into a vacant metal orbital. (2) The $\\text{M}\\to\\text{C}$ $\\pi$-bond (back-bonding) forms by donation of a pair of electrons from a filled metal $d$-orbital into the vacant antibonding $\\pi^*$ molecular orbital of $\\text{CO}$. This metal-to-ligand back-bonding creates a SYNERGIC EFFECT that strengthens the $\\text{M–C}$ bond.',
          },
        ],
        miniCards: {
          heading: 'HIGH-YIELD BIOLOGICAL, MEDICINAL & INDUSTRIAL APPLICATIONS',
          columns: 3,
          items: [
            {
              badge: 'MEDICINAL CHEMISTRY',
              title: 'Cisplatin — cis-[Pt(NH₃)₂Cl₂]',
              body:
                'Used effectively in cancer chemotherapy to inhibit the growth of malignant tumours by cross-linking DNA strands inside cancer cells (the trans-isomer is biologically inactive).',
            },
            {
              badge: 'ANALYTICAL & CHELATION',
              title: 'EDTA⁴⁻ (Hardness & Lead Poisoning)',
              body:
                'Estimates hardness of water by forming stable $1:1$ chelates selectively with $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$. Calcium-EDTA is also administered to remove toxic $\\text{Pb}^{2+}$ ions in lead poisoning.',
            },
            {
              badge: 'INDUSTRIAL CATALYSIS',
              title: 'Wilkinson’s Catalyst',
              body:
                '$[(\\text{Ph}_3\\text{P})_3\\text{RhCl}]$ (chloridotris(triphenylphosphine)rhodium(I)) is a premier homogeneous catalyst used for selective hydrogenation of alkenes.',
            },
            {
              badge: 'BIOLOGICAL COMPLEXES',
              title: 'Chlorophyll, Haemoglobin & Vit. B₁₂',
              body:
                'Chlorophyll (photosynthesis) coordinates $\\text{Mg}^{2+}$; Haemoglobin (red oxygen-carrier in blood) coordinates $\\text{Fe}^{2+}$; Vitamin $\\text{B}_{12}$ (cyanocobalamin, anti-pernicious anaemia factor) coordinates $\\text{Co}$.',
            },
            {
              badge: 'METALLURGY',
              title: 'Gold & Silver Cyanide Extraction',
              body:
                'Native $\\text{Au}$ and $\\text{Ag}$ are leached with dilute $\\text{NaCN}$ in air to form soluble dicyanido complexes $[\\text{Au(CN)}_2]^-$ and $[\\text{Ag(CN)}_2]^-$, followed by displacement with $\\text{Zn}$ dust.',
            },
            {
              badge: 'PHOTOGRAPHY & ELECTROPLATING',
              title: 'Hypo Fixing & Metal Plating',
              body:
                'Undecomposed $\\text{AgBr}$ on photographic film dissolves in sodium thiosulphate (hypo) as soluble $[\\text{Ag(S}_2\\text{O}_3)_2]^{3-}$. Cyanide complexes $[\\text{Ag(CN)}_2]^-$ and $[\\text{Au(CN)}_2]^-$ give smooth electroplating.',
            },
          ],
        },
      },
    ],
    confusedTermPairs: [
      {
        termA: '$[\\text{NiCl}_4]^{2-}$ (Tetrahedral)',
        termB: '$[\\text{Ni(CN)}_4]^{2-}$ (Square Planar)',
        distinction:
          'Both contain $\\text{Ni}^{2+}$ ($3d^8$). Weak $\\text{Cl}^-$ causes NO pairing $\\Rightarrow sp^3$ tetrahedral, $n = 2$ (paramagnetic, $2.83\\text{ BM}$). Strong $\\text{CN}^-$ forces pairing $\\Rightarrow dsp^2$ square planar, $n = 0$ (diamagnetic).',
      },
      {
        termA: '$[\\text{Ni(CO)}_4]$ ($\\text{Ni}^0$)',
        termB: '$[\\text{NiCl}_4]^{2-}$ ($\\text{Ni}^{2+}$)',
        distinction:
          'Both are $sp^3$ TETRAHEDRAL! In $[\\text{Ni(CO)}_4]$, strong-field $\\text{CO}$ pushes the two $4s$ electrons of $\\text{Ni}^0$ ($3d^8 4s^2$) into $3d$ to give $3d^{10}$ ($n = 0$, diamagnetic), whereas $[\\text{NiCl}_4]^{2-}$ has $3d^8$ ($n = 2$, paramagnetic).',
      },
      {
        termA: 'Inner Orbital ($d^2sp^3$)',
        termB: 'Outer Orbital ($sp^3d^2$)',
        distinction:
          'Inner orbital complexes use inner $(n-1)d$ orbitals (usually strong-field, low spin, e.g. $[\\text{Co(NH}_3)_6]^{3+}$). Outer orbital complexes use outer $nd$ orbitals (usually weak-field, high spin, e.g. $[\\text{CoF}_6]^{3-}$).',
      },
      {
        termA: 'cis-$[\\text{Co(en)}_2\\text{Cl}_2]^+$',
        termB: 'trans-$[\\text{Co(en)}_2\\text{Cl}_2]^+$',
        distinction:
          'The cis-isomer lacks a plane of symmetry and is OPTICALLY ACTIVE ($d$ and $l$ enantiomers). The trans-isomer has an internal plane of symmetry and is OPTICALLY INACTIVE.',
      },
    ],
    examinerChecklist: [
      'In IUPAC names, ALWAYS spell $\\text{NH}_3$ as “ammine” (double m), add “-ate” to the metal ONLY when the coordination sphere is negatively charged, and NEVER use di/tri for counter-ions outside brackets.',
      'For VBT questions, ALWAYS state (i) metal oxidation state & $3d^n$ configuration, (ii) ligand strength (pairing vs. no pairing), (iii) exact hybridisation ($dsp^2$, $sp^3$, $d^2sp^3$, or $sp^3d^2$), (iv) geometry, and (v) unpaired electrons $n$ + magnetic character.',
      'Never confuse $[\\text{Ni(CO)}_4]$ with square planar $[\\text{Ni(CN)}_4]^{2-}$: in $[\\text{Ni(CO)}_4]$, $\\text{Ni}$ is in ZERO oxidation state ($3d^{10}$ after pairing), so its hybridisation is $sp^3$ (tetrahedral) and diamagnetic.',
      'For CFT $d^4$ configurations, write BOTH $\\Delta_o < P \\Rightarrow t_{2g}^3 e_g^1$ (weak field, high spin) AND $\\Delta_o > P \\Rightarrow t_{2g}^4 e_g^0$ (strong field, low spin).',
      'In tetrahedral CFT diagrams, NEVER put subscript “g” on $t_2$ or $e$ (a tetrahedron has no centre of inversion), and always quote $\\Delta_t = \\frac{4}{9}\\Delta_o$.',
      'When explaining optical inactivity of trans-$[\\text{Co(en)}_2\\text{Cl}_2]^+$, explicitly use the Board keyword “plane of symmetry / superimposable mirror image”.',
    ],
    examKeywords: [
      'Primary Valency',
      'Secondary Valency',
      'coordination number',
      'ambidentate',
      'chelate effect',
      'dentacity',
      'ionisation isomerism',
      'linkage isomerism',
      'plane of symmetry',
      'non-superimposable',
      'inner orbital',
      'outer orbital',
      'low spin',
      'high spin',
      'spectrochemical series',
      'barycentre',
      'd–d transition',
      'synergic effect',
      'back-bonding',
      'Cisplatin',
      'Wilkinson’s catalyst',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · CLASS XII CH. 5',
      tabLabel: 'Board Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Primary Valency = ionisable oxidation state (non-directional); Secondary Valency = non-ionisable coordination number (directional, fixes geometry).',
        'IUPAC Rules: cation first, ligands alphabetically ignoring di/tri, bis/tris for complex ligand names like ethane-1,2-diamine, “-ate” ending ONLY for anionic spheres.',
        'Isomerism: Structural (Ionisation, Linkage, Coordination, Solvate) & Stereoisomerism (cis/trans, fac/mer, optical d/l in cis-[Co(en)₂Cl₂]⁺; tetrahedral never shows cis/trans).',
        'VBT & CFT: Strong ligands (CN⁻, CO, NH₃, en) favour pairing / inner-orbital d²sp³ or dsp²; weak ligands (F⁻, Cl⁻, H₂O) favour outer-orbital sp³d² or sp³; Δₜ = (4/9)Δₒ (always high spin).',
      ],
      definitions: [
        {
          term: 'Ambidentate Ligand',
          text: 'A unidentate ligand with two different donor atoms that can coordinate through either atom one at a time (e.g. $\\text{NO}_2^-/\\text{ONO}^-$, $\\text{SCN}^-/\\text{NCS}^-$), causing linkage isomerism.',
        },
        {
          term: 'Chelate Effect',
          text: 'Enhanced thermodynamic stability of complexes containing ring-forming polydentate ligands (like $\\text{en}$, $\\text{ox}$, $\\text{EDTA}^{4-}$) over analogous unidentate complexes due to favourable entropy gain.',
        },
        {
          term: 'Spectrochemical Series',
          text: 'Experimental arrangement of ligands in order of increasing crystal field splitting energy ($\\Delta_o$), from weak-field $\\text{I}^-$ to strong-field $\\text{CO}$.',
        },
        {
          term: 'Synergic Bonding',
          text: 'Mutual reinforcement of $\\text{M}\\leftarrow\\text{C}$ $\\sigma$-donation and $\\text{M}\\to\\text{C}$ $d_\\pi \\to \\pi^*$ back-bonding in metal carbonyls, strengthening the $\\text{M–C}$ bond.',
        },
      ],
      formulas: [
        {
          label: 'Octahedral vs. Tetrahedral Splitting',
          latex: '\\Delta_t = \\frac{4}{9}\\Delta_o',
          note: 'Always Δₜ < P, so low-spin tetrahedral complexes are rarely observed.',
        },
        {
          label: 'Octahedral CFSE & Spin-Only Magnetic Moment',
          latex: '\\text{CFSE}_{\\text{oct}} = (-0.4\\,x_{t_{2g}} + 0.6\\,y_{e_g})\\Delta_o, \\qquad \\mu = \\sqrt{n(n+2)}\\text{ BM}',
        },
        {
          label: 'd⁴ Octahedral Filling Decision Rule',
          latex: '\\Delta_o < P \\implies t_{2g}^3 e_g^1\\text{ (High Spin)} \\quad | \\quad \\Delta_o > P \\implies t_{2g}^4 e_g^0\\text{ (Low Spin)}',
        },
        {
          label: 'The Classic Ni(II) / Ni(0) Trio',
          latex: '[\\text{Ni(CN)}_4]^{2-}: dsp^2\\ (n=0), \\quad [\\text{NiCl}_4]^{2-}: sp^3\\ (n=2), \\quad [\\text{Ni(CO)}_4]: sp^3\\ (n=0)',
        },
      ],
      comparisonTable: {
        title: 'Quick-Scan VBT & Magnetism Matrix (7 Board Complexes)',
        columns: ['Complex', 'Hybridisation', 'Geometry', 'Unpaired e⁻ (n)', 'Magnetism'],
        rows: [
          ['$[\\text{Ni(CN)}_4]^{2-}$', '$dsp^2$', 'Square Planar', '$0$', 'Diamagnetic'],
          ['$[\\text{NiCl}_4]^{2-}$', '$sp^3$', 'Tetrahedral', '$2$', 'Paramagnetic ($2.83\\text{ BM}$)'],
          ['$[\\text{Ni(CO)}_4]$', '$sp^3$', 'Tetrahedral', '$0$', 'Diamagnetic ($\\text{Ni}^0: 3d^{10}$)'],
          ['$[\\text{Co(NH}_3)_6]^{3+}$', '$d^2sp^3$ (Inner)', 'Octahedral', '$0$', 'Diamagnetic'],
          ['$[\\text{CoF}_6]^{3-}$', '$sp^3d^2$ (Outer)', 'Octahedral', '$4$', 'Paramagnetic ($4.90\\text{ BM}$)'],
          ['$[\\text{Fe(CN)}_6]^{4-}$ / $[\\text{Fe(CN)}_6]^{3-}$', '$d^2sp^3$ (Inner)', 'Octahedral', '$0$ / $1$', 'Dia / Weakly Para ($1.73\\text{ BM}$)'],
          ['$[\\text{Fe(H}_2\\text{O)}_6]^{2+}$', '$sp^3d^2$ (Outer)', 'Octahedral', '$4$', 'Strongly Paramagnetic ($4.90\\text{ BM}$)'],
        ],
      },
      examPointers: [
        {
          title: 'Check Oxidation State Before Assigning VBT',
          detail:
            'In $[\\text{Ni(CO)}_4]$, $\\text{Ni}$ is in $0$ oxidation state ($3d^8 4s^2 \\to 3d^{10}$), giving $sp^3$ tetrahedral diamagnetic geometry—NOT $dsp^2$!',
        },
        {
          title: 'Why [Ni(NH₃)₆]²⁺ Is Outer-Orbital Even with NH₃',
          detail:
            '$\\text{Ni}^{2+}$ ($3d^8$) has only ONE vacant $3d$ orbital even after pairing, whereas octahedral $d^2sp^3$ needs TWO vacant inner $d$-orbitals; hence it uses $4d$ ($sp^3d^2$).',
        },
        {
          title: 'IUPAC Half-Mark Guardrails',
          detail:
            'Spell $\\text{NH}_3$ as “ammine” (double m), never add di/tri for counter-ions outside brackets, and omit subscript “g” in tetrahedral CFT ($t_2, e$).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-5-q1',
        questionNumber: 'NCERT EXERCISE 5.6',
        badgeTag: '★ CBSE Most Repeated · 3 Marks',
        question:
          'Write the IUPAC names of the following coordination compounds: (i) $[\\text{Co(NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{Cl}_2$, (ii) $\\text{K}_2[\\text{Zn(OH)}_4]$, (iii) $\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_3]$, (iv) $[\\text{CoCl}_2(\\text{en})_2]^+$, (v) $[\\text{Ni(CO)}_4]$.',
        solutionSteps: [
          '(i) $[\\text{Co(NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{Cl}_2$: $\\text{Co}$ oxidation state $= +3$; ligands alphabetically: ammine, aqua, chlorido $\\implies$ Tetraammineaquachloridocobalt(III) chloride.',
          '(ii) $\\text{K}_2[\\text{Zn(OH)}_4]$: Anionic complex ($\\text{Zn}$ becomes zincate); $\\text{Zn}$ oxidation state $= +2$ $\\implies$ Potassium tetrahydroxidozincate(II).',
          '(iii) $\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_3]$: Anionic complex ($\\text{Al}$ becomes aluminate); $3\\text{ C}_2\\text{O}_4^{2-} = -6$, $3\\text{ K}^+ = +3 \\implies \\text{Al} = +3$ $\\implies$ Potassium trioxalatoaluminate(III).',
          '(iv) $[\\text{CoCl}_2(\\text{en})_2]^+$: Cationic complex; $\\text{en}$ = ethane-1,2-diamine uses “bis”; $\\text{Co} = +3$ $\\implies$ Dichloridobis(ethane-1,2-diamine)cobalt(III) ion.',
          '(v) $[\\text{Ni(CO)}_4]$: Neutral carbonyl complex; $\\text{CO}$ is neutral so $\\text{Ni} = 0$ $\\implies$ Tetracarbonylnickel(0).',
        ],
      },
      {
        id: 'c12-5-q2',
        questionNumber: 'NCERT EXERCISE 5.5',
        badgeTag: '★ CBSE Most Repeated · 3 Marks',
        question:
          'Using IUPAC norms, write the formulas for the following: (i) Tetrahydroxidozincate(II), (ii) Potassium tetrachloridopalladate(II), (iii) Diamminedichloridoplatinum(II), (iv) Potassium tri(oxalato)chromate(III), (v) Pentaamminenitrito-O-cobalt(III).',
        solutionSteps: [
          '(i) Tetrahydroxidozincate(II): $\\text{Zn}^{2+}$ + $4\\text{ OH}^-$ $\\implies$ net charge $+2 - 4 = -2$ $\\implies$ $[\\text{Zn(OH)}_4]^{2-}$.',
          '(ii) Potassium tetrachloridopalladate(II): $\\text{Pd}^{2+}$ + $4\\text{ Cl}^-$ gives $[\\text{PdCl}_4]^{2-}$; balanced by $2\\text{ K}^+$ $\\implies$ $\\text{K}_2[\\text{PdCl}_4]$.',
          '(iii) Diamminedichloridoplatinum(II): $\\text{Pt}^{2+}$ + $2\\text{ NH}_3$ + $2\\text{ Cl}^-$ $\\implies$ neutral complex $[\\text{Pt(NH}_3)_2\\text{Cl}_2]$.',
          '(iv) Potassium tri(oxalato)chromate(III): $\\text{Cr}^{3+}$ + $3\\text{ C}_2\\text{O}_4^{2-}$ gives $[\\text{Cr(C}_2\\text{O}_4)_3]^{3-}$; balanced by $3\\text{ K}^+$ $\\implies$ $\\text{K}_3[\\text{Cr(C}_2\\text{O}_4)_3]$.',
          '(v) Pentaamminenitrito-O-cobalt(III): “nitrito-O” denotes oxygen-bound $\\text{ONO}^-$; $\\text{Co}^{3+}$ + $5\\text{ NH}_3$ + $\\text{ONO}^-$ $\\implies$ $[\\text{Co(NH}_3)_5(\\text{ONO})]^{2+}$.',
        ],
      },
      {
        id: 'c12-5-q3',
        questionNumber: 'NCERT EXERCISE 5.9 & 5.10',
        badgeTag: '★ CBSE Most Repeated · 3 Marks',
        question:
          'How many geometrical isomers are possible for the square planar complex $[\\text{Pt(NH}_3)(\\text{Br})(\\text{Cl})(\\text{py})]$? Also draw/describe the optical isomers of cis-$[\\text{Co(en)}_2\\text{Cl}_2]^+$ and explain why its trans-isomer is optically inactive.',
        solutionSteps: [
          'For square planar $[\\text{MABCD}]$ ($[\\text{Pt(NH}_3)(\\text{Br})(\\text{Cl})(\\text{py})]$), fixing $\\text{NH}_3$ at one corner leaves $3$ distinct choices for the ligand trans ($180^\\circ$) to $\\text{NH}_3$: (1) $\\text{Br}$ trans to $\\text{NH}_3$, (2) $\\text{Cl}$ trans to $\\text{NH}_3$, and (3) $\\text{py}$ trans to $\\text{NH}_3$. Thus, exactly $3$ geometrical isomers exist.',
          'In cis-$[\\text{Co(en)}_2\\text{Cl}_2]^+$, the two $\\text{Cl}^-$ ligands sit at $90^\\circ$ and the two bidentate $\\text{en}$ chelate rings span adjacent edges. The complex lacks any plane of symmetry, so its mirror image is non-superimposable—giving two optically active enantiomers ($d$- and $l$-forms, as depicted in Curatorial Plate II).',
          'In trans-$[\\text{Co(en)}_2\\text{Cl}_2]^+$, the two $\\text{Cl}^-$ ligands sit opposite ($180^\\circ$) while the two $\\text{en}$ rings lie symmetrically in the equatorial plane. This plane is a Plane of Symmetry, making its mirror image superimposable—hence optically inactive.',
        ],
      },
      {
        id: 'c12-5-q4',
        questionNumber: 'NCERT EXAMPLE 5.8 & EXERCISE 5.18',
        badgeTag: '★ CBSE Most Repeated · #1 VBT Question',
        question:
          'Explain on the basis of Valence Bond Theory why $[\\text{NiCl}_4]^{2-}$ is paramagnetic while $[\\text{Ni(CO)}_4]$ is diamagnetic though both are tetrahedral, AND why $[\\text{Ni(CN)}_4]^{2-}$ is square planar and diamagnetic.',
        solutionSteps: [
          '1. $[\\text{NiCl}_4]^{2-}$: $\\text{Ni}$ is in $+2$ state ($[\\text{Ar}]3d^8 4s^0$). $\\text{Cl}^-$ is a weak-field ligand and cannot pair the two unpaired $3d$ electrons. Hence $\\text{Ni}^{2+}$ undergoes $sp^3$ hybridisation (tetrahedral) with $n = 2$ unpaired electrons $\\implies$ Paramagnetic ($\\mu = \\sqrt{8} = 2.83\\text{ BM}$).',
          '2. $[\\text{Ni(CO)}_4]$: $\\text{Ni}$ is in ZERO oxidation state ($[\\text{Ar}]3d^8 4s^2$). Under the influence of strong-field $\\text{CO}$, the two $4s$ electrons are pushed into the $3d$ subshell to give a completely paired $3d^{10}$ configuration. The empty $4s$ and three $4p$ orbitals undergo $sp^3$ hybridisation (tetrahedral) with $n = 0$ $\\implies$ Diamagnetic.',
          '3. $[\\text{Ni(CN)}_4]^{2-}$: $\\text{Ni}^{2+}$ is $3d^8$. Strong-field $\\text{CN}^-$ forces the two unpaired $3d$ electrons to pair up, freeing ONE $3d$ orbital for $dsp^2$ hybridisation $\\implies$ Square planar and diamagnetic ($n = 0$).',
        ],
      },
      {
        id: 'c12-5-q5',
        questionNumber: 'NCERT EXERCISE 5.19',
        badgeTag: '★ CBSE Most Repeated · 2 Marks',
        question:
          '$[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ is strongly paramagnetic whereas $[\\text{Fe(CN)}_6]^{3-}$ is weakly paramagnetic. Explain using Valence Bond Theory.',
        solutionSteps: [
          'In both complexes, iron is in the $+3$ oxidation state with valence configuration $\\text{Fe}^{3+} = [\\text{Ar}]3d^5$.',
          'In $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$, $\\text{H}_2\\text{O}$ is a weak-field ligand and does NOT cause pairing of $3d$ electrons. Outer $4d$ orbitals are used to form an $sp^3d^2$ outer-orbital octahedral complex with $n = 5$ unpaired electrons ($\\mu = \\sqrt{35} = 5.92\\text{ BM}$) $\\implies$ Strongly paramagnetic.',
          'In $[\\text{Fe(CN)}_6]^{3-}$, strong-field $\\text{CN}^-$ forces pairing of $3d^5$ electrons into three $3d$ orbitals ($2, 2, 1$), vacating two $3d$ orbitals for $d^2sp^3$ inner-orbital octahedral hybridisation with only $n = 1$ unpaired electron ($\\mu = \\sqrt{3} = 1.73\\text{ BM}$) $\\implies$ Weakly paramagnetic.',
        ],
      },
      {
        id: 'c12-5-q6',
        questionNumber: 'NCERT EXERCISE 5.20',
        badgeTag: '★ CBSE Most Repeated · 2 Marks',
        question:
          'Explain why $[\\text{Co(NH}_3)_6]^{3+}$ is an inner orbital complex whereas $[\\text{Ni(NH}_3)_6]^{2+}$ is an outer orbital complex.',
        solutionSteps: [
          'In $[\\text{Co(NH}_3)_6]^{3+}$, $\\text{Co}^{3+}$ has a $3d^6$ configuration. Under strong-field $\\text{NH}_3$, all six $3d$ electrons pair up into three $3d$ orbitals, leaving TWO inner $3d$ orbitals vacant for $d^2sp^3$ inner-orbital octahedral hybridisation ($n = 0$, diamagnetic).',
          'In $[\\text{Ni(NH}_3)_6]^{2+}$, $\\text{Ni}^{2+}$ has a $3d^8$ configuration. Even if its two unpaired $3d$ electrons were paired, only ONE inner $3d$ orbital would become vacant—insufficient for octahedral $d^2sp^3$ hybridisation (which requires TWO $d$-orbitals).',
          'Consequently, $\\text{Ni}^{2+}$ leaves the $3d^8$ electrons unpaired and uses two outer $4d$ orbitals for $sp^3d^2$ outer-orbital octahedral hybridisation ($n = 2$, paramagnetic).',
        ],
      },
      {
        id: 'c12-5-q7',
        questionNumber: 'NCERT INTEXT 5.8 & EXERCISE 5.24',
        badgeTag: '★ CBSE Most Repeated · 3 Marks',
        question:
          'On the basis of Crystal Field Theory, write the electronic configuration of a $d^4$ ion if (i) $\\Delta_o < P$ and (ii) $\\Delta_o > P$. Also explain why an aqueous solution of $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$ is green while a solution of $[\\text{Ni(CN)}_4]^{2-}$ is colourless.',
        solutionSteps: [
          '(i) If $\\Delta_o < P$ (weak-field ligand): the fourth electron prefers entering the higher $e_g$ level rather than paying the larger pairing energy $P$ $\\implies$ Configuration is $t_{2g}^3 e_g^1$ (high-spin complex, $n = 4$).',
          '(ii) If $\\Delta_o > P$ (strong-field ligand): it is energetically cheaper to pair in the lower $t_{2g}$ level than jump the large $\\Delta_o$ gap $\\implies$ Configuration is $t_{2g}^4 e_g^0$ (low-spin complex, $n = 2$).',
          'Colour comparison: In $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$, weak-field $\\text{H}_2\\text{O}$ leaves $n = 2$ unpaired $3d$ electrons; absorbing red light for a $d\\text{–}d$ transition transmits the complementary GREEN colour. In $[\\text{Ni(CN)}_4]^{2-}$, strong-field $\\text{CN}^-$ pairs all $3d^8$ electrons ($n = 0$), leaving no unpaired electrons for visible-region $d\\text{–}d$ absorption $\\implies$ COLOURLESS.',
        ],
      },
      {
        id: 'c12-5-q8',
        questionNumber: 'NCERT EXERCISE 5.26',
        badgeTag: '★ CBSE Most Repeated · 3 Marks',
        question:
          'Discuss the nature of bonding in metal carbonyls (synergic effect) and explain why chelate complexes are more stable than similar complexes with unidentate ligands.',
        solutionSteps: [
          'Metal Carbonyl Bonding: The $\\text{M–C}$ bond has dual $\\sigma$ and $\\pi$ character. First, the lone pair on the carbonyl carbon is donated into a vacant metal orbital to form an $\\text{M}\\leftarrow\\text{C}$ $\\sigma$-bond. Second, a pair of electrons from a filled metal $d$-orbital is donated back into the vacant antibonding $\\pi^*$ orbital of $\\text{CO}$ to form an $\\text{M}\\to\\text{C}$ $\\pi$-bond.',
          'Synergic Effect: This metal-to-ligand $\\pi$ back-bonding relieves excess negative charge on the metal and reinforces $\\sigma$-donation—creating a synergic effect that strengthens and shortens the $\\text{M–C}$ bond.',
          'Chelate Effect: When a polydentate ligand (e.g. $\\text{en}$, $\\text{EDTA}^{4-}$) replaces unidentate ligands (e.g. $\\text{H}_2\\text{O}$), the total number of independent particles in solution increases ($\\Delta S > 0$), making $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ much more negative and dramatically increasing thermodynamic stability.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-5-bp1',
        code: 'ASSERTION–REASON · 1 MARK · AMBIDENTATE & LINKAGE ISOMERISM',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Linkage isomerism arises in coordination compounds containing ambidentate ligands such as $\\text{NO}_2^-$ or $\\text{SCN}^-$.\nReason (R): Ambidentate ligands possess two different donor atoms and can coordinate to the central metal atom through either of them.',
        question:
          'Choose the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'An ambidentate ligand like $\\text{NO}_2^-$ can coordinate through nitrogen ($\\text{M–NO}_2$, yellow) or through oxygen ($\\text{M–ONO}$, red).',
          'This dual mode of attachment directly produces linkage isomers such as $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$.',
          'Both Assertion (A) and Reason (R) are true, and R directly explains A.',
        ],
        finalAnswer: '(A) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-5-bp2',
        code: 'ASSERTION–REASON · 1 MARK · TETRAHEDRAL LOW-SPIN COMPLEXES',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Low-spin tetrahedral complexes are rarely observed in transition metal chemistry.\nReason (R): The tetrahedral crystal field splitting energy ($\\Delta_t = \\frac{4}{9}\\Delta_o$) is always smaller than the electron pairing energy ($P$).',
        question:
          'Choose the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Because a tetrahedron has only $4$ ligands (instead of $6$) and none approach directly along the $d$-orbital axes, crystal field splitting is reduced to $\\Delta_t = \\frac{4}{9}\\Delta_o$.',
          'Since $\\Delta_t$ is not sufficiently large to overcome pairing energy $P$ ($\\Delta_t < P$), electrons always enter the upper $t_2$ orbitals before pairing—making tetrahedral complexes high spin.',
          'Both A and R are true, and R is the exact explanation of A.',
        ],
        finalAnswer: '(A) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-5-bp3',
        code: 'WERNER DEDUCTION · 2 MARKS · AgCl PRECIPITATION & SECONDARY VALENCY',
        questionType: 'Board Numerical',
        marks: 2,
        scenario:
          'When $1\\text{ mol}$ of an octahedral cobalt(III) complex with empirical formula $\\text{CoCl}_3\\cdot 5\\text{NH}_3$ is treated with excess aqueous $\\text{AgNO}_3$, exactly $2\\text{ mol}$ of white $\\text{AgCl}$ precipitate is formed immediately.',
        question:
          '(a) Write the structural coordination formula and IUPAC name of the complex. [1 Mark] (b) State the primary valency, secondary valency, and total number of ions furnished per formula unit in water. [1 Mark]',
        stepByStepAnalysis: [
          '(a) [1 Mark] Precipitation of $2\\text{ mol AgCl}$ proves $2\\text{ Cl}^-$ ions are ionisable counter-ions outside the coordination sphere, while $1\\text{ Cl}^-$ and $5\\text{ NH}_3$ lie inside: Formula $= [\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$. IUPAC Name: Pentaamminechloridocobalt(III) chloride.',
          '(b) [1 Mark] Primary valency (oxidation state of $\\text{Co}$) $= +3$; Secondary valency (coordination number) $= 6$. In water, $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2 \\to [\\text{Co(NH}_3)_5\\text{Cl}]^{2+} + 2\\text{Cl}^-$, furnishing $3$ ions per formula unit.',
        ],
        finalAnswer: '(a) $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$, Pentaamminechloridocobalt(III) chloride; (b) Primary valency = 3, Secondary valency = 6, Total ions = 3.',
      },
      {
        id: 'c12-5-bp4',
        code: 'VBT MASTER COMPARISON · 3 MARKS · [CoF₆]³⁻ vs. [Fe(CN)₆]⁴⁻',
        questionType: 'Board Numerical',
        marks: 3,
        scenario:
          'Predict the complete Valence Bond Theory profile for the two octahedral complexes $[\\text{CoF}_6]^{3-}$ and $[\\text{Fe(CN)}_6]^{4-}$.',
        question:
          'For each complex, determine: (i) Oxidation state & $3d$ configuration of the metal ion, (ii) Type of hybridisation & geometry, (iii) Inner/outer orbital nature, and (iv) Spin-only magnetic moment ($\\mu = \\sqrt{n(n+2)}\\text{ BM}$). [1.5 + 1.5 Marks]',
        stepByStepAnalysis: [
          '$[\\text{CoF}_6]^{3-}$ [1.5 Marks]: $\\text{Co}$ is $+3$ ($[\\text{Ar}]3d^6$). Weak-field $\\text{F}^-$ does not pair $3d$ electrons $\\implies$ uses outer $4d$ orbitals for $sp^3d^2$ hybridisation (Octahedral, Outer-orbital / High-spin). Unpaired electrons $n = 4 \\implies \\mu = \\sqrt{4(4+2)} = \\sqrt{24} = 4.90\\text{ BM}$ (Paramagnetic).',
          '$[\\text{Fe(CN)}_6]^{4-}$ [1.5 Marks]: $\\text{Fe}$ is $+2$ ($[\\text{Ar}]3d^6$). Strong-field $\\text{CN}^-$ pairs all six $3d$ electrons into three $3d$ orbitals, vacating two inner $3d$ orbitals for $d^2sp^3$ hybridisation (Octahedral, Inner-orbital / Low-spin). Unpaired electrons $n = 0 \\implies \\mu = 0\\text{ BM}$ (Diamagnetic).',
        ],
        finalAnswer:
          '$[\\text{CoF}_6]^{3-}$: $sp^3d^2$, octahedral, outer-orbital, $n=4$, $\\mu = 4.90\\text{ BM}$; $[\\text{Fe(CN)}_6]^{4-}$: $d^2sp^3$, octahedral, inner-orbital, $n=0$, $\\mu = 0\\text{ BM}$ (diamagnetic).',
        equation: '\\mu([\\text{CoF}_6]^{3-}) = \\sqrt{24} = 4.90\\text{ BM}, \\qquad \\mu([\\text{Fe(CN)}_6]^{4-}) = 0\\text{ BM}',
      },
      {
        id: 'c12-5-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · CFT SPLITTING, SPECTROCHEMICAL SERIES & [Ti(H₂O)₆]³⁺ COLOUR',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'Crystal Field Theory treats metal–ligand bonding as purely electrostatic. In an octahedral field, the five degenerate $d$-orbitals split into lower $t_{2g}$ ($-0.4\\Delta_o$) and upper $e_g$ ($+0.6\\Delta_o$) sets. An aqueous solution of $[\\text{Ti(H}_2\\text{O)}_6]\\text{Cl}_3$ is violet, but becomes colourless when heated strongly to remove all water molecules. Replacing $\\text{H}_2\\text{O}$ in $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ with $\\text{CN}^-$ markedly increases $\\Delta_o$.',
        question:
          '(i) Write the CFT electronic configuration and CFSE (in terms of $\\Delta_o$) for $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$. [1 Mark] (ii) Why does $[\\text{Ti(H}_2\\text{O)}_6]\\text{Cl}_3$ turn colourless upon strong heating? [1 Mark] (iii) Arrange the ligands $\\text{H}_2\\text{O},\\ \\text{CN}^-,\\ \\text{Cl}^-,\\ \\text{NH}_3$ in increasing order of crystal field splitting energy $\\Delta_o$. [1 Mark] (iv) Calculate the CFSE (in $\\Delta_o$) for a low-spin $d^6$ octahedral complex ($t_{2g}^6 e_g^0$). [1 Mark]',
        stepByStepAnalysis: [
          '(i) [1 Mark] $\\text{Ti}^{3+}$ is $3d^1 \\implies t_{2g}^1 e_g^0$. $\\text{CFSE} = (-0.4 \\times 1 + 0.6 \\times 0)\\Delta_o = -0.4\\Delta_o$.',
          '(ii) [1 Mark] On strong heating, the coordinated $\\text{H}_2\\text{O}$ ligands are removed. In the absence of ligands, crystal field splitting disappears, no $d\\text{–}d$ transition occurs, and the salt becomes colourless.',
          '(iii) [1 Mark] Spectrochemical Series order: $\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$.',
          '(iv) [1 Mark] For low-spin $t_{2g}^6 e_g^0$: $\\text{CFSE} = (-0.4 \\times 6 + 0.6 \\times 0)\\Delta_o = -2.4\\Delta_o$ (plus pairing energy terms).',
        ],
        finalAnswer:
          '(i) $t_{2g}^1 e_g^0$, $-0.4\\Delta_o$; (ii) Loss of $\\text{H}_2\\text{O}$ removes crystal field splitting ($d\\text{–}d$ transition ceases); (iii) $\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$; (iv) $-2.4\\Delta_o$.',
      },
      {
        id: 'c12-5-bp6',
        code: 'ISOMERISM IDENTIFICATION · 3 MARKS · IONISATION, LINKAGE & HYDRATE PAIRS',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'Structural isomerism in coordination spheres can be rapidly diagnosed by ligand connectivity and simple precipitation tests.',
        question:
          'Identify the exact type of structural isomerism exhibited by each pair below and give ONE chemical test or visual observation to distinguish Pair (a): (a) $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ & $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ [1.5 Marks]; (b) $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ & $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ [0.75 Mark]; (c) $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ & $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ [0.75 Mark].',
        stepByStepAnalysis: [
          '(a) [1.5 Marks] Ionisation Isomerism. Chemical test: $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ gives a pale yellow precipitate of $\\text{AgBr}$ with $\\text{AgNO}_3$ (no reaction with $\\text{BaCl}_2$), whereas $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ gives a white precipitate of $\\text{BaSO}_4$ with $\\text{BaCl}_2$ (no reaction with $\\text{AgNO}_3$).',
          '(b) [0.75 Mark] Linkage Isomerism (ambidentate $\\text{NO}_2^-$ binds via N in the yellow isomer and via O in the red isomer).',
          '(c) [0.75 Mark] Solvate / Hydrate Isomerism (violet $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ precipitates $3\\text{ mol AgCl}$ vs. grey-green $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ which precipitates $2\\text{ mol AgCl}$).',
        ],
        finalAnswer:
          '(a) Ionisation isomerism (distinguished by $\\text{AgNO}_3$ vs. $\\text{BaCl}_2$); (b) Linkage isomerism; (c) Solvate / Hydrate isomerism.',
      },
    ],
  },
  {
    id: 'c12-ch6',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 6,
    title: 'Haloalkanes and Haloarenes',
    subtitle: 'Named halide syntheses, ambident nucleophiles, $\\text{S}_\\text{N}1$ vs. $\\text{S}_\\text{N}2$ stereochemistry, Saytzeff elimination, Grignard reagents, and haloarene resonance',
    accessionCode: 'ACC. XII.06 · ORGANOHALOGENS',
    linkedSpecimenId: 'cft-sn-explorer',
    diagramType: 'nucleophilic-substitution',
    headerMeta: [
      'CBSE Weightage: 6 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'SN1/SN2 Studio & Named Reactions',
    ],
    curatorialLead:
      'A polarised carbon–halogen bond turns simple hydrocarbons into versatile synthetic gateways for alcohols, alkenes, nitriles, Grignard reagents, and biaryls. Mastering $\\text{S}_\\text{N}1$ vs. $\\text{S}_\\text{N}2$ stereochemistry, ambident nucleophiles, and haloarene resonance unlocks guaranteed full marks in Class XII Organic Chemistry.',
    sections: [
      {
        heading: '01. Classification, C–X Bond & Named Preparation Reactions',
        prose: [
          'Organohalogen compounds are classified by the hybridisation of the carbon bonded to halogen: $sp^3$ $\\text{C–X}$ halides include alkyl, allylic ($\\text{C=C–CH}_2\\text{–X}$), and benzylic ($\\text{Ar–CH}_2\\text{–X}$) halides, whereas $sp^2$ $\\text{C–X}$ halides include vinylic ($\\text{C=C–X}$) and aryl ($\\text{Ar–X}$) halides.',
          'Because halogens are more electronegative than carbon, the $\\text{C}^{\\delta+}\\text{–X}^{\\delta-}$ bond is strongly polarised. Use the Hide Products toggle to test every CBSE-favourite halide preparation below.',
        ],
        miniCards: {
          heading: 'STRUCTURAL CLASSES OF HALOALKANES & HALOARENES',
          columns: 4,
          items: [
            {
              badge: 'sp³ C–X',
              title: 'Allylic Halides',
              body:
                'Halogen attached to an $sp^3$ carbon adjacent to a $\\text{C=C}$ double bond, e.g. $\\text{CH}_2\\text{=CH–CH}_2\\text{Cl}$. Highly reactive in $\\text{S}_\\text{N}1$ via resonance-stabilised allyl carbocation.',
            },
            {
              badge: 'sp³ C–X',
              title: 'Benzylic Halides',
              body:
                'Halogen attached to an $sp^3$ carbon directly next to a benzene ring, e.g. $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$. Forms resonance-stabilised benzyl carbocation very rapidly.',
            },
            {
              badge: 'sp² C–X',
              title: 'Vinylic Halides',
              body:
                'Halogen bonded directly to an $sp^2$ carbon of a $\\text{C=C}$ double bond, e.g. $\\text{CH}_2\\text{=CH–Cl}$. Unreactive toward $\\text{S}_\\text{N}1/\\text{S}_\\text{N}2$ due to partial double-bond character.',
            },
            {
              badge: 'sp² C–X',
              title: 'Aryl Halides (Haloarenes)',
              body:
                'Halogen bonded directly to an $sp^2$ carbon of an aromatic ring, e.g. chlorobenzene ($\\text{C}_6\\text{H}_5\\text{Cl}$). Undergoes electrophilic substitution at o,p-sites.',
            },
          ],
        },
        equations: [
          {
            label: 'Best Preparation of Alkyl Chlorides (Darzen / Thionyl Chloride Method)',
            latex: '\\text{R–OH} + \\text{SOCl}_2 \\longrightarrow \\text{R–Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow',
          },
          {
            label: 'Finkelstein Reaction (Halogen Exchange for Alkyl Iodides)',
            latex: '\\text{R–Cl/Br} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}} \\text{R–I} + \\text{NaCl/Br}\\downarrow',
          },
          {
            label: 'Swarts Reaction (Synthesis of Alkyl Fluorides using AgF / Hg₂F₂ / SbF₃)',
            latex: '\\text{CH}_3\\text{Br} + \\text{AgF} \\longrightarrow \\text{CH}_3\\text{F} + \\text{AgBr}\\downarrow',
          },
          {
            label: 'Sandmeyer Reaction (Aryl Chlorides & Bromides from Diazonium Salts)',
            latex: '\\text{Ar–N}_2^+\\text{Cl}^- \\xrightarrow{\\text{Cu}_2\\text{Cl}_2\\text{ or }\\text{Cu}_2\\text{Br}_2} \\text{Ar–Cl/Br} + \\text{N}_2\\uparrow',
          },
          {
            label: 'Aryl Iodide Preparation (Simple Warming with Aqueous KI — No Cu Catalyst)',
            latex: '\\text{Ar–N}_2^+\\text{Cl}^- + \\text{KI} \\xrightarrow{\\text{Warm}} \\text{Ar–I} + \\text{KCl} + \\text{N}_2\\uparrow',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why is thionyl chloride (SOCl₂) preferred over PCl₃ or PCl₅ for preparing alkyl chlorides from alcohols?',
            points: [
              'In the reaction $\\text{R–OH} + \\text{SOCl}_2 \\to \\text{R–Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$, both by-products ($\\text{SO}_2$ and $\\text{HCl}$) are escapable gases.',
              'They leave the reaction mixture automatically, yielding pure alkyl chloride without needing tedious separation.',
            ],
          },
          {
            marksLabel: 'BOARD GIVE REASON · NCERT INTEXT 6.2 · 2 MARKS',
            question: 'Why is sulphuric acid (H₂SO₄) NOT used during the reaction of alcohols with KI?',
            points: [
              '$\\text{H}_2\\text{SO}_4$ is a strong oxidising agent: it converts $\\text{KI}$ into $\\text{HI}$ and immediately oxidises $\\text{HI}$ to violet iodine ($\\text{I}_2$): $2\\text{KI} + \\text{H}_2\\text{SO}_4 \\to 2\\text{KHSO}_4 + 2\\text{HI}$, followed by $2\\text{HI} + \\text{H}_2\\text{SO}_4 \\to \\text{I}_2 + \\text{SO}_2 + 2\\text{H}_2\\text{O}$.',
              'Because $\\text{HI}$ is destroyed before reacting with the alcohol, no alkyl iodide is formed; a non-oxidising acid like $95\\%$ $\\text{H}_3\\text{PO}_4$ is used instead.',
            ],
          },
        ],
      },
      {
        heading: '02. Physical Properties & Ambident Nucleophiles',
        prose: [
          'For a given alkyl group, boiling points increase with halogen atomic mass and van der Waals attraction: $\\text{R–I} > \\text{R–Br} > \\text{R–Cl} > \\text{R–F}$. Among isomeric haloalkanes, chain branching makes the molecule more spherical, reducing surface area and lowering the boiling point (e.g. 1-bromobutane $>$ 2-bromobutane $>$ 2-bromo-2-methylpropane).',
          'Ambident nucleophiles possess two nucleophilic donor sites—choosing between ionic potassium salts ($\\text{KCN},\\ \\text{KNO}_2$) and covalent silver salts ($\\text{AgCN},\\ \\text{AgNO}_2$) completely switches the product connectivity!',
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why does para-dichlorobenzene have a significantly higher melting point than its ortho- and meta-isomers?',
            points: [
              'The para-isomer is much more symmetrical than ortho- and meta-dichlorobenzene.',
              'Greater symmetry allows para-dichlorobenzene molecules to pack much more closely and tightly into the crystal lattice, requiring more thermal energy to melt (hence higher melting point and lower solubility).',
            ],
          },
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why are haloalkanes polar molecules yet virtually immiscible with water?',
            points: [
              'To dissolve a haloalkane in water, energy is required to overcome existing strong intermolecular hydrogen bonds between water molecules and dipole–dipole attractions between haloalkane molecules.',
              'The energy released when new haloalkane–water attractions form is LESS than the energy needed to break the original water–water hydrogen bonds (haloalkanes cannot form H-bonds with water), making them immiscible.',
            ],
          },
        ],
        tables: [
          {
            title: 'Ambident Nucleophiles Contrast Table (Guaranteed CBSE Board Question)',
            columns: ['Reagent', 'Bonding Character', 'Attacking Donor Atom', 'Chief Product Formed & Explanation'],
            rows: [
              [
                '$\\text{KCN}$ (Alcoholic)',
                'Predominantly Ionic ($\\text{K}^+\\ ^-\\text{C}\\equiv\\text{N}$)',
                'Carbon atom (C)',
                'Alkyl cyanide / Nitrile ($\\text{R–CN}$): Both C and N are free to donate, but attack through C forms a stronger $\\text{C–C}$ bond than a $\\text{C–N}$ bond.',
              ],
              [
                '$\\text{AgCN}$ (Alcoholic)',
                'Predominantly Covalent ($\\text{Ag–C}\\equiv\\text{N}$)',
                'Nitrogen atom (N)',
                'Alkyl isocyanide ($\\text{R–NC}$): Carbon is covalently tied to $\\text{Ag}$, so only the nitrogen lone pair is free to attack the alkyl carbon.',
              ],
              [
                '$\\text{KNO}_2$',
                'Ionic ($\\text{K}^+\\ ^-\\text{O–N=O}$)',
                'Oxygen atom (O)',
                'Alkyl nitrite ($\\text{R–O–N=O}$): Negative charge resides predominantly on oxygen in ionic nitrite, favouring $\\text{C–O}$ bond formation.',
              ],
              [
                '$\\text{AgNO}_2$',
                'Covalent ($\\text{Ag–O–N=O}$)',
                'Nitrogen atom (N)',
                'Nitroalkane ($\\text{R–NO}_2$): Oxygen is bonded to $\\text{Ag}$, forcing nucleophilic attack through the lone pair on nitrogen.',
              ],
            ],
          },
        ],
        equations: [
          {
            label: 'Ambident Cyanide Switch · Ionic KCN vs. Covalent AgCN',
            latex: '\\text{R–X} + \\text{KCN} \\longrightarrow \\text{R–CN} + \\text{KX}; \\qquad \\text{R–X} + \\text{AgCN} \\longrightarrow \\text{R–NC} + \\text{AgX}',
          },
          {
            label: 'Ambident Nitrite Switch · Ionic KNO₂ vs. Covalent AgNO₂',
            latex: '\\text{R–X} + \\text{KNO}_2 \\longrightarrow \\text{R–O–N=O} + \\text{KX}; \\qquad \\text{R–X} + \\text{AgNO}_2 \\longrightarrow \\text{R–NO}_2 + \\text{AgX}',
          },
        ],
      },
      {
        heading: '03. Nucleophilic Substitution (Sₙ1 vs. Sₙ2) & Stereochemistry',
        prose: [
          'Aliphatic nucleophilic substitution proceeds via two limiting pathways: concerted bimolecular $\\text{S}_\\text{N}2$ (controlled by steric crowding) and two-step unimolecular $\\text{S}_\\text{N}1$ (controlled by carbocation stability).',
          'Study the 6-row Master Comparison Table and Stereochemistry Glossary below, then use the interactive $\\text{S}_\\text{N}1$ vs. $\\text{S}_\\text{N}2$ Mechanism Animator right underneath to watch Walden inversion and planar carbocation racemisation in real time.',
        ],
        tables: [
          {
            title: 'Master 6-Row Comparison: Sₙ1 vs. Sₙ2 Nucleophilic Substitution',
            columns: ['Parameter', 'Sₙ1 (Unimolecular)', 'Sₙ2 (Bimolecular)'],
            rows: [
              ['1. Number of Steps', 'Two steps (Step 1 slow ionisation = RDS; Step 2 fast nucleophilic capture).', 'Single concerted step (bond breaking & bond making happen simultaneously).'],
              ['2. Rate Law & Order', '$\\text{Rate} = k[\\text{R–X}]$ · First order (independent of nucleophile concentration).', '$\\text{Rate} = k[\\text{R–X}][\\text{Nu}^-]$ · Second order (depends on both substrate & nucleophile).'],
              ['3. Intermediate / TS', 'Proceeds via a planar $sp^2$ carbocation intermediate ($\\text{R}^+$).', 'NO intermediate; proceeds via a single pentacoordinate transition state ($[\\text{HO}\\cdots\\text{C}\\cdots\\text{X}]^\\ddagger$).'],
              ['4. Reactivity Order', '$\\text{Benzyl/Allyl} > 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$ (carbocation stability).', '$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$ (least steric hindrance wins).'],
              ['5. Favoured Solvent', 'Polar protic solvents (water, alcohols, acetic acid) solvate ions.', 'Polar aprotic solvents (acetone, DMSO, DMF) keep nucleophile unsolvated.'],
              ['6. Stereochemistry', 'Racemisation ($50:50$ $d,l$-mixture via front & back attack on planar $\\text{R}^+$).', '$100\\%$ Walden Inversion of configuration (umbrella-flip backside attack).'],
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'STEREOCHEMISTRY GLOSSARY · BOARD DEFINITIONS',
            title: 'Chiral Carbon, Enantiomers, Inversion, Retention & Racemic Mixture',
            body:
              '(1) Chiral (Asymmetric) Carbon: A tetrahedral carbon bonded to four different atoms or groups; renders the molecule non-superimposable on its mirror image. (2) Optical Activity: Ability of a chiral compound to rotate plane-polarised light clockwise ($d$ or $+$, dextrorotatory) or anticlockwise ($l$ or $-$, laevorotatory). (3) Enantiomers: Stereoisomers that are non-superimposable mirror images with identical melting/boiling points but equal and opposite optical rotation. (4) Inversion vs. Retention: Inversion flips the 3D arrangement around the chiral centre (as in $\\text{S}_\\text{N}2$), whereas Retention preserves the spatial arrangement. (5) Racemic Mixture ($\\pm$ or $d,l$): An equimolar ($50:50$) mixture of two enantiomers that shows ZERO net optical rotation due to external compensation.',
          },
        ],
      },
      {
        heading: '04. β-Elimination (Saytzeff’s Rule), Grignard Reagents & Wurtz/Fittig Reactions',
        prose: [
          'When a haloalkane containing at least one $\\beta$-hydrogen is heated with alcoholic potassium hydroxide, a hydrogen atom from the $\\beta$-carbon and the halogen from the $\\alpha$-carbon are eliminated together (dehydrohalogenation) to form an alkene governed by Saytzeff’s (Zaitsev’s) Rule.',
          'Haloalkanes also react with active metals ($\\text{Mg}$ or $\\text{Na}$) in strictly dry ether to build carbon–carbon bonds via Grignard reagents and the Wurtz, Wurtz–Fittig, and Fittig coupling reactions.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT RULE · DEHYDROHALOGENATION',
            title: 'Saytzeff’s (Zaitsev’s) Rule for β-Elimination',
            body:
              'In dehydrohalogenation reactions, if more than one alkene can be formed, the preferred (major) product is the alkene that contains the GREATER number of alkyl groups attached to the doubly bonded carbon atoms (i.e. the more substituted, more hyperconjugated alkene). For example, heating 2-bromopentane with alcoholic $\\text{KOH}$ yields Pent-2-ene ($81\\%$, major) and Pent-1-ene ($19\\%$, minor).',
            equation: '\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH(Br)CH}_3 \\xrightarrow{\\text{Alc. KOH, }\\Delta} \\underbrace{\\text{CH}_3\\text{CH}_2\\text{CH=CHCH}_3}_{\\text{Pent-2-ene (81\\% Major)}} + \\underbrace{\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH=CH}_2}_{\\text{Pent-1-ene (19\\% Minor)}}',
          },
        ],
        examTraps: [
          {
            title: 'Aqueous KOH (Substitution) vs. Alcoholic KOH (Elimination) — #1 Organic Reagent Trap',
            warning:
              'NEVER mix up the solvent with $\\text{KOH}$! Aqueous $\\text{KOH}$ supplies hydrated $\\text{OH}^-$ which acts primarily as a NUCLEOPHILE to give an ALCOHOL (substitution: $\\text{R–X} \\to \\text{R–OH}$). Alcoholic $\\text{KOH}$ generates alkoxide ions ($\\text{RO}^-$) which act as a MUCH STRONGER BASE to abstract a $\\beta$-proton and give an ALKENE (elimination)!',
          },
        ],
        equations: [
          {
            label: 'Grignard Reagent Synthesis (Strictly Anhydrous Dry Ether)',
            latex: '\\text{R–X} + \\text{Mg} \\xrightarrow{\\text{Dry ether}} \\text{R–MgX} \\quad (\\text{Alkylmagnesium halide})',
          },
          {
            label: 'Wurtz Reaction (Alkyl Halide + Na → Symmetrical Alkane with Double Carbons)',
            latex: '2\\text{R–X} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{R–R} + 2\\text{NaX}',
          },
          {
            label: 'Wurtz–Fittig Reaction (Aryl Halide + Alkyl Halide + Na → Alkylarene)',
            latex: '\\text{C}_6\\text{H}_5\\text{Cl} + \\text{CH}_3\\text{Cl} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_6\\text{H}_5\\text{CH}_3\\text{ (Toluene)} + 2\\text{NaCl}',
          },
          {
            label: 'Fittig Reaction (Two Aryl Halides + Na → Diphenyl / Biphenyl)',
            latex: '2\\text{C}_6\\text{H}_5\\text{Cl} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_6\\text{H}_5\\text{–C}_6\\text{H}_5\\text{ (Diphenyl)} + 2\\text{NaCl}',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why must Grignard reagents (R–MgX) be prepared under strictly anhydrous conditions?',
            points: [
              'The $\\text{C}^{\\delta-}\\text{–Mg}^{\\delta+}$ bond in a Grignard reagent is highly polar, making the organic group $\\text{R}^{\\delta-}$ an extremely strong base and nucleophile.',
              'It reacts immediately with even trace moisture (or any proton donor such as alcohols or amines) to decompose into a hydrocarbon: $\\text{RMgX} + \\text{H}_2\\text{O} \\to \\text{R–H} + \\text{Mg(OH)X}$.',
            ],
          },
        ],
      },
      {
        heading: '05. Haloarenes & Polyhalogen Compounds',
        prose: [
          'Aryl halides such as chlorobenzene are drastically less reactive than alkyl halides toward nucleophilic substitution—requiring drastic Dow’s process conditions ($623\\text{ K},\\ 300\\text{ atm}$) unless strong electron-withdrawing $-\\text{NO}_2$ groups occupy ortho or para positions.',
          'Toward electrophilic aromatic substitution, however, chlorine acts as an ortho,para-directing group (via $+M$ lone-pair resonance shown in Curatorial Plate II) while mildly deactivating the ring (via its stronger $-I$ inductive pull).',
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD 3-MARK MASTER QUESTION',
            question: 'Give FOUR reasons why haloarenes (like chlorobenzene) are extremely less reactive toward nucleophilic substitution reactions than haloalkanes.',
            points: [
              '1. Resonance Effect: Lone-pair delocalisation from $\\text{Cl}$ into the benzene ring imparts partial double-bond character to the $\\text{C–Cl}$ bond, making it harder to cleave.',
              '2. Hybridisation of Carbon ($sp^2$ vs. $sp^3$): The $sp^2$-hybridised ring carbon ($33.3\\%$ $s$-character) is more electronegative and holds the $\\text{C–Cl}$ bond pair tighter and shorter ($169\\text{ pm}$ vs. $177\\text{ pm}$ in haloalkanes).',
              '3. Instability of Phenyl Cation: Self-ionisation of chlorobenzene would form a highly unstable, non-resonance-stabilised phenyl cation ($\\text{C}_6\\text{H}_5^+$), ruling out an $\\text{S}_\\text{N}1$ pathway.',
              '4. Electronic Repulsion: The electron-rich $\\pi$-cloud of the benzene ring electrostatically repels incoming electron-rich nucleophiles.',
            ],
          },
        ],
        tables: [
          {
            title: 'Effect of Electron-Withdrawing –NO₂ Groups on Nucleophilic Substitution of Chlorobenzene',
            columns: ['Substrate', 'Hydrolysis Conditions (NaOH then H⁺)', 'Phenolic Product', 'Board Takeaway'],
            rows: [
              ['Chlorobenzene', '$623\\text{ K},\\ 300\\text{ atm}$ (Dow’s process)', 'Phenol', 'Drastic conditions required (no activation).'],
              ['4-Nitrochlorobenzene (para)', '$443\\text{ K},\\ \\text{aq. NaOH}$', '4-Nitrophenol', 'One para $-\\text{NO}_2$ stabilises the carbanion intermediate.'],
              ['2,4-Dinitrochlorobenzene', '$368\\text{ K},\\ \\text{aq. NaOH}$', '2,4-Dinitrophenol', 'Two o,p $-\\text{NO}_2$ groups lower temperature sharply.'],
              ['2,4,6-Trinitrochlorobenzene', 'Warm $\\text{H}_2\\text{O}$ only (no NaOH needed!)', 'Picric acid (2,4,6-trinitrophenol)', 'Three o,p $-\\text{NO}_2$ groups make Cl displaceable by warm water; meta $-\\text{NO}_2$ has NO effect!'],
            ],
          },
        ],
        equations: [
          {
            label: 'Electrophilic Halogenation of Chlorobenzene (p-Dichlorobenzene Major)',
            latex: '\\text{C}_6\\text{H}_5\\text{Cl} + \\text{Cl}_2 \\xrightarrow{\\text{Anhyd. FeCl}_3} p\\text{-}\\text{C}_6\\text{H}_4\\text{Cl}_2\\text{ (Major)} + o\\text{-}\\text{C}_6\\text{H}_4\\text{Cl}_2',
          },
          {
            label: 'Electrophilic Nitration of Chlorobenzene (1-Chloro-4-nitrobenzene Major)',
            latex: '\\text{C}_6\\text{H}_5\\text{Cl} + \\text{Conc. HNO}_3 \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} p\\text{-}\\text{ClC}_6\\text{H}_4\\text{NO}_2\\text{ (Major)} + o\\text{-}\\text{ClC}_6\\text{H}_4\\text{NO}_2',
          },
          {
            label: 'Friedel–Crafts Acylation of Chlorobenzene (4-Chloroacetophenone Major)',
            latex: '\\text{C}_6\\text{H}_5\\text{Cl} + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} p\\text{-}\\text{ClC}_6\\text{H}_4\\text{COCH}_3\\text{ (Major)} + o\\text{-}\\text{ClC}_6\\text{H}_4\\text{COCH}_3',
          },
          {
            label: 'Chloroform Oxidation to Poisonous Phosgene (Carbonyl Chloride) in Air & Light',
            latex: '2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{Sunlight}} 2\\text{COCl}_2\\text{ (Phosgene)} + 2\\text{HCl}',
          },
        ],
        miniCards: {
          heading: 'POLYHALOGEN COMPOUNDS — ENVIRONMENTAL & LAB ESSENTIALS',
          columns: 3,
          items: [
            {
              badge: 'DARK BOTTLE STORAGE',
              title: 'Chloroform (CHCl₃) & Phosgene',
              body:
                'Stored in closed dark-coloured amber bottles completely filled to the brim so NO air stays inside—preventing photo-oxidation into extremely poisonous phosgene gas ($\\text{COCl}_2$).',
            },
            {
              badge: 'OZONE DEPLETION',
              title: 'Freon-12 (CCl₂F₂)',
              body:
                'Dichlorodifluoromethane, prepared from $\\text{CCl}_4$ via Swarts reaction. Non-toxic refrigerant/aerosol propellant that diffuses to the stratosphere and initiates radical $\\text{O}_3$ depletion.',
            },
            {
              badge: 'PERSISTENT INSECTICIDE',
              title: 'DDT (p,p’-Dichlorodiphenyltrichloroethane)',
              body:
                'First chlorinated organic insecticide effective against malaria mosquitoes and typhus lice. Banned in many countries because it is non-biodegradable and bioaccumulates in fatty tissues.',
            },
          ],
        },
      },
    ],
    confusedTermPairs: [
      {
        termA: 'Aqueous $\\text{KOH}$',
        termB: 'Alcoholic $\\text{KOH}$',
        distinction:
          'Aqueous $\\text{KOH}$ gives nucleophilic SUBSTITUTION ($\\text{R–X} \\to \\text{R–OH}$, alcohol). Alcoholic $\\text{KOH}$ generates strong base $\\text{RO}^-$ and gives $\\beta$-ELIMINATION ($\\text{R–X} \\to \\text{Alkene}$, Saytzeff major product).',
      },
      {
        termA: '$\\text{KCN}$ / $\\text{KNO}_2$ (Ionic)',
        termB: '$\\text{AgCN}$ / $\\text{AgNO}_2$ (Covalent)',
        distinction:
          '$\\text{KCN} \\to \\text{R–CN}$ (cyanide) & $\\text{KNO}_2 \\to \\text{R–ONO}$ (alkyl nitrite). Covalent $\\text{AgCN} \\to \\text{R–NC}$ (isocyanide) & $\\text{AgNO}_2 \\to \\text{R–NO}_2$ (nitroalkane).',
      },
      {
        termA: 'Finkelstein Reaction',
        termB: 'Swarts Reaction',
        distinction:
          'Finkelstein makes ALKYL IODIDES ($\\text{R–Cl/Br} + \\text{NaI}$ in dry acetone; $\\text{NaCl/NaBr}$ precipitates). Swarts makes ALKYL FLUORIDES ($\\text{R–Br/Cl} + \\text{AgF},\\ \\text{Hg}_2\\text{F}_2,\\ \\text{SbF}_3$).',
      },
      {
        termA: 'Wurtz vs. Wurtz–Fittig',
        termB: 'Fittig Reaction',
        distinction:
          'Wurtz couples $2\\text{ R–X} \\to \\text{R–R}$ (alkane); Wurtz–Fittig couples $\\text{Ar–X} + \\text{R–X} \\to \\text{Ar–R}$ (alkylarene); Fittig couples $2\\text{ Ar–X} \\to \\text{Ar–Ar}$ (diphenyl)—all with $\\text{Na}$ in dry ether.',
      },
    ],
    examinerChecklist: [
      'Before writing an organic product with $\\text{KOH}$, check the word right before it: “aq. KOH” $\\to$ alcohol (substitution); “alc. KOH” $\\to$ Saytzeff alkene (elimination).',
      'For $\\text{S}_\\text{N}2$ pair questions, pick the LESS sterically hindered halide ($\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$, and $\\text{R–I} > \\text{R–Br} > \\text{R–Cl}$); for $\\text{S}_\\text{N}1$, pick the one forming the MORE stable carbocation ($\\text{Benzyl/Allyl} > 3^\\circ > 2^\\circ > 1^\\circ$).',
      'Always write “Dry ether” on the arrow for Grignard, Wurtz, Wurtz–Fittig, and Fittig reactions, and “Dry acetone” on the arrow for the Finkelstein reaction.',
      'In Haloarene nucleophilic substitution questions, remember that $-\\text{NO}_2$ accelerates hydrolysis ONLY at ortho and para positions—NEVER at the meta position.',
      'For Chloroform storage questions, mention BOTH “dark-coloured bottle” (blocks light) AND “filled to the brim” (excludes air/$\\text{O}_2$), plus the balanced Phosgene ($\\text{COCl}_2$) equation.',
      'In Chlorobenzene electrophilic substitution, mark the PARA isomer as MAJOR because of lower steric repulsion.',
    ],
    examKeywords: [
      'thionyl chloride',
      'Finkelstein',
      'Swarts',
      'Sandmeyer',
      'symmetry',
      'crystal lattice',
      'hydrogen bonds',
      'ambident nucleophiles',
      'carbocation',
      'pentacoordinate transition state',
      'Walden inversion',
      'racemic mixture',
      'Saytzeff',
      'dehydrohalogenation',
      'anhydrous',
      'Wurtz–Fittig',
      'partial double-bond character',
      'phenyl cation',
      'ortho and para',
      'Phosgene',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · CLASS XII CH. 6',
      tabLabel: 'Board Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Halide Synthesis: R–OH + SOCl₂ (best, gaseous SO₂ & HCl); Finkelstein (NaI/dry acetone → R–I); Swarts (AgF → R–F); Sandmeyer (Cu₂X₂ → Ar–X).',
        'Ambident Switch: KCN → R–CN vs. AgCN → R–NC; KNO₂ → R–ONO vs. AgNO₂ → R–NO₂.',
        'SN1 (2 steps, planar R⁺, racemisation, 3° > 2° > 1°) vs. SN2 (1 step, backside TS‡, 100% Walden inversion, CH₃X > 1° > 2° > 3°).',
        'Haloarenes resist nucleophilic substitution (resonance partial C=Cl, sp² C, unstable phenyl cation); o,p −NO₂ activates substitution, meta has no effect.',
      ],
      definitions: [
        {
          term: 'Ambident Nucleophile',
          text: 'A nucleophile possessing two donor atoms capable of attacking an electrophilic carbon through either centre (e.g. $\\text{CN}^-$ and $\\text{NO}_2^-$).',
        },
        {
          term: 'Racemic Mixture',
          text: 'An equimolar ($50:50$) mixture of $d$- and $l$-enantiomers that is optically inactive due to external compensation of optical rotation.',
        },
        {
          term: 'Saytzeff’s Rule',
          text: 'In $\\beta$-elimination of haloalkanes with alcoholic $\\text{KOH}$, the major alkene product is the more highly substituted alkene.',
        },
        {
          term: 'Walden Inversion',
          text: 'Complete ($100\\%$) inversion of stereochemical configuration at a chiral carbon during single-step backside $\\text{S}_\\text{N}2$ nucleophilic attack.',
        },
      ],
      formulas: [
        {
          label: 'Finkelstein & Swarts Halogen Exchange',
          latex: '\\text{R–Cl/Br} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}} \\text{R–I} + \\text{NaX}\\downarrow; \\qquad \\text{CH}_3\\text{Br} + \\text{AgF} \\longrightarrow \\text{CH}_3\\text{F} + \\text{AgBr}',
        },
        {
          label: 'SN1 vs. SN2 Rate Laws',
          latex: '\\text{Rate}_{\\text{S}_\\text{N}1} = k[\\text{R–X}], \\qquad \\text{Rate}_{\\text{S}_\\text{N}2} = k[\\text{R–X}][\\text{Nu}^-]',
        },
        {
          label: 'Grignard Hydrolysis (Why Strictly Anhydrous)',
          latex: '\\text{R–MgX} + \\text{H}_2\\text{O} \\longrightarrow \\text{R–H} + \\text{Mg(OH)X}',
        },
        {
          label: 'Chloroform Photo-Oxidation to Phosgene',
          latex: '2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{Sunlight}} 2\\text{COCl}_2\\text{ (Poisonous)} + 2\\text{HCl}',
        },
      ],
      comparisonTable: {
        title: 'Quick-Scan SN1 vs. SN2 Board Matrix',
        columns: ['Feature', 'SN1 Pathway', 'SN2 Pathway'],
        rows: [
          ['Molecularity / Order', 'Unimolecular (1st order)', 'Bimolecular (2nd order)'],
          ['Steps & Intermediate', '2 steps · Planar $sp^2$ carbocation', '1 concerted step · No intermediate'],
          ['Reactivity Order', 'Benzyl/Allyl $> 3^\\circ > 2^\\circ > 1^\\circ$', '$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$'],
          ['Stereochemistry', 'Racemisation ($50:50$ $d,l$)', '$100\\%$ Walden Inversion'],
        ],
      },
      examPointers: [
        {
          title: 'Anti-Markovnikov Conversion Shortcut',
          detail:
            'To move a functional group from C-2 to C-1 (e.g. Propene $\\to$ Propan-1-ol), ALWAYS add $\\text{HBr/peroxide}$ first to get 1-bromopropane, then hydrolyse with aq. $\\text{KOH}$.',
        },
        {
          title: 'p-Dichlorobenzene Melting Point Keyword',
          detail:
            'Write “greater symmetry leads to closer packing in the crystal lattice” for full 2 marks.',
        },
        {
          title: 'Chlorobenzene Dipole Moment Keyword',
          detail:
            'Mention $sp^2$ carbon ($33.3\\%$ $s$-character, more electronegative, lower electron-donating tendency toward Cl) AND shorter $\\text{C–Cl}$ bond ($169\\text{ pm}$) due to resonance.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-6-q1',
        questionNumber: 'NCERT INTEXT 6.1 & EXERCISE 6.1',
        badgeTag: '★ CBSE Most Repeated · IUPAC Naming',
        question:
          'Write the IUPAC names of the following halogen compounds: (i) $\\text{CH}_3\\text{CH(Cl)CH(Br)CH}_3$, (ii) $\\text{ClCH}_2\\text{C}\\equiv\\text{CCH}_2\\text{Br}$, (iii) $(\\text{CCl}_3)_3\\text{CCl}$, (iv) $\\text{CH}_3\\text{CH=C(Cl)CH}_2\\text{CH(CH}_3)_2$.',
        solutionSteps: [
          '(i) $\\text{CH}_3\\text{CH(Cl)CH(Br)CH}_3$: 4-carbon chain; bromo and chloro get locants 2,3 from either end—alphabetical rule gives bromo the lower locant (2) $\\implies$ 2-Bromo-3-chlorobutane.',
          '(ii) $\\text{ClCH}_2\\text{C}\\equiv\\text{CCH}_2\\text{Br}$: 4-carbon chain with triple bond at C-2 from either end; alphabetical tie-breaker gives bromo C-1 and chloro C-4 $\\implies$ 1-Bromo-4-chlorobut-2-yne.',
          '(iii) $(\\text{CCl}_3)_3\\text{CCl}$: Longest chain has 3 carbons ($\\text{Cl}_3\\text{C–C(Cl)(CCl}_3\\text{)–CCl}_3$); seven chloro substituents on C-1,2,3 plus a trichloromethyl group at C-2 $\\implies$ 2-(Trichloromethyl)-1,1,1,2,3,3,3-heptachloropropane.',
          '(iv) $\\text{CH}_3\\text{CH=C(Cl)CH}_2\\text{CH(CH}_3)_2$: Longest 6-carbon chain numbered to give double bond lowest locant (C-2), chloro at C-3, methyl at C-5 $\\implies$ 3-Chloro-5-methylhex-2-ene.',
        ],
      },
      {
        id: 'c12-6-q2',
        questionNumber: 'NCERT INTEXT 6.2',
        badgeTag: '★ CBSE Most Repeated · 2 Marks',
        question:
          'Why is sulphuric acid not used during the reaction of alcohols with $\\text{KI}$?',
        solutionSteps: [
          'Sulphuric acid ($\\text{H}_2\\text{SO}_4$) is an oxidising agent. When mixed with $\\text{KI}$, it first produces $\\text{HI}$ ($2\\text{KI} + \\text{H}_2\\text{SO}_4 \\to 2\\text{KHSO}_4 + 2\\text{HI}$), and then oxidises that $\\text{HI}$ into iodine ($\\text{I}_2$): $2\\text{HI} + \\text{H}_2\\text{SO}_4 \\to \\text{I}_2 + \\text{SO}_2 + 2\\text{H}_2\\text{O}$.',
          'Since $\\text{HI}$ is oxidised before it can react with the alcohol, the desired alkyl iodide ($\\text{R–I}$) is not formed. Instead, a non-oxidising acid such as $95\\%$ phosphoric acid ($\\text{H}_3\\text{PO}_4$) is used with $\\text{KI}$.',
        ],
      },
      {
        id: 'c12-6-q3',
        questionNumber: 'NCERT EXERCISE 6.7 & 6.14',
        badgeTag: '★ CBSE Most Repeated · Ambident Nucleophiles',
        question:
          'Explain why haloalkanes react with $\\text{KCN}$ to form alkyl cyanides as the main product while $\\text{AgCN}$ forms isocyanides as the chief product.',
        solutionSteps: [
          'Cyanide ion ($^-\\text{C}\\equiv\\text{N}$) is an ambident nucleophile capable of attacking through either carbon or nitrogen.',
          '$\\text{KCN}$ is predominantly ionic and provides free $\\text{CN}^-$ ions in solution. Although both C and N can donate electron pairs, nucleophilic attack occurs primarily through carbon because the resulting $\\text{C–C}$ bond is more stable than a $\\text{C–N}$ bond $\\implies$ Alkyl cyanide ($\\text{R–CN}$).',
          '$\\text{AgCN}$ is predominantly covalent in nature ($\\text{Ag–C}\\equiv\\text{N}$), so carbon is unavailable; only the nitrogen atom has a free lone pair to donate to the alkyl carbon $\\implies$ Alkyl isocyanide ($\\text{R–NC}$).',
        ],
      },
      {
        id: 'c12-6-q4',
        questionNumber: 'NCERT EXAMPLE 6.6 & 6.7',
        badgeTag: '★ CBSE Most Repeated · Guaranteed 2-Mark',
        question:
          'Identify which compound in each pair reacts faster: (a) $\\text{S}_\\text{N}2$ reaction: (i) 1-bromobutane vs. 2-bromobutane; (ii) 1-bromopentane vs. 1-bromo-2-methylbutane. (b) $\\text{S}_\\text{N}1$ reaction: (i) 2-chloro-2-methylpropane vs. 2-chlorobutane; (ii) $\\text{C}_6\\text{H}_5\\text{CH(C}_6\\text{H}_5)\\text{Br}$ vs. $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$.',
        solutionSteps: [
          '(a)(i) $\\text{S}_\\text{N}2$: 1-Bromobutane ($1^\\circ$) reacts faster than 2-bromobutane ($2^\\circ$) because primary halides experience less steric hindrance to backside nucleophilic attack.',
          '(a)(ii) $\\text{S}_\\text{N}2$: 1-Bromopentane reacts faster than 1-bromo-2-methylbutane because although both are $1^\\circ$, the methyl branch at the adjacent $\\beta$-carbon (C-2) increases steric crowding in 1-bromo-2-methylbutane.',
          '(b)(i) $\\text{S}_\\text{N}1$: 2-Chloro-2-methylpropane ($3^\\circ$) reacts faster than 2-chlorobutane ($2^\\circ$) because a tertiary ($3^\\circ$) carbocation is much more stable than a secondary ($2^\\circ$) carbocation.',
          '(b)(ii) $\\text{S}_\\text{N}1$: $\\text{C}_6\\text{H}_5\\text{CH(C}_6\\text{H}_5)\\text{Br}$ reacts faster than $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$ because its diphenylmethyl carbocation ($(\\text{C}_6\\text{H}_5)_2\\text{CH}^+$) is resonance-stabilised across TWO benzene rings (vs. only one ring in benzyl carbocation).',
        ],
      },
      {
        id: 'c12-6-q5',
        questionNumber: 'NCERT EXERCISE 6.16',
        badgeTag: '★ CBSE Most Repeated · Give Reason Trio',
        question:
          'Explain why: (i) The dipole moment of chlorobenzene is lower than that of cyclohexyl chloride. (ii) Alkyl halides, though polar, are immiscible with water. (iii) Grignard reagents should be prepared under anhydrous conditions.',
        solutionSteps: [
          '(i) In chlorobenzene, the $\\text{C–Cl}$ carbon is $sp^2$-hybridised ($33.3\\%$ $s$-character, more electronegative) and releases electrons less readily toward $\\text{Cl}$ than the $sp^3$ carbon in cyclohexyl chloride; additionally, resonance shortens the $\\text{C–Cl}$ bond ($169\\text{ pm}$ vs. $177\\text{ pm}$), reducing dipole moment ($\\mu = q \\times d$).',
          '(ii) Haloalkanes cannot form hydrogen bonds with water; the energy released by new haloalkane–water attractions is less than the energy required to break existing strong $\\text{H}_2\\text{O–H}_2\\text{O}$ hydrogen bonds.',
          '(iii) Grignard reagents ($\\text{R–MgX}$) are extremely reactive toward any source of protons; even traces of moisture decompose them immediately into hydrocarbons: $\\text{RMgX} + \\text{H}_2\\text{O} \\to \\text{R–H} + \\text{Mg(OH)X}$.',
        ],
      },
      {
        id: 'c12-6-q6',
        questionNumber: 'NCERT EXERCISE 6.11 & 6.19',
        badgeTag: '★ CBSE Most Repeated · Top 5 Conversions',
        question:
          'How will you bring about the following organic conversions? (i) Propene to Propan-1-ol, (ii) Ethanol to But-1-yne, (iii) 1-Bromopropane to 2-Bromopropane, (iv) Toluene to Benzyl alcohol, (v) Chlorobenzene to p-Nitrophenol.',
        solutionSteps: [
          '(i) Propene $\\to$ Propan-1-ol: $\\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{\\text{HBr / Peroxide (Anti-Markovnikov)}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{aq. KOH, }\\Delta} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$.',
          '(ii) Ethanol $\\to$ But-1-yne: $\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{SOCl}_2} \\text{CH}_3\\text{CH}_2\\text{Cl} \\xrightarrow{\\text{HC}\\equiv\\text{C}^-\\text{Na}^+} \\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CH}$ (But-1-yne).',
          '(iii) 1-Bromopropane $\\to$ 2-Bromopropane: $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{Alc. KOH, }\\Delta} \\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{\\text{HBr (Markovnikov)}} \\text{CH}_3\\text{CH(Br)CH}_3$.',
          '(iv) Toluene $\\to$ Benzyl alcohol: $\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{Cl}_2 / h\\nu} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} \\xrightarrow{\\text{aq. NaOH, }\\Delta} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$.',
          '(v) Chlorobenzene $\\to$ p-Nitrophenol: $\\text{C}_6\\text{H}_5\\text{Cl} \\xrightarrow{\\text{Conc. HNO}_3 / \\text{H}_2\\text{SO}_4} p\\text{-}\\text{ClC}_6\\text{H}_4\\text{NO}_2 \\xrightarrow{\\text{1. aq. NaOH, 443 K; 2. H}^+} p\\text{-}\\text{HOC}_6\\text{H}_4\\text{NO}_2$.',
        ],
      },
      {
        id: 'c12-6-q7',
        questionNumber: 'NCERT EXERCISE 6.20',
        badgeTag: '★ CBSE Most Repeated · 2 Marks',
        question:
          'Explain why the treatment of alkyl chlorides with aqueous $\\text{KOH}$ leads to the formation of alcohols, whereas in the presence of alcoholic $\\text{KOH}$, alkenes are major products.',
        solutionSteps: [
          'In aqueous solution, $\\text{KOH}$ ionises completely to produce $\\text{OH}^-$ ions, which are heavily hydrated by water molecules. Hydration lowers their basicity, so $\\text{OH}^-$ acts mainly as a nucleophile to displace $\\text{Cl}^-$ via substitution and form an alcohol ($\\text{R–OH}$).',
          'In alcoholic solution, $\\text{KOH}$ also produces alkoxide ions ($\\text{RO}^-$) via equilibrium $\\text{ROH} + \\text{OH}^- \\rightleftharpoons \\text{RO}^- + \\text{H}_2\\text{O}$. Because $\\text{RO}^-$ is a much stronger base than $\\text{OH}^-$, it preferentially abstracts a $\\beta$-hydrogen from the alkyl chloride, causing dehydrohalogenation ($\\beta$-elimination) to yield an alkene.',
        ],
      },
      {
        id: 'c12-6-q8',
        questionNumber: 'NCERT EXERCISE 6.12',
        badgeTag: '★ CBSE Most Repeated · 5 Named Reactions',
        question:
          'Write balanced chemical equations for the following named reactions: (i) Sandmeyer reaction, (ii) Wurtz–Fittig reaction, (iii) Finkelstein reaction, (iv) Swarts reaction, and (v) Friedel–Crafts acylation of chlorobenzene.',
        solutionSteps: [
          '(i) Sandmeyer Reaction: $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{Cu}_2\\text{Cl}_2 / \\text{HCl}} \\text{C}_6\\text{H}_5\\text{Cl} + \\text{N}_2\\uparrow$.',
          '(ii) Wurtz–Fittig Reaction: $\\text{C}_6\\text{H}_5\\text{Cl} + \\text{CH}_3\\text{Cl} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_6\\text{H}_5\\text{CH}_3 + 2\\text{NaCl}$.',
          '(iii) Finkelstein Reaction: $\\text{R–Br} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}} \\text{R–I} + \\text{NaBr}\\downarrow$.',
          '(iv) Swarts Reaction: $\\text{CH}_3\\text{Br} + \\text{AgF} \\longrightarrow \\text{CH}_3\\text{F} + \\text{AgBr}\\downarrow$.',
          '(v) Friedel–Crafts Acylation of Chlorobenzene: $\\text{C}_6\\text{H}_5\\text{Cl} + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} p\\text{-}\\text{ClC}_6\\text{H}_4\\text{COCH}_3\\text{ (Major)} + o\\text{-}\\text{ClC}_6\\text{H}_4\\text{COCH}_3 + \\text{HCl}$.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-6-bp1',
        code: 'ASSERTION–REASON · 1 MARK · CHLOROFORM STORAGE & PHOSGENE',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Chloroform ($\\text{CHCl}_3$) is stored in closed dark-coloured bottles completely filled up to the brim.\nReason (R): In the presence of air and sunlight, chloroform slowly oxidises into an extremely poisonous gas, phosgene ($\\text{COCl}_2$).',
        question:
          'Choose the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Dark glass blocks sunlight and filling to the brim leaves no air ($\\text{O}_2$) in the bottle.',
          'This prevents the reaction $2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{Light}} 2\\text{COCl}_2\\text{ (Phosgene)} + 2\\text{HCl}$.',
          'Both Assertion (A) and Reason (R) are true, and R directly explains A.',
        ],
        finalAnswer: '(A) Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-6-bp2',
        code: 'ASSERTION–REASON · 1 MARK · p-DICHLOROBENZENE MELTING POINT',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): para-Dichlorobenzene has a higher melting point than ortho- and meta-dichlorobenzene.\nReason (R): para-Dichlorobenzene has a higher dipole moment than ortho-dichlorobenzene.',
        question:
          'Choose the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: para-dichlorobenzene has a higher melting point ($323\\text{ K}$) due to its high symmetry and close crystal-lattice packing.',
          'Reason (R) is FALSE: Because the two $\\text{C–Cl}$ dipoles at $180^\\circ$ cancel out completely, para-dichlorobenzene has ZERO dipole moment ($\\mu = 0$), which is lower than ortho-dichlorobenzene.',
        ],
        finalAnswer: '(C) Assertion (A) is true, but Reason (R) is false.',
      },
      {
        id: 'c12-6-bp3',
        code: 'REACTIVITY PAIR SELECTION · 2 MARKS · SN1 vs. SN2 JUSTIFICATION',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'Predicting reaction rates requires diagnosing steric hindrance for $\\text{S}_\\text{N}2$ and carbocation stability for $\\text{S}_\\text{N}1$.',
        question:
          'Pick the faster-reacting halide in each pair with a crisp one-line justification: (a) $\\text{CH}_3\\text{CH}_2\\text{I}$ vs. $\\text{CH}_3\\text{CH}_2\\text{Cl}$ in an $\\text{S}_\\text{N}2$ reaction [1 Mark]; (b) $\\text{CH}_2\\text{=CH–CH}_2\\text{Cl}$ vs. $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}$ in an $\\text{S}_\\text{N}1$ reaction [1 Mark].',
        stepByStepAnalysis: [
          '(a) [1 Mark] $\\text{CH}_3\\text{CH}_2\\text{I}$ reacts faster in $\\text{S}_\\text{N}2$ because the $\\text{C–I}$ bond is longer and weaker (lower bond dissociation enthalpy), making $\\text{I}^-$ a much better leaving group than $\\text{Cl}^-$.',
          '(b) [1 Mark] Allyl chloride ($\\text{CH}_2\\text{=CH–CH}_2\\text{Cl}$) reacts faster in $\\text{S}_\\text{N}1$ because it ionises to form a resonance-stabilised allyl carbocation ($\\text{CH}_2\\text{=CH–CH}_2^+ \\leftrightarrow ^+\\text{CH}_2\\text{–CH=CH}_2$), whereas $1$-chloropropane forms an unstable $1^\\circ$ propyl carbocation.',
        ],
        finalAnswer: '(a) $\\text{CH}_3\\text{CH}_2\\text{I}$ (better leaving group $\\text{I}^-$); (b) $\\text{CH}_2\\text{=CH–CH}_2\\text{Cl}$ (resonance-stabilised allyl carbocation).',
      },
      {
        id: 'c12-6-bp4',
        code: 'REACTION CHAIN COMPLETION · 3 MARKS · alc. KOH, Mg/ETHER & NaI/ACETONE',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Predict the major organic products ‘A’, ‘B’, and ‘C’ in the following three CBSE Board reactions.',
        question:
          '(i) $\\text{CH}_3\\text{CH}_2\\text{CH(Br)CH}_3 \\xrightarrow{\\text{Alc. KOH, }\\Delta}$ ‘A’ (Major) [1 Mark]\n(ii) $\\text{C}_6\\text{H}_5\\text{Br} + \\text{Mg} \\xrightarrow{\\text{Dry ether}}$ ‘B’ $\\xrightarrow{\\text{H}_2\\text{O}}$ ‘B₁’ [1 Mark]\n(iii) $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}}$ ‘C’ $+ \\text{NaCl}\\downarrow$ [1 Mark]',
        stepByStepAnalysis: [
          '(i) [1 Mark] Dehydrohalogenation with alcoholic $\\text{KOH}$ follows Saytzeff’s rule to yield the more substituted alkene: ‘A’ $= \\text{CH}_3\\text{CH=CHCH}_3$ (But-2-ene, major).',
          '(ii) [1 Mark] Bromobenzene forms phenylmagnesium bromide in dry ether: ‘B’ $= \\text{C}_6\\text{H}_5\\text{MgBr}$. On hydrolysis with water, it yields benzene: ‘B₁’ $= \\text{C}_6\\text{H}_6$ ($+ \\text{Mg(OH)Br}$).',
          '(iii) [1 Mark] Finkelstein halogen exchange in dry acetone replaces $\\text{Cl}$ with $\\text{I}$: ‘C’ $= \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{I}$ (1-Iodopropane).',
        ],
        finalAnswer: '‘A’ = But-2-ene; ‘B’ = $\\text{C}_6\\text{H}_5\\text{MgBr}$, ‘B₁’ = Benzene ($\\text{C}_6\\text{H}_6$); ‘C’ = 1-Iodopropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{I}$).',
      },
      {
        id: 'c12-6-bp5',
        code: 'CASE-BASED QUESTION · 4 MARKS · CHIRALITY, WALDEN INVERSION & RACEMISATION',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'An optically active haloalkane $(-)$-2-bromooctane is hydrolysed with aqueous $\\text{NaOH}$ via an $\\text{S}_\\text{N}2$ pathway to give $(+)$-octan-2-ol. In a second experiment, optically active $(-)$-2-bromo-2-methylbutane (or a chiral $3^\\circ$ halide, $(-)$-3-bromo-3-methylhexane) is hydrolysed in aqueous ethanol via an $\\text{S}_\\text{N}1$ pathway, yielding an optically inactive product mixture.',
        question:
          '(i) Why is 2-bromooctane optically active? Identify its chiral centre. [1 Mark] (ii) Why does $(-)$-2-bromooctane yield $(+)$-octan-2-ol with inverted sign of rotation? [1 Mark] (iii) Why is the $\\text{S}_\\text{N}1$ alcohol product optically inactive? Name the resulting mixture. [1 Mark] (iv) How does doubling the concentration of $\\text{OH}^-$ affect the rate of the $\\text{S}_\\text{N}2$ experiment vs. the $\\text{S}_\\text{N}1$ experiment? [1 Mark]',
        stepByStepAnalysis: [
          '(i) [1 Mark] C-2 of 2-bromooctane is a chiral (asymmetric) carbon attached to four different groups ($-\\text{H},\\ -\\text{Br},\\ -\\text{CH}_3$, and $-\\text{C}_6\\text{H}_{13}$), making the molecule non-superimposable on its mirror image.',
          '(ii) [1 Mark] In the concerted $\\text{S}_\\text{N}2$ mechanism, $\\text{OH}^-$ attacks strictly from the backside ($180^\\circ$ opposite to $\\text{Br}^-$), causing $100\\%$ Walden inversion of configuration.',
          '(iii) [1 Mark] The $\\text{S}_\\text{N}1$ pathway forms a planar $sp^2$ carbocation intermediate attacked equally ($50:50$) from both front and back faces, producing an equimolar $d,l$-mixture called a Racemic Mixture (optically inactive by external compensation).',
          '(iv) [1 Mark] Doubling $[\\text{OH}^-]$ DOUBLES the rate of the $\\text{S}_\\text{N}2$ reaction ($\\text{Rate} = k[\\text{RX}][\\text{OH}^-]$), but has NO EFFECT on the rate of the $\\text{S}_\\text{N}1$ reaction ($\\text{Rate} = k[\\text{RX}]$).',
        ],
        finalAnswer:
          '(i) C-2 is a chiral carbon with 4 different groups; (ii) Backside $\\text{S}_\\text{N}2$ Walden inversion; (iii) Equal attack on planar carbocation yields an optically inactive Racemic Mixture; (iv) $\\text{S}_\\text{N}2$ rate doubles, $\\text{S}_\\text{N}1$ rate unchanged.',
      },
      {
        id: 'c12-6-bp6',
        code: 'HALOARENE REACTIVITY · 3 MARKS · RESONANCE & –NO₂ EFFECT',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'Chlorobenzene requires $623\\text{ K}$ and $300\\text{ atm}$ pressure with $\\text{NaOH}$ to form phenol, whereas 2,4-dinitrochlorobenzene hydrolyses readily at $368\\text{ K}$ and 2,4,6-trinitrochlorobenzene hydrolyses in warm water alone.',
        question:
          '(a) State TWO primary reasons why chlorobenzene resists nucleophilic substitution compared to chloroethane. [1.5 Marks] (b) Explain why introducing $-\\text{NO}_2$ groups at ortho and para positions drastically increases reactivity, whereas a $-\\text{NO}_2$ group at the meta position has practically no effect. [1.5 Marks]',
        stepByStepAnalysis: [
          '(a) [1.5 Marks] (1) Lone-pair resonance in chlorobenzene imparts partial double-bond character to the $\\text{C–Cl}$ bond, making it stronger and shorter ($169\\text{ pm}$); (2) The $sp^2$-hybridised ring carbon is more electronegative and holds the $\\text{C–Cl}$ bond pair tighter than the $sp^3$ carbon in chloroethane.',
          '(b) [1.5 Marks] During nucleophilic attack on chlorobenzene, negative charge develops in the resonance-stabilised carbanion intermediate strictly at the ortho and para carbons. An electron-withdrawing $-\\text{NO}_2$ group at ortho/para delocalises and stabilises this negative charge by $-M$ resonance, lowering activation energy. At the meta position, no negative charge ever lands on the meta carbon, so $-\\text{NO}_2$ cannot stabilise the intermediate by resonance.',
        ],
        finalAnswer:
          '(a) Resonance partial $\\text{C=Cl}$ double bond & electronegative $sp^2$ carbon; (b) Ortho/para $-\\text{NO}_2$ stabilises the carbanion intermediate by resonance, whereas meta carbon never bears the negative charge.',
      },
    ],
  },
  {
    id: 'c12-ch7',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 7,
    title: 'Alcohols, Phenols and Ethers',
    subtitle:
      'Cumene process, phenoxide resonance, Lucas test, three mandatory board mechanisms, Kolbe & Reimer–Tiemann reactions, Williamson synthesis, and HI ether cleavage',
    accessionCode: 'ACC. XII.07 · HYDROXYL & ALKOXY',
    linkedSpecimenId: 'cft-sn-explorer',
    diagramType: 'phenol-acidity',
    headerMeta: [
      'CBSE Weightage: 6 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      '3 Mandatory Board Mechanisms',
    ],
    curatorialLead:
      'Replacing one hydrogen of water with an alkyl or aryl group yields alcohols and phenols; replacing both yields ethers. Resonance delocalisation of the phenoxide anion makes phenol a million times more acidic than ethanol, while temperature and steric crowding govern whether alcohols eliminate to alkenes or couple into ethers.',
    examKeywords: [
      'Hydroboration–Oxidation',
      'Anti-Markovnikov',
      'Cumene Process',
      'Phenoxide Ion',
      'Resonance Stabilisation',
      'Intramolecular Hydrogen Bonding',
      'Intermolecular Hydrogen Bonding',
      'Steam Volatile',
      'Lucas Reagent',
      'Dehydrogenation',
      'Pyridinium Chlorochromate (PCC)',
      'Ethyl Oxonium Ion',
      'Picric Acid',
      '2,4,6-Tribromophenol',
      'Kolbe’s Reaction',
      'Salicylic Acid',
      'Reimer–Tiemann Reaction',
      'Salicylaldehyde',
      'Benzoquinone',
      'Williamson Ether Synthesis',
      'Anisole',
      'Partial Double-Bond Character',
    ],
    confusedTermPairs: [
      {
        termA: '443 K Ethanol Dehydration (Ethene)',
        termB: '413 K Ethanol Dehydration (Diethyl Ether)',
        distinction:
          'Heating ethanol with excess conc. $\\text{H}_2\\text{SO}_4$ at $443\\text{ K}$ causes intramolecular elimination to ethene ($\\text{CH}_2\\text{=CH}_2$), whereas $413\\text{ K}$ with excess ethanol drives bimolecular $\\text{S}_\\text{N}2$ substitution to ethoxyethane ($\\text{C}_2\\text{H}_5\\text{–O–C}_2\\text{H}_5$).',
      },
      {
        termA: 'o-Nitrophenol (Steam Volatile)',
        termB: 'p-Nitrophenol (Higher Boiling Point)',
        distinction:
          'Ortho-nitrophenol forms intramolecular H-bonding (chelate ring) and exists as discrete volatile monomers, whereas para-nitrophenol forms intermolecular H-bonds that associate molecules and raise the boiling point.',
      },
      {
        termA: 'Bromine in CS₂ at 273 K (Monobromination)',
        termB: 'Bromine Water (Tribromination)',
        distinction:
          'In low-polarity $\\text{CS}_2$, phenol remains unionised and forms p-bromophenol (major). In polar water, phenol ionises to the strongly activating phenoxide ion and immediately yields a white precipitate of 2,4,6-tribromophenol.',
      },
      {
        termA: '(CH₃)₃C–ONa + CH₃Br (Gives Ether)',
        termB: '(CH₃)₃C–Br + CH₃ONa (Gives Alkene)',
        distinction:
          'Williamson synthesis follows $\\text{S}_\\text{N}2$ and strictly requires a $1^\\circ$ alkyl halide. Using a $3^\\circ$ alkyl halide with alkoxide base causes $\\text{E}2$ elimination to 2-methylpropene instead of ether formation.',
      },
    ],
    examinerChecklist: [
      'In every CBSE mechanism question (hydration of ethene, dehydration at $443\\text{ K}$, or ether formation at $413\\text{ K}$), explicitly number Steps 1, 2, and 3, show the positive formal charge on protonated oxygen ($-\\overset{+}{\\text{O}}\\text{H}_2$), and mark the slow rate-determining step (RDS).',
      'Never use a $3^\\circ$ alkyl halide in Williamson ether synthesis; always place the $3^\\circ$ group on the sodium alkoxide ($(\\text{CH}_3)_3\\text{C–ONa}$) and the $1^\\circ$ methyl or ethyl group on the halide ($\\text{CH}_3\\text{Br}$).',
      'For $\\text{HI}$ cleavage of unsymmetrical ethers, check for a $3^\\circ$ or benzyl group first ($\\text{S}_\\text{N}1$: $3^\\circ$/benzyl carbon takes $\\text{I}^-$); otherwise apply $\\text{S}_\\text{N}2$ (smaller alkyl group takes $\\text{I}^-$). Anisole always yields phenol and $\\text{CH}_3\\text{I}$.',
      'In Reimer–Tiemann reaction write salicylaldehyde ($2$-hydroxybenzaldehyde) as the major product; in Kolbe’s reaction write salicylic acid ($2$-hydroxybenzoic acid) and remember its acetylation with acetic anhydride gives Aspirin.',
      'For Lucas test questions, explicitly name the reagent (conc. $\\text{HCl}$ + anhydrous $\\text{ZnCl}_2$) and state all three timings: $3^\\circ$ immediate turbidity, $2^\\circ$ turbidity in $5\\text{ minutes}$, $1^\\circ$ no turbidity at room temperature.',
    ],
    sections: [
      {
        heading: '01. Preparation of Alcohols & Phenols (Including Cumene Process)',
        prose: [
          'Alkenes convert into alcohols with opposite regioselectivity depending on the reagent. Acid-catalysed hydration ($\\text{H}_2\\text{O}/\\text{H}^+$) proceeds via the more stable carbocation and follows Markovnikov’s rule, whereas Hydroboration–Oxidation ($\\text{BH}_3/\\text{THF}$ followed by $\\text{H}_2\\text{O}_2/\\text{OH}^-$) delivers net syn-addition of water with Anti-Markovnikov orientation without carbocation rearrangement.',
          'Carbonyl compounds reduce cleanly to alcohols: $\\text{NaBH}_4$ selectively reduces aldehydes and ketones ($1^\\circ$ and $2^\\circ$ alcohols) without touching carboxylic acids or esters, whereas the stronger reagent $\\text{LiAlH}_4$ reduces aldehydes, ketones, carboxylic acids, and esters (commercially, carboxylic acids are first esterified and catalytically hydrogenated with $\\text{H}_2$/catalyst).',
          'Grignard reagents ($\\text{R–MgX}$) build carbon–carbon bonds while preparing all three classes of alcohols: methanal ($\\text{HCHO}$) gives $1^\\circ$ alcohols, any other aldehyde ($\\text{R’CHO}$) gives $2^\\circ$ alcohols, and ketones ($\\text{R’COR’’}$) give $3^\\circ$ alcohols upon acidic hydrolysis.',
          'Phenols are synthesised via four CBSE routes: (1) Dow’s process (chlorobenzene + $\\text{NaOH}$ at $623\\text{ K}, 300\\text{ atm}$ followed by $\\text{H}^+$), (2) oleum sulphonation of benzene followed by fusion with molten $\\text{NaOH}$ and acidification, (3) warming benzenediazonium chloride with water ($\\text{H}_2\\text{O}, 283\\text{ K}$), and (4) the industrial Cumene Process—air oxidation of isopropylbenzene (cumene) to cumene hydroperoxide, followed by dilute acid cleavage to yield both phenol and acetone in high yield.',
        ],
        equations: [
          {
            label: 'Acid-Catalysed Hydration of Propene (Markovnikov)',
            latex: '\\text{CH}_3\\text{CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{CH(OH)CH}_3\\ (\\text{Propan-2-ol})',
          },
          {
            label: 'Hydroboration–Oxidation of Propene (Anti-Markovnikov)',
            latex: '3\\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{(i)\\ \\text{BH}_3/\\text{THF}\\quad (ii)\\ \\text{H}_2\\text{O}_2,\\ \\text{OH}^-} 3\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\ (\\text{Propan-1-ol})',
          },
          {
            label: 'Industrial Cumene Process (Phenol + Acetone By-Product)',
            latex: '\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 \\xrightarrow{\\text{O}_2} \\text{C}_6\\text{H}_5\\text{C(CH}_3)_2\\text{OOH} \\xrightarrow{\\text{H}^+,\\ \\text{H}_2\\text{O}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3',
          },
          {
            label: 'Phenol from Diazonium Salt & Dow’s Process',
            latex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\text{Warm}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{HCl}',
          },
        ],
        tables: [
          {
            title: 'Grignard Reagent (R–MgX) Alcohol Synthesis Matrix',
            columns: ['Carbonyl Reactant', 'Reagent & Work-up', 'Alcohol Class Formed', 'Representative CBSE Example'],
            rows: [
              ['Methanal ($\\text{HCHO}$)', '$\\text{R–MgX}$, then $\\text{H}_3\\text{O}^+$', 'Primary ($1^\\circ$) Alcohol', '$\\text{HCHO} + \\text{C}_2\\text{H}_5\\text{MgBr} \\to \\text{Propan-1-ol}$'],
              ['Other Aldehyde ($\\text{R’CHO}$)', '$\\text{R–MgX}$, then $\\text{H}_3\\text{O}^+$', 'Secondary ($2^\\circ$) Alcohol', '$\\text{CH}_3\\text{CHO} + \\text{CH}_3\\text{MgBr} \\to \\text{Propan-2-ol}$'],
              ['Ketone ($\\text{R’COR’’}$)', '$\\text{R–MgX}$, then $\\text{H}_3\\text{O}^+$', 'Tertiary ($3^\\circ$) Alcohol', '$\\text{CH}_3\\text{COCH}_3 + \\text{CH}_3\\text{MgBr} \\to \\text{2-Methylpropan-2-ol}$'],
              ['Alkenes via $\\text{BH}_3/\\text{H}_2\\text{O}_2$', 'Hydroboration–Oxidation', '$1^\\circ$ Anti-Markovnikov Alcohol', '$\\text{Propene} \\to \\text{Propan-1-ol}$ (zero rearrangement)'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 1-MARK INDUSTRIAL INSIGHT',
            question: 'Why is the Cumene Process the preferred commercial route for manufacturing phenol worldwide?',
            points: [
              'Air oxidation of isopropylbenzene (cumene) followed by dilute acid hydrolysis yields Phenol together with Acetone (propanone), a second high-value industrial solvent, in high yield.',
            ],
          },
        ],
      },
      {
        heading: '02. Physical Properties & Acidity of Alcohols and Phenols',
        prose: [
          'Boiling points of alcohols and phenols are substantially higher than ethers and hydrocarbons of comparable molar mass because hydroxyl ($-\\text{OH}$) groups form strong intermolecular hydrogen bonds. Among isomeric alcohols, boiling point decreases with branching (butan-1-ol > butan-2-ol > 2-methylpropan-2-ol) because compact spherical shapes reduce surface area and van der Waals forces. Lower alcohols dissolve readily in water by forming hydrogen bonds with water molecules.',
          'Among aliphatic alcohols, acidic strength follows the order $1^\\circ > 2^\\circ > 3^\\circ$. Electron-releasing alkyl groups ($+I$ effect) increase electron density on the oxygen atom of the alkoxide ion ($\\text{R–O}^-$), destabilising the conjugate base and lowering the ease of $\\text{O–H}$ bond cleavage. Water ($\\text{p}K_a = 15.7$) is a stronger acid than ethanol ($\\text{p}K_a = 15.9$), so alkoxides react violently with water to regenerate alcohols.',
          'Phenol ($\\text{p}K_a \\approx 10$) is roughly a million times more acidic than ethanol ($\\text{p}K_a \\approx 16$) for two reasons: (1) the hydroxyl carbon of phenol is $sp^2$ hybridised (higher electronegativity), and (2) far more decisively, the phenoxide ion ($\\text{C}_6\\text{H}_5\\text{O}^-$) is strongly stabilised by resonance delocalisation of negative charge onto the ortho and para ring carbons with no charge separation, whereas ethoxide localises its negative charge solely on oxygen.',
          'Electron-withdrawing groups (EWG such as $-\\text{NO}_2, -\\text{CN}, -\\text{X}$) at ortho and para positions disperse the negative charge of the phenoxide ion via $-M$ and $-I$ effects and sharply increase acidity (2,4,6-trinitrophenol or picric acid has $\\text{p}K_a = 0.71$). Conversely, electron-donating groups (EDG such as $-\\text{CH}_3, -\\text{OCH}_3$) intensify negative charge via $+I$/$+M$ effects and decrease acidity: p-nitrophenol ($7.1$) > o-nitrophenol ($7.2$) > m-nitrophenol ($8.3$) > phenol ($10.0$) > p-cresol ($10.2$).',
          'Guaranteed Board Give-Reason: Ortho-nitrophenol is steam volatile whereas para-nitrophenol is less volatile because o-nitrophenol forms intramolecular hydrogen bonding (a 6-membered chelate ring within one molecule), preventing intermolecular association, while p-nitrophenol forms intermolecular hydrogen bonds linking molecules into associated chains with a higher boiling point.',
        ],
        equations: [
          {
            label: 'Phenol Ionisation & Phenoxide Formation in Aqueous NaOH',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH} \\longrightarrow \\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ + \\text{H}_2\\text{O}',
          },
          {
            label: 'Acidity Order of Substituted Phenols vs. Ethanol',
            latex: '\\text{Picric acid} > p\\text{-Nitrophenol} > o\\text{-Nitrophenol} > m\\text{-Nitrophenol} > \\text{Phenol} > p\\text{-Cresol} > \\text{Ethanol}',
          },
          {
            label: 'Boiling Point Order for Comparable Molar Mass (~74 g mol⁻¹)',
            latex: '\\text{Butan-1-ol}\\ (390\\text{ K}) > \\text{Ethoxyethane}\\ (308\\text{ K}) > \\text{Pentane}\\ (309\\text{ K})\\quad [\\text{H-bonding dominates}]',
          },
        ],
        tables: [
          {
            title: 'CBSE pKₐ & Acidity Reference Table (Lower pKₐ = Stronger Acid)',
            columns: ['Compound', 'Approx. pKₐ', 'Electronic Effect on Conjugate Base', 'Reacts with aq. NaOH?'],
            rows: [
              ['2,4,6-Trinitrophenol (Picric Acid)', '$0.71$', 'Three $-\\text{NO}_2$ ($-M, -I$) strongly stabilise anion', 'Yes (even reacts with $\\text{NaHCO}_3$)'],
              ['p-Nitrophenol', '$7.1$', '$-\\text{NO}_2$ at para exerts strong $-M$ and $-I$', 'Yes (readily soluble)'],
              ['o-Nitrophenol', '$7.2$', '$-M, -I$ slightly tempered by intramolecular H-bond', 'Yes (steam volatile isomer)'],
              ['m-Nitrophenol', '$8.3$', 'Only $-I$ effect operates at meta position (no $-M$)', 'Yes'],
              ['Phenol ($\\text{C}_6\\text{H}_5\\text{OH}$)', '$10.0$', 'Resonance delocalisation over ortho/para carbons', 'Yes (not with $\\text{NaHCO}_3$)'],
              ['p-Cresol ($4$-Methylphenol)', '$10.2$', '$-\\text{CH}_3$ exerts $+I$ and hyperconjugation (destabilises)', 'Yes (weaker than phenol)'],
              ['Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)', '$15.9$', 'No resonance; ethyl $+I$ destabilises ethoxide', 'No (only with $\\text{Na}$ metal)'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GUARANTEED 2-MARK GIVE REASON',
            question: 'Why is ortho-nitrophenol steam volatile whereas para-nitrophenol is less volatile, and why does phenol dissolve in NaOH but not NaHCO₃?',
            points: [
              'o-Nitrophenol forms intramolecular H-bonding (chelate ring) and exists as discrete volatile monomers, whereas p-nitrophenol forms intermolecular H-bonds that associate molecules and raise its boiling point.',
              'Phenol ($\\text{p}K_a \\approx 10$) is weaker than carbonic acid ($\\text{H}_2\\text{CO}_3,\\ \\text{p}K_a \\approx 6.4$) so it does not react with $\\text{NaHCO}_3$, though picric acid ($\\text{p}K_a = 0.71$) briskly evolves $\\text{CO}_2$.',
            ],
          },
        ],
      },
      {
        heading: '03. Reactions of Alcohols, Lucas Test & 3 Mandatory CBSE Mechanisms',
        prose: [
          'Alcohols undergo two broad classes of bond cleavage: $\\text{O–H}$ cleavage (acidity with active metals and esterification with carboxylic acids/acid chlorides/anhydrides) and $\\text{C–O}$ cleavage (reaction with $\\text{HX}$, $\\text{PCl}_3$, $\\text{SOCl}_2$, and acid-catalysed dehydration). Reactivity for $\\text{C–O}$ cleavage follows carbocation stability: $3^\\circ > 2^\\circ > 1^\\circ$.',
          'The Lucas Test distinguishes $1^\\circ$, $2^\\circ$, and $3^\\circ$ alcohols using Lucas Reagent (concentrated $\\text{HCl}$ + anhydrous $\\text{ZnCl}_2$). Alcohols are soluble in the reagent, whereas the resulting alkyl chlorides ($\\text{R–Cl}$) are insoluble and produce white turbidity: $3^\\circ$ alcohols give immediate turbidity (most stable $3^\\circ$ carbocation), $2^\\circ$ alcohols give turbidity in about $5\\text{ minutes}$, and $1^\\circ$ alcohols show no turbidity at room temperature (only on heating).',
          'Oxidation and catalytic dehydrogenation over heated copper at $573\\text{ K}$ sharply differentiate alcohol classes. With $\\text{Cu}$ at $573\\text{ K}$, $1^\\circ$ alcohols dehydrogenate to aldehydes, $2^\\circ$ alcohols dehydrogenate to ketones, and $3^\\circ$ alcohols lack an $\\alpha$-hydrogen so they undergo dehydration to alkenes! For selective chemical oxidation of $1^\\circ$ alcohols to aldehydes without over-oxidation to carboxylic acids, use Pyridinium Chlorochromate (PCC, $\\text{C}_5\\text{H}_5\\text{NH}^+\\text{CrO}_3\\text{Cl}^-$ in $\\text{CH}_2\\text{Cl}_2$) or anhydrous $\\text{CrO}_3$.',
          'Three CBSE Mechanisms are compulsory every board cycle and are provided in full zero-skipped-step drawers immediately below: (1) Acid-catalysed hydration of ethene to ethanol, (2) Acid-catalysed dehydration of ethanol to ethene at $443\\text{ K}$, and (3) Acid-catalysed formation of ethoxyethane from ethanol at $413\\text{ K}$.',
        ],
        equations: [
          {
            label: 'Lucas Test General Equation (Conc. HCl + Anhyd. ZnCl₂)',
            latex: '\\text{R–OH} + \\text{HCl} \\xrightarrow{\\text{Anhyd. ZnCl}_2} \\text{R–Cl}\\downarrow\\ (\\text{Turbidity}) + \\text{H}_2\\text{O}',
          },
          {
            label: 'Selective Oxidation of 1° Alcohol with PCC (Stops at Aldehyde)',
            latex: '\\text{CH}_3\\text{CH=CHCH}_2\\text{OH} \\xrightarrow{\\text{PCC}} \\text{CH}_3\\text{CH=CHCHO}',
          },
          {
            label: 'Catalytic Dehydrogenation (1° & 2°) vs. Dehydration (3°) over Cu at 573 K',
            latex: '(\\text{CH}_3)_3\\text{C–OH} \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} (\\text{CH}_3)_2\\text{C=CH}_2 + \\text{H}_2\\text{O}\\quad (3^\\circ\\text{ gives Alkene!})',
          },
          {
            label: 'Fischer Esterification of Alcohol with Carboxylic Acid',
            latex: '\\text{R–OH} + \\text{R’–COOH} \\xrightleftharpoons{\\text{H}^+} \\text{R’–COOR} + \\text{H}_2\\text{O}',
          },
        ],
        tables: [
          {
            title: 'Alcohol Diagnostic & Oxidation Matrix (1° vs. 2° vs. 3°)',
            columns: ['Test / Reagent', 'Primary ($1^\\circ$) Alcohol', 'Secondary ($2^\\circ$) Alcohol', 'Tertiary ($3^\\circ$) Alcohol'],
            rows: [
              ['Lucas Reagent ($\\text{Conc. HCl} + \\text{ZnCl}_2$)', 'No turbidity at room temp', 'Turbidity in $\\sim 5\\text{ minutes}$', 'Immediate white turbidity'],
              ['Heated $\\text{Cu}$ at $573\\text{ K}$', 'Aldehyde ($\\text{RCHO}$)', 'Ketone ($\\text{R}_2\\text{CO}$)', 'Alkene (Dehydration!)'],
              ['PCC or Anhyd. $\\text{CrO}_3$', 'Aldehyde (clean stop)', 'Ketone', 'No reaction'],
              ['Acidified $\\text{KMnO}_4$ (Strong)', 'Carboxylic acid (same C)', 'Ketone (then cleavage)', 'No mild oxidation'],
              ['Acid Dehydration Ease', 'Slowest ($443\\text{ K}$, conc. $\\text{H}_2\\text{SO}_4$)', 'Moderate ($440\\text{ K}$, $85\\%\\ \\text{H}_3\\text{PO}_4$)', 'Fastest ($358\\text{ K}$, $20\\%\\ \\text{H}_3\\text{PO}_4$)'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'CBSE Board Alert: PCC Selectivity & 3° Alcohol Over Heated Cu',
            warning:
              'PCC oxidises allylic primary alcohols (like $\\text{CH}_3\\text{CH=CHCH}_2\\text{OH}$) cleanly to $\\alpha,\\beta$-unsaturated aldehydes without touching the $\\text{C=C}$ double bond. Remember that $3^\\circ$ alcohols over heated $\\text{Cu}$ at $573\\text{ K}$ undergo dehydration to alkenes, NOT dehydrogenation.',
          },
        ],
      },
      {
        heading: '04. Signature Named Reactions of Phenol (Guaranteed Board Marks)',
        prose: [
          'The $-\\text{OH}$ group is a powerful ortho/para-directing and ring-activating group because lone-pair donation from oxygen increases electron density at the ortho and para carbons through resonance. Consequently, electrophilic aromatic substitution of phenol proceeds under remarkably mild conditions and requires solvent control to stop at monosubstitution.',
          'Nitration: With dilute $\\text{HNO}_3$ at $298\\text{ K}$, phenol yields a mixture of ortho-nitrophenol and para-nitrophenol (separated cleanly by steam distillation). With concentrated $\\text{HNO}_3$, phenol undergoes trisubstitution to 2,4,6-trinitrophenol (Picric Acid), though in low yield due to ring oxidation; higher yield is obtained by first sulphonating phenol with conc. $\\text{H}_2\\text{SO}_4$ and then nitrating.',
          'Bromination: In a low-polarity solvent such as $\\text{CS}_2$ or $\\text{CHCl}_3$ at $273\\text{ K}$, phenol does not ionise and yields p-bromophenol as the major monobromo product (without any Lewis acid catalyst). In polar aqueous bromine water, phenol ionises to the ultra-activated phenoxide ion and instantaneously produces a white precipitate of 2,4,6-tribromophenol.',
          'Kolbe’s Reaction & Reimer–Tiemann Reaction are guaranteed 2-mark/3-mark board questions: In Kolbe’s reaction, sodium phenoxide reacts with weak electrophile $\\text{CO}_2$ followed by acidification to yield 2-hydroxybenzoic acid (Salicylic Acid), whose acetylation with acetic anhydride ($(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{H}^+$) gives Aspirin. In the Reimer–Tiemann reaction, phenol reacts with chloroform ($\\text{CHCl}_3$) and aqueous $\\text{NaOH}$ (via dichlorocarbene, $:\\text{CCl}_2$) followed by acidification to form 2-hydroxybenzaldehyde (Salicylaldehyde).',
          'Two rapid 1-mark conversion reagents complete phenol chemistry: heating phenol with zinc dust reduces it directly to benzene ($+\\text{ZnO}$), while oxidation with chromic acid ($\\text{Na}_2\\text{Cr}_2\\text{O}_7 + \\text{H}_2\\text{SO}_4$) yields conjugated diketone benzoquinone.',
        ],
        equations: [
          {
            label: 'Nitration: Dilute HNO₃ (298 K) → o- & p-Nitrophenol',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{Dil. HNO}_3,\\ 298\\text{ K}} o\\text{-}\\text{O}_2\\text{NC}_6\\text{H}_4\\text{OH} + p\\text{-}\\text{O}_2\\text{NC}_6\\text{H}_4\\text{OH}',
          },
          {
            label: 'Nitration: Conc. HNO₃ → 2,4,6-Trinitrophenol (Picric Acid)',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. HNO}_3} 2,4,6\\text{-Trinitrophenol}\\ (\\text{Picric Acid})',
          },
          {
            label: 'Bromination: Br₂/CS₂ (273 K) vs. Bromine Water',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} 2,4,6\\text{-Tribromophenol}\\ (\\text{White ppt}) + 3\\text{HBr}',
          },
          {
            label: 'Kolbe’s Reaction (Phenol → Salicylic Acid → Aspirin)',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{NaOH}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow{(i)\\ \\text{CO}_2,\\ (ii)\\ \\text{H}^+} o\\text{-HO–C}_6\\text{H}_4\\text{–COOH}\\ (\\text{Salicylic Acid})',
          },
          {
            label: 'Reimer–Tiemann Reaction (Phenol → Salicylaldehyde)',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} + \\text{CHCl}_3 + \\text{aq. NaOH} \\xrightarrow{(i)\\ 340\\text{ K}\\quad (ii)\\ \\text{H}^+} o\\text{-HO–C}_6\\text{H}_4\\text{–CHO}\\ (\\text{Salicylaldehyde})',
          },
          {
            label: 'Zinc Dust Distillation & Chromic Acid Oxidation',
            latex: '\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}\\quad ;\\quad \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4} \\text{Benzoquinone}',
          },
        ],
        tables: [
          {
            title: 'Phenol Reagent-Controlled Selectivity Summary',
            columns: ['Reaction', 'Reagent & Conditions', 'Major Product', 'Key Mechanism / Board Note'],
            rows: [
              ['Monobromination', '$\\text{Br}_2$ in $\\text{CS}_2$ or $\\text{CHCl}_3$ ($273\\text{ K}$)', 'p-Bromophenol (major)', 'Low polarity prevents phenoxide formation'],
              ['Tribromination', 'Aqueous $\\text{Br}_2$ water', '2,4,6-Tribromophenol (white ppt)', 'Diagnostic test for phenol; phenoxide ionises'],
              ['Kolbe’s Reaction', '$\\text{NaOH}$, then $\\text{CO}_2$, then $\\text{H}^+$', 'Salicylic Acid ($2$-hydroxybenzoic acid)', 'Phenoxide is reactive enough for weak $\\text{CO}_2$'],
              ['Reimer–Tiemann', '$\\text{CHCl}_3 + \\text{aq. NaOH}$, then $\\text{H}^+$', 'Salicylaldehyde ($2$-hydroxybenzaldehyde)', 'Electrophile is dichlorocarbene ($:\\text{CCl}_2$)'],
              ['Zn Dust / Oxidation', '$\\text{Zn}, \\Delta$ vs. $\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$', 'Benzene vs. Benzoquinone', 'Direct $1$-step board conversion staples'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'ACTIVE-RECALL BOARD CHECK',
            question: 'How does solvent polarity dictate bromination of phenol?',
            points: [
              'In aqueous bromine water, phenol ionises to phenoxide ion ($\\text{C}_6\\text{H}_5\\text{O}^-$), activating all three ortho/para sites instantaneously to form a white precipitate of 2,4,6-tribromophenol.',
              'In non-polar $\\text{CS}_2$ at $273\\text{ K}$, phenol stays unionised and yields p-bromophenol cleanly. Toggle Hide Products above to drill all six phenol equations!',
            ],
          },
        ],
      },
      {
        heading: '05. Ethers — Williamson Synthesis & HI Cleavage Rules',
        prose: [
          'Williamson Ether Synthesis is the premier laboratory method for both symmetrical and unsymmetrical ethers: a primary alkyl halide ($\\text{R–X}$) undergoes $\\text{S}_\\text{N}2$ attack by a sodium alkoxide or sodium phenoxide ($\\text{R’–ONa}$) to form $\\text{R–O–R’} + \\text{NaX}$.',
          'Number-One CBSE Exam Trap Alert: Because alkoxides are both strong nucleophiles and strong bases, Williamson synthesis succeeds ONLY with a primary ($1^\\circ$) alkyl halide. To prepare tert-butyl methyl ether ($(\\text{CH}_3)_3\\text{C–O–CH}_3$), you MUST react sodium tert-butoxide ($(\\text{CH}_3)_3\\text{C–ONa}$) with methyl bromide ($\\text{CH}_3\\text{Br}$). Reversing the partners to tert-butyl bromide ($(\\text{CH}_3)_3\\text{C–Br}$) plus sodium methoxide ($\\text{CH}_3\\text{ONa}$) yields 2-methylpropene (alkene) via $\\text{E}2$ elimination—zero ether! Likewise, aryl halides (like bromobenzene) fail to undergo $\\text{S}_\\text{N}2$, so anisole must be prepared from sodium phenoxide ($\\text{C}_6\\text{H}_5\\text{ONa}$) and $\\text{CH}_3\\text{I}$.',
          'Cleavage of Ethers with $\\text{HI}$ (at $373\\text{ K}$) is governed by Three Golden Rules: (1) If both alkyl groups are $1^\\circ$ or $2^\\circ$, the reaction follows $\\text{S}_\\text{N}2$ and the iodide ion ($\\text{I}^-$) attacks the smaller, less sterically hindered alkyl group to form the smaller alkyl iodide plus the larger alcohol. (2) If one alkyl group is $3^\\circ$ or benzylic, the reaction switches to $\\text{S}_\\text{N}1$ via the stable $3^\\circ$/benzyl carbocation, so the $3^\\circ$ or benzyl group ALWAYS forms the alkyl iodide ($\\text{R}_3\\text{C–I}$) and the smaller group forms the alcohol. (3) Alkyl aryl ethers (like Anisole, $\\text{C}_6\\text{H}_5\\text{–O–CH}_3$) ALWAYS cleave at the $\\text{O–CH}_3$ bond to give Phenol + $\\text{CH}_3\\text{I}$ because the $\\text{C}_{\\text{aryl}}\\text{–O}$ bond has partial double-bond character and $sp^2$ carbon resists nucleophilic cleavage.',
          'In electrophilic aromatic substitution of anisole, the $-\\text{OCH}_3$ group is ortho/para-directing and ring-activating: bromination in ethanoic acid gives p-bromoanisole (major, $90\\%$), Friedel–Crafts alkylation ($\\text{CH}_3\\text{Cl}/\\text{Anhyd. AlCl}_3$) yields 4-methoxytoluene, Friedel–Crafts acylation ($\\text{CH}_3\\text{COCl}/\\text{Anhyd. AlCl}_3$) yields 4-methoxyacetophenone, and nitration ($\\text{Conc. H}_2\\text{SO}_4 + \\text{HNO}_3$) yields 4-nitroanisole (major).',
        ],
        equations: [
          {
            label: 'Williamson Synthesis: Correct Pair for tert-Butyl Methyl Ether (Sₙ2)',
            latex: '(\\text{CH}_3)_3\\text{C–ONa} + \\text{CH}_3\\text{Br} \\xrightarrow{\\text{S}_\\text{N}2} (\\text{CH}_3)_3\\text{C–O–CH}_3 + \\text{NaBr}',
          },
          {
            label: 'CBSE Trap: Reversed Pair with 3° Halide Gives Alkene (E2 Elimination)',
            latex: '(\\text{CH}_3)_3\\text{C–Br} + \\text{CH}_3\\text{ONa} \\xrightarrow{\\text{E}2} (\\text{CH}_3)_2\\text{C=CH}_2 + \\text{CH}_3\\text{OH} + \\text{NaBr}',
          },
          {
            label: 'HI Cleavage Rule 2 (3° Group → Sₙ1): tert-Butyl Methyl Ether + HI',
            latex: '(\\text{CH}_3)_3\\text{C–O–CH}_3 + \\text{HI} \\xrightarrow{\\text{S}_\\text{N}1} (\\text{CH}_3)_3\\text{C–I} + \\text{CH}_3\\text{OH}',
          },
          {
            label: 'HI Cleavage Rule 3 (Anisole): Always Gives Phenol + Methyl Iodide',
            latex: '\\text{C}_6\\text{H}_5\\text{–O–CH}_3 + \\text{HI} \\xrightarrow{373\\text{ K}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{I}',
          },
          {
            label: 'Friedel–Crafts Acylation of Anisole (Para Major)',
            latex: '\\text{C}_6\\text{H}_5\\text{OCH}_3 + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} p\\text{-CH}_3\\text{O–C}_6\\text{H}_4\\text{–COCH}_3\\ (\\text{Major})',
          },
        ],
        tables: [
          {
            title: 'HI Cleavage of Ethers — The 3 Golden CBSE Rules',
            columns: ['Ether Type', 'Mechanism', 'Which Group Gets I⁻?', 'Products Formed'],
            rows: [
              ['Rule 1: Both $1^\\circ$ / $2^\\circ$ alkyl (e.g. $\\text{CH}_3\\text{–O–C}_2\\text{H}_5$)', '$\\text{S}_\\text{N}2$ (steric control)', 'Smaller alkyl group ($\\text{CH}_3$)', '$\\text{CH}_3\\text{I} + \\text{C}_2\\text{H}_5\\text{OH}$'],
              ['Rule 2: One $3^\\circ$ or Benzyl (e.g. $(\\text{CH}_3)_3\\text{C–O–CH}_3$)', '$\\text{S}_\\text{N}1$ (carbocation stability)', '$3^\\circ$ or Benzyl carbon', '$(\\text{CH}_3)_3\\text{C–I} + \\text{CH}_3\\text{OH}$'],
              ['Rule 3: Alkyl Aryl Ether (Anisole, $\\text{C}_6\\text{H}_5\\text{OCH}_3$)', '$\\text{S}_\\text{N}2$ at alkyl C only', 'Alkyl group (aryl $\\text{C–O}$ unbreakable)', '$\\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{I}$'],
              ['Excess Hot $\\text{HI}$ with Dialkyl Ether', 'Secondary substitution', 'Both alkyl groups convert to $\\text{R–I}$', '$\\text{R–I} + \\text{R’–I} + \\text{H}_2\\text{O}$ (phenol never converts)'],
            ],
          },
        ],
        examTraps: [
          {
            title: '#1 CBSE Exam Trap: Williamson Synthesis 3° Halide Failure & Anisole + Excess HI',
            warning:
              'Never pair a $3^\\circ$ halide ($(\\text{CH}_3)_3\\text{C–Br}$) with an alkoxide base ($\\text{CH}_3\\text{ONa}$)—$\\text{E}2$ elimination yields 2-methylpropene instead of ether. Also remember: even with excess hot $\\text{HI}$, phenol formed from anisole NEVER converts into iodobenzene because the $\\text{C}_{\\text{aryl}}\\text{–O}$ bond has partial double-bond character.',
          },
        ],
      },
    ],
    deepDives: [
      {
        title: 'Mechanism 1: Acid-Catalysed Hydration of Ethene to Ethanol (3 Steps)',
        tag: 'MANDATORY BOARD MECHANISM',
        explanation:
          'Acid-catalysed addition of water to ethene proceeds in three reversible steps: Step 1 involves electrophilic attack of hydronium ion ($\\text{H}_3\\text{O}^+$) on the $\\pi$-bond of ethene to generate a carbocation; Step 2 is the nucleophilic attack of a water molecule on the carbocation to form a protonated alcohol (ethyl oxonium ion); Step 3 is fast deprotonation by water to regenerate the $\\text{H}_3\\text{O}^+$ catalyst and yield ethanol.',
        equations: [
          '\\text{Step 1 (Protonation): } \\text{CH}_2\\text{=CH}_2 + \\text{H}_3\\text{O}^+ \\longrightarrow \\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O}',
          '\\text{Step 2 (Nucleophilic Attack): } \\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\ddot{\\text{O}}: \\longrightarrow \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2',
          '\\text{Step 3 (Deprotonation): } \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2 + \\text{H}_2\\text{O} \\longrightarrow \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{H}_3\\text{O}^+',
        ],
        keyTakeaway:
          'For unsymmetrical alkenes like propene, Step 1 selectively produces the more stable $2^\\circ$ isopropyl carbocation, explaining Markovnikov addition.',
      },
      {
        title: 'Mechanism 2: Acid-Catalysed Dehydration of Ethanol to Ethene at 443 K (3 Steps)',
        tag: 'MANDATORY BOARD MECHANISM',
        explanation:
          'Heating ethanol with concentrated $\\text{H}_2\\text{SO}_4$ at $443\\text{ K}$ eliminates water via three steps: Step 1 is rapid protonation of ethanol to form the protonated alcohol (ethyl oxonium ion), converting poor leaving group $-\\text{OH}$ into excellent leaving group $\\text{H}_2\\text{O}$; Step 2 is the slow rate-determining cleavage of the $\\text{C–O}$ bond to yield the ethyl carbocation; Step 3 is rapid elimination of a $\\beta$-proton to form ethene and regenerate $\\text{H}^+$.',
        equations: [
          '\\text{Step 1 (Fast Protonation): } \\text{CH}_3\\text{CH}_2\\ddot{\\text{O}}\\text{H} + \\text{H}^+ \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2',
          '\\text{Step 2 (Slow, RDS): } \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2 \\xrightarrow{\\text{Slow}} \\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O}',
          '\\text{Step 3 (Fast Deprotonation): } \\text{H–CH}_2\\text{–}\\overset{+}{\\text{C}}\\text{H}_2 \\xrightarrow{\\text{Fast}} \\text{CH}_2\\text{=CH}_2 + \\text{H}^+',
        ],
        keyTakeaway:
          'Because Step 2 generates a carbocation, ease of alcohol dehydration follows carbocation stability: $3^\\circ > 2^\\circ > 1^\\circ$.',
      },
      {
        title: 'Mechanism 3: Acid-Catalysed Formation of Ethoxyethane from Ethanol at 413 K (Sₙ2)',
        tag: 'MANDATORY BOARD MECHANISM',
        explanation:
          'At the lower temperature of $413\\text{ K}$ with excess ethanol, intermolecular nucleophilic substitution ($\\text{S}_\\text{N}2$) outcompetes elimination: Step 1 protonates one ethanol molecule to ethyl oxonium ion; Step 2 is backside $\\text{S}_\\text{N}2$ nucleophilic attack by a second neutral ethanol molecule displacing $\\text{H}_2\\text{O}$ to yield protonated diethyl ether; Step 3 removes $\\text{H}^+$ to produce ethoxyethane and regenerate the acid catalyst.',
        equations: [
          '\\text{Step 1 (Protonation): } \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{H}^+ \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2',
          '\\text{Step 2 (S}_\\text{N}\\text{2 Attack): } \\text{CH}_3\\text{CH}_2\\ddot{\\text{O}}\\text{H} + \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2 \\xrightarrow{413\\text{ K}} \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}(\\text{H})\\text{–CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}',
          '\\text{Step 3 (Deprotonation): } \\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}(\\text{H})\\text{–CH}_2\\text{CH}_3 \\longrightarrow \\text{CH}_3\\text{CH}_2\\text{–O–CH}_2\\text{CH}_3 + \\text{H}^+',
        ],
        keyTakeaway:
          'This bimolecular $\\text{S}_\\text{N}2$ route succeeds only for unhindered $1^\\circ$ alcohols; $2^\\circ$ and $3^\\circ$ alcohols suffer steric hindrance and eliminate to alkenes instead.',
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class XII Board · Chapter 7 Last-Night Revision Sheet',
      tabLabel: 'Ch 7 Quick Recall',
      boardStyle: true,
      snapshot: [
        'Acid-catalysed hydration gives Markovnikov alcohols; Hydroboration–Oxidation ($\\text{BH}_3/\\text{THF}, \\text{H}_2\\text{O}_2/\\text{OH}^-$) gives Anti-Markovnikov alcohols.',
        'Cumene Process oxidises isopropylbenzene with $\\text{O}_2$ then hydrolyses with $\\text{H}^+/\\text{H}_2\\text{O}$ to yield Phenol + Acetone.',
        'Phenol ($\\text{p}K_a \\approx 10$) is far more acidic than ethanol ($\\text{p}K_a \\approx 16$) because phenoxide ion delocalises negative charge onto ortho/para carbons.',
        'o-Nitrophenol has intramolecular H-bonding (steam volatile), whereas p-nitrophenol has intermolecular H-bonding (higher b.p.).',
        'Lucas Test ($\\text{Conc. HCl} + \\text{anhyd. ZnCl}_2$): $3^\\circ$ immediate turbidity, $2^\\circ$ in $5\\text{ min}$, $1^\\circ$ no turbidity at room temp.',
        'Williamson synthesis needs a $1^\\circ$ alkyl halide; $\\text{HI}$ cleavage gives $\\text{R}_{\\text{smaller}}\\text{I}$ ($\\text{S}_\\text{N}2$), $\\text{R}_{3^\\circ/\\text{benzyl}}\\text{I}$ ($\\text{S}_\\text{N}1$), and Phenol + $\\text{CH}_3\\text{I}$ for anisole.',
      ],
      definitions: [
        {
          term: 'Hydroboration–Oxidation',
          text: 'Two-step alkene hydration using $\\text{BH}_3/\\text{THF}$ followed by alkaline $\\text{H}_2\\text{O}_2$ that gives net Anti-Markovnikov alcohol with zero carbocation rearrangement.',
        },
        {
          term: 'Lucas Reagent',
          text: 'Equimolar mixture of concentrated $\\text{HCl}$ and anhydrous $\\text{ZnCl}_2$ used to distinguish $1^\\circ$, $2^\\circ$, and $3^\\circ$ alcohols by rate of turbidity formation.',
        },
        {
          term: 'Kolbe’s Reaction',
          text: 'Reaction of sodium phenoxide with $\\text{CO}_2$ followed by acidification to produce 2-hydroxybenzoic acid (salicylic acid).',
        },
        {
          term: 'Reimer–Tiemann Reaction',
          text: 'Formylation of phenol with $\\text{CHCl}_3$ and aqueous $\\text{NaOH}$ (via dichlorocarbene) followed by acidification to yield salicylaldehyde.',
        },
        {
          term: 'Williamson Ether Synthesis',
          text: 'Nucleophilic substitution ($\\text{S}_\\text{N}2$) of a $1^\\circ$ alkyl halide by a sodium alkoxide or phenoxide to synthesise symmetrical or unsymmetrical ethers.',
        },
      ],
      formulas: [
        {
          label: 'Cumene Process',
          latex: '\\text{Cumene} \\xrightarrow{\\text{O}_2} \\text{Cumene Hydroperoxide} \\xrightarrow{\\text{H}^+/\\text{H}_2\\text{O}} \\text{Phenol} + \\text{Acetone}',
          note: 'Industrial phenol synthesis',
        },
        {
          label: 'Ethanol Dehydration Fork',
          latex: '\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2\\quad ;\\quad \\xrightarrow{413\\text{ K}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5',
          note: 'Temperature-controlled selectivity',
        },
        {
          label: 'Williamson Ether Synthesis',
          latex: '(\\text{CH}_3)_3\\text{C–ONa} + \\text{CH}_3\\text{Br} \\longrightarrow (\\text{CH}_3)_3\\text{C–O–CH}_3 + \\text{NaBr}',
          note: 'Always choose 1° halide!',
        },
        {
          label: 'Anisole Cleavage with HI',
          latex: '\\text{C}_6\\text{H}_5\\text{OCH}_3 + \\text{HI} \\xrightarrow{373\\text{ K}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{I}',
          note: 'Aryl C–O bond never breaks',
        },
      ],
      comparisonTable: {
        title: 'Rapid Named Reaction & Reagent Cue Sheet',
        columns: ['Reagent', 'Substrate', 'Product', 'Mechanism / Rule'],
        rows: [
          ['$\\text{Cu}, 573\\text{ K}$', '$1^\\circ / 2^\\circ / 3^\\circ$ Alcohol', 'Aldehyde / Ketone / Alkene', '$3^\\circ$ dehydrates!'],
          ['PCC in $\\text{CH}_2\\text{Cl}_2$', '$1^\\circ$ Alcohol', 'Aldehyde only', 'No over-oxidation to acid'],
          ['$\\text{Br}_2 / \\text{CS}_2\\ (273\\text{ K})$', 'Phenol', 'p-Bromophenol (major)', 'Non-polar solvent'],
          ['$\\text{Br}_2$ water', 'Phenol', '2,4,6-Tribromophenol', 'White precipitate'],
          ['$\\text{CHCl}_3 + \\text{NaOH}, \\text{H}^+$', 'Phenol', 'Salicylaldehyde', 'Reimer–Tiemann'],
          ['$\\text{NaOH}, \\text{CO}_2, \\text{H}^+$', 'Phenol', 'Salicylic acid', 'Kolbe’s reaction'],
        ],
      },
      examPointers: [
        {
          title: 'Draw All Three Steps in Board Mechanisms',
          detail: 'Never skip the protonated oxonium intermediate or the final deprotonation step regenerating $\\text{H}^+$/$\\text{H}_3\\text{O}^+$.',
        },
        {
          title: 'Spot the 3° Halide Williamson Trap Instantly',
          detail: 'Whenever you see $(\\text{CH}_3)_3\\text{C–Br} + \\text{CH}_3\\text{ONa}$, write 2-methylpropene ($\\text{E}2$), never ether.',
        },
        {
          title: 'Check for 3° or Benzyl Carbon in HI Cleavage',
          detail: 'If either side of an ether is $3^\\circ$ or benzylic, switch immediately from $\\text{S}_\\text{N}2$ to $\\text{S}_\\text{N}1$ so the $3^\\circ$/benzyl carbon takes $\\text{I}^-$.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-7-q1',
        questionNumber: 'NCERT EXERCISE 7.11 & 7.12',
        badgeTag: '★ CBSE Most Repeated · 3-Mark Mechanisms',
        question:
          'Write the mechanism of (a) acid-catalysed hydration of ethene to yield ethanol, and (b) acid-catalysed dehydration of ethanol to yield ethene at $443\\text{ K}$.',
        solutionSteps: [
          '(a) Hydration of Ethene — Step 1 (Protonation): $\\text{H}_3\\text{O}^+$ transfers a proton to the $\\pi$-bond of ethene forming the ethyl carbocation ($\\text{CH}_3\\text{CH}_2^+$).',
          'Step 2 (Nucleophilic Attack): A neutral water molecule attacks the carbocation using its lone pair to form ethyl oxonium ion ($\\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2$).',
          'Step 3 (Deprotonation): Another water molecule removes a proton to yield ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and regenerate $\\text{H}_3\\text{O}^+$.',
          '(b) Dehydration at $443\\text{ K}$ — Step 1: Fast protonation of ethanol to ethyl oxonium ion ($\\text{CH}_3\\text{CH}_2\\text{–}\\overset{+}{\\text{O}}\\text{H}_2$). Step 2 (RDS): Slow loss of $\\text{H}_2\\text{O}$ forms ethyl carbocation ($\\text{CH}_3\\text{CH}_2^+$). Step 3: Fast elimination of a $\\beta$-proton gives ethene ($\\text{CH}_2\\text{=CH}_2$) + $\\text{H}^+$.',
        ],
        equation:
          '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightleftharpoons{\\text{H}^+} \\text{CH}_3\\text{CH}_2\\overset{+}{\\text{O}}\\text{H}_2 \\xrightarrow{\\text{Slow, } -\\text{H}_2\\text{O}} \\text{CH}_3\\overset{+}{\\text{C}}\\text{H}_2 \\xrightarrow{-\\text{H}^+} \\text{CH}_2\\text{=CH}_2',
      },
      {
        id: 'c12-7-q2',
        questionNumber: 'NCERT EXERCISE 7.15',
        badgeTag: '★ CBSE Most Repeated · Acidity Give Reason',
        question:
          'Explain why ortho-nitrophenol is more acidic than ortho-methoxyphenol.',
        solutionSteps: [
          'In ortho-nitrophenol, the nitro group ($-\\text{NO}_2$) is a powerful electron-withdrawing group exerting both $-M$ (resonance) and $-I$ (inductive) effects.',
          'This withdraws electron density from the benzene ring and disperses the negative charge of the ortho-nitrophenoxide ion, strongly stabilising the conjugate base and facilitating $\\text{H}^+$ release.',
          'In contrast, the methoxy group ($-\\text{OCH}_3$) in ortho-methoxyphenol exerts a strong electron-releasing $+M$ effect that outweighs its weak $-I$ effect, intensifying negative charge on the phenoxide ion and destabilising it.',
          'Hence, ortho-nitrophenol ($\\text{p}K_a \\approx 7.2$) is significantly more acidic than ortho-methoxyphenol ($\\text{p}K_a \\approx 9.98$).',
        ],
        equation:
          'o\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–OH}\\ (\\text{EWG: } -M, -I) \\ >\\ o\\text{-CH}_3\\text{O–C}_6\\text{H}_4\\text{–OH}\\ (\\text{EDG: } +M)',
      },
      {
        id: 'c12-7-q3',
        questionNumber: 'NCERT EXERCISE 7.16',
        badgeTag: '★ CBSE Most Repeated · Ring Activation',
        question:
          'Explain how the $-\\text{OH}$ group attached to a carbon of a benzene ring activates it towards electrophilic substitution.',
        solutionSteps: [
          'The oxygen atom of the $-\\text{OH}$ group possesses two lone pairs of electrons conjugated with the $\\pi$-electron system of the benzene ring.',
          'Through $+M$ (resonance) electron donation, lone-pair electron density shifts into the aromatic ring, generating negative charge specifically at the two ortho positions and the para position in the canonical resonance structures.',
          'Although oxygen exerts a weak $-I$ effect, its $+M$ resonance donation strongly dominates, increasing overall $\\pi$-electron density on the ring.',
          'Consequently, electrophiles attack the electron-rich ortho and para positions rapidly even under mild conditions without a Lewis acid catalyst.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{–}\\ddot{\\text{O}}\\text{H} \\longleftrightarrow \\text{Resonance forms with } \\delta^-\\text{ at } o\\text{- and } p\\text{-ring carbons}',
      },
      {
        id: 'c12-7-q4',
        questionNumber: 'NCERT EXERCISE 7.17',
        badgeTag: '★ CBSE Most Repeated · Named Reactions',
        question:
          'Give equations of the following reactions: (i) Oxidation of propan-1-ol with alkaline $\\text{KMnO}_4$, (ii) Bromine in $\\text{CS}_2$ with phenol, (iii) Dilute $\\text{HNO}_3$ with phenol, and (iv) Treating phenol with chloroform in presence of aqueous $\\text{NaOH}$.',
        solutionSteps: [
          '(i) Alkaline $\\text{KMnO}_4$ followed by acidification oxidises primary alcohol propan-1-ol completely to propanoic acid: $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH} \\xrightarrow{(i)\\ \\text{Alk. KMnO}_4,\\ (ii)\\ \\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{COOH}$.',
          '(ii) Phenol with $\\text{Br}_2$ in non-polar $\\text{CS}_2$ at $273\\text{ K}$ undergoes monobromination to yield p-bromophenol (major) and o-bromophenol (minor).',
          '(iii) Phenol with dilute $\\text{HNO}_3$ at $298\\text{ K}$ yields a mixture of o-nitrophenol and p-nitrophenol.',
          '(iv) Reimer–Tiemann reaction: Phenol with $\\text{CHCl}_3$ and aqueous $\\text{NaOH}$ at $340\\text{ K}$ followed by acidification forms salicylaldehyde ($2$-hydroxybenzaldehyde).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{OH} + \\text{CHCl}_3 + \\text{aq. NaOH} \\xrightarrow{(i)\\ 340\\text{ K}\\quad (ii)\\ \\text{H}^+} o\\text{-HO–C}_6\\text{H}_4\\text{–CHO}',
      },
      {
        id: 'c12-7-q5',
        questionNumber: 'NCERT EXAMPLE 7.6 & INTEXT 7.11',
        badgeTag: '★ CBSE Most Repeated · Williamson Choice',
        question:
          'Write the reaction and explain the choice of appropriate reagents to prepare tert-butyl ethyl ether by Williamson ether synthesis. Why does the reversed pair fail?',
        solutionSteps: [
          'Williamson synthesis proceeds via a bimolecular $\\text{S}_\\text{N}2$ mechanism and therefore requires an unhindered primary ($1^\\circ$) alkyl halide.',
          'Correct reagent pair: React sodium tert-butoxide ($(\\text{CH}_3)_3\\text{C–ONa}$) with primary ethyl bromide ($\\text{CH}_3\\text{CH}_2\\text{Br}$) to obtain tert-butyl ethyl ether ($(\\text{CH}_3)_3\\text{C–O–CH}_2\\text{CH}_3$) in high yield.',
          'Why reversed pair fails: Reacting tertiary tert-butyl bromide ($(\\text{CH}_3)_3\\text{C–Br}$) with strong base sodium ethoxide ($\\text{C}_2\\text{H}_5\\text{ONa}$) suffers severe steric hindrance against backside attack, so $\\text{E}2$ elimination dominates completely to produce 2-methylpropene ($(\\text{CH}_3)_2\\text{C=CH}_2$) and ethanol.',
        ],
        equation:
          '(\\text{CH}_3)_3\\text{C–ONa} + \\text{C}_2\\text{H}_5\\text{Br} \\xrightarrow{\\text{S}_\\text{N}2} (\\text{CH}_3)_3\\text{C–O–C}_2\\text{H}_5 + \\text{NaBr}',
      },
      {
        id: 'c12-7-q6',
        questionNumber: 'NCERT EXAMPLE 7.7 & EXERCISE 7.28',
        badgeTag: '★ CBSE Most Repeated · HI Cleavage & Steam Volatility',
        question:
          '(a) Predict the products of $\\text{HI}$ cleavage of (i) $\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3)\\text{CH}_2\\text{–O–CH}_2\\text{CH}_3$ and (ii) $(\\text{CH}_3)_3\\text{C–O–CH}_3$. (b) Why is o-nitrophenol steam volatile whereas p-nitrophenol is not?',
        solutionSteps: [
          '(a)(i) Both groups attached to oxygen are $1^\\circ$ alkyl groups, so cleavage follows $\\text{S}_\\text{N}2$. The iodide ion attacks the smaller ethyl group to yield ethyl iodide ($\\text{C}_2\\text{H}_5\\text{I}$) + $2$-methylbutan-1-ol.',
          '(a)(ii) Because one side is a $3^\\circ$ tert-butyl group, cleavage follows $\\text{S}_\\text{N}1$ through the stable tert-butyl carbocation ($(\\text{CH}_3)_3\\text{C}^+$). Thus the $3^\\circ$ carbon captures $\\text{I}^-$ to yield tert-butyl iodide ($(\\text{CH}_3)_3\\text{C–I}$) + methanol ($\\text{CH}_3\\text{OH}$).',
          '(b) Ortho-nitrophenol forms intramolecular H-bonding (chelate ring) and remains a discrete volatile monomer, whereas para-nitrophenol forms intermolecular H-bonding linking molecules into associated aggregates with a higher boiling point.',
        ],
        equation:
          '(\\text{CH}_3)_3\\text{C–O–CH}_3 + \\text{HI} \\xrightarrow{\\text{S}_\\text{N}1} (\\text{CH}_3)_3\\text{C–I} + \\text{CH}_3\\text{OH}',
      },
      {
        id: 'c12-7-q7',
        questionNumber: 'NCERT EXERCISE 7.20',
        badgeTag: '★ CBSE Most Repeated · 4 Board Conversions',
        question:
          'How are the following conversions carried out? (i) Propene $\\to$ Propan-2-ol, (ii) Benzyl chloride $\\to$ Benzyl alcohol, (iii) Ethyl magnesium chloride $\\to$ Propan-1-ol, (iv) Methyl magnesium bromide $\\to$ 2-Methylpropan-2-ol.',
        solutionSteps: [
          '(i) Acid-catalysed hydration (Markovnikov): $\\text{CH}_3\\text{CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{CH(OH)CH}_3$.',
          '(ii) Aqueous alkaline hydrolysis: $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} + \\text{aq. NaOH} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{NaCl}$.',
          '(iii) Grignard + Methanal ($1^\\circ$ alcohol): $\\text{C}_2\\text{H}_5\\text{MgCl} + \\text{HCHO} \\xrightarrow{\\text{Dry ether}} \\text{C}_2\\text{H}_5\\text{CH}_2\\text{OMgCl} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$.',
          '(iv) Grignard + Propanone ($3^\\circ$ alcohol): $\\text{CH}_3\\text{MgBr} + \\text{CH}_3\\text{COCH}_3 \\xrightarrow{(i)\\ \\text{Dry ether},\\ (ii)\\ \\text{H}_3\\text{O}^+} (\\text{CH}_3)_3\\text{C–OH}$.',
        ],
        equation:
          '\\text{CH}_3\\text{MgBr} + \\text{CH}_3\\text{COCH}_3 \\xrightarrow{(i)\\ \\text{Dry ether}\\quad (ii)\\ \\text{H}_3\\text{O}^+} (\\text{CH}_3)_3\\text{C–OH}',
      },
      {
        id: 'c12-7-q8',
        questionNumber: 'NCERT EXERCISE 7.23 & 7.29',
        badgeTag: '★ CBSE Most Repeated · Solvent Control & Ether Prep',
        question:
          '(a) Give the equations for preparing 1-propoxypropane and ethoxybenzene via Williamson synthesis. (b) Explain why bromination of phenol in $\\text{CS}_2$ gives monobromophenol whereas bromine water gives 2,4,6-tribromophenol.',
        solutionSteps: [
          '(a) 1-Propoxypropane: React sodium propoxide with $1$-bromopropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{ONa} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\to \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OCH}_2\\text{CH}_2\\text{CH}_3 + \\text{NaBr}$).',
          '(a) Ethoxybenzene (Phenetole): React sodium phenoxide with bromoethane ($\\text{C}_6\\text{H}_5\\text{ONa} + \\text{C}_2\\text{H}_5\\text{Br} \\to \\text{C}_6\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{NaBr}$). Never use bromobenzene + sodium ethoxide!',
          '(b) In polar water, phenol ionises to the phenoxide ion ($\\text{C}_6\\text{H}_5\\text{O}^-$), whose negatively charged oxygen activates the ring so intensely that all three ortho/para sites brominate instantly to give a white precipitate of 2,4,6-tribromophenol.',
          'In low-polarity $\\text{CS}_2$ at $273\\text{ K}$, phenol remains unionised (much weaker activation than phenoxide) and $\\text{Br}_2$ polarisation is reduced, stopping cleanly at p-bromophenol (major).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{ONa} + \\text{C}_2\\text{H}_5\\text{Br} \\xrightarrow{\\text{S}_\\text{N}2} \\text{C}_6\\text{H}_5\\text{–O–C}_2\\text{H}_5 + \\text{NaBr}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-7-cbq1',
        code: 'CBSE · XII-07 · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        scenario:
          'Assertion (A): Phenol ($\\text{p}K_a \\approx 10$) is a much stronger acid than ethanol ($\\text{p}K_a \\approx 16$). Reason (R): The phenoxide ion formed after proton loss is stabilised by resonance delocalisation of negative charge over the benzene ring, whereas the ethoxide ion is destabilised by the $+I$ effect of the ethyl group.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Phenol has $\\text{p}K_a \\approx 10$ while ethanol has $\\text{p}K_a \\approx 16$, making phenol roughly $10^6$ times more acidic — TRUE.',
          'Verify Reason (R): In phenoxide ion ($\\text{C}_6\\text{H}_5\\text{O}^-$), negative charge spreads over oxygen and the ortho/para ring carbons (no charge separation), whereas in $\\text{C}_2\\text{H}_5\\text{O}^-$ the negative charge is trapped on oxygen and intensified by the $+I$ ethyl group — TRUE.',
          'Check causal link: Greater conjugate-base stability directly drives higher proton dissociation, so R correctly explains A.',
        ],
        finalAnswer: 'Option (A): Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-7-cbq2',
        code: 'CBSE · XII-07 · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        scenario:
          'Assertion (A): Reaction of tert-butyl bromide ($(\\text{CH}_3)_3\\text{C–Br}$) with sodium methoxide ($\\text{CH}_3\\text{ONa}$) produces tert-butyl methyl ether as the major product. Reason (R): Tertiary alkyl halides undergo rapid $\\text{E}2$ elimination with strong alkoxide bases to yield alkenes.',
        question:
          'Select the correct option: (A) Both A and R are true and R explains A; (B) Both A and R are true but R does not explain A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Evaluate Assertion (A): Reacting a $3^\\circ$ alkyl halide ($(\\text{CH}_3)_3\\text{C–Br}$) with strong base $\\text{CH}_3\\text{ONa}$ fails to give an ether because backside $\\text{S}_\\text{N}2$ attack is sterically blocked; instead, 2-methylpropene is the major product — Assertion (A) is FALSE.',
          'Evaluate Reason (R): Tertiary alkyl halides readily undergo $\\text{E}2$ dehydrohalogenation with strong alkoxide bases to yield alkenes — Reason (R) is TRUE.',
          'To obtain tert-butyl methyl ether, one must react $(\\text{CH}_3)_3\\text{C–ONa}$ with $1^\\circ$ $\\text{CH}_3\\text{Br}$.',
        ],
        finalAnswer: 'Option (D): Assertion (A) is false, but Reason (R) is true.',
      },
      {
        id: 'c12-7-cbq3',
        code: 'CBSE · XII-07 · Q3 · ACIDITY ORDER RANKING',
        questionType: 'Give Reason',
        scenario:
          'You are given six hydroxy compounds: Propan-1-ol, 2,4,6-Trinitrophenol, 3-Nitrophenol, 3,5-Dinitrophenol, Phenol, and 4-Methylphenol.',
        question:
          'Arrange these six compounds in increasing order of acidic strength and justify the relative placement of each group.',
        stepByStepAnalysis: [
          'Weakest acid: Propan-1-ol is an aliphatic alcohol lacking resonance stabilisation of its alkoxide ion ($\\text{p}K_a \\approx 16$).',
          'Next is 4-Methylphenol (p-cresol): the electron-releasing $-\\text{CH}_3$ group ($+I$ and hyperconjugation) destabilises the phenoxide ion relative to unsubstituted phenol.',
          'Next is Phenol, followed by electron-withdrawing nitrophenols: 3-Nitrophenol (one $-\\text{NO}_2$ exerts $-I$ at meta) < 3,5-Dinitrophenol (two meta $-\\text{NO}_2$ groups double the $-I$ withdrawal).',
          'Strongest acid: 2,4,6-Trinitrophenol (Picric acid) has three $-\\text{NO}_2$ groups at ortho and para positions exerting massive $-M$ and $-I$ stabilisation on the phenoxide ion ($\\text{p}K_a = 0.71$).',
        ],
        finalAnswer:
          'Increasing acidity: Propan-1-ol < 4-Methylphenol < Phenol < 3-Nitrophenol < 3,5-Dinitrophenol < 2,4,6-Trinitrophenol.',
      },
      {
        id: 'c12-7-cbq4',
        code: 'CBSE · XII-07 · Q4 · COMPLETE THE REACTIONS',
        questionType: 'Organic Identification',
        scenario:
          'Write the major organic product(s) for each of the following three CBSE board transformations: (i) Cumene $\\xrightarrow{(1)\\ \\text{O}_2\\quad (2)\\ \\text{H}^+/\\text{H}_2\\text{O}} ?$ (ii) Phenol $+ \\text{Zn dust} \\xrightarrow{\\Delta} ?$ (iii) Anisole $+ \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} ?$',
        question:
          'Identify all products with IUPAC names and explain the regioselectivity in reaction (iii).',
        stepByStepAnalysis: [
          '(i) Cumene Process: Isopropylbenzene oxidises to cumene hydroperoxide, which cleaves with dilute aqueous acid into Phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) and Propanone / Acetone ($\\text{CH}_3\\text{COCH}_3$).',
          '(ii) Zinc Dust Distillation: Heating phenol with zinc dust reduces it directly to Benzene ($\\text{C}_6\\text{H}_6$) + $\\text{ZnO}$.',
          '(iii) Friedel–Crafts Acylation of Anisole: The $-\\text{OCH}_3$ group is ortho/para-directing and activating. Because the ortho site is sterically hindered, para-substitution dominates to yield 4-Methoxyacetophenone (major) along with minor 2-Methoxyacetophenone.',
        ],
        finalAnswer:
          '(i) Phenol + Propanone (Acetone); (ii) Benzene + $\\text{ZnO}$; (iii) 4-Methoxyacetophenone (major) + 2-Methoxyacetophenone (minor).',
      },
      {
        id: 'c12-7-cbq5',
        code: 'CBSE · XII-07 · Q5 · CASE-BASED HI CLEAVAGE & WILLIAMSON',
        questionType: 'Case-Based',
        scenario:
          'A chemistry lab investigates the synthesis and $\\text{HI}$ cleavage ($373\\text{ K}$) of two unsymmetrical ethers: Ether X is Anisole ($\\text{C}_6\\text{H}_5\\text{–O–CH}_3$) and Ether Y is Benzyl ethyl ether ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{–O–CH}_2\\text{CH}_3$).',
        question:
          '(a) Write the products when Ether X and Ether Y are each treated with one equivalent of conc. $\\text{HI}$ at $373\\text{ K}$, naming the mechanism ($\\text{S}_\\text{N}1$ or $\\text{S}_\\text{N}2$) for each. (b) State the preferred Williamson reagent pair for preparing Ether X.',
        stepByStepAnalysis: [
          '(a) Ether X (Anisole + $\\text{HI}$): The $\\text{C}_{\\text{aryl}}\\text{–O}$ bond has partial double-bond character due to resonance and $sp^2$ carbon hybridisation, so it cannot cleave. $\\text{I}^-$ attacks the methyl carbon via $\\text{S}_\\text{N}2$ to yield Phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) + Iodomethane ($\\text{CH}_3\\text{I}$).',
          '(a) Ether Y (Benzyl ethyl ether + $\\text{HI}$): Protonation followed by heterolysis forms the highly resonance-stabilised benzyl carbocation ($\\text{C}_6\\text{H}_5\\text{CH}_2^+$). Hence cleavage follows $\\text{S}_\\text{N}1$, giving Benzyl iodide ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{I}$) + Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$).',
          '(b) Williamson synthesis of Anisole: React sodium phenoxide ($\\text{C}_6\\text{H}_5\\text{ONa}$) with iodomethane ($\\text{CH}_3\\text{I}$). Bromobenzene + $\\text{CH}_3\\text{ONa}$ does not react.',
        ],
        finalAnswer:
          '(a) Ether X $\\to$ Phenol + $\\text{CH}_3\\text{I}$ ($\\text{S}_\\text{N}2$); Ether Y $\\to$ $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{I}$ + $\\text{C}_2\\text{H}_5\\text{OH}$ ($\\text{S}_\\text{N}1$). (b) $\\text{C}_6\\text{H}_5\\text{ONa} + \\text{CH}_3\\text{I}$.',
      },
      {
        id: 'c12-7-cbq6',
        code: 'CBSE · XII-07 · Q6 · 3-MARK ORGANIC IDENTIFICATION',
        questionType: 'Organic Identification',
        scenario:
          'Two isomeric alcohols $A$ and $C$ share the molecular formula $\\text{C}_4\\text{H}_{10}\\text{O}$. With Lucas reagent, $A$ produces turbidity after $5\\text{ minutes}$ and yields a ketone $B$ ($\\text{C}_4\\text{H}_8\\text{O}$) when passed over heated copper at $573\\text{ K}$. Isomer $C$ gives immediate turbidity with Lucas reagent and produces an alkene $D$ ($\\text{C}_4\\text{H}_8$) over heated copper at $573\\text{ K}$.',
        question:
          'Identify compounds $A$, $B$, $C$, and $D$ with their IUPAC names and write the balanced chemical reactions over heated copper at $573\\text{ K}$.',
        stepByStepAnalysis: [
          'Molecular formula $\\text{C}_4\\text{H}_{10}\\text{O}$ corresponds to saturated acyclic butanols.',
          'Compound $A$ gives turbidity in $5\\text{ minutes}$ with Lucas reagent and dehydrogenates to a ketone $B$ over $\\text{Cu}/573\\text{ K}$: therefore $A$ is a $2^\\circ$ alcohol, Butan-2-ol ($\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3$), and $B$ is Butan-2-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$).',
          'Compound $C$ gives immediate turbidity with Lucas reagent and dehydrates to an alkene $D$ over $\\text{Cu}/573\\text{ K}$ (lacking an $\\alpha$-hydrogen): therefore $C$ is a $3^\\circ$ alcohol, 2-Methylpropan-2-ol ($(\\text{CH}_3)_3\\text{C–OH}$), and $D$ is 2-Methylpropene ($(\\text{CH}_3)_2\\text{C=CH}_2$).',
          'Equations: $\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3 \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} \\text{CH}_3\\text{COCH}_2\\text{CH}_3 + \\text{H}_2$; $(\\text{CH}_3)_3\\text{C–OH} \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} (\\text{CH}_3)_2\\text{C=CH}_2 + \\text{H}_2\\text{O}$.',
        ],
        finalAnswer:
          '$A$ = Butan-2-ol, $B$ = Butan-2-one, $C$ = 2-Methylpropan-2-ol, and $D$ = 2-Methylpropene.',
      },
    ],
  },
  {
    id: 'c12-ch8',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 8,
    title: 'Aldehydes, Ketones and Carboxylic Acids',
    subtitle:
      'Rosenmund, Stephen & Etard syntheses, Clemmensen vs. Wolff–Kishner, Aldol vs. Cannizzaro, Master Distinguishing Tests Vault, HVZ & carboxylic acid acidity',
    accessionCode: 'ACC. XII.08 · CARBONYL CHEMISTRY',
    linkedSpecimenId: 'titration-lab',
    diagramType: 'nucleophilic-addition-carbonyl',
    headerMeta: [
      'CBSE Weightage: 8 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'Named Reactions & Distinguishing Tests Vault',
    ],
    curatorialLead:
      'The $sp^2$ planar carbonyl carbon sits at the centre of organic synthesis. Lower steric crowding and weaker $+I$ electron donation make aldehydes outpace ketones in nucleophilic addition, $\\alpha$-hydrogens unlock Aldol carbon–carbon bond formation, and equivalent carboxylate resonance elevates carboxylic acids far above phenols in acidic strength.',
    examKeywords: [
      'Rosenmund Reduction',
      'Stephen Reaction',
      'DIBAL-H',
      'Etard Reaction',
      'Gattermann–Koch Reaction',
      'Friedel–Crafts Acylation',
      'Nucleophilic Addition',
      '2,4-DNP Test',
      'Semicarbazone',
      'Clemmensen Reduction',
      'Wolff–Kishner Reduction',
      'Aldol Condensation',
      'Cross Aldol',
      'Cannizzaro Reaction',
      'Tollens’ Reagent',
      'Fehling’s Solution',
      'Iodoform Test',
      'Sodium Bicarbonate Test',
      'Equivalent Resonance',
      'Cyclic Dimer',
      'Hell–Volhard–Zelinsky (HVZ)',
      'Soda Lime Decarboxylation',
    ],
    confusedTermPairs: [
      {
        termA: 'Aldol Condensation (Has α-H + Dil. NaOH)',
        termB: 'Cannizzaro Reaction (No α-H + Conc. NaOH)',
        distinction:
          'Carbonyls containing at least one $\\alpha$-hydrogen ($\\text{CH}_3\\text{CHO}, \\text{CH}_3\\text{COCH}_3$) undergo Aldol condensation in dilute alkali to form $\\beta$-hydroxy carbonyls ($\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyls). Aldehydes without $\\alpha$-H ($\\text{HCHO}, \\text{C}_6\\text{H}_5\\text{CHO}$) disproportionate in concentrated alkali to an alcohol plus carboxylate salt.',
      },
      {
        termA: 'Tollens’ Test (All Aldehydes)',
        termB: 'Fehling’s Test (Aliphatic Aldehydes Only)',
        distinction:
          'Tollens’ reagent ($[\\text{Ag(NH}_3)_2]^+$) gives a silver mirror with both aliphatic and aromatic aldehydes (including benzaldehyde), whereas Fehling’s solution gives reddish-brown $\\text{Cu}_2\\text{O}$ precipitate ONLY with aliphatic aldehydes—benzaldehyde and ketones fail Fehling’s test.',
      },
      {
        termA: 'Clemmensen Reduction (Zn–Hg / Conc. HCl)',
        termB: 'Wolff–Kishner Reduction (NH₂NH₂, KOH / Glycol)',
        distinction:
          'Both reduce $>\\text{C=O} \\to >\\text{CH}_2$. Use Clemmensen for base-sensitive substrates and Wolff–Kishner for acid-sensitive substrates (e.g. molecules containing $-\\text{OH}$ or double bonds that acid would dehydrate or protonate).',
      },
      {
        termA: 'Carboxylate Ion (Equivalent Resonance, pKₐ ≈ 4.7)',
        termB: 'Phenoxide Ion (Non-Equivalent Resonance, pKₐ ≈ 10)',
        distinction:
          'Carboxylate ion shares its negative charge equally across two highly electronegative oxygen atoms in two equivalent structures, whereas phenoxide puts negative charge on less electronegative ring carbons; thus $\\text{RCOOH}$ reacts briskly with $\\text{NaHCO}_3$ while phenol does not.',
      },
    ],
    examinerChecklist: [
      'In every distinguishing-test question, name the reagent, write the exact positive observation (silver mirror, reddish-brown $\\text{Cu}_2\\text{O}$ ppt, yellow $\\text{CHI}_3$ ppt, or brisk $\\text{CO}_2$ effervescence), AND state clearly which compound gives no reaction.',
      'Never use Fehling’s solution to identify benzaldehyde—aromatic aldehydes fail Fehling’s test; always choose Tollens’ test for benzaldehyde or Iodoform test for acetophenone/methyl ketones.',
      'Check for $\\alpha$-hydrogens immediately when you see alkali with an aldehyde: dil. $\\text{NaOH}$ + $\\alpha$-H = Aldol; conc. $\\text{NaOH}$ + zero $\\alpha$-H = Cannizzaro.',
      'In HVZ reaction, halogens substitute exclusively at the $\\alpha$-carbon ($\\text{RCH}_2\\text{COOH} \\to \\text{RCH(X)COOH}$) using $\\text{X}_2$/Red P followed by $\\text{H}_2\\text{O}$; in soda-lime decarboxylation, the alkane always loses ONE carbon atom.',
      'In 5-mark organic identification puzzles (NCERT 8.10, 8.11, 8.19), list every clue-to-functional-group deduction explicitly (2,4-DNP = carbonyl, Tollens = aldehyde, Iodoform = $\\text{CH}_3\\text{CO–}$) before writing the final balanced equations.',
    ],
    sections: [
      {
        heading: '01. Named Preparation Reactions of Aldehydes & Ketones',
        prose: [
          'Aldehydes are selectively prepared without over-oxidation to carboxylic acids using four signature CBSE named reactions. Rosenmund Reduction catalytically hydrogenates an acyl chloride ($\\text{RCOCl}$) over palladium supported on barium sulphate ($\\text{Pd–BaSO}_4$, partially poisoned to stop at the aldehyde stage)—converting benzoyl chloride cleanly into benzaldehyde.',
          'Stephen Reaction reduces nitriles ($\\text{R–CN}$) with stannous chloride and hydrochloric acid ($\\text{SnCl}_2 + \\text{HCl}$) to an imine intermediate ($\\text{R–CH=NH}$), which hydrolyses in boiling water to an aldehyde. Even more selectively, Diisobutylaluminium hydride (DIBAL-H) reduces both nitriles and esters directly to aldehydes without reducing double bonds.',
          'Aromatic aldehydes are built directly onto benzene rings via the Etard Reaction—chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$ in $\\text{CS}_2$) oxidises toluene through a brown chromium complex that hydrolyses to benzaldehyde—and the Gattermann–Koch Reaction, which formylates benzene with $\\text{CO} + \\text{HCl}$ in presence of anhydrous $\\text{AlCl}_3$ and $\\text{CuCl}$.',
          'Ketones are prepared selectively by three major board methods: (1) reacting acyl chlorides with dialkylcadmium ($\\text{R}_2\\text{Cd}$, formed from $2\\text{RMgX} + \\text{CdCl}_2$), (2) treating nitriles with Grignard reagents ($\\text{RMgX}$) followed by acidic hydrolysis, and (3) Friedel–Crafts Acylation of benzene or substituted benzenes with an acyl chloride in presence of anhydrous $\\text{AlCl}_3$ to yield aryl ketones (such as acetophenone or benzophenone).',
        ],
        equations: [
          {
            label: '1. Rosenmund Reduction (Benzoyl Chloride → Benzaldehyde)',
            latex: '\\text{C}_6\\text{H}_5\\text{COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd–BaSO}_4} \\text{C}_6\\text{H}_5\\text{CHO} + \\text{HCl}',
          },
          {
            label: '2. Stephen Reaction & DIBAL-H Selective Reduction of Nitriles',
            latex: '\\text{R–CN} \\xrightarrow{\\text{SnCl}_2 + \\text{HCl}} \\text{R–CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R–CHO}\\quad ;\\quad \\text{R–CN} \\xrightarrow{(i)\\ \\text{DIBAL-H}\\ (ii)\\ \\text{H}_2\\text{O}} \\text{R–CHO}',
          },
          {
            label: '3. Etard Reaction (Toluene → Benzaldehyde)',
            latex: '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{(i)\\ \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2\\quad (ii)\\ \\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{CHO}',
          },
          {
            label: '4. Gattermann–Koch Reaction (Benzene → Benzaldehyde)',
            latex: '\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{Anhyd. AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}',
          },
          {
            label: '5. Ketone Syntheses: Dialkylcadmium & Friedel–Crafts Acylation',
            latex: '2\\text{RCOCl} + \\text{R’}_2\\text{Cd} \\longrightarrow 2\\text{R–CO–R’} + \\text{CdCl}_2\\quad ;\\quad \\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{Anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}',
          },
        ],
        tables: [
          {
            title: 'Named Aldehyde & Ketone Preparation Quick Matrix',
            columns: ['Named Route', 'Starting Substrate', 'Reagent & Catalyst', 'Product Formed'],
            rows: [
              ['Rosenmund Reduction', 'Acyl chloride ($\\text{RCOCl}$)', '$\\text{H}_2 / \\text{Pd–BaSO}_4$', 'Aldehyde ($\\text{RCHO}$)'],
              ['Stephen / DIBAL-H', 'Nitrile ($\\text{RCN}$) or Ester', '$\\text{SnCl}_2/\\text{HCl}, \\text{H}_3\\text{O}^+$ or DIBAL-H', 'Aldehyde ($\\text{RCHO}$)'],
              ['Etard Reaction', 'Toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$)', '$\\text{CrO}_2\\text{Cl}_2/\\text{CS}_2$, then $\\text{H}_3\\text{O}^+$', 'Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)'],
              ['Gattermann–Koch', 'Benzene ($\\text{C}_6\\text{H}_6$)', '$\\text{CO} + \\text{HCl} / \\text{Anhyd. AlCl}_3, \\text{CuCl}$', 'Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)'],
              ['Friedel–Crafts Acylation', 'Benzene ($\\text{C}_6\\text{H}_6$)', '$\\text{RCOCl} / \\text{Anhyd. AlCl}_3$', 'Aryl Ketone ($\\text{C}_6\\text{H}_5\\text{COR}$)'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'DIBAL-H Chemoselectivity Advantage',
            warning:
              'When an unsaturated nitrile like $\\text{CH}_3\\text{CH=CHCH}_2\\text{CN}$ or an ester is treated with DIBAL-H followed by $\\text{H}_2\\text{O}$, ONLY the $-\\text{CN}$ or $-\\text{COOR}$ group reduces to $-\\text{CHO}$ while the $\\text{C=C}$ double bond remains completely intact.',
          },
        ],
      },
      {
        heading: '02. Nucleophilic Addition & Carbonyl Reductions',
        prose: [
          'Aldehydes are consistently more reactive than ketones toward nucleophilic addition for two reinforcing reasons: (1) Steric factor—ketones have two relatively bulky alkyl/aryl groups crowding the approach of the nucleophile to the $sp^2$ carbonyl carbon, whereas aldehydes have only one substituent plus a tiny hydrogen atom; (2) Electronic factor—two electron-releasing ($+I$) alkyl groups reduce the electrophilicity ($\\delta+$) of the carbonyl carbon more strongly than one alkyl group. Aromatic aldehydes and ketones (benzaldehyde, acetophenone) are less reactive than aliphatic analogues because benzene ring $+M$ resonance further lowers the carbonyl carbon’s positive polarity.',
          'Ammonia derivatives ($\\text{H}_2\\text{N–Z}$) undergo reversible nucleophilic addition followed by water elimination in weakly acidic medium ($\\text{pH} \\approx 3.5$) to yield crystalline solid derivatives: hydroxylamine ($\\text{NH}_2\\text{OH}$) gives oximes, hydrazine ($\\text{NH}_2\\text{NH}_2$) gives hydrazones, 2,4-dinitrophenylhydrazine (2,4-DNP) yields brilliant yellow, orange, or red precipitates (the universal confirmatory test for ANY aldehyde or ketone!), and semicarbazide ($\\text{H}_2\\text{N–NH–CO–NH}_2$) yields semicarbazones. Maintaining $\\text{pH} \\approx 3.5$ is vital: too little acid fails to protonate carbonyl oxygen, while too much acid protonates the $\\text{H}_2\\text{N–Z}$ nucleophile into unreactive $\\text{H}_3\\overset{+}{\\text{N}}\\text{–Z}$.',
          'Both Clemmensen Reduction and Wolff–Kishner Reduction completely deoxygenate a carbonyl group ($>\\text{C=O}$) directly into a methylene hydrocarbon group ($>\\text{CH}_2$). Choice of method depends strictly on functional-group sensitivity to acid versus base.',
        ],
        equations: [
          {
            label: 'Addition–Elimination with Ammonia Derivatives (pH ≈ 3.5)',
            latex: '>\\text{C=O} + \\text{H}_2\\text{N–Z} \\xrightleftharpoons{\\text{pH } \\approx 3.5} >\\text{C=N–Z} + \\text{H}_2\\text{O}',
          },
          {
            label: 'Clemmensen Reduction (Acidic Medium: C=O → CH₂)',
            latex: '>\\text{C=O} \\xrightarrow{\\text{Zn–Hg / Conc. HCl}} >\\text{CH}_2 + \\text{H}_2\\text{O}',
          },
          {
            label: 'Wolff–Kishner Reduction (Basic Medium: C=O → CH₂)',
            latex: '>\\text{C=O} \\xrightarrow{(i)\\ \\text{NH}_2\\text{NH}_2\\quad (ii)\\ \\text{KOH / Ethylene glycol, } \\Delta} >\\text{CH}_2 + \\text{N}_2\\uparrow',
          },
        ],
        tables: [
          {
            title: 'Clemmensen vs. Wolff–Kishner Carbonyl Deoxygenation Comparison',
            columns: ['Feature', 'Clemmensen Reduction', 'Wolff–Kishner Reduction'],
            rows: [
              ['Reagents & Conditions', 'Zinc amalgam ($\\text{Zn–Hg}$) + conc. $\\text{HCl}$', '$\\text{NH}_2\\text{NH}_2$, then $\\text{KOH}$ in ethylene glycol, $\\Delta$'],
              ['Reaction Medium', 'Strongly acidic', 'Strongly basic'],
              ['Transformation', '$>\\text{C=O} \\longrightarrow >\\text{CH}_2$', '$>\\text{C=O} \\longrightarrow >\\text{CH}_2$'],
              ['When to Avoid', 'Avoid if acid-sensitive groups ($-\\text{OH}$, alkenes, acetals) exist', 'Avoid if base-sensitive groups (esters, alkyl halides) exist'],
              ['CBSE Example', 'Acetophenone $\\to$ Ethylbenzene', '4-Hydroxyacetophenone $\\to$ 4-Ethylphenol'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GUARANTEED 2-MARK GIVE REASON',
            question: 'Why is only ONE −NH₂ group of semicarbazide (H₂N–NH–CO–NH₂) involved in the formation of a semicarbazone?',
            points: [
              'Semicarbazide has two $-\\text{NH}_2$ groups, but the $-\\text{NH}_2$ group directly attached to the carbonyl group ($-\\text{C(=O)–NH}_2$) participates in amide resonance with the $>\\text{C=O}$ group.',
              'Consequently, its lone pair is delocalised and unavailable for nucleophilic attack, leaving ONLY the terminal hydrazinic $-\\text{NH}_2$ (bonded to $-\\text{NH}-$) free to condense with aldehydes and ketones.',
            ],
          },
        ],
      },
      {
        heading: '03. Aldol Condensation vs. Cannizzaro Reaction (Guaranteed 3-Mark Favorite)',
        prose: [
          'The $\\alpha$-hydrogens of aldehydes and ketones are mildly acidic because the carbonyl group exerts a strong $-I$ electron-withdrawing effect and the resulting enolate carbanion is resonance-stabilised. This single structural feature divides alkali reactions of carbonyl compounds cleanly into Aldol Condensation versus Cannizzaro Reaction.',
          'Aldol Condensation occurs when an aldehyde or ketone possesses at least one $\\alpha$-hydrogen and is treated with dilute alkali (dil. $\\text{NaOH}$ or $\\text{Ba(OH)}_2$). Two molecules condense to form a $\\beta$-hydroxy aldehyde (aldol) or $\\beta$-hydroxy ketone (ketol), which readily loses water on gentle heating to yield an $\\alpha,\\beta$-unsaturated carbonyl compound—for instance, ethanal forms 3-hydroxybutanal and dehydrates to but-2-enal. When two DIFFERENT carbonyl compounds condense in dilute alkali, the reaction is called Cross Aldol Condensation: if both partners carry $\\alpha$-hydrogens (e.g. ethanal + propanal), a mixture of 4 products (2 self-aldol + 2 cross-aldol) is formed; if one partner lacks $\\alpha$-H (e.g. benzaldehyde + acetophenone), a single clean cross-aldol product (benzalacetophenone) predominates.',
          'Cannizzaro Reaction occurs exclusively with aldehydes that contain NO $\\alpha$-hydrogen atom (such as methanal $\\text{HCHO}$, benzaldehyde $\\text{C}_6\\text{H}_5\\text{CHO}$, and 2,2-dimethylpropanal $(\\text{CH}_3)_3\\text{C–CHO}$) when heated with concentrated alkali (conc. $\\text{NaOH}$ or $\\text{KOH}$). One molecule is reduced to an alcohol while the second is simultaneously oxidised to a carboxylic acid salt (disproportionation).',
        ],
        equations: [
          {
            label: 'Aldol Condensation of Ethanal (Dil. NaOH → 3-Hydroxybutanal → But-2-enal)',
            latex: '2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta,\\ -\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH=CHCHO}\\ (\\text{But-2-enal})',
          },
          {
            label: 'Cannizzaro Disproportionation of Methanal (Conc. KOH)',
            latex: '2\\text{HCHO} + \\text{Conc. KOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{OH} + \\text{HCOOK}',
          },
          {
            label: 'Cannizzaro Disproportionation of Benzaldehyde (Conc. NaOH)',
            latex: '2\\text{C}_6\\text{H}_5\\text{CHO} + \\text{Conc. NaOH} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{C}_6\\text{H}_5\\text{COONa}',
          },
        ],
        tables: [
          {
            title: 'Aldol Condensation vs. Cannizzaro Reaction — 5-Row Board Comparison',
            columns: ['Parameter', 'Aldol Condensation', 'Cannizzaro Reaction'],
            rows: [
              ['Structural Requirement', 'Must have at least one $\\alpha$-hydrogen', 'Must have NO $\\alpha$-hydrogen'],
              ['Alkali Concentration', 'Dilute alkali (dil. $\\text{NaOH}$ / $\\text{Ba(OH)}_2$)', 'Concentrated alkali ($50\\%$ conc. $\\text{NaOH}$ / $\\text{KOH}$)'],
              ['Reaction Type', 'Nucleophilic addition (C–C bond formation) + dehydration', 'Self oxidation–reduction (disproportionation)'],
              ['Signature Substrates', '$\\text{CH}_3\\text{CHO}$, $\\text{CH}_3\\text{CH}_2\\text{CHO}$, $\\text{CH}_3\\text{COCH}_3$', '$\\text{HCHO}$, $\\text{C}_6\\text{H}_5\\text{CHO}$, $(\\text{CH}_3)_3\\text{C–CHO}$'],
              ['Final Products', '$\\beta$-Hydroxy carbonyl $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyl (e.g. But-2-enal)', 'Primary Alcohol + Sodium/Potassium Carboxylate salt'],
            ],
          },
        ],
      },
      {
        heading: '04. Master Chemical Distinguishing Tests Vault (Guaranteed 2–3 Marks in Every Paper!)',
        prose: [
          'Nearly every CBSE Class XII Chemistry paper devotes 2 to 3 marks directly to distinguishing pairs of aldehydes, ketones, phenols, carboxylic acids, and esters using a single laboratory reagent. Memorise the exact reagent, positive visual observation, and scope of all four master tests below.',
          'Crucial CBSE Distinction: Both aliphatic AND aromatic aldehydes reduce mild oxidising agent Tollens’ reagent (ammoniacal $\\text{AgNO}_3$) to a bright silver mirror, whereas Fehling’s solution oxidises ONLY aliphatic aldehydes to reddish-brown $\\text{Cu}_2\\text{O}$—aromatic aldehydes like benzaldehyde do NOT reduce Fehling’s solution because resonance with the benzene ring makes the $\\text{C–H}$ bond of $-\\text{CHO}$ harder to cleave.',
          'The Haloform (Iodoform) Test ($\\text{I}_2 + \\text{NaOH}$, i.e. $\\text{NaOI}$) detects any compound possessing either a methyl carbonyl group ($\\text{CH}_3\\text{CO–}$) or a $\\text{CH}_3\\text{CH(OH)–}$ unit that oxidises to it under test conditions—producing a distinct yellow precipitate of iodoform ($\\text{CHI}_3$). This single test effortlessly separates Propanal vs. Propanone, Pentan-2-one vs. Pentan-3-one, Acetophenone vs. Benzophenone, and Ethanol vs. Methanol!',
        ],
        equations: [
          {
            label: '1. Tollens’ Silver Mirror Test (All Aldehydes — Aliphatic & Aromatic)',
            latex: '\\text{R–CHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\xrightarrow{\\Delta} \\text{R–COO}^- + 2\\text{Ag}\\downarrow\\ (\\text{Silver Mirror}) + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}',
          },
          {
            label: '2. Fehling’s Test (Aliphatic Aldehydes ONLY — Benzaldehyde Fails!)',
            latex: '\\text{R–CHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\xrightarrow{\\Delta} \\text{R–COO}^- + \\text{Cu}_2\\text{O}\\downarrow\\ (\\text{Reddish-Brown ppt}) + 3\\text{H}_2\\text{O}',
          },
          {
            label: '3. Iodoform Test (Methyl Ketones, Ethanal, Ethanol & CH₃CH(OH)–)',
            latex: '\\text{R–CO–CH}_3 + 3\\text{NaOI} \\xrightarrow{\\Delta} \\text{R–COONa} + \\text{CHI}_3\\downarrow\\ (\\text{Yellow ppt}) + 2\\text{NaOH}',
          },
          {
            label: '4. Sodium Bicarbonate Test (Carboxylic Acids Only)',
            latex: '\\text{R–COOH} + \\text{NaHCO}_3 \\longrightarrow \\text{R–COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow\\ (\\text{Brisk Effervescence})',
          },
        ],
        tables: [
          {
            title: 'Master CBSE Chemical Distinguishing Tests Vault',
            columns: ['Test Name', 'Reagent Used', 'Positive Visual Observation', 'Exact Compounds That Respond'],
            rows: [
              ['Tollens’ Test', 'Ammoniacal $\\text{AgNO}_3$ ($[\\text{Ag(NH}_3)_2]^+$), warm', 'Bright silver mirror on test-tube wall', 'All Aldehydes (aliphatic & aromatic, e.g. $\\text{PhCHO}$) — NOT ketones!'],
              ['Fehling’s Test', 'Fehling A (aq. $\\text{CuSO}_4$) + Fehling B (alk. Rochelle salt), warm', 'Reddish-brown precipitate of $\\text{Cu}_2\\text{O}$', 'Aliphatic aldehydes ONLY (Benzaldehyde & ketones do NOT respond!)'],
              ['Iodoform Test', '$\\text{I}_2 + \\text{NaOH}$ (or $\\text{NaOI}$), warm', 'Yellow precipitate of $\\text{CHI}_3$ (antiseptic smell)', 'Methyl ketones ($\\text{CH}_3\\text{CO–}$), Ethanal, Ethanol, $\\text{CH}_3\\text{CH(OH)–}$ alcohols'],
              ['Sodium Bicarbonate Test', 'Aqueous $\\text{NaHCO}_3$', 'Brisk effervescence of $\\text{CO}_2$ gas', 'Carboxylic acids ($\\text{RCOOH}, \\text{PhCOOH}$) — NOT phenols or esters!'],
            ],
          },
        ],
      },
      {
        heading: '05. Carboxylic Acids — Acidity Trends, HVZ & Decarboxylation',
        prose: [
          'Carboxylic acids ($\\text{p}K_a \\approx 4.7$) are far stronger acids than alcohols ($\\text{p}K_a \\approx 16$) and phenols ($\\text{p}K_a \\approx 10$) because the carboxylate anion ($\\text{RCOO}^-$) is stabilised by two equivalent resonance structures in which the negative charge is shared equally over two electronegative oxygen atoms. Furthermore, carboxylic acids form strong cyclic eight-membered H-bonded dimers even in the vapour phase, giving them higher boiling points than alcohols of comparable molar mass.',
          'Substituent Effects on Acidity: Electron-withdrawing groups (EWG such as $-\\text{F}, -\\text{Cl}, -\\text{NO}_2, -\\text{CN}$) disperse negative charge on the carboxylate ion through the $-I$ effect and strongly increase acidity. The $-I$ effect is additive and distance-dependent ($\\alpha$-halo > $\\beta$-halo > $\\gamma$-halo). Electron-donating alkyl groups ($+I$) destabilise the carboxylate ion and weaken acidity. Because the phenyl ring attaches an $sp^2$ hybridised carbon directly to $-\\text{COOH}$, benzoic acid ($\\text{p}K_a = 4.19$) is stronger than acetic acid ($\\text{p}K_a = 4.76$), though weaker than formic acid ($\\text{p}K_a = 3.75$).',
          'Two compulsory board reactions of carboxylic acids involve $\\alpha$-halogenation and carbon chain step-down: In the Hell–Volhard–Zelinsky (HVZ) Reaction, carboxylic acids possessing an $\\alpha$-hydrogen react with $\\text{Cl}_2$ or $\\text{Br}_2$ in presence of small amounts of red phosphorus followed by hydrolysis to give $\\alpha$-halocarboxylic acids. In Soda Lime Decarboxylation, heating sodium carboxylate with $\\text{NaOH} + \\text{CaO}$ removes $\\text{Na}_2\\text{CO}_3$ and yields an alkane with ONE fewer carbon atom—a vital step-down tool in CBSE organic conversions.',
        ],
        equations: [
          {
            label: 'CBSE Carboxylic Acid Acidity Ladder (Strongest → Weakest)',
            latex: '\\text{CF}_3\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{C}_6\\text{H}_5\\text{COOH} > \\text{CH}_3\\text{COOH}',
          },
          {
            label: 'Hell–Volhard–Zelinsky (HVZ) α-Halogenation Reaction',
            latex: '\\text{R–CH}_2\\text{–COOH} \\xrightarrow{(i)\\ \\text{X}_2 / \\text{Red P}\\quad (ii)\\ \\text{H}_2\\text{O}} \\text{R–CH(X)–COOH}\\quad (\\text{X} = \\text{Cl, Br})',
          },
          {
            label: 'Soda Lime Decarboxylation (Step-Down by 1 Carbon)',
            latex: '\\text{R–COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\ \\Delta} \\text{R–H} + \\text{Na}_2\\text{CO}_3',
          },
          {
            label: 'Nitration & Bromination of Benzoic Acid (Meta-Directing)',
            latex: '\\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4} m\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–COOH} + \\text{H}_2\\text{O}',
          },
        ],
        tables: [
          {
            title: 'Carboxylic Acid Substituent Acidity & Signature Conversions',
            columns: ['Acid / Reaction', 'Controlling Factor / Reagent', 'Key Result / pKₐ', 'CBSE Board Takeaway'],
            rows: [
              ['$\\text{CF}_3\\text{COOH}$ vs. $\\text{CH}_3\\text{COOH}$', 'Three F atoms exert intense $-I$ withdrawal', '$\\text{p}K_a = 0.23$ vs. $4.76$', 'Strongest common organic acid in NCERT'],
              ['$4$-Nitrobenzoic vs. $4$-Methoxybenzoic acid', '$-\\text{NO}_2$ ($-M, -I$) vs. $-\\text{OCH}_3$ ($+M$)', '4-Nitro > Benzoic > 4-Methoxy', 'EWG increases, EDG decreases acidity'],
              ['HVZ Reaction', '$\\text{Cl}_2$ or $\\text{Br}_2$ + Red P, then $\\text{H}_2\\text{O}$', '$\\alpha$-Halo carboxylic acid', 'Requires $\\alpha$-H (formic & benzoic fail)'],
              ['Soda Lime Decarboxylation', '$\\text{NaOH} + \\text{CaO}, \\Delta$', 'Alkane ($\\text{R–H}$) + $\\text{Na}_2\\text{CO}_3$', 'Reduces carbon chain length by 1 C'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE GUARANTEED 2-MARK GIVE REASON',
            question: 'Why does Benzoic acid NOT undergo Friedel–Crafts alkylation or acylation?',
            points: [
              'The carboxyl group ($-\\text{COOH}$) is strongly electron-withdrawing and deactivates the benzene ring severely toward electrophilic attack.',
              'Additionally, the Lewis acid catalyst anhydrous $\\text{AlCl}_3$ coordinates directly to the lone pairs on the carboxyl oxygen (forming an unreactive salt/complex), destroying catalyst activity.',
            ],
          },
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class XII Board · Chapter 8 Last-Night Revision Sheet',
      tabLabel: 'Ch 8 Quick Recall',
      boardStyle: true,
      snapshot: [
        'Nucleophilic addition reactivity: $\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{CH}_3\\text{COCH}_3 > \\text{PhCHO} > \\text{PhCOCH}_3$ (steric hindrance + $+I$ + ring resonance).',
        'Aldehyde named syntheses: Rosenmund ($\\text{Pd–BaSO}_4$), Stephen ($\\text{SnCl}_2/\\text{HCl}$), DIBAL-H, Etard ($\\text{CrO}_2\\text{Cl}_2/\\text{CS}_2$), and Gattermann–Koch ($\\text{CO}+\\text{HCl}/\\text{AlCl}_3$).',
        'Clemmensen ($\\text{Zn–Hg}/\\text{conc. HCl}$) & Wolff–Kishner ($\\text{NH}_2\\text{NH}_2, \\text{KOH/glycol}$) both convert $>\\text{C=O} \\to >\\text{CH}_2$.',
        'Aldol needs $\\alpha$-H + dil. $\\text{NaOH}$; Cannizzaro needs ZERO $\\alpha$-H + conc. $\\text{NaOH}$ (disproportionation to alcohol + acid salt).',
        'Distinguishing Tests: Tollens’ = all aldehydes; Fehling’s = aliphatic aldehydes ONLY (not benzaldehyde); Iodoform = $\\text{CH}_3\\text{CO–}$ & $\\text{CH}_3\\text{CH(OH)–}$; $\\text{NaHCO}_3$ = carboxylic acids.',
        'Carboxylic acids form cyclic dimers (high b.p.), have equivalent carboxylate resonance (stronger than phenol), undergo HVZ ($\\text{X}_2$/Red P), and fail Friedel–Crafts.',
      ],
      definitions: [
        {
          term: 'Rosenmund Reduction',
          text: 'Catalytic hydrogenation of acyl chlorides over $\\text{Pd–BaSO}_4$ to yield aldehydes without over-reduction to alcohols.',
        },
        {
          term: 'Etard Reaction',
          text: 'Controlled oxidation of toluene with chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$ in $\\text{CS}_2$) followed by hydrolysis to yield benzaldehyde.',
        },
        {
          term: 'Aldol Condensation',
          text: 'Base-catalysed self- or cross-condensation of aldehydes/ketones possessing $\\alpha$-hydrogens to form $\\beta$-hydroxy carbonyls that dehydrate to $\\alpha,\\beta$-unsaturated carbonyls.',
        },
        {
          term: 'Cannizzaro Reaction',
          text: 'Disproportionation of aldehydes lacking $\\alpha$-hydrogens ($\\text{HCHO}, \\text{PhCHO}$) in concentrated alkali to an alcohol and a carboxylic acid salt.',
        },
        {
          term: 'HVZ Reaction',
          text: '$\\alpha$-Halogenation of carboxylic acids containing an $\\alpha$-hydrogen using $\\text{Cl}_2$/$\\text{Br}_2$ and red phosphorus followed by water.',
        },
      ],
      formulas: [
        {
          label: 'Etard & Gattermann–Koch',
          latex: '\\text{PhCH}_3 \\xrightarrow{\\text{CrO}_2\\text{Cl}_2,\\ \\text{H}_3\\text{O}^+} \\text{PhCHO} \\xleftarrow{\\text{CO}+\\text{HCl},\\ \\text{AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_6',
          note: 'Direct benzaldehyde routes',
        },
        {
          label: 'Aldol of Ethanal',
          latex: '2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH=CHCHO}',
          note: 'But-2-enal formed',
        },
        {
          label: 'Iodoform Test',
          latex: '\\text{RCOCH}_3 + 3\\text{NaOI} \\longrightarrow \\text{RCOONa} + \\text{CHI}_3\\downarrow\\ (\\text{Yellow}) + 2\\text{NaOH}',
          note: 'Methyl ketones & ethanal',
        },
        {
          label: 'Carboxylic Acid Acidity Ladder',
          latex: '\\text{CF}_3\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH}',
          note: '−I increases acidity',
        },
      ],
      comparisonTable: {
        title: 'Rapid Distinguishing Reagent Cue Card',
        columns: ['Pair to Distinguish', 'Best Reagent', 'Positive Compound & Observation', 'Negative Compound'],
        rows: [
          ['Propanal vs. Propanone', 'Tollens’ or Fehling’s', 'Propanal (Silver mirror / Red $\\text{Cu}_2\\text{O}$)', 'Propanone (No ppt; gives Iodoform)'],
          ['Acetophenone vs. Benzophenone', 'Iodoform ($\\text{I}_2 + \\text{NaOH}$)', 'Acetophenone (Yellow $\\text{CHI}_3$ ppt)', 'Benzophenone (No ppt)'],
          ['Pentan-2-one vs. Pentan-3-one', 'Iodoform ($\\text{I}_2 + \\text{NaOH}$)', 'Pentan-2-one (Yellow $\\text{CHI}_3$ ppt)', 'Pentan-3-one (No ppt)'],
          ['Phenol vs. Benzoic acid', 'Aqueous $\\text{NaHCO}_3$', 'Benzoic acid (Brisk $\\text{CO}_2$ effervescence)', 'Phenol (No reaction; violet with $\\text{FeCl}_3$)'],
          ['Benzaldehyde vs. Acetophenone', 'Tollens’ or Iodoform', 'Benzaldehyde (Tollens’); Acetophenone (Iodoform)', 'Opposite negative'],
        ],
      },
      examPointers: [
        {
          title: 'Never Use Fehling’s Test on Benzaldehyde',
          detail: 'Benzaldehyde gives Tollens’ silver mirror cleanly but fails Fehling’s test completely.',
        },
        {
          title: 'Semicarbazide Resonance Rule',
          detail: 'Only the $-\\text{NH}_2$ NOT adjacent to $>\\text{C=O}$ reacts; the amide $-\\text{NH}_2$ lone pair is locked in resonance.',
        },
        {
          title: 'Benzoic Acid Fails Friedel–Crafts',
          detail: 'Always mention BOTH reasons: strong ring deactivation by $-\\text{COOH}$ AND binding of $\\text{AlCl}_3$ to the carboxyl oxygen.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c12-8-q1',
        questionNumber: 'NCERT EXERCISE 8.13',
        badgeTag: '★ CBSE Most Repeated · 6 Classic Distinguishing Tests',
        question:
          'Give simple chemical tests to distinguish between: (i) Propanal & Propanone, (ii) Acetophenone & Benzophenone, (iii) Phenol & Benzoic acid, (iv) Benzoic acid & Ethyl benzoate, (v) Pentan-2-one & Pentan-3-one, (vi) Benzaldehyde & Acetophenone.',
        solutionSteps: [
          '(i) Propanal vs. Propanone: Warm with Tollens’ reagent (or Fehling’s solution) — Propanal gives a silver mirror (or reddish-brown $\\text{Cu}_2\\text{O}$ ppt), whereas Propanone gives no reaction. Alternatively, Propanone gives a yellow $\\text{CHI}_3$ ppt in the Iodoform test while Propanal does not.',
          '(ii) Acetophenone vs. Benzophenone: Warm with $\\text{I}_2 + \\text{NaOH}$ (Iodoform test) — Acetophenone ($\\text{C}_6\\text{H}_5\\text{COCH}_3$) gives a yellow precipitate of $\\text{CHI}_3$, whereas Benzophenone ($\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$) gives no precipitate.',
          '(iii) Phenol vs. Benzoic acid: Add aqueous $\\text{NaHCO}_3$ — Benzoic acid gives brisk effervescence of $\\text{CO}_2$, whereas Phenol does not react (Phenol gives a violet colour with neutral $\\text{FeCl}_3$).',
          '(iv) Benzoic acid vs. Ethyl benzoate: Add aqueous $\\text{NaHCO}_3$ — Benzoic acid gives brisk effervescence of $\\text{CO}_2$, whereas Ethyl benzoate (an ester) gives no effervescence.',
          '(v) Pentan-2-one vs. Pentan-3-one: Warm with $\\text{I}_2 + \\text{NaOH}$ — Pentan-2-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_3$) gives a yellow ppt of $\\text{CHI}_3$, whereas Pentan-3-one lacks a $\\text{CH}_3\\text{CO–}$ group and does not respond.',
          '(vi) Benzaldehyde vs. Acetophenone: Warm with Tollens’ reagent — Benzaldehyde produces a silver mirror while Acetophenone does not; conversely, Acetophenone gives a yellow $\\text{CHI}_3$ ppt with $\\text{I}_2 + \\text{NaOH}$ while Benzaldehyde does not.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{COCH}_3 + 3\\text{NaOI} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{COONa} + \\text{CHI}_3\\downarrow\\ (\\text{Yellow}) + 2\\text{NaOH}',
      },
      {
        id: 'c12-8-q2',
        questionNumber: 'NCERT EXERCISE 8.12',
        badgeTag: '★ CBSE Most Repeated · Reactivity & Acidity Ranking',
        question:
          'Arrange the following in increasing order of the property indicated: (i) Acetaldehyde, Acetone, Di-tert-butyl ketone, Methyl tert-butyl ketone (reactivity towards $\\text{HCN}$); (ii) $\\text{CH}_3\\text{CH}_2\\text{CH(Br)COOH}$, $\\text{CH}_3\\text{CH(Br)CH}_2\\text{COOH}$, $(\\text{CH}_3)_2\\text{CHCOOH}$, $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$ (acid strength); (iii) Benzoic acid, 4-Nitrobenzoic acid, 3,4-Dinitrobenzoic acid, 4-Methoxybenzoic acid (acid strength).',
        solutionSteps: [
          '(i) Reactivity towards $\\text{HCN}$ decreases as steric crowding and $+I$ alkyl donation around $>\\text{C=O}$ increase: Di-tert-butyl ketone < Methyl tert-butyl ketone < Acetone < Acetaldehyde.',
          '(ii) Inductive ($-I$) effect of $-\\text{Br}$ strengthens acidity and weakens rapidly with distance from $-\\text{COOH}$, while branched $+I$ alkyl groups weaken acidity: $(\\text{CH}_3)_2\\text{CHCOOH} < \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH} < \\text{CH}_3\\text{CH(Br)CH}_2\\text{COOH} < \\text{CH}_3\\text{CH}_2\\text{CH(Br)COOH}$.',
          '(iii) Electron-donating $-\\text{OCH}_3$ ($+M$) weakens benzoic acid whereas electron-withdrawing $-\\text{NO}_2$ ($-M, -I$) strengthens it additively: 4-Methoxybenzoic acid < Benzoic acid < 4-Nitrobenzoic acid < 3,4-Dinitrobenzoic acid.',
        ],
        equation:
          '4\\text{-Methoxybenzoic acid} < \\text{Benzoic acid} < 4\\text{-Nitrobenzoic acid} < 3,4\\text{-Dinitrobenzoic acid}',
      },
      {
        id: 'c12-8-q3',
        questionNumber: 'NCERT EXERCISE 8.10',
        badgeTag: '★ CBSE Most Repeated · 5-Mark Identification Puzzle',
        question:
          'An organic compound with molecular formula $\\text{C}_9\\text{H}_{10}\\text{O}$ forms a 2,4-DNP derivative, reduces Tollens’ reagent, and undergoes Cannizzaro reaction. On vigorous oxidation it gives 1,2-benzenedicarboxylic acid. Identify the compound and write all reactions.',
        solutionSteps: [
          'Clue 1 (2,4-DNP positive + Tollens’ positive): Confirms the compound is an aldehyde ($-\\text{CHO}$).',
          'Clue 2 (Cannizzaro positive): Confirms the aldehyde has NO $\\alpha$-hydrogen, meaning $-\\text{CHO}$ is attached directly to the benzene ring (a substituted benzaldehyde).',
          'Clue 3 (Vigorous oxidation yields 1,2-benzenedicarboxylic acid / phthalic acid): Proves the benzene ring has TWO ortho (1,2) carbon substituents. Subtracting $\\text{C}_6\\text{H}_4\\text{–CHO}$ ($\\text{C}_7\\text{H}_5\\text{O}$) from $\\text{C}_9\\text{H}_{10}\\text{O}$ leaves an ethyl group ($-\\text{C}_2\\text{H}_5$) at position 2.',
          'Therefore, the compound is 2-Ethylbenzaldehyde ($o\\text{-C}_2\\text{H}_5\\text{–C}_6\\text{H}_4\\text{–CHO}$). It reduces Tollens’ reagent to 2-ethylbenzoate + $\\text{Ag}\\downarrow$, undergoes Cannizzaro disproportionation with conc. $\\text{NaOH}$ to 2-ethylbenzyl alcohol + sodium 2-ethylbenzoate, and oxidises with hot $\\text{KMnO}_4/\\text{H}^+$ to phthalic acid.',
        ],
        equation:
          'o\\text{-C}_2\\text{H}_5\\text{–C}_6\\text{H}_4\\text{–CHO} \\xrightarrow{\\text{KMnO}_4/\\text{KOH},\\ \\Delta;\\ \\text{H}_3\\text{O}^+} 1,2\\text{-C}_6\\text{H}_4(\\text{COOH})_2\\ (\\text{Phthalic Acid})',
      },
      {
        id: 'c12-8-q4',
        questionNumber: 'NCERT EXERCISE 8.11',
        badgeTag: '★ CBSE Most Repeated · 5-Mark Ester Puzzle',
        question:
          'An organic compound (A) with molecular formula $\\text{C}_8\\text{H}_{16}\\text{O}_2$ was hydrolysed with dilute $\\text{H}_2\\text{SO}_4$ to give a carboxylic acid (B) and an alcohol (C). Oxidation of (C) with chromic acid produced (B). (C) on dehydration gives but-1-ene. Identify A, B, and C and write the equations.',
        solutionSteps: [
          'Hydrolysis of (A, $\\text{C}_8\\text{H}_{16}\\text{O}_2$) with dil. $\\text{H}_2\\text{SO}_4$ gives carboxylic acid (B) and alcohol (C), proving (A) is an ester.',
          'Since chromic acid oxidation of alcohol (C) gives the exact same carboxylic acid (B), both (B) and (C) contain the SAME number of carbon atoms ($8 / 2 = 4$ carbons each) and identical carbon skeletons.',
          'Alcohol (C, $\\text{C}_4\\text{H}_9\\text{OH}$) dehydrates to but-1-ene ($\\text{CH}_3\\text{CH}_2\\text{CH=CH}_2$) and oxidises cleanly to a 4-carbon carboxylic acid (B), proving (C) is the straight-chain $1^\\circ$ alcohol Butan-1-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$).',
          'Hence (B) is Butanoic acid ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$) and ester (A) is Butyl butanoate ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOCH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3$).',
        ],
        equation:
          '\\text{CH}_3(\\text{CH}_2)_2\\text{COO}(\\text{CH}_2)_3\\text{CH}_3 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3(\\text{CH}_2)_2\\text{COOH}\\ (B) + \\text{CH}_3(\\text{CH}_2)_3\\text{OH}\\ (C)',
      },
      {
        id: 'c12-8-q5',
        questionNumber: 'NCERT EXERCISE 8.17',
        badgeTag: '★ CBSE Most Repeated · Named Reactions Set',
        question:
          'Write balanced equations illustrating: (i) Aldol condensation of ethanal, (ii) Cannizzaro reaction of benzaldehyde, (iii) Rosenmund reduction, (iv) Clemmensen reduction, (v) HVZ reaction, and (vi) Decarboxylation.',
        solutionSteps: [
          '(i) Aldol: $2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH=CHCHO} + \\text{H}_2\\text{O}$.',
          '(ii) Cannizzaro: $2\\text{C}_6\\text{H}_5\\text{CHO} + \\text{Conc. NaOH} \\longrightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{C}_6\\text{H}_5\\text{COONa}$.',
          '(iii) Rosenmund: $\\text{C}_6\\text{H}_5\\text{COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd–BaSO}_4} \\text{C}_6\\text{H}_5\\text{CHO} + \\text{HCl}$.',
          '(iv) Clemmensen: $\\text{CH}_3\\text{COCH}_3 \\xrightarrow{\\text{Zn–Hg / Conc. HCl}} \\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}$.',
          '(v) HVZ: $\\text{CH}_3\\text{CH}_2\\text{COOH} \\xrightarrow{(i)\\ \\text{Cl}_2/\\text{Red P},\\ (ii)\\ \\text{H}_2\\text{O}} \\text{CH}_3\\text{CH(Cl)COOH}$.',
          '(vi) Decarboxylation: $\\text{CH}_3\\text{COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\ \\Delta} \\text{CH}_4 + \\text{Na}_2\\text{CO}_3$.',
        ],
        equation:
          '\\text{CH}_3\\text{CH}_2\\text{COOH} \\xrightarrow{(i)\\ \\text{Cl}_2/\\text{Red P}\\quad (ii)\\ \\text{H}_2\\text{O}} \\text{CH}_3\\text{CH(Cl)COOH}\\quad (\\text{HVZ Reaction})',
      },
      {
        id: 'c12-8-q6',
        questionNumber: 'NCERT EXERCISE 8.15',
        badgeTag: '★ CBSE Most Repeated · Top 5 Board Conversions',
        question:
          'How will you bring about the following conversions in not more than two steps? (i) Propanone $\\to$ Propene, (ii) Benzoic acid $\\to$ Benzaldehyde, (iii) Ethanol $\\to$ 3-Hydroxybutanal, (iv) Benzene $\\to$ m-Nitroacetophenone, (v) Benzaldehyde $\\to$ Benzophenone.',
        solutionSteps: [
          '(i) Propanone $\\to$ Propene: Step 1 reduce with $\\text{NaBH}_4$ to Propan-2-ol; Step 2 dehydrate with conc. $\\text{H}_2\\text{SO}_4$ at $443\\text{ K}$ to Propene.',
          '(ii) Benzoic acid $\\to$ Benzaldehyde: Step 1 treat with $\\text{SOCl}_2$ to form Benzoyl chloride ($\\text{C}_6\\text{H}_5\\text{COCl}$); Step 2 apply Rosenmund reduction ($\\text{H}_2/\\text{Pd–BaSO}_4$) to Benzaldehyde.',
          '(iii) Ethanol $\\to$ 3-Hydroxybutanal: Step 1 oxidise with $\\text{Cu}/573\\text{ K}$ (or PCC) to Ethanal ($\\text{CH}_3\\text{CHO}$); Step 2 treat with dil. $\\text{NaOH}$ (Aldol addition) to 3-Hydroxybutanal.',
          '(iv) Benzene $\\to$ m-Nitroacetophenone: Step 1 Friedel–Crafts acylation ($\\text{CH}_3\\text{COCl}/\\text{Anhyd. AlCl}_3$) to Acetophenone; Step 2 nitration ($\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4$) places $-\\text{NO}_2$ meta to $-\\text{COCH}_3$.',
          '(v) Benzaldehyde $\\to$ Benzophenone: Step 1 add $\\text{C}_6\\text{H}_5\\text{MgBr}$ followed by $\\text{H}_3\\text{O}^+$ to Diphenylmethanol ($\\text{Ph}_2\\text{CHOH}$); Step 2 oxidise with $\\text{CrO}_3$ (or PCC) to Benzophenone ($\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{SOCl}_2} \\text{C}_6\\text{H}_5\\text{COCl} \\xrightarrow{\\text{H}_2,\\ \\text{Pd–BaSO}_4} \\text{C}_6\\text{H}_5\\text{CHO}',
      },
      {
        id: 'c12-8-q7',
        questionNumber: 'NCERT EXERCISE 8.16',
        badgeTag: '★ CBSE Most Repeated · Give Reason Trio',
        question:
          'Give plausible explanations for each: (i) Cyclohexanone forms cyanohydrin in good yield but 2,2,6-trimethylcyclohexanone does not, (ii) Only one $-\\text{NH}_2$ group of semicarbazide is involved in semicarbazone formation, (iii) During esterification of a carboxylic acid with an alcohol, water or ester is removed as soon as it is formed.',
        solutionSteps: [
          '(i) In 2,2,6-trimethylcyclohexanone, three bulky methyl groups adjacent to the carbonyl carbon create severe steric hindrance that blocks nucleophilic attack by $\\text{CN}^-$, whereas unsubstituted cyclohexanone is sterically accessible.',
          '(ii) In semicarbazide ($\\text{H}_2\\text{N–NH–CO–NH}_2$), the $-\\text{NH}_2$ group bonded directly to $>\\text{C=O}$ participates in resonance with the carbonyl group, making its lone pair unavailable for nucleophilic attack; hence only the terminal hydrazinic $-\\text{NH}_2$ reacts.',
          '(iii) Fischer esterification ($\\text{RCOOH} + \\text{R’OH} \\xrightleftharpoons{\\text{H}^+} \\text{RCOOR’} + \\text{H}_2\\text{O}$) is a reversible equilibrium; removing water or ester continuously shifts equilibrium forward (Le Chatelier’s principle) to maximise ester yield and prevent reverse hydrolysis.',
        ],
        equation:
          '\\text{RCOOH} + \\text{R’OH} \\xrightleftharpoons{\\text{H}^+} \\text{RCOOR’} + \\text{H}_2\\text{O}\\quad [\\text{Remove } \\text{H}_2\\text{O} \\Rightarrow \\text{Forward shift}]',
      },
      {
        id: 'c12-8-q8',
        questionNumber: 'NCERT EXERCISE 8.19',
        badgeTag: '★ CBSE Most Repeated · 5-Mark Analytical Deduction',
        question:
          'An organic compound contains $69.77\\%$ C, $11.63\\%$ H, and the rest oxygen. Its molecular mass is $86$. It does not reduce Tollens’ reagent, forms an addition compound with $\\text{NaHSO}_3$, gives a positive Iodoform test, and on vigorous oxidation yields ethanoic acid and propanoic acid. Deduce its structure.',
        solutionSteps: [
          'Step 1 (Empirical & Molecular Formula): Percentage O $= 100 - (69.77 + 11.63) = 18.60\\%$. Molar ratio $\\text{C} : \\text{H} : \\text{O} = \\frac{69.77}{12} : \\frac{11.63}{1} : \\frac{18.60}{16} = 5.81 : 11.63 : 1.16 \\approx 5 : 10 : 1$. Empirical formula $= \\text{C}_5\\text{H}_{10}\\text{O}$ (mass $= 86$, matching given molar mass $\\Rightarrow$ Molecular formula $= \\text{C}_5\\text{H}_{10}\\text{O}$).',
          'Step 2 (Functional Group): Fails Tollens’ test (not an aldehyde) but forms a bisulphite adduct with $\\text{NaHSO}_3$ and gives a positive Iodoform test $\\Rightarrow$ it is a methyl ketone ($\\text{CH}_3\\text{CO–R}$).',
          'Step 3 (Carbon Skeleton): Vigorous oxidation cleaves the ketone into ethanoic acid ($2\\text{ C}$) and propanoic acid ($3\\text{ C}$), confirming an unbranched 5-carbon chain with the carbonyl at C-2.',
          'Therefore, the compound is Pentan-2-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_3$).',
        ],
        equation:
          '\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_3 \\xrightarrow{[\\text{O}],\\ \\text{Vigorous}} \\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{COOH}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-8-cbq1',
        code: 'CBSE · XII-08 · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Benzaldehyde reduces Tollens’ reagent to give a silver mirror, but does not reduce Fehling’s solution. Reason (R): Fehling’s solution is a weaker oxidising agent than Tollens’ reagent and cannot oxidise aromatic aldehydes whose $-\\text{CHO}$ group is stabilised by conjugation with the benzene ring.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Benzaldehyde gives a silver mirror with Tollens’ reagent but gives no reddish-brown $\\text{Cu}_2\\text{O}$ ppt with Fehling’s solution — TRUE.',
          'Verify Reason (R): Aromatic aldehydes are conjugated with the benzene ring, lowering the reactivity of the aldehydic $\\text{C–H}$ bond toward the milder oxidising agent Fehling’s solution ($\\text{Cu}^{2+}$ complex) — TRUE and directly explains A.',
        ],
        finalAnswer: 'Option (A): Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-8-cbq2',
        code: 'CBSE · XII-08 · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Benzoic acid undergoes Friedel–Crafts alkylation readily in the presence of anhydrous $\\text{AlCl}_3$ to yield m-methylbenzoic acid. Reason (R): The $-\\text{COOH}$ group is strongly deactivating and coordinates with the Lewis acid catalyst $\\text{AlCl}_3$.',
        question:
          'Select the correct option: (A) Both A and R are true and R explains A; (B) Both A and R are true but R does not explain A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Evaluate Assertion (A): Benzoic acid does NOT undergo Friedel–Crafts alkylation or acylation — Assertion (A) is FALSE.',
          'Evaluate Reason (R): The $-\\text{COOH}$ group strongly deactivates the ring and bonds directly to anhydrous $\\text{AlCl}_3$, preventing electrophile generation — Reason (R) is TRUE.',
        ],
        finalAnswer: 'Option (D): Assertion (A) is false, but Reason (R) is true.',
      },
      {
        id: 'c12-8-cbq3',
        code: 'CBSE · XII-08 · Q3 · COMPLETE THE REACTIONS (3 MARKS)',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Write the major organic product and name each transformation: (i) $\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{(1)\\ \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2\\quad (2)\\ \\text{H}_3\\text{O}^+} ?$ (ii) $\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{Anhyd. AlCl}_3/\\text{CuCl}} ?$ (iii) $\\text{C}_6\\text{H}_5\\text{COCH}_3 \\xrightarrow{(1)\\ \\text{NH}_2\\text{NH}_2\\quad (2)\\ \\text{KOH/Ethylene glycol, } \\Delta} ?$',
        question:
          'Identify the named reaction and major IUPAC product for (i), (ii), and (iii).',
        stepByStepAnalysis: [
          '(i) Etard Reaction: Chromyl chloride oxidises the methyl side chain of toluene selectively to an aldehyde without over-oxidation $\\Rightarrow$ Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$).',
          '(ii) Gattermann–Koch Reaction: Formylation of benzene with $\\text{CO} + \\text{HCl}$ over $\\text{AlCl}_3/\\text{CuCl}$ $\\Rightarrow$ Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$).',
          '(iii) Wolff–Kishner Reduction: Deoxygenates the carbonyl group of acetophenone ($>\\text{C=O} \\to >\\text{CH}_2$) in basic medium $\\Rightarrow$ Ethylbenzene ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_3$) + $\\text{N}_2$.',
        ],
        finalAnswer:
          '(i) Benzaldehyde (Etard reaction); (ii) Benzaldehyde (Gattermann–Koch reaction); (iii) Ethylbenzene (Wolff–Kishner reduction).',
      },
      {
        id: 'c12-8-cbq4',
        code: 'CBSE · XII-08 · Q4 · CROSS-ALDOL PRODUCTS (2 MARKS)',
        questionType: 'Organic Identification',
        marks: 2,
        scenario:
          'A mixture of Ethanal ($\\text{CH}_3\\text{CHO}$) and Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) is warmed with dilute $\\text{NaOH}$ followed by heating ($-\\text{H}_2\\text{O}$).',
        question:
          'Why are four different $\\alpha,\\beta$-unsaturated aldehydes obtained? Write the IUPAC names and structures of all four condensation products.',
        stepByStepAnalysis: [
          'Because BOTH ethanal and propanal contain $\\alpha$-hydrogens, each can act either as the nucleophile (enolate donor) or as the electrophile (carbonyl acceptor), yielding 2 self-aldol + 2 cross-aldol products.',
          'Self-aldol 1 (Ethanal + Ethanal): But-2-enal ($\\text{CH}_3\\text{CH=CHCHO}$).',
          'Self-aldol 2 (Propanal + Propanal): 2-Methylpent-2-enal ($\\text{CH}_3\\text{CH}_2\\text{CH=C(CH}_3)\\text{CHO}$).',
          'Cross-aldol 3 (Ethanal enolate attacks Propanal): Pent-2-enal ($\\text{CH}_3\\text{CH}_2\\text{CH=CHCHO}$).',
          'Cross-aldol 4 (Propanal enolate attacks Ethanal): 2-Methylbut-2-enal ($\\text{CH}_3\\text{CH=C(CH}_3)\\text{CHO}$).',
        ],
        finalAnswer:
          'Four products: But-2-enal, 2-Methylpent-2-enal (self-aldol), Pent-2-enal, and 2-Methylbut-2-enal (cross-aldol).',
      },
      {
        id: 'c12-8-cbq5',
        code: 'CBSE · XII-08 · Q5 · CASE-BASED ACIDITY, DIMERISATION & TESTS (4 MARKS)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'Carboxylic acids exhibit unusually high boiling points (ethanoic acid, $391\\text{ K}$, vs. propan-1-ol, $370\\text{ K}$, both molar mass $60\\text{ g mol}^{-1}$) and dissolve readily in aqueous $\\text{NaHCO}_3$ with brisk effervescence, whereas phenol ($\\text{p}K_a = 10$) does not. Introducing halogens near $-\\text{COOH}$ shifts $\\text{p}K_a$ from $4.76$ ($\\text{CH}_3\\text{COOH}$) down to $2.87$ ($\\text{ClCH}_2\\text{COOH}$) and $0.23$ ($\\text{CF}_3\\text{COOH}$).',
        question:
          '(a) Explain why ethanoic acid boils $21\\text{ K}$ higher than propan-1-ol of identical molar mass. (b) Why is ethanoic acid stronger than phenol? (c) Why is $\\text{CF}_3\\text{COOH}$ far more acidic than $\\text{ClCH}_2\\text{COOH}$? (d) Suggest one test to distinguish Benzoic acid from Phenol.',
        stepByStepAnalysis: [
          '(a) Ethanoic acid molecules associate in pairs through TWO strong intermolecular hydrogen bonds forming a stable cyclic 8-membered dimer that persists even in the vapour phase, requiring more thermal energy to vaporise than singly H-bonded propan-1-ol.',
          '(b) The carboxylate anion ($\\text{CH}_3\\text{COO}^-$) has two equivalent resonance forms sharing negative charge equally across two electronegative oxygen atoms, whereas phenoxide disperses negative charge onto less electronegative ring carbons.',
          '(c) Three strongly electronegative fluorine atoms in $\\text{CF}_3\\text{COOH}$ exert a massive cumulative $-I$ withdrawal compared to a single chlorine atom in $\\text{ClCH}_2\\text{COOH}$, heavily stabilising $\\text{CF}_3\\text{COO}^-$.',
          '(d) Aqueous $\\text{NaHCO}_3$ test: Benzoic acid produces brisk effervescence of $\\text{CO}_2$, whereas Phenol does not react.',
        ],
        finalAnswer:
          '(a) Cyclic H-bonded dimerisation; (b) Equivalent carboxylate resonance on two O atoms; (c) Stronger cumulative $-I$ effect of three F atoms; (d) Aqueous $\\text{NaHCO}_3$ test (brisk $\\text{CO}_2$ with Benzoic acid only).',
      },
      {
        id: 'c12-8-cbq6',
        code: 'CBSE · XII-08 · Q6 · 3-MARK MULTI-STEP CONVERSIONS',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Design concise step-by-step chemical conversions for two classic CBSE board targets: (a) Ethanoic acid ($\\text{CH}_3\\text{COOH}$) $\\to$ Methanamine ($\\text{CH}_3\\text{NH}_2$), and (b) Toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$) $\\to$ Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$).',
        question:
          'Write all intermediate structures, reagents, and named reactions used in (a) and (b).',
        stepByStepAnalysis: [
          '(a) Step 1 (Acid to Amide): Treat ethanoic acid with $\\text{SOCl}_2$ (or $\\text{NH}_3, \\Delta$) to obtain Ethanamide ($\\text{CH}_3\\text{CONH}_2$).',
          '(a) Step 2 (Step-down by 1 Carbon — Hoffmann Bromamide Degradation): Treat ethanamide with $\\text{Br}_2 + 4\\text{NaOH}$ to yield Methanamine ($\\text{CH}_3\\text{NH}_2$) + $\\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$.',
          '(b) Side-Chain Oxidation of Toluene: Reflux toluene with alkaline potassium permanganate ($\\text{KMnO}_4 / \\text{KOH}, \\Delta$) to form potassium benzoate, followed by acidification with dilute $\\text{H}_3\\text{O}^+$ to precipitate pure Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$).',
        ],
        finalAnswer:
          '(a) $\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3,\\ \\Delta} \\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{CH}_3\\text{NH}_2$; (b) $\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{(1)\\ \\text{KMnO}_4/\\text{KOH},\\ \\Delta\\quad (2)\\ \\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}$.',
      },
    ],
  },
  {
    id: 'c12-ch9',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 9,
    title: 'Amines',
    subtitle:
      'Gabriel phthalimide & Hoffmann bromamide syntheses, gas vs. aqueous basicity orders, Carbylamine & Hinsberg tests, aniline EAS traps, and benzenediazonium synthetic hub',
    accessionCode: 'ACC. XII.09 · NITROGEN BASES',
    linkedSpecimenId: 'titration-lab',
    diagramType: 'amine-basicity-diazonium',
    headerMeta: [
      'CBSE Weightage: 6 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'Basicity Trends & Diazonium Hub',
    ],
    curatorialLead:
      'A single lone pair on pyramidal $sp^3$ nitrogen governs the entire chemistry of amines. In water, $+I$ electron donation, ammonium-ion H-bond hydration, and steric crowding balance so secondary amines lead both methyl and ethyl series, while resonance drags aniline six orders of magnitude lower—yet turns its diazonium salt into aromatic chemistry’s most versatile synthetic hub.',
    examKeywords: [
      'Gabriel Phthalimide Synthesis',
      'Hoffmann Bromamide Degradation',
      'Fe/HCl Reduction',
      'Gas Phase Basicity',
      'Aqueous Basicity Order',
      'Lower pKb Stronger Base',
      'Aniline Resonance',
      'Carbylamine Test',
      'Hinsberg’s Reagent',
      'Benzenesulphonyl Chloride',
      'Azo-Dye Test',
      '2,4,6-Tribromoaniline',
      'Protection by Acetylation',
      'Anilinium Ion (47% meta)',
      'Friedel–Crafts Failure',
      'Zwitterion (Sulphanilic Acid)',
      'Diazotisation (273–278 K)',
      'Sandmeyer Reaction',
      'Gattermann Reaction',
      'Balz–Schiemann Reaction',
      'Coupling Reaction (Orange & Yellow Dyes)',
    ],
    confusedTermPairs: [
      {
        termA: 'Methylamines in Water (2° > 1° > 3° > NH₃)',
        termB: 'Ethylamines in Water (2° > 3° > 1° > NH₃)',
        distinction:
          'Secondary ($2^\\circ$) amine is the strongest base in BOTH series in water. For compact methyl groups, better H-bond hydration of $1^\\circ$ ammonium cation beats $3^\\circ$; for bulkier ethyl groups, stronger $+I$ release puts $3^\\circ$ slightly ahead of $1^\\circ$. In the gas phase, both follow $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$.',
      },
      {
        termA: 'Gabriel Phthalimide Synthesis (Pure 1° Aliphatic ONLY)',
        termB: 'Hoffmann Bromamide Degradation (Steps Down by 1 Carbon)',
        distinction:
          'Gabriel synthesis uses potassium phthalimide + $\\text{R–X}$ to make pure $1^\\circ$ aliphatic amines (cannot make aniline because aryl halides resist nucleophilic substitution). Hoffmann bromamide converts BOTH aliphatic and aromatic amides ($\\text{RCONH}_2$ or $\\text{ArCONH}_2$) into $1^\\circ$ amines having ONE carbon atom fewer.',
      },
      {
        termA: 'Carbylamine Test (1° Aliphatic & Aromatic Amines)',
        termB: 'Azo-Dye Test (1° Aromatic Amines ONLY)',
        distinction:
          'Heating with $\\text{CHCl}_3 + \\text{alc. KOH}$ gives foul-smelling isocyanide ($\\text{R–NC}$) for ALL primary ($1^\\circ$) amines—both ethylamine and aniline pass. To distinguish aniline from ethylamine or benzylamine, use the Azo-Dye test ($\\text{NaNO}_2/\\text{HCl}$ at $0\\text{–}5^\\circ\\text{C}$ + $\\beta$-naphthol $\\to$ orange-red dye for aniline only).',
      },
      {
        termA: 'Coupling with Phenol (pH 9–10 → Orange Dye)',
        termB: 'Coupling with Aniline (pH 4–5 → Yellow Dye)',
        distinction:
          'Both reactions preserve the $-\\text{N=N}-$ azo bridge! Phenol requires mildly alkaline medium ($\\text{pH } 9\\text{–}10$) to generate the strongly activating phenoxide ion ($\\text{C}_6\\text{H}_5\\text{O}^-$), whereas aniline requires mildly acidic medium ($\\text{pH } 4\\text{–}5$) so it remains reactive without complete protonation.',
      },
    ],
    examinerChecklist: [
      'Always check the PHASE in basicity ranking questions: Gas phase is strictly $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$, whereas Aqueous phase is $2^\\circ > 1^\\circ > 3^\\circ$ (Methyl) and $2^\\circ > 3^\\circ > 1^\\circ$ (Ethyl).',
      'Watch the $\\text{p}K_b$ inversion trap: LOWER $\\text{p}K_b$ = STRONGER base (HIGHER $K_b$). Read whether the question asks for increasing basic strength or decreasing $\\text{p}K_b$!',
      'In Gabriel Phthalimide Give-Reason answers, explicitly state: “Aryl halides do NOT undergo nucleophilic substitution with the phthalimide anion.”',
      'In Aniline Nitration ($47\\%$ meta) and Friedel–Crafts failure answers, name the exact positively charged species formed: anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$) and Lewis acid–base salt ($\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$).',
      'Never forget temperature $273\\text{–}278\\text{ K}$ ($0\\text{–}5^\\circ\\text{C}$) above the arrow in Diazotisation, and clearly write $\\text{pH } 9\\text{–}10$ (Phenol $\\to$ Orange dye) vs. $\\text{pH } 4\\text{–}5$ (Aniline $\\to$ Yellow dye) in Coupling reactions.',
    ],
    shortNotes: {
      examLabel: 'CBSE BOARD 2026–27 · CH 09 LAST-NIGHT REVISION',
      boardStyle: true,
      snapshot: [
        'Gas-phase basicity obeys pure $+I$ effect ($3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$), whereas aqueous basicity balances $+I$, H-bond hydration, and sterics: Methyl $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$; Ethyl $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$; Aniline ($\\text{p}K_b = 9.38$) is weakest.',
        'Master the 3 named preparations: $\\text{Fe/HCl}$ reduction (catalytic $\\text{HCl}$ regeneration), Gabriel phthalimide (pure $1^\\circ$ aliphatic ONLY), and Hoffmann bromamide (chain step-down by 1 carbon).',
        'Distinguish amine pairs cleanly with Carbylamine ($1^\\circ$ only), Hinsberg’s reagent ($1^\\circ$ $\\text{KOH}$-soluble, $2^\\circ$ $\\text{KOH}$-insoluble, $3^\\circ$ no reaction), and Azo-Dye test (Aniline vs. aliphatic/benzylamine).',
        'Remember Aniline’s 3 EAS traps (2,4,6-tribromoaniline, $47\\%$ meta-nitroaniline via anilinium ion, Friedel–Crafts salt failure) and the 8-branch Benzenediazonium synthetic wheel.',
      ],
      formulas: [
        {
          label: 'Hoffmann Bromamide Degradation (Step-Down by 1 C)',
          latex: '\\text{R–CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\xrightarrow{\\Delta} \\text{R–NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}',
        },
        {
          label: 'Basicity Relation (Lower pKb = Stronger Base)',
          latex: '\\text{p}K_b = -\\log K_b \\quad \\Longrightarrow \\quad \\text{Lower } \\text{p}K_b \\equiv \\text{Higher } K_b \\equiv \\text{Stronger Base}',
        },
        {
          label: 'Carbylamine Test (1° Aliphatic & Aromatic Amines Only)',
          latex: '\\text{R–NH}_2 + \\text{CHCl}_3 + 3\\text{KOH(alc.)} \\xrightarrow{\\Delta} \\text{R–NC (foul smell)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}',
        },
        {
          label: 'Diazotisation of Aniline (273–278 K)',
          latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{–}278\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}',
        },
      ],
      comparisonTable: {
        title: 'Hinsberg’s Test Quick Matrix (Benzenesulphonyl Chloride, C₆H₅SO₂Cl)',
        columns: ['Amine Class', 'Reaction with C₆H₅SO₂Cl', 'Solubility in Aq. KOH', 'Reason'],
        rows: [
          ['Primary ($1^\\circ$): $\\text{RNH}_2$', 'Forms $N$-alkylbenzenesulphonamide', 'Soluble (clear solution)', 'Retains one strongly acidic $\\text{N–H}$ proton'],
          ['Secondary ($2^\\circ$): $\\text{R}_2\\text{NH}$', 'Forms $N,N$-dialkylbenzenesulphonamide', 'Insoluble (precipitate stays)', 'No $\\text{N–H}$ hydrogen left on sulphonamide N'],
          ['Tertiary ($3^\\circ$): $\\text{R}_3\\text{N}$', 'No reaction at all', 'Unreacted amine layer', 'Zero $\\text{N–H}$ bonds available for attack'],
        ],
      },
      definitions: [
        {
          term: 'Gabriel Phthalimide Synthesis',
          text: 'Preparation of pure primary aliphatic amines by treating potassium phthalimide with an alkyl halide followed by alkaline hydrolysis; avoids $2^\\circ/3^\\circ$ contamination and fails for aryl halides.',
        },
        {
          term: 'Diazotisation',
          text: 'Conversion of a primary aromatic amine into an arenediazonium salt using $\\text{NaNO}_2 + \\text{HCl}$ at $273\\text{–}278\\text{ K}$ ($0\\text{–}5^\\circ\\text{C}$).',
        },
        {
          term: 'Zwitterion (Sulphanilic Acid)',
          text: 'Internal dipolar salt ($^+\\text{H}_3\\text{N–C}_6\\text{H}_4\\text{–SO}_3^-$) formed by proton transfer from the acidic $-\\text{SO}_3\\text{H}$ group to the basic $-\\text{NH}_2$ group of $p$-aminobenzenesulphonic acid.',
        },
      ],
      examPointers: [
        {
          title: 'Prefer Fe/HCl over Sn/HCl for Nitro Reduction',
          detail: 'Commercial reduction of nitrobenzene uses $\\text{Fe/HCl}$ because $\\text{FeCl}_2$ hydrolyses to regenerate $\\text{HCl}$, needing only a small catalytic quantity of acid.',
        },
        {
          title: 'Classic 3-Step Route: Aniline → 1,3,5-Tribromobenzene',
          detail: 'Brominate with $\\text{Br}_2/\\text{H}_2\\text{O}$ (gives 2,4,6-tribromoaniline), diazotise ($\\text{NaNO}_2/\\text{HCl}$ at $0\\text{–}5^\\circ\\text{C}$), then deaminate with $\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$.',
        },
        {
          title: 'Step-Up Amine Chain by 1 Carbon (CH₃NH₂ → C₂H₅NH₂)',
          detail: 'Convert via nitrous acid to alcohol, chlorinate with $\\text{PCl}_5$, substitute with $\\text{KCN}$, and reduce with $\\text{LiAlH}_4$.',
          latex: '\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{CH}_3\\text{OH} \\xrightarrow{\\text{PCl}_5} \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2',
        },
      ],
    },
    sections: [
      {
        heading: '01. Structure, Classification & Named Preparation Reactions',
        prose: [
          'Amines are alkyl or aryl derivatives of ammonia ($\\text{NH}_3$) in which one, two, or three hydrogen atoms are replaced by alkyl or aryl groups, yielding primary ($1^\\circ$, $\\text{R–NH}_2$), secondary ($2^\\circ$, $\\text{R}_2\\text{NH}$), and tertiary ($3^\\circ$, $\\text{R}_3\\text{N}$) amines. The nitrogen atom is $sp^3$ hybridised with three bonding orbitals and one unshared lone pair, giving a trigonal pyramidal geometry with a $\\text{C–N–E}$ bond angle slightly compressed below $109.5^\\circ$ (e.g., $108^\\circ$ in trimethylamine and $\\approx 107^\\circ$ in ammonia/methylamine) due to stronger lone pair–bond pair repulsion.',
          'Among industrial and laboratory syntheses, three CBSE named preparations appear almost every year: (1) Reduction of nitro compounds with $\\text{Fe/HCl}$—preferred over $\\text{Sn/HCl}$ because the $\\text{FeCl}_2$ formed during reaction undergoes hydrolysis to release $\\text{HCl}$ back into the vessel, so only a small catalytic quantity of $\\text{HCl}$ is needed to initiate the reduction; (2) Gabriel Phthalimide Synthesis—exclusively gives pure primary ($1^\\circ$) aliphatic amines free of $2^\\circ$, $3^\\circ$, or quaternary salt impurities; and (3) Hoffmann Bromamide Degradation—converts a primary amide into a primary amine containing one carbon atom fewer than the parent amide (the premier chain step-down reaction in organic conversions).',
        ],
        equations: [
          {
            label: '1. Reduction of Nitro Compounds (Fe/HCl Preferred — Catalytic HCl Regeneration)',
            latex: '\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Fe / HCl}} \\text{C}_6\\text{H}_5\\text{NH}_2 + 2\\text{H}_2\\text{O}',
          },
          {
            label: '2. Gabriel Phthalimide Synthesis (Pure 1° Aliphatic Amine ONLY)',
            latex: '\\text{Phthalimide} \\xrightarrow{\\text{alc. KOH}} \\text{Potassium phthalimide} \\xrightarrow{\\text{R–X}} N\\text{-Alkylphthalimide} \\xrightarrow{\\text{aq. NaOH}} \\text{R–NH}_2\\ (1^\\circ\\text{ aliphatic})',
          },
          {
            label: '3. Hoffmann Bromamide Degradation (Steps Down Carbon Chain by 1 Carbon)',
            latex: '\\text{R–CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\xrightarrow{\\Delta} \\text{R–NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}',
          },
          {
            label: '4. Reduction of Nitriles (Step-Up Route via KCN → LiAlH₄ or Na/C₂H₅OH)',
            latex: '\\text{R–C}\\equiv\\text{N} \\xrightarrow{\\text{LiAlH}_4\\text{ or }\\text{H}_2/\\text{Ni}} \\text{R–CH}_2\\text{NH}_2',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 1–2 Mark Give Reason',
            question: 'Why cannot aromatic primary amines (like Aniline) be prepared by Gabriel phthalimide synthesis?',
            points: [
              'Aryl halides (such as chlorobenzene or bromobenzene) do NOT undergo nucleophilic substitution with the potassium phthalimide anion.',
              'Resonance imparts partial double-bond character to the $\\text{C–X}$ bond and the electron-rich benzene ring repels the incoming nucleophile.',
            ],
          },
          {
            marksLabel: 'CBSE 1 Mark Give Reason',
            question: 'Why is reduction of nitro compounds with iron scrap and HCl preferred over tin and HCl?',
            points: [
              '$\\text{FeCl}_2$ formed during the reduction hydrolyses to release hydrochloric acid back into the reaction mixture.',
              'Therefore, only a small catalytic amount of $\\text{HCl}$ is required to initiate the reduction.',
            ],
          },
        ],
      },
      {
        heading: '02. Physical Properties & Basicity of Amines (Guaranteed 2–3 Marks)',
        prose: [
          'Boiling point trends among isomeric amines follow the exact order $1^\\circ > 2^\\circ > 3^\\circ$ (for example, butan-1-amine $350.8\\text{ K}$ > $N$-ethylmethanamine/diethylamine > $N,N$-dimethylethanamine $310.5\\text{ K}$). Primary amines possess two $\\text{N–H}$ bonds for extensive intermolecular hydrogen bonding, secondary amines have only one $\\text{N–H}$ bond, and tertiary amines lack $\\text{N–H}$ bonds altogether so they cannot form intermolecular H-bonds. Comparing functional groups of comparable molar mass, alcohols have higher boiling points than amines (and carboxylic acids higher still) because oxygen is more electronegative than nitrogen, creating stronger $\\text{O–H}\\cdots\\text{O}$ hydrogen bonds than $\\text{N–H}\\cdots\\text{N}$ bonds.',
          'Basic strength of amines is quantified by $K_b$ or $\\text{p}K_b = -\\log K_b$: remember the golden rule—LOWER $\\text{p}K_b$ means STRONGER BASE! In the gas phase, solvation is absent so basicity depends purely on the $+I$ electron-releasing effect of alkyl groups: $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$. In aqueous solution, three competing factors act together: (1) $+I$ inductive push increasing electron density on N ($3^\\circ > 2^\\circ > 1^\\circ$), (2) solvation/hydration energy of the conjugate ammonium cation via H-bonding with water ($1^\\circ > 2^\\circ > 3^\\circ$ because $\\text{RNH}_3^+$ forms 3 H-bonds vs. only 1 for $\\text{R}_3\\text{NH}^+$), and (3) steric hindrance blocking water molecules around bulky $3^\\circ$ cations.',
          'Balancing these three effects makes secondary ($2^\\circ$) amines the strongest aqueous bases in both series, while flipping $1^\\circ$ and $3^\\circ$ between methyl and ethyl groups: for compact methyl groups, solvation outweighs $+I$ giving $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$; for bulkier ethyl groups, the stronger $+I$ effect of three ethyl groups nudges $3^\\circ$ just above $1^\\circ$, giving $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$. Meanwhile, aromatic aniline ($\\text{p}K_b = 9.38$) is nearly a million times weaker than methylamine ($\\text{p}K_b = 3.38$) because the nitrogen lone pair is delocalised over the benzene ring across five resonance contributors, whereas the protonated anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$) retains only two Kekulé structures.',
        ],
        tables: [
          {
            title: 'CBSE Master Basicity Comparison Table (Gas Phase vs. Aqueous Phase)',
            columns: ['Series / Medium', 'Basic Strength Order (Strongest → Weakest)', 'Governing Factors'],
            rows: [
              ['Gas Phase (All Alkyls)', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$', 'Pure $+I$ inductive effect (no solvent hydration)'],
              ['Aqueous Methylamines', '$(\\text{CH}_3)_2\\text{NH}\\ (3.27) > \\text{CH}_3\\text{NH}_2\\ (3.38) > (\\text{CH}_3)_3\\text{N}\\ (4.22) > \\text{NH}_3\\ (4.75)$', 'Hydration of $1^\\circ$ cation dominates over small methyl $+I$'],
              ['Aqueous Ethylamines', '$(\\text{C}_2\\text{H}_5)_2\\text{NH}\\ (3.00) > (\\text{C}_2\\text{H}_5)_3\\text{N}\\ (3.25) > \\text{C}_2\\text{H}_5\\text{NH}_2\\ (3.29) > \\text{NH}_3\\ (4.75)$', 'Stronger $+I$ of three ethyl groups places $3^\\circ$ just above $1^\\circ$'],
              ['Aromatic vs. Aliphatic', 'Aliphatic amines ($\\text{p}K_b \\approx 3.0\\text{–}4.2$) $\\gg \\text{NH}_3\\ (4.75) \\gg$ Aniline ($\\text{p}K_b = 9.38$)', '$+M$ resonance delocalises N lone pair into benzene ring'],
            ],
          },
        ],
        equations: [
          {
            label: 'Basicity Constant & Golden pKb Rule',
            latex: '\\text{R–NH}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{R–NH}_3^+ + \\text{OH}^- \\qquad \\text{p}K_b = -\\log K_b\\quad (\\text{Lower } \\text{p}K_b = \\text{Stronger Base})',
          },
          {
            label: 'Aqueous Basicity Orders (Methyl vs. Ethyl Series)',
            latex: '(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3 \\quad | \\quad (\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 2 Mark Give Reason',
            question: 'Why is the pKb of aniline (9.38) much higher than that of methylamine (3.38)?',
            points: [
              'In aniline, the nitrogen lone pair is conjugated with the benzene ring and delocalised over ortho and para carbons (5 resonance structures), making it far less available for protonation.',
              'In methylamine, the electron-releasing $+I$ methyl group increases electron density on nitrogen, lowering $\\text{p}K_b$ and making it a much stronger base.',
            ],
          },
        ],
      },
      {
        heading: '03. Master Distinguishing Tests Vault (Carbylamine, Hinsberg & Azo-Dye)',
        prose: [
          'Chemical distinction of amine pairs is a guaranteed 2-mark question in CBSE Board exams. Three classic reagents cover every possible pair: (1) Carbylamine (Isocyanide) Test—heating any primary ($1^\\circ$) aliphatic OR aromatic amine with chloroform ($\\text{CHCl}_3$) and alcoholic $\\text{KOH}$ produces an intensely foul-smelling isocyanide (carbylamine); secondary ($2^\\circ$) and tertiary ($3^\\circ$) amines give NO reaction. (2) Hinsberg’s Test—using benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$) cleanly separates $1^\\circ$, $2^\\circ$, and $3^\\circ$ amines in a single workflow based on the acidity of the remaining $\\text{N–H}$ bond in aqueous $\\text{KOH}$.',
          '(3) Azo-Dye / Nitrous Acid Test—distinguishes primary aromatic amines (like Aniline) from primary aliphatic or aralkyl amines (like Ethylamine or Benzylamine, $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$). At $273\\text{–}278\\text{ K}$ with $\\text{NaNO}_2 + \\text{HCl}$, aniline forms a stable benzenediazonium chloride solution that couples with alkaline $\\beta$-naphthol to precipitate a brilliant scarlet-red / orange azo dye; aliphatic $1^\\circ$ amines (and benzylamine) form unstable aliphatic diazonium salts that immediately decompose with brisk effervescence of colourless $\\text{N}_2$ gas to give alcohols—no azo dye is formed.',
        ],
        tables: [
          {
            title: 'Hinsberg’s Test (Benzenesulphonyl Chloride, C₆H₅SO₂Cl) — 1° vs. 2° vs. 3° Amines',
            columns: ['Amine Type', 'Product with C₆H₅SO₂Cl', 'Behaviour in Aqueous KOH', 'Diagnostic Reason'],
            rows: [
              ['Primary ($1^\\circ$) Amine ($\\text{RNH}_2$)', '$N$-Alkylbenzenesulphonamide ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NHR}$)', 'Soluble in $\\text{KOH}$ (clear solution)', 'Electron-withdrawing $-\\text{SO}_2-$ makes the remaining $\\text{N–H}$ hydrogen strongly acidic'],
              ['Secondary ($2^\\circ$) Amine ($\\text{R}_2\\text{NH}$)', '$N,N$-Dialkylbenzenesulphonamide ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NR}_2$)', 'Insoluble in $\\text{KOH}$ (solid remains)', 'No $\\text{N–H}$ hydrogen present; hence non-acidic and alkali-insoluble'],
              ['Tertiary ($3^\\circ$) Amine ($\\text{R}_3\\text{N}$)', 'Does NOT react with Hinsberg’s reagent', 'Remains unreacted (soluble only in dil. acid)', 'No $\\text{N–H}$ bond available to displace $\\text{Cl}^-$ from $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$'],
            ],
          },
        ],
        equations: [
          {
            label: 'Carbylamine Test (ONLY 1° Aliphatic & Aromatic Amines)',
            latex: '\\text{R–NH}_2 + \\text{CHCl}_3 + 3\\text{KOH(alc.)} \\xrightarrow{\\Delta} \\text{R–NC (foul odour)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}',
          },
          {
            label: 'Hinsberg Reaction for 1° Amine (Acidic N–H → Soluble in KOH)',
            latex: '\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl} + \\text{R–NH}_2 \\longrightarrow \\text{C}_6\\text{H}_5\\text{SO}_2\\text{NH–R} + \\text{HCl} \\xrightarrow{\\text{KOH}} [\\text{C}_6\\text{H}_5\\text{SO}_2\\text{N–R}]^-\\text{K}^+\\text{ (Soluble)}',
          },
          {
            label: 'Azo-Dye Test (Aniline vs. Ethylamine / Benzylamine)',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl},\\ 0\\text{–}5^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\beta\\text{-Naphthol / NaOH}} \\text{Scarlet-Red / Orange Azo Dye}\\downarrow',
          },
        ],
        examTraps: [
          {
            title: 'Benzylamine Trap (C₆H₅CH₂NH₂ is Aliphatic-Type, NOT Aromatic!)',
            warning:
              'Never assume benzylamine gives a positive Azo-Dye test just because it has a benzene ring: its $-\\text{NH}_2$ group is attached to an $sp^3$ $-\\text{CH}_2-$ carbon, NOT directly to the ring, so it evolves $\\text{N}_2$ gas with $\\text{HNO}_2$ like an aliphatic $1^\\circ$ amine and fails the Azo-Dye test (only Aniline passes).',
          },
        ],
      },
      {
        heading: '04. Electrophilic Substitution of Aniline & Its 3 Famous CBSE Board Traps',
        prose: [
          'Because the $-\\text{NH}_2$ group donates its lone pair powerfully into the benzene ring ($+M$ effect), aniline is extraordinarily activating and ortho/para-directing. That extreme reactivity and basicity create three iconic CBSE Board exam traps that appear every single year.',
          'Trap 1 — Bromination & Protection by Acetylation: Treating aniline directly with bromine water at room temperature immediately substitutes ALL three ortho/para sites to precipitate white 2,4,6-tribromoaniline. To isolate monobrominated $p$-bromoaniline, we first protect (deactivate) the $-\\text{NH}_2$ group by acetylation with acetic anhydride ($(\\text{CH}_3\\text{CO})_2\\text{O}$) in pyridine to form acetanilide ($\\text{C}_6\\text{H}_5\\text{NHCOCH}_3$). In acetanilide, the nitrogen lone pair is shared with the carbonyl oxygen via amide resonance, lowering electron density pushed into the ring and permitting clean para-bromination in $\\text{CH}_3\\text{COOH}$, followed by hydrolysis ($\\text{H}^+/\\text{OH}^-$) to regenerate $p$-bromoaniline.',
          'Trap 2 — Direct Nitration Yields $47\\%$ meta-Nitroaniline: Although $-\\text{NH}_2$ is ortho/para-directing, nitrating aniline with $\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4$ at $288\\text{ K}$ gives $51\\%$ para, a shocking $47\\%$ meta, and $2\\%$ ortho-nitroaniline! In strongly acidic medium, a large fraction of aniline is protonated to the anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$), which lacks a lone pair and is strongly meta-directing. Protection via acetylation before nitration eliminates protonation and yields clean $p$-nitroaniline after hydrolysis.',
          'Trap 3 — Friedel–Crafts Failure & Sulphonation Zwitterion: Aniline completely fails Friedel–Crafts alkylation and acylation because basic aniline reacts directly with the Lewis acid catalyst anhydrous $\\text{AlCl}_3$ to form a coordinate salt ($\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$); the positively charged nitrogen acts as a strong ring deactivator. On sulphonation with conc. $\\text{H}_2\\text{SO}_4$ at $453\\text{–}473\\text{ K}$, aniline forms $p$-aminobenzenesulphonic acid (Sulphanilic acid), which exists as a dipolar Zwitterion ($^+\\text{H}_3\\text{N–C}_6\\text{H}_4\\text{–SO}_3^-$).',
        ],
        equations: [
          {
            label: 'Trap 1: Direct Bromination vs. Protected Monobromination',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + 3\\text{Br}_2(\\text{aq}) \\longrightarrow 2,4,6\\text{-Tribromoaniline (white ppt)} + 3\\text{HBr}',
          },
          {
            label: 'Protection Route to p-Bromoaniline (Acetylate → Brominate → Hydrolyse)',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{Py}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{Br}_2/\\text{CH}_3\\text{COOH}} p\\text{-BrC}_6\\text{H}_4\\text{NHCOCH}_3 \\xrightarrow{\\text{H}^+\\text{ or }\\text{OH}^-} p\\text{-BrC}_6\\text{H}_4\\text{NH}_2',
          },
          {
            label: 'Trap 2: Direct Nitration (47% meta via Anilinium Ion)',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{Conc. HNO}_3 + \\text{H}_2\\text{SO}_4,\\ 288\\text{ K}} p\\text{-Nitroaniline (51\\%)} + m\\text{-Nitroaniline (47\\%)} + o\\text{-Nitroaniline (2\\%)}',
          },
          {
            label: 'Sulphonation of Aniline → Sulphanilic Acid Zwitterion',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{H}_2\\text{SO}_4 \\xrightarrow{453\\text{–}473\\text{ K}} p\\text{-H}_2\\text{N–C}_6\\text{H}_4\\text{–SO}_3\\text{H} \\rightleftharpoons {}^+\\text{H}_3\\text{N–C}_6\\text{H}_4\\text{–SO}_3^-\\text{ (Zwitterion)}',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 1–2 Mark Give Reason',
            question: 'Why does aniline NOT undergo Friedel–Crafts alkylation or acylation?',
            points: [
              'Aniline (a Lewis base) reacts with the Lewis acid catalyst anhydrous $\\text{AlCl}_3$ to form a coordinate salt ($\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$).',
              'Because nitrogen acquires a positive charge, it acts as a strong deactivating group for further electrophilic substitution.',
            ],
          },
          {
            marksLabel: 'CBSE 1–2 Mark Give Reason',
            question: 'Why does nitration of aniline give a substantial amount (47%) of meta-nitroaniline?',
            points: [
              'In the strongly acidic nitrating mixture ($\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4$), aniline is protonated to the anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$).',
              'The positively charged $-\\text{NH}_3^+$ group is strongly meta-directing, generating $47\\%$ meta-nitroaniline.',
            ],
          },
        ],
      },
      {
        heading: '05. Diazonium Salts (ArN₂⁺Cl⁻) & Azo-Dye Coupling Reactions',
        prose: [
          'Primary aromatic amines react with cold nitrous acid (generated in situ from $\\text{NaNO}_2 + 2\\text{HCl}$) at $273\\text{–}278\\text{ K}$ ($0\\text{–}5^\\circ\\text{C}$) to form arenediazonium salts such as benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$)—a reaction called Diazotisation. Aromatic diazonium salts are markedly more stable at low temperatures than aliphatic diazonium salts because the positive charge on the diazonium nitrogen is dispersed over the benzene ring through resonance.',
          'Benzenediazonium chloride serves as the central synthetic wheel of aromatic chemistry (see Plate II above) across two classes of reactions: (A) Reactions involving displacement of $\\text{N}_2$ gas—Sandmeyer ($\\text{Cu}_2\\text{Cl}_2/\\text{HCl} \\to \\text{PhCl}$, $\\text{Cu}_2\\text{Br}_2/\\text{HBr} \\to \\text{PhBr}$, $\\text{CuCN/KCN} \\to \\text{PhCN}$), Gattermann ($\\text{Cu/HCl}$ or $\\text{Cu/HBr}$), Iodination (warm $\\text{KI} \\to \\text{PhI}$), Balz–Schiemann ($\\text{HBF}_4, \\Delta \\to \\text{PhF}$), Deamination/Reduction ($\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$ or $\\text{CH}_3\\text{CH}_2\\text{OH} \\to \\text{C}_6\\text{H}_6$), and Hydrolysis (warm $\\text{H}_2\\text{O}$ at $283\\text{ K} \\to \\text{C}_6\\text{H}_5\\text{OH}$).',
          '(B) Coupling Reactions involving RETENTION of the diazo ($-\\text{N=N}-$) group: Benzenediazonium ion acts as a mild electrophile that attacks electron-rich activated rings at the para position to yield extended conjugated azo dyes. With phenol in mildly alkaline medium ($\\text{pH } 9\\text{–}10$), it gives $p$-hydroxyazobenzene (Orange dye); with aniline in mildly acidic medium ($\\text{pH } 4\\text{–}5$), it gives $p$-aminoazobenzene (Yellow dye).',
        ],
        equations: [
          {
            label: 'Diazotisation of Aniline (Strict Temperature Control: 273–278 K)',
            latex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{–}278\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}',
          },
          {
            label: 'Azo Coupling with Phenol (Mild Alkaline, pH 9–10 → Orange Dye)',
            latex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-,\\ \\text{pH } 9\\text{–}10} p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5\\text{ (Orange Dye)} + \\text{Cl}^- + \\text{H}_2\\text{O}',
          },
          {
            label: 'Azo Coupling with Aniline (Mild Acidic, pH 4–5 → Yellow Dye)',
            latex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{H}^+,\\ \\text{pH } 4\\text{–}5} p\\text{-H}_2\\text{N–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5\\text{ (Yellow Dye)} + \\text{Cl}^- + \\text{H}_2\\text{O}',
          },
          {
            label: 'Deamination of Diazonium Salt (Replacement by –H via H₃PO₂)',
            latex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\longrightarrow \\text{C}_6\\text{H}_6 + \\text{N}_2\\uparrow + \\text{H}_3\\text{PO}_3 + \\text{HCl}',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 1–2 Mark Give Reason',
            question: 'Why are aromatic diazonium salts more stable than aliphatic diazonium salts?',
            points: [
              'Arenediazonium ions ($\\text{C}_6\\text{H}_5\\text{–N}_2^+$) are stabilised by resonance dispersal of the positive charge over the ortho and para positions of the benzene ring.',
              'Aliphatic diazonium ions ($\\text{R–N}_2^+$) lack resonance stabilisation and immediately expel $\\text{N}_2$ gas to form carbocations and alcohols.',
            ],
          },
        ],
      },
    ],
    ncertSolutions: [
      {
        id: 'c12-9-q1',
        questionNumber: 'NCERT EXERCISE 9.4',
        badgeTag: '★ CBSE Most Repeated · Basicity Ranking (2-Mark)',
        question:
          'Arrange the following: (i) In increasing order of basic strength in aqueous solution: $\\text{C}_2\\text{H}_5\\text{NH}_2$, $(\\text{C}_2\\text{H}_5)_2\\text{NH}$, $(\\text{C}_2\\text{H}_5)_3\\text{N}$, $\\text{C}_6\\text{H}_5\\text{NH}_2$; (ii) In decreasing order of $\\text{p}K_b$ values: $\\text{C}_2\\text{H}_5\\text{NH}_2$, $\\text{C}_6\\text{H}_5\\text{NHCH}_3$, $(\\text{C}_2\\text{H}_5)_2\\text{NH}$, $\\text{C}_6\\text{H}_5\\text{NH}_2$; (iii) In increasing order of basic strength in the gas phase: $\\text{C}_2\\text{H}_5\\text{NH}_2$, $(\\text{C}_2\\text{H}_5)_2\\text{NH}$, $(\\text{C}_2\\text{H}_5)_3\\text{N}$, $\\text{NH}_3$.',
        solutionSteps: [
          '(i) Aqueous basic strength (Ethyl series + Aniline): Aniline is weakest due to lone-pair resonance into the benzene ring. Among aqueous ethylamines, $+I$, solvation, and steric effects give $2^\\circ > 3^\\circ > 1^\\circ$. Increasing basic strength: $\\text{C}_6\\text{H}_5\\text{NH}_2 < \\text{C}_2\\text{H}_5\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_3\\text{N} < (\\text{C}_2\\text{H}_5)_2\\text{NH}$.',
          '(ii) Decreasing order of $\\text{p}K_b$ values (Weakest base FIRST $\\to$ Strongest base LAST, since Higher $\\text{p}K_b$ = Weaker Base): Aniline ($9.38$) > $N$-Methylaniline ($9.30$, slight $+I$ of $-\\text{CH}_3$ helps slightly) > Ethylamine ($3.29$) > Diethylamine ($3.00$).',
          '(iii) Gas-phase basic strength: Solvation is absent, so basicity strictly follows the number of electron-releasing $+I$ ethyl groups: $\\text{NH}_3 < \\text{C}_2\\text{H}_5\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_2\\text{NH} < (\\text{C}_2\\text{H}_5)_3\\text{N}$.',
        ],
        equation:
          '\\text{(i) } \\text{C}_6\\text{H}_5\\text{NH}_2 < \\text{C}_2\\text{H}_5\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_3\\text{N} < (\\text{C}_2\\text{H}_5)_2\\text{NH} \\quad | \\quad \\text{(ii) } \\text{p}K_b: \\text{C}_6\\text{H}_5\\text{NH}_2 > \\text{C}_6\\text{H}_5\\text{NHCH}_3 > \\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_2\\text{NH}',
      },
      {
        id: 'c12-9-q2',
        questionNumber: 'NCERT EXERCISE 9.3',
        badgeTag: '★ CBSE Most Repeated · Classic 5-Part Account For',
        question:
          'Account for the following: (i) $\\text{p}K_b$ of aniline is more than that of methylamine; (ii) Ethylamine is soluble in water whereas aniline is not; (iii) Aniline does not undergo Friedel–Crafts reaction; (iv) Diazonium salts of aromatic amines are more stable than those of aliphatic amines; (v) Gabriel phthalimide synthesis is preferred for synthesising primary aliphatic amines.',
        solutionSteps: [
          '(i) In aniline, the lone pair on nitrogen is delocalised over the benzene ring through $+M$ resonance and is less available for protonation, whereas in methylamine the $+I$ methyl group increases electron density on N. Hence aniline is a weaker base and has a higher $\\text{p}K_b$.',
          '(ii) Ethylamine forms strong intermolecular hydrogen bonds with water molecules. In aniline, the large hydrophobic phenyl ($-\\text{C}_6\\text{H}_5$) ring dramatically lowers the extent of H-bonding with water, rendering it virtually insoluble.',
          '(iii) Basic aniline reacts with Lewis acid catalyst anhydrous $\\text{AlCl}_3$ to form a salt ($\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$); the positively charged nitrogen strongly deactivates the benzene ring toward Friedel–Crafts electrophilic substitution.',
          '(iv) Aromatic diazonium ions ($\\text{C}_6\\text{H}_5\\text{N}_2^+$) are stabilised by resonance dispersal of the positive charge over the benzene ring, whereas aliphatic diazonium ions lack resonance stabilisation and decompose rapidly.',
          '(v) Gabriel phthalimide synthesis selectively forms pure primary ($1^\\circ$) aliphatic amines without contamination by secondary ($2^\\circ$) or tertiary ($3^\\circ$) amines (unlike ammonolysis of alkyl halides).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{AlCl}_3 \\longrightarrow [\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-]\\quad (\\text{Strongly Deactivating Salt})',
      },
      {
        id: 'c12-9-q3',
        questionNumber: 'NCERT EXERCISE 9.2',
        badgeTag: '★ CBSE Most Repeated · 5 Classic Distinguishing Tests',
        question:
          'Give one chemical test to distinguish between each pair of compounds: (i) Methylamine and Dimethylamine, (ii) Secondary and Tertiary amines, (iii) Ethylamine and Aniline, (iv) Aniline and Benzylamine, (v) Aniline and $N$-Methylaniline.',
        solutionSteps: [
          '(i) Methylamine ($1^\\circ$) vs. Dimethylamine ($2^\\circ$): Carbylamine test ($\\text{CHCl}_3 + \\text{alc. KOH}, \\Delta$). Methylamine gives a foul-smelling methyl isocyanide ($\\text{CH}_3\\text{NC}$); dimethylamine does not react. (Hinsberg’s test also works: $1^\\circ$ product is $\\text{KOH}$-soluble, $2^\\circ$ is $\\text{KOH}$-insoluble.)',
          '(ii) Secondary ($2^\\circ$) vs. Tertiary ($3^\\circ$) amines: Hinsberg’s test ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$). Secondary amine forms a solid $N,N$-dialkylbenzenesulphonamide insoluble in $\\text{KOH}$; tertiary amine does not react at all.',
          '(iii) Ethylamine vs. Aniline: Azo-Dye test ($\\text{NaNO}_2 + \\text{HCl}$ at $0\\text{–}5^\\circ\\text{C}$, then alkaline $\\beta$-naphthol). Aniline gives a brilliant scarlet-red/orange azo dye precipitate; ethylamine evolves colourless $\\text{N}_2$ gas bubbles and forms ethanol (no dye).',
          '(iv) Aniline vs. Benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$): Azo-Dye / Nitrous acid test at $0\\text{–}5^\\circ\\text{C}$. Aniline forms a stable diazonium salt giving an orange-red dye with $\\beta$-naphthol; benzylamine evolves brisk $\\text{N}_2$ gas to form benzyl alcohol (no dye).',
          '(v) Aniline ($1^\\circ$) vs. $N$-Methylaniline ($2^\\circ$): Carbylamine test ($\\text{CHCl}_3 + \\text{alc. KOH}, \\Delta$). Aniline gives foul-smelling phenyl isocyanide ($\\text{C}_6\\text{H}_5\\text{NC}$); $N$-methylaniline gives no reaction.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{NC (foul smell)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}',
      },
      {
        id: 'c12-9-q4',
        questionNumber: 'NCERT EXERCISE 9.7',
        badgeTag: '★ CBSE Most Repeated · Aniline Protection & Nitration',
        question:
          'Why does acetylation of the $-\\text{NH}_2$ group of aniline reduce its activating effect? Explain how $p$-nitroaniline is prepared from aniline without getting $47\\%$ of the meta-isomer.',
        solutionSteps: [
          'Part 1 (Why Acetylation Reduces Activation): On acetylation with $(\\text{CH}_3\\text{CO})_2\\text{O}$/pyridine, aniline forms acetanilide ($\\text{C}_6\\text{H}_5\\text{NHCOCH}_3$). The lone pair on nitrogen enters into resonance with the adjacent electron-withdrawing carbonyl group ($-\\text{COCH}_3$), making it far less available for donation into the benzene ring.',
          'Part 2 (Preparation of Pure $p$-Nitroaniline): Step 1 — Protect aniline with acetic anhydride/pyridine to form acetanilide. Step 2 — Nitrate acetanilide with $\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4$ at $288\\text{ K}$: since acetanilide is much less basic, protonation is avoided and bulky $-\\text{NHCOCH}_3$ directs selectively to the para position ($p$-nitroacetanilide as major product). Step 3 — Hydrolyse with $\\text{H}^+$ or $\\text{OH}^-$ to obtain pure $p$-nitroaniline.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{Py}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4,\\ 288\\text{ K}} p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–NHCOCH}_3 \\xrightarrow{\\text{H}^+\\text{ or }\\text{OH}^-} p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–NH}_2',
      },
      {
        id: 'c12-9-q5',
        questionNumber: 'NCERT EXERCISE 9.5 & 9.11',
        badgeTag: '★ CBSE Most Repeated · Top 6 Organic Conversions',
        question:
          'Accomplish the following conversions: (i) Ethanoic acid $\\to$ Methanamine, (ii) Methanamine $\\to$ Ethanamine, (iii) Aniline $\\to$ 1,3,5-Tribromobenzene, (iv) Nitrobenzene $\\to$ Benzoic acid, (v) Aniline $\\to$ $p$-Bromoaniline, (vi) Benzamide $\\to$ Toluene.',
        solutionSteps: [
          '(i) Ethanoic acid $\\to$ Methanamine (Step-Down): $\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3,\\ \\Delta} \\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2 + 4\\text{NaOH}} \\text{CH}_3\\text{NH}_2$ (Hoffmann Bromamide).',
          '(ii) Methanamine $\\to$ Ethanamine (Step-Up): $\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{CH}_3\\text{OH} \\xrightarrow{\\text{PCl}_5} \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2$.',
          '(iii) Aniline $\\to$ 1,3,5-Tribromobenzene: $\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} 2,4,6\\text{-Tribromoaniline} \\xrightarrow{\\text{NaNO}_2/\\text{HCl},\\ 0\\text{–}5^\\circ\\text{C}} \\text{Diazonium salt} \\xrightarrow{\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}} 1,3,5\\text{-Tribromobenzene}$.',
          '(iv) Nitrobenzene $\\to$ Benzoic acid: $\\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Fe/HCl}} \\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl},\\ 273\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN/KCN}} \\text{C}_6\\text{H}_5\\text{CN} \\xrightarrow{\\text{H}_3\\text{O}^+,\\ \\Delta} \\text{C}_6\\text{H}_5\\text{COOH}$.',
          '(v) Aniline $\\to$ $p$-Bromoaniline: $\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{Py}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{Br}_2/\\text{CH}_3\\text{COOH}} p\\text{-BrC}_6\\text{H}_4\\text{NHCOCH}_3 \\xrightarrow{\\text{H}^+/\\text{OH}^-} p\\text{-BrC}_6\\text{H}_4\\text{NH}_2$.',
          '(vi) Benzamide $\\to$ Toluene: $\\text{C}_6\\text{H}_5\\text{CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}} \\text{C}_6\\text{H}_6 \\xrightarrow{\\text{CH}_3\\text{Cl}/\\text{Anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{CH}_3$.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} 2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl}} 2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}} 1,3,5\\text{-Tribromobenzene}',
      },
      {
        id: 'c12-9-q6',
        questionNumber: 'NCERT EXERCISE 9.9',
        badgeTag: '★ CBSE Most Repeated · Complete the Chains A, B, C',
        question:
          'Give the structures of A, B, and C in the following four NCERT reaction sequences: (i) $\\text{CH}_3\\text{CH}_2\\text{I} \\xrightarrow{\\text{NaCN}} A \\xrightarrow{\\text{OH}^-\\text{ partial hyd.}} B \\xrightarrow{\\text{NaOH}+\\text{Br}_2} C$; (ii) $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN}} A \\xrightarrow{\\text{H}_2\\text{O}/\\text{H}^+} B \\xrightarrow{\\text{NH}_3,\\ \\Delta} C$; (iii) $\\text{CH}_3\\text{CH}_2\\text{Br} \\xrightarrow{\\text{KCN}} A \\xrightarrow{\\text{LiAlH}_4} B \\xrightarrow{\\text{HNO}_2,\\ 0^\\circ\\text{C}} C$; (iv) $\\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Fe/HCl}} A \\xrightarrow{\\text{NaNO}_2+\\text{HCl},\\ 273\\text{ K}} B \\xrightarrow{\\text{H}_2\\text{O},\\ \\Delta} C$.',
        solutionSteps: [
          '(i) $\\text{A} = \\text{CH}_3\\text{CH}_2\\text{CN}$ (Propanenitrile) $\\to$ $\\text{B} = \\text{CH}_3\\text{CH}_2\\text{CONH}_2$ (Propanamide, partial hydrolysis) $\\to$ $\\text{C} = \\text{CH}_3\\text{CH}_2\\text{NH}_2$ (Ethanamine, Hoffmann bromamide).',
          '(ii) $\\text{A} = \\text{C}_6\\text{H}_5\\text{CN}$ (Benzonitrile, Sandmeyer) $\\to$ $\\text{B} = \\text{C}_6\\text{H}_5\\text{COOH}$ (Benzoic acid, complete hydrolysis) $\\to$ $\\text{C} = \\text{C}_6\\text{H}_5\\text{CONH}_2$ (Benzamide).',
          '(iii) $\\text{A} = \\text{CH}_3\\text{CH}_2\\text{CN}$ (Propanenitrile) $\\to$ $\\text{B} = \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$ (Propan-1-amine, $\\text{LiAlH}_4$ reduction) $\\to$ $\\text{C} = \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$ (Propan-1-ol, aliphatic diazotisation hydrolysis).',
          '(iv) $\\text{A} = \\text{C}_6\\text{H}_5\\text{NH}_2$ (Aniline) $\\to$ $\\text{B} = \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ (Benzenediazonium chloride) $\\to$ $\\text{C} = \\text{C}_6\\text{H}_5\\text{OH}$ (Phenol).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN}} \\text{C}_6\\text{H}_5\\text{CN}\\ (A) \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}\\ (B) \\xrightarrow{\\text{NH}_3,\\ \\Delta} \\text{C}_6\\text{H}_5\\text{CONH}_2\\ (C)',
      },
      {
        id: 'c12-9-q7',
        questionNumber: 'NCERT EXERCISE 9.10',
        badgeTag: '★ CBSE Most Repeated · 5-Mark Organic Identification',
        question:
          'An aromatic compound A on treatment with aqueous ammonia and heating forms compound B which on heating with $\\text{Br}_2$ and $\\text{KOH}$ forms a compound C of molecular formula $\\text{C}_6\\text{H}_7\\text{N}$. Write the structures and IUPAC names of compounds A, B, and C.',
        solutionSteps: [
          'Step 1 (Deduce C): Compound B reacts with $\\text{Br}_2 + \\text{KOH}$ (Hoffmann Bromamide Degradation) to form an aromatic amine C of molecular formula $\\text{C}_6\\text{H}_7\\text{N}$. The only aromatic primary amine matching $\\text{C}_6\\text{H}_7\\text{N}$ is Aniline (Benzenamine, $\\text{C}_6\\text{H}_5\\text{NH}_2$).',
          'Step 2 (Work Backward to B): Since Hoffmann bromamide removes the carbonyl carbon ($>\\text{C=O}$) from a primary amide ($\\text{Ar–CONH}_2 \\to \\text{Ar–NH}_2$), compound B must be Benzamide ($\\text{C}_6\\text{H}_5\\text{CONH}_2$).',
          'Step 3 (Work Backward to A): Compound A reacts with aqueous $\\text{NH}_3$ followed by heating to yield benzamide B; therefore A is Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$).',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{COOH}\\ (A) \\xrightarrow{\\text{aq. NH}_3,\\ \\Delta} \\text{C}_6\\text{H}_5\\text{CONH}_2\\ (B) \\xrightarrow{\\text{Br}_2 + 4\\text{KOH},\\ \\Delta} \\text{C}_6\\text{H}_5\\text{NH}_2\\ (C,\\ \\text{C}_6\\text{H}_7\\text{N})',
      },
      {
        id: 'c12-9-q8',
        questionNumber: 'NCERT EXERCISE 9.12',
        badgeTag: '★ CBSE Most Repeated · 5 Named Reactions Vault',
        question:
          'Write short notes with balanced chemical equations on: (i) Carbylamine reaction, (ii) Diazotisation, (iii) Hoffmann’s bromamide reaction, (iv) Coupling reaction, and (v) Gabriel phthalimide synthesis.',
        solutionSteps: [
          '(i) Carbylamine reaction: $\\text{R–NH}_2 + \\text{CHCl}_3 + 3\\text{KOH(alc.)} \\xrightarrow{\\Delta} \\text{R–NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$ (foul-smelling isocyanide test exclusively for $1^\\circ$ amines).',
          '(ii) Diazotisation: $\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{–}278\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$.',
          '(iii) Hoffmann’s bromamide reaction: $\\text{R–CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\longrightarrow \\text{R–NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$ (primary amine with 1 fewer carbon).',
          '(iv) Coupling reaction: $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-,\\ \\text{pH } 9\\text{–}10} p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5$ (Orange dye) $+ \\text{Cl}^- + \\text{H}_2\\text{O}$.',
          '(v) Gabriel phthalimide synthesis: Phthalimide $+ \\text{alc. KOH} \\to$ Potassium phthalimide $\\xrightarrow{\\text{R–X}} N\\text{-Alkylphthalimide} \\xrightarrow{\\text{aq. NaOH}} \\text{R–NH}_2$ (pure $1^\\circ$ aliphatic amine) $+$ Sodium phthalate.',
        ],
        equation:
          '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{H}^+,\\ \\text{pH } 4\\text{–}5} p\\text{-H}_2\\text{N–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5\\ (\\text{Yellow Dye}) + \\text{Cl}^- + \\text{H}_2\\text{O}',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-9-cbq1',
        code: 'CBSE · XII-09 · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Direct nitration of aniline with concentrated $\\text{HNO}_3$ and concentrated $\\text{H}_2\\text{SO}_4$ at $288\\text{ K}$ yields a significant proportion ($47\\%$) of $m$-nitroaniline. Reason (R): In strongly acidic medium, aniline gets protonated to form the anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$), which is strongly meta-directing.',
        question:
          'Choose the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Evaluate Assertion (A): Direct nitration of aniline gives $51\\%$ para, $47\\%$ meta, and $2\\%$ ortho-nitroaniline — TRUE.',
          'Evaluate Reason (R): Protonation converts ortho/para-directing $-\\text{NH}_2$ into electron-withdrawing meta-directing $-\\text{NH}_3^+$ — TRUE and directly explains A.',
        ],
        finalAnswer:
          'Option (A): Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-9-cbq2',
        code: 'CBSE · XII-09 · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Aniline can be conveniently prepared in high yield by Gabriel phthalimide synthesis using bromobenzene. Reason (R): Aryl halides do not undergo nucleophilic substitution readily with the anion formed by phthalimide.',
        question:
          'Choose the correct option: (A) Both A and R are true and R explains A; (B) Both A and R are true but R does not explain A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Evaluate Assertion (A): Aniline CANNOT be prepared by Gabriel phthalimide synthesis — Assertion (A) is FALSE.',
          'Evaluate Reason (R): Aryl halides resist nucleophilic substitution with potassium phthalimide due to partial double-bond character of the $\\text{C–Br}$ bond — Reason (R) is TRUE.',
        ],
        finalAnswer: 'Option (D): Assertion (A) is false, but Reason (R) is true.',
      },
      {
        id: 'c12-9-cbq3',
        code: 'CBSE · XII-09 · Q3 · HINSBERG 1°/2°/3° DISTINCTION (3 MARKS)',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Three isomeric amines X, Y, and Z have molecular formula $\\text{C}_3\\text{H}_9\\text{N}$. Each is treated separately with Hinsberg’s reagent (benzenesulphonyl chloride, $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$) followed by aqueous $\\text{KOH}$: X gives a precipitate that dissolves in $\\text{KOH}$; Y gives a precipitate that remains insoluble in $\\text{KOH}$; Z shows no reaction with Hinsberg’s reagent.',
        question:
          '(a) Identify the amine class, structure, and IUPAC name of X, Y, and Z. (b) Explain the chemical reason for the solubility difference between the sulphonamides of X and Y. (3 Marks)',
        stepByStepAnalysis: [
          '(a) Identify X ($1^\\circ$ amine): Reacts with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ to give $N$-propylbenzenesulphonamide (soluble in $\\text{KOH}$) $\\implies$ X = $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$ (Propan-1-amine) [or Propan-2-amine] [1 Mark].',
          '(a) Identify Y ($2^\\circ$ amine) & Z ($3^\\circ$ amine): Y forms $\\text{KOH}$-insoluble $N$-ethyl-$N$-methylbenzenesulphonamide $\\implies$ Y = $\\text{CH}_3\\text{CH}_2\\text{NHCH}_3$ ($N$-Methylethanamine). Z does not react $\\implies$ Z = $(\\text{CH}_3)_3\\text{N}$ ($N,N$-Dimethylmethanamine) [1 Mark].',
          '(b) Solubility Reason: The sulphonamide from X ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NHR}$) still carries a hydrogen on nitrogen that is strongly acidic due to the electron-withdrawing $-\\text{SO}_2-$ group, so it forms a water-soluble potassium salt in $\\text{KOH}$. The sulphonamide from Y ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NR}_2$) has NO $\\text{N–H}$ proton and therefore remains insoluble [1 Mark].',
        ],
        finalAnswer:
          'X = Propan-1-amine ($1^\\circ$, $\\text{KOH}$-soluble sulphonamide via acidic $\\text{N–H}$); Y = $N$-Methylethanamine ($2^\\circ$, $\\text{KOH}$-insoluble sulphonamide, no $\\text{N–H}$); Z = $N,N$-Dimethylmethanamine ($3^\\circ$, no reaction).',
      },
      {
        id: 'c12-9-cbq4',
        code: 'CBSE · XII-09 · Q4 · COMPLETE DIAZONIUM CONVERSIONS (3 MARKS)',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Starting from freshly prepared Benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$), a student performs four parallel conversions to obtain: (i) Phenol ($\\text{C}_6\\text{H}_5\\text{OH}$), (ii) Benzene ($\\text{C}_6\\text{H}_6$), (iii) Benzonitrile ($\\text{C}_6\\text{H}_5\\text{CN}$), and (iv) an Orange Azo Dye ($p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5$).',
        question:
          'Write the exact reagents, reaction conditions, and balanced chemical equations for all four transformations. (3 Marks)',
        stepByStepAnalysis: [
          '(i) To Phenol (Hydrolysis): Warm aqueous solution of $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ at $283\\text{ K}$: $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{283\\text{ K}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{HCl}$ [0.75 Mark].',
          '(ii) To Benzene (Deamination): Treat with hypophosphorous acid ($\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$) [or $\\text{CH}_3\\text{CH}_2\\text{OH}$]: $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_6 + \\text{N}_2\\uparrow + \\text{H}_3\\text{PO}_3 + \\text{HCl}$ [0.75 Mark].',
          '(iii) To Benzonitrile (Sandmeyer): Treat with $\\text{CuCN/KCN}$: $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN/KCN}} \\text{C}_6\\text{H}_5\\text{CN} + \\text{N}_2\\uparrow$ [0.75 Mark].',
          '(iv) To Orange Azo Dye (Coupling): Treat with Phenol in mild alkali ($\\text{OH}^-,\\ \\text{pH } 9\\text{–}10,\\ 273\\text{–}278\\text{ K}$): $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-} p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5 + \\text{Cl}^- + \\text{H}_2\\text{O}$ [0.75 Mark].',
        ],
        finalAnswer:
          '(i) Warm $\\text{H}_2\\text{O}$ ($283\\text{ K}$) $\\to \\text{PhOH}$; (ii) $\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\to \\text{PhH}$; (iii) $\\text{CuCN/KCN} \\to \\text{PhCN}$; (iv) Phenol / $\\text{OH}^-$ ($\\text{pH } 9\\text{–}10$) $\\to p$-Hydroxyazobenzene (Orange dye).',
      },
      {
        id: 'c12-9-cbq5',
        code: 'CBSE · XII-09 · Q5 · CASE-BASED QUESTION (4 MARKS)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'NCERT experimental $\\text{p}K_b$ values in aqueous solution at $298\\text{ K}$ are recorded as follows: $\\text{NH}_3 = 4.75$, $\\text{CH}_3\\text{NH}_2 = 3.38$, $(\\text{CH}_3)_2\\text{NH} = 3.27$, $(\\text{CH}_3)_3\\text{N} = 4.22$, $\\text{C}_2\\text{H}_5\\text{NH}_2 = 3.29$, $(\\text{C}_2\\text{H}_5)_2\\text{NH} = 3.00$, $(\\text{C}_2\\text{H}_5)_3\\text{N} = 3.25$, and $\\text{C}_6\\text{H}_5\\text{NH}_2 = 9.38$.',
        question:
          '(a) Identify the strongest and weakest base in the dataset above. (1 Mark) (b) Why does the basicity order reverse between $1^\\circ$ and $3^\\circ$ amines when switching from Methylamines to Ethylamines in water? (2 Marks) (c) Predict the order of basicity among $\\text{CH}_3\\text{NH}_2$, $(\\text{CH}_3)_2\\text{NH}$, and $(\\text{CH}_3)_3\\text{N}$ if measured in the gaseous phase. (1 Mark)',
        stepByStepAnalysis: [
          '(a) Lower $\\text{p}K_b$ = Stronger base. Strongest base: Diethylamine ($(\\text{C}_2\\text{H}_5)_2\\text{NH}$, $\\text{p}K_b = 3.00$); Weakest base: Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$, $\\text{p}K_b = 9.38$) [1 Mark].',
          '(b) Aqueous reversal ($2^\\circ > 1^\\circ > 3^\\circ$ vs. $2^\\circ > 3^\\circ > 1^\\circ$): In water, $+I$ inductive push favours $3^\\circ$, whereas H-bond hydration of the ammonium cation favours $1^\\circ$ (3 H-bonds vs. 1 for $3^\\circ$) and steric crowding hinders $3^\\circ$. With small methyl groups, superior hydration of $\\text{CH}_3\\text{NH}_3^+$ outweighs $+I$ so $1^\\circ > 3^\\circ$. With ethyl groups, the stronger $+I$ release of three $-\\text{C}_2\\text{H}_5$ groups compensates for lower hydration, pushing $3^\\circ$ ($3.25$) slightly ahead of $1^\\circ$ ($3.29$) [2 Marks].',
          '(c) Gas Phase Order: Without solvent hydration, only the $+I$ effect acts $\\implies (\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2$ [1 Mark].',
        ],
        finalAnswer:
          '(a) Strongest: $(\\text{C}_2\\text{H}_5)_2\\text{NH}$ ($\\text{p}K_b = 3.00$); Weakest: Aniline ($\\text{p}K_b = 9.38$); (b) Hydration outweighs $+I$ in methyl ($1^\\circ > 3^\\circ$), while stronger $+I$ of three ethyl groups puts $3^\\circ > 1^\\circ$; (c) Gas phase: $(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2$.',
      },
      {
        id: 'c12-9-cbq6',
        code: 'CBSE · XII-09 · Q6 · STEP-UP & STEP-DOWN AMINE CONVERSIONS (3 MARKS)',
        questionType: 'Organic Identification',
        marks: 3,
        scenario:
          'Carbon-chain ascent (step-up) and descent (step-down) of primary aliphatic amines are favourite 3-mark CBSE organic roadmaps.',
        question:
          'Write clean step-by-step chemical equations with reagents to convert: (a) Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) into Methanamine ($\\text{CH}_3\\text{NH}_2$) [Step-Down]; and (b) Methanamine ($\\text{CH}_3\\text{NH}_2$) into Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) [Step-Up]. (3 Marks)',
        stepByStepAnalysis: [
          '(a) Step-Down ($\\text{C}_2\\text{H}_5\\text{NH}_2 \\to \\text{CH}_3\\text{NH}_2$): (1) $\\text{C}_2\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{C}_2\\text{H}_5\\text{OH}$; (2) $\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+} \\text{CH}_3\\text{COOH}$; (3) $\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3,\\ \\Delta} \\text{CH}_3\\text{CONH}_2$; (4) $\\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2 + 4\\text{NaOH}} \\text{CH}_3\\text{NH}_2$ (Hoffmann Bromamide Degradation) [1.5 Marks].',
          '(b) Step-Up ($\\text{CH}_3\\text{NH}_2 \\to \\text{C}_2\\text{H}_5\\text{NH}_2$): (1) $\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{CH}_3\\text{OH}$; (2) $\\text{CH}_3\\text{OH} \\xrightarrow{\\text{PCl}_5\\text{ or }\\text{SOCl}_2} \\text{CH}_3\\text{Cl}$; (3) $\\text{CH}_3\\text{Cl} \\xrightarrow{\\text{alc. KCN}} \\text{CH}_3\\text{CN}$; (4) $\\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4\\text{ or }\\text{Na/C}_2\\text{H}_5\\text{OH}} \\text{CH}_3\\text{CH}_2\\text{NH}_2$ [1.5 Marks].',
        ],
        finalAnswer:
          '(a) $\\text{C}_2\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{[\\text{O}]} \\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3,\\ \\Delta} \\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{CH}_3\\text{NH}_2$; (b) $\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{CH}_3\\text{OH} \\xrightarrow{\\text{PCl}_5} \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2$.',
      },
    ],
  },
  {
    id: 'c12-ch10',
    classId: '12',
    wingLabel: 'WING IV · CLASS XII',
    chapterNumber: 10,
    title: 'Biomolecules',
    subtitle:
      'Glucose structural proofs & Haworth anomers, invert sugar & polysaccharides, zwitterions & protein denaturation, vitamins, nucleic acids (DNA vs. RNA) & hormones',
    accessionCode: 'ACC. XII.10 · MOLECULAR BIOLOGY',
    linkedSpecimenId: 'vsepr-3d',
    diagramType: 'glucose-pyranose',
    headerMeta: [
      'CBSE Weightage: 7 Marks',
      '5 Core Modules',
      '2 Visual Plates',
      'Glucose Proofs, Proteins, Vitamins & DNA',
    ],
    curatorialLead:
      'Life is assembled from four molecular architectures: carbohydrates linked by glycosidic acetals, proteins folded from amphoteric $\\alpha$-amino acid zwitterions, micronutrients powering enzyme catalysis, and antiparallel nucleic acid strands encoding heredity through Watson–Crick hydrogen bonding.',
    examKeywords: [
      'Reducing vs. Non-Reducing Sugars',
      'n-Hexane (HI Proof)',
      'Gluconic Acid (Br₂ Water)',
      'Glucose Pentaacetate',
      'Saccharic Acid (Conc. HNO₃)',
      'Anomeric Carbon (C1)',
      'Anomers (α vs. β)',
      'Glycosidic Linkage',
      'Invert Sugar',
      'Amylose vs. Amylopectin',
      'Essential vs. Non-Essential Amino Acids',
      'Glycine (Optically Inactive)',
      'Zwitterion',
      'Peptide Linkage',
      'Fibrous vs. Globular Proteins',
      'Denaturation (1° Structure Intact)',
      'Fat-Soluble vs. Water-Soluble Vitamins',
      'Vitamin B12 Storage Exception',
      'Nucleoside vs. Nucleotide',
      '3’–5’ Phosphodiester Linkage',
      'DNA vs. RNA (Thymine vs. Uracil)',
      'Complementary Base Pairing (A=T, G≡C)',
    ],
    confusedTermPairs: [
      {
        termA: 'Sucrose (Non-Reducing · C1–C2 Linkage)',
        termB: 'Maltose & Lactose (Reducing · C1–C4 Linkage)',
        distinction:
          'In sucrose, BOTH anomeric carbons ($\\text{C}_1$ of $\\alpha$-D-glucose and $\\text{C}_2$ of $\\beta$-D-fructose) are locked in the glycosidic bond, so no free aldehyde/ketone group can open to reduce Tollens’ or Fehling’s reagent. Maltose and lactose retain one free anomeric carbon and are reducing sugars.',
      },
      {
        termA: 'Amylose (15–20% · Linear · Water-Soluble)',
        termB: 'Amylopectin (80–85% · Branched · Water-Insoluble)',
        distinction:
          'Both are polymers of $\\alpha$-D-glucose in starch. Amylose is a long unbranched $\\text{C}_1\\text{–C}_4$ chain soluble in water; Amylopectin has $\\text{C}_1\\text{–C}_4$ chains cross-branched through $\\text{C}_1\\text{–C}_6$ glycosidic linkages and is insoluble in water.',
      },
      {
        termA: 'Fibrous Proteins (Keratin, Myosin · Insoluble)',
        termB: 'Globular Proteins (Insulin, Albumin · Soluble)',
        distinction:
          'Fibrous proteins have parallel polypeptide chains held by hydrogen and disulphide bonds, giving fibre-like water-insoluble structures. Globular proteins coil into compact spherical shapes and are generally soluble in water.',
      },
      {
        termA: 'Nucleoside (Pentose Sugar + Base)',
        termB: 'Nucleotide (Sugar + Base + Phosphate Group)',
        distinction:
          'A nucleoside contains ONLY two units (pentose sugar linked at $\\text{C}_1’$ to a nitrogenous base). Adding a phosphoric acid group at $\\text{C}_5’$ of the sugar produces a nucleotide—the repeating monomer of DNA and RNA.',
      },
    ],
    examinerChecklist: [
      'When asked for proof of Glucose’s cyclic structure, ALWAYS cite BOTH observations: Glucose fails Schiff’s test / $\\text{NaHSO}_3$ adduct, AND Glucose pentaacetate does NOT react with $\\text{NH}_2\\text{OH}$ (confirming absence of a free $-\\text{CHO}$ group).',
      'In Denaturation answers, never miss the 1-mark punchline: “Secondary ($2^\\circ$) and tertiary ($3^\\circ$) structures are destroyed and biological activity is lost, while the primary ($1^\\circ$) structure remains intact.”',
      'Remember the Vitamin $\\text{B}_{12}$ exception: Water-soluble vitamins ($B$-complex & $C$) cannot be stored in the body and are excreted in urine—EXCEPT Vitamin $\\text{B}_{12}$, which IS stored in the liver.',
      'Check sugar chirality & amino acid optics: Glycine ($\\text{H}_2\\text{N–CH}_2\\text{–COOH}$) is the ONLY optically inactive $\\alpha$-amino acid (lacks a chiral carbon).',
      'In DNA complementary strand questions, reverse the polarity ($5’ \\to 3’$ pairs with $3’ \\to 5’$) and pair strictly $\\text{A} \\leftrightarrow \\text{T}$ (2 H-bonds) and $\\text{G} \\leftrightarrow \\text{C}$ (3 H-bonds)—never write $\\text{U}$ in a DNA strand!',
    ],
    shortNotes: {
      examLabel: 'CBSE BOARD 2026–27 · CH 10 LAST-NIGHT REVISION',
      boardStyle: true,
      snapshot: [
        'Six Glucose Proofs: $\\text{HI}/\\Delta \\to n\\text{-hexane}$ (6C chain), $\\text{NH}_2\\text{OH}/\\text{HCN}$ (carbonyl), $\\text{Br}_2\\text{ water} \\to$ gluconic acid ($-\\text{CHO}$), $5\\text{ Ac}_2\\text{O} \\to$ pentaacetate (5 $-\\text{OH}$), $\\text{Conc. HNO}_3 \\to$ saccharic acid ($1^\\circ\\text{–OH}$), pentaacetate fails $\\text{NH}_2\\text{OH}$ (cyclic hemiacetal).',
        'Disaccharides & Polysaccharides: Sucrose ($\\alpha$-Glc + $\\beta$-Fru, $\\text{C}_1\\text{–C}_2$, non-reducing, invert sugar); Maltose ($\\alpha$-Glc + $\\alpha$-Glc, $\\text{C}_1\\text{–C}_4$); Lactose ($\\beta$-Gal + $\\beta$-Glc, $\\text{C}_1\\text{–C}_4$); Starch ($\\alpha$-Glc) vs. Cellulose ($\\beta$-Glc).',
        'Proteins & Vitamins: Zwitterion ($^+\\text{H}_3\\text{N–CHR–COO}^-$), peptide linkage ($-\\text{CO–NH}-$), denaturation keeps $1^\\circ$ intact; Fat-soluble A, D, E, K vs. Water-soluble B, C (Vit $\\text{B}_{12}$ stored in liver).',
        'Nucleic Acids: Nucleoside = Sugar + Base; Nucleotide = Sugar + Base + Phosphate ($3’\\text{–}5’$ phosphodiester bond); DNA has deoxyribose + Thymine (double helix, $\\text{A=T}, \\text{G}\\equiv\\text{C}$); RNA has ribose + Uracil (single strand).',
      ],
      formulas: [
        {
          label: 'Glucose → n-Hexane & Gluconic Acid (Chain & Aldehyde Proofs)',
          latex: '\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{HI},\\ \\Delta} \\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3\\quad | \\quad \\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} \\text{HOOC–(CHOH)}_4\\text{–CH}_2\\text{OH}',
        },
        {
          label: 'Inversion of Cane Sugar (Sucrose → Invert Sugar)',
          latex: '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\ (+66.5^\\circ) + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ or Invertase}} \\text{D-(+)-Glucose}\\ (+52.5^\\circ) + \\text{D-(-)-Fructose}\\ (-92.4^\\circ)',
        },
        {
          label: 'Zwitterion Equilibrium of α-Amino Acids',
          latex: '\\text{H}_2\\text{N–CH(R)–COOH} \\rightleftharpoons {}^+\\text{H}_3\\text{N–CH(R)–COO}^-\\quad (\\text{Amphoteric Dipolar Ion})',
        },
        {
          label: 'DNA Complementary Base Pairing (Watson–Crick Rule)',
          latex: '\\text{A} = \\text{T}\\ (2\\text{ H-bonds}) \\qquad \\text{and} \\qquad \\text{G} \\equiv \\text{C}\\ (3\\text{ H-bonds})',
        },
      ],
      comparisonTable: {
        title: 'DNA vs. RNA — 4-Point CBSE Board Comparison',
        columns: ['Feature', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)'],
        rows: [
          ['Pentose Sugar', '$\\beta$-D-2-Deoxyribose', '$\\beta$-D-Ribose'],
          ['Pyrimidine Bases', 'Cytosine (C) & Thymine (T)', 'Cytosine (C) & Uracil (U)'],
          ['Secondary Structure', 'Double-stranded $\\alpha$-helix ($\\text{A=T}, \\text{G}\\equiv\\text{C}$)', 'Single-stranded (mRNA, rRNA, tRNA)'],
          ['Primary Function', 'Heredity storage & self-replication', 'Directs protein synthesis'],
        ],
      },
      definitions: [
        {
          term: 'Anomers',
          text: 'Pair of cyclic stereoisomers (such as $\\alpha$-D-glucopyranose and $\\beta$-D-glucopyranose) that differ in configuration ONLY at the hemiacetal/anomeric carbon ($\\text{C}_1$).',
        },
        {
          term: 'Glycosidic Linkage',
          text: 'Oxide ($-\\text{O}-$) linkage joining two monosaccharide units together with loss of a water molecule.',
        },
        {
          term: 'Denaturation of Proteins',
          text: 'Unfolding of native $2^\\circ$ and $3^\\circ$ protein structures due to physical (heat) or chemical ($\\text{pH}$) changes, causing loss of biological activity while $1^\\circ$ sequence remains intact.',
        },
      ],
      examPointers: [
        {
          title: 'Where Does Water Go When an Egg Is Boiled?',
          detail: 'During boiling, globular egg white proteins denature and coagulate; the water present in the egg gets absorbed/trapped inside the coagulated protein network via hydrogen bonding.',
        },
        {
          title: 'Quick Mnemonic for Vitamins',
          detail: 'Fat-soluble: A, D, E, K (stored in liver & adipose tissue). Water-soluble: B-complex & C (must be supplied regularly in diet—except $\\text{B}_{12}$, stored in liver).',
        },
        {
          title: 'Two Essential Hormone Facts',
          detail: 'Insulin (polypeptide) lowers blood glucose whereas Glucagon raises it; Thyroxine (iodinated tyrosine derivative) deficiency causes hypothyroidism and enlargement of the thyroid gland (goitre).',
        },
      ],
    },
    sections: [
      {
        heading: '01. Carbohydrates — Classification & The 6 Board Proof Reactions of Glucose',
        prose: [
          'Carbohydrates are optically active polyhydroxy aldehydes or ketones (or compounds that produce such units on hydrolysis), classified by hydrolysis behaviour into monosaccharides (glucose, fructose, ribose), oligosaccharides/disaccharides (sucrose, maltose, lactose), and polysaccharides (starch, cellulose, glycogen). On the basis of reducing behaviour, all monosaccharides (both aldoses and ketoses) plus disaccharides with a free hemiacetal group (maltose and lactose) reduce Tollens’ reagent and Fehling’s solution and are called reducing sugars. Sucrose is a non-reducing sugar because the reducing carbonyl carbons of both monomers ($\\text{C}_1$ of $\\alpha$-D-glucose and $\\text{C}_2$ of $\\beta$-D-fructose) are tied up in the glycosidic bond.',
          'The open-chain structure of D-(+)-glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) is established by five landmark chemical reactions—followed by a crucial sixth set of anomalies proving that glucose actually exists predominantly as a six-membered cyclic hemiacetal (pyranose ring) with two $\\text{C}_1$ anomers ($\\alpha$ and $\\beta$, see Plate I above). Remember: D/L notation refers solely to the spatial orientation of the $-\\text{OH}$ group on the lowest asymmetric carbon ($\\text{C}_5$ on the right = D-glucose) relative to D-(+)-glyceraldehyde, whereas $(+)/(-)$ denotes experimental dextrorotation or laevorotation.',
        ],
        equations: [
          {
            label: 'Proof 1: Prolonged Heating with HI → n-Hexane (6 Carbons in a Straight Chain)',
            latex: '\\text{CHO–(CHOH)}_4\\text{–CH}_2\\text{OH} \\xrightarrow{\\text{HI},\\ \\Delta} \\text{CH}_3\\text{–CH}_2\\text{–CH}_2\\text{–CH}_2\\text{–CH}_2\\text{–CH}_3\\ (n\\text{-Hexane})',
          },
          {
            label: 'Proof 2: Reaction with NH₂OH & HCN → Oxime & Cyanohydrin (Presence of Carbonyl Group)',
            latex: '\\text{Glucose} + \\text{NH}_2\\text{OH} \\longrightarrow \\text{Glucose Oxime} \\qquad | \\qquad \\text{Glucose} + \\text{HCN} \\longrightarrow \\text{Glucose Cyanohydrin}',
          },
          {
            label: 'Proof 3: Mild Oxidation with Br₂ Water → Gluconic Acid (Carbonyl Is Specifically an Aldehyde –CHO)',
            latex: '\\text{CHO–(CHOH)}_4\\text{–CH}_2\\text{OH} \\xrightarrow{\\text{Br}_2\\text{ water}} \\text{COOH–(CHOH)}_4\\text{–CH}_2\\text{OH}\\ (\\text{Gluconic acid})',
          },
          {
            label: 'Proof 4: Acetylation with Acetic Anhydride → Glucose Pentaacetate (5 –OH Groups on 5 Different Carbons)',
            latex: '\\text{CHO–(CHOH)}_4\\text{–CH}_2\\text{OH} + 5(\\text{CH}_3\\text{CO})_2\\text{O} \\longrightarrow \\text{CHO–(CHOCOCH}_3)_4\\text{–CH}_2\\text{OCOCH}_3 + 5\\text{CH}_3\\text{COOH}',
          },
          {
            label: 'Proof 5: Strong Oxidation with Conc. HNO₃ → Saccharic Acid (Presence of One 1° Alcohol –CH₂OH)',
            latex: '\\text{CHO–(CHOH)}_4\\text{–CH}_2\\text{OH} \\xrightarrow{\\text{Conc. HNO}_3} \\text{COOH–(CHOH)}_4\\text{–COOH}\\ (\\text{Saccharic acid})',
          },
          {
            label: 'Proof 6: Failure of Pentaacetate with NH₂OH (Absence of Free –CHO → Cyclic Hemiacetal Structure)',
            latex: '\\text{Glucose Pentaacetate} + \\text{NH}_2\\text{OH} \\longrightarrow \\text{NO REACTION}\\quad (\\text{No free } -\\text{CHO group})',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 2–3 Mark Board Favourite',
            question: 'Which reactions of D-glucose cannot be explained by its open-chain structure?',
            points: [
              'Despite possessing an aldehyde group, glucose does NOT give Schiff’s test and does NOT form a crystalline hydrogensulphite addition product with $\\text{NaHSO}_3$.',
              'Glucose pentaacetate does NOT react with hydroxylamine ($\\text{NH}_2\\text{OH}$), proving the absence of a free $-\\text{CHO}$ group.',
              'Glucose crystallises in two distinct anomeric forms ($\\alpha$-form, m.p. $419\\text{ K}$; $\\beta$-form, m.p. $423\\text{ K}$), explained only by cyclic six-membered hemiacetal (pyranose) ring closure between $\\text{C}_1$ and $\\text{C}_5\\text{–OH}$.',
            ],
          },
        ],
      },
      {
        heading: '02. Disaccharides (Invert Sugar) & Polysaccharides',
        prose: [
          'Disaccharides consist of two monosaccharide units joined through an oxide linkage called a glycosidic linkage (formed with loss of one water molecule). Acid or enzymatic hydrolysis cleaves this linkage back into its constituent monosaccharides. Sucrose (cane sugar) is dextrorotatory ($+66.5^\\circ$), but hydrolysis yields an equimolar mixture of D-(+)-glucose ($+52.5^\\circ$) and D-(-)-fructose ($-92.4^\\circ$). Since the laevorotation of fructose ($-92.4^\\circ$) outweighs the dextrorotation of glucose ($+52.5^\\circ$), the net optical rotation inverts from positive to negative ($-19.9^\\circ$); hence hydrolysis of sucrose is called inversion of cane sugar and the resulting product is Invert Sugar.',
          'Polysaccharides are macromolecular chains of hundreds to thousands of monosaccharide units serving as food storage or structural scaffolds. Starch—the chief storage polysaccharide of plants—comprises two $\\alpha$-D-glucose polymers: water-soluble linear Amylose ($15\\text{–}20\\%$) and water-insoluble branched Amylopectin ($80\\text{–}85\\%$). Cellulose is the linear $\\beta$-D-glucose structural polymer of plant cell walls (indigestible by humans due to lack of cellulase for $\\beta\\text{-}(1\\to 4)$ bonds), while Glycogen (“animal starch”) is stored in liver, muscles, and brain with a structure similar to amylopectin but even more heavily branched.',
        ],
        tables: [
          {
            title: 'Master Disaccharides Table (CBSE Hydrolysis & Reducing Behaviour)',
            columns: ['Disaccharide', 'Hydrolysis Monomers', 'Glycosidic Linkage', 'Reducing?'],
            rows: [
              ['Sucrose (Cane Sugar)', '$\\alpha$-D-Glucose + $\\beta$-D-Fructose', '$\\text{C}_1$ ($\\alpha$-Glc) to $\\text{C}_2$ ($\\beta$-Fru)', 'Non-reducing (Invert Sugar on hydrolysis)'],
              ['Maltose (Malt Sugar)', '$\\alpha$-D-Glucose + $\\alpha$-D-Glucose', '$\\text{C}_1$ to $\\text{C}_4$ ($\\alpha$-linkage)', 'Reducing (free $\\text{C}_1$ on 2nd ring)'],
              ['Lactose (Milk Sugar)', '$\\beta$-D-Galactose + $\\beta$-D-Glucose', '$\\text{C}_1$ ($\\beta$-Gal) to $\\text{C}_4$ ($\\beta$-Glc)', 'Reducing (free $\\text{C}_1$ on glucose)'],
            ],
          },
          {
            title: 'Polysaccharides Comparison Table (Starch vs. Cellulose vs. Glycogen)',
            columns: ['Polysaccharide', 'Monomer Unit', 'Chain Linkage & Architecture', 'Key Board Feature'],
            rows: [
              ['Starch — Amylose ($15\\text{–}20\\%$)', '$\\alpha$-D-(+)-Glucose', 'Linear $\\text{C}_1\\text{–C}_4$ glycosidic chain', 'Water-soluble component of starch'],
              ['Starch — Amylopectin ($80\\text{–}85\\%$)', '$\\alpha$-D-(+)-Glucose', 'Branched: $\\text{C}_1\\text{–C}_4$ chain + $\\text{C}_1\\text{–C}_6$ branches', 'Water-insoluble major component of starch'],
              ['Cellulose', '$\\beta$-D-(+)-Glucose', 'Straight linear $\\text{C}_1\\text{–C}_4$ $\\beta$-glycosidic chain', 'Chief constituent of plant cell walls'],
              ['Glycogen (“Animal Starch”)', '$\\alpha$-D-(+)-Glucose', 'Highly branched $\\text{C}_1\\text{–C}_4$ & $\\text{C}_1\\text{–C}_6$', 'Stored in liver & muscles; more branched than amylopectin'],
            ],
          },
        ],
        equations: [
          {
            label: 'Inversion of Cane Sugar (Optical Rotation Flips from +66.5° to Laevorotatory)',
            latex: '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\ (+66.5^\\circ) + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ or Invertase}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (D-Glucose, }+52.5^\\circ) + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (D-Fructose, }-92.4^\\circ)',
          },
        ],
      },
      {
        heading: '03. Amino Acids, Peptide Bonds, Protein Structure & Denaturation',
        prose: [
          'Proteins are condensation polymers of $\\alpha$-amino acids ($\\text{R–CH(NH}_2\\text{)–COOH}$). Ten amino acids that cannot be synthesised by the human body and must be supplied through diet are Essential Amino Acids (e.g., Valine, Leucine, Lysine, Phenylalanine); those the body can synthesise are Non-Essential Amino Acids (e.g., Glycine, Alanine, Glutamic acid). Crucial 1-mark exam fact: all naturally occurring $\\alpha$-amino acids have L-configuration and are optically active EXCEPT Glycine ($\\text{H}_2\\text{N–CH}_2\\text{–COOH}$), which has no chiral carbon and is optically inactive.',
          'In aqueous solution, the acidic $-\\text{COOH}$ proton transfers to the basic $-\\text{NH}_2$ group to form a dipolar amphoteric ion called a Zwitterion ($^+\\text{H}_3\\text{N–CH(R)–COO}^-$)—explaining why amino acids behave like crystalline salts (colourless, high melting points, water-soluble) rather than simple amines or carboxylic acids. Two $\\alpha$-amino acids join via an amide bond called a Peptide Linkage ($-\\text{CO–NH}-$) with loss of $\\text{H}_2\\text{O}$ (see Plate II). Polypeptides fold across four architectural tiers: Primary ($1^\\circ$, specific amino acid sequence), Secondary ($2^\\circ$, regular intramolecular H-bonded $\\alpha$-helix or intermolecular H-bonded $\\beta$-pleated sheet), Tertiary ($3^\\circ$, overall 3D folding stabilized by H-bonds, disulphide bridges, van der Waals & electrostatic forces giving fibrous or globular shapes), and Quaternary ($4^\\circ$, spatial arrangement of multiple subunits).',
        ],
        tables: [
          {
            title: 'Fibrous vs. Globular Proteins — CBSE Board Comparison',
            columns: ['Property', 'Fibrous Proteins', 'Globular Proteins'],
            rows: [
              ['Polypeptide Shape', 'Parallel fibre-like chains held by H-bonds & disulphide bonds', 'Polypeptide chains coil around to form compact spherical shapes'],
              ['Water Solubility', 'Generally INSOLUBLE in water', 'Generally SOLUBLE in water'],
              ['Sensitivity to Heat / pH', 'Relatively stable to moderate temperature & $\\text{pH}$ changes', 'Highly sensitive to temperature & $\\text{pH}$ changes (denature easily)'],
              ['NCERT Examples', 'Keratin (hair, wool, silk) and Myosin (muscles)', 'Insulin and Albumins (egg white)'],
            ],
          },
        ],
        equations: [
          {
            label: 'Zwitterion Dipolar Equilibrium & Amphoteric Behaviour',
            latex: '\\text{H}_2\\text{N–CH(R)–COOH} \\rightleftharpoons {}^+\\text{H}_3\\text{N–CH(R)–COO}^-\\quad (\\text{Zwitterion})',
          },
          {
            label: 'Peptide Linkage Formation (Glycine + Alanine → Glycylalanine, Gly–Ala)',
            latex: '\\text{H}_2\\text{N–CH}_2\\text{–COOH} + \\text{H}_2\\text{N–CH(CH}_3\\text{)–COOH} \\xrightarrow{-\\text{H}_2\\text{O}} \\text{H}_2\\text{N–CH}_2\\text{–CO–NH–CH(CH}_3\\text{)–COOH}',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 2 Mark Guaranteed Question',
            question: 'What happens during denaturation of proteins (such as boiling an egg or curdling of milk)?',
            points: [
              'Subjecting a native protein to a physical change (rise in temperature) or chemical change (change in $\\text{pH}$) disrupts the hydrogen bonds and non-covalent interactions stabilising its 3D fold.',
              'Globules unfold and $\\alpha$-helices uncoil so the protein loses its biological activity: secondary ($2^\\circ$) and tertiary ($3^\\circ$) structures are destroyed, whereas the covalent primary ($1^\\circ$) amino acid sequence remains completely intact.',
              'In a boiled egg, the water present gets absorbed into the coagulated protein network via hydrogen bonding; in curdling of milk, lactic acid produced by bacteria lowers $\\text{pH}$ and coagulates milk protein (casein).',
            ],
          },
        ],
      },
      {
        heading: '04. Enzymes & Vitamins (High-Yield 1–2 Mark CBSE Table)',
        prose: [
          'Enzymes are globular proteins that act as highly specific biological catalysts, accelerating biochemical reactions by providing an alternative pathway with much lower activation energy (for example, Maltase specifically hydrolyses maltose to glucose, while Invertase hydrolyses sucrose). Almost every enzyme name ends in “-ase” and reflects either the substrate or the reaction catalysed (e.g., Oxidoreductases).',
          'Vitamins are essential organic micronutrients required in tiny quantities in the diet whose deficiency causes specific diseases. Based on solubility, vitamins fall into two groups: (1) Fat-Soluble Vitamins (A, D, E, and K)—soluble in fats and oils, insoluble in water, and stored in the liver and adipose (fat-storing) tissues; and (2) Water-Soluble Vitamins (B-group and Vitamin C)—soluble in water so they are readily excreted in urine and CANNOT be stored in the body, requiring regular daily dietary intake. Remember the famous CBSE exception: Vitamin $\\text{B}_{12}$ is the ONLY water-soluble vitamin that CAN be stored in our body (liver)!',
        ],
        tables: [
          {
            title: 'Master CBSE Vitamins & Deficiency Diseases Vault (NCERT Complete Table)',
            columns: ['Vitamin (Chemical Name)', 'Solubility & Storage', 'Key Dietary Sources', 'Deficiency Disease'],
            rows: [
              ['Vitamin A (Retinol)', 'Fat-soluble (Stored)', 'Fish liver oil, carrots, butter, milk', 'Xerophthalmia (hardening of cornea) & Night blindness'],
              ['Vitamin $\\text{B}_1$ (Thiamine)', 'Water-soluble (Not stored)', 'Yeast, milk, green vegetables, cereals', 'Beri-beri (loss of appetite, retarded growth)'],
              ['Vitamin $\\text{B}_2$ (Riboflavin)', 'Water-soluble (Not stored)', 'Milk, egg white, liver, kidney', 'Cheilosis (fissuring at corners of mouth & lips)'],
              ['Vitamin $\\text{B}_6$ (Pyridoxine)', 'Water-soluble (Not stored)', 'Yeast, milk, egg yolk, cereals, grams', 'Convulsions'],
              ['Vitamin $\\text{B}_{12}$ (Cyanocobalamin)', 'Water-soluble (STORED exception!)', 'Meat, fish, egg, curd', 'Pernicious anaemia (RBC deficient in haemoglobin)'],
              ['Vitamin C (Ascorbic acid)', 'Water-soluble (Not stored)', 'Citrus fruits, amla, green leafy vegetables', 'Scurvy (bleeding gums)'],
              ['Vitamin D (Calciferol)', 'Fat-soluble (Stored)', 'Sunlight exposure, fish, egg yolk', 'Rickets (children) & Osteomalacia (adults)'],
              ['Vitamin E (Tocopherol)', 'Fat-soluble (Stored)', 'Vegetable oils (wheat germ, sunflower)', 'Increased fragility of RBCs & muscular weakness'],
              ['Vitamin K (Phylloquinone)', 'Fat-soluble (Stored)', 'Green leafy vegetables', 'Increased blood clotting time (poor coagulation)'],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CBSE 1–2 Mark Repeat Question',
            question: 'Why cannot Vitamin C be stored in our body?',
            points: [
              'Vitamin C (ascorbic acid) is soluble in water, so excess amounts are readily excreted through urine and cannot be stored in body tissues.',
              'Therefore, Vitamin C must be supplied regularly through diet (citrus fruits, amla, green vegetables).',
            ],
          },
        ],
      },
      {
        heading: '05. Nucleic Acids (DNA vs. RNA) & Hormones',
        prose: [
          'Nucleic acids (polynucleotides) are long-chain polymers responsible for transmitting hereditary traits and directing protein synthesis. Complete hydrolysis of DNA or RNA yields three components: a pentose sugar ($\\beta$-D-2-deoxyribose in DNA; $\\beta$-D-ribose in RNA), phosphoric acid, and heterocyclic nitrogenous bases—Purines (Adenine A, Guanine G) and Pyrimidines (Cytosine C, plus Thymine T exclusively in DNA or Uracil U exclusively in RNA). A sugar + base unit forms a Nucleoside; attaching phosphate at $\\text{C}_5’$ forms a Nucleotide. Adjacent nucleotides link together between the $5’$ and $3’$ carbons of consecutive pentose sugars via a $3’\\text{–}5’$ Phosphodiester Linkage.',
          'Watson and Crick established that DNA is a double-stranded helix in which two antiparallel strands are complementary (NOT identical), held together by specific hydrogen bonds between purines and pyrimidines: Adenine pairs strictly with Thymine via 2 H-bonds ($\\text{A=T}$) and Guanine pairs strictly with Cytosine via 3 H-bonds ($\\text{G}\\equiv\\text{C}$). RNA is single-stranded and occurs in three functional types—messenger RNA (mRNA), ribosomal RNA (rRNA), and transfer RNA (tRNA)—which collaborate to synthesise proteins.',
          'Hormones are intercellular chemical messengers secreted directly into the bloodstream by endocrine glands to regulate metabolic homeostasis. Chemically they fall into three classes: (1) Steroid hormones—e.g., Estrogens (estradiol) and Androgens (testosterone), plus adrenal glucocorticoids/mineralocorticoids; (2) Polypeptide hormones—e.g., Insulin (lowers blood glucose level rapidly) and Glucagon (raises blood glucose level to maintain balance); and (3) Amino-acid derivatives—e.g., Epinephrine (adrenaline, emergency response) and Thyroxine (iodinated derivative of tyrosine produced by the thyroid gland; low iodine intake leads to hypothyroidism and enlargement of the thyroid gland known as goitre, prevented by iodised salt).',
        ],
        tables: [
          {
            title: 'DNA vs. RNA — Complete 4-Point CBSE Board Distinction',
            columns: ['Basis of Comparison', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)'],
            rows: [
              ['Pentose Sugar', '$\\beta$-D-2-Deoxyribose (lacks $-\\text{OH}$ at $\\text{C}_2’$)', '$\\beta$-D-Ribose (has $-\\text{OH}$ at $\\text{C}_2’$)'],
              ['Nitrogenous Bases', 'Adenine (A), Guanine (G), Cytosine (C), Thymine (T)', 'Adenine (A), Guanine (G), Cytosine (C), Uracil (U)'],
              ['Structure', 'Double-stranded right-handed helix ($\\text{A=T}, \\text{G}\\equiv\\text{C}$)', 'Single-stranded (folds back locally; mRNA, rRNA, tRNA)'],
              ['Biological Role', 'Reserve of genetic information & self-replication', 'Translates genetic code to carry out protein synthesis'],
            ],
          },
        ],
        equations: [
          {
            label: 'Nucleoside vs. Nucleotide Assembly & 3’–5’ Phosphodiester Backbone',
            latex: '\\text{Base} + \\text{Pentose Sugar} \\longrightarrow \\text{Nucleoside} \\xrightarrow{+\\ \\text{PO}_4^{3-}\\text{ at C}_5’} \\text{Nucleotide} \\xrightarrow{3’\\text{–}5’\\text{ Phosphodiester}} \\text{Polynucleotide}',
          },
          {
            label: 'Watson–Crick Complementary Base Pairing in Antiparallel DNA',
            latex: '5’\\text{–A–T–G–C–T–A–G–}3’ \\quad \\Longleftrightarrow \\quad 3’\\text{–T–A–C–G–A–T–C–}5’',
          },
        ],
      },
    ],
    ncertSolutions: [
      {
        id: 'c12-10-q1',
        questionNumber: 'NCERT EXERCISE 10.6 & 10.7',
        badgeTag: '★ CBSE Most Repeated · Glucose Proofs (2–3 Marks)',
        question:
          'Write the reactions of D-glucose with: (i) $\\text{HI}$ on prolonged heating, (ii) $\\text{Br}_2$ water, (iii) $\\text{Conc. HNO}_3$. Also explain which reactions of D-glucose cannot be explained by its open-chain structure.',
        solutionSteps: [
          '(i) With $\\text{HI}, \\Delta$: Forms $n$-hexane ($\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3$), proving all six carbon atoms are linked in a straight unbranched chain.',
          '(ii) With $\\text{Br}_2$ water (mild oxidising agent): Oxidises selectively to Gluconic acid ($\\text{HOOC–(CHOH)}_4\\text{–CH}_2\\text{OH}$), proving the carbonyl group is an aldehyde ($-\\text{CHO}$).',
          '(iii) With $\\text{Conc. HNO}_3$ (strong oxidising agent): Oxidises both ends to dicarboxylic Saccharic acid ($\\text{HOOC–(CHOH)}_4\\text{–COOH}$), proving the presence of one primary alcoholic group ($-\\text{CH}_2\\text{OH}$).',
          'Reactions NOT explained by open-chain structure: (a) Glucose fails to give Schiff’s test and fails to form a hydrogensulphite addition product with $\\text{NaHSO}_3$; (b) Glucose pentaacetate does NOT react with $\\text{NH}_2\\text{OH}$, proving absence of a free $-\\text{CHO}$ group due to cyclic hemiacetal (pyranose) ring formation.',
        ],
        equation:
          '\\text{D-Glucose} \\xrightarrow{\\text{HI},\\ \\Delta} n\\text{-Hexane} \\quad | \\quad \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} \\text{Gluconic Acid} \\quad | \\quad \\xrightarrow{\\text{Conc. HNO}_3} \\text{Saccharic Acid}',
      },
      {
        id: 'c12-10-q2',
        questionNumber: 'NCERT EXERCISE 10.10 & 10.12',
        badgeTag: '★ CBSE Most Repeated · Glycosidic Linkage & Invert Sugar',
        question:
          'What is meant by glycosidic linkage and inversion of cane sugar (invert sugar)? Explain why sucrose is a non-reducing sugar.',
        solutionSteps: [
          'Glycosidic Linkage: The oxide ($-\\text{O}-$) linkage formed between two monosaccharide units through the loss of a water molecule.',
          'Why Sucrose is Non-Reducing: In sucrose, $\\text{C}_1$ of $\\alpha$-D-glucose and $\\text{C}_2$ of $\\beta$-D-fructose are directly bonded via the glycosidic linkage. Because both reducing carbonyl (anomeric) groups are engaged in the bond, neither ring can open to yield a free aldehyde/ketone to reduce Tollens’ or Fehling’s reagent.',
          'Invert Sugar: Sucrose is dextrorotatory ($+66.5^\\circ$), but acid/invertase hydrolysis gives an equimolar mixture of D-(+)-glucose ($+52.5^\\circ$) and D-(-)-fructose ($-92.4^\\circ$). Since fructose’s laevorotation exceeds glucose’s dextrorotation, the solution becomes net laevorotatory ($-19.9^\\circ$)—this sign inversion earns the name invert sugar.',
        ],
        equation:
          '\\text{Sucrose } (+66.5^\\circ) + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{D-(+)-Glucose } (+52.5^\\circ) + \\text{D-(-)-Fructose } (-92.4^\\circ)',
      },
      {
        id: 'c12-10-q3',
        questionNumber: 'NCERT EXERCISE 10.11',
        badgeTag: '★ CBSE Most Repeated · Starch vs. Cellulose & Amylose vs. Amylopectin',
        question:
          'What is the basic structural difference between starch and cellulose, and between the two components of starch (amylose and amylopectin)?',
        solutionSteps: [
          'Starch vs. Cellulose: Starch is a polymer of $\\alpha$-D-(+)-glucose consisting of linear amylose ($\\text{C}_1\\text{–C}_4$) and branched amylopectin ($\\text{C}_1\\text{–C}_4$ and $\\text{C}_1\\text{–C}_6$). Cellulose is a strictly linear polymer of $\\beta$-D-(+)-glucose joined exclusively by $\\beta\\text{-}(1\\to 4)$ glycosidic linkages.',
          'Amylose vs. Amylopectin: Amylose constitutes $15\\text{–}20\\%$ of starch, is water-soluble, and forms long unbranched $\\text{C}_1\\text{–C}_4$ chains of $\\alpha$-D-glucose. Amylopectin constitutes $80\\text{–}85\\%$ of starch, is water-insoluble, and is a branched-chain polymer with $\\text{C}_1\\text{–C}_4$ chains cross-linked by $\\text{C}_1\\text{–C}_6$ glycosidic branches.',
        ],
      },
      {
        id: 'c12-10-q4',
        questionNumber: 'NCERT EXERCISE 10.8 & 10.14',
        badgeTag: '★ CBSE Most Repeated · Essential Amino Acids & Zwitterion',
        question:
          'What are essential and non-essential amino acids? Give two examples of each. Why do amino acids show amphoteric behaviour?',
        solutionSteps: [
          'Essential Amino Acids: Amino acids that CANNOT be synthesised by the human body and must be obtained through diet (Examples: Valine, Leucine, Lysine).',
          'Non-Essential Amino Acids: Amino acids that CAN be synthesised by the human body (Examples: Glycine, Alanine).',
          'Amphoteric Behaviour (Zwitterion): In aqueous solution, the acidic $-\\text{COOH}$ group loses a proton and the basic $-\\text{NH}_2$ group accepts it, producing a dipolar zwitterion ($^+\\text{H}_3\\text{N–CH(R)–COO}^-$). Because it contains both a proton-accepting basic centre ($-\\text{COO}^-$) and a proton-donating acidic centre ($-\\text{NH}_3^+$), it reacts with both acids and bases.',
        ],
        equation:
          '\\text{H}_3\\text{N}^+\\text{–CHR–COOH} \\xleftarrow{\\text{H}^+} {}^+\\text{H}_3\\text{N–CHR–COO}^-\\ (\\text{Zwitterion}) \\xrightarrow{\\text{OH}^-} \\text{H}_2\\text{N–CHR–COO}^- + \\text{H}_2\\text{O}',
      },
      {
        id: 'c12-10-q5',
        questionNumber: 'NCERT EXERCISE 10.15 & 10.16',
        badgeTag: '★ CBSE Most Repeated · Denaturation & Egg Boiling',
        question:
          'Differentiate between fibrous and globular proteins. What is the effect of denaturation on the structure of proteins, and where does the water present in an egg go after boiling?',
        solutionSteps: [
          'Fibrous vs. Globular: Fibrous proteins (keratin, myosin) consist of parallel polypeptide chains held by hydrogen and disulphide bonds and are insoluble in water. Globular proteins (insulin, albumin) fold into compact spherical shapes and are soluble in water.',
          'Effect of Denaturation: Rise in temperature or change in $\\text{pH}$ disrupts hydrogen bonds, causing globules to unfold and helices to uncoil; secondary ($2^\\circ$) and tertiary ($3^\\circ$) structures are destroyed and biological activity is lost, while the covalent primary ($1^\\circ$) peptide sequence remains intact.',
          'Water in Boiled Egg: Upon boiling, the soluble globular proteins of egg white denature and coagulate into a solid fibrous mass; the water originally present gets absorbed/trapped inside this coagulated protein through hydrogen bonding.',
        ],
      },
      {
        id: 'c12-10-q6',
        questionNumber: 'NCERT EXERCISE 10.19 & 10.20',
        badgeTag: '★ CBSE Most Repeated · Vitamins Classification (2-Mark)',
        question:
          'Why cannot Vitamin C be stored in our body? How are vitamins classified? Name the vitamin responsible for blood coagulation and the vitamin whose deficiency causes pernicious anaemia.',
        solutionSteps: [
          'Why Vitamin C Cannot Be Stored: Vitamin C (ascorbic acid) is water-soluble, so it is readily excreted in urine and cannot be retained in body tissues; hence it must be supplied regularly in our diet.',
          'Classification of Vitamins: (1) Fat-soluble vitamins (A, D, E, K — stored in liver and adipose tissues); (2) Water-soluble vitamins (B-complex and C — excreted in urine, EXCEPT Vitamin $\\text{B}_{12}$ which can be stored in the liver).',
          'Specific Vitamins: Blood coagulation $\\to$ Vitamin K (deficiency increases blood clotting time); Pernicious anaemia $\\to$ Vitamin $\\text{B}_{12}$.',
        ],
      },
      {
        id: 'c12-10-q7',
        questionNumber: 'NCERT EXERCISE 10.22 & 10.23',
        badgeTag: '★ CBSE Most Repeated · Nucleoside vs. Nucleotide & DNA vs. RNA',
        question:
          'Differentiate between a nucleoside and a nucleotide. Write the two main structural and functional differences between DNA and RNA.',
        solutionSteps: [
          'Nucleoside vs. Nucleotide: A nucleoside is formed by attaching a nitrogenous base to the $\\text{C}_1’$ position of a pentose sugar (Sugar + Base). A nucleotide is formed when a phosphoric acid group is additionally esterified at the $\\text{C}_5’$ position of the nucleoside (Sugar + Base + Phosphate).',
          'Structural Differences (DNA vs. RNA): (1) DNA contains $\\beta$-D-2-deoxyribose sugar and pyrimidine base Thymine (T), whereas RNA contains $\\beta$-D-ribose sugar and Uracil (U) instead of Thymine. (2) DNA is double-stranded helical, whereas RNA is single-stranded.',
          'Functional Differences: DNA is the chemical basis of heredity and undergoes self-replication; RNA directs and executes protein synthesis (via mRNA, rRNA, tRNA).',
        ],
      },
      {
        id: 'c12-10-q8',
        questionNumber: 'NCERT INTEXT 10.8',
        badgeTag: '★ CBSE Most Repeated · DNA Complementary Strand (1–2 Marks)',
        question:
          'The two strands in DNA are not identical but are complementary. Explain. If one strand of DNA has the base sequence $5’\\text{–A–T–G–C–T–A–G–}3’$, write the sequence of the complementary strand.',
        solutionSteps: [
          'Why Complementary (Not Identical): Hydrogen bonds form specifically between fixed purine–pyrimidine pairs—Adenine (A) always pairs with Thymine (T) via 2 H-bonds, and Guanine (G) always pairs with Cytosine (C) via 3 H-bonds. Consequently, the base sequence of one strand automatically dictates (complements) the sequence of the opposite antiparallel strand rather than repeating it identically.',
          'Apply Pairing Rules ($\\text{A}\\leftrightarrow\\text{T}$, $\\text{G}\\leftrightarrow\\text{C}$) & Reverse Polarity ($5’\\to 3’$ pairs with $3’\\to 5’$):',
          'Given strand: $5’\\text{–A–T–G–C–T–A–G–}3’$ $\\implies$ Complementary strand: $3’\\text{–T–A–C–G–A–T–C–}5’$.',
        ],
        equation:
          '5’\\text{–A–T–G–C–T–A–G–}3’ \\quad \\xrightarrow{\\text{A=T,\\ G}\\equiv\\text{C}} \\quad 3’\\text{–T–A–C–G–A–T–C–}5’',
      },
    ],
    competencyQuestions: [
      {
        id: 'c12-10-cbq1',
        code: 'CBSE · XII-10 · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): D-(+)-Glucose pentaacetate does not react with hydroxylamine ($\\text{NH}_2\\text{OH}$) to form an oxime. Reason (R): Glucose pentaacetate does not contain a free aldehyde ($-\\text{CHO}$) group because the $\\text{C}_1$ hemiacetal hydroxyl is locked by acetylation in its cyclic pyranose structure.',
        question:
          'Select the correct option: (A) Both A and R are true and R is the correct explanation of A; (B) Both A and R are true but R is not the correct explanation of A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Glucose pentaacetate indeed fails to form an oxime with $\\text{NH}_2\\text{OH}$ — TRUE.',
          'Verify Reason (R): Once all five $-\\text{OH}$ groups (including the $\\text{C}_1$ anomeric $-\\text{OH}$) are acetylated, the cyclic pyranose ring cannot open to regenerate a free $-\\text{CHO}$ group — TRUE and directly explains A.',
        ],
        finalAnswer:
          'Option (A): Both Assertion (A) and Reason (R) are true, and Reason (R) is the correct explanation of Assertion (A).',
      },
      {
        id: 'c12-10-cbq2',
        code: 'CBSE · XII-10 · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): During denaturation of a native protein by heating or pH change, its primary ($1^\\circ$) structure is completely destroyed into individual free amino acids. Reason (R): Denaturation disturbs hydrogen bonds and non-covalent interactions, causing globules to unfold and helices to uncoil.',
        question:
          'Select the correct option: (A) Both A and R are true and R explains A; (B) Both A and R are true but R does not explain A; (C) A is true but R is false; (D) A is false but R is true.',
        stepByStepAnalysis: [
          'Evaluate Assertion (A): Denaturation destroys ONLY $2^\\circ$ and $3^\\circ$ structures; the covalent peptide bonds of the primary ($1^\\circ$) structure remain intact — Assertion (A) is FALSE.',
          'Evaluate Reason (R): Heat or $\\text{pH}$ changes disrupt H-bonds so helices uncoil and globules unfold — Reason (R) is TRUE.',
        ],
        finalAnswer: 'Option (D): Assertion (A) is false, but Reason (R) is true.',
      },
      {
        id: 'c12-10-cbq3',
        code: 'CBSE · XII-10 · Q3 · COMPLETE HYDROLYSIS PRODUCTS (2 MARKS)',
        questionType: 'Organic Identification',
        marks: 2,
        scenario:
          'Complete acid or enzymatic hydrolysis is a favourite 2-mark CBSE test of monomer identification across carbohydrates and nucleic acids.',
        question:
          'Write the exact products obtained on complete hydrolysis of: (i) Sucrose, (ii) Maltose, (iii) Lactose, and (iv) DNA. (2 Marks)',
        stepByStepAnalysis: [
          '(i) Sucrose $\\xrightarrow{\\text{H}_3\\text{O}^+}$ $\\alpha$-D-(+)-Glucose + $\\beta$-D-(-)-Fructose [0.5 Mark].',
          '(ii) Maltose $\\xrightarrow{\\text{H}_3\\text{O}^+}$ Two units of $\\alpha$-D-(+)-Glucose [0.5 Mark].',
          '(iii) Lactose $\\xrightarrow{\\text{H}_3\\text{O}^+}$ $\\beta$-D-Galactose + $\\beta$-D-Glucose [0.5 Mark].',
          '(iv) DNA $\\xrightarrow{\\text{Complete hydrolysis}}$ $\\beta$-D-2-Deoxyribose (pentose sugar) + Phosphoric acid ($\\text{H}_3\\text{PO}_4$) + Nitrogenous bases (Adenine, Guanine, Cytosine, Thymine) [0.5 Mark].',
        ],
        finalAnswer:
          '(i) $\\alpha$-D-Glucose + $\\beta$-D-Fructose; (ii) $2\\,\\alpha$-D-Glucose; (iii) $\\beta$-D-Galactose + $\\beta$-D-Glucose; (iv) $\\beta$-D-2-Deoxyribose + $\\text{H}_3\\text{PO}_4$ + A, G, C, T.',
      },
      {
        id: 'c12-10-cbq4',
        code: 'CBSE · XII-10 · Q4 · FOUR BIOMOLECULAR LINKAGES & ANOMERS (3 MARKS)',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'Each class of biomolecule is defined by a signature covalent linkage or stereochemical feature.',
        question:
          'Define each term clearly with the biomolecule class in which it occurs: (a) Anomers, (b) Glycosidic linkage, (c) Peptide linkage, and (d) Phosphodiester linkage. (3 Marks)',
        stepByStepAnalysis: [
          '(a) Anomers: Pair of cyclic carbohydrate stereoisomers (e.g., $\\alpha$- and $\\beta$-D-glucopyranose) that differ in configuration ONLY at the hemiacetal/anomeric carbon ($\\text{C}_1$) [0.75 Mark].',
          '(b) Glycosidic Linkage: Oxide ($-\\text{O}-$) linkage joining two monosaccharide units with elimination of a water molecule (found in disaccharides and polysaccharides) [0.75 Mark].',
          '(c) Peptide Linkage: Covalent amide bond ($-\\text{CO–NH}-$) formed between the $-\\text{COOH}$ group of one $\\alpha$-amino acid and the $-\\text{NH}_2$ group of another with loss of $\\text{H}_2\\text{O}$ (found in peptides and proteins) [0.75 Mark].',
          '(d) Phosphodiester Linkage: Linkage joining the $5’$ carbon of one pentose sugar to the $3’$ carbon of the next pentose sugar through a phosphate group (forms the backbone of DNA and RNA) [0.75 Mark].',
        ],
        finalAnswer:
          '(a) Cyclic sugar stereoisomers differing only at $\\text{C}_1$; (b) $-\\text{O}-$ bond linking monosaccharides; (c) $-\\text{CO–NH}-$ amide bond linking amino acids; (d) $3’\\text{–}5’$ phosphate diester bridge linking nucleotides.',
      },
      {
        id: 'c12-10-cbq5',
        code: 'CBSE · XII-10 · Q5 · CASE-BASED QUESTION (4 MARKS)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'Proteins are built from $\\alpha$-amino acids that exist in neutral aqueous solution as dipolar zwitterions. Enzyme catalysis relies on the exact three-dimensional globular pocket maintained by hydrogen bonds, disulphide bridges, and electrostatic forces. When fresh egg white (rich in globular albumin) is heated to $373\\text{ K}$, it rapidly solidifies into an opaque white mass; similarly, adding lemon juice to milk curdles it immediately.',
        question:
          '(a) Name the ONLY naturally occurring $\\alpha$-amino acid that is optically inactive and explain why. (1 Mark) (b) Why do amino acids have higher melting points and greater water solubility than halo-acids of comparable molar mass? (1 Mark) (c) Explain why heating egg white or adding lemon juice to milk destroys biological activity while leaving the primary ($1^\\circ$) protein structure unchanged. (2 Marks)',
        stepByStepAnalysis: [
          '(a) Glycine ($\\text{H}_2\\text{N–CH}_2\\text{–COOH}$) is optically inactive because its $\\alpha$-carbon carries two identical hydrogen atoms (no chiral/asymmetric carbon) [1 Mark].',
          '(b) Amino acids exist as dipolar ionic zwitterions ($^+\\text{H}_3\\text{N–CHR–COO}^-$) held together by strong electrostatic dipole–dipole attractions, behaving like water-soluble high-melting salts [1 Mark].',
          '(c) Heat (egg white) and lowered $\\text{pH}$ (lemon juice/citric acid in milk) cause denaturation: weak hydrogen bonds and non-covalent forces unfold the $2^\\circ$ and $3^\\circ$ structures, destroying the active 3D shape and biological function, whereas strong covalent peptide ($-\\text{CO–NH}-$) bonds are unaffected so the $1^\\circ$ amino acid sequence remains intact [2 Marks].',
        ],
        finalAnswer:
          '(a) Glycine (no chiral carbon); (b) Dipolar zwitterion salt-like electrostatic forces; (c) Denaturation disrupts H-bonds to destroy $2^\\circ/3^\\circ$ folds and biological activity, leaving covalent $1^\\circ$ peptide chains intact.',
      },
      {
        id: 'c12-10-cbq6',
        code: 'CBSE · XII-10 · Q6 · VITAMINS & DEFICIENCY DISEASES MATCHING (3 MARKS)',
        questionType: 'Observation Matching',
        marks: 3,
        scenario:
          'A clinical nutrition panel records six deficiency cases: (i) bleeding gums, (ii) night blindness / xerophthalmia, (iii) pernicious anaemia, (iv) increased blood clotting time, (v) beri-beri, and (vi) rickets in children.',
        question:
          '(a) Identify the specific deficient vitamin for each of the six conditions (i)–(vi). (b) Classify the identified vitamins into fat-soluble and water-soluble groups, and flag the single water-soluble vitamin among them that CAN be stored in the human liver. (3 Marks)',
        stepByStepAnalysis: [
          '(a) Matching: (i) Bleeding gums (Scurvy) $\\to$ Vitamin C; (ii) Night blindness / Xerophthalmia $\\to$ Vitamin A; (iii) Pernicious anaemia $\\to$ Vitamin $\\text{B}_{12}$; (iv) Increased blood clotting time $\\to$ Vitamin K; (v) Beri-beri $\\to$ Vitamin $\\text{B}_1$ (Thiamine); (vi) Rickets $\\to$ Vitamin D [2 Marks].',
          '(b) Solubility & Storage Exception: Fat-soluble (stored in liver & adipose tissue) = Vitamins A, D, K. Water-soluble = Vitamins $\\text{B}_1$, $\\text{B}_{12}$, C. Exception: Vitamin $\\text{B}_{12}$ is the ONLY water-soluble vitamin that can be stored in the human body (liver) [1 Mark].',
        ],
        finalAnswer:
          '(a) (i) Vit C, (ii) Vit A, (iii) Vit $\\text{B}_{12}$, (iv) Vit K, (v) Vit $\\text{B}_1$, (vi) Vit D; (b) Fat-soluble: A, D, K; Water-soluble: $\\text{B}_1, \\text{B}_{12}, \\text{C}$ (Stored water-soluble exception: Vitamin $\\text{B}_{12}$).',
      },
    ],
  },
];
