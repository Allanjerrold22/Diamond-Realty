"use client";

import Image from "next/image";
import { Phone, MapPin } from "@phosphor-icons/react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const LISTINGS = [
  {
    name: "Emerald Heights",
    plots: 32,
    image: "/Assest/AdobeStock_626597824.jpeg",
  },
  {
    name: "Riverside Estates",
    plots: 18,
    image: "/Assest/179540b4f603e20d47ffcf7dbb402053.jpg",
  },
  {
    name: "Golden Valley",
    plots: 45,
    image: "/Assest/AdobeStock_626597824.jpeg",
  },
  {
    name: "Sunset Ridge",
    plots: 12,
    image: "/Assest/179540b4f603e20d47ffcf7dbb402053.jpg",
  },
  {
    name: "Cedar Park",
    plots: 27,
    image: "/Assest/AdobeStock_626597824.jpeg",
  },
  {
    name: "Maple Grove",
    plots: 36,
    image: "/Assest/179540b4f603e20d47ffcf7dbb402053.jpg",
  },
] as const;

function cardMotion(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.75, delay, ease },
  };
}

export default function ListingsSection() {
  return (
    <section id="listings" className="relative w-full bg-[#f9f8f6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b6b6b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c24607]" />
              Our listings
            </p>
            <h2 className="mt-3 text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#141414] sm:text-4xl lg:text-[2.75rem]">
              Find your{" "}
              <span className="serif-gradient inline">perfect</span> plot
            </h2>
          </div>

          <a
            href="tel:+10000000000"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
          >
            <Phone size={16} weight="regular" />
            Call us
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {LISTINGS.map((listing, i) => (
            <motion.article
              key={listing.name}
              {...cardMotion(0.04 + i * 0.05)}
              className="group overflow-hidden rounded-2xl border border-[#e4e2de] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={listing.image}
                  alt={`${listing.name} — land listing`}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold tracking-tight text-[#141414] sm:text-xl">
                    {listing.name}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#6b6b6b]">
                    <MapPin size={14} weight="duotone" className="shrink-0 text-[#c24607]" />
                    {listing.plots} plots available
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#c24607]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c24607]">
                  {listing.plots}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
