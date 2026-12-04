"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowDown,
  Ban,
  CheckCircle2,
  ChevronRight,
  FileWarning,
  Lock,
  MonitorOff,
  TerminalSquare,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import {
  EndpointDeviceGraphic,
  IntelligenceCoreHubSvg,
} from "./XdrEndpointVisuals";
import {
  ENFORCEMENT_ACTIONS,
  ENDPOINT_SOURCES,
  ENGINE_STAGES,
  type EnforcementActionItem,
} from "./xdrArchitectureData";

function renderEnforcementIcon(key: EnforcementActionItem["iconKey"]) {
  const cls = "w-4 h-4 text-[#F47721]";
  switch (key) {
    case "block":
      return <Ban className={cls} aria-hidden="true" />;
    case "isolate":
      return <MonitorOff className={cls} aria-hidden="true" />;
    case "terminate":
      return <TerminalSquare className={cls} aria-hidden="true" />;
    case "quarantine":
      return <FileWarning className={cls} aria-hidden="true" />;
    case "policy":
      return <Lock className={cls} aria-hidden="true" />;
  }
}

export function XdrArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { amount: 0.18 });

  const [activeStageIdx, setActiveStageIdx] = useState<number>(1);
  const [userPaused, setUserPaused] = useState<boolean>(false);

  // Sequential active-stage cycle while visible in viewport
  useEffect(() => {
    if (!inView || prefersReducedMotion || userPaused) return;
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % ENGINE_STAGES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [inView, prefersReducedMotion, userPaused]);

  const animateStreams = inView && !prefersReducedMotion;
  const activeEngine = ENGINE_STAGES[activeStageIdx] ?? ENGINE_STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="net-xdr-architecture"
      aria-labelledby="net-xdr-architecture-heading"
      className="relative w-full overflow-hidden border-t border-[#E6E2DA] bg-gradient-to-b from-[#FAF8F4] via-[#FCFBF8] to-[#F5F1E9] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-[#16191F]"
    >
      {/* Subtle Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,25,31,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,25,31,0.035) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 88% 75% at 50% 48%, #000 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 75% at 50% 48%, #000 45%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Clean Editorial Header — No Pill Clutter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E4DFD6]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5 font-manrope text-xs font-bold tracking-[0.14em] uppercase text-[#5D6572]">
              <span className="text-[#16191F]">Netcradus</span>
              <span className="h-3 w-px bg-[#D4CFC5]" aria-hidden="true" />
              <span className="text-[#F47721]">NET XDR</span>
            </div>
            <h2
              id="net-xdr-architecture-heading"
              className="font-manrope text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.025em] text-[#16191F]"
            >
              NET <span className="text-[#F47721]">XDR</span> Architecture
            </h2>
          </div>

          <p className="font-manrope text-sm sm:text-[15px] text-[#5D6572] max-w-md leading-relaxed">
            Continuous telemetry ingestion, behavioral correlation, and
            automated containment across endpoints, workloads, and identities.
          </p>
        </div>

        {/* ── ARCHITECTURE ECOSYSTEM GRID (LG+: UNIFIED HORIZONTAL FLOW) ── */}
        <div className="lg:grid lg:grid-cols-[248px_68px_minmax(0,1fr)_80px_248px] xl:grid-cols-[264px_76px_minmax(0,1fr)_92px_264px] items-stretch">
          {/* 1. ENDPOINT ECOSYSTEM — LEFT */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-2.5"
          >
            <div className="flex items-center justify-between px-1 mb-0.5">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#16191F]">
                01 · Endpoint Ecosystem
              </span>
              <span className="w-2 h-2 rounded-full bg-[#F47721]" aria-hidden="true" />
            </div>

            <div className="flex flex-col justify-between gap-2.5 flex-1">
              {ENDPOINT_SOURCES.map((source, idx) => (
                <motion.div
                  key={source.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group relative rounded-2xl bg-white/95 border border-[#E3DFD6] hover:border-[#F47721]/55 px-3.5 py-2.5 flex items-center gap-3 shadow-[0_8px_22px_-16px_rgba(17,19,24,0.12)] transition-all duration-200"
                >
                  <EndpointDeviceGraphic kind={source.iconKey} />
                  <div className="min-w-0 flex-1">
                    <div className="font-manrope text-xs font-bold text-[#16191F] leading-snug">
                      {source.title}
                    </div>
                    <div className="font-manrope text-[11px] text-[#646D7A] leading-snug">
                      {source.detail}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#F47721]/60 group-hover:bg-[#F47721] shrink-0 transition-colors"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* SVG TELEMETRY STREAMS: ENDPOINTS -> INTELLIGENCE CORE */}
          <div className="hidden lg:block relative">
            <svg
              viewBox="0 0 76 100"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {[13, 31, 50, 69, 87].map((yPos, idx) => (
                <g key={idx}>
                  <path
                    d={`M 0 ${yPos} C 38 ${yPos}, 34 50, 74 50`}
                    stroke="#E2DDD3"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                  <motion.path
                    d={`M 0 ${yPos} C 38 ${yPos}, 34 50, 74 50`}
                    stroke="#F47721"
                    strokeOpacity="0.82"
                    strokeWidth="1.8"
                    strokeDasharray="6 10"
                    vectorEffect="non-scaling-stroke"
                    animate={
                      animateStreams ? { strokeDashoffset: [32, 0] } : undefined
                    }
                    transition={{
                      duration: 1.4,
                      delay: idx * 0.14,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </g>
              ))}
            </svg>

            <ChevronRight
              className="w-4 h-4 text-[#F47721] absolute -right-1 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Mobile/Tablet Vertical Connector */}
          <div aria-hidden="true" className="flex lg:hidden flex-col items-center py-3">
            <div className="h-5 w-px bg-[#F47721]/60" />
            <span className="rounded-full bg-[#16191F] border border-[#F47721]/50 px-3 py-1 font-mono text-[10px] text-white flex items-center gap-1.5">
              <ArrowDown className="w-3 h-3 text-[#F47721]" />
              <span>Telemetry Streams</span>
            </span>
            <div className="h-5 w-px bg-[#F47721]/60" />
          </div>

          {/* 2. NET XDR INTELLIGENCE CORE — MONUMENTAL CENTERPIECE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setUserPaused(true)}
            onMouseLeave={() => setUserPaused(false)}
            className="relative rounded-[26px] bg-gradient-to-b from-[#171B24] via-[#0E1118] to-[#080A0F] border border-[#2C313D] shadow-[0_32px_72px_-22px_rgba(17,19,24,0.62)] p-5 sm:p-6 flex flex-col justify-between overflow-hidden text-white"
          >
            {/* Subtle Ambient Orange Core Illumination */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[240px] rounded-full bg-[#F47721]/14 blur-[85px]"
            />

            {/* Top Core Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F47721]">
                  02 · NET XDR Intelligence Core
                </span>
                <h3 className="font-manrope text-base sm:text-lg font-bold tracking-tight text-white mt-0.5">
                  Autonomous Signal Processing Fabric
                </h3>
              </div>
              <span className="rounded-full border border-[#F47721]/40 bg-[#F47721]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FDBA74]">
                ACTIVE STAGE 0{activeStageIdx + 1}
              </span>
            </div>

            {/* Connected Processing Node Circuit Track */}
            <div className="relative z-10 my-4">
              {/* Circuit Bus Line Behind Nodes */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-6 right-6 top-6 h-[2px] bg-white/10"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[#F47721]/40 via-[#F47721] to-[#F47721]/40"
                  animate={{
                    width: `${((activeStageIdx + 1) / ENGINE_STAGES.length) * 100}%`,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 relative">
                {ENGINE_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIdx;
                  const isPassed = idx <= activeStageIdx;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setActiveStageIdx(idx);
                        setUserPaused(true);
                      }}
                      className={cn(
                        "group flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 rounded-xl px-2.5 py-2 sm:py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
                        isActive
                          ? "bg-white/[0.06] sm:bg-transparent"
                          : "hover:bg-white/[0.04] sm:hover:bg-transparent"
                      )}
                    >
                      {/* Circular Signal Node */}
                      <span
                        className={cn(
                          "relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 shrink-0",
                          isActive
                            ? "bg-[#F47721] border-[#FFD0AA] text-white shadow-[0_0_24px_rgba(244,119,33,0.65)] scale-105"
                            : isPassed
                            ? "bg-[#1A1F29] border-[#F47721]/65 text-[#FDBA74]"
                            : "bg-[#131720] border-white/20 text-white/60 group-hover:border-[#F47721]/50"
                        )}
                      >
                        {stage.step}
                      </span>

                      <span
                        className={cn(
                          "font-manrope text-[11px] font-semibold leading-tight transition-colors text-left sm:text-center",
                          isActive
                            ? "text-white"
                            : isPassed
                            ? "text-white/85"
                            : "text-white/55"
                        )}
                      >
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Central Layered Netcradus Shield Hub + Signal Drop Traces */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3">
              <IntelligenceCoreHubSvg animate={animateStreams} />

              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F47721]/35 bg-[#F47721]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FDBA74]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  <span>STAGE {activeEngine.step} PROCESSING</span>
                </div>
                <h4 className="font-manrope text-base sm:text-lg font-bold text-white">
                  {activeEngine.title}
                </h4>
                <p className="font-manrope text-xs sm:text-[13px] text-white/75 leading-relaxed">
                  {activeEngine.detail}
                </p>
              </div>
            </div>
          </motion.div>

          {/* SVG BRANCHING CHANNELS: CORE -> BENIGN GREEN / MALICIOUS RED */}
          <div className="hidden lg:block relative">
            <svg
              viewBox="0 0 92 100"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Benign Green Curve */}
              <path
                d="M 0 36 C 42 36, 42 22, 90 22"
                stroke="#BBF7D0"
                strokeWidth="2.4"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d="M 0 36 C 42 36, 42 22, 90 22"
                stroke="#16A34A"
                strokeWidth="2.2"
                strokeDasharray="6 9"
                vectorEffect="non-scaling-stroke"
                animate={
                  animateStreams ? { strokeDashoffset: [30, 0] } : undefined
                }
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Malicious Red Curve */}
              <path
                d="M 0 64 C 42 64, 42 78, 90 78"
                stroke="#FECACA"
                strokeWidth="2.4"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d="M 0 64 C 42 64, 42 78, 90 78"
                stroke="#DC2626"
                strokeWidth="2.2"
                strokeDasharray="6 9"
                vectorEffect="non-scaling-stroke"
                animate={
                  animateStreams ? { strokeDashoffset: [30, 0] } : undefined
                }
                transition={{ duration: 1.25, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            <ChevronRight
              className="w-4 h-4 text-[#16A34A] absolute -right-1 top-[22%] -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <ChevronRight
              className="w-4 h-4 text-[#DC2626] absolute -right-1 top-[78%] -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Mobile/Tablet Decision Split Indicator */}
          <div aria-hidden="true" className="flex lg:hidden flex-col items-center py-3">
            <div className="h-5 w-px bg-[#D5D1C8]" />
            <span className="rounded-full bg-white border border-[#DFDBD2] px-3 py-1 font-mono text-[10px] text-[#5D6572]">
              Detection Decision Split
            </span>
          </div>

          {/* 3. INTELLIGENT DETECTION OUTCOMES — RIGHT */}
          <div className="flex flex-col justify-between gap-4 py-1">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#16191F]">
                03 · Detection Outcomes
              </span>
            </div>

            {/* BENIGN ENDPOINT — GREEN PATHWAY */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex-1 rounded-2xl border-2 border-[#16A34A]/35 bg-gradient-to-br from-[#F0FDF4] via-white to-[#ECFDF5] p-4 sm:p-5 flex flex-col justify-between shadow-[0_14px_32px_-18px_rgba(22,163,74,0.22)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Benign Path</span>
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shadow-[0_0_10px_rgba(22,163,74,0.65)]" />
              </div>

              <div className="my-3">
                <h4 className="font-manrope text-base font-bold text-[#14532D]">
                  Benign Endpoint
                </h4>
                <p className="font-manrope text-sm font-semibold text-[#15803D] mt-0.5">
                  Allow and Monitor
                </p>
              </div>

              <p className="font-manrope text-xs text-[#3F624D] leading-relaxed">
                Verified endpoints continue normal operations under passive
                behavioral baseline monitoring.
              </p>
            </motion.div>

            {/* MALICIOUS ENDPOINT — RED PATHWAY */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex-1 rounded-2xl border-2 border-[#DC2626]/45 bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFF1F2] p-4 sm:p-5 flex flex-col justify-between shadow-[0_14px_32px_-18px_rgba(220,38,38,0.24)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  <Ban className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Malicious Path</span>
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.65)]" />
              </div>

              <div className="my-3">
                <h4 className="font-manrope text-base font-bold text-[#7F1D1D]">
                  Malicious Endpoint
                </h4>
                <p className="font-manrope text-sm font-semibold text-[#B91C1C] mt-0.5">
                  Detect, Block and Isolate
                </p>
              </div>

              <p className="font-manrope text-xs text-[#7A3B3B] leading-relaxed">
                Confirmed threat indicators dispatch straight into automated
                containment and enforcement below.
              </p>
            </motion.div>
          </div>
        </div>

        {/* DEDICATED CONDUIT SVG: MALICIOUS ENDPOINT -> SECURITY RESPONSE PIPELINE */}
        <div aria-hidden="true" className="hidden lg:block h-12 relative">
          <svg
            viewBox="0 0 1200 48"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="maliciousToEnforcement" x1="1080" y1="0" x2="600" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#F47721" />
              </linearGradient>
            </defs>
            <path
              d="M 1085 0 L 1085 18 Q 1085 26 1077 26 L 608 26 Q 600 26 600 34 L 600 46"
              stroke="#FECACA"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d="M 1085 0 L 1085 18 Q 1085 26 1077 26 L 608 26 Q 600 26 600 34 L 600 46"
              stroke="url(#maliciousToEnforcement)"
              strokeWidth="2.4"
              strokeDasharray="7 9"
              vectorEffect="non-scaling-stroke"
              animate={
                animateStreams ? { strokeDashoffset: [32, 0] } : undefined
              }
              transition={{ duration: 1.35, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16191F] border border-[#DC2626]/55 px-3 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>Automated Threat Dispatch → Enforcement Pipeline</span>
          </div>
        </div>

        {/* Mobile/Tablet Vertical Threat Dispatch Indicator */}
        <div aria-hidden="true" className="flex lg:hidden flex-col items-center py-3">
          <div className="h-4 w-px bg-[#DC2626]/65" />
          <span className="rounded-full bg-[#B91C1C] px-3 py-1 font-mono text-[10px] font-semibold text-white flex items-center gap-1.5">
            <ArrowDown className="w-3 h-3" />
            <span>Malicious Response Dispatch</span>
          </span>
          <div className="h-4 w-px bg-[#F47721]/65" />
        </div>

        {/* 4. SECURITY RESPONSE AND ENFORCEMENT — INTEGRATED BOTTOM PIPELINE */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl bg-gradient-to-r from-[#13161E] via-[#191E29] to-[#13161E] border border-[#2C313D] p-5 sm:p-6 text-white shadow-[0_24px_54px_-22px_rgba(17,19,24,0.48)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F47721] shadow-[0_0_8px_#F47721]" />
              <h3 className="font-manrope text-sm sm:text-base font-bold text-white">
                04 · Security Response &amp; Enforcement Pipeline
              </h3>
            </div>
            <span className="font-mono text-[10.5px] text-white/60 uppercase tracking-wider">
              Triggered by Malicious Endpoint Path
            </span>
          </div>

          <div className="relative">
            {/* Continuous Animated Execution Rail */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-8 right-8 top-6 h-[2px] bg-white/10"
            >
              {animateStreams && (
                <motion.div
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#F47721] to-transparent"
                  animate={{ x: ["-40%", "240%"] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 relative">
              {ENFORCEMENT_ACTIONS.map((action, idx) => (
                <div
                  key={action.id}
                  className="group relative rounded-xl border border-white/10 bg-[#1B202B]/90 hover:border-[#F47721]/60 hover:bg-[#212735] p-3.5 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#12151C] border border-[#F47721]/40 flex items-center justify-center shrink-0">
                      {renderEnforcementIcon(action.iconKey)}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#F47721]/85">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="font-manrope text-xs font-bold leading-snug text-white">
                    {action.title}
                  </div>
                  <div className="font-manrope text-[11px] text-white/65 leading-snug mt-1">
                    {action.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default XdrArchitectureSection;
