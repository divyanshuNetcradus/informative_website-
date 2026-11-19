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
    title: `${title} Solution`,
    description: `Learn how our ${title} blueprint delivers measurable business outcomes.`,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <Link
        href="/solutions"
        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Solutions
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400">
          Transformational architecture focused on stability, performance, and long-term maintainability.
        </p>
      </header>
      <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-4">
        <h2 className="text-2xl font-bold">Business Impact</h2>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Our teams partner with you to analyze existing bottlenecks, implement clean migration paths, and establish modern continuous deployment practices that reduce operational costs while improving user satisfaction.
        </p>
      </div>
    </div>
  );
}
