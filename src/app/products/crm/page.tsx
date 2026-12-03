import type { Metadata } from "next";
import { CrmHeroSection } from "@/components/sections/CrmHeroSection";

export const metadata: Metadata = {
  title: "ACIS™ CRM — Smarter CRM for a Stronger Business",
  description:
    "Track leads, manage customers, and grow your business with ACIS CRM — intelligent, secure and effortless.",
};

export default function CrmProductPage() {
  return <CrmHeroSection />;
}
