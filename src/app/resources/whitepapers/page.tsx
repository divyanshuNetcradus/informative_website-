import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";

export const metadata: Metadata = {
  title: "Whitepapers",
  description: "Download in-depth technical whitepapers on web performance.",
};

const whitepapers = [
  { title: "Next.js App Router Architecture at Scale", pages: "32 pages", year: "2026" },
  { title: "60 FPS Motion & GSAP Orchestration Guide", pages: "24 pages", year: "2026" },
  { title: "Zero Layout Shift & Core Web Vitals Mastery", pages: "18 pages", year: "2026" },
];

export default function WhitepapersPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to Resources
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Whitepapers</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Comprehensive research and engineering methodologies compiled by our senior architects.
        </p>
      </header>

      <div className="space-y-4">
        {whitepapers.map((paper, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">{paper.title}</h3>
              <p className="text-sm text-zinc-500">{paper.pages} &bull; Published {paper.year}</p>
            </div>
            <AnimatedButton variant="outline" className="gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </AnimatedButton>
          </div>
        ))}
      </div>
    </div>
  );
}
