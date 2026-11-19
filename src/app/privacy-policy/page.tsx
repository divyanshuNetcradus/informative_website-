import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Our privacy policy explains how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-8">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-zinc-500">Last updated: November 2026</p>
      </header>
      <div className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-400 space-y-4 leading-relaxed">
        <p>
          We are committed to protecting your personal information and your right to privacy. When you visit our website and use our services, you trust us with your personal data.
        </p>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Information We Collect</h2>
        <p>
          We collect personal information that you voluntarily provide to us when contacting us through forms, subscribing to newsletters, or expressing interest in our products and services.
        </p>
      </div>
    </div>
  );
}
