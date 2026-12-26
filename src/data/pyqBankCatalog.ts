export interface PyqChapterCatalogItem {
  id: string;
  chapterNumber: number;
  slug: string;
  title: string;
  yearRange: string;
  pageCount: number;
  totalQuestions: number;
  totalMarks: number;
  quizCount: number;
  mcqCount: number;
  arCount: number;
  diagramCount: number;
}

/**
 * Resolves a relative static asset path under Vite's configured `base` (`/chemistry/`).
 * Never hardcode root `/pyq-pages/...` or `/pyq-quizzes/...` URLs without BASE_URL.
 */
export const assetUrl = (rel: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${rel.replace(/^\//, '')}`;

export const CHEM_PYQ_CATALOG: PyqChapterCatalogItem[] = [
  {
    id: 'ch01',
    chapterNumber: 1,
    slug: 'solutions',
    title: 'Solutions',
    yearRange: '2023–26 & SQPs 2023–27',
    pageCount: 18,
    totalQuestions: 106,
    totalMarks: 235,
    quizCount: 41,
    mcqCount: 30,
    arCount: 11,
    diagramCount: 1,
  },
  {
    id: 'ch02',
    chapterNumber: 2,
    slug: 'electrochemistry',
    title: 'Electrochemistry',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 26,
    totalQuestions: 142,
    totalMarks: 363,
    quizCount: 46,
    mcqCount: 37,
    arCount: 9,
    diagramCount: 1,
  },
  {
    id: 'ch03',
    chapterNumber: 3,
    slug: 'chemical-kinetics',
    title: 'Chemical Kinetics',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 25,
    totalQuestions: 143,
    totalMarks: 294,
    quizCount: 55,
    mcqCount: 41,
    arCount: 14,
    diagramCount: 4,
  },
  {
    id: 'ch04',
    chapterNumber: 4,
    slug: 'd-and-f-block-elements',
    title: 'The d- and f-Block Elements',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 22,
    totalQuestions: 113,
    totalMarks: 280,
    quizCount: 54,
    mcqCount: 37,
    arCount: 17,
    diagramCount: 1,
  },
  {
    id: 'ch05',
    chapterNumber: 5,
    slug: 'coordination-compounds',
    title: 'Coordination Compounds',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 25,
    totalQuestions: 139,
    totalMarks: 302,
    quizCount: 58,
    mcqCount: 50,
    arCount: 8,
    diagramCount: 0,
  },
  {
    id: 'ch06',
    chapterNumber: 6,
    slug: 'haloalkanes-and-haloarenes',
    title: 'Haloalkanes and Haloarenes',
    yearRange: '2023–26 & SQPs 2023–27',
    pageCount: 20,
    totalQuestions: 113,
    totalMarks: 221,
    quizCount: 49,
    mcqCount: 37,
    arCount: 12,
    diagramCount: 6,
  },
  {
    id: 'ch07',
    chapterNumber: 7,
    slug: 'alcohols-phenols-and-ethers',
    title: 'Alcohols, Phenols and Ethers',
    yearRange: '2023–26 & SQPs 2023–27',
    pageCount: 20,
    totalQuestions: 120,
    totalMarks: 227,
    quizCount: 67,
    mcqCount: 47,
    arCount: 20,
    diagramCount: 4,
  },
  {
    id: 'ch08',
    chapterNumber: 8,
    slug: 'aldehydes-ketones-and-carboxylic-acids',
    title: 'Aldehydes, Ketones and Carboxylic Acids',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 29,
    totalQuestions: 122,
    totalMarks: 346,
    quizCount: 33,
    mcqCount: 26,
    arCount: 7,
    diagramCount: 3,
  },
  {
    id: 'ch09',
    chapterNumber: 9,
    slug: 'amines',
    title: 'Amines',
    yearRange: '2022–26 & SQPs 2023–27',
    pageCount: 22,
    totalQuestions: 125,
    totalMarks: 253,
    quizCount: 66,
    mcqCount: 46,
    arCount: 20,
    diagramCount: 2,
  },
  {
    id: 'ch10',
    chapterNumber: 10,
    slug: 'biomolecules',
    title: 'Biomolecules',
    yearRange: '2023–26 & SQPs 2023–27',
    pageCount: 21,
    totalQuestions: 128,
    totalMarks: 267,
    quizCount: 57,
    mcqCount: 39,
    arCount: 18,
    diagramCount: 2,
  },
];

export const PYQ_BANK_TOTALS = CHEM_PYQ_CATALOG.reduce(
  (acc, ch) => ({
    chapters: acc.chapters + 1,
    pages: acc.pages + ch.pageCount,
    totalQuestions: acc.totalQuestions + ch.totalQuestions,
    totalMarks: acc.totalMarks + ch.totalMarks,
    quizCount: acc.quizCount + ch.quizCount,
    mcqCount: acc.mcqCount + ch.mcqCount,
    arCount: acc.arCount + ch.arCount,
    diagramCount: acc.diagramCount + ch.diagramCount,
  }),
  {
    chapters: 0,
    pages: 0,
    totalQuestions: 0,
    totalMarks: 0,
    quizCount: 0,
    mcqCount: 0,
    arCount: 0,
    diagramCount: 0,
  }
);
