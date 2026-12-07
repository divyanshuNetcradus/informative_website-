"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Plane, ShieldCheck, Globe2, Activity } from "lucide-react";
import { CountryFlag } from "@/components/common/CountryFlag";
import { useLenis } from "@/components/animations/SmoothScroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { cn } from "@/lib/utils";
import {
  NETCRADUS_OFFICES,
  SCENES,
  clamp01,
  type NetcradusOffice,
} from "./threat-intelligence/cartography";

const GlobeScene = dynamic(
  () => import("./threat-intelligence/GlobeScene").then((m) => m.GlobeScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#17191D]/10 border border-[#D4CDBE] animate-pulse" />
      </div>
    ),
  }
);

function getSceneIndexForProgress(p: number): number {
  if (p < 0.14) return 0; // Global Network
  if (p < 0.30) return 1; // UK Office
  if (p < 0.56) return 2; // UK -> India Corridor
  if (p < 0.72) return 3; // India Office
  if (p < 0.85) return 4; // USA Network
  return 5;               // Protection
}

/**
 * Location card displayed cleanly inside the left column for regional office steps.
 */
function OfficeInfoPanel({
  office,
  badgeText,
  footerNote,
}: {
  office: NetcradusOffice;
  badgeText: string;
  footerNote?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#D4CDBE] bg-[#FFFFFF]/95 p-3.5 sm:p-4 lg:p-[18px] shadow-[0_12px_32px_rgba(23,23,23,0.06)] space-y-2 sm:space-y-2.5 w-full max-w-[400px]">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold tracking-[0.16em] uppercase text-[#F47721]">
          <span className="w-2 h-2 rounded-full bg-[#F47721]" />
          <span>{badgeText}</span>
        </div>
        <span className="font-mono text-[10px] text-[#8C8579]">{office.coordLabel}</span>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#171717] tracking-tight">
            {office.country}
          </h3>
          <span className="text-[11px] sm:text-xs font-semibold text-[#5C5852]">
            {office.companyName}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <div className="flex items-start gap-2 text-xs text-[#4E4A45] leading-snug">
            <MapPin className="w-3.5 h-3.5 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
            <address className="not-italic">
              {office.addressLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <CountryFlag
            country={office.id}
            className="w-[72px] h-[48px] sm:w-[80px] sm:h-[53px] rounded-md border border-[#D4CDBE] shadow-[0_4px_12px_rgba(23,23,23,0.08)] shrink-0"
          />
        </div>
      </div>

      {office.highlightProduct && (
        <div className="px-2.5 py-1.5 rounded-lg bg-[#F5F1E8] border border-[#E0D9CB] flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-semibold text-[#171717] leading-tight">
            {office.highlightProduct}
          </span>
        </div>
      )}

      <ul className="hidden sm:block space-y-1 pt-2 border-t border-[#ECE6DA]">
        {office.capabilities.map((cap) => (
          <li key={cap} className="flex items-center gap-2 text-[11px] lg:text-xs text-[#5C5852]">
            <span className="w-1 h-1 rounded-full bg-[#F47721] shrink-0" />
            <span>{cap}</span>
          </li>
        ))}
      </ul>

      {footerNote && (
        <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D776C] pt-0.5">
          {footerNote}
        </p>
      )}
    </div>
  );
}

/**
 * Step 1: Global Network regional presence summary panel.
 */
function GlobalMeshSummaryCard() {
  const nodes = [
    { region: "United Kingdom", role: "Global Governance HQ · Leicester" },
    { region: "India", role: "ACIS™ & SOC Engineering · Noida" },
    { region: "United States", role: "Zero-Trust Infrastructure · Delaware" },
  ];

  return (
    <div className="rounded-2xl border border-[#D4CDBE] bg-[#FFFFFF]/90 p-3.5 sm:p-4 lg:p-5 shadow-[0_12px_32px_rgba(23,23,23,0.06)] space-y-2.5 w-full max-w-[400px]">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#6B665E]">
        <span className="inline-flex items-center gap-2 text-[#F47721] font-semibold">
          <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
          ACTIVE SECURITY NODES
        </span>
        <span>3 REGIONS</span>
      </div>
      <div className="divide-y divide-[#ECE6DA]">
        {nodes.map((node) => (
          <div key={node.region} className="py-1.5 sm:py-2 first:pt-1 last:pb-0 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#171717]">{node.region}</span>
            <span className="text-[11px] text-[#5C5852] text-right truncate">{node.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Step 3: UK -> India live corridor progress card in the left column.
 */
function CorridorTelemetryPanel({ flightPct }: { flightPct: number }) {
  return (
    <div className="rounded-2xl border border-[#D4CDBE] bg-[#FFFFFF]/95 p-3.5 sm:p-4 lg:p-5 shadow-[0_12px_32px_rgba(23,23,23,0.06)] space-y-3 w-full max-w-[400px]">
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 font-semibold text-[#F47721]">
          <Plane className="w-3.5 h-3.5" aria-hidden="true" />
          CORRIDOR TELEMETRY
        </span>
        <span className="font-bold text-[#171717]">{flightPct}%</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-[#ECE6DA] overflow-hidden">
        <div
          className="h-full bg-[#F47721] transition-[width] duration-150 ease-out rounded-full"
          style={{ width: `${Math.max(4, flightPct)}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#4E4A45]">
        <span>LEICESTER, UK</span>
        <span className="text-[#F47721]">&rarr;</span>
        <span>NOIDA, INDIA</span>
      </div>
    </div>
  );
}

/**
 * Step 6: Complete Global Network & Protection summary panel.
 */
function ProtectionSummaryPanel() {
  return (
    <div className="rounded-2xl border border-[#D4CDBE] bg-[#171717] text-white p-3.5 sm:p-4 lg:p-5 shadow-[0_16px_40px_rgba(23,23,23,0.14)] space-y-2.5 sm:space-y-3 w-full max-w-[400px]">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-[#F47721] font-semibold">
          <Activity className="w-3.5 h-3.5" aria-hidden="true" />
          UNIFIED GLOBAL SHIELD
        </span>
        <span className="text-[#A8A298]">ACIS™ ACTIVE</span>
      </div>

      <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed">
        Continuous autonomous defence connecting regional SOCs across the United States, United Kingdom, and India.
      </p>

      <div className="pt-2 border-t border-white/10 text-[10px] font-mono uppercase tracking-[0.14em] text-[#A8A298]">
        Netcradus Inc. (USA) &middot; Netcradus Ltd. (UK) &middot; Netcradus (India)
      </div>
    </div>
  );
}

/**
 * Calm reduced-motion fallback preserving 2-column layout and all verified regional cards.
 */
function ReducedMotionExperience() {
  const staticProgressRef = useRef(0.04);
  const inViewRef = useRef(true);

  return (
    <section
      id="global-threat-intelligence"
      aria-label="Global Cybersecurity Presence"
      className="w-full bg-[#F5F1E8] text-[#171717] border-t border-[#E0D9CB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="order-2 md:order-1 md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
              <span>GLOBAL NETWORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] leading-[1.08]">
              GLOBAL CYBERSECURITY PRESENCE.{" "}
              <span className="text-[#F47721]">CONNECTED ARCHITECTURE.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
              Netcradus connects United States, United Kingdom, and India into one unified cyber defense network powered by ACIS™.
            </p>
            <ProtectionSummaryPanel />
          </div>

          <div className="order-1 md:order-2 md:col-span-7 h-[340px] sm:h-[440px] md:h-[520px] w-full">
            <GlobeScene
              progressRef={staticProgressRef}
              isInViewRef={inViewRef}
              reducedMotion
              staticProgress={0.04}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
          <OfficeInfoPanel office={NETCRADUS_OFFICES.uk} badgeText="United Kingdom · HQ" />
          <OfficeInfoPanel office={NETCRADUS_OFFICES.india} badgeText="India · Engineering Hub" />
          <OfficeInfoPanel office={NETCRADUS_OFFICES.usa} badgeText="United States · Network" />
        </div>
      </div>
    </section>
  );
}

export function GlobalThreatIntelligence() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useLenis();

  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const isInViewRef = useRef(false);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [flightPct, setFlightPct] = useState(0);
  const [shouldMountGlobe, setShouldMountGlobe] = useState(false);

  // Defer WebGL globe initialization until section approaches viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldMountGlobe) return;

    if (typeof window !== "undefined" && window.location.hash === "#global-threat-intelligence") {
      const raf = requestAnimationFrame(() => setShouldMountGlobe(true));
      return () => cancelAnimationFrame(raf);
    }

    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setShouldMountGlobe(true));
      return () => cancelAnimationFrame(raf);
    }

    const preMountObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMountGlobe(true);
          preMountObserver.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    preMountObserver.observe(el);

    return () => preMountObserver.disconnect();
  }, [shouldMountGlobe]);

  // GSAP + ScrollTrigger synchronization with clean teardown
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    registerGsapPlugins();

    const triggerEl = containerRef.current;

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
          ([entry]) => {
            isInViewRef.current = entry.isIntersecting;
          },
          { threshold: 0.02 }
        )
        : null;
    if (observer) observer.observe(triggerEl);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }

          const nextScene = getSceneIndexForProgress(p);
          setActiveSceneIndex((prev) => (prev !== nextScene ? nextScene : prev));

          const pct = Math.round(clamp01((p - 0.30) / 0.26) * 100);
          setFlightPct((prev) => (prev !== pct ? pct : prev));
        },
      });
    }, containerRef);

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (ScrollTrigger.getAll().length > 0) {
          ScrollTrigger.refresh();
        }
      }, 160);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const handleJumpToScene = (progressTarget: number) => {
    if (!containerRef.current) return;
    setShouldMountGlobe(true);
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = docTop + scrollable * progressTarget;

    if (scrollTo) {
      scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  if (prefersReducedMotion) {
    return <ReducedMotionExperience />;
  }

  const currentScene = SCENES[activeSceneIndex] || SCENES[0];

  return (
    <section
      ref={containerRef}
      id="global-threat-intelligence"
      aria-label="Global Cybersecurity Presence"
      className="relative w-full h-[500vh] md:h-[600vh] bg-[#F5F1E8] border-t border-[#E0D9CB]"
    >
      {/* Sticky Full-Viewport 2-Column Storytelling Stage */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#F5F1E8] text-[#171717] flex flex-col justify-between pt-20 pb-12 sm:pb-14">
        {/* ── Main Two-Column Grid (Desktop/Tablet: Left Text + Right Globe; Mobile: Globe Top + Text Bottom) ── */}
        <div className="flex-1 min-h-0 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 md:gap-8 lg:gap-10 items-center py-2">
          {/* ── LEFT COLUMN: Scroll-Synchronized Editorial Content & Location Card ── */}
          <div className="order-2 md:order-1 md:col-span-5 flex flex-col justify-center min-w-0 max-h-full overflow-y-auto no-scrollbar z-20 py-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2 sm:space-y-2.5 lg:space-y-3"
              >
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  <span>{currentScene.eyebrow}</span>
                </div>

                {/* Heading */}
                <h2 className="text-lg sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold tracking-tight text-[#171717] leading-[1.08]">
                  <span className="block">{currentScene.headlineLine1}</span>
                  <span className="block text-[#F47721]">{currentScene.headlineLine2}</span>
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm lg:text-[14.5px] text-[#5C5852] leading-relaxed max-w-md">
                  {currentScene.subcopy}
                </p>

                {/* Step-Specific Location / Telemetry Card */}
                <div className="pt-0.5">
                  {activeSceneIndex === 0 && <GlobalMeshSummaryCard />}
                  {activeSceneIndex === 1 && (
                    <OfficeInfoPanel
                      office={NETCRADUS_OFFICES.uk}
                      badgeText="United Kingdom · HQ"
                    />
                  )}
                  {activeSceneIndex === 2 && (
                    <CorridorTelemetryPanel flightPct={flightPct} />
                  )}
                  {activeSceneIndex === 3 && (
                    <OfficeInfoPanel
                      office={NETCRADUS_OFFICES.india}
                      badgeText="India · Engineering Hub"
                    />
                  )}
                  {activeSceneIndex === 4 && (
                    <OfficeInfoPanel
                      office={NETCRADUS_OFFICES.usa}
                      badgeText="United States"
                    />
                  )}
                  {activeSceneIndex === 5 && <ProtectionSummaryPanel />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── RIGHT COLUMN: Anchored Interactive 3D Globe (Mounted Once, Sticky Stage) ── */}
          <div className="order-1 md:order-2 md:col-span-7 relative w-full h-[35dvh] sm:h-[40dvh] md:h-[74dvh] flex items-center justify-center min-w-0">
            <div className="pointer-events-none hidden md:flex flex-col items-end text-right absolute top-1 right-0 z-20 space-y-0.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-wider text-[#F47721]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47721] animate-pulse" />
                <span>LIVE TELEMETRY</span>
              </div>
              <span className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#6B665E]">
                {activeSceneIndex === 2
                  ? `UK → INDIA · ${flightPct}%`
                  : activeSceneIndex === 5
                    ? "COMPLETE GLOBAL NETWORK"
                    : "NETCRADUS GLOBAL NETWORK"}
              </span>
            </div>

            <div className="w-full h-full">
              {shouldMountGlobe ? (
                <GlobeScene progressRef={progressRef} isInViewRef={isInViewRef} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#17191D]/10 border border-[#D4CDBE] animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Bottom Horizontal Scene Timeline / Step Navigation ── */}
        <div className="relative z-30 shrink-0 bg-[#F5F1E8] px-4 sm:px-8 lg:px-12 pt-1">
          <div className="max-w-7xl mx-auto w-full space-y-2">
            <div className="w-full h-[1px] bg-[#D8D1C3] relative overflow-hidden">
              <div
                ref={progressBarRef}
                className="absolute inset-y-0 left-0 w-full bg-[#F47721] origin-left will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-0.5">
              {SCENES.map((scene, idx) => {
                const isActive = idx === activeSceneIndex;
                const isPast = idx < activeSceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleJumpToScene(scene.progressTarget)}
                    className={cn(
                      "flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] transition-colors py-1 px-1.5 rounded cursor-pointer shrink-0",
                      isActive
                        ? "text-[#171717] font-semibold"
                        : isPast
                          ? "text-[#6B665E] hover:text-[#171717]"
                          : "text-[#9E988C] hover:text-[#171717]"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full transition-colors",
                        isActive
                          ? "bg-[#F47721]"
                          : isPast
                            ? "bg-[#171717]/40"
                            : "bg-[#CFC8B8]"
                      )}
                    />
                    <span>{scene.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

export default GlobalThreatIntelligence;
