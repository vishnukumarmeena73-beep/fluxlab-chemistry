import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type HeroSpecimenMode = 'c60' | 'diamond' | 'benzene';

interface HeroFullerene3DProps {
  onOpenVsepr?: () => void;
}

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

// Pre-computed math helpers to avoid GC in render loops
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();

function generateC60Vertices(): THREE.Vector3[] {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [];

  const addEvenPermutations = (a: number, b: number, c: number) => {
    const perms: [number, number, number][] = [
      [a, b, c],
      [b, c, a],
      [c, a, b],
    ];
    for (const [x, y, z] of perms) {
      const sxList = x === 0 ? [1] : [-1, 1];
      const syList = y === 0 ? [1] : [-1, 1];
      const szList = z === 0 ? [1] : [-1, 1];
      for (const sx of sxList) {
        for (const sy of syList) {
          for (const sz of szList) {
            raw.push([sx * x, sy * y, sz * z]);
          }
        }
      }
    }
  };

  addEvenPermutations(0, 1, 3 * phi);
  addEvenPermutations(1, 2 + phi, 2 * phi);
  addEvenPermutations(phi, 2, 2 * phi + 1);

  // Deduplicate and normalize radius
  const unique: THREE.Vector3[] = [];
  for (const [x, y, z] of raw) {
    const v = new THREE.Vector3(x, y, z).multiplyScalar(0.45);
    if (!unique.some((u) => u.distanceTo(v) < 0.05)) {
      unique.push(v);
    }
  }
  return unique;
}

export const HeroFullerene3D: React.FC<HeroFullerene3DProps> = ({ onOpenVsepr }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [specimenMode, setSpecimenMode] = useState<HeroSpecimenMode>('c60');
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const modeRef = useRef<HeroSpecimenMode>('c60');
  const autoSpinRef = useRef<boolean>(true);
  const rebuildFnRef = useRef<((m: HeroSpecimenMode) => void) | null>(null);

  useEffect(() => {
    modeRef.current = specimenMode;
    if (rebuildFnRef.current) {
      rebuildFnRef.current(specimenMode);
    }
  }, [specimenMode]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envMap = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envMap;
    pmremGenerator.dispose();

    // 3-point warm/cool curatorial lighting
    const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x1e293b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(5, 7, 6);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.35);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    // Contact shadow plane grounded below molecule
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const ctx = shadowCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
      grad.addColorStop(0, 'rgba(26, 25, 24, 0.32)');
      grad.addColorStop(1, 'rgba(26, 25, 24, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 5.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.65;
    scene.add(shadowPlane);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shared geometries & materials
    const carbonGeo = new THREE.SphereGeometry(0.17, 24, 24);
    const hydrogenGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const bondGeo = new THREE.CylinderGeometry(0.042, 0.042, 1, 14);
    const coreHaloGeo = new THREE.IcosahedronGeometry(1.18, 2);

    const carbonMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });

    const accentAtomMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      metalness: 0.45,
      roughness: 0.22,
      clearcoat: 0.9,
    });

    const bondMat = new THREE.MeshStandardMaterial({
      color: 0xc2410c,
      metalness: 0.65,
      roughness: 0.35,
    });

    const coreHaloMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.14,
      roughness: 0.1,
      metalness: 0.1,
      depthWrite: false,
    });

    const buildSpecimen = (mode: HeroSpecimenMode) => {
      while (rootGroup.children.length > 0) {
        rootGroup.remove(rootGroup.children[0]);
      }

      if (mode === 'c60') {
        const vertices = generateC60Vertices();
        const atomInst = new THREE.InstancedMesh(carbonGeo, carbonMat, vertices.length);
        const dummy = new THREE.Object3D();
        vertices.forEach((v, idx) => {
          dummy.position.copy(v);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          atomInst.setMatrixAt(idx, dummy.matrix);
        });
        atomInst.instanceMatrix.needsUpdate = true;
        atomInst.computeBoundingSphere();
        rootGroup.add(atomInst);

        // Compute bonds between nearby C60 vertices (distance ~ 0.90)
        const bonds: [THREE.Vector3, THREE.Vector3][] = [];
        for (let i = 0; i < vertices.length; i++) {
          for (let j = i + 1; j < vertices.length; j++) {
            const d = vertices[i].distanceTo(vertices[j]);
            if (d > 0.7 && d < 1.05) {
              bonds.push([vertices[i], vertices[j]]);
            }
          }
        }
        const bondInst = new THREE.InstancedMesh(bondGeo, bondMat, bonds.length);
        bonds.forEach(([a, b], idx) => {
          _mid.addVectors(a, b).multiplyScalar(0.5);
          _dir.subVectors(b, a);
          const len = _dir.length();
          _dir.normalize();
          _quat.setFromUnitVectors(_up, _dir);
          dummy.position.copy(_mid);
          dummy.quaternion.copy(_quat);
          dummy.scale.set(1, len, 1);
          dummy.updateMatrix();
          bondInst.setMatrixAt(idx, dummy.matrix);
        });
        bondInst.instanceMatrix.needsUpdate = true;
        bondInst.computeBoundingSphere();
        rootGroup.add(bondInst);

        // Inner aromatic π-cloud core
        const coreMesh = new THREE.Mesh(coreHaloGeo, coreHaloMat);
        rootGroup.add(coreMesh);
      } else if (mode === 'diamond') {
        // Tetrahedral Diamond Unit Lattice
        const nodes: THREE.Vector3[] = [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(1.1, 1.1, 1.1),
          new THREE.Vector3(-1.1, -1.1, 1.1),
          new THREE.Vector3(-1.1, 1.1, -1.1),
          new THREE.Vector3(1.1, -1.1, -1.1),
          new THREE.Vector3(2.0, 0, 2.0),
          new THREE.Vector3(0, 2.0, 2.0),
          new THREE.Vector3(2.0, 2.0, 0),
          new THREE.Vector3(-2.0, 0, 2.0),
          new THREE.Vector3(0, -2.0, 2.0),
          new THREE.Vector3(-2.0, 2.0, 0),
          new THREE.Vector3(0, 2.0, -2.0),
          new THREE.Vector3(2.0, -2.0, 0),
          new THREE.Vector3(0, -2.0, -2.0),
        ];

        nodes.forEach((v, i) => {
          const m = new THREE.Mesh(carbonGeo, i === 0 ? accentAtomMat : carbonMat);
          m.position.copy(v);
          m.scale.setScalar(i === 0 ? 1.35 : 1.15);
          rootGroup.add(m);
        });

        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const d = nodes[i].distanceTo(nodes[j]);
            if (d > 1.4 && d < 2.15) {
              _mid.addVectors(nodes[i], nodes[j]).multiplyScalar(0.5);
              _dir.subVectors(nodes[j], nodes[i]);
              const len = _dir.length();
              _dir.normalize();
              const cyl = new THREE.Mesh(bondGeo, bondMat);
              cyl.position.copy(_mid);
              cyl.quaternion.setFromUnitVectors(_up, _dir);
              cyl.scale.set(1.25, len, 1.25);
              rootGroup.add(cyl);
            }
          }
        }
      } else {
        // Benzene Delocalised Aromatic Ring (C6H6 with upper and lower π clouds)
        const rC = 1.45;
        const rH = 2.35;
        const cPositions: THREE.Vector3[] = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          const cPos = new THREE.Vector3(Math.cos(angle) * rC, 0, Math.sin(angle) * rC);
          const hPos = new THREE.Vector3(Math.cos(angle) * rH, 0, Math.sin(angle) * rH);
          cPositions.push(cPos);

          const cAtom = new THREE.Mesh(carbonGeo, carbonMat);
          cAtom.position.copy(cPos);
          cAtom.scale.setScalar(1.3);
          rootGroup.add(cAtom);

          const hAtom = new THREE.Mesh(hydrogenGeo, accentAtomMat);
          hAtom.position.copy(hPos);
          hAtom.scale.setScalar(1.25);
          rootGroup.add(hAtom);

          // C-H bond
          _mid.addVectors(cPos, hPos).multiplyScalar(0.5);
          _dir.subVectors(hPos, cPos);
          const lenCH = _dir.length();
          _dir.normalize();
          const chBond = new THREE.Mesh(bondGeo, bondMat);
          chBond.position.copy(_mid);
          chBond.quaternion.setFromUnitVectors(_up, _dir);
          chBond.scale.set(1, lenCH, 1);
          rootGroup.add(chBond);
        }

        // C-C ring bonds
        for (let i = 0; i < 6; i++) {
          const a = cPositions[i];
          const b = cPositions[(i + 1) % 6];
          _mid.addVectors(a, b).multiplyScalar(0.5);
          _dir.subVectors(b, a);
          const lenCC = _dir.length();
          _dir.normalize();
          const ccBond = new THREE.Mesh(bondGeo, bondMat);
          ccBond.position.copy(_mid);
          ccBond.quaternion.setFromUnitVectors(_up, _dir);
          ccBond.scale.set(1.35, lenCC, 1.35);
          rootGroup.add(ccBond);
        }

        // Upper & lower delocalised pi-electron torus clouds
        const torusGeo = new THREE.TorusGeometry(rC, 0.24, 20, 48);
        const upperPi = new THREE.Mesh(torusGeo, coreHaloMat);
        upperPi.rotation.x = Math.PI / 2;
        upperPi.position.y = 0.42;
        const lowerPi = new THREE.Mesh(torusGeo, coreHaloMat);
        lowerPi.rotation.x = Math.PI / 2;
        lowerPi.position.y = -0.42;
        rootGroup.add(upperPi, lowerPi);
      }
    };

    rebuildFnRef.current = buildSpecimen;
    buildSpecimen(modeRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 11;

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
      if (autoSpinRef.current) {
        rootGroup.rotation.y += dt * 0.38;
        rootGroup.rotation.x = Math.sin(clock.elapsedTime * 0.45) * 0.18;
      }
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
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      carbonGeo.dispose();
      hydrogenGeo.dispose();
      bondGeo.dispose();
      coreHaloGeo.dispose();
      carbonMat.dispose();
      accentAtomMat.dispose();
      bondMat.dispose();
      coreHaloMat.dispose();
      shadowTex.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[440px] lg:h-[510px] bg-[#F4F1EA] dark:bg-[#17191E] border border-[#E7E4DF] dark:border-[#2A2D34] overflow-hidden flex flex-col justify-between">
      {/* Top Museum Accession Caption */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4 pointer-events-none">
        <div className="text-xs tracking-widest uppercase text-stone-600 dark:text-stone-400 font-mono">
          <span>3D SPECIMEN · ACC. 1985.C60</span>
          <span className="mx-2">·</span>
          <span>DRAG TO ROTATE</span>
        </div>
        {onOpenVsepr && (
          <button
            type="button"
            onClick={onOpenVsepr}
            className="pointer-events-auto text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            Open VSEPR 3D Studio →
          </button>
        )}
      </div>

      {/* Isolated WebGL Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Collapsible Unified Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div className="relative z-10 mx-auto mb-4 w-full max-w-[92%] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider bg-[#FFFFFF] dark:bg-[#1B1D22] text-stone-700 dark:text-stone-300 border border-[#E7E4DF] dark:border-[#2E323B] border-b-0 whitespace-nowrap shrink-0"
        >
          {dockCollapsed ? '▴ Show Lattice Controls' : '▾ Hide Controls'}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSpecimenMode('c60')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  specimenMode === 'c60'
                    ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                C₆₀ Buckminsterfullerene
              </button>
              <button
                type="button"
                onClick={() => setSpecimenMode('diamond')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  specimenMode === 'diamond'
                    ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                sp³ Diamond Lattice
              </button>
              <button
                type="button"
                onClick={() => setSpecimenMode('benzene')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  specimenMode === 'benzene'
                    ? 'bg-[#1A1918] text-[#FBF9F6] dark:bg-[#F5F3EF] dark:text-[#121316]'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                C₆H₆ Aromatic π-Ring
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-stone-600 dark:text-stone-400">
              <span className="hidden sm:inline">
                {specimenMode === 'c60'
                  ? 'sp² · 20 Hexagons · 12 Pentagons'
                  : specimenMode === 'diamond'
                  ? 'sp³ · 109.5° · 154 pm C–C'
                  : 'sp² · 120° · 6 π Electrons'}
              </span>
              <button
                type="button"
                onClick={() => setAutoSpin((s) => !s)}
                className="px-2.5 py-1 border border-[#E7E4DF] dark:border-[#2E323B] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 whitespace-nowrap shrink-0"
              >
                {autoSpin ? 'Pause Rotation' : 'Resume Rotation'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
