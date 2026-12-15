import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpenText } from 'lucide-react';
import { PhysicalChemDojo } from '../components/PhysicalChemDojo';
import { PhysicalChemChapterNumber } from '../data/physicalChemNumericals';

export const PhysicalChemDojoPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const chParam = searchParams.get('ch');
  const initialChapter: 'all' | PhysicalChemChapterNumber =
    chParam === '1' ? 1 : chParam === '2' ? 2 : chParam === '3' ? 3 : 'all';

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-8 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7E4DF] dark:border-[#2A2D34]">
        <div className="flex items-center gap-3 text-xs font-mono">
          <Link
            to="/wing/12"
            className="text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Class XII Wing</span>
          </Link>
          <span className="text-stone-400">/</span>
          <span className="uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
            23-Mark Physical Chemistry Dojo
          </span>
        </div>

        <Link
          to="/notes?class=12"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#047857] dark:text-emerald-400 hover:border-[#047857]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <BookOpenText className="w-3.5 h-3.5" />
          <span>Class XII Short Notes</span>
        </Link>
      </div>

      <PhysicalChemDojo initialChapter={initialChapter} />
    </div>
  );
};
