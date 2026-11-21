import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Checks whether user prefers reduced motion
 */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Checks whether user is on a mobile viewport (< 768px)
 */
export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
}

/**
 * Safely registers GSAP plugins on the client side
 */
export function registerGsapPlugins(): void {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
}

export interface ScrollRevealOptions {
  yOffset?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
  once?: boolean;
}

/**
 * Reveals an element smoothly as it scrolls into view
 */
export function createScrollReveal(
  target: string | HTMLElement,
  options: ScrollRevealOptions = {}
): () => void {
  if (isReducedMotion()) return () => {};
  registerGsapPlugins();

  const {
    yOffset = 30,
    duration = 0.85,
    delay = 0,
    ease = "power3.out",
    start = "top 88%",
    once = true,
  } = options;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      target,
      {
        opacity: 0,
        y: yOffset,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease,
        scrollTrigger: {
          trigger: target,
          start,
          once,
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      }
    );
  });

  return () => ctx.revert();
}

export interface StaggerGridOptions {
  stagger?: number;
  yOffset?: number;
  duration?: number;
  ease?: string;
  start?: string;
  once?: boolean;
}

/**
 * Staggers a collection of child items within a container on scroll entry
 */
export function createStaggerGrid(
  container: string | HTMLElement,
  itemSelector: string,
  options: StaggerGridOptions = {}
): () => void {
  if (isReducedMotion()) return () => {};
  registerGsapPlugins();

  const {
    stagger = 0.1,
    yOffset = 30,
    duration = 0.8,
    ease = "power3.out",
    start = "top 85%",
    once = true,
  } = options;

  const ctx = gsap.context(() => {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    if (!el) return;

    const items = el.querySelectorAll(itemSelector);
    if (!items.length) return;

    gsap.fromTo(
      items,
      {
        opacity: 0,
        y: yOffset,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
      }
    );
  });

  return () => ctx.revert();
}

export interface ParallaxOptions {
  speed?: number;
  start?: string;
  end?: string;
}

/**
 * Creates a subtle scroll scrub parallax effect, safely disabled on mobile
 */
export function createParallax(
  target: HTMLElement,
  options: ParallaxOptions = {}
): () => void {
  if (isReducedMotion() || isMobileViewport()) return () => {};
  registerGsapPlugins();

  const {
    speed = 0.25,
    start = "top bottom",
    end = "bottom top",
  } = options;

  const yDelta = 100 * speed;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      target,
      { y: -yDelta },
      {
        y: yDelta,
        ease: "none",
        scrollTrigger: {
          trigger: target,
          start,
          end,
          scrub: 1.2,
        },
      }
    );
  });

  return () => ctx.revert();
}
