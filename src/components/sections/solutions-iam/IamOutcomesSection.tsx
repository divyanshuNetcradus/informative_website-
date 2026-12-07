"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  Eye,
  FileCheck2,
  ShieldMinus,
  UserX,
} from "lucide-react";
import {
  isMobileViewport,
  isReducedMotion,
  registerGsapPlugins,
} from "@/lib/animations";

const OUTCOMES = [
  {
    num: "01",
    title: "Reduce unnecessary access",
    description:
      "Replace broad standing entitlements with least-privilege defaults and ephemeral elevation.",
    Icon: ShieldMinus,
  },
  {
    num: "02",
    title: "Improve visibility into identity activity",
    description:
      "Track authentication attempts, role changes, and active sessions in real time.",
    Icon: Eye,
  },
  {
    num: "03",
    title: "Apply consistent access policies",
    description:
      "Enforce uniform MFA, device trust, and conditional access rules across every application.",
    Icon: FileCheck2,
  },
  {
    num: "04",
    title: "Review and revoke access efficiently",
    description:
      "Certify workforce permissions on schedule and revoke stale or risky tokens in one action.",
    Icon: UserX,
  },
] as const;

export function IamOutcomesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-outcome-item]"), {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="iam-outcomes-heading"
      className="relative w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Concise Header + Architectural Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 font-manrope text-xs font-bold uppercase tracking-[0.14em] text-[#171B26]">
              <span className="h-3.5 w-[3px] rounded-full bg-[#F28A32]" aria-hidden="true" />
              <span>Security Outcomes</span>
            </div>

            <h2
              id="iam-outcomes-heading"
              className="font-manrope text-3xl sm:text-[34px] font-bold tracking-[-0.02em] text-[#171B26] leading-[1.15]"
            >
              Built for measurable identity governance
            </h2>

            <p className="font-inter text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
              Give security teams clear governance and faster containment without
              disrupting daily productivity.
            </p>

            {/* Restrained Enterprise Posture Bar */}
            <div className="pt-2">
              <div className="rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-inter">
                  <span className="text-slate-600">Least-Privilege Coverage</span>
                  <span className="font-semibold text-[#171B26]">Unified Policy</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full w-[88%] rounded-full bg-[#F28A32]" />
                </div>
                <div className="text-[11px] font-inter text-slate-500">
                  Continuous verification across SSO, JIT elevation, and vendor sessions
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Restrained Security Outcomes */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {OUTCOMES.map(({ num, title, description, Icon }) => (
              <div
                key={num}
                data-outcome-item
                className="rounded-2xl border border-slate-200/90 bg-[#F9FAFC] p-6 transition-colors duration-200 hover:border-slate-300"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#171B26]">
                    <Icon className="w-4.5 h-4.5 text-[#F28A32]" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {num}
                  </span>
                </div>

                <h3 className="mt-4 font-manrope text-base sm:text-[17px] font-bold text-[#171B26]">
                  {title}
                </h3>
                <p className="mt-1.5 font-inter text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
