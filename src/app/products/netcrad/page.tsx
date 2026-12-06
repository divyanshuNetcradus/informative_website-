import type { Metadata } from "next";
import { NetcradThemeProvider } from "@/components/sections/netcrad/NetcradThemeContext";
import { NetcradHero } from "@/components/sections/netcrad/NetcradHero";
import { NetcradAboutSection } from "@/components/sections/netcrad/NetcradAboutSection";
import { NetcradThreatDiagram } from "@/components/sections/netcrad/NetcradThreatDiagram";
import { NetcradVulnerabilityIntel } from "@/components/sections/netcrad/NetcradVulnerabilityIntel";
import { NetcradReportingAndCta } from "@/components/sections/netcrad/NetcradReportingAndCta";

export const metadata: Metadata = {
  title: "NETCRAD | Intelligent Security Audit — Netcradus",
  description:
    "NETCRAD continuously discovers vulnerabilities, analyzes security risks, and helps organizations strengthen their digital infrastructure.",
};

export default function NetcradProductPage() {
  return (
    <NetcradThemeProvider>
      {/* A. Hero + 3D Cybersecurity Infrastructure Visualization */}
      <NetcradHero />

      {/* B. About NETCRAD & C. How NETCRAD Works (Discover -> Scan -> Analyze -> Report -> Resolve) */}
      <NetcradAboutSection />

      {/* D. Interactive Live Threat Visualization (Simulated Demo Workflow) */}
      <NetcradThreatDiagram />

      {/* E. Vulnerability Intelligence & F. Security Capabilities */}
      <NetcradVulnerabilityIntel />

      {/* G. Reporting and Remediation & H. Final CTA */}
      <NetcradReportingAndCta />
    </NetcradThemeProvider>
  );
}
