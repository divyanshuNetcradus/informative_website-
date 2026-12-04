"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  Globe2,
  Lock,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { VpnPhoneMockup } from "./vpn/VpnPhoneMockup";
import { VpnPrivacyControlSection } from "./vpn/VpnPrivacyControlSection";

export function VpnHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const heroContainerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
  });

  // Scroll-triggered parallax layers
  const bgGridY = useTransform(smoothScroll, [0, 1], [0, 90]);
  const bigTextY = useTransform(smoothScroll, [0, 1], [0, 65]);
  const phoneParallaxY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const phoneTiltDeg = useTransform(smoothScroll, [0, 1], [0, 4.5]);
  const chipLeftY = useTransform(smoothScroll, [0, 1], [0, -72]);
  const chipRightY = useTransform(smoothScroll, [0, 1], [0, -36]);

  return (
    <div className="min-h-screen bg-[#070B09] text-white overflow-x-clip">
      {/* ── CINEMATIC FUTURISTIC HERO FOLD ── */}
      <section
        id="vpn-home"
        ref={heroContainerRef}
        aria-label="Futuristic VPN Hero Section"
        className="relative min-h-[100dvh] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 64% 68% at 72% 46%, rgba(34, 92, 54, 0.36) 0%, rgba(11, 23, 16, 0.9) 48%, #070B09 88%)",
        }}
      >
        {/* Parallax Fine Dark Forest Architectural Grid */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: bgGridY }}
          className="pointer-events-none absolute inset-[-10%] opacity-55"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(166,245,143,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(166,245,143,0.06) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
              maskImage:
                "radial-gradient(ellipse 75% 75% at 62% 50%, black 35%, transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 75% at 62% 50%, black 35%, transparent 90%)",
            }}
          />
        </motion.div>

        {/* Ambient Glowing Forest Emerald Aura Behind Smartphone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[18%] w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] rounded-full bg-[#4ADE80]/15 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ── LEFT COLUMN: Eyebrow, Bold Headline, Description & CTAs ── */}
          <div className="lg:col-span-5 space-y-6 z-20">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#A6F58F]/30 bg-[#102016]/85 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#A6F58F] shadow-[0_0_10px_#A6F58F]" />
              <span className="font-manrope text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C7FAC0]">
                ZERO-TRUST ENCRYPTED TUNNEL
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-manrope font-bold tracking-[-0.03em] leading-[1.03] text-[clamp(2.6rem,4.5vw,4.35rem)] text-white"
            >
              Private Speed{" "}
              <span className="block bg-gradient-to-r from-[#C8FDBB] via-[#9AF285] to-[#68D970] bg-clip-text text-transparent">
                Without Borders.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-manrope text-base sm:text-[17px] leading-[1.68] text-white/70 max-w-md"
            >
              Protect every packet across multi-region encrypted nodes with
              sub-millisecond routing overhead, zero traffic logging, and
              always-on leak isolation.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact?product=vpn"
                className="group inline-flex items-center gap-2 rounded-full bg-[#A6F58F] hover:bg-[#C0FCA8] px-7 py-3.5 font-manrope text-sm font-bold text-[#07120A] shadow-[0_14px_34px_-8px_rgba(166,245,143,0.45)] transition-all hover:scale-[1.02]"
              >
                <span>Get Started</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:border-[#A6F58F]/60 hover:bg-white/[0.08] px-7 py-3.5 font-manrope text-sm font-semibold text-white backdrop-blur-md transition-all"
              >
                <span>Explore Features</span>
              </a>
            </motion.div>
          </div>

          {/* ── CENTER-RIGHT STAGE: Oversized "FAST VPN" Typography + Tilted Interactive Smartphone ── */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[500px] sm:min-h-[580px]">
            {/* BACK LAYER: Bold Light-Green "FAST" + White "VPN" Oversized Backdrop Typography */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: bigTextY }}
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none overflow-visible"
            >
              <div className="font-manrope font-black tracking-[0.03em] leading-[0.84] text-[clamp(5.4rem,22vw,13.6rem)] lg:text-[clamp(8.6rem,13.2vw,13.6rem)] text-[#B8F7A6] opacity-95 -translate-y-8 sm:-translate-y-12">
                FAST
              </div>
              <div className="self-end pr-2 sm:pr-6 lg:pr-0 -mt-3 sm:-mt-5 font-manrope font-extrabold tracking-[-0.03em] leading-[0.9] text-[clamp(2.8rem,5.4vw,5.4rem)] text-white/95">
                VPN
              </div>
            </motion.div>

            {/* MIDDLE LAYER: Scroll-Floating & Gently Tilted Interactive Smartphone */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, -10, 0], scale: 1 }
              }
              transition={{
                opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
              }}
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: phoneParallaxY, rotateZ: phoneTiltDeg }
              }
              className="relative z-20"
            >
              <VpnPhoneMockup />
            </motion.div>

            {/* FOREGROUND DEPTH ACCENT: Thin Editorial Wireframe Outline of "FAST" Overlapping Phone Edge */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: bigTextY }}
              className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center select-none"
            >
              <div
                className="font-manrope font-black tracking-[0.03em] leading-[0.84] text-[clamp(5.4rem,22vw,13.6rem)] lg:text-[clamp(8.6rem,13.2vw,13.6rem)] -translate-y-8 sm:-translate-y-12"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.2px rgba(255,255,255,0.22)",
                }}
              >
                FAST
              </div>
              <div className="invisible self-end pr-2 sm:pr-6 lg:pr-0 -mt-3 sm:-mt-5 font-manrope font-extrabold tracking-[-0.03em] leading-[0.9] text-[clamp(2.8rem,5.4vw,5.4rem)]">
                VPN
              </div>
            </motion.div>

            {/* Subtle Floating UI Telemetry Element 1 (Top-Left of Stage) */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: chipLeftY }}
              className="hidden sm:flex absolute left-0 lg:left-2 top-[9%] z-30 items-center gap-2.5 rounded-2xl border border-white/15 bg-[#0D1611]/85 backdrop-blur-md px-3.5 py-2.5 shadow-xl"
            >
              <span className="w-8 h-8 rounded-xl bg-[#A6F58F]/15 border border-[#A6F58F]/35 flex items-center justify-center text-[#A6F58F]">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="font-manrope text-[10px] uppercase tracking-[0.12em] text-white/55">
                  CIPHER SUITE
                </div>
                <div className="font-manrope text-xs font-semibold text-white">
                  AES-256 · WireGuard
                </div>
              </div>
            </motion.div>

            {/* Subtle Floating UI Telemetry Element 2 (Bottom-Left of Phone Stage) */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: chipRightY }}
              className="hidden sm:flex absolute left-2 lg:left-6 bottom-[12%] z-30 items-center gap-2.5 rounded-2xl border border-[#A6F58F]/25 bg-[#0E1913]/85 backdrop-blur-md px-3.5 py-2.5 shadow-xl"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#A6F58F] shadow-[0_0_12px_#A6F58F]" />
              <div>
                <div className="font-manrope text-[10px] uppercase tracking-[0.12em] text-white/55">
                  TUNNEL INTEGRITY
                </div>
                <div className="font-manrope text-xs font-semibold text-[#C8FDBB]">
                  Zero-Log Verified · 105+ Nodes
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── "YOUR PRIVACY, IN CONTROL." INTERACTIVE FEATURES SECTION (#features) ── */}
      <VpnPrivacyControlSection />

      <section
        id="servers"
        className="border-t border-white/[0.08] bg-[#070B09] py-20 px-5 sm:px-8 lg:px-12"
      >
        <div
          id="pricing"
          className="max-w-7xl mx-auto rounded-3xl border border-[#A6F58F]/25 bg-gradient-to-br from-[#102016] via-[#0B140E] to-[#080C09] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 font-manrope text-[11px] font-bold tracking-[0.2em] uppercase text-[#A6F58F]">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>GLOBAL MESH & PRICING</span>
            </div>
            <h2 className="font-manrope text-3xl sm:text-4xl font-bold text-white">
              Deploy encrypted VPN tunnels across your entire workforce.
            </h2>
            <p className="font-manrope text-sm sm:text-base text-white/70">
              Speak with Netcradus specialists for tailored enterprise seating, dedicated gateways, and deployment planning.
            </p>
          </div>

          <Link
            href="/contact?product=vpn"
            className="inline-flex items-center gap-2 rounded-full bg-[#A6F58F] hover:bg-[#C0FCA8] px-7 py-3.5 font-manrope text-sm font-bold text-[#07120A] shrink-0 transition-all"
          >
            <span>Request Enterprise Access</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default VpnHeroSection;
