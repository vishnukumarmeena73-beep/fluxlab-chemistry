import React from 'react';
import { ClassId } from '../types/chemistry';

/**
 * Full-bleed dark mineral molecular lattice SVG backdrop for the Hero Header.
 */
export const HeroMolecularBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 1200 420"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="heroGlowA" cx="22%" cy="18%" r="55%">
        <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.45" />
        <stop offset="55%" stopColor="#0F172A" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="heroGlowB" cx="84%" cy="76%" r="50%">
        <stop offset="0%" stopColor="#047857" stopOpacity="0.38" />
        <stop offset="55%" stopColor="#1E293B" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="heroGlowC" cx="55%" cy="10%" r="40%">
        <stop offset="0%" stopColor="#C2410C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
      </radialGradient>
      <pattern id="hexLattice" width="104" height="90" patternUnits="userSpaceOnUse">
        <path
          d="M26 0 L78 0 L104 45 L78 90 L26 90 L0 45 Z"
          fill="none"
          stroke="#94A3B8"
          strokeOpacity="0.11"
          strokeWidth="1"
        />
        <circle cx="26" cy="0" r="2.2" fill="#93C5FD" fillOpacity="0.22" />
        <circle cx="78" cy="0" r="2.2" fill="#6EE7B7" fillOpacity="0.2" />
        <circle cx="104" cy="45" r="2" fill="#FDBA74" fillOpacity="0.18" />
      </pattern>
    </defs>

    <rect width="1200" height="420" fill="#10151F" />
    <rect width="1200" height="420" fill="url(#heroGlowA)" />
    <rect width="1200" height="420" fill="url(#heroGlowB)" />
    <rect width="1200" height="420" fill="url(#heroGlowC)" />
    <rect width="1200" height="420" fill="url(#hexLattice)" />

    {/* Large aromatic / orbital arcs */}
    <g stroke="#CBD5E1" strokeOpacity="0.14" fill="none">
      <ellipse cx="180" cy="110" rx="150" ry="52" transform="rotate(-24 180 110)" strokeWidth="1.2" />
      <ellipse cx="180" cy="110" rx="150" ry="52" transform="rotate(36 180 110)" strokeWidth="1.2" />
      <circle cx="180" cy="110" r="8" fill="#60A5FA" fillOpacity="0.35" stroke="none" />

      <ellipse cx="1030" cy="270" rx="180" ry="68" transform="rotate(18 1030 270)" strokeWidth="1.2" />
      <ellipse cx="1030" cy="270" rx="115" ry="115" strokeDasharray="5 6" strokeWidth="1" />
      <circle cx="1030" cy="270" r="10" fill="#34D399" fillOpacity="0.32" stroke="none" />
    </g>

    {/* Subtle benzene ring cluster on right */}
    <g transform="translate(880, 62)" stroke="#E2E8F0" strokeOpacity="0.2" strokeWidth="1.5" fill="none">
      <polygon points="35,0 65,17 65,52 35,70 5,52 5,17" />
      <circle cx="35" cy="35" r="19" strokeDasharray="4 3" />
      <line x1="65" y1="52" x2="96" y2="70" />
      <circle cx="96" cy="70" r="4.5" fill="#FDBA74" fillOpacity="0.45" stroke="none" />
      <line x1="5" y1="17" x2="-24" y2="2" />
      <circle cx="-24" cy="2" r="4" fill="#93C5FD" fillOpacity="0.45" stroke="none" />
    </g>
  </svg>
);

/**
 * Featured Concept Card artwork: Glowing hexagonal ice crystal lattice with H-bonds.
 */
export const IceLatticeSpotlightArt: React.FC = () => (
  <svg
    viewBox="0 0 720 360"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="iceBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0C192C" />
        <stop offset="50%" stopColor="#143254" />
        <stop offset="100%" stopColor="#09131F" />
      </linearGradient>
      <radialGradient id="iceCore" cx="50%" cy="44%" r="46%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
        <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0C192C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="oxygenSphere" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FCA5A5" />
        <stop offset="45%" stopColor="#DC2626" />
        <stop offset="100%" stopColor="#7F1D1D" />
      </radialGradient>
      <radialGradient id="hydrogenSphere" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#BAE6FD" />
        <stop offset="100%" stopColor="#0284C7" />
      </radialGradient>
    </defs>

    <rect width="720" height="360" fill="url(#iceBg)" />
    <rect width="720" height="360" fill="url(#iceCore)" />

    {/* Background crystal depth hexagons */}
    <g stroke="#7DD3FC" strokeOpacity="0.16" fill="none" strokeWidth="1.4">
      <polygon points="360,54 452,107 452,213 360,266 268,213 268,107" />
      <polygon points="176,160 268,107 268,213 176,266 84,213 84,160" strokeOpacity="0.1" />
      <polygon points="544,160 636,107 636,213 544,266 452,213 452,107" strokeOpacity="0.1" />
    </g>

    {/* Open hexagonal hydrogen-bonded ice cage with comfortable top/bottom margin */}
    {(() => {
      const oxygens = [
        { x: 360, y: 74 },
        { x: 446, y: 118 },
        { x: 446, y: 204 },
        { x: 360, y: 248 },
        { x: 274, y: 204 },
        { x: 274, y: 118 },
      ];

      return (
        <g>
          {/* Open central void annotation ring */}
          <circle
            cx="360"
            cy="161"
            r="52"
            fill="#38BDF8"
            fillOpacity="0.09"
            stroke="#7DD3FC"
            strokeOpacity="0.48"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <text
            x="360"
            y="157"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="9.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            letterSpacing="0.04em"
          >
            OPEN CAGE VOID
          </text>
          <text
            x="360"
            y="173"
            textAnchor="middle"
            fill="#7DD3FC"
            fontSize="9.2"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="500"
          >
            ρ(ice) = 0.917 g/cm³
          </text>

          {/* Hydrogen bonds + covalent O-H bridges around hexagon */}
          {oxygens.map((o, i) => {
            const next = oxygens[(i + 1) % oxygens.length];
            const hx = o.x + (next.x - o.x) * 0.36;
            const hy = o.y + (next.y - o.y) * 0.36;
            return (
              <g key={i}>
                <line x1={o.x} y1={o.y} x2={hx} y2={hy} stroke="#E2E8F0" strokeWidth="3.6" strokeLinecap="round" />
                <line
                  x1={hx}
                  y1={hy}
                  x2={next.x}
                  y2={next.y}
                  stroke="#38BDF8"
                  strokeWidth="2.3"
                  strokeDasharray="5 5"
                />
                <circle cx={hx} cy={hy} r="7.5" fill="url(#hydrogenSphere)" />
              </g>
            );
          })}

          {/* Outer tetrahedral bonds kept cleanly within viewBox padding */}
          {[
            { ox: 360, oy: 74, tx: 360, ty: 34 },
            { ox: 446, oy: 118, tx: 506, ty: 88 },
            { ox: 446, oy: 204, tx: 506, ty: 234 },
            { ox: 274, oy: 204, tx: 214, ty: 234 },
            { ox: 274, oy: 118, tx: 214, ty: 88 },
          ].map((b, idx) => (
            <g key={idx}>
              <line x1={b.ox} y1={b.oy} x2={b.tx} y2={b.ty} stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx={(b.ox + b.tx) / 2} cy={(b.oy + b.ty) / 2} r="6" fill="url(#hydrogenSphere)" opacity="0.88" />
            </g>
          ))}

          {/* Oxygen spheres */}
          {oxygens.map((o, idx) => (
            <g key={`o-${idx}`}>
              <circle cx={o.x} cy={o.y} r="14.5" fill="url(#oxygenSphere)" />
              <text
                x={o.x}
                y={o.y + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
              >
                O
              </text>
            </g>
          ))}
        </g>
      );
    })()}
  </svg>
);

/**
 * Compact Split Study Card square thumbnail tailored to Class IX–XII.
 */
export const ContinueWingThumbnail: React.FC<{ classId: ClassId }> = ({ classId }) => {
  const palette =
    classId === '9'
      ? { bg1: '#064E3B', bg2: '#047857', accent: '#6EE7B7', label: 'IX' }
      : classId === '10'
      ? { bg1: '#7C2D12', bg2: '#C2410C', accent: '#FDBA74', label: 'X' }
      : classId === '11'
      ? { bg1: '#1E3A8A', bg2: '#1D4ED8', accent: '#93C5FD', label: 'XI' }
      : { bg1: '#312E81', bg2: '#4338CA', accent: '#C4B5FD', label: 'XII' };

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={`wingThumb-${classId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.bg1} />
          <stop offset="100%" stopColor={palette.bg2} />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#wingThumb-${classId})`} />
      <circle cx="60" cy="60" r="42" fill="none" stroke={palette.accent} strokeOpacity="0.3" strokeWidth="1.2" />
      <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(-30 60 60)" fill="none" stroke={palette.accent} strokeOpacity="0.7" strokeWidth="1.6" />
      <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(30 60 60)" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="14" fill="#FFFFFF" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.4" />
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14"
        fontFamily="Source Serif 4, Georgia, serif"
        fontWeight="700"
      >
        {palette.label}
      </text>
      <circle cx="96" cy="40" r="4" fill={palette.accent} />
      <circle cx="24" cy="80" r="3.5" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * Bespoke dark-gradient molecular art for the 4 Classes IX–XII portrait carousel cards.
 */
export const WingPortraitArt: React.FC<{ classId: ClassId }> = ({ classId }) => {
  if (classId === '9') {
    return (
      <svg viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="p9" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#052E2B" />
            <stop offset="55%" stopColor="#065F46" />
            <stop offset="100%" stopColor="#041F1D" />
          </linearGradient>
        </defs>
        <rect width="280" height="340" fill="url(#p9)" />
        {/* Tyndall beam + Bohr shells */}
        <polygon points="0,95 280,128 280,165 0,132" fill="#A7F3D0" fillOpacity="0.12" />
        <circle cx="145" cy="128" r="72" fill="none" stroke="#6EE7B7" strokeOpacity="0.32" strokeWidth="1.4" />
        <circle cx="145" cy="128" r="46" fill="none" stroke="#D1FAE5" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="145" cy="128" r="22" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="145" cy="128" r="9" fill="#F97316" />
        <circle cx="145" cy="82" r="4.5" fill="#60A5FA" />
        <circle cx="191" cy="128" r="4.5" fill="#60A5FA" />
        <circle cx="99" cy="128" r="4.5" fill="#60A5FA" />
        <circle cx="145" cy="200" r="5" fill="#34D399" />
        <circle cx="217" cy="128" r="4.5" fill="#34D399" />
      </svg>
    );
  }
  if (classId === '10') {
    return (
      <svg viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="p10" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B150A" />
            <stop offset="55%" stopColor="#9A3412" />
            <stop offset="100%" stopColor="#1F0B05" />
          </linearGradient>
        </defs>
        <rect width="280" height="340" fill="url(#p10)" />
        {/* Carbon hexagonal graphite + reaction flask motif */}
        <g stroke="#FDBA74" strokeOpacity="0.4" strokeWidth="1.6" fill="none">
          <polygon points="140,46 184,72 184,122 140,148 96,122 96,72" />
          <polygon points="184,122 228,148 228,198 184,224 140,198 140,148" />
          <polygon points="96,122 140,148 140,198 96,224 52,198 52,148" />
        </g>
        {[
          [140, 46],
          [184, 72],
          [184, 122],
          [140, 148],
          [96, 122],
          [96, 72],
          [140, 198],
          [228, 148],
          [52, 148],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="5.5" fill={idx === 3 ? '#FDE68A' : '#FB923C'} />
        ))}
      </svg>
    );
  }
  if (classId === '11') {
    return (
      <svg viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="p11" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="55%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#0B1120" />
          </linearGradient>
        </defs>
        <rect width="280" height="340" fill="url(#p11)" />
        {/* 3d_z2 quantum orbital lobes + equatorial torus */}
        <g transform="translate(140, 130)">
          <ellipse cx="0" cy="-46" rx="26" ry="44" fill="#60A5FA" fillOpacity="0.34" stroke="#93C5FD" strokeWidth="1.5" />
          <ellipse cx="0" cy="46" rx="26" ry="44" fill="#60A5FA" fillOpacity="0.34" stroke="#93C5FD" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="64" ry="18" fill="#F59E0B" fillOpacity="0.26" stroke="#FCD34D" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="p12" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="55%" stopColor="#3730A3" />
          <stop offset="100%" stopColor="#0F0E24" />
        </linearGradient>
      </defs>
      <rect width="280" height="340" fill="url(#p12)" />
      {/* Octahedral coordination complex + galvanic wave */}
      <g transform="translate(140, 128)" stroke="#C4B5FD" strokeWidth="1.5" fill="none">
        <polygon points="0,-68 62,0 0,68 -62,0" fill="#818CF8" fillOpacity="0.18" />
        <line x1="-62" y1="0" x2="62" y2="0" strokeOpacity="0.6" />
        <line x1="0" y1="-68" x2="0" y2="68" strokeOpacity="0.6" />
        <polygon points="0,-68 30,-20 0,68 -30,20" strokeDasharray="4 3" strokeOpacity="0.7" />
        <circle cx="0" cy="0" r="11" fill="#FBBF24" stroke="none" />
        {[
          [0, -68],
          [62, 0],
          [0, 68],
          [-62, 0],
          [30, -20],
          [-30, 20],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
        ))}
      </g>
    </svg>
  );
};

export interface CloverFormulaPreviewProps {
  cation?: string;
  anion?: string;
  formula?: string;
}

/**
 * 4-Lobe Clover SVG Masked graphic for "Today's Playable Lab" (Criss-Cross Formula Builder).
 */
export const CloverMaskedPlayableArt: React.FC<CloverFormulaPreviewProps> = ({
  cation = 'Al³⁺',
  anion = 'SO₄²⁻',
  formula = 'Al₂(SO₄)₃',
}) => (
  <svg viewBox="0 0 280 280" className="w-full h-full drop-shadow-sm" aria-label={`Criss-Cross Formula Preview: ${formula}`}>
    <defs>
      {/* Organic 4-lobe clover mask */}
      <clipPath id="cloverMaskPath" clipPathUnits="objectBoundingBox">
        <path d="M 0.5,0.03 C 0.69,0.03 0.77,0.16 0.75,0.25 C 0.84,0.23 0.97,0.31 0.97,0.5 C 0.97,0.69 0.84,0.77 0.75,0.75 C 0.77,0.84 0.69,0.97 0.5,0.97 C 0.31,0.97 0.23,0.84 0.25,0.75 C 0.16,0.77 0.03,0.69 0.03,0.5 C 0.03,0.31 0.16,0.23 0.25,0.25 C 0.23,0.16 0.31,0.03 0.5,0.03 Z" />
      </clipPath>
      <linearGradient id="cloverBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1B3B6F" />
        <stop offset="50%" stopColor="#165B6E" />
        <stop offset="100%" stopColor="#0F766E" />
      </linearGradient>
    </defs>

    <g clipPath="url(#cloverMaskPath)">
      <rect width="280" height="280" fill="url(#cloverBg)" />
      {/* Subtle geometric grid */}
      <circle cx="140" cy="140" r="95" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.2" />
      <circle cx="140" cy="140" r="62" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeDasharray="4 4" />

      {/* Dynamic Criss-Cross ion circles and resultant formula */}
      <g transform="translate(0, 8)">
        {/* Cation chip */}
        <circle cx="88" cy="86" r="31" fill="#C2410C" stroke="#FDBA74" strokeWidth="2.5" />
        <text
          x="88"
          y="92"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={cation.length > 4 ? '14.5' : '17.5'}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
        >
          {cation}
        </text>

        {/* Anion chip */}
        <circle cx="192" cy="86" r="31" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2.5" />
        <text
          x="192"
          y="92"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={anion.length > 4 ? '14' : '17.5'}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
        >
          {anion}
        </text>

        {/* Crisp criss-cross arrows */}
        <line x1="106" y1="114" x2="174" y2="162" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
        <line x1="174" y1="114" x2="106" y2="162" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />

        {/* Resultant Formula Pill */}
        <rect x="54" y="170" width="172" height="44" rx="22" fill="#FFFFFF" fillOpacity="0.96" />
        <text
          x="140"
          y="198"
          textAnchor="middle"
          fill="#1A1918"
          fontSize={formula.length > 9 ? '15.5' : '18'}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
        >
          {formula}
        </text>
      </g>
    </g>
  </svg>
);

export type VseprCardPreviewId = 'CH4' | 'NH3' | 'H2O' | 'SF6';

/**
 * 8-Petal Scalloped Flower SVG Masked graphic for "3D Studio of the Day" (VSEPR Geometry).
 */
export const ScallopedFlowerVseprArt: React.FC<{ moleculeId?: VseprCardPreviewId }> = ({
  moleculeId = 'CH4',
}) => {
  const angleLabel =
    moleculeId === 'CH4'
      ? '109.5°'
      : moleculeId === 'NH3'
      ? '107°'
      : moleculeId === 'H2O'
      ? '104.5°'
      : '90°';

  const centralLabel =
    moleculeId === 'CH4' ? 'C' : moleculeId === 'NH3' ? 'N' : moleculeId === 'H2O' ? 'O' : 'S';

  return (
    <svg viewBox="0 0 280 280" className="w-full h-full drop-shadow-sm" aria-label={`VSEPR 3D Preview: ${moleculeId}`}>
      <defs>
        {/* Organic 8-petal scalloped flower mask */}
        <clipPath id="scallopedFlowerMask" clipPathUnits="objectBoundingBox">
          <path d="M 0.50,0.03 C 0.59,0.03 0.64,0.10 0.67,0.15 C 0.73,0.12 0.81,0.14 0.85,0.20 C 0.89,0.26 0.88,0.34 0.85,0.40 C 0.92,0.42 0.97,0.47 0.97,0.54 C 0.97,0.62 0.91,0.67 0.85,0.69 C 0.88,0.75 0.87,0.83 0.81,0.87 C 0.75,0.91 0.68,0.90 0.62,0.87 C 0.60,0.93 0.56,0.97 0.50,0.97 C 0.44,0.97 0.40,0.93 0.38,0.87 C 0.32,0.90 0.25,0.91 0.19,0.87 C 0.13,0.83 0.12,0.75 0.15,0.69 C 0.09,0.67 0.03,0.62 0.03,0.54 C 0.03,0.47 0.08,0.42 0.15,0.40 C 0.12,0.34 0.11,0.26 0.15,0.20 C 0.19,0.14 0.27,0.12 0.33,0.15 C 0.36,0.10 0.41,0.03 0.50,0.03 Z" />
        </clipPath>
        <linearGradient id="flowerBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="52%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <radialGradient id="centralAtom" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
        <radialGradient id="ligandAtom" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </radialGradient>
        <radialGradient id="lonePairLobe" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.88" />
          <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B45309" stopOpacity="0.1" />
        </radialGradient>
      </defs>

      <g clipPath="url(#scallopedFlowerMask)">
        <rect width="280" height="280" fill="url(#flowerBg)" />
        {/* 3D equatorial reference rings */}
        <ellipse cx="140" cy="144" rx="84" ry="26" fill="none" stroke="#93C5FD" strokeOpacity="0.28" strokeWidth="1.2" />
        <ellipse cx="140" cy="144" rx="26" ry="84" fill="none" stroke="#C4B5FD" strokeOpacity="0.22" strokeWidth="1.2" />

        {moleculeId === 'CH4' && (
          <g>
            <g stroke="#E2E8F0" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="3 3" fill="none">
              <polygon points="140,62 212,174 68,174" />
              <line x1="140" y1="62" x2="154" y2="212" />
              <line x1="212" y1="174" x2="154" y2="212" />
              <line x1="68" y1="174" x2="154" y2="212" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.9">
              <line x1="140" y1="140" x2="140" y2="62" />
              <line x1="140" y1="140" x2="212" y2="174" />
              <line x1="140" y1="140" x2="68" y2="174" />
              <line x1="140" y1="140" x2="154" y2="212" />
            </g>
            <circle cx="140" cy="62" r="15" fill="url(#ligandAtom)" />
            <circle cx="212" cy="174" r="15" fill="url(#ligandAtom)" />
            <circle cx="68" cy="174" r="15" fill="url(#ligandAtom)" />
            <circle cx="154" cy="212" r="17" fill="url(#ligandAtom)" />
          </g>
        )}

        {moleculeId === 'NH3' && (
          <g>
            {/* Amber teardrop lone pair pointing upward */}
            <path
              d="M 140 132 C 110 88, 114 48, 140 48 C 166 48, 170 88, 140 132 Z"
              fill="url(#lonePairLobe)"
              stroke="#FCD34D"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <circle cx="132" cy="74" r="4" fill="#FEF3C7" />
            <circle cx="148" cy="74" r="4" fill="#FEF3C7" />

            {/* Trigonal pyramidal N-H bonds compressed to 107° */}
            <g stroke="#E2E8F0" strokeOpacity="0.35" strokeWidth="1.3" strokeDasharray="3 3" fill="none">
              <polygon points="74,186 206,186 146,214" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.92">
              <line x1="140" y1="140" x2="74" y2="186" />
              <line x1="140" y1="140" x2="206" y2="186" />
              <line x1="140" y1="140" x2="146" y2="214" />
            </g>
            <circle cx="74" cy="186" r="15" fill="url(#ligandAtom)" />
            <circle cx="206" cy="186" r="15" fill="url(#ligandAtom)" />
            <circle cx="146" cy="214" r="17" fill="url(#ligandAtom)" />
          </g>
        )}

        {moleculeId === 'H2O' && (
          <g>
            {/* Two amber teardrop lone pairs on top flanks */}
            <path
              d="M 134 134 C 92 108, 72 74, 92 58 C 112 42, 134 78, 134 134 Z"
              fill="url(#lonePairLobe)"
              stroke="#FCD34D"
              strokeWidth="1.4"
              strokeOpacity="0.75"
            />
            <circle cx="98" cy="76" r="3.8" fill="#FEF3C7" />
            <circle cx="110" cy="68" r="3.8" fill="#FEF3C7" />

            <path
              d="M 146 134 C 188 108, 208 74, 188 58 C 168 42, 146 78, 146 134 Z"
              fill="url(#lonePairLobe)"
              stroke="#FCD34D"
              strokeWidth="1.4"
              strokeOpacity="0.75"
            />
            <circle cx="182" cy="76" r="3.8" fill="#FEF3C7" />
            <circle cx="170" cy="68" r="3.8" fill="#FEF3C7" />

            {/* Bent O-H bonds compressed to 104.5° */}
            <path
              d="M 114 172 A 42 42 0 0 0 166 172"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <g stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeOpacity="0.94">
              <line x1="140" y1="140" x2="86" y2="202" />
              <line x1="140" y1="140" x2="194" y2="202" />
            </g>
            <circle cx="86" cy="202" r="16" fill="url(#ligandAtom)" />
            <circle cx="194" cy="202" r="16" fill="url(#ligandAtom)" />
          </g>
        )}

        {moleculeId === 'SF6' && (
          <g>
            <g stroke="#E2E8F0" strokeOpacity="0.38" strokeWidth="1.3" strokeDasharray="3 3" fill="none">
              <polygon points="140,56 212,140 140,224 68,140" />
              <polygon points="94,114 186,114 186,166 94,166" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeOpacity="0.9">
              <line x1="140" y1="140" x2="140" y2="56" />
              <line x1="140" y1="140" x2="140" y2="224" />
              <line x1="140" y1="140" x2="212" y2="140" />
              <line x1="140" y1="140" x2="68" y2="140" />
              <line x1="140" y1="140" x2="184" y2="112" />
              <line x1="140" y1="140" x2="96" y2="168" />
            </g>
            <circle cx="140" cy="56" r="13.5" fill="url(#ligandAtom)" />
            <circle cx="140" cy="224" r="13.5" fill="url(#ligandAtom)" />
            <circle cx="212" cy="140" r="13.5" fill="url(#ligandAtom)" />
            <circle cx="68" cy="140" r="13.5" fill="url(#ligandAtom)" />
            <circle cx="184" cy="112" r="12" fill="url(#ligandAtom)" />
            <circle cx="96" cy="168" r="14.5" fill="url(#ligandAtom)" />
          </g>
        )}

        {/* Central Atom + Bond Angle Pill */}
        <circle cx="140" cy="140" r="22" fill="url(#centralAtom)" />
        <text
          x="140"
          y="137"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
        >
          {centralLabel}
        </text>
        <text
          x="140"
          y="150"
          textAnchor="middle"
          fill="#FEF3C7"
          fontSize="9.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
        >
          {angleLabel}
        </text>
      </g>
    </svg>
  );
};

/**
 * Clean geometric line-art beaker & atom illustration for the "Make Revision a Habit" banner.
 */
export const RevisionHabitLineArt: React.FC = () => (
  <svg viewBox="0 0 132 108" className="w-28 h-24 shrink-0" aria-hidden="true">
    {/* Soft geometric color accents */}
    <circle cx="92" cy="36" r="22" fill="#DBEAFE" className="dark:fill-blue-950/70" />
    <path d="M36 66 L76 66 L84 88 C85 91 83 94 80 94 L32 94 C29 94 27 91 28 88 Z" fill="#D1FAE5" className="dark:fill-emerald-950/70" />
    <circle cx="48" cy="40" r="7" fill="#FFEDD5" className="dark:fill-amber-950/70" />

    {/* Crisp geometric line-art Erlenmeyer flask */}
    <path
      d="M46 20 L66 20 M50 20 L50 44 L28 86 C26 90 29 94 33 94 L79 94 C83 94 86 90 84 86 L62 44 L62 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1="38" y1="68" x2="74" y2="68" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
    <circle cx="52" cy="79" r="2.5" fill="#047857" />
    <circle cx="62" cy="84" r="2" fill="#047857" />

    {/* Geometric Atom Orbitals */}
    <g transform="translate(94, 38)" stroke="#1D4ED8" className="dark:stroke-blue-400" strokeWidth="1.8" fill="none">
      <ellipse cx="0" cy="0" rx="22" ry="8.5" transform="rotate(-32)" />
      <ellipse cx="0" cy="0" rx="22" ry="8.5" transform="rotate(32)" />
      <circle cx="0" cy="0" r="3.5" fill="#C2410C" stroke="none" />
    </g>
  </svg>
);
