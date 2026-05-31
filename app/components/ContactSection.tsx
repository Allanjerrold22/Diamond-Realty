"use client";

import { useState, type FormEvent } from "react";
import {
  EnvelopeSimple,
  InstagramLogo,
  FacebookLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const CONTACT = {
  email: "hello@diamondrealty.com",
  phone: "+1 (555) 123-4567",
  address:
    "123 Diamond Avenue, Suite 200, Riverside District, Los Angeles, CA 90001, United States",
} as const;

const SOCIAL = [
  { label: "Instagram", href: "#", Icon: InstagramLogo },
  { label: "Facebook", href: "#", Icon: FacebookLogo },
  { label: "LinkedIn", href: "#", Icon: LinkedinLogo },
  { label: "X", href: "#", Icon: XLogo },
] as const;

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[13px] font-medium text-[#141414]"
    >
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-transparent bg-[#f3f2ef] px-4 py-3.5 text-[15px] text-[#141414] outline-none transition-[box-shadow,border-color] placeholder:text-[#9a9a9a] focus:border-[#e4e2de] focus:bg-white focus:shadow-[0_0_0_3px_rgba(194,70,7,0.08)]";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative w-full bg-[#f9f8f6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease }}
          className="overflow-hidden rounded-3xl border border-[#e4e2de] bg-white shadow-[0_8px_40px_rgba(0,0,0,0.05)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr]">
            {/* Left — contact info */}
            <div className="border-b border-[#e4e2de] p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b6b6b]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c24607]" />
                Contact
              </p>
              <h2 className="mt-3 text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#141414] sm:text-[2.25rem]">
                Get in{" "}
                <span className="serif-gradient inline">touch</span>
              </h2>

              <dl className="mt-10 space-y-7">
                <div>
                  <dt className="text-[13px] font-medium text-[#6b6b6b]">Email</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-[15px] font-medium text-[#141414] transition-colors hover:text-[#c24607]"
                    >
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-medium text-[#6b6b6b]">Phone</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${CONTACT.phone.replace(/\D/g, "")}`}
                      className="text-[15px] font-medium text-[#141414] transition-colors hover:text-[#c24607]"
                    >
                      {CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-medium text-[#6b6b6b]">Address</dt>
                  <dd className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-[#141414]">
                    {CONTACT.address}
                  </dd>
                </div>
              </dl>

              <div className="mt-10">
                <p className="text-[13px] font-medium text-[#6b6b6b]">Follow us</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {SOCIAL.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white transition-opacity hover:opacity-80"
                    >
                      <Icon size={18} weight="fill" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="p-8 sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c24607]/10 text-[#c24607]">
                    <EnvelopeSimple size={22} weight="duotone" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#141414]">
                    Message sent
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6b6b6b]">
                    Thanks for reaching out. Our team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="contact-name">Your Name</FieldLabel>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="contact-email">Email address</FieldLabel>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="Your email address"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      placeholder="Write something...."
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#141414] px-6 py-3.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-85"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
