"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, Lock, Server, ShieldCheck } from "lucide-react";
import { gsap } from "gsap";
import { registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const VISIBILITY_PILLARS = [
  {
    title: "Authorized Access Management",
    description:
      "Define clean operational boundaries across teams so administrative actions stay within approved roles.",
    Icon: Lock,
  },
  {
    title: "Role-Based Permissions",
    description:
      "Separate Super Admin, Admin, and Employee access scopes consistently across the organization.",
    Icon: ShieldCheck,
  },
  {
    title: "Device Visibility",
    description:
      "Track desktop and laptop inventory alongside online status and operating system posture from one place.",
    Icon: Eye,
  },
  {
    title: "Administrative Oversight & Centralized Monitoring",
    description:
      "Give IT leadership unified operational visibility into fleet distribution and role assignments.",
    Icon: Server,
  },
] as const;

export function NetcentralVisibilityAndCta() {
  const prefersReducedMotion = useReducedMotion();
  const visibilityRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (visibilityRef.current) {
        gsap.fromTo(
          visibilityRef.current.querySelectorAll(".vis-reveal"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: visibilityRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current.querySelectorAll(".cta-reveal"),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      {/* ── 5. SECURITY AND ADMINISTRATIVE VISIBILITY ── */}
      <section
        ref={visibilityRef}
        id="administrative-visibility"
        aria-label="Security and Administrative Visibility"
        className="border-b border-[#E5E1D9] bg-[#FAF8F3] py-20 text-[#343B43] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & 4 Governance Pillars */}
            <div className="lg:col-span-6">
              <div className="vis-reveal mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8E2DC]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#343B43]">
                ADMINISTRATIVE OVERSIGHT
              </div>

              <h2 className="vis-reveal text-3xl font-medium tracking-[-0.025em] text-[#343B43] sm:text-4xl lg:text-[42px]">
                Visibility That Brings Confidence.
              </h2>

              <p className="vis-reveal mt-4 text-base leading-relaxed text-[#68747B]">
                Structured visibility empowers IT administrators to maintain
                order, assign clear ownership, and keep organizational endpoints
                organized without operational complexity.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {VISIBILITY_PILLARS.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.title}
                      className="vis-reveal rounded-2xl border border-[#E5E1D9] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F1EA] text-[#343B43]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#343B43]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#68747B]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Charcoal Governance Overview Interface Card */}
            <div className="vis-reveal lg:col-span-6">
              <div className="rounded-3xl border border-[#454D57] bg-[#343B43] p-6 text-[#F4F1EA] shadow-[0_28px_70px_-24px_rgba(52,59,67,0.38)] sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D8E2DC]">
                      Access Governance Summary
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white">
                      Role &amp; Oversight Ledger (Illustrative)
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E97832]" />
                </div>

                <div className="mt-6 space-y-3.5">
                  {[
                    {
                      role: "Super Admin Cohort",
                      access: "Full platform & device configuration",
                      count: "3 Accounts",
                    },
                    {
                      role: "Departmental Admin Cohort",
                      access: "Scoped to assigned regional endpoints",
                      count: "14 Accounts",
                    },
                    {
                      role: "Employee / Standard Users",
                      access: "Restricted to authorized organizational resources",
                      count: "1,411 Accounts",
                    },
                  ].map((row) => (
                    <div
                      key={row.role}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#2C333B] p-4"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D8E2DC]"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {row.role}
                          </div>
                          <div className="mt-0.5 text-xs text-[#B8C0C7]">
                            {row.access}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#3C454E] px-3 py-1 text-[11px] font-medium text-[#D8E2DC]">
                        {row.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. FINAL CTA SECTION (Warm Cream + Charcoal + Subtle Orange Accent) ── */}
      <section
        ref={ctaRef}
        aria-label="Contact Netcradus about NETCENTRAL"
        className="bg-[#F4F1EA] py-20 text-[#343B43] sm:py-28"
      >
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div className="rounded-3xl border border-[#E5E1D9] bg-[#FAF8F3] px-6 py-14 shadow-[0_24px_60px_-24px_rgba(52,59,67,0.10)] sm:px-14 sm:py-18">
            <div className="cta-reveal mx-auto mb-5 h-1 w-12 rounded-full bg-[#E97832]" />
            <h2 className="cta-reveal text-3xl font-medium tracking-[-0.025em] text-[#343B43] sm:text-4xl lg:text-[44px]">
              Take Control of Your Entire Device Environment.
            </h2>
            <p className="cta-reveal mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#68747B]">
              Bring device visibility and access management together with
              NETCENTRAL.
            </p>
            <div className="cta-reveal mt-8 flex justify-center">
              <Link
                href="/contact?product=netcentral"
                className="group inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#343B43] px-8 py-4 text-sm font-medium text-[#F4F1EA] shadow-[0_14px_30px_-10px_rgba(52,59,67,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#272D34]"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="h-4 w-4 text-[#E97832] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
