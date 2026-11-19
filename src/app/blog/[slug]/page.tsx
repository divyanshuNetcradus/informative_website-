import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title,
    description: `Read our comprehensive article on ${title}.`,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm text-zinc-500">Published in Technical Deep Dives &bull; 6 min read</p>
      </header>
      <div className="prose dark:prose-invert max-w-none space-y-6 text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <p>
          Building fast and intuitive web applications demands a deep understanding of browser rendering cycles, server orchestration, and runtime ergonomics. In this guide, we dive into how Next.js App Router and modern animation primitives empower teams to craft experiences that are both visually compelling and mathematically optimal.
        </p>
        <p>
          By leveraging Motion for declarative component mount/unmount animations and GSAP for scroll-driven timeline orchestrations, developers achieve buttery-smooth 60fps frame rates while strictly adhering to user motion preferences.
        </p>
      </div>
    </article>
  );
}
