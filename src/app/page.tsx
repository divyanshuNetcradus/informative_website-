import { Hero56 } from "@/components/originkit/hero-56";
import AboutVideoSection from "@/components/ui/about";
import { OurSecurityEcosystem } from "@/components/sections/OurSecurityEcosystem";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { HeadingReveal } from "@/components/animations/HeadingReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";
import { TiltCard } from "@/components/animations/TiltCard";
import { ScrollStory } from "@/components/animations/ScrollStory";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { GlobalThreatIntelligence } from "@/components/sections/GlobalThreatIntelligence";
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Layers,
  Code2,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Smooth Animations",
    description:
      "Powered by Motion and GSAP for fluid 60fps micro-interactions and scroll-driven timelines.",
  },
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Engineered with Next.js App Router, image optimization, font optimization, and zero layout shift.",
  },
  {
    icon: ShieldCheck,
    title: "Type Safety & Validation",
    description:
      "End-to-end TypeScript integration with Zod schemas and React Hook Form validation.",
  },
  {
    icon: Layers,
    title: "Lenis Smooth Scroll",
    description:
      "Silky smooth inertia scrolling harmonized with GSAP ScrollTrigger timelines.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section - OriginKit Hero-56 with WebGL 3D Orange Metallic Helix */}
      <Hero56
        className="hero-56--home"
        titleLine1="Cybersecurity"
        serifPrefix="for the "
        serifAccent="AI Era"
        description="Stay Ahead of Threats — Real-Time, Every Time, with Netcradus."
        primaryCtaText="EXPLORE ACIS"
        primaryCtaHref="/products/acis"
        secondaryCtaText="Discover Netcradus"
        secondaryCtaHref="/about"
      />

      {/* About Section - Editorial Dark Atmosphere 2-Column Section */}
      <AboutVideoSection />

      {/* Our Security Ecosystem - 3rd Scroll Section: Connected Defence Mesh */}
      <OurSecurityEcosystem />

      {/* Features Grid - GSAP Scroll-Triggered Section with Interactive 3D Tilt Cards */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionReveal className="text-center mb-12">
          <HeadingReveal
            text="Architected for Quality & Scale"
            as="h2"
            className="text-2xl sm:text-3xl font-bold tracking-tight mb-3"
            highlightWords={["Quality", "Scale"]}
          />
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Every library and utility has been deliberately chosen and configured to work
            seamlessly together without bloat or duplication.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={idx} interactive={false}>
                <TiltCard className="p-6 rounded-xl border border-[#E3E7EC] bg-[#F7F8FA]/70 hover:border-[#FF7700]/40 transition-colors h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#FF7700]/10 text-[#FF7700] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-[#17191D]">{feature.title}</h3>
                    <p className="text-sm text-[#626A75] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Advanced Scroll Storytelling - Coordinated Architecture Timeline */}
      <ScrollStory />

      {/* Newsletter / CTA Section - GSAP Scroll-Triggered Container with Motion Forms */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionReveal
          yOffset={24}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-2 max-w-lg">
            <div className="flex items-center gap-2 text-[#FF7700] font-semibold text-sm">
              <Code2 className="w-4 h-4" /> Ready for Development
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold">Stay Updated</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Subscribe to our newsletter for insights on modern web development, performance optimization, and animation techniques.
            </p>
          </div>
          <NewsletterForm />
        </SectionReveal>
      </section>

      {/* Global Threat Intelligence - Real-Time Autonomous Threat Monitoring */}
      <GlobalThreatIntelligence />
    </div>
  );
}
