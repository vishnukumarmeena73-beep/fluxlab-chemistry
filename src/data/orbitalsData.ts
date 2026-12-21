// Exact hydrogenic radial wavefunctions (a₀ = 1, Z = 1) & real spherical harmonics

export type OrbitalId =
  | '1s'
  | '2s'
  | '3s'
  | '2px'
  | '2py'
  | '2pz'
  | '3pz'
  | '3dxy'
  | '3dyz'
  | '3dxz'
  | '3dx2y2'
  | '3dz2';

export type SubshellKey = 's' | 'p' | 'd';
export type RadialKey = '1s' | '2s' | '3s' | '2p' | '3p' | '3d';

export interface OrbitalDef {
  id: OrbitalId;
  subshell: SubshellKey;
  radialKey: RadialKey;
  n: number;
  l: 0 | 1 | 2;
  mlLabel: string; // e.g. "0", "±1", "±2"
  prefix: string; // e.g. "2p", "3d"
  sub: string; // e.g. "x", "z", "x²−y²", "z²"
  angularFormula: string;
  angularNodeDesc: string;
  cftGroup?: 'eg' | 't2g';
  maxPlotR: number; // r / a₀ max for radial SVG plot
  cloudMaxR: number; // r / a₀ max for Monte-Carlo |ψ|² cloud
  radialNodesA0: number[]; // exact zeros of R(r) in units of a₀
  radialPeakA0: number; // primary peak of r² R²(r) in units of a₀
  lobeScale: number; // visual scale in Three.js scene units
  cutawayRadii?: Array<{ r: number; sign: 1 | -1 }>; // concentric radial shells for Octant Cutaway
  note: string;
}

export const ORBITALS_LIST: OrbitalDef[] = [
  {
    id: '1s',
    subshell: 's',
    radialKey: '1s',
    n: 1,
    l: 0,
    mlLabel: '0',
    prefix: '1s',
    sub: '',
    angularFormula: 'Constant (spherically symmetric)',
    angularNodeDesc: 'None (l = 0)',
    maxPlotR: 7,
    cloudMaxR: 5.2,
    radialNodesA0: [],
    radialPeakA0: 1.0,
    lobeScale: 2.35,
    note: 'Highest electron density sits at the nucleus for |ψ|², while the spherical shell probability 4πr²R² peaks at the Bohr radius r = 1.00 a₀.',
  },
  {
    id: '2s',
    subshell: 's',
    radialKey: '2s',
    n: 2,
    l: 0,
    mlLabel: '0',
    prefix: '2s',
    sub: '',
    angularFormula: 'Constant (spherically symmetric)',
    angularNodeDesc: 'None (l = 0)',
    maxPlotR: 13,
    cloudMaxR: 10.5,
    radialNodesA0: [2.0],
    radialPeakA0: 5.24,
    lobeScale: 2.85,
    cutawayRadii: [
      { r: 0.92, sign: 1 },
      { r: 2.85, sign: -1 },
    ],
    note: 'Contains 1 spherical radial node at r = 2.00 a₀ where R(r) flips sign from +ψ inside to −ψ outside. Use Octant Cutaway or Cloud mode to inspect the empty gap!',
  },
  {
    id: '3s',
    subshell: 's',
    radialKey: '3s',
    n: 3,
    l: 0,
    mlLabel: '0',
    prefix: '3s',
    sub: '',
    angularFormula: 'Constant (spherically symmetric)',
    angularNodeDesc: 'None (l = 0)',
    maxPlotR: 22,
    cloudMaxR: 19.5,
    radialNodesA0: [1.9, 7.1],
    radialPeakA0: 13.07,
    lobeScale: 3.3,
    cutawayRadii: [
      { r: 0.65, sign: 1 },
      { r: 1.85, sign: -1 },
      { r: 3.3, sign: 1 },
    ],
    note: 'Contains 2 spherical radial nodes at r = 1.90 a₀ and 7.10 a₀, dividing the 3s orbital into three concentric alternating-phase shells (+ψ / −ψ / +ψ).',
  },
  {
    id: '2px',
    subshell: 'p',
    radialKey: '2p',
    n: 2,
    l: 1,
    mlLabel: '±1',
    prefix: '2p',
    sub: 'x',
    angularFormula: 'sin θ cos φ',
    angularNodeDesc: '1 nodal plane: yz-plane (x = 0)',
    maxPlotR: 12,
    cloudMaxR: 9.8,
    radialNodesA0: [],
    radialPeakA0: 4.0,
    lobeScale: 3.25,
    note: 'Two opposite-phase lobes oriented along ±x with zero electron probability anywhere on the yz nodal plane (x = 0).',
  },
  {
    id: '2py',
    subshell: 'p',
    radialKey: '2p',
    n: 2,
    l: 1,
    mlLabel: '±1',
    prefix: '2p',
    sub: 'y',
    angularFormula: 'sin θ sin φ',
    angularNodeDesc: '1 nodal plane: xz-plane (y = 0)',
    maxPlotR: 12,
    cloudMaxR: 9.8,
    radialNodesA0: [],
    radialPeakA0: 4.0,
    lobeScale: 3.25,
    note: 'Two opposite-phase lobes oriented along ±y, strictly perpendicular to both pₓ and pz; nodal plane is xz (y = 0).',
  },
  {
    id: '2pz',
    subshell: 'p',
    radialKey: '2p',
    n: 2,
    l: 1,
    mlLabel: '0',
    prefix: '2p',
    sub: 'z',
    angularFormula: 'cos θ',
    angularNodeDesc: '1 nodal plane: xy-plane (z = 0)',
    maxPlotR: 12,
    cloudMaxR: 9.8,
    radialNodesA0: [],
    radialPeakA0: 4.0,
    lobeScale: 3.25,
    note: 'Stands vertically upright along ±z (NCERT Fig. 2.14). Corresponds uniquely to mₗ = 0 with nodal plane xy (z = 0).',
  },
  {
    id: '3pz',
    subshell: 'p',
    radialKey: '3p',
    n: 3,
    l: 1,
    mlLabel: '0',
    prefix: '3p',
    sub: 'z',
    angularFormula: 'cos θ',
    angularNodeDesc: '1 nodal plane: xy-plane (z = 0)',
    maxPlotR: 22,
    cloudMaxR: 18.5,
    radialNodesA0: [6.0],
    radialPeakA0: 12.0,
    lobeScale: 3.35,
    cutawayRadii: [
      { r: 1.5, sign: -1 },
      { r: 3.35, sign: 1 },
    ],
    note: 'Same dumbbell angular symmetry as 2pz, plus 1 spherical radial node at r = 6.00 a₀ giving nested opposite-phase inner and outer lobes.',
  },
  {
    id: '3dxy',
    subshell: 'd',
    radialKey: '3d',
    n: 3,
    l: 2,
    mlLabel: '±2',
    prefix: '3d',
    sub: 'xy',
    angularFormula: 'sin²θ sin(2φ)',
    angularNodeDesc: '2 nodal planes: x = 0 & y = 0',
    cftGroup: 't2g',
    maxPlotR: 22,
    cloudMaxR: 18.0,
    radialNodesA0: [],
    radialPeakA0: 9.0,
    lobeScale: 3.45,
    note: 'Non-axial t₂g orbital: four cloverleaf lobes nestle between the x and y axes (45° diagonals), avoiding head-on octahedral ligand repulsion.',
  },
  {
    id: '3dyz',
    subshell: 'd',
    radialKey: '3d',
    n: 3,
    l: 2,
    mlLabel: '±1',
    prefix: '3d',
    sub: 'yz',
    angularFormula: 'sin(2θ) sin φ',
    angularNodeDesc: '2 nodal planes: y = 0 & z = 0',
    cftGroup: 't2g',
    maxPlotR: 22,
    cloudMaxR: 18.0,
    radialNodesA0: [],
    radialPeakA0: 9.0,
    lobeScale: 3.45,
    note: 'Non-axial t₂g orbital lying in the yz-plane with lobes strictly between the y and z axes.',
  },
  {
    id: '3dxz',
    subshell: 'd',
    radialKey: '3d',
    n: 3,
    l: 2,
    mlLabel: '±1',
    prefix: '3d',
    sub: 'xz',
    angularFormula: 'sin(2θ) cos φ',
    angularNodeDesc: '2 nodal planes: x = 0 & z = 0',
    cftGroup: 't2g',
    maxPlotR: 22,
    cloudMaxR: 18.0,
    radialNodesA0: [],
    radialPeakA0: 9.0,
    lobeScale: 3.45,
    note: 'Non-axial t₂g orbital lying in the xz-plane with lobes strictly between the x and z axes.',
  },
  {
    id: '3dx2y2',
    subshell: 'd',
    radialKey: '3d',
    n: 3,
    l: 2,
    mlLabel: '±2',
    prefix: '3d',
    sub: 'x²−y²',
    angularFormula: 'sin²θ cos(2φ)',
    angularNodeDesc: '2 diagonal nodal planes: y = x & y = −x',
    cftGroup: 'eg',
    maxPlotR: 22,
    cloudMaxR: 18.0,
    radialNodesA0: [],
    radialPeakA0: 9.0,
    lobeScale: 3.45,
    note: 'Axial eg orbital: four lobes point directly along ±x and ±y axes, experiencing strong repulsion from octahedral ligands along those axes.',
  },
  {
    id: '3dz2',
    subshell: 'd',
    radialKey: '3d',
    n: 3,
    l: 2,
    mlLabel: '0',
    prefix: '3d',
    sub: 'z²',
    angularFormula: '3 cos²θ − 1',
    angularNodeDesc: '2 nodal cones: θ = 54.7° & 125.3°',
    cftGroup: 'eg',
    maxPlotR: 22,
    cloudMaxR: 18.0,
    radialNodesA0: [],
    radialPeakA0: 9.0,
    lobeScale: 1.78, // max |3cos²θ − 1| = 2.0 → lobe tip = 3.56, equatorial ring = 1.78
    note: 'Axial eg orbital (mₗ = 0): two vertical +ψ lobes along ±z plus a −ψ equatorial torus ring in the xy-plane separated by two nodal cones at θ = arccos(±1/√3) ≈ 54.74°.',
  },
];

export const ORBITALS_BY_ID: Record<OrbitalId, OrbitalDef> = ORBITALS_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<OrbitalId, OrbitalDef>
);

/**
 * Exact normalized hydrogenic radial wavefunction R_{n,l}(r) in atomic units (a₀ = 1, Z = 1),
 * satisfying ∫₀^∞ r² [R_{n,l}(r)]² dr = 1.
 */
export function evalRadialR(key: RadialKey, r: number): number {
  switch (key) {
    case '1s':
      return 2 * Math.exp(-r);
    case '2s':
      return (1 / (2 * Math.SQRT2)) * (2 - r) * Math.exp(-r / 2);
    case '3s':
      return (2 / (81 * Math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3);
    case '2p':
      return (1 / (2 * Math.sqrt(6))) * r * Math.exp(-r / 2);
    case '3p':
      return (4 / (81 * Math.sqrt(6))) * (6 - r) * r * Math.exp(-r / 3);
    case '3d':
      return (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
  }
}

/**
 * Exact real spherical harmonic angular shape factor f(θ, φ) (unnormalized constants dropped
 * for clean visual lobe proportions while keeping exact nodal planes/cones and lobe ratios).
 */
export function evalAngularShape(id: OrbitalId, theta: number, phi: number): number {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  switch (id) {
    case '1s':
    case '2s':
    case '3s':
      return 1;
    case '2px':
      return sinT * Math.cos(phi);
    case '2py':
      return sinT * Math.sin(phi);
    case '2pz':
    case '3pz':
      return cosT;
    case '3dxy':
      return sinT * sinT * Math.sin(2 * phi);
    case '3dyz':
      return Math.sin(2 * theta) * Math.sin(phi);
    case '3dxz':
      return Math.sin(2 * theta) * Math.cos(phi);
    case '3dx2y2':
      return sinT * sinT * Math.cos(2 * phi);
    case '3dz2':
      return 3 * cosT * cosT - 1;
  }
}

/**
 * Generates exact Monte-Carlo rejection-sampled 3D electron-density points (physics Z-up coords)
 * weighted by |ψ_{n,l,m}(r, θ, φ)|² · r² sin θ.
 */
export function sampleProbabilityCloud(
  orb: OrbitalDef,
  targetCount: number
): { positions: Float32Array; signs: Int8Array; cloudScale: number } {
  const maxR = orb.cloudMaxR;
  const cloudScale = 3.55 / maxR;

  // Pre-estimate maximum density envelope for fast rejection sampling
  let maxEnv = 0;
  for (let i = 1; i <= 120; i++) {
    const r = (i / 120) * maxR;
    const rr = evalRadialR(orb.radialKey, r);
    const env = r * r * rr * rr;
    if (env > maxEnv) maxEnv = env;
  }
  const maxAng = orb.id === '3dz2' ? 2.0 : 1.0;
  const maxPdf = maxEnv * maxAng * maxAng * 1.04;

  const positions = new Float32Array(targetCount * 3);
  const signs = new Int8Array(targetCount);
  let accepted = 0;
  let guard = 0;
  const maxAttempts = targetCount * 140;

  while (accepted < targetCount && guard < maxAttempts) {
    guard++;
    const r = Math.random() * maxR;
    const cosTheta = Math.random() * 2 - 1; // uniform sin θ dθ sampling!
    const theta = Math.acos(cosTheta);
    const phi = Math.random() * Math.PI * 2;

    const R = evalRadialR(orb.radialKey, r);
    const Y = evalAngularShape(orb.id, theta, phi);
    const psi = R * Y;
    const pdf = r * r * psi * psi;

    if (Math.random() * maxPdf <= pdf) {
      const sinT = Math.sin(theta);
      const px = r * sinT * Math.cos(phi) * cloudScale;
      const py = r * sinT * Math.sin(phi) * cloudScale;
      const pz = r * cosTheta * cloudScale;
      positions[accepted * 3] = px;
      positions[accepted * 3 + 1] = py;
      positions[accepted * 3 + 2] = pz;
      signs[accepted] = psi >= 0 ? 1 : -1;
      accepted++;
    }
  }

  return {
    positions: positions.slice(0, accepted * 3),
    signs: signs.slice(0, accepted),
    cloudScale,
  };
}
