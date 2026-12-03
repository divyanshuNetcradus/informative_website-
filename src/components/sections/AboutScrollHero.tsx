"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const subscribeToResize = (onStoreChange: () => void) => {
  window.addEventListener("resize", onStoreChange);
  return () => window.removeEventListener("resize", onStoreChange);
};

const getIsMobile = () => window.innerWidth < 768;
const getServerIsMobile = () => false;

export function AboutScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeToResize,
    getIsMobile,
    getServerIsMobile
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80px", "end end"],
  });

  // Enforce silent autoplay on hero video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore browser autoplay interruptions
      });
    }
  }, [prefersReducedMotion]);

  const scrollToPillars = () => {
    const el = document.getElementById("about-pillars");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Initial full-bleed hero intro overlay fades out cleanly as scroll starts
  const introOpacity = useTransform(scrollYProgress, [0, 0.24], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.24], [0, -24]);
  const videoScrimOpacity = useTransform(scrollYProgress, [0, 0.48], [0.46, 0]);

  // Video shrinks from full-bleed hero background -> left framed rounded card (desktop) or top card (mobile)
  const videoLeft = useTransform(
    scrollYProgress,
    [0.06, 0.72],
    isMobile ? ["0%", "4%"] : ["0%", "7%"]
  );
  const videoTop = useTransform(
    scrollYProgress,
    [0.06, 0.72],
    isMobile ? ["0%", "5%"] : ["0%", "20%"]
  );
  const videoWidth = useTransform(
    scrollYProgress,
    [0.06, 0.72],
    isMobile ? ["100%", "92%"] : ["100%", "40%"]
  );
  const videoHeight = useTransform(
    scrollYProgress,
    [0.06, 0.72],
    isMobile ? ["100%", "34%"] : ["100%", "60%"]
  );
  const videoRadius = useTransform(scrollYProgress, [0.06, 0.72], [0, 18]);

  // Editorial text appears smoothly once the video minimizes into position
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.78], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.4, 0.78], [32, 0]);

  // Reduced-motion fallback: static side-by-side layout with zero scroll pin
  if (prefersReducedMotion) {
    return (
      <section
        aria-label="About Netcradus"
        className="w-full border-b border-[#E3E7EC] bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950 shadow-xl shadow-slate-900/10">
            <video
              src="/videos/About.mp4"
              aria-label="About Netcradus architectural showcase"
              muted
              playsInline
              loop
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="max-w-xl text-sm leading-7 text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
              About Netcradus
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Cybersecurity built for what comes next.
            </h1>
            <div className="mt-4 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#FF7700] to-[#FFD1A8]" />
            <p className="mt-6">
              Netcradus builds product-led cybersecurity systems to help
              organizations protect critical digital infrastructure.
            </p>
            <p className="mt-4">
              From autonomous defense to real-time intelligence, our platform
              brings practical protection and clear visibility to complex
              environments.
            </p>
            <button
              type="button"
              onClick={scrollToPillars}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF7700] px-7 py-3 font-medium text-white transition hover:bg-[#E96800] cursor-pointer"
            >
              <span>Read more</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="About Netcradus"
      className="relative h-[185vh] w-full bg-white md:h-[220vh]"
    >
      <div className="sticky top-20 h-[calc(100dvh-5rem)] w-full overflow-hidden bg-white">
        {/* Scroll-Minimizing Hero Background Video */}
        <motion.div
          style={{
            left: videoLeft,
            top: videoTop,
            width: videoWidth,
            height: videoHeight,
            borderRadius: videoRadius,
          }}
          className="absolute z-10 overflow-hidden bg-slate-950 shadow-[0_24px_60px_rgba(15,23,42,0.16)] will-change-transform"
        >
          <video
            ref={videoRef}
            src="/videos/About.mp4"
            aria-label="About Netcradus architectural showcase"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />

          {/* Subtle Cinematic Contrast Veil (fades away cleanly as card settles) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: videoScrimOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/45 to-slate-950/65"
          />
        </motion.div>

        {/* Initial Hero Title Over Full-Bleed Background Video */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD1A8]">
            ABOUT NETCRADUS
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
            About Netcradus
          </h1>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-4 py-2 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Revealed Editorial Content Alongside Minimized Video */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className={cn(
            "absolute z-20 flex flex-col justify-center px-5 sm:px-6 md:px-0",
            isMobile
              ? "inset-x-0 top-[42%] bottom-4"
              : "top-0 bottom-0 left-[52%] right-[7%]"
          )}
        >
          <div className="mx-auto max-w-xl text-sm leading-6 text-slate-600 md:mx-0 sm:leading-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
              About Netcradus
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-3 sm:text-3xl lg:text-4xl">
              Cybersecurity built for what comes next.
            </h2>
            <div className="mt-3.5 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#FF7700] to-[#FFD1A8] sm:mt-4" />
            <p className="mt-4 sm:mt-6">
              Netcradus builds product-led cybersecurity systems to help
              organizations protect critical digital infrastructure.
            </p>
            <p className="mt-3 sm:mt-4">
              From autonomous defense to real-time intelligence, our platform
              brings practical protection and clear visibility to complex
              environments.
            </p>
            <button
              type="button"
              onClick={scrollToPillars}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF7700] px-7 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#E96800] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 sm:mt-7"
            >
              <span>Read more</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutScrollHero;
