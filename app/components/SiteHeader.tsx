"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { List, X } from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

const SCROLL_THRESHOLD = 64;

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#why" },
  { label: "Listings", href: "#listings" },
  { label: "Contact", href: "#contact" },
] as const;

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > SCROLL_THRESHOLD);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header
        className={
          scrolled || menuOpen
            ? "fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
            : "absolute inset-x-0 top-0 z-50"
        }
      >
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{
            opacity: 1,
            y: 0,
            borderRadius: scrolled || menuOpen ? 20 : 0,
            paddingTop: scrolled || menuOpen ? 14 : 24,
            paddingBottom: scrolled || menuOpen ? 14 : 24,
            paddingLeft: 24,
            paddingRight: 24,
            maxWidth: scrolled || menuOpen ? "56rem" : "80rem",
            boxShadow:
              scrolled || menuOpen
                ? "0 8px 40px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.6) inset"
                : "0 0 0 rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              scrolled || menuOpen
                ? "linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(220,220,220,0.55) 50%, rgba(240,240,240,0.65) 100%)"
                : "transparent",
            backdropFilter:
              scrolled || menuOpen ? "blur(16px) saturate(1.4)" : "blur(0px)",
            WebkitBackdropFilter:
              scrolled || menuOpen ? "blur(16px) saturate(1.4)" : "blur(0px)",
            border:
              scrolled || menuOpen
                ? "1px solid rgba(255,255,255,0.55)"
                : "1px solid transparent",
          }}
          className="mx-auto flex w-full items-center justify-between sm:px-10"
        >
          <a href="#" aria-label="Diamond Realty home" className="shrink-0">
            <Image
              src="/Assest/DR-LOGO-Black.svg"
              alt="Diamond Realty"
              width={44}
              height={44}
              priority
              className="h-10 w-auto"
            />
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#4a4a4a] md:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                className="transition-colors hover:text-[#141414]"
                href={href}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+10000000000"
              className="hidden rounded-full bg-[#141414] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-opacity hover:opacity-80 md:inline-flex"
            >
              Get started
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#141414] transition-colors hover:bg-black/5 md:hidden"
            >
              {menuOpen ? (
                <X size={22} weight="bold" />
              ) : (
                <List size={22} weight="bold" />
              )}
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] md:hidden"
              onClick={closeMenu}
            />

            <motion.nav
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-[5.5rem] z-50 overflow-hidden rounded-2xl border border-white/55 md:hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,240,0.9) 100%)",
                backdropFilter: "blur(20px) saturate(1.4)",
                WebkitBackdropFilter: "blur(20px) saturate(1.4)",
                boxShadow:
                  "0 8px 40px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.6) inset",
              }}
            >
              <ul className="flex flex-col p-2">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#141414] transition-colors hover:bg-black/[0.04]"
                    >
                      {label}
                    </a>
                    {i < NAV_LINKS.length - 1 ? (
                      <div className="mx-4 border-b border-[#e4e2de]/80" />
                    ) : null}
                  </li>
                ))}
              </ul>
              <div className="border-t border-[#e4e2de]/80 p-3">
                <a
                  href="tel:+10000000000"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center rounded-xl bg-[#141414] px-5 py-3 text-[13px] font-semibold text-white transition-opacity hover:opacity-85"
                >
                  Get started
                </a>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
