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
    description: `Read the full publication on ${title}.`,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <Link href="/articles" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to Articles
      </Link>
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm text-zinc-500">Published in Technical Architecture</p>
      </header>
      <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-4">
        <p>
          In modern web application engineering, choosing the right mental model for state synchronization, animation pipelines, and network data fetching determines both developer velocity and runtime performance.
        </p>
      </div>
    </article>
  );
}
