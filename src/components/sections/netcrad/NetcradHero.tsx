"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const NetcradHeroScene = dynamic(
  () => import("./NetcradHeroScene").then((m) => m.NetcradHeroScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[radial-gradient(ellipse_62%_55%_at_74%_78%,rgba(220,38,38,0.22),transparent_70%)] bg-black"
      />
    ),
  }
);

export function NetcradHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="NETCRAD Intelligent Security Audit"
      className="relative min-h-[calc(100dvh-5rem)] w-full overflow-hidden bg-black text-white"
    >
      {/* Full-bleed 3D Cybersecurity Infrastructure Environment (Lower & Right Composition) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <NetcradHeroScene reducedMotion={prefersReducedMotion} />
      </div>

      {/* Seamless Pure Black Vignettes Preserving Reference Upper-Left Minimal Space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.88) 32%, rgba(0,0,0,0.28) 64%, rgba(0,0,0,0.08) 100%), linear-gradient(90deg, #000000 0%, rgba(0,0,0,0.72) 34%, rgba(0,0,0,0.12) 66%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Left-Aligned Editorial Typography Block (Replicating CyberSafePoint Proportions) */}
      <div className="relative z-20 mx-auto flex min-h-[calc(100dvh-5rem)] max-w-7xl flex-col justify-start px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="max-w-2xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721] sm:text-xs"
          >
            NETCRAD | INTELLIGENT SECURITY AUDIT
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-manrope tracking-[-0.025em]"
          >
            <span className="block text-[clamp(1.95rem,3.6vw,3.15rem)] font-light leading-[1.12] text-[#B4B9C4]">
              Discovering Hidden Risks.
            </span>
            <span className="mt-1 block text-[clamp(2.05rem,3.8vw,3.3rem)] font-semibold leading-[1.12] text-white">
              Securing Your Digital Infrastructure.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-lg font-manrope text-sm font-normal leading-[1.68] text-[#9CA3AF] sm:text-[15.5px]"
          >
            Identify vulnerabilities, uncover security gaps and strengthen your
            digital assets with intelligent security auditing.
          </motion.p>

          {/* White Pill-Shaped Primary CTA + Complementary Action */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#about-netcrad"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-white px-7 py-3 font-manrope text-[11.5px] font-bold uppercase tracking-[0.14em] text-black shadow-[0_10px_30px_rgba(255,255,255,0.14)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#F3F4F6]"
            >
              Explore NETCRAD
            </a>

            <Link
              href="/contact?product=netcrad"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/25 bg-black/50 px-7 py-3 font-manrope text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-all duration-200 hover:border-[#F47721]/70 hover:bg-white/10"
            >
              Request a Demo
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
