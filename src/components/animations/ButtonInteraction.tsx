"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import React from "react";

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
}

export function AnimatedButton({
  children,
  className,
  variant = "primary",
  ...props
}: AnimatedButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const variantStyles = {
    primary:
      "bg-[#FF7700] text-white hover:bg-[#E96800] shadow-sm hover:shadow-md font-semibold border border-transparent",
    secondary:
      "bg-white text-[#17191D] border border-[#E3E7EC] hover:bg-[#F7F8FA] hover:shadow-xs font-medium",
    outline:
      "border border-[#E3E7EC] text-[#17191D] hover:bg-[#F7F8FA] font-medium",
    ghost:
      "text-[#626A75] hover:text-[#17191D] hover:bg-[#EEF1F4] font-medium",
    dark:
      "bg-[#111318] text-white border border-[#232833] hover:bg-[#1B2027] hover:shadow-md font-medium shadow-sm",
  };

  if (shouldReduceMotion) {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium rounded-xl px-4 py-2 text-sm transition-colors disabled:opacity-50 select-none cursor-pointer",
          variantStyles[variant],
          className
        )}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.018, y: -1 }}
      whileTap={{ scale: 0.982, y: 0 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-xl px-4.5 py-2.5 text-sm transition-colors disabled:opacity-50 select-none cursor-pointer transform-gpu",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default AnimatedButton;
