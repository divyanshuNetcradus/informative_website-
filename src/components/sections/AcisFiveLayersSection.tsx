"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ChevronRight,
  GitBranch,
  Network,
  Radar,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { ACIS_LAYERS, type AcisLayerId } from "./acis/acisLayersData";

/**
 * Calibrated 1600x900 16:9 branching connector paths linking the central ACIS™
 * hub right-arc anchor dots directly to the 5 circular medallion centers.
 */
interface BranchPathSpec {
  id: AcisLayerId;
  sx: number;
  sy: number;
  wx: number;
  wy: number;
  ey: number;
  d: string;
}

const BRANCH_PATHS: BranchPathSpec[] = [
  {
    id: "ai-siem",
    sx: 797,
    sy: 375,
    wx: 944,
    wy: 136,
    ey: 136,
    d: "M 797 375 L 848 375 Q 868 375 868 355 L 868 156 Q 868 136 888 136 L 972 136",
  },
  {
    id: "ai-soar",
    sx: 814,
    sy: 411,
    wx: 944,
    wy: 293,
    ey: 293,
    d: "M 814 411 L 876 411 Q 896 411 896 391 L 896 313 Q 896 293 916 293 L 972 293",
  },
  {
    id: "ai-red-teaming",
    sx: 820,
    sy: 450,
    wx: 924,
    wy: 450,
    ey: 450,
    d: "M 820 450 L 972 450",
  },
  {
    id: "threat-intelligence",
    sx: 814,
    sy: 489,
    wx: 944,
    wy: 607,
    ey: 607,
    d: "M 814 489 L 876 489 Q 896 489 896 509 L 896 587 Q 896 607 916 607 L 972 607",
  },
  {
    id: "swarm-intelligence",
    sx: 797,
    sy: 525,
    wx: 944,
    wy: 764,
    ey: 764,
    d: "M 797 525 L 848 525 Q 868 525 868 545 L 868 744 Q 868 764 888 764 L 972 764",
  },
];

function renderLayerGlyph(id: AcisLayerId, isHighlighted: boolean) {
  const cls = cn(
    "w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300",
    isHighlighted ? "text-white" : "text-[#2B2622]"
  );
  switch (id) {
    case "ai-siem":
      return <Radar className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "ai-soar":
      return <GitBranch className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "ai-red-teaming":
      return <ShieldCheck className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "threat-intelligence":
      return <Network className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case "swarm-intelligence":
      return <Sparkles className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function AcisFiveLayersSection() {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const stageRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);

  // Trigger 11-second choreography cleanly once the section enters viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReducedMotion) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          timelineRef.current?.play(0);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReducedMotion]);

  // Build exact 11-second choreography followed by a subtle continuous ambient loop
  useEffect(() => {
    if (prefersReducedMotion || !stageRef.current) return;

    let ambientTl: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: replayNonce === 0,
        defaults: { overwrite: "auto" },
        onComplete: () => {
          ambientTl = gsap.timeline({ repeat: -1, repeatDelay: 1.6 });
          ambientTl.to(
            ".acis-hub-ring-outer",
            { rotation: "+=45", duration: 2.2, ease: "power2.inOut" },
            0
          );
          ambientTl.to(
            ".acis-hub-ring-inner",
            { rotation: "-=30", duration: 2.2, ease: "power2.inOut" },
            0
          );
          ambientTl.fromTo(
            ".acis-hub-sweep",
            { rotation: 0, opacity: 0.85 },
            { rotation: 360, opacity: 0, duration: 1.4, ease: "power2.inOut" },
            0.2
          );
          ACIS_LAYERS.forEach((_, idx) => {
            ambientTl?.fromTo(
              `.acis-sheen-${idx}`,
              { xPercent: -120, opacity: 0.65 },
              { xPercent: 180, opacity: 0, duration: 0.72, ease: "power2.inOut" },
              0.25 + idx * 0.16
            );
          });
        },
      });
      timelineRef.current = tl;

      // Keep container opacity 1 so no sudden full-screen blank resets occur
      tl.set(".acis-loop-fade", { opacity: 1 });
      tl.set(".acis-bg-waves", { opacity: 0 });
      tl.set(".acis-badge", { opacity: 0, y: 12 });
      tl.set(".acis-headline-line", { opacity: 0, y: 20 });
      tl.set(".acis-divider", { scaleX: 0, transformOrigin: "left center" });
      tl.set(".acis-tagline", { opacity: 0, y: 10 });

      tl.set(".acis-hub-wrap", { opacity: 0, scale: 0.85, transformOrigin: "center center" });
      tl.set(".acis-hub-ring-outer", { rotation: -38, transformOrigin: "center center" });
      tl.set(".acis-hub-ring-inner", { rotation: 28, transformOrigin: "center center" });
      tl.set(".acis-hub-sweep", { rotation: 0, opacity: 0, transformOrigin: "center center" });
      tl.set(".acis-hub-text", { opacity: 0, scale: 0.94, transformOrigin: "center center" });

      BRANCH_PATHS.forEach((_, idx) => {
        tl.set(`.acis-branch-${idx}`, { strokeDashoffset: 100, opacity: 0 });
        tl.set(`.acis-branch-dot-${idx}`, { opacity: 0, scale: 0, transformOrigin: "center center" });
        tl.set(`.acis-node-${idx}`, { opacity: 0, scale: 0.72, transformOrigin: "center center" });
        tl.set(`.acis-card-${idx}`, { opacity: 0, x: 26 });
        tl.set(`.acis-sheen-${idx}`, { xPercent: -120, opacity: 0 });
      });

      // Fast initial entrance if replayed via button vs first scroll
      const tScale = replayNonce > 0 ? 1 : 1;
      void tScale;

      // ── Scene 1 (0.0s – 1.5s): Background waves, Headline, Tagline ──
      tl.to(".acis-bg-waves", { opacity: 1, duration: 0.85, ease: "power2.out" }, 0);
      tl.to(".acis-badge", { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.2);
      tl.to(
        ".acis-headline-line",
        { opacity: 1, y: 0, duration: 0.68, stagger: 0.11, ease: "power3.out" },
        0.3
      );
      tl.to(".acis-divider", { scaleX: 1, duration: 0.5, ease: "power2.out" }, 0.85);
      tl.to(".acis-tagline", { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, 0.95);

      // ── Scene 2 (1.5s – 3.0s): Central ACIS Core Hub ──
      tl.to(
        ".acis-hub-wrap",
        { opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" },
        1.5
      );
      tl.to(
        ".acis-hub-ring-outer",
        { rotation: 0, duration: 1.25, ease: "power2.out" },
        1.55
      );
      tl.to(
        ".acis-hub-ring-inner",
        { rotation: 0, duration: 1.25, ease: "power2.out" },
        1.55
      );
      tl.to(".acis-hub-sweep", { opacity: 0.9, duration: 0.25 }, 1.75);
      tl.to(
        ".acis-hub-sweep",
        { rotation: 360, duration: 1.15, ease: "power2.inOut" },
        1.75
      );
      tl.to(".acis-hub-sweep", { opacity: 0, duration: 0.2 }, 2.75);
      tl.to(
        ".acis-hub-text",
        { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
        1.9
      );

      // ── Scenes 3–7 (3.0s – 9.0s, 1.2s sequential slot per layer) ──
      const startTimes = [3.0, 4.2, 5.4, 6.6, 7.8];
      startTimes.forEach((t, idx) => {
        tl.to(
          `.acis-branch-${idx}`,
          { opacity: 1, strokeDashoffset: 0, duration: 0.52, ease: "power2.inOut" },
          t
        );
        tl.to(
          `.acis-branch-dot-${idx}`,
          { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" },
          t + 0.32
        );
        tl.to(
          `.acis-node-${idx}`,
          { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" },
          t + 0.38
        );
        tl.to(
          `.acis-card-${idx}`,
          { opacity: 1, x: 0, duration: 0.58, ease: "power3.out" },
          t + 0.46
        );
      });

      // ── Final State (9.0s – 11.0s): Subtle Core rotation + Top-to-bottom light sweep + 2s hold ──
      tl.to(
        ".acis-hub-ring-outer",
        { rotation: 48, duration: 1.35, ease: "power2.inOut" },
        9.0
      );
      tl.to(
        ".acis-hub-ring-inner",
        { rotation: -32, duration: 1.35, ease: "power2.inOut" },
        9.0
      );

      // Soft light sweep top-to-bottom across the 5 cards and 2s hold to 11.0s
      ACIS_LAYERS.forEach((_, idx) => {
        const sweepStart = 9.05 + idx * 0.16;
        tl.to(
          `.acis-sheen-${idx}`,
          { opacity: 0.7, xPercent: 180, duration: 0.72, ease: "power2.inOut" },
          sweepStart
        );
      });

      // Hold the complete 5-layer composition cleanly until 11.0s before ambient loop begins
      tl.to({}, { duration: 0.5 }, 10.5);
    }, stageRef);

    return () => {
      ambientTl?.kill();
      ctx.revert();
    };
  }, [prefersReducedMotion, replayNonce]);

  const handleCardSelect = (idx: number) => {
    setActiveIndex(idx);
    // If animation is mid-reveal, jump cleanly to the full held composition so clicked highlight is crisp
    if (timelineRef.current && timelineRef.current.time() < 9.0) {
      timelineRef.current.time(9.05);
    }
  };

  const handleReplay = () => {
    setActiveIndex(0);
    setReplayNonce((n) => n + 1);
  };

  return (
    <section
      id="acis-five-layers"
      aria-label="The Five Layers of ACIS Hero Animation"
      className="relative w-full bg-[#EFE9DE] py-10 sm:py-14 lg:py-16 px-3 sm:px-6 lg:px-10 border-t border-[#DED6C8]"
    >
      {/* ── 16:9 Architectural Hero Stage Container (Exact Proportions of Reference Image) ── */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[1440px] mx-auto lg:aspect-[16/9] rounded-[24px] overflow-hidden border border-[#E2DAD0] shadow-[0_32px_90px_-28px_rgba(38,28,18,0.18)]"
        style={{
          background:
            "linear-gradient(125deg, #F8F5EF 0%, #F2EDE3 52%, #EAE2D6 100%)",
        }}
      >
        <div className="acis-loop-fade relative w-full h-full">
          {/* ── Scene 1 Backdrop: Warm Ivory Flowing Gray & Subtle Bronze Waves + Corner Dot Matrices ── */}
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="acis-bg-waves pointer-events-none absolute inset-0 w-full h-full select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${uid}-ivory-wave`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#EBE4D9" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#DFD5C6" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id={`${uid}-bronze-corner`} x1="0%" y1="100%" x2="80%" y2="20%">
                <stop offset="0%" stopColor="#261D17" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#634530" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#EFE9DE" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-wave-rim`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#D6CDC0" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Soft Top-Left Flowing Ivory Wave */}
            <path
              d="M 0 0 L 660 0 C 520 140, 310 210, 0 305 Z"
              fill={`url(#${uid}-ivory-wave)`}
            />
            <path
              d="M 0 230 C 310 170, 520 95, 760 0"
              fill="none"
              stroke={`url(#${uid}-wave-rim)`}
              strokeWidth="2.5"
            />

            {/* Right-Hand Diagonal Flowing Ribbon */}
            <path
              d="M 960 0 L 1600 0 L 1600 560 C 1380 410, 1180 215, 960 0 Z"
              fill={`url(#${uid}-ivory-wave)`}
              opacity="0.7"
            />
            <path
              d="M 880 900 C 1180 780, 1410 610, 1600 410 L 1600 900 Z"
              fill="#E5DDD0"
              opacity="0.5"
            />

            {/* Bottom-Left Deep Bronze-Charcoal Wave Accent (Reference Image Signature) */}
            <path
              d="M 0 675 C 165 715, 290 795, 385 900 L 0 900 Z"
              fill={`url(#${uid}-bronze-corner)`}
            />
            <path
              d="M 0 645 C 185 695, 340 785, 465 900"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="2"
            />

            {/* Subtle Architectural Corner Dot Matrices */}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 8 }).map((__, col) => (
                <circle
                  key={`tl-${row}-${col}`}
                  cx={34 + col * 20}
                  cy={36 + row * 20}
                  r="1.9"
                  fill="#B4AAA0"
                  opacity="0.5"
                />
              ))
            )}
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 8 }).map((__, col) => (
                <circle
                  key={`br-${row}-${col}`}
                  cx={1418 + col * 20}
                  cy={796 + row * 20}
                  r="1.9"
                  fill="#B4AAA0"
                  opacity="0.45"
                />
              ))
            )}

            {/* Top-Right Faint Frosted Watermark Shield */}
            <g transform="translate(1522, 68)" opacity="0.26">
              <path
                d="M 0 -42 L 36 -25 L 30 14 C 26 32, 11 43, 0 47 C -11 43, -26 32, -30 14 L -36 -25 Z"
                fill="rgba(255,255,255,0.55)"
                stroke="#C7BEB2"
                strokeWidth="1.5"
              />
              <rect x="-8" y="-4" width="16" height="13" rx="3" fill="none" stroke="#9D9388" strokeWidth="1.5" />
              <path d="M -4 -4 L -4 -9 A 4 4 0 0 1 4 -9 L 4 -4" fill="none" stroke="#9D9388" strokeWidth="1.5" />
            </g>
          </svg>

          {/* ── DESKTOP / TABLET EXACT 16:9 LAYER (sm & up) ── */}
          <div className="hidden md:block relative w-full h-full">
            {/* Precision 1600x900 Connector Lines + Hub Rings SVG Layer */}
            <svg
              viewBox="0 0 1600 900"
              className="pointer-events-none absolute inset-0 w-full h-full select-none"
              aria-hidden="true"
            >
              <defs>
                {/* Silver & Metallic Bronze Conic/Linear Ring Gradients */}
                <linearGradient id={`${uid}-ring-metallic`} x1="15%" y1="10%" x2="85%" y2="90%">
                  <stop offset="0%" stopColor="#9A6037" />
                  <stop offset="28%" stopColor="#E6DFD6" />
                  <stop offset="52%" stopColor="#5D5954" />
                  <stop offset="76%" stopColor="#7A4926" />
                  <stop offset="100%" stopColor="#D6CFC6" />
                </linearGradient>

                <linearGradient id={`${uid}-ring-inner`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B2B20" />
                  <stop offset="35%" stopColor="#C8C1B8" />
                  <stop offset="68%" stopColor="#7C4E2C" />
                  <stop offset="100%" stopColor="#2A2420" />
                </linearGradient>

                <linearGradient id={`${uid}-sweep-arc`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#9E6236" stopOpacity="0" />
                </linearGradient>

                <radialGradient id={`${uid}-hub-disc`} cx="35%" cy="28%" r="74%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="68%" stopColor="#F5F0E8" />
                  <stop offset="100%" stopColor="#E6DDD0" />
                </radialGradient>

                <filter id={`${uid}-soft-shadow`} x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#2B2118" floodOpacity="0.14" />
                </filter>
              </defs>

              {/* ── Scene 2: Central ACIS™ Circular Hub (Exact center x=686, y=450) ── */}
              <g className="acis-hub-wrap" transform="translate(686, 450)">
                {/* Soft Outer Glass Halo */}
                <circle r="156" fill="rgba(255,255,255,0.34)" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" />

                {/* Outer Rotating Fine Dashed Metallic Arc */}
                <g className="acis-hub-ring-outer">
                  <circle
                    r="134"
                    fill="none"
                    stroke="#B8AEA2"
                    strokeOpacity="0.7"
                    strokeWidth="1.4"
                    strokeDasharray="190 36 85 28"
                  />
                  <circle cx="95" cy="-95" r="2.6" fill="#7D4A26" />
                  <circle cx="-112" cy="74" r="2.4" fill="#7D7872" />
                </g>

                {/* Metallic Silver & Bronze Concentric Ring */}
                <g className="acis-hub-ring-inner">
                  <circle
                    r="116"
                    fill="none"
                    stroke={`url(#${uid}-ring-metallic)`}
                    strokeWidth="9"
                  />
                  <circle
                    r="107"
                    fill="none"
                    stroke={`url(#${uid}-ring-inner)`}
                    strokeWidth="6.5"
                  />
                </g>

                {/* Specular Light Sweep Around Circular Ring */}
                <g className="acis-hub-sweep">
                  <circle
                    r="112"
                    fill="none"
                    stroke={`url(#${uid}-sweep-arc)`}
                    strokeWidth="8"
                    strokeDasharray="90 620"
                    strokeLinecap="round"
                  />
                </g>

                {/* Raised Porcelain Core Disc */}
                <circle
                  r="98"
                  fill={`url(#${uid}-hub-disc)`}
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="2"
                  filter={`url(#${uid}-soft-shadow)`}
                />

                {/* Core Hub Typography + Center Shield */}
                <g className="acis-hub-text">
                  <text
                    y="-32"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    letterSpacing="2.4"
                    fill="#5B554E"
                    className="font-manrope"
                  >
                    CORE HUB
                  </text>
                  <text
                    y="15"
                    textAnchor="middle"
                    fontSize="48"
                    fontWeight="400"
                    letterSpacing="-1"
                    fill="#1F1C1A"
                    className="font-editorial"
                  >
                    ACIS
                  </text>
                  <text
                    x="60"
                    y="-6"
                    fontSize="13"
                    fontWeight="600"
                    fill="#5B554E"
                    className="font-manrope"
                  >
                    ™
                  </text>
                  {/* Minimalist Center Shield Checkmark Emblem */}
                  <g transform="translate(0, 50)">
                    <path
                      d="M 0 -14 L 12 -8.5 L 10 4.5 C 8.5 11, 3.8 14.5, 0 16 C -3.8 14.5, -8.5 11, -10 4.5 L -12 -8.5 Z"
                      fill="none"
                      stroke="#2D2824"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M -4.2 1.2 L -1.2 4.2 L 4.8 -2.2"
                      fill="none"
                      stroke="#7D4A26"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>

              {/* ── Scenes 3–7: Orthogonal Branch Connector Lines (pathLength=100 for exact GSAP draw) ── */}
              {BRANCH_PATHS.map((branch, idx) => {
                const isBronze = idx === activeIndex;
                return (
                  <g key={`svg-branch-${branch.id}`}>
                    <path
                      d={branch.d}
                      pathLength={100}
                      fill="none"
                      stroke={isBronze ? "#7C4925" : "#6F6D68"}
                      strokeWidth={isBronze ? 2.4 : 1.75}
                      strokeLinecap="round"
                      strokeDasharray={100}
                      className={`acis-branch-${idx}`}
                    />
                    {/* Start dot on Hub perimeter */}
                    <circle
                      cx={branch.sx}
                      cy={branch.sy}
                      r={isBronze ? 4.4 : 3.4}
                      fill={isBronze ? "#7C4925" : "#6F6D68"}
                      className={`acis-branch-dot-${idx}`}
                    />
                    {/* Intermediate Waypoint Dot (Reference Image Detail) */}
                    <circle
                      cx={branch.wx}
                      cy={branch.wy}
                      r={isBronze ? 5.2 : 4}
                      fill={isBronze ? "#FBF8F3" : "#EAE6DF"}
                      stroke={isBronze ? "#7C4925" : "#6F6D68"}
                      strokeWidth={isBronze ? 2.6 : 1.8}
                      className={`acis-branch-dot-${idx}`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* ── Left Headline & Tagline Block (Scene 1) ── */}
            <div className="absolute left-[4.8%] top-1/2 -translate-y-1/2 w-[31%] z-10 select-none">
              <div className="acis-badge inline-flex items-center gap-2 rounded-full bg-[#ECE3D6]/90 border border-[#DDD2C2] px-3.5 py-1.5 shadow-xs mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6E4020]" />
                <span className="font-manrope text-[10px] xl:text-[11px] font-bold tracking-[0.14em] uppercase text-[#4B3F36]">
                  THE FIVE LAYERS OF ACIS™
                </span>
              </div>

              <h2 className="font-editorial font-normal tracking-[-0.02em] leading-[1.03] text-[clamp(1.75rem,3.15vw,3.1rem)]">
                <span className="acis-headline-line block text-[#1F1D1B]">
                  FIVE LAYERS.
                </span>
                <span className="acis-headline-line block italic text-[#7B4520]">
                  ONE INTELLIGENT
                </span>
                <span className="acis-headline-line block italic text-[#2B2520]">
                  DEFENSE.
                </span>
              </h2>

              <div className="acis-divider mt-4 mb-3.5 h-[2px] w-44 bg-gradient-to-r from-[#804A24] via-[#CBBFAD] to-transparent" />

              <p className="acis-tagline font-manrope text-[clamp(0.85rem,1.2vw,1.1rem)] font-medium text-[#34302C] tracking-[0.01em]">
                Unified. Proactive. Intelligent.
              </p>
            </div>

            {/* ── Right 5 Layer Pills & Circular Icon Medallions (Scenes 3–7 + Final Light Sweep) ── */}
            <div
              role="tablist"
              aria-label="Five Layers of ACIS Architecture"
              className="absolute left-[60.5%] right-[5.4%] top-[10%] bottom-[10%] flex flex-col justify-between z-10"
            >
              {ACIS_LAYERS.map((layer, idx) => {
                const isBronze = idx === activeIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    id={`acis-layer-tab-${layer.id}`}
                    aria-selected={isBronze}
                    onClick={() => handleCardSelect(idx)}
                    className={cn(
                      `acis-card-${idx}`,
                      "group relative h-[12.8%] min-h-[48px] w-full flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D4925] rounded-full cursor-pointer"
                    )}
                  >
                    {/* Outer Glassmorphic Pill Capsule */}
                    <div
                      className={cn(
                        "relative w-full h-full rounded-full flex items-center justify-between pl-[5.4rem] xl:pl-[6.2rem] pr-4 xl:pr-5 overflow-hidden transition-all duration-300 backdrop-blur-md",
                        isBronze
                          ? "bg-white/95 border border-[#8E562E]/70 shadow-[0_14px_34px_-12px_rgba(110,64,32,0.28)]"
                          : "bg-white/82 hover:bg-white/95 border border-[#DAD2C6] shadow-[0_10px_26px_-14px_rgba(23,23,23,0.12)]"
                      )}
                    >
                      {/* Top-to-bottom light sweep glint (Seconds 9.0–10.5) */}
                      <div
                        aria-hidden="true"
                        className={`acis-sheen-${idx} pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent skew-x-[-22deg]`}
                      />

                      <span className="relative z-10 font-manrope text-[clamp(0.76rem,1.02vw,1.02rem)] font-medium tracking-[0.04em] text-[#221F1C] truncate">
                        {layer.label}
                      </span>

                      <span
                        className={cn(
                          "relative z-10 w-6 h-6 xl:w-7 xl:h-7 rounded-full shrink-0 flex items-center justify-center transition-colors duration-300",
                          isBronze
                            ? "bg-[#7A4622] text-white"
                            : "bg-[#C2BCB2]/75 text-white group-hover:bg-[#7A4622]"
                        )}
                      >
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Outer Center-Locked Position Wrapper (Isolated from GSAP Scale Transform) */}
                    <span className="pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 z-20">
                      <span
                        className={cn(
                          `acis-node-${idx}`,
                          "w-[64px] h-[64px] lg:w-[70px] lg:h-[70px] xl:w-[82px] xl:h-[82px] rounded-full p-1.5 flex items-center justify-center transition-shadow duration-300",
                          isBronze
                            ? "bg-gradient-to-br from-[#FBF7F0] to-[#DFD3C3] shadow-[0_0_24px_rgba(138,81,41,0.34),0_10px_22px_-8px_rgba(32,20,10,0.28)]"
                            : "bg-gradient-to-br from-white to-[#E7E0D5] shadow-[0_10px_22px_-10px_rgba(23,23,23,0.22)]"
                        )}
                      >
                        <span
                          className={cn(
                            "w-full h-full rounded-full flex items-center justify-center border transition-all duration-300",
                            isBronze
                              ? "border-[#9C6137]/50"
                              : "border-[#D8D1C6]"
                          )}
                          style={{
                            background: isBronze
                              ? "radial-gradient(circle at 32% 28%, #523522 0%, #2D1C11 68%, #1C1008 100%)"
                              : "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F4EFE7 68%, #E4DCD0 100%)",
                          }}
                        >
                          {renderLayerGlyph(layer.id, isBronze)}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── COMPACT MOBILE FALLBACK (< md) ── */}
          <div className="md:hidden p-5 sm:p-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ECE3D6] border border-[#DDD2C2] px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-[#6E4020]" />
                <span className="font-manrope text-[10px] font-bold tracking-[0.14em] uppercase text-[#4B3F36]">
                  THE FIVE LAYERS OF ACIS™
                </span>
              </div>
              <h2 className="font-editorial font-normal leading-[1.06] text-3xl text-[#1F1D1B]">
                FIVE LAYERS.{" "}
                <span className="block italic text-[#7B4520]">
                  ONE INTELLIGENT DEFENSE.
                </span>
              </h2>
              <p className="font-manrope text-sm text-[#34302C]">
                Unified. Proactive. Intelligent.
              </p>
            </div>

            {/* Compact Central ACIS Core Medallion */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-2 border-[#8E562E] bg-white shadow-md flex flex-col items-center justify-center shrink-0">
                <span className="font-manrope text-[7.5px] font-bold tracking-[0.16em] text-[#5B554E]">
                  CORE HUB
                </span>
                <span className="font-editorial text-sm text-[#1F1C1A]">
                  ACIS™
                </span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-[#8E562E] to-transparent" />
            </div>

            {/* Mobile Layer Pills */}
            <div className="space-y-3">
              {ACIS_LAYERS.map((layer, idx) => {
                const isBronze = idx === activeIndex;
                return (
                  <button
                    key={`m-${layer.id}`}
                    type="button"
                    onClick={() => handleCardSelect(idx)}
                    className={cn(
                      "w-full rounded-full border px-3 py-2.5 flex items-center gap-3 text-left transition-all cursor-pointer",
                      isBronze
                        ? "bg-white border-[#8E562E] shadow-md"
                        : "bg-white/80 border-[#DAD2C6]"
                    )}
                  >
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-[#D8D1C6]"
                      style={{
                        background: isBronze
                          ? "radial-gradient(circle at 32% 28%, #523522 0%, #2D1C11 68%, #1C1008 100%)"
                          : "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F4EFE7 68%, #E4DCD0 100%)",
                      }}
                    >
                      {renderLayerGlyph(layer.id, isBronze)}
                    </span>
                    <span className="font-manrope text-xs font-semibold tracking-[0.04em] text-[#221F1C] flex-1">
                      {layer.label}
                    </span>
                    <span
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center",
                        isBronze
                          ? "bg-[#7A4622] text-white"
                          : "bg-[#C2BCB2]/75 text-white"
                      )}
                    >
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Discreet Replay Control in Bottom-Right (Hover/Keyboard Accessible) */}
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={handleReplay}
              title="Replay 11s animation sequence"
              aria-label="Replay 11 second ACIS Five Layers animation"
              className="hidden md:inline-flex items-center gap-1.5 absolute bottom-4 right-5 z-20 rounded-full bg-white/75 hover:bg-white border border-[#D8D0C4] px-3 py-1 font-manrope text-[10px] font-semibold tracking-[0.08em] uppercase text-[#5C564F] hover:text-[#1F1D1B] shadow-xs transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>11s Sequence</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default AcisFiveLayersSection;
