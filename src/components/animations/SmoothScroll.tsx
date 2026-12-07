"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface LenisContextValue {
  scrollTo: (
    target: string | HTMLElement | number,
    options?: Record<string, unknown>
  ) => void;
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    // Synchronize Lenis scroll events with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation (#section and /#section) accounting for sticky Navbar
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      let hash = "";
      if (href.startsWith("#") && href.length > 1) {
        hash = href;
      } else if (href.startsWith("/#") && window.location.pathname === "/") {
        hash = href.slice(1);
      }

      if (!hash) return;
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(el, { offset: -80, duration: 1.05 });
    };

    // Debounced ScrollTrigger refresh on layout or font changes
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let lastBodyHeight = document.body.scrollHeight;
    const scheduleRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        refreshTimer = null;
        if (ScrollTrigger.getAll().length > 0) {
          ScrollTrigger.refresh();
        }
      }, 180);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (ScrollTrigger.getAll().length === 0) return;
            const nextHeight = document.body.scrollHeight;
            if (Math.abs(nextHeight - lastBodyHeight) < 4) return;
            lastBodyHeight = nextHeight;
            scheduleRefresh();
          })
        : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    document.fonts?.ready
      .then(() => {
        if (ScrollTrigger.getAll().length > 0) scheduleRefresh();
      })
      .catch(() => {});
    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("resize", scheduleRefresh);

    return () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      if (resizeObserver) resizeObserver.disconnect();
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("resize", scheduleRefresh);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Synchronize scroll position, hash targets, and ScrollTrigger on route changes
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (hash) {
      const targetEl = document.querySelector(hash) as HTMLElement | null;
      if (targetEl) {
        const timer = setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(targetEl, { offset: -80, duration: 0.9 });
          } else {
            targetEl.scrollIntoView({ behavior: "auto" });
          }
          ScrollTrigger.refresh();
        }, 120);
        return () => clearTimeout(timer);
      }
    }

    if (lenisRef.current) {
      lenisRef.current.stop();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
      lenisRef.current.start();
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    const timer = setTimeout(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      }
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [pathname]);

  const scrollTo = useCallback(
    (
      target: string | HTMLElement | number,
      options?: Record<string, unknown>
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
        return;
      }

      if (typeof window === "undefined") return;
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target) as HTMLElement | null;
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <LenisContext.Provider value={{ scrollTo, stop, start }}>
      {children}
    </LenisContext.Provider>
  );
}
