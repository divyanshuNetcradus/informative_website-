import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Read real-world customer success stories and engineering wins.",
};

const studies = [
  { client: "Global FinTech Platform", metric: "68% faster page loads", summary: "Migrated legacy monolith to Next.js App Router with incremental ISR." },
  { client: "High-Traffic E-Commerce Retailer", metric: "34% increase in conversion", summary: "Implemented smooth Lenis scrolling and sub-second page transitions." },
  { client: "Enterprise SaaS Provider", metric: "99.99% Core Web Vitals score", summary: "Engineered zero-CLS layouts and optimized image delivery pipelines." },
];

export default function CaseStudiesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to Resources
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Case Studies</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Real results achieved through modern architectural patterns and meticulous performance tuning.
        </p>
      </header>

      <div className="space-y-6">
        {studies.map((item, idx) => (
          <div key={idx} className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-3">
            <span className="text-xs uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400">{item.metric}</span>
            <h3 className="text-2xl font-bold">{item.client}</h3>
            <p className="text-zinc-600 dark:text-zinc-400">{item.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
