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
    title: `${title} Industry Solutions`,
    description: `Targeted innovations and compliance-ready architectures for ${title}.`,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <Link
        href="/industries"
        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Industries
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">{title} Sector</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400">
          Domain architectures aligned with regulatory demands and high-scale user expectations.
        </p>
      </header>
      <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-4">
        <h2 className="text-2xl font-bold">Industry Highlights</h2>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
          We integrate advanced security controls, audit logs, and performance metrics right from day one, allowing organizations to scale fearlessly in complex environments.
        </p>
      </div>
    </div>
  );
}
