"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/animations/SectionReveal";

export function AboutSection() {
  return (
    <section
      className="relative w-full -mt-24 bg-[#080B27] border-y border-[#1A2238] overflow-hidden"
      aria-label="About Netcradus"
    >
      {/* Restrained, soft radial illumination - strictly avoids harsh gradient bands */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(30, 58, 138, 0.22) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 85% 70%, rgba(6, 182, 212, 0.07) 0%, transparent 65%)",
        }}
      />

      {/* Subtle fine architectural mesh lines for depth */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <SectionReveal yOffset={24} duration={0.85}>
          {/* Two-Column Editorial Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-20 items-start">
            
            {/* LEFT COLUMN: ~48% width on desktop */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              {/* Eyebrow Label with subtle cyan status pulse */}
              <div className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase">
                  ABOUT US
                </span>
              </div>

              {/* Main Editorial Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[52px] font-bold text-white tracking-tight leading-[1.14]">
                Securing the Digital World.
                <br />
                Empowering What&apos;s Next.
              </h2>

              {/* Supporting Statement */}
              <p className="text-base sm:text-lg text-[#94A3B8] font-medium tracking-tight pt-1">
                Intelligent Security. Stronger Digital Futures.
              </p>

              {/* Thin refined horizontal divider */}
              <div className="w-16 h-[2px] bg-gradient-to-r from-[#00E5FF]/60 to-transparent pt-0 mt-6" />
            </div>

            {/* RIGHT COLUMN: ~42% width on desktop, generous negative space */}
            <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8 flex flex-col justify-between space-y-6 lg:pt-8">
              {/* Company Introduction Paragraphs */}
              <div className="space-y-5 text-[#94A3B8] text-base sm:text-[17px] leading-[1.75] font-normal">
                <p>
                  Netcradus is a global cybersecurity and technology company helping organizations
                  protect their digital infrastructure and navigate an increasingly complex threat
                  landscape.
                </p>
                <p>
                  Through advanced security intelligence, innovative technologies and expert-driven
                  solutions, we help businesses strengthen resilience and innovate with confidence.
                </p>
                <p className="text-[#CBD5E1]">
                  Our focus goes beyond protection &mdash; building a more secure and sustainable
                  digital future.
                </p>
              </div>

              {/* Minimal Text CTA */}
              <div className="pt-3">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white hover:text-[#FF7700] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] rounded-sm py-1"
                  aria-label="Explore Our Company"
                >
                  <span>Explore Our Company</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#FF7700] transition-transform duration-200 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export default AboutSection;
