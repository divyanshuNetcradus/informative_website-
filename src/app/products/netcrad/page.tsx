import type { Metadata } from "next";
import { NetcradHero } from "@/components/sections/netcrad/NetcradHero";
import { NetcradAboutAndWorkflow } from "@/components/sections/netcrad/NetcradAboutAndWorkflow";
import { NetcradVulnerabilityShowcase } from "@/components/sections/netcrad/NetcradVulnerabilityShowcase";
import { NetcradRiskAndReports } from "@/components/sections/netcrad/NetcradRiskAndReports";
import { NetcradCapabilitiesAndCta } from "@/components/sections/netcrad/NetcradCapabilitiesAndCta";

export const metadata: Metadata = {
  title: "NETCRAD | Intelligent Security Audit — Netcradus",
  description:
    "Identify vulnerabilities, uncover security gaps and strengthen your digital assets with intelligent security auditing.",
};

export default function NetcradProductPage() {
  return (
    <div className="flex flex-col bg-black text-white">
      {/* 1. Cinematic Hero */}
      <NetcradHero />

      {/* 2. About NETCRAD & 3. How NETCRAD Works */}
      <NetcradAboutAndWorkflow />

      {/* 4. Interactive Vulnerability Detection Showcase */}
      <NetcradVulnerabilityShowcase />

      {/* 5. Vulnerability Severity & Risk Assessment & 6. Audit Reports & Remediation */}
      <NetcradRiskAndReports />

      {/* 7. Key Product Capabilities & 8. Final Call to Action */}
      <NetcradCapabilitiesAndCta />
    </div>
  );
}
