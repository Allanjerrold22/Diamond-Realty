"use client";

import { type RefObject } from "react";
import { Phone, ArrowRight } from "@phosphor-icons/react";
import { motion, type MotionValue, type Variants } from "motion/react";
import HeroInteriorCanvas from "./hero/HeroInterior";

const container: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.35, staggerChildren: 0.11 } },
};

const blurUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const dreamReveal: Variants = {
  hidden: { opacity: 0, scale: 1.04, filter: "blur(24px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero({
  sectionRef,
  scrollYProgress,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  scrollYProgress: MotionValue<number>;
}) {
  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col bg-[#f9f8f6]"
    >
      {/* Text block */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center px-6 pt-32 pb-10 text-center sm:pt-36 sm:pb-12"
      >
        <h1 className="max-w-3xl text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#141414] sm:text-5xl lg:text-[3.5rem]">
          <motion.span variants={blurUp} className="block">
            Every{" "}
            <motion.span
              variants={dreamReveal}
              className="serif-gradient inline"
            >
              Dream
            </motion.span>
          </motion.span>
          <motion.span variants={blurUp} className="block">
            Deserves a Place to
          </motion.span>
          <motion.span variants={blurUp} className="block">
            Call Home
          </motion.span>
        </h1>

        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-[#6b6b6b] sm:text-base"
        >
          We&apos;re committed to helping you find the place that feels
          right—not just for today, but for the years ahead.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="tel:+10000000000"
            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-[13px] font-medium text-white transition-opacity hover:opacity-80"
          >
            <Phone size={16} weight="regular" />
            Call Us
          </a>
          <a
            href="#why"
            className="inline-flex items-center gap-2 rounded-full border border-[#e4e2de] bg-white px-6 py-3 text-[13px] font-medium text-[#141414] transition-colors hover:border-[#141414]"
          >
            Explore
            <ArrowRight size={16} weight="regular" />
          </a>
        </motion.div>
      </motion.div>

      {/* Hero interior — 3D living room with smooth zoom-in */}
      <motion.div
        variants={imageReveal}
        initial="hidden"
        animate="show"
        className="relative mt-auto h-[52vh] min-h-[340px] w-full overflow-hidden sm:h-[62vh] sm:min-h-[420px]"
      >
        <HeroInteriorCanvas scrollProgress={scrollYProgress} />

        {/* Warm glow — screen-right, aligned with model-local sun */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[42%]"
          style={{
            background:
              "linear-gradient(to left, rgba(255,110,50,0.14) 0%, rgba(255,80,30,0.04) 50%, transparent 100%)",
          }}
        />

        {/* Seamless white fade into page background */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[45%]"
          style={{
            background:
              "linear-gradient(to top, #f9f8f6 0%, #f9f8f6 18%, rgba(249,248,246,0.92) 38%, rgba(249,248,246,0.55) 58%, rgba(249,248,246,0.15) 78%, transparent 100%)",
          }}
        />
      </motion.div>
    </section>
  );
}
