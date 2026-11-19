import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights, engineering tutorials, and architectural deep-dives.",
};

const articles = [
  {
    slug: "mastering-nextjs-app-router",
    title: "Mastering the Next.js App Router for High-Performance Applications",
    description: "A comprehensive guide on nested layouts, streaming SSR, and edge rendering.",
    date: "November 2026",
    readTime: "7 min read",
  },
  {
    slug: "smooth-scrolling-lenis-gsap",
    title: "Integrating Lenis Smooth Scrolling with GSAP ScrollTrigger",
    description: "Learn how to synchronize inertial scrolling with complex scroll-driven animations.",
    date: "October 2026",
    readTime: "5 min read",
  },
  {
    slug: "accessible-motion-design",
    title: "Designing Accessible Web Animations that Respect User Preferences",
    description: "Balancing delightful micro-interactions with reduced motion requirements and WCAG compliance.",
    date: "September 2026",
    readTime: "6 min read",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <header className="space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Engineering Blog</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Thoughts on web architecture, performance engineering, and motion design.
        </p>
      </header>

      <div className="space-y-6">
        {articles.map((post) => (
          <article
            key={post.slug}
            className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors group"
          >
            <div className="flex items-center gap-4 text-xs text-zinc-500 mb-3">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">{post.description}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform"
            >
              Read Article <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
