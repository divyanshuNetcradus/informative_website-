import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${title} - Product Overview`,
    description: `Discover how ${title} can elevate your operational efficiency.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "acis-platform" || slug === "acis") {
    redirect("/products/acis");
  }
  if (slug === "net-crm" || slug === "crm") {
    redirect("/products/crm");
  }
  if (slug === "net-vpn" || slug === "vpn") {
    redirect("/products/vpn");
  }
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400">
          Enterprise-ready reliability, intuitive developer APIs, and deep observability.
        </p>
      </header>
      <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-4">
        <h2 className="text-2xl font-bold">Key Capabilities</h2>
        <ul className="list-disc pl-5 space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>Seamless integration with modern CI/CD pipelines</li>
          <li>Sub-millisecond query performance and global edge distribution</li>
          <li>Strict compliance with SOC2, GDPR, and enterprise security standards</li>
        </ul>
      </div>
    </div>
  );
}
