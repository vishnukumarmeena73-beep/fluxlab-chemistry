import { ColorExhibitItem } from '../types/chemistry';

export interface ColorSwatchPalette {
  id: string;
  label: string;
  formulaPreview: string;
  hex: string;
  accentBorder: string;
  items: ColorExhibitItem[];
}

export const COLOR_SWATCH_PALETTES: ColorSwatchPalette[] = [
  {
    id: 'azure',
    label: 'Azure',
    formulaPreview: '[Cu(H₂O)₆]²⁺',
    hex: '#0284C7',
    accentBorder: '#0369A1',
    items: [
      {
        id: 'cu-aqua',
        name: 'Hexaaquacopper(II) Ion (Blue Vitriol)',
        formulaLatex: '[\\text{Cu(H}_2\\text{O)}_6]^{2+}',
        swatchHex: '#0284C7',
        secondaryHex: '#38BDF8',
        category: 'Transition Complex',
        wingTag: 'WING IV · CLASS XII · COORDINATION',
        electronicOrigin:
          'd⁹ Octahedral d–d transition (t₂g⁶ eg³): absorbs 620 nm orange-red photons and transmits complementary sky-azure light.',
        equationLatex:
          '\\underbrace{\\text{CuSO}_4(\\text{Anhydrous, White})}_{\\Delta_o = 0} + 5\\text{H}_2\\text{O} \\longrightarrow \\underbrace{\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}}_{\\text{Azure Blue}}',
        wavelengthNm: 'λ(abs) ≈ 620 nm (Orange-Red)',
        curatorialNote:
          'Anhydrous CuSO₄ is stark white because without water ligands there is no Crystal Field Splitting (Δₒ = 0). Adding a single drop of water splits the 3d⁹ levels and ignites the azure hue.',
        observationContext: 'Dehydration/rehydration of Blue Vitriol (Class X & Class XII).',
      },
      {
        id: 'cu-ammine',
        name: 'Tetraamminecopper(II) Schweizer’s Azure',
        formulaLatex: '[\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}',
        swatchHex: '#1D4ED8',
        secondaryHex: '#60A5FA',
        category: 'Transition Complex',
        wingTag: 'WING IV · CLASS XII · CFT SPECTROCHEMICAL',
        electronicOrigin:
          'Replacing H₂O with stronger-field NH₃ ligand increases Δₒ, shifting absorption to shorter yellow wavelengths (~590 nm) and deepening the color to intense royal blue.',
        equationLatex:
          '[\\text{Cu(H}_2\\text{O)}_6]^{2+} + 4\\text{NH}_3(aq) \\longrightarrow [\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+} + 4\\text{H}_2\\text{O}',
        wavelengthNm: 'λ(abs) ≈ 590 nm (Yellow)',
        curatorialNote:
          'Confirmatory qualitative test for Cu²⁺ ions in salt analysis using excess aqueous ammonia.',
        observationContext: 'Group II Qualitative Salt Analysis & Spectrochemical Series.',
      },
    ],
  },
  {
    id: 'permanganate-violet',
    label: 'Permanganate Violet',
    formulaPreview: 'MnO₄⁻',
    hex: '#7E22CE',
    accentBorder: '#6B21A8',
    items: [
      {
        id: 'kmno4-ct',
        name: 'Permanganate Ion (LMCT Intense Purple)',
        formulaLatex: '\\text{MnO}_4^- \\quad (\\text{Mn}^{+7},\\; 3d^0)',
        swatchHex: '#7E22CE',
        secondaryHex: '#A855F7',
        category: 'Oxometallate Ion',
        wingTag: 'WING IV · CLASS XII · d-BLOCK',
        electronicOrigin:
          'Ligand-to-Metal Charge Transfer (LMCT): although Mn(VII) has zero d-electrons (3d⁰), an electron momentarily leaps from filled O²⁻ 2p orbitals into empty Mn 3d orbitals.',
        equationLatex:
          '2\\text{MnO}_4^-(\\text{Violet}) + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\xrightarrow{333\\;\\text{K}} 2\\text{Mn}^{2+}(\\text{Colorless}) + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}',
        wavelengthNm: 'λ(abs) ≈ 525 nm (Green)',
        curatorialNote:
          'Because LMCT transitions are Laporte-allowed, KMnO₄ exhibits a molar absorptivity thousands of times stronger than ordinary d–d transitions, acting as a self-indicator in redox titrations.',
        observationContext: 'Volumetric Redox Titration of KMnO₄ against Oxalic Acid / Mohr’s Salt.',
      },
      {
        id: 'fe-phenol-violet',
        name: 'Hexaphenoxidoferrate(III) Phenol Test',
        formulaLatex: '[\\text{Fe(OC}_6\\text{H}_5)_6]^{3-}',
        swatchHex: '#6D28D9',
        secondaryHex: '#8B5CF6',
        category: 'Transition Complex',
        wingTag: 'WING IV · CLASS XII · PHENOLS',
        electronicOrigin:
          'Charge-transfer coordination complex formed when neutral FeCl₃ reacts with phenolic —OH groups.',
        equationLatex:
          '6\\text{C}_6\\text{H}_5\\text{OH} + \\text{FeCl}_3 \\longrightarrow [\\text{Fe(OC}_6\\text{H}_5)_6]^{3-} + 3\\text{H}^+ + 3\\text{HCl}',
        wavelengthNm: 'λ(abs) ≈ 540 nm',
        curatorialNote:
          'Distinguishes phenols (deep violet coloration) from aliphatic alcohols (no violet complex).',
        observationContext: 'Class XII Organic Functional Group Distinction Test.',
      },
    ],
  },
  {
    id: 'crimson-flame',
    label: 'Crimson Flame',
    formulaPreview: 'Sr²⁺ / Li⁺',
    hex: '#DC2626',
    accentBorder: '#B91C1C',
    items: [
      {
        id: 'sr-flame',
        name: 'Strontium & Lithium Atomic Emission Flame',
        formulaLatex: '\\text{Sr}^{2+} \\; (650\\text{–}680\\;\\text{nm})',
        swatchHex: '#DC2626',
        secondaryHex: '#F87171',
        category: 'Flame Emission',
        wingTag: 'WING III · CLASS XI · ATOMIC SPECTRA',
        electronicOrigin:
          'Thermal energy in the non-luminous Bunsen flame excites valence electrons to higher quantized orbitals; relaxation back to ground state emits crimson photons (ΔE = hc/λ).',
        equationLatex:
          '\\Delta E = E_{\\text{excited}} - E_{\\text{ground}} = \\frac{hc}{\\lambda} \\quad (\\lambda \\approx 670.8\\;\\text{nm})',
        wavelengthNm: 'λ(emit) ≈ 650–680 nm (Crimson Red)',
        curatorialNote:
          'Strontium salts power crimson emergency flares and fireworks, while Calcium emits brick-red (622 nm) and Barium emits apple-green (524 nm).',
        observationContext: 'Platinum-wire Bunsen Flame Test in Qualitative Salt Analysis.',
      },
    ],
  },
  {
    id: 'prussian-blue',
    label: 'Prussian Blue',
    formulaPreview: 'Fe₄[Fe(CN)₆]₃',
    hex: '#1E3A8A',
    accentBorder: '#172554',
    items: [
      {
        id: 'lassaigne-blue',
        name: 'Iron(III) Hexacyanoferrate(II) (Prussian Blue)',
        formulaLatex: '\\text{Fe}_4^{\\text{III}}[\\text{Fe}^{\\text{II}}(\\text{CN})_6]_3',
        swatchHex: '#1E3A8A',
        secondaryHex: '#3B82F6',
        category: 'Transition Complex',
        wingTag: 'WING III & IV · CLASS XI–XII',
        electronicOrigin:
          'Intervalence Charge Transfer (IVCT) between high-spin Fe³⁺ (t₂g³ eg²) and low-spin Fe²⁺ (t₂g⁶) across cyanide bridges absorbs 680 nm red light.',
        equationLatex:
          '4\\text{Fe}^{3+} + 3[\\text{Fe(CN)}_6]^{4-} \\longrightarrow \\text{Fe}_4[\\text{Fe(CN)}_6]_3\\downarrow(\\text{Prussian Blue})',
        wavelengthNm: 'λ(abs) ≈ 680 nm (Deep Red)',
        curatorialNote:
          'Synthesized in 1706 as the first modern synthetic pigment (used in Hokusai’s Great Wave) and serves as the definitive Lassaigne’s test for Nitrogen in organic chemistry.',
        observationContext: 'Lassaigne’s Sodium Fusion Extract Test for Nitrogen (Class XI Ch. 8).',
      },
    ],
  },
  {
    id: 'chromate-gold',
    label: 'Chromate Gold',
    formulaPreview: 'CrO₄²⁻',
    hex: '#D97706',
    accentBorder: '#B45309',
    items: [
      {
        id: 'cro4-yellow',
        name: 'Chromate–Dichromate pH-Switchable Gold',
        formulaLatex: '\\text{CrO}_4^{2-} \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}',
        swatchHex: '#D97706',
        secondaryHex: '#FBBF24',
        category: 'Oxometallate Ion',
        wingTag: 'WING IV · CLASS XII · d-BLOCK',
        electronicOrigin:
          'Tetrahedral Cr(VI) (3d⁰) exhibits oxygen-to-chromium Ligand-to-Metal Charge Transfer (LMCT) in the violet-blue region (~373 nm), appearing vibrant golden yellow.',
        equationLatex:
          '2\\text{CrO}_4^{2-}(\\text{Yellow, pH} > 7) + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}(\\text{Orange, pH} < 7) + \\text{H}_2\\text{O}',
        wavelengthNm: 'λ(abs) ≈ 373–440 nm (Violet-Blue)',
        curatorialNote:
          'Both tetrahedral CrO₄²⁻ and corner-sharing ditetrahedral Cr₂O₇²⁻ contain Cr in the exact same +6 oxidation state; their interconversion is purely a non-redox acid-base condensation.',
        observationContext: 'pH-Driven Equilibrium & BaCrO₄ / PbCrO₄ Precipitation Tests.',
      },
      {
        id: 'chi3-yellow',
        name: 'Triiodomethane (Iodoform Antiseptic Gold)',
        formulaLatex: '\\text{CHI}_3\\downarrow(\\text{Pale Yellow})',
        swatchHex: '#EAB308',
        secondaryHex: '#FDE047',
        category: 'Analytical Indicator',
        wingTag: 'WING IV · CLASS XII · ALDEHYDES & KETONES',
        electronicOrigin:
          'Crystalline pale-yellow precipitate formed by haloform cleavage of methyl ketones (R–COCH₃) or CH₃CH(OH)R alcohols.',
        equationLatex:
          '\\text{R–COCH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\longrightarrow \\text{CHI}_3\\downarrow + \\text{R–COONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}',
        wavelengthNm: 'Crystalline solid precipitate (m.p. 392 K)',
        curatorialNote:
          'Distinguishes ethanal (only aldehyde giving positive iodoform) and methyl ketones from other carbonyl isomers.',
        observationContext: 'Class XII Iodoform Distinction Test.',
      },
    ],
  },
  {
    id: 'phenolphthalein-magenta',
    label: 'Phenolphthalein Magenta',
    formulaPreview: 'In²⁻ (pH > 8.2)',
    hex: '#DB2777',
    accentBorder: '#BE185D',
    items: [
      {
        id: 'phen-quinonoid',
        name: 'Phenolphthalein Quinonoid Dianion',
        formulaLatex: '\\text{H}_2\\text{In (Colorless)} \\xrightarrow{2\\text{OH}^-} \\text{In}^{2-}(\\text{Magenta})',
        swatchHex: '#DB2777',
        secondaryHex: '#F472B6',
        category: 'Analytical Indicator',
        wingTag: 'WING II & III · CLASS X–XI · EQUILIBRIUM',
        electronicOrigin:
          'Above pH 8.2, deprotonation opens the colorless sp³ lactone ring into a planar conjugated quinonoid π-system that absorbs 553 nm green light.',
        equationLatex:
          '\\text{H}_2\\text{In}(\\text{pH} < 8.2) + 2\\text{OH}^- \\rightleftharpoons \\text{In}^{2-}(\\text{pH } 8.2\\text{–}10.0,\\;\\text{Magenta}) + 2\\text{H}_2\\text{O}',
        wavelengthNm: 'λ(abs) ≈ 553 nm (Green)',
        curatorialNote:
          'Ideal acid-base indicator for titrating weak acids (e.g., oxalic or acetic acid) against strong bases (NaOH) where the equivalence point lies in the alkaline region (pH ~ 8.8).',
        observationContext: 'Volumetric Acid-Base Titration Endpoint Detection.',
      },
    ],
  },
  {
    id: 'emerald-cr',
    label: 'Emerald',
    formulaPreview: 'Cr³⁺ / [Ni(H₂O)₆]²⁺',
    hex: '#047857',
    accentBorder: '#065F46',
    items: [
      {
        id: 'cr3-emerald',
        name: 'Hexaaquachromium(III) & Breathalyzer Reduction',
        formulaLatex: '[\\text{Cr(H}_2\\text{O)}_6]^{3+} \\quad (\\text{Cr}^{+3},\\; 3d^3)',
        swatchHex: '#047857',
        secondaryHex: '#10B981',
        category: 'Transition Complex',
        wingTag: 'WING IV · CLASS XII · d-BLOCK & ALCOHOLS',
        electronicOrigin:
          'Octahedral 3d³ (t₂g³) spin-allowed d–d transitions absorb both violet (~410 nm) and red (~575 nm) bands, transmitting a rich emerald-green window.',
        equationLatex:
          '\\text{Cr}_2\\text{O}_7^{2-}(\\text{Orange}) + 3\\text{C}_2\\text{H}_5\\text{OH} + 8\\text{H}^+ \\longrightarrow 2\\text{Cr}^{3+}(\\text{Emerald Green}) + 3\\text{CH}_3\\text{CHO} + 7\\text{H}_2\\text{O}',
        wavelengthNm: 'λ(trans) ≈ 510–535 nm (Emerald Window)',
        curatorialNote:
          'When orange acidified potassium dichromate oxidizes primary/secondary alcohols, SO₂, or H₂S, its reduction to Cr³⁺ produces an unmistakable emerald-green solution.',
        observationContext: 'Oxidation of Alcohols & Confirmatory Test for SO₂ Reducer.',
      },
    ],
  },
];
