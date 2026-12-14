export type ElementCategory =
  | 'Alkali Metal'
  | 'Alkaline Earth Metal'
  | 'Transition Metal'
  | 'Post-Transition Metal'
  | 'Metalloid'
  | 'Reactive Nonmetal'
  | 'Halogen'
  | 'Noble Gas'
  | 'Lanthanoid'
  | 'Actinoid';

export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  period: number;
  group: number; // 1-18, or 0 for f-block
  block: 's' | 'p' | 'd' | 'f';
  category: ElementCategory;
  config: string;
  oxidationStates: string;
  electronegativity: number | null;
  radiusPm: number;
  ionizationKj: number;
  uses: string;
}

// Compact tuple builder for all 118 IUPAC elements
const RAW_ELEMENTS: [
  number,
  string,
  string,
  number,
  number,
  number,
  's' | 'p' | 'd' | 'f',
  ElementCategory,
  string,
  string,
  number | null,
  number,
  number,
  string
][] = [
  [1, 'H', 'Hydrogen', 1.008, 1, 1, 's', 'Reactive Nonmetal', '1s¹', '-1, +1', 2.2, 53, 1312, 'Haber ammonia synthesis, rocket fuel, H₂–O₂ fuel cells.'],
  [2, 'He', 'Helium', 4.0026, 1, 18, 's', 'Noble Gas', '1s²', '0', null, 31, 2372, 'Cryogenic MRI superconducting magnets, deep-sea diving breathing gas.'],
  [3, 'Li', 'Lithium', 6.94, 2, 1, 's', 'Alkali Metal', '[He] 2s¹', '+1', 0.98, 167, 520, 'Rechargeable Li-ion batteries (LiCoO₂), aerospace alloys.'],
  [4, 'Be', 'Beryllium', 9.0122, 2, 2, 's', 'Alkaline Earth Metal', '[He] 2s²', '+2', 1.57, 112, 899, 'X-ray tube windows, James Webb Space Telescope mirrors.'],
  [5, 'B', 'Boron', 10.81, 2, 13, 'p', 'Metalloid', '[He] 2s² 2p¹', '+3', 2.04, 87, 801, 'Borosilicate laboratory glassware (Pyrex), nuclear control rods.'],
  [6, 'C', 'Carbon', 12.011, 2, 14, 'p', 'Reactive Nonmetal', '[He] 2s² 2p²', '-4 to +4', 2.55, 67, 1086, 'Organic backbone of life, graphite electrodes, diamond abrasives, C₆₀.'],
  [7, 'N', 'Nitrogen', 14.007, 2, 15, 'p', 'Reactive Nonmetal', '[He] 2s² 2p³', '-3 to +5', 3.04, 56, 1402, 'Fertilizers (NH₃, urea), inert cryo-preservation (liquid N₂ at 77 K).'],
  [8, 'O', 'Oxygen', 15.999, 2, 16, 'p', 'Reactive Nonmetal', '[He] 2s² 2p⁴', '-2, -1', 3.44, 48, 1314, 'Cellular respiration, steelmaking basic oxygen furnaces, oxidizer.'],
  [9, 'F', 'Fluorine', 18.998, 2, 17, 'p', 'Halogen', '[He] 2s² 2p⁵', '-1', 3.98, 42, 1681, 'PTFE (Teflon) fluoropolymers, UF₆ isotope enrichment, dental enamel protection.'],
  [10, 'Ne', 'Neon', 20.18, 2, 18, 'p', 'Noble Gas', '[He] 2s² 2p⁶', '0', null, 38, 2081, 'High-voltage discharge signs, He–Ne optical lasers.'],
  [11, 'Na', 'Sodium', 22.99, 3, 1, 's', 'Alkali Metal', '[Ne] 3s¹', '+1', 0.93, 190, 496, 'Chlor-alkali NaOH/Na₂CO₃ industry, sodium vapor street lamps, nerve impulse potential.'],
  [12, 'Mg', 'Magnesium', 24.305, 3, 2, 's', 'Alkaline Earth Metal', '[Ne] 3s²', '+2', 1.31, 145, 738, 'Chlorophyll coordination center, Grignard reagents (RMgX), lightweight alloys.'],
  [13, 'Al', 'Aluminium', 26.982, 3, 13, 'p', 'Post-Transition Metal', '[Ne] 3s² 3p¹', '+3', 1.61, 118, 577, 'Aircraft airframes, high-voltage power lines, thermite welding.'],
  [14, 'Si', 'Silicon', 28.085, 3, 14, 'p', 'Metalloid', '[Ne] 3s² 3p²', '-4, +4', 1.9, 111, 786, 'CMOS semiconductor microchips, photovoltaic solar cells, silicones.'],
  [15, 'P', 'Phosphorus', 30.974, 3, 15, 'p', 'Reactive Nonmetal', '[Ne] 3s² 3p³', '-3, +3, +5', 2.19, 98, 1012, 'DNA/RNA sugar-phosphate backbone, ATP bioenergetics, safety matches.'],
  [16, 'S', 'Sulfur', 32.06, 3, 16, 'p', 'Reactive Nonmetal', '[Ne] 3s² 3p⁴', '-2, +4, +6', 2.58, 88, 1000, 'Contact-process H₂SO₄ manufacturing, rubber vulcanization, disulfide protein bridges.'],
  [17, 'Cl', 'Chlorine', 35.45, 3, 17, 'p', 'Halogen', '[Ne] 3s² 3p⁵', '-1, +1, +3, +5, +7', 3.16, 79, 1251, 'Water sterilization, PVC polymers, bleaching powder (CaOCl₂).'],
  [18, 'Ar', 'Argon', 39.948, 3, 18, 'p', 'Noble Gas', '[Ne] 3s² 3p⁶', '0', null, 71, 1521, 'Inert shielding atmosphere for TIG arc welding and high-temperature metallurgy.'],
  [19, 'K', 'Potassium', 39.098, 4, 1, 's', 'Alkali Metal', '[Ar] 4s¹', '+1', 0.82, 243, 419, 'NPK agricultural fertilizers, KMnO₄/K₂Cr₂O₇ oxidants, Na⁺/K⁺ ATPase pump.'],
  [20, 'Ca', 'Calcium', 40.078, 4, 2, 's', 'Alkaline Earth Metal', '[Ar] 4s²', '+2', 1.0, 194, 590, 'Hydroxyapatite bone matrix, Portland cement, Plaster of Paris.'],
  [21, 'Sc', 'Scandium', 44.956, 4, 3, 'd', 'Transition Metal', '[Ar] 3d¹ 4s²', '+3', 1.36, 184, 633, 'High-strength Al–Sc aerospace frames, stadium metal-halide lamps.'],
  [22, 'Ti', 'Titanium', 47.867, 4, 4, 'd', 'Transition Metal', '[Ar] 3d² 4s²', '+2, +3, +4', 1.54, 176, 659, 'Ziegler-Natta TiCl₄ polymerization catalyst, biocompatible surgical implants, TiO₂ pigment.'],
  [23, 'V', 'Vanadium', 50.942, 4, 5, 'd', 'Transition Metal', '[Ar] 3d³ 4s²', '+2, +3, +4, +5', 1.63, 171, 651, 'V₂O₅ catalyst in Contact Process (SO₂ → SO₃), ferrovanadium tool steel.'],
  [24, 'Cr', 'Chromium', 51.996, 4, 6, 'd', 'Transition Metal', '[Ar] 3d⁵ 4s¹', '+2, +3, +6', 1.66, 166, 653, 'Stainless steel passivation, electroplating, K₂Cr₂O₇ volumetric standard.'],
  [25, 'Mn', 'Manganese', 54.938, 4, 7, 'd', 'Transition Metal', '[Ar] 3d⁵ 4s²', '+2 to +7', 1.55, 161, 717, 'KMnO₄ analytical oxidant, MnO₂ Leclanché dry cells, railway track Hadfield steel.'],
  [26, 'Fe', 'Iron', 55.845, 4, 8, 'd', 'Transition Metal', '[Ar] 3d⁶ 4s²', '+2, +3', 1.83, 156, 762, 'Hemoglobin oxygen transport, Haber-Bosch finely divided catalyst, structural steel.'],
  [27, 'Co', 'Cobalt', 58.933, 4, 9, 'd', 'Transition Metal', '[Ar] 3d⁷ 4s²', '+2, +3', 1.88, 152, 760, 'Vitamin B₁₂ (cyanocobalamin), LiCoO₂ battery cathodes, Co-60 radiotherapy.'],
  [28, 'Ni', 'Nickel', 58.693, 4, 10, 'd', 'Transition Metal', '[Ar] 3d⁸ 4s²', '+2, +3', 1.91, 149, 737, 'Catalytic hydrogenation of vegetable oils, Mond process [Ni(CO)₄] refining, Nichrome coils.'],
  [29, 'Cu', 'Copper', 63.546, 4, 11, 'd', 'Transition Metal', '[Ar] 3d¹⁰ 4s¹', '+1, +2', 1.9, 145, 745, 'Electrical wiring, Fehling’s reagent, brass (Cu-Zn) and bronze (Cu-Sn) alloys.'],
  [30, 'Zn', 'Zinc', 65.38, 4, 12, 'd', 'Transition Metal', '[Ar] 3d¹⁰ 4s²', '+2', 1.65, 142, 906, 'Galvanization of iron, Daniell cell anode, Clemmensen Zn-Hg reduction.'],
  [31, 'Ga', 'Gallium', 69.723, 4, 13, 'p', 'Post-Transition Metal', '[Ar] 3d¹⁰ 4s² 4p¹', '+3', 1.81, 136, 579, 'Mendeleev’s Eka-Aluminium; GaAs/GaN blue & white LEDs, high-temp thermometers.'],
  [32, 'Ge', 'Germanium', 72.63, 4, 14, 'p', 'Metalloid', '[Ar] 3d¹⁰ 4s² 4p²', '+2, +4', 2.01, 125, 762, 'Mendeleev’s Eka-Silicon; fiber-optic cores and infrared night-vision optics.'],
  [33, 'As', 'Arsenic', 74.922, 4, 15, 'p', 'Metalloid', '[Ar] 3d¹⁰ 4s² 4p³', '-3, +3, +5', 2.18, 114, 947, 'n-type semiconductor doping, GaAs solar cells.'],
  [34, 'Se', 'Selenium', 78.971, 4, 16, 'p', 'Reactive Nonmetal', '[Ar] 3d¹⁰ 4s² 4p⁴', '-2, +4, +6', 2.55, 103, 941, 'Photoconductive xerography drums, glutathione peroxidase antioxidant enzyme.'],
  [35, 'Br', 'Bromine', 79.904, 4, 17, 'p', 'Halogen', '[Ar] 3d¹⁰ 4s² 4p⁵', '-1, +1, +5', 2.96, 94, 1140, 'Red-brown liquid nonmetal; bromine-water unsaturation test, AgBr photography.'],
  [36, 'Kr', 'Krypton', 83.798, 4, 18, 'p', 'Noble Gas', '[Ar] 3d¹⁰ 4s² 4p⁶', '0, +2', 3.0, 88, 1351, 'KrF excimer photolithography lasers, high-speed photography flash tubes.'],
  [37, 'Rb', 'Rubidium', 85.468, 5, 1, 's', 'Alkali Metal', '[Kr] 5s¹', '+1', 0.82, 265, 403, 'Rubidium atomic clocks, laser cooling Bose-Einstein condensates.'],
  [38, 'Sr', 'Strontium', 87.62, 5, 2, 's', 'Alkaline Earth Metal', '[Kr] 5s²', '+2', 0.95, 219, 549, 'Crimson-red pyrotechnic flame tests (650–680 nm), ferrite magnets.'],
  [39, 'Y', 'Yttrium', 88.906, 5, 3, 'd', 'Transition Metal', '[Kr] 4d¹ 5s²', '+3', 1.22, 212, 600, 'Nd:YAG surgical lasers, YBCO high-temperature superconductors.'],
  [40, 'Zr', 'Zirconium', 91.224, 5, 4, 'd', 'Transition Metal', '[Kr] 4d² 5s²', '+4', 1.33, 206, 640, 'Nuclear reactor fuel rod cladding (low neutron capture), cubic zirconia.'],
  [41, 'Nb', 'Niobium', 92.906, 5, 5, 'd', 'Transition Metal', '[Kr] 4d⁴ 5s¹', '+5', 1.6, 198, 652, 'Nb–Ti superconducting magnets in particle accelerators, pipeline microalloyed steel.'],
  [42, 'Mo', 'Molybdenum', 95.95, 5, 6, 'd', 'Transition Metal', '[Kr] 4d⁵ 5s¹', '+4, +6', 2.16, 190, 684, 'Promoter for Fe catalyst in Haber ammonia synthesis, nitrogenase enzyme cofactor.'],
  [43, 'Tc', 'Technetium', 98, 5, 7, 'd', 'Transition Metal', '[Kr] 4d⁵ 5s²', '+4, +7', 1.9, 183, 702, 'First artificially synthesized element; Tc-99m medical nuclear imaging tracer.'],
  [44, 'Ru', 'Ruthenium', 101.07, 5, 8, 'd', 'Transition Metal', '[Kr] 4d⁷ 5s¹', '+3, +4, +8', 2.2, 178, 710, 'Grubbs olefin metathesis catalysts, wear-resistant electrical contacts.'],
  [45, 'Rh', 'Rhodium', 102.91, 5, 9, 'd', 'Transition Metal', '[Kr] 4d⁸ 5s¹', '+1, +3', 2.28, 173, 720, 'Wilkinson’s homogeneous hydrogenation catalyst [(Ph₃P)₃RhCl], three-way catalytic converters.'],
  [46, 'Pd', 'Palladium', 106.42, 5, 10, 'd', 'Transition Metal', '[Kr] 4d¹⁰', '+2, +4', 2.2, 169, 804, 'Rosenmund reduction (Pd/BaSO₄), Wacker process, Suzuki cross-coupling.'],
  [47, 'Ag', 'Silver', 107.87, 5, 11, 'd', 'Transition Metal', '[Kr] 4d¹⁰ 5s¹', '+1', 1.93, 165, 731, 'Highest electrical/thermal conductivity metal; Tollens’ reagent [Ag(NH₃)₂]⁺.'],
  [48, 'Cd', 'Cadmium', 112.41, 5, 12, 'd', 'Transition Metal', '[Kr] 4d¹⁰ 5s²', '+2', 1.69, 161, 868, 'Ni–Cd rechargeable cells, quantum dot nanocrystal displays.'],
  [49, 'In', 'Indium', 114.82, 5, 13, 'p', 'Post-Transition Metal', '[Kr] 4d¹⁰ 5s² 5p¹', '+3', 1.78, 156, 558, 'Indium Tin Oxide (ITO) transparent conductive touchscreens.'],
  [50, 'Sn', 'Tin', 118.71, 5, 14, 'p', 'Post-Transition Metal', '[Kr] 4d¹⁰ 5s² 5p²', '+2, +4', 1.96, 145, 709, 'Stephen reduction (SnCl₂/HCl), nitrobenzene reduction (Sn/HCl), solder and bronze.'],
  [51, 'Sb', 'Antimony', 121.76, 5, 15, 'p', 'Metalloid', '[Kr] 4d¹⁰ 5s² 5p³', '-3, +3, +5', 2.05, 133, 834, 'Lead-acid battery grid hardener, flame-retardant antimony trioxide.'],
  [52, 'Te', 'Tellurium', 127.6, 5, 16, 'p', 'Metalloid', '[Kr] 4d¹⁰ 5s² 5p⁴', '-2, +4, +6', 2.1, 123, 869, 'CdTe thin-film solar panels, thermoelectric cooling modules.'],
  [53, 'I', 'Iodine', 126.9, 5, 17, 'p', 'Halogen', '[Kr] 4d¹⁰ 5s² 5p⁵', '-1, +1, +5, +7', 2.66, 115, 1008, 'Thyroxine hormone synthesis, iodoform test (CHI₃), tincture of iodine antiseptic.'],
  [54, 'Xe', 'Xenon', 131.29, 5, 18, 'p', 'Noble Gas', '[Kr] 4d¹⁰ 5s² 5p⁶', '0, +2, +4, +6, +8', 2.6, 108, 1170, 'Bartlett’s noble gas fluorides (XeF₂, XeF₄, XeF₆), spacecraft ion thrusters.'],
  [55, 'Cs', 'Caesium', 132.91, 6, 1, 's', 'Alkali Metal', '[Xe] 6s¹', '+1', 0.79, 298, 376, 'SI second definition (Cs-133 hyperfine transition), photoelectric cells.'],
  [56, 'Ba', 'Barium', 137.33, 6, 2, 's', 'Alkaline Earth Metal', '[Xe] 6s²', '+2', 0.89, 253, 503, 'BaSO₄ X-ray gastrointestinal radiocontrast meal, apple-green flame emission.'],
  [57, 'La', 'Lanthanum', 138.91, 6, 3, 'd', 'Lanthanoid', '[Xe] 5d¹ 6s²', '+3', 1.1, 195, 538, 'High-refractive-index camera lenses, NiMH hybrid battery anodes.'],
  [58, 'Ce', 'Cerium', 140.12, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹ 5d¹ 6s²', '+3, +4', 1.12, 185, 534, 'Ce⁴⁺ oxidizing reagent in volumetric analysis, Mischmetal lighter flints.'],
  [59, 'Pr', 'Praseodymium', 140.91, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f³ 6s²', '+3', 1.13, 247, 527, 'Didymium glass blower goggles, high-strength aircraft engine magnets.'],
  [60, 'Nd', 'Neodymium', 144.24, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁴ 6s²', '+3', 1.14, 206, 533, 'Nd₂Fe₁₄B permanent magnets in EV motors and wind turbines, Nd:YAG lasers.'],
  [61, 'Pm', 'Promethium', 145, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁵ 6s²', '+3', 1.13, 205, 540, 'Radioactive lanthanoid used in miniature nuclear beta-voltaic batteries.'],
  [62, 'Sm', 'Samarium', 150.36, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁶ 6s²', '+2, +3', 1.17, 238, 545, 'SmCo₅ high-temperature permanent magnets, SmI₂ single-electron reductant.'],
  [63, 'Eu', 'Europium', 151.96, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁷ 6s²', '+2, +3', 1.2, 231, 547, 'Half-filled 4f⁷ stability; anti-counterfeiting euro banknote red/blue phosphors.'],
  [64, 'Gd', 'Gadolinium', 157.25, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁷ 5d¹ 6s²', '+3', 1.2, 233, 593, 'Paramagnetic 4f⁷ MRI contrast chelates, neutron radiography shields.'],
  [65, 'Tb', 'Terbium', 158.93, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f⁹ 6s²', '+3, +4', 1.2, 225, 566, 'Green trichromatic display phosphors, Terfenol-D magnetostrictive actuators.'],
  [66, 'Dy', 'Dysprosium', 162.5, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹⁰ 6s²', '+3', 1.22, 228, 573, 'Thermal demagnetization stabilizer in EV traction magnets.'],
  [67, 'Ho', 'Holmium', 164.93, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹¹ 6s²', '+3', 1.23, 226, 581, 'Highest magnetic permeability of any element; magnetic pole pieces.'],
  [68, 'Er', 'Erbium', 167.26, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹² 6s²', '+3', 1.24, 226, 589, 'Erbium-doped fiber amplifiers (EDFAs) for transoceanic internet cables.'],
  [69, 'Tm', 'Thulium', 168.93, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹³ 6s²', '+2, +3', 1.25, 222, 597, 'Portable medical X-ray sources, surgical thulium fiber lasers.'],
  [70, 'Yb', 'Ytterbium', 173.05, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹⁴ 6s²', '+2, +3', 1.1, 222, 603, 'Full 4f¹⁴ subshell; optical lattice atomic clocks with 10⁻¹⁸ precision.'],
  [71, 'Lu', 'Lutetium', 174.97, 6, 0, 'f', 'Lanthanoid', '[Xe] 4f¹⁴ 5d¹ 6s²', '+3', 1.27, 217, 524, 'Culmination of Lanthanoid Contraction; Lu-177 targeted cancer therapy.'],
  [72, 'Hf', 'Hafnium', 178.49, 6, 4, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d² 6s²', '+4', 1.3, 208, 659, 'Nearly identical radius to Zr (159 vs 160 pm) due to lanthanoid contraction; high-k gate dielectric HfO₂.'],
  [73, 'Ta', 'Tantalum', 180.95, 6, 5, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d³ 6s²', '+5', 1.5, 200, 761, 'High-capacitance smartphone capacitors, acid-impervious chemical equipment.'],
  [74, 'W', 'Tungsten', 183.84, 6, 6, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d⁴ 6s²', '+4, +6', 2.36, 193, 770, 'Highest melting point metal (3695 K); tungsten carbide (WC) cutting drills.'],
  [75, 'Re', 'Rhenium', 186.21, 6, 7, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d⁵ 6s²', '+4, +7', 1.9, 188, 760, 'Pt–Re catalytic reforming for high-octane lead-free gasoline, jet turbine blades.'],
  [76, 'Os', 'Osmium', 190.23, 6, 8, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d⁶ 6s²', '+4, +8', 2.2, 185, 840, 'Densest natural element (22.59 g/cm³); OsO₄ syn-dihydroxylation of alkenes.'],
  [77, 'Ir', 'Iridium', 192.22, 6, 9, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d⁷ 6s²', '+3, +4', 2.2, 180, 880, 'Cativa acetic acid carbonylation catalyst, K-Pg asteroid boundary marker.'],
  [78, 'Pt', 'Platinum', 195.08, 6, 10, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d⁹ 6s¹', '+2, +4', 2.28, 177, 870, 'Standard Hydrogen Electrode (SHE), Cisplatin cis-[Pt(NH₃)₂Cl₂] anti-tumor drug, Ostwald HNO₃ catalyst.'],
  [79, 'Au', 'Gold', 196.97, 6, 11, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', '+1, +3', 2.54, 174, 890, 'Rutherford alpha-scattering foil, cyanide leaching [Au(CN)₂]⁻, non-tarnishing micro-contacts.'],
  [80, 'Hg', 'Mercury', 200.59, 6, 12, 'd', 'Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s²', '+1, +2', 2.0, 171, 1007, 'Only liquid metal at 298 K; mercury-cell amalgams, barometers, calomel reference electrode.'],
  [81, 'Tl', 'Thallium', 204.38, 6, 13, 'p', 'Post-Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', '+1, +3', 1.62, 156, 589, 'Classic example of Inert Pair Effect (+1 state more stable than +3).'],
  [82, 'Pb', 'Lead', 207.2, 6, 14, 'p', 'Post-Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', '+2, +4', 2.33, 154, 716, 'Lead-storage automobile batteries (Pb/PbO₂ in 38% H₂SO₄), radiation shielding.'],
  [83, 'Bi', 'Bismuth', 208.98, 6, 15, 'p', 'Post-Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', '+3, +5', 2.02, 143, 703, 'Strong diamagnetism, non-toxic gastrointestinal pharmaceuticals, low-melting alloys.'],
  [84, 'Po', 'Polonium', 209, 6, 16, 'p', 'Post-Transition Metal', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', '+2, +4', 2.0, 135, 812, 'Discovered by Marie and Pierre Curie (1898); alpha-particle anti-static brushes.'],
  [85, 'At', 'Astatine', 210, 6, 17, 'p', 'Halogen', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', '-1, +1', 2.2, 127, 899, 'Rarest naturally occurring halogen; At-211 targeted alpha immunotherapy.'],
  [86, 'Rn', 'Radon', 222, 6, 18, 'p', 'Noble Gas', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', '0, +2', 2.2, 120, 1037, 'Radioactive noble gas generated by natural Uranium-238 decay chains.'],
  [87, 'Fr', 'Francium', 223, 7, 1, 's', 'Alkali Metal', '[Rn] 7s¹', '+1', 0.7, 348, 380, 'Short-lived radioactive alkali metal (t₁/₂ = 22 min); parity violation atomic spectroscopy.'],
  [88, 'Ra', 'Radium', 226, 7, 2, 's', 'Alkaline Earth Metal', '[Rn] 7s²', '+2', 0.9, 283, 509, 'Isolated by the Curies from pitchblende; historical brachytherapy source.'],
  [89, 'Ac', 'Actinium', 227, 7, 3, 'd', 'Actinoid', '[Rn] 6d¹ 7s²', '+3', 1.1, 195, 499, 'Archetype of the 5f Actinoid series; Ac-225 targeted oncology alpha generator.'],
  [90, 'Th', 'Thorium', 232.04, 7, 0, 'f', 'Actinoid', '[Rn] 6d² 7s²', '+4', 1.3, 180, 587, 'Abundant in Indian monazite sands; fertile nuclear fuel breeding U-233.'],
  [91, 'Pa', 'Protactinium', 231.04, 7, 0, 'f', 'Actinoid', '[Rn] 5f² 6d¹ 7s²', '+4, +5', 1.5, 180, 568, 'Radiometric dating of marine sediments via Pa-231 / Th-230 ratios.'],
  [92, 'U', 'Uranium', 238.03, 7, 0, 'f', 'Actinoid', '[Rn] 5f³ 6d¹ 7s²', '+3, +4, +5, +6', 1.38, 175, 598, 'U-235 fissile nuclear reactor fuel, uranyl (UO₂²⁺) fluorescent glass.'],
  [93, 'Np', 'Neptunium', 237, 7, 0, 'f', 'Actinoid', '[Rn] 5f⁴ 6d¹ 7s²', '+3 to +7', 1.36, 175, 605, 'Exhibits oxidation states up to +7; precursor for Pu-238 spacecraft RTGs.'],
  [94, 'Pu', 'Plutonium', 244, 7, 0, 'f', 'Actinoid', '[Rn] 5f⁶ 7s²', '+3 to +7', 1.28, 175, 585, 'Pu-238 radioisotope thermoelectric generators powering Voyager & Mars rovers.'],
  [95, 'Am', 'Americium', 243, 7, 0, 'f', 'Actinoid', '[Rn] 5f⁷ 7s²', '+3, +4', 1.3, 175, 578, 'Half-filled 5f⁷; Am-241 ionization chamber household smoke detectors.'],
  [96, 'Cm', 'Curium', 247, 7, 0, 'f', 'Actinoid', '[Rn] 5f⁷ 6d¹ 7s²', '+3', 1.3, 176, 581, 'Named after Marie & Pierre Curie; Alpha Particle X-ray Spectrometers on Mars rovers.'],
  [97, 'Bk', 'Berkelium', 247, 7, 0, 'f', 'Actinoid', '[Rn] 5f⁹ 7s²', '+3, +4', 1.3, 176, 601, 'Target nuclide used to synthesize superheavy element Tennessine (Z=117).'],
  [98, 'Cf', 'Californium', 251, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹⁰ 7s²', '+3', 1.3, 176, 608, 'Cf-252 intense spontaneous fission neutron source for reactor startup.'],
  [99, 'Es', 'Einsteinium', 252, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹¹ 7s²', '+3', 1.3, 176, 619, 'Named after Albert Einstein; studied for relativistic actinoid contraction.'],
  [100, 'Fm', 'Fermium', 257, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹² 7s²', '+2, +3', 1.3, 176, 627, 'Named after Enrico Fermi; heaviest element reachable by neutron bombardment.'],
  [101, 'Md', 'Mendelevium', 258, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹³ 7s²', '+2, +3', 1.3, 176, 635, 'Named in honor of Dmitri Mendeleev ( IUPAC Unnilunium, Z=101).'],
  [102, 'No', 'Nobelium', 259, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹⁴ 7s²', '+2, +3', 1.3, 176, 642, 'Full 5f¹⁴ subshell makes +2 oxidation state (No²⁺) unusually stable in water.'],
  [103, 'Lr', 'Lawrencium', 266, 7, 0, 'f', 'Actinoid', '[Rn] 5f¹⁴ 7s² 7p¹', '+3', 1.3, 176, 470, 'Final actinoid element completing the 5f inner transition block.'],
  [104, 'Rf', 'Rutherfordium', 267, 7, 4, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d² 7s²', '+4', null, 150, 580, 'Named after Ernest Rutherford; 6d transition homolog of Hafnium.'],
  [105, 'Db', 'Dubnium', 268, 7, 5, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d³ 7s²', '+5', null, 149, 665, 'Transactinide Group 5 element named after Joint Institute for Nuclear Research, Dubna.'],
  [106, 'Sg', 'Seaborgium', 269, 7, 6, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁴ 7s²', '+6', null, 148, 757, 'Named after Glenn T. Seaborg; forms volatile hexacarbonyl [Sg(CO)₆].'],
  [107, 'Bh', 'Bohrium', 270, 7, 7, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁵ 7s²', '+7', null, 147, 740, 'Named after Niels Bohr; Group 7 congener of Manganese and Rhenium.'],
  [108, 'Hs', 'Hassium', 277, 7, 8, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁶ 7s²', '+8', null, 146, 730, 'Group 8 element forming volatile tetroxide HsO₄ analogous to OsO₄.'],
  [109, 'Mt', 'Meitnerium', 278, 7, 9, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁷ 7s²', '+3', null, 145, 800, 'Named in honor of physicist Lise Meitner, co-discoverer of nuclear fission.'],
  [110, 'Ds', 'Darmstadtium', 281, 7, 10, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁸ 7s²', '+2, +4', null, 144, 960, 'Superheavy Group 10 congener of Platinum synthesized at GSI Darmstadt.'],
  [111, 'Rg', 'Roentgenium', 282, 7, 11, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d⁹ 7s²', '+3', null, 143, 1020, 'Named after Wilhelm Conrad Röntgen, discoverer of X-rays.'],
  [112, 'Cn', 'Copernicium', 285, 7, 12, 'd', 'Transition Metal', '[Rn] 5f¹⁴ 6d¹⁰ 7s²', '+2', null, 142, 1155, 'Closed-shell 6d¹⁰ 7s² relativistic volatile metal named after Nicolaus Copernicus.'],
  [113, 'Nh', 'Nihonium', 286, 7, 13, 'p', 'Post-Transition Metal', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', '+1', null, 140, 704, 'Synthesized at RIKEN in Japan; first Asian-discovered element (Ununtrium).'],
  [114, 'Fl', 'Flerovium', 289, 7, 14, 'p', 'Post-Transition Metal', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', '+2', null, 140, 823, 'Superheavy Group 14 congener of Lead exhibiting strong relativistic 7s² stabilization.'],
  [115, 'Mc', 'Moscovium', 290, 7, 15, 'p', 'Post-Transition Metal', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', '+1, +3', null, 140, 538, 'Superheavy Group 15 pnicogen (IUPAC temporary name Ununpentium).'],
  [116, 'Lv', 'Livermorium', 293, 7, 16, 'p', 'Post-Transition Metal', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', '+2', null, 140, 663, 'Group 16 superheavy chalcogen congener of Polonium.'],
  [117, 'Ts', 'Tennessine', 294, 7, 17, 'p', 'Halogen', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', '-1, +1', null, 138, 742, 'Superheavy Group 17 halogen synthesized using Berkelium-249 targets.'],
  [118, 'Og', 'Oganesson', 294, 7, 18, 'p', 'Noble Gas', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', '0, +2, +4', null, 136, 860, 'Completes Period 7; named after Yuri Oganessian (IUPAC systematic name Ununoctium).'],
];

export const PERIODIC_ELEMENTS: PeriodicElement[] = RAW_ELEMENTS.map(
  ([z, symbol, name, mass, period, group, block, category, config, oxidationStates, electronegativity, radiusPm, ionizationKj, uses]) => ({
    z,
    symbol,
    name,
    mass,
    period,
    group,
    block,
    category,
    config,
    oxidationStates,
    electronegativity,
    radiusPm,
    ionizationKj,
    uses,
  })
);
