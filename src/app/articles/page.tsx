import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles",
  description: "Browse curated technical articles and industry publications.",
};

const articles = [
  { slug: "building-scalable-web-apps", title: "Building Scalable Web Apps with Next.js", desc: "A guide on performance and clean architecture.", readTime: "5 min" },
  { slug: "motion-design-principles", title: "Principles of Fluid Web Motion", desc: "How to craft meaningful animations that delight users.", readTime: "4 min" },
];

export default function ArticlesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Articles &amp; Publications</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Curated writing exploring the intersection of design, engineering, and digital business.
        </p>
      </header>

      <div className="space-y-6">
        {articles.map((item) => (
          <article key={item.slug} className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{item.readTime} read</span>
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <p className="text-zinc-600 dark:text-zinc-400">{item.desc}</p>
            </div>
            <div className="pt-6">
              <Link href={`/articles/${item.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
