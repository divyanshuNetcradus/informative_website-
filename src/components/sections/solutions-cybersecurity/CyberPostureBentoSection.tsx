"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CyberPostureBentoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="posture-bento-heading"
      className="relative w-full bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Pill Badge & Split-Weight Headline Matching Reference Image 5 */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-600">
            UNLOCK THE POWER
          </span>
          <h2
            id="posture-bento-heading"
            className="font-manrope text-3xl sm:text-4xl lg:text-[2.5rem] tracking-[-0.025em] leading-[1.15] text-[#0B172A]"
          >
            <span className="font-extrabold">Level up</span>{" "}
            <span className="font-normal text-[#334155]">
              your company&apos;s cybersecurity posture
            </span>
          </h2>
        </div>

        {/* Row 1: Wide (6 cols) + Narrow (3 cols) + Narrow (3 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 mb-5">
          {/* Card 1: Centralized Risk Management */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-2 lg:col-span-6 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-[#FAFBFD] to-[#F3F6FA] p-7 sm:p-8 flex flex-col sm:flex-row justify-between gap-6 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.12)] hover:border-[#F47721]/45 transition-colors overflow-hidden relative"
          >
            <div className="flex flex-col justify-between max-w-[270px] z-10">
              <div className="space-y-2.5">
                <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#0B172A]">
                  Centralized Risk Management
                </h3>
                <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                  Swiftly prioritize exposure findings and generate clear executive compliance reporting across environments.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
              >
                <span>Get started</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
              </Link>
            </div>

            {/* Isometric 3D Cube Visual on Subtle Circuit Traces */}
            <div className="relative w-44 h-36 self-end sm:self-center shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 180 140" className="w-full h-full" fill="none" aria-hidden="true">
                <path d="M10 34H58L74 50M10 92H50L66 78M170 42H122L106 58M170 102H128L112 84" stroke="#CBD5E1" strokeWidth="1.2" />
                <circle cx="24" cy="34" r="3" fill="#CBD5E1" />
                <circle cx="158" cy="42" r="3" fill="#CBD5E1" />
                <rect x="64" y="42" width="52" height="52" rx="10" fill="url(#bentoCube)" stroke="#0B172A" strokeWidth="1.5" />
                <rect x="74" y="52" width="32" height="32" rx="6" fill="#0B172A" />
                <rect x="83" y="61" width="14" height="14" rx="3" fill="#F47721" />
                <defs>
                  <linearGradient id="bentoCube" x1="64" y1="42" x2="116" y2="94" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E2E8F0" />
                    <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          {/* Card 2: Attack Surface Monitoring */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(15,23,42,0.1)] hover:border-[#F47721]/45 transition-colors"
          >
            <div className="space-y-2.5">
              <h3 className="font-manrope text-lg font-bold text-[#0B172A]">
                Attack Surface Monitoring
              </h3>
              <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                Continuously inventory external domains, endpoints, IP ranges, and cloud accounts.
              </p>
            </div>
            <Link
              href="/products/xdr"
              className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
            >
              <span>Get started</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Card 3: Tailored Solutions for Enterprises */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(15,23,42,0.1)] hover:border-[#F47721]/45 transition-colors"
          >
            <div className="space-y-2.5">
              <h3 className="font-manrope text-lg font-bold text-[#0B172A]">
                Tailored Solutions for Enterprises
              </h3>
              <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                Resilient, scalable architecture designed for multi-site enterprises and security teams.
              </p>
            </div>
            <Link
              href="/solutions/enterprise-security"
              className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
            >
              <span>Explore solutions</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Row 2: Narrow (3 cols) + Narrow (3 cols) + Wide (6 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* Card 4: Compliance & Audit Readiness */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(15,23,42,0.1)] hover:border-[#F47721]/45 transition-colors"
          >
            <div className="space-y-2.5">
              <h3 className="font-manrope text-lg font-bold text-[#0B172A]">
                Third-Party Security Compliance
              </h3>
              <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                Posture verification tailored for ISO 27001, SOC 2, financial audits, and governance frameworks.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
            >
              <span>More on compliance</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Card 5: Internal Network Defence */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(15,23,42,0.1)] hover:border-[#F47721]/45 transition-colors"
          >
            <div className="space-y-2.5">
              <h3 className="font-manrope text-lg font-bold text-[#0B172A]">
                Internal Network Protection
              </h3>
              <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                Monitor segmented corporate networks, endpoints, and internal infrastructure paths safely.
              </p>
            </div>
            <Link
              href="/solutions/network-security"
              className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
            >
              <span>Explore network defence</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Card 6: External Vulnerability Assessment */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md:col-span-2 lg:col-span-6 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-[#FAFBFD] to-[#F3F6FA] p-7 sm:p-8 flex flex-col sm:flex-row justify-between gap-6 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.12)] hover:border-[#F47721]/45 transition-colors overflow-hidden relative"
          >
            <div className="flex flex-col justify-between max-w-[270px] z-10">
              <div className="space-y-2.5">
                <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#0B172A]">
                  External Vulnerability Assessment
                </h3>
                <p className="font-manrope text-sm text-[#4B5563] leading-relaxed">
                  Safeguard internet-facing services with continuous external validation and autonomous ACIS hardening.
                </p>
              </div>
              <Link
                href="/solutions/vapt-services"
                className="mt-8 inline-flex items-center gap-1 font-manrope text-xs font-bold text-[#0B172A] hover:text-[#F47721] transition-colors"
              >
                <span>More on assessment</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
              </Link>
            </div>

            {/* Isometric Geometric Gem Visual on Perspective Wireframe */}
            <div className="relative w-44 h-36 self-end sm:self-center shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 180 140" className="w-full h-full" fill="none" aria-hidden="true">
                <path d="M12 114 L90 78 L168 114 M28 128 L90 96 L152 128" stroke="#CBD5E1" strokeWidth="1" />
                <polygon points="90,22 124,62 90,82" fill="#0B172A" />
                <polygon points="90,22 56,62 90,82" fill="#334155" />
                <polygon points="90,114 124,62 90,82" fill="#F47721" fillOpacity="0.9" />
                <polygon points="90,114 56,62 90,82" fill="#FDBA74" fillOpacity="0.7" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
