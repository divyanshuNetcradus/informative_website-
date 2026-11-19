import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, HeartPulse, Landmark, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries",
  description: "Specialized digital expertise across healthcare, finance, retail, and SaaS.",
};

const industries = [
  { slug: "fintech", title: "Financial Services", desc: "Secure, compliant web applications for fintech and banking.", icon: Landmark },
  { slug: "healthcare", title: "Healthcare & Life Sciences", desc: "HIPAA-compliant, patient-centered digital health platforms.", icon: HeartPulse },
  { slug: "retail", title: "Retail & E-Commerce", desc: "Dynamic shopping experiences built for massive traffic surges.", icon: ShoppingBag },
  { slug: "enterprise-saas", title: "Enterprise SaaS", desc: "Multi-tenant B2B applications with sub-second page loads.", icon: Building2 },
];

export default function IndustriesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Industries We Serve</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Domain-specific insights and rigorous compliance frameworks tailored to your sector.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {industries.map((ind) => {
          const Icon = ind.icon;
          return (
            <div
              key={ind.slug}
              className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">{ind.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{ind.desc}</p>
              </div>
              <div className="pt-6">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                >
                  View Case Studies <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
