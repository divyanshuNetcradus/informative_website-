"use client";

import React, { useEffect, useRef } from "react";
import { Manrope } from "next/font/google";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export interface CorporateVideoHeroProps {
  videoSrc?: string;
  posterSrc?: string;
  headingLine1Prefix?: string;
  headingLine1Accent?: string;
  headingLine1Suffix?: string;
  supportingLine?: string;
  className?: string;
}

export function CorporateVideoHero({
  videoSrc = "/videos/netcradus-brand-film.mp4",
  posterSrc = "/images/hero-brand-poster.jpg",
  headingLine1Prefix = "Cybersecurity for the ",
  headingLine1Accent = "AI Era",
  headingLine1Suffix = ".",
  supportingLine = "Stay Ahead of Threats — Real-Time, Every Time, with Netcradus.",
  className,
}: CorporateVideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || shouldReduceMotion) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      if (video.paused) {
        void video.play().catch(() => {
          // Browser autoplay policy blocked playback; poster remains visible.
        });
      }
    };

    attemptPlay();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      aria-label="Netcradus Corporate Brand Film Hero"
      className={cn(
        manrope.className,
        "relative w-full overflow-hidden bg-[#111318] text-white",
        className
      )}
    >
      {/* Full-width cinematic video stage */}
      <div className="relative h-[58svh] min-h-[380px] w-full overflow-hidden bg-[#111318] sm:h-[68svh] sm:min-h-[480px] md:h-[calc(100svh-5rem)] md:min-h-[540px] md:max-h-[840px]">
        {shouldReduceMotion ? (
          /* Static poster fallback for reduced motion preference */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={posterSrc}
            alt="Netcradus corporate headquarters and global cybersecurity operations"
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Netcradus corporate brand film"
            className="pointer-events-none h-full w-full object-cover object-center"
          />
        )}

        {/* Subtle cinematic readability overlay (15–25% soft gradient preserving video brightness) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/22 to-black/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 50% 50%, rgba(0, 0, 0, 0.24) 0%, rgba(0, 0, 0, 0.08) 65%, transparent 100%)",
          }}
        />

        {/* Centered Manrope headline & supporting statement directly over the video */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center sm:px-8">
          <h1 className="max-w-5xl text-[32px] font-semibold leading-[1.12] tracking-[-0.035em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-5xl md:text-6xl lg:text-[72px]">
            {headingLine1Prefix}
            <span className="text-[#FF7700]">{headingLine1Accent}</span>
            {headingLine1Suffix}
          </h1>

          <p className="mt-4 max-w-3xl text-balance text-[15px] font-normal leading-[1.6] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)] sm:mt-5 sm:text-lg md:text-xl lg:text-[22px]">
            {supportingLine}
          </p>
        </div>

        {/* Subtle bottom-right scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll to Explore"
          className="absolute right-4 bottom-4 z-20 inline-flex items-center gap-2 text-xs font-light tracking-wide text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700] sm:right-10 sm:bottom-8 sm:text-sm"
        >
          <span>Scroll to Explore</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/25 bg-black/40">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}

export default CorporateVideoHero;
