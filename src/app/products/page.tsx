import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { HeadingReveal } from "@/components/animations/HeadingReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";
import { TiltCard } from "@/components/animations/TiltCard";
import { ArrowRight, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore our lineup of digital software products and solutions.",
};

const products = [
  { slug: "acis", title: "ACIS™ Autonomous Cyber Immune System", desc: "Adaptive, autonomous cyber defense platform engineered for modern enterprise environments with real-time threat neutralization." },
  { slug: "analytics-suite", title: "Analytics Suite", desc: "Real-time telemetry and user behavior tracking engine." },
  { slug: "cms-cloud", title: "Content Engine", desc: "Headless content management system with edge caching." },
  { slug: "design-tokens", title: "Design System Kit", desc: "Enterprise component library and accessible design tokens." },
];

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <SectionReveal>
        <header className="space-y-4 max-w-2xl">
          <HeadingReveal
            text="Our Products"
            as="h1"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          />
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Tools built to streamline development, accelerate team velocity, and delight end users.
          </p>
        </header>
      </SectionReveal>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((prod) => (
          <StaggerItem key={prod.slug} interactive={false}>
            <TiltCard className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between h-full group hover:border-[#FF7700]/40 transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF7700]/10 text-[#FF7700] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Package className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">{prod.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{prod.desc}</p>
              </div>
              <div className="pt-6">
                <Link
                  href={`/products/${prod.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF7700] hover:underline group-hover:translate-x-1.5 transition-transform duration-200"
                >
                  View Product <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </TiltCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
