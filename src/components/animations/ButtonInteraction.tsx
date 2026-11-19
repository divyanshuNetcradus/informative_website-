"use client";

import { motion, HTMLMotionProps } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import React from "react";

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
}

export function AnimatedButton({
  children,
  className,
  variant = "primary",
  ...props
}: AnimatedButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-zinc-800 text-white hover:bg-zinc-700",
    outline: "border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    ghost: "text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800",
  };

  if (shouldReduceMotion) {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium rounded-lg px-4 py-2 text-sm transition-colors disabled:opacity-50",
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
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-lg px-4 py-2 text-sm transition-colors disabled:opacity-50 select-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
