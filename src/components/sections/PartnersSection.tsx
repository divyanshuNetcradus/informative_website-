"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface Partner {
  id: string;
  name: string;
  logo: string;
  category: string;
  maxHeightClass?: string;
  extraImgClass?: string;
}

const PARTNERS: Partner[] = [
  {
    id: "cato-networks",
    name: "Cato Networks",
    logo: "/images/partners/cato-networks.png",
    category: "Cloud SASE & Network Security",
    maxHeightClass: "max-h-11 sm:max-h-12",
  },
  {
    id: "couraa",
    name: "Couraa",
    logo: "/images/partners/couraa.png",
    category: "Autonomous Cyber Immune Systems",
    maxHeightClass: "max-h-11 sm:max-h-12",
    extraImgClass: "drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]",
  },
  {
    id: "invicti",
    name: "Invicti",
    logo: "/images/partners/invicti.png",
    category: "Dynamic Application Security Testing",
    maxHeightClass: "max-h-10 sm:max-h-11",
  },
  {
    id: "kaspersky",
    name: "Kaspersky",
    logo: "/images/partners/kaspersky.png",
    category: "Endpoint & Threat Intelligence",
    maxHeightClass: "max-h-8 sm:max-h-9",
  },
  {
    id: "delta",
    name: "Delta",
    logo: "/images/partners/delta.png",
    category: "Infrastructure Security & Power Systems",
    maxHeightClass: "max-h-12 sm:max-h-14",
  },
  {
    id: "razorpay",
    name: "Razorpay",
    logo: "/images/partners/razorpay.png",
    category: "Fintech & Payment Gateway Security",
    maxHeightClass: "max-h-8 sm:max-h-9",
  },
  {
    id: "anydesk",
    name: "AnyDesk",
    logo: "/images/partners/anydesk.png",
    category: "Secure Remote Access & Support",
    maxHeightClass: "max-h-8 sm:max-h-9",
  },
  {
    id: "zapier",
    name: "Zapier",
    logo: "/images/partners/zapier.png",
    category: "Workflow Automation & API Integration",
    maxHeightClass: "max-h-9 sm:max-h-10",
  },
  {
    id: "kratikal",
    name: "Kratikal",
    logo: "/images/partners/kratikal.png",
    category: "Cyber Attack Simulation & VAPT",
    maxHeightClass: "max-h-10 sm:max-h-11",
  },
  {
    id: "motadata",
    name: "Motadata",
    logo: "/images/partners/motadata.png",
    category: "AIOps & Network Observability",
    maxHeightClass: "max-h-11 sm:max-h-12",
  },
  {
    id: "savex",
    name: "Savex Technologies",
    logo: "/images/partners/savex.png",
    category: "Enterprise ICT & Solutions Distribution",
    maxHeightClass: "max-h-9 sm:max-h-10",
  },
  {
    id: "online-pantry",
    name: "Online Pantry",
    logo: "/images/partners/online-pantry.png",
    category: "Digital Commerce Ecosystems",
    maxHeightClass: "max-h-14 sm:max-h-16",
  },
  {
    id: "rishichik",
    name: "Rishichik Ayurveda",
    logo: "/images/partners/rishichik.png",
    category: "HealthTech & Enterprise Wellness",
    maxHeightClass: "max-h-12 sm:max-h-14",
  },
];

export function PartnersSection() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !headerRef.current) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        headerRef.current!.querySelectorAll(".gsap-reveal"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Partner logo wall staggered reveal
      const cards = containerRef.current?.querySelectorAll(".partner-card-reveal");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // First 12 partners for the 3 complete rows of 4
  const gridPartners = PARTNERS.slice(0, 12);
  // 13th partner to center symmetrically in the final row
  const centeredPartner = PARTNERS[12];

  return (
    <section
      ref={containerRef}
      id="partners"
      aria-label="Strategic Partners"
      className="relative w-full bg-[#0E1318] text-white py-20 sm:py-28 lg:py-32 overflow-hidden border-t border-b border-[#1E252D]"
    >
      {/* ── Background Cyber Mesh & Wave Atmosphere (Matching Design Reference) ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(240, 120, 50, 0.08) 0%, rgba(13, 27, 34, 0.4) 40%, rgba(14, 19, 24, 1) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Cyber Wave Contour Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 50%, rgba(0, 180, 160, 0.15) 0%, transparent 50%), radial-gradient(circle at 0% 80%, rgba(255, 119, 0, 0.12) 0%, transparent 45%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── 1. Top Section Header with Decorative Dot Matrix (Exact Design Reference Homage) ── */}
        <div ref={headerRef} className="relative mb-16 sm:mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#1E252D]/80">
            {/* Left Title & Eyebrow */}
            <div className="max-w-2xl">
              {/* Badge Pill */}
              <div className="gsap-reveal inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#181E25] border border-[#262F3A] mb-5 select-none">
                <span className="w-5 h-5 rounded flex items-center justify-center bg-[#202832] text-[10.5px] font-mono font-bold text-white/90">
                  N
                </span>
                <span className="w-5 h-5 rounded flex items-center justify-center bg-[#202832] text-[10.5px] font-mono font-bold text-[#FF7700]">
                  07
                </span>
                <span className="text-xs font-sans text-[#8E99A8] tracking-normal pl-1 pr-1 font-medium">
                  Strategic Partners
                </span>
              </div>

              {/* Bold Editorial Section Title */}
              <h2 className="gsap-reveal text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white uppercase font-sans">
                PARTNERS
              </h2>
            </div>

            {/* Right: Decorative Technical Dot Matrix Array (Homage to reference) */}
            <div
              className="gsap-reveal hidden sm:flex items-center gap-3 select-none"
              aria-hidden="true"
            >
              <div className="grid grid-cols-5 gap-2.5 opacity-60">
                {Array.from({ length: 15 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "w-3 h-3 rounded-full transition-colors",
                      i % 4 === 0
                        ? "bg-[#FF7700]/70"
                        : i % 3 === 0
                        ? "bg-[#8E99A8]/40"
                        : "bg-[#252E38]"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Subheading & Strategic Narrative (Adapted from Reference Copy) */}
          <div className="pt-8 max-w-3xl">
            <h3 className="gsap-reveal text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight font-sans">
              PARTNERS
            </h3>
            <p className="gsap-reveal text-[#A4B0BE] text-sm sm:text-base leading-relaxed font-normal">
              To deliver world-class cybersecurity architectures and end-to-end
              digital resilience, Netcradus establishes strategic partnerships
              with leading global technology providers and innovative
              enterprises across critical digital sectors.
            </p>
          </div>
        </div>

        {/* ── 2. Official Logo Wall (Crisp White Rectangular Cards) ── */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7 items-stretch">
          {gridPartners.map((partner) => (
            <div
              key={partner.id}
              className="partner-card-reveal group relative rounded-xl sm:rounded-2xl bg-white border border-white/90 p-5 sm:p-7 h-28 sm:h-32 lg:h-36 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-all duration-300 hover:shadow-[0_16px_36px_rgba(255,119,0,0.15)] hover:border-[#FF7700]/50 hover:-translate-y-1.5 cursor-pointer overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-[#FF7700]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                aria-hidden="true"
              />

              {/* Logo Presentation Container */}
              <div className="relative w-full h-full flex items-center justify-center p-1 sm:p-2">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} - Netcradus Strategic Partner`}
                  width={240}
                  height={80}
                  className={cn(
                    "w-auto object-contain transition-all duration-300 pointer-events-none",
                    partner.maxHeightClass || "max-h-10 sm:max-h-12",
                    "filter grayscale opacity-80 contrast-95 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105",
                    partner.extraImgClass
                  )}
                />
              </div>

              {/* Micro Status Dot in Card Corner (Reveals on Hover) */}
              <span
                className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#FF7700] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
            </div>
          ))}

          {/* ── 3. Centered 13th Card (Balanced Symmetrical Composition) ── */}
          {centeredPartner && (
            <div className="col-span-2 sm:col-span-2 md:col-span-3 lg:col-span-4 flex justify-center pt-1">
              <div className="w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-21px)]">
                <div
                  key={centeredPartner.id}
                  className="partner-card-reveal group relative rounded-xl sm:rounded-2xl bg-white border border-white/90 p-5 sm:p-7 h-28 sm:h-32 lg:h-36 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-all duration-300 hover:shadow-[0_16px_36px_rgba(255,119,0,0.15)] hover:border-[#FF7700]/50 hover:-translate-y-1.5 cursor-pointer overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-tr from-[#FF7700]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative w-full h-full flex items-center justify-center p-1 sm:p-2">
                    <Image
                      src={centeredPartner.logo}
                      alt={`${centeredPartner.name} - Netcradus Strategic Partner`}
                      width={240}
                      height={80}
                      className={cn(
                        "w-auto object-contain transition-all duration-300 pointer-events-none",
                        centeredPartner.maxHeightClass || "max-h-10 sm:max-h-12",
                        "filter grayscale opacity-80 contrast-95 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                      )}
                    />
                  </div>

                  <span
                    className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#FF7700] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;
