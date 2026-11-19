# Netcradus Platform: Animation & Motion Architecture

## 1. Motion Design Philosophy

In an enterprise-grade cybersecurity platform, animation is not visual entertainment—it is an **informational tool that clarifies complex architectures, directs attention, and communicates state**.

Every animation must adhere to three foundational tenets:

1. **Restraint & Purpose**: If an animation does not explain a state change, clarify system architecture, or reward an intentional user interaction, it is eliminated.
2. **Deterministic Physics**: Motion uses physically grounded easing curves (`easeOut` deceleration curves for entrances; rapid `easeIn` curves for exits). Never use bouncy, cartoonish physics.
3. **Zero Layout Shift & Jitter**: Animations operate exclusively on GPU-composited properties: `transform` (`translate3d`, `scale`) and `opacity`. Never animate `width`, `height`, `margin`, `padding`, or `top/left`.

---

## 2. Technology Division of Labor

To maintain maximum runtime performance without code bloat, we strictly delineate animation responsibilities between Motion and GSAP:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           MOTION ARCHITECTURE                           │
├──────────────────────────────────┬──────────────────────────────────────┤
│       Motion (motion/react)      │         GSAP & ScrollTrigger         │
├──────────────────────────────────┼──────────────────────────────────────┤
│ • Component mount / unmount      │ • Complex multi-step scroll timelines │
│ • Modal / dialog entrance/exit   │ • Coordinated SVG telemetry flows    │
│ • Button micro-interactions      │ • Parallax depth choreography        │
│ • Tab indicator sliding          │ • Numerical counter telemetry        │
│ • Mobile menu disclosure         │ • Pinning & step-by-step reveals     │
└──────────────────────────────────┴──────────────────────────────────────┘
```

---

## 3. Smooth Scrolling Architecture (Lenis + GSAP)

To achieve the fluid, editorial feel characteristic of world-class technology flagships, Lenis smooth scrolling is integrated and synchronized with the GSAP ticker.

### Synchronization Pattern
```typescript
// SmoothScroll.tsx
"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect user's OS-level motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    // Connect Lenis scroll events to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis via GSAP's optimized ticker (prevents frame drops)
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <>{children}</>;
}
```

---

## 4. Accessibility & Reduced Motion Protocol

Every interactive and animated component must support users who experience vestibular disorders or who have enabled OS-level reduced motion preferences (`prefers-reduced-motion: reduce`).

### Mandatory Implementation Rules
1. **Fallback to Instant States**: When reduced motion is detected, duration is collapsed to `0s` or converted to an instantaneous opacity cross-fade.
2. **ScrollTrigger Disable**: Parallax and scale triggers must be killed or disabled on reduced-motion viewports.
3. **Use the Dedicated Hook**: Utilize the centralized `useReducedMotion()` hook to control component logic conditionally.

---

## 5. Memory Management & Lifecycle Cleanup

Memory leaks caused by uncollected event listeners and orphaned requestAnimationFrame loops degrade browser performance over time. The following lifecycle standards are strictly enforced:

1. **Explicit ScrollTrigger Killing**: Every custom GSAP timeline or ScrollTrigger must be created within a React `useEffect` or `useGSAP` hook and explicitly killed in the return cleanup function:
   ```typescript
   useEffect(() => {
     const ctx = gsap.context(() => {
       // all GSAP animations scoped here
     }, containerRef);

     return () => ctx.revert(); // Automatically reverts all animations and kills triggers!
   }, []);
   ```
2. **No Persistent Off-Screen Rendering**: Particle loops or telemetry canvases must pause execution when scrolled outside the viewport using the `IntersectionObserver` API.
3. **Mobile Throttling**: On mobile devices (`window.innerWidth < 768`), complex parallax transforms and particle simulations are automatically disabled to conserve battery and GPU cycles.
