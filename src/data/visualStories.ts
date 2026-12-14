import { VisualStory } from '../types/chemistry';

export const VISUAL_STORIES: VisualStory[] = [
  {
    id: 'kekule-benzene',
    title: "Kekulé's Dream & the Aromatic Ring of Benzene",
    subtitle: 'How an 1865 reverie of an ouroboros serpent unlocked 6π delocalization',
    tag: 'WING III · CLASS XI · HYDROCARBONS',
    readTime: '3 min curatorial story',
    accentColor: '#1D4ED8',
    summary:
      'Discover how Michael Faraday isolated C₆H₆ from whale-oil gas in 1825, why its refusal to decolorize bromine water baffled 19th-century chemists, and how Hückel’s (4n+2) rule proved its 150 kJ/mol resonance stabilization.',
    slides: [
      {
        slideNumber: 1,
        heading: 'The Paradox of C₆H₆ (1825–1864)',
        yearOrEra: 'LONDON · 1825',
        narrative:
          'When Michael Faraday isolated "bicarburet of hydrogen" (C₆H₆) from compressed illuminating gas in 1825, its hydrogen-to-carbon ratio of 1:1 implied extreme unsaturation—equivalent to four double bonds. Yet unlike alkenes, benzene refused to decolorize cold bromine water or alkaline KMnO₄.',
        equationLatex: '\\text{C}_6\\text{H}_6 + \\text{Br}_2(\\text{aq}) \\longrightarrow \\text{No Addition Reaction}',
        diagramKey: 'ouroboros-hex',
        caption: 'Fig. 1 — Equal 139 pm C–C bond lengths lie midway between single (154 pm) and double (134 pm) bonds.',
      },
      {
        slideNumber: 2,
        heading: 'The Ouroboros Reverie & Oscillating Double Bonds',
        yearOrEra: 'GHENT · 1865',
        narrative:
          'Friedrich August Kekulé recounted dozing by his fireplace in Ghent and seeing chains of carbon atoms twisting like snakes until one seized its own tail. He proposed a cyclic six-membered hexagon with alternating single and double bonds in rapid dynamic oscillation.',
        equationLatex: '\\text{Kekul\\\'e Hybrids: } \\text{C–C} = 139\\;\\text{pm}, \\quad \\text{Bond Order} = 1.5',
        diagramKey: 'pi-torus',
        caption: 'Fig. 2 — Six unhybridized 2p_z orbitals overlap laterally above and below the sp² planar hexagon.',
      },
      {
        slideNumber: 3,
        heading: 'Thermochemical Proof: 150 kJ/mol Resonance Energy',
        yearOrEra: 'QUANTUM ERA · 1931',
        narrative:
          'Hydrogenating cyclohexene (1 double bond) liberates −119.5 kJ/mol. A hypothetical "cyclohexatriene" with three isolated double bonds should liberate 3 × (−119.5) = −358.5 kJ/mol. Experimentally, benzene releases only −208.5 kJ/mol—proving it is 150 kJ/mol more stable due to 6π delocalization!',
        equationLatex: '\\Delta H_{\\text{resonance}} = 358.5 - 208.5 = 150.0\\;\\text{kJ mol}^{-1}',
        diagramKey: 'resonance-ladder',
        caption: 'Fig. 3 — Hückel (4n + 2) π rule with n = 1 explains why benzene prefers electrophilic substitution over addition.',
      },
    ],
  },
  {
    id: 'mendeleev-gaps',
    title: "Mendeleev's Missing Elements & Prophetic Gaps",
    subtitle: 'The audacity to leave empty vitrines for Eka-Aluminium and Eka-Silicon',
    tag: 'WING III · CLASS XI · PERIODICITY',
    readTime: '3 min curatorial story',
    accentColor: '#C2410C',
    summary:
      'In 1869, Dmitri Mendeleev prioritized chemical periodicity over strict atomic weight ordering—and predicted the exact density, melting point, and oxide stoichiometry of Gallium and Germanium years before their discovery.',
    slides: [
      {
        slideNumber: 1,
        heading: 'Solitaire with 63 Elements (1869)',
        yearOrEra: 'ST. PETERSBURG · 1869',
        narrative:
          'Writing the atomic weights and oxide formulas of the 63 known elements onto cards, Mendeleev noticed that properties repeated periodically. When Tellurium (127.6 u) and Iodine (126.9 u) clashed with valency, he boldly inverted their order to keep Iodine with the halogens.',
        equationLatex: '\\text{Group III Oxide: } \\text{R}_2\\text{O}_3 \\quad | \\quad \\text{Group IV Oxide: } \\text{RO}_2',
        diagramKey: 'mendeleev-grid',
        caption: 'Fig. 1 — Mendeleev left explicit blank slots beneath Aluminium and Silicon.',
      },
      {
        slideNumber: 2,
        heading: 'Eka-Aluminium Becomes Gallium (1875)',
        yearOrEra: 'PARIS · 1875',
        narrative:
          'Mendeleev predicted "Eka-Aluminium" would have atomic mass ~68 u, density 5.9 g/cm³, and a low melting point. When Lecoq de Boisbaudran discovered Gallium in 1875 and initially measured its density as 4.7 g/cm³, Mendeleev wrote to him insisting he re-purify the metal—and Gallium turned out to be 5.96 g/cm³!',
        equationLatex: '\\text{Ga (Z=31): } M = 69.7\\;\\text{u},\\; d = 5.96\\;\\text{g cm}^{-3},\\; T_m = 302.9\\;\\text{K}',
        diagramKey: 'gallium-match',
        caption: 'Fig. 2 — Predicted vs experimental constants for Eka-Aluminium (Ga) and Eka-Silicon (Ge).',
      },
      {
        slideNumber: 3,
        heading: 'Moseley’s X-Ray Resolution (1913)',
        yearOrEra: 'OXFORD · 1913',
        narrative:
          'Why did Tellurium/Iodine and Cobalt/Nickel appear out of weight order? Henry Moseley plotted the square root of characteristic X-ray frequency (√ν) against atomic number Z, proving a perfectly linear staircase: nuclear proton count Z is the true periodic invariant.',
        equationLatex: '\\sqrt{\\nu} = a(Z - b)',
        diagramKey: 'moseley-line',
        caption: 'Fig. 3 — Moseley’s linear √ν vs Z plot resolved every isotopic mass inversion in the periodic table.',
      },
    ],
  },
  {
    id: 'why-ice-floats',
    title: 'Why Ice Floats: The Tetrahedral Hydrogen-Bond Cage',
    subtitle: 'How open hexagonal channels make crystalline ice 9% less dense than liquid water',
    tag: 'WING I & III · CLASS IX & XI',
    readTime: '2 min curatorial story',
    accentColor: '#0284C7',
    summary:
      'Almost every substance contracts upon freezing. Discover why water reaches maximum density at 277 K (4 °C) and expands into an open tetrahedral network at 273 K, preserving aquatic life beneath frozen winter lakes.',
    slides: [
      {
        slideNumber: 1,
        heading: 'Four Hydrogen Bonds per H₂O Molecule',
        yearOrEra: 'MOLECULAR GEOMETRY',
        narrative:
          'Each oxygen atom in H₂O is sp³ hybridized with two O–H covalent bonds and two lone pairs of electrons. This symmetric 2:2 match allows every water molecule to participate in exactly four directional intermolecular hydrogen bonds.',
        equationLatex: '\\text{O}^{\\delta-}\\text{–H}^{\\delta+} \\cdots :\\text{O}^{\\delta-}\\text{H}_2 \\quad (\\Delta H \\approx 20\\;\\text{kJ mol}^{-1})',
        diagramKey: 'hbond-tetrahedron',
        caption: 'Fig. 1 — Each H₂O center forms a tetrahedral cage with four neighboring water molecules.',
      },
      {
        slideNumber: 2,
        heading: 'The 4 °C (277 K) Density Peak',
        yearOrEra: 'THERMAL ANOMALY',
        narrative:
          'In crystalline ice at 0 °C, all four hydrogen bonds lock into a rigid hexagonal lattice riddled with empty open channels, lowering density to 0.917 g/cm³. Upon melting at 0 °C, ~15% of hydrogen bonds collapse, allowing water molecules to pack closer together up to 4 °C (1.000 g/cm³).',
        equationLatex: 'd_{\\text{ice (273 K)}} = 0.917\\;\\text{g cm}^{-3} < d_{\\text{water (277 K)}} = 1.000\\;\\text{g cm}^{-3}',
        diagramKey: 'density-curve',
        caption: 'Fig. 2 — Surface ice insulates the 4 °C liquid water layer at the bottom of frozen lakes.',
      },
    ],
  },
  {
    id: 'inside-li-ion',
    title: 'Inside a Lithium-Ion Cell: Intercalation & Nernst Power',
    subtitle: 'How Li⁺ ions shuttle between graphite sheets and cobalt oxide lattices at 3.7 Volts',
    tag: 'WING IV · CLASS XII · ELECTROCHEMISTRY',
    readTime: '3 min curatorial story',
    accentColor: '#047857',
    summary:
      'Winner of the 2019 Nobel Prize in Chemistry, the rechargeable lithium-ion battery powers modern civilization without metallic lithium dendrites by intercalating Li⁺ ions across layered electrodes.',
    slides: [
      {
        slideNumber: 1,
        heading: 'Why Lithium Commands the Highest Cell Potential',
        yearOrEra: 'STANDARD REDUCTION SERIES',
        narrative:
          'Lithium sits at the extreme top of the electrochemical reduction series with E°(Li⁺/Li) = −3.05 V and the lowest atomic mass of any metal (6.94 u). A tinyLi⁺ radius gives it an extraordinary hydration and intercalation energy density.',
        equationLatex: 'E^\\circ(\\text{Li}^+/\\text{Li}) = -3.05\\;\\text{V}, \\quad E_{\\text{cell}} \\approx 3.70\\;\\text{V}',
        diagramKey: 'li-intercalation',
        caption: 'Fig. 1 — During discharge, Li⁺ de-intercalates from graphite (C₆) and migrates to LiCoO₂.',
      },
      {
        slideNumber: 2,
        heading: 'The Rocking-Chair Half-Reactions',
        yearOrEra: 'SECONDARY CELL REDOX',
        narrative:
          'At the anode, lithiated graphite oxidizes: LiC₆ → C₆ + Li⁺ + e⁻. At the cathode, cobalt(IV) oxide reduces to cobalt(III) as lithium ions slip between the oxide layers: CoO₂ + Li⁺ + e⁻ → LiCoO₂. Recharging reverses both half-reactions.',
        equationLatex: '\\text{LiC}_6 + \\text{CoO}_2 \\underset{\\text{Charge}}{\\overset{\\text{Discharge}}{\\rightleftharpoons}} \\text{C}_6 + \\text{LiCoO}_2',
        diagramKey: 'li-rocking',
        caption: 'Fig. 2 — Non-aqueous organic carbonate electrolyte prevents violent reaction of lithium with water.',
      },
    ],
  },
];
