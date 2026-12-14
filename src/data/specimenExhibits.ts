import { SpecimenExhibitMeta } from '../types/chemistry';

export const SPECIMEN_EXHIBITS: SpecimenExhibitMeta[] = [
  {
    id: 'mixtures-separation',
    number: '01',
    title: 'Mixtures, Colloids & Separation Lab',
    subtitle: 'Tyndall optical beam test (Solution vs Colloid vs Suspension), distillation & paper chromatography',
    wingTag: 'WING I · CLASS IX EXPLORATION',
    categoryTag: 'SEPARATION LAB',
    summary:
      'Shine a calibrated laser beam through true solutions, colloidal sols, and coarse suspensions to inspect Tyndall scattering, then switch to interactive distillation and paper chromatography with live Rf calculation.',
    formulaPreviewLatex: 'R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}, \\quad 1\\;\\text{nm} < d_{\\text{colloid}} < 1000\\;\\text{nm}',
  },
  {
    id: 'atom-isotope-builder',
    number: '02',
    title: 'Journey Inside the Atom & Isotope Builder',
    subtitle: 'Assemble protons, neutrons & electrons to visualize Bohr shells, valency, isotopes & isobars',
    wingTag: 'WING I & III · CLASS IX–XI',
    categoryTag: 'SUBATOMIC BUILDER',
    summary:
      'Construct custom atoms and ions by adjusting p⁺, n⁰, and e⁻ counts; inspect live K/L/M/N Bohr shells, calculate valency, and compare classic isotope and isobar pairs.',
    formulaPreviewLatex: 'Z = p^+, \\quad A = p^+ + n^0, \\quad N_{\\max}(n) = 2n^2',
  },
  {
    id: 'vsepr-3d',
    number: '03',
    title: '3D VSEPR Geometry & Hybridization Studio',
    subtitle: 'Interactive Three.js spatial orbitals from sp linear to sp³d² octahedral cages',
    wingTag: 'WING III · CLASS XI',
    categoryTag: '3D SPECIMEN',
    summary:
      'Rotate and explode 3D valence shell geometries (Linear, Trigonal Planar, Tetrahedral, Trigonal Bipyramidal, Octahedral) while inspecting hybrid orbital lobes and dipole cancellation.',
    formulaPreviewLatex: '\\text{Steric Number} = \\frac{1}{2}(V + M - C + A)',
  },
  {
    id: 'titration-lab',
    number: '04',
    title: 'Titration Curve & Indicator Lab',
    subtitle: 'Live pH equivalence curve with Phenolphthalein and Methyl Orange colorimetry',
    wingTag: 'WING II & III · CLASS X–XI',
    categoryTag: 'ANALYTICAL LAB',
    summary:
      'Add titrant drop-by-drop across acid-base systems, observe the steep equivalence point inflection, and watch the conical flask change indicator hue in real time.',
    formulaPreviewLatex: '\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Conjugate Base}]}{[\\text{Weak Acid}]}',
  },
  {
    id: 'galvanic-cell',
    number: '05',
    title: 'Galvanic Cell & Nernst Potential Simulator',
    subtitle: 'Selectable redox half-cells, live EMF calculation, and KNO₃ salt bridge flow',
    wingTag: 'WING IV · CLASS XII',
    categoryTag: 'ELECTROCHEMISTRY',
    summary:
      'Pair anode and cathode half-cells (Mg, Zn, Fe, Cu, Ag), adjust electrolyte molarities, and compute real-time non-standard cell potential via the Nernst equation.',
    formulaPreviewLatex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q',
  },
  {
    id: 'kinetics-arrhenius',
    number: '06',
    title: 'Chemical Kinetics & Arrhenius Energy Barrier',
    subtitle: 'Interactive activation energy Eₐ, temperature slider, and first-order decay curve',
    wingTag: 'WING IV · CLASS XII',
    categoryTag: 'REACTION DYNAMICS',
    summary:
      'Modulate temperature and introduce a positive catalyst to lower the transition-state barrier, observing exponential rate constant growth and half-life contraction.',
    formulaPreviewLatex: 'k = A \\cdot e^{-E_a / RT}, \\quad t_{1/2} = \\frac{0.693}{k}',
  },
  {
    id: 'le-chatelier',
    number: '07',
    title: "Le Chatelier's Equilibrium Balance",
    subtitle: 'Perturb temperature, pressure, and molar concentration to watch Qc chase Kc',
    wingTag: 'WING III · CLASS XI',
    categoryTag: 'THERMODYNAMIC EQUILIBRIUM',
    summary:
      'Apply thermal, baric (pressure), and concentration stress to the exothermic Haber-Bosch synthesis of ammonia and watch Qc shift against Kc.',
    formulaPreviewLatex: '\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad \\Delta H^\\circ = -92.4\\text{ kJ/mol}',
  },
  {
    id: 'cft-sn-explorer',
    number: '08',
    title: 'Crystal Field Splitting (Δₒ vs Δₜ) & SN1/SN2 Explorer',
    subtitle: 'Spectrochemical series ligand selector plus interactive SN1/SN2 stereochemical pathway SVG',
    wingTag: 'WING IV · CLASS XII',
    categoryTag: 'COORDINATION & ORGANIC',
    summary:
      'Switch seamlessly between octahedral/tetrahedral Crystal Field splitting (with Bohr Magneton calculator) and step-by-step SN2 Walden inversion vs SN1 carbocation racemization.',
    formulaPreviewLatex: '\\mu_s = \\sqrt{n(n+2)}\\;\\text{BM} \\quad | \\quad \\text{Rate}_{\\text{SN2}} = k[\\text{RX}][\\text{Nu}^-]',
  },
];
