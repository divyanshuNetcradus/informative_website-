"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  GitFork,
  Radio,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface StageTheme {
  cardGradient: string;
  borderColor: string;
  panelBorder: string;
  accentHex: string;
  titleColor: string;
  numberColor: string;
  iconBg: string;
  iconText: string;
  pillBg: string;
  glowShadow: string;
}

interface LifecycleStage {
  id: string;
  num: string;
  title: string;
  cardSummary: string;
  detailHeading: string;
  detail: string;
  capabilities: readonly [
    { label: string; note: string },
    { label: string; note: string },
    { label: string; note: string }
  ];
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  theme: StageTheme;
}

const ORANGE_THEME: StageTheme = {
  cardGradient: "bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5]/75 to-white",
  borderColor: "border-[#F28A32]",
  panelBorder: "border-[#F28A32]/70",
  accentHex: "#F28A32",
  titleColor: "text-[#9A3412]",
  numberColor: "text-[#F28A32]",
  iconBg: "bg-[#F28A32]/15 border-[#F28A32]/40",
  iconText: "text-[#EA580C]",
  pillBg: "bg-[#FFF7ED] text-[#C2410C] border-[#FDBA74]/70",
  glowShadow:
    "0 20px 44px -12px rgba(242, 138, 50, 0.34), 0 6px 20px -6px rgba(23, 37, 54, 0.08)",
};

const BLUE_THEME: StageTheme = {
  cardGradient: "bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE]/80 to-white",
  borderColor: "border-[#4F7CAC]",
  panelBorder: "border-[#4F7CAC]/75",
  accentHex: "#4F7CAC",
  titleColor: "text-[#1E40AF]",
  numberColor: "text-[#4F7CAC]",
  iconBg: "bg-[#4F7CAC]/15 border-[#4F7CAC]/40",
  iconText: "text-[#2563EB]",
  pillBg: "bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD]/70",
  glowShadow:
    "0 20px 44px -12px rgba(79, 124, 172, 0.34), 0 6px 20px -6px rgba(23, 37, 54, 0.08)",
};

const TEAL_THEME: StageTheme = {
  cardGradient: "bg-gradient-to-br from-[#F0FDFA] via-[#CCFBF1]/80 to-white",
  borderColor: "border-[#0D9488]",
  panelBorder: "border-[#0D9488]/70",
  accentHex: "#0D9488",
  titleColor: "text-[#115E59]",
  numberColor: "text-[#0D9488]",
  iconBg: "bg-[#0D9488]/15 border-[#0D9488]/35",
  iconText: "text-[#0F766E]",
  pillBg: "bg-[#F0FDFA] text-[#0F766E] border-[#5EEAD4]/70",
  glowShadow:
    "0 20px 44px -12px rgba(13, 148, 136, 0.28), 0 6px 20px -6px rgba(23, 37, 54, 0.08)",
};

const NAVY_THEME: StageTheme = {
  cardGradient: "bg-gradient-to-br from-[#EEF2F8] via-[#D8E2F0]/85 to-white",
  borderColor: "border-[#172536]",
  panelBorder: "border-[#172536]/65",
  accentHex: "#172536",
  titleColor: "text-[#172536]",
  numberColor: "text-[#172536]",
  iconBg: "bg-[#172536]/10 border-[#172536]/30",
  iconText: "text-[#172536]",
  pillBg: "bg-[#F1F5F9] text-[#172536] border-[#94A3B8]/60",
  glowShadow:
    "0 20px 44px -12px rgba(23, 37, 54, 0.26), 0 6px 20px -6px rgba(23, 37, 54, 0.08)",
};

const LIFECYCLE_STAGES: readonly LifecycleStage[] = [
  {
    id: "detection",
    num: "01",
    title: "Detection",
    cardSummary: "Continuous telemetry capture across endpoints, cloud, and edge.",
    detailHeading: "Real-Time Telemetry & Anomaly Capture",
    detail:
      "Continuous telemetry ingestion across endpoints, identities, and network perimeters spots suspicious behavior and unauthorized activity the moment it emerges.",
    capabilities: [
      {
        label: "Endpoint & Cloud Sensors",
        note: "Sub-second kernel and API event collection with zero agent drag.",
      },
      {
        label: "Behavioral Anomaly Modeling",
        note: "Flags lateral movement, credential misuse, and zero-day deviations.",
      },
      {
        label: "Perimeter Signal Fusion",
        note: "Ingests firewall, DNS, and SaaS logs into one normalized pipeline.",
      },
    ],
    Icon: AlertTriangle,
    theme: ORANGE_THEME,
  },
  {
    id: "analysis",
    num: "02",
    title: "Analysis",
    cardSummary: "Automated event correlation with threat intelligence context.",
    detailHeading: "Deep Context & Multi-Signal Correlation",
    detail:
      "Automated correlation links host telemetry, user identity behavior, and external threat intelligence feeds to reconstruct the full attack chain automatically.",
    capabilities: [
      {
        label: "Cross-Domain Root Cause",
        note: "Stitches fragmented alerts into unified incident timelines.",
      },
      {
        label: "MITRE ATT&CK Mapping",
        note: "Classifies adversary tactics and techniques with verified provenance.",
      },
      {
        label: "Noise & False-Positive Filtering",
        note: "Suppresses benign spikes so analysts focus strictly on validated threats.",
      },
    ],
    Icon: Search,
    theme: BLUE_THEME,
  },
  {
    id: "prioritization",
    num: "03",
    title: "Prioritization",
    cardSummary: "Risk-weighted scoring by exploitability and asset impact.",
    detailHeading: "Business-Aware Risk Scoring & Triage",
    detail:
      "Ranks confirmed security findings by active exploit severity, blast radius, and business asset criticality so critical exposures are addressed immediately.",
    capabilities: [
      {
        label: "Dynamic Severity Scoring",
        note: "Combines CVSS context with live adversary exploitation telemetry.",
      },
      {
        label: "Critical Asset Weighting",
        note: "Elevates alerts touching crown-jewel databases and domain controllers.",
      },
      {
        label: "Blast-Radius Estimation",
        note: "Maps reachable downstream identities and workloads before escalation.",
      },
    ],
    Icon: GitFork,
    theme: ORANGE_THEME,
  },
  {
    id: "remediation",
    num: "04",
    title: "Remediation",
    cardSummary: "Machine-speed containment playbooks and guided recovery.",
    detailHeading: "Autonomous Containment & Guided Response",
    detail:
      "Executes deterministic containment playbooks at machine speed—isolating compromised hosts, revoking risky tokens, and blocking malicious infrastructure safely.",
    capabilities: [
      {
        label: "Automated Host Isolation",
        note: "Quarantines infected endpoints while preserving forensic access.",
      },
      {
        label: "Identity Session Revocation",
        note: "Terminates compromised IAM sessions and enforces step-up MFA.",
      },
      {
        label: "Rollback & Patch Orchestration",
        note: "Restores modified files and guides rapid configuration hardening.",
      },
    ],
    Icon: ShieldCheck,
    theme: TEAL_THEME,
  },
  {
    id: "reporting",
    num: "05",
    title: "Reporting",
    cardSummary: "Executive posture metrics and compliance audit trails.",
    detailHeading: "Executive Visibility & Audit-Ready Governance",
    detail:
      "Generates clear leadership summaries, posture benchmarks, and immutable incident audit logs aligned with SOC 2, ISO 27001, and regulatory mandates.",
    capabilities: [
      {
        label: "Executive Risk Briefings",
        note: "Tracks MTTR improvements and attack-surface trends over time.",
      },
      {
        label: "Immutable Forensic Logs",
        note: "Preserves timestamped evidence chains for regulatory inspection.",
      },
      {
        label: "Framework Compliance Mapping",
        note: "Exports evidence packages mapped to ISO, NIST, and GDPR controls.",
      },
    ],
    Icon: FileText,
    theme: NAVY_THEME,
  },
];

export function CyberLifecycleStepsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const activeStage = LIFECYCLE_STAGES[selectedIdx];
  const activePercent = (selectedIdx / (LIFECYCLE_STAGES.length - 1)) * 100;

  return (
    <section
      aria-labelledby="lifecycle-ops-heading"
      className="relative w-full overflow-hidden bg-[#F1F5F9] lg:min-h-[850px] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-b border-slate-200/90 flex flex-col justify-center"
    >
      {/* Soft Navy-to-Light-Blue Radial Gradient Behind Workflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 62% at 50% 48%, rgba(79, 124, 172, 0.14) 0%, rgba(23, 37, 54, 0.06) 44%, transparent 74%)",
        }}
      />

      {/* Animated Network Pattern: Connecting Lines, Nodes & Moving Orange Data Pulses */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 850"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-60"
          fill="none"
        >
          {/* Subtle Architectural Mesh Lines */}
          <path
            d="M-60 150 L260 95 L610 175 L960 90 L1320 165 L1500 120"
            stroke="#4F7CAC"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          <path
            d="M-60 720 L290 660 L640 740 L1020 675 L1360 735 L1500 695"
            stroke="#172536"
            strokeOpacity="0.12"
            strokeWidth="1.1"
            strokeDasharray="5 7"
          />
          <line x1="260" y1="95" x2="290" y2="660" stroke="#4F7CAC" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="960" y1="90" x2="1020" y2="675" stroke="#4F7CAC" strokeOpacity="0.08" strokeWidth="1" />

          {/* Static Network Nodes */}
          <circle cx="260" cy="95" r="3.5" fill="#4F7CAC" fillOpacity="0.28" />
          <circle cx="610" cy="175" r="3" fill="#172536" fillOpacity="0.22" />
          <circle cx="960" cy="90" r="3.5" fill="#F28A32" fillOpacity="0.35" />
          <circle cx="1320" cy="165" r="3" fill="#4F7CAC" fillOpacity="0.28" />
          <circle cx="290" cy="660" r="3.5" fill="#F28A32" fillOpacity="0.32" />
          <circle cx="640" cy="740" r="3" fill="#4F7CAC" fillOpacity="0.24" />
          <circle cx="1020" cy="675" r="3.5" fill="#172536" fillOpacity="0.2" />

          {/* Slow Moving Background Orange Data Pulses */}
          {!prefersReducedMotion && (
            <>
              <motion.circle
                r="4"
                fill="#F28A32"
                fillOpacity="0.7"
                initial={{ cx: 40, cy: 132 }}
                animate={{
                  cx: [40, 260, 610, 960, 1320],
                  cy: [132, 95, 175, 90, 165],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                r="3.5"
                fill="#F28A32"
                fillOpacity="0.55"
                initial={{ cx: 1360, cy: 735 }}
                animate={{
                  cx: [1360, 1020, 640, 290, 40],
                  cy: [735, 675, 740, 660, 700],
                }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              />
            </>
          )}
        </svg>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto w-full">
        {/* Premium Centered Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            id="lifecycle-ops-heading"
            className="font-manrope text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.02em] text-[#172536] leading-[1.14]"
          >
            Intelligent Security Operations
          </h2>
          <p className="mt-3.5 font-manrope text-base sm:text-[17px] text-[#526171] leading-relaxed">
            From real-time threat detection to automated incident resolution.
          </p>
        </div>

        {/* Interactive 5-Card Workflow + Prominent Animated Connecting Line */}
        <div className="relative">
          {/* Desktop & Tablet Horizontal Workflow Connecting Line (Visible Behind Cards) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[8%] right-[8%] top-1/2 -translate-y-1/2 h-[2.5px] bg-[#CBD5E1] rounded-full z-0"
          >
            {/* Active Track Highlight Animating Toward Selected Stage */}
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, #F28A32 0%, ${activeStage.theme.accentHex} 100%)`,
              }}
              animate={{ width: `${activePercent}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
              }
            />

            {/* Small Glowing Stage Anchor Nodes */}
            {LIFECYCLE_STAGES.map((stage, i) => {
              const leftPct = (i / (LIFECYCLE_STAGES.length - 1)) * 100;
              const isReached = i <= selectedIdx;
              return (
                <span
                  key={stage.id}
                  style={{ left: `${leftPct}%` }}
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full transition-colors duration-400",
                    isReached
                      ? "bg-[#F28A32] shadow-[0_0_12px_rgba(242,138,50,0.75)]"
                      : "bg-[#94A3B8]"
                  )}
                />
              );
            })}

            {/* Continuous Glowing Orange Data Pulse Moving Across Stages */}
            {!prefersReducedMotion && (
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#F28A32] shadow-[0_0_16px_5px_rgba(242,138,50,0.65)] ring-4 ring-[#F28A32]/25"
                animate={{ left: ["0%", "100%"] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          {/* Mobile Vertical Connecting Line + Moving Orange Data Pulse */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-[2.5px] bg-[#CBD5E1] rounded-full z-0"
          >
            <motion.div
              className="w-full rounded-full bg-[#F28A32]"
              animate={{ height: `${activePercent}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
            />
            {!prefersReducedMotion && (
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#F28A32] shadow-[0_0_14px_4px_rgba(242,138,50,0.65)] ring-4 ring-[#F28A32]/25"
                animate={{ top: ["0%", "100%"] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          {/* 5 Interactive Stage Cards */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-3 lg:gap-5 items-stretch">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isSelected = selectedIdx === idx;
              const { theme } = stage;

              return (
                <div key={stage.id} className="relative flex">
                  {/* Subtle Orange Ambient Glow Behind Active Stage */}
                  {isSelected && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-3xl bg-[#F28A32]/15 blur-xl transition-opacity duration-400"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={isSelected}
                    style={isSelected ? { boxShadow: theme.glowShadow } : undefined}
                    className={cn(
                      "group relative w-full text-left rounded-2xl border-[1.5px] p-6 md:p-4 lg:p-6 min-h-[205px] md:min-h-[224px] lg:min-h-[248px] flex flex-col justify-between transition-all duration-400 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32]",
                      isSelected
                        ? cn(
                            theme.cardGradient,
                            theme.borderColor,
                            "scale-[1.03] -translate-y-1.5 z-20"
                          )
                        : "bg-white border-slate-300/80 hover:border-[#4F7CAC] hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgba(23,37,54,0.08)]"
                    )}
                  >
                    {/* Top Row: Distinct Icon + Stage Number */}
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-xl border flex items-center justify-center transition-colors duration-400",
                          isSelected
                            ? cn(theme.iconBg, theme.iconText)
                            : "bg-slate-50 border-slate-200/90 text-[#172536] group-hover:text-[#4F7CAC]"
                        )}
                      >
                        <stage.Icon
                          className="w-6 h-6 md:w-5 md:h-5 lg:w-6 lg:h-6"
                          strokeWidth={1.75}
                        />
                      </span>

                      <span
                        className={cn(
                          "font-mono text-xs font-bold tracking-wider transition-colors duration-400",
                          isSelected ? theme.numberColor : "text-[#4F7CAC]/80"
                        )}
                      >
                        {stage.num}
                      </span>
                    </div>

                    {/* Bottom Content: Stage Title & Short Supporting Description */}
                    <div className="pt-5">
                      <h3
                        className={cn(
                          "font-manrope text-lg md:text-[13.5px] lg:text-[18px] font-bold tracking-[-0.01em] transition-colors duration-400",
                          isSelected ? theme.titleColor : "text-[#172536]"
                        )}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 font-manrope text-xs md:text-[11px] lg:text-[13px] leading-relaxed text-[#526171]">
                        {stage.cardSummary}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wide Animated Content Panel Below Cards */}
        <div className="mt-10 lg:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={cn(
                "rounded-2xl bg-white border-[1.5px] p-6 sm:p-8 lg:p-10 shadow-[0_18px_48px_-18px_rgba(23,37,54,0.1)] transition-colors duration-350",
                activeStage.theme.panelBorder
              )}
            >
              {/* Panel Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-start sm:items-center gap-4">
                  <div
                    className={cn(
                      "relative w-12 h-12 rounded-xl border flex items-center justify-center shrink-0",
                      activeStage.theme.iconBg,
                      activeStage.theme.iconText
                    )}
                  >
                    <activeStage.Icon className="w-6 h-6" strokeWidth={1.8} />
                    {!prefersReducedMotion && (
                      <motion.span
                        animate={{ scale: [1, 1.45, 1], opacity: [0.65, 0, 0.65] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        style={{ borderColor: activeStage.theme.accentHex }}
                        className="absolute inset-0 rounded-xl border-2 pointer-events-none"
                      />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider",
                          activeStage.theme.pillBg
                        )}
                      >
                        <Radio className="w-3 h-3" aria-hidden="true" />
                        Stage {activeStage.num} · {activeStage.title}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-manrope text-xl sm:text-2xl font-bold text-[#172536]">
                      {activeStage.detailHeading}
                    </h3>
                  </div>
                </div>

                <p className="font-manrope text-sm sm:text-[15px] text-[#526171] leading-relaxed lg:max-w-lg">
                  {activeStage.detail}
                </p>
              </div>

              {/* Three Stage Capabilities */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {activeStage.capabilities.map((cap) => (
                  <div
                    key={cap.label}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 sm:p-5 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className={cn("w-5 h-5 mt-0.5 shrink-0", activeStage.theme.iconText)}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-manrope text-sm font-bold text-[#172536]">
                        {cap.label}
                      </div>
                      <p className="mt-1 font-manrope text-xs sm:text-[13px] text-[#526171] leading-relaxed">
                        {cap.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
