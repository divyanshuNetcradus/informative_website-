"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useGsapScrollTrigger<T extends HTMLElement>(
  callback: (element: T, gsapInstance: typeof gsap) => void
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const element = ref.current;
    const ctx = gsap.context(() => {
      callback(element, gsap);
    }, element);

    return () => {
      ctx.revert();
    };
  }, [callback]);

  return ref;
}
