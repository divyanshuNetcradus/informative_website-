"use client";

import React, { useState } from "react";
import {
  Bell,
  Briefcase,
  Calendar,
  ChevronDown,
  FileText,
  Home,
  LayoutGrid,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const QUICK_MEMOS = [
  {
    id: "emails",
    accentBar: "from-[#F59E0B] to-[#F47721]",
    lines: ["netcradusgeneral@gmail.com", "netcradusdeveloper@gmail.com"],
    badge: "In 21 days",
  },
  {
    id: "crm-vuln",
    accentBar: "from-[#14B8A6] to-[#0D9488]",
    lines: ["Cybersecurity CRM", "Vulnerability Management"],
    badge: "In 21 days",
  },
  {
    id: "asm-ai",
    accentBar: "from-[#3B82F6] to-[#2563EB]",
    lines: ["Attack Surface Management", "AI Copilot"],
    badge: "In 21 days",
  },
  {
    id: "iam-mdm",
    accentBar: "from-[#6366F1] to-[#4F46E5]",
    lines: ["IAM Tool", "MDM Tool", "Active Directory Control Point"],
    badge: "Active suite",
  },
];

const WORKSPACE_TASKS = [
  {
    id: "t1",
    accentBar: "from-[#F47721] to-[#E05E14]",
    lines: ["Review Q4 enterprise pipeline", "Assign 4 priority leads"],
    badge: "Due today",
  },
  {
    id: "t2",
    accentBar: "from-[#14B8A6] to-[#0D9488]",
    lines: ["SOC telemetry sync audit", "Verify RBAC role mapping"],
    badge: "Tomorrow",
  },
  {
    id: "t3",
    accentBar: "from-[#3B82F6] to-[#2563EB]",
    lines: ["Customer onboarding call", "Netcradus UK Governance"],
    badge: "Thursday",
  },
  {
    id: "t4",
    accentBar: "from-[#6366F1] to-[#4F46E5]",
    lines: ["Prepare compliance report", "ISO & SOC2 export ready"],
    badge: "In 3 days",
  },
];

export function CrmLaptopShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [workspaceTab, setWorkspaceTab] = useState<"notes" | "tasks">("notes");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState(0);

  const activeItems = (workspaceTab === "notes" ? QUICK_MEMOS : WORKSPACE_TASKS).filter(
    (item) =>
      !searchQuery.trim() ||
      item.lines.some((line) =>
        line.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
  );

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full flex flex-col items-center lg:items-end justify-center pt-4 lg:pt-6 pb-8 select-none"
    >
      {/* Realistic Perspective MacBook Container Floating Above Warm Cream Floor */}
      <div
        className="relative z-10 w-full max-w-[650px] px-2 sm:px-4"
        style={{ perspective: "1800px" }}
      >
        <div
          style={{
            transform: "rotateY(-10deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Display Lid */}
          <div
            className="relative rounded-t-[16px] sm:rounded-t-[20px] bg-[#121316] p-[8px] sm:p-[10px] pb-[10px] sm:pb-[12px] border border-[#2C2E33] shadow-[0_24px_55px_-18px_rgba(18,19,22,0.4)]"
            style={{
              transformOrigin: "bottom center",
            }}
          >
            {/* Subtle Metallic Lid Specular Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-t-[20px] border border-white/10"
            />

            {/* Camera Notch */}
            <div
              aria-hidden="true"
              className="mx-auto mb-1 w-14 sm:w-20 h-[6px] sm:h-[7px] rounded-b-md bg-[#09090B] flex items-center justify-center"
            >
              <span className="w-1 h-1 rounded-full bg-[#2B3340]" />
            </div>

            {/* Crisp Chrome + Netcradus System Overview UI Screen */}
            <div className="rounded-[8px] sm:rounded-[11px] overflow-hidden bg-white text-[#17191D] shadow-inner border border-black/15">
              {/* Browser Tab & Address Strip */}
              <div className="bg-[#F1F3F6] border-b border-[#E1E5EC] px-2.5 py-1 flex items-center justify-between gap-2 text-[8px] sm:text-[9px] text-[#5B6270]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
                  <span className="ml-1.5 rounded-t bg-white px-2 py-0.5 font-manrope font-semibold text-[#1E232D] shadow-2xs">
                    Net Dashboard
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-0.5 border border-[#DDE2EA] text-[8px] text-[#6B7280] w-[42%] truncate">
                  <Shield className="w-2.5 h-2.5 text-[#10B981] shrink-0" />
                  <span className="truncate">crm.netcradus.io/system-overview</span>
                </div>
                <div className="flex items-center gap-1 text-[8px] font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F47721]/20 text-[#F47721] flex items-center justify-center font-bold">
                    N
                  </span>
                </div>
              </div>

              {/* Inner Web Application Frame */}
              <div className="flex min-h-[228px] sm:min-h-[268px] bg-[#F8FAFC]">
                {/* Left Slim Dashboard Icon Sidebar */}
                <div className="w-8 sm:w-9 bg-white border-r border-[#EAECEF] py-2 flex flex-col items-center justify-between shrink-0">
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="font-manrope text-[9px] sm:text-[10px] font-extrabold tracking-tight text-[#171717]">
                      N<span className="text-[#F47721]">C</span>
                    </span>
                    {[Home, Users, Briefcase, Calendar, LayoutGrid, Settings].map(
                      (Icon, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActiveNav(i)}
                          aria-label={`Dashboard section ${i + 1}`}
                          className={cn(
                            "w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center transition-colors cursor-pointer",
                            activeNav === i
                              ? "bg-[#FFF1E6] text-[#F47721]"
                              : "text-[#8A92A1] hover:bg-[#F3F4F6] hover:text-[#17191D]"
                          )}
                        >
                          <Icon className="w-3 h-3" />
                        </button>
                      )
                    )}
                  </div>
                  <span className="w-4 h-4 rounded-full bg-[#F3F4F6] text-[7px] font-bold text-[#64748B] flex items-center justify-center">
                    M
                  </span>
                </div>

                {/* Main Application Content Canvas */}
                <div className="flex-1 min-w-0 flex flex-col">
                  {/* Top App Bar */}
                  <div className="bg-white border-b border-[#ECEFF3] px-3 py-1.5 flex items-center justify-between gap-2">
                    <div className="font-manrope text-[10px] sm:text-xs font-extrabold tracking-tight text-[#171717]">
                      NETCR<span className="text-[#F47721]">ADUS</span>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#F5F7FA] border border-[#E5E9F0] px-2.5 py-0.5 w-44 text-[8.5px] text-[#8E96A4]">
                      <Search className="w-2.5 h-2.5 shrink-0" />
                      <span>Search tasks, accounts, views...</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[#64748B]">
                      <Bell className="w-3 h-3" />
                      <span className="rounded-full bg-[#FFF2E8] text-[#F47721] px-1.5 py-0.5 text-[7.5px] font-bold">
                        MG
                      </span>
                    </div>
                  </div>

                  {/* System Overview Hero Band */}
                  <div
                    className="px-3 sm:px-3.5 pt-2.5 pb-2"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(246,243,255,0.85) 0%, rgba(255,248,243,0.75) 60%, #F8FAFC 100%)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div>
                        <div className="font-manrope text-xs sm:text-[13px] font-bold text-[#17191D] leading-tight">
                          System Overview
                        </div>
                        <div className="font-manrope text-[7.5px] sm:text-[8px] text-[#6B7280] mt-0.5">
                          Welcome back, Mohit Sharma. Monitoring 22 registered users.
                        </div>
                      </div>

                      {/* Interactive Search + Filter Controls */}
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search user..."
                          aria-label="Filter CRM workspace"
                          className="w-20 sm:w-24 rounded-md border border-[#DFE4EC] bg-white px-2 py-0.5 text-[8px] text-[#17191D] focus:outline-none focus:border-[#F47721]"
                        />
                        <button
                          type="button"
                          onClick={() => setSearchQuery((q) => q.trim())}
                          className="rounded-md bg-[#F47721] hover:bg-[#E2620F] px-2 py-0.5 text-[8px] font-semibold text-white cursor-pointer transition-colors"
                        >
                          Search
                        </button>
                        <span className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-[#DFE4EC] bg-white px-1.5 py-0.5 text-[8px] font-medium text-[#475569]">
                          Filter by Role <ChevronDown className="w-2.5 h-2.5" />
                        </span>
                      </div>
                    </div>

                    {/* 4 KPI Summary Tiles */}
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {[
                        {
                          label: "TOTAL EMPLOYEES",
                          val: "19",
                          tint: "bg-[#FFF0E6] text-[#F47721]",
                          Icon: Users,
                        },
                        {
                          label: "PRESENT TODAY",
                          val: "11",
                          tint: "bg-[#E6FAF4] text-[#10B981]",
                          Icon: UserCheck,
                        },
                        {
                          label: "ON LEAVE",
                          val: "0",
                          tint: "bg-[#EEF2FF] text-[#6366F1]",
                          Icon: Calendar,
                        },
                        {
                          label: "CLIENT SUPPORT",
                          val: "2",
                          tint: "bg-[#FEF3C7] text-[#D97706]",
                          Icon: Shield,
                        },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-lg bg-white border border-[#ECEFF4] p-1.5 sm:p-2 shadow-2xs flex items-start justify-between gap-1"
                        >
                          <div className="min-w-0">
                            <div className="font-manrope text-[5.5px] sm:text-[6.2px] font-bold tracking-[0.05em] text-[#7A8291] truncate">
                              {stat.label}
                            </div>
                            <div className="font-manrope text-xs sm:text-sm font-extrabold text-[#17191D] mt-0.5">
                              {stat.val}
                            </div>
                          </div>
                          <span
                            className={cn(
                              "w-4 h-4 rounded-full shrink-0 flex items-center justify-center",
                              stat.tint
                            )}
                          >
                            <stat.Icon className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Workspace Interactive Panel */}
                  <div className="relative flex-1 px-3 sm:px-3.5 pb-2.5 pt-1">
                    <div className="rounded-xl bg-white border border-[#EAECEF] p-2 shadow-2xs">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-manrope text-[9.5px] sm:text-[10px] font-bold text-[#17191D]">
                            Workspace
                          </span>
                          <span className="inline-flex items-center gap-0.5 rounded-full border border-[#E2E8F0] px-1.5 py-0.5 text-[7px] font-semibold text-[#475569]">
                            <Plus className="w-2 h-2" /> Add Memo
                          </span>
                        </div>

                        <div className="inline-flex items-center rounded-full bg-[#F3F4F6] p-0.5 text-[7px] font-semibold">
                          <button
                            type="button"
                            onClick={() => setWorkspaceTab("notes")}
                            className={cn(
                              "px-2 py-0.5 rounded-full transition-colors cursor-pointer",
                              workspaceTab === "notes"
                                ? "bg-[#F47721] text-white"
                                : "text-[#64748B]"
                            )}
                          >
                            Notes
                          </button>
                          <button
                            type="button"
                            onClick={() => setWorkspaceTab("tasks")}
                            className={cn(
                              "px-2 py-0.5 rounded-full transition-colors cursor-pointer",
                              workspaceTab === "tasks"
                                ? "bg-[#F47721] text-white"
                                : "text-[#64748B]"
                            )}
                          >
                            Tasks
                          </button>
                        </div>
                      </div>

                      {/* 4 Quick Memo / Task Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {(activeItems.length > 0 ? activeItems : QUICK_MEMOS).map(
                          (memo) => (
                            <div
                              key={memo.id}
                              className="relative rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-1.5 overflow-hidden flex flex-col justify-between min-h-[60px]"
                            >
                              <div
                                className={cn(
                                  "h-[2px] w-full rounded-full bg-gradient-to-r mb-1",
                                  memo.accentBar
                                )}
                              />
                              <div>
                                <div className="flex items-center gap-1 text-[5.8px] font-bold tracking-[0.05em] text-[#64748B]">
                                  <FileText className="w-2 h-2 text-[#F47721]" />
                                  <span>
                                    {workspaceTab === "notes" ? "QUICK MEMO" : "TASK ITEM"}
                                  </span>
                                </div>
                                <div className="mt-1 space-y-0.5">
                                  {memo.lines.map((line) => (
                                    <div
                                      key={line}
                                      className="font-manrope text-[6.5px] sm:text-[7px] font-semibold text-[#1E232D] truncate"
                                    >
                                      {line}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="text-[5.8px] text-[#94A3B8] mt-1">
                                {memo.badge}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Orange Assistant FAB inside Dashboard */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3.5 right-4 w-5 h-5 rounded-full bg-[#F47721] text-white shadow-md flex items-center justify-center"
                    >
                      <MessageCircle className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hinge + Visible Perspective Aluminum Unibody Keyboard Deck & Trackpad */}
          <div
            className="relative -mt-[2px] w-full"
            style={{ perspective: "920px" }}
          >
            {/* Dark Anodized Display Hinge Strip Aligned Flush with Lid Bottom */}
            <div
              aria-hidden="true"
              className="mx-auto w-[86%] h-[5px] sm:h-[6px] rounded-b-sm bg-gradient-to-b from-[#090A0D] via-[#202329] to-[#111317] relative z-20"
            />

            {/* Angled Top Surface Showing Full Keyboard Keys, Speaker Grilles & Trackpad */}
            <div
              className="relative -mt-[2px] mx-auto w-full rounded-b-[14px] border-t border-white/50 pt-2.5 sm:pt-3 pb-3 sm:pb-4 px-5 sm:px-8"
              style={{
                background:
                  "linear-gradient(180deg, #A2A6AF 0%, #BFC3CB 32%, #CFD3DA 78%, #DDE0E6 100%)",
                transform: "rotateX(52deg)",
                transformOrigin: "top center",
                boxShadow:
                  "inset 0 2px 5px rgba(255,255,255,0.55), inset 0 -2px 4px rgba(0,0,0,0.12)",
              }}
            >
              {/* Speaker Grilles + Recessed Matte Keyboard Well */}
              <div className="flex items-stretch justify-center gap-2 sm:gap-3">
                {/* Left Speaker Grille Dots */}
                <div
                  aria-hidden="true"
                  className="hidden sm:grid grid-cols-3 gap-0.5 py-2 opacity-35"
                >
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span key={i} className="w-[2px] h-[2px] rounded-full bg-[#1C1E22]" />
                  ))}
                </div>

                {/* Recessed Dark Keyboard Tray with 5 Sculpted Keycap Rows */}
                <div className="flex-1 rounded-[5px] bg-[#16181C] p-1.5 sm:p-2 border border-black/35 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] space-y-[3px] sm:space-y-[4px]">
                  {/* Row 1: Function row (14 keys) */}
                  <div className="grid grid-cols-14 gap-[2px] sm:gap-[3px]">
                    {Array.from({ length: 14 }).map((_, k) => (
                      <span
                        key={k}
                        className="h-[5px] sm:h-[6px] rounded-[1.5px] bg-gradient-to-b from-[#363940] to-[#23252A] border-t border-white/15"
                      />
                    ))}
                  </div>
                  {/* Row 2: Number row */}
                  <div className="grid grid-cols-14 gap-[2px] sm:gap-[3px]">
                    {Array.from({ length: 13 }).map((_, k) => (
                      <span
                        key={k}
                        className={cn(
                          "h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15",
                          k === 12 && "col-span-2"
                        )}
                      />
                    ))}
                  </div>
                  {/* Row 3: QWERTY row */}
                  <div className="grid grid-cols-14 gap-[2px] sm:gap-[3px]">
                    {Array.from({ length: 13 }).map((_, k) => (
                      <span
                        key={k}
                        className={cn(
                          "h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15",
                          k === 0 && "col-span-2"
                        )}
                      />
                    ))}
                  </div>
                  {/* Row 4: ASDF + Enter row */}
                  <div className="grid grid-cols-14 gap-[2px] sm:gap-[3px]">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <span
                        key={k}
                        className={cn(
                          "h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15",
                          (k === 0 || k === 11) && "col-span-2"
                        )}
                      />
                    ))}
                  </div>
                  {/* Row 5: Bottom modifier + Spacebar row */}
                  <div className="grid grid-cols-14 gap-[2px] sm:gap-[3px]">
                    <span className="h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                    <span className="h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                    <span className="h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                    <span className="col-span-6 h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#3B3E46] to-[#26282F] border-t border-white/15" />
                    <span className="h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                    <span className="h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                    <span className="col-span-3 h-[7px] sm:h-[9px] rounded-[2px] bg-gradient-to-b from-[#373A42] to-[#24262C] border-t border-white/15" />
                  </div>
                </div>

                {/* Right Speaker Grille Dots */}
                <div
                  aria-hidden="true"
                  className="hidden sm:grid grid-cols-3 gap-0.5 py-2 opacity-35"
                >
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span key={i} className="w-[2px] h-[2px] rounded-full bg-[#1C1E22]" />
                  ))}
                </div>
              </div>

              {/* Centered Glass Force Touch Trackpad */}
              <div
                aria-hidden="true"
                className="mx-auto mt-2 sm:mt-2.5 w-[35%] h-[36px] sm:h-[46px] rounded-[6px] border border-[#8E939D]/70"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(182,186,194,0.65) 0%, rgba(196,200,208,0.85) 100%)",
                  boxShadow: "inset 0 1px 2px rgba(0,0,0,0.16)",
                }}
              />
            </div>

            {/* Chamfered Aluminum Front Base Lip with Thumb Scoop & Side Ports */}
            <div
              className="relative -mt-[56px] sm:-mt-[63px] mx-auto w-[109%] -ml-[4.5%] h-[11px] sm:h-[14px] rounded-b-[14px] rounded-t-[2px] border-t border-white/75 flex items-center justify-between px-6 sm:px-10 z-30"
              style={{
                background:
                  "linear-gradient(180deg, #D5D8DF 0%, #A9AEB7 52%, #757A84 100%)",
                boxShadow: "0 14px 26px -10px rgba(24,20,16,0.38)",
              }}
            >
              <span className="w-8" />
              {/* Center Thumb-Opening Cutout */}
              <div className="w-16 sm:w-24 h-[4px] rounded-b-md bg-[#6B7079]/75 -mt-[5px]" />
              {/* Right Side USB-C Ports */}
              <div aria-hidden="true" className="hidden sm:flex items-center gap-1.5 opacity-65">
                <span className="w-2.5 h-[3px] rounded-full bg-[#24262B]" />
                <span className="w-2.5 h-[3px] rounded-full bg-[#24262B]" />
              </div>
            </div>
          </div>
        </div>

        {/* Soft Elliptical Floor Shadow Underneath Floating MacBook */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-3 w-[86%] h-7 rounded-full blur-xl opacity-55"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(42,30,18,0.34) 0%, rgba(42,30,18,0.12) 55%, transparent 80%)",
          }}
        />
      </div>
    </motion.div>
  );
}
