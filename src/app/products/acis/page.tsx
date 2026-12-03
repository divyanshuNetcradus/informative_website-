import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcisHero } from "@/components/sections/AcisHero";
import { AcisDefenceInfrastructure } from "@/components/sections/AcisDefenceInfrastructure";
import { AcisStorytellingSection } from "@/components/sections/AcisStorytellingSection";
import { AcisFiveLayersSection } from "@/components/sections/AcisFiveLayersSection";

export const metadata: Metadata = {
  title: "ACIS™ — Autonomous Cyber Immune System",
  description:
    "Self-defending. Self-healing. Always one step ahead. ACIS™ ensures continuous protection in an evolving threat landscape.",
};

export default function AcisProductPage() {
  return (
    <div className="flex flex-col bg-[#F4F0E8] text-[#171717]">
      {/* ── 1. ACIS™ Cinematic Hero Section ── */}
      <AcisHero />

      {/* ── 2. Interactive 3D Autonomous Cyber Defence Infrastructure ── */}
      <AcisDefenceInfrastructure />

      {/* ── 3. ACIS™ Scroll-Driven Pinned Storytelling Section ── */}
      <AcisStorytellingSection />

      {/* ── 4. THE FIVE LAYERS OF ACIS™ Interactive Branching Architecture ── */}
      <AcisFiveLayersSection />

      {/* ── 4. Editorial Next-Step Enterprise CTA Band ── */}
      <section
        aria-label="ACIS Enterprise Deployment"
        className="w-full bg-[#F4F0E8] border-t border-[#DED8CC] py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto rounded-3xl border border-[#DDD7CA] bg-white/80 backdrop-blur-md p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-[0_20px_60px_-20px_rgba(23,23,23,0.08)]">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 font-manrope text-[11px] font-semibold tracking-[0.2em] uppercase text-[#77736D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
              <span>ENTERPRISE DEPLOYMENT</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#171717]">
              Ready to deploy <em className="italic text-[#F47721]">ACIS™</em> across your environment?
            </h2>
            <p className="font-manrope text-sm sm:text-base text-[#5D5954] leading-relaxed">
              Connect with Netcradus cybersecurity architects for a tailored walkthrough of ACIS™ capabilities.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] hover:bg-[#F47721] px-7 py-3.5 font-manrope text-sm font-semibold text-white transition-colors duration-200 shrink-0"
          >
            <span>Schedule Briefing</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
