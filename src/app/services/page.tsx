import type { Metadata } from "next";
import Link from "next/link";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { HeadingReveal } from "@/components/animations/HeadingReveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { ArrowRight, Code, Laptop, Rocket, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "Comprehensive software engineering, design, and cloud services.",
};

const services = [
  { slug: "web-development", title: "Web Development", desc: "Modern full-stack web applications using Next.js, React, and Node.js.", icon: Code },
  { slug: "ui-ux-design", title: "UI/UX Design & Motion", desc: "Interactive prototypes, design systems, and responsive interfaces with Motion & GSAP.", icon: Laptop },
  { slug: "performance-optimization", title: "Performance & SEO", desc: "Core Web Vitals optimization, accessibility, and high-ranking search architectures.", icon: Search },
  { slug: "cloud-architecture", title: "Cloud Architecture", desc: "Scalable cloud infrastructure, serverless functions, and CI/CD automation.", icon: Rocket },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <SectionReveal>
        <header className="space-y-4 max-w-2xl">
          <HeadingReveal
            text="Our Services"
            as="h1"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          />
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            We help businesses transform their digital products into lightning-fast, high-converting platforms.
          </p>
        </header>
      </SectionReveal>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <StaggerItem key={service.slug} interactive={false}>
              <TiltCard className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-[#FF7700]/40 transition-colors group flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FF7700]/10 text-[#FF7700] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>
                <div className="pt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7700] group-hover:translate-x-1.5 transition-transform duration-200"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltCard>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
