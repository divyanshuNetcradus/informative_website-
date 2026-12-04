"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import {
  AcisVideoModal,
  type AcisVideoModalHandle,
} from "@/components/sections/acis/AcisVideoModal";

export function AcisHero() {
  const prefersReducedMotion = useReducedMotion();
  const videoModalRef = useRef<AcisVideoModalHandle>(null);

  const scrollToArchitecture = () => {
    const target = document.getElementById("acis-architecture");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section
        aria-label="ACIS Autonomous Cyber Immune System Hero"
        className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#0B0C0E] text-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:py-0"
      >
        {/* ── 1. Clean Deep Charcoal Base with Subtle Warm Ivory / Restrained Slate Depth ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 52% 62% at 73% 52%, rgba(45, 78, 118, 0.14) 0%, rgba(18, 22, 28, 0.45) 48%, #0B0C0E 82%), radial-gradient(circle at 18% 45%, rgba(244, 119, 33, 0.045) 0%, transparent 48%), linear-gradient(135deg, #090A0C 0%, #0E1014 55%, #090A0C 100%)",
          }}
        />

        {/* Subtle Atmospheric Framing Behind the Globe (No Harsh Neon Bloom) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-[8%] xl:right-[10%] top-[16%] w-[440px] h-[440px] rounded-full bg-[#3B6D9C]/[0.08] blur-[95px]"
        />

        {/* ── 2. Right-Side Crisp Robotic Hand & Restrained Digital Globe Visual ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[76px] bottom-0 flex items-center justify-end lg:px-6 xl:px-10"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -6, 0] }
            }
            transition={{
              opacity: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative w-full md:w-[68%] lg:w-[49%] xl:w-[46%] h-[78dvh] sm:h-[82dvh] lg:h-[calc(100dvh-96px)] max-h-[820px] flex items-center justify-center lg:mr-[2%] xl:mr-[4%]"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 78% at 52% 49%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 68%, rgba(0,0,0,0.22) 88%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 68% 78% at 52% 49%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 68%, rgba(0,0,0,0.22) 88%, transparent 100%)",
            }}
          >
            <Image
              src="/images/products/acis-robotic-globe.jpg"
              alt="Robotic hand holding a glowing digital cybersecurity intelligence globe"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 48vw"
              className="object-contain object-center opacity-35 sm:opacity-45 md:opacity-75 lg:opacity-95 transition-[filter] duration-500"
              style={{
                filter:
                  "saturate(0.56) contrast(1.13) brightness(0.93) sepia(0.06)",
              }}
            />

            {/* Soft Edge Feathered Gradient for Seamless Perimeter Integration */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(11,12,14,0.85) 0%, rgba(11,12,14,0.18) 22%, transparent 45%, transparent 82%, rgba(11,12,14,0.72) 100%), linear-gradient(180deg, rgba(11,12,14,0.55) 0%, transparent 14%, transparent 80%, #0B0C0E 100%)",
              }}
            />
          </motion.div>
        </div>

        {/* ── 3. Clean Left-Side Text Readability Gradient (Leaves Right Hand Bright & Sharp) ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0B0C0E 0%, rgba(11, 12, 14, 0.94) 36%, rgba(11, 12, 14, 0.55) 50%, transparent 66%)",
          }}
        />

        {/* Narrow Viewport Readability Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0B0C0E]/50 md:bg-transparent"
        />

        {/* ── 4. Left Editorial Hero Content ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-24">
          <div className="max-w-xl lg:max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 sm:gap-3 mb-7 sm:mb-8"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#F47721] shadow-[0_0_8px_rgba(244,119,33,0.7)] shrink-0"
              />
              <span className="font-manrope text-[10px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#D6D0C6] leading-snug">
                ACIS™ <span className="text-white/35 mx-1 sm:mx-1.5">|</span> AUTONOMOUS CYBER IMMUNE SYSTEM
              </span>
              <span
                aria-hidden="true"
                className="hidden md:block h-px w-20 lg:w-28 bg-gradient-to-r from-[#F4F0E8]/25 to-transparent shrink-0"
              />
            </motion.div>

            {/* Headline with Left Vertical Orange Accent Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-5 sm:pl-7"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#F47721] via-[#F47721]/80 to-[#F47721]/20"
              />

              <h1
                aria-label="Autonomous Cyber Immune System"
                className="font-editorial font-normal tracking-[-0.02em] leading-[1.03] text-[clamp(2.5rem,4.35vw,4.35rem)] select-none"
              >
                <span className="block text-[#FFFFFF]">Autonomous</span>
                <span className="block text-[#DDD7CD] md:whitespace-nowrap">
                  Cyber Immune{" "}
                  <em className="italic text-[#F4F0E8] font-normal">System</em>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-manrope mt-7 sm:mt-8 text-sm sm:text-base lg:text-[17px] text-[#CFCAC2] leading-[1.68] font-normal max-w-[460px]"
            >
              Self-defending. Self-healing. Always one step ahead.
              <br className="hidden sm:inline" /> ACIS™ ensures continuous protection in an evolving threat landscape.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 sm:mt-10 flex flex-wrap items-center gap-6 sm:gap-7"
            >
              <button
                type="button"
                onClick={scrollToArchitecture}
                className={cn(
                  "group font-manrope inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white cursor-pointer",
                  "border border-[#F47721]/85 bg-[#141518]/85 backdrop-blur-md",
                  "shadow-[0_0_22px_rgba(244,119,33,0.18)] hover:shadow-[0_0_30px_rgba(244,119,33,0.34)]",
                  "hover:bg-[#F47721]/15 hover:border-[#F47721] transition-all duration-300",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]"
                )}
              >
                <span>Explore ACIS</span>
                <ArrowRight
                  className="w-4 h-4 text-[#F47721] group-hover:translate-x-0.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => videoModalRef.current?.open()}
                className="group font-manrope inline-flex items-center gap-3 text-sm font-medium text-[#D6DFEA] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-full pr-2"
              >
                <span className="w-10 h-10 rounded-full border border-white/25 bg-white/[0.04] backdrop-blur-sm flex items-center justify-center group-hover:border-white/55 group-hover:bg-white/10 transition-all duration-250">
                  <Play
                    className="w-3.5 h-3.5 fill-white text-white ml-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span>Watch Overview</span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ACIS Product Overview Video Lightbox Modal ── */}
      <AcisVideoModal
        ref={videoModalRef}
        videoSrc="/videos/ACIS_Live_Network_Defense_Final.mp4"
        title="ACIS Live Network Defense Overview Video"
      />
    </>
  );
}

export default AcisHero;
