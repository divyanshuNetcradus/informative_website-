import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PlayCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Webinars",
  description: "Watch recorded webinars and register for upcoming live tech sessions.",
};

const webinars = [
  { title: "Building Fluid Animations with Motion and Next.js", duration: "45 mins", speaker: "Alex Rivera", level: "Intermediate" },
  { title: "Optimizing Core Web Vitals for Enterprise Scale", duration: "60 mins", speaker: "Sarah Chen", level: "Advanced" },
  { title: "Architecting Type-Safe Microfrontends", duration: "50 mins", speaker: "David Miller", level: "Advanced" },
];

export default function WebinarsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to Resources
      </Link>
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Webinars &amp; Tech Talks</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          On-demand video sessions exploring advanced frontend patterns, animation techniques, and engineering best practices.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {webinars.map((webinar, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <PlayCircle className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase font-semibold text-zinc-500">{webinar.level} &bull; {webinar.duration}</span>
              <h3 className="font-bold text-lg">{webinar.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Presented by {webinar.speaker}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
