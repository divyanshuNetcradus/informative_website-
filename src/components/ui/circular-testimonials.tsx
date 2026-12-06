"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface Testimonial {
  headline?: string;
  quote: string;
  name: string;
  designation?: string;
  src: string;
}

export interface CircularTestimonialsColors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}

export interface CircularTestimonialsFontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}

export interface CircularTestimonialsProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  colors?: CircularTestimonialsColors;
  fontSizes?: CircularTestimonialsFontSizes;
  className?: string;
  ariaLabel?: string;
}

function calculateGap(width: number): number {
  if (width < 310) {
    return Math.max(28, Math.round(width * 0.12));
  }
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) {
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  }
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
  className,
  ariaLabel = "Testimonials",
}: CircularTestimonialsProps) => {
  const shouldReduceMotion = useReducedMotion();

  // Color & font config
  const colorName = colors.name ?? "#000000";
  const colorDesignation = colors.designation ?? "#6b7280";
  const colorTestimony = colors.testimony ?? "#4b5563";
  const colorArrowBg = colors.arrowBackground ?? "#141414";
  const colorArrowFg = colors.arrowForeground ?? "#f1f1f7";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#00a6fb";
  const fontSizeName = fontSizes.name ?? "1.5rem";
  const fontSizeDesignation = fontSizes.designation ?? "0.925rem";
  const fontSizeQuote = fontSizes.quote ?? "1.125rem";

  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonialsLength = testimonials.length;
  const safeActiveIndex =
    testimonialsLength > 0 ? activeIndex % testimonialsLength : 0;
  const activeTestimonial = useMemo(
    () => (testimonialsLength > 0 ? testimonials[safeActiveIndex] : null),
    [safeActiveIndex, testimonials, testimonialsLength]
  );

  // Responsive gap calculation via ResizeObserver
  useEffect(() => {
    const el = imageContainerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clearAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
      autoplayIntervalRef.current = null;
    }
  }, []);

  // Autoplay (disabled when reduced motion is preferred or user is hovering/focusing)
  useEffect(() => {
    if (
      !autoplay ||
      shouldReduceMotion ||
      isInteractionPaused ||
      testimonialsLength <= 1
    ) {
      clearAutoplay();
      return;
    }

    autoplayIntervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    }, 5000);

    return clearAutoplay;
  }, [
    autoplay,
    shouldReduceMotion,
    isInteractionPaused,
    testimonialsLength,
    clearAutoplay,
  ]);

  const handleNext = useCallback(() => {
    if (testimonialsLength <= 1) return;
    clearAutoplay();
    const next = (safeActiveIndex + 1) % testimonialsLength;
    setActiveIndex(next);
    const item = testimonials[next];
    if (item) {
      setLiveAnnouncement(
        `Testimonial ${next + 1} of ${testimonialsLength}: ${item.name}`
      );
    }
  }, [clearAutoplay, safeActiveIndex, testimonials, testimonialsLength]);

  const handlePrev = useCallback(() => {
    if (testimonialsLength <= 1) return;
    clearAutoplay();
    const next = (safeActiveIndex - 1 + testimonialsLength) % testimonialsLength;
    setActiveIndex(next);
    const item = testimonials[next];
    if (item) {
      setLiveAnnouncement(
        `Testimonial ${next + 1} of ${testimonialsLength}: ${item.name}`
      );
    }
  }, [clearAutoplay, safeActiveIndex, testimonials, testimonialsLength]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    },
    [handleNext, handlePrev]
  );

  // Compute transforms for each image (show 3 stacked: left, center, right)
  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === safeActiveIndex;
    const isLeft =
      testimonialsLength > 1 &&
      (safeActiveIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight =
      testimonialsLength > 2 &&
      (safeActiveIndex + 1) % testimonialsLength === index;

    const transition = shouldReduceMotion
      ? "none"
      : "all 0.8s cubic-bezier(.4,2,.3,1)";

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: "none",
        transition,
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition,
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition,
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition,
    };
  }

  if (!activeTestimonial) {
    return null;
  }

  const quoteVariants = shouldReduceMotion
    ? {
        initial: { opacity: 1, y: 0 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
      };

  const words = activeTestimonial.quote.split(" ");

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteractionPaused(true)}
      onMouseLeave={() => setIsInteractionPaused(false)}
      onFocusCapture={() => setIsInteractionPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsInteractionPaused(false);
        }
      }}
      className={cn("w-full max-w-[56rem] px-6 pb-6 pt-14 sm:px-10 sm:pb-8 sm:pt-16", className)}
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-20">
        {/* Stacked 3D Image Deck */}
        <div
          ref={imageContainerRef}
          className="relative mx-auto aspect-square w-full max-w-[20rem] self-center sm:max-w-[24rem]"
          style={{ perspective: "1000px" }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.src}-${index}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonialsLength}: ${testimonial.name}`}
              aria-hidden={index !== safeActiveIndex}
              className="absolute inset-0 h-full w-full"
              style={getImageStyle(index)}
            >
              <div className="testimonial-image-wrapper flex h-full w-full items-center justify-center overflow-hidden rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.src}
                  alt={testimonial.name}
                  data-index={index}
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Content & Controls */}
        <div className="flex h-full flex-col justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={safeActiveIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
            >
              <h3
                className={cn(
                  "font-bold",
                  activeTestimonial.designation ? "mb-1" : "mb-3 sm:mb-4"
                )}
                style={{ color: colorName, fontSize: fontSizeName }}
              >
                {activeTestimonial.name}
              </h3>
              {activeTestimonial.designation && (
                <p
                  className="mb-3 sm:mb-4"
                  style={{
                    color: colorDesignation,
                    fontSize: fontSizeDesignation,
                  }}
                >
                  {activeTestimonial.designation}
                </p>
              )}
              {activeTestimonial.headline && (
                <p
                  className="mb-3 font-semibold leading-snug"
                  style={{ color: colorName, fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)" }}
                >
                  {activeTestimonial.headline}
                </p>
              )}
              <motion.p
                className="leading-[1.6] sm:leading-[1.65]"
                style={{ color: colorTestimony, fontSize: fontSizeQuote }}
              >
                {words.map((word, i) =>
                  shouldReduceMotion ? (
                    <span key={i} className="inline-block">
                      {word}&nbsp;
                    </span>
                  ) : (
                    <motion.span
                      key={i}
                      initial={{
                        filter: "blur(10px)",
                        opacity: 0,
                        y: 5,
                      }}
                      animate={{
                        filter: "blur(0px)",
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.22,
                        ease: "easeInOut",
                        delay: 0.025 * i,
                      }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  )
                )}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-6 pt-2">
            <button
              type="button"
              onClick={handlePrev}
              style={{
                backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                color: colorArrowFg,
              }}
              onMouseEnter={() => setHoverPrev(true)}
              onMouseLeave={() => setHoverPrev(false)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 touch-manipulation cursor-pointer items-center justify-center rounded-full border-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700]"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              style={{
                backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                color: colorArrowFg,
              }}
              onMouseEnter={() => setHoverNext(true)}
              onMouseLeave={() => setHoverNext(false)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 touch-manipulation cursor-pointer items-center justify-center rounded-full border-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700]"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Polite screen reader announcement on user-initiated slide change */}
      <p className="sr-only" role="status" aria-live="polite">
        {liveAnnouncement}
      </p>
    </section>
  );
};

export default CircularTestimonials;
