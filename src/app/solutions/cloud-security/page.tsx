import type { Metadata } from "next";
import { Cloud, Container, DatabaseZap, ShieldCheck } from "lucide-react";
import { SolutionShowcasePage } from "@/components/solutions/SolutionShowcasePage";

export const metadata: Metadata = {
  title: "Cloud Security Solution",
  description:
    "Continuous cloud posture management, workload protection, and runtime defence across hybrid and multi-cloud stacks.",
};

const CLOUD_SECURITY_STAGES = [
  {
    icon: Cloud,
    step: "01",
    title: "Multi-Cloud Posture (CSPM)",
    description:
      "Automated misconfiguration discovery, compliance mapping, and drift remediation across AWS, Azure, GCP, and private clouds.",
  },
  {
    icon: Container,
    step: "02",
    title: "Workload & Container Defence",
    description:
      "Runtime eBPF behavioral protection safeguarding Kubernetes clusters, serverless functions, and ephemeral microservices.",
  },
  {
    icon: DatabaseZap,
    step: "03",
    title: "Cloud Identity & Data Guard",
    description:
      "Least-privilege cloud entitlement enforcement and automated discovery preventing sensitive datastore and bucket exposure.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Autonomous Runtime Containment",
    description:
      "Real-time workload quarantine and CI/CD guardrail enforcement stopping lateral cloud exploits before blast-radius expansion.",
  },
] as const;

export default function CloudSecuritySolutionPage() {
  return (
    <SolutionShowcasePage
      heroLabel="Cloud Security Overview"
      badgeText="Specialized Solutions · Multi-Cloud Workload Defence"
      titleLead="Cloud"
      titleAccent="Security"
      heroDescription="Continuous cloud posture management, workload protection, and runtime defence engineered for distributed hybrid and multi-cloud infrastructure."
      primaryCtaLabel="Schedule Cloud Architecture Review"
      secondaryCtaLabel="Explore ACIS™"
      secondaryCtaHref="/products/acis"
      imageSrc="/images/solutions/cloud-security-hero.jpg"
      imageAlt="Holographic cloud security shield protecting distributed servers, databases, and enterprise workloads"
      telemetryTag="Multi-Cloud Posture"
      telemetryMetric="< 15min Cloud MTTD"
      workflowLabel="Cloud Security Capabilities"
      workflowEyebrow="CLOUD NATIVE PROTECTION"
      workflowTitle="Unified Posture & Runtime Workload Defence"
      workflowDescription="Eliminate blind spots from code to cloud with automated posture hardening, workload telemetry, and zero-trust data controls."
      stages={CLOUD_SECURITY_STAGES}
      ctaLabel="Cloud Security Enterprise Deployment"
      ctaTitle="Secure every cloud workload without slowing engineering velocity."
      ctaDescription="Partner with Netcradus cloud security architects to unify posture visibility, container defence, and automated remediation."
    />
  );
}
