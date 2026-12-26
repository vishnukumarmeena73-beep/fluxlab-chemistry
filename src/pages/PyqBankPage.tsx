import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileCheck2,
  FlaskConical,
  Image as ImageIcon,
  ListChecks,
  ShieldCheck,
} from 'lucide-react';
import { CHEM_PYQ_CATALOG, PYQ_BANK_TOTALS } from '../data/pyqBankCatalog';

export const PyqBankPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Class XII Chemistry (043) PYQ Bank | ChemAtelier';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-12 pb-24 lg:pb-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-stone-200/90 dark:border-slate-800">
        <div className="flex items-center gap-2.5 text-xs font-sans font-medium">
          <Link
            to="/"
            className="text-stone-500 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ChemAtelier Home</span>
          </Link>
          <span className="text-stone-400">/</span>
          <span className="uppercase tracking-wider font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Class XII · Code 043 PYQ Bank
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans font-semibold tabular-nums bg-[#ECFDF5] dark:bg-[#112620] text-[#047857] dark:text-emerald-300 border border-[#A7F3D0] dark:border-[#245746]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>2026–27 Rationalized Syllabus</span>
        </span>
      </div>

      {/* Hero Header */}
      <section className="pt-7 pb-6 border-b border-stone-200/90 dark:border-slate-800 space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-sans uppercase tracking-[0.16em] text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            CBSE Board Archive · Official Marking-Scheme Verified
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-[#1A1918] dark:text-[#F5F3EF]">
            Class XII Chemistry (043) • CBSE PYQ Bank
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            Read-only chapter-wise CBSE Previous Year Question compilations (with appended official answer keys) paired with an interactive MCQ &amp; Assertion–Reason objective quiz featuring KaTeX equations, tables, and original board diagrams.
          </p>
        </div>

        {/* Telemetry Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              label: 'Chapters Covered',
              value: String(PYQ_BANK_TOTALS.chapters),
              sub: 'Complete Class XII (043)',
              icon: BookOpen,
              accent: 'text-[#1D4ED8] dark:text-[#60A5FA]',
            },
            {
              label: 'Verified PYQs',
              value: PYQ_BANK_TOTALS.totalQuestions.toLocaleString('en-IN'),
              sub: `${PYQ_BANK_TOTALS.totalMarks.toLocaleString('en-IN')} total marks`,
              icon: FileCheck2,
              accent: 'text-[#C2410C] dark:text-amber-400',
            },
            {
              label: 'Interactive Quiz Qs',
              value: PYQ_BANK_TOTALS.quizCount.toLocaleString('en-IN'),
              sub: `${PYQ_BANK_TOTALS.mcqCount} MCQ · ${PYQ_BANK_TOTALS.arCount} A–R`,
              icon: ListChecks,
              accent: 'text-[#047857] dark:text-emerald-400',
            },
            {
              label: 'Read-Only Pages',
              value: PYQ_BANK_TOTALS.pages.toLocaleString('en-IN'),
              sub: `${PYQ_BANK_TOTALS.diagramCount} quiz diagrams`,
              icon: FlaskConical,
              accent: 'text-stone-700 dark:text-stone-200',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-white dark:bg-[#1B1D22] border border-stone-200/90 dark:border-slate-800 p-4 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {stat.label}
                  </span>
                  <Icon className={`w-4 h-4 shrink-0 ${stat.accent}`} />
                </div>
                <div className={`text-2xl font-display font-semibold tabular-nums ${stat.accent}`}>
                  {stat.value}
                </div>
                <div className="text-[11px] font-sans font-medium text-stone-500 dark:text-stone-400 tabular-nums">
                  {stat.sub}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10 Chapter Cards Grid */}
      <section className="pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="text-xl sm:text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            Chapter-Wise Question Banks &amp; Objective Quizzes
          </h2>
          <span className="text-xs font-sans font-medium text-stone-500 dark:text-stone-400">
            Select Read-Only Bank or jump straight into Quiz Mode
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CHEM_PYQ_CATALOG.map((ch) => (
            <article
              key={ch.id}
              className="group rounded-[22px] bg-white dark:bg-[#1B1D22] border border-stone-200/90 dark:border-slate-800 hover:border-[#1D4ED8]/50 dark:hover:border-[#60A5FA]/50 focus-within:border-[#1D4ED8]/55 dark:focus-within:border-[#60A5FA]/55 hover:shadow-md transition-all p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                {/* Chapter Badge & Year Range */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-[11px] font-sans font-semibold tracking-wide tabular-nums">
                    CH {String(ch.chapterNumber).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-sans font-medium text-stone-500 dark:text-stone-400 tabular-nums">
                    {ch.yearRange}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-display font-semibold leading-snug text-[#1A1918] dark:text-[#F5F3EF]">
                  {ch.title}
                </h3>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs font-sans tabular-nums">
                  <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-2.5 py-2">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Pages
                    </div>
                    <div className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {ch.pageCount}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-2.5 py-2">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Bank Qs
                    </div>
                    <div className="font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {ch.totalQuestions}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] px-2.5 py-2">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Marks
                    </div>
                    <div className="font-semibold text-[#C2410C] dark:text-amber-400">
                      {ch.totalMarks}
                    </div>
                  </div>
                </div>

                {/* Quiz Breakdown Pill Row */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-sans font-medium tabular-nums">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-[#112620] text-[#047857] dark:text-emerald-300 border border-[#A7F3D0] dark:border-[#245746] font-semibold">
                    {ch.quizCount} Quiz Qs
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F1EA] dark:bg-[#23262E] text-stone-600 dark:text-stone-300">
                    {ch.mcqCount} MCQ
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F1EA] dark:bg-[#23262E] text-stone-600 dark:text-stone-300">
                    {ch.arCount} A–R
                  </span>
                  {ch.diagramCount > 0 && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#162235] text-[#1D4ED8] dark:text-[#93C5FD]">
                      <ImageIcon className="w-3 h-3" />
                      {ch.diagramCount}
                    </span>
                  )}
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E7E4DF] dark:border-[#2E323B]">
                <Link
                  to={`/pyq-bank/${ch.slug}`}
                  className="min-h-[40px] px-3 py-2 rounded-full bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>Read-Only Bank</span>
                </Link>
                <Link
                  to={`/pyq-bank/${ch.slug}?tab=quiz`}
                  className="min-h-[40px] px-3 py-2 rounded-full bg-white dark:bg-[#121316] border border-[#047857]/45 dark:border-emerald-500/45 text-[#047857] dark:text-emerald-300 hover:bg-[#ECFDF5] dark:hover:bg-[#112620] text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                >
                  <span>Practice Quiz</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
