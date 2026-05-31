"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ChartBar,
  UsersThree,
  ArrowsLeftRight,
  Eye,
  ArrowRight,
} from "@phosphor-icons/react";

const glass = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(220,220,220,0.55) 50%, rgba(240,240,240,0.65) 100%)",
  backdropFilter: "blur(18px) saturate(1.4)",
  WebkitBackdropFilter: "blur(18px) saturate(1.4)",
  border: "1px solid rgba(255,255,255,0.55)",
  boxShadow:
    "0 8px 40px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.6) inset",
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

const cardMotion = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.85, delay, ease },
});

const TEAM_AVATARS = [
  "/Assest/AdobeStock_626597824.jpeg",
  "/Assest/179540b4f603e20d47ffcf7dbb402053.jpg",
  "/Assest/AdobeStock_626597824.jpeg",
  "/Assest/179540b4f603e20d47ffcf7dbb402053.jpg",
  "/Assest/AdobeStock_626597824.jpeg",
];

export default function BentoSection() {
  return (
    <section id="bento" className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/Assest/179540b4f603e20d47ffcf7dbb402053.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.18) 0%, rgba(230,230,230,0.08) 60%, rgba(255,255,255,0.06) 100%)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
        }}
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-10">
        {/*
          Reference layout:
          ┌──────────────┬──────────────┬───────────────┐
          │ Plots sold   │ Best CX      │ Full          │
          │              │              │ Transparency  │
          ├──────────────┴──────────────┤ (row-span 2)  │
          │ End to End Service          │               │
          └─────────────────────────────┴───────────────┘
        */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr] lg:grid-rows-[1fr_auto] lg:min-h-[620px]">

          {/* ── Plots sold ── */}
          <motion.div
            {...cardMotion(0.04)}
            style={{ ...glass, borderRadius: 24 }}
            className="flex min-h-[280px] flex-col p-6 sm:min-h-[300px]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c24607]/12">
                <ChartBar size={16} color="#c24607" weight="duotone" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5a5a5a]">
                Track record
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#141414] sm:text-2xl">
              Plots sold
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6b6b6b]">
              A proven history of helping families and investors find the right
              piece of land.
            </p>
            <div className="relative mt-5 flex flex-1 min-h-[120px] overflow-hidden rounded-2xl border border-white/40">
              <Image
                src="/Assest/AdobeStock_626597824.jpeg"
                alt="Property placeholder"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent p-4">
                <div>
                  <p className="text-3xl font-semibold tracking-tight text-white">500+</p>
                  <p className="text-xs text-white/80">Plots sold across the region</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Best CX team ── */}
          <motion.div
            {...cardMotion(0.08)}
            style={{ ...glass, borderRadius: 24 }}
            className="flex min-h-[280px] flex-col p-6 sm:min-h-[300px]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c24607]/12">
                <UsersThree size={16} color="#c24607" weight="duotone" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5a5a5a]">
                Our team
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#141414] sm:text-2xl">
              Best CX
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6b6b6b]">
              Dedicated agents who guide you with clarity, care, and zero
              pressure—from first call to keys in hand.
            </p>
            <div className="relative mt-6 flex flex-1 min-h-[130px] items-center justify-center">
              {/* Avatar cluster — reference-style team network */}
              <div className="relative h-[130px] w-full max-w-[240px]">
                {TEAM_AVATARS.map((src, i) => {
                  const positions = [
                    "left-[8%] top-[18%]",
                    "left-[38%] top-[4%]",
                    "right-[8%] top-[22%]",
                    "left-[18%] bottom-[6%]",
                    "right-[16%] bottom-[4%]",
                  ];
                  return (
                    <div
                      key={i}
                      className={`absolute ${positions[i]} h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-md sm:h-12 sm:w-12`}
                    >
                      <Image
                        src={src}
                        alt=""
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
                <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#c24607]/30 shadow-lg ring-4 ring-white/60">
                  <Image
                    src="/Assest/179540b4f603e20d47ffcf7dbb402053.jpg"
                    alt="Team lead placeholder"
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Full transparency — tall right card ── */}
          <motion.div
            {...cardMotion(0.02)}
            style={{ ...glass, borderRadius: 24 }}
            className="flex min-h-[340px] flex-col overflow-hidden p-6 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c24607]/12">
                <Eye size={16} color="#c24607" weight="duotone" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5a5a5a]">
                No surprises
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#141414] sm:text-3xl">
              Full transparency
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6b6b6b]">
              Clear pricing, honest timelines, and open communication at every
              step—so you always know exactly where things stand.
            </p>
            <div className="relative mt-6 flex-1 min-h-[200px] overflow-hidden rounded-2xl border border-white/40 lg:min-h-[280px]">
              <Image
                src="/Assest/179540b4f603e20d47ffcf7dbb402053.jpg"
                alt="Transparency placeholder"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 35vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/30 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* ── End to end service — wide bottom card ── */}
          <motion.div
            {...cardMotion(0.12)}
            style={{ ...glass, borderRadius: 24 }}
            className="flex min-h-[260px] flex-col overflow-hidden sm:col-span-2 lg:col-span-2 lg:row-start-2"
          >
            <div className="flex h-full flex-col p-6 sm:flex-row sm:items-stretch sm:gap-8 sm:p-8">
              <div className="flex flex-1 flex-col justify-center">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c24607]/12">
                    <ArrowsLeftRight size={16} color="#c24607" weight="duotone" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5a5a5a]">
                    Complete support
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#141414] sm:text-3xl">
                  End to end service
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6b6b6b] sm:text-[15px]">
                  From site visits and paperwork to financing guidance and final
                  handover—we handle the full journey so you can focus on your
                  future.
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
                >
                  Learn more
                  <ArrowRight size={14} weight="bold" />
                </a>
              </div>
              <div className="relative mt-6 h-[180px] shrink-0 overflow-hidden rounded-2xl border border-white/40 sm:mt-0 sm:h-auto sm:w-[42%] sm:min-h-[200px]">
                <Image
                  src="/Assest/AdobeStock_626597824.jpeg"
                  alt="End to end service placeholder"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
