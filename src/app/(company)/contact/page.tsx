import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our team for inquiries, partnerships, and support.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Get in Touch</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Have a project in mind or want to learn more? Send us a message and our team will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
        <div className="md:col-span-1 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Email Us</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">hello@example.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Call Us</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">+1 (555) 000-0000</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Headquarters</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">San Francisco, CA</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
