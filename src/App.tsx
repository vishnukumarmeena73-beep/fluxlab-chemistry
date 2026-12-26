/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppNavigation } from './components/AppNavigation';
import { CuratorialHome } from './pages/CuratorialHome';
import { ClassId, SpecimenId } from './types/chemistry';
import { PlayableLabModal, PlayableWidgetId } from './components/PlayableLabModal';
import type { VseprMoleculeId } from './components/specimens/VseprStudio3D';

const LazyWingReadingRoom = React.lazy(() =>
  import('./pages/WingReadingRoom').then((m) => ({ default: m.WingReadingRoom }))
);
const LazyClassesHubPage = React.lazy(() =>
  import('./pages/ClassesHubPage').then((m) => ({ default: m.ClassesHubPage }))
);
const LazyLabsHubPage = React.lazy(() =>
  import('./pages/LabsHubPage').then((m) => ({ default: m.LabsHubPage }))
);
const LazyNotesHubPage = React.lazy(() =>
  import('./pages/NotesHubPage').then((m) => ({ default: m.NotesHubPage }))
);
const LazyPeriodicAtlasPage = React.lazy(() =>
  import('./pages/PeriodicAtlasPage').then((m) => ({ default: m.PeriodicAtlasPage }))
);
const LazyPhysicalChemDojoPage = React.lazy(() =>
  import('./pages/PhysicalChemDojoPage').then((m) => ({ default: m.PhysicalChemDojoPage }))
);
const LazyValencyChargeLab = React.lazy(() =>
  import('./pages/ValencyChargeLab').then((m) => ({ default: m.ValencyChargeLab }))
);
const LazyPolyatomicChargeLab = React.lazy(() =>
  import('./pages/PolyatomicChargeLab').then((m) => ({ default: m.PolyatomicChargeLab }))
);
const LazyRutherfordLab = React.lazy(() =>
  import('./pages/RutherfordLab').then((m) => ({ default: m.RutherfordLab }))
);
const LazyMillikanLab = React.lazy(() =>
  import('./pages/MillikanLab').then((m) => ({ default: m.MillikanLab }))
);
const LazyPhotoelectricLab = React.lazy(() =>
  import('./pages/PhotoelectricLab').then((m) => ({ default: m.PhotoelectricLab }))
);
const LazyOrbitals3DLab = React.lazy(() =>
  import('./pages/Orbitals3DLab').then((m) => ({ default: m.Orbitals3DLab }))
);
const LazyChemicalKineticsGraphsLab = React.lazy(() =>
  import('./pages/ChemicalKineticsGraphsLab').then((m) => ({
    default: m.ChemicalKineticsGraphsLab,
  }))
);
const LazySheHalfCellLab = React.lazy(() =>
  import('./pages/SheHalfCellLab').then((m) => ({ default: m.SheHalfCellLab }))
);
const LazyPyqBankPage = React.lazy(() =>
  import('./pages/PyqBankPage').then((m) => ({ default: m.PyqBankPage }))
);
const LazyPyqReaderPage = React.lazy(() =>
  import('./pages/PyqReaderPage').then((m) => ({ default: m.PyqReaderPage }))
);
const LazySpecimenStudioModal = React.lazy(() =>
  import('./components/specimens/SpecimenStudioModal').then((m) => ({
    default: m.SpecimenStudioModal,
  }))
);
const LazyNamedReactionsAtlasModal = React.lazy(() =>
  import('./components/class12/NamedReactionsAtlasModal').then((m) => ({
    default: m.NamedReactionsAtlasModal,
  }))
);

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('chematelier_dark') === 'true';
    } catch {
      return false;
    }
  });

  const [lastClassId, setLastClassId] = useState<ClassId>(() => {
    try {
      const saved = localStorage.getItem('chematelier_last_class');
      if (saved === '9' || saved === '10' || saved === '11' || saved === '12') {
        return saved;
      }
      return '9';
    } catch {
      return '9';
    }
  });

  const [activeSpecimenId, setActiveSpecimenId] = useState<SpecimenId | null>(null);
  const [activeVseprMoleculeId, setActiveVseprMoleculeId] = useState<VseprMoleculeId>('CH4');
  const [activePlayableWidgetId, setActivePlayableWidgetId] = useState<PlayableWidgetId | null>(
    null
  );
  const [activeCrissCrossPreset, setActiveCrissCrossPreset] = useState<
    { cationId: string; anionId: string } | undefined
  >(undefined);
  const [readingFocusMode, setReadingFocusMode] = useState<boolean>(false);
  const [namedReactionsAtlasState, setNamedReactionsAtlasState] = useState<{
    open: boolean;
    initialTab: 'reactions' | 'conversions';
  }>({ open: false, initialTab: 'reactions' });

  const openNamedReactionsAtlas = useCallback(
    (initialTab: 'reactions' | 'conversions' = 'reactions') => {
      setNamedReactionsAtlasState({ open: true, initialTab });
    },
    []
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('chematelier_dark', String(darkMode));
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  const handleSelectClass = useCallback((id: ClassId) => {
    setLastClassId(id);
    try {
      localStorage.setItem('chematelier_last_class', id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <BrowserRouter basename="/chemistry">
      <div className="min-h-screen w-full max-w-full flex flex-col bg-[#FAF8F6] text-[#1A1918] dark:bg-[#121316] dark:text-[#F5F3EF]">
        <div className="atlas-print-hide flex-1 flex flex-col min-w-0 max-w-full">
        {!readingFocusMode && (
          <AppNavigation
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((d) => !d)}
            lastClassId={lastClassId}
          />
        )}

        <div className="flex-1 min-w-0 max-w-full">
          <Suspense
            fallback={
              <div
                aria-label="Loading Chemistry Wing"
                className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-24 space-y-6 animate-pulse"
              >
                <div className="space-y-3 border-b border-[#E5E0D8] dark:border-[#2A2D34] pb-6">
                  <div className="h-3 w-44 rounded-full bg-[#E8E2D9] dark:bg-[#23262F]" />
                  <div className="h-8 w-3/4 max-w-md rounded-xl bg-[#E3DCD1] dark:bg-[#272B35]" />
                  <div className="h-4 w-full max-w-xl rounded-lg bg-[#EDE8E0] dark:bg-[#1F222A]" />
                </div>
                <div className="h-12 w-full rounded-full bg-[#EDE8E0] dark:bg-[#1F222A]" />
                <div className="rounded-[24px] border border-[#E5E0D8] dark:border-[#2A2D34] bg-white dark:bg-[#1B1D22] p-6 sm:p-8 space-y-5">
                  <div className="h-5 w-1/3 rounded-lg bg-[#E8E2D9] dark:bg-[#252932]" />
                  <div className="h-48 w-full rounded-2xl bg-[#F2EDE6] dark:bg-[#14161A]" />
                  <div className="space-y-2.5">
                    <div className="h-3.5 w-full rounded bg-[#EDE8E0] dark:bg-[#23262F]" />
                    <div className="h-3.5 w-11/12 rounded bg-[#EDE8E0] dark:bg-[#23262F]" />
                    <div className="h-3.5 w-4/5 rounded bg-[#EDE8E0] dark:bg-[#23262F]" />
                  </div>
                </div>
              </div>
            }
          >
            <Routes>
              <Route
                path="/"
                element={
                  <CuratorialHome
                    darkMode={darkMode}
                    onToggleDark={() => setDarkMode((d) => !d)}
                    lastClassId={lastClassId}
                    onSelectClass={handleSelectClass}
                    onOpenSpecimen={(id, vseprId) => {
                      if (vseprId) setActiveVseprMoleculeId(vseprId);
                      setActiveSpecimenId(id);
                    }}
                    onOpenPlayableWidget={(id, preset) => {
                      setActiveCrissCrossPreset(preset);
                      setActivePlayableWidgetId(id);
                    }}
                    onOpenNamedReactionsAtlas={openNamedReactionsAtlas}
                  />
                }
              />
              <Route
                path="/classes"
                element={
                  <LazyClassesHubPage
                    lastClassId={lastClassId}
                    onSelectClass={handleSelectClass}
                  />
                }
              />
              <Route
                path="/labs"
                element={
                  <LazyLabsHubPage
                    onOpenSpecimen={(id) => setActiveSpecimenId(id)}
                    onOpenPlayableWidget={(id) => setActivePlayableWidgetId(id)}
                  />
                }
              />
              <Route
                path="/labs/valency-charge"
                element={<LazyValencyChargeLab />}
              />
              <Route
                path="/labs/polyatomic-charges"
                element={<LazyPolyatomicChargeLab />}
              />
              <Route
                path="/labs/rutherford-scattering"
                element={<LazyRutherfordLab />}
              />
              <Route
                path="/labs/millikan-oil-drop"
                element={<LazyMillikanLab />}
              />
              <Route
                path="/labs/photoelectric-effect"
                element={<LazyPhotoelectricLab />}
              />
              <Route
                path="/labs/orbitals-3d"
                element={<LazyOrbitals3DLab />}
              />
              <Route
                path="/labs/chemical-kinetics-graphs"
                element={<LazyChemicalKineticsGraphsLab />}
              />
              <Route
                path="/labs/she-half-cell-emf"
                element={<LazySheHalfCellLab />}
              />
              <Route
                path="/atlas"
                element={<LazyPeriodicAtlasPage />}
              />
              <Route
                path="/notes"
                element={
                  <LazyNotesHubPage
                    lastClassId={lastClassId}
                    onSelectClass={handleSelectClass}
                    onOpenNamedReactionsAtlas={openNamedReactionsAtlas}
                  />
                }
              />
              <Route
                path="/wing/:classId"
                element={
                  <LazyWingReadingRoom
                    onOpenSpecimen={(id) => setActiveSpecimenId(id)}
                    onSelectClass={handleSelectClass}
                    focusMode={readingFocusMode}
                    onToggleFocusMode={() => setReadingFocusMode((f) => !f)}
                    onExitFocusMode={() => setReadingFocusMode(false)}
                    onOpenNamedReactionsAtlas={openNamedReactionsAtlas}
                  />
                }
              />
              <Route
                path="/dojo"
                element={<LazyPhysicalChemDojoPage />}
              />
              <Route
                path="/pyq-bank"
                element={<LazyPyqBankPage />}
              />
              <Route
                path="/pyq-bank/:slug"
                element={<LazyPyqReaderPage />}
              />
            </Routes>
          </Suspense>
        </div>

        {/* Quiet Editorial Footer (Desktop) */}
        {!readingFocusMode && (
          <footer className="no-print hidden lg:block mt-12 border-t border-[#E5E0D8] dark:border-[#2A2D34] bg-white dark:bg-[#1B1D22]">
          <div className="max-w-6xl mx-auto px-6 py-7 flex items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
            <div>
              <span className="font-display font-semibold text-sm text-[#1A1918] dark:text-[#F5F3EF] mr-3">
                ChemAtelier
              </span>
              <span>CBSE Classes IX–XII Chemistry · Rationalised 2026–27 NCERT Edition</span>
            </div>
            <div className="flex items-center gap-5 font-medium">
              <Link to="/classes" className="hover:text-[#1A1918] dark:hover:text-white">
                Classes IX–XII
              </Link>
              <Link to="/labs" className="hover:text-[#1A1918] dark:hover:text-white">
                Interactive Labs
              </Link>
              <Link to="/atlas" className="hover:text-[#1A1918] dark:hover:text-white">
                Periodic Atlas
              </Link>
              <Link to="/notes" className="hover:text-[#1A1918] dark:hover:text-white">
                Short Notes
              </Link>
            </div>
          </div>
          </footer>
        )}
        </div>

        {/* Interactive Lab & 3D Studio Modals */}
        <Suspense fallback={null}>
          {activeSpecimenId && (
            <LazySpecimenStudioModal
              specimenId={activeSpecimenId}
              onClose={() => setActiveSpecimenId(null)}
              onSelectSpecimen={(id) => setActiveSpecimenId(id)}
              vseprMoleculeId={activeVseprMoleculeId}
            />
          )}
          {namedReactionsAtlasState.open && (
            <LazyNamedReactionsAtlasModal
              open={namedReactionsAtlasState.open}
              initialTab={namedReactionsAtlasState.initialTab}
              onClose={() =>
                setNamedReactionsAtlasState((prev) => ({ ...prev, open: false }))
              }
            />
          )}
        </Suspense>

        <PlayableLabModal
          widgetId={activePlayableWidgetId}
          onClose={() => setActivePlayableWidgetId(null)}
          crissCrossPreset={activeCrissCrossPreset}
        />
      </div>
    </BrowserRouter>
  );
}
