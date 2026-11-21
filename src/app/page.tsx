import Link from "next/link";
import { TextReveal } from "@/components/animations/TextReveal";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerCards";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Layers,
  ArrowRight,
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
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[600px] w-full items-center overflow-hidden bg-black px-4 py-20 sm:px-6 md:min-h-[680px] md:py-28 lg:px-8">

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <MotionWrapper variant="fade" delay={0.1}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-medium text-cyan-100 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" /> Next.js + Tailwind + Motion + GSAP
              </span>
            </MotionWrapper>

            <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.8)] sm:text-6xl">
              <TextReveal text="Crafting High Performance Web Experiences" />
            </h1>

            <MotionWrapper variant="slideUp" delay={0.3}>
              <p className="text-lg text-white/85 drop-shadow-md sm:text-xl">
                A modern, production-grade frontend architecture with responsive design,
                buttery-smooth scrolling, accessible animations, and type-safe forms.
              </p>
            </MotionWrapper>

            <MotionWrapper variant="slideUp" delay={0.45}>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link href="/services">
                  <AnimatedButton variant="primary" className="gap-2 px-6 py-3 text-base">
                    Explore Services <ArrowRight className="w-4 h-4" />
                  </AnimatedButton>
                </Link>
                <Link href="/contact">
                  <AnimatedButton variant="outline" className="px-6 py-3 text-base">
                    Contact Us
                  </AnimatedButton>
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <MotionWrapper variant="slideUp" className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Architected for Quality &amp; Scale
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Every library and utility has been deliberately chosen and configured to work
            seamlessly together without bloat or duplication.
          </p>
        </MotionWrapper>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <StaggerItem
                key={idx}
                className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <MotionWrapper
          variant="scale"
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-2 max-w-lg">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm">
              <Code2 className="w-4 h-4" /> Ready for Development
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold">Stay Updated</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Subscribe to our newsletter for insights on modern web development, performance optimization, and animation techniques.
            </p>
          </div>
          <NewsletterForm />
        </MotionWrapper>
      </section>
    </div>
  );
}
