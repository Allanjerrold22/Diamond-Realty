import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";

const FOOTER_LINKS = {
  menu: [
    { label: "Home", href: "#" },
    { label: "Listings", href: "#listings" },
    { label: "About Us", href: "#why" },
  ],
  others: [
    { label: "Our Services", href: "#bento" },
    { label: "Contact", href: "#contact" },
    { label: "Our Story", href: "#why" },
  ],
} as const;

export default function SiteFooter() {
  return (
    <footer className="relative w-full bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-10 sm:py-20">
        {/* Top row — logo + CTA */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link
              href="#"
              aria-label="Diamond Realty home"
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/Assest/DR-LOGO-White.svg"
                alt=""
                width={48}
                height={48}
                className="h-11 w-auto"
              />
              <span className="font-accent text-xl italic tracking-tight text-white sm:text-[1.35rem]">
                Diamond Realty
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              123 Diamond Avenue, Suite 200
              <br />
              Riverside District
              <br />
              Los Angeles, CA 90001
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit shrink-0 items-center justify-center bg-white px-6 py-3 text-[13px] font-semibold text-[#141414] transition-opacity hover:opacity-90"
          >
            Free Consultation
          </a>
        </div>

        {/* Link columns */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 lg:max-w-3xl lg:ml-auto">
          <div>
            <h3 className="font-accent text-lg italic text-white/90">Contact</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center gap-2.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <Phone size={16} weight="regular" />
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@diamondrealty.com"
                  className="inline-flex items-center gap-2.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <EnvelopeSimple size={16} weight="regular" />
                  hello@diamondrealty.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-lg italic text-white/90">Menu</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.menu.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-lg italic text-white/90">Others</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.others.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            Diamond Realty All Rights Reserved {new Date().getFullYear()}©
          </p>
          <div className="flex flex-wrap gap-6">
            <a
              href="#"
              className="text-xs text-white/40 transition-colors hover:text-white/70"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-white/40 transition-colors hover:text-white/70"
            >
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
