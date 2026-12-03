"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play, X, ShieldCheck } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function AcisHero() {
  const prefersReducedMotion = useReducedMotion();
  const [overviewOpen, setOverviewOpen] = useState(false);

  // Close overview modal on Escape key
  useEffect(() => {
    if (!overviewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOverviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overviewOpen]);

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
        className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#040811] text-white pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-0"
      >
        {/* ── 1. Deep Midnight Navy Base & Subtle Electric-Blue Atmosphere ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 76% 48%, rgba(14, 116, 224, 0.24) 0%, rgba(10, 44, 96, 0.16) 42%, rgba(4, 8, 17, 0.98) 78%), linear-gradient(125deg, #03060E 0%, #050C1B 48%, #040811 100%)",
          }}
        />

        {/* Soft Electric-Blue Ambient Breathing Glow Behind Robotic Globe */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.45, 0.72, 0.45], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[-6%] lg:right-[2%] top-[18%] lg:top-[14%] w-[420px] sm:w-[540px] lg:w-[640px] h-[420px] sm:h-[540px] lg:h-[640px] rounded-full bg-[#1D8CF8]/20 blur-[110px]"
        />

        {/* ── 2. Right-Side Blurred Robotic Hand Holding Glowing Digital Globe ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-end"
        >
          {/* Mobile & Tablet subtle top-right / centered-right atmospheric image */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, -8, 0] }
            }
            transition={{
              opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative w-full md:w-[78%] lg:w-[58%] xl:w-[54%] h-full min-h-[540px] flex items-center justify-end"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.92) 92%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.92) 92%, transparent 100%)",
            }}
          >
            <Image
              src="/images/products/acis-robotic-globe.jpg"
              alt="Robotic hand holding a glowing electric-blue digital cybersecurity globe"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-[center_22%] md:object-center blur-[1.5px] sm:blur-[2px] brightness-[0.96] contrast-[1.08] mix-blend-screen opacity-55 md:opacity-85 lg:opacity-95"
            />
          </motion.div>
        </div>

        {/* ── 3. Dark Midnight-Navy Readability Gradient Overlay Behind Left Text ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #040811 0%, rgba(4, 8, 17, 0.94) 34%, rgba(4, 8, 17, 0.65) 54%, rgba(4, 8, 17, 0.14) 76%, transparent 100%), linear-gradient(180deg, rgba(4, 8, 17, 0.55) 0%, transparent 18%, transparent 82%, #040811 100%)",
          }}
        />

        {/* Subtle Dark Atmospheric Framing on Narrow Screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#040811]/55 md:bg-transparent"
        />

        {/* ── 4. Left Editorial Hero Content ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-24">
          <div className="max-w-2xl lg:max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 sm:gap-3 mb-7 sm:mb-8"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#F47721] shadow-[0_0_10px_rgba(244,119,33,0.85)] shrink-0"
              />
              <span className="font-manrope text-[10px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#C7D0DC] leading-snug">
                ACIS™ <span className="text-white/40 mx-1 sm:mx-1.5">|</span> AUTONOMOUS CYBER IMMUNE SYSTEM
              </span>
              <span
                aria-hidden="true"
                className="hidden md:block h-px w-24 lg:w-32 bg-gradient-to-r from-white/25 to-transparent shrink-0"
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
                className="font-editorial font-normal tracking-[-0.02em] leading-[1.03] text-[clamp(2.55rem,4.55vw,4.55rem)] select-none"
              >
                <span className="block text-[#F5F7FA]">Autonomous</span>
                <span className="block text-[#BFC8D6] md:whitespace-nowrap">
                  Cyber Immune{" "}
                  <em className="italic text-[#E5EBF3] font-normal">System</em>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-manrope mt-7 sm:mt-8 text-sm sm:text-base lg:text-[17px] text-[#CBD5E1]/90 leading-[1.68] font-normal max-w-[460px]"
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
                  "border border-[#F47721]/85 bg-[#0A1120]/80 backdrop-blur-md",
                  "shadow-[0_0_26px_rgba(244,119,33,0.22)] hover:shadow-[0_0_36px_rgba(244,119,33,0.42)]",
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
                onClick={() => setOverviewOpen(true)}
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

      {/* ── Watch Overview Modal (Clean Enterprise Architecture Summary) ── */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            key="acis-overview-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-[#02050B]/80 backdrop-blur-md"
            onClick={() => setOverviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="ACIS Architecture Overview"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#080F1E] p-6 sm:p-8 text-white shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setOverviewOpen(false)}
                aria-label="Close Overview"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[#7CB9FF]">
                  <ShieldCheck className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                  <span>ACIS™ PLATFORM OVERVIEW</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-white">
                  Autonomous Cyber Immune System
                </h3>

                <p className="font-manrope text-sm sm:text-[15px] text-[#B8C4D4] leading-relaxed">
                  Modeled on adaptive biological immunity, ACIS™ continuously correlates endpoint, identity, and network telemetry to isolate anomalous behaviour and neutralise emerging threats before lateral spread occurs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {[
                    {
                      title: "Self-Defending",
                      desc: "Behavioral baselining identifies deviations across distributed workloads.",
                    },
                    {
                      title: "Self-Healing",
                      desc: "Autonomous containment playbooks isolate compromised nodes safely.",
                    },
                    {
                      title: "Continuous Shield",
                      desc: "Unified visibility engineered for sovereign enterprise infrastructure.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5"
                    >
                      <div className="font-manrope text-xs font-semibold text-white">
                        {item.title}
                      </div>
                      <p className="font-manrope text-xs text-[#94A3B8] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex items-center justify-between gap-4 border-t border-white/10">
                  <span className="font-manrope text-xs text-[#94A3B8]">
                    Speak with Netcradus engineering for an enterprise walkthrough.
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F47721] hover:bg-[#E06512] px-5 py-2.5 text-xs font-semibold text-white transition-colors shrink-0"
                  >
                    <span>Request Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AcisHero;
