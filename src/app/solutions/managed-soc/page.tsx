import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ManagedSocWorkflowCards,
  type SocStageData,
} from "@/components/solutions/ManagedSocWorkflowCards";
import {
  ManagedSocCoverageSection,
  type ManagedSocFaqItem,
} from "@/components/solutions/ManagedSocCoverageSection";

export const metadata: Metadata = {
  title: "Managed SOC Services | 24/7 Threat Monitoring & Incident Response",
  description:
    "Enterprise Managed SOC services by Netcradus: 24/7 security monitoring, proactive threat hunting, SIEM & XDR log correlation, and rapid incident containment.",
  keywords: [
    "Managed SOC",
    "Managed Security Operations Center",
    "24/7 threat monitoring",
    "incident response",
    "threat hunting",
    "SIEM and XDR monitoring",
    "SOC as a service",
    "Netcradus ACIS",
  ],
  alternates: {
    canonical: "/solutions/managed-soc",
  },
  openGraph: {
    title: "Managed SOC Services | 24/7 Threat Monitoring & Incident Response",
    description:
      "Round-the-clock enterprise security operations, real-time threat hunting, and rapid incident containment led by dedicated Netcradus SOC analysts.",
    url: "/solutions/managed-soc",
    type: "website",
  },
};

const SOC_STAGES: readonly SocStageData[] = [
  {
    id: "ingestion",
    step: "01",
    tag: "SIEM & XDR Ingestion",
    title: "Enterprise Telemetry & Log Ingestion",
    description:
      "Continuous aggregation and normalization of endpoint (EDR/XDR), cloud workload, firewall, network, and identity signals across hybrid infrastructure.",
    capability: "24/7 Log Normalization · Full Visibility",
  },
  {
    id: "hunting",
    step: "02",
    tag: "24/7 Tier 1–3 Triage",
    title: "Proactive Threat Hunting & Triage",
    description:
      "Real-time security alert triage and hypothesis-driven MITRE ATT&CK threat hunting led around the clock by certified Netcradus SOC analysts.",
    capability: "MITRE ATT&CK Aligned · Expert Triage",
  },
  {
    id: "correlation",
    step: "03",
    tag: "ACIS™ Correlation",
    title: "Behavioral Attack-Chain Correlation",
    description:
      "Cross-vector behavioral analytics and live threat intelligence powered by ACIS™ to isolate genuine multi-stage intrusions from false positives.",
    capability: "Cross-Vector Intel · Zero Alert Fatigue",
  },
  {
    id: "containment",
    step: "04",
    tag: "Sub-Minute Response",
    title: "Rapid Containment & Remediation",
    description:
      "Immediate host isolation, compromised credential revocation, and guided remediation playbooks stopping ransomware and lateral spread fast.",
    capability: "Host Isolation · Automated Playbooks",
  },
];

const SOC_ASSURANCE_METRICS = [
  {
    value: "24/7/365",
    label: "Continuous SOC Monitoring & Alert Triage",
  },
  {
    value: "< 15 Min",
    label: "Targeted Mean Time to Detect & Triage",
  },
  {
    value: "MITRE ATT&CK",
    label: "Adversary-Mapped Threat Detection Rules",
  },
  {
    value: "ISO & SOC 2",
    label: "Audit-Ready Telemetry & Compliance Logs",
  },
] as const;

const MANAGED_SOC_FAQS: readonly ManagedSocFaqItem[] = [
  {
    id: "included-services",
    question: "What is included in Netcradus 24/7 Managed SOC services?",
    answer:
      "Netcradus Managed SOC delivers continuous log ingestion and SIEM normalization, 24/7/365 Tier 1–3 analyst alert triage, proactive MITRE ATT&CK threat hunting, ACIS™ cross-vector behavioral correlation, and guided or automated incident containment across endpoints, cloud workloads, networks, and identity systems.",
  },
  {
    id: "siem-integration-speed",
    question:
      "How quickly does Netcradus integrate with our existing SIEM, EDR, and cloud stack?",
    answer:
      "Standard cloud, identity, firewall, and endpoint telemetry connectors integrate with zero operational downtime. Our onboarding engineers configure ingestion pipelines, tune detection baselines, and validate incident response playbooks across hybrid cloud and on-premises environments.",
  },
  {
    id: "comanaged-vs-managed",
    question:
      "What is the difference between Co-Managed SOC and Fully Managed SOC?",
    answer:
      "Fully Managed SOC delegates end-to-end 24/7 monitoring, investigation, and containment playbooks directly to Netcradus analysts. Co-Managed SOC seamlessly augments your internal SecOps team with after-hours coverage, Tier 2/3 escalation support, threat hunting, and shared telemetry visibility.",
  },
  {
    id: "compliance-frameworks",
    question: "Which regulatory and compliance frameworks does Managed SOC support?",
    answer:
      "Netcradus maintains audit-ready retention logs, incident timelines, and detection mappings aligned with ISO/IEC 27001, SOC 2 Type II, PCI DSS 4.0, HIPAA/HITECH, NIST CSF 2.0, and GDPR security monitoring controls.",
  },
  {
    id: "reduce-alert-fatigue",
    question: "How does Netcradus reduce alert fatigue and false positives?",
    answer:
      "Instead of forwarding raw single-source alerts, ACIS™ correlates related signals across endpoint, identity, firewall, and cloud control planes into verified attack chains before Tier 2/3 analysts escalate actionable remediation steps to your team.",
  },
];

const MANAGED_SOC_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Netcradus Managed SOC Services",
      serviceType: "Managed Security Operations Center (SOCaaS)",
      provider: {
        "@type": "Organization",
        name: "Netcradus",
      },
      areaServed: "Global",
      description:
        "24/7/365 enterprise Managed SOC monitoring, SIEM & XDR log correlation, proactive MITRE ATT&CK threat hunting, and rapid incident containment.",
    },
    {
      "@type": "FAQPage",
      mainEntity: MANAGED_SOC_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ManagedSocSolutionPage() {
  return (
    <div className="flex flex-col bg-white text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(MANAGED_SOC_JSON_LD),
        }}
      />
      {/* ── 1. Full-Bleed SOC Background + Precision-Aligned Glassmorphism Card ── */}
      <section
        aria-label="Managed SOC Overview"
        className="relative flex w-full min-h-[520px] lg:min-h-[570px] items-center overflow-hidden bg-[#080D14] py-10 sm:py-12 lg:py-14 text-white"
      >
        {/* Full-Bleed Enterprise SOC Photograph Background */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/solutions/managed-soc-room-hd.jpg"
            alt="Netcradus enterprise Security Operations Centre featuring panoramic threat monitoring walls and curved multi-display workstations"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle Cinematic Depth Vignette Leaving Right SOC Floor Crisp & Clear */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#080D14]/55 via-[#080D14]/25 to-[#080D14]/65 md:bg-gradient-to-r md:from-[#080D14]/72 md:via-[#080D14]/25 md:to-[#080D14]/15"
          />
          <div
            aria-hidden="true"
            className="tech-grid-dark absolute inset-0 opacity-15 [mask-image:linear-gradient(to_right,#000_0%,transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 46% 52% at 75% 48%, rgba(255, 119, 0, 0.07) 0%, transparent 72%)",
            }}
          />
        </div>

        {/* Exact Same Container Width & Padding as Navbar & Workflow Sections */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[540px]">
            <div className="relative overflow-hidden rounded-[22px] border border-white/18 bg-[#0B1018]/66 bg-gradient-to-br from-white/[0.11] via-white/[0.04] to-transparent p-6 sm:p-7 lg:p-8 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_28px_72px_-16px_rgba(0,0,0,0.72)]">
              {/* Subtle Specular Glass Top Rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />

              <div className="relative z-10 space-y-4 sm:space-y-5">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-[#FF7700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Solutions</span>
                </Link>

                <div className="space-y-3.5">
                  <p className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-manrope text-[8.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.15em] text-[#F8FAFC]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7700]"
                    />
                    <span>SECURITY OPERATIONS · 24/7 THREAT MONITORING</span>
                  </p>

                  <h1 className="font-manrope text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[50px] leading-[1.06]">
                    Managed <span className="text-[#FF7700]">SOC</span>
                  </h1>

                  <p className="text-[15px] leading-relaxed text-slate-200 sm:text-base sm:leading-[1.65]">
                    Stay ahead of evolving cyber threats with 24/7 security
                    monitoring, expert-led threat hunting, and rapid incident
                    response. Our security analysts continuously monitor your
                    environment to detect, investigate, and contain threats
                    before they disrupt your business.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF7700] px-6 py-3 font-manrope text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(255,119,0,0.5)] transition-colors duration-200 hover:bg-[#E96800] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                  >
                    <span>Schedule a SOC Consultation</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/products/acis"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FF7700]/65 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                  >
                    <span>Explore ACIS™</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Enterprise Managed SOC Defense Workflow ── */}
      <section
        aria-label="Managed SOC Capabilities"
        className="relative w-full overflow-hidden border-t border-white/15 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(115deg, #274C9E 0%, #177D9C 38%, #169C98 68%, #D9A726 100%)",
        }}
      >
        {/* Subtle Atmospheric Vignette, Luminous Glass-Depth Orbs & Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 0%, rgba(11,16,24,0.22) 0%, transparent 75%), radial-gradient(circle 340px at 22% 58%, rgba(255,255,255,0.16) 0%, transparent 70%), radial-gradient(circle 360px at 60% 42%, rgba(125,249,255,0.16) 0%, transparent 70%), radial-gradient(circle 320px at 86% 72%, rgba(255,209,71,0.22) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="tech-grid-dark pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_35%,transparent_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-12">
          {/* Two-Column Editorial Section Header */}
          <header className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#FF7700]"
                />
                <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  MANAGED SOC DEFENSE WORKFLOW
                </p>
              </div>
              <h2 className="font-manrope text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px] leading-[1.12] drop-shadow-[0_2px_14px_rgba(10,20,45,0.22)]">
                Always-On Threat Detection &amp;{" "}
                <span className="text-[#FFD147]">
                  Enterprise Incident Response
                </span>
              </h2>
            </div>

            <p className="lg:col-span-5 text-base leading-relaxed text-white/90">
              Netcradus unifies SIEM log management, XDR telemetry, and
              analyst-led threat hunting so every intrusion attempt is verified
              and contained before operational disruption occurs.
            </p>
          </header>

          {/* Connected 4-Stage Operational Grid */}
          <ManagedSocWorkflowCards stages={SOC_STAGES} />

          {/* Enterprise SLA & Compliance Assurance Strip (Frosted Glass) */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.6)",
              backgroundImage:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0.05) 100%)",
              backdropFilter: "blur(24px) saturate(175%)",
              WebkitBackdropFilter: "blur(24px) saturate(175%)",
              borderColor: "rgba(255, 255, 255, 0.68)",
              boxShadow:
                "inset 0 1px 1.5px rgba(255, 255, 255, 0.9), inset 0 -1px 1px rgba(255, 255, 255, 0.22), 0 18px 40px -16px rgba(9, 20, 46, 0.28)",
            }}
            className="grid grid-cols-1 rounded-2xl border sm:grid-cols-2 lg:grid-cols-4"
          >
            {SOC_ASSURANCE_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="flex flex-col justify-center border-b border-slate-900/12 px-6 py-5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span className="font-manrope text-xl font-bold tracking-tight text-[#0B1220]">
                  {metric.value}
                </span>
                <span className="mt-1 text-xs leading-snug text-[#1E293B]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Enterprise Hybrid SOC Coverage & FAQ ── */}
      <ManagedSocCoverageSection faqs={MANAGED_SOC_FAQS} />

      {/* ── 4. Enterprise Deployment CTA Band ── */}
      <section
        aria-label="Managed SOC Enterprise Deployment"
        className="w-full border-t border-[#E3E7EC] bg-[#F7F9FC] pt-16 sm:pt-20 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl border border-[#E3E7EC] bg-white p-8 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.12)] sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
              <span>ENTERPRISE DEPLOYMENT</span>
            </div>
            <h2 className="font-manrope text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Strengthen your security operations with 24/7 Managed SOC coverage.
            </h2>
            <p className="text-sm leading-relaxed text-[#586579] sm:text-base">
              Connect with Netcradus cybersecurity architects to tailor continuous
              monitoring and incident response for your environment.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#111827] px-7 py-3.5 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#FF7700]"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
