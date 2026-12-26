import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette, Sparkles } from 'lucide-react';
import { CHEM_THEMES, useChemTheme } from '../context/ThemeContext';

interface ThemePickerPopoverProps {
  /** Use translucent dark styling when rendered inside the dark mobile Hero bar */
  variant?: 'default' | 'hero-dark';
}

export const ThemePickerPopover: React.FC<ThemePickerPopoverProps> = ({
  variant = 'default',
}) => {
  const { theme, themeMeta, liveBgEnabled, setTheme, toggleLiveBg } = useChemTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const triggerClass =
    variant === 'hero-dark'
      ? 'min-h-[40px] px-2.5 sm:px-3 rounded-full bg-white/12 backdrop-blur-md border border-white/22 hover:bg-white/20 text-white inline-flex items-center gap-1.5 text-xs font-sans font-medium transition-colors cursor-pointer shrink-0'
      : 'min-h-[40px] px-3 rounded-full border border-[#E5E0D8] dark:border-white/12 bg-white dark:bg-[#0e1b24]/85 text-[#1A1918] dark:text-[#F5F3EF] hover:border-stone-400 dark:hover:border-white/25 inline-flex items-center gap-2 text-xs font-sans font-medium transition-colors cursor-pointer shrink-0';

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open theme and background switcher"
        className={triggerClass}
      >
        <span
          aria-hidden="true"
          className="w-3 h-3 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/25"
          style={{
            background: `linear-gradient(135deg, ${themeMeta.swatchPrimary} 0%, ${themeMeta.swatchSecondary} 100%)`,
          }}
        />
        <Palette className="w-3.5 h-3.5 shrink-0 opacity-85" />
        <span className="hidden sm:inline whitespace-nowrap">Theme</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="ChemAtelier Color Themes"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-2xl p-3 shadow-2xl border border-stone-200 dark:border-white/12 bg-white/96 dark:bg-[#0c151d]/95 backdrop-blur-xl text-[#1A1918] dark:text-slate-100 text-left"
        >
          <div className="px-2 pb-2 mb-1.5 border-b border-stone-200/80 dark:border-white/10 flex items-center justify-between">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
              Chemistry Themes
            </span>
            <Sparkles className="w-3.5 h-3.5 text-stone-400 dark:text-slate-400" />
          </div>

          <div className="space-y-1">
            {CHEM_THEMES.map((option) => {
              const active = option.id === theme;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => setTheme(option.id)}
                  className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-stone-100 dark:bg-white/10 ring-1 ring-stone-300/80 dark:ring-white/18'
                      : 'hover:bg-stone-100/75 dark:hover:bg-white/6'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full shrink-0 border border-black/15 dark:border-white/20 shadow-inner"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${option.swatchPrimary}, ${option.swatchSecondary} 58%, ${option.bgHex} 100%)`,
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-sans font-semibold text-[#1A1918] dark:text-slate-100 truncate">
                        {option.name}
                      </div>
                      <div className="text-[10.5px] font-sans text-stone-500 dark:text-slate-400 truncate">
                        {option.vibe}
                      </div>
                    </div>
                  </div>
                  {active && (
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-white"
                      style={{ backgroundColor: option.accentHex }}
                    >
                      <Check className="w-3 h-3" strokeWidth={2.75} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Live Motion Toggle Row */}
          <div className="mt-2.5 pt-2.5 border-t border-stone-200/80 dark:border-white/10 px-2 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-sans font-semibold text-[#1A1918] dark:text-slate-100">
                Live Background
              </div>
              <div className="text-[10.5px] font-sans text-stone-500 dark:text-slate-400">
                {liveBgEnabled ? 'Animated 60fps canvas' : 'Static backdrop'}
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={liveBgEnabled}
              aria-label="Toggle live molecular background"
              onClick={toggleLiveBg}
              className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                liveBgEnabled
                  ? 'bg-emerald-500'
                  : 'bg-stone-300 dark:bg-slate-700'
              }`}
              style={
                liveBgEnabled ? { backgroundColor: themeMeta.accentHex } : undefined
              }
            >
              <span
                className={`block w-4.5 h-4.5 rounded-full bg-white shadow transition-transform duration-150 ${
                  liveBgEnabled ? 'translate-x-[19px]' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
