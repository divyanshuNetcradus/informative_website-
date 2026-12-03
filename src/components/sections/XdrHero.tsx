"use client";

import React from "react";
import Image from "next/image";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export function XdrHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="NET XDR"
      className="relative w-full h-[380px] sm:h-[500px] md:h-[620px] lg:h-[calc(100dvh-5rem)] lg:min-h-[600px] lg:max-h-[820px] overflow-hidden bg-[#0A0806]"
    >
      {/* Original Laptop Typing Background Photograph Preserved Intact */}
      <Image
        src="/images/products/xdr-laptop-bg.jpg"
        alt="Hands typing on a laptop in warm low-key lighting"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Balanced Soft Radial Vignette for Crisp Centered Typography Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 50%, rgba(8, 7, 6, 0.58) 0%, rgba(8, 7, 6, 0.28) 62%, rgba(8, 7, 6, 0.12) 100%)",
        }}
      />

      {/* Centered NET XDR Heading & Subtle Tagline */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center">
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            spaceGrotesk.className,
            "text-[clamp(2.35rem,5vw,4.25rem)] font-semibold uppercase leading-none tracking-[0.18em] text-[#F1F5F9] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)] select-none"
          )}
        >
          NET XDR
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: prefersReducedMotion ? 0 : 0.16,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={cn(
            plusJakarta.className,
            "mt-3.5 text-xs font-medium tracking-[0.08em] text-[#CBD5E1] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:mt-4 sm:text-sm lg:text-[16px]"
          )}
        >
          Intelligent Threat Detection. Unified Cyber Defense.
        </motion.p>
      </div>
    </section>
  );
}

export default XdrHero;
