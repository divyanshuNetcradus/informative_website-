import type { Metadata } from "next";
import { Lock, Radar, Shield, ShieldCheck } from "lucide-react";
import { SolutionShowcasePage } from "@/components/solutions/SolutionShowcasePage";

export const metadata: Metadata = {
  title: "Cybersecurity Solution",
  description:
    "End-to-end cyber defence, continuous posture hardening, and resilient protection across mission-critical digital infrastructure.",
};

const CYBERSECURITY_STAGES = [
  {
    icon: Radar,
    step: "01",
    title: "Attack Surface Visibility",
    description:
      "Continuous discovery and risk prioritization across endpoints, identities, networks, and external digital assets.",
  },
  {
    icon: Shield,
    step: "02",
    title: "Proactive Hardening",
    description:
      "Zero-trust configuration baselines, policy enforcement, and automated drift remediation reducing exploitable exposure.",
  },
  {
    icon: Lock,
    step: "03",
    title: "Global Threat Intelligence",
    description:
      "Live correlation against adversary infrastructure and IOC telemetry powered by Netcradus ACIS™ intelligence.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Resilient Incident Recovery",
    description:
      "Rapid containment playbooks and continuous operational continuity keeping mission-critical infrastructure online.",
  },
] as const;

export default function CybersecuritySolutionPage() {
  return (
    <SolutionShowcasePage
      heroLabel="Cybersecurity Overview"
      badgeText="Core Security Services · Proactive Cyber Defence"
      titleLead="Cybersecurity"
      titleAccent=""
      heroDescription="End-to-end cyber defence, continuous posture hardening, and resilient protection engineered to safeguard mission-critical enterprise infrastructure."
      primaryCtaLabel="Schedule Security Briefing"
      secondaryCtaLabel="Explore ACIS™"
      secondaryCtaHref="/products/acis"
      imageSrc="/images/solutions/cybersecurity-hero.jpg"
      imageAlt="Cybersecurity operations analyst monitoring global threat telemetry and holographic defense shield displays"
      telemetryTag="Global Cyber Defence"
      telemetryMetric="99.9% Threat Mitigation"
      workflowLabel="Cybersecurity Capabilities"
      workflowEyebrow="DEFENSE ARCHITECTURE"
      workflowTitle="Proactive Threat Prevention & Resilience"
      workflowDescription="Unify visibility, posture hardening, and autonomous mitigation across endpoints, workloads, and global operational perimeters."
      stages={CYBERSECURITY_STAGES}
      ctaLabel="Cybersecurity Enterprise Deployment"
      ctaTitle="Strengthen your enterprise cyber resilience from edge to core."
      ctaDescription="Partner with Netcradus cybersecurity architects to deploy adaptive defense controls built for zero-trust operations."
    />
  );
}
