"use client";

import React, { useRef, useState, useEffect } from "react";
import { isReducedMotion, isMobileViewport } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  glare?: boolean;
  className?: string;
}

export function TiltCard({
  children,
  maxTilt = 7,
  glare = true,
  className,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (hasFinePointer && !isReducedMotion() && !isMobileViewport()) {
      setIsInteractive(true);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPct = x / rect.width - 0.5;
    const yPct = y / rect.height - 0.5;

    const rotX = -yPct * maxTilt;
    const rotY = xPct * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`,
      transition: "transform 0.08s ease-out",
    });

    if (glare) {
      setGlareStyle({
        opacity: 1,
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(255, 119, 0, 0.09) 0%, rgba(255, 255, 255, 0.02) 40%, transparent 70%)`,
        transition: "opacity 0.2s ease-out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (!isInteractive) return;

    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
    });

    if (glare) {
      setGlareStyle({
        opacity: 0,
        transition: "opacity 0.35s ease-out",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn("relative rounded-2xl will-change-transform transform-gpu", className)}
      {...props}
    >
      {/* Specular Glare Overlay */}
      {glare && isInteractive && (
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl overflow-hidden will-change-[opacity,background]"
          style={glareStyle}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
}

export default TiltCard;
