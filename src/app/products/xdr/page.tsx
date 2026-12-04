import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { XdrHero } from "@/components/sections/XdrHero";
import { XdrConsoleShowcase } from "@/components/sections/XdrConsoleShowcase";
import { XdrArchitectureSection } from "@/components/sections/xdr/XdrArchitectureSection";
import { XdrDashboardShowcaseSection } from "@/components/sections/xdr/XdrDashboardShowcaseSection";

export const metadata: Metadata = {
  title: "NET XDR — Extended Detection & Response",
  description:
    "Unified cross-layer threat correlation across endpoints, networks, and cloud workloads in real time.",
};

export default function XdrProductPage() {
  return (
    <div className="flex flex-col bg-[#060911] text-[#111318]">
      {/* 1. NET XDR Hero Section */}
      <XdrHero />

      {/* 2. Animated 3D NET XDR Console Showcase */}
      <XdrConsoleShowcase />

      {/* 3. Enterprise NET XDR Architecture Diagram */}
      <XdrArchitectureSection />

      {/* 4. Dark Enterprise NET XDR Dashboard Showcase */}
      <XdrDashboardShowcaseSection />

      {/* 5. Enterprise Deployment CTA Band */}
      <section
        aria-label="NET XDR Enterprise Deployment"
        className="w-full border-t border-[#E3E7EC] bg-[#F7F8FA] py-16 sm:py-20 px-5 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl border border-[#E3E7EC] bg-white p-8 shadow-[0_12px_36px_rgba(17,19,24,0.06)] sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
              <span>ENTERPRISE DEPLOYMENT</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl">
              Deploy NET XDR across your digital infrastructure.
            </h2>
            <p className="text-sm leading-relaxed text-[#626A75] sm:text-base">
              Speak with Netcradus cybersecurity architects for a tailored
              demonstration of unified detection and response.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#FF7700] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E96800]"
          >
            <span>Schedule Briefing</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
