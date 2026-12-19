import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type RutherfordMode = 'nucleus' | 'lattice' | 'apparatus';
export type TargetMetalId = 'Au' | 'Ag' | 'Al';
export type AtomicModel = 'rutherford' | 'thomson';
export type CameraPreset = 'isometric' | 'top' | 'beam' | 'reset';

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
    nucleonCount: 28,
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
    nucleonCount: 24,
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
    nucleonCount: 18,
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
const TRAIL_LEN = 38;

function makeTextSprite(
  text: string,
  color = '#94a3b8',
  bgColor = 'rgba(6, 9, 19, 0.72)',
  fontSize = 36,
  scaleW = 2.6,
  scaleH = 0.72
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (bgColor !== 'transparent') {
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(36, 18, 440, 92, 46);
    ctx.fill();
  }

  ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scaleW, scaleH, 1);
  return sprite;
}

function getCameraTargetFor(mode: RutherfordMode, preset: CameraPreset): {
  pos: THREE.Vector3;
  look: THREE.Vector3;
} {
  if (mode === 'apparatus') {
    if (preset === 'top') return { pos: new THREE.Vector3(-0.5, 22, 0.1), look: new THREE.Vector3(-0.5, 1.5, 0) };
    if (preset === 'beam') return { pos: new THREE.Vector3(-19, 4.2, 0.1), look: new THREE.Vector3(0, 1.8, 0) };
    return { pos: new THREE.Vector3(5.5, 12.2, 18.8), look: new THREE.Vector3(-0.8, 1.4, 0) };
  }
  if (mode === 'lattice') {
    if (preset === 'top') return { pos: new THREE.Vector3(0, 22, 0.1), look: new THREE.Vector3(0, 0, 0) };
    if (preset === 'beam') return { pos: new THREE.Vector3(-20, 1.5, 0.1), look: new THREE.Vector3(0, 0, 0) };
    return { pos: new THREE.Vector3(9.5, 9.2, 18.5), look: new THREE.Vector3(0, 0, 0) };
  }
  // Mode 1: nucleus
  if (preset === 'top') return { pos: new THREE.Vector3(0, 24, 0.1), look: new THREE.Vector3(0, 0, 0) };
  if (preset === 'beam') return { pos: new THREE.Vector3(-23, 0.8, 0.1), look: new THREE.Vector3(0, 0, 0) };
  return { pos: new THREE.Vector3(7.5, 9.5, 21.5), look: new THREE.Vector3(-0.6, 0, 0) };
}

function disposeObjectTree(obj: THREE.Object3D) {
  const geoms = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh | THREE.Line | THREE.Points | THREE.Sprite;
    if ((mesh as THREE.Mesh).geometry) {
      geoms.add((mesh as THREE.Mesh).geometry);
    }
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

function createTrailLine(maxPts: number, initialColor: THREE.Color) {
  const positions = new Float32Array(maxPts * 3);
  const colors = new Float32Array(maxPts * 3);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.setDrawRange(0, 0);
  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const line = new THREE.Line(geom, mat);
  line.frustumCulled = false;
  // Init colors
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
  const rSphere = 0.28 * scaleFactor;
  const geom = new THREE.SphereGeometry(rSphere, 14, 12);
  const matProton = new THREE.MeshStandardMaterial({
    color: spec.protonColor,
    metalness: 0.82,
    roughness: 0.22,
    emissive: spec.emissiveColor,
    emissiveIntensity: 0.45,
  });
  const matNeutron = new THREE.MeshStandardMaterial({
    color: spec.neutronColor,
    metalness: 0.6,
    roughness: 0.36,
    emissive: 0x0f172a,
    emissiveIntensity: 0.2,
  });

  // Golden spiral dense spherical packing
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const shellR = Math.cbrt(u) * 0.62 * scaleFactor;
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
  const sphereGeo = new THREE.SphereGeometry(radius, 28, 20);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xfb923c,
    transparent: true,
    opacity: 0.22,
    roughness: 0.45,
    metalness: 0.05,
    emissive: 0xc2410c,
    emissiveIntensity: 0.35,
    depthWrite: false,
  });
  g.add(new THREE.Mesh(sphereGeo, sphereMat));

  const wireGeo = new THREE.WireframeGeometry(new THREE.SphereGeometry(radius, 12, 8));
  const wireMat = new THREE.LineBasicMaterial({ color: 0xfdba74, transparent: true, opacity: 0.22 });
  g.add(new THREE.LineSegments(wireGeo, wireMat));

  const eGeo = new THREE.SphereGeometry(Math.max(0.08, radius * 0.065), 10, 8);
  const eMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
  const golden = Math.PI * (3 - Math.sqrt(5));
  const count = 8;
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const ang = golden * i * 2.2;
    const rad = radius * (0.48 + (i % 3) * 0.16);
    const eMesh = new THREE.Mesh(eGeo, eMat);
    eMesh.position.set(Math.cos(ang) * rr * rad, y * rad, Math.sin(ang) * rr * rad);
    g.add(eMesh);
  }
  return g;
}

interface SimParticle {
  x: number; // in fm for mode 1, scene units for modes 2 & 3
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
  minR: number;
  color: THREE.Color;
  // Apparatus-specific
  hitScint?: boolean;
  targetHitPos?: THREE.Vector3;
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
    const [activePreset, setActivePreset] = useState<CameraPreset>('isometric');

    // Mutable refs read cleanly by rAF loop without rebuilding WebGL context
    const stateRef = useRef({
      mode,
      targetId,
      model,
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

    // Rebuild scene contents cleanly whenever mode / targetId / model changes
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
      renderer.toneMappingExposure = 1.15;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
      const initCam = getCameraTargetFor(mode, 'isometric');
      camera.position.copy(initCam.pos);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.target.copy(initCam.look);
      controls.minDistance = 5;
      controls.maxDistance = 42;
      controls.update();

      // Smooth camera preset lerp cancelled immediately by user drag
      let camLerp: { pos: THREE.Vector3; look: THREE.Vector3 } | null = null;
      const cancelLerp = () => {
        camLerp = null;
      };
      controls.addEventListener('start', cancelLerp);

      // Studio Lighting
      scene.add(new THREE.HemisphereLight(0xcbe0ff, 0x111827, 0.8));
      const keyLight = new THREE.DirectionalLight(0xffe7c2, 1.9);
      keyLight.position.set(12, 18, 14);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
      rimLight.position.set(-14, 7, -12);
      scene.add(rimLight);
      const fillLight = new THREE.PointLight(0x6366f1, 0.85, 50);
      fillLight.position.set(0, -6, 8);
      scene.add(fillLight);

      const spec = TARGET_SPECS[targetId];
      const worldRoot = new THREE.Group();
      scene.add(worldRoot);

      // Shared particle geometries
      const alphaGeo = new THREE.SphereGeometry(mode === 'lattice' ? 0.16 : 0.2, 12, 10);
      const probeGeo = new THREE.SphereGeometry(0.32, 16, 14);
      const flashGeo = new THREE.SphereGeometry(0.22, 12, 10);

      // Scene handles updated inside rAF
      let nucleusGroup: THREE.Group | null = null;
      let nucleusLight: THREE.PointLight | null = null;
      let r0ShellMesh: THREE.Mesh | null = null;
      let r0WireMesh: THREE.LineSegments | null = null;
      let r0Label: THREE.Sprite | null = null;
      let orbitElectrons: Array<{ mesh: THREE.Mesh; pivot: THREE.Group; speed: number }> = [];
      let aimLaserGroup: THREE.Group | null = null;
      let lastAimB = -1;
      let latticeNucleiPositions: THREE.Vector3[] = [];
      let detectorPivot: THREE.Group | null = null;
      let scintFlashes: ScintFlash[] = [];
      let particles: SimParticle[] = [];
      let probeParticle: SimParticle | null = null;

      // =========================================================================
      // BUILD MODE 1: 3D ATOMIC NUCLEUS & FIELD
      // =========================================================================
      if (mode === 'nucleus') {
        const kInit = 2.88 * spec.z;
        const r0InitUnits = (kInit / kAlphaMeV) * FM_SCALE;

        // Concentric XZ reference rings (50, 100, 150 fm)
        for (const rFm of [50, 100, 150]) {
          const rU = rFm * FM_SCALE;
          const ringGeo = new THREE.RingGeometry(rU - 0.025, rU + 0.025, 96);
          ringGeo.rotateX(-Math.PI / 2);
          const ringMat = new THREE.MeshBasicMaterial({
            color: rFm === 100 ? 0x38bdf8 : 0x475569,
            transparent: true,
            opacity: rFm === 100 ? 0.34 : 0.2,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          worldRoot.add(new THREE.Mesh(ringGeo, ringMat));
          const lbl = makeTextSprite(`${rFm} fm`, rFm === 100 ? '#7dd3fc' : '#64748b', 'transparent', 30, 1.8, 0.46);
          lbl.position.set(0, 0.05, rU + 0.65);
          worldRoot.add(lbl);
        }

        // Incoming beam axis line
        const axisGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-13.5, 0, 0),
          new THREE.Vector3(13.5, 0, 0),
        ]);
        const axisLine = new THREE.Line(
          axisGeo,
          new THREE.LineDashedMaterial({ color: 0x475569, dashSize: 0.4, gapSize: 0.3, transparent: true, opacity: 0.5 })
        );
        axisLine.computeLineDistances();
        worldRoot.add(axisLine);

        if (model === 'rutherford') {
          nucleusGroup = createNucleonCluster(spec, 1);
          worldRoot.add(nucleusGroup);

          nucleusLight = new THREE.PointLight(spec.protonColor, 2.2, 16);
          worldRoot.add(nucleusLight);

          // Closest-approach r₀ potential shell (warm amber, rescaled dynamically with K_α)
          const r0Geo = new THREE.SphereGeometry(1, 32, 24);
          const r0Mat = new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            transparent: true,
            opacity: 0.12,
            depthWrite: false,
          });
          r0ShellMesh = new THREE.Mesh(r0Geo, r0Mat);
          r0ShellMesh.scale.setScalar(r0InitUnits);
          worldRoot.add(r0ShellMesh);

          const wGeo = new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 14, 10));
          const wMat = new THREE.LineBasicMaterial({
            color: 0xfbbf24,
            transparent: true,
            opacity: 0.28,
          });
          r0WireMesh = new THREE.LineSegments(wGeo, wMat);
          r0WireMesh.scale.setScalar(r0InitUnits);
          worldRoot.add(r0WireMesh);

          r0Label = makeTextSprite(`r₀ = ${(kInit / kAlphaMeV).toFixed(1)} fm`, '#fcd34d', 'rgba(120,53,15,0.68)', 30, 2.4, 0.58);
          r0Label.position.set(0, r0InitUnits + 0.75, 0);
          worldRoot.add(r0Label);

          // Outer faint atomic empty-space shell + 6 orbiting blue electrons
          const atomR = 10.6;
          const atomShell = new THREE.Mesh(
            new THREE.SphereGeometry(atomR, 32, 24),
            new THREE.MeshBasicMaterial({
              color: 0x38bdf8,
              transparent: true,
              opacity: 0.035,
              side: THREE.DoubleSide,
              depthWrite: false,
            })
          );
          worldRoot.add(atomShell);

          const eGeo = new THREE.SphereGeometry(0.14, 10, 8);
          const eMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
          const orbitTilts = [
            [0.3, 0.1, 0],
            [1.1, 0.6, 0.4],
            [0.7, -0.8, 0.9],
            [-0.6, 1.0, 0.2],
            [1.4, -0.3, 1.1],
            [-1.0, -0.5, 0.6],
          ];
          orbitTilts.forEach((tilt, idx) => {
            const pivot = new THREE.Group();
            pivot.rotation.set(tilt[0], tilt[1], tilt[2]);
            const ringR = 8.4 + (idx % 3) * 0.9;
            const torus = new THREE.Mesh(
              new THREE.TorusGeometry(ringR, 0.018, 6, 72),
              new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.16 })
            );
            torus.rotation.x = Math.PI / 2;
            pivot.add(torus);
            const em = new THREE.Mesh(eGeo, eMat);
            em.position.set(ringR, 0, 0);
            pivot.add(em);
            worldRoot.add(pivot);
            orbitElectrons.push({ mesh: em, pivot, speed: 0.45 + idx * 0.09 });
          });

          const nucLbl = makeTextSprite(`${spec.symbol}: +${spec.z}e`, '#fde68a', 'rgba(6,9,19,0.78)', 32, 2.2, 0.56);
          nucLbl.position.set(0, -1.55, 0);
          worldRoot.add(nucLbl);
        } else {
          // Thomson Plum Pudding Sphere
          nucleusGroup = createThomsonSphere(8.2);
          worldRoot.add(nucleusGroup);
          const tLbl = makeTextSprite('Thomson Diffuse + Sphere', '#fdba74', 'rgba(67,20,7,0.78)', 28, 3.3, 0.62);
          tLbl.position.set(0, 9.0, 0);
          worldRoot.add(tLbl);
        }

        // Precision Aiming Laser group (repositioned when b changes)
        aimLaserGroup = new THREE.Group();
        worldRoot.add(aimLaserGroup);
      }

      // =========================================================================
      // BUILD MODE 2: 3D GOLD FOIL CRYSTAL LATTICE (3×3×2 = 18 atoms)
      // =========================================================================
      if (mode === 'lattice') {
        const xs = [-2.3, 2.3];
        const ys = [-4.0, 0, 4.0];
        const zs = [-4.0, 0, 4.0];
        latticeNucleiPositions = [];

        const atomShellGeo = new THREE.SphereGeometry(1.55, 18, 14);
        const atomShellMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.055,
          depthWrite: false,
        });

        for (const lx of xs) {
          for (const ly of ys) {
            for (const lz of zs) {
              const pos = new THREE.Vector3(lx, ly, lz);
              latticeNucleiPositions.push(pos);
              if (model === 'rutherford') {
                const miniNuc = createNucleonCluster(spec, 0.52);
                miniNuc.position.copy(pos);
                worldRoot.add(miniNuc);
                const sh = new THREE.Mesh(atomShellGeo, atomShellMat);
                sh.position.copy(pos);
                worldRoot.add(sh);
              } else {
                const th = createThomsonSphere(1.65);
                th.position.copy(pos);
                worldRoot.add(th);
              }
            }
          }
        }

        // Faint crystal lattice bond frame
        const linePts: THREE.Vector3[] = [];
        for (let i = 0; i < latticeNucleiPositions.length; i++) {
          for (let j = i + 1; j < latticeNucleiPositions.length; j++) {
            const a = latticeNucleiPositions[i];
            const b = latticeNucleiPositions[j];
            if (a.distanceTo(b) <= 4.7) {
              linePts.push(a, b);
            }
          }
        }
        const latticeLines = new THREE.LineSegments(
          new THREE.BufferGeometry().setFromPoints(linePts),
          new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.14 })
        );
        worldRoot.add(latticeLines);

        const lbl = makeTextSprite(
          model === 'rutherford'
            ? `3×3×2 ${spec.symbol} Lattice — Mostly Empty Space`
            : `3×3×2 ${spec.symbol} Thomson Spheres`,
          model === 'rutherford' ? '#fde68a' : '#fdba74',
          'rgba(6,9,19,0.8)',
          26,
          4.6,
          0.62
        );
        lbl.position.set(0, 6.4, 0);
        worldRoot.add(lbl);
      }

      // =========================================================================
      // BUILD MODE 3: 1911 3D GEIGER–MARSDEN APPARATUS
      // =========================================================================
      const screenRadius = 6.2;
      const beamY = 1.9;
      if (mode === 'apparatus') {
        // Dark slate circular laboratory base plate
        const baseMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(11.4, 11.7, 0.35, 72),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.5 })
        );
        baseMesh.position.y = -0.18;
        worldRoot.add(baseMesh);

        // Glowing angular floor ring & tick marks (0°, 45°, 90°, 135°, 180°)
        const floorRing = new THREE.Mesh(
          new THREE.RingGeometry(screenRadius + 0.72, screenRadius + 0.8, 96).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        floorRing.position.y = 0.02;
        worldRoot.add(floorRing);

        for (let deg = 0; deg <= 180; deg += 45) {
          const rad = (deg * Math.PI) / 180;
          const rLbl = screenRadius + 2.55;
          const sp = makeTextSprite(`${deg}°`, '#94a3b8', 'rgba(6,9,19,0.72)', 34, 1.35, 0.45);
          sp.position.set(Math.cos(rad) * rLbl, 0.35, Math.sin(rad) * rLbl);
          worldRoot.add(sp);

          if (deg > 0 && deg < 180) {
            const sp2 = makeTextSprite(`${deg}°`, '#64748b', 'transparent', 30, 1.25, 0.4);
            sp2.position.set(Math.cos(rad) * rLbl, 0.35, -Math.sin(rad) * rLbl);
            worldRoot.add(sp2);
          }
        }

        // Machined gunmetal Lead Source Box (-X side)
        const leadMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.32 });
        const boxGroup = new THREE.Group();
        const topB = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 2.2), leadMat);
        topB.position.set(-9.1, beamY + 0.85, 0);
        const botB = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 2.2), leadMat);
        botB.position.set(-9.1, beamY - 0.85, 0);
        const backB = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.6, 2.2), leadMat);
        backB.position.set(-10.0, beamY, 0);
        const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.4, 1.6), leadMat);
        pedestal.position.set(-9.1, 0.65, 0);
        const poCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 16, 12),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b })
        );
        poCore.position.set(-9.2, beamY, 0);
        const poGlow = new THREE.PointLight(0xf59e0b, 2.2, 6);
        poGlow.position.set(-9.0, beamY, 0);
        boxGroup.add(topB, botB, backB, pedestal, poCore, poGlow);
        worldRoot.add(boxGroup);
        const srcLbl = makeTextSprite('Pb Cavity · ²¹⁰Po', '#fcd34d', 'rgba(6,9,19,0.82)', 26, 2.8, 0.52);
        srcLbl.position.set(-9.1, beamY + 1.85, 0);
        worldRoot.add(srcLbl);

        // Twin Lead Collimating Slit Plates (strictly outside ZnS screen cylinder)
        const slitTop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.2, 1.15), leadMat);
        slitTop.position.set(-6.9, beamY + 0.82, 0);
        const slitBot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.2, 1.15), leadMat);
        slitBot.position.set(-6.9, beamY - 0.82, 0);
        const slitPed = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.7), leadMat);
        slitPed.position.set(-6.9, 0.32, 0);
        worldRoot.add(slitTop, slitBot, slitPed);

        // Luminous collimated incoming α-beam core
        const beamCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 9.0, 12).rotateZ(Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
        );
        beamCyl.position.set(-4.5, beamY, 0);
        worldRoot.add(beamCyl);

        // Thin 3D Target Foil in circular brass gimbal holder at center
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a349, metalness: 0.88, roughness: 0.24 });
        const holder = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 12, 48).rotateY(Math.PI / 2), brassMat);
        holder.position.set(0, beamY, 0);
        worldRoot.add(holder);
        const foilStem = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.9, 12), brassMat);
        foilStem.position.set(0, 0.45, 0);
        worldRoot.add(foilStem);
        const foilSheet = new THREE.Mesh(
          new THREE.CircleGeometry(1.06, 36).rotateY(Math.PI / 2),
          new THREE.MeshPhysicalMaterial({
            color: spec.foilColor,
            metalness: 0.9,
            roughness: 0.18,
            transparent: true,
            opacity: 0.62,
            side: THREE.DoubleSide,
          })
        );
        foilSheet.position.set(0, beamY, 0);
        worldRoot.add(foilSheet);

        const foilLbl = makeTextSprite(`${spec.name} Foil`, '#fde68a', 'rgba(6,9,19,0.78)', 28, 2.1, 0.48);
        foilLbl.position.set(0, beamY + 1.55, 0);
        worldRoot.add(foilLbl);

        // 360° Curved Cylindrical ZnS Phosphor Screen with entrance cutout facing -X
        const gapAngle = 0.28; // ~16° half-gap around -X collimator
        const screenGeo = new THREE.CylinderGeometry(
          screenRadius,
          screenRadius,
          3.2,
          84,
          1,
          true,
          -Math.PI / 2 + gapAngle,
          Math.PI * 2 - gapAngle * 2
        );
        const screenMat = new THREE.MeshPhysicalMaterial({
          color: 0x064e3b,
          emissive: 0x047857,
          emissiveIntensity: 0.28,
          transparent: true,
          opacity: 0.34,
          roughness: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const screenMesh = new THREE.Mesh(screenGeo, screenMat);
        screenMesh.position.y = beamY;
        worldRoot.add(screenMesh);

        // Top & bottom emerald rim rings on ZnS cylinder
        for (const ry of [beamY - 1.6, beamY + 1.6]) {
          const rim = new THREE.Mesh(
            new THREE.TorusGeometry(screenRadius, 0.045, 8, 96).rotateX(Math.PI / 2),
            new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.5 })
          );
          rim.position.y = ry;
          worldRoot.add(rim);
        }

        // Circular outer brass detector rail
        const rail = new THREE.Mesh(
          new THREE.TorusGeometry(screenRadius + 1.25, 0.075, 10, 96).rotateX(Math.PI / 2),
          brassMat
        );
        rail.position.y = 0.2;
        worldRoot.add(rail);

        // Rotatable 3D Brass Microscope Detector mounted on outer rail
        detectorPivot = new THREE.Group();
        const detR = screenRadius + 1.25;
        const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 1.1), brassMat);
        carriage.position.set(detR, 0.45, 0);
        const detPost = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.25, 14), brassMat);
        detPost.position.set(detR, 1.25, 0);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 1.8, 18).rotateZ(Math.PI / 2), brassMat);
        barrel.position.set(detR + 0.35, beamY, 0);
        const eyepiece = new THREE.Mesh(
          new THREE.CylinderGeometry(0.36, 0.28, 0.4, 18).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
        );
        eyepiece.position.set(detR + 1.35, beamY, 0);
        const lensGlow = new THREE.Mesh(
          new THREE.CircleGeometry(0.18, 16).rotateY(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: 0x34d399 })
        );
        lensGlow.position.set(detR - 0.56, beamY, 0);
        detectorPivot.add(carriage, detPost, barrel, eyepiece, lensGlow);
        // Set initial angle (0° is +X)
        detectorPivot.rotation.y = (detectorAngleDeg * Math.PI) / 180;
        worldRoot.add(detectorPivot);

        const znsLbl = makeTextSprite('ZnS Phosphor Screen', '#6ee7b7', 'rgba(6,78,59,0.72)', 26, 3.0, 0.5);
        znsLbl.position.set(0, beamY + 2.25, -screenRadius);
        worldRoot.add(znsLbl);
      }

      // Helper to update 3D precision laser aim caliper (Mode 1)
      const updateAimLaser = (bFm: number) => {
        if (!aimLaserGroup) return;
        disposeObjectTree(aimLaserGroup);
        aimLaserGroup.clear();
        const bU = bFm * FM_SCALE;
        const laserMat = new THREE.LineDashedMaterial({
          color: 0xf43f5e,
          dashSize: 0.35,
          gapSize: 0.22,
          transparent: true,
          opacity: 0.85,
        });
        const lGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-13.2, bU, 0),
          new THREE.Vector3(0, bU, 0),
        ]);
        const lLine = new THREE.Line(lGeo, laserMat);
        lLine.computeLineDistances();
        aimLaserGroup.add(lLine);

        // Aim marker sphere on left
        const mark = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 12, 10),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e })
        );
        mark.position.set(-13.2, bU, 0);
        aimLaserGroup.add(mark);

        // Vertical b offset caliper
        if (bFm > 2) {
          const cGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-11.8, 0, 0),
            new THREE.Vector3(-11.8, bU, 0),
          ]);
          aimLaserGroup.add(new THREE.Line(cGeo, new THREE.LineBasicMaterial({ color: 0xfb7185 })));
          const bLbl = makeTextSprite(`b = ${bFm} fm`, '#fda4af', 'rgba(136,19,55,0.78)', 28, 2.0, 0.5);
          bLbl.position.set(-11.8, bU / 2, 0.4);
          aimLaserGroup.add(bLbl);
        } else {
          const bLbl = makeTextSprite('b = 0 (Head-On)', '#fda4af', 'rgba(136,19,55,0.78)', 26, 2.5, 0.5);
          bLbl.position.set(-11.2, 0.9, 0);
          aimLaserGroup.add(bLbl);
        }
        lastAimB = bFm;
      };

      // Spawn helper for all 3 modes
      const spawnParticle = (opts?: { isProbe?: boolean; forcedBFm?: number; isBurst?: boolean }) => {
        const st = stateRef.current;
        const currSpec = TARGET_SPECS[st.targetId];
        const isProbe = Boolean(opts?.isProbe);
        const colCyan = new THREE.Color(0x38bdf8);
        const colProbe = new THREE.Color(0xf43f5e);
        const mat = new THREE.MeshBasicMaterial({ color: isProbe ? colProbe : colCyan });
        const mesh = new THREE.Mesh(isProbe ? probeGeo : alphaGeo, mat);
        const trail = createTrailLine(TRAIL_LEN, isProbe ? colProbe : colCyan);
        worldRoot.add(mesh);
        worldRoot.add(trail.line);

        if (mode === 'nucleus') {
          const k = 2.88 * currSpec.z;
          const x0 = -195; // fm
          let bFm = opts?.forcedBFm ?? 0;
          let phi = 0;
          if (!isProbe) {
            const roll = Math.random();
            if (roll < 0.25) bFm = Math.random() * 20;
            else if (roll < 0.6) bFm = 20 + Math.random() * 50;
            else bFm = 70 + Math.random() * 75;
            phi = Math.random() * Math.PI * 2;
          }
          const y0 = bFm * Math.sin(phi === 0 && isProbe ? Math.PI / 2 : phi);
          const z0 = bFm * Math.cos(phi === 0 && isProbe ? Math.PI / 2 : phi);
          const rStart = Math.hypot(x0, y0, z0);
          const pe0 = st.model === 'rutherford' ? k / rStart : 0;
          const v0 = Math.sqrt(2 * Math.max(0.1, st.kAlphaMeV - pe0));
          const p: SimParticle = {
            x: x0,
            y: isProbe ? bFm : y0,
            z: isProbe ? 0 : z0,
            vx: v0,
            vy: 0,
            vz: 0,
            mesh,
            trail,
            hist: [],
            age: 0,
            maxAge: isProbe ? 18 : 11,
            active: true,
            isProbe,
            minR: rStart,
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
          const y0 = (Math.random() * 2 - 1) * 5.2;
          const z0 = (Math.random() * 2 - 1) * 5.2;
          const v0 = 8.5 + (st.kAlphaMeV - 4) * 0.65;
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
            minR: 99,
            color: colCyan,
          };
          mesh.position.set(p.x, p.y, p.z);
          particles.push(p);
          return;
        }

        // Mode 3: apparatus — launch from foil outward toward cylindrical ZnS screen
        const strength = Math.pow((currSpec.z / st.kAlphaMeV) / (79 / 5.5), 2);
        let thetaDeg = 0;
        if (st.model === 'thomson') {
          thetaDeg = Math.random() * 0.48;
        } else {
          const u = Math.random();
          const pBack = Math.min(0.14, (opts?.isBurst ? 0.08 : 0.03) * strength);
          const pMod = Math.min(0.22, 0.07 * strength);
          const pSmall = Math.min(0.28, 0.14 * strength);
          if (u < pBack) thetaDeg = 90 + Math.random() * 82;
          else if (u < pBack + pMod) thetaDeg = 30 + Math.random() * 60;
          else if (u < pBack + pMod + pSmall) thetaDeg = 5 + Math.random() * 25;
          else thetaDeg = Math.random() * 5;
        }
        const thetaRad = (thetaDeg * Math.PI) / 180;
        const phiAz = (Math.random() * 2 - 1) * 0.45; // cone around horizontal beam plane
        const dirX = Math.cos(thetaRad);
        const dirZ = Math.sin(thetaRad) * Math.cos(phiAz) * (Math.random() < 0.5 ? 1 : -1);
        const dirY = Math.sin(thetaRad) * Math.sin(phiAz) * 0.45;
        const len = Math.hypot(dirX, dirY, dirZ) || 1;
        const speed = 11.5;
        const hitCol =
          thetaDeg > 90
            ? new THREE.Color(0xf43f5e)
            : thetaDeg > 15
              ? new THREE.Color(0xfbbf24)
              : new THREE.Color(0x38bdf8);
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
          minR: 0,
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
        scintFlashes.push({ mesh: fm, age: 0, maxAge: 0.75 });
      };

      // Expose imperative actions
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

      // ResizeObserver for crisp DPR viewport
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

      // Animation loop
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

        // Smooth camera preset transition
        if (camLerp) {
          camera.position.lerp(camLerp.pos, 0.1);
          controls.target.lerp(camLerp.look, 0.1);
          if (camera.position.distanceTo(camLerp.pos) < 0.08) {
            camLerp = null;
          }
        }
        controls.update();

        // Sync nucleus rotation & orbiting electrons
        if (nucleusGroup && st.isPlaying) {
          nucleusGroup.rotation.y += realDt * 0.4;
          nucleusGroup.rotation.x += realDt * 0.18;
        }
        if (orbitElectrons.length && st.isPlaying) {
          for (const oe of orbitElectrons) {
            oe.pivot.rotation.y += realDt * oe.speed;
          }
        }

        // Mode 1: keep r₀ shell & aim laser synced live
        if (mode === 'nucleus') {
          const currSpec = TARGET_SPECS[st.targetId];
          const kCurr = 2.88 * currSpec.z;
          const r0Fm = kCurr / st.kAlphaMeV;
          const r0U = r0Fm * FM_SCALE;
          if (r0ShellMesh) r0ShellMesh.scale.setScalar(r0U);
          if (r0WireMesh) r0WireMesh.scale.setScalar(r0U);
          if (r0Label) r0Label.position.set(0, r0U + 0.75, 0);
          if (st.probeBFm !== lastAimB) updateAimLaser(st.probeBFm);
        }

        // Mode 3: smoothly track Brass Microscope Detector angle (0°..170°)
        if (mode === 'apparatus' && detectorPivot) {
          const targetRot = (Math.max(0, Math.min(170, st.detectorAngleDeg)) * Math.PI) / 180;
          detectorPivot.rotation.y += (targetRot - detectorPivot.rotation.y) * 0.16;

          // True Rutherford eyepiece scintillation rate ∝ 1 / sin⁴(θ/2)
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

        // Continuous particle spawning
        if (st.isPlaying) {
          const maxCount = mode === 'lattice' ? 46 : mode === 'apparatus' ? 28 : 26;
          const interval = mode === 'lattice' ? 0.1 : mode === 'apparatus' ? 0.12 : 0.22;
          spawnAccum += dt;
          while (spawnAccum >= interval && particles.length < maxCount) {
            spawnAccum -= interval;
            spawnParticle();
          }
        }

        // Integrate particles (Velocity-Verlet 3D Coulomb physics!)
        const currSpec = TARGET_SPECS[st.targetId];
        const kCoulomb = 2.88 * currSpec.z; // MeV·fm
        let closestDistRatio = 10;

        for (const p of particles) {
          if (!p.active) continue;
          if (dt > 0) {
            p.age += dt;
            if (mode === 'nucleus') {
              // 4 substeps per frame for symplectic energy conservation
              const simTimeScale = p.isProbe ? 18 : 28;
              const subDt = (dt * simTimeScale) / 4;
              for (let s = 0; s < 4; s++) {
                const rRaw = Math.hypot(p.x, p.y, p.z);
                if (rRaw < p.minR) p.minR = rRaw;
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
              closestDistRatio = Math.min(closestDistRatio, rNow / r0Fm);

              // Color dynamically by deflection angle
              if (!p.isProbe) {
                const spd = Math.hypot(p.vx, p.vy, p.vz) || 1;
                const cosTheta = Math.max(-1, Math.min(1, p.vx / spd));
                const deg = (Math.acos(cosTheta) * 180) / Math.PI;
                if (deg > 90) p.color.setHex(0xf43f5e);
                else if (deg > 18) p.color.setHex(0xfbbf24);
                else p.color.setHex(0x38bdf8);
                (p.mesh.material as THREE.MeshBasicMaterial).color.copy(p.color);
              }

              p.mesh.position.set(p.x * FM_SCALE, p.y * FM_SCALE, p.z * FM_SCALE);
              p.hist.push({ x: p.mesh.position.x, y: p.mesh.position.y, z: p.mesh.position.z });

              // Live KE ↔ PE readout for hero probe particle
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
              const kEff = (st.model === 'rutherford' ? 4.8 : 0) * (currSpec.z / 79) * (5.5 / st.kAlphaMeV);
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
              if (deg > 90) p.color.setHex(0xf43f5e);
              else if (deg > 18) p.color.setHex(0xfbbf24);
              else p.color.setHex(0x38bdf8);
              (p.mesh.material as THREE.MeshBasicMaterial).color.copy(p.color);
              p.mesh.position.set(p.x, p.y, p.z);
              p.hist.push({ x: p.x, y: p.y, z: p.z });
              if (Math.abs(p.x) > 13.5 || Math.abs(p.y) > 9 || Math.abs(p.z) > 9 || p.age > p.maxAge) {
                p.active = false;
              }
            } else {
              // Mode 3: straight ballistic flight from foil to inner ZnS wall
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.z += p.vz * dt;
              p.mesh.position.set(p.x, p.y, p.z);
              p.hist.push({ x: p.x, y: p.y, z: p.z });
              const rCyl = Math.hypot(p.x, p.z);
              if (rCyl >= screenRadius - 0.08 && !p.hitScint) {
                p.hitScint = true;
                p.active = false;
                spawnFlashAt(p.x, p.y, p.z, (p.scatThetaDeg ?? 0) >= 90);
              } else if (p.age > p.maxAge) {
                p.active = false;
              }
            }

            if (p.hist.length > TRAIL_LEN) p.hist.shift();
          }

          // Update trail BufferGeometry with smooth fade
          p.trail.line.visible = st.showTrails;
          if (st.showTrails && p.hist.length >= 2) {
            const posAttr = p.trail.geom.getAttribute('position') as THREE.BufferAttribute;
            const colAttr = p.trail.geom.getAttribute('color') as THREE.BufferAttribute;
            const len = p.hist.length;
            for (let i = 0; i < len; i++) {
              posAttr.setXYZ(i, p.hist[i].x, p.hist[i].y, p.hist[i].z);
              const fade = Math.pow(i / Math.max(1, len - 1), 1.6);
              colAttr.setXYZ(i, p.color.r * fade, p.color.g * fade, p.color.b * fade);
            }
            posAttr.needsUpdate = true;
            colAttr.needsUpdate = true;
            p.trail.geom.setDrawRange(0, len);
          } else {
            p.trail.geom.setDrawRange(0, 0);
          }
        }

        // Subtle pulse of r₀ shell when α penetrates close
        if (r0ShellMesh && r0WireMesh && nucleusLight) {
          const proximity = Math.max(0, Math.min(1, 2.2 - closestDistRatio));
          (r0ShellMesh.material as THREE.MeshBasicMaterial).opacity = 0.09 + proximity * 0.18;
          (r0WireMesh.material as THREE.LineBasicMaterial).opacity = 0.24 + proximity * 0.35;
          nucleusLight.intensity = 2.0 + proximity * 2.8;
        }

        // Cleanup finished particles
        const nextParticles: SimParticle[] = [];
        for (const p of particles) {
          if (p.active) {
            nextParticles.push(p);
          } else {
            worldRoot.remove(p.mesh, p.trail.line);
            disposeParticleResources(p);
            if (p === probeParticle) probeParticle = null;
          }
        }
        particles = nextParticles;

        // Animate emerald/pink ZnS phosphor flashes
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
      };

      rafId = requestAnimationFrame(animate);

      // Strict cleanup on unmount / mode change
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
            'radial-gradient(circle at 50% 42%, #0f1b33 0%, #060913 72%, #02040a 100%)',
        }}
      >
        <div ref={containerRef} className="w-full h-full" />

        {/* 1-Click Camera Presets (top-left inside 3D viewport) */}
        <div className="pointer-events-auto absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-10">
          {(
            [
              { id: 'isometric', label: 'Isometric 3D' },
              { id: 'top', label: 'Top-Down' },
              { id: 'beam', label: 'Beam Axis' },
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
                  : 'bg-[#060913]/70 border-slate-600/60 text-slate-300 hover:border-sky-400/60 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Subtle Orbit hint (top-right) */}
        <div className="pointer-events-none hidden sm:block absolute top-4 right-4 text-[10px] font-mono text-slate-400 bg-[#060913]/65 px-2.5 py-1 rounded-full border border-slate-700/60">
          Drag to orbit 360° · Scroll to zoom
        </div>
      </div>
    );
  }
);
Rutherford3DScene.displayName = 'Rutherford3DScene';
