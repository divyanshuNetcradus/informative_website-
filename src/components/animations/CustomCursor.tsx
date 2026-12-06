"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const pointerMq = window.matchMedia("(pointer: fine)");
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  pointerMq.addEventListener("change", cb);
  motionMq.addEventListener("change", cb);
  return () => {
    pointerMq.removeEventListener("change", cb);
    motionMq.removeEventListener("change", cb);
  };
};

const getSnapshot = () => {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};

const getServerSnapshot = () => false;

export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;
    let isClicked = false;
    let isVisible = false;
    let rafId = 0;

    const updateRingVisual = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (ring) {
        const size = isHovered ? 46 : isClicked ? 26 : 32;
        const half = -size / 2;
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.marginLeft = `${half}px`;
        ring.style.marginTop = `${half}px`;
        ring.style.backgroundColor = isHovered
          ? "rgba(255, 119, 0, 0.12)"
          : "transparent";
        ring.style.borderColor = isHovered
          ? "rgba(255, 119, 0, 0.8)"
          : "rgba(255, 119, 0, 0.45)";
      }
      if (dot) {
        const scale = isHovered ? 0.6 : isClicked ? 1.4 : 1;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${scale})`;
      }
    };

    const setVisibility = (next: boolean) => {
      if (isVisible === next) return;
      isVisible = next;
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = next ? "1" : "0";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisibility(true);

      const target = e.target as HTMLElement | null;
      const nextHovered = Boolean(
        target?.closest(
          "a, button, input, textarea, select, [role='button'], .cursor-pointer, .hero__helix"
        )
      );
      if (nextHovered !== isHovered) {
        isHovered = nextHovered;
      }
      updateRingVisual();
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onMouseDown = () => {
      isClicked = true;
      updateRingVisual();
    };

    const onMouseUp = () => {
      isClicked = false;
      updateRingVisual();
    };

    const onMouseLeave = () => setVisibility(false);
    const onMouseEnter = () => setVisibility(true);

    const render = () => {
      const ease = 0.18;
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        ringX = mouseX;
        ringY = mouseY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
        rafId = 0;
        return;
      }
      ringX += dx * ease;
      ringY += dy * ease;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
      style={{ opacity: 0, transition: "opacity 0.25s ease-out" }}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#FF7700]/45 transition-[width,height,background-color,border-color] duration-200 ease-out will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#FF7700] will-change-transform"
      />
    </div>
  );
}

export default CustomCursor;
