// Exact NCERT Class XI Table 2.2 Work Functions & Photoelectric Constants

export const H_PLANCK_JS = 6.626e-34; // J·s
export const H_PLANCK_EVS = 4.1357e-15; // eV·s
export const H_SLOPE_14 = 0.41357; // eV per (10¹⁴ Hz)
export const C_LIGHT = 3.0e8; // m s⁻¹
export const HC_EV_NM = 1240; // eV·nm (E = 1240 / λ_nm)

export interface PhotoelectricMetal {
  id: string;
  symbol: string;
  name: string;
  workFunctionEv: number; // W₀ in eV
  thresholdFreq14: number; // ν₀ in ×10¹⁴ Hz
  thresholdWavelengthNm: number; // λ₀ in nm
  plateLight: string;
  plateDark: string;
  plateBorder: string;
  note: string;
}

export const PHOTOELECTRIC_METALS: PhotoelectricMetal[] = [
  {
    id: 'Cs',
    symbol: 'Cs',
    name: 'Cesium',
    workFunctionEv: 1.9,
    thresholdFreq14: 4.59,
    thresholdWavelengthNm: 653,
    plateLight: '#D4B06A',
    plateDark: '#C8A355',
    plateBorder: '#9A7830',
    note: 'Lowest work function among alkali metals; responds across almost the entire visible spectrum (λ ≤ 653 nm).',
  },
  {
    id: 'K',
    symbol: 'K',
    name: 'Potassium',
    workFunctionEv: 2.25,
    thresholdFreq14: 5.44,
    thresholdWavelengthNm: 551,
    plateLight: '#9BA3AE',
    plateDark: '#B3BAC4',
    plateBorder: '#64748B',
    note: 'Soft alkali metal triggered by green, blue, violet, and UV light.',
  },
  {
    id: 'Na',
    symbol: 'Na',
    name: 'Sodium',
    workFunctionEv: 2.3,
    thresholdFreq14: 5.56,
    thresholdWavelengthNm: 539,
    plateLight: '#B4BCC8',
    plateDark: '#C4CCD8',
    plateBorder: '#717B8A',
    note: 'Classic NCERT textbook phototube cathode; green light barely ejects e⁻, while red/yellow produce zero current.',
  },
  {
    id: 'Li',
    symbol: 'Li',
    name: 'Lithium',
    workFunctionEv: 2.42,
    thresholdFreq14: 5.85,
    thresholdWavelengthNm: 512,
    plateLight: '#A8B0B9',
    plateDark: '#B8C0CA',
    plateBorder: '#6B7280',
    note: 'Lightest alkali metal; requires cyan/blue or shorter wavelengths (λ ≤ 512 nm).',
  },
  {
    id: 'Mg',
    symbol: 'Mg',
    name: 'Magnesium',
    workFunctionEv: 3.7,
    thresholdFreq14: 8.95,
    thresholdWavelengthNm: 335,
    plateLight: '#8E99A8',
    plateDark: '#A3AEBD',
    plateBorder: '#526071',
    note: 'Alkaline-earth metal; visible light cannot eject electrons—requires ultraviolet radiation.',
  },
  {
    id: 'Cu',
    symbol: 'Cu',
    name: 'Copper',
    workFunctionEv: 4.8,
    thresholdFreq14: 11.61,
    thresholdWavelengthNm: 258,
    plateLight: '#C8754A',
    plateDark: '#D98558',
    plateBorder: '#8C4A27',
    note: 'High work function transition metal; only deep UV photons (λ ≤ 258 nm) trigger emission.',
  },
];

export interface SpectrumInfo {
  color: string;
  glow: string;
  band: string;
  badgeBg: string;
  badgeText: string;
  isInvisible: boolean;
  beamOpacity: number;
}

/**
 * Accurate wavelength-to-RGB mapping for 150–850 nm radiation.
 */
export function wavelengthToSpectrum(lambdaNm: number): SpectrumInfo {
  if (lambdaNm < 380) {
    return {
      color: '#7C3AED',
      glow: '#A78BFA',
      band: 'UV',
      badgeBg: 'bg-[#F5F3FF] dark:bg-[#241938] border-[#DDD6FE] dark:border-[#4C3275]',
      badgeText: 'text-[#6D28D9] dark:text-violet-300',
      isInvisible: true,
      beamOpacity: 0.72,
    };
  }
  if (lambdaNm > 750) {
    return {
      color: '#991B1B',
      glow: '#DC2626',
      band: 'IR',
      badgeBg: 'bg-[#FEF2F2] dark:bg-[#2D1519] border-[#FECACA] dark:border-[#63262F]',
      badgeText: 'text-[#991B1B] dark:text-rose-300',
      isInvisible: true,
      beamOpacity: 0.48,
    };
  }

  let r = 0;
  let g = 0;
  let b = 0;
  if (lambdaNm < 440) {
    r = -(lambdaNm - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (lambdaNm < 490) {
    r = 0;
    g = (lambdaNm - 440) / (490 - 440);
    b = 1;
  } else if (lambdaNm < 510) {
    r = 0;
    g = 1;
    b = -(lambdaNm - 510) / (510 - 490);
  } else if (lambdaNm < 580) {
    r = (lambdaNm - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (lambdaNm < 645) {
    r = 1;
    g = -(lambdaNm - 645) / (645 - 580);
    b = 0;
  } else {
    r = 1;
    g = 0;
    b = 0;
  }

  let factor = 1;
  if (lambdaNm < 420) {
    factor = 0.5 + 0.5 * ((lambdaNm - 380) / 40);
  } else if (lambdaNm > 700) {
    factor = 0.45 + 0.55 * ((750 - lambdaNm) / 50);
  }

  const toHex = (v: number) =>
    Math.round(Math.max(0, Math.min(255, Math.pow(v * factor, 0.85) * 255)))
      .toString(16)
      .padStart(2, '0');
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  if (lambdaNm < 440) {
    return {
      color: hex,
      glow: '#8B5CF6',
      band: 'Violet',
      badgeBg: 'bg-[#F5F3FF] dark:bg-[#241938] border-[#DDD6FE] dark:border-[#4C3275]',
      badgeText: 'text-[#6D28D9] dark:text-violet-300',
      isInvisible: false,
      beamOpacity: 0.85,
    };
  }
  if (lambdaNm < 490) {
    return {
      color: hex,
      glow: '#38BDF8',
      band: 'Blue',
      badgeBg: 'bg-[#EFF6FF] dark:bg-[#162235] border-[#BFDBFE] dark:border-[#2C4A70]',
      badgeText: 'text-[#1D4ED8] dark:text-[#93C5FD]',
      isInvisible: false,
      beamOpacity: 0.85,
    };
  }
  if (lambdaNm < 565) {
    return {
      color: hex,
      glow: '#34D399',
      band: 'Green',
      badgeBg: 'bg-[#ECFDF5] dark:bg-[#112620] border-[#A7F3D0] dark:border-[#245746]',
      badgeText: 'text-[#047857] dark:text-emerald-300',
      isInvisible: false,
      beamOpacity: 0.85,
    };
  }
  if (lambdaNm < 590) {
    return {
      color: hex,
      glow: '#FACC15',
      band: 'Yellow',
      badgeBg: 'bg-[#FEFCE8] dark:bg-[#2C2610] border-[#FEF08A] dark:border-[#5D4F1A]',
      badgeText: 'text-[#A16207] dark:text-yellow-300',
      isInvisible: false,
      beamOpacity: 0.85,
    };
  }
  if (lambdaNm < 625) {
    return {
      color: hex,
      glow: '#FB923C',
      band: 'Orange',
      badgeBg: 'bg-[#FFF7ED] dark:bg-[#2F1E12] border-[#FED7AA] dark:border-[#5C3A20]',
      badgeText: 'text-[#C2410C] dark:text-orange-300',
      isInvisible: false,
      beamOpacity: 0.85,
    };
  }
  return {
    color: hex,
    glow: '#F87171',
    band: 'Red',
    badgeBg: 'bg-[#FEF2F2] dark:bg-[#2D1519] border-[#FECACA] dark:border-[#63262F]',
    badgeText: 'text-[#B91C1C] dark:text-rose-300',
    isInvisible: false,
    beamOpacity: 0.82,
  };
}

export function computePhotonEnergyEv(lambdaNm: number): number {
  return HC_EV_NM / lambdaNm;
}

export function computeFrequency14(lambdaNm: number): number {
  // c = 3.00 × 10⁸ m/s, λ in nm → ν = 3000 / λ × 10¹⁴ Hz
  return 3000 / lambdaNm;
}

/**
 * Physically faithful photocurrent I(V) in μA:
 * - Strictly 0 when hν ≤ W₀ or V ≤ −V₀ or intensity = 0
 * - Rises monotonically for −V₀ < V < 0 to ~0.85 × I_sat at V = 0
 * - Approaches I_sat smoothly for V > 0
 * - Linear in light intensity (%) with invariant −V₀ x-intercept
 */
export function computePhotocurrentUa(
  energyEv: number,
  workFunctionEv: number,
  intensityPct: number,
  voltageV: number
): number {
  const kMax = energyEv - workFunctionEv;
  if (kMax <= 0 || intensityPct <= 0) return 0;
  if (voltageV <= -kMax) return 0;

  const iSat = (intensityPct / 100) * 12.0; // max 12.0 μA at 100% intensity (24.0 μA on 2× comparison)
  if (voltageV < 0) {
    const u = Math.max(0, Math.min(1, (voltageV + kMax) / kMax));
    const norm = (1 - Math.exp(-3.4 * Math.pow(u, 0.85))) / (1 - Math.exp(-3.4));
    return iSat * 0.85 * norm;
  }
  return iSat * (0.85 + 0.15 * (1 - Math.exp(-2.2 * voltageV)));
}
