import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources",
  description: "Explore our collection of case studies, whitepapers, and webinars.",
};

const resourceSections = [
  { href: "/resources/case-studies", title: "Case Studies", desc: "Detailed breakdowns of client implementations and measurable ROI.", icon: FileText },
  { href: "/resources/whitepapers", title: "Whitepapers", desc: "In-depth research papers on frontend architecture and performance.", icon: BookOpen },
  { href: "/resources/webinars", title: "Webinars & Tech Talks", desc: "Video presentations and live interactive coding sessions.", icon: Video },
];

export default function ResourcesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Resource Hub</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Knowledge, benchmarks, and research to help you make informed architectural decisions.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resourceSections.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
              <div className="pt-6">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
