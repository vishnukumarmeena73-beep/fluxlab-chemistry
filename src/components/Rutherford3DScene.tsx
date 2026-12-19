import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type RutherfordMode = 'nucleus' | 'lattice' | 'apparatus';
export type TargetMetalId = 'Au' | 'Ag' | 'Al';
export type AtomicModel = 'rutherford' | 'thomson';
export type BeamMode = 'plane' | 'cone';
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
}

export interface Rutherford3DHandle {
  fireSingleProbe: () => void;
  triggerBurstVisual: () => void;
  setCameraPreset: (preset: CameraPreset) => void;
  resetParticles: () => void;
}

interface Props {
  mode: RutherfordMode;
  targetId: TargetMetalId;
  model: AtomicModel;
  beamMode: BeamMode;
  showGuideCurves: boolean;
  kAlphaMeV: number;
  probeBFm: number;
  detectorAngleDeg: number;
  slowMo: boolean;
  showTrails: boolean;
  isPlaying: boolean;
  onEnergyUpdate?: (snap: EnergySnapshot) => void;
  onDetectorScintillate?: () => void;
  onEyepieceFlash?: (xNorm: number, yNorm: number, isBack: boolean) => void;
}

const FM_SCALE = 1 / 15; // 1 scene unit = 15 fm (150 fm = 10 units)
const TRAIL_LEN = 115; // Long continuous hyperbolic ribbon across viewport
const SYMMETRIC_B_FM = [-120, -85, -55, -32, -16, 0, 16, 32, 55, 85, 120];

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
  if (mode === 'lattice') {
    if (preset === 'oblique') {
      return { pos: new THREE.Vector3(10.5, 9.0, 18.5), look: new THREE.Vector3(0, 0, 0) };
    }
    return { pos: new THREE.Vector3(0, 1.2, 23.0), look: new THREE.Vector3(0, 0, 0) };
  }
  // Mode 1: Default cleanly faces XY scattering plane with slight natural depth
  if (preset === 'oblique') {
    return { pos: new THREE.Vector3(7.5, 8.8, 22.0), look: new THREE.Vector3(-0.5, 0, 0) };
  }
  return { pos: new THREE.Vector3(-0.4, 0.35, 25.5), look: new THREE.Vector3(-0.4, 0, 0) };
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

function disposeParticleResources(p: SimParticle) {
  (p.mesh.material as THREE.Material).dispose();
  p.trail.geom.dispose();
  (p.trail.line.material as THREE.Material).dispose();
}

function createTrailLine(maxPts: number, initialColor: THREE.Color, opacity = 0.88) {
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

/**
 * Clean translucent warm-coral diffuse positive sphere with embedded static blue
 * electrons — zero wireframe cage!
 */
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

  // Subtle embedded blue (−) electron dots (no orbiting rings)
  const eGeo = new THREE.SphereGeometry(Math.max(0.08, radius * 0.036), 12, 10);
  const eMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
  const golden = Math.PI * (3 - Math.sqrt(5));
  const count = 9;
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const ang = golden * i * 2.1;
    const rad = radius * (0.42 + (i % 3) * 0.18);
    const eMesh = new THREE.Mesh(eGeo, eMat);
    eMesh.position.set(Math.cos(ang) * rr * rad, y * rad, Math.sin(ang) * rr * rad);
    g.add(eMesh);
  }
  return g;
}

/**
 * Exact analytical hyperbolic trajectory points (in scene units on XY plane)
 * for static textbook guide curves and single-α deflection arc geometry.
 */
function sampleExactHyperbolaUnits(
  r0Fm: number,
  bFm: number,
  model: AtomicModel,
  maxExtentFm = 230
): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  if (model === 'thomson') {
    pts.push(new THREE.Vector3(-maxExtentFm * FM_SCALE, bFm * FM_SCALE, 0));
    pts.push(new THREE.Vector3(maxExtentFm * FM_SCALE, bFm * FM_SCALE, 0));
    return pts;
  }
  const absB = Math.abs(bFm);
  const sign = bFm >= 0 ? 1 : -1;
  if (absB < 0.35) {
    // Head-on rebound at x = −r₀
    pts.push(new THREE.Vector3(-maxExtentFm * FM_SCALE, 0, 0));
    pts.push(new THREE.Vector3(-r0Fm * FM_SCALE, 0, 0));
    return pts;
  }
  const e = Math.sqrt(1 + Math.pow((2 * absB) / r0Fm, 2));
  const p = (2 * absB * absB) / r0Fm;
  const thetaRad = 2 * Math.atan(r0Fm / (2 * absB));
  const phiP = (Math.PI + thetaRad) / 2;
  const alphaMax = Math.acos(1 / e);
  const rLimit = maxExtentFm * 1.45;
  const cosLim = Math.min(0.9999, Math.max(1 / e + 1e-6, (1 + p / rLimit) / e));
  const alphaStart = Math.min(alphaMax - 1e-4, Math.acos(cosLim));
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const alpha = alphaStart - (i / steps) * (2 * alphaStart);
    const denom = e * Math.cos(alpha) - 1;
    if (denom <= 1e-5) continue;
    const r = Math.min(rLimit, p / denom);
    const phi = phiP + alpha;
    pts.push(new THREE.Vector3(r * Math.cos(phi) * FM_SCALE, sign * r * Math.sin(phi) * FM_SCALE, 0));
  }
  return pts;
}

function getGuideColor(r0Fm: number, bFm: number, model: AtomicModel): number {
  if (model === 'thomson') return 0x38bdf8;
  const absB = Math.abs(bFm);
  const thetaDeg = absB < 0.35 ? 180 : 2 * Math.atan(r0Fm / (2 * absB)) * (180 / Math.PI);
  if (thetaDeg > 90) return 0xfb7185; // coral-red backscatter
  if (thetaDeg > 18) return 0xfbbf24; // warm gold moderate
  return 0x38bdf8; // cool cyan pass-through
}

function colorFromDeflection(deg: number): number {
  if (deg > 90) return 0xfb7185;
  if (deg > 18) return 0xfbbf24;
  return 0x38bdf8;
}

function projectToContainer(
  worldPos: THREE.Vector3,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number
): { x: number; y: number; visible: boolean } {
  const v = worldPos.clone().project(camera);
  const visible = v.z >= -1 && v.z <= 1;
  return {
    x: (v.x * 0.5 + 0.5) * width,
    y: (-v.y * 0.5 + 0.5) * height,
    visible,
  };
}

interface SimParticle {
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
  isProbe: boolean;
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
      showGuideCurves,
      kAlphaMeV,
      probeBFm,
      detectorAngleDeg,
      slowMo,
      showTrails,
      isPlaying,
      onEnergyUpdate,
      onDetectorScintillate,
      onEyepieceFlash,
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [activePreset, setActivePreset] = useState<CameraPreset>('front');

    // Crisp HTML overlay badge refs (updated directly in rAF → zero React re-render overhead!)
    const nucBadgeRef = useRef<HTMLDivElement | null>(null);
    const bBadgeRef = useRef<HTMLDivElement | null>(null);
    const thetaBadgeRef = useRef<HTMLDivElement | null>(null);
    const r0BadgeRef = useRef<HTMLDivElement | null>(null);
    const foilBadgeRef = useRef<HTMLDivElement | null>(null);
    const sourceBadgeRef = useRef<HTMLDivElement | null>(null);

    const stateRef = useRef({
      mode,
      targetId,
      model,
      beamMode,
      showGuideCurves,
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
      showGuideCurves,
      kAlphaMeV,
      probeBFm,
      detectorAngleDeg,
      slowMo,
      showTrails,
      isPlaying,
    };

    const callbacksRef = useRef({ onEnergyUpdate, onDetectorScintillate, onEyepieceFlash });
    callbacksRef.current = { onEnergyUpdate, onDetectorScintillate, onEyepieceFlash };

    const actionsRef = useRef<Rutherford3DHandle>({
      fireSingleProbe: () => {},
      triggerBurstVisual: () => {},
      setCameraPreset: () => {},
      resetParticles: () => {},
    });

    useImperativeHandle(ref, () => ({
      fireSingleProbe: () => actionsRef.current.fireSingleProbe(),
      triggerBurstVisual: () => actionsRef.current.triggerBurstVisual(),
      setCameraPreset: (p) => {
        setActivePreset(p);
        actionsRef.current.setCameraPreset(p);
      },
      resetParticles: () => actionsRef.current.resetParticles(),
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

      const alphaGeo = new THREE.SphereGeometry(mode === 'lattice' ? 0.16 : 0.19, 12, 10);
      const probeGeo = new THREE.SphereGeometry(0.28, 16, 14);
      const flashGeo = new THREE.SphereGeometry(0.22, 12, 10);

      let nucleusGroup: THREE.Group | null = null;
      let guideGroup: THREE.Group | null = null;
      let probeOverlayGroup: THREE.Group | null = null;
      let lastOverlayKey = '';
      let lastGuideKey = '';
      let latticeNucleiPositions: THREE.Vector3[] = [];
      let detectorPivot: THREE.Group | null = null;
      let scintFlashes: ScintFlash[] = [];
      let particles: SimParticle[] = [];
      let probeParticle: SimParticle | null = null;
      let laneCounter = 0;

      // 3D anchor vectors for crisp HTML overlay badges
      const badgeNucPos = new THREE.Vector3(0, -1.15, 0);
      const badgeBPos = new THREE.Vector3(-12.2, 0, 0);
      const badgeThetaPos = new THREE.Vector3(4.5, 0, 0);
      const badgeR0Pos = new THREE.Vector3(-2, 0.8, 0);
      let badgeR0Text = '';
      let badgeThetaText = '';

      // =========================================================================
      // MODE 1: SINGLE NUCLEUS SCATTERING (Clean, Minimalist NCERT/PhET 3D)
      // =========================================================================
      if (mode === 'nucleus') {
        // One whisper-faint outer atomic boundary ring on the XY scattering plane (opacity <= 0.12)
        const atomRingGeo = new THREE.RingGeometry(10.0 - 0.03, 10.0 + 0.03, 120);
        const atomRingMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.11,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        worldRoot.add(new THREE.Mesh(atomRingGeo, atomRingMat));

        // Clean vertical collimated beam emitter strip on left
        const emitter = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 17.6, 0.35),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 })
        );
        emitter.position.set(-13.4, 0, 0);
        worldRoot.add(emitter);

        if (model === 'rutherford') {
          // Tiny, crisp metallic gold/silver/Al nucleon cluster (no wireframe cage, no orbital rings!)
          nucleusGroup = createNucleonCluster(spec, 0.58);
          worldRoot.add(nucleusGroup);
          const nucLight = new THREE.PointLight(spec.protonColor, 2.0, 10);
          worldRoot.add(nucLight);
        } else {
          // Clean warm-coral diffuse Thomson sphere (no wireframe!)
          nucleusGroup = createThomsonSphere(8.2);
          worldRoot.add(nucleusGroup);
        }

        guideGroup = new THREE.Group();
        worldRoot.add(guideGroup);

        probeOverlayGroup = new THREE.Group();
        worldRoot.add(probeOverlayGroup);
      }

      const rebuildGuides = (kAlpha: number, show: boolean) => {
        if (!guideGroup) return;
        disposeObjectTree(guideGroup);
        guideGroup.clear();
        if (!show) return;
        const r0Fm = (2.88 * spec.z) / kAlpha;
        for (const bFm of SYMMETRIC_B_FM) {
          const pts = sampleExactHyperbolaUnits(r0Fm, bFm, model, 208);
          if (pts.length < 2) continue;
          const col = getGuideColor(r0Fm, bFm, model);
          const g = new THREE.BufferGeometry().setFromPoints(pts);
          const m = new THREE.LineBasicMaterial({
            color: col,
            transparent: true,
            opacity: bFm === 0 ? 0.28 : 0.21,
            depthWrite: false,
          });
          guideGroup.add(new THREE.Line(g, m));
        }
      };

      const rebuildProbeOverlay = (bFm: number, kAlpha: number) => {
        if (!probeOverlayGroup) return;
        disposeObjectTree(probeOverlayGroup);
        probeOverlayGroup.clear();

        const r0Fm = (2.88 * spec.z) / kAlpha;
        const bU = bFm * FM_SCALE;
        const thetaRad =
          model === 'thomson'
            ? 0
            : bFm < 0.35
              ? Math.PI
              : 2 * Math.atan(r0Fm / (2 * bFm));
        const thetaDeg = (thetaRad * 180) / Math.PI;
        const rMinFm =
          model === 'thomson'
            ? bFm
            : bFm < 0.35
              ? r0Fm
              : r0Fm / 2 + Math.sqrt(Math.pow(r0Fm / 2, 2) + bFm * bFm);

        // 1. Crisp incoming dashed magenta line at height b
        const inGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-13.2, bU, 0.02),
          new THREE.Vector3(0, bU, 0.02),
        ]);
        const inLine = new THREE.Line(
          inGeo,
          new THREE.LineDashedMaterial({ color: 0xf43f5e, dashSize: 0.32, gapSize: 0.22, transparent: true, opacity: 0.9 })
        );
        inLine.computeLineDistances();
        probeOverlayGroup.add(inLine);

        // Undeviated dashed forward reference line continuing +X (to anchor θ arc!)
        const fwdGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, bU, 0.01),
          new THREE.Vector3(10.5, bU, 0.01),
        ]);
        const fwdLine = new THREE.Line(
          fwdGeo,
          new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.28, gapSize: 0.24, transparent: true, opacity: 0.45 })
        );
        fwdLine.computeLineDistances();
        probeOverlayGroup.add(fwdLine);

        // 2. Vertical b offset bracket on left
        if (bFm > 2) {
          const bx = -12.0;
          const brkPts = [
            new THREE.Vector3(bx + 0.2, 0, 0.03),
            new THREE.Vector3(bx, 0, 0.03),
            new THREE.Vector3(bx, bU, 0.03),
            new THREE.Vector3(bx + 0.2, bU, 0.03),
          ];
          probeOverlayGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(brkPts),
              new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.85 })
            )
          );
          badgeBPos.set(bx - 0.15, bU / 2, 0.05);
        } else {
          badgeBPos.set(-11.4, 0.72, 0.05);
        }

        // 3. Highlighted exact probe hyperbolic curve
        const pPts = sampleExactHyperbolaUnits(r0Fm, bFm, model, 205);
        if (pPts.length >= 2) {
          probeOverlayGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(pPts),
              new THREE.LineBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.52 })
            )
          );
        }

        // 4. Closest-approach dot & thin dashed caliper (NO giant sphere!)
        if (model === 'rutherford') {
          const phiP = (Math.PI + thetaRad) / 2;
          const cpX = bFm < 0.35 ? -r0Fm * FM_SCALE : rMinFm * Math.cos(phiP) * FM_SCALE;
          const cpY = bFm < 0.35 ? 0 : rMinFm * Math.sin(phiP) * FM_SCALE;

          const calGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0.04),
            new THREE.Vector3(cpX, cpY, 0.04),
          ]);
          const calLine = new THREE.Line(
            calGeo,
            new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.2, gapSize: 0.16, transparent: true, opacity: 0.88 })
          );
          calLine.computeLineDistances();
          probeOverlayGroup.add(calLine);

          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
          );
          dot.position.set(cpX, cpY, 0.05);
          probeOverlayGroup.add(dot);

          badgeR0Pos.set(cpX * 0.55, cpY * 0.55 + (bFm < 12 ? 0.85 : 0.45), 0.08);
          badgeR0Text = bFm < 0.5 ? `r₀ = ${r0Fm.toFixed(1)} fm` : `r_min = ${rMinFm.toFixed(1)} fm`;
        } else {
          badgeR0Text = '';
        }

        // 5. Deflection angle arc θ between +X forward ray & outgoing asymptote (centered at origin)
        if (model === 'rutherford' && thetaDeg > 3) {
          const arcR = 3.2;
          // Anchor bottom of θ arc cleanly along the +X axis
          const xAxisGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0.03),
            new THREE.Vector3(arcR + 1.4, 0, 0.03),
          ]);
          const xAxisLine = new THREE.Line(
            xAxisGeo,
            new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.22, gapSize: 0.18, transparent: true, opacity: 0.55 })
          );
          xAxisLine.computeLineDistances();
          probeOverlayGroup.add(xAxisLine);

          const arcPts: THREE.Vector3[] = [];
          const segs = 32;
          for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * thetaRad;
            arcPts.push(new THREE.Vector3(Math.cos(a) * arcR, Math.sin(a) * arcR, 0.04));
          }
          probeOverlayGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(arcPts),
              new THREE.LineBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.9 })
            )
          );
          // Outgoing asymptote ray from origin to visually ground θ
          const outGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0.03),
            new THREE.Vector3(Math.cos(thetaRad) * (arcR + 1.4), Math.sin(thetaRad) * (arcR + 1.4), 0.03),
          ]);
          const outLine = new THREE.Line(
            outGeo,
            new THREE.LineDashedMaterial({ color: 0xf472b6, dashSize: 0.22, gapSize: 0.18, transparent: true, opacity: 0.72 })
          );
          outLine.computeLineDistances();
          probeOverlayGroup.add(outLine);

          const midA = thetaRad / 2;
          badgeThetaPos.set(Math.cos(midA) * (arcR + 0.9), Math.sin(midA) * (arcR + 0.9), 0.08);
          badgeThetaText = `θ = ${thetaDeg.toFixed(1)}°`;
        } else {
          badgeThetaText = '';
        }
      };

      // =========================================================================
      // MODE 2: CLEAN 2-LAYER GOLD FOIL CRYSTAL LATTICE (ZERO wireframes/rings)
      // =========================================================================
      if (mode === 'lattice') {
        const xs = [-2.2, 2.2];
        const ys = [-4.0, 0, 4.0];
        const zs = [-3.6, 0, 3.6];
        latticeNucleiPositions = [];

        const subtleSphereGeo = new THREE.SphereGeometry(1.45, 16, 12);
        const subtleSphereMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.038,
          depthWrite: false,
        });

        for (const lx of xs) {
          for (const ly of ys) {
            for (const lz of zs) {
              const pos = new THREE.Vector3(lx, ly, lz);
              latticeNucleiPositions.push(pos);
              if (model === 'rutherford') {
                const mini = createNucleonCluster(spec, 0.44);
                mini.position.copy(pos);
                worldRoot.add(mini);
                const sh = new THREE.Mesh(subtleSphereGeo, subtleSphereMat);
                sh.position.copy(pos);
                worldRoot.add(sh);
              } else {
                const th = createThomsonSphere(1.55);
                th.position.copy(pos);
                worldRoot.add(th);
              }
            }
          }
        }
      }

      // =========================================================================
      // MODE 3: 1911 3D GEIGER–MARSDEN APPARATUS (Clean, crisp, zero clutter)
      // =========================================================================
      const screenRadius = 6.2;
      const beamY = 1.9;
      if (mode === 'apparatus') {
        const baseMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(10.8, 11.1, 0.34, 72),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.5 })
        );
        baseMesh.position.y = -0.17;
        worldRoot.add(baseMesh);

        // Clean outer angular tick ring
        const floorRing = new THREE.Mesh(
          new THREE.RingGeometry(screenRadius + 0.85, screenRadius + 0.92, 96).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        floorRing.position.y = 0.02;
        worldRoot.add(floorRing);

        // Lead Source Box (-X)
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

        // Twin Collimating Slit Plates (strictly outside ZnS cylinder)
        const slitTop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.15, 1.15), leadMat);
        slitTop.position.set(-6.9, beamY + 0.8, 0);
        const slitBot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.15, 1.15), leadMat);
        slitBot.position.set(-6.9, beamY - 0.8, 0);
        const slitPed = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.7), leadMat);
        slitPed.position.set(-6.9, 0.32, 0);
        worldRoot.add(slitTop, slitBot, slitPed);

        // Collimated α-beam core
        const beamCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 9.0, 12).rotateZ(Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
        );
        beamCyl.position.set(-4.5, beamY, 0);
        worldRoot.add(beamCyl);

        // Thin Gold Foil in brass gimbal holder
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

        // Curved ZnS Phosphor Cylinder (cutout cleanly aligned at −X)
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

        // Brass Microscope Detector on circular outer rail (clamped 0°–170°)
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

      const spawnParticle = (opts?: { isProbe?: boolean; forcedBFm?: number; isBurst?: boolean }) => {
        const st = stateRef.current;
        const currSpec = TARGET_SPECS[st.targetId];
        const isProbe = Boolean(opts?.isProbe);
        const colCyan = new THREE.Color(0x38bdf8);
        const colProbe = new THREE.Color(0xf43f5e);
        const mat = new THREE.MeshBasicMaterial({ color: isProbe ? colProbe : colCyan });
        const mesh = new THREE.Mesh(isProbe ? probeGeo : alphaGeo, mat);
        const trail = createTrailLine(TRAIL_LEN, isProbe ? colProbe : colCyan, isProbe ? 1 : 0.85);
        worldRoot.add(mesh);
        worldRoot.add(trail.line);

        if (mode === 'nucleus') {
          const k = 2.88 * currSpec.z;
          const x0 = -198;
          let y0 = 0;
          let z0 = 0;

          if (isProbe) {
            y0 = opts?.forcedBFm ?? st.probeBFm;
            z0 = 0;
          } else if (st.beamMode === 'plane') {
            // Classic symmetric parallel NCERT scattering-plane lanes
            y0 = SYMMETRIC_B_FM[laneCounter % SYMMETRIC_B_FM.length];
            laneCounter++;
            z0 = 0;
          } else {
            // Optional 3D cone cross-section
            const rB = [16, 32, 55, 85, 120][laneCounter % 5];
            const phi = Math.random() * Math.PI * 2;
            laneCounter++;
            y0 = rB * Math.sin(phi);
            z0 = rB * Math.cos(phi);
          }

          const rStart = Math.hypot(x0, y0, z0);
          const pe0 = st.model === 'rutherford' ? k / rStart : 0;
          const v0 = Math.sqrt(2 * Math.max(0.1, st.kAlphaMeV - pe0));
          const p: SimParticle = {
            x: x0,
            y: y0,
            z: z0,
            vx: v0,
            vy: 0,
            vz: 0,
            mesh,
            trail,
            hist: [],
            age: 0,
            maxAge: isProbe ? 20 : 12,
            active: true,
            isProbe,
            color: isProbe ? colProbe : colCyan,
          };
          mesh.position.set(p.x * FM_SCALE, p.y * FM_SCALE, p.z * FM_SCALE);
          if (isProbe) {
            if (probeParticle) {
              const old = probeParticle;
              worldRoot.remove(old.mesh, old.trail.line);
              disposeParticleResources(old);
              particles = particles.filter((item) => item !== old);
            }
            probeParticle = p;
          }
          particles.push(p);
          return;
        }

        if (mode === 'lattice') {
          const y0 = (Math.random() * 2 - 1) * 5.0;
          const z0 = (Math.random() * 2 - 1) * 4.5;
          const v0 = 8.8 + (st.kAlphaMeV - 4) * 0.6;
          const p: SimParticle = {
            x: -11.5,
            y: y0,
            z: z0,
            vx: v0,
            vy: 0,
            vz: 0,
            mesh,
            trail,
            hist: [],
            age: 0,
            maxAge: opts?.isBurst ? 3.5 : 5,
            active: true,
            isProbe: false,
            color: colCyan,
          };
          mesh.position.set(p.x, p.y, p.z);
          particles.push(p);
          return;
        }

        // Mode 3: ballistic flight from foil to ZnS phosphor cylinder
        const strength = Math.pow((currSpec.z / st.kAlphaMeV) / (79 / 5.5), 2);
        let thetaDeg = 0;
        if (st.model === 'thomson') {
          thetaDeg = Math.random() * 0.48;
        } else {
          const u = Math.random();
          const pBack = Math.min(0.14, (opts?.isBurst ? 0.08 : 0.035) * strength);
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
        const hitCol = new THREE.Color(colorFromDeflection(thetaDeg));
        (mesh.material as THREE.MeshBasicMaterial).color.copy(hitCol);
        const p: SimParticle = {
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
          isProbe: false,
          color: hitCol,
          hitScint: false,
          scatThetaDeg: thetaDeg,
        };
        mesh.position.set(0, beamY, 0);
        particles.push(p);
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

      actionsRef.current = {
        fireSingleProbe: () => {
          if (mode === 'nucleus') {
            spawnParticle({ isProbe: true, forcedBFm: stateRef.current.probeBFm });
          } else {
            spawnParticle({ isBurst: true });
          }
        },
        triggerBurstVisual: () => {
          const count = mode === 'lattice' ? 28 : 22;
          for (let i = 0; i < count; i++) {
            if (particles.length < 75) spawnParticle({ isBurst: true });
          }
        },
        setCameraPreset: (preset) => {
          camLerp = getCameraTargetFor(mode, preset);
        },
        resetParticles: () => {
          for (const p of particles) {
            worldRoot.remove(p.mesh, p.trail.line);
            disposeParticleResources(p);
          }
          particles = [];
          probeParticle = null;
          laneCounter = 0;
          for (const f of scintFlashes) {
            worldRoot.remove(f.mesh);
            (f.mesh.material as THREE.Material).dispose();
          }
          scintFlashes = [];
          callbacksRef.current.onEnergyUpdate?.({
            active: false,
            rFm: 0,
            keMeV: stateRef.current.kAlphaMeV,
            peMeV: 0,
            totalMeV: stateRef.current.kAlphaMeV,
            thetaDeg: 0,
            atClosest: false,
          });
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
          nucleusGroup.rotation.y += realDt * 0.35;
        }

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
        }

        if (mode === 'apparatus' && detectorPivot) {
          const targetRot = (Math.max(0, Math.min(170, st.detectorAngleDeg)) * Math.PI) / 180;
          detectorPivot.rotation.y += (targetRot - detectorPivot.rotation.y) * 0.16;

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
          }
        }

        if (st.isPlaying) {
          const maxCount = mode === 'lattice' ? 42 : mode === 'apparatus' ? 28 : 22;
          const interval = mode === 'lattice' ? 0.11 : mode === 'apparatus' ? 0.12 : 0.24;
          spawnAccum += dt;
          while (spawnAccum >= interval && particles.length < maxCount) {
            spawnAccum -= interval;
            spawnParticle();
          }
        }

        const currSpec = TARGET_SPECS[st.targetId];
        const kCoulomb = 2.88 * currSpec.z;

        for (const p of particles) {
          if (!p.active) continue;
          if (dt > 0) {
            p.age += dt;
            if (mode === 'nucleus') {
              const simTimeScale = p.isProbe ? 17 : 26;
              const subDt = (dt * simTimeScale) / 4;
              for (let s = 0; s < 4; s++) {
                const rRaw = Math.hypot(p.x, p.y, p.z);
                const rSoft = Math.max(rRaw, 1.2);
                const coeff = st.model === 'rutherford' ? kCoulomb / (rSoft * rSoft * rSoft) : 0;
                const ax0 = coeff * p.x;
                const ay0 = coeff * p.y;
                const az0 = coeff * p.z;
                p.x += p.vx * subDt + 0.5 * ax0 * subDt * subDt;
                p.y += p.vy * subDt + 0.5 * ay0 * subDt * subDt;
                p.z += p.vz * subDt + 0.5 * az0 * subDt * subDt;
                const r1 = Math.max(Math.hypot(p.x, p.y, p.z), 1.2);
                const c1 = st.model === 'rutherford' ? kCoulomb / (r1 * r1 * r1) : 0;
                p.vx += 0.5 * (ax0 + c1 * p.x) * subDt;
                p.vy += 0.5 * (ay0 + c1 * p.y) * subDt;
                p.vz += 0.5 * (az0 + c1 * p.z) * subDt;
              }
              const rNow = Math.hypot(p.x, p.y, p.z);
              const r0Fm = kCoulomb / st.kAlphaMeV;

              if (!p.isProbe) {
                const spd = Math.hypot(p.vx, p.vy, p.vz) || 1;
                const deg = (Math.acos(Math.max(-1, Math.min(1, p.vx / spd))) * 180) / Math.PI;
                p.color.setHex(colorFromDeflection(deg));
                (p.mesh.material as THREE.MeshBasicMaterial).color.copy(p.color);
              }
              p.mesh.position.set(p.x * FM_SCALE, p.y * FM_SCALE, p.z * FM_SCALE);
              p.hist.push({ x: p.mesh.position.x, y: p.mesh.position.y, z: p.mesh.position.z });

              if (p.isProbe) {
                const pe = st.model === 'rutherford' ? Math.min(st.kAlphaMeV, kCoulomb / Math.max(rNow, r0Fm)) : 0;
                const ke = Math.max(0, st.kAlphaMeV - pe);
                const spd = Math.hypot(p.vx, p.vy, p.vz) || 1;
                const deg = (Math.acos(Math.max(-1, Math.min(1, p.vx / spd))) * 180) / Math.PI;
                callbacksRef.current.onEnergyUpdate?.({
                  active: true,
                  rFm: rNow,
                  keMeV: ke,
                  peMeV: pe,
                  totalMeV: st.kAlphaMeV,
                  thetaDeg: deg,
                  atClosest: st.model === 'rutherford' && ke < st.kAlphaMeV * 0.08,
                });
              }

              if (rNow > 245 || p.age > p.maxAge) p.active = false;
            } else if (mode === 'lattice') {
              const kEff = (st.model === 'rutherford' ? 4.4 : 0) * (currSpec.z / 79) * (5.5 / st.kAlphaMeV);
              const subDt = dt / 3;
              for (let s = 0; s < 3; s++) {
                let ax = 0;
                let ay = 0;
                let az = 0;
                if (kEff > 0) {
                  for (const np of latticeNucleiPositions) {
                    const dx = p.x - np.x;
                    const dy = p.y - np.y;
                    const dz = p.z - np.z;
                    const r2 = dx * dx + dy * dy + dz * dz + 0.14;
                    const invR3 = kEff / (r2 * Math.sqrt(r2));
                    ax += dx * invR3;
                    ay += dy * invR3;
                    az += dz * invR3;
                  }
                }
                p.vx += ax * subDt;
                p.vy += ay * subDt;
                p.vz += az * subDt;
                p.x += p.vx * subDt;
                p.y += p.vy * subDt;
                p.z += p.vz * subDt;
              }
              const spd = Math.hypot(p.vx, p.vy, p.vz) || 1;
              const deg = (Math.acos(Math.max(-1, Math.min(1, p.vx / spd))) * 180) / Math.PI;
              p.color.setHex(colorFromDeflection(deg));
              (p.mesh.material as THREE.MeshBasicMaterial).color.copy(p.color);
              p.mesh.position.set(p.x, p.y, p.z);
              p.hist.push({ x: p.x, y: p.y, z: p.z });
              if (Math.abs(p.x) > 13.5 || Math.abs(p.y) > 9 || Math.abs(p.z) > 9 || p.age > p.maxAge) {
                p.active = false;
              }
            } else {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.z += p.vz * dt;
              p.mesh.position.set(p.x, p.y, p.z);
              p.hist.push({ x: p.x, y: p.y, z: p.z });
              if (Math.hypot(p.x, p.z) >= screenRadius - 0.08 && !p.hitScint) {
                p.hitScint = true;
                p.active = false;
                spawnFlashAt(p.x, p.y, p.z, (p.scatThetaDeg ?? 0) >= 90);
              } else if (p.age > p.maxAge) {
                p.active = false;
              }
            }

            if (p.hist.length > TRAIL_LEN) p.hist.shift();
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

        const nextParticles: SimParticle[] = [];
        for (const p of particles) {
          if (p.active) nextParticles.push(p);
          else {
            worldRoot.remove(p.mesh, p.trail.line);
            disposeParticleResources(p);
            if (p === probeParticle) probeParticle = null;
          }
        }
        particles = nextParticles;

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
        } else if (mode === 'apparatus') {
          placeBadge(sourceBadgeRef.current, new THREE.Vector3(-9.1, beamY + 2.0, 0), cw, ch, '²¹⁰Po Source');
          placeBadge(foilBadgeRef.current, new THREE.Vector3(0, beamY + 1.85, 0), cw, ch, `${spec.name} Foil`);
        }
      };

      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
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
        className="relative w-full h-[460px] sm:h-[540px] rounded-[24px] overflow-hidden border border-slate-700/60"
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
                className={`absolute top-0 left-0 px-2.5 py-0.5 rounded-full text-[11px] border backdrop-blur-sm transition-opacity whitespace-nowrap ${
                  model === 'rutherford'
                    ? 'bg-[#060913]/85 border-amber-400/60 text-amber-200'
                    : 'bg-[#431407]/85 border-orange-400/60 text-orange-200'
                }`}
              />
              <div
                ref={bBadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#4c0519]/85 border border-rose-400/70 text-rose-200 whitespace-nowrap"
              />
              <div
                ref={thetaBadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#500724]/85 border border-pink-400/70 text-pink-200 whitespace-nowrap"
              />
              <div
                ref={r0BadgeRef}
                className="absolute top-0 left-0 px-2 py-0.5 rounded-full text-[10.5px] bg-[#451a03]/85 border border-amber-400/70 text-amber-200 whitespace-nowrap"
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
          Drag to orbit · Scroll to zoom
        </div>
      </div>
    );
  }
);
Rutherford3DScene.displayName = 'Rutherford3DScene';
