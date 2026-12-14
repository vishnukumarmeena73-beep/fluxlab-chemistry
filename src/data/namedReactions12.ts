/**
 * ChemAtelier — Class XII Organic Chemistry Atlas
 * Top 25 CBSE Board Named Reactions & 15 Most-Repeated Board Conversions Playbook
 * Strict CBSE Board 2026–27 Syllabus (Ch 6–9 · 26 Marks High-Yield)
 */

export type NamedReactionChapterKey = 'ch6' | 'ch7' | 'ch8' | 'ch9';

export interface NamedReactionItem {
  id: string;
  index: string; // "01" .. "25"
  name: string;
  chapterKey: NamedReactionChapterKey;
  chapterId: 'c12-ch6' | 'c12-ch7' | 'c12-ch8' | 'c12-ch9';
  chapterNumber: number;
  chapterShort: string;
  chapterTitle: string;
  /** Reactants side for split active-recall display */
  reactantsLatex: string;
  /** Reagents & conditions displayed above/below arrow */
  reagentsLatex: string;
  /** Products side blurred when active recall is enabled */
  productsLatex: string;
  /** Full single-line equation for bookmarks and print export */
  equationLatex: string;
  /** Concise 1-line CBSE Board exam tip / examiner trap */
  examTip: string;
  /** Optional quick search keywords (no underscores/carets) */
  keywords: string[];
}

export interface ChapterFilterMeta {
  key: 'all' | NamedReactionChapterKey;
  label: string;
  count: number;
}

export const NAMED_REACTION_CHAPTER_FILTERS: ChapterFilterMeta[] = [
  { key: 'all', label: 'All (25)', count: 25 },
  { key: 'ch6', label: 'Ch 6 Haloalkanes (6)', count: 6 },
  { key: 'ch7', label: 'Ch 7 Alcohols & Phenols (5)', count: 5 },
  { key: 'ch8', label: 'Ch 8 Aldehydes & Acids (9)', count: 9 },
  { key: 'ch9', label: 'Ch 9 Amines (5)', count: 5 },
];

export const NAMED_REACTIONS_12: NamedReactionItem[] = [
  // =========================================================================
  // CH 6: HALOALKANES AND HALOARENES (6)
  // =========================================================================
  {
    id: 'named-rxn-01',
    index: '01',
    name: 'Finkelstein Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '\\text{R–X} + \\text{NaI}',
    reagentsLatex: '\\text{Dry acetone}',
    productsLatex: '\\text{R–I} + \\text{NaX}\\downarrow\\quad(\\text{X} = \\text{Cl, Br})',
    equationLatex:
      '\\text{R–X} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}} \\text{R–I} + \\text{NaX}\\downarrow\\ (\\text{X} = \\text{Cl, Br})',
    examTip:
      'Dry acetone precipitates NaCl or NaBr, driving the SN2 halogen exchange forward by Le Chatelier’s principle.',
    keywords: ['alkyl iodide', 'halogen exchange', 'NaI', 'dry acetone', 'SN2'],
  },
  {
    id: 'named-rxn-02',
    index: '02',
    name: 'Swarts Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '\\text{CH}_3\\text{–Br} + \\text{AgF}',
    reagentsLatex: '\\Delta',
    productsLatex: '\\text{CH}_3\\text{–F} + \\text{AgBr}\\downarrow',
    equationLatex:
      '\\text{CH}_3\\text{–Br} + \\text{AgF} \\xrightarrow{\\Delta} \\text{CH}_3\\text{–F} + \\text{AgBr}\\downarrow',
    examTip:
      'The best method for alkyl fluorides using metallic fluorides (AgF, Hg₂F₂, CoF₂, or SbF₃); direct fluorination is explosive.',
    keywords: ['alkyl fluoride', 'AgF', 'SbF3', 'halogen exchange'],
  },
  {
    id: 'named-rxn-03',
    index: '03',
    name: 'Sandmeyer Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '\\text{Ar–N}_2^+\\text{X}^-',
    reagentsLatex: '\\text{Cu}_2\\text{Cl}_2/\\text{HCl}\\text{ or }\\text{Cu}_2\\text{Br}_2/\\text{HBr}\\text{ or }\\text{CuCN/KCN}',
    productsLatex: '\\text{Ar–Cl / Ar–Br / Ar–CN} + \\text{N}_2\\uparrow',
    equationLatex:
      '\\text{Ar–N}_2^+\\text{X}^- \\xrightarrow{\\text{Cu}_2\\text{X}_2/\\text{HX}} \\text{Ar–X} + \\text{N}_2\\uparrow\\ (\\text{X} = \\text{Cl, Br, CN})',
    examTip:
      'For iodobenzene, simply shake diazonium salt with aqueous KI (no Cu₂I₂ needed); Cu powder/HCl is Gattermann, not Sandmeyer.',
    keywords: ['diazonium', 'chlorobenzene', 'bromobenzene', 'benzonitrile', 'Cu2Cl2', 'CuCN'],
  },
  {
    id: 'named-rxn-04',
    index: '04',
    name: 'Wurtz Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '2\\,\\text{R–X} + 2\\,\\text{Na}',
    reagentsLatex: '\\text{Dry ether}',
    productsLatex: '\\text{R–R} + 2\\,\\text{NaX}',
    equationLatex:
      '2\\,\\text{R–X} + 2\\,\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{R–R} + 2\\,\\text{NaX}',
    examTip:
      'Doubles the carbon chain to form symmetrical even-carbon alkanes; dry ether prevents violent reaction of sodium with moisture.',
    keywords: ['symmetrical alkane', 'sodium', 'dry ether', 'coupling', 'chain doubling'],
  },
  {
    id: 'named-rxn-05',
    index: '05',
    name: 'Wurtz–Fittig Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{–X} + \\text{R–X} + 2\\,\\text{Na}',
    reagentsLatex: '\\text{Dry ether}',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{–R} + 2\\,\\text{NaX}',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{–X} + \\text{R–X} + 2\\,\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_6\\text{H}_5\\text{–R} + 2\\,\\text{NaX}',
    examTip:
      'Couples one aryl halide with one alkyl halide to yield alkylarenes such as toluene (from chlorobenzene + methyl chloride).',
    keywords: ['aryl halide', 'alkyl halide', 'toluene', 'alkylbenzene', 'dry ether'],
  },
  {
    id: 'named-rxn-06',
    index: '06',
    name: 'Fittig Reaction',
    chapterKey: 'ch6',
    chapterId: 'c12-ch6',
    chapterNumber: 6,
    chapterShort: 'Ch 6 · Haloalkanes',
    chapterTitle: 'Haloalkanes and Haloarenes',
    reactantsLatex: '2\\,\\text{C}_6\\text{H}_5\\text{–X} + 2\\,\\text{Na}',
    reagentsLatex: '\\text{Dry ether}',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{–C}_6\\text{H}_5\\ (\\text{Diphenyl}) + 2\\,\\text{NaX}',
    equationLatex:
      '2\\,\\text{C}_6\\text{H}_5\\text{–X} + 2\\,\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{C}_6\\text{H}_5\\text{–C}_6\\text{H}_5 + 2\\,\\text{NaX}',
    examTip:
      'Couples two aryl halide molecules strictly in dry ether to give biphenyl (diphenyl); never confuse with Wurtz (two alkyl halides).',
    keywords: ['diphenyl', 'biphenyl', 'chlorobenzene', 'sodium', 'dry ether'],
  },

  // =========================================================================
  // CH 7: ALCOHOLS, PHENOLS AND ETHERS (5)
  // =========================================================================
  {
    id: 'named-rxn-07',
    index: '07',
    name: 'Hydroboration–Oxidation',
    chapterKey: 'ch7',
    chapterId: 'c12-ch7',
    chapterNumber: 7,
    chapterShort: 'Ch 7 · Alcohols & Phenols',
    chapterTitle: 'Alcohols, Phenols and Ethers',
    reactantsLatex: '3\\,\\text{CH}_3\\text{CH=CH}_2',
    reagentsLatex: '(1)\\ \\text{B}_2\\text{H}_6/\\text{THF}\\quad(2)\\ \\text{H}_2\\text{O}_2/\\text{OH}^-',
    productsLatex: '3\\,\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\ (\\text{Propan-1-ol})',
    equationLatex:
      '3\\,\\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{(1)\\ \\text{B}_2\\text{H}_6/\\text{THF},\\ (2)\\ \\text{H}_2\\text{O}_2/\\text{OH}^-} 3\\,\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}',
    examTip:
      'Adds water across unsymmetrical alkenes in an Anti-Markovnikov fashion without carbocation rearrangement — ideal for 1° alcohols.',
    keywords: ['anti-markovnikov', 'diborane', 'B2H6', 'H2O2', 'propan-1-ol', 'alkene'],
  },
  {
    id: 'named-rxn-08',
    index: '08',
    name: 'Cumene Process',
    chapterKey: 'ch7',
    chapterId: 'c12-ch7',
    chapterNumber: 7,
    chapterShort: 'Ch 7 · Alcohols & Phenols',
    chapterTitle: 'Alcohols, Phenols and Ethers',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2\\ (\\text{Cumene})',
    reagentsLatex: '(1)\\ \\text{O}_2,\\ 393\\text{ K}\\quad(2)\\ \\text{H}_3\\text{O}^+',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3\\ (\\text{Acetone})',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 \\xrightarrow{(1)\\ \\text{O}_2,\\ (2)\\ \\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3',
    examTip:
      'World’s chief industrial route to phenol via cumene hydroperoxide intermediate; Board questions frequently ask to name the valuable by-product (acetone).',
    keywords: ['phenol', 'acetone', 'isopropylbenzene', 'cumene hydroperoxide', 'industrial'],
  },
  {
    id: 'named-rxn-09',
    index: '09',
    name: 'Kolbe’s Reaction',
    chapterKey: 'ch7',
    chapterId: 'c12-ch7',
    chapterNumber: 7,
    chapterShort: 'Ch 7 · Alcohols & Phenols',
    chapterTitle: 'Alcohols, Phenols and Ethers',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{OH}',
    reagentsLatex: '(1)\\ \\text{NaOH}\\quad(2)\\ \\text{CO}_2,\\ 400\\text{ K},\\ 4\\text{–}7\\text{ atm}\\quad(3)\\ \\text{H}^+',
    productsLatex: 'o\\text{-HO–C}_6\\text{H}_4\\text{–COOH}\\ (\\text{Salicylic acid})',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{(1)\\ \\text{NaOH},\\ (2)\\ \\text{CO}_2,\\ (3)\\ \\text{H}^+} o\\text{-HO–C}_6\\text{H}_4\\text{–COOH}',
    examTip:
      'Phenoxide ion is far more reactive than phenol toward the weak electrophile CO₂; salicylic acid is the direct precursor to aspirin.',
    keywords: ['salicylic acid', '2-hydroxybenzoic acid', 'phenol', 'CO2', 'aspirin'],
  },
  {
    id: 'named-rxn-10',
    index: '10',
    name: 'Reimer–Tiemann Reaction',
    chapterKey: 'ch7',
    chapterId: 'c12-ch7',
    chapterNumber: 7,
    chapterShort: 'Ch 7 · Alcohols & Phenols',
    chapterTitle: 'Alcohols, Phenols and Ethers',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{OH}',
    reagentsLatex: '(1)\\ \\text{CHCl}_3 + \\text{aq. NaOH},\\ 340\\text{ K}\\quad(2)\\ \\text{H}^+',
    productsLatex: 'o\\text{-HO–C}_6\\text{H}_4\\text{–CHO}\\ (\\text{Salicylaldehyde})',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{(1)\\ \\text{CHCl}_3 + \\text{aq. NaOH},\\ (2)\\ \\text{H}^+} o\\text{-HO–C}_6\\text{H}_4\\text{–CHO}',
    examTip:
      'Attacking electrophile is neutral dichlorocarbene (:CCl₂); using CCl₄ instead of CHCl₃ gives salicylic acid instead of salicylaldehyde.',
    keywords: ['salicylaldehyde', '2-hydroxybenzaldehyde', 'CHCl3', 'dichlorocarbene', 'phenol'],
  },
  {
    id: 'named-rxn-11',
    index: '11',
    name: 'Williamson Ether Synthesis',
    chapterKey: 'ch7',
    chapterId: 'c12-ch7',
    chapterNumber: 7,
    chapterShort: 'Ch 7 · Alcohols & Phenols',
    chapterTitle: 'Alcohols, Phenols and Ethers',
    reactantsLatex: '\\text{R–X}\\ (1^\\circ) + \\text{R}^\\prime\\text{–O}^-\\text{Na}^+',
    reagentsLatex: '\\text{S}_\\text{N}2',
    productsLatex: '\\text{R–O–R}^\\prime + \\text{NaX}',
    equationLatex:
      '\\text{R–X}\\ (1^\\circ) + \\text{R}^\\prime\\text{–O}^-\\text{Na}^+ \\xrightarrow{\\text{S}_\\text{N}2} \\text{R–O–R}^\\prime + \\text{NaX}',
    examTip:
      'Alkyl halide MUST be 1°! To make tert-butyl methyl ether, use sodium tert-butoxide + CH₃Br; a 3° halide undergoes elimination to give alkene.',
    keywords: ['ether', 'alkoxide', 'SN2', 'tert-butyl methyl ether', 'elimination trap'],
  },

  // =========================================================================
  // CH 8: ALDEHYDES, KETONES AND CARBOXYLIC ACIDS (9)
  // =========================================================================
  {
    id: 'named-rxn-12',
    index: '12',
    name: 'Rosenmund Reduction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '\\text{R–COCl} + \\text{H}_2',
    reagentsLatex: '\\text{Pd–BaSO}_4\\ (\\text{S / quinoline})',
    productsLatex: '\\text{R–CHO} + \\text{HCl}',
    equationLatex:
      '\\text{R–COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd–BaSO}_4} \\text{R–CHO} + \\text{HCl}',
    examTip:
      'BaSO₄ (with trace S or quinoline) partially poisons Pd to stop reduction at the aldehyde; formaldehyde cannot be made because HCOCl is unstable.',
    keywords: ['acyl chloride', 'benzoyl chloride', 'benzaldehyde', 'Pd-BaSO4', 'poisoned catalyst'],
  },
  {
    id: 'named-rxn-13',
    index: '13',
    name: 'Stephen Reaction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '\\text{R–C}\\equiv\\text{N}',
    reagentsLatex: '(1)\\ \\text{SnCl}_2 + \\text{HCl}\\quad(2)\\ \\text{H}_3\\text{O}^+/\\Delta',
    productsLatex: '\\text{R–CHO}',
    equationLatex:
      '\\text{R–CN} \\xrightarrow{(1)\\ \\text{SnCl}_2 + \\text{HCl},\\ (2)\\ \\text{H}_3\\text{O}^+} \\text{R–CHO}',
    examTip:
      'Nitriles reduce first to an imine hydrochloride (R–CH=NH·HCl), which hydrolyses to an aldehyde; DIBAL-H is the modern selective alternative.',
    keywords: ['nitrile', 'cyanide', 'SnCl2', 'imine', 'aldehyde'],
  },
  {
    id: 'named-rxn-14',
    index: '14',
    name: 'Etard Reaction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{–CH}_3',
    reagentsLatex: '(1)\\ \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2\\quad(2)\\ \\text{H}_3\\text{O}^+',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{–CHO}\\ (\\text{Benzaldehyde})',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{(1)\\ \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2,\\ (2)\\ \\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{CHO}',
    examTip:
      'Chromyl chloride forms a brown chromium complex C₆H₅CH(OCrOHCl₂)₂ that stops oxidation cleanly at benzaldehyde without over-oxidation to benzoic acid.',
    keywords: ['toluene', 'benzaldehyde', 'chromyl chloride', 'CrO2Cl2', 'CS2'],
  },
  {
    id: 'named-rxn-15',
    index: '15',
    name: 'Gattermann–Koch Reaction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl}',
    reagentsLatex: '\\text{Anhyd. AlCl}_3 / \\text{CuCl}',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{–CHO}\\ (\\text{Benzaldehyde})',
    equationLatex:
      '\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{Anhyd. AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}',
    examTip:
      'Direct formylation of benzene via in-situ HCOCl (formyl cation HCO⁺); remember both Anhyd. AlCl₃ and CuCl are required for full Board marks.',
    keywords: ['benzene', 'benzaldehyde', 'CO', 'HCl', 'AlCl3', 'CuCl', 'formylation'],
  },
  {
    id: 'named-rxn-16',
    index: '16',
    name: 'Clemmensen Reduction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '>\\text{C=O}',
    reagentsLatex: '\\text{Zn–Hg / Conc. HCl}',
    productsLatex: '>\\text{CH}_2 + \\text{H}_2\\text{O}',
    equationLatex:
      '>\\text{C=O} \\xrightarrow{\\text{Zn–Hg / Conc. HCl}} >\\text{CH}_2 + \\text{H}_2\\text{O}',
    examTip:
      'Acidic deoxygenation of aldehydes/ketones directly to alkanes; avoid when acid-sensitive groups (like –OH or alkenes) are present in the molecule.',
    keywords: ['carbonyl to alkane', 'Zn-Hg', 'conc HCl', 'deoxygenation', 'acidic'],
  },
  {
    id: 'named-rxn-17',
    index: '17',
    name: 'Wolff–Kishner Reduction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '>\\text{C=O}',
    reagentsLatex: '(1)\\ \\text{NH}_2\\text{NH}_2\\quad(2)\\ \\text{KOH / Ethylene glycol},\\ \\Delta',
    productsLatex: '>\\text{CH}_2 + \\text{N}_2\\uparrow + \\text{H}_2\\text{O}',
    equationLatex:
      '>\\text{C=O} \\xrightarrow{(1)\\ \\text{NH}_2\\text{NH}_2,\\ (2)\\ \\text{KOH/Glycol},\\ \\Delta} >\\text{CH}_2 + \\text{N}_2\\uparrow + \\text{H}_2\\text{O}',
    examTip:
      'Basic alternative to Clemmensen reduction via a hydrazone intermediate — always choose this when acid-sensitive groups (e.g. –OH) must survive.',
    keywords: ['hydrazine', 'KOH', 'ethylene glycol', 'alkane', 'basic reduction'],
  },
  {
    id: 'named-rxn-18',
    index: '18',
    name: 'Aldol Condensation',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '2\\,\\text{CH}_3\\text{CHO}',
    reagentsLatex: '(1)\\ \\text{Dil. NaOH}\\quad(2)\\ \\Delta\\ (-\\text{H}_2\\text{O})',
    productsLatex: '\\text{CH}_3\\text{CH=CH–CHO}\\ (\\text{But-2-enal})',
    equationLatex:
      '2\\,\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH=CHCHO}',
    examTip:
      'Requires at least one α-hydrogen and DILUTE alkali; heating dehydrates the β-hydroxy aldehyde (aldol) to an α,β-unsaturated aldehyde.',
    keywords: ['alpha hydrogen', 'dilute NaOH', 'but-2-enal', 'beta-hydroxy', 'condensation'],
  },
  {
    id: 'named-rxn-19',
    index: '19',
    name: 'Cannizzaro Reaction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '2\\,\\text{HCHO} + \\text{Conc. NaOH}',
    reagentsLatex: '\\Delta',
    productsLatex: '\\text{CH}_3\\text{OH} + \\text{HCOO}^-\\text{Na}^+',
    equationLatex:
      '2\\,\\text{HCHO} + \\text{Conc. NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{OH} + \\text{HCOONa}',
    examTip:
      'Exclusive to aldehydes with NO α-hydrogen (HCHO, C₆H₅CHO, (CH₃)₃CCHO) in CONC. alkali — a classic disproportionation (one reduced, one oxidised).',
    keywords: ['no alpha hydrogen', 'conc NaOH', 'disproportionation', 'formaldehyde', 'benzaldehyde'],
  },
  {
    id: 'named-rxn-20',
    index: '20',
    name: 'Hell–Volhard–Zelinsky (HVZ) Reaction',
    chapterKey: 'ch8',
    chapterId: 'c12-ch8',
    chapterNumber: 8,
    chapterShort: 'Ch 8 · Aldehydes & Acids',
    chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
    reactantsLatex: '\\text{R–CH}_2\\text{COOH}',
    reagentsLatex: '(1)\\ \\text{X}_2 / \\text{Red P}\\quad(2)\\ \\text{H}_2\\text{O}',
    productsLatex: '\\text{R–CH(X)–COOH}\\quad(\\text{X} = \\text{Cl, Br})',
    equationLatex:
      '\\text{R–CH}_2\\text{COOH} \\xrightarrow{(1)\\ \\text{X}_2/\\text{Red P},\\ (2)\\ \\text{H}_2\\text{O}} \\text{R–CH(X)COOH}\\ (\\text{X} = \\text{Cl, Br})',
    examTip:
      'Selective α-halogenation of carboxylic acids possessing an α-H; formic acid (HCOOH) and benzoic acid (C₆H₅COOH) do NOT give HVZ.',
    keywords: ['alpha-halo acid', 'red phosphorus', 'carboxylic acid', 'Cl2', 'Br2'],
  },

  // =========================================================================
  // CH 9: AMINES (5)
  // =========================================================================
  {
    id: 'named-rxn-21',
    index: '21',
    name: 'Gabriel Phthalimide Synthesis',
    chapterKey: 'ch9',
    chapterId: 'c12-ch9',
    chapterNumber: 9,
    chapterShort: 'Ch 9 · Amines',
    chapterTitle: 'Amines',
    reactantsLatex: '\\text{Phthalimide}',
    reagentsLatex: '(1)\\ \\text{alc. KOH}\\quad(2)\\ \\text{R–X}\\ (1^\\circ)\\quad(3)\\ \\text{aq. NaOH}/\\Delta',
    productsLatex: '\\text{R–NH}_2\\ (\\text{Pure }1^\\circ\\text{ aliphatic}) + \\text{Sodium phthalate}',
    equationLatex:
      '\\text{Phthalimide} \\xrightarrow{(1)\\ \\text{KOH},\\ (2)\\ \\text{R–X},\\ (3)\\ \\text{aq. NaOH}} \\text{R–NH}_2\\ (1^\\circ\\text{ aliphatic})',
    examTip:
      'Aniline CANNOT be prepared by Gabriel synthesis because aryl halides do not undergo nucleophilic substitution (SN2) with the phthalimide anion.',
    keywords: ['primary aliphatic amine', 'phthalimide', 'no aniline', 'SN2'],
  },
  {
    id: 'named-rxn-22',
    index: '22',
    name: 'Hoffmann Bromamide Degradation',
    chapterKey: 'ch9',
    chapterId: 'c12-ch9',
    chapterNumber: 9,
    chapterShort: 'Ch 9 · Amines',
    chapterTitle: 'Amines',
    reactantsLatex: '\\text{R–CONH}_2 + \\text{Br}_2 + 4\\,\\text{NaOH}',
    reagentsLatex: '\\Delta',
    productsLatex: '\\text{R–NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\,\\text{NaBr} + 2\\,\\text{H}_2\\text{O}',
    equationLatex:
      '\\text{R–CONH}_2 + \\text{Br}_2 + 4\\,\\text{NaOH} \\xrightarrow{\\Delta} \\text{R–NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\,\\text{NaBr} + 2\\,\\text{H}_2\\text{O}',
    examTip:
      'Golden Step-Down (−1 C) reaction: eliminates the carbonyl carbon as carbonate, converting an amide cleanly into a 1° amine with one fewer carbon.',
    keywords: ['step-down', 'amide to amine', 'Br2', 'NaOH', 'one carbon less'],
  },
  {
    id: 'named-rxn-23',
    index: '23',
    name: 'Carbylamine Reaction (Isocyanide Test)',
    chapterKey: 'ch9',
    chapterId: 'c12-ch9',
    chapterNumber: 9,
    chapterShort: 'Ch 9 · Amines',
    chapterTitle: 'Amines',
    reactantsLatex: '\\text{R–NH}_2 + \\text{CHCl}_3 + 3\\,\\text{KOH}\\ (\\text{alc.})',
    reagentsLatex: '\\Delta',
    productsLatex: '\\text{R–NC}\\ (\\text{Foul-smelling}) + 3\\,\\text{KCl} + 3\\,\\text{H}_2\\text{O}',
    equationLatex:
      '\\text{R–NH}_2 + \\text{CHCl}_3 + 3\\,\\text{KOH} \\xrightarrow{\\Delta} \\text{R–NC} + 3\\,\\text{KCl} + 3\\,\\text{H}_2\\text{O}',
    examTip:
      'Distinguishing test given ONLY by primary (1°) amines (both aliphatic & aromatic); 2° and 3° amines do NOT respond.',
    keywords: ['isocyanide test', 'foul smell', 'primary amine test', 'CHCl3', 'alc KOH'],
  },
  {
    id: 'named-rxn-24',
    index: '24',
    name: 'Diazotisation',
    chapterKey: 'ch9',
    chapterId: 'c12-ch9',
    chapterNumber: 9,
    chapterShort: 'Ch 9 · Amines',
    chapterTitle: 'Amines',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl}',
    reagentsLatex: '273\\text{–}278\\text{ K}\\ (0\\text{–}5^\\circ\\text{C})',
    productsLatex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl} \\xrightarrow{273\\text{–}278\\text{ K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}',
    examTip:
      'Ice-cold 273–278 K is mandatory! Above 283 K, benzenediazonium chloride decomposes with water to phenol and N₂ gas.',
    keywords: ['benzenediazonium chloride', 'aniline', 'NaNO2', 'HCl', 'ice-cold', '273-278 K'],
  },
  {
    id: 'named-rxn-25',
    index: '25',
    name: 'Azo-Dye Coupling Reaction',
    chapterKey: 'ch9',
    chapterId: 'c12-ch9',
    chapterNumber: 9,
    chapterShort: 'Ch 9 · Amines',
    chapterTitle: 'Amines',
    reactantsLatex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH}',
    reagentsLatex: '\\text{OH}^-,\\ \\text{pH }9\\text{–}10,\\ 273\\text{–}278\\text{ K}',
    productsLatex: 'p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5\\ (\\text{Orange dye}) + \\text{Cl}^- + \\text{H}_2\\text{O}',
    equationLatex:
      '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-} p\\text{-HO–C}_6\\text{H}_4\\text{–N=N–C}_6\\text{H}_5\\ (\\text{Orange dye})',
    examTip:
      'Remember pH & colour: with phenol in mildly basic medium (pH 9–10) → ORANGE dye; with aniline in mildly acidic medium (pH 4–5) → YELLOW dye.',
    keywords: ['orange dye', 'yellow dye', 'p-hydroxyazobenzene', 'phenol', 'diazonium'],
  },
];

// ============================================================================
// TAB 2: 4 GOLDEN SHORTCUTS + 15 MOST-REPEATED CBSE BOARD CONVERSIONS PLAYBOOK
// ============================================================================

export type ConversionStrategyKey = 'step-up' | 'step-down' | 'aliphatic' | 'aromatic';

export interface GoldenShortcutItem {
  id: string;
  badge: string;
  title: string;
  formulaLatex: string;
  note: string;
}

export const GOLDEN_SHORTCUTS_12: GoldenShortcutItem[] = [
  {
    id: 'shortcut-step-up',
    badge: 'Step-Up (+1 C)',
    title: 'Cyanide Chain Extension',
    formulaLatex: '\\text{R–X} \\xrightarrow{\\text{alc. KCN}} \\text{R–CN}',
    note: 'Hydrolyse (H₃O⁺) to R–COOH or reduce (LiAlH₄ / Na–EtOH) to R–CH₂NH₂.',
  },
  {
    id: 'shortcut-step-down',
    badge: 'Step-Down (−1 C)',
    title: 'Hoffmann or Soda-Lime',
    formulaLatex: '\\text{R–CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{R–NH}_2',
    note: 'Or decarboxylate R–COONa with NaOH + CaO (Δ) to drop one carbon cleanly.',
  },
  {
    id: 'shortcut-aromatic',
    badge: 'Aromatic Gateway',
    title: 'Diazonium Master Hub',
    formulaLatex: '\\text{PhNH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl},\\ 0\\text{–}5^\\circ\\text{C}} \\text{PhN}_2^+\\text{Cl}^-',
    note: 'Unlocks –Cl, –Br, –CN, –I, –F, –OH, –H (H₃PO₂), and azo dyes in one step.',
  },
  {
    id: 'shortcut-pcc',
    badge: 'Selective Oxidation',
    title: 'Stop at Aldehyde',
    formulaLatex: '\\text{R–CH}_2\\text{OH} \\xrightarrow{\\text{PCC / CH}_2\\text{Cl}_2} \\text{R–CHO}',
    note: 'PCC oxidises 1° alcohols cleanly to aldehydes without over-oxidising to acids.',
  },
];

export interface ConversionFilterMeta {
  key: 'all' | ConversionStrategyKey;
  label: string;
  count: number;
}

export interface ConversionNode {
  compoundName: string;
  formulaLatex: string;
  /** Reagent arrow leading FROM this node TO the next node (undefined on final target node) */
  nextReagentLatex?: string;
  /** Short named-reaction tag on the arrow */
  nextStepTag?: string;
}

export interface BoardConversionItem {
  id: string;
  index: string; // "01" .. "15"
  fromName: string;
  toName: string;
  subtitle: string;
  strategies: ConversionStrategyKey[];
  strategyBadge: string;
  steps: ConversionNode[];
  examinerNote: string;
  /** Compact single-line LaTeX summary for bookmarking */
  summaryLatex: string;
}

export const BOARD_CONVERSIONS_12: BoardConversionItem[] = [
  {
    id: 'conv-01',
    index: '01',
    fromName: 'Ethanoic acid',
    toName: 'Methanamine',
    subtitle: 'Step-Down (−1 C) via Amide & Hoffmann Bromamide',
    strategies: ['step-down', 'aliphatic'],
    strategyBadge: 'Step-Down (−1 C)',
    steps: [
      {
        compoundName: 'Ethanoic acid',
        formulaLatex: '\\text{CH}_3\\text{COOH}',
        nextReagentLatex: '(1)\\ \\text{SOCl}_2\\quad(2)\\ \\text{NH}_3\\text{ (or }\\text{NH}_3/\\Delta)',
        nextStepTag: 'Amide Formation',
      },
      {
        compoundName: 'Ethanamide',
        formulaLatex: '\\text{CH}_3\\text{CONH}_2',
        nextReagentLatex: '\\text{Br}_2 + 4\\,\\text{NaOH},\\ \\Delta',
        nextStepTag: 'Hoffmann Bromamide',
      },
      {
        compoundName: 'Methanamine',
        formulaLatex: '\\text{CH}_3\\text{NH}_2',
      },
    ],
    examinerNote:
      'Classic 2-step CBSE Board favourite: convert the acid to an amide first, then apply Hoffmann bromamide degradation to lose 1 carbon.',
    summaryLatex:
      '\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3/\\Delta} \\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{CH}_3\\text{NH}_2',
  },
  {
    id: 'conv-02',
    index: '02',
    fromName: 'Methanamine',
    toName: 'Ethanamine',
    subtitle: 'Step-Up (+1 C) via Diazotisation, Halide & Cyanide Reduction',
    strategies: ['step-up', 'aliphatic'],
    strategyBadge: 'Step-Up (+1 C)',
    steps: [
      {
        compoundName: 'Methanamine',
        formulaLatex: '\\text{CH}_3\\text{NH}_2',
        nextReagentLatex: '\\text{HNO}_2\\ (\\text{NaNO}_2/\\text{HCl})',
        nextStepTag: 'Deamination',
      },
      {
        compoundName: 'Methanol',
        formulaLatex: '\\text{CH}_3\\text{OH}',
        nextReagentLatex: '\\text{PCl}_5\\text{ (or }\\text{SOCl}_2)',
        nextStepTag: 'Chlorination',
      },
      {
        compoundName: 'Chloromethane',
        formulaLatex: '\\text{CH}_3\\text{Cl}',
        nextReagentLatex: '\\text{alc. KCN}',
        nextStepTag: '+1 C Cyanide',
      },
      {
        compoundName: 'Ethanenitrile',
        formulaLatex: '\\text{CH}_3\\text{CN}',
        nextReagentLatex: '\\text{H}_2/\\text{Ni}\\text{ (or }\\text{LiAlH}_4)',
        nextStepTag: 'Reduction',
      },
      {
        compoundName: 'Ethanamine',
        formulaLatex: '\\text{CH}_3\\text{CH}_2\\text{NH}_2',
      },
    ],
    examinerNote:
      'Use alc. KCN (not AgCN, which yields isocyanide!) to extend the chain cleanly by one carbon before reducing the nitrile.',
    summaryLatex:
      '\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{HNO}_2} \\text{CH}_3\\text{OH} \\xrightarrow{\\text{SOCl}_2} \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2',
  },
  {
    id: 'conv-03',
    index: '03',
    fromName: 'Propene',
    toName: 'Propan-1-ol',
    subtitle: 'Anti-Markovnikov Hydration via Hydroboration–Oxidation',
    strategies: ['aliphatic'],
    strategyBadge: 'Anti-Markovnikov',
    steps: [
      {
        compoundName: 'Propene',
        formulaLatex: '\\text{CH}_3\\text{CH=CH}_2',
        nextReagentLatex: '(1)\\ \\text{B}_2\\text{H}_6/\\text{THF}\\quad(2)\\ \\text{H}_2\\text{O}_2/\\text{OH}^-',
        nextStepTag: 'Hydroboration–Oxidation',
      },
      {
        compoundName: 'Propan-1-ol',
        formulaLatex: '\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}',
      },
    ],
    examinerNote:
      'One-pot direct route; alternate 2-step path is HBr/Peroxide (1-bromopropane) followed by aq. KOH. Never use dil. H₂SO₄ (gives propan-2-ol).',
    summaryLatex:
      '\\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{(1)\\ \\text{B}_2\\text{H}_6,\\ (2)\\ \\text{H}_2\\text{O}_2/\\text{OH}^-} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}',
  },
  {
    id: 'conv-04',
    index: '04',
    fromName: '1-Bromopropane',
    toName: '2-Bromopropane',
    subtitle: 'Position Shift via Elimination + Markovnikov Addition',
    strategies: ['aliphatic'],
    strategyBadge: 'Aliphatic Shift',
    steps: [
      {
        compoundName: '1-Bromopropane',
        formulaLatex: '\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}',
        nextReagentLatex: '\\text{alc. KOH},\\ \\Delta',
        nextStepTag: 'Dehydrohalogenation',
      },
      {
        compoundName: 'Propene',
        formulaLatex: '\\text{CH}_3\\text{CH=CH}_2',
        nextReagentLatex: '\\text{HBr}\\ (\\text{no peroxide})',
        nextStepTag: 'Markovnikov Addn.',
      },
      {
        compoundName: '2-Bromopropane',
        formulaLatex: '\\text{CH}_3\\text{CH(Br)CH}_3',
      },
    ],
    examinerNote:
      'Always write “alc. KOH” (elimination), never “aq. KOH” (substitution); omit peroxide in Step 2 so Br attaches to C-2.',
    summaryLatex:
      '\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{alc. KOH},\\ \\Delta} \\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{\\text{HBr}} \\text{CH}_3\\text{CH(Br)CH}_3',
  },
  {
    id: 'conv-05',
    index: '05',
    fromName: 'Ethanol',
    toName: 'But-2-enal',
    subtitle: 'Chain Doubling via PCC Oxidation + Aldol Condensation',
    strategies: ['step-up', 'aliphatic'],
    strategyBadge: 'PCC + Aldol',
    steps: [
      {
        compoundName: 'Ethanol',
        formulaLatex: '\\text{CH}_3\\text{CH}_2\\text{OH}',
        nextReagentLatex: '\\text{PCC / CH}_2\\text{Cl}_2\\text{ (or }\\text{Cu}/573\\text{ K})',
        nextStepTag: 'Controlled Oxidn.',
      },
      {
        compoundName: 'Ethanal',
        formulaLatex: '2\\,\\text{CH}_3\\text{CHO}',
        nextReagentLatex: '\\text{Dil. NaOH}',
        nextStepTag: 'Aldol Addition',
      },
      {
        compoundName: '3-Hydroxybutanal',
        formulaLatex: '\\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO}',
        nextReagentLatex: '\\Delta\\ (-\\text{H}_2\\text{O})',
        nextStepTag: 'Dehydration',
      },
      {
        compoundName: 'But-2-enal',
        formulaLatex: '\\text{CH}_3\\text{CH=CH–CHO}',
      },
    ],
    examinerNote:
      'Asked repeatedly in CBSE 3-mark conversions: PCC stops ethanol at ethanal, and dil. NaOH + heat builds the 4-carbon α,β-unsaturated aldehyde.',
    summaryLatex:
      '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{PCC}} \\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Dil. NaOH},\\ \\Delta} \\text{CH}_3\\text{CH=CHCHO}',
  },
  {
    id: 'conv-06',
    index: '06',
    fromName: 'Propanone',
    toName: 'Propene',
    subtitle: 'Ketone Reduction + Acid-Catalysed Dehydration',
    strategies: ['aliphatic'],
    strategyBadge: 'Aliphatic',
    steps: [
      {
        compoundName: 'Propanone',
        formulaLatex: '\\text{CH}_3\\text{COCH}_3',
        nextReagentLatex: '\\text{NaBH}_4\\text{ (or }\\text{LiAlH}_4)',
        nextStepTag: 'Reduction',
      },
      {
        compoundName: 'Propan-2-ol',
        formulaLatex: '\\text{CH}_3\\text{CH(OH)CH}_3',
        nextReagentLatex: '\\text{Conc. H}_2\\text{SO}_4,\\ 443\\text{ K}',
        nextStepTag: 'Dehydration',
      },
      {
        compoundName: 'Propene',
        formulaLatex: '\\text{CH}_3\\text{CH=CH}_2',
      },
    ],
    examinerNote:
      'Mention the temperature (443 K) with Conc. H₂SO₄ — lower temperatures (413 K) favour ether formation for 1° alcohols.',
    summaryLatex:
      '\\text{CH}_3\\text{COCH}_3 \\xrightarrow{\\text{NaBH}_4} \\text{CH}_3\\text{CH(OH)CH}_3 \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_3\\text{CH=CH}_2',
  },
  {
    id: 'conv-07',
    index: '07',
    fromName: 'Benzoic acid',
    toName: 'Benzaldehyde',
    subtitle: 'Acyl Chloride Formation + Rosenmund Reduction',
    strategies: ['aromatic'],
    strategyBadge: 'Aromatic',
    steps: [
      {
        compoundName: 'Benzoic acid',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{COOH}',
        nextReagentLatex: '\\text{SOCl}_2\\ (\\text{or }\\text{PCl}_5)',
        nextStepTag: 'Acyl Chloride',
      },
      {
        compoundName: 'Benzoyl chloride',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{COCl}',
        nextReagentLatex: '\\text{H}_2 / \\text{Pd–BaSO}_4',
        nextStepTag: 'Rosenmund Redn.',
      },
      {
        compoundName: 'Benzaldehyde',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CHO}',
      },
    ],
    examinerNote:
      'Carboxylic acids cannot be reduced directly to aldehydes with LiAlH₄ (overshoots to alcohol); SOCl₂ + Rosenmund is the crisp 2-step Board answer.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{SOCl}_2} \\text{C}_6\\text{H}_5\\text{COCl} \\xrightarrow{\\text{H}_2/\\text{Pd–BaSO}_4} \\text{C}_6\\text{H}_5\\text{CHO}',
  },
  {
    id: 'conv-08',
    index: '08',
    fromName: 'Benzoic acid',
    toName: 'Aniline',
    subtitle: 'Aromatic Step-Down (−1 C) via Benzamide & Hoffmann',
    strategies: ['step-down', 'aromatic'],
    strategyBadge: 'Step-Down (−1 C)',
    steps: [
      {
        compoundName: 'Benzoic acid',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{COOH}',
        nextReagentLatex: '\\text{NH}_3,\\ \\Delta\\ (\\text{or }\\text{SOCl}_2\\text{ then }\\text{NH}_3)',
        nextStepTag: 'Amide Formation',
      },
      {
        compoundName: 'Benzamide',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CONH}_2',
        nextReagentLatex: '\\text{Br}_2 + 4\\,\\text{NaOH},\\ \\Delta',
        nextStepTag: 'Hoffmann Bromamide',
      },
      {
        compoundName: 'Aniline',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NH}_2',
      },
    ],
    examinerNote:
      'Aromatic mirror of Conversion 01: benzamide drops the carbonyl carbon under Br₂/NaOH to give aniline directly.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{NH}_3/\\Delta} \\text{C}_6\\text{H}_5\\text{CONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{C}_6\\text{H}_5\\text{NH}_2',
  },
  {
    id: 'conv-09',
    index: '09',
    fromName: 'Aniline',
    toName: '1,3,5-Tribromobenzene',
    subtitle: 'Exhaustive Bromination + Diazotisation + Deamination',
    strategies: ['aromatic'],
    strategyBadge: 'Aromatic Hub',
    steps: [
      {
        compoundName: 'Aniline',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NH}_2',
        nextReagentLatex: '3\\,\\text{Br}_2 / \\text{H}_2\\text{O}',
        nextStepTag: 'Tribromination',
      },
      {
        compoundName: '2,4,6-Tribromoaniline',
        formulaLatex: '2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{NH}_2',
        nextReagentLatex: '\\text{NaNO}_2/\\text{HCl},\\ 273\\text{–}278\\text{ K}',
        nextStepTag: 'Diazotisation',
      },
      {
        compoundName: 'Tribromodiazonium salt',
        formulaLatex: '2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{N}_2^+\\text{Cl}^-',
        nextReagentLatex: '\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}\\ (\\text{or }\\text{C}_2\\text{H}_5\\text{OH})',
        nextStepTag: 'Deamination',
      },
      {
        compoundName: '1,3,5-Tribromobenzene',
        formulaLatex: '1,3,5\\text{-Br}_3\\text{C}_6\\text{H}_3',
      },
    ],
    examinerNote:
      'Use –NH₂ as a temporary activating director to install all three Br atoms, then erase –NH₂ cleanly via diazotisation + H₃PO₂.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} 2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl}} \\xrightarrow{\\text{H}_3\\text{PO}_2} 1,3,5\\text{-Br}_3\\text{C}_6\\text{H}_3',
  },
  {
    id: 'conv-10',
    index: '10',
    fromName: 'Aniline',
    toName: 'p-Bromoaniline',
    subtitle: 'Protection by Acetylation + Monobromination + Hydrolysis',
    strategies: ['aromatic'],
    strategyBadge: 'Protection Trick',
    steps: [
      {
        compoundName: 'Aniline',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NH}_2',
        nextReagentLatex: '(\\text{CH}_3\\text{CO})_2\\text{O} / \\text{Pyridine}',
        nextStepTag: 'Acetylation',
      },
      {
        compoundName: 'Acetanilide',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NHCOCH}_3',
        nextReagentLatex: '\\text{Br}_2 / \\text{CH}_3\\text{COOH}',
        nextStepTag: 'Para-Bromination',
      },
      {
        compoundName: 'p-Bromoacetanilide',
        formulaLatex: 'p\\text{-Br–C}_6\\text{H}_4\\text{–NHCOCH}_3',
        nextReagentLatex: '\\text{H}_3\\text{O}^+\\text{ or }\\text{OH}^-/\\Delta',
        nextStepTag: 'Hydrolysis',
      },
      {
        compoundName: 'p-Bromoaniline',
        formulaLatex: 'p\\text{-Br–C}_6\\text{H}_4\\text{–NH}_2',
      },
    ],
    examinerNote:
      'Acetylation reduces the activating power of –NH₂ (lone pair delocalises into C=O) and sterically shields ortho sites to give p-bromoaniline cleanly.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{Br}_2/\\text{AcOH}} \\xrightarrow{\\text{H}_3\\text{O}^+} p\\text{-Br–C}_6\\text{H}_4\\text{NH}_2',
  },
  {
    id: 'conv-11',
    index: '11',
    fromName: 'Nitrobenzene',
    toName: 'Benzoic acid',
    subtitle: 'Aromatic Step-Up (+1 C) via Diazonium & Sandmeyer Cyanide',
    strategies: ['step-up', 'aromatic'],
    strategyBadge: 'Step-Up (+1 C)',
    steps: [
      {
        compoundName: 'Nitrobenzene',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NO}_2',
        nextReagentLatex: '\\text{Fe / HCl}\\ (\\text{or }\\text{Sn/HCl})',
        nextStepTag: 'Reduction',
      },
      {
        compoundName: 'Aniline',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{NH}_2',
        nextReagentLatex: '\\text{NaNO}_2/\\text{HCl},\\ 273\\text{–}278\\text{ K}',
        nextStepTag: 'Diazotisation',
      },
      {
        compoundName: 'Benzenediazonium chloride',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-',
        nextReagentLatex: '\\text{CuCN / KCN}',
        nextStepTag: 'Sandmeyer (+1 C)',
      },
      {
        compoundName: 'Benzonitrile',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CN}',
        nextReagentLatex: '\\text{H}_3\\text{O}^+,\\ \\Delta',
        nextStepTag: 'Complete Hydrolysis',
      },
      {
        compoundName: 'Benzoic acid',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{COOH}',
      },
    ],
    examinerNote:
      'The ultimate Class XII multi-chapter chain (Ch 9 → Ch 6 → Ch 8): remember CuCN/KCN introduces the extra carbon onto the benzene ring.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Fe/HCl}} \\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN}} \\text{C}_6\\text{H}_5\\text{CN} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}',
  },
  {
    id: 'conv-12',
    index: '12',
    fromName: 'Phenol',
    toName: 'Aspirin',
    subtitle: 'Kolbe’s Reaction + Phenolic Acetylation',
    strategies: ['aromatic'],
    strategyBadge: 'Aromatic',
    steps: [
      {
        compoundName: 'Phenol',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{OH}',
        nextReagentLatex: '(1)\\ \\text{NaOH}\\quad(2)\\ \\text{CO}_2,\\ 400\\text{ K}\\quad(3)\\ \\text{H}^+',
        nextStepTag: 'Kolbe’s Reaction',
      },
      {
        compoundName: 'Salicylic acid',
        formulaLatex: 'o\\text{-HO–C}_6\\text{H}_4\\text{–COOH}',
        nextReagentLatex: '(\\text{CH}_3\\text{CO})_2\\text{O} / \\text{H}^+',
        nextStepTag: 'Acetylation',
      },
      {
        compoundName: 'Aspirin (2-Acetoxybenzoic acid)',
        formulaLatex: 'o\\text{-CH}_3\\text{COO–C}_6\\text{H}_4\\text{–COOH}',
      },
    ],
    examinerNote:
      'Acetylation occurs strictly at the phenolic –OH group (not –COOH) to yield acetylsalicylic acid (aspirin) plus CH₃COOH.',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{Kolbe}} o\\text{-HO–C}_6\\text{H}_4\\text{COOH} \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{H}^+} o\\text{-CH}_3\\text{COO–C}_6\\text{H}_4\\text{COOH}',
  },
  {
    id: 'conv-13',
    index: '13',
    fromName: 'Chlorobenzene',
    toName: 'p-Nitrophenol',
    subtitle: 'Nitration + Activated Nucleophilic Substitution',
    strategies: ['aromatic'],
    strategyBadge: 'Aromatic',
    steps: [
      {
        compoundName: 'Chlorobenzene',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{Cl}',
        nextReagentLatex: '\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4',
        nextStepTag: 'Nitration',
      },
      {
        compoundName: '1-Chloro-4-nitrobenzene',
        formulaLatex: 'p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–Cl}',
        nextReagentLatex: '(1)\\ \\text{aq. NaOH},\\ 443\\text{ K}\\quad(2)\\ \\text{H}^+',
        nextStepTag: 'Hydrolysis',
      },
      {
        compoundName: 'p-Nitrophenol',
        formulaLatex: 'p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–OH}',
      },
    ],
    examinerNote:
      'The electron-withdrawing –NO₂ group at the para position lowers the hydrolysis temperature sharply from 623 K (Dow’s process) down to 443 K!',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{Cl} \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4} p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{Cl} \\xrightarrow{(1)\\ \\text{NaOH},\\ 443\\text{ K},\\ (2)\\ \\text{H}^+} p\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{OH}',
  },
  {
    id: 'conv-14',
    index: '14',
    fromName: 'Benzene',
    toName: 'm-Nitroacetophenone',
    subtitle: 'Order of Substitution: Friedel–Crafts Acylation First, Then Nitration',
    strategies: ['aromatic'],
    strategyBadge: 'Order-of-Steps Trap',
    steps: [
      {
        compoundName: 'Benzene',
        formulaLatex: '\\text{C}_6\\text{H}_6',
        nextReagentLatex: '\\text{CH}_3\\text{COCl} / \\text{Anhyd. AlCl}_3',
        nextStepTag: 'Friedel–Crafts Acylation',
      },
      {
        compoundName: 'Acetophenone',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{COCH}_3',
        nextReagentLatex: '\\text{Conc. HNO}_3 + \\text{Conc. H}_2\\text{SO}_4',
        nextStepTag: 'Meta-Nitration',
      },
      {
        compoundName: 'm-Nitroacetophenone',
        formulaLatex: 'm\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–COCH}_3',
      },
    ],
    examinerNote:
      'NEVER nitrate first! Nitrobenzene is too deactivated to undergo Friedel–Crafts acylation; install the meta-directing –COCH₃ group first.',
    summaryLatex:
      '\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{CH}_3\\text{COCl/AlCl}_3} \\text{C}_6\\text{H}_5\\text{COCH}_3 \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4} m\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{COCH}_3',
  },
  {
    id: 'conv-15',
    index: '15',
    fromName: 'Toluene',
    toName: 'Benzyl alcohol',
    subtitle: 'Free-Radical Side-Chain Chlorination + SN2 Hydrolysis',
    strategies: ['aromatic'],
    strategyBadge: 'Side-Chain Route',
    steps: [
      {
        compoundName: 'Toluene',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CH}_3',
        nextReagentLatex: '\\text{Cl}_2 / h\\nu\\ (383\\text{ K})',
        nextStepTag: 'Side-Chain Cl₂',
      },
      {
        compoundName: 'Benzyl chloride',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}',
        nextReagentLatex: '\\text{aq. KOH (or aq. NaOH)},\\ \\Delta',
        nextStepTag: 'Hydrolysis',
      },
      {
        compoundName: 'Benzyl alcohol',
        formulaLatex: '\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}',
      },
    ],
    examinerNote:
      'Use Cl₂ in sunlight (hν), NOT Cl₂/FeCl₃ (which chlorinates the benzene ring instead of the methyl side chain).',
    summaryLatex:
      '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{Cl}_2/h\\nu} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} \\xrightarrow{\\text{aq. KOH}} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}',
  },
];

export const CONVERSION_STRATEGY_FILTERS: ConversionFilterMeta[] = [
  { key: 'all', label: 'All (15)', count: BOARD_CONVERSIONS_12.length },
  {
    key: 'step-up',
    label: 'Step-Up (+1 C)',
    count: BOARD_CONVERSIONS_12.filter((c) => c.strategies.includes('step-up')).length,
  },
  {
    key: 'step-down',
    label: 'Step-Down (−1 C)',
    count: BOARD_CONVERSIONS_12.filter((c) => c.strategies.includes('step-down')).length,
  },
  {
    key: 'aliphatic',
    label: 'Aliphatic',
    count: BOARD_CONVERSIONS_12.filter((c) => c.strategies.includes('aliphatic')).length,
  },
  {
    key: 'aromatic',
    label: 'Aromatic',
    count: BOARD_CONVERSIONS_12.filter((c) => c.strategies.includes('aromatic')).length,
  },
];
