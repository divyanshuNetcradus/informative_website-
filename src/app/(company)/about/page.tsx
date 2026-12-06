import type { Metadata } from "next";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { HeadingReveal } from "@/components/animations/HeadingReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";
import { Shield, Cpu, Lock } from "lucide-react";
import { AboutScrollHero } from "@/components/sections/AboutScrollHero";
import { AboutMissionVision } from "@/components/sections/AboutMissionVision";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about Netcradus and our product-first approach to cybersecurity engineering.",
};

const pillars = [
  {
    icon: Shield,
    title: "Product-First Engineering",
    description:
      "We engineer autonomous software solutions designed to proactively defend critical digital infrastructure.",
  },
  {
    icon: Cpu,
    title: "Technological Precision",
    description:
      "Built on modern architectures with deep kernel telemetry, sub-millisecond heuristics, and zero trust protocols.",
  },
  {
    icon: Lock,
    title: "Enterprise Resilience",
    description:
      "Delivering sovereign, dependable defense systems tailored for high-consequence enterprise environments.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* 1. Scroll-Minimizing Video Hero */}
      <AboutScrollHero />

      {/* 2. Mission & Vision */}
      <AboutMissionVision />

      {/* 3. Core Engineering Pillars */}
      <div
        id="about-pillars"
        className="border-t border-[#E3E7EC] bg-white"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
          <SectionReveal>
            <header className="space-y-4">
              <HeadingReveal
                text="Core Engineering Pillars"
                as="h2"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              />
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Netcradus is a product-first cybersecurity and technology engineering company dedicated to advancing modern digital defense.
              </p>
            </header>
          </SectionReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem
                  key={idx}
                  interactive={true}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">{pillar.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{pillar.description}</p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </div>
  );
}
