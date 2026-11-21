"use client";

import React, { useEffect, useRef } from "react";
import { isReducedMotion, isMobileViewport, registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // 0.1 to 0.4
}

export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.25,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imgRef.current) return;
    if (isReducedMotion() || isMobileViewport()) return;

    registerGsapPlugins();

    const container = containerRef.current;
    const img = imgRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -12 * speed },
        {
          yPercent: 12 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden relative w-full h-full rounded-2xl", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover scale-105 will-change-transform"
        loading="lazy"
      />
    </div>
  );
}

export default ParallaxImage;
