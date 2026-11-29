"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { ECOSYSTEM_CAPABILITIES } from "./ecosystem/ecosystemData";

export function OurSecurityEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_CAPABILITIES[0].id);
  const activeCapability =
    ECOSYSTEM_CAPABILITIES.find((c) => c.id === activeId) || ECOSYSTEM_CAPABILITIES[0];

  return (
    <section
      ref={sectionRef}
      id="security-ecosystem"
      aria-label="Our Security Ecosystem"
      className="w-full bg-[#F7F3EB] text-[#171717] py-20 sm:py-28 lg:py-36 border-t border-b border-[#E4DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-28 lg:space-y-32">
        {/* ── 1. Main Asymmetric Split Composition ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* LEFT SIDE: Editorial Typography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#6B655C]">
              Our Security Ecosystem
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] xl:text-[54px] font-bold tracking-tight text-[#0F172A] leading-[1.08]">
              One Ecosystem.{" "}
              <span className="block mt-1">
                Every Layer of{" "}
                <span className="text-[#F47721]">Defence.</span>
              </span>
            </h2>

            <div className="w-14 h-[2px] bg-[#F47721]" />

            <p className="text-lg sm:text-xl font-medium text-[#171717] leading-snug">
              Cyber threats don&apos;t operate in isolation. Your security
              shouldn&apos;t either.
            </p>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-md">
              Netcradus brings together security operations, behavioural telemetry,
              proactive vulnerability testing, and automated response into a
              single enterprise architecture.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#171717] text-white text-sm font-medium hover:bg-[#F47721] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB]"
              >
                <span>Explore Solutions</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/products/acis"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#F47721] transition-colors duration-200"
              >
                <span>Discover ACIS™</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Realistic Enterprise SOC Photography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E8E2D6] shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
              <Image
                src="/images/technology/soc-enterprise-photo.jpg"
                alt="Cybersecurity analysts monitoring enterprise systems inside a modern Netcradus Security Operations Centre"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>

        {/* ── 2. Interactive Cybersecurity Capability Showcase (Asymmetric Two-Column Layout) ── */}
        <div className="pt-16 sm:pt-20 border-t border-[#DED7C9]">
          {/* Section Sub-Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#6B655C]">
                Security Capabilities
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
                Seven Integrated{" "}
                <span className="text-[#F47721]">Disciplines.</span>
              </h3>
            </div>

            <div className="font-mono text-xs tracking-[0.18em] text-[#6B655C]">
              <span className="text-[#0F172A] font-semibold">{activeCapability.number}</span>
              <span> / 07</span>
            </div>
          </div>

          {/* Asymmetric 2-Column Interactive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
            {/* LEFT COLUMN: Selectable Capabilities (01 - 07) */}
            <div
              className="lg:col-span-5 order-2 lg:order-1 border-t border-b border-[#DED7C9] divide-y divide-[#E3DDD0]"
              aria-label="Netcradus Security Capabilities"
            >
              {ECOSYSTEM_CAPABILITIES.map((cap) => {
                const isActive = cap.id === activeId;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => setActiveId(cap.id)}
                    onFocus={() => setActiveId(cap.id)}
                    className={cn(
                      "group relative w-full text-left py-4 sm:py-5 px-4 sm:px-5 flex items-center justify-between gap-4 transition-colors duration-250 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F47721]",
                      isActive ? "bg-white/85" : "hover:bg-[#EFE9DC]/65"
                    )}
                  >
                    {/* Subtle Orange Active Indicator */}
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "capability-active-indicator"}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#F47721]"
                      />
                    )}

                    <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={cn(
                          "font-mono text-base sm:text-lg font-semibold tracking-tight shrink-0 transition-colors duration-200",
                          isActive
                            ? "text-[#F47721]"
                            : "text-[#948E82] group-hover:text-[#0F172A]"
                        )}
                      >
                        {cap.number}
                      </span>

                      <span
                        className={cn(
                          "text-base sm:text-[17px] leading-snug tracking-tight transition-all duration-200",
                          isActive
                            ? "font-semibold text-[#0F172A] translate-x-1"
                            : "font-medium text-[#3F3D39] group-hover:text-[#0F172A] group-hover:translate-x-1"
                        )}
                      >
                        {cap.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={cn(
                        "w-4 h-4 shrink-0 transition-all duration-200",
                        isActive
                          ? "text-[#F47721] opacity-100 translate-x-0"
                          : "text-[#8A8479] opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Dynamic Visual Showcase with Mix of Image Sizes & Negative Space */}
            <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-28 space-y-6 sm:space-y-8">
              {/* Primary Large Photographic Panel */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DFD7C8] bg-[#E8E2D6] shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCapability.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? {} : { opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={activeCapability.image}
                      alt={activeCapability.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Asymmetric Editorial Detail Row: Active Copy + Secondary Cropped Detail Frame */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Left Editorial Description with Generous Negative Space */}
                <div className="sm:col-span-8 pt-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCapability.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-[2px] bg-[#F47721]" />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F47721]">
                          Capability {activeCapability.number}
                        </span>
                      </div>

                      <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] leading-snug">
                        {activeCapability.title}
                      </h4>

                      <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg">
                        {activeCapability.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Smaller Secondary Architectural Detail Frame */}
                <div className="hidden sm:block sm:col-span-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DFD7C8] bg-[#E8E2D6] shadow-sm">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`detail-${activeCapability.id}`}
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? {} : { opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={activeCapability.image}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="220px"
                          className={cn(
                            "object-cover scale-150",
                            activeCapability.detailPosition
                          )}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurSecurityEcosystem;
