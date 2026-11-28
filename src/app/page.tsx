import { Hero56 } from "@/components/originkit/hero-56";
import AboutVideoSection from "@/components/ui/about";
import { OurSecurityEcosystem } from "@/components/sections/OurSecurityEcosystem";
import { InteractiveSolutions } from "@/components/sections/InteractiveSolutions";
import { IndustriesWeProtect } from "@/components/sections/IndustriesWeProtect";
import { ClientTestimonials } from "@/components/sections/ClientTestimonials";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { ScrollStory } from "@/components/animations/ScrollStory";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { GlobalThreatIntelligence } from "@/components/sections/GlobalThreatIntelligence";
import { Code2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section - OriginKit Hero-56 with WebGL 3D Orange Metallic Helix */}
      <Hero56
        className="hero-56--home"
        titleLine1="Cybersecurity"
        serifPrefix="for the "
        serifAccent="AI Era"
        description="Stay Ahead of Threats Ã¢â‚¬â€ Real-Time, Every Time, with Netcradus."
        tagline="Don't Just Defend. Evolve with ACIS."
        badgeText="PRODUCT-FIRST CYBER DEFENSE"
        primaryCtaText="Explore ACIS"
        primaryCtaHref="/products/acis"
        secondaryCtaText="Discover Netcradus"
        secondaryCtaHref="/about"
      />

      {/* About Section - Editorial Dark Atmosphere 2-Column Section */}
      <AboutVideoSection />

      {/* Our Security Ecosystem - 3rd Scroll Section: Connected Defence Mesh */}
      <OurSecurityEcosystem />

      {/* Netcradus Interactive Solutions - 4th Scroll Section: Premium Horizontal Accordion */}
      <InteractiveSolutions />

      {/* Industries We Protect - 5th Scroll Section: Editorial Asymmetric Gallery */}
      <IndustriesWeProtect />

      {/* Client Testimonials - 6th Scroll Section: Dark Editorial Testimonials */}
      <ClientTestimonials />

      {/* Strategic Partners - 7th Scroll Section: Official Partner Logo Wall */}
      <PartnersSection />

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

