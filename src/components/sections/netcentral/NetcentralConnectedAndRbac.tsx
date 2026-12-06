"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Laptop,
  Lock,
  Monitor,
  Server,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import { gsap } from "gsap";
import { registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type RoleId = "super-admin" | "admin" | "employee";

interface RbacRole {
  id: RoleId;
  tierLabel: string;
  title: string;
  summary: string;
  scopeBadge: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  permissions: readonly string[];
  limitations: string;
}

const RBAC_ROLES: RbacRole[] = [
  {
    id: "super-admin",
    tierLabel: "TIER 01",
    title: "SUPER ADMIN",
    summary: "Full administrative authority across platform governance and device visibility.",
    scopeBadge: "Organization-Wide Scope",
    Icon: Shield,
    permissions: [
      "Full platform administration.",
      "User and role management.",
      "Overall device visibility.",
      "Access and permission configuration.",
    ],
    limitations: "Conceptual top-level administrative role in NETCENTRAL.",
  },
  {
    id: "admin",
    tierLabel: "TIER 02",
    title: "ADMIN",
    summary: "Scoped delegation for managing assigned device cohorts and users.",
    scopeBadge: "Assigned Group Scope",
    Icon: Users,
    permissions: [
      "Access to assigned devices and users.",
      "Device management according to assigned permissions.",
      "Limited administrative visibility.",
    ],
    limitations: "Cannot alter organization-wide Super Admin permission architecture.",
  },
  {
    id: "employee",
    tierLabel: "TIER 03",
    title: "EMPLOYEE / USER",
    summary: "Standard authorized endpoint and resource access governed by role policy.",
    scopeBadge: "Authorized Self Scope",
    Icon: UserCheck,
    permissions: [
      "Access only to authorized resources.",
      "Permissions based on assigned roles.",
    ],
    limitations: "No administrative visibility into other users or system settings.",
  },
];

const CONNECTED_NODES = [
  {
    id: "ws-hq",
    name: "HQ Engineering Desktop",
    type: "Desktop" as const,
    os: "Linux / Ubuntu",
    status: "Connected",
  },
  {
    id: "lt-sales",
    name: "Regional Field Laptop",
    type: "Laptop" as const,
    os: "Windows 11",
    status: "Connected",
  },
  {
    id: "lt-exec",
    name: "Executive MacBook Pro",
    type: "Laptop" as const,
    os: "macOS Sequoia",
    status: "Connected",
  },
  {
    id: "ws-ops",
    name: "Operations Workstation",
    type: "Desktop" as const,
    os: "Windows 11",
    status: "Connected",
  },
] as const;

export function NetcentralConnectedAndRbac() {
  const prefersReducedMotion = useReducedMotion();
  const storyRef = useRef<HTMLElement>(null);
  const rbacRef = useRef<HTMLElement>(null);

  const [selectedRoleId, setSelectedRoleId] = useState<RoleId>("super-admin");
  const [activeDeviceId, setActiveDeviceId] = useState<string>("ws-hq");

  const activeRole =
    RBAC_ROLES.find((r) => r.id === selectedRoleId) ?? RBAC_ROLES[0];

  useEffect(() => {
    if (prefersReducedMotion) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      // Centralized Management Scroll Storytelling sequence
      if (storyRef.current) {
        const deviceCards = storyRef.current.querySelectorAll(".story-device");
        const connectLines = storyRef.current.querySelectorAll(".story-line");
        const hub = storyRef.current.querySelector(".story-hub");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 75%",
            once: true,
          },
        });

        tl.fromTo(
          deviceCards,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" }
        )
          .fromTo(
            connectLines,
            { strokeDashoffset: 120, opacity: 0.2 },
            { strokeDashoffset: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power2.out" },
            "-=0.25"
          )
          .fromTo(
            hub,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
            "-=0.3"
          );
      }

      // RBAC Hierarchy ScrollTrigger sequence (Super Admin -> lines -> Admin -> Employee)
      if (rbacRef.current) {
        const tiers = rbacRef.current.querySelectorAll(".rbac-tier-card");
        const panel = rbacRef.current.querySelector(".rbac-detail-panel");

        const rbacTl = gsap.timeline({
          scrollTrigger: {
            trigger: rbacRef.current,
            start: "top 78%",
            once: true,
          },
        });

        rbacTl
          .fromTo(
            tiers,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.14, ease: "power3.out" }
          )
          .fromTo(
            panel,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
            "-=0.25"
          );
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      {/* ── 3. CENTRALIZED DEVICE MANAGEMENT (Scroll Storytelling Composition) ── */}
      <section
        ref={storyRef}
        id="capabilities-overview"
        aria-label="Centralized Device Management"
        className="border-b border-[#E5E1D9] bg-[#EFECE4] py-20 text-[#343B43] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8D3C7] bg-[#FAF8F3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#343B43]">
              CENTRALIZED ARCHITECTURE
            </div>
            <h2 className="text-3xl font-medium tracking-[-0.025em] text-[#343B43] sm:text-4xl lg:text-[42px]">
              Everything Connected. Everything Visible.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#68747B]">
              Bring distributed desktops and laptops out of siloed spreadsheets.
              NETCENTRAL links every managed endpoint cleanly into one single
              platform so IT teams maintain calm, accurate oversight.
            </p>
          </div>

          {/* Interactive Device-to-Platform Topology */}
          <div className="relative rounded-3xl border border-[#DCD7CB] bg-[#FAF8F3] p-6 shadow-[0_24px_60px_-24px_rgba(52,59,67,0.12)] sm:p-10">
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left 2 Connected Devices */}
              <div className="space-y-4 lg:col-span-4">
                {CONNECTED_NODES.slice(0, 2).map((dev) => {
                  const Icon = dev.type === "Desktop" ? Monitor : Laptop;
                  const active = activeDeviceId === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setActiveDeviceId(dev.id)}
                      className={cn(
                        "story-device flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all",
                        active
                          ? "border-[#343B43] bg-[#343B43] text-[#F4F1EA] shadow-md"
                          : "border-[#E5E1D9] bg-white text-[#343B43] hover:border-[#68747B]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl",
                            active
                              ? "bg-[#D8E2DC]/20 text-[#D8E2DC]"
                              : "bg-[#F4F1EA] text-[#343B43]"
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold">{dev.name}</div>
                          <div
                            className={cn(
                              "text-xs",
                              active ? "text-[#B8C0C7]" : "text-[#68747B]"
                            )}
                          >
                            {dev.type} · {dev.os}
                          </div>
                        </div>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-[#D8E2DC]" />
                    </button>
                  );
                })}
              </div>

              {/* Center Unified NETCENTRAL Hub with Connection Lines */}
              <div className="relative flex flex-col items-center justify-center lg:col-span-4">
                <svg
                  viewBox="0 0 280 90"
                  aria-hidden="true"
                  className="mb-3 hidden h-16 w-full lg:block"
                >
                  <path
                    d="M 10 20 C 70 20, 90 45, 140 45"
                    fill="none"
                    stroke="#68747B"
                    strokeWidth="1.8"
                    strokeDasharray="120"
                    className="story-line"
                  />
                  <path
                    d="M 10 70 C 70 70, 90 45, 140 45"
                    fill="none"
                    stroke="#343B43"
                    strokeWidth="1.8"
                    strokeDasharray="120"
                    className="story-line"
                  />
                  <path
                    d="M 270 20 C 210 20, 190 45, 140 45"
                    fill="none"
                    stroke="#68747B"
                    strokeWidth="1.8"
                    strokeDasharray="120"
                    className="story-line"
                  />
                  <path
                    d="M 270 70 C 210 70, 190 45, 140 45"
                    fill="none"
                    stroke="#E97832"
                    strokeWidth="1.8"
                    strokeDasharray="120"
                    className="story-line"
                  />
                </svg>

                <div className="story-hub w-full rounded-3xl border border-[#454D57] bg-[#343B43] p-6 text-center text-[#F4F1EA] shadow-xl">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8E2DC]/20 text-[#D8E2DC]">
                    <Server className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8E2DC]">
                    NETCENTRAL PLATFORM
                  </div>
                  <div className="mt-1 text-lg font-medium text-white">
                    Central Management Core
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8C0C7]">
                    Inspecting:{" "}
                    <strong className="text-white">
                      {CONNECTED_NODES.find((d) => d.id === activeDeviceId)?.name}
                    </strong>
                  </p>
                </div>
              </div>

              {/* Right 2 Connected Devices */}
              <div className="space-y-4 lg:col-span-4">
                {CONNECTED_NODES.slice(2, 4).map((dev) => {
                  const Icon = dev.type === "Desktop" ? Monitor : Laptop;
                  const active = activeDeviceId === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setActiveDeviceId(dev.id)}
                      className={cn(
                        "story-device flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all",
                        active
                          ? "border-[#343B43] bg-[#343B43] text-[#F4F1EA] shadow-md"
                          : "border-[#E5E1D9] bg-white text-[#343B43] hover:border-[#68747B]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl",
                            active
                              ? "bg-[#D8E2DC]/20 text-[#D8E2DC]"
                              : "bg-[#F4F1EA] text-[#343B43]"
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold">{dev.name}</div>
                          <div
                            className={cn(
                              "text-xs",
                              active ? "text-[#B8C0C7]" : "text-[#68747B]"
                            )}
                          >
                            {dev.type} · {dev.os}
                          </div>
                        </div>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-[#D8E2DC]" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. ROLE-BASED ACCESS CONTROL (RBAC) ── */}
      <section
        ref={rbacRef}
        id="rbac"
        aria-label="Role-Based Access Control"
        className="border-b border-[#E5E1D9] bg-[#F4F1EA] py-20 text-[#343B43] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8D3C7] bg-[#FAF8F3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#343B43]">
                ROLE-BASED ACCESS CONTROL (RBAC)
              </div>
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-[#343B43] sm:text-4xl lg:text-[42px]">
                Right Access. Right People. Right Control.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#68747B]">
                Organize access with role-based permissions and maintain control
                over who can access different areas of your environment.
              </p>
            </div>

            <span className="self-start rounded-full border border-[#E5E1D9] bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#68747B]">
              Conceptual Role Examples · Click to Inspect
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Vertical Role Hierarchy Selector */}
            <div className="space-y-3 lg:col-span-5">
              {RBAC_ROLES.map((role, index) => {
                const Icon = role.Icon;
                const isSelected = selectedRoleId === role.id;
                return (
                  <div key={role.id} className="relative">
                    {index > 0 && (
                      <div
                        aria-hidden="true"
                        className="mx-auto h-3 w-px bg-[#CBD5E1] lg:ml-8"
                      />
                    )}
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedRoleId(role.id)}
                      className={cn(
                        "rbac-tier-card flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-300",
                        isSelected
                          ? "border-[#343B43] bg-[#343B43] text-[#F4F1EA] shadow-[0_18px_40px_-14px_rgba(52,59,67,0.38)]"
                          : "border-[#E5E1D9] bg-white text-[#343B43] hover:border-[#68747B]"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                            isSelected
                              ? "bg-[#D8E2DC]/20 text-[#D8E2DC]"
                              : "bg-[#F4F1EA] text-[#343B43]"
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden={true} />
                        </span>
                        <div>
                          <div
                            className={cn(
                              "text-[10.5px] font-semibold uppercase tracking-[0.14em]",
                              isSelected ? "text-[#D8E2DC]" : "text-[#68747B]"
                            )}
                          >
                            {role.tierLabel}
                          </div>
                          <div className="mt-0.5 text-base font-semibold">
                            {role.title}
                          </div>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-medium",
                          isSelected
                            ? "bg-white/10 text-[#F4F1EA]"
                            : "bg-[#F4F1EA] text-[#68747B]"
                        )}
                      >
                        {isSelected ? "Active" : "Inspect"}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Active Role Permissions Panel */}
            <div className="rbac-detail-panel rounded-3xl border border-[#E5E1D9] bg-white p-7 shadow-[0_24px_60px_-24px_rgba(52,59,67,0.12)] sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE9E0] pb-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E97832]">
                    {activeRole.scopeBadge}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-[#343B43]">
                    {activeRole.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8E2DC] px-3 py-1 text-xs font-medium text-[#284B37]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Role Policy Active
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#68747B] sm:text-base">
                {activeRole.summary}
              </p>

              <div className="mt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#68747B]">
                  Authorized Role Scope
                </div>
                <ul className="space-y-3">
                  {activeRole.permissions.map((perm) => (
                    <li
                      key={perm}
                      className="flex items-start gap-3 rounded-xl border border-[#EDE9E0] bg-[#FAF8F3] px-4 py-3 text-sm text-[#343B43]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D8E2DC] text-[#284B37]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{perm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-[#EDE9E0] pt-4 text-xs text-[#68747B]">
                {activeRole.limitations}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
