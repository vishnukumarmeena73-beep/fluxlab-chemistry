import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type ChemThemeId =
  | 'emerald-molecular'
  | 'cobalt-orbital'
  | 'flame-amber'
  | 'porcelain-atelier';

export interface ChemThemeMeta {
  id: ChemThemeId;
  name: string;
  vibe: string;
  isDark: boolean;
  bgHex: string;
  swatchPrimary: string;
  swatchSecondary: string;
  accentHex: string;
}

export const CHEM_THEMES: ChemThemeMeta[] = [
  {
    id: 'emerald-molecular',
    name: 'Emerald Molecular',
    vibe: 'Obsidian Teal · Dark',
    isDark: true,
    bgHex: '#050e13',
    swatchPrimary: '#10b981',
    swatchSecondary: '#22d3ee',
    accentHex: '#10b981',
  },
  {
    id: 'cobalt-orbital',
    name: 'Cobalt Orbital',
    vibe: 'Quantum Indigo · Dark',
    isDark: true,
    bgHex: '#070b1a',
    swatchPrimary: '#38bdf8',
    swatchSecondary: '#a78bfa',
    accentHex: '#38bdf8',
  },
  {
    id: 'flame-amber',
    name: 'Flame Amber',
    vibe: 'Spectroscopy · Dark',
    isDark: true,
    bgHex: '#110b08',
    swatchPrimary: '#fbbf24',
    swatchSecondary: '#f97316',
    accentHex: '#fbbf24',
  },
  {
    id: 'porcelain-atelier',
    name: 'Porcelain Atelier',
    vibe: 'Warm Daylight · Light',
    isDark: false,
    bgHex: '#faf9f6',
    swatchPrimary: '#0f766e',
    swatchSecondary: '#64748b',
    accentHex: '#0f766e',
  },
];

const THEME_STORAGE_KEY = 'chematelier_theme';
const LIVE_BG_STORAGE_KEY = 'chematelier_live_bg';

function isValidThemeId(val: string | null): val is ChemThemeId {
  return CHEM_THEMES.some((t) => t.id === val);
}

interface ThemeContextValue {
  theme: ChemThemeId;
  themeMeta: ChemThemeMeta;
  isDark: boolean;
  liveBgEnabled: boolean;
  setTheme: (next: ChemThemeId) => void;
  setLiveBgEnabled: (enabled: boolean) => void;
  toggleLiveBg: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ChemThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemeId(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'emerald-molecular';
  });

  const [liveBgEnabled, setLiveBgEnabledState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(LIVE_BG_STORAGE_KEY);
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      // Ignore storage access errors
    }
    return true;
  });

  const themeMeta = useMemo(
    () => CHEM_THEMES.find((t) => t.id === theme) ?? CHEM_THEMES[0],
    [theme]
  );

  // Sync theme attributes and Tailwind dark class onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.chemTheme = theme;
    root.classList.toggle('dark', themeMeta.isDark);
    root.style.colorScheme = themeMeta.isDark ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme, themeMeta.isDark]);

  // Persist live motion toggle
  useEffect(() => {
    try {
      localStorage.setItem(LIVE_BG_STORAGE_KEY, String(liveBgEnabled));
    } catch {
      // Ignore storage access errors
    }
  }, [liveBgEnabled]);

  const setTheme = useCallback((next: ChemThemeId) => {
    setThemeState(next);
  }, []);

  const setLiveBgEnabled = useCallback((enabled: boolean) => {
    setLiveBgEnabledState(enabled);
  }, []);

  const toggleLiveBg = useCallback(() => {
    setLiveBgEnabledState((prev) => !prev);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMeta,
      isDark: themeMeta.isDark,
      liveBgEnabled,
      setTheme,
      setLiveBgEnabled,
      toggleLiveBg,
    }),
    [theme, themeMeta, liveBgEnabled, setTheme, setLiveBgEnabled, toggleLiveBg]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useChemTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useChemTheme must be used within a ThemeProvider');
  }
  return ctx;
}
