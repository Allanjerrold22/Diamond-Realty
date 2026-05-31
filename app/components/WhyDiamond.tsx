"use client";

import { Suspense, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import {
  motion,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from "motion/react";
import DiamondParticles from "./diamond/DiamondParticles";
import { WHY_PHASE } from "./diamond/scrollPhases";

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
  scrollYProgress: MotionValue<number>;
};

export default function WhyDiamond({ sectionRef, scrollYProgress }: Props) {
  const eyebrowOpacity = useTransform(
    scrollYProgress,
    [0, 0.07, WHY_PHASE.TITLE_OUT[0], WHY_PHASE.TITLE_OUT[1]],
    [0, 1, 1, 0]
  );

  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.09, WHY_PHASE.TITLE_IN[0], WHY_PHASE.TITLE_IN[0] + 0.1],
    [0, 1, 1, 0]
  );
  const introBlurPx = useTransform(
    scrollYProgress,
    [WHY_PHASE.TITLE_IN[0], WHY_PHASE.TITLE_IN[0] + 0.1],
    [0, 14]
  );
  const introBlur = useMotionTemplate`blur(${introBlurPx}px)`;

  const titleOpacity = useTransform(
    scrollYProgress,
    [WHY_PHASE.TITLE_IN[0], WHY_PHASE.XFADE_IN_END],
    [0, 1]
  );
  const titleBlurPx = useTransform(
    scrollYProgress,
    [WHY_PHASE.TITLE_IN[0], WHY_PHASE.XFADE_IN_END],
    [18, 0]
  );
  const titleBlur = useMotionTemplate`blur(${titleBlurPx}px)`;
  const titleY = useTransform(
    scrollYProgress,
    [WHY_PHASE.TITLE_IN[0], WHY_PHASE.XFADE_IN_END],
    [28, 0]
  );

  const hintOpacity = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0]);

  // Background: light → #0B0B0B as particles assemble into diamond
  const bgDarkAmount = useTransform(
    scrollYProgress,
    [WHY_PHASE.BG_DARK_START, WHY_PHASE.BG_DARK_END],
    [0, 1]
  );
  const backgroundColor = useTransform(bgDarkAmount, (dark) => {
    const r = Math.round(249 + (11 - 249) * dark);
    const g = Math.round(248 + (11 - 248) * dark);
    const b = Math.round(246 + (11 - 246) * dark);
    return `rgb(${r}, ${g}, ${b})`;
  });
  const headlineColor = useTransform(bgDarkAmount, (t) => {
    const r = Math.round(20 + (249 - 20) * t);
    const g = Math.round(20 + (248 - 20) * t);
    const b = Math.round(20 + (246 - 20) * t);
    return `rgb(${r}, ${g}, ${b})`;
  });
  const mutedColor = useTransform(bgDarkAmount, (t) => {
    const r = Math.round(107 + (160 - 107) * t);
    const g = Math.round(107 + (160 - 107) * t);
    const b = Math.round(107 + (160 - 107) * t);
    return `rgb(${r}, ${g}, ${b})`;
  });

  const haloOpacity = bgDarkAmount;

  return (
    <section
      id="why"
      ref={sectionRef}
      className="relative h-[400vh] w-full bg-[#0b0b0b]"
    >
      <motion.div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <motion.div
          style={{ backgroundColor }}
          className="pointer-events-none absolute inset-0"
          aria-hidden
        />

        {/* Soft halo behind diamond on dark bg */}
        <motion.div
          style={{ opacity: haloOpacity }}
          className="pointer-events-none absolute left-1/2 top-[54%] z-[5] h-[min(52vh,420px)] w-[min(52vh,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(38,38,38,0.85)_0%,rgba(11,11,11,0)_68%)]"
        />

        <div className="absolute inset-0 z-10">
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 8], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <Suspense fallback={null}>
              <hemisphereLight intensity={0.25} color="#ffffff" groundColor="#eceae6" />
              <ambientLight intensity={0.15} />
              <directionalLight position={[4, 5, 6]} intensity={1.0} color="#fff9f2" />
              <directionalLight position={[-3, 2, 5]} intensity={0.35} color="#ffffff" />
              <directionalLight position={[0, 2, -5]} intensity={0.3} color="#fff9f2" />
              <Environment preset="studio" environmentIntensity={0.85} />
              <DiamondParticles scrollProgress={scrollYProgress} />
            </Suspense>
          </Canvas>
        </div>

        <motion.div
          style={{ opacity: eyebrowOpacity, color: mutedColor }}
          className="absolute top-[11vh] left-1/2 z-20 -translate-x-1/2"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c24607]" />
            Why Diamond Realty
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, filter: introBlur, color: headlineColor }}
          className="pointer-events-none absolute z-20 max-w-3xl px-6 text-center"
        >
          <p className="text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            Every{" "}
            <span className="serif-gradient inline">future</span>{" "}
            starts with a vision.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: titleOpacity, filter: titleBlur, y: titleY, color: headlineColor }}
          className="pointer-events-none absolute z-20 max-w-3xl px-6 text-center"
        >
          <h2 className="text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            <span className="block">
              Every vision{" "}
              <span className="serif-gradient inline">deserves</span>
            </span>
            <span className="block">a strong foundation.</span>
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-9 left-1/2 z-20 -translate-x-1/2 text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9a9a9a]">
            Scroll to gather the light
          </p>
          <div className="mx-auto mt-2 flex h-9 w-6 items-start justify-center rounded-full border border-[#d4d2ce] p-1.5">
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-[#c24607]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
