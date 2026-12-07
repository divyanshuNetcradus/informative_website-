"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowRight, ShieldCheck } from "lucide-react";
import {
  isMobileViewport,
  isReducedMotion,
  registerGsapPlugins,
} from "@/lib/animations";

export function IamClosingCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelector("[data-cta-banner]"), {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="iam-closing-cta-heading"
      className="relative w-full bg-[#F5F7FA] py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto">
        <div
          data-cta-banner
          className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-[#F9FAFC] to-[#EEF2F7] px-6 py-8 sm:px-10 sm:py-11 shadow-[0_18px_46px_-18px_rgba(17,24,39,0.1)]"
        >
          {/* Subtle Light Architectural Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
            fill="none"
          >
            <path
              d="M680 220 L840 0 L1200 0 L1200 220 Z"
              fill="#E7ECF4"
              fillOpacity="0.45"
            />
            <line
              x1="740"
              y1="220"
              x2="900"
              y2="0"
              stroke="#CBD5E1"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <line
              x1="880"
              y1="220"
              x2="1040"
              y2="0"
              stroke="#CBD5E1"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div className="w-12 h-12 rounded-xl border border-[#F28A32]/30 bg-[#FFF8F1] flex items-center justify-center shrink-0">
                <ShieldCheck
                  className="w-6 h-6 text-[#F28A32]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h2
                  id="iam-closing-cta-heading"
                  className="font-manrope text-xl sm:text-2xl lg:text-[28px] font-bold tracking-[-0.015em] text-[#171B26]"
                >
                  Give every identity the right level of access.
                </h2>
                <p className="mt-1 font-inter text-sm text-[#4B5563]">
                  Unify workforce authentication, role governance, and privileged
                  controls with Netcradus IAM.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F28A32] hover:bg-[#DF771E] hover:-translate-y-0.5 px-7 py-3.5 font-manrope text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(242,138,50,0.48)] transition-all duration-200"
            >
              <span>Talk to Netcradus</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
