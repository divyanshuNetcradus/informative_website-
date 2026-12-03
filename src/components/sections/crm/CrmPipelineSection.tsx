"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, CheckCircle2, MousePointerClick } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import {
  CRM_PIPELINE_STAGES,
  type CrmPipelineStage,
  type PipelineAccent,
} from "./crmPipelineData";

const ACCENT_STYLES: Record<
  PipelineAccent,
  {
    badgeBg: string;
    badgeText: string;
    dotBg: string;
    nodeBorder: string;
    connectorColor: string;
    ringGlow: string;
  }
> = {
  orange: {
    badgeBg: "bg-[#FFF1E6] border-[#F47721]/30",
    badgeText: "text-[#DF5E0E]",
    dotBg: "bg-[#F47721]",
    nodeBorder: "border-[#F47721]",
    connectorColor: "bg-[#F47721]",
    ringGlow: "shadow-[0_0_0_5px_rgba(244,119,33,0.16)]",
  },
  blue: {
    badgeBg: "bg-[#EFF6FF] border-[#2563EB]/25",
    badgeText: "text-[#1D4ED8]",
    dotBg: "bg-[#2563EB]",
    nodeBorder: "border-[#2563EB]",
    connectorColor: "bg-[#2563EB]",
    ringGlow: "shadow-[0_0_0_5px_rgba(37,99,235,0.15)]",
  },
  green: {
    badgeBg: "bg-[#ECFDF5] border-[#10B981]/30",
    badgeText: "text-[#047857]",
    dotBg: "bg-[#10B981]",
    nodeBorder: "border-[#10B981]",
    connectorColor: "bg-[#10B981]",
    ringGlow: "shadow-[0_0_0_5px_rgba(16,185,129,0.16)]",
  },
};

interface PipelineStageRowProps {
  stage: CrmPipelineStage;
  index: number;
  isSelected: boolean;
  isScrollHighlighted: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
  onEnterView: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}

function PipelineStageRow({
  stage,
  index,
  isSelected,
  isScrollHighlighted,
  reducedMotion,
  onSelect,
  onEnterView,
  onKeyDown,
  buttonRef,
}: PipelineStageRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const imageOnLeft = index % 2 === 0;
  const accent = ACCENT_STYLES[stage.accent];
  const isNodeLit = isSelected || isScrollHighlighted || hovered;

  // Subtle parallax movement on the CRM image card while scrolling
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  // Track row visibility to update scroll-driven active indicator
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onEnterView();
        }
      },
      { threshold: 0.48, rootMargin: "-10% 0px -15% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onEnterView]);

  const panelId = `crm-pipeline-panel-${stage.id}`;
  const cardId = `crm-pipeline-card-${stage.id}`;

  const ImageCard = (
    <motion.div
      style={reducedMotion ? undefined : { y: cardParallaxY }}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative"
    >
      <button
        ref={buttonRef}
        id={cardId}
        type="button"
        aria-expanded={isSelected}
        aria-controls={panelId}
        onClick={onSelect}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={onKeyDown}
        className={cn(
          "group relative w-full text-left rounded-2xl p-2 sm:p-2.5 bg-white transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]",
          isSelected
            ? "border-2 border-[#F47721] shadow-[0_22px_55px_-16px_rgba(244,119,33,0.28)] -translate-y-0.5"
            : "border border-[#DFD7CA] hover:border-[#F47721]/75 shadow-[0_14px_38px_-16px_rgba(23,23,23,0.14)] hover:shadow-[0_24px_50px_-16px_rgba(244,119,33,0.22)] hover:-translate-y-1.5"
        )}
      >
        {/* Card Top Metadata Strip Above Screenshot (Keeps Dashboard Header 100% Unobstructed) */}
        <div className="px-1.5 pt-0.5 pb-2 flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-manrope text-[10px] font-bold tracking-[0.08em] uppercase",
              accent.badgeBg,
              accent.badgeText
            )}
          >
            <span className={cn("w-1.5 h-1.5 rounded-full", accent.dotBg)} />
            <span>
              {stage.stageNumber} · {stage.category}
            </span>
          </span>

          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-manrope text-[10.5px] font-semibold transition-all duration-200",
              hovered && !isSelected
                ? "bg-[#171717] text-white opacity-100 translate-x-0"
                : isSelected
                ? "text-[#EA6A1A] opacity-100"
                : "text-[#77736D] opacity-80"
            )}
          >
            <span>
              {isSelected
                ? "Selected View"
                : hovered
                ? "Explore Feature"
                : "Click to inspect"}
            </span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </span>
        </div>

        {/* Screenshot Outer Frame Preserving Natural Aspect Ratio (No Crop / No Overlay Occlusion) */}
        <div className="relative w-full overflow-hidden rounded-xl bg-[#0D1017] border border-black/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={stage.imageSrc}
            alt={stage.imageAlt}
            loading="eager"
            className="w-full h-auto block select-none transition-transform duration-500 group-hover:scale-[1.012]"
          />
        </div>

        {/* Clean Caption Footer Bar Under Image */}
        <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
          <div className="font-manrope text-xs sm:text-sm font-semibold text-[#1D1B18] truncate">
            {stage.title}
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 font-manrope text-[11px] font-semibold shrink-0 transition-colors",
              isSelected
                ? "text-[#EA6A1A]"
                : "text-[#77736D] group-hover:text-[#EA6A1A]"
            )}
          >
            <span>{isSelected ? "Active" : "Explore"}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.div>
  );

  const FeatureExplanationSlot = (
    <div id={panelId} className="w-full">
      <AnimatePresence mode="wait">
        {isSelected ? (
          <motion.div
            key={`open-${stage.id}`}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: imageOnLeft ? 18 : -18, y: 6 }
            }
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: imageOnLeft ? 10 : -10 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#F47721]/40 bg-white p-6 sm:p-7 shadow-[0_24px_60px_-20px_rgba(23,23,23,0.12)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-manrope text-[11px] font-bold tracking-[0.12em] uppercase",
                  accent.badgeBg,
                  accent.badgeText
                )}
              >
                <span className={cn("w-2 h-2 rounded-full", accent.dotBg)} />
                <span>
                  Stage {stage.stageNumber} · {stage.category}
                </span>
              </span>
              <span className="font-manrope text-[11px] font-medium text-[#77736D]">
                Selected Module
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-editorial font-normal text-2xl sm:text-[30px] leading-[1.12] text-[#1D1B18]">
                {stage.title}
              </h3>
              <p className="font-manrope text-sm sm:text-[15px] leading-relaxed text-[#4F4A44]">
                {stage.description}
              </p>
            </div>

            <ul className="space-y-2 pt-1">
              {stage.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 font-manrope text-xs sm:text-[13.5px] text-[#2F2B27]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={stage.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F47721] to-[#E25D14] hover:from-[#EA6A1A] hover:to-[#CD4F0C] px-5 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(244,119,33,0.45)] transition-all"
              >
                <span>{stage.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`preview-${stage.id}`}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={onSelect}
            className="rounded-2xl border border-[#E5DDD0] bg-white/65 hover:bg-white/95 hover:border-[#F47721]/45 p-5 sm:p-6 transition-all duration-300 cursor-pointer group"
          >
            <div className="inline-flex items-center gap-2 font-manrope text-[11px] font-bold tracking-[0.14em] uppercase text-[#77736D]">
              <span className={cn("w-2 h-2 rounded-full", accent.dotBg)} />
              <span>
                {stage.stageNumber} · {stage.category}
              </span>
            </div>
            <h3 className="font-editorial font-normal text-2xl text-[#1D1B18] mt-2">
              {stage.title}
            </h3>
            <p className="font-manrope text-xs sm:text-sm text-[#5C5750] mt-1.5 leading-relaxed">
              {stage.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 font-manrope text-xs font-semibold text-[#EA6A1A] group-hover:translate-x-0.5 transition-transform">
              <MousePointerClick className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Click screenshot to expand key benefits</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] gap-6 lg:gap-0 items-center"
    >
      {/* Desktop Left Slot */}
      <div className="hidden lg:block pr-4">
        {imageOnLeft ? ImageCard : FeatureExplanationSlot}
      </div>

      {/* Desktop Center Timeline Node & Dynamic Horizontal Branch */}
      <div className="hidden lg:flex relative items-center justify-center h-full">
        {/* Branch line pointing to the Screenshot side */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 -translate-y-1/2 h-[2px] w-[42px] transition-all duration-300",
            imageOnLeft ? "left-0" : "right-0",
            hovered || isSelected
              ? `${accent.connectorColor} opacity-100 scale-x-105`
              : "bg-[#D5CDC0] opacity-75"
          )}
        />

        {/* Circular Pipeline Node Button */}
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Select stage ${stage.stageNumber}: ${stage.category}`}
          className={cn(
            "relative z-10 w-11 h-11 rounded-full border-2 bg-white flex items-center justify-center font-manrope text-xs font-bold transition-all duration-300 cursor-pointer",
            isSelected
              ? `${accent.nodeBorder} ${accent.ringGlow} text-[#1D1B18] scale-110`
              : isNodeLit
              ? `${accent.nodeBorder} text-[#1D1B18] shadow-md`
              : "border-[#D6CEC0] text-[#77736D] hover:border-[#F47721]"
          )}
        >
          <span>{stage.stageNumber}</span>
          {isSelected && (
            <span
              className={cn(
                "absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-white",
                accent.dotBg
              )}
            />
          )}
        </button>
      </div>

      {/* Desktop Right Slot */}
      <div className="hidden lg:block pl-4">
        {imageOnLeft ? FeatureExplanationSlot : ImageCard}
      </div>

      {/* Mobile / Tablet Responsive Vertical Timeline (< lg) */}
      <div className="lg:hidden relative pl-7 space-y-4">
        {/* Mobile Spine Node Dot */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-[-7px] top-6 w-4 h-4 rounded-full border-2 bg-white transition-all",
            isSelected ? accent.nodeBorder : "border-[#D0C7B9]"
          )}
        >
          <span
            className={cn(
              "block w-2 h-2 m-[2px] rounded-full",
              isSelected ? accent.dotBg : "bg-[#C8BFA9]"
            )}
          />
        </span>

        {ImageCard}
        {FeatureExplanationSlot}
      </div>
    </div>
  );
}

export function CrmPipelineSection() {
  const prefersReducedMotion = useReducedMotion();
  const pipelineContainerRef = useRef<HTMLDivElement | null>(null);
  const cardButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollHighlightedIndex, setScrollHighlightedIndex] = useState(0);
  const [hasManualSelection, setHasManualSelection] = useState(false);

  // Scroll-progress vertical pipeline fill
  const { scrollYProgress } = useScroll({
    target: pipelineContainerRef,
    offset: ["start 72%", "end 68%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const handleSelectStage = (idx: number) => {
    setSelectedIndex(idx);
    setHasManualSelection(true);
  };

  const handleEnterStage = (idx: number) => {
    setScrollHighlightedIndex(idx);
    if (!hasManualSelection) {
      setSelectedIndex(idx);
    }
  };

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % CRM_PIPELINE_STAGES.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next =
        (idx - 1 + CRM_PIPELINE_STAGES.length) % CRM_PIPELINE_STAGES.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = CRM_PIPELINE_STAGES.length - 1;
    }

    if (next !== null) {
      handleSelectStage(next);
      cardButtonRefs.current[next]?.focus();
    }
  };

  return (
    <section
      id="crm-features"
      aria-label="NetCRM Business Pipeline"
      className="relative w-full bg-[#FAF7F2] text-[#1D1B18] border-t border-[#E6DDD0] py-20 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 overflow-x-clip"
    >
      {/* Subtle Cream & Warm Highlight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 10%, rgba(255,255,255,0.85) 0%, rgba(250,247,242,0.3) 60%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD0] bg-white/90 px-4 py-1.5 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#F47721]" />
            <span className="font-manrope text-xs font-semibold text-[#2F2B27]">
              NetCRM Pipeline
            </span>
          </div>

          <h2 className="font-editorial font-normal tracking-[-0.02em] leading-[1.06] text-3xl sm:text-4xl lg:text-[48px] text-[#1D1B18]">
            One CRM.{" "}
            <em className="italic text-[#EA6A1A] font-normal">
              Every Stage of Your Business.
            </em>
          </h2>

          <p className="font-manrope text-sm sm:text-base lg:text-[17px] text-[#5C5750] leading-relaxed">
            Click any live Netcradus CRM screen along the pipeline to inspect
            how leads, deals, campaigns, workforce attendance, compliance, and
            delivery connect in one platform.
          </p>

          {/* Interactive Quick Stage Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {CRM_PIPELINE_STAGES.map((stage, idx) => {
              const isSelected = idx === selectedIndex;
              const accent = ACCENT_STYLES[stage.accent];
              return (
                <button
                  key={`pill-${stage.id}`}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-manrope text-xs font-medium transition-all cursor-pointer",
                    isSelected
                      ? "bg-[#171717] border-[#171717] text-white shadow-sm"
                      : "bg-white/85 border-[#DFD7CA] text-[#4C4742] hover:border-[#F47721] hover:text-[#1D1B18]"
                  )}
                >
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      isSelected ? accent.dotBg : "bg-[#C2B9AA]"
                    )}
                  />
                  <span>{stage.category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Vertical Pipeline Stage Container */}
        <div ref={pipelineContainerRef} className="relative space-y-14 lg:space-y-20">
          {/* Desktop Center Spine Line Track + Scroll-Driven Fill */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-[3px] rounded-full bg-[#E3DBD0] overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#F47721] via-[#2563EB] to-[#10B981]"
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: smoothProgress }
              }
            />
          </div>

          {/* Mobile / Tablet Left Vertical Spine Track */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-0 top-4 bottom-4 w-[2px] rounded-full bg-[#E3DBD0] overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#F47721] via-[#2563EB] to-[#10B981]"
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: smoothProgress }
              }
            />
          </div>

          {CRM_PIPELINE_STAGES.map((stage, idx) => (
            <PipelineStageRow
              key={stage.id}
              stage={stage}
              index={idx}
              isSelected={idx === selectedIndex}
              isScrollHighlighted={idx === scrollHighlightedIndex}
              reducedMotion={prefersReducedMotion}
              onSelect={() => handleSelectStage(idx)}
              onEnterView={() => handleEnterStage(idx)}
              onKeyDown={(e) => handleCardKeyDown(e, idx)}
              buttonRef={(el) => {
                cardButtonRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CrmPipelineSection;
