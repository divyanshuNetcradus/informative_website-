import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Industry-specific solutions engineered for speed, scale, and conversion.",
};

const solutions = [
  { slug: "enterprise-migration", title: "Enterprise Migration", desc: "Smooth architectural migrations to Next.js and cloud-native systems." },
  { slug: "ecommerce-acceleration", title: "E-Commerce Acceleration", desc: "Headless storefronts optimized for sub-second conversions." },
  { slug: "content-platforms", title: "Global Content Platforms", desc: "Omnichannel publishing workflows with distributed edge caching." },
];

export default function SolutionsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Tailored Solutions</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Proven architectural blueprints designed to tackle high-complexity business challenges.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {solutions.map((sol) => (
          <div
            key={sol.slug}
            className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">{sol.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{sol.desc}</p>
            </div>
            <div className="pt-6">
              <Link
                href={`/solutions/${sol.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Explore Solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
