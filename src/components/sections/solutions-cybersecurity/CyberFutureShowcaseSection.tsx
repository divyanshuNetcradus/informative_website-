"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Lock, Network, Shield } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CyberFutureShowcaseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="digital-future-heading"
      className="relative w-full overflow-hidden bg-[#FAF9F6] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 tech-grid-pattern"
    >
      {/* Subtle Faint Corner Watermark Icons Matching Reference Image 7 */}
      <Shield
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute left-8 top-10 w-8 h-8 text-slate-300/75"
      />
      <Network
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute right-10 top-14 w-8 h-8 text-slate-300/75"
      />
      <Lock
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute left-10 bottom-12 w-7 h-7 text-slate-300/75"
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Top Navy Shield Mark */}
        <div className="mx-auto mb-5 w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center">
          <Shield className="w-6 h-6 text-[#0B1E36]" strokeWidth={2} aria-hidden="true" />
        </div>

        {/* Bold Two-Line Headline */}
        <motion.h2
          id="digital-future-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="font-manrope text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0B172A]"
        >
          Securing Your
          <span className="block text-[#F47721]">Digital Future</span>
        </motion.h2>

        <p className="mt-4 font-manrope text-sm sm:text-base text-[#4B5563] max-w-xl mx-auto leading-relaxed">
          Netcradus delivers intelligent cybersecurity architecture and continuous AI
          operations to protect organizations from evolving digital threats.
        </p>

        {/* Restrained Twin Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/contact"
            className="rounded-lg bg-[#0B172A] hover:bg-[#172A46] px-6 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
          >
            Secure Your Business
          </Link>
          <Link
            href="/products/acis"
            className="rounded-lg border border-slate-300 bg-white hover:border-[#F47721] px-6 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-[#0B172A] transition-colors"
          >
            Learn More
          </Link>
        </div>

        {/* 3 Clean Metrics Highlights */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div>
            <div className="font-manrope text-2xl sm:text-3xl font-extrabold text-[#0B1E36]">
              Multi-Layer
            </div>
            <div className="font-manrope text-xs text-[#64748B] mt-1">
              Endpoint &amp; Cloud Protection
            </div>
          </div>
          <div>
            <div className="font-manrope text-2xl sm:text-3xl font-extrabold text-[#F47721]">
              24/7
            </div>
            <div className="font-manrope text-xs text-[#64748B] mt-1">
              Autonomous SOC Monitoring
            </div>
          </div>
          <div>
            <div className="font-manrope text-2xl sm:text-3xl font-extrabold text-[#0B1E36]">
              Unified
            </div>
            <div className="font-manrope text-xs text-[#64748B] mt-1">
              Single Command Visibility
            </div>
          </div>
        </div>

        {/* Clean Framed Netcradus Security Posture Console Preview */}
        <div className="mt-12 max-w-3xl mx-auto rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.14)] text-left">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F47721]" />
              <span className="font-manrope text-xs font-bold text-[#0B172A]">
                Netcradus Security Posture Overview
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
              Console Interface Preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#FAFBFD] border border-slate-200/80 p-3.5">
              <div className="font-manrope text-[11px] font-semibold text-slate-500">
                Endpoint Telemetry
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-[#0B1E36]" />
              </div>
              <div className="mt-2 font-manrope text-xs font-medium text-[#0B172A]">
                Hosts · Cloud · Identities
              </div>
            </div>

            <div className="rounded-xl bg-[#FAFBFD] border border-slate-200/80 p-3.5">
              <div className="font-manrope text-[11px] font-semibold text-slate-500">
                Correlated Threat Intel
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-2 flex-1 rounded-full bg-[#F47721]/80" />
                <span className="h-2 w-10 rounded-full bg-emerald-500/80" />
              </div>
              <div className="mt-2 font-manrope text-xs font-medium text-[#0B172A]">
                Behavioral Anomaly Scoring
              </div>
            </div>

            <div className="rounded-xl bg-[#FAFBFD] border border-slate-200/80 p-3.5">
              <div className="font-manrope text-[11px] font-semibold text-slate-500">
                Autonomous Containment
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                Playbooks Enforced
              </div>
              <div className="mt-2 font-manrope text-xs font-medium text-[#0B172A]">
                Policy Guardrails Active
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
