import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions governing the use of our website and services.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="text-sm text-zinc-500">Last updated: November 2026</p>
      </header>
      <div className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-400 space-y-4 leading-relaxed">
        <p>
          By accessing or using our website, you agree to be bound by these Terms of Service and all applicable laws and regulations.
        </p>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Intellectual Property</h2>
        <p>
          The content, design, graphics, and codebase comprising this site are protected by copyright and intellectual property laws.
        </p>
      </div>
    </div>
  );
}
