"use client";

import React, {
  Component,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ErrorInfo,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { MeshGradient, PulsingBorder } from "@paper-design/shaders-react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface ShaderHeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titlePrefix?: string;
  titleAccent?: string;
  subtitle?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  className?: string;
}

const DESKTOP_PRIMARY_COLORS = [
  "#111318",
  "#0E4A5C",
  "#1B2027",
  "#FF7700",
  "#0891B2",
  "#111318",
];

const DESKTOP_OVERLAY_COLORS = ["#111318", "#22D3EE", "#FF7700", "#1B2027"];

const MOBILE_PRIMARY_COLORS = ["#111318", "#0E4A5C", "#FF7700", "#1B2027"];

const PULSING_BORDER_COLORS = ["#FF7700", "#22D3EE", "#E96800", "#0891B2"];

const MOBILE_MEDIA_QUERY = "(max-width: 767px)";

function subscribeMobile(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function getServerFalse() {
  return false;
}

let cachedWebGL2Support: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGL2Snapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  if (cachedWebGL2Support !== null) {
    return cachedWebGL2Support;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      depth: false,
      stencil: false,
    });
    cachedWebGL2Support = Boolean(gl);
    if (gl) {
      const loseCtx = gl.getExtension("WEBGL_lose_context");
      loseCtx?.loseContext();
    }
  } catch {
    cachedWebGL2Support = false;
  }
  return cachedWebGL2Support;
}

interface ShaderErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ShaderErrorBoundaryState {
  hasError: boolean;
}

class ShaderErrorBoundary extends Component<
  ShaderErrorBoundaryProps,
  ShaderErrorBoundaryState
> {
  state: ShaderErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ShaderErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to the static CSS gradient layer.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function ShaderHero({
  eyebrow = "PRODUCT-FIRST CYBER DEFENSE",
  titleLine1 = "Cybersecurity",
  titlePrefix = "for the ",
  titleAccent = "AI Era",
  subtitle = "Stay Ahead of Threats — Real-Time, Every Time, with Netcradus.",
  primaryCtaText = "EXPLORE ACIS",
  primaryCtaHref = "/products/acis",
  secondaryCtaText = "Discover Netcradus",
  secondaryCtaHref = "/about",
  className,
}: ShaderHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerFalse
  );
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGL2Snapshot,
    getServerFalse
  );
  const isAnimated = !shouldReduceMotion;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !isAnimated || isMobile) {
      return;
    }

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) {
      return;
    }

    let rafId = 0;
    let targetX = 50;
    let targetY = 45;

    const commitPosition = () => {
      rafId = 0;
      el.style.setProperty("--hero-mx", `${targetX.toFixed(2)}%`);
      el.style.setProperty("--hero-my", `${targetY.toFixed(2)}%`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      targetY = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const handlePointerLeave = () => {
      targetX = 50;
      targetY = 45;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isAnimated, isMobile]);

  const staticFallbackLayer = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(8,145,178,0.48) 0%, rgba(17,19,24,0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-28 -right-20 h-[36rem] w-[36rem] rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,119,0,0.42) 0%, rgba(17,19,24,0) 70%)",
        }}
      />
    </div>
  );

  const entranceInitial = shouldReduceMotion ? false : { opacity: 0, y: 18 };
  const entranceAnimate = { opacity: 1, y: 0 };

  return (
    <section
      ref={sectionRef}
      aria-label="Netcradus Cybersecurity Hero"
      style={
        {
          "--hero-mx": "50%",
          "--hero-my": "45%",
        } as React.CSSProperties
      }
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#111318] text-white",
        "min-h-[540px] sm:min-h-[600px] lg:min-h-[calc(100svh-5rem)] lg:max-h-[860px]",
        "flex items-center justify-center",
        "px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24",
        className
      )}
    >
      {/* 1. Always-on CSS gradient base (prevents layout shift & acts as instant fallback) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 20% 25%, rgba(8, 145, 178, 0.24) 0%, transparent 55%), radial-gradient(ellipse 80% 75% at 82% 72%, rgba(255, 119, 0, 0.24) 0%, transparent 55%), linear-gradient(160deg, #111318 0%, #1B2027 52%, #111318 100%)",
        }}
      />

      {/* 2. WebGL MeshGradient Shader Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {webglSupported ? (
          <ShaderErrorBoundary fallback={staticFallbackLayer}>
            <MeshGradient
              className="h-full w-full"
              colors={isMobile ? MOBILE_PRIMARY_COLORS : DESKTOP_PRIMARY_COLORS}
              speed={isAnimated ? (isMobile ? 0.26 : 0.36) : 0}
              distortion={isMobile ? 0.55 : 0.85}
              swirl={isMobile ? 0.2 : 0.35}
              grainMixer={isMobile ? 0 : 0.08}
              grainOverlay={isMobile ? 0 : 0.04}
              minPixelRatio={isMobile ? 1 : 1.5}
              maxPixelCount={isMobile ? 800 * 1200 : 1920 * 1080 * 2}
              style={{ width: "100%", height: "100%" }}
            />
            {!isMobile && (
              <MeshGradient
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-screen blur-[24px]"
                colors={DESKTOP_OVERLAY_COLORS}
                speed={isAnimated ? 0.2 : 0}
                distortion={0.9}
                swirl={0.55}
                grainMixer={0}
                grainOverlay={0}
                minPixelRatio={1}
                maxPixelCount={1280 * 720}
                style={{ width: "100%", height: "100%" }}
              />
            )}
          </ShaderErrorBoundary>
        ) : (
          staticFallbackLayer
        )}
      </div>

      {/* 3. Interactive Mouse Lighting, Glass Sheen & Readability Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
      >
        {!isMobile && (
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(520px circle at var(--hero-mx) var(--hero-my), rgba(34, 211, 238, 0.14) 0%, rgba(255, 119, 0, 0.1) 34%, transparent 72%)",
            }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 68% at 50% 48%, rgba(17, 19, 24, 0.72) 0%, rgba(17, 19, 24, 0.42) 60%, rgba(17, 19, 24, 0.72) 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111318]/80 to-transparent" />
      </div>

      {/* 4. Hero Foreground Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {eyebrow && (
          <motion.div
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#1B2027]/75 px-4 py-1.5 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full bg-[#FF7700] shadow-[0_0_10px_#FF7700]",
                isAnimated && "animate-pulse"
              )}
            />
            <ShieldCheck
              className="h-3.5 w-3.5 text-[#FF7700]"
              aria-hidden="true"
            />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/95">
              {eyebrow}
            </span>
          </motion.div>
        )}

        <motion.h1
          initial={entranceInitial}
          animate={entranceAnimate}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(2.5rem,7.2vw,5.5rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)]"
        >
          <span className="block">{titleLine1}</span>
          <span
            style={{
              fontFamily: '"Instrument Serif", Georgia, "Times New Roman", serif',
            }}
            className="mt-1 block font-normal italic tracking-[-0.015em] text-white/95"
          >
            {titlePrefix}
            <em className="italic text-[#FF7700] drop-shadow-[0_0_24px_rgba(255,119,0,0.28)]">
              {titleAccent}
            </em>
          </span>
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={entranceInitial}
            animate={entranceAnimate}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-balance text-base sm:text-lg lg:text-[21px] font-normal leading-relaxed tracking-[-0.01em] text-slate-200/95"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={entranceInitial}
          animate={entranceAnimate}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex w-full max-w-xs sm:max-w-none flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
        >
          <Link
            href={primaryCtaHref}
            className={cn(
              "group inline-flex w-full sm:w-auto items-center justify-center gap-2.5",
              "rounded-xl border border-transparent bg-[#FF7700] hover:bg-[#E96800] active:bg-[#D55F00]",
              "px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-white",
              "shadow-[0_8px_28px_rgba(255,119,0,0.34)] hover:shadow-[0_12px_36px_rgba(233,104,0,0.46)]",
              "transition-all duration-200 hover:-translate-y-0.5",
              "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FF7700]"
            )}
          >
            <span>{primaryCtaText}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            href={secondaryCtaHref}
            className={cn(
              "inline-flex w-full sm:w-auto items-center justify-center gap-2",
              "rounded-xl border border-white/25 bg-[#1B2027]/75 hover:bg-[#1B2027] hover:border-[#FF7700]/80",
              "px-7 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.02em] text-white backdrop-blur-md",
              "shadow-[0_4px_20px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5",
              "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#FF7700]"
            )}
          >
            <span>{secondaryCtaText}</span>
          </Link>
        </motion.div>
      </div>

      {/* 5. Decorative PulsingBorder Orbital Accent (Desktop Only) */}
      {webglSupported && !isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 right-7 z-10 hidden lg:flex h-20 w-20 items-center justify-center"
        >
          <ShaderErrorBoundary fallback={null}>
            <PulsingBorder
              colors={PULSING_BORDER_COLORS}
              colorBack="#11131800"
              speed={isAnimated ? 1.15 : 0}
              roundness={1}
              thickness={0.12}
              softness={0.4}
              intensity={0.85}
              spots={4}
              spotSize={0.35}
              pulse={0.25}
              smoke={0.3}
              smokeSize={0.5}
              scale={0.78}
              minPixelRatio={1}
              maxPixelCount={256 * 256}
              style={{ width: "80px", height: "80px" }}
            />
          </ShaderErrorBoundary>
          <span className="absolute text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80">
            ACIS
          </span>
        </div>
      )}
    </section>
  );
}

export default ShaderHero;
