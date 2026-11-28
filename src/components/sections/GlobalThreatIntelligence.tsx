"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLenis } from "@/components/animations/SmoothScroll";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";
import {
  WORLD_LANDMASS_PATHS,
  INDIA_PATH,
  INDIA_INTERNAL_PATHS,
  GRATICULE_PATHS,
  GLOBAL_NODES,
  THREAT_ARCS,
  INDIA_CITIES,
  INDIA_HUB,
  WORLD_WIDTH,
  WORLD_VIEWBOX_FULL,
  WORLD_VIEWBOX_INDIA,
  WORLD_VIEWBOX_NCR,
  LOCAL_VIEWBOX_NOIDA,
  LOCAL_VIEWBOX_SECTOR63,
  LOCAL_VIEWBOX_G260,
  SECTOR_63_BLOCKS,
  G_BLOCK_BOUNDS,
  G_BLOCK_PLOTS,
  SCROLL_STAGES,
  clamp01,
  easeInOutCubic,
  interpolateViewBox,
  formatViewBox,
  lerp,
} from "./threat-intelligence/cartography";

function getStageForProgress(p: number): number {
  if (p < 0.14) return 0;
  if (p < 0.30) return 1;
  if (p < 0.48) return 2;
  if (p < 0.63) return 3;
  if (p < 0.77) return 4;
  if (p < 0.87) return 5;
  return 6;
}

/**
 * Restrained geometric protective shield + orange location marker SVG
 * used in the Final Netcradus Brand Reveal (no neon glow, pure charcoal/white/orange).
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
      <svg
        viewBox="0 0 120 136"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle outer concentric protection ring */}
        <circle
          cx="60"
          cy="66"
          r="52"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Restrained breathing pulse ring around G-260 marker */}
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

        {/* Inner architectural shield perimeter */}
        <path
          d="M60 12 L102 28 V62 C102 91 84 113 60 124 C36 113 18 91 18 62 V28 Z"
          fill="#1F1F1F"
          fillOpacity="0.7"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Primary Netcradus orange protective shield contour */}
        <path
          d="M60 18 L96 32 V61 C96 86 80 106 60 116 C40 106 24 86 24 61 V32 Z"
          fill="none"
          stroke="#F47721"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={dashOffset}
        />

        {/* Subtle crosshair ticks anchored to the location core */}
        <line x1="60" y1="42" x2="60" y2="51" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="60" y1="81" x2="60" y2="90" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="36" y1="66" x2="45" y2="66" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="75" y1="66" x2="84" y2="66" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />

        {/* Simple Netcradus orange location marker at the heart of the shield */}
        <circle cx="60" cy="66" r="10" fill="#F47721" fillOpacity="0.16" />
        <circle cx="60" cy="66" r="4.5" fill="#F47721" />
        <circle cx="60" cy="66" r="1.75" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

/**
 * Calm static fallback when the user prefers reduced motion.
 */
function ReducedMotionExperience() {
  return (
    <section
      id="global-threat-intelligence"
      aria-label="Global Threat Intelligence"
      className="w-full"
    >
      {/* Cream Editorial Map Showcase */}
      <div className="w-full bg-[#F5F1E8] text-[#171717] border-t border-[#E0D9CB] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
              <span>GLOBAL THREAT INTELLIGENCE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.08]">
              Every border. Every network.{" "}
              <span className="text-[#F47721]">One vantage point.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#6B665E] leading-relaxed">
              Autonomous threat intelligence tracing cross-continental corridors directly to Netcradus
              India Command at G-260, G Block, Sector 63, Noida.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 rounded-2xl border border-[#DDD6C7] bg-[#FAF7F0] p-4 sm:p-6">
              <svg
                viewBox="0 0 1200 600"
                className="w-full h-auto block"
                role="img"
                aria-label="Global threat intelligence map showing connections converging on India"
              >
                {GRATICULE_PATHS.map((d, idx) => (
                  <path key={idx} d={d} fill="none" stroke="#E8E1D3" strokeWidth="0.7" />
                ))}
                {WORLD_LANDMASS_PATHS.map((d, idx) => (
                  <path key={idx} d={d} fill="#E5DFD3" stroke="#C5BEB0" strokeWidth="0.8" />
                ))}
                <path d={INDIA_PATH} fill="#DDD5C5" stroke="#9B9487" strokeWidth="1.1" />
                {THREAT_ARCS.map((arc) => (
                  <path
                    key={arc.id}
                    d={arc.d}
                    fill="none"
                    stroke="#F47721"
                    strokeWidth="1.25"
                    strokeOpacity="0.8"
                  />
                ))}
                {GLOBAL_NODES.map((node) => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.isHub ? 5.5 : 3.2}
                      fill="#F47721"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-[#DDD6C7] bg-[#FAF7F0] p-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#6B665E]">
                  COMMAND HEADQUARTERS
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#171717]">
                  Sector 63, <span className="text-[#F47721]">G-260</span>
                </h3>
                <p className="mt-2 text-sm text-[#6B665E]">
                  G Block, Sector 63, Noida, Uttar Pradesh, India
                </p>
              </div>
              <svg viewBox="390 234 220 132" className="w-full h-auto rounded-lg border border-[#E2DCD0] bg-[#F5F1E8]">
                <rect
                  x={G_BLOCK_BOUNDS.x}
                  y={G_BLOCK_BOUNDS.y}
                  width={G_BLOCK_BOUNDS.w}
                  height={G_BLOCK_BOUNDS.h}
                  fill="#EFE9DC"
                  stroke="#BDB6A8"
                  strokeWidth="0.8"
                />
                {G_BLOCK_PLOTS.map((plot) => (
                  <rect
                    key={plot.id}
                    x={plot.x}
                    y={plot.y}
                    width={plot.w}
                    height={plot.h}
                    rx="1.5"
                    fill={plot.isTarget ? "#F47721" : "#FAF7F0"}
                    fillOpacity={plot.isTarget ? 0.16 : 1}
                    stroke={plot.isTarget ? "#F47721" : "#CFC8B8"}
                    strokeWidth={plot.isTarget ? "1.3" : "0.6"}
                  />
                ))}
                <circle cx="500" cy="300" r="4" fill="#F47721" />
              </svg>
              <p className="font-mono text-[11px] text-[#6B665E]">
                28.6279° N, 77.3812° E
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charcoal Final Netcradus Brand Reveal */}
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
  const stageRef = useRef<HTMLDivElement>(null);
  const worldLayerRef = useRef<HTMLDivElement>(null);
  const worldSvgRef = useRef<SVGSVGElement>(null);
  const indiaDetailRef = useRef<SVGGElement>(null);
  const localLayerRef = useRef<HTMLDivElement>(null);
  const localSvgRef = useRef<SVGSVGElement>(null);
  const noidaLayerRef = useRef<SVGGElement>(null);
  const sector63LayerRef = useRef<SVGGElement>(null);
  const gBlockLayerRef = useRef<SVGGElement>(null);
  const g260BadgeRef = useRef<HTMLDivElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const arcRefs = useRef<(SVGPathElement | null)[]>([]);
  const nodeGroupRefs = useRef<(SVGGElement | null)[]>([]);

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [shieldDraw, setShieldDraw] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track viewport visibility so subtle SVG motion runs only while visible
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // High-frequency, zero-re-render visual updates driven directly by scroll progress
  const applyScrollVisuals = useCallback((p: number) => {
    const progress = clamp01(p);

    // 1. Progress bar width
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    }

    // 2. World SVG viewBox interpolation:
    //    0.00..0.24: Full World
    //    0.24..0.46: Zoom into India
    //    0.46..0.60: Zoom into Delhi-NCR / Noida
    let worldVb = WORLD_VIEWBOX_FULL;
    if (progress <= 0.24) {
      worldVb = WORLD_VIEWBOX_FULL;
    } else if (progress <= 0.46) {
      const t = (progress - 0.24) / 0.22;
      worldVb = interpolateViewBox(WORLD_VIEWBOX_FULL, WORLD_VIEWBOX_INDIA, t);
    } else {
      const t = (progress - 0.46) / 0.14;
      worldVb = interpolateViewBox(WORLD_VIEWBOX_INDIA, WORLD_VIEWBOX_NCR, t);
    }

    if (worldSvgRef.current) {
      worldSvgRef.current.setAttribute("viewBox", formatViewBox(worldVb));
    }

    // Keep global node dots visually proportional regardless of zoom
    const nodeScale = Math.max(0.08, worldVb.w / WORLD_WIDTH);
    nodeGroupRefs.current.forEach((group, idx) => {
      if (!group) return;
      const node = GLOBAL_NODES[idx];
      group.setAttribute(
        "transform",
        `translate(${node.x} ${node.y}) scale(${nodeScale.toFixed(4)})`
      );
    });

    // 3. Progressive threat arc drawing (0.06..0.34)
    arcRefs.current.forEach((pathEl, idx) => {
      if (!pathEl) return;
      const arc = THREAT_ARCS[idx];
      const arcT = clamp01((progress - arc.stageThreshold) / 0.14);
      const easedArc = easeInOutCubic(arcT);
      pathEl.style.strokeDashoffset = `${(1 - easedArc).toFixed(4)}`;
      pathEl.style.opacity = `${(0.15 + easedArc * 0.7).toFixed(3)}`;
    });

    // 4. India state contours & city labels fade in cleanly during Stage 3 (0.28..0.48)
    if (indiaDetailRef.current) {
      const inT = clamp01((progress - 0.28) / 0.1);
      const outT = clamp01((progress - 0.49) / 0.07);
      indiaDetailRef.current.style.opacity = `${(inT * (1 - outT)).toFixed(3)}`;
    }

    // 5. Seamless handoff from World Layer (Layer A) to Noida/Sector 63 Layer (Layer B)
    const worldFadeOut = clamp01((progress - 0.50) / 0.08);
    if (worldLayerRef.current) {
      worldLayerRef.current.style.opacity = `${(1 - worldFadeOut).toFixed(3)}`;
    }

    const localFadeIn = clamp01((progress - 0.47) / 0.09);
    const localFadeOut = clamp01((progress - 0.87) / 0.06);
    if (localLayerRef.current) {
      localLayerRef.current.style.opacity = `${(localFadeIn * (1 - localFadeOut)).toFixed(3)}`;
    }

    // 6. Local SVG viewBox interpolation:
    //    0.47..0.60: Noida Overview
    //    0.60..0.75: Sector 63
    //    0.75..0.88: G Block & G-260
    let localVb = LOCAL_VIEWBOX_NOIDA;
    if (progress <= 0.60) {
      localVb = LOCAL_VIEWBOX_NOIDA;
    } else if (progress <= 0.75) {
      const t = (progress - 0.60) / 0.15;
      localVb = interpolateViewBox(LOCAL_VIEWBOX_NOIDA, LOCAL_VIEWBOX_SECTOR63, t);
    } else {
      const t = (progress - 0.75) / 0.11;
      localVb = interpolateViewBox(LOCAL_VIEWBOX_SECTOR63, LOCAL_VIEWBOX_G260, t);
    }

    if (localSvgRef.current) {
      localSvgRef.current.setAttribute("viewBox", formatViewBox(localVb));
    }

    // Sub-layer opacities inside Noida -> Sector 63 -> G Block
    if (noidaLayerRef.current) {
      const noidaOut = clamp01((progress - 0.66) / 0.09);
      noidaLayerRef.current.style.opacity = `${(1 - noidaOut * 0.72).toFixed(3)}`;
    }

    if (sector63LayerRef.current) {
      const secIn = clamp01((progress - 0.56) / 0.09);
      sector63LayerRef.current.style.opacity = `${secIn.toFixed(3)}`;
    }

    if (gBlockLayerRef.current) {
      const gIn = clamp01((progress - 0.71) / 0.08);
      gBlockLayerRef.current.style.opacity = `${gIn.toFixed(3)}`;
    }

    if (g260BadgeRef.current) {
      const badgeIn = clamp01((progress - 0.77) / 0.06);
      const badgeOut = clamp01((progress - 0.87) / 0.04);
      const op = badgeIn * (1 - badgeOut);
      g260BadgeRef.current.style.opacity = `${op.toFixed(3)}`;
      g260BadgeRef.current.style.transform = `translate(-50%, ${lerp(10, 0, badgeIn).toFixed(1)}px)`;
    }

    // 7. Final Charcoal Netcradus Reveal (0.86..1.00)
    const revealOp = easeInOutCubic(clamp01((progress - 0.86) / 0.07));
    if (revealLayerRef.current) {
      revealLayerRef.current.style.opacity = `${revealOp.toFixed(3)}`;
      revealLayerRef.current.style.pointerEvents = revealOp > 0.5 ? "auto" : "none";
    }
  }, []);

  useEffect(() => {
    applyScrollVisuals(0);
  }, [applyScrollVisuals]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    applyScrollVisuals(latest);

    const nextStage = getStageForProgress(latest);
    setActiveStageIndex((prev) => (prev !== nextStage ? nextStage : prev));

    const shouldShowParticles = latest >= 0.14 && latest <= 0.56;
    setShowParticles((prev) => (prev !== shouldShowParticles ? shouldShowParticles : prev));

    if (latest >= 0.86) {
      const sDraw = clamp01((latest - 0.87) / 0.08);
      setShieldDraw(sDraw);
    } else if (shieldDraw !== 0) {
      setShieldDraw(0);
    }
  });

  const handleJumpToStage = (progressTarget: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = docTop + scrollableDistance * progressTarget;

    if (scrollTo) {
      scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  if (prefersReducedMotion) {
    return <ReducedMotionExperience />;
  }

  const currentStage = SCROLL_STAGES[activeStageIndex] || SCROLL_STAGES[0];

  return (
    <section
      ref={containerRef}
      id="global-threat-intelligence"
      aria-label="Global Threat Intelligence"
      className="relative w-full h-[460vh] sm:h-[500vh] bg-[#F5F1E8] border-t border-[#E0D9CB]"
    >
      {/* Sticky Full-Viewport Editorial Stage */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#F5F1E8] text-[#171717] flex flex-col justify-between pt-24 sm:pt-28 pb-5 sm:pb-7 px-4 sm:px-8 lg:px-12"
      >
        {/* ── 1. Top Editorial Typography Header ── */}
        <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-3xl min-h-[104px] sm:min-h-[124px] flex flex-col justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5"
              >
                <div className="inline-flex items-center gap-2.5 text-[11px] font-mono tracking-[0.22em] uppercase text-[#6B665E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  <span>{currentStage.eyebrow}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#171717] leading-[1.08]">
                  {currentStage.headlineLead}
                  <span className="text-[#F47721]">{currentStage.headlineAccent}</span>
                </h2>

                <p className="text-xs sm:text-sm lg:text-base text-[#6B665E] max-w-2xl leading-relaxed">
                  {currentStage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Architectural Coordinate & Step Readout */}
          <div className="hidden md:flex flex-col items-end text-right shrink-0 space-y-1.5 pb-1">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#171717]">
              0{currentStage.index + 1}
              <span className="text-[#9E988C]"> / 07</span>
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6B665E]">
              {currentStage.coordLabel}
            </span>
          </div>
        </div>

        {/* ── 2. Wide Editorial Cartographic Viewport ── */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 min-h-0 flex items-center justify-center my-3 sm:my-5">
          <div className="relative w-full h-full max-h-[54vh] sm:max-h-[58vh] lg:max-h-[62vh] rounded-xl sm:rounded-2xl border border-[#DDD6C7] bg-[#FAF7F0] overflow-hidden shadow-[0_1px_2px_rgba(23,23,23,0.03)]">
            {/* Subtle corner registration marks (editorial print aesthetic) */}
            <div className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[#C5BEB0] z-20" />
            <div className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-[#C5BEB0] z-20" />
            <div className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#C5BEB0] z-20" />
            <div className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#C5BEB0] z-20" />

            {/* LAYER A: World Map -> India -> Delhi NCR Vector Canvas */}
            <div
              ref={worldLayerRef}
              className="absolute inset-0 w-full h-full will-change-opacity"
            >
              <svg
                ref={worldSvgRef}
                viewBox="0 0 1200 600"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-full block select-none"
                role="img"
                aria-label="Editorial global threat intelligence map"
              >
                {/* Faint cartographic graticule */}
                <g>
                  {GRATICULE_PATHS.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke="#EAE3D5"
                      strokeWidth="0.7"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>

                {/* World landmasses */}
                <g>
                  {WORLD_LANDMASS_PATHS.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="#E5DFD3"
                      stroke="#C4BDB0"
                      strokeWidth="0.75"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>

                {/* India Highlighted Sovereign Geography */}
                <g>
                  <path
                    d={INDIA_PATH}
                    fill="#DFD8CA"
                    stroke="#A49D90"
                    strokeWidth="0.95"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>

                {/* India Internal Contours & City Labels (fade in on Stage 3) */}
                <g ref={indiaDetailRef} style={{ opacity: 0 }}>
                  {INDIA_INTERNAL_PATHS.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke="#BDB6A7"
                      strokeWidth="0.75"
                      strokeDasharray="2.5 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  {INDIA_CITIES.map((city) => (
                    <g key={city.name} transform={`translate(${city.x} ${city.y})`}>
                      <circle
                        r={city.isPrimary ? 1.1 : 0.75}
                        fill={city.isPrimary ? "#F47721" : "#6B665E"}
                      />
                      <text
                        x={city.isPrimary ? 2.4 : 1.8}
                        y={0.8}
                        fontSize={city.isPrimary ? 3.4 : 2.7}
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fontWeight={city.isPrimary ? "700" : "500"}
                        fill={city.isPrimary ? "#171717" : "#6B665E"}
                        letterSpacing="0.06em"
                      >
                        {city.name.toUpperCase()}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Thin Curved Orange Threat Connection Lines */}
                <g>
                  {THREAT_ARCS.map((arc, idx) => (
                    <g key={arc.id}>
                      {/* Faint baseline path */}
                      <path
                        d={arc.d}
                        fill="none"
                        stroke="#F47721"
                        strokeOpacity="0.12"
                        strokeWidth="0.85"
                        vectorEffect="non-scaling-stroke"
                      />
                      {/* Scroll-progressive orange vector curve */}
                      <path
                        ref={(el) => {
                          arcRefs.current[idx] = el;
                        }}
                        d={arc.d}
                        fill="none"
                        stroke="#F47721"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset="1"
                      />
                      {/* Subtle moving particles along drawn arcs */}
                      {isInView && showParticles && (
                        <circle r="2.1" fill="#F47721" fillOpacity="0.85">
                          <animateMotion
                            dur={arc.duration}
                            begin={arc.delay}
                            repeatCount="indefinite"
                            path={arc.d}
                          />
                        </circle>
                      )}
                    </g>
                  ))}
                </g>

                {/* Small Orange Location Indicators */}
                <g>
                  {GLOBAL_NODES.map((node, idx) => (
                    <g
                      key={node.id}
                      ref={(el) => {
                        nodeGroupRefs.current[idx] = el;
                      }}
                      transform={`translate(${node.x} ${node.y})`}
                    >
                      <circle
                        r={node.isHub ? 9 : 6}
                        fill="none"
                        stroke="#F47721"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                      <circle
                        r={node.isHub ? 4 : 2.7}
                        fill="#F47721"
                      />
                    </g>
                  ))}
                </g>
              </svg>
            </div>

            {/* LAYER B: Noida -> Sector 63 -> G Block -> G-260 Architectural Vector Canvas */}
            <div
              ref={localLayerRef}
              className="absolute inset-0 w-full h-full will-change-opacity pointer-events-none"
              style={{ opacity: 0 }}
            >
              <svg
                ref={localSvgRef}
                viewBox="0 0 1000 600"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-full block select-none"
                aria-hidden="true"
              >
                {/* Architectural grid backdrop */}
                <defs>
                  <pattern
                    id="nc-architectural-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#EDE7DA"
                      strokeWidth="0.6"
                      vectorEffect="non-scaling-stroke"
                    />
                  </pattern>
                </defs>
                <rect x="-200" y="-200" width="1400" height="1000" fill="url(#nc-architectural-grid)" />

                {/* Stage 4: Noida Overview Geography */}
                <g ref={noidaLayerRef}>
                  {/* Yamuna River subtle contour to the west */}
                  <path
                    d="M 85 -40 C 110 90, 95 210, 145 340 C 185 445, 230 530, 290 640"
                    fill="none"
                    stroke="#E1DACB"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                  <text
                    x="130"
                    y="450"
                    fontSize="11"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fill="#A69F91"
                    letterSpacing="0.22em"
                    transform="rotate(-70 130 450)"
                  >
                    YAMUNA RIVER
                  </text>

                  {/* Major Arterial Corridors */}
                  {/* NH-9 / Delhi-Meerut Expressway across northern edge */}
                  <path
                    d="M -50 155 Q 480 140 1050 165"
                    fill="none"
                    stroke="#CEC7B8"
                    strokeWidth="2.4"
                    vectorEffect="non-scaling-stroke"
                  />
                  <text
                    x="220"
                    y="138"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fill="#8C8579"
                    letterSpacing="0.16em"
                  >
                    NH-9 · DELHI–MEERUT EXPRESSWAY
                  </text>

                  {/* Noida–Greater Noida Expressway */}
                  <path
                    d="M 180 340 L 640 620"
                    fill="none"
                    stroke="#D6CFC0"
                    strokeWidth="1.8"
                    vectorEffect="non-scaling-stroke"
                  />

                  {/* DND Flyway */}
                  <path
                    d="M 55 245 L 265 295"
                    fill="none"
                    stroke="#D6CFC0"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />

                  {/* Surrounding Noida Sectors (Muted Editorial Outlines) */}
                  <g fill="#EFE9DC" stroke="#CFC8B8" strokeWidth="0.9" vectorEffect="non-scaling-stroke">
                    <rect x="200" y="255" width="95" height="75" rx="4" />
                    <rect x="215" y="175" width="95" height="68" rx="4" />
                    <rect x="315" y="385" width="120" height="75" rx="4" />
                    <rect x="680" y="185" width="110" height="85" rx="4" />
                    <rect x="680" y="290" width="110" height="90" rx="4" />
                  </g>

                  <g
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fill="#958E82"
                    letterSpacing="0.12em"
                  >
                    <text x="225" y="297">SECTOR 18</text>
                    <text x="235" y="214">SECTOR 62</text>
                    <text x="342" y="427">SECTOR 64</text>
                    <text x="705" y="232">SECTOR 65</text>
                  </g>

                  {/* Noida Regional Anchor Label */}
                  <text
                    x="185"
                    y="92"
                    fontSize="15"
                    fontWeight="700"
                    fill="#171717"
                    fillOpacity="0.65"
                    letterSpacing="0.28em"
                  >
                    NOIDA · NCR
                  </text>
                </g>

                {/* Stage 5: Sector 63 District Grid */}
                <g ref={sector63LayerRef} style={{ opacity: 0 }}>
                  {/* Sector 63 Perimeter */}
                  <rect
                    x="315"
                    y="175"
                    width="355"
                    height="205"
                    rx="6"
                    fill="#F3EFE4"
                    stroke="#B6AFA1"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                  />

                  {/* Sector 63 Internal Avenues */}
                  <line x1="315" y1="242" x2="670" y2="242" stroke="#D5CEC0" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
                  <line x1="315" y1="298" x2="488" y2="298" stroke="#D5CEC0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  <line x1="484" y1="175" x2="484" y2="380" stroke="#D5CEC0" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
                  <line x1="573" y1="175" x2="573" y2="380" stroke="#D5CEC0" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />

                  {/* Sector 63 Surrounding Blocks (A–H) */}
                  {SECTOR_63_BLOCKS.map((blk) => (
                    <g key={blk.id}>
                      <rect
                        x={blk.x}
                        y={blk.y}
                        width={blk.w}
                        height={blk.h}
                        rx="2.5"
                        fill="#EAE3D5"
                        stroke="#CBC4B4"
                        strokeWidth="0.75"
                        vectorEffect="non-scaling-stroke"
                      />
                      <text
                        x={blk.x + blk.w / 2}
                        y={blk.y + blk.h / 2 + 2.5}
                        textAnchor="middle"
                        fontSize="6.5"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fill="#868074"
                        letterSpacing="0.14em"
                      >
                        {blk.label}
                      </text>
                    </g>
                  ))}

                  {/* Sector 63 Title */}
                  <text
                    x="325"
                    y="167"
                    fontSize="8.5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="700"
                    fill="#5C5852"
                    letterSpacing="0.18em"
                  >
                    SECTOR 63 · NOIDA
                  </text>
                </g>

                {/* Stage 6: G Block & G-260 Architectural Plot Focus */}
                <g ref={gBlockLayerRef} style={{ opacity: 0 }}>
                  {/* G Block Highlight Frame */}
                  <rect
                    x={G_BLOCK_BOUNDS.x}
                    y={G_BLOCK_BOUNDS.y}
                    width={G_BLOCK_BOUNDS.w}
                    height={G_BLOCK_BOUNDS.h}
                    rx="3"
                    fill="#EFE8DA"
                    stroke="#F47721"
                    strokeOpacity="0.65"
                    strokeWidth="1.15"
                    vectorEffect="non-scaling-stroke"
                  />

                  <text
                    x={G_BLOCK_BOUNDS.x + G_BLOCK_BOUNDS.w / 2}
                    y={G_BLOCK_BOUNDS.y - 5}
                    textAnchor="middle"
                    fontSize="5.5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="700"
                    fill="#F47721"
                    letterSpacing="0.18em"
                  >
                    G BLOCK
                  </text>

                  {/* Individual Plots inside G Block */}
                  {G_BLOCK_PLOTS.map((plot) => (
                    <g key={plot.id}>
                      <rect
                        x={plot.x}
                        y={plot.y}
                        width={plot.w}
                        height={plot.h}
                        rx="1.5"
                        fill={plot.isTarget ? "#F47721" : "#FAF7F0"}
                        fillOpacity={plot.isTarget ? 0.16 : 0.9}
                        stroke={plot.isTarget ? "#F47721" : "#CBC4B4"}
                        strokeWidth={plot.isTarget ? "1.6" : "0.65"}
                        vectorEffect="non-scaling-stroke"
                      />
                      <text
                        x={plot.x + plot.w / 2}
                        y={plot.y + plot.h / 2 + 1.8}
                        textAnchor="middle"
                        fontSize={plot.isTarget ? "4.6" : "3.8"}
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fontWeight={plot.isTarget ? "700" : "500"}
                        fill={plot.isTarget ? "#171717" : "#8F897D"}
                      >
                        {plot.id}
                      </text>
                    </g>
                  ))}

                  {/* Restrained Target Location Marker at G-260 (500, 300) */}
                  <g transform="translate(500 300)">
                    <circle
                      r="13"
                      fill="none"
                      stroke="#F47721"
                      strokeOpacity="0.35"
                      strokeWidth="0.9"
                      vectorEffect="non-scaling-stroke"
                    />
                    {isInView && (
                      <circle
                        r="8"
                        fill="none"
                        stroke="#F47721"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                        className="nc-g260-ring"
                      />
                    )}
                    <circle r="3.2" fill="#F47721" />
                    <circle r="1.1" fill="#FFFFFF" />
                  </g>
                </g>
              </svg>

              {/* Clean Architectural Callout Pill for G-260 */}
              <div
                ref={g260BadgeRef}
                style={{ opacity: 0 }}
                className="absolute left-1/2 bottom-4 sm:bottom-6 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-[#FFFFFF]/95 border border-[#DDD6C7] shadow-sm flex items-center gap-2.5 text-[11px] sm:text-xs font-mono text-[#171717] whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                <span className="font-semibold">G-260, G Block</span>
                <span className="text-[#B5AEA0]">&middot;</span>
                <span className="text-[#6B665E]">Sector 63, Noida</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. Bottom Editorial Step Rail ── */}
        <div className="relative z-20 max-w-7xl mx-auto w-full space-y-2.5">
          {/* Thin Progress Line */}
          <div className="w-full h-[1px] bg-[#DDD6C7] relative overflow-hidden">
            <div
              ref={progressBarRef}
              className="absolute inset-y-0 left-0 w-full bg-[#F47721] origin-left will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* Clickable Chapter Indicators */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-0.5">
            {SCROLL_STAGES.map((stage) => {
              const isActive = stage.index === activeStageIndex;
              const isPast = stage.index < activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleJumpToStage(stage.progressTarget)}
                  className={cn(
                    "group flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] transition-colors py-1 px-1.5 rounded cursor-pointer shrink-0",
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
                  <span>{stage.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 4. Stage 7: Final Netcradus Brand Reveal (Deep Charcoal #171717) ── */}
        <div
          ref={revealLayerRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 z-30 bg-[#171717] text-white flex flex-col items-center justify-center px-6 sm:px-10 pt-20 text-center will-change-opacity"
        >
          {/* Subtle architectural hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 sm:inset-10 top-24 border border-white/[0.06] rounded-2xl"
          />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center space-y-7 sm:space-y-9">
            {/* Original Netcradus Logo */}
            <div>
              <BrandLogo variant="bare" size="lg" asLink={false} />
            </div>

            {/* Restrained Protective Shield & Orange Location Marker */}
            <ProtectiveShieldEmblem drawProgress={shieldDraw} />

            {/* Editorial Headline */}
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08]">
                THREATS MAY COME FROM ANYWHERE.
              </h3>
              <p className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08]">
                PROTECTION STARTS{" "}
                <span className="text-[#F47721]">HERE.</span>
              </p>
            </div>

            {/* Minimal Orange Divider */}
            <div className="w-12 h-[1px] bg-[#F47721]" />

            {/* Brand & Tagline */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-white">
                NETCRADUS
              </p>
              <p className="text-sm sm:text-base md:text-lg text-[#A8A298] font-normal tracking-wide">
                Cybersecurity for the Digital Era.
              </p>
            </div>

            {/* Subtle Location Anchor */}
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#736E66] pt-1">
              G-260 · G Block · Sector 63, Noida
            </p>
          </div>
        </div>
      </div>

      {/* Restrained SVG Keyframes (no glow, pure stroke/opacity motion) */}
      <style jsx global>{`
        @keyframes ncG260Ring {
          0% {
            r: 4px;
            stroke-opacity: 0.75;
          }
          100% {
            r: 20px;
            stroke-opacity: 0;
          }
        }
        .nc-g260-ring {
          animation: ncG260Ring 2.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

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
