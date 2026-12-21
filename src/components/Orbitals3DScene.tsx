import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  ORBITALS_BY_ID,
  OrbitalDef,
  OrbitalId,
  evalAngularShape,
  sampleProbabilityCloud,
} from '../data/orbitalsData';

export type RepresentationMode = 'surface' | 'cloud' | 'cutaway';
export type SubshellViewMode = 'single' | 'all-p' | 'eg' | 't2g';
export type OrbitalCameraPreset = 'iso' | 'z' | 'y' | 'x' | 'reset';

export interface Orbitals3DHandle {
  setCameraPreset: (preset: OrbitalCameraPreset) => void;
}

interface Props {
  orbitalId: OrbitalId;
  representation: RepresentationMode;
  subshellView: SubshellViewMode;
  showNodes: boolean;
  lobeOpacity: number;
  autoRotate: boolean;
}

const PHASE_POS_COLOR = 0xf59e0b; // warm amber-coral (+ψ)
const PHASE_NEG_COLOR = 0x0ea5e9; // crisp ocean-cyan (−ψ)

// Physics Z-up (x, y, z) → Three.js Y-up (x, z, −y)
function toThree(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(x, z, -y);
}

function getCameraPos(preset: OrbitalCameraPreset): THREE.Vector3 {
  switch (preset) {
    case 'z':
      return new THREE.Vector3(0, 11.8, -0.05); // Look down +Z onto XY plane
    case 'y':
      return new THREE.Vector3(0, 0.15, -11.8); // Look down +Y onto XZ plane
    case 'x':
      return new THREE.Vector3(11.8, 0.15, 0); // Look down +X onto YZ plane
    default:
      // Textbook Chemistry Z-up framing: +Z vertical, +X front-left, +Y front-right
      return new THREE.Vector3(7.2, 5.1, -7.8);
  }
}

function disposeSceneTree(obj: THREE.Object3D) {
  const geoms = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh | THREE.Line | THREE.Points;
    if ((mesh as THREE.Mesh).geometry) geoms.add((mesh as THREE.Mesh).geometry);
    const mat = (mesh as THREE.Mesh).material;
    if (mat) {
      const arr = Array.isArray(mat) ? mat : [mat];
      for (const m of arr) mats.add(m);
    }
  });
  mats.forEach((m) => m.dispose());
  geoms.forEach((g) => g.dispose());
}

/**
 * Generates exact parametric BufferGeometry (72 × 144 grid) from real spherical harmonics
 * for either the positive (sign = +1) or negative (sign = −1) wavefunction phase region.
 */
function buildPhaseGeometry(
  orbitalId: OrbitalId,
  sign: 1 | -1,
  scale: number,
  cutFrontOctant = false
): THREE.BufferGeometry {
  const nTheta = 72;
  const nPhi = 144;
  const positions: number[] = [];
  const indices: number[] = [];
  const radii: number[] = [];

  for (let i = 0; i <= nTheta; i++) {
    const theta = (i / nTheta) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    for (let j = 0; j <= nPhi; j++) {
      const phi = (j / nPhi) * Math.PI * 2;
      const val = sign * evalAngularShape(orbitalId, theta, phi);
      const r = val > 0 ? val * scale : 0;
      const px = r * sinT * Math.cos(phi);
      const py = r * sinT * Math.sin(phi);
      const pz = r * cosT;
      const tv = toThree(px, py, pz);
      positions.push(tv.x, tv.y, tv.z);
      radii.push(r);
    }
  }

  const stride = nPhi + 1;
  for (let i = 0; i < nTheta; i++) {
    const thetaMid = ((i + 0.5) / nTheta) * Math.PI;
    for (let j = 0; j < nPhi; j++) {
      const phiMid = ((j + 0.5) / nPhi) * Math.PI * 2;
      // Slice front octant (+x, +y, +z) in Octant Cutaway mode
      if (cutFrontOctant && thetaMid < Math.PI / 2 && phiMid < Math.PI / 2) {
        continue;
      }
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
      const d = c + 1;

      if (radii[a] > 1e-4 || radii[b] > 1e-4 || radii[c] > 1e-4) {
        indices.push(a, c, b);
      }
      if (radii[b] > 1e-4 || radii[c] > 1e-4 || radii[d] > 1e-4) {
        indices.push(b, c, d);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function makeLobeMaterial(color: number, opacity: number, doubleSide = false): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.18,
    clearcoatRoughness: 0.35,
    transparent: opacity < 0.99 || doubleSide,
    opacity,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    depthWrite: opacity >= 0.85 && !doubleSide,
  });
}

function buildNodalPlane(size: number, rotX: number, rotY: number): THREE.Group {
  const g = new THREE.Group();
  const planeGeo = new THREE.PlaneGeometry(size, size);
  const planeMat = new THREE.MeshBasicMaterial({
    color: 0x99f6e4,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(planeGeo, planeMat);
  mesh.rotation.set(rotX, rotY, 0);
  g.add(mesh);

  const edges = new THREE.EdgesGeometry(planeGeo);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.48 })
  );
  line.rotation.set(rotX, rotY, 0);
  g.add(line);
  return g;
}

function buildDz2NodalCones(): THREE.Group {
  const g = new THREE.Group();
  const halfAngle = Math.acos(1 / Math.sqrt(3)); // 54.7356°
  const height = 2.85;
  const radius = height * Math.tan(halfAngle);
  const coneGeo = new THREE.ConeGeometry(radius, height, 64, 1, true);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0x99f6e4,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Upper cone (apex at origin, opening +Z / Three +Y)
  const up = new THREE.Mesh(coneGeo, coneMat);
  up.position.y = height / 2;
  g.add(up);

  // Lower cone (apex at origin, opening −Z / Three −Y)
  const dn = new THREE.Mesh(coneGeo, coneMat);
  dn.rotation.x = Math.PI;
  dn.position.y = -height / 2;
  g.add(dn);

  // Crisp perimeter rims
  const rimGeo = new THREE.TorusGeometry(radius, 0.02, 8, 72).rotateX(Math.PI / 2);
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 });
  const rimUp = new THREE.Mesh(rimGeo, rimMat);
  rimUp.position.y = height;
  const rimDn = new THREE.Mesh(rimGeo, rimMat);
  rimDn.position.y = -height;
  g.add(rimUp, rimDn);
  return g;
}

function buildNodalSurfaces(orbId: OrbitalId): THREE.Group {
  const g = new THREE.Group();
  const S = 7.4;
  switch (orbId) {
    case '2px':
      g.add(buildNodalPlane(S, 0, Math.PI / 2)); // yz plane (x = 0)
      break;
    case '2py':
      g.add(buildNodalPlane(S, 0, 0)); // xz plane (y = 0)
      break;
    case '2pz':
    case '3pz':
      g.add(buildNodalPlane(S, Math.PI / 2, 0)); // xy plane (z = 0)
      break;
    case '3dxy':
      g.add(buildNodalPlane(S, 0, Math.PI / 2)); // x = 0
      g.add(buildNodalPlane(S, 0, 0)); // y = 0
      break;
    case '3dyz':
      g.add(buildNodalPlane(S, 0, 0)); // y = 0
      g.add(buildNodalPlane(S, Math.PI / 2, 0)); // z = 0
      break;
    case '3dxz':
      g.add(buildNodalPlane(S, 0, Math.PI / 2)); // x = 0
      g.add(buildNodalPlane(S, Math.PI / 2, 0)); // z = 0
      break;
    case '3dx2y2':
      g.add(buildNodalPlane(S, 0, Math.PI / 4)); // y = x
      g.add(buildNodalPlane(S, 0, -Math.PI / 4)); // y = −x
      break;
    case '3dz2':
      g.add(buildDz2NodalCones());
      break;
    default:
      break;
  }
  return g;
}

function buildOctantCutawayCaps(orb: OrbitalDef, opacity: number): THREE.Group {
  const g = new THREE.Group();
  const shells = orb.cutawayRadii ?? [{ r: orb.lobeScale, sign: 1 as const }];
  if (orb.subshell === 's') {
    for (const sh of shells) {
      const col = sh.sign > 0 ? PHASE_POS_COLOR : PHASE_NEG_COLOR;
      const geom = buildPhaseGeometry(orb.id, 1, sh.r, true);
      g.add(new THREE.Mesh(geom, makeLobeMaterial(col, sh === shells[shells.length - 1] ? opacity : Math.min(0.95, opacity + 0.12), true)));
    }
    return g;
  }

  // 3p_z nested opposite-phase cutaway lobes
  for (const sh of shells) {
    const outerIsPos = sh.sign > 0;
    const gPos = buildPhaseGeometry(orb.id, 1, sh.r, true);
    const gNeg = buildPhaseGeometry(orb.id, -1, sh.r, true);
    const isOuter = sh === shells[shells.length - 1];
    const op = isOuter ? Math.min(0.68, opacity) : 0.96;
    g.add(new THREE.Mesh(gPos, makeLobeMaterial(outerIsPos ? PHASE_POS_COLOR : PHASE_NEG_COLOR, op, true)));
    g.add(new THREE.Mesh(gNeg, makeLobeMaterial(outerIsPos ? PHASE_NEG_COLOR : PHASE_POS_COLOR, op, true)));
  }
  return g;
}

function buildCartesianAxes(len = 4.65): THREE.Group {
  const g = new THREE.Group();
  const axisMat = (col: number) => new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.78 });
  // Negative→positive thin axes
  const addAxis = (dir: THREE.Vector3, col: number) => {
    const pts = [dir.clone().multiplyScalar(-len), dir.clone().multiplyScalar(len)];
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), axisMat(col)));
    const tip = new THREE.ArrowHelper(dir, dir.clone().multiplyScalar(len - 0.35), 0.45, col, 0.32, 0.18);
    g.add(tip);
  };
  addAxis(toThree(1, 0, 0), 0xf87171); // +x (soft red)
  addAxis(toThree(0, 1, 0), 0x34d399); // +y (emerald)
  addAxis(toThree(0, 0, 1), 0x60a5fa); // +z (blue, UP!)

  // Tiny white nucleus dot at origin
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    )
  );
  return g;
}

function buildOctahedralLigandDots(dist = 4.05): THREE.Group {
  const g = new THREE.Group();
  const lGeo = new THREE.SphereGeometry(0.22, 16, 12);
  const lMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.4,
  });
  const dirs: Array<[number, number, number]> = [
    [1, 0, 0], [-1, 0, 0],
    [0, 1, 0], [0, -1, 0],
    [0, 0, 1], [0, 0, -1],
  ];
  for (const [x, y, z] of dirs) {
    const m = new THREE.Mesh(lGeo, lMat);
    m.position.copy(toThree(x * dist, y * dist, z * dist));
    g.add(m);
  }
  return g;
}

export const Orbitals3DScene = React.forwardRef<Orbitals3DHandle, Props>(
  ({ orbitalId, representation, subshellView, showNodes, lobeOpacity, autoRotate }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [activePreset, setActivePreset] = useState<OrbitalCameraPreset>('iso');

    // Crisp HTML projected axis labels
    const xLabelRef = useRef<HTMLDivElement | null>(null);
    const yLabelRef = useRef<HTMLDivElement | null>(null);
    const zLabelRef = useRef<HTMLDivElement | null>(null);

    const autoRotateRef = useRef(autoRotate);
    autoRotateRef.current = autoRotate;

    const camPresetHandlerRef = useRef<(p: OrbitalCameraPreset) => void>(() => {});
    const materialsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

    useImperativeHandle(ref, () => ({
      setCameraPreset: (p) => {
        setActivePreset(p);
        camPresetHandlerRef.current(p);
      },
    }));

    // Live opacity updates without rebuilding the WebGL scene
    useEffect(() => {
      for (const mat of materialsRef.current) {
        if (mat.userData.fixedOpacity) continue;
        mat.opacity = lobeOpacity;
        mat.transparent = lobeOpacity < 0.99 || mat.side === THREE.DoubleSide;
        mat.depthWrite = lobeOpacity >= 0.86 && mat.side !== THREE.DoubleSide;
        mat.needsUpdate = true;
      }
    }, [lobeOpacity]);

    // Build WebGL scene cleanly per orbital/view/representation/nodes change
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
      renderer.toneMappingExposure = 1.08;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);
      camera.position.copy(getCameraPos(activePreset));

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.minDistance = 4.5;
      controls.maxDistance = 24;
      controls.autoRotateSpeed = 1.2;
      controls.target.set(0, 0, 0);
      controls.update();

      let camLerp: THREE.Vector3 | null = null;
      const cancelLerp = () => {
        camLerp = null;
      };
      controls.addEventListener('start', cancelLerp);

      camPresetHandlerRef.current = (preset: OrbitalCameraPreset) => {
        camLerp = getCameraPos(preset);
      };

      // Clean 3-point Studio Lighting
      scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 0.85));
      const key = new THREE.DirectionalLight(0xffffff, 1.45);
      key.position.set(10, 14, -8);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0x93c5fd, 0.72);
      fill.position.set(-10, -4, 10);
      scene.add(fill);
      const rim = new THREE.DirectionalLight(0xfde68a, 0.65);
      rim.position.set(-6, 10, 12);
      scene.add(rim);

      scene.add(buildCartesianAxes(4.55));
      const contentGroup = new THREE.Group();
      scene.add(contentGroup);
      const collectedMats: THREE.MeshPhysicalMaterial[] = [];

      const addOrbitalMesh = (id: OrbitalId, posCol: number, negCol: number, op: number, isDouble = false) => {
        const def = ORBITALS_BY_ID[id];
        const posGeo = buildPhaseGeometry(id, 1, def.lobeScale, false);
        const posMat = makeLobeMaterial(posCol, op, isDouble);
        collectedMats.push(posMat);
        contentGroup.add(new THREE.Mesh(posGeo, posMat));

        if (def.subshell !== 's') {
          const negGeo = buildPhaseGeometry(id, -1, def.lobeScale, false);
          const negMat = makeLobeMaterial(negCol, op, isDouble);
          collectedMats.push(negMat);
          contentGroup.add(new THREE.Mesh(negGeo, negMat));
        }
      };

      if (subshellView === 'all-p') {
        addOrbitalMesh('2px', 0xf59e0b, 0xf59e0b, lobeOpacity);
        addOrbitalMesh('2py', 0x10b981, 0x10b981, lobeOpacity);
        addOrbitalMesh('2pz', 0x0ea5e9, 0x0ea5e9, lobeOpacity);
      } else if (subshellView === 'eg') {
        addOrbitalMesh('3dx2y2', 0xf59e0b, 0xf59e0b, lobeOpacity);
        addOrbitalMesh('3dz2', 0xf43f5e, 0xfb7185, lobeOpacity);
        contentGroup.add(buildOctahedralLigandDots(4.0));
      } else if (subshellView === 't2g') {
        addOrbitalMesh('3dxy', 0x0ea5e9, 0x0ea5e9, lobeOpacity);
        addOrbitalMesh('3dyz', 0x14b8a6, 0x14b8a6, lobeOpacity);
        addOrbitalMesh('3dxz', 0x6366f1, 0x6366f1, lobeOpacity);
        contentGroup.add(buildOctahedralLigandDots(4.0));
      } else {
        const orb = ORBITALS_BY_ID[orbitalId];
        if (representation === 'surface') {
          addOrbitalMesh(orbitalId, PHASE_POS_COLOR, PHASE_NEG_COLOR, lobeOpacity, false);
        } else if (representation === 'cutaway') {
          const cutGroup = buildOctantCutawayCaps(orb, lobeOpacity);
          cutGroup.traverse((c) => {
            const m = (c as THREE.Mesh).material;
            if (m instanceof THREE.MeshPhysicalMaterial) {
              m.userData.fixedOpacity = true;
              collectedMats.push(m);
            }
          });
          contentGroup.add(cutGroup);
        } else {
          // Exact Monte-Carlo rejection-sampled 3D probability cloud |ψ|²
          const { positions, signs } = sampleProbabilityCloud(orb, 4200);
          const count = signs.length;
          const threePos = new Float32Array(count * 3);
          const cols = new Float32Array(count * 3);
          const cPos = new THREE.Color(PHASE_POS_COLOR);
          const cNeg = new THREE.Color(PHASE_NEG_COLOR);
          for (let i = 0; i < count; i++) {
            const tv = toThree(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
            threePos[i * 3] = tv.x;
            threePos[i * 3 + 1] = tv.y;
            threePos[i * 3 + 2] = tv.z;
            const c = signs[i] > 0 ? cPos : cNeg;
            cols[i * 3] = c.r;
            cols[i * 3 + 1] = c.g;
            cols[i * 3 + 2] = c.b;
          }
          const ptGeo = new THREE.BufferGeometry();
          ptGeo.setAttribute('position', new THREE.BufferAttribute(threePos, 3));
          ptGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
          const ptMat = new THREE.PointsMaterial({
            size: 0.085,
            vertexColors: true,
            transparent: true,
            opacity: 0.88,
            depthWrite: false,
          });
          contentGroup.add(new THREE.Points(ptGeo, ptMat));
        }

        if (showNodes && orb.l > 0) {
          contentGroup.add(buildNodalSurfaces(orbitalId));
        }
      }

      materialsRef.current = collectedMats;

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

      const xPos3D = toThree(5.05, 0, 0);
      const yPos3D = toThree(0, 5.05, 0);
      const zPos3D = toThree(0, 0, 5.05);

      const placeLabel = (el: HTMLDivElement | null, world: THREE.Vector3, w: number, h: number) => {
        if (!el) return;
        const v = world.clone().project(camera);
        if (v.z < -1 || v.z > 1) {
          el.style.opacity = '0';
          return;
        }
        el.style.opacity = '1';
        el.style.transform = `translate(${((v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%, -50%)`;
      };

      let rafId = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (camLerp) {
          camera.position.lerp(camLerp, 0.12);
          controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.12);
          if (camera.position.distanceTo(camLerp) < 0.06) camLerp = null;
        }
        controls.autoRotate = autoRotateRef.current;
        controls.update();
        renderer.render(scene, camera);

        const cw = container.clientWidth;
        const ch = container.clientHeight;
        placeLabel(xLabelRef.current, xPos3D, cw, ch);
        placeLabel(yLabelRef.current, yPos3D, cw, ch);
        placeLabel(zLabelRef.current, zPos3D, cw, ch);
      };
      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        controls.removeEventListener('start', cancelLerp);
        controls.dispose();
        disposeSceneTree(scene);
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }, [orbitalId, representation, subshellView, showNodes]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
      <div
        className="relative w-full h-[460px] sm:h-[540px] rounded-[24px] overflow-hidden border border-slate-700/60"
        style={{ background: 'radial-gradient(circle at 50% 48%, #0f172a 0%, #080d1a 78%, #050810 100%)' }}
      >
        <div ref={containerRef} className="w-full h-full" />

        {/* Crisp HTML Projected Axis Tip Labels */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10 font-mono text-[11px] font-bold">
          <div ref={xLabelRef} className="absolute top-0 left-0 px-1.5 py-0.5 rounded bg-[#080d1a]/80 text-rose-300">
            +x
          </div>
          <div ref={yLabelRef} className="absolute top-0 left-0 px-1.5 py-0.5 rounded bg-[#080d1a]/80 text-emerald-300">
            +y
          </div>
          <div ref={zLabelRef} className="absolute top-0 left-0 px-1.5 py-0.5 rounded bg-[#080d1a]/80 text-sky-300">
            +z
          </div>
        </div>

        {/* Camera Presets (Top-Left) */}
        <div className="pointer-events-auto absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-20">
          {(
            [
              { id: 'iso', label: 'Isometric 3D' },
              { id: 'z', label: 'Down Z (XY)' },
              { id: 'y', label: 'Down Y (XZ)' },
              { id: 'x', label: 'Down X (YZ)' },
              { id: 'reset', label: 'Reset View' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePreset(p.id);
                camPresetHandlerRef.current(p.id);
              }}
              className={`px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold border backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap ${
                activePreset === p.id && p.id !== 'reset'
                  ? 'bg-sky-500/25 border-sky-400/70 text-sky-200'
                  : 'bg-[#080d1a]/75 border-slate-600/60 text-slate-300 hover:border-sky-400/60 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Prominent 1-Line Phase Sign / Subshell Legend Pill (Bottom) */}
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex justify-center z-20">
          <div className="px-3.5 py-1.5 rounded-full bg-[#080d1a]/85 backdrop-blur-md border border-slate-600/60 text-[10.5px] sm:text-xs font-mono text-slate-200 text-center">
            {subshellView === 'single' ? (
              <span>
                <span className="text-amber-400 font-bold">+ψ (Amber)</span>
                {' / '}
                <span className="text-sky-400 font-bold">−ψ (Cyan)</span>
                {' represent wavefunction phase sign, NOT electric charge.'}
              </span>
            ) : subshellView === 'all-p' ? (
              <span>
                <span className="text-amber-400 font-bold">2pₓ</span> ·{' '}
                <span className="text-emerald-400 font-bold">2pᵧ</span> ·{' '}
                <span className="text-sky-400 font-bold">2p<sub>z</sub></span> — mutually perpendicular (90°)
              </span>
            ) : subshellView === 'eg' ? (
              <span>
                <span className="text-amber-400 font-bold">3d<sub>x²−y²</sub></span> ·{' '}
                <span className="text-rose-400 font-bold">3d<sub>z²</sub></span> — lobes point directly at octahedral ligands (higher energy)
              </span>
            ) : (
              <span>
                <span className="text-sky-400 font-bold">3d<sub>xy</sub></span> ·{' '}
                <span className="text-teal-400 font-bold">3d<sub>yz</sub></span> ·{' '}
                <span className="text-indigo-400 font-bold">3d<sub>xz</sub></span> — lobes nestle between axes (lower energy)
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
);
Orbitals3DScene.displayName = 'Orbitals3DScene';
