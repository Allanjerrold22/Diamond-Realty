"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import {
  HERO_INTERIOR,
  lerpSpherical,
  sphericalToPosition,
} from "./heroInteriorConfig";

const MODEL_PATH = "/Assest/living_room_interior_free.glb";
const EASE = (t: number) => 1 - Math.pow(1 - t, 3);
const IS_DEV = process.env.NODE_ENV === "development";

type DebugApi = {
  lookAt: THREE.Vector3;
  modelRotY: number;
  setModelRotY: (v: number) => void;
  lightRot: [number, number, number];
  setLightRot: (r: [number, number, number]) => void;
  lightPos: [number, number, number];
  setLightPos: (p: [number, number, number]) => void;
};

const HeroDebugContext = createContext<DebugApi | null>(null);

function cameraPayload(camera: THREE.Camera, lookAt: THREE.Vector3, modelRotY: number) {
  const pos = camera.position;
  const offset = pos.clone().sub(lookAt);
  const distance = offset.length() || 1;
  const elevation = Math.asin(THREE.MathUtils.clamp(offset.y / distance, -1, 1));
  const azimuth = Math.atan2(offset.x, offset.z);
  const [rx, ry, rz] = HERO_INTERIOR.modelRotation;

  return {
    lookAt: lookAt.toArray().map((v) => +v.toFixed(3)),
    start: {
      azimuth: +azimuth.toFixed(3),
      elevation: +(elevation + 0.04).toFixed(3),
      distance: +(distance * 1.65).toFixed(3),
    },
    end: {
      azimuth: +azimuth.toFixed(3),
      elevation: +elevation.toFixed(3),
      distance: +distance.toFixed(3),
    },
    modelRotation: [rx, +(ry + modelRotY).toFixed(3), rz],
    position: pos.toArray().map((v) => +v.toFixed(3)),
  };
}

function debugPayload(
  camera: THREE.Camera,
  lookAt: THREE.Vector3,
  modelRotY: number,
  lightRot: [number, number, number],
  lightPos: [number, number, number]
) {
  return {
    ...cameraPayload(camera, lookAt, modelRotY),
    lightRotation: lightRot.map((v) => +v.toFixed(3)),
    lightPosition: lightPos.map((v) => +v.toFixed(3)),
  };
}

function InteriorModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const debug = useContext(HeroDebugContext);

  const { model, norm, center } = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const norm = HERO_INTERIOR.fitSize / maxDim;

    return { model: clone, norm, center };
  }, [scene]);

  const [rx, ry, rz] = HERO_INTERIOR.modelRotation;
  const scale = norm * HERO_INTERIOR.modelScale;
  const extraY = debug?.modelRotY ?? 0;

  return (
    <group
      rotation={[rx, ry + extraY, rz]}
      scale={scale}
      position={[-center.x * scale, -center.y * scale, -center.z * scale]}
    >
      <primitive object={model} />
      <ModelLocalLights />
    </group>
  );
}

/** Warm evening lights — move & rotate rig in Adjust view */
function ModelLocalLights() {
  const debug = useContext(HeroDebugContext);
  const r = HERO_INTERIOR.fitSize * 0.72;
  const rotation = debug?.lightRot ?? [...HERO_INTERIOR.lightRotation];
  const position = debug?.lightPos ?? [...HERO_INTERIOR.lightPosition];

  return (
    <group position={position} rotation={rotation}>
      <pointLight
        position={[r, r * 0.5, r * 0.12]}
        intensity={3.3}
        distance={r * 3.6}
        decay={2}
        color="#ff7540"
      />
      <pointLight
        position={[r * 0.88, r * 0.18, r * 0.38]}
        intensity={1.75}
        distance={r * 3}
        decay={2}
        color="#ffaa58"
      />
      <spotLight
        position={[r * 1.15, r * 0.72, r * 0.05]}
        angle={0.48}
        penumbra={0.8}
        intensity={3.5}
        distance={r * 4.5}
        decay={2}
        color="#ff6828"
        target-position={[0, 0, 0]}
      />
      <pointLight
        position={[-r * 0.55, r * 0.35, -r * 0.25]}
        intensity={0.48}
        distance={r * 2.8}
        decay={2}
        color="#6a7898"
      />
      {debug ? (
        <mesh position={[r, r * 0.5, r * 0.12]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#ffcc00" wireframe />
        </mesh>
      ) : null}
    </group>
  );
}

function SceneLighting() {
  return (
    <>
      <color attach="background" args={["#221a16"]} />
      <ambientLight intensity={0.16} color="#3a2e26" />
      <hemisphereLight color="#6a5040" groundColor="#1a100c" intensity={0.38} />
      <directionalLight position={[2, 9, 4]} intensity={0.42} color="#ffe8d0" />
      <directionalLight position={[-4, 6, -2]} intensity={0.18} color="#c8d0e8" />
      <Environment preset="sunset" environmentIntensity={0.24} />
    </>
  );
}

function ScrollZoomCamera({
  debug,
  scrollProgress,
}: {
  debug: boolean;
  scrollProgress: MotionValue<number>;
}) {
  const { camera } = useThree();
  const lookAt = useMemo(
    () => new THREE.Vector3(...HERO_INTERIOR.camera.lookAt),
    []
  );

  useFrame(() => {
    if (debug) return;

    const t = EASE(THREE.MathUtils.clamp(scrollProgress.get(), 0, 1));
    const spherical = lerpSpherical(HERO_INTERIOR.camera.start, HERO_INTERIOR.camera.end, t);
    const [x, y, z] = sphericalToPosition(HERO_INTERIOR.camera.lookAt, spherical);
    camera.position.set(x, y, z);
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();
  });

  return null;
}

function formatConfigSnippet(payload: ReturnType<typeof debugPayload>) {
  const [rx, ry, rz] = payload.modelRotation as number[];
  const [lx, ly, lz] = payload.lightRotation;
  const [px, py, pz] = payload.lightPosition;
  const la = payload.lookAt;
  const s = payload.start;
  const e = payload.end;
  return `lookAt: [${la.join(", ")}],
    start: { azimuth: ${s.azimuth}, elevation: ${s.elevation}, distance: ${s.distance} },
    end: { azimuth: ${e.azimuth}, elevation: ${e.elevation}, distance: ${e.distance} },
// modelRotation: [${rx}, ${ry}, ${rz}],
// lightRotation: [${lx}, ${ly}, ${lz}],
// lightPosition: [${px}, ${py}, ${pz}],`;
}

function DebugTools({
  logRef,
}: {
  logRef: MutableRefObject<(() => ReturnType<typeof debugPayload> | null) | undefined>;
}) {
  const { camera } = useThree();
  const debug = useContext(HeroDebugContext);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const keys = useRef(new Set<string>());
  const markerRef = useRef<THREE.Mesh>(null);

  const logValues = useCallback(() => {
    if (!debug) return null;
    const payload = debugPayload(
      camera,
      debug.lookAt,
      debug.modelRotY,
      debug.lightRot,
      debug.lightPos
    );
    console.log("[HeroInterior] Paste into heroInteriorConfig.ts:", payload);
    console.log(formatConfigSnippet(payload));
    return payload;
  }, [camera, debug]);

  useEffect(() => {
    logRef.current = logValues;
    return () => {
      logRef.current = undefined;
    };
  }, [logRef, logValues]);

  useEffect(() => {
    if (!debug) return;

    const onDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      keys.current.add(e.key.toLowerCase());
      if (e.key.toLowerCase() === "c") logValues();
    };
    const onUp = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [debug, logValues]);

  useFrame((_, delta) => {
    if (!debug) return;

    const controls = controlsRef.current;
    const move = 1.8 * delta;
    const rot = 1.2 * delta;
    const k = keys.current;

    if (k.has("w") || k.has("arrowup")) debug.lookAt.y += move;
    if (k.has("s") || k.has("arrowdown")) debug.lookAt.y -= move;
    if (k.has("a") || k.has("arrowleft")) debug.lookAt.x -= move;
    if (k.has("d") || k.has("arrowright")) debug.lookAt.x += move;

    if (k.has("q")) {
      const dir = camera.position.clone().sub(debug.lookAt).normalize();
      camera.position.addScaledVector(dir, move * 2);
    }
    if (k.has("e")) {
      const dir = camera.position.clone().sub(debug.lookAt).normalize();
      camera.position.addScaledVector(dir, -move * 2);
    }

    if (k.has("r")) debug.setModelRotY(debug.modelRotY + rot);
    if (k.has("f")) debug.setModelRotY(debug.modelRotY - rot);

    const [lrx, lry, lrz] = debug.lightRot;
    if (k.has("t")) debug.setLightRot([lrx, lry + rot, lrz]);
    if (k.has("g")) debug.setLightRot([lrx, lry - rot, lrz]);
    if (k.has("y")) debug.setLightRot([lrx + rot, lry, lrz]);
    if (k.has("h")) debug.setLightRot([lrx - rot, lry, lrz]);
    if (k.has("[")) debug.setLightRot([lrx, lry, lrz + rot]);
    if (k.has("]")) debug.setLightRot([lrx, lry, lrz - rot]);

    const [lpx, lpy, lpz] = debug.lightPos;
    const lightMove = move * 1.1;
    if (k.has("i")) debug.setLightPos([lpx, lpy + lightMove, lpz]);
    if (k.has("k")) debug.setLightPos([lpx, lpy - lightMove, lpz]);
    if (k.has("j")) debug.setLightPos([lpx - lightMove, lpy, lpz]);
    if (k.has("l")) debug.setLightPos([lpx + lightMove, lpy, lpz]);
    if (k.has("u")) debug.setLightPos([lpx, lpy, lpz - lightMove]);
    if (k.has("o")) debug.setLightPos([lpx, lpy, lpz + lightMove]);

    if (controls) {
      controls.target.copy(debug.lookAt);
      controls.update();
    }

    camera.lookAt(debug.lookAt);
    if (markerRef.current) markerRef.current.position.copy(debug.lookAt);
  });

  if (!debug) return null;

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={debug.lookAt}
        enablePan
        enableDamping
        dampingFactor={0.08}
        minDistance={1.5}
        maxDistance={24}
        mouseButtons={{
          LEFT: THREE.MOUSE.ROTATE,
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: THREE.MOUSE.PAN,
        }}
      />
      <mesh ref={markerRef} position={debug.lookAt}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#c24607" wireframe />
      </mesh>
    </>
  );
}

function Scene({
  debug,
  logRef,
  scrollProgress,
}: {
  debug: boolean;
  logRef: MutableRefObject<(() => ReturnType<typeof debugPayload> | null) | undefined>;
  scrollProgress: MotionValue<number>;
}) {
  const lookAtRef = useRef(new THREE.Vector3(...HERO_INTERIOR.camera.lookAt));
  const [modelRotY, setModelRotY] = useState(0);
  const [lightRot, setLightRot] = useState<[number, number, number]>([
    ...HERO_INTERIOR.lightRotation,
  ]);
  const [lightPos, setLightPos] = useState<[number, number, number]>([
    ...HERO_INTERIOR.lightPosition,
  ]);

  const debugApi = useMemo<DebugApi>(
    () => ({
      lookAt: lookAtRef.current,
      modelRotY,
      setModelRotY,
      lightRot,
      setLightRot,
      lightPos,
      setLightPos,
    }),
    [modelRotY, lightRot, lightPos]
  );

  return (
    <HeroDebugContext.Provider value={debug ? debugApi : null}>
      <SceneLighting />
      <InteriorModel />
      <ScrollZoomCamera debug={debug} scrollProgress={scrollProgress} />
      {debug ? <DebugTools logRef={logRef} /> : null}
    </HeroDebugContext.Provider>
  );
}

function DebugPanel({
  debug,
  copiedSnippet,
  onToggle,
  onCopyDone,
}: {
  debug: boolean;
  copiedSnippet: string | null;
  onToggle: () => void;
  onCopyDone: () => void;
}) {
  if (!IS_DEV) return null;

  return (
    <div className="absolute right-3 top-3 z-20 flex flex-col items-end gap-2">
      <div className="flex gap-2">
        {!debug ? (
          <button
            type="button"
            onClick={onToggle}
            className="rounded-full bg-[#141414] px-4 py-2 text-[11px] font-semibold text-white shadow-md transition-opacity hover:opacity-85"
          >
            Adjust view
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onCopyDone}
              className="rounded-full bg-[#c24607] px-4 py-2 text-[11px] font-semibold text-white shadow-md transition-opacity hover:opacity-85"
            >
              Copy &amp; done
            </button>
            <button
              type="button"
              onClick={onToggle}
              className="rounded-full border border-[#141414]/20 bg-white/90 px-4 py-2 text-[11px] font-semibold text-[#141414] shadow-sm backdrop-blur transition-opacity hover:opacity-85"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {copiedSnippet ? (
        <div className="max-w-[280px] rounded-xl border border-[#c24607]/40 bg-white/95 px-3 py-2.5 text-[10px] leading-relaxed text-[#141414] shadow-lg backdrop-blur-sm">
          <p className="font-semibold text-[#c24607]">Copied to clipboard</p>
          <p className="mt-1 text-[#6b6b6b]">
            Paste into <code className="text-[9px]">heroInteriorConfig.ts</code> or send to the agent.
          </p>
          <pre className="mt-2 max-h-32 overflow-auto rounded bg-[#f9f8f6] p-2 text-[9px] leading-snug whitespace-pre-wrap">
            {copiedSnippet}
          </pre>
        </div>
      ) : null}

      {debug ? (
        <div className="max-w-[220px] rounded-xl bg-black/75 px-3 py-2.5 text-[10px] leading-relaxed text-white/90 backdrop-blur-sm">
          <p className="font-semibold text-white">Controls</p>
          <p className="mt-1">Drag — orbit · Right-drag — pan</p>
          <p>Scroll — zoom · WASD — move target</p>
          <p>Q/E — zoom · R/F — rotate model</p>
          <p className="font-semibold text-white/80">Light rig</p>
          <p>I/K — up/down · J/L — left/right</p>
          <p>U/O — forward/back · T/G — yaw</p>
          <p>Y/H — pitch · [ / ] — roll · C — log</p>
          <p className="mt-1 text-[#ffcc00]">Yellow wire = main sun</p>
        </div>
      ) : null}
    </div>
  );
}

export default function HeroInteriorCanvas({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const [debug, setDebug] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const logRef = useRef<(() => ReturnType<typeof debugPayload> | null) | undefined>(undefined);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("heroDebug")) {
      setDebug(true);
    }
  }, []);

  const { lookAt, start, fov } = HERO_INTERIOR.camera;
  const [sx, sy, sz] = sphericalToPosition(lookAt, start);

  const handleCopyDone = async () => {
    const payload = logRef.current?.() ?? null;
    if (payload) {
      const snippet = formatConfigSnippet(payload);
      setCopiedSnippet(snippet);
      try {
        await navigator.clipboard.writeText(snippet);
      } catch {
        /* clipboard may be blocked — snippet still shown on screen */
      }
    }
    setDebug(false);
  };

  return (
    <>
      <DebugPanel
        debug={debug}
        copiedSnippet={copiedSnippet}
        onToggle={() => {
          setCopiedSnippet(null);
          setDebug((d) => !d);
        }}
        onCopyDone={handleCopyDone}
      />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [sx, sy, sz], fov, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        className="absolute inset-0 h-full w-full"
      >
        <Suspense fallback={null}>
          <Scene
            key={debug ? "debug" : "live"}
            debug={debug}
            logRef={logRef}
            scrollProgress={scrollProgress}
          />
        </Suspense>
      </Canvas>
    </>
  );
}

useGLTF.preload(MODEL_PATH);
