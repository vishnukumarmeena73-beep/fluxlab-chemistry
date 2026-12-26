import { ChapterData, ClassId, WingMetadata } from '../types/chemistry';
import { WING_9_CHAPTERS } from './wing9';
import { WING_10_CHAPTERS } from './wing10';
import { WING_11_CHAPTERS } from './wing11';
import { WING_12_CHAPTERS } from './wing12';

export const WINGS_METADATA: WingMetadata[] = [
  {
    classId: '9',
    wingRoman: 'WING I',
    wingTitle: 'Mixtures, Separation & Atomic Foundations',
    classTitle: 'Class IX (Exploration — Unit II: Matter)',
    subtitle: '2026–27 New NCERT Exploration Textbook · 3 Chemistry Chapters (Ch 5, 8 & 9)',
    chapterCount: 3,
    accentHex: '#047857',
    curatorialStatement:
      'Built strictly on the new 2026–27 NCERT Class IX Science textbook "Exploration" (Unit II: Matter): test Tyndall colloids and paper chromatography (Ch 5), build Bohr atoms and isotopes (Ch 8), and master Dalton’s laws and polyatomic formulae (Ch 9).',
    featuredTopics: [
      'Ch 5: Mixtures & Separation',
      'Ch 8: Journey Inside the Atom',
      'Ch 9: Atomic Foundations',
    ],
  },
  {
    classId: '10',
    wingRoman: 'WING II',
    wingTitle: 'Reactions, Metals & the World of Carbon',
    classTitle: 'CBSE Class X',
    subtitle: '2026–27 Rationalised NCERT Syllabus · 4 Chemistry Chapters',
    chapterCount: 4,
    accentHex: '#C2410C',
    curatorialStatement:
      'Explore the five canonical reaction archetypes, the Chlor-Alkali industrial salt chain, metallurgical extraction down the activity series, and the tetravalent catenation of carbon.',
    featuredTopics: [
      'Redox & Decomposition',
      'pH & Industrial Salts',
      'Metallurgy & Thermite',
      'Carbon Allotropes & Esters',
    ],
  },
  {
    classId: '11',
    wingRoman: 'WING III',
    wingTitle: 'Thermodynamics, Orbitals & Organic Roots',
    classTitle: 'CBSE Class XI',
    subtitle: '2026–27 Rationalised NCERT Syllabus · 9 Chemistry Chapters',
    chapterCount: 9,
    accentHex: '#1D4ED8',
    curatorialStatement:
      'Enter the quantum and thermodynamic engine room: Schrödinger nodal surfaces, VSEPR & LCAO molecular orbitals, Gibbs free energy, Le Chatelier equilibrium, and organic electronic displacements.',
    featuredTopics: [
      'Quantum Orbitals (n, l, m)',
      'VSEPR & MOT Bonding',
      'Gibbs ΔG & Equilibrium',
      'GOC & Hückel Aromaticity',
    ],
  },
  {
    classId: '12',
    wingRoman: 'WING IV',
    wingTitle: 'Electrochemistry, Kinetics & Biomolecules',
    classTitle: 'CBSE Class XII',
    subtitle: '2026–27 Rationalised NCERT Syllabus · 10 Chemistry Chapters',
    chapterCount: 10,
    accentHex: '#1D4ED8',
    curatorialStatement:
      'Master the CBSE Board finale: van’t Hoff colligative solutions, Nernst electrochemical cells, Arrhenius activation barriers, d-block CFT splitting, and S<sub>N</sub>1/S<sub>N</sub>2/Carbonyl organic mechanisms.',
    featuredTopics: [
      'van’t Hoff & Nernst EMF',
      'Arrhenius & First-Order',
      'Crystal Field Splitting Δₒ',
      'S<sub>N</sub>1/S<sub>N</sub>2, Aldol & Biomolecules',
    ],
  },
];

export const ALL_CHAPTERS: ChapterData[] = [
  ...WING_9_CHAPTERS,
  ...WING_10_CHAPTERS,
  ...WING_11_CHAPTERS,
  ...WING_12_CHAPTERS,
];

export function getChaptersByClass(classId: ClassId): ChapterData[] {
  switch (classId) {
    case '9':
      return WING_9_CHAPTERS;
    case '10':
      return WING_10_CHAPTERS;
    case '11':
      return WING_11_CHAPTERS;
    case '12':
      return WING_12_CHAPTERS;
  }
}

export function getWingMeta(classId: ClassId): WingMetadata {
  return WINGS_METADATA.find((w) => w.classId === classId) || WINGS_METADATA[3];
}
