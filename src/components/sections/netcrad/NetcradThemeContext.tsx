"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type NetcradTheme = "light" | "dark";

interface NetcradThemeContextValue {
  theme: NetcradTheme;
  isDark: boolean;
  setTheme: (next: NetcradTheme) => void;
  toggleTheme: () => void;
}

const NetcradThemeContext = createContext<NetcradThemeContextValue>({
  theme: "light",
  isDark: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

export function NetcradThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<NetcradTheme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <NetcradThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        setTheme,
        toggleTheme,
      }}
    >
      <div
        data-netcrad-theme={theme}
        className={
          theme === "dark"
            ? "min-h-screen bg-[#090D14] text-white transition-colors duration-300"
            : "min-h-screen bg-[#FAF8F4] text-[#0F172A] transition-colors duration-300"
        }
      >
        {children}
      </div>
    </NetcradThemeContext.Provider>
  );
}

export function useNetcradTheme() {
  return useContext(NetcradThemeContext);
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  durationMs = 1100,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(value);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        const start = performance.now();

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [durationMs, prefersReducedMotion, value]);

  return (
    <span ref={ref}>
      {prefix}
      {prefersReducedMotion ? value : display}
      {suffix}
    </span>
  );
}
