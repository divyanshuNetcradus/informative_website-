"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  offsetClass: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Pauline has a rare ability to combine sharp aesthetics with a deep understanding of what is truly at stake for her clients. Her work creates not just a wow effect for the audience, but delivers real efficiency in visual communication that makes a lasting impact",
    name: "Frédéric G.",
    role: "Management Professor & Business Coach",
    avatar: "/images/testimonials/frederic.webp",
    offsetClass: "lg:translate-y-12",
  },
  {
    quote:
      "Beautiful, harmonious, and very well executed. Pauline delivered a presentation that was both visually strong and easy to navigate, with every detail thoughtfully considered. Her professionalism throughout the process made it a seamless experience. I'm keeping her contact for next time",
    name: "Hugo A.",
    role: "Film Editor & Content Creator",
    avatar: "/images/testimonials/hugo.webp",
    offsetClass: "lg:translate-y-0",
  },
  {
    quote:
      "Pauline went far beyond what I expected. Her response was incredibly thorough, her approach was clearly differentiated, and her motivation was contagious. This is exactly the kind of energy I look for in every collaboration. A definite yes from my side",
    name: "David M.",
    role: "Tech Consultant & Project Director",
    avatar: "/images/testimonials/david.webp",
    offsetClass: "lg:translate-y-8",
  },
  {
    quote:
      "Working with Pauline was an absolute joy. She picks up on exactly what you need, both visually and in terms of content, incredibly fast. Delegating to her means being fully confident that the result will be outstanding, the kind of result we simply couldn't have achieved on our own",
    name: "Alexandra M.",
    role: "Event Agency Founder",
    avatar: "/images/testimonials/alexandra.webp",
    offsetClass: "lg:translate-y-0",
  },
];

export function ClientTestimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, margin: "-60px" });

  // GSAP Heading Reveal Animation
  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    registerGsapPlugins();

    const el = headlineRef.current;
    const lines = el.querySelectorAll(".headline-line");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      id="client-testimonials"
      aria-label="Client Testimonials"
      className="relative w-full bg-[#111215] text-white py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-b border-[#1E2026]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── 1. Section Header ── */}
        <div ref={headlineRef} className="mb-14 sm:mb-20 max-w-3xl">
          {/* Eyebrow Badge Pill (Matches reference [ S ] [ 5 ] Testimonials) */}
          <div className="headline-line inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1C22] border border-[#2B2D35] mb-7 select-none">
            <span className="w-5 h-5 rounded flex items-center justify-center bg-[#252830] text-[10.5px] font-mono font-bold text-white/90">
              S
            </span>
            <span className="w-5 h-5 rounded flex items-center justify-center bg-[#252830] text-[10.5px] font-mono font-bold text-[#FF7700]">
              6
            </span>
            <span className="text-xs font-sans text-[#8E929E] tracking-normal pl-1 pr-1 font-medium">
              Testimonials
            </span>
          </div>

          {/* Large Editorial Serif Headline */}
          <h2 className="text-[22px] sm:text-4xl md:text-5xl lg:text-[50px] font-serif font-normal text-[#F4F4F6] leading-[1.2] sm:leading-[1.14] tracking-tight">
            <span className="headline-line block">
              A few words from people who slept
            </span>
            <span className="headline-line block text-white/90">
              well the night before the deadline
            </span>
          </h2>
        </div>

        {/* ── 2. Testimonials Grid (Staggered 4-Column Layout) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch pb-12">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : 0.08 * idx,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "group relative rounded-2xl bg-[#17181D] border border-[#24262D] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#FF7700]/30 hover:bg-[#1B1C22] hover:-translate-y-1 shadow-sm",
                item.offsetClass
              )}
            >
              <div>
                {/* Oversized Editorial Quotation Mark */}
                <div className="mb-5 select-none" aria-hidden="true">
                  <svg
                    className="w-7 h-7 text-[#4F5462] group-hover:text-[#FF7700]/70 transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.202-4.595 3.518-4.595 5.378.334-.176.793-.284 1.332-.284 2.14 0 3.84 1.587 3.84 3.738 0 2.213-1.688 3.967-3.84 3.967-1.123 0-1.748-.358-2.077-.679zm10.5 0C14.053 16.227 13.5 15 13.5 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.202-4.595 3.518-4.595 5.378.334-.176.793-.284 1.332-.284 2.14 0 3.84 1.587 3.84 3.738 0 2.213-1.688 3.967-3.84 3.967-1.123 0-1.748-.358-2.077-.679z" />
                  </svg>
                </div>

                {/* Testimonial Quote Text */}
                <p className="text-[#C7C9D2] text-[13.5px] sm:text-sm leading-[1.68] font-normal mb-8">
                  {item.quote}
                </p>
              </div>

              {/* Author Row (No divider line, matching reference composition) */}
              <div className="flex items-center gap-3.5 pt-2">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2D3037] flex-shrink-0 bg-[#22242A]">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="font-semibold text-white text-[13.5px] tracking-tight block">
                    {item.name}
                  </span>
                  <span className="text-[11.5px] text-[#7E8492] mt-0.5 font-normal leading-tight block">
                    {item.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientTestimonials;
