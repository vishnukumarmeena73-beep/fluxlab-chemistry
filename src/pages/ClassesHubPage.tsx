import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenText, Calculator, Sparkles } from 'lucide-react';
import { ClassId } from '../types/chemistry';
import { getChaptersByClass, WINGS_METADATA } from '../data/wingsIndex';
import { WingPortraitArt } from '../components/ChemistryArtSVGs';
import { ExamKeywordText } from '../components/class9/ExamKeywordText';

interface ClassesHubPageProps {
  lastClassId: ClassId;
  onSelectClass: (id: ClassId) => void;
}

export const ClassesHubPage: React.FC<ClassesHubPageProps> = ({ lastClassId, onSelectClass }) => {
  const [activeClass, setActiveClass] = useState<ClassId>(lastClassId);

  const wingMeta = WINGS_METADATA.find((w) => w.classId === activeClass) || WINGS_METADATA[0];
  const chapters = getChaptersByClass(activeClass);

  const handlePickClass = (cid: ClassId) => {
    setActiveClass(cid);
    onSelectClass(cid);
  };

  return (
    <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
          <span>CBSE 2026–27 Rationalised Syllabus</span>
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          Classes IX–XII Chemistry Wings
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
          Every chapter strictly follows the 2026–27 NCERT curriculum, including the new Class IX Science textbook <em>Exploration</em>.
        </p>
      </div>

      {/* Class Selector Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {WINGS_METADATA.map((w) => {
          const isSelected = w.classId === activeClass;
          return (
            <button
              key={w.classId}
              type="button"
              onClick={() => handlePickClass(w.classId)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
              }`}
            >
              Class {w.classId === '9' ? 'IX (Exploration)' : w.classId} · {w.chapterCount} Ch
            </button>
          );
        })}
      </div>

      {/* Selected Wing Feature Card */}
      <div className="rounded-[28px] overflow-hidden bg-[#F2EFEA] dark:bg-[#1C1E24] border border-[#E5E0D8] dark:border-[#2E323B] grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-4 h-44 md:h-auto relative">
          <WingPortraitArt classId={activeClass} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-wider text-white/85">
              {wingMeta.wingRoman}
            </div>
            <div className="text-xl font-display font-bold">{wingMeta.classTitle}</div>
          </div>
        </div>

        <div className="md:col-span-8 p-5 sm:p-7 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-sans font-medium text-stone-500 dark:text-stone-400 tabular-nums">
              {wingMeta.subtitle}
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {wingMeta.wingTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              <ExamKeywordText text={wingMeta.curatorialStatement} active={false} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={`/wing/${activeClass}`}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <span>Open Full Reading Room</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={`/notes?class=${activeClass}`}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF] inline-flex items-center gap-1.5 hover:border-stone-400 transition-colors"
            >
              <BookOpenText className="w-3.5 h-3.5 text-[#047857] dark:text-emerald-400" />
              <span>Short Notes &amp; Exam Mode</span>
            </Link>
            {activeClass === '12' && (
              <Link
                to="/wing/12?view=dojo"
                className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#C9DCF0] dark:border-[#2C4663] text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] inline-flex items-center gap-1.5 hover:border-[#1D4ED8] transition-colors"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>23-Mark Numericals Dojo (60 PYQs)</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Chapter Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapters.map((ch) => (
          <Link
            key={ch.id}
            to={`/wing/${ch.classId}?chapter=${ch.id}`}
            onClick={() => onSelectClass(ch.classId)}
            className="group rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1A1918] dark:hover:border-stone-400 p-5 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-sans font-medium tracking-wide text-stone-500 dark:text-stone-400 tabular-nums">
                <span className="uppercase">{`Chapter ${String(ch.chapterNumber).padStart(2, '0')}`}</span>
                <span>{ch.shortNotes ? 'Short Notes Ready' : 'Curated Notes'}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                {ch.title}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                <ExamKeywordText text={ch.subtitle} active={false} />
              </p>
            </div>

            <div className="pt-3 border-t border-[#E5E0D8] dark:border-[#2E323B] flex items-center justify-between text-xs font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
              <span>Enter Chapter</span>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#1D4ED8] transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
