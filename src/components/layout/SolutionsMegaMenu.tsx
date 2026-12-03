"use client";

import React from "react";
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
}: {
  item: SolutionMenuItem;
  isActive: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={() => onSelect(item.id)}
      onFocus={() => onSelect(item.id)}
      onClick={() => onSelect(item.id)}
      aria-pressed={isActive}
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
    </button>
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
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── RIGHT: Interactive Featured 3D Solution Panel ── */}
              <div className="lg:col-span-5">
                <div className="relative flex h-full min-h-[410px] lg:min-h-[435px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E3E7EC] bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#FFF9F4] p-6 lg:p-7 shadow-[0_12px_36px_rgba(15,23,42,0.08)]">
                  {/* Subtle Ambient Orange Accent Halo Behind Featured 3D Icon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 h-44 w-44 rounded-full bg-[#FF7700]/10 blur-2xl"
                  />

                  {/* Dynamic Featured 3D Icon Stage */}
                  <div className="relative z-10 flex flex-1 items-center justify-center py-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSolution.id}
                        initial={
                          reducedMotion
                            ? false
                            : { opacity: 0, scale: 0.92, y: 8 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={
                          reducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.94, y: -6 }
                        }
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center justify-center"
                      >
                        <Solution3DIcon
                          id={activeSolution.id}
                          size="lg"
                          className="solution-3d-float"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Dynamic Title, Description & Explore CTA */}
                  <div className="relative z-10 border-t border-[#E3E7EC]/80 pt-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSolution.id}
                        initial={
                          reducedMotion ? false : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-2.5"
                      >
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
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SolutionsMegaMenu;
