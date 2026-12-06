"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CountryFlag, type CountryCode } from "@/components/common/CountryFlag";
import { ContactForm } from "@/components/forms/ContactForm";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DIRECT_CONTACT_DETAILS = [
  {
    id: "phone",
    label: "CALL US",
    value: "+44 7463358081",
    href: "tel:+447463358081",
    icon: Phone,
  },
  {
    id: "email",
    label: "EMAIL US",
    value: "info@netcradus.com",
    href: "mailto:info@netcradus.com",
    icon: Mail,
  },
] as const;

const HERO_OFFICES: {
  country: CountryCode;
  title: string;
  location: string;
}[] = [
  { country: "uk", title: "UK Headquarters", location: "Leicester, UK" },
  { country: "usa", title: "US Office", location: "Dover, USA" },
  { country: "india", title: "India Node", location: "Noida, India" },
];

/**
 * Full-width split-screen Contact Us hero with corporate glass-wall office
 * backdrop, direct contact channels, and floating enterprise inquiry panel.
 */
export function ContactHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Contact Netcradus"
      className="relative w-full overflow-hidden bg-[#111318] text-white"
    >
      {/* Realistic corporate glass-wall office background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/technology/soc-enterprise-photo.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95 brightness-[0.94] contrast-[1.04]"
        />
        {/* Balanced charcoal readability scrim preserving architectural depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(17,19,24,0.78) 0%, rgba(17,19,24,0.56) 46%, rgba(17,19,24,0.34) 100%)",
          }}
        />
        {/* Localized soft contrast cushion behind left-column copy */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 58% 72% at 22% 52%, rgba(17,19,24,0.42) 0%, transparent 72%), linear-gradient(180deg, rgba(17,19,24,0.28) 0%, transparent 22%, transparent 82%, rgba(17,19,24,0.48) 100%)",
          }}
        />
      </div>

      {/* Main Split-Screen Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-9 sm:pb-12 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ── LEFT COLUMN: Hero Copy & Direct Contact Channels ── */}
          <div className="lg:col-span-6 space-y-5 lg:pt-2 lg:pr-4">
            <MotionWrapper variant="slideUp" duration={0.55}>
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span
                  className="h-2 w-2 rounded-full bg-[#FF7700] shadow-[0_0_8px_rgba(244,119,33,0.65)]"
                  aria-hidden="true"
                />
                <span className="font-manrope text-[11px] font-medium uppercase tracking-[0.2em] text-[#D6D0C6]">
                  Contact Netcradus
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-px w-16 bg-gradient-to-r from-[#F4F0E8]/25 to-transparent"
                />
              </div>

              <div className="relative pl-5 sm:pl-6">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#FF7700] via-[#FF7700]/80 to-[#FF7700]/20"
                />
                <h1 className="font-editorial font-normal tracking-[-0.02em] leading-[1.03] text-[clamp(2.35rem,4.05vw,3.85rem)]">
                  <span className="block text-white">Let&apos;s Build a More</span>
                  <span className="block text-[#DDD7CD]">
                    Secure Digital{" "}
                    <em className="italic font-normal text-[#F4F0E8]">
                      Future.
                    </em>
                  </span>
                </h1>
              </div>

              <p className="mt-4 max-w-[500px] font-manrope text-sm sm:text-base lg:text-[15.5px] leading-[1.62] text-[#CFCAC2]">
                Connect with Netcradus for advanced cybersecurity solutions,
                security consulting and enterprise technology services. Our
                experts are ready to understand your challenges and help you
                move forward with confidence.
              </p>
            </MotionWrapper>

            {/* Three Clean Contact Information Blocks */}
            <div className="space-y-3 pt-2 border-t border-white/12 max-w-lg">
              {DIRECT_CONTACT_DETAILS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      delay: prefersReducedMotion ? 0 : 0.12 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-start gap-4 pt-3 first:pt-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#1B2027]/85 text-[#FF7700]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 space-y-0.5">
                      <div className="font-manrope text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                        {item.label}
                      </div>
                      <a
                        href={item.href}
                        className="font-manrope block text-sm sm:text-[15px] font-medium text-white hover:text-[#FF7700] transition-colors duration-150 break-words focus:outline-none focus-visible:underline"
                      >
                        {item.value}
                      </a>
                    </div>
                  </motion.div>
                );
              })}

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 pt-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#1B2027]/85 text-[#FF7700]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="min-w-0 space-y-1.5">
                  <div className="font-manrope text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    VISIT OUR OFFICES
                  </div>
                  <a
                    href="#global-offices"
                    className="group block space-y-1.5 focus:outline-none focus-visible:underline"
                  >
                    {HERO_OFFICES.map((office) => (
                      <div
                        key={office.country}
                        className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-manrope text-sm text-white/95"
                      >
                        <CountryFlag
                          country={office.country}
                          className="h-[14px] w-[21px] rounded-[2px] border border-white/20 shadow-2xs shrink-0"
                        />
                        <span className="font-medium text-white group-hover:text-[#FF7700] transition-colors duration-150">
                          {office.title}
                        </span>
                        <span className="text-white/40" aria-hidden="true">
                          &middot;
                        </span>
                        <span className="text-white/80">{office.location}</span>
                      </div>
                    ))}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Floating White Contact Form Panel ── */}
          <div className="lg:col-span-6">
            <MotionWrapper variant="slideUp" delay={0.1} duration={0.6}>
              <ContactForm />
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactHeroSection;
