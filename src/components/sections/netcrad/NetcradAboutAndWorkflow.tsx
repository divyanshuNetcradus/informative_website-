"use client";

import { motion } from "motion/react";
import {
  Cpu,
  GitBranch,
  Radar,
  RefreshCcw,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Topology & Asset Discovery",
    description:
      "Enumerates servers, cloud workloads, APIs, identity directories, and exposed edge ports without deploying disruptive agents.",
    detail: "Agentless Network & Cloud Inventory",
    Icon: Radar,
  },
  {
    step: "02",
    title: "Deep Configuration & Vulnerability Audit",
    description:
      "Correlates software bills of materials, TLS posture, IAM permissions, and service configs against live CVE and CIS benchmarks.",
    detail: "Multi-Layer Inspection Engine",
    Icon: ScanSearch,
  },
  {
    step: "03",
    title: "Attack-Path & Blast-Radius Correlation",
    description:
      "Links isolated misconfigurations into reachable exploit chains so teams prioritize vulnerabilities with genuine business impact.",
    detail: "Context-Aware Risk Modeling",
    Icon: GitBranch,
  },
  {
    step: "04",
    title: "Prioritized Remediation & Re-Verification",
    description:
      "Produces patch instructions, CLI validation commands, and automated re-audit verification checks once fixes land.",
    detail: "Closed-Loop Audit Assurance",
    Icon: RefreshCcw,
  },
] as const;

const AUDIT_PILLARS = [
  { label: "Zero-Downtime Inspection", value: "Agentless" },
  { label: "Framework Coverage", value: "ISO · SOC 2 · NIST" },
  { label: "Attack-Path Graph", value: "Contextual Scoring" },
] as const;

export function NetcradAboutAndWorkflow() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* ── 2. ABOUT NETCRAD ── */}
      <section
        id="about-netcrad"
        aria-label="About NETCRAD"
        className="border-t border-white/10 bg-[#050608] py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
                01 / ABOUT NETCRAD
              </p>
              <h2 className="font-manrope text-3xl font-light leading-[1.15] tracking-tight text-[#B4B9C4] sm:text-4xl lg:text-[42px]">
                Continuous security auditing{" "}
                <span className="font-semibold text-white">
                  engineered for modern complexity.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:col-span-7"
            >
              <p className="font-manrope text-base leading-[1.75] text-[#9CA3AF] sm:text-lg">
                Point-in-time manual checklists leave weeks of blind spots between
                assessments.{" "}
                <strong className="font-semibold text-white">NETCRAD</strong>{" "}
                continuously audits infrastructure configurations, network
                exposure, access policies, and application surfaces — turning raw
                scanner noise into verified security intelligence.
              </p>
              <p className="font-manrope text-sm leading-[1.75] text-[#8A92A0] sm:text-base">
                Built as the auditing core of the Netcradus ecosystem, NETCRAD
                maps how vulnerabilities connect across hybrid cloud and
                on-premise nodes, giving security teams clear proof of risk
                before attackers exploit configuration drift.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                {AUDIT_PILLARS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#0A0C10] p-5 transition-colors hover:border-[#F47721]/40"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A92A0]">
                      {item.label}
                    </p>
                    <p className="mt-2 font-manrope text-base font-semibold text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. HOW NETCRAD WORKS ── */}
      <section
        id="how-netcrad-works"
        aria-label="How NETCRAD Works"
        className="border-t border-white/10 bg-black py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
                02 / AUDIT PIPELINE
              </p>
              <h2 className="font-manrope text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                From blind spots to verified posture in four stages.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#0B0D12] px-4 py-2 font-mono text-[11px] text-[#9CA3AF]">
              <Cpu className="h-3.5 w-3.5 text-[#F47721]" aria-hidden="true" />
              <span>Deterministic Audit Architecture</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.article
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080A0E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F47721]/50"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#F47721]">
                        STAGE {item.step}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition-colors group-hover:border-[#F47721]/40 group-hover:text-[#F47721]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-manrope text-lg font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-manrope text-sm leading-relaxed text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8A92A0]">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item.detail}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
