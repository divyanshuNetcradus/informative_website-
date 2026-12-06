"use client";

import dynamic from "next/dynamic";
import { Geist } from "next/font/google";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const NetcradHeroScene = dynamic(
  () => import("./NetcradHeroScene").then((m) => m.NetcradHeroScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[radial-gradient(ellipse_55%_48%_at_72%_78%,rgba(195,20,12,0.22),transparent_70%)] bg-black"
      />
    ),
  }
);

export function NetcradHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="NETCRAD Cybersecurity Audit Hero"
      className="relative min-h-[calc(100dvh-5rem)] w-full overflow-hidden bg-black text-white"
    >
      {/* Full-bleed 3D Dark Architectural Landscape + Glowing Red Monolith + Particles (Bottom & Right) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <NetcradHeroScene reducedMotion={prefersReducedMotion} />
      </div>

      {/* Pure Black Asymmetric Vignettes Matching Reference Negative Space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.92) 34%, rgba(0,0,0,0.32) 64%, rgba(0,0,0,0) 100%), linear-gradient(90deg, #000000 0%, rgba(0,0,0,0.75) 32%, rgba(0,0,0,0.12) 66%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Left-Aligned Minimal Typography & White Pill CTA (CyberSafePoint Composition) */}
      <div
        className={cn(
          geistSans.className,
          "relative z-20 mx-auto flex min-h-[calc(100dvh-5rem)] max-w-7xl flex-col justify-start px-5 pt-14 pb-28 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24"
        )}
      >
        <div className="max-w-[850px]">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-left"
          >
            {/* Introductory heading */}
            <span className="block text-[25px] font-normal leading-[1.2] tracking-[-0.8px] text-[#A8A8A8] sm:text-[32px] lg:text-[40px] lg:tracking-[-1.2px]">
              See Beyond the Surface
            </span>
            {/* Main heading */}
            <span className="mt-2.5 block max-w-[850px] text-[34px] font-semibold leading-[1.12] tracking-[-1.2px] text-white sm:mt-3 sm:text-[44px] sm:tracking-[-1.6px] lg:text-[56px] lg:tracking-[-2px]">
              Audit Your Security. Strengthen Your Defences.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-[620px] text-[15.5px] font-normal leading-[1.6] text-[#A3A3A3] sm:mt-6 sm:text-[18px] lg:text-[18.5px]"
          >
            Gain a clearer view of your security posture, identify potential gaps
            and bring greater confidence to your cybersecurity audit process with
            NETCRAD.
          </motion.p>

          {/* Supporting Product Tagline */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-[13.5px] font-medium leading-[1.5] tracking-[0px] text-[#E5E5E5] sm:mt-5 sm:text-[15.5px]"
          >
            Discover the Gaps. Strengthen the Defence.
          </motion.p>

          {/* White Pill-Shaped CTA Button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-9"
          >
            <a
              href="#about-netcrad"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.8px] text-black shadow-[0_10px_28px_rgba(255,255,255,0.12)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#F3F4F6] sm:text-[13.5px]"
            >
              EXPLORE NETCRAD
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
