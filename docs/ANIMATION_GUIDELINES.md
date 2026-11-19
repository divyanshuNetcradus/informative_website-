# Netcradus Platform: Animation & Motion Architecture

## 1. Motion Design Philosophy for Premium Light Interfaces

In an enterprise cybersecurity and technology platform, motion is an **architectural instrument of precision**. On a clean light canvas, excessive or uncontrolled animations appear unrefined.

The Netcradus motion philosophy adheres to three strict tenets:

1. **Restraint & Editorial Subtlety**: Animations emphasize information hierarchy, transition states, and user intent. Flashy, bounce-heavy, or continuous distracting animations are prohibited.
2. **Deterministic Physics**: State entrances utilize crisp deceleration curves (`cubic-bezier(0.21, 0.47, 0.32, 0.98)`). Hover interactions trigger instant micro-feedback (`0.12s` to `0.15s`).
3. **GPU-Composited Transforms**: Motion is strictly constrained to `transform` and `opacity`. Never animate layout-triggering properties (`width`, `height`, `margin`, `padding`).

---

## 2. Technology Division of Labor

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

### Synchronization Pattern (`src/components/animations/SmoothScroll.tsx`)
```typescript
"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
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
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <>{children}</>;
}
```

---

## 4. Accessibility & Reduced-Motion Protocol

Every animated element strictly honors the user's OS-level accessibility setting (`prefers-reduced-motion: reduce`).

The system uses React 19's `useSyncExternalStore` pattern inside `src/hooks/useReducedMotion.ts`:
- Eliminates hydration mismatches between server and client.
- Completely prevents React Compiler cascading re-render warnings.
- Automatically falls back to instantaneous static states when reduced motion is requested.

---

## 5. Lifecycle Standards & Memory Leak Prevention

1. **Explicit ScrollTrigger Cleanup**: Every custom GSAP timeline or ScrollTrigger must be created within a React `useEffect` or `useGSAP` hook and explicitly killed in the return cleanup function via `ctx.revert()`.
2. **Off-Screen Pause**: Telemetry loops or particle canvases must pause execution when scrolled outside the viewport using `IntersectionObserver`.
3. **Mobile Optimization**: On viewports under 768px, high-overhead parallax transforms are automatically disabled to protect battery life and 60fps responsiveness.
