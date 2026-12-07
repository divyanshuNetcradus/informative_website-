"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowRight, CheckCircle2, Clock, Lock, ShieldCheck } from "lucide-react";
import {
  isMobileViewport,
  isReducedMotion,
  registerGsapPlugins,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RoleScenario {
  id: "employee" | "it-admin" | "contractor";
  role: string;
  rule: string;
  policyTag: string;
  imageSrc: string;
  imageAlt: string;
  preview: {
    scope: string;
    approval: string;
    sessionWindow: string;
    resources: string;
    outcomeLabel: string;
    outcomeTone: "green" | "blue" | "orange";
  };
}

const TEAM_SCENARIOS: readonly RoleScenario[] = [
  {
    id: "employee",
    role: "Employee",
    rule: "Access to assigned work tools.",
    policyTag: "Role-scoped SSO & adaptive MFA",
    imageSrc: "/images/solutions/iam-team-employee.jpg",
    imageAlt: "Enterprise employee working on a laptop with role-scoped SSO access",
    preview: {
      scope: "Corporate SaaS, Email & Team Repositories",
      approval: "Auto-approved via HR directory role sync",
      sessionWindow: "8-hour rolling SSO with Passkey MFA",
      resources: "Workspace Docs · GitHub · HR Portal",
      outcomeLabel: "Standard Access Granted",
      outcomeTone: "green",
    },
  },
  {
    id: "it-admin",
    role: "IT Admin",
    rule: "Elevated access with approval.",
    policyTag: "Just-in-time elevation & audit logging",
    imageSrc: "/images/solutions/iam-team-admin.jpg",
    imageAlt: "IT administrator managing elevated access approvals in office",
    preview: {
      scope: "Production Infrastructure & Directory Policies",
      approval: "Peer security approval + Hardware Key MFA",
      sessionWindow: "60-minute ephemeral JIT elevation",
      resources: "AWS Root Vault · Production K8s · IAM Console",
      outcomeLabel: "JIT Elevation Recorded",
      outcomeTone: "orange",
    },
  },
  {
    id: "contractor",
    role: "External Contractor",
    rule: "Limited, time-bound access.",
    policyTag: "Auto-expiring scoped permissions",
    imageSrc: "/images/solutions/iam-team-contractor.jpg",
    imageAlt: "External contractor reviewing time-limited access permissions on site",
    preview: {
      scope: "Assigned Project Sandbox & Ticketing Only",
      approval: "Sponsor verification + managed posture check",
      sessionWindow: "4-hour shift · Auto-expires at contract end",
      resources: "Partner Portal · Project Tickets (Read/Write)",
      outcomeLabel: "Limited Scoped Access",
      outcomeTone: "blue",
    },
  },
];

export function IamTeamAccessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [selectedRoleId, setSelectedRoleId] =
    useState<RoleScenario["id"]>("employee");

  const activeScenario =
    TEAM_SCENARIOS.find((s) => s.id === selectedRoleId) ?? TEAM_SCENARIOS[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-team-card]"), {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSelectRole = (id: RoleScenario["id"]) => {
    setSelectedRoleId(id);
    if (!isReducedMotion() && previewRef.current) {
      gsap.fromTo(
        previewRef.current,
        { opacity: 0, x: 8 },
        {
          opacity: 1,
          x: 0,
          duration: 0.25,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="iam-team-access-heading"
      className="relative w-full bg-[#EFF3F8] py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200/75"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_14px_38px_-16px_rgba(17,24,39,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Intro Block */}
            <div className="lg:col-span-3 space-y-3">
              <div className="inline-flex items-center gap-2 font-manrope text-xs font-bold uppercase tracking-[0.12em] text-[#171B26]">
                <span className="h-3.5 w-[3px] rounded-full bg-[#F28A32]" aria-hidden="true" />
                <span>Access by Role</span>
              </div>

              <h2
                id="iam-team-access-heading"
                className="font-manrope text-2xl font-bold text-[#171B26] leading-snug"
              >
                Right access for every team
              </h2>

              <p className="font-inter text-sm text-[#4B5563] leading-relaxed">
                Select a role card to inspect how Netcradus enforces scoped
                access rules automatically.
              </p>

              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F28A32] hover:bg-[#DF771E] px-5 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(242,138,50,0.4)] transition-colors duration-200"
                >
                  <span>Discover More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* 3 Clickable Role Scenario Cards */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {TEAM_SCENARIOS.map((item) => {
                const isSelected = item.id === selectedRoleId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-team-card
                    onClick={() => handleSelectRole(item.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "group text-left rounded-xl border transition-all duration-300 overflow-hidden flex flex-row min-h-[146px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32]",
                      isSelected
                        ? "bg-[#FFF9F2] border-[#F28A32] -translate-y-1 shadow-[0_14px_30px_-14px_rgba(242,138,50,0.3)]"
                        : "bg-[#F9FAFC] border-slate-200/90 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-14px_rgba(17,24,39,0.12)]"
                    )}
                  >
                    <div className="relative w-[42%] shrink-0 overflow-hidden bg-slate-200">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 40vw, 180px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
                      <div>
                        <h3 className="font-manrope text-[15px] font-bold text-[#171B26]">
                          {item.role}
                        </h3>
                        <p className="mt-1 font-inter text-xs text-slate-600 leading-relaxed">
                          {item.rule}
                        </p>
                      </div>

                      <div className="pt-2.5">
                        <span className="inline-flex items-center gap-1 font-manrope text-xs font-semibold text-[#F28A32]">
                          <span>{isSelected ? "Policy Active" : "Inspect Rule"}</span>
                          <ArrowRight
                            className={cn(
                              "w-3 h-3 transition-transform duration-200",
                              isSelected ? "translate-x-0.5" : "group-hover:translate-x-0.5"
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Selected Role Access Preview Panel */}
          <div
            ref={previewRef}
            className="mt-6 pt-5 border-t border-slate-100 rounded-xl bg-[#F8FAFC] border p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
          >
            <div>
              <div className="text-[10.5px] font-inter font-semibold uppercase tracking-wide text-slate-400">
                Selected Role Policy
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-manrope text-sm font-bold text-[#171B26]">
                  {activeScenario.role}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-inter font-semibold",
                    activeScenario.preview.outcomeTone === "green" &&
                      "bg-[#DCFCE7] text-[#15803D]",
                    activeScenario.preview.outcomeTone === "orange" &&
                      "bg-[#FFEDD5] text-[#C2410C]",
                    activeScenario.preview.outcomeTone === "blue" &&
                      "bg-[#DBEAFE] text-[#1D4ED8]"
                  )}
                >
                  {activeScenario.preview.outcomeLabel}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs font-inter">
              <ShieldCheck className="w-4 h-4 text-[#F28A32] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#171B26]">Scope</div>
                <div className="text-slate-600">{activeScenario.preview.scope}</div>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs font-inter">
              <Lock className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#171B26]">Approval</div>
                <div className="text-slate-600">{activeScenario.preview.approval}</div>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs font-inter">
              <Clock className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#171B26]">Session Rules</div>
                <div className="text-slate-600">{activeScenario.preview.sessionWindow}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
