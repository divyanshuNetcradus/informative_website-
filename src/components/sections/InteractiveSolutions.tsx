"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import {
  Shield,
  Server,
  Brain,
  Lock,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Layers,
  Sparkles,
} from "lucide-react";

interface SolutionItem {
  name: string;
  slug: string;
  shortDesc: string;
}

interface SolutionCategory {
  id: string;
  number: string;
  title: string;
  headlineWord1: string;
  headlineWord2: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  solutions: SolutionItem[];
  lifecycleStage: string;
  metric: string;
  visualImage: string;
  telemetryStatus: string;
  latencyMetric: string;
  workflowStages: string[];
}

const CATEGORIES: SolutionCategory[] = [
  {
    id: "core-defence",
    number: "01",
    title: "CORE DEFENCE",
    headlineWord1: "CORE",
    headlineWord2: "DEFENCE",
    subtitle: "Real-Time Protection & 24/7 Threat Response",
    description:
      "Proactive enterprise defence, round-the-clock security operations, and real-time threat intelligence engineered to neutralise attacks before impact.",
    icon: Shield,
    lifecycleStage: "THREAT IDENTIFICATION",
    metric: "99.9% Autonomous Mitigation",
    visualImage: "/images/solutions/core-defence.webp",
    telemetryStatus: "24/7 SOC Telemetry",
    latencyMetric: "< 1.2s Real-Time",
    workflowStages: [
      "TELEMETRY INGESTION",
      "THREAT IDENTIFICATION",
      "BEHAVIORAL CORRELATION",
      "AUTONOMOUS CONTAINMENT",
    ],
    solutions: [
      {
        name: "Cybersecurity",
        slug: "cybersecurity",
        shortDesc:
          "End-to-end protective architecture across endpoints and enterprise vectors.",
      },
      {
        name: "Managed SOC",
        slug: "managed-soc",
        shortDesc:
          "Continuous 24/7 security monitoring, triage, and rapid incident response.",
      },
    ],
  },
  {
    id: "infrastructure",
    number: "02",
    title: "INFRASTRUCTURE",
    headlineWord1: "INFRA",
    headlineWord2: "STRUCTURE",
    subtitle: "Zero-Trust Perimeter & Cloud Workload Security",
    description:
      "Resilient network micro-segmentation, multi-cloud workload protection, and unified zero-trust architecture built for distributed environments.",
    icon: Server,
    lifecycleStage: "PERIMETER RESILIENCE",
    metric: "< 15min Multi-Cloud MTTD",
    visualImage: "/images/solutions/infrastructure.webp",
    telemetryStatus: "Zero-Trust Fabric",
    latencyMetric: "99.999% Core SLA",
    workflowStages: [
      "ENCRYPTED MESH ROUTING",
      "MICRO-SEGMENTATION",
      "WORKLOAD ATTESTATION",
      "MULTI-CLOUD ENCLAVE",
    ],
    solutions: [
      {
        name: "Network Security",
        slug: "network-security",
        shortDesc:
          "Next-gen firewalling, encrypted mesh routing, and traffic inspection.",
      },
      {
        name: "Cloud Security",
        slug: "cloud-security",
        shortDesc:
          "CSPM, workload posture protection, and container runtime defence.",
      },
    ],
  },
  {
    id: "intelligent-security",
    number: "03",
    title: "INTELLIGENT SECURITY",
    headlineWord1: "INTELLIGENT",
    headlineWord2: "SECURITY",
    subtitle: "AI-Driven Telemetry & Identity Verification",
    description:
      "Adaptive behavioral machine learning models, identity governance, and continuous risk-based authentication that halts lateral movements.",
    icon: Brain,
    lifecycleStage: "BEHAVIORAL CORRELATION",
    metric: "Sub-Second Anomaly Isolation",
    visualImage: "/images/solutions/intelligent-security.webp",
    telemetryStatus: "Cognitive AI Engine",
    latencyMetric: "< 12ms Neural Detect",
    workflowStages: [
      "NEURAL ANOMALY DETECT",
      "IDENTITY VERIFICATION",
      "BEHAVIORAL RISK SCORE",
      "ADAPTIVE ZERO-TRUST",
    ],
    solutions: [
      {
        name: "AI Security",
        slug: "ai-security",
        shortDesc:
          "Autonomous machine learning models defending against zero-day exploits.",
      },
      {
        name: "Identity & Access Management",
        slug: "identity-access-management",
        shortDesc:
          "Adaptive zero-trust IAM, privileged access management, and SSO governance.",
      },
    ],
  },
  {
    id: "enterprise-protection",
    number: "04",
    title: "ENTERPRISE PROTECTION",
    headlineWord1: "ENTERPRISE",
    headlineWord2: "PROTECTION",
    subtitle: "Offensive Testing & Posture Hardening",
    description:
      "Elite adversarial red teaming, continuous penetration testing, and strategic compliance assurance tailored for mission-critical operations.",
    icon: Lock,
    lifecycleStage: "CONTINUOUS HARDENING",
    metric: "Zero Undetected Exploits",
    visualImage: "/images/solutions/enterprise-protection.webp",
    telemetryStatus: "Offensive Simulation",
    latencyMetric: "Continuous VAPT",
    workflowStages: [
      "ADVERSARY SIMULATION",
      "ATTACK SURFACE SCAN",
      "EXPLOIT REMEDIATION",
      "CONTINUOUS HARDENING",
    ],
    solutions: [
      {
        name: "Enterprise Security",
        slug: "enterprise-security",
        shortDesc:
          "Comprehensive governance, risk management, and regulatory compliance.",
      },
      {
        name: "VAPT Services",
        slug: "vapt-services",
        shortDesc:
          "Rigorous vulnerability assessment and offensive adversary simulation.",
      },
    ],
  },
];

export function InteractiveSolutions({
  defaultActiveId = "core-defence",
}: {
  defaultActiveId?: string;
} = {}) {
  const [activeId, setActiveId] = useState<string>(defaultActiveId);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  // Sync if prop changes
  useEffect(() => {
    if (defaultActiveId) {
      setActiveId(defaultActiveId);
    }
  }, [defaultActiveId]);

  const activeCategory =
    CATEGORIES.find((cat) => cat.id === activeId) || CATEGORIES[0];

  // GSAP ScrollTrigger heading line reveal
  useEffect(() => {
    if (prefersReducedMotion || !headingRef.current) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, headingRef.current);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="solutions-accordion"
      aria-label="Netcradus Interactive Solutions"
      className="relative w-full bg-[#F5F3EE] text-[#242424] py-20 sm:py-28 lg:py-36 overflow-hidden border-t border-b border-[#D9D9D9]"
    >
      {/* Editorial Grid Texture Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D9D9D9 1px, transparent 1px), linear-gradient(to bottom, #D9D9D9 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── 1. Section Header ── */}
        <div ref={headingRef} className="mb-14 sm:mb-20 max-w-3xl">
          {/* Small Section Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F47721]/10 border border-[#F47721]/30 text-[#F47721] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
            <span>OUR SOLUTIONS</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#242424] leading-[1.15]">
            Security Without Boundaries.
            <br className="hidden sm:inline" />{" "}
            <span className="text-[#343434]">Solutions Without Compromise.</span>
          </h2>

          {/* Orange Accent Bar */}
          <div className="mt-5 h-[2px] w-20 bg-[#F47721]" />

          {/* Supporting Description */}
          <p className="mt-5 text-base sm:text-lg text-[#626A75] leading-relaxed font-normal">
            A connected portfolio of cybersecurity capabilities, designed to
            protect every layer of your digital enterprise.
          </p>
        </div>

        {/* ── 2. Interactive Solutions Accordion Composition (Desktop) ── */}
        <div className="hidden lg:flex items-stretch gap-4 h-[620px] w-full">
          {/* Left Column: Oversized Vertical Typography Panel (Soft Light Grey Gradient) */}
          <div className="w-16 rounded-2xl bg-gradient-to-b from-[#F4F4F4] via-[#EAEAEA] to-[#E0E0E0] border border-[#D4D4D4] flex flex-col justify-between items-center py-8 shadow-sm select-none">
            {/* Top Indicator */}
            <div className="flex flex-col items-center">
              <span className="h-2 w-2 rounded-full bg-[#F47721]" />
            </div>

            {/* Oversized Vertical Typography "SOLUTIONS" */}
            <div className="[writing-mode:vertical-rl] rotate-180 flex items-center justify-center">
              <span className="font-extrabold text-[24px] leading-none tracking-[4.5px] text-[#252A35] uppercase">
                SOLUTIONS
              </span>
            </div>

            {/* Bottom Marker */}
            <div className="flex flex-col items-center text-[9px] font-mono text-[#89919B]">
              <span className="font-bold tracking-widest text-[#242424]/40">SEC</span>
            </div>
          </div>

          {/* Center Column: Four Horizontal Expandable Accordion Panels */}
          <div className="flex-1 min-w-0 flex items-stretch gap-3">
            {CATEGORIES.map((category) => {
              const isExpanded = category.id === activeId;
              const Icon = category.icon;

              return (
                <div
                  key={category.id}
                  onClick={() => setActiveId(category.id)}
                  className={cn(
                    "@container relative min-w-0 rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer overflow-hidden flex flex-col justify-between border select-none",
                    isExpanded
                      ? "flex-[3.5] bg-[#F47721] border-[#F47721] shadow-xl text-white p-8 lg:p-10 cursor-default"
                      : "flex-1 bg-gradient-to-b from-[#F2F2F2] via-[#E8E8E8] to-[#DFDFDF] border-[#D4D4D4] hover:border-[#F47721]/50 hover:from-[#F6F6F6] hover:to-[#E5E5E5] text-[#242424] p-6 items-center shadow-xs"
                  )}
                >
                  {isExpanded ? (
                    /* ── Expanded Card Content (Netcradus Orange #F47721) ── */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="h-full flex flex-col justify-between w-full"
                    >
                      {/* Top Row: Category Tag & Icon */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-white" />
                          <span className="font-mono text-xs font-bold tracking-widest text-white/90">
                            CATEGORY
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-white border border-white/20">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Middle: Oversized Editorial Typography */}
                      <div className="my-auto py-6">
                        <div className="space-y-0.5 mb-4">
                          <h3 className="max-w-full text-[clamp(1rem,14cqi,3rem)] font-black text-white uppercase tracking-tight leading-[0.95]">
                            {category.headlineWord1}
                          </h3>
                          <h3 className="max-w-full text-[clamp(1rem,14cqi,3rem)] font-black text-white/90 uppercase tracking-tight leading-[0.95]">
                            {category.headlineWord2}
                          </h3>
                        </div>

                        <p className="text-sm lg:text-base text-white/90 leading-relaxed font-normal max-w-md">
                          {category.description}
                        </p>

                        {/* Associated Solutions Pills */}
                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {category.solutions.map((sol) => (
                            <Link
                              key={sol.slug}
                              href={`/solutions/${sol.slug}`}
                              onClick={(e) => e.stopPropagation()}
                              className="group/pill inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#242424] text-xs font-semibold shadow-sm hover:bg-[#F3F2EF] transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                              <span>{sol.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#F47721] group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5 transition-transform" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Bar: Operational Metric */}
                      <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs font-mono text-white/80">
                        <span className="flex items-center gap-2">
                          <Activity className="w-3.5 h-3.5 text-white" />
                          <span>{category.metric}</span>
                        </span>
                        <span className="font-semibold tracking-wider uppercase text-white text-[10px]">
                          ACTIVE LAYER
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    /* ── Collapsed Vertical Panel (Soft Grey #E8E8E8) ── */
                    <div className="h-full flex flex-col justify-between items-center w-full py-3">
                      {/* Top Indicator Dot */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[#89919B]/60 group-hover:bg-[#F47721] transition-colors" />

                      {/* Centered Vertical Typography */}
                      <div className="[writing-mode:vertical-rl] rotate-180 flex items-center justify-center my-auto">
                        <span className="font-bold text-sm tracking-[0.2em] text-[#242424] uppercase group-hover:text-[#F47721] transition-colors">
                          {category.title}
                        </span>
                      </div>

                      {/* Bottom Icon */}
                      <div className="w-8 h-8 rounded-lg bg-white/70 border border-[#D4D4D4] flex items-center justify-center text-[#626A75] group-hover:text-[#F47721] group-hover:border-[#F47721]/30 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Dedicated Information Panel (White / Very Light Grey) */}
          <div className="w-80 lg:w-96 rounded-2xl bg-white border border-[#D9D9D9] p-6 lg:p-7 flex flex-col justify-between shadow-sm">
            {/* Top Info Header */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#D9D9D9] mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#F47721]">
                  <span className="h-2 w-2 rounded-full bg-[#F47721] animate-pulse" />
                  ARCHITECTURE
                </span>
                <span className="text-[10px] font-mono text-[#89919B] uppercase">
                  UNIFIED SUITE
                </span>
              </div>

              {/* Dynamic Category Title */}
              <h3 className="text-xl font-bold text-[#242424] mb-2">
                {activeCategory.title}
              </h3>

              <p className="text-xs text-[#626A75] leading-relaxed mb-5">
                {activeCategory.subtitle}
              </p>

              {/* Associated Solutions List (Warm Light Grey #F3F2EF Inner Cards) */}
              <div className="space-y-2 mb-6">
                <span className="block text-[10px] font-mono font-semibold text-[#89919B] uppercase tracking-wider mb-2">
                  ASSOCIATED CAPABILITIES:
                </span>
                {activeCategory.solutions.map((sol) => (
                  <Link
                    key={sol.slug}
                    href={`/solutions/${sol.slug}`}
                    className="block p-3 rounded-xl bg-[#F3F2EF] border border-[#E2E0D8] hover:border-[#F47721]/50 hover:bg-[#FAF9F6] transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-[#242424] group-hover:text-[#F47721] transition-colors">
                        {sol.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#89919B] group-hover:text-[#F47721] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] text-[#626A75] leading-tight line-clamp-1">
                      {sol.shortDesc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* ── 3. Dynamic Visual Card (Charcoal Panel with Dynamic Image & Telemetry) ── */}
            <div className="my-auto py-2">
              <div className="relative w-full h-32 sm:h-34 rounded-xl bg-[#1A1C20] border border-[#2D3139] p-3 overflow-hidden flex items-center justify-between gap-3 shadow-inner">
                {/* Left: Dynamic Cybersecurity Category Image with Smooth Transition */}
                <div className="relative w-28 sm:w-32 h-full rounded-lg overflow-hidden border border-white/10 shrink-0 bg-[#121417]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.95 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.05 }
                      }
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={activeCategory.visualImage}
                        alt={`${activeCategory.title} visual`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 120px, 140px"
                      />
                      {/* Dark Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right: Accompanying Technical Telemetry Text (Updates in lockstep) */}
                <div className="flex-1 flex flex-col justify-between h-full py-0.5 text-right min-w-0">
                  {/* Status Indicator */}
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F47721] animate-pulse" />
                    <span className="text-[9px] font-mono font-bold text-[#F47721] tracking-wider uppercase truncate">
                      {activeCategory.telemetryStatus}
                    </span>
                  </div>

                  {/* Technical Stages */}
                  <div className="space-y-0.5">
                    {activeCategory.workflowStages.map((stage) => (
                      <div
                        key={stage}
                        className="text-[8.5px] font-mono tracking-wider text-[#A0A6B2] flex items-center justify-end gap-1.5 truncate"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#F47721]/70 shrink-0" />
                        <span className="truncate">{stage}</span>
                      </div>
                    ))}
                  </div>

                  {/* Latency Metric */}
                  <div className="text-[8px] font-mono text-[#6E7582] truncate">
                    PERF:{" "}
                    <span className="text-white font-semibold">
                      {activeCategory.latencyMetric}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore Solutions Action Link */}
            <div className="mt-4 pt-4 border-t border-[#D9D9D9]">
              <Link
                href="/solutions"
                className="w-full inline-flex items-center justify-between px-5 py-3 rounded-xl bg-[#242424] text-white hover:bg-[#F47721] transition-colors text-xs font-semibold shadow-sm group"
              >
                <span>Explore All Solutions</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── 4. Responsive Accordion (Mobile & Tablet) ── */}
        <div className="lg:hidden flex flex-col gap-4 w-full">
          {CATEGORIES.map((category) => {
            const isExpanded = category.id === activeId;
            const Icon = category.icon;

            return (
              <div
                key={category.id}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer",
                  isExpanded
                    ? "bg-[#F47721] border-[#F47721] text-white shadow-lg p-6"
                    : "bg-gradient-to-b from-[#F2F2F2] via-[#E8E8E8] to-[#DFDFDF] border-[#D4D4D4] hover:border-[#F47721]/50 p-5 text-[#242424]"
                )}
              >
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full",
                        isExpanded ? "bg-white" : "bg-[#89919B]"
                      )}
                    />
                    <h3
                      className={cn(
                        "text-base sm:text-lg font-bold uppercase tracking-tight",
                        isExpanded ? "text-white" : "text-[#242424]"
                      )}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                      isExpanded
                        ? "bg-white/20 text-white"
                        : "bg-white/70 text-[#626A75]"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Expanded Content on Mobile */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-white/20 space-y-4"
                    >
                      <p className="text-sm text-white/90 leading-relaxed font-normal">
                        {category.description}
                      </p>

                      {/* Mobile Dynamic Visual Card */}
                      <div className="relative w-full h-28 rounded-xl bg-[#1A1C20] border border-[#2D3139] p-2.5 overflow-hidden flex items-center justify-between gap-3 shadow-inner text-white">
                        <div className="relative w-24 h-full rounded-lg overflow-hidden border border-white/10 shrink-0">
                          <Image
                            src={category.visualImage}
                            alt={category.title}
                            fill
                            className="object-cover"
                            sizes="100px"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between h-full text-right py-0.5 min-w-0">
                          <span className="text-[9px] font-mono font-bold text-[#F47721] uppercase truncate">
                            {category.telemetryStatus}
                          </span>
                          <span className="text-[8.5px] font-mono text-[#A0A6B2] truncate">
                            {category.lifecycleStage}
                          </span>
                          <span className="text-[8px] font-mono text-[#6E7582]">
                            {category.latencyMetric}
                          </span>
                        </div>
                      </div>

                      {/* Associated Solutions List */}
                      <div className="space-y-2 pt-1">
                        <span className="block text-[10px] font-mono font-bold text-white/80 uppercase tracking-wider">
                          SOLUTIONS:
                        </span>
                        {category.solutions.map((sol) => (
                          <Link
                            key={sol.slug}
                            href={`/solutions/${sol.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center justify-between p-3 rounded-xl bg-white text-[#242424] text-xs font-semibold shadow-sm hover:bg-[#F3F2EF]"
                          >
                            <span>{sol.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#F47721]" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Mobile Right Information Card Stacks Below */}
          <div className="rounded-2xl bg-white border border-[#D9D9D9] p-6 shadow-sm mt-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D9D9D9] mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#F47721]">
                <span className="h-2 w-2 rounded-full bg-[#F47721] animate-pulse" />
                ACTIVE DEFENCE MESH
              </span>
              <span className="text-[10px] font-mono text-[#89919B]">
                ENTERPRISE
              </span>
            </div>

            <p className="text-xs text-[#626A75] leading-relaxed mb-4">
              Explore our comprehensive cybersecurity portfolio tailored for
              enterprise resilience.
            </p>

            <Link
              href="/solutions"
              className="w-full inline-flex items-center justify-between px-5 py-3 rounded-xl bg-[#242424] text-white hover:bg-[#F47721] transition-colors text-xs font-semibold shadow-sm"
            >
              <span>Explore All Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveSolutions;
