"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  FileBarChart2,
  KeyRound,
  Layers,
  Radar,
  ScanSearch,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { AnimatedCounter, useNetcradTheme } from "./NetcradThemeContext";

const INSPECTION_LAYERS = [
  {
    id: "cloud",
    title: "Cloud & Multi-Region Storage",
    detail: "Audits bucket ACLs, VPC segmentation, and KMS key policies.",
    metric: "142 Checks",
    Icon: Cloud,
  },
  {
    id: "compute",
    title: "Servers, Containers & Runtime",
    detail: "Detects unpatched packages, exposed daemons, and privileged pods.",
    metric: "218 Checks",
    Icon: Server,
  },
  {
    id: "identity",
    title: "Identity, IAM & Secrets Hygiene",
    detail: "Surfaces wildcard permissions, stale tokens, and TLS drift.",
    metric: "96 Checks",
    Icon: KeyRound,
  },
  {
    id: "compliance",
    title: "Policy & Governance Control Plane",
    detail: "Correlates audit evidence against ISO 27001, SOC 2 & NIST.",
    metric: "64 Controls",
    Icon: Layers,
  },
] as const;

const WORKFLOW_STEPS = [
  {
    id: "discover",
    step: "01",
    label: "Discover",
    title: "Map Every Asset",
    description:
      "Continuously inventories exposed IPs, cloud workloads, APIs, and shadow services without deploying agents.",
    output: "Unified Asset Graph",
    Icon: Radar,
    activeBg: "#153D2B",
    activeAccent: "#6EE7B7",
    activeIconBg: "rgba(110, 231, 183, 0.14)",
    activeIconBorder: "rgba(110, 231, 183, 0.28)",
    activeShadow:
      "0 22px 48px -12px rgba(21, 61, 43, 0.55), 0 0 0 1px rgba(110, 231, 183, 0.26)",
    hoverBg: "#D9F5E5",
    hoverBorder: "#6ED4A0",
    hoverShadow: "0 18px 36px -12px rgba(21, 128, 61, 0.22)",
    iconHoverBg: "#BCEFD2",
    iconHoverColor: "#146C3E",
    accentTextColor: "#15803D",
  },
  {
    id: "scan",
    step: "02",
    label: "Scan",
    title: "Inspect Deep Posture",
    description:
      "Runs non-intrusive checks across service banners, cipher suites, IAM bindings, and software dependencies.",
    output: "Configuration Telemetry",
    Icon: ScanSearch,
    activeBg: "#14243D",
    activeAccent: "#7DD3FC",
    activeIconBg: "rgba(125, 211, 252, 0.14)",
    activeIconBorder: "rgba(125, 211, 252, 0.28)",
    activeShadow:
      "0 22px 48px -12px rgba(20, 36, 61, 0.58), 0 0 0 1px rgba(125, 211, 252, 0.26)",
    hoverBg: "#DCEBFF",
    hoverBorder: "#75AFFF",
    hoverShadow: "0 18px 36px -12px rgba(37, 99, 235, 0.22)",
    iconHoverBg: "#BED8FF",
    iconHoverColor: "#1D4ED8",
    accentTextColor: "#1D4ED8",
  },
  {
    id: "analyze",
    step: "03",
    label: "Analyze",
    title: "Correlate Attack Paths",
    description:
      "Connects isolated weaknesses into reachable exploit chains weighted by asset criticality.",
    output: "Prioritized Risk Score",
    Icon: BrainCircuit,
    activeBg: "#392317",
    activeAccent: "#FB923C",
    activeIconBg: "rgba(251, 146, 60, 0.14)",
    activeIconBorder: "rgba(251, 146, 60, 0.28)",
    activeShadow:
      "0 22px 48px -12px rgba(57, 35, 23, 0.58), 0 0 0 1px rgba(251, 146, 60, 0.26)",
    hoverBg: "#EAE0FF",
    hoverBorder: "#A78BFA",
    hoverShadow: "0 18px 36px -12px rgba(109, 40, 217, 0.22)",
    iconHoverBg: "#D6C2FF",
    iconHoverColor: "#6D28D9",
    accentTextColor: "#6D28D9",
  },
  {
    id: "report",
    step: "04",
    label: "Report",
    title: "Deliver Clarity",
    description:
      "Generates executive risk scorecards alongside reproducible engineer remediation instructions.",
    output: "Board & Dev Reports",
    Icon: FileBarChart2,
    activeBg: "#292D35",
    activeAccent: "#D1D5DB",
    activeIconBg: "rgba(209, 213, 219, 0.14)",
    activeIconBorder: "rgba(209, 213, 219, 0.28)",
    activeShadow:
      "0 22px 48px -12px rgba(41, 45, 53, 0.58), 0 0 0 1px rgba(209, 213, 219, 0.26)",
    hoverBg: "#FFE8D5",
    hoverBorder: "#F99D5C",
    hoverShadow: "0 18px 36px -12px rgba(234, 88, 12, 0.22)",
    iconHoverBg: "#FFD1AE",
    iconHoverColor: "#C2410C",
    accentTextColor: "#EA580C",
  },
  {
    id: "resolve",
    step: "05",
    label: "Resolve",
    title: "Verify Fixes",
    description:
      "Automatically re-tests remediated endpoints to confirm closure and maintain compliance proof.",
    output: "Verified Posture State",
    Icon: CheckCircle2,
    activeBg: "#451E28",
    activeAccent: "#FDA4AF",
    activeIconBg: "rgba(253, 164, 175, 0.14)",
    activeIconBorder: "rgba(253, 164, 175, 0.28)",
    activeShadow:
      "0 22px 48px -12px rgba(69, 30, 40, 0.58), 0 0 0 1px rgba(253, 164, 175, 0.26)",
    hoverBg: "#D5F5F0",
    hoverBorder: "#5CD1BE",
    hoverShadow: "0 18px 36px -12px rgba(13, 148, 136, 0.22)",
    iconHoverBg: "#B4EBE2",
    iconHoverColor: "#0F766E",
    accentTextColor: "#0F766E",
  },
] as const;

export function NetcradAboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const { isDark } = useNetcradTheme();
  const [activeLayerId, setActiveLayerId] = useState<string>(INSPECTION_LAYERS[0].id);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);

  return (
    <>
      {/* ── B. ABOUT NETCRAD (Clean Light / Dark Contrast Surface) ── */}
      <section
        id="about-netcrad"
        aria-label="About NETCRAD"
        className={cn(
          "border-b py-20 transition-colors duration-300 sm:py-28 lg:py-32",
          isDark
            ? "border-white/10 bg-[#0D1118] text-white"
            : "border-[#E5E7EB] bg-white text-[#0F172A]"
        )}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Typography Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F47721]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                <span>ABOUT NETCRAD</span>
              </div>

              <h2
                className={cn(
                  "font-editorial text-3xl leading-[1.12] tracking-tight sm:text-4xl lg:text-[46px]",
                  isDark ? "text-white" : "text-[#0F172A]"
                )}
              >
                Continuous visibility across your entire{" "}
                <span className="text-[#F47721]">security posture.</span>
              </h2>

              <p
                className={cn(
                  "mt-5 font-manrope text-base leading-[1.75] sm:text-[17px]",
                  isDark ? "text-slate-300" : "text-[#475569]"
                )}
              >
                Modern cloud and hybrid environments evolve daily, creating blind
                spots between annual assessments.{" "}
                <strong
                  className={cn(
                    "font-semibold",
                    isDark ? "text-white" : "text-[#0F172A]"
                  )}
                >
                  NETCRAD
                </strong>{" "}
                continuously audits configurations, identity boundaries, exposed
                APIs, and server workloads to expose real risk paths before they
                become incidents.
              </p>

              {/* Animated Metrics Row */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { val: 520, suffix: "+", label: "Audit Signatures" },
                  { val: 4, suffix: "", label: "Core Frameworks" },
                  { val: 99, suffix: "%", label: "Signal Precision" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={cn(
                      "rounded-2xl border p-4",
                      isDark
                        ? "border-white/10 bg-[#121824]"
                        : "border-[#E5E7EB] bg-[#F8FAFC]"
                    )}
                  >
                    <div className="font-manrope text-2xl font-bold text-[#F47721]">
                      <AnimatedCounter value={stat.val} suffix={stat.suffix} />
                    </div>
                    <div
                      className={cn(
                        "mt-1 font-manrope text-xs font-medium",
                        isDark ? "text-slate-400" : "text-[#64748B]"
                      )}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Security Architecture Illustration Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className={cn(
                "relative overflow-hidden rounded-3xl border p-6 sm:p-8 lg:col-span-6",
                isDark
                  ? "border-white/15 bg-[radial-gradient(circle_at_90%_10%,rgba(244,119,33,0.14),transparent_55%),#111622] shadow-2xl"
                  : "border-[#E2E8F0] bg-[radial-gradient(circle_at_90%_10%,rgba(244,119,33,0.10),transparent_55%),#F8FAFC] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)]"
              )}
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F47721]">
                    MULTI-LAYER AUDIT ENGINE
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 font-manrope text-sm font-semibold",
                      isDark ? "text-white" : "text-[#0F172A]"
                    )}
                  >
                    Interactive Inspection Stack
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase",
                    isDark
                      ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  )}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Agentless Mode
                </span>
              </div>

              <div className="space-y-3">
                {INSPECTION_LAYERS.map((layer) => {
                  const Icon = layer.Icon;
                  const active = activeLayerId === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-200",
                        active
                          ? isDark
                            ? "border-[#F47721]/60 bg-[#182032] shadow-[0_10px_28px_rgba(244,119,33,0.14)]"
                            : "border-[#F47721] bg-white shadow-[0_12px_28px_rgba(244,119,33,0.12)]"
                          : isDark
                            ? "border-white/10 bg-[#0D121C] hover:border-white/25"
                            : "border-[#E2E8F0] bg-white/75 hover:border-[#CBD5E1]"
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                            active
                              ? "border-[#F47721]/40 bg-[#F47721] text-white"
                              : isDark
                                ? "border-white/10 bg-white/5 text-slate-300"
                                : "border-[#E2E8F0] bg-[#F1F5F9] text-[#334155]"
                          )}
                        >
                          <Icon className="h-4.5 w-4.5" aria-hidden={true} />
                        </span>
                        <div>
                          <div
                            className={cn(
                              "font-manrope text-sm font-semibold",
                              isDark ? "text-white" : "text-[#0F172A]"
                            )}
                          >
                            {layer.title}
                          </div>
                          <div
                            className={cn(
                              "mt-0.5 font-manrope text-xs leading-relaxed",
                              isDark ? "text-slate-400" : "text-[#64748B]"
                            )}
                          >
                            {layer.detail}
                          </div>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold",
                          active
                            ? "bg-[#F47721]/15 text-[#F47721]"
                            : isDark
                              ? "bg-white/5 text-slate-400"
                              : "bg-[#F1F5F9] text-[#475569]"
                        )}
                      >
                        {layer.metric}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── C. HOW NETCRAD WORKS (5-Step Horizontal Animated Workflow) ── */}
      <section
        id="how-netcrad-works"
        aria-label="How NETCRAD Works"
        className={cn(
          "border-b py-20 transition-colors duration-300 sm:py-28 lg:py-32",
          isDark
            ? "border-white/10 bg-[#111622] text-white"
            : "border-[#E5E7EB] bg-[#F3F4F6] text-[#0F172A]"
        )}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F47721]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                <span>HOW NETCRAD WORKS</span>
              </div>
              <h2
                className={cn(
                  "font-editorial text-3xl tracking-tight sm:text-4xl lg:text-[42px]",
                  isDark ? "text-white" : "text-[#0F172A]"
                )}
              >
                Discover → Scan → Analyze → Report → Resolve
              </h2>
            </div>

            <p
              className={cn(
                "max-w-md font-manrope text-sm leading-relaxed sm:text-base",
                isDark ? "text-slate-300" : "text-[#475569]"
              )}
            >
              A unified five-stage security loop engineered to replace fragmented
              point tools with verified posture improvement.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = item.Icon;
              const isSelected = selectedStep === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                  }}
                  onClick={() =>
                    setSelectedStep((prev) => (prev === item.id ? null : item.id))
                  }
                  style={
                    isSelected
                      ? {
                          backgroundColor: item.activeBg,
                          borderColor: item.activeIconBorder,
                          boxShadow: item.activeShadow,
                        }
                      : undefined
                  }
                  className={cn(
                    "group relative flex w-full cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]",
                    prefersReducedMotion
                      ? ""
                      : "transition-[background-color,border-color,box-shadow,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isSelected
                      ? prefersReducedMotion
                        ? "border-transparent"
                        : "-translate-y-1.5"
                      : "border-[#E5E7EB] bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] hover:border-[#CBD5E1] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.14)]"
                  )}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        style={
                          isSelected
                            ? {
                                backgroundColor: item.activeIconBg,
                                borderColor: item.activeIconBorder,
                                color: item.activeAccent,
                              }
                            : undefined
                        }
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-xl border transition-[background-color,border-color,color] duration-300",
                          !isSelected &&
                            "border-[#F47721]/20 bg-[#FFF6EE] text-[#F47721]"
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden={true} />
                      </span>
                      <span
                        style={isSelected ? { color: item.activeAccent } : undefined}
                        className={cn(
                          "font-mono text-xs font-bold transition-colors duration-300",
                          !isSelected && "text-[#F47721]"
                        )}
                      >
                        {item.step}
                      </span>
                    </div>

                    <div
                      style={isSelected ? { color: item.activeAccent } : undefined}
                      className={cn(
                        "flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
                        !isSelected && "text-[#F47721]"
                      )}
                    >
                      <span>{item.label}</span>
                      {idx < WORKFLOW_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-3 w-3 opacity-60 lg:inline"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <h3
                      className={cn(
                        "mt-1.5 font-manrope text-lg font-bold transition-colors duration-300",
                        isSelected ? "text-white" : "text-[#0F172A]"
                      )}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2.5 font-manrope text-xs leading-relaxed transition-colors duration-300 sm:text-[13px]",
                        isSelected ? "text-[#CBD5E1]" : "text-[#475569]"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "mt-6 w-full border-t pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-300",
                      isSelected
                        ? "border-white/15 text-white/75"
                        : "border-[#E5E7EB] text-[#64748B]"
                    )}
                  >
                    Output: {item.output}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
