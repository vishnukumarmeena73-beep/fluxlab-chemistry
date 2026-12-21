import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, EyeOff, HelpCircle, CheckCircle2, XCircle, Shuffle } from 'lucide-react';
import { MathTex } from '../MathTex';

export type VseprMoleculeId =
  | 'BeCl2'
  | 'BF3'
  | 'CH4'
  | 'NH3'
  | 'H2O'
  | 'PCl5'
  | 'SF4'
  | 'ClF3'
  | 'SF6'
  | 'BrF5'
  | 'XeF4';

interface VseprMoleculeConfig {
  id: VseprMoleculeId;
  formulaDisplay: string;
  formulaLatex: string;
  name: string;
  hybridization: string;
  hybridizationLatex: string;
  stericNumber: number;
  bp: number;
  lp: number;
  electronGeometry: string;
  molecularShape: string;
  bondAngles: string;
  isPolar: boolean;
  dipoleSummary: string;
  bondVectors: [number, number, number][];
  lonePairVectors: [number, number, number][];
  netDipoleVector?: [number, number, number];
  anglePair: [number, number];
  angleLabel: string;
  valenceClue: string;
  curatorialNote: string;
}

const VSEPR_MOLECULES: VseprMoleculeConfig[] = [
  {
    id: 'BeCl2',
    formulaDisplay: 'BeCl₂',
    formulaLatex: '\\text{BeCl}_2',
    name: 'Beryllium Chloride',
    hybridization: 'sp',
    hybridizationLatex: 'sp',
    stericNumber: 2,
    bp: 2,
    lp: 0,
    electronGeometry: 'Linear',
    molecularShape: 'Linear',
    bondAngles: '180°',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [2.1, 0, 0],
      [-2.1, 0, 0],
    ],
    lonePairVectors: [],
    anglePair: [0, 1],
    angleLabel: '180°',
    valenceClue: 'Be (2 valence e⁻) + 2 Cl single bonds → 2 BP, 0 LP',
    curatorialNote:
      'Two sp bonding domains align strictly 180° apart; opposing Be–Cl bond dipoles cancel completely.',
  },
  {
    id: 'BF3',
    formulaDisplay: 'BF₃',
    formulaLatex: '\\text{BF}_3',
    name: 'Boron Trifluoride',
    hybridization: 'sp²',
    hybridizationLatex: 'sp^2',
    stericNumber: 3,
    bp: 3,
    lp: 0,
    electronGeometry: 'Trigonal Planar',
    molecularShape: 'Trigonal Planar',
    bondAngles: '120°',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [2.05, 0, 0],
      [-1.025, 0, 1.775],
      [-1.025, 0, -1.775],
    ],
    lonePairVectors: [],
    anglePair: [0, 1],
    angleLabel: '120°',
    valenceClue: 'B (3 valence e⁻) + 3 F atoms → 3 BP, 0 LP',
    curatorialNote:
      'Three coplanar sp² B–F bonds sit at exact 120° intervals so their vector sum cancels to zero.',
  },
  {
    id: 'CH4',
    formulaDisplay: 'CH₄',
    formulaLatex: '\\text{CH}_4',
    name: 'Methane',
    hybridization: 'sp³',
    hybridizationLatex: 'sp^3',
    stericNumber: 4,
    bp: 4,
    lp: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral',
    bondAngles: '109.5°',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [0, 2.05, 0],
      [1.93, -0.68, 0],
      [-0.965, -0.68, 1.67],
      [-0.965, -0.68, -1.67],
    ],
    lonePairVectors: [],
    anglePair: [0, 1],
    angleLabel: '109.5°',
    valenceClue: 'C (4 valence e⁻) + 4 H atoms → 4 BP, 0 LP',
    curatorialNote:
      'Ideal regular tetrahedron with four identical BP–BP repulsions at 109.5° and complete 3D dipole cancellation.',
  },
  {
    id: 'NH3',
    formulaDisplay: 'NH₃',
    formulaLatex: '\\text{NH}_3',
    name: 'Ammonia',
    hybridization: 'sp³',
    hybridizationLatex: 'sp^3',
    stericNumber: 4,
    bp: 3,
    lp: 1,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Trigonal Pyramidal',
    bondAngles: '107°',
    isPolar: true,
    dipoleSummary: 'Polar (μ = 1.47 D)',
    bondVectors: [
      [1.86, -0.82, 0],
      [-0.93, -0.82, 1.61],
      [-0.93, -0.82, -1.61],
    ],
    lonePairVectors: [[0, 1.75, 0]],
    netDipoleVector: [0, 2.35, 0],
    anglePair: [0, 1],
    angleLabel: '107°',
    valenceClue: 'N (5 valence e⁻) + 3 H atoms → 3 BP, 1 LP',
    curatorialNote:
      'One bulky lone pair on nitrogen exerts stronger LP–BP repulsion than BP–BP, compressing H–N–H from 109.5° to 107°.',
  },
  {
    id: 'H2O',
    formulaDisplay: 'H₂O',
    formulaLatex: '\\text{H}_2\\text{O}',
    name: 'Water',
    hybridization: 'sp³',
    hybridizationLatex: 'sp^3',
    stericNumber: 4,
    bp: 2,
    lp: 2,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Bent / V-Shaped',
    bondAngles: '104.5°',
    isPolar: true,
    dipoleSummary: 'Polar (μ = 1.85 D)',
    bondVectors: [
      [1.59, -1.24, 0],
      [-1.59, -1.24, 0],
    ],
    lonePairVectors: [
      [0, 1.15, 1.38],
      [0, 1.15, -1.38],
    ],
    netDipoleVector: [0, 2.35, 0],
    anglePair: [0, 1],
    angleLabel: '104.5°',
    valenceClue: 'O (6 valence e⁻) + 2 H atoms → 2 BP, 2 LP',
    curatorialNote:
      'Two lone pairs generate maximum LP–LP repulsion, pushing the two O–H bonds down to 104.5° in a polar V-shape.',
  },
  {
    id: 'PCl5',
    formulaDisplay: 'PCl₅',
    formulaLatex: '\\text{PCl}_5',
    name: 'Phosphorus Pentachloride',
    hybridization: 'sp³d',
    hybridizationLatex: 'sp^3d',
    stericNumber: 5,
    bp: 5,
    lp: 0,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularShape: 'Trigonal Bipyramidal',
    bondAngles: '120° (eq) · 90° (ax)',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [0, 2.35, 0],
      [0, -2.35, 0],
      [2.0, 0, 0],
      [-1.0, 0, 1.73],
      [-1.0, 0, -1.73],
    ],
    lonePairVectors: [],
    anglePair: [0, 2],
    angleLabel: '90° (ax–eq)',
    valenceClue: 'P (5 valence e⁻) + 5 Cl atoms → 5 BP, 0 LP',
    curatorialNote:
      'Axial P–Cl bonds (240 pm) experience three 90° repulsions and are longer and weaker than equatorial bonds (202 pm).',
  },
  {
    id: 'SF4',
    formulaDisplay: 'SF₄',
    formulaLatex: '\\text{SF}_4',
    name: 'Sulphur Tetrafluoride',
    hybridization: 'sp³d',
    hybridizationLatex: 'sp^3d',
    stericNumber: 5,
    bp: 4,
    lp: 1,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularShape: 'See-Saw',
    bondAngles: '101.5° (eq) · 173° (ax)',
    isPolar: true,
    dipoleSummary: 'Polar (μ = 0.63 D)',
    bondVectors: [
      [-0.25, 2.2, 0],
      [-0.25, -2.2, 0],
      [-1.15, 0, 1.62],
      [-1.15, 0, -1.62],
    ],
    lonePairVectors: [[1.85, 0, 0]],
    netDipoleVector: [-2.2, 0, 0],
    anglePair: [2, 3],
    angleLabel: '101.5°',
    valenceClue: 'S (6 valence e⁻) + 4 F atoms → 4 BP, 1 LP',
    curatorialNote:
      'The lone pair occupies an equatorial site (only two 90° interactions instead of three), bending the molecule into a See-Saw.',
  },
  {
    id: 'ClF3',
    formulaDisplay: 'ClF₃',
    formulaLatex: '\\text{ClF}_3',
    name: 'Chlorine Trifluoride',
    hybridization: 'sp³d',
    hybridizationLatex: 'sp^3d',
    stericNumber: 5,
    bp: 3,
    lp: 2,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularShape: 'Bent T-Shaped',
    bondAngles: '87.5°',
    isPolar: true,
    dipoleSummary: 'Polar (μ = 0.56 D)',
    bondVectors: [
      [0.18, 2.15, 0],
      [0.18, -2.15, 0],
      [2.05, 0, 0],
    ],
    lonePairVectors: [
      [-1.1, 0, 1.5],
      [-1.1, 0, -1.5],
    ],
    netDipoleVector: [2.25, 0, 0],
    anglePair: [0, 2],
    angleLabel: '87.5°',
    valenceClue: 'Cl (7 valence e⁻) + 3 F atoms → 3 BP, 2 LP',
    curatorialNote:
      'Both lone pairs occupy equatorial positions to minimize 90° repulsions, compressing the axial F–Cl–F angle to 87.5° (Bent T-shape).',
  },
  {
    id: 'SF6',
    formulaDisplay: 'SF₆',
    formulaLatex: '\\text{SF}_6',
    name: 'Sulphur Hexafluoride',
    hybridization: 'sp³d²',
    hybridizationLatex: 'sp^3d^2',
    stericNumber: 6,
    bp: 6,
    lp: 0,
    electronGeometry: 'Octahedral',
    molecularShape: 'Octahedral',
    bondAngles: '90° · 180°',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [2.05, 0, 0],
      [-2.05, 0, 0],
      [0, 2.05, 0],
      [0, -2.05, 0],
      [0, 0, 2.05],
      [0, 0, -2.05],
    ],
    lonePairVectors: [],
    anglePair: [0, 2],
    angleLabel: '90°',
    valenceClue: 'S (6 valence e⁻) + 6 F atoms → 6 BP, 0 LP',
    curatorialNote:
      'Six equivalent sp³d² bonds align along ±x, ±y, ±z axes at 90°, producing perfect Oh symmetry with zero dipole moment.',
  },
  {
    id: 'BrF5',
    formulaDisplay: 'BrF₅',
    formulaLatex: '\\text{BrF}_5',
    name: 'Bromine Pentafluoride',
    hybridization: 'sp³d²',
    hybridizationLatex: 'sp^3d^2',
    stericNumber: 6,
    bp: 5,
    lp: 1,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square Pyramidal',
    bondAngles: '84.8°',
    isPolar: true,
    dipoleSummary: 'Polar (μ = 1.51 D)',
    bondVectors: [
      [0, 2.08, 0],
      [2.0, 0.22, 0],
      [-2.0, 0.22, 0],
      [0, 0.22, 2.0],
      [0, 0.22, -2.0],
    ],
    lonePairVectors: [[0, -1.8, 0]],
    netDipoleVector: [0, 2.35, 0],
    anglePair: [0, 1],
    angleLabel: '84.8°',
    valenceClue: 'Br (7 valence e⁻) + 5 F atoms → 5 BP, 1 LP',
    curatorialNote:
      'One basal lone pair pushes the four equatorial F atoms slightly upward, compressing axial-equatorial angles from 90° to 84.8°.',
  },
  {
    id: 'XeF4',
    formulaDisplay: 'XeF₄',
    formulaLatex: '\\text{XeF}_4',
    name: 'Xenon Tetrafluoride',
    hybridization: 'sp³d²',
    hybridizationLatex: 'sp^3d^2',
    stericNumber: 6,
    bp: 4,
    lp: 2,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square Planar',
    bondAngles: '90°',
    isPolar: false,
    dipoleSummary: 'Non-Polar (μ = 0 D)',
    bondVectors: [
      [2.05, 0, 0],
      [-2.05, 0, 0],
      [0, 0, 2.05],
      [0, 0, -2.05],
    ],
    lonePairVectors: [
      [0, 1.8, 0],
      [0, -1.8, 0],
    ],
    anglePair: [0, 2],
    angleLabel: '90°',
    valenceClue: 'Xe (8 valence e⁻) + 4 F atoms → 4 BP, 2 LP',
    curatorialNote:
      'Two lone pairs position trans (180° apart) above and below the plane to minimize LP–LP repulsion, leaving a symmetric non-polar Square Planar molecule.',
  },
];

const HYBRIDIZATION_OPTIONS = ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²'];
const SHAPE_OPTIONS = [
  'Linear',
  'Trigonal Planar',
  'Tetrahedral',
  'Trigonal Pyramidal',
  'Bent / V-Shaped',
  'Trigonal Bipyramidal',
  'See-Saw',
  'Bent T-Shaped',
  'Octahedral',
  'Square Pyramidal',
  'Square Planar',
];

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
})();

const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

/**
 * Procedural teardrop LatheGeometry for translucent lone-pair electron clouds.
 */
function createTeardropGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 at central atom -> 1 at tip
    const y = t * 1.65;
    // Narrow neck near central atom, plump bulb near outer cloud
    const r = Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.54;
    pts.push(new THREE.Vector2(Math.max(0.001, r), y));
  }
  return new THREE.LatheGeometry(pts, 28);
}

export interface VseprStudio3DProps {
  initialMoleculeId?: VseprMoleculeId;
}

export const VseprStudio3D: React.FC<VseprStudio3DProps> = ({ initialMoleculeId = 'CH4' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<VseprMoleculeId>(initialMoleculeId);
  const [showLonePairs, setShowLonePairs] = useState<boolean>(true);
  const [showBondAngles, setShowBondAngles] = useState<boolean>(true);
  const [showDipoles, setShowDipoles] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  // Predict the Shape Quiz State
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizRevealed, setQuizRevealed] = useState<boolean>(false);
  const [guessHyb, setGuessHyb] = useState<string>('');
  const [guessShape, setGuessShape] = useState<string>('');
  const [quizChecked, setQuizChecked] = useState<boolean>(false);

  useEffect(() => {
    setSelectedId(initialMoleculeId);
  }, [initialMoleculeId]);

  const activeConfig =
    VSEPR_MOLECULES.find((m) => m.id === selectedId) || VSEPR_MOLECULES[2];

  const stateRef = useRef({
    molecule: activeConfig,
    showLonePairs: true,
    showBondAngles: true,
    showDipoles: false,
  });

  const rebuildRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current.molecule = activeConfig;
    stateRef.current.showLonePairs = showLonePairs;
    stateRef.current.showBondAngles = showBondAngles;
    stateRef.current.showDipoles = showDipoles;
    if (rebuildRef.current) rebuildRef.current();
  }, [activeConfig, showLonePairs, showBondAngles, showDipoles]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    // Offset off-axis (azimuth +26°, elevation +18°) so all CH₄/PCl₅/SF₄/SF₆/XeF₄ atoms are visible immediately
    camera.position.set(2.92, 2.16, 5.99);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envMap;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xfffbeb, 0x1e293b, 0.95);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(4, 6, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x2563eb, 1.15);
    rim.position.set(-5, -3, -4);
    scene.add(rim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const centralGeo = new THREE.SphereGeometry(0.46, 32, 32);
    const ligandGeo = new THREE.SphereGeometry(0.32, 28, 28);
    const bondGeo = new THREE.CylinderGeometry(0.065, 0.065, 1, 18);
    const teardropGeo = createTeardropGeometry();
    const electronDotGeo = new THREE.SphereGeometry(0.085, 16, 16);

    const centralMat = new THREE.MeshPhysicalMaterial({
      color: 0xc2410c,
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 0.85,
    });

    const ligandMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      metalness: 0.4,
      roughness: 0.25,
      clearcoat: 0.8,
    });

    const bondMat = new THREE.MeshStandardMaterial({
      color: 0x57534e,
      metalness: 0.65,
      roughness: 0.3,
    });

    const lonePairMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.42,
      roughness: 0.15,
      metalness: 0.05,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const electronDotMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });

    const angleArcMat = new THREE.LineBasicMaterial({
      color: 0x047857,
      transparent: true,
      opacity: 0.9,
    });

    const dynamicGeometries: THREE.BufferGeometry[] = [];
    const dynamicMaterials: THREE.Material[] = [];

    const clearDynamic = () => {
      while (rootGroup.children.length > 0) {
        rootGroup.remove(rootGroup.children[0]);
      }
      while (dynamicGeometries.length > 0) {
        dynamicGeometries.pop()?.dispose();
      }
      while (dynamicMaterials.length > 0) {
        dynamicMaterials.pop()?.dispose();
      }
    };

    const buildScene = () => {
      clearDynamic();

      const { molecule, showLonePairs: lpOn, showBondAngles: anglesOn, showDipoles: dipolesOn } =
        stateRef.current;

      const centerAtom = new THREE.Mesh(centralGeo, centralMat);
      rootGroup.add(centerAtom);

      // Bonding ligands & cylinders
      molecule.bondVectors.forEach(([x, y, z]) => {
        const target = new THREE.Vector3(x, y, z);
        const lig = new THREE.Mesh(ligandGeo, ligandMat);
        lig.position.copy(target);
        rootGroup.add(lig);

        _mid.copy(target).multiplyScalar(0.5);
        _dir.copy(target);
        const len = _dir.length();
        _dir.normalize();

        const bond = new THREE.Mesh(bondGeo, bondMat);
        bond.position.copy(_mid);
        bond.quaternion.setFromUnitVectors(_up, _dir);
        bond.scale.set(1, len, 1);
        rootGroup.add(bond);

        // Bond dipole arrows when polarity toggle is ON
        if (dipolesOn) {
          const arrowDir = _dir.clone();
          const arrowOrigin = arrowDir.clone().multiplyScalar(0.55);
          const bondArrow = new THREE.ArrowHelper(
            arrowDir,
            arrowOrigin,
            Math.max(0.8, len - 0.85),
            0x0284c7,
            0.28,
            0.18
          );
          rootGroup.add(bondArrow);
        }
      });

      // Translucent Amber Teardrop Lone Pair Lobes
      if (lpOn && molecule.lonePairVectors.length > 0) {
        molecule.lonePairVectors.forEach(([lx, ly, lz]) => {
          const lpDir = new THREE.Vector3(lx, ly, lz).normalize();
          const lpGroup = new THREE.Group();
          lpGroup.quaternion.setFromUnitVectors(_up, lpDir);

          const lobe = new THREE.Mesh(teardropGeo, lonePairMat);
          lobe.position.set(0, 0.22, 0);
          lobe.renderOrder = 2;
          lpGroup.add(lobe);

          // Twin electron spheres nestled inside the teardrop cloud
          const e1 = new THREE.Mesh(electronDotGeo, electronDotMat);
          e1.position.set(-0.16, 1.28, 0);
          const e2 = new THREE.Mesh(electronDotGeo, electronDotMat);
          e2.position.set(0.16, 1.28, 0);
          lpGroup.add(e1, e2);

          rootGroup.add(lpGroup);
        });
      }

      // 3D Bond Angle Arc Guide between primary pair
      if (anglesOn && molecule.bondVectors.length >= 2) {
        const [iA, iB] = molecule.anglePair;
        const vA = new THREE.Vector3(...molecule.bondVectors[iA]).normalize();
        const vB = new THREE.Vector3(...molecule.bondVectors[iB]).normalize();
        const arcPts: THREE.Vector3[] = [];
        const arcRadius = 1.05;
        const segments = 24;

        // Handle 180° linear case cleanly with an orthogonal lift
        const dot = THREE.MathUtils.clamp(vA.dot(vB), -1, 1);
        if (dot < -0.99) {
          const ortho = new THREE.Vector3(0, 1, 0);
          for (let i = 0; i <= segments; i++) {
            const theta = (i / segments) * Math.PI;
            const pt = vA
              .clone()
              .multiplyScalar(Math.cos(theta))
              .add(ortho.clone().multiplyScalar(Math.sin(theta)))
              .multiplyScalar(arcRadius);
            arcPts.push(pt);
          }
        } else {
          for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const pt = new THREE.Vector3()
              .copy(vA)
              .lerp(vB, t)
              .normalize()
              .multiplyScalar(arcRadius);
            arcPts.push(pt);
          }
        }

        const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
        dynamicGeometries.push(arcGeo);
        const arcLine = new THREE.Line(arcGeo, angleArcMat);
        rootGroup.add(arcLine);
      }

      // Net Resultant Molecular Dipole Vector (for Polar Molecules)
      if (dipolesOn && molecule.isPolar && molecule.netDipoleVector) {
        const netVec = new THREE.Vector3(...molecule.netDipoleVector);
        const netLen = netVec.length();
        const netDir = netVec.clone().normalize();
        const netArrow = new THREE.ArrowHelper(
          netDir,
          new THREE.Vector3(0, 0, 0),
          netLen + 0.35,
          0xdc2626,
          0.42,
          0.26
        );
        rootGroup.add(netArrow);
      }

      // Subtle outer wireframe cage for polyhedral geometry comprehension
      if (molecule.bondVectors.length >= 3) {
        const linePoints: THREE.Vector3[] = [];
        for (let i = 0; i < molecule.bondVectors.length; i++) {
          for (let j = i + 1; j < molecule.bondVectors.length; j++) {
            const v1 = new THREE.Vector3(...molecule.bondVectors[i]);
            const v2 = new THREE.Vector3(...molecule.bondVectors[j]);
            if (v1.distanceTo(v2) < 3.6) {
              linePoints.push(v1, v2);
            }
          }
        }
        if (linePoints.length > 0) {
          const cageGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
          const cageMat = new THREE.LineBasicMaterial({
            color: 0x78716c,
            transparent: true,
            opacity: 0.28,
          });
          dynamicGeometries.push(cageGeo);
          dynamicMaterials.push(cageMat);
          rootGroup.add(new THREE.LineSegments(cageGeo, cageMat));
        }
      }
    };

    rebuildRef.current = buildScene;
    buildScene();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;

    const clock = new THREE.Clock();
    let frameId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      const dt = Math.min(clock.getDelta(), 0.1);
      rootGroup.rotation.y += dt * 0.28;
      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      clearDynamic();
      controls.dispose();
      centralGeo.dispose();
      ligandGeo.dispose();
      bondGeo.dispose();
      teardropGeo.dispose();
      electronDotGeo.dispose();
      centralMat.dispose();
      ligandMat.dispose();
      bondMat.dispose();
      lonePairMat.dispose();
      electronDotMat.dispose();
      angleArcMat.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const startRandomQuiz = () => {
    const candidates = VSEPR_MOLECULES.filter((m) => m.id !== selectedId);
    const pick = candidates[Math.floor(Math.random() * candidates.length)] || VSEPR_MOLECULES[4];
    setSelectedId(pick.id);
    setQuizActive(true);
    setQuizRevealed(false);
    setGuessHyb('');
    setGuessShape('');
    setQuizChecked(false);
  };

  const shapeDiffersFromElectronGeo =
    activeConfig.electronGeometry !== activeConfig.molecularShape;

  return (
    <div className="space-y-4">
      {/* Top Bar: 11 CBSE/NCERT Molecules + Predict-the-Shape Mini-Quiz Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 max-w-full">
          {VSEPR_MOLECULES.map((m) => {
            const active = m.id === activeConfig.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedId(m.id);
                  if (quizActive) {
                    setQuizRevealed(false);
                    setQuizChecked(false);
                    setGuessHyb('');
                    setGuessShape('');
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border-[#E5E0D8] dark:border-[#2E323B] hover:border-stone-400'
                }`}
              >
                {m.formulaDisplay}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            if (quizActive) {
              setQuizActive(false);
              setQuizRevealed(false);
            } else {
              startRandomQuiz();
            }
          }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            quizActive
              ? 'bg-[#C2410C] text-white border-[#C2410C]'
              : 'bg-[#F2EFEA] dark:bg-[#1B1D22] text-[#1A1918] dark:text-[#F5F3EF] border-[#E5E0D8] dark:border-[#2E323B] hover:border-[#C2410C]'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{quizActive ? 'Exit Predict Quiz' : 'Predict the Shape Quiz'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 3D Stage */}
        <div className="lg:col-span-7 relative min-h-[430px] rounded-[24px] bg-[#F2EFEA] dark:bg-[#17191E] border border-[#E5E0D8] dark:border-[#2A2D34] flex flex-col justify-between overflow-hidden">
          {/* Top-Left & Top-Right Solid Minimal HUD (no backdrop-blur over WebGL) */}
          <div className="relative z-10 px-4 pt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-700 dark:text-stone-300 pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#1B1D22]/95 border border-[#E5E0D8] dark:border-[#2E323B] font-semibold">
              {quizActive && !quizRevealed
                ? `MYSTERY SPECIMEN · ${activeConfig.formulaDisplay}`
                : `${activeConfig.formulaDisplay} · ${activeConfig.bp} BP, ${activeConfig.lp} LP`}
            </span>
            {showBondAngles && !(quizActive && !quizRevealed) && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/90 border border-[#047857]/40 text-[#047857] dark:text-emerald-300 font-semibold tabular-nums">
                ∠ {activeConfig.angleLabel}
              </span>
            )}
          </div>

          {/* Subtle 1-line atom & lone-pair legend chip */}
          {!(quizActive && !quizRevealed) && (
            <div className="relative z-10 px-4 pt-1.5 flex justify-end pointer-events-none">
              <span className="px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-[#1B1D22]/85 border border-[#E5E0D8] dark:border-[#2E323B] text-[10px] font-mono text-stone-600 dark:text-stone-300">
                Orange = Central Atom · Blue = Bonded Atom · Amber Lobe = Lone Pair
              </span>
            </div>
          )}

          {/* Isolated Three.js Canvas Mount */}
          <div
            ref={mountRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          />

          {/* "Predict the Shape" Quiz Privacy Veil */}
          {quizActive && !quizRevealed && (
            <div className="absolute inset-0 z-20 bg-[#F2EFEA]/96 dark:bg-[#17191E]/96 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#1D4ED8]/12 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center">
                <EyeOff className="w-5 h-5" />
              </div>
              <div className="space-y-1 max-w-md">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                  3D Model Hidden · Predict Before You Reveal
                </div>
                <div className="text-3xl font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  <MathTex tex={activeConfig.formulaLatex} />
                </div>
                <p className="text-xs font-mono text-stone-600 dark:text-stone-400">
                  {activeConfig.valenceClue}
                </p>
              </div>

              <div className="w-full max-w-md space-y-3 text-left">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-500 mb-1">
                    1. Predict Hybridization
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {HYBRIDIZATION_OPTIONS.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => {
                          setGuessHyb(h);
                          setQuizChecked(false);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border cursor-pointer ${
                          guessHyb === h
                            ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316]'
                            : 'bg-white dark:bg-[#1B1D22] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-500 mb-1">
                    2. Predict Molecular Shape
                  </label>
                  <select
                    value={guessShape}
                    onChange={(e) => {
                      setGuessShape(e.target.value);
                      setQuizChecked(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs sm:text-sm text-[#1A1918] dark:text-[#F5F3EF] focus:outline-none focus:border-[#1D4ED8]"
                  >
                    <option value="">Choose molecular shape…</option>
                    {SHAPE_OPTIONS.map((sh) => (
                      <option key={sh} value={sh}>
                        {sh}
                      </option>
                    ))}
                  </select>
                </div>

                {quizChecked && (
                  <div className="p-3 rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold">
                      {guessHyb === activeConfig.hybridization ? (
                        <CheckCircle2 className="w-4 h-4 text-[#047857]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C2410C]" />
                      )}
                      <span>
                        Hybridization: {activeConfig.hybridization}{' '}
                        {guessHyb === activeConfig.hybridization ? '(Correct)' : `(You picked ${guessHyb || 'none'})`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold">
                      {guessShape === activeConfig.molecularShape ? (
                        <CheckCircle2 className="w-4 h-4 text-[#047857]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C2410C]" />
                      )}
                      <span>
                        Molecular Shape: {activeConfig.molecularShape}{' '}
                        {guessShape === activeConfig.molecularShape ? '(Correct)' : `(You picked ${guessShape || 'none'})`}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuizChecked(true)}
                      disabled={!guessHyb || !guessShape}
                      className="px-4 py-2 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Check Guess
                    </button>
                    <button
                      type="button"
                      onClick={startRandomQuiz}
                      className="px-3 py-2 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-medium text-stone-700 dark:text-stone-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Next</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuizRevealed(true)}
                    className="px-4 py-2 rounded-full bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal 3D Specimen</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Unified Collapsible Bottom Visual Controls Dock */}
          <div className="relative z-10 mx-auto mb-3.5 w-full max-w-[94%] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="px-3 py-1 rounded-t-xl text-[10px] font-mono uppercase tracking-wider bg-white dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border border-[#E5E0D8] dark:border-[#2E323B] border-b-0 cursor-pointer"
            >
              {dockCollapsed ? '▴ Show 3D Toggles' : '▾ Hide Controls'}
            </button>
            {!dockCollapsed && (
              <div className="w-full rounded-2xl bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2E323B] p-2.5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowLonePairs((v) => !v)}
                  aria-pressed={showLonePairs}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showLonePairs
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {showLonePairs ? '● Lone Pairs: ON' : '○ Show Lone Pairs'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowBondAngles((v) => !v)}
                  aria-pressed={showBondAngles}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showBondAngles
                      ? 'bg-[#047857] text-white border-[#047857]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {showBondAngles ? '● Bond Angles: ON' : '○ Show Bond Angles'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDipoles((v) => !v)}
                  aria-pressed={showDipoles}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showDipoles
                      ? 'bg-[#DC2626] text-white border-[#DC2626]'
                      : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {showDipoles ? '● Dipole Vectors: ON' : '○ Show Polarity / Dipoles'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Exam-Critical Side Panel */}
        <div className="lg:col-span-5 rounded-[24px] bg-white dark:bg-[#1B1D22] border border-[#E5E0D8] dark:border-[#2A2D34] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Class XI · Ch 4 Chemical Bonding
                </div>
                <h3 className="text-xl font-display font-bold mt-0.5 text-[#1A1918] dark:text-[#F5F3EF]">
                  {activeConfig.name} ({activeConfig.formulaDisplay})
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F2EFEA] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] text-xs font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">
                <MathTex tex={activeConfig.hybridizationLatex} />
              </span>
            </div>

            {/* CRITICAL EXAM DISTINCTION: Electron Geometry vs. Molecular Shape */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Electron Geometry
                </div>
                <div className="mt-1 text-sm font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  {quizActive && !quizRevealed ? '???' : activeConfig.electronGeometry}
                </div>
                <div className="mt-0.5 text-[10px] font-mono text-stone-500">
                  All {activeConfig.stericNumber} domains (BP + LP)
                </div>
              </div>

              <div
                className={`p-3 rounded-2xl border ${
                  shapeDiffersFromElectronGeo && !(quizActive && !quizRevealed)
                    ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-400/70'
                    : 'bg-[#FAF8F6] dark:bg-[#121316] border-[#E5E0D8] dark:border-[#2E323B]'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-semibold">
                  Molecular Shape
                </div>
                <div className="mt-1 text-sm font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                  {quizActive && !quizRevealed ? '???' : activeConfig.molecularShape}
                </div>
                <div className="mt-0.5 text-[10px] font-mono text-stone-500">
                  Atoms only ({activeConfig.bp} BP, {activeConfig.lp} LP)
                </div>
              </div>
            </div>

            {!(quizActive && !quizRevealed) && (
              <>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {activeConfig.curatorialNote}
                </p>

                <dl className="divide-y divide-[#E5E0D8] dark:divide-[#2E323B] border-y border-[#E5E0D8] dark:border-[#2E323B] text-xs">
                  <div className="py-2 flex items-center justify-between gap-2">
                    <dt className="text-stone-500 dark:text-stone-400">Bond Angle(s)</dt>
                    <dd className="font-mono font-semibold text-[#1A1918] dark:text-[#F5F3EF] tabular-nums">
                      {activeConfig.bondAngles}
                    </dd>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-2">
                    <dt className="text-stone-500 dark:text-stone-400">Polarity / Net Dipole</dt>
                    <dd
                      className={`font-mono font-semibold ${
                        activeConfig.isPolar
                          ? 'text-[#C2410C] dark:text-amber-400'
                          : 'text-[#047857] dark:text-emerald-400'
                      }`}
                    >
                      {activeConfig.dipoleSummary}
                    </dd>
                  </div>
                </dl>
              </>
            )}
          </div>

          {/* Repulsion Rule Indicator + Live Compression Strip (CH4 -> NH3 -> H2O) */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8F6] dark:bg-[#121316] border border-[#E5E0D8] dark:border-[#2E323B] space-y-2.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
              VSEPR Repulsion &amp; Angle Compression
            </div>
            <div className="overflow-x-auto text-xs">
              <MathTex tex={'\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}'} />
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'CH4', label: 'CH₄', angle: '109.5°', lp: '0 LP' },
                  { id: 'NH3', label: 'NH₃', angle: '107°', lp: '1 LP' },
                  { id: 'H2O', label: 'H₂O', angle: '104.5°', lp: '2 LP' },
                ] as const
              ).map((step) => {
                const isCur = activeConfig.id === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(step.id);
                      if (quizActive) setQuizRevealed(true);
                    }}
                    className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                      isCur
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white dark:bg-[#1B1D22] border-[#E5E0D8] dark:border-[#2E323B] text-[#1A1918] dark:text-[#F5F3EF] hover:border-[#1D4ED8]/60'
                    }`}
                  >
                    <div className="text-xs font-mono font-bold">{step.label}</div>
                    <div
                      className={`text-[11px] font-mono tabular-nums ${
                        isCur ? 'text-blue-100' : 'text-[#047857] dark:text-emerald-400'
                      }`}
                    >
                      {step.angle}
                    </div>
                    <div
                      className={`text-[9px] font-mono ${
                        isCur ? 'text-blue-200' : 'text-stone-500'
                      }`}
                    >
                      {step.lp}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
