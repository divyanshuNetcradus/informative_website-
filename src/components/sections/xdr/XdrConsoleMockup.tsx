"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Bell,
  Eye,
  MonitorCheck,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CONSOLE_CAPABILITIES } from "./xdrArchitectureData";

function renderPillarIcon(
  key: "visibility" | "alerts" | "analytics" | "intel" | "incidents"
) {
  const cls = "w-4 h-4 text-[#F47721]";
  switch (key) {
    case "visibility":
      return <Eye className={cls} aria-hidden="true" />;
    case "alerts":
      return <Bell className={cls} aria-hidden="true" />;
    case "analytics":
      return <Activity className={cls} aria-hidden="true" />;
    case "intel":
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case "incidents":
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function XdrConsoleOperationalShowcase() {
  const [activeId, setActiveId] = useState<string>(CONSOLE_CAPABILITIES[0].id);

  return (
    <section
      aria-labelledby="net-xdr-console-showcase-heading"
      className="w-full border-t border-[#E6E2DA] bg-white py-18 sm:py-22 px-4 sm:px-6 lg:px-8 text-[#16191F]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Console Explanation & Interactive Visibility Modules */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F47721]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                <span>NET XDR CONSOLE</span>
              </div>
              <h2
                id="net-xdr-console-showcase-heading"
                className="font-manrope text-3xl sm:text-[2.15rem] font-bold tracking-[-0.025em] text-[#16191F]"
              >
                Unified Security Operations Command
              </h2>
              <p className="font-manrope text-sm sm:text-base text-[#5D6572] leading-relaxed">
                Inspect correlated endpoint posture, prioritized alerts, and
                automated containment outcomes from one Netcradus interface.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="NET XDR Console Modules"
              className="space-y-2"
            >
              {CONSOLE_CAPABILITIES.map((cap) => {
                const isSelected = activeId === cap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(cap.id)}
                    className={cn(
                      "w-full text-left rounded-xl border px-4 py-3 flex items-start gap-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]/50",
                      isSelected
                        ? "bg-[#FFF8F2] border-[#F47721]/65 shadow-[0_8px_20px_-14px_rgba(244,119,33,0.28)]"
                        : "bg-[#FAF9F7] border-[#E7E3DC] hover:border-[#D5CFC5]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0",
                        isSelected
                          ? "bg-white border-[#F47721]/40"
                          : "bg-white border-[#E5E2DA]"
                      )}
                    >
                      {renderPillarIcon(cap.iconKey)}
                    </span>
                    <div>
                      <div className="font-manrope text-sm font-bold text-[#16191F]">
                        {cap.title}
                      </div>
                      <div className="font-manrope text-xs text-[#646D7A] mt-0.5">
                        {cap.detail}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Expansive Netcradus NET XDR Console Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DFDBD2] bg-[#16191F] p-2.5 sm:p-3.5 shadow-[0_28px_72px_-24px_rgba(17,19,24,0.28)]">
              {/* Top Console Window Chrome — Netcradus Branded */}
              <div className="flex items-center justify-between px-2.5 pb-2.5 text-white/75">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-[#F47721] flex items-center justify-center font-manrope text-[11px] font-black text-white">
                    N
                  </span>
                  <span className="font-manrope text-xs font-bold tracking-tight text-white">
                    Netcradus <span className="text-[#F47721]">NET XDR</span>
                  </span>
                </div>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-white/75">
                  ENTERPRISE CONSOLE
                </span>
              </div>

              {/* Console Application Canvas */}
              <div className="rounded-xl bg-[#F8FAFC] border border-white/10 overflow-hidden grid grid-cols-1 sm:grid-cols-[52px_1fr]">
                {/* Left Navigation Rail */}
                <div className="hidden sm:flex bg-[#111319] py-4 flex-col items-center gap-3.5 text-white/45 border-r border-white/10">
                  {CONSOLE_CAPABILITIES.map((cap) => (
                    <button
                      key={cap.id}
                      type="button"
                      aria-label={`Highlight ${cap.title}`}
                      onClick={() => setActiveId(cap.id)}
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                        activeId === cap.id
                          ? "bg-[#F47721]/20 text-[#F47721] border border-[#F47721]/40"
                          : "hover:text-white/80"
                      )}
                    >
                      {renderPillarIcon(cap.iconKey)}
                    </button>
                  ))}
                </div>

                {/* Main Analytical Modules Grid */}
                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Endpoint Visibility Card */}
                    <motion.div
                      animate={{
                        borderColor:
                          activeId === "endpoint-visibility"
                            ? "rgba(244,119,33,0.75)"
                            : "rgba(226,232,240,0.9)",
                      }}
                      className="rounded-xl bg-white border p-3.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-manrope text-xs font-bold text-[#16191F]">
                          Endpoint visibility
                        </span>
                        <MonitorCheck className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                      </div>
                      <p className="font-manrope text-[11px] text-slate-500 mb-2.5">
                        Workstations · Servers · Mobile · Cloud
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 flex-1 rounded-full bg-emerald-500/80" />
                        <span className="h-2 w-8 rounded-full bg-amber-400/85" />
                        <span className="h-2 w-4 rounded-full bg-rose-500/85" />
                      </div>
                    </motion.div>

                    {/* Security Alerts Card */}
                    <motion.div
                      animate={{
                        borderColor:
                          activeId === "security-alerts"
                            ? "rgba(244,119,33,0.75)"
                            : "rgba(226,232,240,0.9)",
                      }}
                      className="rounded-xl bg-white border p-3.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-manrope text-xs font-bold text-[#16191F]">
                          Security alerts
                        </span>
                        <Bell className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between rounded-md bg-rose-50/70 px-2.5 py-1 border border-rose-200/70">
                          <span className="font-medium text-rose-900">Malicious Endpoint</span>
                          <span className="font-semibold text-rose-700">Isolated</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-emerald-50/70 px-2.5 py-1 border border-emerald-200/70">
                          <span className="font-medium text-emerald-900">Benign Endpoint</span>
                          <span className="font-semibold text-emerald-700">Allowed</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Detection Analytics & Threat Intelligence */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                    <motion.div
                      animate={{
                        borderColor:
                          activeId === "detection-analytics"
                            ? "rgba(244,119,33,0.75)"
                            : "rgba(226,232,240,0.9)",
                      }}
                      className="sm:col-span-7 rounded-xl bg-white border p-3.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-manrope text-xs font-bold text-[#16191F]">
                          Detection analytics
                        </span>
                        <span className="font-mono text-[10px] text-[#F47721] font-semibold">
                          Behavioral Correlation
                        </span>
                      </div>
                      <svg viewBox="0 0 220 64" className="w-full h-16" fill="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="consoleAreaGrad" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#F47721" stopOpacity="0.24" />
                            <stop offset="100%" stopColor="#F47721" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M4 50 C34 48, 52 28, 84 32 C116 36, 136 14, 172 18 C194 20, 206 10, 216 8 L216 60 L4 60 Z"
                          fill="url(#consoleAreaGrad)"
                        />
                        <path
                          d="M4 50 C34 48, 52 28, 84 32 C116 36, 136 14, 172 18 C194 20, 206 10, 216 8"
                          stroke="#F47721"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle cx="172" cy="18" r="3.5" fill="#F47721" />
                        <circle cx="216" cy="8" r="3.5" fill="#16191F" />
                      </svg>
                    </motion.div>

                    <motion.div
                      animate={{
                        borderColor:
                          activeId === "threat-intelligence"
                            ? "rgba(244,119,33,0.75)"
                            : "rgba(226,232,240,0.9)",
                      }}
                      className="sm:col-span-5 rounded-xl bg-white border p-3.5 shadow-xs flex flex-col justify-between"
                    >
                      <span className="font-manrope text-xs font-bold text-[#16191F]">
                        Threat intelligence
                      </span>
                      <div className="flex items-center justify-center py-1">
                        <svg viewBox="0 0 80 56" className="w-24 h-14" fill="none" aria-hidden="true">
                          <circle cx="40" cy="28" r="20" stroke="#E2E8F0" strokeWidth="6" />
                          <circle
                            cx="40"
                            cy="28"
                            r="20"
                            stroke="#F47721"
                            strokeWidth="6"
                            strokeDasharray="78 48"
                            strokeLinecap="round"
                          />
                          <circle
                            cx="40"
                            cy="28"
                            r="20"
                            stroke="#10B981"
                            strokeWidth="6"
                            strokeDasharray="28 98"
                            strokeDashoffset="-80"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <span className="font-manrope text-[10.5px] text-slate-500 text-center">
                        Multi-source Signal Enrichment
                      </span>
                    </motion.div>
                  </div>

                  {/* Incident Monitoring Strip */}
                  <motion.div
                    animate={{
                      borderColor:
                        activeId === "incident-monitoring"
                          ? "rgba(244,119,33,0.75)"
                          : "rgba(226,232,240,0.9)",
                    }}
                    className="rounded-xl bg-white border p-3.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-manrope text-xs font-bold text-[#16191F]">
                        Incident monitoring
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        Policy Enforced
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-manrope text-[11px] text-slate-600">
                      <div className="rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1.5">
                        Processes · Terminated
                      </div>
                      <div className="rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1.5">
                        Suspicious Files · Quarantined
                      </div>
                      <div className="rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1.5">
                        Posture Policies · Verified
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default XdrConsoleOperationalShowcase;
