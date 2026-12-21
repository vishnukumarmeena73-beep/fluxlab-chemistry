import { ChapterData } from '../types/chemistry';

export const WING_9_CHAPTERS: ChapterData[] = [
  {
    id: 'c9-ch5',
    classId: '9',
    wingLabel: 'WING I · CLASS IX EXPLORATION',
    chapterNumber: 5,
    title: 'Exploring Mixtures and their Separation',
    subtitle:
      'Pure substances vs. mixtures, solutions & concentration (% w/w, % w/v, % v/v), homogeneous & heterogeneous separation (incl. Paperfuge & alum), colloids, and the Tyndall effect',
    accessionCode: 'ACC. IX.05 · EXPLORATION UNIT II',
    linkedSpecimenId: 'mixtures-separation',
    diagramType: 'chromatography-tyndall',
    headerMeta: [
      'NCERT Exploration 2026–27',
      'Unit II: Matter',
      'Sections 5.1–5.5 + Matrix',
      '3 Visual Plates',
      'Tyndall & Separation Labs',
    ],
    examModeLabel: 'Exam Mode: Highlight NCERT Keywords',
    curatorialLead:
      'From the air we breathe and brass instruments to the milk poured at breakfast, almost everything around us is a mixture rather than a chemically pure single substance. By exploiting particle size, density, volatility, boiling point, solubility, and colloidal charge, chemists resolve everyday blends into pure components without forming new substances.',
    sections: [
      {
        heading: '5.1 How Can We Classify Mixtures? (Pure Substances vs. Mixtures)',
        prose: [
          'In everyday language, “pure” means free of adulteration; in chemistry, a **pure substance** has a far stricter criterion. It consists of a single kind of particle (all constituent atoms or molecules share identical chemical nature), with a fixed composition and sharp melting and boiling points. A **mixture** physically combines two or more pure substances in any variable proportion, and each constituent retains its own properties.',
          '**Homogeneous mixtures (solutions)** show uniform composition throughout with no visible phase boundary—for example, sugar water (equally sweet in the first and last sip), vinegar, soda water, air, and **alloys** such as brass and bronze. **Heterogeneous mixtures** show non-uniform composition with visibly distinct boundaries—for example, sand + water, oil + water, muddy water, and chalk suspension.',
          'Every separation method in this chapter is strictly a **physical process**: no new chemical compound forms. By contrast, a **chemical change** creates new substances with different composition and properties. *(Classic exam dual case: a burning candle combines **physical** melting of solid paraffin wax near the wick with **chemical** combustion of wax vapour into CO<sub>2</sub> and H<sub>2</sub>O.)*',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · SECTION 5.1',
            title: 'Pure Substance vs. Mixture (Chemical Criterion)',
            body: 'A **pure substance** is composed of only one kind of particle—either **elements** (Na, Fe, O<sub>2</sub>) or **compounds** (H<sub>2</sub>O, NaCl, CO<sub>2</sub>)—with fixed composition and sharp m.p./b.p. A **mixture** physically blends two or more elements or compounds in any ratio; its constituents keep their individual properties and can be separated by physical methods.',
          },
        ],
        tables: [
          {
            title: 'ELEMENT (PURE) vs. COMPOUND (PURE) vs. MIXTURE (IMPURE)',
            columns: ['Property', 'Element (Pure)', 'Compound (Pure)', 'Mixture (Impure)'],
            rows: [
              [
                'Constituent Particles',
                'Only one type of atom (cannot be broken down chemically)',
                'Two or more elements chemically combined in a fixed mass ratio',
                'Two or more elements/compounds physically mixed in ANY ratio',
              ],
              [
                'Properties',
                'Uniform characteristic properties of that single element',
                'Entirely NEW properties, different from constituent elements',
                'Retains the individual properties of every constituent',
              ],
              [
                'Composition',
                '100% single element (fixed)',
                'Fixed chemical formula (e.g., H<sub>2</sub>O is always 1:8 by mass)',
                'Variable proportion (no fixed chemical formula)',
              ],
              [
                'Separation',
                'Cannot be split into simpler substances chemically',
                'Only by chemical/electrochemical reactions (e.g., electrolysis)',
                'By physical methods (filtration, sublimation, distillation, etc.)',
              ],
              [
                'Melting / Boiling Point',
                'Sharp and fixed m.p. and b.p.',
                'Sharp and fixed m.p. and b.p.',
                'No sharp m.p. or b.p. (changes over a temperature range)',
              ],
              [
                'Canonical Examples',
                'Sodium (Na), Iron (Fe), Silver (Ag), Tin (Sn), Oxygen (O<sub>2</sub>)',
                'Water (H<sub>2</sub>O), NaCl, CaCO<sub>3</sub>, Methane (CH<sub>4</sub>), CO<sub>2</sub>',
                'Sugar water, vinegar, soda water, air, brass, bronze, soil, milk, blood',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'EXAM "GIVE REASON" · ALLOYS AS HOMOGENEOUS MIXTURES · 2 MARKS',
            question: 'Why are alloys such as Brass (30% Zn + 70% Cu) and Bronze classified as homogeneous mixtures even though their metals cannot be separated by physical methods?',
            points: [
              '**Retains Constituent Properties:** Brass and bronze continue to show the metallic lustre, malleability, and conductivity properties of their constituent metals (Cu, Zn / Sn).',
              '**Variable Composition:** Unlike compounds with a fixed chemical formula, alloys can be prepared across variable percentage compositions and form a uniform solid-in-solid **homogeneous** phase.',
            ],
          },
        ],
      },
      {
        heading: '5.2 Solutions, Concentration & Solubility',
        prose: [
          '**5.2.1 Components & Concentration Context:** A **true solution** is a homogeneous mixture whose dissolved particles are smaller than **1 nm (10<sup>−9</sup> m)**. The component present in larger proportion that dissolves the other is the **solvent**, and the component dissolved in smaller proportion is the **solute** (Solute + Solvent = Solution). Everyday proportions matter critically—such as preparing **Oral Rehydration Solution (ORS)** in exact salt–sugar–water ratios and accurate **agricultural pesticide dilution** before spraying crops.',
          '**5.2.3 Solubility & Effect of Temperature:** **Solubility** is the maximum amount of solute that dissolves in **100 g** (or **100 mL**) of solvent at a given temperature. A solution holding less than that limit is **unsaturated**; holding the exact maximum is **saturated**; carefully cooled beyond saturation without disturbance yields an unstable **supersaturated** solution.',
          '**Temperature Rule:** For **most solids in liquids**, solubility **increases** with rising temperature (see Plate IIIa). In contrast, the solubility of **gases (O<sub>2</sub>, CO<sub>2</sub>) in liquids decreases** as temperature rises—which is why warm water holds less dissolved O<sub>2</sub> for aquatic life and warm soda goes flat faster.',
        ],
        formulaCards: [
          {
            heading: '5.2.2 CONCENTRATION OF SOLUTIONS · THREE PERCENTAGE FORMULAS',
            items: [
              {
                label: '1. Mass by Mass Percentage (% w/w)',
                latex: '\\text{Mass by mass \\%} = \\dfrac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100',
                units: '% (w/w)',
                note: 'Used for solid-in-liquid solutions AND heterogeneous packaged foods such as **milk powder** and **spice blends**. Always substitute Mass of solution = Mass of solute + Mass of solvent.',
              },
              {
                label: '2. Mass by Volume Percentage (% w/v)',
                latex: '\\text{Mass by volume \\%} = \\dfrac{\\text{Mass of solute (g)}}{\\text{Volume of solution (mL)}} \\times 100',
                units: '% (w/v)',
                note: 'Used in **medicines** and **hospital IV drips**—for example, **5% w/v** glucose solution means 5 g of glucose in 100 mL of solution.',
              },
              {
                label: '3. Volume by Volume Percentage (% v/v)',
                latex: '\\text{Volume by volume \\%} = \\dfrac{\\text{Volume of solute}}{\\text{Volume of solution}} \\times 100',
                units: '% (v/v)',
                note: 'Used for miscible liquids such as **vinegar**, **perfumes**, and **liquid pesticide sprays** (both volumes in identical units, usually mL).',
              },
            ],
            variableLegend: [
              { symbol: 'm_{\\text{solute}}', meaning: 'Mass of dissolved solute (smaller component)', unit: 'g' },
              { symbol: 'm_{\\text{solution}}', meaning: 'Total mass = Mass of solute + Mass of solvent', unit: 'g' },
              { symbol: 'V_{\\text{solution}}', meaning: 'Total volume of prepared solution', unit: 'mL' },
              { symbol: '\\text{Solubility}', meaning: 'Max solute dissolving in 100 g solvent at fixed T', unit: 'g / 100 g solvent' },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Most Common Numerical Mistake: Dividing by Mass of Solvent Instead of Mass of Solution!',
            warning:
              'When a question states “40 g of common salt is dissolved in 320 g of water”, students often divide 40 by 320 (12.5%) and lose full marks. First add solute + solvent to get Mass of solution = 40 g + 320 g = **360 g**, then calculate (40 / 360) × 100 = **11.1%**.',
            equations: [
              {
                label: 'Mandatory Denominator Identity',
                latex: '\\text{Mass of solution} = \\text{Mass of solute} + \\text{Mass of solvent}',
              },
            ],
          },
        ],
      },
      {
        heading: '5.3 Methods of Separation of Homogeneous Mixtures',
        prose: [
          '**5.3.1 Crystallisation:** Exploits the sharp difference in solubility with temperature—slowly cooling a hot **saturated solution** precipitates pure geometric crystals while soluble impurities remain dissolved in the liquid **mother liquor** (see Plate IIIa).',
          '**5.3.2 Distillation & Fractional Distillation:** **Simple distillation** separates miscible liquids whose boiling-point difference is **Δb.p. ≥ 25 °C** (e.g., acetone **56 °C** + water **100 °C**, Δb.p. = **44 °C**), or recovers *both* solvent and solute from a salt solution (see Plate IId). When miscible liquids boil closer together (**Δb.p. < 25 °C**), **fractional distillation** inserts a **fractionating column packed with glass beads** for repeated vaporisation–condensation cycles. Industrially, it refines **crude petroleum** into LPG, petrol, kerosene, and diesel, and separates gases (N<sub>2</sub>, Ar, O<sub>2</sub>) from liquid air.',
          '**5.3.3 Paper Chromatography:** Separates dissolved solutes (such as dyes in black ink or plant leaf pigments) by their differential interaction/affinity with the stationary filter paper and the ascending mobile solvent drawn up by capillary action (see Plate IIc).',
        ],
        definitionPlacards: [
          {
            label: 'NCERT ACTIVITY 5.3 · PURE COPPER SULPHATE CRYSTALS',
            title: 'Crystallisation of CuSO<sub>4</sub>·5H<sub>2</sub>O',
            body: 'Dissolve impure copper sulphate in minimum water, add a **drop of dilute H<sub>2</sub>SO<sub>4</sub>** (to prevent hydrolysis of CuSO<sub>4</sub>), filter out insoluble grit, heat gently to saturation, and let cool undisturbed. Pure blue geometric crystals of **CuSO<sub>4</sub>·5H<sub>2</sub>O** grow cleanly while soluble impurities stay behind in the mother liquor.',
          },
          {
            label: "INDIA'S SCIENTIFIC CONTRIBUTION · EXPLORATION NEP 2020",
            title: 'Kannauj Mitti ka Ittar — Copper Deg–Bhapka Hydro-Distillation',
            body: 'Centuries before modern laboratory glassware, artisans in **Kannauj (Uttar Pradesh)** perfected the traditional copper ***Deg–Bhapka*** **hydro-distillation** system. Baked monsoon earth (*mitti*) or petals are gently boiled in the sealed copper *deg*; aromatic vapours travel through a bamboo pipe (*chonga*) and condense inside the water-cooled copper *bhapka* holding sandalwood oil—producing natural *Mitti ka Ittar* without synthetic solvents.',
          },
        ],
        miniCards: {
          heading: 'WHY CRYSTALLISATION > SIMPLE EVAPORATION TO DRYNESS (2-MARK BOARD RULE)',
          columns: 2,
          items: [
            {
              badge: 'Point 01 · Thermal Safety',
              title: 'No Charring or Decomposition',
              body: 'Heat-sensitive solids like **sugar** decompose or char when heated to complete dryness, and hydrated salts (CuSO<sub>4</sub>·5H<sub>2</sub>O) lose water of crystallisation. Crystallisation relies on gentle cooling instead.',
            },
            {
              badge: 'Point 02 · True Purity',
              title: 'Removes Soluble Impurities',
              body: 'Even after filtration, dissolved soluble impurities stay mixed in the dry residue left by evaporation. During crystallisation, pure crystals precipitate while soluble impurities stay dissolved in the **mother liquor**.',
            },
          ],
        },
        formulaCards: [
          {
            heading: '5.3.3 PAPER CHROMATOGRAPHY · QUANTITATIVE CHECK',
            items: [
              {
                label: 'Chromatographic Retention Factor (R<sub>f</sub>)',
                latex: 'R_f = \\dfrac{d(\\text{spot})}{d(\\text{solvent front})}',
                units: 'Dimensionless (0 < Rf < 1)',
                note: 'More soluble solutes with weaker affinity for paper travel farther and yield a higher R<sub>f</sub> value.',
              },
            ],
          },
        ],
        examTraps: [
          {
            title: '2 Classic Paper Chromatography Exam Traps',
            warning:
              '**(i) Draw the baseline in graphite pencil, NEVER ink:** Graphite is insoluble in water/organic solvents, whereas pen ink contains soluble dyes that dissolve and streak upward. **(ii) Keep the solvent level strictly BELOW the ink spot:** If submerged, the sample washes straight into the solvent pool instead of rising by capillary action.',
          },
        ],
      },
      {
        heading: '5.4 Methods of Separation of Heterogeneous Mixtures',
        prose: [
          '**5.4.1 Separating Funnel (Immiscible Liquids):** Separates liquids that do not mix (e.g., kerosene/mustard oil + water) strictly by **density difference**. The denser lower aqueous layer drains out first through the stopcock while the lighter oil remains trapped above (see Plate IIa).',
          '**5.4.2 Sublimation:** Separates a solid that transforms **directly from solid to vapour** on heating (camphor, NH<sub>4</sub>Cl, naphthalene, iodine) from a non-sublimable solid (NaCl). Using an **inverted glass funnel with a cotton plug** traps vapours so pure crystals deposit on the cool inner funnel walls (see Plate IIb).',
          '**5.4.3 Centrifugation & Coagulation (*New in Exploration Ch. 5*):** When dispersed particles are too fine to pass out of filter paper cleanly, **centrifugation** spins the sample rapidly so denser particles migrate outward/bottom while lighter components stay near the top (see Plate IIIb). Applications include separating **blood plasma from RBCs/WBCs**, separating **cream from milk**, washing-machine **spin-drying**, and the low-cost hand-spun **Paperfuge** (*Exploration* feature inspired by a spinning toy button!). **Coagulation (Loading)** adds electrolytes or acidifiers—such as **potash alum (Al<sup>3+</sup>)** for muddy clay, or **lemon juice / vinegar** for curdling milk proteins—to destabilise tiny colloidal particles so they clump into heavy settling flocs.',
        ],
        miniCards: {
          heading: 'EXPLORATION 2026–27 SPOTLIGHT · CENTRIFUGATION & COAGULATION',
          columns: 2,
          items: [
            {
              badge: '5.4.3 · Centrifugation',
              title: 'From Hospital Labs to the Paperfuge',
              body: 'High-speed spinning forces denser **RBCs** to the tube tip below the buffy coat (**WBCs + platelets**) and light **plasma** on top. The electricity-free hand-spun **Paperfuge** uses a paper disc and braided string to achieve rapid plasma separation in rural clinics.',
              highlight: 'Also: cream from milk · spin-drying laundry',
            },
            {
              badge: '5.4.3 · Coagulation / Loading',
              title: 'Alum, Lemon Juice & Vinegar',
              body: 'Negatively charged colloidal clay particles repel one another and refuse to settle. Swirling **potash alum** supplies **Al<sup>3+</sup>** ions that neutralise their charge into heavy settling flocs; **lemon juice** or **vinegar** similarly coagulate milk proteins into paneer.',
              highlight: 'Used in municipal river-water clarification',
            },
          ],
        },
      },
      {
        heading: '5.5 Suspensions, Colloids & The Tyndall Effect',
        prose: [
          'Between sub-nanometre **true solutions (< 1 nm)** and coarse, settling **suspensions (> 1000 nm)** lie **colloids (1–1000 nm)**—heterogeneous mixtures that look uniform to the naked eye. Every colloid contains a **dispersed phase** (solute-like discontinuous component) distributed across a continuous **dispersion medium** (solvent-like component).',
          'Because colloidal particles match the wavelength scale of visible light (400–700 nm), they scatter light sideways so the beam path glows brightly—the **Tyndall effect**. Importantly, the Tyndall effect occurs in **colloids AND freshly stirred suspensions** (until coarse particles settle out), but **NEVER** in true solutions. Everyday examples include sunlight through a **forest canopy**, a **dusty hall projector beam**, and **car headlights in fog**.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT SAFETY NOTE · DEMONSTRATING THE TYNDALL EFFECT',
            title: 'Laser Pointer Eye Safety',
            body: 'Never look directly into a laser pointer beam or shine it into anyone’s eyes—even briefly—when observing light scattering through milk, smoke, or misty air. Use a low-power diffused torch or view the scattered beam strictly from the side.',
          },
        ],
        tables: [
          {
            title: 'TRUE SOLUTION vs. COLLOID vs. SUSPENSION (MASTER 3-WAY COMPARISON)',
            columns: ['Property', 'True Solution', 'Colloid', 'Suspension'],
            rows: [
              ['Nature', 'Homogeneous', 'Heterogeneous (looks uniform)', 'Heterogeneous'],
              ['Particle Size', '< 1 nm (< 10<sup>−9</sup> m)', '1–1000 nm (10<sup>−9</sup>–10<sup>−6</sup> m)', '> 1000 nm (> 10<sup>−6</sup> m)'],
              ['Visibility', 'Invisible even under a microscope', 'Invisible to naked eye; detected via scattering / ultramicroscope', 'Visible directly to the naked eye'],
              ['Tyndall Effect', 'Does NOT scatter light (beam invisible)', 'Shows a vivid, persistent Tyndall cone', 'Scatters light when freshly stirred; stops once settled'],
              ['Stability', 'Stable — never settles on standing', 'Stable — does not settle under gravity', 'Unstable — coarse particles settle on standing'],
              ['Filtration', 'Passes completely through filter paper', 'Passes filter paper (needs centrifugation)', 'Trapped as residue on ordinary filter paper'],
              ['Key Examples', 'Aqueous NaCl, sugar water, vinegar, air, brass', '**Blood, milk, fog, smoke, tomato sauce, ice cream**', 'Chalk in water, muddy river water, sand in water'],
            ],
          },
          {
            title: '8 TYPES OF COLLOIDS (DISPERSED PHASE + DISPERSION MEDIUM)',
            columns: ['Colloid Type', 'Dispersed Phase', 'Dispersion Medium', 'Canonical Everyday Examples'],
            rows: [
              ['1. Liquid Aerosol', 'Liquid', 'Gas', 'Fog, clouds, mist'],
              ['2. Solid Aerosol', 'Solid', 'Gas', 'Smoke, automobile exhaust'],
              ['3. Foam', 'Gas', 'Liquid', 'Shaving cream, soap lather'],
              ['4. Emulsion', 'Liquid', 'Liquid', 'Milk, face cream, mayonnaise'],
              ['5. Sol', 'Solid', 'Liquid', 'Blood, tomato sauce, milk of magnesia, muddy water'],
              ['6. Gel', 'Liquid', 'Solid', 'Jelly, cheese, butter'],
              ['7. Solid Sol', 'Solid', 'Solid', 'Coloured gemstone glass, milky glass'],
              ['8. Solid Foam', 'Gas', 'Solid', 'Ice cream (whipped), sponge, pumice stone, foam rubber'],
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Dispersed Phase & Dispersion Medium',
            definition:
              'In a colloid (1–1000 nm), the solute-like discontinuous component is the **dispersed phase**, and the continuous phase holding it is the **dispersion medium**.',
          },
          {
            term: 'Tyndall Effect',
            definition:
              'Scattering of a narrow beam of light by **colloids** and **freshly stirred suspensions** (never true solutions), making the optical path clearly visible from the side.',
          },
        ],
      },
      {
        heading: 'At a Glance — Separation Decision Matrix',
        prose: [
          'Use this 7-row decision table during quick exam revision to match any mixture type directly to its governing physical property and NCERT separation technique. Remember: all seven methods are strictly **physical** separations.',
        ],
        tables: [
          {
            title: 'AT A GLANCE · 7-ROW SEPARATION DECISION MATRIX',
            columns: ['Mixture Type', 'Governing Property', 'Separation Technique', 'NCERT Example'],
            rows: [
              ['Immiscible liquids', 'Difference in density (two distinct layers)', '**Separating Funnel**', 'Kerosene / mustard oil + water'],
              ['Sublimable solid + non-volatile solid', 'Direct solid ⇌ vapour transition on heating', '**Sublimation**', 'NH<sub>4</sub>Cl / camphor / I<sub>2</sub> + NaCl'],
              ['Miscible liquids (large b.p. gap) or salt + water', 'Boiling-point gap Δb.p. ≥ 25 °C', '**Simple Distillation**', 'Acetone (56 °C) + water (100 °C); Kannauj *Deg–Bhapka*'],
              ['Miscible liquids (close b.p.)', 'Boiling-point gap Δb.p. < 25 °C (glass-bead column)', '**Fractional Distillation**', 'Crude petroleum (LPG, petrol, kerosene, diesel); liquid air'],
              ['Soluble coloured dyes / pigments', 'Differential solubility & paper affinity (R<sub>f</sub>)', '**Paper Chromatography**', 'Dyes in black ink; leaf pigments'],
              ['Fine colloid in liquid (cells / fat)', 'High-speed centrifugal force (denser outward)', '**Centrifugation** *(Paperfuge)*', 'Blood plasma + RBCs; cream from milk'],
              ['Impure soluble solid / muddy clay', 'Solubility vs. T (cooling) / Al<sup>3+</sup> charge neutralisation', '**Crystallisation** *(or Alum Coagulation)*', 'Blue CuSO<sub>4</sub>·5H<sub>2</sub>O crystals; alum clarifying muddy water'],
            ],
          },
        ],
      },
    ],
    confusedTermPairs: [
      {
        termA: 'True Solution',
        termB: 'Colloid',
        distinction:
          'Both look uniform to the naked eye, stay stable on standing, and pass through ordinary filter paper—but a true solution (< 1 nm) NEVER shows the Tyndall effect, whereas a colloid (1–1000 nm, e.g., milk, blood, fog) scatters a vivid visible beam of light.',
      },
      {
        termA: 'Evaporation',
        termB: 'Crystallisation',
        distinction:
          'Evaporation heats a solution to complete dryness (risking charring of solids like sugar and trapping soluble impurities), whereas crystallisation cools a hot saturated solution to grow pure crystals while leaving soluble impurities dissolved in the mother liquor.',
      },
      {
        termA: 'Simple Distillation',
        termB: 'Fractional Distillation',
        distinction:
          'Both separate miscible liquids by boiling-point difference: simple distillation works when Δb.p. ≥ 25 °C (e.g., acetone 56 °C + water 100 °C), while fractional distillation adds a glass-bead fractionating column when Δb.p. < 25 °C (e.g., crude petroleum fractions or liquid air gases).',
      },
      {
        termA: 'Compound',
        termB: 'Mixture',
        distinction:
          'A compound is a pure substance with fixed composition, new chemical properties, and chemical-only separation (e.g., FeS); a mixture has variable composition, retains constituent properties, and separates physically (e.g., Fe filings + S powder).',
      },
    ],
    examKeywords: [
      'pure substance',
      'Pure Substance',
      'pure substances',
      'mixture',
      'Mixtures',
      'homogeneous',
      'Homogeneous',
      'heterogeneous',
      'Heterogeneous',
      'alloys',
      'true solution',
      'True Solution',
      'True Solutions',
      'saturated solution',
      'unsaturated solution',
      'supersaturated solution',
      'solubility',
      'Solubility',
      'Mass of solution',
      'ORS',
      'Colloids',
      'Colloid',
      'colloidal',
      'Suspensions',
      'Suspension',
      'Tyndall Effect',
      'Tyndall effect',
      'dispersed phase',
      'dispersion medium',
      'Separating Funnel',
      'immiscible liquids',
      'Sublimation',
      'Paper Chromatography',
      'Centrifugation',
      'Paperfuge',
      'Simple distillation',
      'Fractional distillation',
      'miscible liquids',
      'Deg–Bhapka',
      'Coagulation',
      'potash alum',
      'Crystallisation',
      'crystallisation',
      'mother liquor',
      'physical process',
      'chemical change',
    ],
    macroMicroFigures: [
      {
        id: 'c9-5-mm1',
        figureNumber: 'FIG. 5.1',
        macroTitle: 'Crystal-Clear Aqueous Table Salt',
        macroContext: 'Beaker of dissolved NaCl in water at 298 K',
        macroObservation:
          'Visually indistinguishable from pure water; a torch beam passes straight through with zero scattering and nothing remains on filter paper.',
        microTitle: 'Sub-Nanometre Hydrated Ion Dispersion',
        microCaption:
          'Solute dissociates into individual Na⁺ cations (< 1 nm) and Cl⁻ anions uniformly dispersed among water molecules — far too small to deflect visible light wavelengths (400–700 nm).',
        diagramKey: 'salt-dissolution-micro',
        legendItems: [
          { color: '#C2410C', label: 'Na⁺ Cations' },
          { color: '#1D4ED8', label: 'Cl⁻ Anions' },
          { color: '#64748B', label: 'H₂O Solvent Matrix' },
        ],
      },
      {
        id: 'c9-5-mm2',
        figureNumber: 'FIG. 5.2',
        macroTitle: 'Clarifying Muddy River Water with Potash Alum',
        macroContext: 'Municipal sedimentation & household loading jar',
        macroObservation:
          'Turbid brown river water refuses to clear even after hours of standing until a lump of potash alum is swirled in, causing heavy sediment flakes to sink rapidly.',
        microTitle: 'Charge Neutralization & Colloidal Coagulation',
        microCaption:
          'Negatively charged colloidal clay particles (1–1000 nm) repel each other until multivalent Al³⁺ cations from alum neutralize their surface charge, merging them into heavy settling flocs.',
        diagramKey: 'alum-coagulation-micro',
        legendItems: [
          { color: '#C2410C', label: 'Al³⁺ Coagulant Cations' },
          { color: '#1D4ED8', label: 'Negatively Charged Clay Colloids' },
          { color: '#64748B', label: 'Neutralized Settling Flocs' },
        ],
      },
    ],
    inquiryFlipCards: [
      {
        id: 'c9-5-why1',
        promptNumber: 'INQUIRY 01',
        contextTag: 'Everyday Optics',
        question: 'Why does sunlight stream in visible golden beams through a forest canopy or dusty hall projector, yet stay invisible in clean air?',
        answer:
          'Mist droplets and fine dust span 1–1000 nm (colloidal range), scattering visible light laterally into our eyes via the Tyndall effect. Pure gas molecules (< 1 nm) are too small to scatter visible wavelengths.',
        cbseKeywords: 'Colloidal range (1–1000 nm) · Tyndall effect · Light scattering',
      },
      {
        id: 'c9-5-why2',
        promptNumber: 'INQUIRY 02',
        contextTag: 'Laboratory Technique',
        question: 'Why is crystallisation always preferred over simple evaporation when purifying sugar or impure copper sulphate?',
        answer:
          'Strong heating during evaporation chars or decomposes solids like sugar and leaves soluble impurities mixed in the dry residue. Crystallisation precipitates pure crystals on cooling while soluble impurities stay dissolved in the mother liquor.',
        cbseKeywords: 'No thermal decomposition · Soluble impurities stay in mother liquor',
      },
      {
        id: 'c9-5-why3',
        promptNumber: 'INQUIRY 03',
        contextTag: 'Chromatography Protocol',
        question: 'Why must the starting baseline in paper chromatography always be drawn with a graphite pencil instead of a pen?',
        answer:
          'Graphite (carbon) is completely insoluble in water and organic solvents, so the reference line stays fixed. Pen ink contains soluble dyes that would dissolve and streak upward, spoiling the chromatogram.',
        cbseKeywords: 'Insoluble graphite · Soluble ink dyes · Stationary baseline',
      },
    ],
    masteryCheck: [
      {
        id: 'c9-5-mc1',
        category: 'Assertion–Reason',
        prompt: 'Evaluate the Assertion (A) and Reason (R) below and select the correct CBSE option.',
        assertion: 'A beam of torchlight becomes clearly visible when passed through diluted milk in a glass beaker.',
        reason: 'Milk is a colloidal dispersion whose fat and protein droplets lie in the 1–1000 nm range and scatter light (Tyndall effect).',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: [
          'Diluted milk is an emulsion (liquid-in-liquid colloid) with dispersed globules between 1 nm and 1000 nm.',
          'Because colloidal particles scatter visible light along the beam path (Tyndall effect), both A and R are true and R directly explains A.',
        ],
      },
      {
        id: 'c9-5-mc2',
        category: 'Case-Based',
        caseContext:
          'A laboratory technician accidentally mixes kerosene oil, water, and solid ammonium chloride in a single flask, then warms the recovered solid gently in a china dish covered by an inverted cotton-plugged funnel.',
        prompt: 'Which exact sequence of separation methods recovers all three pure substances?',
        options: [
          'Simple distillation followed by filtration',
          'Separating funnel for immiscible liquids, then sublimation for ammonium chloride',
          'Paper chromatography followed by centrifugation',
          'Crystallisation followed by magnetic separation',
        ],
        correctIndex: 1,
        explanation: [
          'Kerosene oil and water are immiscible liquids of differing densities, so a separating funnel taps off the denser lower aqueous layer first.',
          'Ammonium chloride (NH<sub>4</sub>Cl) is a sublimable solid that turns directly into vapour and deposits on the cool funnel walls when heated.',
        ],
      },
      {
        id: 'c9-5-mc3',
        category: 'Formula / Numerical',
        prompt: 'What is the mass-by-mass percentage concentration of a solution made by dissolving 40 g of common salt in 320 g of water?',
        options: ['12.5%', '11.1%', '14.3%', '10.0%'],
        correctIndex: 1,
        explanation: [
          'Mass of solute = 40 g; Mass of solvent = 320 g.',
          'Total mass of solution = 40 g + 320 g = 360 g (never divide by 320 g alone!).',
          'Mass % = (40 / 360) × 100 = 11.1%.',
        ],
        equationLatex: '\\text{Mass \\%} = \\dfrac{40}{40 + 320} \\times 100 = \\dfrac{40}{360} \\times 100 = 11.1\\%',
      },
      {
        id: 'c9-5-mc4',
        category: 'Conceptual',
        prompt: 'Two miscible liquids X (boiling point 78 °C) and Y (boiling point 92 °C) need to be separated cleanly. Which apparatus is mandatory?',
        options: [
          'Separating funnel',
          'Simple distillation flask without column',
          'Fractional distillation with a fractionating column',
          'Centrifuge rotor',
        ],
        correctIndex: 2,
        explanation: [
          'The boiling point difference is 92 °C − 78 °C = 14 °C (14 K), which is less than 25 °C.',
          'Miscible liquids with a boiling-point difference below 25 °C require a fractionating column filled with glass beads for repeated condensation and vaporisation.',
        ],
      },
      {
        id: 'c9-5-mc5',
        category: 'Conceptual',
        prompt: 'Which physical property enables paper chromatography to separate multiple coloured pigments present in a single drop of black ink?',
        options: [
          'Difference in boiling points of the pigments',
          'Difference in magnetic susceptibility',
          'Difference in solubilities and paper affinity in the same rising mobile solvent',
          'Difference in sublimation temperatures',
        ],
        correctIndex: 2,
        explanation: [
          'As water rises through capillary action, the dye more soluble in water (with weaker paper affinity) travels faster and higher up the strip while others lag behind.',
        ],
      },
    ],
    examinerChecklist: [
      'In EVERY concentration numerical, write Mass of solution = Mass of solute + Mass of solvent before dividing—never divide by solvent mass alone.',
      'For “True Solution vs. Colloid vs. Suspension”, quote exact particle-size benchmarks (< 1 nm, 1–1000 nm, > 1000 nm), Tyndall behaviour (noting freshly stirred suspensions also scatter until settled), stability, and filter-paper outcome.',
      'Whenever asked “Why is crystallisation better than evaporation?”, write BOTH CBSE points: (1) avoids thermal decomposition/charring (e.g., sugar) and (2) leaves soluble impurities behind in the mother liquor.',
      'For distillation questions, check Δb.p.: Simple Distillation if Δb.p. ≥ 25 °C (e.g., acetone 56 °C + water 100 °C) and Fractional Distillation (with glass-bead column) if Δb.p. < 25 °C.',
      'In chromatography diagrams, draw the baseline in graphite pencil (never ink) strictly ABOVE the solvent level inside the jar.',
      'For alloy or candle-burning questions, state BOTH halves clearly: Brass is a homogeneous mixture (retains Cu/Zn properties, variable composition); candle burning combines physical melting of wax and chemical combustion of wax vapour.',
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · EXPLORATION CH. 5',
      snapshot: [
        'Pure substances (elements & compounds) contain one kind of particle with fixed composition and sharp m.p./b.p.; mixtures combine two or more substances physically in variable ratios (alloys like brass/bronze are homogeneous mixtures).',
        'Concentration formulas: % w/w (solids, packaged foods), % w/v (medicines, 5% w/v IV glucose), % v/v (vinegar, perfumes, liquid pesticides). Always use total solution mass/volume in the denominator.',
        'Particle-size ladder: True Solutions (< 1 nm, no Tyndall) < Colloids (1–1000 nm, vivid Tyndall, passes filter — blood, milk, fog, smoke, tomato sauce, ice cream) < Suspensions (> 1000 nm, settles & trapped on filter).',
        'Homogeneous separations (Crystallisation, Simple/Fractional Distillation + Kannauj Deg–Bhapka, Paper Chromatography) & Heterogeneous separations (Separating Funnel, Sublimation, Centrifugation/Paperfuge, Alum/Acid Coagulation) are strictly physical processes.',
      ],
      definitions: [
        {
          term: 'Pure Substance vs. Mixture',
          text: 'A pure substance consists of a single type of particle (element or compound) with fixed composition; a mixture physically blends two or more substances in any ratio while preserving each component’s properties.',
        },
        {
          term: 'Saturated Solution & Solubility',
          text: 'A saturated solution holds the maximum dissolved solute at a given temperature; solubility is the maximum mass of solute dissolving in 100 g (or 100 mL) of solvent. Solids usually rise with T; gases (O<sub>2</sub>, CO<sub>2</sub>) fall with T.',
        },
        {
          term: 'Tyndall Effect',
          text: 'Scattering of a narrow beam of light by dispersed colloidal particles (1–1000 nm) and freshly stirred suspensions, making the beam path clearly visible (forest canopy, dusty projector, headlights in fog). Never look directly into a laser.',
        },
        {
          term: 'Crystallisation',
          text: 'Purification process in which pure solid crystals (e.g., CuSO<sub>4</sub>·5H<sub>2</sub>O with a drop of dil. H<sub>2</sub>SO<sub>4</sub>) separate upon cooling a hot saturated solution, leaving soluble impurities in the mother liquor.',
        },
      ],
      formulas: [
        {
          label: 'Mass by Mass Percentage (% w/w)',
          latex: '\\text{Mass by mass \\%} = \\dfrac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100',
          note: 'Always compute Mass of solution = Mass of solute + Mass of solvent first. Used in solids & packaged foods.',
        },
        {
          label: 'Mass by Volume Percentage (% w/v)',
          latex: '\\text{Mass by volume \\%} = \\dfrac{\\text{Mass of solute (g)}}{\\text{Volume of solution (mL)}} \\times 100',
          note: 'Used in medicines & hospital IV drips (e.g., 5% w/v glucose).',
        },
        {
          label: 'Volume by Volume Percentage (% v/v)',
          latex: '\\text{Volume by volume \\%} = \\dfrac{\\text{Volume of solute}}{\\text{Volume of solution}} \\times 100',
          note: 'Used for miscible liquids (vinegar, perfumes, liquid pesticides).',
        },
        {
          label: 'Chromatographic Retention Factor (R<sub>f</sub>)',
          latex: 'R_f = \\dfrac{d(\\text{spot})}{d(\\text{solvent front})}',
          note: 'Pencil baseline only; keep solvent level strictly BELOW the ink spot.',
        },
      ],
      comparisonTable: {
        title: 'True Solution vs. Colloid vs. Suspension (High-Frequency 3-Mark Comparison)',
        columns: ['Property', 'True Solution', 'Colloid', 'Suspension'],
        rows: [
          ['Nature', 'Homogeneous', 'Heterogeneous (looks uniform)', 'Heterogeneous'],
          ['Particle Size', '< 1 nm (< 10<sup>−9</sup> m)', '1–1000 nm', '> 1000 nm (> 10<sup>−6</sup> m)'],
          ['Visibility', 'Invisible even under microscope', 'Detected via scattering / ultramicroscope', 'Visible to naked eye'],
          ['Tyndall Effect', 'Does NOT scatter light', 'Shows clear Tyndall cone', 'Scatters while freshly stirred; stops when settled'],
          ['Stability', 'Stable (never settles)', 'Stable (does not settle)', 'Unstable (settles on standing)'],
          ['Filtration', 'Passes through filter paper', 'Passes filter paper (needs centrifugation)', 'Trapped as residue on filter paper'],
        ],
      },
      extraTables: [
        {
          title: 'At a Glance — 7-Row Separation Decision Matrix',
          columns: ['Mixture Type', 'Governing Property', 'Technique', 'NCERT Example'],
          rows: [
            ['Immiscible liquids', 'Density difference', 'Separating Funnel', 'Kerosene / mustard oil + water'],
            ['Sublimable + non-volatile solid', 'Direct solid ⇌ vapour', 'Sublimation', 'NH<sub>4</sub>Cl / camphor + NaCl'],
            ['Miscible liquids (Δb.p. ≥ 25 °C)', 'Large boiling-point gap', 'Simple Distillation', 'Acetone (56 °C) + water (100 °C)'],
            ['Miscible liquids (Δb.p. < 25 °C)', 'Close b.p. + glass-bead column', 'Fractional Distillation', 'Crude petroleum & liquid air'],
            ['Soluble dyes / pigments', 'Differential solubility & affinity', 'Paper Chromatography', 'Black ink dyes; leaf pigments'],
            ['Fine colloid (blood / milk)', 'High-speed centrifugal force', 'Centrifugation (Paperfuge)', 'Plasma + RBCs; cream from milk'],
            ['Impure solid / muddy clay', 'Solubility vs. T / Al<sup>3+</sup> loading', 'Crystallisation / Coagulation', 'CuSO<sub>4</sub>·5H<sub>2</sub>O; alum in muddy water'],
          ],
        },
      ],
      examPointers: [
        {
          title: 'Why Crystallisation Beats Evaporation to Dryness',
          detail:
            '(1) Heat-sensitive solids like sugar char/decompose on heating to dryness. (2) Soluble impurities stay trapped in evaporated residue, whereas crystallisation leaves them behind in the liquid mother liquor.',
        },
        {
          title: 'Concentration Formula Denominator Trap',
          detail:
            'Never divide Mass of solute by Mass of solvent alone. Always add Mass of solute + Mass of solvent to get Mass of solution (e.g., 40 g / 360 g = 11.1%, NOT 40 / 320).',
        },
        {
          title: 'India’s Heritage & Low-Cost Science (Exploration)',
          detail:
            'Kannauj Mitti ka Ittar uses copper Deg–Bhapka hydro-distillation; hand-spun Paperfuge applies centrifugation for blood plasma separation without electricity.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c9-5-sol1',
        questionNumber: 'EXPLORATION CH 5 · Q1',
        badgeTag: '★ High-Yield Exam',
        question: 'Differentiate between homogeneous and heterogeneous mixtures with two examples each.',
        solutionSteps: [
          'Homogeneous Mixture: Has a uniform composition throughout its bulk with NO visible boundaries of separation between its components. Particles are uniformly dispersed at the molecular/ionic level.',
          'Examples of Homogeneous Mixtures: (1) Common salt dissolved in water (aqueous NaCl), (2) Sugar dissolved in water (equally sweet in first & last sip), or Brass alloy (30% Zn + 70% Cu).',
          'Heterogeneous Mixture: Has a non-uniform composition with visibly distinct boundaries or phases between its components.',
          'Examples of Heterogeneous Mixtures: (1) Chalk powder or sand in water, (2) Mixture of mustard oil and water (or soil / blood / diluted milk).',
        ],
      },
      {
        id: 'c9-5-sol2',
        questionNumber: 'EXPLORATION CH 5 · Q2 (CONCENTRATION NUMERICAL)',
        badgeTag: '★ High-Yield Exam',
        question: 'A solution contains 40 g of common salt in 320 g of water. Calculate the concentration in terms of mass by mass percentage of the solution.',
        solutionSteps: [
          'Given: Mass of solute (common salt) = 40 g; Mass of solvent (water) = 320 g.',
          'Step 1 — Calculate Total Mass of Solution: Mass of solution = Mass of solute + Mass of solvent = 40 g + 320 g = 360 g.',
          'Step 2 — Apply Mass by Mass Percentage Formula: Mass % = (40 / 360) × 100 = 11.11% ≈ 11.1%.',
        ],
        equation:
          '\\text{Mass by mass \\%} = \\dfrac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100 = \\dfrac{40}{40 + 320} \\times 100 = \\dfrac{40}{360} \\times 100 = 11.1\\%',
      },
      {
        id: 'c9-5-sol3',
        questionNumber: 'EXPLORATION CH 5 · Q3',
        badgeTag: '★ High-Yield Exam',
        question: 'How are sol (colloid), solution, and suspension different from each other?',
        solutionSteps: [
          'Nature & Particle Size: A true solution is homogeneous with particle size < 1 nm; a sol (colloid) is heterogeneous (though visually uniform) with particle size 1–1000 nm; a suspension is heterogeneous with visible coarse particles > 1000 nm.',
          'Tyndall Effect: A true solution does NOT scatter a light beam; a colloidal sol shows a vivid, steady Tyndall cone; a suspension scatters light only while freshly stirred and stops once particles settle.',
          'Stability & Filtration: Both true solutions and colloids are stable (do not settle on standing) and pass through ordinary filter paper (colloids need centrifugation); a suspension is unstable (settles under gravity) and is easily separated by ordinary filter paper.',
        ],
      },
      {
        id: 'c9-5-sol4',
        questionNumber: 'EXPLORATION CH 5 · Q4 (SOLUBILITY NUMERICAL)',
        badgeTag: '★ High-Yield Exam',
        question: 'To make a saturated solution, 36 g of sodium chloride is dissolved in 100 g of water at 293 K. Find its concentration at this temperature.',
        solutionSteps: [
          'Given at 293 K: Mass of solute (NaCl) = 36 g; Mass of solvent (water) = 100 g.',
          'Step 1 — Total Mass of Saturated Solution = 36 g + 100 g = 136 g.',
          'Step 2 — Concentration (Mass by Mass %) = (36 / 136) × 100 = 26.47%.',
        ],
        equation:
          '\\text{Concentration} = \\dfrac{36}{36 + 100} \\times 100 = \\dfrac{36}{136} \\times 100 = 26.47\\%',
      },
      {
        id: 'c9-5-sol5',
        questionNumber: 'EXPLORATION CH 5 · Q5 (SEPARATION METHODS)',
        badgeTag: '★ High-Yield Exam',
        question: 'Explain how you would separate: (a) Oil and water, (b) Ammonium chloride and common salt, (c) Different dyes in black ink, (d) Cream from milk, (e) Muddy water using alum.',
        solutionSteps: [
          '(a) Oil and water — Separating Funnel: Since oil and water are immiscible liquids of differing densities, allow them to form two distinct layers in a separating funnel and open the stopcock to drain out the denser lower water layer first.',
          '(b) Ammonium chloride and common salt — Sublimation: Heat the mixture gently in a china dish covered with a cotton-plugged inverted glass funnel; NH<sub>4</sub>Cl sublimes directly into vapour and solidifies on the cool inner funnel walls while non-volatile NaCl remains in the dish.',
          '(c) Different dyes in black ink — Paper Chromatography: Spot black ink on a pencil baseline on filter paper and dip the bottom edge into water (below the spot); as water rises by capillary action, more soluble dyes travel faster and separate into distinct coloured bands.',
          '(d) Cream from milk — Centrifugation: Spin milk rapidly in a centrifuge or churner; denser skim milk is forced outward/downward while lighter butterfat cream collects at the top.',
          '(e) Muddy water using alum — Coagulation (Loading) & Decantation/Filtration: Swirling potash alum releases Al<sup>3+</sup> ions that neutralise negatively charged colloidal clay particles, causing them to clump and settle rapidly so clear water can be decanted/filtered.',
        ],
      },
      {
        id: 'c9-5-sol6',
        questionNumber: 'EXPLORATION CH 5 · Q6 (TYNDALL EFFECT)',
        badgeTag: '★ High-Yield Exam',
        question: 'Why does a beam of light become visible when passed through dilute milk, but not through a sugar solution? Name the phenomenon.',
        solutionSteps: [
          'Name of Phenomenon: The Tyndall Effect (scattering of a beam of light by colloidal particles).',
          'Why visible in dilute milk: Dilute milk is a colloid (emulsion) containing dispersed fat and protein globules of size 1–1000 nm, which are large enough to scatter visible light laterally into the observer’s eye.',
          'Why invisible in sugar solution: Aqueous sugar is a true solution whose dissolved sucrose molecules are smaller than 1 nm (< 10<sup>−9</sup> m)—far too tiny to scatter visible light wavelengths—so the beam path remains invisible.',
        ],
      },
      {
        id: 'c9-5-sol7',
        questionNumber: 'EXPLORATION CH 5 · Q7 (CRYSTALLISATION)',
        badgeTag: '★ High-Yield Exam',
        question: 'Why is crystallisation preferred over evaporation for obtaining pure copper sulphate crystals?',
        solutionSteps: [
          '1. Prevents Thermal Decomposition / Loss of Water of Crystallisation: Heating to complete dryness decomposes delicate solids (such as charring of sugar) or dehydrates blue hydrated CuSO<sub>4</sub>·5H<sub>2</sub>O into white anhydrous powder.',
          '2. Eliminates Soluble Impurities: Even after filtration, soluble impurities remain mixed in the dry solid residue after evaporation. During crystallisation, pure CuSO<sub>4</sub>·5H<sub>2</sub>O crystals form on slow cooling while soluble impurities stay dissolved in the liquid mother liquor.',
        ],
      },
      {
        id: 'c9-5-sol8',
        questionNumber: 'EXPLORATION CH 5 · Q8 (CLASSIFICATION DRILL)',
        badgeTag: '★ High-Yield Exam',
        question: 'Classify the following into elements, compounds, and mixtures: Sodium, Soil, Sugar solution, Silver, Calcium carbonate, Tin, Silicon, Coal, Air, Soap, Methane, Carbon dioxide, Blood.',
        solutionSteps: [
          'Elements (4): Sodium (Na), Silver (Ag), Tin (Sn), Silicon (Si) — each consists of only one kind of atom.',
          'Compounds (3): Calcium carbonate (CaCO<sub>3</sub>), Methane (CH<sub>4</sub>), Carbon dioxide (CO<sub>2</sub>) — pure substances with fixed chemical formulas.',
          'Mixtures (6): Soil (heterogeneous), Sugar solution (homogeneous), Coal (heterogeneous mixture of carbon & minerals), Air (homogeneous gas mixture), Soap (mixture of sodium salts of long-chain fatty acids + additives), Blood (heterogeneous colloidal sol).',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c9-5-cbq1',
        code: 'ASSERTION–REASON · OPTICAL SCATTERING',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): A true solution of copper sulphate in water does not show the Tyndall effect, whereas a mixture of a few drops of milk in water shows a bright illuminated path when a torch beam is shone through it. Reason (R): The solute particles in a true solution are smaller than 1 nm and cannot scatter visible light, whereas colloidal particles lie in the 1–1000 nm range and scatter light effectively.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Aqueous CuSO<sub>4</sub> is a true solution (beam invisible), while diluted milk is a liquid-in-liquid emulsion colloid (clear Tyndall cone) — therefore A is TRUE.',
          'Verify Reason (R): True solution particles (< 1 nm) are too small to deflect light wavelengths (400–700 nm), whereas colloidal droplets (1–1000 nm) scatter light — therefore R is TRUE and directly explains A.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c9-5-cbq2',
        code: 'ASSERTION–REASON · ALLOYS & PURE SUBSTANCES',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Brass is considered a homogeneous mixture even though its constituent metals zinc and copper cannot be separated by physical methods like filtration or sublimation. Reason (R): Brass has a fixed chemical formula and does not retain the properties of copper or zinc.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Verify Assertion (A): Alloys such as brass (≈ 30% Zn + 70% Cu) are officially classified as homogeneous solid-in-solid mixtures despite not being physically separable — so A is TRUE.',
          'Verify Reason (R): Brass does NOT have a fixed chemical formula (composition varies) and DOES retain the metallic properties of its constituents copper and zinc — so R is FALSE.',
        ],
        finalAnswer: '(c) A is true, but R is false.',
      },
      {
        id: 'c9-5-cbq3',
        code: 'SEPARATION SELECTION · TWO-STEP SOLID & LIQUID MIXTURES',
        questionType: 'Separation Selection',
        marks: 2,
        scenario:
          'A chemistry lab assistant hands you two unlabelled bottles: Bottle P contains a solid mixture of powdered camphor and common salt (NaCl), while Bottle Q contains a miscible liquid mixture of acetone (b.p. 56 °C) and distilled water (b.p. 100 °C).',
        question:
          'Name the exact separation technique and the governing physical principle used to separate the components of (i) Bottle P and (ii) Bottle Q.',
        stepByStepAnalysis: [
          'Bottle P (Camphor + NaCl) — Method: Sublimation (0.5 mark). Principle: Camphor is a sublimable solid that changes directly from solid to vapour on gentle heating and re-solidifies on the cool walls of an inverted funnel, leaving non-volatile NaCl behind (0.5 mark).',
          'Bottle Q (Acetone + Water) — Method: Simple Distillation (0.5 mark). Principle: Acetone and water are miscible liquids that boil without decomposition and have a boiling-point difference of 100 − 56 = 44 °C (≥ 25 °C), so acetone distils over first and condenses cleanly (0.5 mark).',
        ],
        finalAnswer:
          '(i) Bottle P: Sublimation (direct solid-to-vapour transition of camphor); (ii) Bottle Q: Simple Distillation (miscible liquids with Δb.p. = 44 °C ≥ 25 °C).',
      },
      {
        id: 'c9-5-cbq4',
        code: 'SEPARATION SELECTION · COLLOID & CLOSE BOILING POINTS',
        questionType: 'Separation Selection',
        marks: 2,
        scenario:
          'A student tries to separate butterfat cream from milk using ordinary filter paper and fails. In a second experiment, the student needs to separate ethanol (b.p. 78 °C) from water (b.p. 100 °C).',
        question:
          '(a) Explain why ordinary filter paper fails for milk and name the correct technique. (b) Which specific type of distillation is required for ethanol + water, and why?',
        stepByStepAnalysis: [
          '(a) Milk is a colloid with fat globules sized 1–1000 nm, which are smaller than the pores of ordinary filter paper and pass straight through (0.5 mark). Correct technique: Centrifugation, where high-speed spinning drives denser skim milk outward while lighter cream collects at the top (0.5 mark).',
          '(b) Boiling-point difference between ethanol and water = 100 °C − 78 °C = 22 °C (< 25 °C) (0.5 mark). Because Δb.p. < 25 °C, Fractional Distillation using a glass-bead fractionating column is required for repeated condensation and vaporisation (0.5 mark).',
        ],
        finalAnswer:
          '(a) Colloidal droplets pass through filter pores — use Centrifugation; (b) Fractional Distillation because Δb.p. = 22 °C < 25 °C.',
      },
      {
        id: 'c9-5-cbq5',
        code: 'CASE-BASED QUESTION · MUNICIPAL WATER PURIFICATION & CHROMATOGRAPHY',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'During monsoon season, raw river water enters a city waterworks plant looking muddy and brown. Engineers pass the water sequentially through: (1) a Sedimentation Tank where coarse sand settles, (2) a Loading Tank where potash alum is stirred in to settle fine suspended clay, (3) a Filtration Tank layered with fine sand, gravel, and coarse gravel, and (4) a Chlorination Tank to kill harmful bacteria. Separately, a quality-control chemist tests a dye sample leaked upstream using paper chromatography: when water rises 10.0 cm above the pencil baseline, a yellow band stops at 8.0 cm and a blue band stops at 4.0 cm.',
        question:
          '(a) What role does potash alum play in the Loading Tank, and what is this process called? (1m) (b) Why are coarse sand particles removed in Tank 1 while fine clay requires Tank 2? (1m) (c) Calculate the R<sub>f</sub> values of the yellow and blue dyes and identify which dye is more soluble in water. (1m) (d) Why must the chromatography baseline be drawn with a pencil rather than ink? (1m)',
        stepByStepAnalysis: [
          '(a) Potash alum releases multivalent Al<sup>3+</sup> ions that neutralise negatively charged colloidal clay particles so they clump together and settle down; this process is called Coagulation (or Loading) (1 mark).',
          '(b) Coarse sand forms an unstable suspension (> 1000 nm) that settles naturally under gravity in Tank 1, whereas fine clay forms a stable colloid (1–1000 nm) that stays suspended until alum coagulates it in Tank 2 (1 mark).',
          '(c) R<sub>f</sub>(yellow) = 8.0 / 10.0 = 0.80; R<sub>f</sub>(blue) = 4.0 / 10.0 = 0.40. Since the yellow dye travelled farther with the rising water front, the yellow dye is more soluble in water (1 mark).',
          '(d) Graphite pencil lead is completely insoluble in water, keeping the origin line fixed; pen ink contains soluble dyes that would dissolve and streak upward, ruining the chromatogram (1 mark).',
        ],
        equation:
          'R_f(\\text{yellow}) = \\dfrac{8.0\\text{ cm}}{10.0\\text{ cm}} = 0.80 \\qquad ; \\qquad R_f(\\text{blue}) = \\dfrac{4.0\\text{ cm}}{10.0\\text{ cm}} = 0.40',
        finalAnswer:
          '(a) Coagulation/Loading by Al<sup>3+</sup> charge neutralisation; (b) Sand is a settling suspension (> 1000 nm), fine clay is a stable colloid; (c) R<sub>f</sub>(yellow) = 0.80, R<sub>f</sub>(blue) = 0.40 (yellow is more soluble); (d) Graphite is insoluble in water.',
      },
      {
        id: 'c9-5-cbq6',
        code: 'CONCENTRATION NUMERICAL · PREPARING A TARGET MASS % SOLUTION',
        questionType: 'Concentration Numerical',
        marks: 3,
        scenario:
          'A student prepares Solution X by dissolving 25 g of potassium nitrate (KNO<sub>3</sub>) in 175 g of distilled water at 298 K. Next, the lab teacher asks the student to prepare 250 g of a 16% (mass by mass) aqueous glucose solution.',
        question:
          '(a) Calculate the mass-by-mass percentage concentration of Solution X. (1.5m) (b) Calculate the exact mass of glucose and the exact mass of water needed to prepare 250 g of the 16% glucose solution. (1.5m)',
        stepByStepAnalysis: [
          '(a) For Solution X: Mass of solute (KNO<sub>3</sub>) = 25 g; Mass of solvent (H<sub>2</sub>O) = 175 g. Total Mass of solution = 25 g + 175 g = 200 g (0.5 mark).',
          'Concentration of Solution X = (25 / 200) × 100 = 12.5% (w/w) (1 mark).',
          '(b) For 250 g of 16% glucose solution: Mass of glucose (solute) = (16 / 100) × 250 = 40 g (1 mark).',
          'Mass of water (solvent) = Mass of solution − Mass of solute = 250 g − 40 g = 210 g (0.5 mark).',
        ],
        equation:
          '\\text{Sol. X} = \\dfrac{25}{25 + 175} \\times 100 = 12.5\\% \\qquad ; \\qquad m_{\\text{glucose}} = \\dfrac{16}{100} \\times 250 = 40\\text{ g},\\quad m_{\\text{water}} = 210\\text{ g}',
        finalAnswer:
          '(a) Solution X concentration = 12.5% (w/w); (b) Dissolve 40 g of glucose in 210 g of water.',
      },
    ],
  },
  {
    id: 'c9-ch8',
    classId: '9',
    wingLabel: 'WING I · CLASS IX EXPLORATION',
    chapterNumber: 8,
    title: 'Journey Inside the Atom',
    subtitle:
      'Subatomic particles (e⁻, p⁺, n⁰), Thomson, Rutherford & Bohr models, Bohr–Bury configuration, valency, atomic number Z, mass number A, isotopes, and isobars',
    accessionCode: 'ACC. IX.08 · EXPLORATION UNIT II',
    linkedSpecimenId: 'atom-isotope-builder',
    diagramType: 'bohr-rutherford',
    headerMeta: [
      'NCERT Exploration 2026–27',
      'Unit II: Matter',
      '5 Core Modules',
      '2 Visual Plates',
      'Interactive Bohr Shell Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'For two millennia, the atom was imagined as an indivisible billiard ball. Within four decades, cathode-ray tubes, gold-foil scattering, and quantized shells peeled back its architecture to reveal a femtometre nucleus orbited by discrete electron shells.',
    sections: [
      {
        heading: '01. Subatomic Particles ($e^-, p^+, n^0$)',
        prose: [
          'Static electricity experiments (such as a dry comb attracting paper bits) proved that atoms are not indivisible—they contain electrically charged constituent particles. By 1932, three fundamental subatomic particles had been established: the negatively charged electron ($e^-$), the positively charged proton ($p^+$), and the electrically neutral neutron ($n^0$).',
          'In an electrically neutral atom, the number of protons equals the number of electrons so that their unit charges cancel completely. Because an electron weighs roughly $\\dfrac{1}{2000}$ the mass of a proton, the entire measurable mass of an atom resides inside its central nucleus (protons and neutrons).',
        ],
        tables: [
          {
            title: 'Master Reference · Fundamental Subatomic Particles',
            columns: ['Particle', 'Symbol', 'Discoverer', 'Relative Charge', 'Relative Mass & Key Note'],
            rows: [
              [
                'Electron',
                '$e^-$',
                'J. J. Thomson (1897, Cathode Rays)',
                '$-1$ (unit negative)',
                '$\\approx \\dfrac{1}{2000}\\text{ u}$ (negligible; revolves in extra-nuclear shells)',
              ],
              [
                'Proton',
                '$p^+$',
                'E. Goldstein (1886, Canal Rays)',
                '$+1$ (unit positive)',
                '$1\\text{ u}$ (resides in nucleus; defines atomic number $Z$)',
              ],
              [
                'Neutron',
                '$n^0$',
                'James Chadwick (1932)',
                '$0$ (electrically neutral)',
                '$1\\text{ u}$ (resides in nucleus; absent in ordinary Hydrogen ${}^{1}_{1}\\text{H}$)',
              ],
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'NCERT CORE FACT · CANAL RAYS (1886)',
            title: 'Anode / Canal Rays & Discovery of the Proton',
            body: 'Before the electron was identified, E. Goldstein observed positively charged radiations travelling in the opposite direction to cathode rays inside a gas discharge tube. These canal rays led to the discovery of the proton ($p^+$), carrying a charge equal in magnitude ($+1$) but opposite in sign to the electron, with mass $\\approx 2000$ times greater.',
          },
        ],
        examTraps: [
          {
            title: 'Common Exam Trap · Ordinary Hydrogen Has Zero Neutrons',
            warning:
              'Never assume every atom contains all three subatomic particles. Ordinary Hydrogen—Protium (${}^{1}_{1}\\text{H}$)—consists of exactly $1$ proton, $1$ electron, and $0$ neutrons ($n^0 = A - Z = 1 - 1 = 0$). All other atoms contain neutrons in their nuclei.',
          },
        ],
      },
      {
        heading: '02. Atomic Models (Thomson → Rutherford → Bohr)',
        prose: [
          'Once subatomic particles were discovered, scientists sought to map how positive and negative charges are arranged inside an atom. Each successive model was forced by experimental evidence that broke the previous picture.',
          'J. J. Thomson (1897) compared the atom to a Christmas pudding or a watermelon: a uniformly spread positively charged sphere with negatively charged electrons embedded inside it like seeds. Although Thomson’s two postulates explained electrical neutrality (magnitude of positive charge equals magnitude of negative charge), his model completely failed to explain Rutherford’s $\\alpha$-particle scattering results.',
        ],
        definitionPlacards: [
          {
            label: 'MODEL 1 · J. J. THOMSON (1897)',
            title: 'Thomson’s “Plum Pudding” Model — Two Postulates & Limitation',
            body: '(1) An atom consists of a positively charged sphere and electrons are embedded in it. (2) The negative and positive charges are equal in magnitude, so the atom as a whole is electrically neutral. Limitation: Could not explain why fast-moving $\\alpha$-particles passed straight through gold foil or rebounded at $180^\\circ$.',
          },
          {
            label: 'MODEL 3 · NIELS BOHR (1913) · RESOLUTION OF STABILITY',
            title: 'Bohr’s Postulates of Discrete Stationary Orbits',
            body: '(1) Only certain special orbits known as discrete orbits of electrons are allowed inside the atom. (2) While revolving in these discrete stationary orbits (energy levels), electrons do NOT radiate energy. These concentric shells are labelled $K, L, M, N, \\dots$ corresponding to principal shell numbers $n = 1, 2, 3, 4, \\dots$.',
          },
        ],
        tables: [
          {
            title: 'Rutherford’s $\\alpha$-Particle Gold Foil Experiment (1911) · Observation → Conclusion',
            columns: ['Experimental Observation on ZnS Screen', 'Direct Atomic Conclusion Drawn by Rutherford'],
            rows: [
              [
                'Most fast-moving $\\alpha$-particles ($\\text{He}^{2+}$, mass $4\\text{ u}$) passed straight through the gold foil without any deflection.',
                'Most of the space inside an atom is empty.',
              ],
              [
                'Very few $\\alpha$-particles were deflected from their path by small angles.',
                'The positive charge of the atom occupies very little space inside the atom.',
              ],
              [
                'A very small fraction (about $1$ in $12{,}000$) appeared to rebound backwards by $180^\\circ$.',
                'All the positive charge and almost the entire mass of the gold atom are concentrated in a tiny, dense central core called the nucleus ($r_{\\text{nucleus}} \\approx 10^{-5}\\, r_{\\text{atom}}$).',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why did Rutherford specifically select gold foil for his $\\alpha$-particle scattering experiment?',
            points: [
              'Gold possesses the highest malleability among metals and can be hammered into an ultra-thin sheet roughly $1000$ atoms thick.',
              'An ultra-thin layer ensures $\\alpha$-particles encounter individual gold atoms rather than being absorbed by multiple stacked layers.',
            ],
          },
          {
            marksLabel: 'BOARD GIVE REASON · 2–3 MARKS',
            question: 'State the major drawback of Rutherford’s nuclear model of the atom.',
            points: [
              'In Rutherford’s model, negatively charged electrons revolve around the positive nucleus in circular orbits and therefore undergo continuous acceleration.',
              'According to classical electromagnetic theory, any accelerating charged particle must continuously radiate energy, lose speed, and eventually spiral into the nucleus—making the atom unstable. Yet real atoms are highly stable.',
            ],
          },
        ],
      },
      {
        heading: '03. Bohr–Bury Electronic Configuration & Valency',
        prose: [
          'The systematic distribution of electrons across concentric energy shells ($K, L, M, N$) is governed by three strict Bohr–Bury rules. Mastering these three rules lets you write the electronic configuration and predict the chemical valency of the first $20$ elements effortlessly.',
          'Rule 1: The maximum number of electrons present in a shell is given by $2n^2$, where $n$ is the orbit number ($K = 2$, $L = 8$, $M = 18$, $N = 32$). Rule 2: The maximum number of electrons that can be accommodated in the outermost (valence) shell is $8$ (octet rule). Rule 3: Electrons are not accommodated in a given shell unless the inner shells are filled—that is, shells are filled in a step-wise manner (hence Potassium $Z = 19$ is $2, 8, 8, 1$ and Calcium $Z = 20$ is $2, 8, 8, 2$).',
        ],
        formulaCards: [
          {
            heading: 'Bohr–Bury Shell Capacity & Universal Valency Rule',
            items: [
              {
                label: 'Maximum Electrons in nth Shell',
                latex: 'N_{\\max}(n) = 2n^2 \\quad (K=2,\\; L=8,\\; M=18,\\; N=32)',
                note: 'Outermost valence shell never exceeds 8 electrons',
              },
              {
                label: 'Valency Formula from Valence Electrons (v)',
                latex: '\\text{Valency} = \\begin{cases} v & \\text{if } v \\le 4 \\\\ 8 - v & \\text{if } v > 4 \\end{cases}',
                note: 'Exception: Helium (K = 2, complete duplet) and Neon/Argon (8, complete octet) have Valency = 0',
              },
            ],
            variableLegend: [
              { symbol: 'n', meaning: 'Shell number ($1=K, 2=L, 3=M, 4=N$)' },
              { symbol: 'v', meaning: 'Number of electrons in the outermost occupied shell (valence electrons)' },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'CONCEPT CHECK · 2 MARKS',
            question: 'Why do Helium ($2$), Neon ($2, 8$), and Argon ($2, 8, 8$) exhibit zero valency and chemical inertness?',
            points: [
              'Helium completely fills its $K$-shell ($2n^2 = 2$, a stable duplet), while Neon and Argon possess $8$ electrons in their outermost shells (stable octet).',
              'Because their outermost shells are completely saturated, they have zero tendency to lose, gain, or share electrons, giving them a combining capacity (valency) of $0$.',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Valence Electrons ($v$)',
            definition:
              'Electrons residing in the outermost occupied shell of an atom; they alone participate in chemical bond formation. Scroll down to test all $20$ elements live in the Interactive Bohr Shell Lab and collapsible First $20$ Elements Reference Table.',
          },
          {
            term: 'Valency',
            definition:
              'The combining capacity of an atom—equal to the number of electrons lost, gained, or shared to attain a stable noble-gas duplet ($2$) or octet ($8$).',
          },
        ],
      },
      {
        heading: '04. Atomic Number ($Z$), Mass Number ($A$) & Nuclear Notation (${}^{A}_{Z}\\text{X}$)',
        prose: [
          'Every chemical element is uniquely fingerprinted by the number of protons inside its nucleus. Even when an atom loses or gains electrons to become an ion, its proton count—and therefore its elemental identity—never changes.',
          'In standard IUPAC nuclear notation ${}^{A}_{Z}\\text{X}$, the superscript $A$ at the top-left denotes the mass number (total nucleons = protons + neutrons) and the subscript $Z$ at the bottom-left denotes the atomic number (protons). For example, ${}^{14}_{7}\\text{N}$ represents Nitrogen with $Z = 7$ protons and $A - Z = 14 - 7 = 7$ neutrons.',
        ],
        formulaCards: [
          {
            heading: 'Nuclear Accounting & Standard Symbol ${}^{A}_{Z}\\text{X}$',
            items: [
              {
                label: 'Atomic Number (Unique Element ID)',
                latex: 'Z = \\text{Number of protons } (p^+) = \\text{Number of electrons } (e^-) \\;\\text{(in a neutral atom)}',
              },
              {
                label: 'Mass Number (Total Nucleons)',
                latex: 'A = Z + n^0 = p^+ + n^0 \\implies n^0 = A - Z',
              },
              {
                label: 'Standard Nuclear Representation',
                latex: '{}^{A}_{Z}\\text{X} \\qquad \\text{e.g.,}\\; {}^{12}_{6}\\text{C},\\; {}^{23}_{11}\\text{Na},\\; {}^{35}_{17}\\text{Cl}',
              },
            ],
            variableLegend: [
              { symbol: 'Z', meaning: 'Atomic number (protons in nucleus)' },
              { symbol: 'A', meaning: 'Mass number (sum of protons and neutrons / nucleons)' },
              { symbol: 'n^0', meaning: 'Neutron count ($A - Z$)' },
            ],
          },
        ],
        examTraps: [
          {
            title: 'High-Frequency Exam Trap · Neutral Atom vs. Charged Ions ($\\text{Na}^+$ & $\\text{Cl}^-$)',
            warning:
              'The equality $e^- = Z$ holds ONLY for a neutral atom! When an atom forms a cation ($+$) it LOSES electrons, and when it forms an anion ($-$) it GAINS electrons—while proton count $Z$ stays strictly unchanged.',
            equations: [
              {
                label: 'Sodium Cation (loses 1 electron to reach Neon octet)',
                latex: '\\text{Na } (11p^+,\\; 11e^-:\\; 2,8,1) \\longrightarrow \\text{Na}^+ \\;(11p^+,\\; 10e^-:\\; 2,8) + e^-',
              },
              {
                label: 'Chloride Anion (gains 1 electron to reach Argon octet)',
                latex: '\\text{Cl } (17p^+,\\; 17e^-:\\; 2,8,7) + e^- \\longrightarrow \\text{Cl}^- \\;(17p^+,\\; 18e^-:\\; 2,8,8)',
              },
            ],
          },
        ],
      },
      {
        heading: '05. Isotopes, Fractional Atomic Mass & Isobars',
        prose: [
          'In nature, many elements occur as mixtures of atoms having the exact same atomic number $Z$ but different mass numbers $A$ because their nuclei pack different numbers of neutrons. Such atoms of the same element are called isotopes—for instance, Hydrogen exists as Protium (${}^{1}_{1}\\text{H}$), Deuterium (${}^{2}_{1}\\text{H}$), and Tritium (${}^{3}_{1}\\text{H}$), while Carbon occurs as ${}^{12}_{6}\\text{C}$ and ${}^{14}_{6}\\text{C}$.',
          'Because naturally occurring elements are mixtures of isotopes in fixed percentage abundances, the average atomic mass recorded on the periodic table is often fractional (such as Chlorine at $35.5\\text{ u}$). By contrast, isobars are atoms of DIFFERENT elements with different atomic numbers $Z$ that happen to share the same mass number $A$—such as Argon (${}^{40}_{18}\\text{Ar}$) and Calcium (${}^{40}_{20}\\text{Ca}$).',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITIONS · NUCLEAR VARIANTS',
            title: 'Isotopes vs. Isobars',
            body: 'Isotopes are atoms of the SAME element having the same atomic number ($Z$) but different mass numbers ($A$), e.g., ${}^{35}_{17}\\text{Cl}$ and ${}^{37}_{17}\\text{Cl}$. Isobars are atoms of DIFFERENT elements with different atomic numbers ($Z$) that possess the same mass number ($A$), e.g., ${}^{40}_{18}\\text{Ar}$ ($18p^+, 22n^0$) and ${}^{40}_{20}\\text{Ca}$ ($20p^+, 20n^0$).',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD GIVE REASON · 2 MARKS',
            question: 'Why do isotopes of an element have identical chemical properties but different physical properties?',
            points: [
              'Chemical properties depend solely on atomic number ($Z$) and the resulting valence electronic configuration, which are identical across all isotopes of an element (e.g., both ${}^{35}_{17}\\text{Cl}$ and ${}^{37}_{17}\\text{Cl}$ have configuration $2, 8, 7$).',
              'Physical properties such as atomic mass, density, and boiling point depend on nuclear mass ($A$), which differs due to the unequal number of neutrons.',
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'Worked NCERT Example · Fractional Atomic Mass of Chlorine ($35.5\\text{ u}$)',
            items: [
              {
                label: 'Natural Abundance of Chlorine Isotopes',
                latex: '{}^{35}_{17}\\text{Cl} = 75\\% \\;\\left(\\dfrac{3}{4}\\right), \\qquad {}^{37}_{17}\\text{Cl} = 25\\% \\;\\left(\\dfrac{1}{4}\\right)',
              },
              {
                label: 'Weighted Average Atomic Mass Calculation',
                latex: '\\bar{A}(\\text{Cl}) = \\left(35 \\times \\dfrac{75}{100}\\right) + \\left(37 \\times \\dfrac{25}{100}\\right) = \\dfrac{105}{4} + \\dfrac{37}{4} = 26.25 + 9.25 = 35.5\\;\\text{u}',
                note: 'No single chlorine atom weighs 35.5 u; it is the statistical weighted average of naturally occurring Cl-35 and Cl-37.',
              },
            ],
          },
        ],
        miniCards: {
          heading: 'Three High-Yield NCERT Applications of Isotopes (1-Mark Exam Favourites)',
          columns: 3,
          items: [
            {
              badge: 'NUCLEAR ENERGY',
              title: 'Uranium-235 (${}^{235}_{92}\\text{U}$)',
              body: 'An isotope of Uranium is used as fissile fuel inside nuclear power reactors to generate electricity.',
              highlight: 'Fuel in nuclear reactors',
            },
            {
              badge: 'ONCOLOGY',
              title: 'Cobalt-60 (${}^{60}_{27}\\text{Co}$)',
              body: 'A radioactive isotope of Cobalt emits controlled gamma radiation used in the treatment of cancer.',
              highlight: 'Treatment of cancer',
            },
            {
              badge: 'ENDOCRINOLOGY',
              title: 'Iodine-131 (${}^{131}_{53}\\text{I}$)',
              body: 'An isotope of Iodine is selectively absorbed by the thyroid gland and used in the treatment of goitre.',
              highlight: 'Treatment of goitre',
            },
          ],
        },
      },
    ],
    confusedTermPairs: [
      {
        termA: 'Isotopes',
        termB: 'Isobars',
        distinction:
          'Isotopes belong to the SAME element with identical atomic number $Z$ and identical chemical properties (${}^{35}_{17}\\text{Cl}$ & ${}^{37}_{17}\\text{Cl}$; ${}^{1}_{1}\\text{H}, {}^{2}_{1}\\text{H}, {}^{3}_{1}\\text{H}$). Isobars belong to DIFFERENT elements with different $Z$ but identical mass number $A$ (${}^{40}_{18}\\text{Ar}$ & ${}^{40}_{20}\\text{Ca}$).',
      },
      {
        termA: 'Valence Electrons ($v$)',
        termB: 'Valency',
        distinction:
          'Valence electrons simply count electrons in the outermost shell ($1\\text{–}8$). Valency is the combining capacity ($0\\text{–}4$): equal to $v$ for $v \\le 4$, and $(8 - v)$ for $v > 4$. Example: Chlorine ($2, 8, 7$) has $7$ valence electrons but valency $8 - 7 = 1$.',
      },
      {
        termA: 'Atomic Number ($Z$)',
        termB: 'Mass Number ($A$)',
        distinction:
          '$Z$ counts ONLY protons ($p^+$) in the nucleus and defines the element’s position and identity. $A$ counts total nucleons ($p^+ + n^0$) and varies among isotopes of the same element.',
      },
      {
        termA: '$\\text{Na}$ Atom (Neutral)',
        termB: '$\\text{Na}^+$ Ion (Cation)',
        distinction:
          'Both contain $11$ protons ($Z = 11$) and $12$ neutrons ($A = 23$). Neutral $\\text{Na}$ has $11e^-$ ($2, 8, 1$; reactive metal), whereas $\\text{Na}^+$ loses $1e^-$ to hold $10e^-$ ($2, 8$; completely filled $K$ and $L$ shells, stable octet).',
      },
    ],
    examinerChecklist: [
      'Always write the exact Rutherford gold-foil fraction ($1$ in $12{,}000$ rebounded by $180^\\circ$) and link each observation directly to its conclusion.',
      'In “drawback of Rutherford’s model”, include the exact keywords: accelerating revolving electron → radiates energy → spirals into nucleus → atom would be unstable.',
      'For Bohr–Bury configurations of $Z = 19$ ($\\text{K}: 2, 8, 8, 1$) and $Z = 20$ ($\\text{Ca}: 2, 8, 8, 2$), never put $9$ or $10$ electrons into the outermost $M$-shell.',
      'Never confuse valence electrons with valency: Oxygen ($2, 6$) has $6$ valence electrons and valency $2$; Chlorine ($2, 8, 7$) has $7$ valence electrons and valency $1$.',
      'For charged ions ($\\text{Na}^+, \\text{Al}^{3+}, \\text{Cl}^-, \\text{S}^{2-}$), adjust ONLY the electron count—never alter the proton count $Z$ or neutron count $A - Z$.',
      'Show full step-wise substitution with units ($\\text{u}$) when calculating average atomic mass or fractional percentage abundance of isotopes.',
    ],
    examKeywords: [
      'electron',
      'proton',
      'neutron',
      'canal rays',
      'Plum Pudding',
      'electrically neutral',
      'malleability',
      'empty space',
      'nucleus',
      'rebound',
      'accelerating',
      'radiate energy',
      'spiral into the nucleus',
      'discrete orbits',
      'stationary orbits',
      'Bohr–Bury',
      'valence electrons',
      'Valency',
      'valency',
      'duplet',
      'octet',
      'atomic number',
      'mass number',
      'nucleons',
      'Isotopes',
      'isotopes',
      'Isobars',
      'isobars',
      'Uranium-235',
      'Cobalt-60',
      'Iodine-131',
      'fractional atomic mass',
    ],
    macroMicroFigures: [
      {
        id: 'c9-8-mm1',
        figureNumber: 'FIG. 8.1',
        macroTitle: 'Rutherford’s Gold Foil Scintillation Screen',
        macroContext: '1000-atom-thick gold sheet struck by α-particles (1911)',
        macroObservation:
          'Over 99.9% of flashes land directly behind the foil, a handful deflect sideways, and roughly 1 in 12,000 rebounds straight back toward the source.',
        microTitle: 'Femtometre Nucleus & Vast Atomic Void',
        microCaption:
          'Positively charged $\\alpha$-particles fly unobstructed through the sparse Cobalt electron volume; only a direct head-on approach to the tiny Terracotta/Slate nucleus causes $180^\\circ$ electrostatic rebound.',
        diagramKey: 'gold-foil-micro',
        legendItems: [
          { color: '#C2410C', label: 'Protons & α-Particles (+)' },
          { color: '#1D4ED8', label: 'Orbital Electron Cloud (−)' },
          { color: '#64748B', label: 'Nuclear Neutrons (0)' },
        ],
      },
      {
        id: 'c9-8-mm2',
        figureNumber: 'FIG. 8.2',
        macroTitle: 'Why Chlorine’s Atomic Mass Is 35.5 u',
        macroContext: 'Naturally occurring chlorine gas sample (75% Cl-35, 25% Cl-37)',
        macroObservation:
          'Every chlorine atom behaves identically in chemical reactions (forming NaCl and HCl), yet mass spectrometry reveals two distinct nuclear weights in a 3 : 1 ratio.',
        microTitle: 'Identical Proton Count, Differing Neutrons',
        microCaption:
          'Both isotopes hold $17$ Terracotta protons and an identical Cobalt $(2, 8, 7)$ electron shell arrangement, but ${}^{37}_{17}\\text{Cl}$ packs $20$ Slate neutrons compared to $18$ in ${}^{35}_{17}\\text{Cl}$.',
        diagramKey: 'chlorine-isotopes-micro',
        legendItems: [
          { color: '#C2410C', label: '17 Protons (Z = 17)' },
          { color: '#64748B', label: '18 vs 20 Neutrons' },
          { color: '#1D4ED8', label: 'Identical 2, 8, 7 Electrons' },
        ],
      },
    ],
    inquiryFlipCards: [
      {
        id: 'c9-8-why1',
        promptNumber: 'INQUIRY 01',
        contextTag: 'Atomic Stability',
        question: 'Why did classical physics predict that Rutherford’s planetary atom should collapse in a fraction of a second?',
        answer:
          'A revolving electron undergoes continuous acceleration and, by classical electrodynamics, must radiate energy, lose speed, and spiral into the nucleus. Bohr solved this by proposing non-radiating discrete stationary shells ($K, L, M, N$).',
        cbseKeywords: 'Accelerating charge radiates energy · Spiral into nucleus · Bohr stationary orbits',
      },
      {
        id: 'c9-8-why2',
        promptNumber: 'INQUIRY 02',
        contextTag: 'Valency & Reactivity',
        question: 'Why do Helium ($2$ electrons) and Neon ($2, 8$ electrons) both have zero valency even though Helium has only $2$ outermost electrons?',
        answer:
          'Helium’s $K$-shell ($n = 1$) reaches its maximum $2n^2 = 2$ capacity (complete duplet), while Neon fills its $L$-shell with $8$ electrons (complete octet). Neither tends to lose, gain, or share electrons.',
        cbseKeywords: 'Complete K-shell duplet (2) · Complete L-shell octet (8) · Combining capacity = 0',
      },
      {
        id: 'c9-8-why3',
        promptNumber: 'INQUIRY 03',
        contextTag: 'Isotopic Chemistry',
        question: 'Why do Protium (${}^{1}_{1}\\text{H}$), Deuterium (${}^{2}_{1}\\text{H}$), and Tritium (${}^{3}_{1}\\text{H}$) exhibit identical chemical properties despite having different atomic masses?',
        answer:
          'Chemical behaviour is governed strictly by atomic number $Z$ (proton count and valence electronic configuration), which is $1$ for all three. Extra neutrons change only physical properties like density and boiling point.',
        cbseKeywords: 'Same atomic number Z · Same valence configuration · Different neutron count',
      },
    ],
    masteryCheck: [
      {
        id: 'c9-8-mc1',
        category: 'Assertion–Reason',
        prompt: 'Evaluate the Assertion (A) and Reason (R) below and select the correct option.',
        assertion: 'Argon ($Z = 18, A = 40$) and Calcium ($Z = 20, A = 40$) are classified as isobars.',
        reason: 'Both atoms possess the same total number of nucleons ($p^+ + n^0 = 40$) while having different atomic numbers.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: [
          'Isobars are atoms of different elements (different $Z$) with the exact same mass number $A$ (sum of protons and neutrons).',
          '${}^{40}_{18}\\text{Ar}$ ($18p^+, 22n^0$) and ${}^{40}_{20}\\text{Ca}$ ($20p^+, 20n^0$) both sum to $A = 40$, confirming A and R are true and R explains A.',
        ],
      },
      {
        id: 'c9-8-mc2',
        category: 'Case-Based',
        caseContext:
          'During an atomic structure lab, a student records an unknown neutral element $X$ with shell distribution $K = 2, L = 8, M = 6$ and mass number $A = 32$.',
        prompt: 'Identify the number of neutrons and the valency of element $X$.',
        options: [
          '16 neutrons, valency 6',
          '16 neutrons, valency 2',
          '18 neutrons, valency 2',
          '32 neutrons, valency 6',
        ],
        correctIndex: 1,
        explanation: [
          'Total electrons $= 2 + 8 + 6 = 16$, so $Z = 16$ (Sulphur).',
          'Neutrons $n^0 = A - Z = 32 - 16 = 16$.',
          'Since valence electrons $v = 6$ ($> 4$), $\\text{Valency} = 8 - 6 = 2$.',
        ],
        equationLatex: 'n^0 = 32 - 16 = 16, \\qquad \\text{Valency} = 8 - 6 = 2',
      },
      {
        id: 'c9-8-mc3',
        category: 'Formula / Numerical',
        prompt: 'An element occurs naturally as two isotopes: $90\\%$ with mass $20\\text{ u}$ and $10\\%$ with mass $22\\text{ u}$. Calculate its average atomic mass.',
        options: ['21.0 u', '20.2 u', '20.5 u', '21.8 u'],
        correctIndex: 1,
        explanation: [
          'Multiply each isotopic mass by its fractional natural abundance and sum.',
          'Average mass $= 20 \\times \\dfrac{90}{100} + 22 \\times \\dfrac{10}{100} = 18.0 + 2.2 = 20.2\\text{ u}$.',
        ],
        equationLatex: '\\bar{A} = \\left(20 \\times \\dfrac{90}{100}\\right) + \\left(22 \\times \\dfrac{10}{100}\\right) = 18.0 + 2.2 = 20.2\\;\\text{u}',
      },
      {
        id: 'c9-8-mc4',
        category: 'Conceptual',
        prompt: 'In Rutherford’s gold-foil experiment, what did the observation that nearly all $\\alpha$-particles passed straight through without deflection prove?',
        options: [
          'Electrons are heavier than α-particles',
          'Most of the space inside an atom is empty',
          'Protons are evenly spread across the whole atom',
          'Gold atoms contain no neutrons',
        ],
        correctIndex: 1,
        explanation: [
          'Because almost all $\\alpha$-particles travelled straight through the gold foil undeflected, Rutherford concluded that most of an atom’s volume is empty space.',
        ],
      },
      {
        id: 'c9-8-mc5',
        category: 'Conceptual',
        prompt: 'Which medical/industrial isotope pairing is correctly matched according to NCERT Class IX?',
        options: [
          'Cobalt-60 — Nuclear reactor fuel',
          'Iodine-131 — Treatment of goitre (thyroid)',
          'Uranium-235 — Cancer radiotherapy',
          'Carbon-14 — Treatment of goitre',
        ],
        correctIndex: 1,
        explanation: [
          'NCERT canonical applications: Uranium-235 (nuclear reactor fuel), Cobalt-60 (cancer radiotherapy), and Iodine-131 (treatment of goitre).',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · EXPLORATION CH. 8',
      tabLabel: 'Exam Revision Sheet',
      boardStyle: true,
      snapshot: [
        'Atoms consist of three subatomic particles: electrons ($e^-$, Thomson), protons ($p^+$, Goldstein canal rays), and neutrons ($n^0$, Chadwick; absent in ${}^{1}_{1}\\text{H}$).',
        'Atomic theory advanced from Thomson’s positive sphere → Rutherford’s gold-foil nuclear model → Bohr’s discrete non-radiating stationary orbits ($K, L, M, N$).',
        'Bohr–Bury rules: max $2n^2$ electrons per shell, max $8$ in outermost shell, step-wise filling; Valency $= v$ (for $v \\le 4$) or $8 - v$ (for $v > 4$).',
        'Atomic number ($Z = p^+$) defines the element; Mass number ($A = p^+ + n^0$) gives total nucleons; Isotopes share $Z$ (same chemistry) whereas Isobars share $A$ (different elements).',
      ],
      definitions: [
        {
          term: 'Thomson’s Atomic Model (1897)',
          text: 'Atom is a positively charged sphere with electrons embedded inside; magnitudes of positive and negative charges are equal, explaining electrical neutrality, but it failed to explain Rutherford’s $\\alpha$-scattering.',
        },
        {
          term: 'Rutherford’s Nuclear Model & Drawback (1911)',
          text: 'Most $\\alpha$-particles passed straight through gold foil (empty space), a few deflected by small angles, and $1$ in $12{,}000$ rebounded $180^\\circ$ (dense tiny positive nucleus). Drawback: accelerating revolving electrons should radiate energy and spiral into the nucleus.',
        },
        {
          term: 'Bohr’s Discrete Shell Model (1913)',
          text: 'Electrons revolve only in special allowed discrete orbits ($K, L, M, N$ for $n = 1, 2, 3, 4$) without radiating energy, resolving atomic stability.',
        },
      ],
      formulas: [
        {
          label: 'Atomic Number, Mass Number & Neutron Count',
          latex: 'Z = p^+, \\qquad A = Z + n^0, \\qquad n^0 = A - Z',
          note: 'Neutral atom: e⁻ = Z; Cation loses e⁻; Anion gains e⁻',
        },
        {
          label: 'Bohr–Bury Shell Capacity & Valency Rule',
          latex: 'N_{\\max}(n) = 2n^2, \\qquad \\text{Valency} = \\begin{cases} v & (v \\le 4) \\\\ 8 - v & (v > 4) \\end{cases}',
          note: 'He (2) and Ne/Ar (8) have Valency = 0',
        },
        {
          label: 'Average Atomic Mass of Chlorine ($75\\%$ Cl-35, $25\\%$ Cl-37)',
          latex: '\\bar{A}(\\text{Cl}) = \\left(35 \\times \\dfrac{75}{100}\\right) + \\left(37 \\times \\dfrac{25}{100}\\right) = 26.25 + 9.25 = 35.5\\;\\text{u}',
        },
      ],
      ncertActivities: [
        {
          activityNumber: 'DISCOVERY · 1911',
          title: 'Rutherford’s Gold-Foil α-Scattering Experiment',
          observation:
            'Fast-moving $\\text{He}^{2+}$ particles fired at $1000$-atom-thick gold foil: $>99.9\\%$ straight through (empty space), few small-angle deflections, and $1$ in $12{,}000$ rebounded $180^\\circ$ off the dense nucleus.',
          latex: 'r_{\\text{nucleus}} \\approx 10^{-5}\\, r_{\\text{atom}}',
        },
        {
          activityNumber: 'MODEL · 1913',
          title: 'Bohr–Bury Shell Distribution ($Z = 1\\text{–}20$)',
          observation:
            'Inner shells fill step-wise ($K=2, L=8$); once $M$ reaches $8$ electrons (Argon $2,8,8$), the $19^{\\text{th}}$ and $20^{\\text{th}}$ electrons enter the $N$-shell ($\\text{K}: 2,8,8,1$; $\\text{Ca}: 2,8,8,2$).',
          latex: '\\text{Ar: } 2,8,8 \\;\\longrightarrow\\; \\text{K: } 2,8,8,1 \\;\\longrightarrow\\; \\text{Ca: } 2,8,8,2',
        },
      ],
      comparisonTable: {
        title: 'Isotopes vs. Isobars (High-Frequency 3-Mark Comparison)',
        columns: ['Feature', 'Isotopes', 'Isobars'],
        rows: [
          ['Definition', 'Atoms of the SAME element with same $Z$ but different $A$', 'Atoms of DIFFERENT elements with different $Z$ but same $A$'],
          ['Protons ($Z$)', 'Identical number of protons', 'Different number of protons'],
          ['Neutrons ($A - Z$)', 'Different number of neutrons', 'Different number of neutrons'],
          ['Chemical Properties', 'Identical (same valence configuration)', 'Different (different electronic configurations)'],
          ['Canonical Examples', '${}^{1}_{1}\\text{H}, {}^{2}_{1}\\text{H}, {}^{3}_{1}\\text{H}$; ${}^{35}_{17}\\text{Cl}$ & ${}^{37}_{17}\\text{Cl}$', '${}^{40}_{18}\\text{Ar}$ (Argon) and ${}^{40}_{20}\\text{Ca}$ (Calcium)'],
        ],
      },
      extraTables: [
        {
          title: 'Fundamental Subatomic Particles Reference Table',
          columns: ['Particle', 'Symbol', 'Discoverer', 'Relative Charge', 'Relative Mass'],
          rows: [
            ['Electron', '$e^-$', 'J. J. Thomson (1897)', '$-1$', '$\\approx \\dfrac{1}{2000}\\text{ u}$ (negligible)'],
            ['Proton', '$p^+$', 'E. Goldstein (Canal Rays, 1886)', '$+1$', '$1\\text{ u}$'],
            ['Neutron', '$n^0$', 'James Chadwick (1932)', '$0$ (Neutral)', '$1\\text{ u}$'],
          ],
        },
      ],
      examPointers: [
        {
          title: 'Three NCERT Isotope Applications (Must-Memorise)',
          detail:
            'Uranium-235 (${}^{235}_{92}\\text{U}$) — nuclear reactor fuel; Cobalt-60 (${}^{60}_{27}\\text{Co}$) — cancer treatment; Iodine-131 (${}^{131}_{53}\\text{I}$) — treatment of goitre.',
        },
        {
          title: 'Ion Electron-Count Shortcut',
          detail:
            'For cation $X^{q+}$, electrons $= Z - q$ (e.g., $\\text{Na}^+ = 11 - 1 = 10e^-$). For anion $Y^{q-}$, electrons $= Z + q$ (e.g., $\\text{Cl}^- = 17 + 1 = 18e^-$). Protons never change.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c9-8-q1',
        questionNumber: 'EXPLORATION CH 8 · EX. Q1',
        badgeTag: '★ High-Yield Exam',
        question: 'Compare all the proposed models of an atom given in this chapter (Thomson, Rutherford, and Bohr).',
        solutionSteps: [
          'Thomson’s Model (1897): Visualised the atom as a uniform positively charged sphere with negatively charged electrons embedded inside it (like seeds in a watermelon). Positive and negative charges are equal in magnitude, making the atom electrically neutral, but it failed to explain $\\alpha$-particle scattering.',
          'Rutherford’s Nuclear Model (1911): Proposed that almost all mass and positive charge sit in a tiny central nucleus ($r_{\\text{nucleus}} \\approx 10^{-5}\\, r_{\\text{atom}}$), while electrons revolve around it in circular paths across vast empty space. Drawback: Could not explain atomic stability because accelerating electrons should radiate energy and spiral into the nucleus.',
          'Bohr’s Model (1913): Retained Rutherford’s positive nucleus but restricted electrons to specific discrete stationary orbits (shells $K, L, M, N$ for $n = 1, 2, 3, 4$) of fixed energy. While revolving in these discrete orbits, electrons do NOT radiate energy—successfully explaining the stability of the atom.',
        ],
      },
      {
        id: 'c9-8-q2',
        questionNumber: 'EXPLORATION CH 8 · INTEXT / EX. Q7',
        badgeTag: '★ High-Yield Exam',
        question:
          'Write the distribution of electrons in Carbon ($Z = 6$), Sodium ($Z = 11$), Silicon ($Z = 14$), and Chlorine ($Z = 17$) atoms, and determine the valency of each.',
        solutionSteps: [
          'Carbon ($Z = 6$, $6e^-$): Shell distribution $K = 2,\\; L = 4$. Since valence electrons $v = 4$ ($\\le 4$), $\\text{Valency} = 4$ (shares $4$ electrons).',
          'Sodium ($Z = 11$, $11e^-$): Shell distribution $K = 2,\\; L = 8,\\; M = 1$. Since valence electrons $v = 1$ ($\\le 4$), $\\text{Valency} = 1$ (loses $1$ electron to attain Neon octet).',
          'Silicon ($Z = 14$, $14e^-$): Shell distribution $K = 2,\\; L = 8,\\; M = 4$. Since valence electrons $v = 4$ ($\\le 4$), $\\text{Valency} = 4$.',
          'Chlorine ($Z = 17$, $17e^-$): Shell distribution $K = 2,\\; L = 8,\\; M = 7$. Since valence electrons $v = 7$ ($> 4$), $\\text{Valency} = 8 - 7 = 1$ (gains $1$ electron to complete its octet).',
        ],
        equation: '\\text{C: } (2,4)\\,[v=4] \\quad|\\quad \\text{Na: } (2,8,1)\\,[v=1] \\quad|\\quad \\text{Si: } (2,8,4)\\,[v=4] \\quad|\\quad \\text{Cl: } (2,8,7)\\,[v=1]',
      },
      {
        id: 'c9-8-q3',
        questionNumber: 'EXPLORATION CH 8 · INTEXT Q2',
        badgeTag: '★ High-Yield Exam',
        question: 'If $K$ and $L$ shells of an atom are full, then what would be the total number of electrons in the atom? Identify the element.',
        solutionSteps: [
          'By the Bohr–Bury $2n^2$ rule, the maximum capacity of the $K$-shell ($n = 1$) is $2(1)^2 = 2$ electrons.',
          'The maximum capacity of the $L$-shell ($n = 2$) is $2(2)^2 = 8$ electrons.',
          'Total number of electrons $= 2 + 8 = 10$ electrons. The element with atomic number $Z = 10$ is Neon ($\\text{Ne}$), an inert noble gas with valency $0$.',
        ],
        equation: '\\text{Total } e^- = K_{\\max} + L_{\\max} = 2 + 8 = 10 \\;\\implies\\; \\text{Neon } (\\text{Ne})',
      },
      {
        id: 'c9-8-q4',
        questionNumber: 'EXPLORATION CH 8 · INTEXT Q1',
        badgeTag: '★ High-Yield Exam',
        question: 'Helium atom has an atomic mass of $4\\text{ u}$ and two protons in its nucleus. How many neutrons does it have?',
        solutionSteps: [
          'Given: Mass number (atomic mass) of Helium $A = 4$ and number of protons (atomic number) $Z = 2$.',
          'Since Mass Number $A = \\text{Number of protons } (p^+) + \\text{Number of neutrons } (n^0)$, we solve for $n^0 = A - Z$.',
          'Substituting the values: $n^0 = 4 - 2 = 2$. Therefore, a Helium (${}^{4}_{2}\\text{He}$) nucleus contains exactly $2$ neutrons.',
        ],
        equation: 'n^0 = A - Z = 4 - 2 = 2\\text{ neutrons}',
      },
      {
        id: 'c9-8-q5',
        questionNumber: 'EXPLORATION CH 8 · EX. Q8',
        badgeTag: '★ High-Yield Exam',
        question:
          'Explain with examples: (i) Atomic number, (ii) Mass number, (iii) Isotopes, and (iv) Isobars. Give any two uses of isotopes.',
        solutionSteps: [
          '(i) Atomic Number ($Z$): Total number of protons present in the nucleus of an atom. Example: Carbon has $6$ protons, so $Z = 6$; Oxygen has $8$ protons, so $Z = 8$.',
          '(ii) Mass Number ($A$): Sum of total protons and neutrons (nucleons) in the nucleus ($A = p^+ + n^0$). Example: Carbon-12 has $6p^+ + 6n^0 \\implies A = 12$; Sodium has $11p^+ + 12n^0 \\implies A = 23$.',
          '(iii) Isotopes: Atoms of the same element having the same atomic number $Z$ but different mass numbers $A$. Example: Protium (${}^{1}_{1}\\text{H}$), Deuterium (${}^{2}_{1}\\text{H}$), and Tritium (${}^{3}_{1}\\text{H}$); or ${}^{35}_{17}\\text{Cl}$ and ${}^{37}_{17}\\text{Cl}$.',
          '(iv) Isobars: Atoms of different elements with different atomic numbers $Z$ but the same mass number $A$. Example: Argon (${}^{40}_{18}\\text{Ar}$) and Calcium (${}^{40}_{20}\\text{Ca}$).',
          'Two Uses of Isotopes: (1) An isotope of Uranium (${}^{235}_{92}\\text{U}$) is used as fuel in nuclear reactors; (2) An isotope of Cobalt (${}^{60}_{27}\\text{Co}$) is used in the treatment of cancer (and Iodine-131 in treating goitre).',
        ],
      },
      {
        id: 'c9-8-q6',
        questionNumber: 'EXPLORATION CH 8 · EX. Q9',
        badgeTag: '★ High-Yield Exam',
        question: '$\\text{Na}^+$ has completely filled $K$ and $L$ shells. Explain.',
        solutionSteps: [
          'A neutral Sodium atom ($\\text{Na}$) has atomic number $Z = 11$, so it contains $11$ protons and $11$ electrons distributed as $K = 2,\\; L = 8,\\; M = 1$.',
          'To form the positively charged Sodium ion ($\\text{Na}^+$), a Sodium atom loses its single outermost $M$-shell electron, leaving $11 - 1 = 10$ electrons.',
          'These $10$ electrons occupy the $K$-shell ($2$ electrons, max capacity $2$) and the $L$-shell ($8$ electrons, max capacity $8$). Hence, $\\text{Na}^+$ has completely filled $K$ and $L$ shells.',
        ],
        equation: '\\text{Na } (2,8,1) \\xrightarrow{-1e^-} \\text{Na}^+ \\;(K=2,\\; L=8)',
      },
      {
        id: 'c9-8-q7',
        questionNumber: 'EXPLORATION CH 8 · EX. Q10',
        badgeTag: '★ High-Yield Exam',
        question:
          'If Bromine atom is available in the form of, say, two isotopes ${}^{79}_{35}\\text{Br}$ ($49.7\\%$) and ${}^{81}_{35}\\text{Br}$ ($50.3\\%$), calculate the average atomic mass of Bromine atom.',
        solutionSteps: [
          'Given: Mass of Isotope 1 $= 79\\text{ u}$ (abundance $= 49.7\\%$); Mass of Isotope 2 $= 81\\text{ u}$ (abundance $= 50.3\\%$).',
          'Apply the weighted average formula: $\\bar{A}(\\text{Br}) = \\left(79 \\times \\dfrac{49.7}{100}\\right) + \\left(81 \\times \\dfrac{50.3}{100}\\right)$.',
          'Compute each contribution: $79 \\times 0.497 = 39.263\\text{ u}$ and $81 \\times 0.503 = 40.743\\text{ u}$.',
          'Sum the two terms: $\\bar{A}(\\text{Br}) = 39.263 + 40.743 = 80.006\\text{ u}$.',
        ],
        equation: '\\bar{A}(\\text{Br}) = \\left(79 \\times \\dfrac{49.7}{100}\\right) + \\left(81 \\times \\dfrac{50.3}{100}\\right) = 39.263 + 40.743 = 80.006\\;\\text{u}',
      },
      {
        id: 'c9-8-q8',
        questionNumber: 'EXPLORATION CH 8 · EX. Q11',
        badgeTag: '★ High-Yield Exam',
        question:
          'The average atomic mass of a sample of an element $X$ is $16.2\\text{ u}$. What are the percentages of isotopes ${}^{16}_{8}X$ and ${}^{18}_{8}X$ in the sample?',
        solutionSteps: [
          'Let the percentage abundance of ${}^{16}_{8}X$ be $x\\%$. Then the percentage abundance of ${}^{18}_{8}X$ is $(100 - x)\\%$.',
          'Set up the weighted average equation: $16 \\times \\dfrac{x}{100} + 18 \\times \\dfrac{100 - x}{100} = 16.2$.',
          'Multiply both sides by $100$: $16x + 1800 - 18x = 1620 \\implies -2x = -180 \\implies x = 90\\%$.',
          'Therefore, the sample contains $90\\%$ of ${}^{16}_{8}X$ and $(100 - 90) = 10\\%$ of ${}^{18}_{8}X$.',
        ],
        equation: '\\dfrac{16x + 18(100 - x)}{100} = 16.2 \\implies 2x = 180 \\implies {}^{16}_{8}X = 90\\%,\\; {}^{18}_{8}X = 10\\%',
      },
    ],
    competencyQuestions: [
      {
        id: 'c9-8-cbq1',
        code: 'CBQ · IX-08 · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): In Rutherford’s gold-foil experiment, most of the fast-moving $\\alpha$-particles passed straight through the foil without any deflection.\nReason (R): Most of the space inside an atom is empty, and the positively charged nucleus occupies a very tiny volume at the centre.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is true: over $99.9\\%$ of $\\alpha$-particles passed straight through the $1000$-atom-thick gold foil.',
          'Reason (R) is true and directly explains A: because the positive nucleus occupies roughly $10^{-5}$ of the atomic radius, almost all of the atom’s volume is empty space offering no obstacle to $\\alpha$-particles.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c9-8-cbq2',
        code: 'CBQ · IX-08 · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): ${}^{40}_{18}\\text{Ar}$ and ${}^{40}_{20}\\text{Ca}$ have identical chemical properties because they have the same mass number $A = 40$.\nReason (R): Chemical properties of an atom depend on its atomic number ($Z$) and valence electronic configuration.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is FALSE: ${}^{40}_{18}\\text{Ar}$ (noble gas, $2, 8, 8$, valency $0$) and ${}^{40}_{20}\\text{Ca}$ (reactive metal, $2, 8, 8, 2$, valency $2$) are isobars with completely different chemical properties.',
          'Reason (R) is TRUE: chemical reactivity is determined strictly by atomic number $Z$ and valence shell electrons—not mass number $A$.',
        ],
        finalAnswer: '(d) A is false, but R is true.',
      },
      {
        id: 'c9-8-cbq3',
        code: 'CBQ · IX-08 · Q3 · ION ELECTRON-COUNT & VALENCY',
        questionType: 'Ion Configuration',
        marks: 2,
        scenario:
          'Aluminium has atomic number $Z = 13$ ($A = 27$) and Sulphur has atomic number $Z = 16$ ($A = 32$). During ionic compound formation, they form $\\text{Al}^{3+}$ and $\\text{S}^{2-}$ ions respectively.',
        question:
          'Determine the number of protons, neutrons, and electrons, the Bohr–Bury shell distribution, and the valency of the parent atoms for both $\\text{Al}^{3+}$ and $\\text{S}^{2-}$.',
        stepByStepAnalysis: [
          'Aluminium ion ($\\text{Al}^{3+}$): Protons $p^+ = 13$, Neutrons $n^0 = 27 - 13 = 14$. Neutral $\\text{Al}$ ($2, 8, 3$; valency $3$) loses $3e^-$, leaving $13 - 3 = 10$ electrons with stable Neon configuration $K = 2,\\; L = 8$.',
          'Sulphide ion ($\\text{S}^{2-}$): Protons $p^+ = 16$, Neutrons $n^0 = 32 - 16 = 16$. Neutral $\\text{S}$ ($2, 8, 6$; valency $8 - 6 = 2$) gains $2e^-$, giving $16 + 2 = 18$ electrons with stable Argon configuration $K = 2,\\; L = 8,\\; M = 8$.',
        ],
        finalAnswer:
          'Al³⁺: 13p⁺, 14n⁰, 10e⁻ (2, 8; parent valency = 3). S²⁻: 16p⁺, 16n⁰, 18e⁻ (2, 8, 8; parent valency = 2).',
        equation: '\\text{Al}^{3+}: 10e^-\\;(2,8), \\qquad \\text{S}^{2-}: 18e^-\\;(2,8,8)',
      },
      {
        id: 'c9-8-cbq4',
        code: 'CBQ · IX-08 · Q4 · OBSERVATION MATCHING',
        questionType: 'Observation Matching',
        marks: 3,
        scenario:
          'A student tabulates three key observations from Rutherford’s 1911 gold-foil scattering experiment:\n(I) Nearly $99.9\\%$ of $\\alpha$-particles passed straight through.\n(II) A tiny fraction deflected by small angles.\n(III) About $1$ in $12{,}000$ particles rebounded at $180^\\circ$.',
        question:
          'Match each observation (I, II, III) to its exact nuclear conclusion, and explain what would have been observed if Thomson’s Plum Pudding model had been correct.',
        stepByStepAnalysis: [
          '(I) → Most of the space inside an atom is empty.',
          '(II) → Positive charge occupies a very small volume inside the atom, repelling passing positive $\\alpha$-particles only when they graze near it.',
          '(III) → Entire positive charge and practically all mass of the atom are concentrated in a dense, tiny central nucleus.',
          'Under Thomson’s model, positive charge would be spread thinly over the whole sphere, so heavy fast-moving $\\alpha$-particles would never experience a strong enough repulsion to rebound by $180^\\circ$.',
        ],
        finalAnswer:
          '(I) Empty space; (II) Positive charge occupies tiny space; (III) Mass & positive charge concentrated in dense central nucleus. Thomson’s uniform sphere could never cause 180° rebounds.',
      },
      {
        id: 'c9-8-cbq5',
        code: 'CBQ · IX-08 · Q5 · CASE-BASED QUESTION',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'A hospital nuclear-medicine wing stores small sealed sources of Cobalt-60 and Iodine-131 for patient therapy, while an analytical chemistry lab next door confirms that naturally occurring chlorine gas always shows an average atomic mass of $35.5\\text{ u}$ even though individual chlorine atoms have mass numbers $35$ and $37$.',
        question:
          '(a) Name the medical condition treated using Cobalt-60 and Iodine-131 respectively. (1m)\n(b) Name one isotope used as fuel in nuclear reactors. (1m)\n(c) Why do ${}^{35}_{17}\\text{Cl}$ and ${}^{37}_{17}\\text{Cl}$ react identically with sodium metal to form $\\text{NaCl}$? (1m)\n(d) Show mathematically why chlorine’s average atomic mass equals $35.5\\text{ u}$ for a $3 : 1$ natural abundance ratio. (1m)',
        stepByStepAnalysis: [
          '(a) Cobalt-60 (${}^{60}_{27}\\text{Co}$) is used in the treatment of cancer; Iodine-131 (${}^{131}_{53}\\text{I}$) is used in the treatment of thyroid goitre.',
          '(b) Uranium-235 (${}^{235}_{92}\\text{U}$) is used as fuel in nuclear reactors.',
          '(c) Both isotopes have the same atomic number $Z = 17$ and identical electronic configuration ($2, 8, 7$), so both have valency $1$ and identical chemical properties.',
          '(d) Ratio $3 : 1$ corresponds to $75\\%$ ${}^{35}\\text{Cl}$ and $25\\%$ ${}^{37}\\text{Cl}$: $\\bar{A} = 35 \\times \\dfrac{75}{100} + 37 \\times \\dfrac{25}{100} = 26.25 + 9.25 = 35.5\\text{ u}$.',
        ],
        finalAnswer:
          '(a) Cancer (Co-60) & Goitre (I-131); (b) Uranium-235; (c) Same Z = 17 & valence configuration (2, 8, 7); (d) 35(0.75) + 37(0.25) = 35.5 u.',
        equation: '\\bar{A}(\\text{Cl}) = \\left(35 \\times \\dfrac{75}{100}\\right) + \\left(37 \\times \\dfrac{25}{100}\\right) = 35.5\\;\\text{u}',
      },
      {
        id: 'c9-8-cbq6',
        code: 'CBQ · IX-08 · Q6 · ELEMENT IDENTIFICATION PUZZLE',
        questionType: 'Element Identification',
        marks: 3,
        scenario:
          'A neutral atom of an unknown element $Y$ is represented by the nuclear notation ${}^{31}_{15}Y$.',
        question:
          '(a) Identify element $Y$ and state its number of protons, neutrons, and electrons. (1m)\n(b) Write its Bohr–Bury electronic configuration and calculate its valency. (1m)\n(c) Write the symbol and shell configuration of the stable ion formed when $Y$ completes its octet. (1m)',
        stepByStepAnalysis: [
          '(a) From ${}^{31}_{15}Y$: Atomic number $Z = 15$ identifies Phosphorus ($\\text{P}$). Neutral atom has $15$ protons, $15$ electrons, and $n^0 = A - Z = 31 - 15 = 16$ neutrons.',
          '(b) Bohr–Bury configuration of $15$ electrons: $K = 2,\\; L = 8,\\; M = 5$. Since valence electrons $v = 5$ ($> 4$), $\\text{Valency} = 8 - 5 = 3$.',
          '(c) Phosphorus gains $3$ electrons to complete its $M$-shell octet, forming the phosphide ion $\\text{P}^{3-}$ with $18$ electrons ($K = 2,\\; L = 8,\\; M = 8$).',
        ],
        finalAnswer:
          '(a) Phosphorus (P): 15p⁺, 16n⁰, 15e⁻; (b) 2, 8, 5 and Valency = 3; (c) Phosphide ion P³⁻ with configuration 2, 8, 8.',
        equation: '{}^{31}_{15}\\text{P } (2,8,5) + 3e^- \\longrightarrow \\text{P}^{3-} \\;(2,8,8)',
      },
    ],
  },
  {
    id: 'c9-ch9',
    classId: '9',
    wingLabel: 'WING I · CLASS IX EXPLORATION',
    chapterNumber: 9,
    title: 'Atomic Foundations of Matter',
    subtitle: 'Laws of chemical combination, Dalton’s atomic theory, atomic & molecular masses, molecules, ions, and writing chemical formulae',
    accessionCode: 'ACC. IX.09 · EXPLORATION UNIT II',
    linkedSpecimenId: 'atom-isotope-builder',
    diagramType: 'law-conservation',
    curatorialLead:
      'Before any microscope resolved atoms, quantitative balances revealed the immutable laws of chemistry: Lavoisier proved total mass is conserved across reactions, Proust proved elements unite in fixed mass ratios, and Dalton anchored both in atomic arithmetic.',
    sections: [
      {
        heading: '01. Laws of Chemical Combination & Dalton’s Postulates',
        prose: [
          'The Law of Conservation of Mass (Antoine Lavoisier) states that mass can neither be created nor destroyed in a chemical reaction—for instance, mixing aqueous BaCl₂ and Na₂SO₄ inside a sealed conical flask produces white BaSO₄ precipitate with zero change in balance reading.',
          'The Law of Constant Proportions (Joseph Proust) states that in any pure chemical compound, elements are always present in definite proportions by mass (e.g., H : O in pure H₂O is always 1 : 8, and N : H in NH₃ is always 14 : 3). John Dalton (1808) explained both laws by proposing that elements consist of characteristic atoms combining in small whole-number ratios.',
        ],
        equations: [
          {
            label: 'Unified Atomic Mass Unit (1 u) Relative to Carbon-12',
            latex: '1\\;\\text{u} = \\frac{1}{12} \\times \\text{Mass of one } {}^{12}\\text{C atom} = 1.6605 \\times 10^{-24}\\;\\text{g}',
          },
          {
            label: 'Formula Unit Mass & Molecular Mass Calculation',
            latex: 'M(\\text{Al}_2(\\text{SO}_4)_3) = 2(27) + 3[32 + 4(16)] = 54 + 288 = 342\\;\\text{u}',
          },
        ],
        keyTerms: [
          {
            term: 'Atomicity of Elements',
            definition:
              'Number of atoms bonded in one molecule of an element: Monoatomic (He, Ar), Diatomic (O₂, N₂, Cl₂), Triatomic (O₃), Tetra-atomic (P₄), Polyatomic (S₈).',
          },
          {
            term: 'Polyatomic Ions',
            definition:
              'Clusters of covalently bonded atoms bearing a fixed net ionic charge (e.g., Ammonium NH₄⁺, Hydroxide OH⁻, Nitrate NO₃⁻, Carbonate CO₃²⁻, Sulfate SO₄²⁻, Phosphate PO₄³⁻).',
          },
        ],
      },
      {
        heading: '02. Writing Chemical Formulae by Valency Criss-Cross',
        prose: [
          'To construct the chemical formula of a binary or ionic compound, write the symbols of cation and anion side by side, place their numerical valencies below, criss-cross the valencies as subscripts, and divide by any common factor. Always enclose polyatomic ions in brackets when their subscript exceeds 1—as in Ca(OH)₂ and (NH₄)₂SO₄.',
        ],
      },
    ],
    confusedTermPairs: [
      {
        termA: 'Atom',
        termB: 'Molecule',
        distinction:
          'An atom is the smallest particle of an element that takes part in chemical reactions (often reactive on its own, like O or H); a molecule (O₂, H₂O) is the smallest electrically neutral unit capable of independent existence.',
      },
      {
        termA: 'Molecular Mass',
        termB: 'Formula Unit Mass',
        distinction:
          'Molecular mass applies to discrete covalent molecules (H₂O = 18 u, CO₂ = 44 u); Formula unit mass applies to ionic crystal lattices that do not exist as isolated molecules (NaCl = 58.5 u, CaCl₂ = 111 u).',
      },
      {
        termA: '2O (Two Free Atoms)',
        termB: 'O₂ (One Diatomic Molecule)',
        distinction:
          '2O denotes two separate, unbonded oxygen atoms; O₂ denotes a single stable diatomic oxygen molecule bound by a covalent double bond.',
      },
    ],
    examKeywords: [
      'Law of Conservation of Mass',
      'Antoine Lavoisier',
      'Law of Constant Proportions',
      'Joseph Proust',
      'definite proportions by mass',
      'John Dalton',
      'Dalton’s atomic theory',
      'Unified Atomic Mass Unit',
      'Carbon-12',
      'Atomicity',
      'Monoatomic',
      'Diatomic',
      'Triatomic',
      'Tetra-atomic',
      'Polyatomic Ions',
      'polyatomic ions',
      'criss-cross',
      'Molecular Mass',
      'Molecular mass',
      'Formula Unit Mass',
      'Formula unit mass',
      'parentheses',
      'common factor',
    ],
    macroMicroFigures: [
      {
        id: 'c9-9-mm1',
        figureNumber: 'FIG. 9.1',
        macroTitle: 'Lavoisier’s Sealed Conical Flask Balance',
        macroContext: 'Mixing aqueous BaCl₂ and Na₂SO₄ inside a corked flask',
        macroObservation:
          'A dense white precipitate of BaSO₄ appears instantly on tilting the inner ignition tube, yet the digital analytical balance stays frozen at 112.40 g.',
        microTitle: 'Atom-for-Atom Rearrangement, Zero Mass Lost',
        microCaption:
          'Chemical reactions neither create nor destroy atoms: every Terracotta cation (Ba²⁺, Na⁺) and Cobalt anion (Cl⁻, SO₄²⁻) simply swaps partners inside the sealed system.',
        diagramKey: 'sealed-flask-conservation-micro',
        legendItems: [
          { color: '#C2410C', label: 'Ba²⁺ & Na⁺ Cations' },
          { color: '#1D4ED8', label: 'SO₄²⁻ & Cl⁻ Anions' },
          { color: '#64748B', label: 'Conserved Total Mass' },
        ],
      },
      {
        id: 'c9-9-mm2',
        figureNumber: 'FIG. 9.2',
        macroTitle: 'Rock Salt Crystal vs. Liquid Water Droplet',
        macroContext: 'Why NaCl uses Formula Unit Mass while H₂O uses Molecular Mass',
        macroObservation:
          'A salt grain is a rigid cubic ionic lattice with no isolated NaCl pairs, whereas water consists of independent floating V-shaped H₂O molecules.',
        microTitle: '3D Ionic Lattice vs. Discrete Covalent Molecules',
        microCaption:
          'Alternating Terracotta Na⁺ cations and Cobalt Cl⁻ anions extend continuously in 3D (represented by the simplest 1:1 formula unit), whereas H₂O exists as discrete neutral molecules.',
        diagramKey: 'ionic-vs-covalent-micro',
        legendItems: [
          { color: '#C2410C', label: 'Na⁺ Cation / H Centres' },
          { color: '#1D4ED8', label: 'Cl⁻ Anion / O Centres' },
          { color: '#64748B', label: 'Electrostatic / Covalent Bonds' },
        ],
      },
    ],
    inquiryFlipCards: [
      {
        id: 'c9-9-why1',
        promptNumber: 'INQUIRY 01',
        contextTag: 'Formula Notation',
        question: 'Why do we write Ca(OH)₂ with brackets around OH, yet write NaOH without any brackets?',
        answer:
          'When a polyatomic ion has a subscript of 2 or more, brackets clarify that the subscript multiplies the ENTIRE group (two O and two H atoms). When the subscript is 1, brackets are redundant and omitted.',
        cbseKeywords: 'Polyatomic ion · Subscript > 1 requires parentheses · Subscript = 1 omits brackets',
      },
      {
        id: 'c9-9-why2',
        promptNumber: 'INQUIRY 02',
        contextTag: 'Constant Proportions',
        question: 'If you react 3 g of Hydrogen with 50 g of Oxygen instead of 24 g, why do you still obtain only 27 g of water?',
        answer:
          'By Proust’s Law of Constant Proportions, H and O always combine in a fixed 1 : 8 mass ratio. Thus 3 g H consumes exactly 24 g O to make 27 g H₂O, leaving 26 g of excess O₂ completely unreacted.',
        cbseKeywords: 'Fixed 1 : 8 mass ratio · Law of Constant Proportions · Excess unreacted oxygen',
      },
      {
        id: 'c9-9-why3',
        promptNumber: 'INQUIRY 03',
        contextTag: 'Atomic Mass Standard',
        question: 'Why did IUPAC adopt 1/12th the mass of a Carbon-12 atom (1 u) instead of measuring single atoms in grams?',
        answer:
          'A single atom weighs roughly 10⁻²⁴ g, making gram arithmetic cumbersome. Defining 1 u = (1/12) m(¹²C) yields convenient near-whole-number relative masses (H = 1 u, O = 16 u, Na = 23 u) for most elements.',
        cbseKeywords: '1/12th mass of ¹²C · Near whole-number relative masses · IUPAC standard',
      },
    ],
    contrastComparisons: [
      {
        id: 'c9-9-con1',
        leftTitle: 'Molecular Mass',
        rightTitle: 'Formula Unit Mass',
        leftPoints: [
          'Used for substances made of discrete covalent molecules.',
          'Sum of atomic masses of all atoms in one independent molecule.',
          'Examples: H₂O (18 u), CO₂ (44 u), HNO₃ (63 u), C₆H₁₂O₆ (180 u).',
        ],
        rightPoints: [
          'Used for ionic compounds whose constituent units are ions in a 3D lattice.',
          'Sum of atomic masses of all ions in the simplest formula unit.',
          'Examples: NaCl (58.5 u), CaCl₂ (111 u), Al₂(SO₄)₃ (342 u).',
        ],
        examTakeaway: 'Calculation math is identical — the term changes strictly based on covalent vs. ionic bonding.',
      },
      {
        id: 'c9-9-con2',
        leftTitle: 'Atom (e.g., O, H, Cl)',
        rightTitle: 'Molecule (e.g., O₂, H₂O, P₄)',
        leftPoints: [
          'Smallest particle of an element that takes part in chemical reactions.',
          'Most atoms (except noble gases He, Ne, Ar) cannot exist independently.',
          'Written as a bare symbol or with coefficient (2O = two separate atoms).',
        ],
        rightPoints: [
          'Smallest electrically neutral particle capable of independent existence.',
          'Formed by two or more chemically bonded atoms of same or different elements.',
          'Written with subscripts (O₂ = one bonded diatomic oxygen molecule).',
        ],
        examTakeaway: 'Exam trap: 2H means two free hydrogen atoms; H₂ means one covalently bonded hydrogen molecule.',
      },
    ],
    masteryCheck: [
      {
        id: 'c9-9-mc1',
        category: 'Assertion–Reason',
        prompt: 'Evaluate the Assertion (A) and Reason (R) below and choose the correct option.',
        assertion: 'The chemical formula of magnesium oxide is written as MgO rather than Mg₂O₂.',
        reason: 'During valency criss-cross, common factors between cation and anion valencies (+2 and −2) must be simplified to the lowest whole-number ratio.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: [
          'Magnesium has valency 2 (Mg²⁺) and Oxide has valency 2 (O²⁻). Criss-crossing gives Mg₂O₂, which simplifies by dividing by 2 to MgO.',
          'Both A and R are true, and R correctly explains A.',
        ],
      },
      {
        id: 'c9-9-mc2',
        category: 'Case-Based',
        caseContext:
          'In a sealed conical flask, 10.6 g of sodium carbonate reacts completely with 12.0 g of ethanoic acid to yield 16.4 g of sodium ethanoate, 1.8 g of water, and an escaping volume of carbon dioxide trapped inside the flask.',
        prompt: 'Applying Lavoisier’s Law of Conservation of Mass, what mass of CO₂ gas was produced?',
        options: ['4.4 g', '2.2 g', '6.2 g', '8.8 g'],
        correctIndex: 0,
        explanation: [
          'Total mass of reactants = 10.6 g + 12.0 g = 22.6 g.',
          'Known product mass = 16.4 g + 1.8 g = 18.2 g.',
          'Mass of CO₂ = 22.6 g − 18.2 g = 4.4 g.',
        ],
        equationLatex: 'm(\\text{CO}_2) = (10.6 + 12.0) - (16.4 + 1.8) = 22.6 - 18.2 = 4.4\\;\\text{g}',
      },
      {
        id: 'c9-9-mc3',
        category: 'Formula / Numerical',
        prompt: 'Calculate the formula unit mass of Aluminium Sulphate, Al₂(SO₄)₃ (Atomic masses: Al = 27 u, S = 32 u, O = 16 u).',
        options: ['214 u', '315 u', '342 u', '294 u'],
        correctIndex: 2,
        explanation: [
          'Count atoms carefully: 2 Al, 3 S, and 3 × 4 = 12 O atoms.',
          'Total mass = 2(27) + 3(32) + 12(16) = 54 + 96 + 192 = 342 u.',
        ],
        equationLatex: 'M(\\text{Al}_2(\\text{SO}_4)_3) = 2(27) + 3(32) + 12(16) = 54 + 96 + 192 = 342\\;\\text{u}',
      },
      {
        id: 'c9-9-mc4',
        category: 'Conceptual',
        prompt: 'What is the correct chemical formula for Ammonium Carbonate formed from NH₄⁺ and CO₃²⁻ ions?',
        options: ['NH₄CO₃', '(NH₄)₂CO₃', 'NH₄(CO₃)₂', '(NH₄)₂(CO₃)₂'],
        correctIndex: 1,
        explanation: [
          'NH₄⁺ has valency 1 and CO₃²⁻ has valency 2.',
          'Criss-crossing places subscript 2 on the polyatomic ammonium ion (requiring brackets) and 1 on carbonate: (NH₄)₂CO₃.',
        ],
      },
      {
        id: 'c9-9-mc5',
        category: 'Conceptual',
        prompt: 'Which set correctly matches elements with their IUPAC Latin-derived chemical symbols?',
        options: [
          'Sodium (So), Potassium (Po), Iron (Ir)',
          'Sodium (Na), Potassium (K), Lead (Pb), Silver (Ag)',
          'Gold (Gd), Mercury (Me), Copper (Co)',
          'Iron (Fe), Silver (Si), Lead (Ld)',
        ],
        correctIndex: 1,
        explanation: [
          'Natrium (Na), Kalium (K), Plumbum (Pb), and Argentum (Ag) are canonical Latin-derived IUPAC symbols frequently tested in Class IX MCQs.',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE 2026–27 EXAM REVISION SHEET · EXPLORATION CH. 9',
      snapshot: [
        'Chemical reactions follow two foundational quantitative laws: Lavoisier’s Law of Conservation of Mass and Proust’s Law of Constant Proportions.',
        'Dalton’s atomic theory explained these laws via characteristic indivisible atoms combining in simple whole-number ratios; modern IUPAC defines 1 u relative to Carbon-12.',
        'Elements exist as atoms or molecules (classified by atomicity), while charged species form simple or polyatomic ions.',
        'Chemical formulae are constructed by criss-crossing cation and anion valencies; covalent masses use Molecular Mass whereas ionic lattices use Formula Unit Mass.',
      ],
      definitions: [
        {
          term: 'Law of Conservation of Mass (Antoine Lavoisier)',
          text: 'Mass can neither be created nor destroyed in a chemical reaction; total mass of reactants always equals total mass of products in a closed system.',
          latex: '\\sum m_{\\text{reactants}} = \\sum m_{\\text{products}}',
        },
        {
          term: 'Law of Constant Proportions (Joseph Proust)',
          text: 'In a pure chemical substance, the constituent elements are always present in definite proportions by mass, regardless of source or method of preparation (e.g., H : O = 1 : 8 in H₂O; N : H = 14 : 3 in NH₃).',
        },
        {
          term: 'Unified Atomic Mass Unit (1 u)',
          text: 'Exactly one-twelfth (1/12th) the mass of one Carbon-12 (¹²C) atom.',
          latex: '1\\;\\text{u} = \\frac{1}{12} \\times m({}^{12}\\text{C atom})',
        },
        {
          term: 'Atomicity of an Element',
          text: 'The total number of atoms constituting one molecule of an element: Monoatomic (Ar, He), Diatomic (O₂, N₂, Cl₂, H₂), Triatomic (O₃), Tetra-atomic (P₄), and Polyatomic (S₈).',
        },
      ],
      formulas: [
        {
          label: 'Criss-Cross Valency Formula Examples',
          latex: '\\text{Al}^{3+},\\text{O}^{2-} \\to \\text{Al}_2\\text{O}_3 \\quad | \\quad \\text{Ca}^{2+},\\text{OH}^- \\to \\text{Ca(OH)}_2 \\quad | \\quad \\text{NH}_4^+,\\text{SO}_4^{2-} \\to (\\text{NH}_4)_2\\text{SO}_4 \\quad | \\quad \\text{Mg}^{2+},\\text{Cl}^- \\to \\text{MgCl}_2',
        },
        {
          label: 'Worked Calculation — Molecular Mass of Nitric Acid (HNO₃)',
          latex: 'M(\\text{HNO}_3) = 1 + 14 + (3 \\times 16) = 15 + 48 = 63\\;\\text{u}',
          note: 'Atomic masses: H = 1 u, N = 14 u, O = 16 u.',
        },
        {
          label: 'Worked Calculation — Formula Unit Mass of Calcium Chloride (CaCl₂)',
          latex: 'M(\\text{CaCl}_2) = 40 + (2 \\times 35.5) = 40 + 71 = 111\\;\\text{u}',
          note: 'Atomic masses: Ca = 40 u, Cl = 35.5 u.',
        },
      ],
      comparisonTable: {
        title: 'Molecular Mass vs. Formula Unit Mass (CBSE Exam Distinction)',
        columns: ['Criterion', 'Molecular Mass', 'Formula Unit Mass'],
        rows: [
          ['Applicable Substances', 'Discrete covalent molecular substances', 'Ionic compounds forming 3D crystal lattices'],
          ['Constituent Units', 'Independent electrically neutral molecules', 'Repeating cation–anion formula units (no discrete molecules)'],
          ['Method of Calculation', 'Sum of atomic masses of all atoms in one molecule', 'Sum of atomic masses of all ions in one formula unit'],
          ['Classic NCERT Examples', 'H₂O = 18 u, CO₂ = 44 u, HNO₃ = 63 u', 'NaCl = 58.5 u, CaCl₂ = 111 u, Al₂O₃ = 102 u'],
        ],
      },
      extraTables: [
        {
          title: 'High-Yield Polyatomic Ions Reference Table (Must Memorize for Formula Writing)',
          columns: ['Ion Name', 'Chemical Formula', 'Net Charge / Valency', 'Example Compound'],
          rows: [
            ['Ammonium', 'NH₄⁺', '+1 (Valency 1)', '(NH₄)₂SO₄ · NH₄Cl'],
            ['Hydroxide', 'OH⁻', '−1 (Valency 1)', 'Ca(OH)₂ · NaOH'],
            ['Nitrate', 'NO₃⁻', '−1 (Valency 1)', 'Mg(NO₃)₂ · KNO₃'],
            ['Hydrogencarbonate', 'HCO₃⁻', '−1 (Valency 1)', 'NaHCO₃ · Ca(HCO₃)₂'],
            ['Carbonate', 'CO₃²⁻', '−2 (Valency 2)', 'Na₂CO₃ · CaCO₃'],
            ['Sulphate', 'SO₄²⁻', '−2 (Valency 2)', 'Al₂(SO₄)₃ · CuSO₄'],
            ['Sulphite', 'SO₃²⁻', '−2 (Valency 2)', 'Na₂SO₃ · CaSO₃'],
            ['Phosphate', 'PO₄³⁻', '−3 (Valency 3)', 'Ca₃(PO₄)₂ · Na₃PO₄'],
          ],
        },
      ],
      examPointers: [
        {
          title: 'Mandatory Parentheses Rule for Polyatomic Ions',
          detail:
            'Whenever the criss-crossed subscript of a polyatomic ion is 2 or more, ALWAYS enclose the ion in parentheses: write Ca(OH)₂ (not CaOH₂) and (NH₄)₂SO₄ (not NH₄₂SO₄). Omit parentheses only when subscript is 1 (e.g., NaOH, NaNO₃).',
        },
        {
          title: 'Memorize Latin-Derived IUPAC Element Symbols',
          detail:
            'Frequently tested in 1-mark MCQs: Sodium (Na — Natrium), Potassium (K — Kalium), Iron (Fe — Ferrum), Copper (Cu — Cuprum), Silver (Ag — Argentum), Gold (Au — Aurum), Lead (Pb — Plumbum), Mercury (Hg — Hydrargyrum).',
        },
        {
          title: 'Always Simplify Common Valency Factors',
          detail:
            'When cation and anion share a common factor in valency—such as Ca²⁺ (+2) and O²⁻ (−2), or Mg²⁺ and CO₃²⁻—divide both by 2 to write CaO and MgCO₃ (never Ca₂O₂ or Mg₂(CO₃)₂).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c9-9-q1',
        questionNumber: 'Exploration Ch. 9 · Intext Q2',
        question:
          'Hydrogen and oxygen combine in the ratio of 1 : 8 by mass to form water. What mass of oxygen gas would be required to react completely with 3 g of hydrogen gas?',
        solutionSteps: [
          'According to Proust’s Law of Constant Proportions, 1 g of hydrogen combines completely with 8 g of oxygen.',
          'Therefore, 3 g of hydrogen requires 3 × 8 g = 24 g of oxygen gas, forming 27 g of water.',
        ],
        equation: 'm(\\text{O}_2) = 3 \\times 8\\;\\text{g} = 24\\;\\text{g}',
      },
      {
        id: 'c9-9-q2',
        questionNumber: 'Exploration Ch. 9 · Ex. Q5',
        question:
          'Write down the chemical formulae of: (i) Sodium oxide (ii) Aluminium chloride (iii) Sodium sulfide (iv) Magnesium hydroxide (v) Calcium phosphate.',
        solutionSteps: [
          '(i) Na⁺ (+1) and O²⁻ (−2) → Na₂O.',
          '(ii) Al³⁺ (+3) and Cl⁻ (−1) → AlCl₃.',
          '(iii) Na⁺ (+1) and S²⁻ (−2) → Na₂S.',
          '(iv) Mg²⁺ (+2) and OH⁻ (−1) → Mg(OH)₂.',
          '(v) Ca²⁺ (+2) and PO₄³⁻ (−3) → Ca₃(PO₄)₂.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c9-9-cbq1',
        code: 'CBQ · IX-09 · CONSERVATION & POLYATOMIC FORMULA DEDUCTION',
        scenario:
          'In a sealed flask, 5.3 g of sodium carbonate reacted with 6.0 g of ethanoic acid. The products were 2.2 g of carbon dioxide, 0.9 g of water, and 8.2 g of sodium ethanoate. Meanwhile, an unknown metal M forms a carbonate with formula M₂(CO₃)₃.',
        question:
          'Verify whether the reaction obeys the Law of Conservation of Mass, deduce the valency of metal M, and write the chemical formula of M’s nitrate and oxide.',
        stepByStepAnalysis: [
          'Total mass of reactants = 5.3 g + 6.0 g = 11.3 g.',
          'Total mass of products = 2.2 g + 0.9 g + 8.2 g = 11.3 g. Since Reactant Mass = Product Mass, conservation holds.',
          'In M₂(CO₃)₃, carbonate (CO₃²⁻) has valency 2, so M has valency +3.',
          'Nitrate (NO₃⁻, valency 1) → M(NO₃)₃; Oxide (O²⁻, valency 2) → M₂O₃.',
        ],
        finalAnswer:
          '11.3 g = 11.3 g obeys Law of Conservation of Mass; Valency of M = 3; Nitrate = M(NO₃)₃, Oxide = M₂O₃.',
      },
    ],
  },
];
