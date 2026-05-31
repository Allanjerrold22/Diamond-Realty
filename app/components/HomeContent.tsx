"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import WhyDiamond from "./WhyDiamond";
import BentoSection from "./BentoSection";
import ListingsSection from "./ListingsSection";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

export default function HomeContent() {
  const heroRef = useRef<HTMLElement>(null);
  const whyRef = useRef<HTMLElement>(null);

  const { scrollYProgress: pageScroll } = useScroll();
  const heroScrollProgress = useTransform(pageScroll, [0, 0.2], [0, 1]);

  const { scrollYProgress } = useScroll({
    target: whyRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="relative w-full bg-[#f9f8f6]">
      <SiteHeader />
      <Hero sectionRef={heroRef} scrollYProgress={heroScrollProgress} />
      <WhyDiamond sectionRef={whyRef} scrollYProgress={scrollYProgress} />
      <BentoSection />
      <ListingsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
