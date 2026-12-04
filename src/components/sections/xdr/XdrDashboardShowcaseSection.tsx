"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  Bell,
  FileBarChart,
  LayoutDashboard,
  Laptop,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  User,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { XdrWorldThreatMap } from "./XdrWorldThreatMap";
import {
  DetectionsConsoleView,
  EndpointsConsoleView,
  IncidentsConsoleView,
  ReportsConsoleView,
  SettingsConsoleView,
  ThreatIntelConsoleView,
} from "./XdrCenterViews";
import {
  CONSOLE_SIDEBAR_ITEMS,
  ENDPOINT_SUMMARY_CARDS,
  ENDPOINT_TABLE_ROWS,
  OVERVIEW_KPIS,
  THREAT_ACTIVITY_SERIES,
  THREAT_DISTRIBUTION,
  THREAT_INTEL_METRICS,
  TOP_THREATS_LIST,
} from "./xdrDashboardData";

function renderSidebarIcon(id: string) {
  const cls = "w-3.5 h-3.5 shrink-0";
  switch (id) {
    case "dashboard":
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case "endpoints":
      return <Laptop className={cls} aria-hidden="true" />;
    case "detections":
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case "threat-intel":
      return <Activity className={cls} aria-hidden="true" />;
    case "incidents":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "reports":
      return <FileBarChart className={cls} aria-hidden="true" />;
    default:
      return <Settings className={cls} aria-hidden="true" />;
  }
}

export function XdrDashboardShowcaseSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNavId, setActiveNavId] = useState<string>("dashboard");
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);
  const [hoveredSliceId, setHoveredSliceId] = useState<string | null>(null);

  const activeSlice =
    THREAT_DISTRIBUTION.find((s) => s.id === hoveredSliceId) ??
    THREAT_DISTRIBUTION[0];

  const circumference = 2 * Math.PI * 26;
  const donutOffsets = THREAT_DISTRIBUTION.reduce<number[]>((acc, _, idx) => {
    if (idx === 0) return [0];
    const prevSum = THREAT_DISTRIBUTION.slice(0, idx).reduce(
      (sum, item) => sum + item.percentage,
      0
    );
    return [...acc, (prevSum / 100) * circumference];
  }, []);

  return (
    <section
      id="net-xdr-dashboard-showcase"
      aria-labelledby="net-xdr-dashboard-heading"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#08090D] py-16 sm:py-22 lg:py-24 px-4 sm:px-6 lg:px-8 text-white"
    >
      {/* Subtle Architectural Tech Curves & Soft Warm Orange Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 45% at 50% 42%, rgba(244, 119, 33, 0.14) 0%, rgba(244, 119, 33, 0.04) 48%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 w-[420px] h-[420px] rounded-full bg-[#F47721]/10 blur-[120px]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 inset-x-0 w-full h-56 opacity-35"
        fill="none"
      >
        <path
          d="M-60 220 C 260 60, 480 280, 820 120 C 1060 10, 1260 180, 1500 70"
          stroke="#F47721"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M-40 270 C 310 140, 560 300, 920 150 C 1180 40, 1340 220, 1520 140"
          stroke="#FFFFFF"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Top Enterprise Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5 mb-10 sm:mb-12">
          {/* Left Netcradus Brand Identity */}
          <div className="md:col-span-4 flex items-center gap-3 justify-center md:justify-start">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F47721] to-[#C2530A] flex items-center justify-center shadow-[0_6px_20px_-4px_rgba(244,119,33,0.45)] shrink-0">
              <Shield className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            <div>
              <div className="font-manrope text-lg font-bold tracking-tight text-white leading-tight">
                Netcradus
              </div>
              <div className="font-manrope text-[11px] text-white/60">
                Secure Today. Stronger Tomorrow.
              </div>
            </div>
          </div>

          {/* Center Main Title */}
          <div className="md:col-span-4 text-center space-y-1">
            <h2
              id="net-xdr-dashboard-heading"
              className="font-manrope text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-none text-white"
            >
              NET <span className="text-[#F47721]">XDR</span>
            </h2>
            <p className="font-manrope text-xs sm:text-sm font-medium text-white/75 tracking-wide">
              Autonomous Extended Detection &amp; Response
            </p>
          </div>

          {/* Right Restraint Pill */}
          <div className="md:col-span-4 flex justify-center md:justify-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 font-manrope text-xs font-medium text-white/80">
              <span>Unified</span>
              <span className="text-[#F47721]" aria-hidden="true">•</span>
              <span>Intelligent</span>
              <span className="text-[#F47721]" aria-hidden="true">•</span>
              <span>Proactive</span>
            </div>
          </div>
        </div>

        {/* ── STAGED 3-PANEL DARK SOC CONSOLE TRIPTYCH ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.64fr)_minmax(0,0.82fr)] gap-3.5 lg:gap-4 items-stretch">
          {/* LEFT FLANKING PANEL: ENDPOINT MANAGEMENT */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "order-2 xl:order-1 xl:my-4 rounded-2xl border bg-[#111319]/95 backdrop-blur-xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.85)]",
              activeNavId === "endpoints"
                ? "border-[#F47721] ring-1 ring-[#F47721]/40"
                : "border-white/12 hover:border-[#F47721]/45"
            )}
          >
            <div>
              {/* Mini Window Header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#F47721]/15 border border-[#F47721]/40 flex items-center justify-center">
                    <Shield className="w-3 h-3 text-[#F47721]" aria-hidden="true" />
                  </span>
                  <span className="font-manrope text-xs font-bold text-white">
                    Netcradus
                  </span>
                </div>
                <span className="rounded bg-white/[0.05] border border-white/10 px-2 py-0.5 font-mono text-[9px] text-white/55">
                  Assets · Sample View
                </span>
              </div>

              <h3 className="font-manrope text-sm font-bold text-white mb-2.5">
                Endpoint Management
              </h3>

              {/* 4 Compact Endpoint Summary Metrics */}
              <div className="grid grid-cols-4 gap-1.5 mb-3.5">
                {ENDPOINT_SUMMARY_CARDS.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-lg bg-[#171B24] border border-white/[0.07] p-2 text-center"
                  >
                    <div
                      className={cn(
                        "font-manrope text-xs sm:text-sm font-bold",
                        card.tone === "green"
                          ? "text-emerald-400"
                          : card.tone === "orange"
                          ? "text-[#F47721]"
                          : card.tone === "muted"
                          ? "text-white/65"
                          : "text-white"
                      )}
                    >
                      {card.value}
                    </div>
                    <div className="font-manrope text-[9.5px] text-white/55 truncate mt-0.5">
                      {card.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Endpoint Status Table */}
              <div className="rounded-xl bg-[#0C0E13] border border-white/[0.07] overflow-hidden">
                <div className="grid grid-cols-12 px-2.5 py-1.5 border-b border-white/[0.07] font-mono text-[9px] uppercase tracking-wider text-white/45">
                  <span className="col-span-4">Device</span>
                  <span className="col-span-3">OS</span>
                  <span className="col-span-3">Status</span>
                  <span className="col-span-2 text-right">Seen</span>
                </div>
                <div className="divide-y divide-white/[0.05]">
                  {ENDPOINT_TABLE_ROWS.map((row) => (
                    <div
                      key={row.device}
                      className="grid grid-cols-12 items-center px-2.5 py-2 text-[10.5px] hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="col-span-4 font-mono text-white/85 truncate pr-1">
                        {row.device}
                      </span>
                      <span className="col-span-3 font-manrope text-white/60 truncate">
                        {row.os}
                      </span>
                      <span className="col-span-3 inline-flex items-center gap-1 font-medium">
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full shrink-0",
                            row.status === "Healthy"
                              ? "bg-emerald-400"
                              : row.status === "At Risk"
                              ? "bg-[#F47721]"
                              : "bg-slate-500"
                          )}
                        />
                        <span
                          className={cn(
                            "truncate text-[10px]",
                            row.status === "Healthy"
                              ? "text-emerald-300"
                              : row.status === "At Risk"
                              ? "text-[#FDBA74]"
                              : "text-slate-400"
                          )}
                        >
                          {row.status}
                        </span>
                      </span>
                      <span className="col-span-2 text-right font-mono text-[9px] text-white/45">
                        {row.lastSeen.replace(" ago", "")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-white/[0.06] flex items-center justify-between font-mono text-[9.5px] text-white/45">
              <span>Fleet Inventory Overview</span>
              <span className="text-[#F47721]">1,248 Managed</span>
            </div>
          </motion.div>

          {/* CENTER DOMINANT PANEL: SECURITY OVERVIEW CONSOLE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 xl:order-2 md:col-span-2 xl:col-span-1 rounded-2xl border border-[#F47721]/45 bg-[#12151D]/95 backdrop-blur-xl shadow-[0_34px_90px_-20px_rgba(0,0,0,0.92),0_0_52px_-20px_rgba(244,119,33,0.22)] overflow-hidden grid grid-cols-1 sm:grid-cols-[142px_1fr]"
          >
            {/* Left Console Navigation Rail */}
            <div className="bg-[#0B0D12] border-b sm:border-b-0 sm:border-r border-white/[0.08] p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 px-1.5 pb-3 mb-2.5 border-b border-white/[0.07]">
                  <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#F47721] to-[#C2530A] flex items-center justify-center shrink-0">
                    <Shield className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-manrope text-xs font-bold text-white leading-tight truncate">
                      Netcradus
                    </div>
                    <div className="font-manrope text-[8.5px] text-white/45 truncate">
                      NET XDR Console
                    </div>
                  </div>
                </div>

                <nav
                  aria-label="NET XDR Console Sections"
                  className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0"
                >
                  {CONSOLE_SIDEBAR_ITEMS.map((item) => {
                    const isActive = item.id === activeNavId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNavId(item.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-manrope text-[11px] font-medium whitespace-nowrap transition-all text-left",
                          isActive
                            ? "bg-[#F47721] text-white font-semibold shadow-[0_4px_14px_-4px_rgba(244,119,33,0.65)]"
                            : "text-white/60 hover:text-white hover:bg-white/[0.05]"
                        )}
                      >
                        {renderSidebarIcon(item.id)}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="hidden sm:block pt-3 border-t border-white/[0.06] font-mono text-[9px] text-white/40 px-1.5">
                UI Interface Preview
              </div>
            </div>

            {/* Main Dashboard Content Area */}
            <div className="p-3.5 sm:p-4 space-y-3.5 bg-gradient-to-b from-[#131720] to-[#0E1117]">
              {/* Top Console Search & Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                <div className="font-manrope text-xs font-bold tracking-tight text-white">
                  NET <span className="text-[#F47721]">XDR</span>
                </div>

                <div className="flex-1 max-w-[230px] mx-1">
                  <div className="flex items-center gap-2 rounded-lg bg-[#0A0C10] border border-white/[0.08] px-2.5 py-1 text-white/45">
                    <Search className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="font-manrope text-[10px] truncate">
                      Search telemetry, hosts, IOCs...
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-white/55">
                  <span className="w-6 h-6 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center">
                    <Bell className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span className="w-6 h-6 rounded-full bg-[#F47721]/20 border border-[#F47721]/50 flex items-center justify-center text-[#F47721]">
                    <User className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Overview Heading & Representative View Tag */}
              <div className="flex items-center justify-between gap-2">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={`title-${activeNavId}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="font-manrope text-base sm:text-lg font-bold text-white tracking-tight"
                  >
                    {activeNavId === "dashboard"
                      ? "Security Overview"
                      : activeNavId === "endpoints"
                      ? "Endpoint Management"
                      : activeNavId === "detections"
                      ? "Detections & Alerts"
                      : activeNavId === "threat-intel"
                      ? "Threat Intelligence"
                      : activeNavId === "incidents"
                      ? "Incident Response"
                      : activeNavId === "reports"
                      ? "Security Reports"
                      : "Policy & Settings"}
                  </motion.h3>
                </AnimatePresence>

                <span className="rounded-full border border-[#F47721]/35 bg-[#F47721]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#FDBA74]">
                  {
                    CONSOLE_SIDEBAR_ITEMS.find((n) => n.id === activeNavId)
                      ?.label
                  }{" "}
                  View
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNavId}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="min-h-[325px]"
                >
                  {activeNavId === "endpoints" ? (
                    <EndpointsConsoleView />
                  ) : activeNavId === "detections" ? (
                    <DetectionsConsoleView />
                  ) : activeNavId === "threat-intel" ? (
                    <ThreatIntelConsoleView />
                  ) : activeNavId === "incidents" ? (
                    <IncidentsConsoleView />
                  ) : activeNavId === "reports" ? (
                    <ReportsConsoleView />
                  ) : activeNavId === "settings" ? (
                    <SettingsConsoleView />
                  ) : (
                    <div className="space-y-3.5">
                      {/* Top 4 KPI Summary Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {OVERVIEW_KPIS.map((kpi) => (
                          <div
                            key={kpi.id}
                            className="rounded-xl bg-[#181C26]/90 border border-white/[0.08] hover:border-[#F47721]/45 p-2.5 transition-colors"
                          >
                            <div className="font-manrope text-[10px] text-white/55 truncate">
                              {kpi.label}
                            </div>
                            <div
                              className={cn(
                                "font-manrope text-lg sm:text-xl font-bold mt-0.5 leading-tight",
                                kpi.deltaTone === "critical"
                                  ? "text-[#F47721]"
                                  : "text-white"
                              )}
                            >
                              {kpi.value}
                            </div>
                            <div
                              className={cn(
                                "font-mono text-[9.5px] mt-1",
                                kpi.deltaTone === "positive"
                                  ? "text-emerald-400"
                                  : kpi.deltaTone === "critical"
                                  ? "text-[#FDBA74]"
                                  : "text-sky-300"
                              )}
                            >
                              {kpi.delta}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Lower 3 Visual Analytics Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        {/* 1. Threat Activity Chart */}
                        <div className="sm:col-span-4 rounded-xl bg-[#161A23] border border-white/[0.07] p-2.5 sm:p-3 flex flex-col justify-between">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-manrope text-[11px] font-semibold text-white">
                              Threat Activity
                            </span>
                            <span className="font-mono text-[9px] text-[#F47721]">
                              {hoveredDayIdx !== null
                                ? `${THREAT_ACTIVITY_SERIES[hoveredDayIdx].day}: ${THREAT_ACTIVITY_SERIES[hoveredDayIdx].label}`
                                : "Weekly Trend"}
                            </span>
                          </div>

                          <svg
                            viewBox="0 0 180 76"
                            className="w-full h-22 overflow-visible"
                            fill="none"
                            aria-label="Threat Activity Trend Chart"
                          >
                            <defs>
                              <linearGradient id="xdrActivityFill" x1="0" y1="0" x2="0" y2="76" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#F47721" stopOpacity="0.32" />
                                <stop offset="100%" stopColor="#F47721" stopOpacity="0.01" />
                              </linearGradient>
                            </defs>

                            <path
                              d="M0 20H180M0 44H180M0 66H180"
                              stroke="rgba(255,255,255,0.05)"
                              strokeWidth="0.8"
                            />

                            <path
                              d="M10 54 L36 42 L62 48 L88 28 L114 34 L140 14 L168 20 L168 68 L10 68 Z"
                              fill="url(#xdrActivityFill)"
                            />

                            <motion.path
                              d="M10 54 L36 42 L62 48 L88 28 L114 34 L140 14 L168 20"
                              stroke="#F47721"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={prefersReducedMotion ? false : { pathLength: 0 }}
                              whileInView={{ pathLength: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{ duration: 0.9, ease: "easeOut" }}
                            />

                            {[10, 36, 62, 88, 114, 140, 168].map((xCoord, i) => {
                              const yMap = [54, 42, 48, 28, 34, 14, 20];
                              return (
                                <circle
                                  key={THREAT_ACTIVITY_SERIES[i].day}
                                  cx={xCoord}
                                  cy={yMap[i]}
                                  r={hoveredDayIdx === i ? 4 : 2.6}
                                  fill="#F47721"
                                  stroke="#161A23"
                                  strokeWidth="1.2"
                                  className="cursor-pointer"
                                  onMouseEnter={() => setHoveredDayIdx(i)}
                                  onMouseLeave={() => setHoveredDayIdx(null)}
                                />
                              );
                            })}
                          </svg>

                          <div className="flex items-center justify-between font-mono text-[8.5px] text-white/45 pt-1">
                            {THREAT_ACTIVITY_SERIES.map((pt) => (
                              <span key={pt.day}>{pt.day}</span>
                            ))}
                          </div>
                        </div>

                        {/* 2. Threat Distribution Donut */}
                        <div className="sm:col-span-4 rounded-xl bg-[#161A23] border border-white/[0.07] p-2.5 sm:p-3 flex flex-col justify-between">
                          <span className="font-manrope text-[11px] font-semibold text-white mb-1">
                            Threat Distribution
                          </span>

                          <div className="flex flex-col items-center gap-2 my-1">
                            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                              <svg viewBox="0 0 68 68" className="w-full h-full -rotate-90" fill="none">
                                <circle
                                  cx="34"
                                  cy="34"
                                  r="26"
                                  stroke="rgba(255,255,255,0.08)"
                                  strokeWidth="7"
                                />
                                {THREAT_DISTRIBUTION.map((slice, idx) => {
                                  const segLen = (slice.percentage / 100) * circumference;
                                  const gap = 2.5;
                                  return (
                                    <circle
                                      key={slice.id}
                                      cx="34"
                                      cy="34"
                                      r="26"
                                      stroke={slice.color}
                                      strokeWidth={hoveredSliceId === slice.id ? "8" : "7"}
                                      strokeDasharray={`${Math.max(segLen - gap, 0)} ${circumference}`}
                                      strokeDashoffset={-donutOffsets[idx]}
                                      strokeLinecap="round"
                                      className="cursor-pointer transition-all"
                                      onMouseEnter={() => setHoveredSliceId(slice.id)}
                                      onMouseLeave={() => setHoveredSliceId(null)}
                                    />
                                  );
                                })}
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                                <span className="font-manrope text-xs font-bold text-white leading-none">
                                  {activeSlice.percentage}%
                                </span>
                                <span className="font-manrope text-[7.5px] text-white/55 mt-0.5">
                                  {activeSlice.label}
                                </span>
                              </div>
                            </div>

                            <div className="w-full space-y-1">
                              {THREAT_DISTRIBUTION.map((slice) => (
                                <div
                                  key={slice.id}
                                  onMouseEnter={() => setHoveredSliceId(slice.id)}
                                  onMouseLeave={() => setHoveredSliceId(null)}
                                  className="flex items-center justify-between text-[10px] cursor-default"
                                >
                                  <span className="inline-flex items-center gap-1.5 text-white/80">
                                    <span
                                      className="w-2 h-2 rounded-full shrink-0"
                                      style={{ backgroundColor: slice.color }}
                                    />
                                    <span>{slice.label}</span>
                                  </span>
                                  <span className="font-mono text-white/85 font-semibold">
                                    {slice.percentage}%
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* 3. Global Threat Map Mini Panel */}
                        <div className="sm:col-span-4 rounded-xl bg-[#161A23] border border-white/[0.07] p-2.5 sm:p-3 flex flex-col justify-between">
                          <span className="font-manrope text-[11px] font-semibold text-white mb-1.5">
                            Global Threat Map
                          </span>
                          <div className="flex-1 flex items-center">
                            <XdrWorldThreatMap />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* RIGHT FLANKING PANEL: THREAT INTELLIGENCE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "order-3 xl:my-4 rounded-2xl border bg-[#111319]/95 backdrop-blur-xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.85)]",
              activeNavId === "threat-intel"
                ? "border-[#F47721] ring-1 ring-[#F47721]/40"
                : "border-white/12 hover:border-[#F47721]/45"
            )}
          >
            <div>
              {/* Mini Header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#F47721]/15 border border-[#F47721]/40 flex items-center justify-center">
                    <Shield className="w-3 h-3 text-[#F47721]" aria-hidden="true" />
                  </span>
                  <span className="font-manrope text-xs font-bold text-white">
                    Netcradus
                  </span>
                </div>
                <span className="rounded bg-white/[0.05] border border-white/10 px-2 py-0.5 font-mono text-[9px] text-white/55">
                  Intel Feeds
                </span>
              </div>

              <h3 className="font-manrope text-sm font-bold text-white mb-2.5">
                Threat Intelligence
              </h3>

              {/* Map + Stat Stack */}
              <div className="grid grid-cols-12 gap-2.5 mb-4 items-center">
                <div className="col-span-7">
                  <XdrWorldThreatMap compact />
                </div>
                <div className="col-span-5 space-y-2">
                  {THREAT_INTEL_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-[#171B24] border border-white/[0.07] px-2.5 py-1.5"
                    >
                      <div className="font-manrope text-[9.5px] text-white/55 truncate">
                        {m.label}
                      </div>
                      <div className="font-manrope text-xs sm:text-sm font-bold text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Threats Bar List */}
              <div className="space-y-2.5 rounded-xl bg-[#0C0E13] border border-white/[0.07] p-3">
                <div className="font-manrope text-[11px] font-semibold text-white">
                  Top Threats
                </div>

                <div className="space-y-2.5">
                  {TOP_THREATS_LIST.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="inline-flex items-center gap-1.5 text-white/80 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                          <span>{item.name}</span>
                        </span>
                        <span className="font-mono text-white/85 font-semibold">
                          {item.displayShare}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { width: 0 }}
                          whileInView={{ width: `${Math.min(item.share * 2.2, 92)}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#F47721] to-[#FB923C]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-white/[0.06] flex items-center justify-between font-mono text-[9.5px] text-white/45">
              <span>Correlated IOC Engine</span>
              <span className="text-[#F47721]">18 Sources</span>
            </div>
          </motion.div>
        </div>

        {/* Discreet Product Preview Caption */}
        <p className="mt-6 text-center font-manrope text-[11px] text-white/45">
          Representative NET XDR Security Operations console interface highlighting endpoint posture, behavioral analytics, and threat intelligence views.
        </p>
      </div>
    </section>
  );
}

export default XdrDashboardShowcaseSection;
