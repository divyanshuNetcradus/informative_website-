"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface AboutSectionProps {
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
}

export default function AboutSection({
  ctaHref = "/about",
  ctaLabel = "Read more",
  className,
}: AboutSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isActiveRef = useRef(false);
  const isPlayingRequestRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const video = videoRef.current;
    const container = videoContainerRef.current;
    if (!video || !container) return;

    // Strictly enforce muted state with zero audio output
    const lockMuted = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
    };
    lockMuted();

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      video.pause();
      video.currentTime = 0;
      return;
    }

    let isIntersectingMeaningfully = false;
    let hasScrolledFromHero = window.scrollY > 16;

    const startFromBeginning = () => {
      if (isActiveRef.current || isPlayingRequestRef.current) return;
      isActiveRef.current = true;
      isPlayingRequestRef.current = true;

      lockMuted();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore if metadata is not yet ready
      }

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isPlayingRequestRef.current = false;
            // Guard against fast scrolling past the section before play() resolved
            if (!isActiveRef.current) {
              video.pause();
              try {
                video.currentTime = 0;
              } catch {
                // Ignore seek errors
              }
            }
          })
          .catch(() => {
            isPlayingRequestRef.current = false;
            isActiveRef.current = false;
          });
      } else {
        isPlayingRequestRef.current = false;
      }
    };

    const stopAndReset = () => {
      isActiveRef.current = false;
      isPlayingRequestRef.current = false;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors
      }
    };

    const evaluatePlayback = () => {
      if (isIntersectingMeaningfully && hasScrolledFromHero) {
        startFromBeginning();
      } else if (!isIntersectingMeaningfully) {
        stopAndReset();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hysteresis prevents rapid start/stop flicker at viewport boundaries
        if (entry.isIntersecting && entry.intersectionRatio >= 0.42) {
          isIntersectingMeaningfully = true;
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.2) {
          isIntersectingMeaningfully = false;
        }
        evaluatePlayback();
      },
      {
        threshold: [0, 0.2, 0.42, 0.65],
      }
    );

    const handleScroll = () => {
      if (!hasScrolledFromHero && window.scrollY > 16) {
        hasScrolledFromHero = true;
        evaluatePlayback();
      }
    };

    observer.observe(container);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      stopAndReset();
    };
  }, [prefersReducedMotion]);

  const handleVolumeChange = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.muted || video.volume !== 0) {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className={cn(
        "about-apps bg-white px-4 py-20 sm:px-6 sm:py-28 lg:py-32 lg:px-8",
        className
      )}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        .about-apps, .about-apps * { font-family: 'Poppins', sans-serif; }
        .about-video-player::-webkit-media-controls-mute-button,
        .about-video-player::-webkit-media-controls-volume-slider,
        .about-video-player::-webkit-media-controls-volume-control-container {
          display: none !important;
        }
      `}</style>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <motion.div
          ref={videoContainerRef}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={isSectionInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950 shadow-xl shadow-slate-900/10"
        >
          <video
            ref={videoRef}
            src="/videos/About.mp4"
            aria-label="About Netcradus video"
            controls
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            muted
            playsInline
            preload="metadata"
            onVolumeChange={handleVolumeChange}
            className="about-video-player h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={isSectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-xl text-sm leading-7 text-slate-600 md:mx-0"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
            About Netcradus
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Cybersecurity built for what comes next.
          </h2>
          <div className="mt-4 h-[3px] w-24 rounded-full bg-gradient-to-r from-brand-orange to-[#FFD1A8]" />
          <p className="mt-7">
            Netcradus builds product-led cybersecurity systems to help organizations
            protect critical digital infrastructure.
          </p>
          <p className="mt-4">
            From autonomous defense to real-time intelligence, our platform brings
            practical protection and clear visibility to complex environments.
          </p>
          <Link
            href={ctaHref}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
