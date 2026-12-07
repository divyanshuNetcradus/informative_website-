import type { Metadata } from "next";
import { Bug, FileSearch, ShieldCheck, Target } from "lucide-react";
import { SolutionShowcasePage } from "@/components/solutions/SolutionShowcasePage";

export const metadata: Metadata = {
  title: "VAPT Services Solution",
  description:
    "Comprehensive vulnerability assessment and penetration testing to uncover, validate, and remediate exploitable exposures.",
};

const VAPT_STAGES = [
  {
    icon: FileSearch,
    step: "01",
    title: "Reconnaissance & Attack Mapping",
    description:
      "Deep enumeration of external perimeters, web applications, APIs, cloud workloads, and internal trust boundaries.",
  },
  {
    icon: Bug,
    step: "02",
    title: "Vulnerability Validation",
    description:
      "Automated scanning paired with manual security engineering triage to eliminate false positives and prioritize real risk.",
  },
  {
    icon: Target,
    step: "03",
    title: "Controlled Penetration Testing",
    description:
      "Adversary-emulation exploit chaining simulating real-world intrusion paths across networks, endpoints, and identity layers.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Guided Remediation & Retesting",
    description:
      "Actionable engineering fix blueprints, executive compliance reporting, and full verification retesting after patching.",
  },
] as const;

export default function VaptServicesSolutionPage() {
  return (
    <SolutionShowcasePage
      heroLabel="VAPT Services Overview"
      badgeText="Specialized Solutions · Offensive Assurance"
      titleLead="VAPT"
      titleAccent="Services"
      heroDescription="Comprehensive vulnerability assessment and penetration testing to uncover, validate, and remediate exploitable exposures before adversaries strike."
      primaryCtaLabel="Schedule VAPT Assessment"
      secondaryCtaLabel="Explore ACIS™"
      secondaryCtaHref="/products/acis"
      imageSrc="/images/solutions/vapt-services-hero.jpg"
      imageAlt="Ethical security engineer conducting continuous vulnerability assessment and penetration testing across enterprise infrastructure"
      telemetryTag="Offensive Assurance"
      telemetryMetric="Zero-False-Positive Audit"
      workflowLabel="VAPT Capabilities"
      workflowEyebrow="ASSESSMENT & EXPLOIT VALIDATION"
      workflowTitle="Uncover & Eliminate Exploitable Exposures"
      workflowDescription="Combine automated surface scanning with manual offensive testing to harden applications, APIs, cloud stacks, and core networks."
      stages={VAPT_STAGES}
      ctaLabel="VAPT Enterprise Deployment"
      ctaTitle="Validate your security posture against real-world adversary tactics."
      ctaDescription="Partner with Netcradus penetration testing specialists for continuous vulnerability validation, compliance certification, and rapid remediation."
    />
  );
}
