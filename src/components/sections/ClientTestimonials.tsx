"use client";

import React, { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import {
  CircularTestimonials,
  type Testimonial,
} from "@/components/ui/circular-testimonials";

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Netcradus has transformed the way we manage cybersecurity. Their proactive SIEM monitoring, robust cloud security, and rapid incident response give us the confidence to protect our customer data and keep our business running securely.",
    name: "Online Pantry",
    designation: "Founder, Online Pantry",
    src: "/images/testimonials/online-pantry.jpg",
  },
  {
    quote:
      "Netcradus has elevated our cybersecurity strategy with intelligent threat monitoring, proactive risk management, and swift incident response. Their expertise and commitment to security have given us greater confidence in protecting our digital assets.",
    name: "CyberHaxs",
    designation: "Founder, CyberHaxs",
    src: "/images/testimonials/cyberhaxs.jpg",
  },
  // Editable placeholder — replace with verified Sawariya Dairy testimonial when available
  {
    quote:
      "Client testimonial description for Sawariya Dairy will be updated here once confirmed by the partner team.",
    name: "Sawariya Dairy",
    designation: "Client / Business Partner",
    src: "/images/testimonials/sawariya-dairy.jpg",
  },
  // Editable placeholder — replace with verified Richik Ayurveda testimonial when available
  {
    quote:
      "Client testimonial description for Richik Ayurveda will be updated here once confirmed by the partner team.",
    name: "Richik Ayurveda",
    designation: "Client / Business Partner",
    src: "/images/testimonials/richik-ayurveda.jpg",
  },
  {
    quote:
      "Netcradus strengthened our cybersecurity with 24/7 SOC monitoring, proactive threat detection, and continuous vulnerability management. Their expert team delivers reliable, enterprise-grade protection with exceptional responsiveness.",
    name: "Oouraa Smart AI",
    designation: "Founder, Oouraa",
    src: "/images/testimonials/oouraa.jpg",
  },
  {
    quote:
      "Netcradus has been a reliable technology and cybersecurity partner for Well Ayurveda. Their proactive security solutions, expert guidance, and responsive support have helped us strengthen our digital infrastructure and operate with greater confidence.",
    name: "Well Ayurveda",
    designation: "Founder, Well Ayurveda",
    src: "/images/testimonials/well-ayurveda.jpg",
  },
  {
    quote:
      "Working with Netcradus has given us greater confidence in our digital security. Their team has been supportive, quick to address our concerns, and proactive in helping us protect our systems and business data.",
    name: "Vastraalane",
    designation: "Founder, Vastraalane",
    src: "/images/testimonials/vastraalane.jpg",
  },
  {
    quote:
      "As our operations grew online, keeping customer orders and daily records safe became a real priority. The Netcradus team stepped in like an extension of our own—clear, approachable, and always watching out for our systems so we can focus on serving our customers.",
    name: "Sawariya Dairy",
    designation: "Founder, Sawariya Dairy",
    src: "/images/testimonials/sawariya.jpg",
  },
];

export function ClientTestimonials() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
      id="client-testimonials"
      aria-label="Client Testimonials"
      className="relative w-full overflow-x-clip border-t border-b border-[#e5e7eb] bg-[#f7f7fa] py-24 text-[#0a0a0a] sm:py-32 lg:py-36"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── 1. Section Header ── */}
        <div ref={headlineRef} className="mb-10 max-w-3xl sm:mb-14">
          <div className="headline-line mb-7 inline-flex select-none items-center gap-2 rounded-full border border-[#e3e7ec] bg-white px-3.5 py-1.5 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00A6FB]" />
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#454545]">
              Testimonials
            </span>
          </div>

          <h2 className="font-serif text-[22px] font-normal leading-[1.2] tracking-tight text-[#0a0a0a] sm:text-4xl sm:leading-[1.14] md:text-5xl lg:text-[50px]">
            <span className="headline-line block">
              Trusted by Industry Leaders
            </span>
            <span className="headline-line block text-[#171717]">
              Worldwide
            </span>
          </h2>
        </div>

        {/* ── 2. Interactive Circular Testimonials ── */}
        <div className="flex justify-center">
          <CircularTestimonials
            testimonials={TESTIMONIALS}
            autoplay={true}
            colors={{
              name: "#0a0a0a",
              designation: "#454545",
              testimony: "#171717",
              arrowBackground: "#141414",
              arrowForeground: "#f1f1f7",
              arrowHoverBackground: "#00A6FB",
            }}
            fontSizes={{
              name: "28px",
              designation: "20px",
              quote: "20px",
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default ClientTestimonials;
