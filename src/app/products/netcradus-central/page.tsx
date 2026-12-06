import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { NetcentralHeroAndMonitor } from "@/components/sections/netcentral/NetcentralHeroAndMonitor";
import { NetcentralConnectedAndRbac } from "@/components/sections/netcentral/NetcentralConnectedAndRbac";
import { NetcentralVisibilityAndCta } from "@/components/sections/netcentral/NetcentralVisibilityAndCta";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NETCENTRAL — Centralized Device Monitoring & RBAC | Netcradus",
  description:
    "Monitor your organization's desktops and laptops from one centralized platform. Gain device-level visibility, manage role-based access and maintain control across your IT environment.",
};

export default function NetcentralProductPage() {
  return (
    <div className={`${geistSans.className} flex flex-col bg-[#F4F1EA] text-[#343B43]`}>
      {/* 1. Hero & 2. Device Monitoring Showcase */}
      <NetcentralHeroAndMonitor />

      {/* 3. Centralized Device Management Scroll Storytelling & 4. Interactive RBAC */}
      <NetcentralConnectedAndRbac />

      {/* 5. Security & Administrative Visibility & 6. Final CTA */}
      <NetcentralVisibilityAndCta />
    </div>
  );
}
