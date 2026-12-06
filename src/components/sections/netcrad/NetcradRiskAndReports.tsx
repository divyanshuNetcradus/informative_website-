"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, FileSpreadsheet, FileText, Shield } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const SEVERITY_TIERS = [
  {
    level: "Critical",
    scoreRange: "9.0 – 10.0 CVSS",
    slaTarget: "Immediate Escalation",
    barColor: "bg-red-500",
    badgeClass: "border-red-500/45 bg-red-500/15 text-red-300",
    sharePct: 14,
    criteria:
      "Externally reachable exploit chains, exposed credentials, or privilege escalation paths with direct blast radius into sensitive data stores.",
  },
  {
    level: "High",
    scoreRange: "7.0 – 8.9 CVSS",
    slaTarget: "Priority Sprint Remediation",
    barColor: "bg-[#F47721]",
    badgeClass: "border-[#F47721]/45 bg-[#F47721]/15 text-[#FFB37E]",
    sharePct: 28,
    criteria:
      "Service misconfigurations, weak transport cryptography, or missing isolation controls increasing lateral movement likelihood.",
  },
  {
    level: "Medium",
    scoreRange: "4.0 – 6.9 CVSS",
    slaTarget: "Scheduled Maintenance Window",
    barColor: "bg-amber-400",
    badgeClass: "border-amber-400/40 bg-amber-400/12 text-amber-200",
    sharePct: 37,
    criteria:
      "Defense-in-depth hardening gaps, verbose headers, or non-critical package advisories requiring conditional access to exploit.",
  },
  {
    level: "Low",
    scoreRange: "0.1 – 3.9 CVSS",
    slaTarget: "Routine Hygiene Tracking",
    barColor: "bg-emerald-400",
    badgeClass: "border-emerald-400/40 bg-emerald-400/12 text-emerald-200",
    sharePct: 21,
    criteria:
      "Informational hygiene observations and posture baseline drift logged for continuous compliance visibility.",
  },
] as const;

const REPORT_DELIVERABLES = [
  {
    title: "Executive Risk Brief",
    format: "PDF / Board Summary",
    description:
      "Concise organizational risk scorecards, domain trends, and business-impact prioritization for leadership.",
    Icon: FileText,
  },
  {
    title: "Engineering Remediation Playbook",
    format: "JSON / CLI / Ticket Export",
    description:
      "Exact affected hostnames, configuration diffs, validation commands, and ownership tags.",
    Icon: FileSpreadsheet,
  },
  {
    title: "Compliance Control Mapping",
    format: "ISO 27001 · SOC 2 · PCI-DSS · NIST",
    description:
      "Direct evidence alignment mapping technical audit checks to regulatory control families.",
    Icon: Shield,
  },
] as const;

export function NetcradRiskAndReports() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTier, setSelectedTier] = useState<string>("Critical");

  return (
    <>
      {/* ── 5. VULNERABILITY SEVERITY & RISK ASSESSMENT ── */}
      <section
        id="risk-assessment"
        aria-label="Vulnerability Severity and Risk Assessment"
        className="border-t border-white/10 bg-black py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
              04 / SEVERITY &amp; RISK SCORING
            </p>
            <h2 className="font-manrope text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Contextual risk scoring beyond static severity labels.
            </h2>
            <p className="mt-4 font-manrope text-base leading-relaxed text-[#9CA3AF]">
              NETCRAD weights exploitability, network reachability, and asset
              criticality alongside CVSS baselines so engineers fix true risk
              first.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SEVERITY_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.level;
              return (
                <button
                  key={tier.level}
                  type="button"
                  onClick={() => setSelectedTier(tier.level)}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border p-6 text-left transition-all",
                    isSelected
                      ? "border-[#F47721]/60 bg-[#0B0E14] shadow-[0_14px_34px_rgba(244,119,33,0.12)]"
                      : "border-white/10 bg-[#07090D] hover:border-white/25"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold uppercase",
                          tier.badgeClass
                        )}
                      >
                        {tier.level}
                      </span>
                      <span className="font-mono text-xs text-[#8A92A0]">
                        {tier.scoreRange}
                      </span>
                    </div>

                    <p className="mt-4 font-manrope text-sm leading-relaxed text-[#A1A1AA]">
                      {tier.criteria}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#8A92A0]">
                      <span>SLA Target</span>
                      <span className="text-white">{tier.slaTarget}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={cn("h-full rounded-full", tier.barColor)}
                        style={{ width: `${tier.sharePct * 2.2}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. AUDIT REPORTS & REMEDIATION ── */}
      <section
        id="audit-reports"
        aria-label="Audit Reports and Remediation"
        className="border-t border-white/10 bg-[#050608] py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
                05 / AUDIT REPORTS &amp; REMEDIATION
              </p>
              <h2 className="font-manrope text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Board-ready clarity. Engineer-ready fixes.
              </h2>
              <p className="mt-4 font-manrope text-base leading-relaxed text-[#9CA3AF]">
                Every NETCRAD assessment generates dual-layer reporting: concise
                posture metrics for leadership and reproducible remediation specs
                for DevSecOps teams.
              </p>

              <ul className="mt-6 space-y-3 font-manrope text-sm text-slate-200">
                {[
                  "Evidence snapshots mapped to ISO 27001, SOC 2, and NIST controls",
                  "Step-by-step patch commands and infrastructure-as-code diffs",
                  "Automated delta comparison across consecutive audit cycles",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F47721]/15 text-[#F47721]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="space-y-4 lg:col-span-7">
              {REPORT_DELIVERABLES.map((report, idx) => {
                const Icon = report.Icon;
                return (
                  <motion.div
                    key={report.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : idx * 0.08,
                    }}
                    className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0A0C10] p-6 transition-colors hover:border-[#F47721]/45 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F47721]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-manrope text-lg font-semibold text-white">
                          {report.title}
                        </h3>
                        <p className="mt-1 font-manrope text-sm text-[#9CA3AF]">
                          {report.description}
                        </p>
                      </div>
                    </div>

                    <span className="self-start shrink-0 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-300 sm:self-center">
                      {report.format}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
