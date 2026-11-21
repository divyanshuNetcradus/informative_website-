"use client";

import React, { useEffect, useRef } from "react";
import { isReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface SectionRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  yOffset?: number;
  duration?: number;
  delay?: number;
  start?: string;
  className?: string;
}

export function SectionReveal({
  children,
  yOffset = 36,
  duration = 0.9,
  delay = 0,
  start = "top 85%",
  className,
  ...props
}: SectionRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || isReducedMotion()) return;

    registerGsapPlugins();
    const el = containerRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: yOffset,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [yOffset, duration, delay, start]);

  return (
    <div ref={containerRef} className={cn("w-full", className)} {...props}>
      {children}
    </div>
  );
}

export default SectionReveal;
