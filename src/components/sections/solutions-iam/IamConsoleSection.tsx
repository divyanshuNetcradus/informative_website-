"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import {
  ArrowRight,
  ClipboardCheck,
  KeyRound,
  MoreVertical,
  Plus,
  Search,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import {
  isMobileViewport,
  isReducedMotion,
  registerGsapPlugins,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type ConsoleFeatureId = "lifecycle" | "rbac" | "pam" | "reviews";

interface ConsoleRow {
  primary: string;
  secondary: string;
  col2: string;
  col3: string;
  status: string;
  statusTone: "green" | "blue" | "orange" | "red";
  meta: string;
  initials: string;
  avatarBg: string;
}

interface ConsoleFeatureConfig {
  id: ConsoleFeatureId;
  title: string;
  subtitle: string;
  capabilitySummary: string;
  panelTitle: string;
  searchPlaceholder: string;
  actionLabel: string;
  columns: readonly [string, string, string, string, string, string];
  rows: readonly ConsoleRow[];
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const CONSOLE_FEATURES: readonly ConsoleFeatureConfig[] = [
  {
    id: "lifecycle",
    title: "Identity Lifecycle",
    subtitle: "Onboard, update, offboard",
    capabilitySummary:
      "Automate day-one role provisioning, department moves, and instant offboarding revocation across enterprise applications.",
    panelTitle: "Identity Lifecycle Management",
    searchPlaceholder: "Search users...",
    actionLabel: "Add User",
    columns: ["Name", "Department", "Role", "Status", "Last Login", "Actions"],
    Icon: UserCog,
    rows: [
      {
        primary: "Rahul Sharma",
        secondary: "rahul.sharma@netcradus.io",
        col2: "Engineering",
        col3: "Developer",
        status: "Active",
        statusTone: "green",
        meta: "2h ago",
        initials: "RS",
        avatarBg: "bg-slate-800 text-white",
      },
      {
        primary: "Priya Verma",
        secondary: "priya.verma@netcradus.io",
        col2: "Marketing",
        col3: "Analyst",
        status: "Active",
        statusTone: "green",
        meta: "3h ago",
        initials: "PV",
        avatarBg: "bg-orange-100 text-orange-800",
      },
      {
        primary: "Amit Kumar",
        secondary: "amit.kumar@netcradus.io",
        col2: "Finance",
        col3: "Manager",
        status: "Active",
        statusTone: "green",
        meta: "4h ago",
        initials: "AK",
        avatarBg: "bg-blue-100 text-blue-800",
      },
      {
        primary: "Neha Singh",
        secondary: "neha.singh@netcradus.io",
        col2: "HR",
        col3: "HR Executive",
        status: "Inactive",
        statusTone: "red",
        meta: "1d ago",
        initials: "NS",
        avatarBg: "bg-rose-100 text-rose-800",
      },
    ],
  },
  {
    id: "rbac",
    title: "Role-Based Access",
    subtitle: "Permissions by role",
    capabilitySummary:
      "Enforce consistent least-privilege boundaries mapped to team function, environment tier, and adaptive MFA.",
    panelTitle: "Role-Based Policy Matrix",
    searchPlaceholder: "Search roles...",
    actionLabel: "New Role",
    columns: ["Role Name", "Scope", "Privilege", "Status", "Members", "Action"],
    Icon: ShieldCheck,
    rows: [
      {
        primary: "Platform SRE",
        secondary: "Production Clusters",
        col2: "Cloud & K8s",
        col3: "Scoped Write",
        status: "Active",
        statusTone: "green",
        meta: "18 users",
        initials: "SR",
        avatarBg: "bg-slate-800 text-white",
      },
      {
        primary: "SOC Analyst",
        secondary: "SIEM & Telemetry",
        col2: "Security Ops",
        col3: "Read + Isolate",
        status: "Active",
        statusTone: "green",
        meta: "24 users",
        initials: "SA",
        avatarBg: "bg-blue-100 text-blue-800",
      },
      {
        primary: "Finance Lead",
        secondary: "Billing & ERP",
        col2: "Enterprise ERP",
        col3: "Approve Only",
        status: "Active",
        statusTone: "blue",
        meta: "9 users",
        initials: "FL",
        avatarBg: "bg-orange-100 text-orange-800",
      },
      {
        primary: "Audit Viewer",
        secondary: "Compliance Vault",
        col2: "Audit Logs",
        col3: "Read-Only",
        status: "Scoped",
        statusTone: "orange",
        meta: "4 users",
        initials: "AV",
        avatarBg: "bg-amber-100 text-amber-800",
      },
    ],
  },
  {
    id: "pam",
    title: "Privileged Access",
    subtitle: "Tight control for sensitive accounts",
    capabilitySummary:
      "Eliminate standing administrative privileges with time-bound JIT elevation, approval workflows, and session logging.",
    panelTitle: "Privileged Vault & JIT Elevation",
    searchPlaceholder: "Search accounts...",
    actionLabel: "Request JIT",
    columns: ["Target System", "Owner", "Window", "Approval", "Expires", "Action"],
    Icon: KeyRound,
    rows: [
      {
        primary: "aws-prod-vault",
        secondary: "Break-Glass Vault",
        col2: "Vikram Patel",
        col3: "30m JIT",
        status: "Approved",
        statusTone: "green",
        meta: "24m left",
        initials: "VP",
        avatarBg: "bg-slate-800 text-white",
      },
      {
        primary: "k8s-eu-cluster",
        secondary: "Kubernetes Admin",
        col2: "Rahul Sharma",
        col3: "1h JIT",
        status: "Recorded",
        statusTone: "blue",
        meta: "42m left",
        initials: "RS",
        avatarBg: "bg-blue-100 text-blue-800",
      },
      {
        primary: "ad-root-dc",
        secondary: "Directory Root",
        col2: "Meera Nair",
        col3: "45m JIT",
        status: "Pending",
        statusTone: "orange",
        meta: "Awaiting",
        initials: "MN",
        avatarBg: "bg-orange-100 text-orange-800",
      },
      {
        primary: "vendor-bastion",
        secondary: "Contractor Jump",
        col2: "Vendor-04",
        col3: "2h Max",
        status: "Revoked",
        statusTone: "red",
        meta: "Expired",
        initials: "V4",
        avatarBg: "bg-rose-100 text-rose-800",
      },
    ],
  },
  {
    id: "reviews",
    title: "Access Reviews",
    subtitle: "Audit and review access",
    capabilitySummary:
      "Run scheduled entitlement certification campaigns so managers verify active permissions and revoke stale accounts quickly.",
    panelTitle: "Quarterly Access Certification",
    searchPlaceholder: "Search reviews...",
    actionLabel: "Start Review",
    columns: ["Campaign", "Reviewer", "Coverage", "Status", "Progress", "Action"],
    Icon: ClipboardCheck,
    rows: [
      {
        primary: "Q4 IAM Audit",
        secondary: "SOC 2 Type II",
        col2: "Rohan Mehta",
        col3: "412 Users",
        status: "Verified",
        statusTone: "green",
        meta: "100%",
        initials: "Q4",
        avatarBg: "bg-slate-800 text-white",
      },
      {
        primary: "Vendor Access",
        secondary: "Third-Party Scope",
        col2: "Ananya Roy",
        col3: "68 Accounts",
        status: "Active",
        statusTone: "blue",
        meta: "84%",
        initials: "VA",
        avatarBg: "bg-blue-100 text-blue-800",
      },
      {
        primary: "Dormant Sweep",
        secondary: "Privileged Roles",
        col2: "Auto Policy",
        col3: "19 Roles",
        status: "Due Soon",
        statusTone: "orange",
        meta: "63%",
        initials: "DS",
        avatarBg: "bg-orange-100 text-orange-800",
      },
      {
        primary: "ERP Recert",
        secondary: "ISO 27001 Control",
        col2: "Amit Kumar",
        col3: "115 Users",
        status: "Verified",
        statusTone: "green",
        meta: "100%",
        initials: "ER",
        avatarBg: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
];

export function IamConsoleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<ConsoleFeatureId>("lifecycle");
  const [searchTerm, setSearchTerm] = useState("");
  const [noticeText, setNoticeText] = useState<string | null>(null);

  const activeFeature =
    CONSOLE_FEATURES.find((f) => f.id === selectedId) ?? CONSOLE_FEATURES[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-console-reveal]"), {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSelectFeature = (id: ConsoleFeatureId) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setSearchTerm("");
    setNoticeText(null);

    if (!isReducedMotion() && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, x: 10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }
  };

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return activeFeature.rows;
    return activeFeature.rows.filter(
      (r) =>
        r.primary.toLowerCase().includes(q) ||
        r.col2.toLowerCase().includes(q) ||
        r.col3.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [activeFeature.rows, searchTerm]);

  return (
    <section
      id="access-console"
      ref={sectionRef}
      aria-labelledby="iam-console-heading"
      className="relative w-full bg-[#F7F9FC] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* LEFT INTRO COLUMN */}
          <div data-console-reveal className="lg:col-span-3 space-y-4 pt-1">
            <div className="inline-flex items-center gap-2 font-manrope text-xs font-bold uppercase tracking-[0.14em] text-[#171B26]">
              <span className="h-3.5 w-[3px] rounded-full bg-[#F28A32]" aria-hidden="true" />
              <span>Access Control Console</span>
            </div>

            <h2
              id="iam-console-heading"
              className="font-manrope text-3xl sm:text-[34px] font-bold tracking-[-0.02em] text-[#171B26] leading-[1.14]"
            >
              Control access
              <br />
              with confidence
            </h2>

            <p className="font-inter text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
              Define policies, manage identities, and monitor activity — all
              from a unified platform.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F28A32] hover:bg-[#DF771E] px-5 py-2.5 font-manrope text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(242,138,50,0.4)] transition-colors duration-200"
              >
                <span>Manage Access</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* MIDDLE FEATURE SELECTOR LIST */}
          <div
            data-console-reveal
            className="lg:col-span-3 space-y-3"
            role="tablist"
            aria-label="Access Control Features"
          >
            {CONSOLE_FEATURES.map((feat) => {
              const selected = feat.id === selectedId;
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectFeature(feat.id)}
                  className={cn(
                    "w-full text-left rounded-xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32]",
                    selected
                      ? "bg-[#FFF9F2] border-[#F28A32] shadow-[0_10px_24px_-12px_rgba(242,138,50,0.28)]"
                      : "bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors",
                        selected
                          ? "bg-white border-[#F28A32]/35 text-[#F28A32]"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      )}
                    >
                      <feat.Icon className="w-4 h-4" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-manrope text-sm font-bold text-[#171B26]">
                        {feat.title}
                      </div>
                      <div className="font-inter text-xs text-slate-500 leading-snug">
                        {feat.subtitle}
                      </div>
                    </div>
                  </div>

                  {selected && (
                    <ArrowRight
                      className="w-4 h-4 text-[#F28A32] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT INTERACTIVE DASHBOARD PREVIEW PANEL */}
          <div data-console-reveal className="lg:col-span-6">
            <div
              ref={panelRef}
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-[0_16px_44px_-16px_rgba(17,24,39,0.1)] min-h-[346px] flex flex-col justify-between"
            >
              <div>
                {/* Console Header + Search + Action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-manrope text-base sm:text-lg font-bold text-[#171B26]">
                      {activeFeature.panelTitle}
                    </h3>
                    <p className="mt-0.5 font-inter text-xs text-slate-500 max-w-md">
                      {activeFeature.capabilitySummary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 sm:w-44">
                      <Search
                        className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={activeFeature.searchPlaceholder}
                        aria-label={activeFeature.searchPlaceholder}
                        className="w-full rounded-lg border border-slate-200 bg-[#F9FAFC] pl-8 pr-2.5 py-1.5 font-inter text-xs text-[#171B26] placeholder:text-slate-400 focus:border-[#F28A32] focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setNoticeText(
                          `${activeFeature.actionLabel} workflow is configured in the Netcradus IAM workspace.`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#F28A32] hover:bg-[#DF771E] px-3 py-1.5 font-manrope text-xs font-semibold text-white shrink-0 transition-colors cursor-pointer"
                    >
                      <span>{activeFeature.actionLabel}</span>
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {noticeText && (
                  <div className="mt-3 rounded-lg border border-[#F28A32]/30 bg-[#FFF8F1] px-3 py-2 font-inter text-xs text-[#9A3412] flex items-center justify-between gap-2">
                    <span>{noticeText}</span>
                    <button
                      type="button"
                      onClick={() => setNoticeText(null)}
                      className="text-xs font-semibold underline cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Readable Enterprise Table */}
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[11px] font-inter font-semibold text-slate-500">
                        {activeFeature.columns.map((col, idx) => (
                          <th
                            key={col}
                            className={cn(
                              "py-2.5 font-semibold",
                              idx === 0 ? "pr-2.5" : "px-2",
                              idx === activeFeature.columns.length - 1 &&
                                "text-right pr-0"
                            )}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 text-xs font-inter">
                      {filteredRows.map((row) => (
                        <tr
                          key={row.primary}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="py-3 pr-2.5">
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                                  row.avatarBg
                                )}
                              >
                                {row.initials}
                              </span>
                              <span className="font-semibold text-[#171B26] whitespace-nowrap">
                                {row.primary}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-2 font-medium text-[#171B26] whitespace-nowrap">
                            {row.col2}
                          </td>
                          <td className="py-3 px-2 text-slate-600 whitespace-nowrap">
                            {row.col3}
                          </td>
                          <td className="py-3 px-2 whitespace-nowrap">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                                row.statusTone === "green" &&
                                  "bg-[#DCFCE7] text-[#15803D]",
                                row.statusTone === "blue" &&
                                  "bg-[#DBEAFE] text-[#1D4ED8]",
                                row.statusTone === "orange" &&
                                  "bg-[#FFEDD5] text-[#C2410C]",
                                row.statusTone === "red" &&
                                  "bg-[#FEE2E2] text-[#B91C1C]"
                              )}
                            >
                              <span
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full",
                                  row.statusTone === "green" && "bg-[#16A34A]",
                                  row.statusTone === "blue" && "bg-[#2563EB]",
                                  row.statusTone === "orange" && "bg-[#F28A32]",
                                  row.statusTone === "red" && "bg-[#DC2626]"
                                )}
                              />
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 px-2.5 font-medium text-slate-600 whitespace-nowrap">
                            {row.meta}
                          </td>
                          <td className="py-3 pl-2.5 text-right">
                            <button
                              type="button"
                              aria-label={`Row actions for ${row.primary}`}
                              onClick={() =>
                                setNoticeText(
                                  `Viewing ${row.primary} policy profile (${row.status}).`
                                )
                              }
                              className="inline-flex items-center justify-center w-6 h-6 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                            >
                              <MoreVertical className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredRows.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-8 text-center text-xs text-slate-500"
                          >
                            No matching records found for &ldquo;{searchTerm}&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
