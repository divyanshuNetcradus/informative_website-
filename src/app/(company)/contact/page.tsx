import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/sections/ContactHeroSection";
import { ContactOfficesSection } from "@/components/sections/ContactOfficesSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Netcradus cybersecurity architects and engineering teams across the United Kingdom, United States, and India.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col bg-white text-[#17191D]">
      <ContactHeroSection />
      <ContactOfficesSection />
    </div>
  );
}
