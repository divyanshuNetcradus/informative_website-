"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  KeyRound,
  LayoutDashboard,
  MoreHorizontal,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { isReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/utils";
import {
  AccessState,
  IAM_ACTIVITY_LOGS,
  IAM_POLICIES,
  IAM_ROLES,
  IAM_USERS,
  IamPolicyRecord,
  IamRoleRecord,
  IamUserRecord,
} from "./iamData";

export type DashboardTabId =
  | "dashboard"
  | "users"
  | "roles"
  | "policies"
  | "logs"
  | "settings";

const SIDEBAR_ITEMS: readonly {
  id: DashboardTabId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "users", label: "Users", Icon: Users },
  { id: "roles", label: "Roles", Icon: KeyRound },
  { id: "policies", label: "Access Policies", Icon: ShieldCheck },
  { id: "logs", label: "Activity Logs", Icon: FileText },
  { id: "settings", label: "Settings", Icon: Settings },
];

function StatePill({ state }: { state: AccessState }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[9.5px] font-semibold",
        state === "Granted" && "bg-[#DCFCE7] text-[#15803D]",
        state === "Limited" && "bg-[#DBEAFE] text-[#1D4ED8]",
        state === "Revoked" && "bg-[#FEE2E2] text-[#B91C1C]"
      )}
    >
      {state}
    </span>
  );
}

function StateIcon({ state }: { state: AccessState }) {
  if (state === "Granted") {
    return (
      <span className="w-4 h-4 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
        <Check className="w-2.5 h-2.5" strokeWidth={2.5} aria-hidden="true" />
      </span>
    );
  }
  if (state === "Limited") {
    return (
      <span className="w-4 h-4 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0">
        <ShieldAlert className="w-2.5 h-2.5" strokeWidth={2.3} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="w-4 h-4 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
      <XCircle className="w-2.5 h-2.5" strokeWidth={2.3} aria-hidden="true" />
    </span>
  );
}

export function IamLaptopDashboard({
  onViewAllConsole,
  onOverlayHiddenChange,
}: {
  onViewAllConsole: () => void;
  onOverlayHiddenChange?: (hidden: boolean) => void;
}) {
  const [activeTab, setActiveTab] = useState<DashboardTabId>("dashboard");
  const [userSearch, setUserSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<IamUserRecord | null>(null);
  const [selectedRole, setSelectedRole] = useState<IamRoleRecord>(IAM_ROLES[0]);
  const [selectedPolicy, setSelectedPolicy] = useState<IamPolicyRecord | null>(null);
  const [logFilter, setLogFilter] = useState<"All" | AccessState>("All");
  const [userActionNotice, setUserActionNotice] = useState<string | null>(null);

  // Settings local interactive state
  const [enforceMfa, setEnforceMfa] = useState(true);
  const [autoExpireVendors, setAutoExpireVendors] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("8 hours");

  const contentRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReducedMotion() || !contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, x: 8 },
      {
        opacity: 1,
        x: 0,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeTab]);

  useEffect(() => {
    if (isReducedMotion() || !selectedUser || !drawerRef.current) return;
    gsap.fromTo(
      drawerRef.current,
      { opacity: 0, x: 18 },
      {
        opacity: 1,
        x: 0,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, [selectedUser]);

  const handleTabChange = (tab: DashboardTabId) => {
    setActiveTab(tab);
    setSelectedUser(null);
    setSelectedPolicy(null);
    setUserActionNotice(null);
    onOverlayHiddenChange?.(tab !== "dashboard");
  };

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return IAM_USERS;
    return IAM_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.status.toLowerCase().includes(q)
    );
  }, [userSearch]);

  const filteredLogs = useMemo(() => {
    if (logFilter === "All") return IAM_ACTIVITY_LOGS;
    return IAM_ACTIVITY_LOGS.filter((l) => l.state === logFilter);
  }, [logFilter]);

  return (
    <div className="rounded-t-2xl border-[7px] border-[#1B202C] bg-white shadow-[0_32px_72px_-18px_rgba(17,24,39,0.24)] overflow-hidden">
      <div className="flex flex-col sm:flex-row min-h-[372px] sm:h-[388px]">
        {/* Fixed Dark Enterprise Sidebar (Desktop/Tablet) */}
        <aside
          aria-label="Interactive IAM Dashboard Navigation"
          className="hidden sm:flex flex-col w-[146px] bg-[#181D29] text-slate-300 p-3 shrink-0"
        >
          <div className="px-1 pt-0.5 pb-4">
            <Image
              src="/brand/netcradus-logo.png"
              alt="Netcradus"
              width={108}
              height={14}
              className="h-3.5 w-auto object-contain"
            />
          </div>

          <nav className="space-y-1">
            {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleTabChange(id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "w-full flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] font-inter font-medium transition-colors text-left cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F28A32]",
                    active
                      ? "bg-[#F28A32] text-white font-semibold shadow-xs"
                      : "text-slate-300 hover:bg-white/8 hover:text-white"
                  )}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Touch-Friendly Horizontal Tab Strip */}
        <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto bg-[#181D29] px-3 py-2.5 text-slate-300">
          {SIDEBAR_ITEMS.map(({ id, label }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleTabChange(id)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px] font-inter font-medium whitespace-nowrap shrink-0 cursor-pointer",
                  active
                    ? "bg-[#F28A32] text-white font-semibold"
                    : "bg-white/5 text-slate-300"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Dashboard Workspace */}
        <div className="relative flex-1 bg-[#F9FAFC] p-3.5 sm:p-4 lg:p-5 flex flex-col min-w-0 overflow-hidden">
          {/* Persistent Top Bar */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-manrope text-xs sm:text-sm font-bold text-[#171B26] truncate">
                {activeTab === "dashboard" && "Access Management Dashboard"}
                {activeTab === "users" && "Users Directory"}
                {activeTab === "roles" && "Role Entitlements"}
                {activeTab === "policies" && "Access Policies"}
                {activeTab === "logs" && "Identity Activity Logs"}
                {activeTab === "settings" && "Workspace Settings"}
              </span>
              <span className="hidden md:inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 text-[10px] font-inter font-semibold text-emerald-700 shrink-0">
                Zero Trust Active
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="relative inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 text-slate-600">
                <Bell className="w-3 h-3" aria-hidden="true" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#F28A32]" />
              </span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#181D29] text-white text-[9.5px] font-semibold">
                RS
              </span>
            </div>
          </div>

          {/* Animated Inner Panel Area */}
          <div
            ref={contentRef}
            className="mt-3 flex-1 min-h-0 overflow-y-auto pr-0.5"
          >
            {/* 1. DASHBOARD OVERVIEW */}
            {activeTab === "dashboard" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  <div className="rounded-xl bg-white border border-slate-200/85 p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center justify-between gap-1 text-[10px] font-inter text-slate-500">
                      <span>Total Users</span>
                      <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-manrope text-base sm:text-[18px] font-bold text-[#171B26]">
                      2,540
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium text-[#16A34A]">
                      ↑ 12%
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200/85 p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center justify-between gap-1 text-[10px] font-inter text-slate-500">
                      <span>Active Sessions</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-manrope text-base sm:text-[18px] font-bold text-[#171B26]">
                      1,240
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium text-[#16A34A]">
                      ↑ 8%
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200/85 p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center justify-between gap-1 text-[10px] font-inter text-slate-500">
                      <span>Access Requests</span>
                      <Clock className="w-3.5 h-3.5 text-[#F28A32] shrink-0" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-manrope text-base sm:text-[18px] font-bold text-[#171B26]">
                      128
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium text-[#F28A32]">
                      ↑ 5% pending
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200/85 p-3 shadow-2xs sm:mr-14">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="font-manrope text-xs font-bold text-[#171B26]">
                      Recent Activity
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTabChange("logs")}
                      className="inline-flex items-center gap-1 text-[10px] font-inter font-medium text-slate-500 hover:text-[#F28A32] transition-colors cursor-pointer"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-2.5 h-2.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {IAM_ACTIVITY_LOGS.slice(0, 3).map((row) => (
                      <div
                        key={row.id}
                        data-activity-row
                        className="py-2 flex items-center justify-between gap-2 text-[11px] font-inter"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <StateIcon state={row.state} />
                          <span className="font-semibold text-[#171B26] whitespace-nowrap">
                            {row.actor}
                          </span>
                          <span className="hidden md:inline rounded bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-medium text-slate-600 shrink-0 whitespace-nowrap">
                            {row.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <StatePill state={row.state} />
                          <span className="text-[10px] text-slate-400">
                            {row.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. USERS PANEL WITH SEARCH + SLIDE-OVER USER DETAIL DRAWER */}
            {activeTab === "users" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="relative flex-1 max-w-[230px]">
                    <Search
                      className="w-3 h-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search users, roles, status..."
                      aria-label="Search IAM users"
                      className="w-full rounded-lg border border-slate-200 bg-white pl-7 pr-2.5 py-1.5 text-[11px] font-inter text-[#171B26] placeholder:text-slate-400 focus:border-[#F28A32] focus:outline-none"
                    />
                  </div>
                  <span className="text-[10px] font-inter text-slate-500">
                    Click a row to inspect identity
                  </span>
                </div>

                <div className="rounded-xl bg-white border border-slate-200/85 overflow-hidden shadow-2xs">
                  <table className="w-full text-left border-collapse text-[10.5px] font-inter">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                        <th className="py-2 pl-3 pr-2 font-semibold">User</th>
                        <th className="py-2 px-2 font-semibold hidden md:table-cell">Department</th>
                        <th className="py-2 px-2 font-semibold">Role</th>
                        <th className="py-2 px-2 font-semibold">Status</th>
                        <th className="py-2 px-2 font-semibold hidden sm:table-cell">Active</th>
                        <th className="py-2 pr-2.5 pl-1 text-right font-semibold">Menu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredUsers.map((user) => (
                        <tr
                          key={user.id}
                          onClick={() => {
                            setSelectedUser(user);
                            setUserActionNotice(null);
                            onOverlayHiddenChange?.(true);
                          }}
                          className="hover:bg-[#FFF9F2]/70 transition-colors cursor-pointer"
                        >
                          <td className="py-2 pl-3 pr-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0",
                                  user.avatarTone
                                )}
                              >
                                {user.initials}
                              </span>
                              <span className="font-semibold text-[#171B26] whitespace-nowrap">
                                {user.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-slate-600 hidden md:table-cell whitespace-nowrap">
                            {user.department}
                          </td>
                          <td className="py-2 px-2 text-slate-700 whitespace-nowrap">
                            {user.role}
                          </td>
                          <td className="py-2 px-2 whitespace-nowrap">
                            <StatePill state={user.status} />
                          </td>
                          <td className="py-2 px-2 text-slate-500 hidden sm:table-cell whitespace-nowrap">
                            {user.lastActive}
                          </td>
                          <td className="py-2 pr-2.5 pl-1 text-right">
                            <button
                              type="button"
                              aria-label={`Open actions for ${user.name}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedUser(user);
                                setUserActionNotice(null);
                              }}
                              className="inline-flex items-center justify-center w-6 h-6 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                              <MoreHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. ROLES PANEL */}
            {activeTab === "roles" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 space-y-2">
                  {IAM_ROLES.map((role) => {
                    const active = selectedRole.id === role.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={cn(
                          "w-full text-left rounded-xl border p-2.5 flex items-center justify-between gap-2 transition-all cursor-pointer",
                          active
                            ? "bg-[#FFF9F2] border-[#F28A32] shadow-2xs"
                            : "bg-white border-slate-200/90 hover:border-slate-300"
                        )}
                      >
                        <div>
                          <div className="font-manrope text-xs font-bold text-[#171B26]">
                            {role.name}
                          </div>
                          <div className="font-inter text-[10px] text-slate-500">
                            {role.membersCount} members · {role.privilegeLevel}
                          </div>
                        </div>
                        <ChevronRight
                          className={cn(
                            "w-3.5 h-3.5",
                            active ? "text-[#F28A32]" : "text-slate-400"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="md:col-span-7 rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <div>
                        <div className="font-manrope text-xs font-bold text-[#171B26]">
                          {selectedRole.name} Role
                        </div>
                        <div className="font-inter text-[10px] text-slate-500">
                          {selectedRole.scope}
                        </div>
                      </div>
                      <span className="rounded-full bg-[#FFF7ED] border border-[#FDBA74]/60 px-2 py-0.5 text-[9.5px] font-semibold text-[#C2410C]">
                        {selectedRole.privilegeLevel}
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <div className="text-[10px] font-inter font-semibold uppercase tracking-wide text-slate-400">
                        Assigned Permissions
                      </div>
                      <ul className="mt-1.5 space-y-1.5 text-[11px] font-inter text-slate-700">
                        {selectedRole.permissions.map((perm) => (
                          <li key={perm} className="flex items-start gap-1.5">
                            <Check className="w-3 h-3 text-[#F28A32] mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{perm}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100">
                    <div className="text-[10px] font-inter font-semibold uppercase tracking-wide text-slate-400 mb-1.5">
                      Assigned Users
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedRole.assignedUsers.map((user) => (
                        <span
                          key={user}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-inter font-medium text-[#171B26]"
                        >
                          {user}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. ACCESS POLICIES PANEL */}
            {activeTab === "policies" && (
              <div>
                {selectedPolicy ? (
                  <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedPolicy(null)}
                        className="inline-flex items-center gap-1 text-[11px] font-inter font-semibold text-slate-600 hover:text-[#F28A32] cursor-pointer"
                      >
                        <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                        <span>Back to Policies</span>
                      </button>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[9.5px] font-semibold",
                          selectedPolicy.status === "Enforced"
                            ? "bg-[#DCFCE7] text-[#15803D]"
                            : "bg-[#FFEDD5] text-[#C2410C]"
                        )}
                      >
                        {selectedPolicy.status}
                      </span>
                    </div>

                    <div>
                      <div className="font-manrope text-sm font-bold text-[#171B26]">
                        {selectedPolicy.name}
                      </div>
                      <div className="font-inter text-[11px] text-slate-500">
                        Scope: {selectedPolicy.scope} · Updated {selectedPolicy.lastUpdated}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-inter">
                      <div className="rounded-lg bg-[#F9FAFC] border border-slate-200/80 p-2.5">
                        <div className="font-semibold text-[#171B26] mb-1">
                          Conditions
                        </div>
                        <ul className="space-y-1 text-slate-600">
                          {selectedPolicy.conditions.map((c) => (
                            <li key={c}>• {c}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-[#F9FAFC] border border-slate-200/80 p-2.5">
                        <div className="font-semibold text-[#171B26] mb-1">
                          Access Rules
                        </div>
                        <ul className="space-y-1 text-slate-600">
                          {selectedPolicy.rules.map((r) => (
                            <li key={r}>• {r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {IAM_POLICIES.map((pol) => (
                      <button
                        key={pol.id}
                        type="button"
                        onClick={() => setSelectedPolicy(pol)}
                        className="text-left rounded-xl bg-white border border-slate-200/90 hover:border-[#F28A32] p-3 shadow-2xs transition-all cursor-pointer group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-manrope text-xs font-bold text-[#171B26] group-hover:text-[#F28A32] transition-colors">
                            {pol.name}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[9.5px] font-semibold shrink-0",
                              pol.status === "Enforced"
                                ? "bg-[#DCFCE7] text-[#15803D]"
                                : "bg-[#FFEDD5] text-[#C2410C]"
                            )}
                          >
                            {pol.status}
                          </span>
                        </div>
                        <div className="mt-1 font-inter text-[10.5px] text-slate-600">
                          {pol.scope}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[10px] font-inter text-slate-400">
                          <span>Updated {pol.lastUpdated}</span>
                          <span className="text-[#F28A32] font-medium">
                            View rules →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. ACTIVITY LOGS PANEL */}
            {activeTab === "logs" && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["All", "Granted", "Limited", "Revoked"] as const).map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setLogFilter(filter)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10px] font-inter font-semibold border transition-colors cursor-pointer",
                        logFilter === filter
                          ? "bg-[#181D29] border-[#181D29] text-white"
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-white border border-slate-200/85 divide-y divide-slate-100 shadow-2xs">
                  {filteredLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-2.5 flex items-center justify-between gap-2 text-[11px] font-inter"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <div className="mt-0.5">
                          <StateIcon state={log.state} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-[#171B26] truncate">
                            {log.actor}{" "}
                            <span className="font-normal text-slate-500">
                              · {log.resource}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 truncate">
                            {log.action}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <StatePill state={log.state} />
                        <span className="text-[10px] text-slate-400">
                          {log.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. SETTINGS PANEL */}
            {activeTab === "settings" && (
              <div className="rounded-xl bg-white border border-slate-200/85 p-3.5 shadow-2xs space-y-3 text-[11px] font-inter">
                <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-100">
                  <div>
                    <div className="font-semibold text-[#171B26]">
                      Require Adaptive MFA for Privileged Roles
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Prompt hardware passkey step-up before JIT elevation
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enforceMfa}
                    onClick={() => setEnforceMfa((v) => !v)}
                    className={cn(
                      "w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0",
                      enforceMfa ? "bg-[#F28A32]" : "bg-slate-300"
                    )}
                  >
                    <span
                      className={cn(
                        "block w-4 h-4 rounded-full bg-white shadow transition-transform",
                        enforceMfa ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-100">
                  <div>
                    <div className="font-semibold text-[#171B26]">
                      Auto-Expire Inactive Vendor Identities
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Revoke tokens automatically when contractor scope ends
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={autoExpireVendors}
                    onClick={() => setAutoExpireVendors((v) => !v)}
                    className={cn(
                      "w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0",
                      autoExpireVendors ? "bg-[#F28A32]" : "bg-slate-300"
                    )}
                  >
                    <span
                      className={cn(
                        "block w-4 h-4 rounded-full bg-white shadow transition-transform",
                        autoExpireVendors ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-[#171B26]">
                      Default SSO Session Lifetime
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Applies across standard workforce identities
                    </div>
                  </div>
                  <select
                    aria-label="Default SSO Session Lifetime"
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-[#F9FAFC] px-2.5 py-1 text-[11px] font-medium text-[#171B26] focus:border-[#F28A32] focus:outline-none"
                  >
                    <option>4 hours</option>
                    <option>8 hours</option>
                    <option>12 hours</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* USER DETAILS SLIDE-OVER DRAWER (inside Dashboard Screen) */}
          {selectedUser && (
            <div
              ref={drawerRef}
              role="dialog"
              aria-label={`Identity details for ${selectedUser.name}`}
              className="absolute inset-y-0 right-0 z-20 w-full sm:w-[272px] bg-white border-l border-slate-200 shadow-[-12px_0_32px_rgba(17,24,39,0.12)] p-4 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                        selectedUser.avatarTone
                      )}
                    >
                      {selectedUser.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="font-manrope text-xs font-bold text-[#171B26] truncate">
                        {selectedUser.name}
                      </div>
                      <div className="font-inter text-[10px] text-slate-500 truncate">
                        {selectedUser.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedUser(null)}
                    aria-label="Close identity details"
                    className="w-6 h-6 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 space-y-2 text-[11px] font-inter">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Assigned Role</span>
                    <span className="font-semibold text-[#171B26]">
                      {selectedUser.role} · {selectedUser.department}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Access Status</span>
                    <StatePill state={selectedUser.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Active Sessions</span>
                    <span className="font-semibold text-[#171B26]">
                      {selectedUser.activeSessions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 shrink-0">MFA Method</span>
                    <span className="font-medium text-[#171B26] truncate">
                      {selectedUser.mfaMethod}
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F9FAFC] border border-slate-200/80 p-2 text-[10px] text-slate-600">
                    Device Posture: <strong className="text-[#171B26]">{selectedUser.deviceTrust}</strong>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100">
                  <div className="text-[10px] font-inter font-semibold uppercase tracking-wide text-slate-400 mb-1.5">
                    Recent Events
                  </div>
                  <div className="space-y-1.5 text-[10.5px] font-inter">
                    {selectedUser.recentEvents.map((ev) => (
                      <div key={ev.action} className="flex items-baseline justify-between gap-2">
                        <span className="text-[#171B26] truncate">
                          {ev.action} <span className="text-slate-400">({ev.resource})</span>
                        </span>
                        <span className="text-[9.5px] text-slate-400 shrink-0">
                          {ev.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {userActionNotice && (
                  <div className="mt-2.5 rounded-lg bg-[#FFF8F1] border border-[#F28A32]/35 px-2.5 py-1.5 text-[10px] font-inter text-[#9A3412]">
                    {userActionNotice}
                  </div>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setUserActionNotice(
                      `Showing directory attributes for ${selectedUser.name}.`
                    )
                  }
                  className="rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1.5 font-manrope text-[11px] font-semibold text-[#171B26] cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={onViewAllConsole}
                  className="rounded-lg bg-[#F28A32] hover:bg-[#DF771E] px-2.5 py-1.5 font-manrope text-[11px] font-semibold text-white cursor-pointer"
                >
                  Review Access
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
