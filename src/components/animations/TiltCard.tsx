"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  glare?: boolean;
  className?: string;
}

const subscribe = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const pointerMq = window.matchMedia("(pointer: fine)");
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  pointerMq.addEventListener("change", cb);
  motionMq.addEventListener("change", cb);
  window.addEventListener("resize", cb);
  return () => {
    pointerMq.removeEventListener("change", cb);
    motionMq.removeEventListener("change", cb);
    window.removeEventListener("resize", cb);
  };
};

const getSnapshot = () => {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.innerWidth >= 768
  );
};

const getServerSnapshot = () => false;

export function TiltCard({
  children,
  maxTilt = 7,
  glare = true,
  className,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const isInteractive = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPct = x / rect.width - 0.5;
    const yPct = y / rect.height - 0.5;

    const rotX = -yPct * maxTilt;
    const rotY = xPct * maxTilt;

    cardRef.current.style.transition = "transform 0.08s ease-out";
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;

    if (glare && glareRef.current) {
      glareRef.current.style.transition = "opacity 0.2s ease-out";
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 119, 0, 0.09) 0%, rgba(255, 255, 255, 0.02) 40%, transparent 70%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!isInteractive || !cardRef.current) return;

    cardRef.current.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";

    if (glare && glareRef.current) {
      glareRef.current.style.transition = "opacity 0.35s ease-out";
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("relative rounded-2xl will-change-transform transform-gpu", className)}
      {...props}
    >
      {glare && isInteractive && (
        <div
          ref={glareRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl overflow-hidden will-change-[opacity,background]"
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
}

export default TiltCard;
