"use client";

import { useGsapScrollTrigger } from "@/hooks/useGsapScrollTrigger";
import { cn } from "@/lib/utils";
import React from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // 0.2 to 0.8
}

export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.3,
}: ParallaxImageProps) {
  const containerRef = useGsapScrollTrigger<HTMLDivElement>((element, gsap) => {
    const img = element.querySelector("img");
    if (!img) return;

    gsap.fromTo(
      img,
      { yPercent: -15 * speed },
      {
        yPercent: 15 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden relative w-full h-full", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover scale-110 will-change-transform"
        loading="lazy"
      />
    </div>
  );
}
