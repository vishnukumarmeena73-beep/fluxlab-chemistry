export type ClassId = '9' | '10' | '11' | '12';

export type SpecimenId =
  | 'mixtures-separation'
  | 'atom-isotope-builder'
  | 'vsepr-3d'
  | 'titration-lab'
  | 'galvanic-cell'
  | 'kinetics-arrhenius'
  | 'le-chatelier'
  | 'cft-sn-explorer';

export interface ConfusedTermPair {
  termA: string;
  termB: string;
  distinction: string;
}

export interface DeepDiveDrawer {
  title: string;
  tag: string;
  explanation: string;
  equations: string[];
  keyTakeaway: string;
}

export interface NcertSolution {
  id: string;
  questionNumber: string;
  badgeTag?: string;
  question: string;
  solutionSteps: string[];
  equation?: string;
}

export interface CompetencyQuestion {
  id: string;
  code: string;
  questionType?:
    | 'Assertion–Reason'
    | 'Give Reason'
    | 'Case-Based'
    | 'Board Numerical'
    | 'Activity / Colour-Change'
    | 'Redox Identification'
    | 'Chlor-Alkali Identification'
    | 'Salt Identification'
    | 'Thermite & Metallurgy'
    | 'Reactivity Deduction'
    | 'IUPAC & Structure'
    | 'Organic Identification'
    | 'Separation Selection'
    | 'Concentration Numerical'
    | 'Ion Configuration'
    | 'Observation Matching'
    | 'Element Identification'
    | 'CBQ';
  marks?: number;
  scenario: string;
  question: string;
  stepByStepAnalysis: string[];
  finalAnswer: string;
  equation?: string;
}

export interface EditorialDefinitionPlacard {
  label?: string;
  title: string;
  body: string;
  equation?: string;
  variableLegend?: { symbol: string; meaning: string; unit?: string }[];
}

export interface EditorialGiveReasonCallout {
  marksLabel?: string;
  question: string;
  points: string[];
}

export interface EditorialExamTrap {
  title: string;
  warning: string;
  equations?: { label: string; latex: string }[];
}

export interface EditorialFormulaCard {
  heading?: string;
  items: {
    label: string;
    latex: string;
    units?: string;
    note?: string;
  }[];
  variableLegend?: { symbol: string; meaning: string; unit?: string }[];
}

export interface EditorialMiniCard {
  badge?: string;
  title: string;
  body: string;
  highlight?: string;
}

export interface ChapterNoteSection {
  heading: string;
  prose: string[];
  definitionPlacards?: EditorialDefinitionPlacard[];
  formulaCards?: EditorialFormulaCard[];
  equations?: {
    label: string;
    latex: string;
  }[];
  tables?: ShortNoteTable[];
  miniCards?: {
    heading?: string;
    columns?: 2 | 3 | 4;
    items: EditorialMiniCard[];
  };
  giveReasonCallouts?: EditorialGiveReasonCallout[];
  examTraps?: EditorialExamTrap[];
  keyTerms?: {
    term: string;
    definition: string;
  }[];
}

export interface ShortNoteTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface NcertActivityHighlight {
  activityNumber: string;
  title: string;
  observation: string;
  latex?: string;
}

export interface ChapterShortNotes {
  examLabel: string;
  tabLabel?: string;
  boardStyle?: boolean;
  snapshot: string[];
  definitions: {
    term: string;
    text: string;
    latex?: string;
  }[];
  formulas: {
    label: string;
    latex: string;
    note?: string;
    observableChange?: string;
  }[];
  ncertActivities?: NcertActivityHighlight[];
  comparisonTable: ShortNoteTable;
  extraTables?: ShortNoteTable[];
  examPointers: {
    title: string;
    detail: string;
    latex?: string;
  }[];
}

export type MacroMicroDiagramKey =
  | 'salt-dissolution-micro'
  | 'alum-coagulation-micro'
  | 'gold-foil-micro'
  | 'chlorine-isotopes-micro'
  | 'sealed-flask-conservation-micro'
  | 'ionic-vs-covalent-micro';

export interface MacroMicroFigure {
  id: string;
  figureNumber: string;
  macroTitle: string;
  macroContext: string;
  macroObservation: string;
  microTitle: string;
  microCaption: string;
  diagramKey: MacroMicroDiagramKey;
  legendItems: {
    color: '#C2410C' | '#1D4ED8' | '#64748B';
    label: string;
  }[];
}

export interface InquiryFlipCard {
  id: string;
  promptNumber: string;
  question: string;
  contextTag: string;
  answer: string;
  cbseKeywords: string;
}

export interface ContrastComparison {
  id: string;
  leftTitle: string;
  rightTitle: string;
  leftPoints: string[];
  rightPoints: string[];
  examTakeaway: string;
}

export interface MasteryCheckQuestion {
  id: string;
  category: 'Assertion–Reason' | 'Case-Based' | 'Formula / Numerical' | 'Conceptual';
  prompt: string;
  assertion?: string;
  reason?: string;
  caseContext?: string;
  options: string[];
  correctIndex: number;
  explanation: string[];
  equationLatex?: string;
}

export interface ChapterData {
  id: string;
  classId: ClassId;
  wingLabel: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  accessionCode: string;
  linkedSpecimenId: SpecimenId;
  diagramType:
    | 'chromatography-tyndall'
    | 'bohr-rutherford'
    | 'law-conservation'
    | 'redox-Types'
    | 'ph-spectrum'
    | 'electrolytic-refining'
    | 'carbon-allotropes'
    | 'mole-stoichiometry'
    | 'quantum-numbers'
    | 'periodic-trends'
    | 'molecular-orbital'
    | 'enthalpy-cycle'
    | 'equilibrium-ice'
    | 'electrochemical-redox'
    | 'hyperconjugation-inductive'
    | 'aromatic-electrophilic'
    | 'raoult-vapor'
    | 'galvanic-cell-diagram'
    | 'activation-barrier'
    | 'lanthanoid-contraction'
    | 'werner-octahedral'
    | 'nucleophilic-substitution'
    | 'phenol-acidity'
    | 'nucleophilic-addition-carbonyl'
    | 'amine-basicity-diazonium'
    | 'glucose-pyranose';
  curatorialLead: string;
  headerMeta?: string[];
  examModeLabel?: string;
  sections: ChapterNoteSection[];
  confusedTermPairs?: ConfusedTermPair[];
  examKeywords?: string[];
  macroMicroFigures?: MacroMicroFigure[];
  inquiryFlipCards?: InquiryFlipCard[];
  contrastComparisons?: ContrastComparison[];
  masteryCheck?: MasteryCheckQuestion[];
  shortNotes?: ChapterShortNotes;
  examinerChecklist?: string[];
  deepDives?: DeepDiveDrawer[];
  ncertSolutions: NcertSolution[];
  competencyQuestions: CompetencyQuestion[];
}

export interface WingMetadata {
  classId: ClassId;
  wingRoman: string;
  wingTitle: string;
  classTitle: string;
  subtitle: string;
  chapterCount: number;
  accentHex: string;
  curatorialStatement: string;
  featuredTopics: string[];
}

export interface ColorExhibitItem {
  id: string;
  name: string;
  formulaLatex: string;
  swatchHex: string;
  secondaryHex: string;
  category: 'Transition Complex' | 'Flame Emission' | 'Analytical Indicator' | 'Oxometallate Ion';
  wingTag: string;
  electronicOrigin: string;
  equationLatex: string;
  wavelengthNm: string;
  curatorialNote: string;
  observationContext: string;
}

export interface VisualStorySlide {
  slideNumber: number;
  heading: string;
  yearOrEra: string;
  narrative: string;
  equationLatex?: string;
  diagramKey: string;
  caption: string;
}

export interface VisualStory {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  readTime: string;
  accentColor: string;
  summary: string;
  slides: VisualStorySlide[];
}

export interface SpecimenExhibitMeta {
  id: SpecimenId;
  number: string;
  title: string;
  subtitle: string;
  wingTag: string;
  categoryTag: string;
  summary: string;
  formulaPreviewLatex: string;
}
