"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface BrandStoryCard {
  id: string;
  title: string;
  description: string;
  label: string;
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

const BRAND_STORY_CARDS: BrandStoryCard[] = [
  {
    id: "our-philosophy",
    title: "Netcradus is like an Aeroplane.",
    description:
      "Multiple systems working together to keep your digital world secure and moving forward.",
    label: "OUR PHILOSOPHY",
    href: "/about",
    ctaLabel: "Read Our Philosophy",
    image: "/images/brand-story/aeroplane.jpg",
    imageAlt:
      "Commercial aeroplane soaring above sunlit clouds illustrating synchronized resilience",
    imagePosition: "object-[50%_62%]",
  },
  {
    id: "our-approach",
    title: "Netcradus is like a Self-Driving Car.",
    description:
      "Intelligent detection and automated responses that help you stay ahead of threats.",
    label: "OUR APPROACH",
    href: "/solutions",
    ctaLabel: "Explore Our Approach",
    image: "/images/brand-story/self-driving-car.jpg",
    imageAlt:
      "Autonomous self-driving vehicle displaying real-time threat detection telemetry",
    imagePosition: "object-center",
  },
  {
    id: "our-vision",
    title: "Netcradus is like the Human Immune System.",
    description:
      "Recognise threats early, respond intelligently and build lasting digital resilience.",
    label: "OUR VISION",
    href: "/contact",
    ctaLabel: "Discover Our Vision",
    image: "/images/brand-story/human-immune-system.jpg",
    imageAlt:
      "Human immune defense cells identifying and neutralising pathogens proactively",
    imagePosition: "object-center",
  },
];

interface BrandStoryCardItemProps {
  card: BrandStoryCard;
  index: number;
  shouldReduceMotion: boolean;
}

function BrandStoryCardItem({
  card,
  index,
  shouldReduceMotion,
}: BrandStoryCardItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });
  const visible = shouldReduceMotion || isInView;
  const baseDelayMs = shouldReduceMotion ? 0 : index * 80;

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <Link
        href={card.href}
        aria-label={`${card.label}: ${card.title} — ${card.ctaLabel}`}
        className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF7700]"
      >
        <article className="flex h-full min-h-[396px] flex-col overflow-hidden rounded-2xl border border-[#E3E7EC] bg-white shadow-[0_6px_22px_rgba(17,19,24,0.06)] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(17,19,24,0.12)] md:min-h-[416px] lg:h-[424px]">
          {/* Top Image (~55-60% of card height) */}
          <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#111318] sm:h-[242px] lg:h-[256px]">
            <Image
              src={card.image}
              alt={card.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className={cn(
                "object-cover",
                card.imagePosition ?? "object-center",
                !shouldReduceMotion &&
                  "transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              )}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#111318]/30 to-transparent"
            />
          </div>

          {/* Overlapping Compact Grey Content Panel */}
          <div className="relative z-10 mx-3 mb-3 -mt-5 flex flex-1 flex-col justify-between rounded-xl border border-[#D1D5DB] bg-[#E5E7EB] px-4 py-3.5 shadow-[0_6px_20px_rgba(17,19,24,0.08)] transition-shadow duration-300 group-hover:shadow-[0_10px_24px_rgba(17,19,24,0.12)] sm:px-5 sm:py-4">
            <div className="min-w-0">
              <div
                data-visible={visible ? "true" : "false"}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { animationDelay: `${baseDelayMs + 90}ms` }
                }
                className="brand-story-reveal"
              >
                <h3 className="brand-story-hover-title text-[16px] font-bold leading-[1.28] tracking-[-0.015em] text-[#111318] sm:text-[17px]">
                  {card.title}
                </h3>
              </div>

              <div
                data-visible={visible ? "true" : "false"}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { animationDelay: `${baseDelayMs + 165}ms` }
                }
                className="brand-story-reveal"
              >
                <p className="brand-story-hover-desc mt-1.5 text-[12.5px] font-normal leading-[1.45] text-[#374151] sm:text-[13px]">
                  {card.description}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F2937]">
                {card.label}
              </span>

              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FF7700] text-white transition-colors duration-200 group-hover:bg-[#E96800]"
              >
                <ArrowRight
                  className={cn(
                    "h-3.5 w-3.5",
                    !shouldReduceMotion &&
                      "transition-transform duration-200 group-hover:translate-x-0.5"
                  )}
                />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

export interface NetcradusBrandStoryProps {
  className?: string;
}

export function NetcradusBrandStory({ className }: NetcradusBrandStoryProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="netcradus-perspective-heading"
      className={cn(
        "w-full border-t border-[#E3E7EC] bg-[#F7F8FA] py-14 sm:py-16 lg:py-20",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-9 max-w-2xl space-y-2.5 sm:mb-11">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
            THE NETCRADUS PERSPECTIVE
          </p>
          <h2
            id="netcradus-perspective-heading"
            className="text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl lg:text-[34px]"
          >
            Cybersecurity, Explained Differently.
          </h2>
          <p className="text-sm leading-relaxed text-[#626A75] sm:text-base">
            Three powerful ideas that define how Netcradus approaches digital
            security.
          </p>
        </div>

        {/* Three Compact Brand Story Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {BRAND_STORY_CARDS.map((card, index) => (
            <BrandStoryCardItem
              key={card.id}
              card={card}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default NetcradusBrandStory;
