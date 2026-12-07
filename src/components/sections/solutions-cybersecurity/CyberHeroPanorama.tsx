"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CyberHeroPanorama() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Netcradus Cybersecurity Solutions Hero"
      className="relative w-full overflow-hidden bg-white border-b border-slate-200/80 min-h-[calc(100vh-81px)] min-h-[calc(100dvh-81px)] flex items-center justify-center"
    >
      {/* Existing Panoramic Skyline, Globe & Padlock Background */}
      <Image
        src="/images/solutions/cybersecurity-hero-bg.jpg"
        alt="Global enterprise skyline and network cybersecurity padlock backdrop"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center select-none pointer-events-none"
      />

      {/* Subtle 20% White Overlay for Clean Text Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/20"
      />

      {/* Refined Centered Hero Typography & Actions */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col items-center text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F28A32]" />
          <span className="font-manrope text-[11px] font-semibold tracking-[0.16em] uppercase text-[#172536]">
            NETCRADUS CYBERSECURITY SOLUTIONS
          </span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-manrope font-semibold tracking-[-0.5px] leading-[1.15] text-[30px] md:text-[36px] lg:text-[50px] text-[#172536]"
        >
          Resilient Cyber Defence
          <br />
          Across Every Enterprise
          <br />
          Perimeter
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-6 font-manrope font-medium text-base sm:text-[18px] leading-[1.6] text-[#475569] max-w-[620px]"
        >
          Unifying endpoint telemetry, multi-layered network protection, and
          autonomous operations into one sovereign security architecture.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4"
        >
          <Link
            href="#layered-defense"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#172536] hover:bg-[#1E3148] px-4 sm:px-7 py-2.5 sm:py-3 font-manrope text-xs sm:text-sm font-medium text-white whitespace-nowrap transition-colors"
          >
            <span>Explore Architecture</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F28A32]" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/95 hover:border-[#F28A32]/70 px-4 sm:px-7 py-2.5 sm:py-3 font-manrope text-xs sm:text-sm font-medium text-[#172536] whitespace-nowrap transition-colors"
          >
            <span>Speak With Architects</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
