import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type RutherfordMode = 'nucleus' | 'apparatus';
export type TargetMetalId = 'Au' | 'Ag' | 'Al';
export type AtomicModel = 'rutherford' | 'thomson';
export type BeamMode = 'plane' | 'cone';
export type InspectorMode = 'beam' | 'single';
export type CameraPreset = 'front' | 'oblique' | 'reset';

export interface TargetSpec {
  id: TargetMetalId;
  name: string;
  symbol: string;
  z: number;
  protonColor: number;
  neutronColor: number;
  foilColor: number;
  emissiveColor: number;
  nucleonCount: number;
}

export const TARGET_SPECS: Record<TargetMetalId, TargetSpec> = {
  Au: {
    id: 'Au',
    name: 'Gold',
    symbol: 'Au',
    z: 79,
    protonColor: 0xf59e0b,
    neutronColor: 0x92400e,
    foilColor: 0xfbbf24,
    emissiveColor: 0x78350f,
    nucleonCount: 24,
  },
  Ag: {
    id: 'Ag',
    name: 'Silver',
    symbol: 'Ag',
    z: 47,
    protonColor: 0xcbd5e1,
    neutronColor: 0x475569,
    foilColor: 0xe2e8f0,
    emissiveColor: 0x334155,
    nucleonCount: 20,
  },
  Al: {
    id: 'Al',
    name: 'Aluminium',
    symbol: 'Al',
    z: 13,
    protonColor: 0x60a5fa,
    neutronColor: 0x334155,
    foilColor: 0x93c5fd,
    emissiveColor: 0x1e3a8a,
    nucleonCount: 16,
  },
};

export interface EnergySnapshot {
  active: boolean;
  rFm: number;
  keMeV: number;
  peMeV: number;
  totalMeV: number;
  thetaDeg: number;
  atClosest: boolean;
  hNorm: number; // [-1..1] mapped to [-Hmax..+Hmax]
  hValue: number;
  hMax: number;
}

export interface Rutherford3DHandle {
  fireSingleProbe: () => void;
  triggerBurstVisual: () => void;
  setCameraPreset: (preset: CameraPreset) => void;
  resetParticles: () => void;
  setProbeHNorm: (hNorm: number) => void;
  freezeAtClosest: () => void;
  resumeProbe: () => void;
}

interface Props {
  mode: RutherfordMode;
  targetId: TargetMetalId;
  model: AtomicModel;
  beamMode: BeamMode;
  inspectorMode: InspectorMode;
  showGuideCurves: boolean;
  showVectors: boolean;
  kAlphaMeV: number;
  probeBFm: number;
  detectorAngleDeg: number;
  slowMo: boolean;
  showTrails: boolean;
  isPlaying: boolean;
  onChangeProbeB?: (bFm: number) => void;
  onEnergyUpdate?: (snap: EnergySnapshot) => void;
  onDetectorScintillate?: () => void;
  onEyepieceFlash?: (xNorm: number, yNorm: number, isBack: boolean) => void;
}

const FM_SCALE = 1 / 15; // 1 scene unit = 15 fm (150 fm = 10 units)
const EDGE_R_FM = 225; // clean boundary radius for analytic hyperbolas
const CALIPER_X_FM = -172; // left vertical b caliper x-coordinate
const TRAIL_SAMPLES = 42;
const SYMMETRIC_B_FM = [-120, -85, -55, -32, -16, 0, 16, 32, 55, 85, 120];

// =========================================================================
// EXACT ANALYTIC RUTHERFORD HYPERBOLA MATH (Zero Drift)
// =========================================================================
interface AnalyticState {
  x: number; // fm
  y: number; // fm
  r: number; // fm
  dxDh: number; // tangent wrt H
  dyDh: number;
  thetaRad: number;
  rMinFm: number;
  e: number;
  hMax: number;
}

function getHMax(z: number, kAlphaMeV: number, bFm: number, model: AtomicModel): number {
  if (model === 'thomson') return 1;
  const k = 2.88 * z;
  const r0 = k / kAlphaMeV;
  const a = r0 / 2;
  const absB = Math.abs(bFm);
  if (absB < 0.35) {
    const val = Math.max(1.05, EDGE_R_FM / a - 1);
    return Math.acosh(val);
  }
  const e = Math.sqrt(1 + Math.pow((2 * absB) / r0, 2));
  const val = Math.max(1.05, (EDGE_R_FM / a - 1) / e);
  return Math.acosh(val);
}

function evalAnalyticPoint(
  H: number,
  z: number,
  kAlphaMeV: number,
  bFm: number,
  model: AtomicModel
): AnalyticState {
  if (model === 'thomson') {
    const x = H * 205;
    const y = bFm;
    const r = Math.hypot(x, y);
    return { x, y, r, dxDh: 205, dyDh: 0, thetaRad: 0, rMinFm: Math.abs(bFm), e: 1, hMax: 1 };
  }

  const k = 2.88 * z;
  const r0 = k / kAlphaMeV;
  const a = r0 / 2;
  const absB = Math.abs(bFm);
  const sgn = bFm >= 0 ? 1 : -1;
  const hMax = getHMax(z, kAlphaMeV, bFm, model);

  if (absB < 0.35) {
    const ch = Math.cosh(H);
    const sh = Math.sinh(H);
    const x = -a * (1 + ch);
    const r = a * (1 + ch);
    return { x, y: 0, r, dxDh: -a * sh, dyDh: 0, thetaRad: Math.PI, rMinFm: r0, e: 1, hMax };
  }

  const e = Math.sqrt(1 + Math.pow((2 * absB) / r0, 2));
  const thetaRad = 2 * Math.atan(r0 / (2 * absB));
  const ch = Math.cosh(H);
  const sh = Math.sinh(H);
  const x = (a / e) * (-e - ch + (e * e - 1) * sh);
  const y = sgn * (absB / e) * (e + Math.exp(H));
  const r = a * (e * ch + 1);
  const dxDh = (a / e) * (-sh + (e * e - 1) * ch);
  const dyDh = sgn * (absB / e) * Math.exp(H);
  const rMinFm = a * (e + 1);

  return { x, y, r, dxDh, dyDh, thetaRad, rMinFm, e, hMax };
}

function advanceKeplerH(H: number, dtScaled: number, z: number, kAlphaMeV: number, bFm: number, model: AtomicModel): number {
  if (model === 'thomson') {
    const v0 = Math.sqrt(2 * kAlphaMeV);
    return H + (v0 * dtScaled) / 205;
  }
  const v0 = Math.sqrt(2 * kAlphaMeV);
  const r1 = evalAnalyticPoint(H, z, kAlphaMeV, bFm, model).r;
  const dH1 = v0 / Math.max(1, r1);
  const hMid = H + 0.5 * dH1 * dtScaled;
  const rMid = evalAnalyticPoint(hMid, z, kAlphaMeV, bFm, model).r;
  return H + (v0 / Math.max(1, rMid)) * dtScaled;
}

function sampleHyperbolaCurveUnits(
  z: number,
  kAlphaMeV: number,
  bFm: number,
  model: AtomicModel
): THREE.Vector3[] {
  const hMax = getHMax(z, kAlphaMeV, bFm, model);
  const pts: THREE.Vector3[] = [];
  if (model === 'rutherford' && Math.abs(bFm) < 0.35) {
    const p0 = evalAnalyticPoint(0, z, kAlphaMeV, 0, model);
    pts.push(new THREE.Vector3(-EDGE_R_FM * FM_SCALE, 0, 0));
    pts.push(new THREE.Vector3(p0.x * FM_SCALE, 0, 0));
    return pts;
  }
  const segs = 100;
  for (let i = 0; i <= segs; i++) {
    const H = -hMax + (i / segs) * (2 * hMax);
    const pt = evalAnalyticPoint(H, z, kAlphaMeV, bFm, model);
    pts.push(new THREE.Vector3(pt.x * FM_SCALE, pt.y * FM_SCALE, 0));
  }
  return pts;
}

function colorFromThetaDeg(deg: number): number {
  if (deg > 90) return 0xfb7185; // coral-red backscatter
  if (deg >= 30) return 0xfbbf24; // amber moderate
  return 0x38bdf8; // cool cyan pass-through
}

function getCameraTargetFor(mode: RutherfordMode, preset: CameraPreset): {
  pos: THREE.Vector3;
  look: THREE.Vector3;
} {
  if (mode === 'apparatus') {
    if (preset === 'oblique') {
      return { pos: new THREE.Vector3(7.5, 13.0, 19.5), look: new THREE.Vector3(-0.8, 1.5, 0) };
    }
    return { pos: new THREE.Vector3(3.2, 10.6, 18.8), look: new THREE.Vector3(-0.8, 1.5, 0) };
  }
  // Mode 1: Default cleanly faces XY scattering plane with slight natural depth
  if (preset === 'oblique') {
    return { pos: new THREE.Vector3(7.5, 8.8, 22.0), look: new THREE.Vector3(-0.5, 0, 0) };
  }
  return { pos: new THREE.Vector3(-0.5, 0.3, 25.5), look: new THREE.Vector3(-0.5, 0, 0) };
}

function disposeObjectTree(obj: THREE.Object3D) {
  const geoms = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh | THREE.Line | THREE.Points | THREE.Sprite;
    if ((mesh as THREE.Mesh).geometry) geoms.add((mesh as THREE.Mesh).geometry);
    const mat = (mesh as THREE.Mesh).material;
    if (mat) {
      const arr = Array.isArray(mat) ? mat : [mat];
      for (const m of arr) mats.add(m);
    }
  });
  mats.forEach((m) => {
    const sm = m as THREE.MeshBasicMaterial | THREE.SpriteMaterial;
    if (sm.map) sm.map.dispose();
    m.dispose();
  });
  geoms.forEach((g) => g.dispose());
}

function createTrailLine(maxPts: number, initialColor: THREE.Color, opacity = 0.92) {
  const positions = new Float32Array(maxPts * 3);
  const colors = new Float32Array(maxPts * 3);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.setDrawRange(0, 0);
  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const line = new THREE.Line(geom, mat);
  line.frustumCulled = false;
  for (let i = 0; i < maxPts; i++) {
    colors[i * 3] = initialColor.r;
    colors[i * 3 + 1] = initialColor.g;
    colors[i * 3 + 2] = initialColor.b;
  }
  return { line, geom, positions, colors };
}

function createNucleonCluster(spec: TargetSpec, scaleFactor = 1): THREE.Group {
  const group = new THREE.Group();
  const n = spec.nucleonCount;
  const rSphere = 0.24 * scaleFactor;
  const geom = new THREE.SphereGeometry(rSphere, 14, 12);
  const matProton = new THREE.MeshStandardMaterial({
    color: spec.protonColor,
    metalness: 0.85,
    roughness: 0.22,
    emissive: spec.emissiveColor,
    emissiveIntensity: 0.55,
  });
  const matNeutron = new THREE.MeshStandardMaterial({
    color: spec.neutronColor,
    metalness: 0.65,
    roughness: 0.34,
    emissive: 0x0f172a,
    emissiveIntensity: 0.2,
  });

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const shellR = Math.cbrt(u) * 0.56 * scaleFactor;
    const y = 1 - 2 * ((i * 0.61803398875) % 1);
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const mesh = new THREE.Mesh(geom, i % 2 === 0 ? matProton : matNeutron);
    mesh.position.set(
      Math.cos(theta) * radiusAtY * shellR,
      y * shellR,
      Math.sin(theta) * radiusAtY * shellR
    );
    group.add(mesh);
  }
  return group;
}

function createThomsonSphere(radius: number): THREE.Group {
  const g = new THREE.Group();
  const sphereGeo = new THREE.SphereGeometry(radius, 36, 28);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xfb923c,
    transparent: true,
    opacity: 0.18,
    roughness: 0.55,
    metalness: 0,
    emissive: 0x9a3412,
    emissiveIntensity: 0.28,
    depthWrite: false,
  });
  g.add(new THREE.Mesh(sphereGeo, sphereMat));

  const eGeo = new THREE.SphereGeometry(Math.max(0.08, radius * 0.036), 12, 10);
  const eMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 9; i++) {
    const y = 1 - (2 * (i + 0.5)) / 9;
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const ang = golden * i * 2.1;
    const rad = radius * (0.42 + (i % 3) * 0.18);
    const eMesh = new THREE.Mesh(eGeo, eMat);
    eMesh.position.set(Math.cos(ang) * rr * rad, y * rad, Math.sin(ang) * rr * rad);
    g.add(eMesh);
  }
  return g;
}

function projectToContainer(
  worldPos: THREE.Vector3,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number
): { x: number; y: number; visible: boolean } {
  const v = worldPos.clone().project(camera);
  return {
    x: (v.x * 0.5 + 0.5) * width,
    y: (-v.y * 0.5 + 0.5) * height,
    visible: v.z >= -1 && v.z <= 1,
  };
}

interface AnalyticBeamParticle {
  bFm: number;
  phiAz: number;
  H: number;
  hMax: number;
  mesh: THREE.Mesh;
  trail: ReturnType<typeof createTrailLine>;
  color: THREE.Color;
}

interface ApparatusParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  mesh: THREE.Mesh;
  trail: ReturnType<typeof createTrailLine>;
  hist: Array<{ x: number; y: number; z: number }>;
  age: number;
  maxAge: number;
  active: boolean;
  color: THREE.Color;
  hitScint?: boolean;
  scatThetaDeg?: number;
}

interface ScintFlash {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
}

export const Rutherford3DScene = React.forwardRef<Rutherford3DHandle, Props>(
  (
    {
      mode,
      targetId,
      model,
      beamMode,
      inspectorMode,
      showGuideCurves,
      showVectors,
      kAlphaMeV,
      probeBFm,
      detectorAngleDeg,
      slowMo,
      showTrails,
      isPlaying,
      onChangeProbeB,
      onEnergyUpdate,
      onDetectorScintillate,
      onEyepieceFlash,
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [activePreset, setActivePreset] = useState<CameraPreset>('front');

    // Crisp HTML overlay badge refs (positioned directly in rAF → zero React re-renders)
    const nucBadgeRef = useRef<HTMLDivElement | null>(null);
    const bBadgeRef = useRef<HTMLDivElement | null>(null);
    const thetaBadgeRef = useRef<HTMLDivElement | null>(null);
    const r0BadgeRef = useRef<HTMLDivElement | null>(null);
    const vBadgeRef = useRef<HTMLDivElement | null>(null);
    const feBadgeRef = useRef<HTMLDivElement | null>(null);
    const foilBadgeRef = useRef<HTMLDivElement | null>(null);
    const sourceBadgeRef = useRef<HTMLDivElement | null>(null);

    const stateRef = useRef({
      mode,
      targetId,
      model,
      beamMode,
      inspectorMode,
      showGuideCurves,
      showVectors,
      kAlphaMeV,
      probeBFm,
      detectorAngleDeg,
      slowMo,
      showTrails,
      isPlaying,
    });
    stateRef.current = {
      mode,
      targetId,
      model,
      beamMode,
      inspectorMode,
      showGuideCurves,
      showVectors,
      kAlphaMeV,
      probeBFm,
      detectorAngleDeg,
      slowMo,
      showTrails,
      isPlaying,
    };

    const callbacksRef = useRef({
      onChangeProbeB,
      onEnergyUpdate,
      onDetectorScintillate,
      onEyepieceFlash,
    });
    callbacksRef.current = {
      onChangeProbeB,
      onEnergyUpdate,
      onDetectorScintillate,
      onEyepieceFlash,
    };

    const actionsRef = useRef<Rutherford3DHandle>({
      fireSingleProbe: () => {},
      triggerBurstVisual: () => {},
      setCameraPreset: () => {},
      resetParticles: () => {},
      setProbeHNorm: () => {},
      freezeAtClosest: () => {},
      resumeProbe: () => {},
    });

    useImperativeHandle(ref, () => ({
      fireSingleProbe: () => actionsRef.current.fireSingleProbe(),
      triggerBurstVisual: () => actionsRef.current.triggerBurstVisual(),
      setCameraPreset: (p) => {
        setActivePreset(p);
        actionsRef.current.setCameraPreset(p);
      },
      resetParticles: () => actionsRef.current.resetParticles(),
      setProbeHNorm: (hn) => actionsRef.current.setProbeHNorm(hn),
      freezeAtClosest: () => actionsRef.current.freezeAtClosest(),
      resumeProbe: () => actionsRef.current.resumeProbe(),
    }));

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 140);
      const initCam = getCameraTargetFor(mode, 'front');
      camera.position.copy(initCam.pos);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.target.copy(initCam.look);
      controls.minDistance = 6;
      controls.maxDistance = 42;
      controls.update();

      let camLerp: { pos: THREE.Vector3; look: THREE.Vector3 } | null = null;
      const cancelLerp = () => {
        camLerp = null;
      };
      controls.addEventListener('start', cancelLerp);

      // Soft Studio Lighting
      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.85));
      const keyLight = new THREE.DirectionalLight(0xffe7c2, 1.85);
      keyLight.position.set(10, 15, 18);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
      rimLight.position.set(-14, 6, -12);
      scene.add(rimLight);

      const spec = TARGET_SPECS[targetId];
      const worldRoot = new THREE.Group();
      scene.add(worldRoot);

      const alphaGeo = new THREE.SphereGeometry(0.19, 12, 10);
      const probeGeo = new THREE.SphereGeometry(0.28, 16, 14);
      const flashGeo = new THREE.SphereGeometry(0.22, 12, 10);

      // Mode 1 handles
      let nucleusGroup: THREE.Group | null = null;
      let guideGroup: THREE.Group | null = null;
      let probeOverlayGroup: THREE.Group | null = null;
      let draggableHandleMesh: THREE.Mesh | null = null;
      let vArrow: THREE.ArrowHelper | null = null;
      let feArrow: THREE.ArrowHelper | null = null;
      let probeMesh: THREE.Mesh | null = null;
      let probeTrail: ReturnType<typeof createTrailLine> | null = null;
      let probeH = 0;
      let probeFrozen = false;
      let beamParticles: AnalyticBeamParticle[] = [];
      let lastGuideKey = '';
      let lastOverlayKey = '';
      let lastBeamMode: BeamMode = beamMode;
      let lastKAlpha = kAlphaMeV;

      // Badge anchors
      const badgeNucPos = new THREE.Vector3(0, -1.12, 0);
      const badgeBPos = new THREE.Vector3(CALIPER_X_FM * FM_SCALE - 0.35, 0, 0);
      const badgeThetaPos = new THREE.Vector3(0, 0, 0);
      const badgeR0Pos = new THREE.Vector3(0, 0, 0);
      const badgeVPos = new THREE.Vector3(0, 0, 0);
      const badgeFePos = new THREE.Vector3(0, 0, 0);
      let badgeR0Text = '';
      let badgeThetaText = '';

      // Raycaster for dragging b handle directly in 3D canvas
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();
      const xyPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hitPt = new THREE.Vector3();
      let draggingB = false;

      const onPointerDown = (e: PointerEvent) => {
        if (mode !== 'nucleus' || !draggableHandleMesh) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(draggableHandleMesh, false);
        if (hits.length > 0) {
          draggingB = true;
          controls.enabled = false;
          renderer.domElement.setPointerCapture(e.pointerId);
          renderer.domElement.style.cursor = 'ns-resize';
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (mode !== 'nucleus' || !draggableHandleMesh) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        if (draggingB) {
          if (raycaster.ray.intersectPlane(xyPlane, hitPt)) {
            const bFm = Math.max(0, Math.min(150, Math.round(Math.abs(hitPt.y / FM_SCALE))));
            callbacksRef.current.onChangeProbeB?.(bFm);
          }
        } else {
          const hits = raycaster.intersectObject(draggableHandleMesh, false);
          renderer.domElement.style.cursor = hits.length > 0 ? 'ns-resize' : 'grab';
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (draggingB) {
          draggingB = false;
          controls.enabled = true;
          renderer.domElement.releasePointerCapture?.(e.pointerId);
          renderer.domElement.style.cursor = 'grab';
        }
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      // Mode 3 (Apparatus — preserved 100% untouched!) handles
      const screenRadius = 6.2;
      const beamY = 1.9;
      let detectorPivot: THREE.Group | null = null;
      let scintFlashes: ScintFlash[] = [];
      let appParticles: ApparatusParticle[] = [];

      // =========================================================================
      // MODE 1: SINGLE NUCLEUS SCATTERING (EXACT ANALYTIC HYPERBOLAS)
      // =========================================================================
      if (mode === 'nucleus') {
        // One whisper-faint outer atomic boundary ring on the XY scattering plane
        const atomRingGeo = new THREE.RingGeometry(10.0 - 0.025, 10.0 + 0.025, 120);
        const atomRingMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.1,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        worldRoot.add(new THREE.Mesh(atomRingGeo, atomRingMat));

        // Clean horizontal dashed nuclear axis (y = 0)
        const nAxisGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-14.2, 0, -0.02),
          new THREE.Vector3(14.2, 0, -0.02),
        ]);
        const nAxisLine = new THREE.Line(
          nAxisGeo,
          new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.35, gapSize: 0.25, transparent: true, opacity: 0.45 })
        );
        nAxisLine.computeLineDistances();
        worldRoot.add(nAxisLine);

        if (model === 'rutherford') {
          nucleusGroup = createNucleonCluster(spec, 0.56);
          worldRoot.add(nucleusGroup);
          worldRoot.add(new THREE.PointLight(spec.protonColor, 2.0, 10));
        } else {
          nucleusGroup = createThomsonSphere(8.2);
          worldRoot.add(nucleusGroup);
        }

        guideGroup = new THREE.Group();
        worldRoot.add(guideGroup);

        probeOverlayGroup = new THREE.Group();
        worldRoot.add(probeOverlayGroup);

        // Generous invisible-padded draggable handle at (CALIPER_X_FM, b)
        draggableHandleMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.45, 16, 12),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.92 })
        );
        // Smaller visual core dot + translucent pick halo
        const handleHalo = new THREE.Mesh(
          new THREE.SphereGeometry(0.72, 16, 12),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.22, depthWrite: false })
        );
        draggableHandleMesh.add(handleHalo);
        draggableHandleMesh.position.set(CALIPER_X_FM * FM_SCALE, probeBFm * FM_SCALE, 0.08);
        worldRoot.add(draggableHandleMesh);

        // Inspected Hero Probe Particle + Smooth Analytic Comet Trail
        const probeColor = new THREE.Color(0xf43f5e);
        probeMesh = new THREE.Mesh(probeGeo, new THREE.MeshBasicMaterial({ color: probeColor }));
        probeTrail = createTrailLine(TRAIL_SAMPLES, probeColor, 1.0);
        worldRoot.add(probeMesh, probeTrail.line);

        // Live 3D Vectors: v (cyan) & Fₑ (orange-red)
        vArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 2, 0x38bdf8, 0.42, 0.24);
        feArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(), 1.5, 0xf97316, 0.42, 0.24);
        worldRoot.add(vArrow, feArrow);

        // Build clean symmetric beam particles riding exact analytic hyperbolas
        const buildBeamParticles = (kAlpha: number, bMode: BeamMode) => {
          for (const bp of beamParticles) {
            worldRoot.remove(bp.mesh, bp.trail.line);
            (bp.mesh.material as THREE.Material).dispose();
            bp.trail.geom.dispose();
            (bp.trail.line.material as THREE.Material).dispose();
          }
          beamParticles = [];

          SYMMETRIC_B_FM.forEach((bVal, i) => {
            const phiAz = bMode === 'cone' ? (i / SYMMETRIC_B_FM.length) * Math.PI * 2 : 0;
            const r0Fm = (2.88 * spec.z) / kAlpha;
            const thetaDeg =
              model === 'thomson'
                ? 0
                : Math.abs(bVal) < 0.35
                  ? 180
                  : (2 * Math.atan(r0Fm / (2 * Math.abs(bVal))) * 180) / Math.PI;
            const col = new THREE.Color(colorFromThetaDeg(thetaDeg));
            const hMax = getHMax(spec.z, kAlpha, bVal, model);
            // Evenly stagger starting phase along [-hMax, +hMax] for a clean continuous flow
            const H = -hMax + ((i * 0.6180339) % 1) * (2 * hMax);
            const mat = new THREE.MeshBasicMaterial({ color: col });
            const mesh = new THREE.Mesh(alphaGeo, mat);
            const trail = createTrailLine(TRAIL_SAMPLES, col, 0.85);
            worldRoot.add(mesh, trail.line);
            beamParticles.push({ bFm: bVal, phiAz, H, hMax, mesh, trail, color: col });
          });
        };

        buildBeamParticles(kAlphaMeV, beamMode);
        probeH = -getHMax(spec.z, kAlphaMeV, probeBFm, model) * 0.85;

        // Expose Mode 1 helper hook via closure ref
        (worldRoot as unknown as { __rebuildBeam?: typeof buildBeamParticles }).__rebuildBeam = buildBeamParticles;
      }

      const rebuildGuides = (kAlpha: number, show: boolean) => {
        if (!guideGroup) return;
        disposeObjectTree(guideGroup);
        guideGroup.clear();
        if (!show) return;
        const r0Fm = (2.88 * spec.z) / kAlpha;
        for (const bFm of SYMMETRIC_B_FM) {
          const pts = sampleHyperbolaCurveUnits(spec.z, kAlpha, bFm, model);
          if (pts.length < 2) continue;
          const thetaDeg =
            model === 'thomson'
              ? 0
              : Math.abs(bFm) < 0.35
                ? 180
                : (2 * Math.atan(r0Fm / (2 * Math.abs(bFm))) * 180) / Math.PI;
          const col = model === 'thomson' ? 0x38bdf8 : colorFromThetaDeg(thetaDeg);
          guideGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(pts),
              new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.22, depthWrite: false })
            )
          );
        }
      };

      const rebuildProbeOverlay = (bFm: number, kAlpha: number) => {
        if (!probeOverlayGroup) return;
        disposeObjectTree(probeOverlayGroup);
        probeOverlayGroup.clear();

        const k = 2.88 * spec.z;
        const r0Fm = k / kAlpha;
        const absB = Math.abs(bFm);
        const sgn = bFm >= 0 ? 1 : -1;
        const bU = bFm * FM_SCALE;
        const vertexPt = evalAnalyticPoint(0, spec.z, kAlpha, bFm, model);
        const thetaRad = vertexPt.thetaRad;
        const thetaDeg = (thetaRad * 180) / Math.PI;

        // 1. Incoming asymptote: horizontal dashed line at y = b through C = (−r₀/2, b)
        const inLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-14.2, bU, 0.02),
            new THREE.Vector3(14.2, bU, 0.02),
          ]),
          new THREE.LineDashedMaterial({ color: 0xf43f5e, dashSize: 0.34, gapSize: 0.22, transparent: true, opacity: 0.62 })
        );
        inLine.computeLineDistances();
        probeOverlayGroup.add(inLine);

        // 2. Highlighted exact probe hyperbolic curve
        const pPts = sampleHyperbolaCurveUnits(spec.z, kAlpha, bFm, model);
        if (pPts.length >= 2) {
          probeOverlayGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(pPts),
              new THREE.LineBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.72 })
            )
          );
        }

        // 3. Exact Asymptote Intersection C = (−r₀/2, b), Outgoing Asymptote, and θ arc strictly at C!
        if (model === 'rutherford') {
          const cxFm = -r0Fm / 2;
          const cyFm = bFm;
          const cU = new THREE.Vector3(cxFm * FM_SCALE, cyFm * FM_SCALE, 0.03);

          // Tiny dot marking asymptote intersection C
          const cDot = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 10, 8),
            new THREE.MeshBasicMaterial({ color: 0xf472b6 })
          );
          cDot.position.copy(cU);
          probeOverlayGroup.add(cDot);

          if (absB >= 0.35) {
            const outDir = new THREE.Vector3(Math.cos(thetaRad), sgn * Math.sin(thetaRad), 0);
            const outRay = new THREE.Line(
              new THREE.BufferGeometry().setFromPoints([
                cU,
                cU.clone().add(outDir.clone().multiplyScalar(14.0)),
              ]),
              new THREE.LineDashedMaterial({ color: 0xf472b6, dashSize: 0.32, gapSize: 0.22, transparent: true, opacity: 0.85 })
            );
            outRay.computeLineDistances();
            probeOverlayGroup.add(outRay);

            // Angle arc θ centered STRICTLY at C = (−r₀/2, b) between +X and outgoing asymptote
            const arcR = 2.65;
            const arcPts: THREE.Vector3[] = [];
            for (let i = 0; i <= 32; i++) {
              const a = (i / 32) * thetaRad;
              arcPts.push(new THREE.Vector3(cU.x + Math.cos(a) * arcR, cU.y + sgn * Math.sin(a) * arcR, 0.04));
            }
            probeOverlayGroup.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints(arcPts),
                new THREE.LineBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.95 })
              )
            );
            const midA = thetaRad / 2;
            badgeThetaPos.set(cU.x + Math.cos(midA) * (arcR + 1.05), cU.y + sgn * Math.sin(midA) * (arcR + 0.95), 0.08);
            badgeThetaText = `θ = ${thetaDeg.toFixed(1)}°`;
          } else {
            // Head-on 180° arc at (-r₀, 0)
            badgeThetaPos.set(-r0Fm * FM_SCALE, 1.3, 0.08);
            badgeThetaText = 'θ = 180.0°';
          }

          // 4. Exact Closest-Approach (rₘᵢₙ) amber radial dashed caliper from (0,0) to vertex (x(0), y(0))
          const vxU = vertexPt.x * FM_SCALE;
          const vyU = vertexPt.y * FM_SCALE;
          const calLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(0, 0, 0.04),
              new THREE.Vector3(vxU, vyU, 0.04),
            ]),
            new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.22, gapSize: 0.16, transparent: true, opacity: 0.92 })
          );
          calLine.computeLineDistances();
          probeOverlayGroup.add(calLine);

          const vertexDot = new THREE.Mesh(
            new THREE.SphereGeometry(0.17, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
          );
          vertexDot.position.set(vxU, vyU, 0.05);
          probeOverlayGroup.add(vertexDot);

          badgeR0Pos.set(vxU * 0.55 - (absB < 10 ? 0 : 0.4), vyU * 0.55 + (absB < 10 ? -0.95 : -0.65), 0.08);
          badgeR0Text = absB < 0.5 ? `r₀ = ${r0Fm.toFixed(1)} fm` : `rₘᵢₙ = ${vertexPt.rMinFm.toFixed(1)} fm`;
        } else {
          badgeThetaText = '';
          badgeR0Text = '';
        }

        // 5. Left Vertical Impact Parameter (b) Caliper Bracket
        const bxU = CALIPER_X_FM * FM_SCALE;
        if (absB > 2) {
          probeOverlayGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(bxU + 0.25, 0, 0.04),
                new THREE.Vector3(bxU, 0, 0.04),
                new THREE.Vector3(bxU, bU, 0.04),
                new THREE.Vector3(bxU + 0.25, bU, 0.04),
              ]),
              new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.92 })
            )
          );
          badgeBPos.set(bxU - 1.35, bU / 2, 0.08);
        } else {
          badgeBPos.set(bxU - 1.25, 0.9, 0.08);
        }

        if (draggableHandleMesh) {
          draggableHandleMesh.position.set(bxU, bU, 0.08);
        }
      };

      // =========================================================================
      // MODE 2 (formerly Mode 3): 1911 3D GEIGER–MARSDEN APPARATUS — UNTOUCHED!
      // =========================================================================
      if (mode === 'apparatus') {
        const baseMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(10.8, 11.1, 0.34, 72),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.5 })
        );
        baseMesh.position.y = -0.17;
        worldRoot.add(baseMesh);

        const floorRing = new THREE.Mesh(
          new THREE.RingGeometry(screenRadius + 0.85, screenRadius + 0.92, 96).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        floorRing.position.y = 0.02;
        worldRoot.add(floorRing);

        const leadMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.32 });
        const topB = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.86, 2.0), leadMat);
        topB.position.set(-9.1, beamY + 0.83, 0);
        const botB = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.86, 2.0), leadMat);
        botB.position.set(-9.1, beamY - 0.83, 0);
        const backB = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.52, 2.0), leadMat);
        backB.position.set(-10.0, beamY, 0);
        const ped = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), leadMat);
        ped.position.set(-9.1, 0.65, 0);
        const poCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.3, 16, 12),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b })
        );
        poCore.position.set(-9.2, beamY, 0);
        worldRoot.add(topB, botB, backB, ped, poCore);

        const slitTop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.15, 1.15), leadMat);
        slitTop.position.set(-6.9, beamY + 0.8, 0);
        const slitBot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.15, 1.15), leadMat);
        slitBot.position.set(-6.9, beamY - 0.8, 0);
        const slitPed = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.7), leadMat);
        slitPed.position.set(-6.9, 0.32, 0);
        worldRoot.add(slitTop, slitBot, slitPed);

        const beamCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 9.0, 12).rotateZ(Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
        );
        beamCyl.position.set(-4.5, beamY, 0);
        worldRoot.add(beamCyl);

        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a349, metalness: 0.88, roughness: 0.24 });
        const holder = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.085, 12, 48).rotateY(Math.PI / 2), brassMat);
        holder.position.set(0, beamY, 0);
        const foilStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.9, 12), brassMat);
        foilStem.position.set(0, 0.45, 0);
        const foilSheet = new THREE.Mesh(
          new THREE.CircleGeometry(1.04, 36).rotateY(Math.PI / 2),
          new THREE.MeshPhysicalMaterial({
            color: spec.foilColor,
            metalness: 0.9,
            roughness: 0.18,
            transparent: true,
            opacity: 0.65,
            side: THREE.DoubleSide,
          })
        );
        foilSheet.position.set(0, beamY, 0);
        worldRoot.add(holder, foilStem, foilSheet);

        const gapAngle = 0.28;
        const screenGeo = new THREE.CylinderGeometry(
          screenRadius,
          screenRadius,
          3.1,
          84,
          1,
          true,
          -Math.PI / 2 + gapAngle,
          Math.PI * 2 - gapAngle * 2
        );
        const screenMat = new THREE.MeshPhysicalMaterial({
          color: 0x064e3b,
          emissive: 0x047857,
          emissiveIntensity: 0.3,
          transparent: true,
          opacity: 0.34,
          roughness: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const screenMesh = new THREE.Mesh(screenGeo, screenMat);
        screenMesh.position.y = beamY;
        worldRoot.add(screenMesh);

        for (const ry of [beamY - 1.55, beamY + 1.55]) {
          const rim = new THREE.Mesh(
            new THREE.TorusGeometry(screenRadius, 0.04, 8, 96).rotateX(Math.PI / 2),
            new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.48 })
          );
          rim.position.y = ry;
          worldRoot.add(rim);
        }

        const rail = new THREE.Mesh(
          new THREE.TorusGeometry(screenRadius + 1.25, 0.07, 10, 96).rotateX(Math.PI / 2),
          brassMat
        );
        rail.position.y = 0.2;
        worldRoot.add(rail);

        detectorPivot = new THREE.Group();
        const detR = screenRadius + 1.25;
        const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.5, 1.0), brassMat);
        carriage.position.set(detR, 0.42, 0);
        const detPost = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 1.25, 14), brassMat);
        detPost.position.set(detR, 1.25, 0);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 1.75, 18).rotateZ(Math.PI / 2), brassMat);
        barrel.position.set(detR + 0.35, beamY, 0);
        const eyepiece = new THREE.Mesh(
          new THREE.CylinderGeometry(0.34, 0.26, 0.38, 18).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
        );
        eyepiece.position.set(detR + 1.32, beamY, 0);
        const lensGlow = new THREE.Mesh(
          new THREE.CircleGeometry(0.16, 16).rotateY(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x34d399 })
        );
        lensGlow.position.set(detR - 0.54, beamY, 0);
        detectorPivot.add(carriage, detPost, barrel, eyepiece, lensGlow);
        detectorPivot.rotation.y = (detectorAngleDeg * Math.PI) / 180;
        worldRoot.add(detectorPivot);
      }

      const spawnApparatusParticle = (isBurst = false) => {
        const st = stateRef.current;
        const currSpec = TARGET_SPECS[st.targetId];
        const strength = Math.pow((currSpec.z / st.kAlphaMeV) / (79 / 5.5), 2);
        let thetaDeg = 0;
        if (st.model === 'thomson') {
          thetaDeg = Math.random() * 0.48;
        } else {
          const u = Math.random();
          const pBack = Math.min(0.14, (isBurst ? 0.08 : 0.035) * strength);
          const pMod = Math.min(0.22, 0.07 * strength);
          const pSmall = Math.min(0.28, 0.14 * strength);
          if (u < pBack) thetaDeg = 90 + Math.random() * 82;
          else if (u < pBack + pMod) thetaDeg = 30 + Math.random() * 60;
          else if (u < pBack + pMod + pSmall) thetaDeg = 5 + Math.random() * 25;
          else thetaDeg = Math.random() * 5;
        }
        const thetaRad = (thetaDeg * Math.PI) / 180;
        const phiAz = (Math.random() * 2 - 1) * 0.42;
        const dirX = Math.cos(thetaRad);
        const dirZ = Math.sin(thetaRad) * Math.cos(phiAz) * (Math.random() < 0.5 ? 1 : -1);
        const dirY = Math.sin(thetaRad) * Math.sin(phiAz) * 0.42;
        const len = Math.hypot(dirX, dirY, dirZ) || 1;
        const speed = 11.5;
        const hitCol = new THREE.Color(colorFromThetaDeg(thetaDeg));
        const mesh = new THREE.Mesh(alphaGeo, new THREE.MeshBasicMaterial({ color: hitCol }));
        const trail = createTrailLine(28, hitCol, 0.85);
        mesh.position.set(0, beamY, 0);
        worldRoot.add(mesh, trail.line);
        appParticles.push({
          x: 0,
          y: beamY,
          z: 0,
          vx: (dirX / len) * speed,
          vy: (dirY / len) * speed,
          vz: (dirZ / len) * speed,
          mesh,
          trail,
          hist: [],
          age: 0,
          maxAge: 2.2,
          active: true,
          color: hitCol,
          hitScint: false,
          scatThetaDeg: thetaDeg,
        });
      };

      const spawnFlashAt = (x: number, y: number, z: number, isBack: boolean) => {
        const fMat = new THREE.MeshBasicMaterial({
          color: isBack ? 0xf472b6 : 0x34d399,
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const fm = new THREE.Mesh(flashGeo, fMat);
        fm.position.set(x, y, z);
        worldRoot.add(fm);
        scintFlashes.push({ mesh: fm, age: 0, maxAge: 0.78 });
      };

      // Update analytic comet trail helper (strictly along exact hyperbola H - ΔH .. H)
      const updateAnalyticTrail = (
        trail: ReturnType<typeof createTrailLine>,
        col: THREE.Color,
        hNow: number,
        hMax: number,
        bFm: number,
        phiAz: number,
        z: number,
        kAlpha: number,
        visible: boolean
      ) => {
        trail.line.visible = visible;
        if (!visible) {
          trail.geom.setDrawRange(0, 0);
          return;
        }
        const posAttr = trail.geom.getAttribute('position') as THREE.BufferAttribute;
        const colAttr = trail.geom.getAttribute('color') as THREE.BufferAttribute;
        const dH = model === 'thomson' ? 0.55 : Math.min(1.05, hMax * 0.42);
        const hStart = Math.max(-hMax, hNow - dH);
        const span = hNow - hStart;
        const cosPhi = Math.cos(phiAz);
        const sinPhi = Math.sin(phiAz);

        let count = 0;
        for (let i = 0; i < TRAIL_SAMPLES; i++) {
          const u = i / (TRAIL_SAMPLES - 1);
          const H = hStart + u * span;
          const pt = evalAnalyticPoint(H, z, kAlpha, bFm, model);
          const wx = pt.x * FM_SCALE;
          const wy = pt.y * cosPhi * FM_SCALE;
          const wz = pt.y * sinPhi * FM_SCALE;
          posAttr.setXYZ(i, wx, wy, wz);
          const fade = Math.pow(u, 1.35);
          colAttr.setXYZ(i, col.r * fade, col.g * fade, col.b * fade);
          count++;
        }
        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;
        trail.geom.setDrawRange(0, span > 0.001 ? count : 0);
      };

      actionsRef.current = {
        fireSingleProbe: () => {
          if (mode === 'nucleus') {
            const hMax = getHMax(spec.z, stateRef.current.kAlphaMeV, stateRef.current.probeBFm, model);
            probeH = -hMax;
            probeFrozen = false;
          } else {
            spawnApparatusParticle(true);
          }
        },
        triggerBurstVisual: () => {
          if (mode === 'apparatus') {
            for (let i = 0; i < 22; i++) {
              if (appParticles.length < 75) spawnApparatusParticle(true);
            }
          }
        },
        setCameraPreset: (preset) => {
          camLerp = getCameraTargetFor(mode, preset);
        },
        resetParticles: () => {
          if (mode === 'nucleus') {
            const hMax = getHMax(spec.z, stateRef.current.kAlphaMeV, stateRef.current.probeBFm, model);
            probeH = -hMax;
            probeFrozen = false;
            const rb = (worldRoot as unknown as { __rebuildBeam?: (k: number, bm: BeamMode) => void }).__rebuildBeam;
            rb?.(stateRef.current.kAlphaMeV, stateRef.current.beamMode);
          } else {
            for (const p of appParticles) {
              worldRoot.remove(p.mesh, p.trail.line);
              (p.mesh.material as THREE.Material).dispose();
              p.trail.geom.dispose();
              (p.trail.line.material as THREE.Material).dispose();
            }
            appParticles = [];
            for (const f of scintFlashes) {
              worldRoot.remove(f.mesh);
              (f.mesh.material as THREE.Material).dispose();
            }
            scintFlashes = [];
          }
        },
        setProbeHNorm: (hn) => {
          if (mode !== 'nucleus') return;
          const hMax = getHMax(spec.z, stateRef.current.kAlphaMeV, stateRef.current.probeBFm, model);
          probeH = Math.max(-hMax, Math.min(hMax, hn * hMax));
          probeFrozen = true;
        },
        freezeAtClosest: () => {
          if (mode !== 'nucleus') return;
          probeH = 0;
          probeFrozen = true;
        },
        resumeProbe: () => {
          probeFrozen = false;
        },
      };

      const updateSize = () => {
        const w = Math.max(280, container.clientWidth);
        const h = Math.max(320, container.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      updateSize();
      const ro = new ResizeObserver(updateSize);
      ro.observe(container);

      const placeBadge = (el: HTMLDivElement | null, world: THREE.Vector3, w: number, h: number, text?: string) => {
        if (!el) return;
        const proj = projectToContainer(world, camera, w, h);
        if (!proj.visible || (text !== undefined && text === '')) {
          el.style.opacity = '0';
          return;
        }
        el.style.opacity = '1';
        el.style.transform = `translate(${proj.x.toFixed(1)}px, ${proj.y.toFixed(1)}px) translate(-50%, -50%)`;
        if (text !== undefined && el.textContent !== text) {
          el.textContent = text;
        }
      };

      let rafId = 0;
      let lastTime = performance.now();
      let spawnAccum = 0;
      let eyepieceAccum = 0;
      let lastEnergyEmit = 0;

      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        const realDt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        const st = stateRef.current;
        const dt = st.isPlaying ? realDt * (st.slowMo ? 0.3 : 1.0) : 0;

        if (camLerp) {
          camera.position.lerp(camLerp.pos, 0.1);
          controls.target.lerp(camLerp.look, 0.1);
          if (camera.position.distanceTo(camLerp.pos) < 0.08) camLerp = null;
        }
        controls.update();

        if (nucleusGroup && st.isPlaying) {
          nucleusGroup.rotation.y += realDt * 0.3;
        }

        // =====================================================================
        // UPDATE MODE 1: EXACT ANALYTIC HYPERBOLAS + VECTORS + SCRUBBER
        // =====================================================================
        if (mode === 'nucleus') {
          const gKey = `${st.kAlphaMeV.toFixed(1)}-${st.showGuideCurves}`;
          if (gKey !== lastGuideKey) {
            rebuildGuides(st.kAlphaMeV, st.showGuideCurves);
            lastGuideKey = gKey;
          }
          const oKey = `${st.probeBFm}-${st.kAlphaMeV.toFixed(1)}`;
          if (oKey !== lastOverlayKey) {
            rebuildProbeOverlay(st.probeBFm, st.kAlphaMeV);
            lastOverlayKey = oKey;
          }
          if (st.beamMode !== lastBeamMode || Math.abs(st.kAlphaMeV - lastKAlpha) > 0.05) {
            lastBeamMode = st.beamMode;
            lastKAlpha = st.kAlphaMeV;
            const rb = (worldRoot as unknown as { __rebuildBeam?: (k: number, bm: BeamMode) => void }).__rebuildBeam;
            rb?.(st.kAlphaMeV, st.beamMode);
          }

          // Background beam particles
          const showBeam = st.inspectorMode === 'beam';
          const beamTimeScale = model === 'thomson' ? 28 : 44;
          for (const bp of beamParticles) {
            bp.mesh.visible = showBeam;
            if (!showBeam) {
              bp.trail.line.visible = false;
              continue;
            }
            if (dt > 0) {
              bp.hMax = getHMax(spec.z, st.kAlphaMeV, bp.bFm, model);
              bp.H = advanceKeplerH(bp.H, dt * beamTimeScale, spec.z, st.kAlphaMeV, bp.bFm, model);
              if (bp.H > bp.hMax) bp.H = -bp.hMax;
            }
            const pt = evalAnalyticPoint(bp.H, spec.z, st.kAlphaMeV, bp.bFm, model);
            const cPhi = Math.cos(bp.phiAz);
            const sPhi = Math.sin(bp.phiAz);
            bp.mesh.position.set(pt.x * FM_SCALE, pt.y * cPhi * FM_SCALE, pt.y * sPhi * FM_SCALE);
            updateAnalyticTrail(bp.trail, bp.color, bp.H, bp.hMax, bp.bFm, bp.phiAz, spec.z, st.kAlphaMeV, st.showTrails);
          }

          // Inspected Hero Probe particle
          const probeHMax = getHMax(spec.z, st.kAlphaMeV, st.probeBFm, model);
          if (dt > 0 && !probeFrozen) {
            const pScale = model === 'thomson' ? 24 : 34;
            probeH = advanceKeplerH(probeH, dt * pScale, spec.z, st.kAlphaMeV, st.probeBFm, model);
            if (probeH > probeHMax) probeH = -probeHMax;
          } else if (Math.abs(probeH) > probeHMax) {
            probeH = Math.max(-probeHMax, Math.min(probeHMax, probeH));
          }
          if (st.isPlaying && !probeFrozen) {
            // If user hits Play after Freeze at rₘᵢₙ, resume smoothly handled by prop check
          }

          const pState = evalAnalyticPoint(probeH, spec.z, st.kAlphaMeV, st.probeBFm, model);
          const pWorld = new THREE.Vector3(pState.x * FM_SCALE, pState.y * FM_SCALE, 0.06);
          if (probeMesh && probeTrail) {
            probeMesh.position.copy(pWorld);
            updateAnalyticTrail(
              probeTrail,
              new THREE.Color(0xf43f5e),
              probeH,
              probeHMax,
              st.probeBFm,
              0,
              spec.z,
              st.kAlphaMeV,
              true
            );
          }

          // Exact KE & PE from Coulomb law
          const kCoul = 2.88 * spec.z;
          const peMeV = model === 'rutherford' ? Math.min(st.kAlphaMeV, kCoul / Math.max(pState.r, 0.5)) : 0;
          const keMeV = Math.max(0, st.kAlphaMeV - peMeV);
          const speedRatio = Math.sqrt(keMeV / Math.max(0.1, st.kAlphaMeV)); // 0..1

          // Live 3D Vectors (v & Fₑ)
          const showVecs = st.showVectors;
          if (vArrow && feArrow) {
            const tanLen = Math.hypot(pState.dxDh, pState.dyDh);
            if (showVecs && speedRatio > 0.025 && tanLen > 1e-6) {
              vArrow.visible = true;
              const vDir = new THREE.Vector3(pState.dxDh / tanLen, pState.dyDh / tanLen, 0);
              const vLen = 0.45 + speedRatio * 2.15;
              vArrow.position.copy(pWorld);
              vArrow.setDirection(vDir);
              vArrow.setLength(vLen, Math.min(0.45, vLen * 0.35), 0.22);
              badgeVPos.copy(pWorld).add(vDir.clone().multiplyScalar(vLen + 0.38));
            } else {
              vArrow.visible = false;
            }

            if (showVecs && model === 'rutherford' && pState.r > 0.5) {
              feArrow.visible = true;
              const fDir = new THREE.Vector3(pState.x / pState.r, pState.y / pState.r, 0);
              const r0Fm = kCoul / st.kAlphaMeV;
              const fNorm = Math.min(1, Math.pow(r0Fm / pState.r, 2)); // spikes cleanly at rₘᵢₙ!
              const fLen = 0.4 + Math.pow(fNorm, 0.55) * 2.5;
              feArrow.position.copy(pWorld);
              feArrow.setDirection(fDir);
              feArrow.setLength(fLen, Math.min(0.45, fLen * 0.35), 0.22);
              badgeFePos.copy(pWorld).add(fDir.clone().multiplyScalar(fLen + 0.42));
            } else {
              feArrow.visible = false;
            }
          }

          if (now - lastEnergyEmit > 45) {
            lastEnergyEmit = now;
            const tanAng =
              Math.atan2(pState.dyDh, pState.dxDh) * (180 / Math.PI);
            callbacksRef.current.onEnergyUpdate?.({
              active: true,
              rFm: pState.r,
              keMeV,
              peMeV,
              totalMeV: st.kAlphaMeV,
              thetaDeg: model === 'thomson' ? 0 : Math.abs(tanAng),
              atClosest: model === 'rutherford' && Math.abs(probeH) < 0.04,
              hNorm: probeHMax > 0 ? probeH / probeHMax : 0,
              hValue: probeH,
              hMax: probeHMax,
            });
          }
        }

        // =====================================================================
        // UPDATE MODE 2: 1911 APPARATUS — UNTOUCHED!
        // =====================================================================
        if (mode === 'apparatus') {
          if (detectorPivot) {
            const targetRot = (Math.max(0, Math.min(170, st.detectorAngleDeg)) * Math.PI) / 180;
            detectorPivot.rotation.y += (targetRot - detectorPivot.rotation.y) * 0.16;
          }
          if (st.isPlaying) {
            let rateHz = 0;
            if (st.model === 'thomson') {
              rateHz = st.detectorAngleDeg <= 5 ? 8.0 : 0;
            } else {
              const halfRad = (Math.max(4, st.detectorAngleDeg) * Math.PI) / 360;
              const invSin4 = 1 / Math.pow(Math.sin(halfRad), 4);
              const strength = Math.pow((TARGET_SPECS[st.targetId].z / st.kAlphaMeV) / (79 / 5.5), 2);
              rateHz = Math.min(9.5, Math.max(0.28, 0.032 * invSin4 * strength));
            }
            eyepieceAccum += realDt * rateHz;
            if (eyepieceAccum >= 1) {
              eyepieceAccum = 0;
              const ang = Math.random() * Math.PI * 2;
              const rad = Math.sqrt(Math.random()) * 0.78;
              callbacksRef.current.onEyepieceFlash?.(
                Math.cos(ang) * rad,
                Math.sin(ang) * rad,
                st.detectorAngleDeg >= 90
              );
              callbacksRef.current.onDetectorScintillate?.();
            }

            spawnAccum += dt;
            while (spawnAccum >= 0.12 && appParticles.length < 28) {
              spawnAccum -= 0.12;
              spawnApparatusParticle(false);
            }
          }

          for (const p of appParticles) {
            if (!p.active) continue;
            if (dt > 0) {
              p.age += dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.z += p.vz * dt;
              p.mesh.position.set(p.x, p.y, p.z);
              p.hist.push({ x: p.x, y: p.y, z: p.z });
              if (p.hist.length > 28) p.hist.shift();
              if (Math.hypot(p.x, p.z) >= screenRadius - 0.08 && !p.hitScint) {
                p.hitScint = true;
                p.active = false;
                spawnFlashAt(p.x, p.y, p.z, (p.scatThetaDeg ?? 0) >= 90);
              } else if (p.age > p.maxAge) {
                p.active = false;
              }
            }
            p.trail.line.visible = st.showTrails;
            if (st.showTrails && p.hist.length >= 2) {
              const posAttr = p.trail.geom.getAttribute('position') as THREE.BufferAttribute;
              const colAttr = p.trail.geom.getAttribute('color') as THREE.BufferAttribute;
              const len = p.hist.length;
              for (let i = 0; i < len; i++) {
                posAttr.setXYZ(i, p.hist[i].x, p.hist[i].y, p.hist[i].z);
                const fade = Math.pow(i / Math.max(1, len - 1), 0.75);
                colAttr.setXYZ(i, p.color.r * fade, p.color.g * fade, p.color.b * fade);
              }
              posAttr.needsUpdate = true;
              colAttr.needsUpdate = true;
              p.trail.geom.setDrawRange(0, len);
            } else {
              p.trail.geom.setDrawRange(0, 0);
            }
          }

          const nextApp: ApparatusParticle[] = [];
          for (const p of appParticles) {
            if (p.active) nextApp.push(p);
            else {
              worldRoot.remove(p.mesh, p.trail.line);
              (p.mesh.material as THREE.Material).dispose();
              p.trail.geom.dispose();
              (p.trail.line.material as THREE.Material).dispose();
            }
          }
          appParticles = nextApp;

          const nextFlashes: ScintFlash[] = [];
          for (const f of scintFlashes) {
            f.age += realDt;
            const u = f.age / f.maxAge;
            if (u >= 1) {
              worldRoot.remove(f.mesh);
              (f.mesh.material as THREE.Material).dispose();
            } else {
              f.mesh.scale.setScalar(0.8 + u * 2.4);
              (f.mesh.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - u, 1.5);
              nextFlashes.push(f);
            }
          }
          scintFlashes = nextFlashes;
        }

        renderer.render(scene, camera);

        // Update crisp HTML overlay badges
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        if (mode === 'nucleus') {
          placeBadge(
            nucBadgeRef.current,
            badgeNucPos,
            cw,
            ch,
            model === 'rutherford' ? `Nucleus +${spec.z}e` : 'Diffuse + Charge Sphere'
          );
          placeBadge(bBadgeRef.current, badgeBPos, cw, ch, `b = ${st.probeBFm} fm`);
          placeBadge(thetaBadgeRef.current, badgeThetaPos, cw, ch, badgeThetaText);
          placeBadge(r0BadgeRef.current, badgeR0Pos, cw, ch, badgeR0Text);
          if (vBadgeRef.current) {
            if (vArrow?.visible) placeBadge(vBadgeRef.current, badgeVPos, cw, ch, 'v');
            else vBadgeRef.current.style.opacity = '0';
          }
          if (feBadgeRef.current) {
            if (feArrow?.visible) placeBadge(feBadgeRef.current, badgeFePos, cw, ch, 'Fₑ');
            else feBadgeRef.current.style.opacity = '0';
          }
        } else if (mode === 'apparatus') {
          placeBadge(sourceBadgeRef.current, new THREE.Vector3(-9.1, beamY + 2.0, 0), cw, ch, '²¹⁰Po Source');
          placeBadge(foilBadgeRef.current, new THREE.Vector3(0, beamY + 1.85, 0), cw, ch, `${spec.name} Foil`);
        }
      };

      // Resume probe if user toggles Play back ON after Freeze at rₘᵢₙ
      (worldRoot as unknown as { __resumeProbe?: () => void }).__resumeProbe = () => {
        probeFrozen = false;
      };

      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        controls.removeEventListener('start', cancelLerp);
        controls.dispose();
        disposeObjectTree(scene);
        alphaGeo.dispose();
        probeGeo.dispose();
        flashGeo.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }, [mode, targetId, model]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
      <div
        className="relative w-full h-[470px] sm:h-[550px] rounded-[24px] overflow-hidden border border-slate-700/60"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #0e182e 0%, #060913 76%, #03050a 100%)',
        }}
      >
        <div ref={containerRef} className="w-full h-full" />

        {/* Crisp HTML Overlay Badges (Key physics quantities ONLY) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10 font-mono font-bold">
          {mode === 'nucleus' && (
            <>
              <div
                ref={nucBadgeRef}
                className={`absolute top-0 left-0 px-2.5 py-0.5 rounded-full text-[11px] border backdrop-blur-sm whitespace-nowrap ${
                  model === 'rutherford'
                    ? 'bg-[#060913]/85 border-amber-400/60 text-amber-200'
                    : 'bg-[#431407]/85 border-orange-400/60 text-orange-200'
                }`}
              />
              <div
                ref={bBadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#4c0519]/90 border border-rose-400/75 text-rose-200 whitespace-nowrap"
              />
              <div
                ref={thetaBadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#500724]/90 border border-pink-400/75 text-pink-200 whitespace-nowrap"
              />
              <div
                ref={r0BadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#451a03]/90 border border-amber-400/75 text-amber-200 whitespace-nowrap"
              />
              <div
                ref={vBadgeRef}
                className="absolute top-0 left-0 px-1.5 py-0.5 rounded-md text-[10px] bg-sky-950/90 border border-sky-400/70 text-sky-300"
              />
              <div
                ref={feBadgeRef}
                className="absolute top-0 left-0 px-1.5 py-0.5 rounded-md text-[10px] bg-orange-950/90 border border-orange-400/70 text-orange-300"
              />
            </>
          )}
          {mode === 'apparatus' && (
            <>
              <div
                ref={sourceBadgeRef}
                className="absolute top-0 left-0 px-2.5 py-0.5 rounded-full text-[10.5px] bg-[#060913]/85 border border-amber-400/50 text-amber-200 whitespace-nowrap"
              />
              <div
                ref={foilBadgeRef}
                className="absolute top-0 left-0 px-2.5 py-0.5 rounded-full text-[10.5px] bg-[#060913]/85 border border-amber-300/60 text-amber-100 whitespace-nowrap"
              />
            </>
          )}
        </div>

        {/* Clean 1-Click Camera Presets */}
        <div className="pointer-events-auto absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-20">
          {(
            [
              { id: 'front', label: mode === 'apparatus' ? 'Lab View' : 'Front Scattering Plane' },
              { id: 'oblique', label: '3D Oblique' },
              { id: 'reset', label: 'Reset View' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePreset(p.id);
                actionsRef.current.setCameraPreset(p.id);
              }}
              className={`px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold border backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap ${
                activePreset === p.id && p.id !== 'reset'
                  ? 'bg-sky-500/25 border-sky-400/70 text-sky-200'
                  : 'bg-[#060913]/75 border-slate-600/60 text-slate-300 hover:border-sky-400/60 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="pointer-events-none hidden sm:block absolute top-4 right-4 text-[10px] font-mono text-slate-400 bg-[#060913]/65 px-2.5 py-1 rounded-full border border-slate-700/60 z-20">
          {mode === 'nucleus' ? 'Drag red dot for b · Drag canvas to orbit' : 'Drag to orbit · Scroll to zoom'}
        </div>
      </div>
    );
  }
);
Rutherford3DScene.displayName = 'Rutherford3DScene';
