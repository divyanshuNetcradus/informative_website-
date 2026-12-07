"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowRight,
  Fingerprint,
  Info,
  LayoutGrid,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  isMobileViewport,
  isReducedMotion,
  registerGsapPlugins,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

const FLOW_STEPS = [
  {
    id: "employee",
    label: "Employee",
    explanation:
      "User or service requests entry via corporate SSO using managed or BYOD credentials.",
    Icon: Users,
  },
  {
    id: "verification",
    label: "Identity Verification",
    explanation:
      "Adaptive MFA validates hardware passkey, device compliance, and session location signals.",
    Icon: Fingerprint,
  },
  {
    id: "policy-check",
    label: "Role & Policy Check",
    explanation:
      "Netcradus evaluates least-privilege RBAC scope, department attributes, and time bounds.",
    Icon: ShieldCheck,
  },
  {
    id: "approved-resource",
    label: "Approved Resource",
    explanation:
      "Scoped ephemeral access is issued only for authorized workspaces while risky hosts are blocked.",
    Icon: LayoutGrid,
  },
] as const;

const ACCESS_OUTCOMES = [
  {
    subject: "Employee",
    status: "Access Granted",
    dotClass: "bg-[#16A34A]",
  },
  {
    subject: "Contractor",
    status: "Limited Access",
    dotClass: "bg-[#2563EB]",
  },
  {
    subject: "Unknown Device",
    status: "Access Blocked",
    dotClass: "bg-[#DC2626]",
  },
] as const;

export function IamAccessFlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const [activeStepId, setActiveStepId] = useState<string>("verification");

  const activeStep =
    FLOW_STEPS.find((s) => s.id === activeStepId) ?? FLOW_STEPS[1];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      const steps = root.querySelectorAll("[data-flow-step]");
      const arrows = root.querySelectorAll("[data-flow-arrow]");
      const outcomes = root.querySelectorAll("[data-flow-outcome]");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });

      tl.from(steps, {
        y: 12,
        opacity: 0,
        duration: 0.42,
        stagger: 0.09,
        clearProps: "transform,opacity",
      })
        .from(
          arrows,
          {
            scaleX: 0,
            opacity: 0,
            transformOrigin: "left center",
            duration: 0.34,
            stagger: 0.09,
            clearProps: "transform,opacity",
          },
          "-=0.42"
        )
        .from(
          outcomes,
          {
            y: 8,
            opacity: 0,
            duration: 0.36,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.28"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSelectStep = (id: string) => {
    setActiveStepId(id);
    if (!isReducedMotion() && noteRef.current) {
      gsap.fromTo(
        noteRef.current,
        { opacity: 0, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  };

  return (
    <section
      id="access-flow"
      ref={sectionRef}
      aria-labelledby="iam-access-flow-heading"
      className="relative w-full bg-[#EFF3F8] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-y border-slate-200/75"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/90 px-5 py-6 sm:px-8 sm:py-6 shadow-[0_12px_32px_-16px_rgba(17,24,39,0.09)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
            {/* Left Title Block */}
            <div className="lg:col-span-2 lg:pr-4 lg:border-r lg:border-slate-200/80">
              <h2
                id="iam-access-flow-heading"
                className="font-manrope text-lg sm:text-xl font-bold text-[#171B26] leading-snug"
              >
                Access, under
                <br className="hidden lg:inline" /> control
              </h2>
            </div>

            {/* Middle 4-Step Verification Flow */}
            <div className="lg:col-span-7 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-2 px-0 lg:px-4">
              {FLOW_STEPS.map(({ id, label, Icon }, idx) => {
                const isActive = activeStepId === id;
                return (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      data-flow-step
                      onClick={() => handleSelectStep(id)}
                      aria-pressed={isActive}
                      className="group flex flex-col items-center text-center min-w-[116px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32] rounded-xl p-1.5 -m-1.5 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <span
                        className={cn(
                          "w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200",
                          isActive
                            ? "bg-[#FFF8F1] border-[#F28A32] text-[#F28A32] shadow-[0_8px_18px_-8px_rgba(242,138,50,0.45)]"
                            : "bg-[#F8FAFC] border-slate-200 text-[#171B26] group-hover:border-[#F28A32]/55 group-hover:text-[#F28A32]"
                        )}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          "mt-2 font-inter text-xs leading-snug transition-colors",
                          isActive
                            ? "font-bold text-[#171B26]"
                            : "font-medium text-slate-600 group-hover:text-[#171B26]"
                        )}
                      >
                        {label}
                      </span>
                    </button>

                    {idx < FLOW_STEPS.length - 1 && (
                      <>
                        <div
                          data-flow-arrow
                          aria-hidden="true"
                          className="hidden md:flex items-center justify-center text-slate-400 shrink-0"
                        >
                          <span className="w-4 lg:w-6 h-px bg-slate-300" />
                          <ArrowRight className="w-3.5 h-3.5 -ml-1" strokeWidth={1.75} />
                        </div>
                        <div
                          aria-hidden="true"
                          className="flex md:hidden items-center justify-center text-slate-400"
                        >
                          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </div>
                      </>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Right Status Outcomes Legend */}
            <div className="lg:col-span-3 lg:pl-6 lg:border-l lg:border-slate-200/80 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {ACCESS_OUTCOMES.map((item) => (
                <div
                  key={item.subject}
                  data-flow-outcome
                  className="flex items-center gap-2.5 font-inter text-xs"
                >
                  <span
                    className={cn("w-2.5 h-2.5 rounded-full shrink-0", item.dotClass)}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-semibold text-[#171B26]">
                      {item.subject}
                    </span>
                    <span className="text-slate-500">— {item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clickable Step Explanation Strip */}
          <div
            ref={noteRef}
            className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-inter text-slate-600"
          >
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-[#F28A32] shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#171B26]">
                  {activeStep.label}:
                </strong>{" "}
                {activeStep.explanation}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0">
              Click any verification stage to inspect policy logic
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
