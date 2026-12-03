"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function XdrConsoleShowcase() {
  const stageRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-driven 3D perspective unfold as the console enters center viewport
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const scrollRotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.35, 0.85, 1]);

  // Interactive cursor tilt + moving glass glare highlight
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const tiltX = useSpring(useTransform(pointerY, [0, 1], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(pointerX, [0, 1], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });

  const glareX = useSpring(useTransform(pointerX, [0, 1], [0, 100]), {
    stiffness: 160,
    damping: 24,
  });
  const glareY = useSpring(useTransform(pointerY, [0, 1], [0, 100]), {
    stiffness: 160,
    damping: 24,
  });
  const glareBackground = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.14), transparent 62%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const ny = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      ref={stageRef}
      id="xdr-architecture"
      aria-label="NET XDR Console Showcase"
      className="relative w-full overflow-hidden bg-[#060911] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 lg:px-12"
    >
      {/* Subtle Dark Architectural Tech Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundSize: "48px 48px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient Breathing Orange & Cobalt Aura Glows */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.32, 0.58, 0.32], scale: [0.96, 1.06, 0.96] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[620px] rounded-full bg-[#FF7700]/16 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.24, 0.45, 0.24], scale: [1.04, 0.96, 1.04] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/3 top-1/3 h-[320px] w-[420px] rounded-full bg-[#2563EB]/18 blur-[120px]"
      />

      {/* Centered 3D Perspective Console Stage */}
      <div
        className="relative z-10 mx-auto max-w-5xl"
        style={{ perspective: "1400px" }}
      >
        <motion.div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: scrollRotateX,
                  scale: scrollScale,
                  y: scrollY,
                  opacity: scrollOpacity,
                }
          }
          className="will-change-transform"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: "preserve-3d",
                  }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -6, 0] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative rounded-[26px] p-[1.5px] bg-gradient-to-br from-white/25 via-[#FF7700]/45 to-white/10 shadow-[0_38px_100px_-20px_rgba(0,0,0,0.85),0_0_60px_-18px_rgba(255,119,0,0.22)]"
          >
            {/* Outer Dark Obsidian Console Shell */}
            <div className="relative overflow-hidden rounded-[24.5px] bg-[#0B1120]/95 p-2.5 sm:p-4 backdrop-blur-xl">
              {/* Interactive Specular Cursor Glare */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBackground }}
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                />
              )}

              {/* Subtle Top Animated Scan Beam Along Chrome */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-[#FF7700] to-transparent z-30"
                />
              )}

              {/* Minimal Window Chrome Bar */}
              <div className="relative z-10 mb-2.5 sm:mb-3.5 flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>

                <span className="rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-white/80">
                  NET XDR CONSOLE
                </span>

                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    {!prefersReducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>LIVE</span>
                </span>
              </div>

              {/* Clean Full-Frame Login Portal Visual */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/12 bg-white shadow-inner">
                <Image
                  src="/images/products/net-xdr-login.jpg"
                  alt="NET XDR enterprise security console login interface"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default XdrConsoleShowcase;
