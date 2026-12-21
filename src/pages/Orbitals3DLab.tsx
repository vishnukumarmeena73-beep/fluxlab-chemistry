import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  CircleDot,
  Layers,
  RotateCw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  ORBITALS_BY_ID,
  ORBITALS_LIST,
  OrbitalDef,
  OrbitalId,
  evalRadialR,
} from '../data/orbitalsData';
import {
  Orbitals3DScene,
  RepresentationMode,
  SubshellViewMode,
} from '../components/Orbitals3DScene';

const OrbitalLabel: React.FC<{ orb: OrbitalDef }> = ({ orb }) => (
  <span className="normal-case">
    {orb.prefix}
    {orb.sub && <sub>{orb.sub}</sub>}
  </span>
);

function renderOrbitalInline(orb: OrbitalDef): string {
  return `${orb.prefix}${orb.sub ? `(${orb.sub})` : ''}`;
}

// =========================================================================
// SYNCHRONIZED 2D RADIAL SVG PLOT (4πr²R²(r) & R(r) vs. r / a₀)
// =========================================================================
const RadialPlotSVG: React.FC<{
  orb: OrbitalDef;
  tab: 'prob' | 'wave';
}> = ({ orb, tab }) => {
  const W = 720;
  const H = 260;
  const left = 58;
  const right = 24;
  const top = 22;
  const bottom = 42;
  const iw = W - left - right;
  const ih = H - top - bottom;
  const maxR = orb.maxPlotR;

  const samples = useMemo(() => {
    const N = 220;
    const arr: Array<{ r: number; y: number }> = [];
    let minY = 0;
    let maxY = 0;
    for (let i = 0; i <= N; i++) {
      const r = (i / N) * maxR;
      const R = evalRadialR(orb.radialKey, r);
      const y = tab === 'prob' ? 4 * Math.PI * r * r * R * R : R;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      arr.push({ r, y });
    }
    return { arr, minY, maxY };
  }, [orb.radialKey, maxR, tab]);

  const yPadTop = samples.maxY * 1.12 || 0.5;
  const yPadBot = tab === 'prob' ? 0 : Math.min(-0.04, samples.minY * 1.25);
  const ySpan = yPadTop - yPadBot || 1;

  const xOf = (r: number) => left + (r / maxR) * iw;
  const yOf = (y: number) => top + ih - ((y - yPadBot) / ySpan) * ih;
  const yZero = yOf(0);

  // Build positive / negative colored line segments for R(r)
  const fullPath = samples.arr
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xOf(p.r).toFixed(1)} ${yOf(p.y).toFixed(1)}`)
    .join(' ');

  const areaPath =
    tab === 'prob'
      ? `${fullPath} L ${xOf(maxR).toFixed(1)} ${yZero.toFixed(1)} L ${xOf(0).toFixed(1)} ${yZero.toFixed(1)} Z`
      : '';

  const xStep = maxR <= 8 ? 1 : maxR <= 14 ? 2 : 4;
  const xTicks: number[] = [];
  for (let t = 0; t <= maxR; t += xStep) xTicks.push(t);

  const peakVal = (() => {
    const R = evalRadialR(orb.radialKey, orb.radialPeakA0);
    return 4 * Math.PI * orb.radialPeakA0 * orb.radialPeakA0 * R * R;
  })();

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto block select-none"
      role="img"
      aria-label={`${tab === 'prob' ? 'Radial probability distribution' : 'Radial wavefunction'} plot for ${renderOrbitalInline(orb)}`}
    >
      <defs>
        <linearGradient id="radial-prob-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Vertical Grid & Ticks */}
      {xTicks.map((t) => (
        <g key={`xt-${t}`}>
          <line
            x1={xOf(t)}
            y1={top}
            x2={xOf(t)}
            y2={H - bottom}
            className="stroke-stone-200 dark:stroke-stone-800"
            strokeWidth="1"
          />
          <text
            x={xOf(t)}
            y={H - bottom + 15}
            textAnchor="middle"
            className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]"
          >
            {t}
          </text>
        </g>
      ))}

      {/* Zero / Horizontal Axes */}
      <line
        x1={left}
        y1={yZero}
        x2={W - right}
        y2={yZero}
        className="stroke-stone-400 dark:stroke-stone-500"
        strokeWidth="1.5"
      />
      <line
        x1={left}
        y1={top}
        x2={left}
        y2={H - bottom}
        className="stroke-stone-400 dark:stroke-stone-500"
        strokeWidth="1.5"
      />

      {/* Axis Labels */}
      <text
        x={left + iw / 2}
        y={H - 10}
        textAnchor="middle"
        className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold"
      >
        Distance from nucleus r / a₀
      </text>
      <text
        x="18"
        y={top + ih / 2}
        textAnchor="middle"
        transform={`rotate(-90, 18, ${top + ih / 2})`}
        className="fill-stone-600 dark:fill-stone-300 font-mono text-[11px] font-semibold"
      >
        {tab === 'prob' ? '4πr²R²(r)' : 'R(r)'}
      </text>

      {/* Curve */}
      {tab === 'prob' && (
        <path d={areaPath} fill="url(#radial-prob-fill)" />
      )}
      {tab === 'prob' ? (
        <path
          d={fullPath}
          fill="none"
          className="stroke-[#0284C7] dark:stroke-sky-400"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ) : (
        samples.arr.slice(1).map((p, i) => {
          const prev = samples.arr[i];
          const midY = (prev.y + p.y) / 2;
          return (
            <line
              key={i}
              x1={xOf(prev.r)}
              y1={yOf(prev.y)}
              x2={xOf(p.r)}
              y2={yOf(p.y)}
              className={
                midY >= 0
                  ? 'stroke-[#D97706] dark:stroke-amber-400'
                  : 'stroke-[#0284C7] dark:stroke-sky-400'
              }
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          );
        })
      )}

      {/* Primary Probability Peak Callout */}
      {tab === 'prob' && (
        <g>
          <line
            x1={xOf(orb.radialPeakA0)}
            y1={yOf(peakVal)}
            x2={xOf(orb.radialPeakA0)}
            y2={yZero}
            className="stroke-[#047857] dark:stroke-emerald-400"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle
            cx={xOf(orb.radialPeakA0)}
            cy={yOf(peakVal)}
            r="4.5"
            className="fill-[#047857] dark:fill-emerald-400 stroke-white dark:stroke-[#121316]"
            strokeWidth="1.5"
          />
          <text
            x={xOf(orb.radialPeakA0)}
            y={Math.max(top + 10, yOf(peakVal) - 9)}
            textAnchor="middle"
            className="fill-[#047857] dark:fill-emerald-300 font-mono text-[9.5px] font-bold"
          >
            Peak r = {orb.radialPeakA0.toFixed(2)} a₀
          </text>
        </g>
      )}

      {/* Crimson Radial Node Dots & Labels */}
      {orb.radialNodesA0.map((nr) => (
        <g key={`rn-${nr}`}>
          <circle
            cx={xOf(nr)}
            cy={yZero}
            r="5.2"
            className="fill-[#DC2626] dark:fill-rose-400 stroke-white dark:stroke-[#121316]"
            strokeWidth="1.6"
          />
          <text
            x={xOf(nr)}
            y={tab === 'prob' ? yZero - 11 : yZero + 18}
            textAnchor="middle"
            className="fill-[#B91C1C] dark:fill-rose-300 font-mono text-[9.5px] font-bold"
          >
            Node {nr.toFixed(2)} a₀
          </text>
        </g>
      ))}
    </svg>
  );
};

// =========================================================================
// MAIN PAGE: 3D s, p & d ATOMIC ORBITALS STUDIO
// =========================================================================
export const Orbitals3DLab: React.FC = () => {
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('3dz2');
  const [representation, setRepresentation] = useState<RepresentationMode>('surface');
  const [subshellView, setSubshellView] = useState<SubshellViewMode>('single');
  const [showNodes, setShowNodes] = useState<boolean>(true);
  const [lobeOpacity, setLobeOpacity] = useState<number>(0.84);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [radialTab, setRadialTab] = useState<'prob' | 'wave'>('prob');

  useEffect(() => {
    const prev = document.title;
    document.title = '3D s, p & d Atomic Orbitals Studio | ChemAtelier';
    return () => {
      document.title = prev;
    };
  }, []);

  const orb = ORBITALS_BY_ID[orbitalId];
  const radialNodesCount = orb.n - orb.l - 1;
  const angularNodesCount = orb.l;
  const totalNodesCount = orb.n - 1;

  const grouped = useMemo(
    () => ({
      s: ORBITALS_LIST.filter((o) => o.subshell === 's'),
      p: ORBITALS_LIST.filter((o) => o.subshell === 'p'),
      d: ORBITALS_LIST.filter((o) => o.subshell === 'd'),
    }),
    []
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 sm:pt-9 pb-24 lg:pb-14 space-y-5">
      {/* Breadcrumb */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E5E0D8] dark:border-[#2A2D34]">
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <Link
            to="/labs"
            className="text-stone-600 dark:text-stone-300 hover:text-[#1A1918] dark:hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Labs</span>
          </Link>
          <span className="text-stone-400">/</span>
          <span className="uppercase tracking-widest text-[#1A1918] dark:text-[#F5F3EF] font-semibold">
            3D <span className="normal-case">s, p &amp; d</span> Orbitals Studio
          </span>
        </div>

        <Link
          to="/labs/rutherford-scattering"
          className="px-3.5 py-1.5 rounded-full border border-[#E5E0D8] dark:border-[#2E323B] bg-white dark:bg-[#1B1D22] text-xs font-mono text-[#9A4B16] dark:text-amber-300 hover:border-[#D97706]/60 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Rutherford 3D Lab</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] dark:bg-[#162235] border border-[#BFDBFE] dark:border-[#2C4A70] text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            <Sparkles className="w-3 h-3" />
            <span>Class XI · Ch 2 · 3D WebGL (Exact Spherical Harmonics)</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-600 dark:text-stone-300">
            Z-Up NCERT Figs. 2.12–2.15 &amp; Class XII CFT Bridge
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
          3D <span className="normal-case">s, p &amp; d</span> Atomic Orbitals Studio
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          Inspect exact real spherical harmonics, Monte-Carlo |ψ|² probability clouds, concentric octant cutaways, nodal planes/cones, and Class XII octahedral splitting (<span className="font-mono">e<sub>g</sub></span> vs. <span className="font-mono">t<sub>2g</sub></span>).
        </p>
      </header>

      {/* Top Representation & Subshell/CFT Comparison Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'surface', label: 'Boundary Surface (90%)', icon: Atom },
              { id: 'cloud', label: 'Probability Cloud |ψ|²', icon: CircleDot },
              { id: 'cutaway', label: 'Octant Cutaway', icon: Scissors },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = representation === tab.id && subshellView === 'single';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSubshellView('single');
                  setRepresentation(tab.id);
                }}
                className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-mono font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subshell & CFT Bridge Pills */}
        <div className="inline-flex flex-wrap rounded-full p-1 bg-[#EFECE6] dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setSubshellView('single')}
            className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
              subshellView === 'single'
                ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316]'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            Single Orbital
          </button>
          <button
            type="button"
            onClick={() => setSubshellView('all-p')}
            className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
              subshellView === 'all-p'
                ? 'bg-[#047857] text-white dark:bg-emerald-500 dark:text-[#121316]'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            All 3 p-Orbitals
          </button>
          <button
            type="button"
            onClick={() => setSubshellView('eg')}
            className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
              subshellView === 'eg'
                ? 'bg-[#DB2777] text-white'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            e<sub>g</sub> (Along Axes)
          </button>
          <button
            type="button"
            onClick={() => setSubshellView('t2g')}
            className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
              subshellView === 't2g'
                ? 'bg-[#6D28D9] text-white'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            t<sub>2g</sub> (Between Axes)
          </button>
        </div>
      </div>

      {/* Main 3D Stage + Right Control Dock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <section className="lg:col-span-8">
          <Orbitals3DScene
            orbitalId={orbitalId}
            representation={representation}
            subshellView={subshellView}
            showNodes={showNodes}
            lobeOpacity={lobeOpacity}
            autoRotate={autoRotate}
          />
        </section>

        <aside className="lg:col-span-4 rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Orbital Selector Grouped by s / p / 3d */}
            <div className="space-y-2.5">
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Select Orbital (<span className="normal-case">s, p &amp; 3d</span>)
              </div>

              {(
                [
                  { label: 's (l = 0)', items: grouped.s },
                  { label: 'p (l = 1)', items: grouped.p },
                  { label: '3d (l = 2)', items: grouped.d },
                ] as const
              ).map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400">
                    {row.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {row.items.map((item) => {
                      const active = item.id === orbitalId && subshellView === 'single';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSubshellView('single');
                            setOrbitalId(item.id);
                          }}
                          className={`min-w-[54px] px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                              : 'bg-[#FAF8F6] dark:bg-[#121316] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#1D4ED8]'
                          }`}
                        >
                          <OrbitalLabel orb={item} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Lobe Opacity + Nodal Surface + Auto-Rotate */}
            <div className="space-y-2.5 pt-2 border-t border-[#E5E0D8] dark:border-[#2E323B]">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-600 dark:text-stone-300 font-semibold">Lobe Opacity</span>
                  <span className="font-bold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                    {Math.round(lobeOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={1.0}
                  step={0.02}
                  value={lobeOpacity}
                  onChange={(e) => setLobeOpacity(Number(e.target.value))}
                  aria-label="Orbital lobe opacity"
                  className="w-full accent-[#1D4ED8] dark:accent-[#60A5FA]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <label className="flex-1 min-w-[155px] flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-[11px] font-mono text-stone-700 dark:text-stone-200 cursor-pointer">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>Nodal Surfaces</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={showNodes}
                    onChange={(e) => setShowNodes(e.target.checked)}
                    className="accent-teal-600"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  className={`px-3 py-2 rounded-xl border text-[11px] font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    autoRotate
                      ? 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70] text-[#1D4ED8] dark:text-[#93C5FD]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-600 dark:text-stone-300'
                  }`}
                >
                  <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
                  <span>Auto-Rotate</span>
                </button>
              </div>
            </div>

            {/* Live Node Equation Card */}
            <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3.5 space-y-2 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  <OrbitalLabel orb={orb} /> Quantum Card
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-[10.5px] text-stone-600 dark:text-stone-300 whitespace-nowrap">
                  n = {orb.n}, l = {orb.l}, m<sub>l</sub> = {orb.mlLabel}
                </span>
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                Angular term: <strong className="text-[#1A1918] dark:text-[#F5F3EF]">{orb.angularFormula}</strong>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center pt-1">
                <div className="rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
                  <div className="text-[9.5px] text-stone-500">Angular (l)</div>
                  <div className="text-base font-bold text-teal-700 dark:text-teal-300 tabular-nums">
                    {angularNodesCount}
                  </div>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
                  <div className="text-[9.5px] text-stone-500">Radial (n−l−1)</div>
                  <div className="text-base font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">
                    {radialNodesCount}
                  </div>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-2">
                  <div className="text-[9.5px] text-stone-500">Total (n−1)</div>
                  <div className="text-base font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                    {totalNodesCount}
                  </div>
                </div>
              </div>
              <div className="text-[11px] text-stone-600 dark:text-stone-300 pt-1">
                <strong className="text-teal-700 dark:text-teal-300">Nodal surfaces:</strong>{' '}
                {orb.angularNodeDesc}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EEF4FA] dark:bg-[#131B26] border border-[#C9DCF0] dark:border-[#2C4663] p-3.5 text-xs text-stone-700 dark:text-stone-200 leading-relaxed">
            {orb.note}
          </div>
        </aside>
      </div>

      {/* Synchronized 2D Radial Wavefunction & Probability Graph */}
      <section className="rounded-[26px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-bold">
              NCERT Fig. 2.12 · Synced to <OrbitalLabel orb={orb} />
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
              {radialTab === 'prob' ? (
                <>Radial Probability Distribution (4πr²R² vs. r / a₀)</>
              ) : (
                <>Radial Wavefunction (R(r) vs. r / a₀)</>
              )}
            </h2>
          </div>

          <div className="inline-flex rounded-full p-1 bg-[#EFECE6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] font-mono text-xs">
            <button
              type="button"
              onClick={() => setRadialTab('prob')}
              className={`px-3.5 py-1.5 rounded-full font-semibold cursor-pointer ${
                radialTab === 'prob'
                  ? 'bg-[#0284C7] text-white'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              4πr²R²(r)
            </button>
            <button
              type="button"
              onClick={() => setRadialTab('wave')}
              className={`px-3.5 py-1.5 rounded-full font-semibold cursor-pointer ${
                radialTab === 'wave'
                  ? 'bg-[#D97706] text-white'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              R(r)
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] p-3">
          <RadialPlotSVG orb={orb} tab={radialTab} />
        </div>
      </section>
    </div>
  );
};
