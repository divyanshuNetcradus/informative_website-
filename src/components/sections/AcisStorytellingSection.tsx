"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Search, Eye, Zap, RefreshCw } from "lucide-react";
import { registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface StorytellingStage {
  id: string;
  eyebrow: string;
  headingPlain: string;
  headingAccent: string;
  description: string;
  tags: string[];
  sectionBg: string;
  isDarkStage: boolean;
  glassPanelClass: string;
  innerTileClass: string;
}

const STAGES: StorytellingStage[] = [
  {
    id: "what-is-acis",
    eyebrow: "WHAT IS ACIS?",
    headingPlain: "What is",
    headingAccent: "ACIS?",
    description:
      "ACIS™ (Autonomous Cyber Immune System) is Netcradus's cybersecurity platform, bringing together security intelligence, threat detection, monitoring and response capabilities.",
    tags: ["Security Intelligence", "Threat Detection", "Monitoring & Response"],
    sectionBg: "bg-[#F4F0E8] text-[#171717]",
    isDarkStage: false,
    glassPanelClass:
      "bg-white/75 border-[#DDD7CA] shadow-[0_24px_70px_-18px_rgba(23,23,23,0.12)]",
    innerTileClass: "bg-[#F8F5EE]/90 border-[#E5DFD3] text-[#171717]",
  },
  {
    id: "intelligent-threat-detection",
    eyebrow: "INTELLIGENT THREAT DETECTION",
    headingPlain: "Intelligent Threat",
    headingAccent: "Detection",
    description:
      "Identify suspicious activities and potential threats across the security environment.",
    tags: ["Behavioral Sensing", "Anomaly Isolation", "Surface Visibility"],
    sectionBg: "bg-[#EEEAE0] text-[#171717]",
    isDarkStage: false,
    glassPanelClass:
      "bg-[#E3DED3]/75 border-[#CBC5B8] shadow-[0_24px_70px_-18px_rgba(23,23,23,0.12)]",
    innerTileClass: "bg-white/75 border-[#D6D0C4] text-[#171717]",
  },
  {
    id: "security-intelligence",
    eyebrow: "SECURITY INTELLIGENCE",
    headingPlain: "Security",
    headingAccent: "Intelligence",
    description:
      "Correlate security information and improve visibility into potential threats.",
    tags: ["Signal Correlation", "Unified Telemetry", "Contextual Clarity"],
    sectionBg: "bg-[#FAF8F4] text-[#171717]",
    isDarkStage: false,
    glassPanelClass:
      "bg-white/90 border-[#E3DDD1] shadow-[0_24px_70px_-18px_rgba(23,23,23,0.10)]",
    innerTileClass: "bg-[#F4F0E8]/85 border-[#E2DCD0] text-[#171717]",
  },
  {
    id: "autonomous-response",
    eyebrow: "AUTONOMOUS RESPONSE",
    headingPlain: "Autonomous",
    headingAccent: "Response",
    description:
      "Support coordinated and automated response workflows to address detected threats.",
    tags: ["Coordinated Action", "Automated Playbooks", "Containment"],
    sectionBg: "bg-[#1A1A1A] text-[#F5F3EE]",
    isDarkStage: true,
    glassPanelClass:
      "bg-white/[0.06] border-white/15 shadow-[0_28px_80px_-18px_rgba(0,0,0,0.55)]",
    innerTileClass: "bg-white/[0.05] border-white/12 text-[#F5F3EE]",
  },
  {
    id: "continuous-cyber-defense",
    eyebrow: "CONTINUOUS CYBER DEFENSE",
    headingPlain: "Continuous Cyber",
    headingAccent: "Defense",
    description:
      "Integrate monitoring, detection and response into a connected cybersecurity ecosystem.",
    tags: ["Continuous Monitoring", "Adaptive Resilience", "Connected Ecosystem"],
    sectionBg: "bg-[#F4F0E8] text-[#171717]",
    isDarkStage: false,
    glassPanelClass:
      "bg-white/80 border-[#DDD7CA] shadow-[0_24px_70px_-18px_rgba(23,23,23,0.12)]",
    innerTileClass: "bg-[#F8F5EE]/95 border-[#E5DFD3] text-[#171717]",
  },
];

/**
 * Animates editorial serif headline words sequentially for the active scroll stage.
 */
function AnimatedStageHeading({
  plain,
  accent,
  isDark,
  reducedMotion,
}: {
  plain: string;
  accent: string;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const plainWords = plain.split(" ");
  const accentWords = accent.split(" ");

  return (
    <h2 className="font-editorial font-normal tracking-[-0.02em] leading-[1.05] text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px]">
      {plainWords.map((word, idx) => (
        <React.Fragment key={`p-${word}-${idx}`}>
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.36,
              delay: reducedMotion ? 0 : idx * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              "inline-block",
              isDark ? "text-[#F5F3EE]" : "text-[#171717]"
            )}
          >
            {word}
          </motion.span>{" "}
        </React.Fragment>
      ))}
      {accentWords.map((word, idx) => (
        <React.Fragment key={`a-${word}-${idx}`}>
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.36,
              delay: reducedMotion ? 0 : (plainWords.length + idx) * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block italic text-[#F47721]"
          >
            {word}
          </motion.span>
          {idx < accentWords.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </h2>
  );
}

/**
 * Persistent frosted-glass visual showcase whose internal composition evolves across the 5 stages.
 */
function StageGlassVisual({
  stageIndex,
  stage,
  reducedMotion,
}: {
  stageIndex: number;
  stage: StorytellingStage;
  reducedMotion: boolean;
}) {
  const isDark = stage.isDarkStage;

  if (stageIndex === 0) {
    return (
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-video w-full overflow-hidden rounded-3xl border border-[#1D2730] bg-[#05090D] shadow-[0_24px_70px_-18px_rgba(23,23,23,0.2)]"
      >
        <Image
          src="/images/acis/continuous-architecture.png"
          alt="ACIS continuous architecture: detect, analyze, respond, prevent, recover, and contain"
          fill
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 42vw, 520px"
          className="object-contain"
        />
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full min-h-[360px] sm:h-[420px] lg:h-[460px] rounded-3xl border backdrop-blur-xl overflow-hidden transition-all duration-700 ease-out p-6 sm:p-8 flex flex-col justify-between gap-4",
        stage.glassPanelClass
      )}
    >
      {/* Subtle Architectural Glass Reflection Highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl transition-colors duration-700",
          isDark ? "bg-white/[0.06]" : "bg-white/75"
        )}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-60"
      />

      {/* Top Glass Header Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F47721]" />
          <span
            className={cn(
              "font-manrope text-[11px] font-semibold tracking-[0.18em] uppercase",
              isDark ? "text-[#D4CFC6]" : "text-[#77736D]"
            )}
          >
            ACIS™ ARCHITECTURE
          </span>
        </div>

        <span
          className={cn(
            "font-manrope text-[11px] font-medium px-3 py-1 rounded-full border transition-colors duration-500",
            isDark
              ? "border-white/15 bg-white/[0.06] text-white/80"
              : "border-[#DAD4C8] bg-white/80 text-[#171717]"
          )}
        >
          {stage.eyebrow}
        </span>
      </div>

      {/* Central Architectural Visual State */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-4">
        <AnimatePresence mode="wait">
          {stageIndex === 0 && (
            <motion.div
              key="vis-what-is-acis"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md space-y-4"
            >
              <div className="flex justify-center">
                <div className="relative w-24 h-24 rounded-full border border-[#F47721]/35 bg-white/90 shadow-sm flex flex-col items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-[#F47721]" aria-hidden="true" />
                  <span className="font-manrope text-[10px] font-bold tracking-[0.18em] text-[#171717] mt-1">
                    ACIS™
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Security Intelligence",
                  "Threat Detection",
                  "Continuous Monitoring",
                  "Automated Response",
                ].map((pillar) => (
                  <div
                    key={pillar}
                    className={cn(
                      "rounded-xl border px-3.5 py-2.5 text-center font-manrope text-xs font-medium",
                      stage.innerTileClass
                    )}
                  >
                    {pillar}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {stageIndex === 1 && (
            <motion.div
              key="vis-threat-detection"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md space-y-3"
            >
              {[
                {
                  label: "Endpoint & Workload Signals",
                  status: "Continuous Inspection",
                  flagged: false,
                },
                {
                  label: "Anomalous Activity Pattern",
                  status: "Suspicious Behaviour Identified",
                  flagged: true,
                },
                {
                  label: "Identity & Network Vectors",
                  status: "Baseline Verified",
                  flagged: false,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className={cn(
                    "rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 backdrop-blur-md transition-colors",
                    row.flagged
                      ? "bg-white/95 border-[#F47721]/50 shadow-[0_8px_24px_rgba(244,119,33,0.08)]"
                      : stage.innerTileClass
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border",
                        row.flagged
                          ? "bg-[#F47721]/10 border-[#F47721]/30 text-[#F47721]"
                          : "bg-[#F4F0E8] border-[#DFD9CC] text-[#77736D]"
                      )}
                    >
                      <Search className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-manrope text-xs sm:text-[13px] font-semibold text-[#171717] truncate">
                        {row.label}
                      </div>
                      <div
                        className={cn(
                          "font-manrope text-[11px] truncate",
                          row.flagged ? "text-[#F47721] font-medium" : "text-[#77736D]"
                        )}
                      >
                        {row.status}
                      </div>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full shrink-0",
                      row.flagged ? "bg-[#F47721]" : "bg-[#B8B2A6]"
                    )}
                  />
                </div>
              ))}
            </motion.div>
          )}

          {stageIndex === 2 && (
            <motion.div
              key="vis-security-intelligence"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md space-y-3"
            >
              <div className="grid grid-cols-3 gap-2.5">
                {["Endpoints", "Cloud", "Identity"].map((layer) => (
                  <div
                    key={layer}
                    className="rounded-xl border border-[#E4DFD4] bg-[#F6F3EC] p-3 text-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#171717]/30 mx-auto mb-2" />
                    <span className="font-manrope text-[11px] font-semibold text-[#171717]">
                      {layer}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <div className="w-px h-5 bg-[#D4CEC2]" />
              </div>
              <div className="rounded-2xl border border-[#DFD9CC] bg-white p-5 shadow-sm flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#F47721]/10 border border-[#F47721]/25 flex items-center justify-center text-[#F47721] shrink-0">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <div className="font-manrope text-sm font-semibold text-[#171717]">
                    Correlated Security Visibility
                  </div>
                  <p className="font-manrope text-xs text-[#77736D]">
                    Unified intelligence connecting signals across every enterprise layer.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {stageIndex === 3 && (
            <motion.div
              key="vis-autonomous-response"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md space-y-3"
            >
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F47721]/15 border border-[#F47721]/40 flex items-center justify-center text-[#F47721] shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-manrope text-xs font-semibold text-white">
                    Automated Response Orchestration
                  </div>
                  <div className="font-manrope text-[11px] text-[#A8A39A]">
                    Coordinated workflows executed upon verified threat detection.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: "Verify Signal", active: false },
                  { label: "Trigger Workflow", active: true },
                  { label: "Contain Threat", active: false },
                ].map((step) => (
                  <div
                    key={step.label}
                    className={cn(
                      "rounded-xl border px-3 py-3 text-center font-manrope text-[11px] font-medium",
                      step.active
                        ? "border-[#F47721]/50 bg-[#F47721]/15 text-white"
                        : "border-white/10 bg-white/[0.04] text-[#C8C3BA]"
                    )}
                  >
                    {step.label}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {stageIndex === 4 && (
            <motion.div
              key="vis-continuous-defense"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md space-y-4"
            >
              <div className="rounded-2xl border border-[#DFD9CC] bg-white/95 p-5 shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full border border-[#F47721]/35 bg-[#F47721]/10 flex items-center justify-center text-[#F47721] shrink-0">
                    <RefreshCw className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-manrope text-sm font-semibold text-[#171717]">
                      Connected Cyber Ecosystem
                    </div>
                    <div className="font-manrope text-xs text-[#77736D]">
                      Monitoring &middot; Detection &middot; Intelligence &middot; Response
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {["Monitor", "Detect", "Respond"].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#E2DCD0] bg-[#FAF8F4] px-3 py-2.5 text-center font-manrope text-xs font-semibold text-[#171717]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Capabilities Tag Bar */}
      <div
        className={cn(
          "relative z-10 pt-4 border-t flex flex-wrap items-center gap-2 transition-colors duration-500",
          isDark ? "border-white/12" : "border-[#DFD9CC]"
        )}
      >
        {stage.tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "font-manrope text-[11px] font-medium px-3 py-1 rounded-full border transition-colors duration-500",
              isDark
                ? "border-white/12 bg-white/[0.04] text-[#D4CFC6]"
                : "border-[#DDD7CA] bg-white/75 text-[#5D5954]"
            )}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AcisStorytellingSection() {
  const prefersReducedMotion = useReducedMotion();
  const pinnedSectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  // Desktop GSAP pinned ScrollTrigger (disabled cleanly on mobile & prefers-reduced-motion)
  useEffect(() => {
    if (prefersReducedMotion || !pinnedSectionRef.current) return;
    registerGsapPlugins();

    const triggerEl = pinnedSectionRef.current;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const st = ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "+=3400",
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${p})`;
          }
          const stageIdx = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
          setActiveStage((prev) => (prev !== stageIdx ? stageIdx : prev));
        },
      });

      return () => {
        st.kill();
      };
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mm.revert();
    };
  }, [prefersReducedMotion]);

  const currentStage = STAGES[activeStage] || STAGES[0];
  const isDark = currentStage.isDarkStage;

  // Reduced-motion calm accessible layout
  if (prefersReducedMotion) {
    return (
      <section
        id="acis-architecture"
        aria-label="ACIS Platform Explanation"
        className="w-full bg-[#F4F0E8] text-[#171717] py-20 px-5 sm:px-8 lg:px-12 space-y-12"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          {STAGES.map((stage, idx) => (
            <div
              key={stage.id}
              className={cn(
                "rounded-3xl p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border",
                stage.isDarkStage
                  ? "bg-[#1A1A1A] text-white border-white/15"
                  : "bg-white/80 text-[#171717] border-[#DED8CC]"
              )}
            >
              <div className="md:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 font-manrope text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F47721]">
                  <span>{stage.eyebrow}</span>
                </div>
                <AnimatedStageHeading
                  plain={stage.headingPlain}
                  accent={stage.headingAccent}
                  isDark={stage.isDarkStage}
                  reducedMotion
                />
                <p
                  className={cn(
                    "font-manrope text-base leading-relaxed",
                    stage.isDarkStage ? "text-[#B8B3AA]" : "text-[#77736D]"
                  )}
                >
                  {stage.description}
                </p>
              </div>
              <div className="md:col-span-6">
                <StageGlassVisual stageIndex={idx} stage={stage} reducedMotion />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div id="acis-architecture">
      {/* ── DESKTOP & TABLET (>= 768px): GSAP Pinned In-Place Storytelling Stage ── */}
      <section
        ref={pinnedSectionRef}
        aria-label="ACIS Interactive Explanation"
        className={cn(
          "hidden md:flex relative w-full min-h-[100dvh] items-center overflow-hidden pt-20 pb-10 transition-colors duration-700 ease-out border-t border-[#E2DCD0]",
          currentStage.sectionBg
        )}
      >
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Animated Text (Only ONE active stage visible at a time) */}
          <div className="col-span-6 pr-2 lg:pr-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5 lg:space-y-6"
              >
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                  <span
                    className={cn(
                      "font-manrope text-xs font-semibold tracking-[0.22em] uppercase transition-colors duration-500",
                      isDark ? "text-[#B8B3AA]" : "text-[#77736D]"
                    )}
                  >
                    {currentStage.eyebrow}
                  </span>
                </div>

                <AnimatedStageHeading
                  plain={currentStage.headingPlain}
                  accent={currentStage.headingAccent}
                  isDark={isDark}
                  reducedMotion={false}
                />

                <div className="w-12 h-[2px] bg-[#F47721]" />

                <p
                  className={cn(
                    "font-manrope text-base lg:text-[18px] leading-[1.7] max-w-xl transition-colors duration-500",
                    isDark ? "text-[#D4CFC6]" : "text-[#5D5954]"
                  )}
                >
                  {currentStage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Persistent Glassmorphism Showcase + Subtle Vertical Progress Rail */}
          <div className="col-span-6 flex items-center gap-5 lg:gap-7">
            <div className="flex-1 min-w-0">
              <StageGlassVisual
                stageIndex={activeStage}
                stage={currentStage}
                reducedMotion={false}
              />
            </div>

            {/* Subtle Vertical Scroll Progress Indicator */}
            <div
              className="hidden lg:flex flex-col items-center gap-3 select-none"
              aria-label="Scroll progress"
            >
              <div
                className={cn(
                  "relative w-[2px] h-40 rounded-full overflow-hidden",
                  isDark ? "bg-white/15" : "bg-[#D8D1C4]"
                )}
              >
                <div
                  ref={progressBarRef}
                  className="absolute inset-x-0 top-0 h-full bg-[#F47721] origin-top will-change-transform"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>
              <div className="flex flex-col gap-2">
                {STAGES.map((stage, idx) => (
                  <span
                    key={stage.id}
                    aria-label={stage.eyebrow}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      idx === activeStage
                        ? "bg-[#F47721] scale-125"
                        : isDark
                          ? "bg-white/25"
                          : "bg-[#C7C0B3]"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE (< 768px): Sequential Non-Pinned Scroll-Triggered Stages ── */}
      <section
        aria-label="ACIS Platform Explanation"
        className="md:hidden w-full bg-[#F4F0E8] text-[#171717]"
      >
        {STAGES.map((stage, idx) => (
          <div
            key={stage.id}
            className={cn(
              "w-full py-14 px-5 border-t transition-colors",
              stage.isDarkStage ? "border-white/10" : "border-[#E2DCD0]",
              stage.sectionBg
            )}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                  <span
                    className={cn(
                      "font-manrope text-[11px] font-semibold tracking-[0.2em] uppercase",
                      stage.isDarkStage ? "text-[#B8B3AA]" : "text-[#77736D]"
                    )}
                  >
                    {stage.eyebrow}
                  </span>
                </div>

                <AnimatedStageHeading
                  plain={stage.headingPlain}
                  accent={stage.headingAccent}
                  isDark={stage.isDarkStage}
                  reducedMotion={false}
                />

                <p
                  className={cn(
                    "font-manrope text-sm leading-relaxed",
                    stage.isDarkStage ? "text-[#D4CFC6]" : "text-[#5D5954]"
                  )}
                >
                  {stage.description}
                </p>
              </div>

              <StageGlassVisual
                stageIndex={idx}
                stage={stage}
                reducedMotion={false}
              />
            </motion.div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default AcisStorytellingSection;
