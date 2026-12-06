"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, CheckCircle2, FileText, ShieldCheck, Terminal } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { useNetcradTheme } from "./NetcradThemeContext";

type ReportTab = "summary" | "remediation" | "compliance";

export function NetcradReportingAndCta() {
  const prefersReducedMotion = useReducedMotion();
  const { isDark } = useNetcradTheme();
  const [activeTab, setActiveTab] = useState<ReportTab>("summary");

  return (
    <>
      {/* ── G. REPORTING & REMEDIATION ── */}
      <section
        id="audit-reports"
        aria-label="Reporting and Remediation"
        className={cn(
          "border-b py-20 transition-colors duration-300 sm:py-28 lg:py-32",
          isDark
            ? "border-white/10 bg-[#0B0F17] text-white"
            : "border-[#E5E7EB] bg-[#F3F4F6] text-[#0F172A]"
        )}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F47721]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                <span>REPORTING &amp; REMEDIATION</span>
              </div>

              <h2
                className={cn(
                  "font-editorial text-3xl leading-[1.15] tracking-tight sm:text-4xl",
                  isDark ? "text-white" : "text-[#0F172A]"
                )}
              >
                Actionable reports built for both boards and engineers.
              </h2>

              <p
                className={cn(
                  "mt-4 font-manrope text-base leading-relaxed",
                  isDark ? "text-slate-300" : "text-[#475569]"
                )}
              >
                Skip 200-page PDF dumps. NETCRAD turns every audit cycle into a
                clear posture brief alongside copy-ready remediation steps and
                mapped control evidence.
              </p>

              <ul className="mt-6 space-y-3 font-manrope text-sm">
                {[
                  "Executive scorecard tracking exposure reduction across sprints",
                  "Infrastructure-as-code diffs & verified patch validation steps",
                  "Instant control alignment across ISO 27001, SOC 2 & NIST",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F47721]/15 text-[#F47721]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className={isDark ? "text-slate-200" : "text-[#1E293B]"}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right Interactive Sample Security Report Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className={cn(
                "overflow-hidden rounded-3xl border shadow-xl lg:col-span-7",
                isDark
                  ? "border-white/15 bg-[#121824]"
                  : "border-[#E2E8F0] bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)]"
              )}
            >
              {/* Report Card Header + Tab Bar */}
              <div
                className={cn(
                  "flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4",
                  isDark ? "border-white/10 bg-[#0E131D]" : "border-[#E2E8F0] bg-[#F8FAFC]"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#F47721]" aria-hidden="true" />
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      isDark ? "text-white" : "text-[#0F172A]"
                    )}
                  >
                    SAMPLE AUDIT REPORT · #NC-2026-Q4
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {[
                    { id: "summary", label: "Executive Summary" },
                    { id: "remediation", label: "Remediation Diff" },
                    { id: "compliance", label: "Compliance Map" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as ReportTab)}
                      className={cn(
                        "cursor-pointer rounded-lg px-3 py-1.5 font-manrope text-xs font-semibold transition",
                        activeTab === tab.id
                          ? "bg-[#F47721] text-white"
                          : isDark
                          ? "text-slate-300 hover:bg-white/10"
                          : "text-[#475569] hover:bg-[#E2E8F0]"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Report Tab Content */}
              <div className="p-6 sm:p-8">
                {activeTab === "summary" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div
                        className={cn(
                          "rounded-2xl border p-4",
                          isDark
                            ? "border-white/10 bg-[#0B0F17]"
                            : "border-[#E2E8F0] bg-[#FAF8F4]"
                        )}
                      >
                        <div className="font-mono text-[10px] uppercase text-[#F47721]">
                          Sample Posture Score
                        </div>
                        <div
                          className={cn(
                            "mt-1 font-manrope text-3xl font-bold",
                            isDark ? "text-white" : "text-[#0F172A]"
                          )}
                        >
                          94 / 100
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-emerald-500">
                          Post-Remediation Simulation
                        </div>
                      </div>

                      <div
                        className={cn(
                          "rounded-2xl border p-4",
                          isDark
                            ? "border-white/10 bg-[#0B0F17]"
                            : "border-[#E2E8F0] bg-[#FAF8F4]"
                        )}
                      >
                        <div
                          className={cn(
                            "font-mono text-[10px] uppercase",
                            isDark ? "text-slate-400" : "text-[#64748B]"
                          )}
                        >
                          Critical Risks Open
                        </div>
                        <div
                          className={cn(
                            "mt-1 font-manrope text-3xl font-bold",
                            isDark ? "text-white" : "text-[#0F172A]"
                          )}
                        >
                          02 → 00
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-[#F47721]">
                          Verified Resolved
                        </div>
                      </div>

                      <div
                        className={cn(
                          "rounded-2xl border p-4",
                          isDark
                            ? "border-white/10 bg-[#0B0F17]"
                            : "border-[#E2E8F0] bg-[#FAF8F4]"
                        )}
                      >
                        <div
                          className={cn(
                            "font-mono text-[10px] uppercase",
                            isDark ? "text-slate-400" : "text-[#64748B]"
                          )}
                        >
                          Controls Attested
                        </div>
                        <div
                          className={cn(
                            "mt-1 font-manrope text-3xl font-bold",
                            isDark ? "text-white" : "text-[#0F172A]"
                          )}
                        >
                          98%
                        </div>
                        <div
                          className={cn(
                            "mt-1 font-mono text-[10px]",
                            isDark ? "text-slate-400" : "text-[#64748B]"
                          )}
                        >
                          SOC 2 &amp; ISO 27001
                        </div>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "rounded-2xl border p-4",
                        isDark
                          ? "border-white/10 bg-[#0B0F17]"
                          : "border-[#E2E8F0] bg-[#F8FAFC]"
                      )}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>Illustrative Audit Walkthrough Note</span>
                        <span className="font-mono text-[10px] text-[#F47721]">
                          SAMPLE DATA
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-2 font-manrope text-xs leading-relaxed sm:text-sm",
                          isDark ? "text-slate-300" : "text-[#475569]"
                        )}
                      >
                        Demonstrates how NETCRAD consolidates edge TLS gaps,
                        bucket ACL findings, and IAM token hygiene into one
                        trackable verification ledger.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "remediation" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#F47721]">
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                      <span>Sample Policy Hardening Diff · gw-api-04.conf</span>
                    </div>
                    <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#090D15] p-5 font-mono text-xs leading-relaxed text-slate-200">
{`# Enforce strict TLS & Token Quota (Illustrative Remediation)
- ssl_protocols TLSv1.1 TLSv1.2;
+ ssl_protocols TLSv1.2 TLSv1.3;
+ ssl_prefer_server_ciphers on;
+ limit_req zone=api_burst burst=40 nodelay;`}
                    </pre>
                    <div className="flex items-center gap-2 font-manrope text-xs text-emerald-500">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Automated re-audit verifies header &amp; TLS enforcement after deployment.
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "compliance" && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { code: "ISO 27001 A.8", status: "Aligned", scope: "Technical Vulnerability Mgmt" },
                      { code: "SOC 2 CC7.1", status: "Aligned", scope: "System Monitoring & Detection" },
                      { code: "PCI-DSS Req 11", status: "Verified", scope: "Perimeter & Config Audits" },
                      { code: "NIST CSF DE.CM", status: "Aligned", scope: "Continuous Security Monitoring" },
                    ].map((fw) => (
                      <div
                        key={fw.code}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border p-4",
                          isDark
                            ? "border-white/10 bg-[#0B0F17]"
                            : "border-[#E2E8F0] bg-[#FAF8F4]"
                        )}
                      >
                        <div>
                          <div
                            className={cn(
                              "font-mono text-xs font-bold",
                              isDark ? "text-white" : "text-[#0F172A]"
                            )}
                          >
                            {fw.code}
                          </div>
                          <div
                            className={cn(
                              "mt-0.5 font-manrope text-xs",
                              isDark ? "text-slate-400" : "text-[#64748B]"
                            )}
                          >
                            {fw.scope}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-500">
                          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                          {fw.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── H. FINAL CTA (Sophisticated Netcradus Orange Gradient) ── */}
      <section
        aria-label="Request a NETCRAD Demo"
        className={cn(
          "py-16 transition-colors duration-300 sm:py-24",
          isDark ? "bg-[#090D14]" : "bg-white"
        )}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div
            className="relative overflow-hidden rounded-3xl p-8 text-white shadow-[0_30px_70px_-20px_rgba(244,119,33,0.45)] sm:p-12 lg:p-16"
            style={{
              background:
                "linear-gradient(135deg, #F47721 0%, #EA580C 52%, #C2410C 100%)",
            }}
          >
            {/* Subtle architectural texture overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.45), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 40px 40px, 40px 40px",
              }}
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <span className="inline-block rounded-full border border-white/30 bg-white/15 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  NETCRAD SECURITY AUDIT PLATFORM
                </span>
                <h2 className="font-editorial text-3xl leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  Strengthen your digital infrastructure before attackers test it.
                </h2>
                <p className="font-manrope text-sm leading-relaxed text-white/90 sm:text-base">
                  Connect with Netcradus architects for a guided walkthrough of
                  NETCRAD discovery, vulnerability intelligence, and automated
                  audit reporting.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?product=netcrad"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-white px-7 py-3.5 font-manrope text-sm font-bold text-[#0F172A] shadow-lg transition-all hover:scale-[1.02] hover:bg-[#FAF8F4]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4 text-[#F47721]" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-manrope text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Explore All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
