"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface HeadingRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "div";
  delay?: number;
  highlightWords?: string[];
  highlightClass?: string;
}

export function HeadingReveal({
  text,
  className,
  as: Component = "h2",
  delay = 0,
  highlightWords = [],
  highlightClass = "text-[#FF7700]",
}: HeadingRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <Component className={className}>
        {text}
      </Component>
    );
  }

  const words = text.split(" ");

  return (
    <Component className={cn("inline-block overflow-hidden", className)}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-12%" }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.05,
              delayChildren: delay,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, i) => {
          const isHighlighted = highlightWords.some(
            (hw) => hw.toLowerCase() === word.replace(/[^\w]/g, "").toLowerCase()
          );

          return (
            <span
              key={i}
              className="inline-block overflow-hidden pb-1 mr-[0.25em] last:mr-0 align-top"
            >
              <motion.span
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                className={cn("inline-block", isHighlighted && highlightClass)}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Component>
  );
}

export default HeadingReveal;
