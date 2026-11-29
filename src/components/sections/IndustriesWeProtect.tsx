"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  ArrowRight,
  Shield,
  Activity,
  Layers,
  Sparkles,
} from "lucide-react";

interface IndustryItem {
  number: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  gridClass: string;
  aspectClass: string;
  isFeatured?: boolean;
}

const INDUSTRIES: IndustryItem[] = [
  {
    number: "01",
    title: "Banking & Finance",
    tag: "FINANCIAL RESILIENCE",
    description:
      "Zero-latency transaction integrity, SWIFT messaging resilience, and quantum-ready encryption for high-frequency financial ecosystems.",
    image: "/images/industries/01-banking-finance.webp",
    gridClass: "lg:col-span-7 lg:row-span-2",
    aspectClass: "min-h-[340px] md:min-h-[300px] lg:min-h-[620px]",
    isFeatured: true,
  },
  {
    number: "02",
    title: "Healthcare",
    tag: "CLINICAL TELEMETRY",
    description:
      "IoMT telemetry protection, HIPAA-compliant patient data shielding, and uninterrupted clinical device defense.",
    image: "/images/industries/02-healthcare.webp",
    gridClass: "lg:col-span-5",
    aspectClass: "min-h-[280px] md:min-h-[300px] lg:min-h-[295px]",
  },
  {
    number: "03",
    title: "Manufacturing",
    tag: "OT / SCADA AIR-GAP",
    description:
      "OT/ICS air-gap monitoring, SCADA protocol inspection, and resilient shop-floor robotics containment against sabotage.",
    image: "/images/industries/03-manufacturing.webp",
    gridClass: "lg:col-span-5",
    aspectClass: "min-h-[280px] md:min-h-[300px] lg:min-h-[295px]",
  },
  {
    number: "04",
    title: "Technology & SaaS",
    tag: "CLOUD INTEGRITY",
    description:
      "Multi-tenant cloud workload isolation, CI/CD pipeline integrity, and automated API abuse mitigation.",
    image: "/images/industries/04-technology-saas.webp",
    gridClass: "lg:col-span-4",
    aspectClass: "min-h-[360px] sm:min-h-[420px]",
  },
  {
    number: "05",
    title: "Aviation & Transport",
    tag: "AVIONICS DEFENCE",
    description:
      "Avionics network segmentation, air traffic telemetry resilience, and global fleet logistics shielding.",
    image: "/images/industries/05-aviation-transport.webp",
    gridClass: "lg:col-span-4",
    aspectClass: "min-h-[360px] sm:min-h-[420px]",
  },
  {
    number: "06",
    title: "Energy & Utilities",
    tag: "CRITICAL INFRASTRUCTURE",
    description:
      "Critical national infrastructure protection, power grid telemetry defense, and sub-second substation failover.",
    image: "/images/industries/06-energy-utilities.webp",
    gridClass: "lg:col-span-4",
    aspectClass: "min-h-[360px] sm:min-h-[420px]",
  },
  {
    number: "07",
    title: "Government & Public Sector",
    tag: "SOVEREIGN SHIELD",
    description:
      "Sovereign data boundary governance, nation-state adversary deterrence, and citizen service uptime assurance.",
    image: "/images/industries/07-government-public-sector.webp",
    gridClass: "lg:col-span-3",
    aspectClass: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    number: "08",
    title: "Retail & E-commerce",
    tag: "TRANSACTION SECURITY",
    description:
      "High-volume fraud mitigation, omnichannel payment tokenization, and peak traffic resilience during critical events.",
    image: "/images/industries/08-retail-ecommerce.webp",
    gridClass: "lg:col-span-3",
    aspectClass: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    number: "09",
    title: "Telecommunications",
    tag: "5G CORE SLICING",
    description:
      "5G core slice security, carrier-grade BGP routing protection, and distributed edge infrastructure hardening.",
    image: "/images/industries/09-telecommunications.webp",
    gridClass: "lg:col-span-3",
    aspectClass: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    number: "10",
    title: "Insurance",
    tag: "ACTUARIAL DATA",
    description:
      "Actuarial data confidentiality, automated claims ledger security, and cyber catastrophe risk posture analytics.",
    image: "/images/industries/10-insurance.webp",
    gridClass: "lg:col-span-3",
    aspectClass: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    number: "11",
    title: "Education",
    tag: "RESEARCH & IDENTITY",
    description:
      "Campus-wide IoT defense, academic IP research protection, and secure hybrid student identity governance.",
    image: "/images/industries/11-education.webp",
    gridClass: "lg:col-span-6",
    aspectClass: "min-h-[320px] sm:min-h-[380px]",
  },
  {
    number: "12",
    title: "Smart Infrastructure",
    tag: "MUNICIPAL IOT MESH",
    description:
      "Municipal sensor mesh security, connected transit routing defense, and smart grid operational continuity.",
    image: "/images/industries/12-smart-infrastructure.webp",
    gridClass: "lg:col-span-6",
    aspectClass: "min-h-[320px] sm:min-h-[380px]",
  },
];

export function IndustriesWeProtect() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // GSAP Heading Entrance Animation
  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    registerGsapPlugins();

    const el = headlineRef.current;
    const lines = el.querySelectorAll(".headline-line");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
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
      id="industries-we-protect"
      aria-label="Industries We Protect"
      className="relative w-full bg-[#E9E2D5] text-[#171717] py-20 sm:py-28 lg:py-36 overflow-hidden border-t border-b border-[#B8B5AE]"
    >
      {/* Editorial Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #B8B5AE 1px, transparent 1px), linear-gradient(to bottom, #B8B5AE 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── 1. Section Intro Header ── */}
        <div ref={headlineRef} className="mb-14 sm:mb-20 max-w-4xl">
          {/* Eyebrow */}
          <div className="headline-line inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#171717]/8 border border-[#171717]/15 text-[#171717] text-xs font-mono font-bold tracking-[0.22em] uppercase mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F07832]" />
            <span>05 / INDUSTRIES WE PROTECT</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-1">
            <h2 className="headline-line text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#171717] leading-[1.08]">
              Every Industry.
            </h2>
            <h2 className="headline-line text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#343434] leading-[1.08]">
              Every Threat.
            </h2>
            <h2 className="headline-line text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F07832] leading-[1.08]">
              One Intelligent Defence.
            </h2>
          </div>

          {/* Accent Line */}
          <div className="headline-line mt-6 h-[2px] w-20 bg-[#F07832]" />

          {/* Supporting Text */}
          <p className="headline-line mt-6 text-base sm:text-lg md:text-xl text-[#343434] leading-relaxed font-normal max-w-2xl">
            From critical infrastructure to global enterprises, Netcradus protects the digital ecosystems that keep the world moving.
          </p>
        </div>

        {/* ── 2. Asymmetric Editorial Image Gallery Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={industry.number}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : 0.05 * idx,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#B8B5AE]/70 bg-[#171717] shadow-sm hover:shadow-xl transition-all duration-500",
                industry.gridClass,
                industry.aspectClass
              )}
            >
              {/* Background Industry Image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <Image
                  src={industry.image}
                  alt={`Netcradus Cybersecurity for ${industry.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={90}
                  className="object-cover object-center select-none transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Multi-Stop Vignette Overlay for Readability */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/55 to-[#171717]/20 transition-opacity duration-300 group-hover:opacity-90"
                  aria-hidden="true"
                />

                {/* Orange Hover Glow Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F07832] via-[#F07832]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />
              </div>

              {/* Card Content Overlay */}
              <div className="relative z-10 h-full w-full p-6 sm:p-7 lg:p-8 flex flex-col justify-between text-white">
                {/* Top Row: Number + Tag Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#F07832]">
                      {industry.number}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90">
                      {industry.tag}
                    </span>
                  </div>

                  {industry.isFeatured && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#F07832]/25 border border-[#F07832]/60 text-[#F07832]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F07832] animate-pulse" />
                      FLAGSHIP DEFENCE
                    </span>
                  )}
                </div>

                {/* Bottom Row: Title + Description + Action Arrow */}
                <div>
                  <div className="flex items-end justify-between gap-4 mb-2">
                    <h3
                      className={cn(
                        "font-bold text-white tracking-tight transition-transform duration-300 group-hover:translate-x-1",
                        industry.isFeatured
                          ? "text-2xl sm:text-3xl lg:text-4xl"
                          : "text-xl sm:text-2xl"
                      )}
                    >
                      {industry.title}
                    </h3>

                    <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/80 group-hover:bg-[#F07832] group-hover:border-[#F07832] group-hover:text-white transition-all duration-300 flex-shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <p
                    className={cn(
                      "text-white/80 leading-relaxed font-normal",
                      industry.isFeatured
                        ? "text-sm sm:text-base max-w-xl"
                        : "text-xs sm:text-sm line-clamp-2 sm:line-clamp-3"
                    )}
                  >
                    {industry.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── 3. Section Closing Statement & CTA ── */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-[#B8B5AE] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold text-[#F07832] uppercase tracking-wider block mb-1">
              CONTINUOUS RESILIENCE
            </span>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              Your Industry. Our Intelligence. Continuous Protection.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#171717] text-white hover:bg-[#F07832] transition-colors text-sm font-semibold shadow-sm group select-none flex-shrink-0"
          >
            <span>Explore Netcradus Solutions</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default IndustriesWeProtect;
