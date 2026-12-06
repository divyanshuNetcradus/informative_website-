"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PANELS = [
  {
    id: "mission",
    index: "01",
    eyebrow: "OUR MISSION",
    heading: "Our Mission",
    description:
      "To empower organisations with intelligent, secure, and future-proof technology solutions, enabling growth without boundaries.",
    imageSrc: "/images/about/mission-3d.jpg",
    imageAlt:
      "Minimalist 3D frosted-glass concentric target with obsidian core, luminous orange focal sphere, and precision arrow",
    ctaLabel: "Our Pillars",
    ctaHref: "#about-pillars",
  },
  {
    id: "vision",
    index: "02",
    eyebrow: "OUR VISION",
    heading: "Our Vision",
    description:
      "To pioneer the next generation of autonomous defense through ACIS, making world-class protection the baseline for every enterprise.",
    imageSrc: "/images/about/vision-3d.jpg",
    imageAlt:
      "Minimalist 3D frosted-glass and titanium cybersecurity shield hovering above an architectural white pedestal",
    ctaLabel: "Discover ACIS",
    ctaHref: "/products/acis",
  },
] as const;

export function AboutMissionVision() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const subtleImageParallax = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <section
      ref={sectionRef}
      id="about-mission-vision"
      aria-labelledby="mission-vision-heading"
      className="relative w-full overflow-hidden border-t border-[#DCE5F0] bg-[#E5EDF6] py-16 sm:py-20 lg:py-24"
    >
      {/* Atmospheric Mist & Diffused Cool-Blue Studio Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 48% at 15% 18%, rgba(255, 255, 255, 0.78) 0%, transparent 68%), radial-gradient(ellipse 68% 54% at 86% 24%, rgba(196, 214, 236, 0.85) 0%, transparent 70%), radial-gradient(ellipse 64% 46% at 50% 56%, rgba(238, 244, 252, 0.9) 0%, transparent 72%), linear-gradient(180deg, #F4F7FB 0%, #E1E9F4 42%, #D9E4F1 76%, #F3F6FB 100%)",
        }}
      />

      {/* Soft Architectural Top & Bottom Edge Transitions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 to-transparent"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Centered Editorial Header Over Mist ── */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.24em] text-[#FF7700]">
              OUR PURPOSE
            </p>
          </div>

          <h2
            id="mission-vision-heading"
            className="mt-3.5 font-manrope text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08]"
          >
            Mission &amp; <span className="text-[#FF7700]">Vision</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-base sm:text-[17.5px] text-[#4E5C70] leading-relaxed">
            Guided by a clear purpose. Driven by a greater vision.
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-[2.5px] w-16 rounded-full bg-gradient-to-r from-[#FF7700] to-[#FFB36B]"
          />
        </motion.header>

        {/* ── Side-by-Side Sculptural Frosted Studio Panels ── */}
        <div className="mt-11 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PANELS.map((panel, idx) => (
            <motion.article
              key={panel.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex min-h-[420px] sm:min-h-[455px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/85 bg-[#E3ECF7] p-6 sm:p-8 shadow-[0_24px_56px_-22px_rgba(17,24,39,0.16),0_4px_14px_-4px_rgba(37,99,235,0.08)] ring-1 ring-[#C6D6EA]/75 transition-transform duration-300 ease-out hover:-translate-y-1"
            >
              {/* Full-Bleed Integrated 3D Studio Render Layer */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: subtleImageParallax }}
                className="pointer-events-none absolute inset-x-0 bottom-[-4%] top-[22%] z-0 will-change-transform"
              >
                <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <Image
                    src={panel.imageSrc}
                    alt={panel.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover object-center"
                  />
                </div>
              </motion.div>

              {/* Seamless Top Studio Mist Veil Blending Typography Zone Into Artwork */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[52%] z-[1] bg-gradient-to-b from-[#E7EFF8] via-[#E5EDF7]/92 to-transparent"
              />

              {/* Subtle Top Specular Glass Rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px z-[2] bg-gradient-to-r from-transparent via-white to-transparent"
              />

              {/* Top Architectural Typography Block */}
              <div className="relative z-10 max-w-md">
                <div className="inline-flex items-center gap-2.5">
                  <span className="font-manrope text-[11px] font-bold tracking-[0.2em] text-[#FF7700]">
                    {panel.index}
                  </span>
                  <span className="h-3 w-px bg-[#111827]/15" aria-hidden="true" />
                  <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#586579]">
                    {panel.eyebrow}
                  </span>
                </div>

                <h3 className="mt-2.5 font-manrope text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[#111827] leading-tight">
                  {panel.heading}
                </h3>

                <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#4C5A6E]">
                  {panel.description}
                </p>
              </div>

              {/* Bottom-Left Crisp Dark Action Pill */}
              <div className="relative z-10 mt-auto pt-8">
                <Link
                  href={panel.ctaHref}
                  className="group/btn inline-flex items-center gap-2.5 rounded-lg bg-[#0B1220] px-5 py-2.5 font-manrope text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(11,18,32,0.42)] transition-all duration-200 hover:bg-[#FF7700] hover:shadow-[0_12px_28px_-6px_rgba(255,119,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>{panel.ctaLabel}</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutMissionVision;
