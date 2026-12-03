"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Play, ShieldCheck, Star, Users, X } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CrmLaptopShowcase } from "./crm/CrmLaptopShowcase";
import { CrmPipelineSection } from "./crm/CrmPipelineSection";

export function CrmHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <div className="relative flex flex-col bg-[#FAF7F2] text-[#1D1B18] overflow-x-clip">
      {/* First-Fold Product Presentation Beneath Shared Netcradus Navbar */}
      <div className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-20">
        {/* ── Warm Cream & Subtle Sculpted Orange Ribbon Backdrop ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 15% 25%, #FFFFFF 0%, #FAF7F2 48%, #F2EAE0 100%)",
          }}
        >
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full select-none"
          >
            <defs>
              <linearGradient id="crm-cream-wave" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="65%" stopColor="#EFE7DC" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E6DBCC" stopOpacity="0.25" />
              </linearGradient>
              <linearGradient id="crm-orange-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF8E3C" />
                <stop offset="52%" stopColor="#EA6A1A" />
                <stop offset="100%" stopColor="#C94B0A" />
              </linearGradient>
              <linearGradient id="crm-orange-soft" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DE560E" />
                <stop offset="100%" stopColor="#FFA056" />
              </linearGradient>
            </defs>

            <path
              d="M 880 0 L 1600 0 L 1600 440 C 1340 310, 1080 185, 880 0 Z"
              fill="url(#crm-cream-wave)"
            />
            <path
              d="M 0 360 C 260 280, 520 140, 720 0 L 0 0 Z"
              fill="url(#crm-cream-wave)"
              opacity="0.7"
            />
            <path
              d="M 1035 450 C 1185 215, 1390 125, 1600 112 L 1600 560 C 1410 535, 1210 500, 1035 450 Z"
              fill="url(#crm-orange-ribbon)"
              opacity="0.9"
            />
            <path
              d="M 1110 470 C 1250 280, 1410 205, 1600 190 L 1600 410 C 1430 420, 1270 440, 1110 470 Z"
              fill="#F6F1EA"
              opacity="0.22"
            />
            <path
              d="M 0 745 C 145 765, 255 815, 340 900 L 185 900 C 115 845, 52 815, 0 805 Z"
              fill="url(#crm-orange-soft)"
            />
            <path
              d="M 0 715 C 165 745, 295 805, 395 900"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="2.5"
            />

            {/* Top-Left & Bottom-Right Micro-Dot Matrices */}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 6 }).map((__, col) => (
                <circle
                  key={`tl-dot-${row}-${col}`}
                  cx={34 + col * 20}
                  cy={36 + row * 20}
                  r="2.1"
                  fill="#C4B9AC"
                  opacity="0.55"
                />
              ))
            )}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 6 }).map((__, col) => (
                <circle
                  key={`br-dot-${row}-${col}`}
                  cx={1450 + col * 20}
                  cy={792 + row * 20}
                  r="2.1"
                  fill="#C4B9AC"
                  opacity="0.5"
                />
              ))
            )}
          </svg>
        </div>

        {/* ── MAIN CRM PRODUCT PRESENTATION ── */}
        <section
          id="crm-hero"
          aria-label="Netcradus CRM Overview"
          className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-12"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-10 lg:gap-8 items-center">
            {/* LEFT: Clean Product Eyebrow, Heading, Subcopy & Actions */}
            <div className="max-w-xl">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD0] bg-white/85 px-3.5 py-1.5 shadow-2xs mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                <span className="font-manrope text-xs font-medium text-[#3B3630]">
                  Netcradus™ CRM · Customer Relationship Management
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial font-normal tracking-[-0.02em] leading-[1.04] text-[clamp(2.4rem,3.85vw,3.95rem)] text-[#1D1B18]"
              >
                <span className="block">Smarter CRM</span>
                <span className="block mt-1 sm:whitespace-nowrap">
                  for a{" "}
                  <span className="text-[#EA6A1A] font-medium">
                    Stronger Business
                  </span>
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-manrope mt-6 text-base sm:text-[17px] leading-[1.6] text-[#4C4742] max-w-[465px]"
              >
                Track leads, manage customers, and coordinate enterprise operations inside Netcradus CRM — unified, security-governed, and effortless.
              </motion.p>

              {/* Clean Product Actions */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <a
                  href="#crm-features"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F47721] to-[#E25D14] hover:from-[#EA6A1A] hover:to-[#CD4F0C] px-7 py-3.5 font-manrope text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(244,119,33,0.48)] transition-all"
                >
                  <span>Explore CRM Capabilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#DED5C8] bg-white/85 hover:bg-white hover:border-[#C9BCAE] px-5 py-2.5 font-manrope text-sm font-semibold text-[#1D1B18] shadow-xs transition-all cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full bg-[#1D1B18] text-white flex items-center justify-center">
                    <Play className="w-3 h-3 fill-white ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Interactive Preview</span>
                </button>
              </motion.div>

              {/* Trust Metric Highlights */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-6 sm:gap-8"
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-[#EA6A1A]" aria-hidden="true" />
                  <div>
                    <div className="font-manrope text-lg font-bold text-[#1D1B18] leading-none">
                      10K+
                    </div>
                    <div className="font-manrope text-[11px] text-[#6A645E] mt-1">
                      Happy Customers
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#EA6A1A]" aria-hidden="true" />
                  <div>
                    <div className="font-manrope text-lg font-bold text-[#1D1B18] leading-none">
                      99.9%
                    </div>
                    <div className="font-manrope text-[11px] text-[#6A645E] mt-1">
                      Uptime
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Star className="w-5 h-5 text-[#EA6A1A]" aria-hidden="true" />
                  <div>
                    <div className="font-manrope text-lg font-bold text-[#1D1B18] leading-none">
                      4.8/5
                    </div>
                    <div className="font-manrope text-[11px] text-[#6A645E] mt-1">
                      Customer Rating
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Clean Interactive Netcradus CRM Dashboard Laptop Visual */}
            <div className="relative">
              <CrmLaptopShowcase />
            </div>
          </div>
        </section>
      </div>

      {/* ── INTERACTIVE VERTICAL NETCRM PIPELINE SECTION ── */}
      <CrmPipelineSection />

      <section
        id="crm-solutions"
        className="relative z-10 border-t border-[#E6DDD0] bg-[#FAF7F2] py-16 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto rounded-3xl border border-[#DFD6C8] bg-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_20px_50px_-20px_rgba(23,23,23,0.08)]">
          <div className="space-y-2 max-w-xl">
            <span className="font-manrope text-[11px] font-bold tracking-[0.18em] uppercase text-[#EA6A1A]">
              ENTERPRISE DEPLOYMENT
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1D1B18]">
              Ready to deploy <em className="italic text-[#EA6A1A]">Netcradus CRM?</em>
            </h2>
            <p className="font-manrope text-sm sm:text-base text-[#5A544E]">
              Schedule a walkthrough with the Netcradus engineering team tailored to your organization.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F47721] to-[#E25D14] px-7 py-3.5 font-manrope text-sm font-semibold text-white shrink-0 shadow-[0_10px_25px_-8px_rgba(244,119,33,0.45)]"
          >
            <span>Request Walkthrough</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Interactive Preview Modal ── */}
      <AnimatePresence>
        {demoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl bg-white border border-[#E5DDD0] p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close preview modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#E5DDD0] flex items-center justify-center text-[#5A544E] hover:text-[#1D1B18] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="inline-flex items-center gap-2 font-manrope text-[11px] font-bold tracking-[0.16em] uppercase text-[#EA6A1A]">
                <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                <span>NETCRADUS™ CRM WORKSPACE</span>
              </div>
              <h3 className="font-editorial text-3xl text-[#1D1B18]">
                System Overview & Workspace
              </h3>
              <p className="font-manrope text-sm text-[#4C4742] leading-relaxed">
                Click the live Notes / Tasks tabs or filter items directly inside the dashboard mockup on the right, or request a tailored session with our architects.
              </p>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="rounded-full border border-[#DFD6C8] px-5 py-2 font-manrope text-xs font-semibold text-[#1D1B18] cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  className="rounded-full bg-[#F47721] px-5 py-2 font-manrope text-xs font-semibold text-white"
                >
                  Book Walkthrough
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CrmHeroSection;
