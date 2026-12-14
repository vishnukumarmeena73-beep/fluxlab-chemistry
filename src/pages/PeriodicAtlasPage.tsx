import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Flame, Grid2x2 } from 'lucide-react';
import { ElementCategory, PERIODIC_ELEMENTS, PeriodicElement } from '../data/periodicElements';
import { COLOR_SWATCH_PALETTES } from '../data/colorExhibits';
import { MathTex } from '../components/MathTex';

type HeatmapMode = 'category' | 'electronegativity' | 'radius' | 'ionization';

const CATEGORIES: ElementCategory[] = [
  'Alkali Metal',
  'Alkaline Earth Metal',
  'Transition Metal',
  'Post-Transition Metal',
  'Metalloid',
  'Reactive Nonmetal',
  'Halogen',
  'Noble Gas',
  'Lanthanoid',
  'Actinoid',
];

const CATEGORY_SWATCH: Record<ElementCategory, string> = {
  'Alkali Metal': '#C2410C',
  'Alkaline Earth Metal': '#D97706',
  'Transition Metal': '#1D4ED8',
  'Post-Transition Metal': '#0284C7',
  Metalloid: '#047857',
  'Reactive Nonmetal': '#15803D',
  Halogen: '#7E22CE',
  'Noble Gas': '#4F46E5',
  Lanthanoid: '#9A3412',
  Actinoid: '#831843',
};

export const PeriodicAtlasPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialView = searchParams.get('view') === 'colors' ? 'colors' : 'table';
  const [atlasView, setAtlasView] = useState<'table' | 'colors'>(initialView);
  const [selectedPaletteId, setSelectedPaletteId] = useState<string>(COLOR_SWATCH_PALETTES[0].id);
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'ALL'>('ALL');
  const [heatmap, setHeatmap] = useState<HeatmapMode>('category');
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(PERIODIC_ELEMENTS[23]); // Cr (Z=24) default

  useEffect(() => {
    if (searchParams.get('view') === 'colors') {
      setAtlasView('colors');
    } else if (searchParams.get('view') === 'table') {
      setAtlasView('table');
    }
    const elParam = searchParams.get('el');
    if (elParam) {
      const zNum = Number(elParam);
      const found = PERIODIC_ELEMENTS.find((e) => e.z === zNum);
      if (found) {
        setSelectedElement(found);
        setAtlasView('table');
      }
    }
  }, [searchParams]);

  const activePalette =
    COLOR_SWATCH_PALETTES.find((p) => p.id === selectedPaletteId) || COLOR_SWATCH_PALETTES[0];

  const getTileBackground = (el: PeriodicElement): string | undefined => {
    if (heatmap === 'category') return undefined;
    if (heatmap === 'electronegativity') {
      if (!el.electronegativity) return 'rgba(120, 113, 108, 0.1)';
      const norm = Math.min(1, Math.max(0, (el.electronegativity - 0.7) / 3.3));
      return `rgba(29, 78, 216, ${(0.12 + norm * 0.68).toFixed(2)})`;
    }
    if (heatmap === 'radius') {
      const norm = Math.min(1, Math.max(0, (el.radiusPm - 30) / 270));
      return `rgba(194, 65, 12, ${(0.12 + norm * 0.68).toFixed(2)})`;
    }
    if (heatmap === 'ionization') {
      const norm = Math.min(1, Math.max(0, (el.ionizationKj - 370) / 2000));
      return `rgba(4, 120, 87, ${(0.12 + norm * 0.68).toFixed(2)})`;
    }
    return undefined;
  };

  // Main 18-column grid (Periods 1 to 7, Groups 1 to 18)
  const findMainCell = (period: number, group: number): PeriodicElement | undefined => {
    return PERIODIC_ELEMENTS.find((e) => e.period === period && e.group === group);
  };

  const lanthanoids = PERIODIC_ELEMENTS.filter((e) => e.z >= 58 && e.z <= 71);
  const actinoids = PERIODIC_ELEMENTS.filter((e) => e.z >= 90 && e.z <= 103);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-24 lg:pb-14 space-y-6">
      {/* Header & View Switcher */}
      <div className="border-b border-[#E5E0D8] dark:border-[#2A2D34] pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <Link
            to="/"
            className="text-xs font-mono text-stone-500 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Home
          </Link>
          <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            CARTOGRAPHY OF MATTER · 118 IUPAC ELEMENTS &amp; SPECTRAL COLORS
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-bold mt-1 text-[#1A1918] dark:text-[#F5F3EF]">
            Periodic Atlas &amp; Flame Explorer
          </h1>
        </div>

        {/* Atlas Mode Toggle Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAtlasView('table');
              setSearchParams({ view: 'table' });
            }}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              atlasView === 'table'
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
            }`}
          >
            <Grid2x2 className="w-3.5 h-3.5" />
            <span>118-Element Periodic Table</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAtlasView('colors');
              setSearchParams({ view: 'colors' });
            }}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              atlasView === 'colors'
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-[#C2410C] dark:text-amber-400" />
            <span>Color &amp; Flame Explorer</span>
          </button>
        </div>
      </div>

      {atlasView === 'colors' ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {COLOR_SWATCH_PALETTES.map((pal) => {
              const active = pal.id === activePalette.id;
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => setSelectedPaletteId(pal.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                      : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: pal.hex }}
                  />
                  <span>{pal.label}</span>
                  <span className="font-mono text-[10px] opacity-75">{pal.formulaPreview}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {activePalette.items.map((item) => (
              <div
                key={item.id}
                className="rounded-[28px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] overflow-hidden flex flex-col justify-between"
              >
                <div
                  className="h-24 p-5 flex items-end justify-between text-white"
                  style={{
                    background: `linear-gradient(135deg, ${item.swatchHex}, ${item.secondaryHex})`,
                  }}
                >
                  <span className="px-3 py-1 rounded-full bg-black/25 backdrop-blur-sm text-[11px] font-mono">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono bg-black/25 backdrop-blur-sm px-3 py-1 rounded-full">
                    {item.wavelengthNm}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                      {item.wingTag}
                    </div>
                    <h2 className="text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF] mt-1">
                      {item.name}
                    </h2>
                  </div>

                  <div className="p-3.5 rounded-[18px] bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] overflow-x-auto">
                    <MathTex tex={item.equationLatex} block />
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    <strong className="text-[#1A1918] dark:text-[#F5F3EF]">Electronic Origin:</strong>{' '}
                    {item.electronicOrigin}
                  </p>

                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {item.curatorialNote}
                  </p>

                  <div className="pt-3 border-t border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-[#047857] dark:text-emerald-400">
                    Lab Context: {item.observationContext}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Trend Heatmap Mode Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-mono text-stone-500 mr-1">Trend Heatmap:</span>
            {[
              { id: 'category', label: 'Chemical Series' },
              { id: 'electronegativity', label: 'Electronegativity (χ)' },
              { id: 'radius', label: 'Atomic Radius (pm)' },
              { id: 'ionization', label: '1st Ionization (ΔᵢH₁)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setHeatmap(m.id as HeatmapMode)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  heatmap === m.id
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'border border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Category Filter Strip */}
          <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3 py-1.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
            selectedCategory === 'ALL'
              ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
              : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
          }`}
        >
          All 118 Elements
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-mono transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                : 'border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
            }`}
          >
            <span className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: CATEGORY_SWATCH[cat] }} />
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Main Layout: 18-Column Periodic Table + Element Dossier Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: 18-Column Interactive Table */}
        <div className="xl:col-span-9 space-y-2">
          <div className="xl:hidden text-[11px] font-mono text-stone-500 dark:text-stone-400 flex items-center justify-between">
            <span>Swipe horizontally across all 18 groups →</span>
            <span>Tap any element for Dossier</span>
          </div>
          <div className="overflow-x-auto museum-scroll pb-3">
          <div className="min-w-[920px] space-y-4">
            {/* Periods 1 to 7 */}
            <div className="grid grid-cols-18 gap-1">
              {Array.from({ length: 7 }, (_, pIdx) => {
                const period = pIdx + 1;
                return Array.from({ length: 18 }, (__, gIdx) => {
                  const group = gIdx + 1;
                  const el = findMainCell(period, group);
                  if (!el) {
                    return <div key={`${period}-${group}`} className="h-14" />;
                  }

                  const dimmed =
                    selectedCategory !== 'ALL' && el.category !== selectedCategory;
                  const isSelected = selectedElement.z === el.z;
                  const bgStyle = getTileBackground(el);

                  return (
                    <button
                      key={el.z}
                      type="button"
                      onClick={() => setSelectedElement(el)}
                      style={bgStyle ? { backgroundColor: bgStyle } : undefined}
                      className={`h-14 p-1 text-left border transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-2 border-[#1A1918] dark:border-white bg-[#FFFFFF] dark:bg-[#23262E] shadow-sm'
                          : 'border-[#E7E4DF] dark:border-[#2A2D34] bg-[#FFFFFF] dark:bg-[#1B1D22] hover:border-stone-500'
                      } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[9px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                          {el.z}
                        </span>
                        <span
                          className="w-1.5 h-1.5 shrink-0"
                          style={{ backgroundColor: CATEGORY_SWATCH[el.category] }}
                        />
                      </div>
                      <div className="text-sm font-display font-bold leading-none text-[#1A1918] dark:text-[#F5F3EF]">
                        {el.symbol}
                      </div>
                      <div className="text-[8px] font-mono text-stone-500 dark:text-stone-400 truncate w-full tabular-nums">
                        {heatmap === 'electronegativity'
                          ? el.electronegativity ?? '—'
                          : heatmap === 'radius'
                          ? `${el.radiusPm}pm`
                          : heatmap === 'ionization'
                          ? `${el.ionizationKj}`
                          : el.name}
                      </div>
                    </button>
                  );
                });
              })}
            </div>

            {/* f-Block Lanthanoids (58–71) & Actinoids (90–103) */}
            <div className="pt-2 space-y-1">
              <div className="grid grid-cols-18 gap-1 items-center">
                <div className="col-span-3 text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 pr-2 text-right">
                  4f Lanthanoids (58–71)
                </div>
                {lanthanoids.map((el) => {
                  const dimmed =
                    selectedCategory !== 'ALL' && el.category !== selectedCategory;
                  const isSelected = selectedElement.z === el.z;
                  const bgStyle = getTileBackground(el);
                  return (
                    <button
                      key={el.z}
                      type="button"
                      onClick={() => setSelectedElement(el)}
                      style={bgStyle ? { backgroundColor: bgStyle } : undefined}
                      className={`h-14 p-1 text-left border transition-all flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-2 border-[#1A1918] dark:border-white bg-[#FFFFFF] dark:bg-[#23262E]'
                          : 'border-[#E7E4DF] dark:border-[#2A2D34] bg-[#FFFFFF] dark:bg-[#1B1D22] hover:border-stone-500'
                      } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
                    >
                      <span className="text-[9px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">{el.z}</span>
                      <span className="text-sm font-display font-bold leading-none text-[#1A1918] dark:text-[#F5F3EF]">{el.symbol}</span>
                      <span className="text-[8px] font-mono text-stone-500 dark:text-stone-400 truncate w-full">{el.name}</span>
                    </button>
                  );
                })}
                <div className="col-span-1" />
              </div>

              <div className="grid grid-cols-18 gap-1 items-center">
                <div className="col-span-3 text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 pr-2 text-right">
                  5f Actinoids (90–103)
                </div>
                {actinoids.map((el) => {
                  const dimmed =
                    selectedCategory !== 'ALL' && el.category !== selectedCategory;
                  const isSelected = selectedElement.z === el.z;
                  const bgStyle = getTileBackground(el);
                  return (
                    <button
                      key={el.z}
                      type="button"
                      onClick={() => setSelectedElement(el)}
                      style={bgStyle ? { backgroundColor: bgStyle } : undefined}
                      className={`h-14 p-1 text-left border transition-all flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-2 border-[#1A1918] dark:border-white bg-[#FFFFFF] dark:bg-[#23262E]'
                          : 'border-[#E7E4DF] dark:border-[#2A2D34] bg-[#FFFFFF] dark:bg-[#1B1D22] hover:border-stone-500'
                      } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
                    >
                      <span className="text-[9px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">{el.z}</span>
                      <span className="text-sm font-display font-bold leading-none text-[#1A1918] dark:text-[#F5F3EF]">{el.symbol}</span>
                      <span className="text-[8px] font-mono text-stone-500 dark:text-stone-400 truncate w-full">{el.name}</span>
                    </button>
                  );
                })}
                <div className="col-span-1" />
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Right: Element Dossier Drawer */}
        <aside className="xl:col-span-3 rounded-[24px] bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-6">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
            <span>ELEMENT DOSSIER</span>
            <span>Z = {selectedElement.z}</span>
          </div>

          <div className="mt-4 flex items-baseline gap-4">
            <div
              className="w-16 h-16 rounded-2xl border border-[#E7E4DF] dark:border-[#2E323B] flex items-center justify-center text-3xl font-display font-bold text-white shrink-0"
              style={{ backgroundColor: CATEGORY_SWATCH[selectedElement.category] }}
            >
              {selectedElement.symbol}
            </div>
            <div>
              <h2 className="text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                {selectedElement.name}
              </h2>
              <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                {selectedElement.category} · {selectedElement.block.toUpperCase()}-Block
              </div>
            </div>
          </div>

          <dl className="mt-6 divide-y divide-[#E7E4DF] dark:divide-[#2E323B] border-y border-[#E7E4DF] dark:border-[#2E323B] text-xs font-mono">
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Standard Atomic Mass</dt>
              <dd className="tabular-nums font-semibold text-[#1A1918] dark:text-[#F5F3EF]">{selectedElement.mass} u</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Period &amp; Group</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                Period {selectedElement.period} ·{' '}
                {selectedElement.group > 0 ? `Group ${selectedElement.group}` : 'f-Block'}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Electron Configuration</dt>
              <dd className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA] text-right">
                {selectedElement.config}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Oxidation States</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF] text-right">{selectedElement.oxidationStates}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Pauling Electronegativity (χ)</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">
                {selectedElement.electronegativity !== null
                  ? selectedElement.electronegativity.toFixed(2)
                  : 'N/A'}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">Calculated Atomic Radius</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">{selectedElement.radiusPm} pm</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-stone-400">1st Ionization Enthalpy</dt>
              <dd className="tabular-nums text-[#1A1918] dark:text-[#F5F3EF]">{selectedElement.ionizationKj} kJ/mol</dd>
            </div>
          </dl>

          <div className="mt-5">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
              Curatorial &amp; Real-World Applications
            </div>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {selectedElement.uses}
            </p>
          </div>
        </aside>
      </div>
        </>
      )}
    </div>
  );
};
