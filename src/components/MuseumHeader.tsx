import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sun, Moon, X } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/wingsIndex';
import { SPECIMEN_EXHIBITS } from '../data/specimenExhibits';
import { SpecimenId } from '../types/chemistry';

interface MuseumHeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenSpecimen: (id: SpecimenId) => void;
}

export const MuseumHeader: React.FC<MuseumHeaderProps> = ({
  darkMode,
  onToggleDark,
  onOpenSpecimen,
}) => {
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const navigate = useNavigate();

  const matchingChapters = query.trim()
    ? ALL_CHAPTERS.filter(
        (ch) =>
          ch.title.toLowerCase().includes(query.toLowerCase()) ||
          ch.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          ch.curatorialLead.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : ALL_CHAPTERS.slice(0, 5);

  const matchingSpecimens = query.trim()
    ? SPECIMEN_EXHIBITS.filter(
        (sp) =>
          sp.title.toLowerCase().includes(query.toLowerCase()) ||
          sp.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : SPECIMEN_EXHIBITS.slice(0, 3);

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FBF9F6]/95 dark:bg-[#121316]/95 border-b border-[#E7E4DF] dark:border-[#2A2D34]">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="text-2xl font-display font-semibold tracking-tight text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap shrink-0"
          >
            ChemAtelier
          </Link>

          {/* Zone 2: 4–5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-300">
            <Link
              to="/#exhibitions"
              className="hover:text-[#1A1918] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Exhibitions
            </Link>
            <Link
              to="/wing/12"
              className="hover:text-[#1A1918] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Collections (IX–XII)
            </Link>
            <Link
              to="/#color-flame"
              className="hover:text-[#1A1918] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Color &amp; Flame Explorer
            </Link>
            <Link
              to="/atlas"
              className="hover:text-[#1A1918] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Periodic Atlas
            </Link>
            <button
              type="button"
              onClick={onToggleDark}
              className="hover:text-[#1A1918] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? 'Museum Daylight' : 'Archival Dark'}</span>
            </button>
          </nav>

          {/* Zone 3: 1 primary action (Search Catalogue trigger) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search Catalogue</span>
            </button>
          </div>
        </div>
      </header>

      {/* Curatorial Catalogue Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center pt-16 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-[#FBF9F6] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#E7E4DF] dark:border-[#2A2D34] flex items-center gap-3 bg-[#FFFFFF] dark:bg-[#121316]">
              <Search className="w-4 h-4 text-stone-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 26 NCERT chapters (Class IX Exploration–XII), Tyndall, Nernst, SN1/SN2, VSEPR..."
                className="w-full bg-transparent text-sm text-[#1A1918] dark:text-[#F5F3EF] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-stone-500 hover:text-stone-900 dark:hover:text-white"
                aria-label="Close Search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[68vh] overflow-y-auto space-y-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                  CURATED CHAPTER GALLERIES (CLASSES IX–XII)
                </div>
                <div className="divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B]">
                  {matchingChapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(`/wing/${ch.classId}?chapter=${ch.id}`);
                      }}
                      className="w-full py-2.5 px-2 text-left hover:bg-stone-100 dark:hover:bg-stone-800/60 flex items-center justify-between gap-4 transition-colors"
                    >
                      <div>
                        <div className="text-[11px] font-mono text-stone-500">
                          {ch.wingLabel} · CH. 0{ch.chapterNumber}
                        </div>
                        <div className="text-sm font-medium text-[#1A1918] dark:text-[#F5F3EF]">
                          {ch.title}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">
                        Enter Room →
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                  INTERACTIVE SPECIMEN STUDIOS
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {matchingSpecimens.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onOpenSpecimen(sp.id);
                      }}
                      className="p-3 text-left bg-[#FFFFFF] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] hover:border-[#1D4ED8] transition-colors"
                    >
                      <div className="text-[11px] font-mono text-stone-500">
                        SPECIMEN {sp.number} · {sp.categoryTag}
                      </div>
                      <div className="text-xs font-semibold mt-0.5 text-[#1A1918] dark:text-[#F5F3EF]">
                        {sp.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
