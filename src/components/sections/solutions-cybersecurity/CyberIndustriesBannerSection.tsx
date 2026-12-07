"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Building,
  CloudCog,
  Landmark,
  Rocket,
  ShieldCheck,
} from "lucide-react";

const SPECIALIZED_INDUSTRIES = [
  { name: "Fintechs", Icon: ShieldCheck },
  { name: "Financial Services", Icon: Landmark },
  { name: "Small & Medium Enterprises", Icon: Building },
  { name: "High Tech", Icon: CloudCog },
  { name: "PE/VC Firms", Icon: Briefcase },
  { name: "Startups", Icon: Rocket },
] as const;

export function CyberIndustriesBannerSection() {
  return (
    <section
      aria-labelledby="industries-specialise-heading"
      className="relative w-full bg-[#F3F5F8] pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Top White Rounded Card + Attached Deep Navy CTA Band Matching Reference Image 8 */}
      <div className="max-w-5xl mx-auto rounded-t-3xl overflow-hidden shadow-[0_24px_60px_-28px_rgba(15,23,42,0.14)] border border-slate-200/90 border-b-0 bg-white">
        <div className="px-6 sm:px-12 py-14 sm:py-16 text-center">
          <span className="inline-block font-manrope text-[11px] font-bold tracking-[0.18em] uppercase text-[#F47721]">
            INDUSTRIES
          </span>
          <h2
            id="industries-specialise-heading"
            className="mt-2 font-manrope text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#0B1E36] max-w-lg mx-auto leading-snug"
          >
            We specialise in protecting the progressive.
          </h2>

          {/* 2 x 3 Symmetrical Industry Grid */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 max-w-3xl mx-auto">
            {SPECIALIZED_INDUSTRIES.map(({ name, Icon }) => (
              <div
                key={name}
                className="group flex flex-col items-center text-center gap-3"
              >
                <span className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 group-hover:border-[#F47721]/50 flex items-center justify-center transition-colors">
                  <Icon
                    className="w-6 h-6 text-[#0B1E36] group-hover:text-[#F47721] transition-colors"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-manrope text-xs sm:text-sm font-bold text-[#0B1E36]">
                  {name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/industries"
              className="inline-flex items-center justify-center rounded-md border border-[#0B1E36] px-7 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-[#0B1E36] hover:bg-[#0B1E36] hover:text-white transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Attached Deep Navy Bottom CTA Band with Netcradus Orange Contact CTA */}
        <div className="bg-[#0B1E36] px-6 sm:px-12 py-9 sm:py-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
          <h3 className="font-manrope text-lg sm:text-2xl font-bold text-white max-w-xl leading-snug">
            Talk to us about how we can help you address your cybersecurity needs
          </h3>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#F47721] hover:bg-[#DF6612] px-6 py-3 font-manrope text-xs sm:text-sm font-bold text-white transition-colors shadow-sm"
          >
            Contact us
          </Link>
        </div>
      </div>

      {/* Subtle Bottom Breathing Room Before Global Footer */}
      <div className="h-14" aria-hidden="true" />
    </section>
  );
}
