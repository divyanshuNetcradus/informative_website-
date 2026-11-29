"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ShieldCheck, Plane, Globe2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLenis } from "@/components/animations/SmoothScroll";
import { registerGsapPlugins } from "@/lib/animations";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";
import {
  NETCRADUS_OFFICES,
  SCENES,
  type NetcradusOffice,
  clamp01,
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
  if (p < 0.14) return 0; // Scene 1: Global Presence
  if (p < 0.30) return 1; // Scene 2: UK Office
  if (p < 0.56) return 2; // Scene 3: UK -> India Flight
  if (p < 0.72) return 3; // Scene 4: India Office
  if (p < 0.85) return 4; // Scene 5: USA Connection
  return 5;               // Scene 6: Global Protection
}

/**
 * Restrained geometric protective shield + orange core emblem for Scene 6 Brand Reveal.
 */
function ProtectiveShieldEmblem({
  drawProgress = 1,
  reducedMotion = false,
}: {
  drawProgress?: number;
  reducedMotion?: boolean;
}) {
  const dashOffset = Math.max(0, 1 - drawProgress);

  return (
    <div className="relative flex items-center justify-center w-24 h-28 sm:w-28 sm:h-32 mx-auto select-none">
      <svg viewBox="0 0 120 136" className="w-full h-full overflow-visible" aria-hidden="true">
        <circle
          cx="60"
          cy="66"
          r="52"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        {!reducedMotion && (
          <circle
            cx="60"
            cy="66"
            r="14"
            fill="none"
            stroke="#F47721"
            strokeWidth="1.2"
            className="nc-shield-pulse"
          />
        )}
        <path
          d="M60 12 L102 28 V62 C102 91 84 113 60 124 C36 113 18 91 18 62 V28 Z"
          fill="#1F1F1F"
          fillOpacity="0.72"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M60 18 L96 32 V61 C96 86 80 106 60 116 C40 106 24 86 24 61 V32 Z"
          fill="none"
          stroke="#F47721"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={dashOffset}
        />
        <circle cx="60" cy="66" r="9" fill="#F47721" fillOpacity="0.18" />
        <circle cx="60" cy="66" r="4.2" fill="#F47721" />
        <circle cx="60" cy="66" r="1.6" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

/**
 * Clean floating office information card displaying verified Netcradus address & capabilities.
 */
function OfficeFloatingCard({
  office,
  badgeText,
  footerNote,
}: {
  office: NetcradusOffice;
  badgeText: string;
  footerNote?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#D4CDBE] bg-[#FFFFFF]/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_14px_40px_rgba(23,23,23,0.09)] space-y-3 w-full max-w-[330px]">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold tracking-[0.18em] uppercase text-[#F47721]">
          <span className="w-2 h-2 rounded-full bg-[#F47721]" />
          <span>{badgeText}</span>
        </div>
        <span className="font-mono text-[10px] text-[#8C8579]">{office.coordLabel}</span>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-[#171717] tracking-tight">
            {office.country}
          </h3>
          <span className="text-xs font-semibold text-[#5C5852]">{office.companyName}</span>
        </div>

        <div className="flex items-start gap-2 text-xs sm:text-[13px] text-[#4E4A45] leading-snug pt-0.5">
          <MapPin className="w-3.5 h-3.5 text-[#F47721] shrink-0 mt-0.5" />
          <address className="not-italic">
            {office.addressLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
      </div>

      {office.highlightProduct && (
        <div className="px-3 py-2 rounded-lg bg-[#F5F1E8] border border-[#E0D9CB] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#F47721] shrink-0" />
          <span className="text-xs font-semibold text-[#171717]">
            {office.highlightProduct}
          </span>
        </div>
      )}

      <ul className="space-y-1 pt-2 border-t border-[#ECE6DA]">
        {office.capabilities.map((cap) => (
          <li key={cap} className="flex items-center gap-2 text-xs text-[#5C5852]">
            <span className="w-1 h-1 rounded-full bg-[#F47721] shrink-0" />
            <span>{cap}</span>
          </li>
        ))}
      </ul>

      {footerNote && (
        <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D776C] pt-1">
          {footerNote}
        </p>
      )}
    </div>
  );
}

/**
 * Calm reduced-motion fallback preserving all 3D Earth visuals, verified cards, and brand reveal.
 */
function ReducedMotionExperience() {
  const staticProgressRef = useRef(0.04);
  const inViewRef = useRef(true);

  return (
    <section
      id="global-threat-intelligence"
      aria-label="Global Cybersecurity Presence"
      className="w-full"
    >
      <div className="w-full bg-[#F5F1E8] text-[#171717] border-t border-[#E0D9CB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
              <span>GLOBAL CYBERSECURITY PRESENCE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.08]">
              GLOBAL CYBERSECURITY PRESENCE.{" "}
              <span className="text-[#F47721]">CONNECTED ARCHITECTURE.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#6B665E] leading-relaxed">
              Netcradus connects United States, United Kingdom, and India into one unified cyber defense network powered by ACIS™.
            </p>
          </div>

          <div className="h-[380px] sm:h-[480px] w-full">
            <GlobeScene
              progressRef={staticProgressRef}
              isInViewRef={inViewRef}
              reducedMotion
              staticProgress={0.04}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
            <OfficeFloatingCard office={NETCRADUS_OFFICES.usa} badgeText="United States" />
            <OfficeFloatingCard office={NETCRADUS_OFFICES.uk} badgeText="United Kingdom" />
            <OfficeFloatingCard office={NETCRADUS_OFFICES.india} badgeText="India" />
          </div>
        </div>
      </div>

      <div className="w-full bg-[#171717] text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-8">
          <BrandLogo variant="bare" size="lg" asLink={false} />
          <ProtectiveShieldEmblem drawProgress={1} reducedMotion />
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              THREATS MAY COME FROM ANYWHERE.
            </h3>
            <p className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              PROTECTION STARTS <span className="text-[#F47721]">HERE.</span>
            </p>
          </div>
          <div className="w-14 h-[1px] bg-[#F47721]" />
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-[0.32em] uppercase text-white">
              NETCRADUS
            </p>
            <p className="text-base sm:text-lg text-[#A8A298]">
              Cybersecurity for the Digital Era.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GlobalThreatIntelligence() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useLenis();

  const containerRef = useRef<HTMLDivElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const isInViewRef = useRef(false);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [flightPct, setFlightPct] = useState(0);
  const [shieldDraw, setShieldDraw] = useState(0);

  // GSAP + ScrollTrigger synchronization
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
      const state = { progress: 0 };

      gsap.to(state, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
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

            // Scene 6 Final Brand Reveal crossfade (0.92..0.98)
            const revealOp = clamp01((p - 0.92) / 0.06);
            if (revealLayerRef.current) {
              revealLayerRef.current.style.opacity = `${revealOp.toFixed(3)}`;
              revealLayerRef.current.style.pointerEvents = revealOp > 0.45 ? "auto" : "none";
            }

            if (p >= 0.90) {
              setShieldDraw(clamp01((p - 0.92) / 0.06));
            } else {
              setShieldDraw((prev) => (prev !== 0 ? 0 : prev));
            }
          },
        },
      });
    }, containerRef);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const handleJumpToScene = (progressTarget: number) => {
    if (!containerRef.current) return;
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
      {/* Sticky Full-Viewport 3D Experience Stage */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#F5F1E8] text-[#171717]">
        {/* ── 1. Full-Stage Interactive 3D Three.js Earth Canvas (Occupies 55–65% height prominently) ── */}
        <div className="absolute inset-0 pt-20 pb-12 z-10">
          <GlobeScene progressRef={progressRef} isInViewRef={isInViewRef} />
        </div>

        {/* ── 2. Top-Left Editorial Headline & Top-Right Scene Indicator ── */}
        <div className="pointer-events-none relative z-20 max-w-7xl mx-auto w-full pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 flex items-start justify-between gap-6">
          <div className="max-w-md lg:max-w-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-1.5 sm:space-y-2"
              >
                <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  <span>{currentScene.eyebrow}</span>
                </div>

                <h2 className="text-xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#171717] leading-[1.08]">
                  <span className="block">{currentScene.headlineLine1}</span>
                  <span className="block text-[#F47721]">{currentScene.headlineLine2}</span>
                </h2>

                <p className="text-xs sm:text-sm text-[#5C5852] max-w-md leading-relaxed">
                  {currentScene.subcopy}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden md:flex flex-col items-end text-right shrink-0 space-y-1 pt-1">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#171717]">
              {currentScene.code}
              <span className="text-[#9E988C]"> / 06</span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B665E]">
              {activeSceneIndex === 2
                ? `UK → INDIA · ${flightPct}%`
                : activeSceneIndex === 5
                  ? "ILLUSTRATIVE INTERCEPTION"
                  : "NETCRADUS GLOBAL NETWORK"}
            </span>
          </div>
        </div>

        {/* ── 3. Floating Office Information Cards (Positioned beside selected globe location) ── */}
        <div
          className={cn(
            "pointer-events-none absolute z-20 inset-x-0 bottom-14 sm:bottom-16 px-4 sm:px-8 lg:px-12 flex justify-center",
            activeSceneIndex === 4
              ? "lg:justify-start lg:bottom-20"
              : activeSceneIndex === 1 || activeSceneIndex === 3
                ? "lg:justify-end lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
                : "lg:justify-center"
          )}
        >
          <AnimatePresence mode="wait">
            {activeSceneIndex === 1 && (
              <motion.div
                key="card-uk"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto"
              >
                <OfficeFloatingCard
                  office={NETCRADUS_OFFICES.uk}
                  badgeText="United Kingdom · HQ"
                />
              </motion.div>
            )}

            {activeSceneIndex === 2 && (
              <motion.div
                key="pill-flight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.28 }}
                className="pointer-events-auto rounded-full border border-[#D4CDBE] bg-[#FFFFFF]/95 backdrop-blur-md px-4 sm:px-5 py-2.5 shadow-[0_8px_24px_rgba(23,23,23,0.08)] flex items-center gap-3 text-xs font-mono text-[#171717]"
              >
                <Plane className="w-3.5 h-3.5 text-[#F47721]" />
                <span className="font-semibold">LEICESTER, UK → NOIDA, INDIA</span>
                <span className="text-[#BDB6A7] hidden sm:inline">&middot;</span>
                <span className="text-[#F47721] font-bold">{flightPct}%</span>
              </motion.div>
            )}

            {activeSceneIndex === 3 && (
              <motion.div
                key="card-india"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto"
              >
                <OfficeFloatingCard
                  office={NETCRADUS_OFFICES.india}
                  badgeText="India · Engineering Hub"
                />
              </motion.div>
            )}

            {activeSceneIndex === 4 && (
              <motion.div
                key="card-usa"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto"
              >
                <OfficeFloatingCard
                  office={NETCRADUS_OFFICES.usa}
                  badgeText="United States"
                  footerNote="Unified Mesh: USA · UK · India"
                />
              </motion.div>
            )}

            {activeSceneIndex === 5 && (
              <motion.div
                key="pill-illustrative"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25 }}
                className="rounded-full border border-[#D4CDBE] bg-[#FFFFFF]/92 px-4 py-2 text-[11px] font-mono text-[#5C5852] flex items-center gap-2 shadow-sm"
              >
                <Globe2 className="w-3.5 h-3.5 text-[#F47721]" />
                <span>Illustrative Threat Interception Visualization</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── 4. Bottom Editorial Scene Progress Rail ── */}
        <div className="absolute inset-x-0 bottom-0 z-20 pb-3 sm:pb-4 px-4 sm:px-8 lg:px-12">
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

        {/* ── 5. Scene 6 Final Protection & Netcradus Brand Reveal ── */}
        <div
          ref={revealLayerRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 z-30 bg-[#171717] text-white flex flex-col items-center justify-center px-6 sm:px-10 pt-20 text-center will-change-opacity"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 sm:inset-10 top-24 border border-white/[0.06] rounded-2xl"
          />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center space-y-6 sm:space-y-8">
            <BrandLogo variant="bare" size="lg" asLink={false} />

            <ProtectiveShieldEmblem drawProgress={shieldDraw} />

            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.08]">
                THREATS MAY COME FROM ANYWHERE.
              </h3>
              <p className="text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.08]">
                PROTECTION STARTS{" "}
                <span className="text-[#F47721]">HERE.</span>
              </p>
            </div>

            <div className="w-12 h-[1px] bg-[#F47721]" />

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-white">
                NETCRADUS
              </p>
              <p className="text-sm sm:text-base md:text-lg text-[#A8A298] font-normal tracking-wide">
                Cybersecurity for the Digital Era.
              </p>
            </div>

            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#736E66] pt-1">
              Netcradus Inc. (USA) &middot; Netcradus Ltd. (UK) &middot; Netcradus (India)
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes ncShieldPulse {
          0% {
            r: 8px;
            stroke-opacity: 0.7;
          }
          100% {
            r: 30px;
            stroke-opacity: 0;
          }
        }
        .nc-shield-pulse {
          animation: ncShieldPulse 3s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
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
