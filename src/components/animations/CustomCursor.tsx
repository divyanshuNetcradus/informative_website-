"use client";

import React, { useEffect, useRef, useState } from "react";
import { isReducedMotion } from "@/lib/animations";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop pointer devices and when reduced motion is not requested
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer || isReducedMotion()) {
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      // Immediately move the inner dot for zero input lag
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check for interactive targets
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest("a, button, input, textarea, select, [role='button'], .cursor-pointer, .hero__helix")
        );
        setHovered(isInteractive);
      }
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    // Smooth lerp loop for the trailing ring
    const render = () => {
      // Lerp ring toward mouse position
      const ease = 0.18;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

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
  }, [visible]);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.25s ease-out" }}
      aria-hidden="true"
    >
      {/* Outer magnetic trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#FF7700]/50 transition-[width,height,background-color,border-color] duration-200 ease-out will-change-transform"
        style={{
          width: hovered ? "46px" : clicked ? "26px" : "32px",
          height: hovered ? "46px" : clicked ? "26px" : "32px",
          marginLeft: hovered ? "-23px" : clicked ? "-13px" : "-16px",
          marginTop: hovered ? "-23px" : clicked ? "-13px" : "-16px",
          backgroundColor: hovered ? "rgba(255, 119, 0, 0.12)" : "transparent",
          borderColor: hovered ? "rgba(255, 119, 0, 0.8)" : "rgba(255, 119, 0, 0.45)",
        }}
      />

      {/* Inner precise dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#FF7700] transition-transform duration-150 ease-out will-change-transform"
        style={{
          transform: `scale(${hovered ? 0.6 : clicked ? 1.4 : 1})`,
        }}
      />
    </div>
  );
}

export default CustomCursor;
