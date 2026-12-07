import type { Metadata } from "next";
import { Building2, FileCheck2, ShieldCheck, Users } from "lucide-react";
import { SolutionShowcasePage } from "@/components/solutions/SolutionShowcasePage";

export const metadata: Metadata = {
  title: "Enterprise Security Solution",
  description:
    "Cohesive risk architecture, executive visibility, and sovereign security controls tailored for large global organizations.",
};

const ENTERPRISE_SECURITY_STAGES = [
  {
    icon: Building2,
    step: "01",
    title: "Multi-Entity Governance",
    description:
      "Centralized security posture baselines unified across global subsidiaries, business units, and regulated infrastructure.",
  },
  {
    icon: Users,
    step: "02",
    title: "Workforce & Access Assurance",
    description:
      "Consistent identity boundaries, endpoint compliance, and insider-risk controls protecting distributed enterprise teams.",
  },
  {
    icon: FileCheck2,
    step: "03",
    title: "Sovereign Policy & Auditability",
    description:
      "Automated continuous compliance readiness aligned with ISO 27001, SOC 2, NIST, and regional data sovereignty mandates.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Board-Level Risk Telemetry",
    description:
      "Real-time executive risk scoring and automated ACIS™ containment metrics turning complex telemetry into clear governance.",
  },
] as const;

export default function EnterpriseSecuritySolutionPage() {
  return (
    <SolutionShowcasePage
      heroLabel="Enterprise Security Overview"
      badgeText="Specialized Solutions · Unified Global Governance"
      titleLead="Enterprise"
      titleAccent="Security"
      heroDescription="Cohesive risk architecture, executive visibility, and sovereign security controls engineered for complex global enterprises."
      primaryCtaLabel="Schedule Executive Briefing"
      secondaryCtaLabel="Explore ACIS™"
      secondaryCtaHref="/products/acis"
      imageSrc="/images/solutions/enterprise-security-hero.jpg"
      imageAlt="Executive cybersecurity governance hub with holographic enterprise shield, global compliance controls, and infrastructure monitoring"
      telemetryTag="Global Governance"
      telemetryMetric="Unified Risk Control"
      workflowLabel="Enterprise Security Capabilities"
      workflowEyebrow="SOVEREIGN ENTERPRISE ARCHITECTURE"
      workflowTitle="Unified Security Governance at Global Scale"
      workflowDescription="Standardize cyber resilience across every subsidiary, endpoint, and regulatory boundary from a single command plane."
      stages={ENTERPRISE_SECURITY_STAGES}
      ctaLabel="Enterprise Security Deployment"
      ctaTitle="Unify cyber governance and resilience across your global enterprise."
      ctaDescription="Partner with Netcradus enterprise security architects to consolidate risk posture, sovereign controls, and executive visibility."
    />
  );
}
