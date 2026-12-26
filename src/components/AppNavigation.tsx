import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  GraduationCap,
  FlaskConical,
  Grid2x2,
  BookOpenText,
  Sun,
  Moon,
} from 'lucide-react';
import { ClassId } from '../types/chemistry';

interface AppNavigationProps {
  darkMode: boolean;
  onToggleDark: () => void;
  lastClassId: ClassId;
}

const NAV_TABS = [
  { id: 'home', label: 'Home', to: '/', icon: Home },
  { id: 'classes', label: 'Classes', to: '/classes', icon: GraduationCap },
  { id: 'labs', label: 'Labs', to: '/labs', icon: FlaskConical },
  { id: 'atlas', label: 'Atlas', to: '/atlas', icon: Grid2x2 },
  { id: 'notes', label: 'Notes', to: '/notes', icon: BookOpenText },
];

export const AppNavigation: React.FC<AppNavigationProps> = ({
  darkMode,
  onToggleDark,
  lastClassId,
}) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const isTabActive = (tabId: string) => {
    if (tabId === 'home') return location.pathname === '/';
    if (tabId === 'classes')
      return location.pathname === '/classes' || location.pathname.startsWith('/wing/');
    if (tabId === 'labs')
      return location.pathname === '/labs' || location.pathname.startsWith('/labs/');
    if (tabId === 'atlas') return location.pathname === '/atlas';
    if (tabId === 'notes') return location.pathname === '/notes';
    return false;
  };

  return (
    <>
      {/* Desktop Top Navigation Bar (visible on md+ on sub-pages, and lg+ on Home) */}
      <header
        className={`no-print sticky top-0 z-30 border-b border-[#E5E0D8] dark:border-[#2A2D34] bg-[#FAF8F6]/92 dark:bg-[#121316]/92 backdrop-blur-md ${
          isHome ? 'hidden lg:block' : 'block'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-3 lg:gap-5">
          {/* Zone 1: Back to Physics & Brand wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="/"
              aria-label="Back to FluxLab Physics"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-200 hover:text-[#1A1918] dark:hover:text-white hover:border-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">←</span>
              <span>Physics</span>
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-display font-semibold tracking-tight text-[#1A1918] dark:text-[#F5F3EF] whitespace-nowrap shrink-0"
            >
              <span className="w-8 h-8 rounded-full bg-[#1A1918] dark:bg-[#F5F3EF] text-[#FAF8F6] dark:text-[#121316] flex items-center justify-center shrink-0">
                <FlaskConical className="w-4 h-4" />
              </span>
              <span>ChemAtelier</span>
            </Link>
          </div>

          {/* Zone 2: clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 lg:gap-1.5 text-xs lg:text-sm font-medium"
          >
            {NAV_TABS.map((tab) => {
              const active = isTabActive(tab.id);
              return (
                <Link
                  key={tab.id}
                  to={tab.to}
                  className={`px-2.5 lg:px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                      : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white hover:bg-[#F2EFEA] dark:hover:bg-[#1E2027]'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
            <Link
              to="/pyq-bank"
              className={`px-2.5 lg:px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                location.pathname.startsWith('/pyq-bank')
                  ? 'bg-[#1A1918] text-[#FAF8F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white hover:bg-[#F2EFEA] dark:hover:bg-[#1E2027]'
              }`}
            >
              PYQ Bank
            </Link>
          </nav>

          {/* Zone 3: Quick Class Wing & Theme Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/wing/${lastClassId}`}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-sans font-medium border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              Class {lastClassId === '9' ? 'IX' : lastClassId === '10' ? 'X' : lastClassId === '11' ? 'XI' : 'XII'}
            </Link>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to Daylight theme' : 'Switch to Dark theme'}
              className="min-h-[40px] min-w-[40px] rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] flex items-center justify-center hover:border-stone-400 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Persistent 5-Tab Bottom Navigation Bar (hidden on lg+) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F6]/94 dark:bg-[#121316]/94 backdrop-blur-md border-t border-[#E5E0D8] dark:border-[#2A2D34]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 items-center h-16 px-1">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = isTabActive(tab.id);
            return (
              <Link
                key={tab.id}
                to={tab.to}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  active
                    ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                    : 'text-stone-500 dark:text-stone-400 hover:text-[#1A1918] dark:hover:text-[#F5F3EF]'
                }`}
              >
                <span
                  className={`px-3 py-1 rounded-full transition-colors ${
                    active ? 'bg-[#1D4ED8]/12 dark:bg-[#60A5FA]/18' : ''
                  }`}
                >
                  <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.25 : 1.75} />
                </span>
                <span className={`text-[10px] tracking-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
