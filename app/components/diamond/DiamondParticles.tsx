"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { BRAND_ORANGE, BRAND_ORANGE_PARTICLE } from "@/app/lib/brandColors";
import { WHY_PHASE } from "./scrollPhases";

const COUNT      = 24000;
const MODEL_PATH = "/Assest/round_diamond_57_edges.glb";

const { ASSEMBLE_END, XFADE_IN_START, XFADE_IN_END, EXIT_START, EXIT_END } = WHY_PHASE;

const ORANGE_WARM = new THREE.Color(BRAND_ORANGE.warm);
const ORANGE_DEEP = new THREE.Color(BRAND_ORANGE.deep);
const ORANGE_WHITE = new THREE.Color(BRAND_ORANGE.glow);

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutExpo(x: number) {
  return x >= 1 ? 1 : 1 - Math.pow(2, -12 * x);
}

function makeSpriteTexture() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.3, `${BRAND_ORANGE.highlight}e6`);
  g.addColorStop(1, `${BRAND_ORANGE.deep}00`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function prepModelMaterial(src: THREE.Material) {
  const std =
    src instanceof THREE.MeshPhysicalMaterial || src instanceof THREE.MeshStandardMaterial
      ? src
      : null;

  const mat = new THREE.MeshPhysicalMaterial({
    color: std?.color.clone() ?? new THREE.Color("#ffffff"),
    metalness: 0,
    roughness: std?.roughness ?? 0.04,
    transmission: 1,
    thickness: 1.4,
    ior: 2.417,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    envMapIntensity: 1.2,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    attenuationColor: new THREE.Color("#fff8f2"),
    attenuationDistance: 2.2,
  });

  return mat;
}

type Props = { scrollProgress: MotionValue<number> };

export default function DiamondParticles({ scrollProgress }: Props) {
  const { scene } = useGLTF(MODEL_PATH);

  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const rotRef = useRef(0);
  const attenColor = useMemo(() => new THREE.Color(), []);

  const { geometry, material, start, target, burst, delays, exitDelays, modelScene, norm, center } =
    useMemo(() => {
      scene.updateMatrixWorld(true);

      const meshes: THREE.Mesh[] = [];
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && m.geometry) meshes.push(m);
      });

      const box = new THREE.Box3().setFromObject(scene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const norm = 3.4 / (Math.max(size.x, size.y, size.z) || 1);

      const samplers = meshes.map((mesh) => ({
        mesh,
        sampler: new MeshSurfaceSampler(mesh).build(),
      }));

      const target = new Float32Array(COUNT * 3);
      const start = new Float32Array(COUNT * 3);
      const burst = new Float32Array(COUNT * 3);
      const colors = new Float32Array(COUNT * 3);
      const delays = new Float32Array(COUNT);
      const exitDelays = new Float32Array(COUNT);

      const temp = new THREE.Vector3();
      const c1 = new THREE.Color(BRAND_ORANGE_PARTICLE[0]);
      const c2 = new THREE.Color(BRAND_ORANGE_PARTICLE[1]);
      const c3 = new THREE.Color(BRAND_ORANGE_PARTICLE[2]);

      for (let i = 0; i < COUNT; i++) {
        const pick = samplers.length ? samplers[i % samplers.length] : null;
        if (pick) {
          pick.sampler.sample(temp);
          temp.applyMatrix4(pick.mesh.matrixWorld);
          temp.sub(center).multiplyScalar(norm);
        } else temp.set(0, 0, 0);

        target[i * 3] = temp.x;
        target[i * 3 + 1] = temp.y;
        target[i * 3 + 2] = temp.z;

        const r = 7 + Math.random() * 7;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        start[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        start[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        start[i * 3 + 2] = r * Math.cos(phi);

        // Smoke whoosh — radial burst + upward drift
        const tx = temp.x;
        const ty = temp.y;
        const tz = temp.z;
        const len = Math.hypot(tx, ty, tz) || 1;
        const nx = tx / len;
        const ny = ty / len;
        const nz = tz / len;
        const spread = 4.5 + Math.random() * 9;
        const lift = 2.5 + Math.random() * 5;
        burst[i * 3] = tx + nx * spread + (Math.random() - 0.5) * 2.5;
        burst[i * 3 + 1] = ty + ny * spread * 0.55 + lift;
        burst[i * 3 + 2] = tz + nz * spread + (Math.random() - 0.5) * 2.5;

        delays[i] = Math.random() * 0.35;
        exitDelays[i] = Math.random() * 0.18;

        const t = Math.random();
        const c = t < 0.4 ? c1.clone() : t < 0.72 ? c2.clone() : c3.clone();
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(start.slice(), 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.036,
        sizeAttenuation: true,
        map: makeSpriteTexture(),
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const modelScene = scene.clone(true);
      modelScene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh || !m.material) return;
        m.layers.enable(1);
        m.material = Array.isArray(m.material)
          ? m.material.map(prepModelMaterial)
          : prepModelMaterial(m.material);
      });

      return { geometry, material, start, target, burst, delays, exitDelays, modelScene, norm, center };
    }, [scene]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    const group = groupRef.current;
    if (!pts || !group) return;

    const raw = THREE.MathUtils.clamp(scrollProgress.get(), 0, 1);
    const time = state.clock.elapsedTime;

    const xfadeIn = easeInOutCubic(
      THREE.MathUtils.clamp((raw - XFADE_IN_START) / (XFADE_IN_END - XFADE_IN_START), 0, 1)
    );
    const solidOpacity = xfadeIn;
    const assemblyT = easeInOutCubic(THREE.MathUtils.clamp(raw / ASSEMBLE_END, 0, 1));
    const modelLocked = solidOpacity >= 0.98;
    const exitT = THREE.MathUtils.clamp((raw - EXIT_START) / (EXIT_END - EXIT_START), 0, 1);
    const whoosh = easeOutExpo(exitT);

    rotRef.current += delta * 0.14;
    group.rotation.y = rotRef.current;
    group.rotation.x = Math.sin(time * 0.2) * 0.07;
    group.rotation.z = 0;
    group.position.z = 0;

    const model = modelRef.current;
    const modelFade = THREE.MathUtils.clamp(1 - exitT * 14, 0, 1);

    if (model) {
      model.visible = solidOpacity > 0.001 && modelFade > 0.01;
      model.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh || !m.material) return;
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mat of mats) {
          if (!(mat instanceof THREE.MeshPhysicalMaterial)) continue;

          mat.opacity = (modelLocked ? 1 : solidOpacity) * modelFade;
          mat.transparent = true;
          mat.depthWrite = false;

          attenColor.copy(ORANGE_WHITE).lerp(ORANGE_WARM, solidOpacity * 0.72);
          mat.attenuationColor.copy(attenColor);
          mat.attenuationDistance = THREE.MathUtils.lerp(2.4, 0.75, solidOpacity);
          mat.envMapIntensity = THREE.MathUtils.lerp(1.2, 0.65, solidOpacity * 0.5);
        }
      });
    }

    const posAttr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    if (exitT > 0) {
      pts.visible = true;
      material.blending = THREE.AdditiveBlending;

      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3;
        const iy = ix + 1;
        const iz = ix + 2;
        const d = exitDelays[i];
        const local = THREE.MathUtils.clamp((exitT - d) / (1 - d), 0, 1);
        const w = easeOutExpo(local);
        const swirl = (1 - w) * 0.35;
        arr[ix] = target[ix] + (burst[ix] - target[ix]) * w + Math.sin(time * 2.2 + i) * swirl;
        arr[iy] = target[iy] + (burst[iy] - target[iy]) * w + Math.cos(time * 1.8 + i) * swirl;
        arr[iz] = target[iz] + (burst[iz] - target[iz]) * w + Math.sin(time * 2.5 + i) * swirl;
      }

      const puff = whoosh * (1 - whoosh * 0.35);
      material.size = 0.036 + puff * 0.065;
      material.opacity =
        exitT < 0.06
          ? (exitT / 0.06) * 0.95
          : exitT > 0.55
            ? ((1 - exitT) / 0.45) * 0.95
            : 0.95;
    } else {
      material.blending = THREE.NormalBlending;
      material.size = 0.036;
      pts.visible = !modelLocked && solidOpacity < 0.95;

      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3;
        const iy = ix + 1;
        const iz = ix + 2;
        const d = delays[i];
        const local = THREE.MathUtils.clamp((assemblyT - d) / (1 - d), 0, 1);
        const t = easeInOutCubic(local);
        const drift = (1 - t) * 0.22;
        arr[ix] = start[ix] + (target[ix] - start[ix]) * t + Math.sin(time * 0.6 + i) * drift;
        arr[iy] = start[iy] + (target[iy] - start[iy]) * t + Math.cos(time * 0.5 + i) * drift;
        arr[iz] = start[iz] + (target[iz] - start[iz]) * t + Math.sin(time * 0.7 + i) * drift;
      }

      material.opacity = (0.45 + assemblyT * 0.5) * (1 - solidOpacity);
    }

    posAttr.needsUpdate = true;

    const warm = solidOpacity * solidOpacity * (1 - exitT);
    if (keyLightRef.current) keyLightRef.current.intensity = warm * 3.2;
    if (fillLightRef.current) fillLightRef.current.intensity = warm * 2.1;
    if (rimLightRef.current) rimLightRef.current.intensity = warm * 2.6;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={geometry} material={material} renderOrder={1} />
      <group
        ref={modelRef}
        visible={false}
        scale={norm}
        position={[-center.x * norm, -center.y * norm, -center.z * norm]}
        renderOrder={2}
      >
        <pointLight
          ref={keyLightRef}
          layers={1}
          color={ORANGE_WARM}
          position={[2.2, 1.4, 2.8]}
          distance={9}
          decay={2}
          intensity={0}
        />
        <pointLight
          ref={fillLightRef}
          layers={1}
          color={ORANGE_DEEP}
          position={[-2.4, -0.6, 2.2]}
          distance={8}
          decay={2}
          intensity={0}
        />
        <spotLight
          ref={rimLightRef}
          layers={1}
          color="#ffae70"
          position={[0.4, -2.2, -2.6]}
          angle={0.55}
          penumbra={0.85}
          distance={10}
          decay={2}
          intensity={0}
        />
        <primitive object={modelScene} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
