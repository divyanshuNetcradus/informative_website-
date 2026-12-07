"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CORE_SECURITY_SERVICES,
  SPECIALIZED_SOLUTIONS,
  ALL_SOLUTIONS_MENU_ITEMS,
  type SolutionMenuItem,
} from "./solutionsMenuData";
import { Solution3DIcon } from "./Solution3DIcon";

interface SolutionsMegaMenuProps {
  isOpen: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

function SolutionNavCard({
  item,
  isActive,
  onSelect,
  onClose,
}: {
  item: SolutionMenuItem;
  isActive: boolean;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <Link
      href={item.href}
      onMouseEnter={() => onSelect(item.id)}
      onFocus={() => onSelect(item.id)}
      onClick={onClose}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "group relative w-full rounded-xl px-3.5 py-3 text-left flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700]",
        isActive
          ? "bg-gradient-to-r from-[#FFF0E0] via-[#FFF6EC] to-white border border-[#FF7700]/65 shadow-[0_8px_22px_rgba(255,119,0,0.12)]"
          : "bg-white border border-[#E3E7EC] hover:border-[#FF7700]/45 hover:bg-[#FFF9F3] shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
      )}
    >
      {/* Left Orange Accent Indicator on Active Item */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[3.5px] rounded-full bg-[#FF7700]"
        />
      )}

      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "shrink-0 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 ease-out",
            isActive
              ? "border-[#FF7700]/30 bg-white shadow-sm -translate-y-0.5"
              : "border-[#E3E7EC] bg-[#F8FAFC] group-hover:border-[#FF7700]/30 group-hover:bg-white group-hover:-translate-y-0.5"
          )}
        >
          <Solution3DIcon id={item.id} size="sm" />
        </div>

        <div className="min-w-0">
          <div className="font-manrope text-[14px] font-bold text-[#0F172A] leading-snug truncate">
            {item.name}
          </div>
          <div className="text-[11.5px] text-[#64748B] leading-snug mt-0.5 truncate">
            {item.shortSubtitle}
          </div>
        </div>
      </div>

      <ArrowRight
        className={cn(
          "w-4 h-4 shrink-0 text-[#FF7700] transition-transform duration-200",
          isActive
            ? "translate-x-0.5"
            : "opacity-75 group-hover:translate-x-1 group-hover:opacity-100"
        )}
        aria-hidden="true"
      />
    </Link>
  );
}

export function SolutionsMegaMenu({
  isOpen,
  selectedId,
  onSelect,
  onClose,
  reducedMotion,
}: SolutionsMegaMenuProps) {
  const activeSolution: SolutionMenuItem =
    ALL_SOLUTIONS_MENU_ITEMS.find((s) => s.id === selectedId) ||
    ALL_SOLUTIONS_MENU_ITEMS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="solutions-megamenu-root"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-20 bottom-0 z-40 hidden md:flex items-start justify-center px-4 sm:px-6 lg:px-8 pt-6 pb-8 overflow-y-auto"
          role="dialog"
          aria-label="Netcradus Security Solutions"
        >
          {/* Blurred Translucent Backdrop (No Photographs or Background Images) */}
          <div
            onClick={onClose}
            className="fixed inset-x-0 top-20 bottom-0 bg-[#0F172A]/35 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Centered Floating White Mega Menu Panel */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: -10, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.99 }
            }
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[1160px] rounded-[22px] bg-white border border-[#E3E7EC] shadow-[0_30px_90px_-15px_rgba(15,23,42,0.28)] p-6 lg:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {/* ── LEFT: Heading + Two-Column Security Services Grid ── */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-[3px] h-4 rounded-full bg-[#FF7700]" />
                      <h2 className="font-manrope text-xs font-bold tracking-[0.2em] uppercase text-[#0F172A]">
                        NETCRADUS SECURITY SOLUTIONS
                      </h2>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#64748B]">
                      Architected defence services protecting endpoints, networks, cloud, and AI.
                    </p>
                  </div>

                  <Link
                    href="/solutions"
                    onClick={onClose}
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7700] hover:text-[#E96800] transition-colors shrink-0"
                  >
                    <span>All Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="h-px w-full bg-[#E3E7EC] mb-5" />

                {/* Two-Column Navigation */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Column 1: Core Security Services */}
                  <div className="flex flex-col">
                    <h3 className="mb-3 px-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                      CORE SECURITY SERVICES
                    </h3>
                    <div className="flex-1 grid grid-rows-4 gap-2.5">
                      {CORE_SECURITY_SERVICES.map((item) => (
                        <SolutionNavCard
                          key={item.id}
                          item={item}
                          isActive={item.id === activeSolution.id}
                          onSelect={onSelect}
                          onClose={onClose}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Specialized Solutions */}
                  <div className="flex flex-col">
                    <h3 className="mb-3 px-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                      SPECIALIZED SOLUTIONS
                    </h3>
                    <div className="flex-1 grid grid-rows-4 gap-2.5">
                      {SPECIALIZED_SOLUTIONS.map((item) => (
                        <SolutionNavCard
                          key={item.id}
                          item={item}
                          isActive={item.id === activeSolution.id}
                          onSelect={onSelect}
                          onClose={onClose}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── RIGHT: Interactive Featured Solution Panel with Glassmorphism Content Box ── */}
              <div className="relative lg:col-span-5">
                {activeSolution.image ? (
                  <div className="relative flex h-full min-h-[410px] lg:min-h-[435px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E293B]/60 bg-[#080C14] shadow-[0_20px_50px_-14px_rgba(15,23,42,0.34)]">
                    {/* Ambient Glow Behind Frosted Glassmorphism Content Box */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#38BDF8]/20 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-[#FF7700]/22 blur-3xl"
                    />

                    {/* Full-Width Uncropped Landscape Frame */}
                    <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#060911]">
                      <Image
                        src={activeSolution.image}
                        alt={activeSolution.imageAlt || activeSolution.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#080C14] to-transparent"
                      />
                    </div>

                    {/* Compact Frosted Glassmorphism Content Box Below Image */}
                    <div className="relative z-10 m-3 mt-1 overflow-hidden rounded-xl border border-white/22 bg-[#0E1520]/65 bg-gradient-to-br from-white/14 via-white/6 to-transparent p-3.5 sm:p-4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_14px_34px_rgba(0,0,0,0.45)]">
                      {/* Specular Top Edge Glass Highlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                      />

                      <div className="relative z-10 space-y-1.5">
                        <div className="inline-flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFB066]">
                            {activeSolution.categoryLabel}
                          </span>
                        </div>

                        <h3 className="font-manrope text-lg lg:text-xl font-bold tracking-tight text-white">
                          {activeSolution.name}
                        </h3>

                        <p className="text-xs leading-snug text-[#E2E8F0]">
                          {activeSolution.description}
                        </p>

                        <div className="pt-1.5">
                          <Link
                            href={activeSolution.href}
                            onClick={onClose}
                            className="group/cta inline-flex items-center gap-2 rounded-full bg-[#FF7700] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(255,119,0,0.38)] transition-all duration-200 hover:bg-[#E96800] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                          >
                            <span>Explore Solution</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-full min-h-[410px] lg:min-h-[435px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE6F5] bg-gradient-to-br from-[#F4F8FF] via-[#FFFFFF] to-[#FFF4E8] p-5 lg:p-6 shadow-[0_14px_38px_rgba(15,23,42,0.08)]">
                    {/* Ambient Color Orbs Behind Frosted Content Box */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-44 w-44 rounded-full bg-[#FF7700]/15 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 -right-6 h-48 w-48 rounded-full bg-[#60A5FA]/25 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 -left-8 h-44 w-44 rounded-full bg-[#FF7700]/18 blur-3xl"
                    />

                    {/* Dynamic Featured 3D Icon Stage */}
                    <div className="relative z-10 flex flex-1 items-center justify-center py-3 min-h-[190px]">
                      <Solution3DIcon
                        id={activeSolution.id}
                        size="lg"
                        className="solution-3d-float"
                      />
                    </div>

                    {/* Frosted Glassmorphism Content Box */}
                    <div className="relative z-10 overflow-hidden rounded-xl border border-white/90 bg-white/58 p-5 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-[#0F172A]/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_10px_28px_-8px_rgba(15,23,42,0.1)]">
                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#FF7700]" />
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7700]">
                            {activeSolution.categoryLabel}
                          </span>
                        </div>

                        <h3 className="font-manrope text-xl lg:text-2xl font-bold tracking-tight text-[#0F172A]">
                          {activeSolution.name}
                        </h3>

                        <p className="text-[13.5px] leading-relaxed text-[#475569]">
                          {activeSolution.description}
                        </p>

                        <div className="pt-2">
                          <Link
                            href={activeSolution.href}
                            onClick={onClose}
                            className="group/cta inline-flex items-center gap-2.5 rounded-full bg-[#FF7700] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_rgba(255,119,0,0.24)] transition-all duration-200 hover:bg-[#E96800] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2"
                          >
                            <span>Explore Solution</span>
                            <ArrowRight
                              className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SolutionsMegaMenu;
