"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronDown,
  Cloud,
  KeyRound,
  Laptop,
  Network,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface CoverageDomain {
  readonly id: "endpoint" | "cloud" | "identity" | "network";
  readonly label: string;
  readonly shortLabel: string;
  readonly summary: string;
  readonly slaTarget: string;
  readonly mitreFocus: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly telemetrySources: readonly string[];
  readonly playbooks: readonly string[];
  readonly containmentAction: string;
}

export interface ManagedSocFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const COVERAGE_DOMAINS: readonly CoverageDomain[] = [
  {
    id: "endpoint",
    label: "Endpoint & XDR Protection",
    shortLabel: "Endpoint & XDR",
    summary:
      "Continuous endpoint monitoring, behavioral threat detection, and rapid host isolation across laptops, enterprise workstations, and critical servers.",
    slaTarget: "< 5 Min Endpoint Triage",
    mitreFocus: "Execution & Persistence",
    imageSrc: "/images/solutions/cybersecurity-hero.jpg",
    imageAlt:
      "Netcradus Managed SOC analyst monitoring enterprise endpoint security and global threat telemetry",
    telemetrySources: [
      "Workstation & Laptop Security Agents",
      "Production Linux & Windows Servers",
      "Behavioral Process & Memory Signals",
      "Malicious Script & File Integrity Logs",
    ],
    playbooks: [
      "Early ransomware encryption interruption & host quarantine",
      "Suspicious command execution & unauthorized script blocking",
      "Real-time detection of credential theft & privilege misuse",
    ],
    containmentAction:
      "Immediate remote host isolation and automated threat remediation backed by 24/7 SOC analyst verification.",
  },
  {
    id: "cloud",
    label: "Cloud Infrastructure & Workloads",
    shortLabel: "Cloud Security",
    summary:
      "Round-the-clock visibility across public, private, and hybrid cloud environments—protecting APIs, containers, storage, and production workloads.",
    slaTarget: "< 10 Min Cloud Response",
    mitreFocus: "Initial Access & Exfiltration",
    imageSrc: "/images/solutions/cloud-security-hero.jpg",
    imageAlt:
      "Cloud infrastructure security architecture showing encrypted workloads and managed SOC visibility",
    telemetrySources: [
      "Multi-Cloud Control Plane Audit Logs",
      "Container & Kubernetes Workload Events",
      "Cloud Storage & Database Access Trails",
      "API Gateway & Serverless Telemetry",
    ],
    playbooks: [
      "Unauthorized cloud privilege escalation & policy drift alerts",
      "Public storage exposure & anomalous data transfer monitoring",
      "Container runtime intrusion & workload anomaly containment",
    ],
    containmentAction:
      "Rapid session revocation, cloud security-group lockdown, and workload quarantine before data exposure occurs.",
  },
  {
    id: "identity",
    label: "Identity & Zero-Trust Access",
    shortLabel: "Identity & IAM",
    summary:
      "Continuous authentication monitoring to detect account takeovers, token abuse, impossible travel logins, and unauthorized privilege changes.",
    slaTarget: "< 5 Min Session Revocation",
    mitreFocus: "Credential Access & Lateral Movement",
    imageSrc: "/images/solutions/identity-access-management-hero.jpg",
    imageAlt:
      "Netcradus zero-trust identity verification and enterprise access control architecture",
    telemetrySources: [
      "Single Sign-On (SSO) & MFA Audit Trails",
      "Enterprise Directory & Privilege Logs",
      "Remote Access & Admin Session Activity",
      "Enterprise SaaS Authentication Events",
    ],
    playbooks: [
      "Compromised credential & session token hijacking detection",
      "Impossible-travel logins & brute-force lockout protection",
      "Dormant account reactivation & anomalous admin escalation",
    ],
    containmentAction:
      "Instant active session termination, account lock enforcement, and guided identity recovery.",
  },
  {
    id: "network",
    label: "Network, Firewall & Perimeter",
    shortLabel: "Network & NDR",
    summary:
      "Deep east-west and perimeter traffic inspection identifying covert command-and-control channels, lateral scanning, and unauthorized data exfiltration.",
    slaTarget: "< 15 Min Perimeter Containment",
    mitreFocus: "Command, Control & Lateral Spread",
    imageSrc: "/images/solutions/enterprise-security-hero.jpg",
    imageAlt:
      "Enterprise network perimeter defense and real-time firewall telemetry protection architecture",
    telemetrySources: [
      "Perimeter Firewalls & Intrusion Sensors",
      "Enterprise VPN & Zero-Trust Gateways",
      "Core DNS, Routing & Flow Telemetry",
      "Branch & Data Center Segment Traffic",
    ],
    playbooks: [
      "Encrypted command-and-control beacon & covert channel alerts",
      "Internal port scanning & unauthorized lateral movement blocks",
      "Anomalous outbound data staging & suspicious DNS activity",
    ],
    containmentAction:
      "Dynamic firewall rule enforcement, malicious IP blocking, and automated network segment isolation.",
  },
];

const COMPLIANCE_FRAMEWORKS = [
  "ISO/IEC 27001",
  "SOC 2 Type II",
  "PCI DSS 4.0",
  "NIST CSF 2.0",
  "HIPAA Readiness",
  "GDPR Compliance",
] as const;

const DOMAIN_ICONS: Record<CoverageDomain["id"], typeof Laptop> = {
  endpoint: Laptop,
  cloud: Cloud,
  identity: KeyRound,
  network: Network,
};

interface ManagedSocCoverageSectionProps {
  readonly faqs: readonly ManagedSocFaqItem[];
}

export function ManagedSocCoverageSection({
  faqs,
}: ManagedSocCoverageSectionProps) {
  const reducedMotion = useReducedMotion();
  const [activeDomainId, setActiveDomainId] =
    useState<CoverageDomain["id"]>("endpoint");
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? "");

  const activeDomain =
    COVERAGE_DOMAINS.find((d) => d.id === activeDomainId) ?? COVERAGE_DOMAINS[0];

  return (
    <section
      id="soc-coverage"
      aria-label="Enterprise Managed SOC Coverage and FAQ"
      className="relative w-full border-t border-[#E3E7EC] bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle Architectural Grid Texture */}
      <div
        aria-hidden="true"
        className="tech-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_20%,#000_30%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 lg:space-y-20">
        {/* ── Part A: Enterprise Coverage Matrix ── */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative & Executive Outcomes */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3E7EC] bg-[#F8FAFC] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF7700]"
              />
              <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.18em] text-[#334155]">
                ENTERPRISE SOC COVERAGE
              </p>
            </div>

            <h2 className="font-manrope text-3xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-4xl leading-[1.14]">
              Unified Security Monitoring Across{" "}
              <span className="text-[#FF7700]">Every Attack Surface</span>
            </h2>

            <p className="text-base leading-relaxed text-[#475569]">
              Eliminate visibility gaps across cloud workloads, corporate
              endpoints, identities, and network perimeters. Netcradus Managed
              SOC combines continuous SIEM and XDR telemetry with ACIS™
              behavioral correlation and dedicated 24/7 security analysts.
            </p>

            {/* Deployment & Compliance Summary List */}
            <div className="divide-y divide-[#E3E7EC] rounded-2xl border border-[#E3E7EC] bg-[#F8FAFC]/90">
              <div className="flex items-start gap-3.5 p-4 sm:p-5">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7700]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-manrope text-sm font-bold text-[#0F172A]">
                    Turnkey or Co-Managed SOC Delivery
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Operate Netcradus as your primary 24/7 security operations
                    center or extend internal IT teams with round-the-clock
                    triage and escalation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 sm:p-5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7700]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-manrope text-sm font-bold text-[#0F172A]">
                    Seamless Infrastructure Onboarding
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Fast, zero-downtime integration across hybrid cloud
                    platforms, SIEM pipelines, enterprise firewalls, and
                    endpoint telemetry.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                  Compliance-Ready Audit Reporting
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {COMPLIANCE_FRAMEWORKS.map((fw) => (
                    <span
                      key={fw}
                      className="rounded-md border border-[#E3E7EC] bg-white px-2.5 py-1 font-manrope text-[11px] font-semibold text-[#1E293B]"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Coverage Switcher with Clean Domain Image */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)]">
              {/* Domain Tabs */}
              <div
                role="tablist"
                aria-label="Managed SOC Security Domains"
                className="grid grid-cols-2 border-b border-[#E3E7EC] bg-[#F8FAFC] sm:grid-cols-4"
              >
                {COVERAGE_DOMAINS.map((domain) => {
                  const Icon = DOMAIN_ICONS[domain.id];
                  const active = domain.id === activeDomain.id;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="tab"
                      id={`soc-tab-${domain.id}`}
                      aria-selected={active}
                      aria-controls={`soc-panel-${domain.id}`}
                      onClick={() => setActiveDomainId(domain.id)}
                      className={[
                        "relative flex items-center justify-center gap-2 px-3 py-3.5 font-manrope text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF7700]",
                        active
                          ? "bg-white text-[#0F172A]"
                          : "text-[#64748B] hover:bg-white/60 hover:text-[#0F172A]",
                      ].join(" ")}
                    >
                      <Icon
                        className={[
                          "h-4 w-4 shrink-0 transition-colors",
                          active ? "text-[#FF7700]" : "text-[#94A3B8]",
                        ].join(" ")}
                        aria-hidden="true"
                      />
                      <span>{domain.shortLabel}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FF7700]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Domain Architectural Specification */}
              <div
                role="tabpanel"
                id={`soc-panel-${activeDomain.id}`}
                aria-labelledby={`soc-tab-${activeDomain.id}`}
                className="p-6 sm:p-7"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDomain.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    {/* Top Row: Clean Overview + Unobstructed High-Res Domain Image */}
                    <div className="grid grid-cols-1 gap-6 border-b border-[#EEF1F5] pb-6 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-6 space-y-3">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FFD6B0] bg-[#FFF7EF] px-3 py-1 font-mono text-[11px] font-semibold text-[#C85A00]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#FF7700]"
                          />
                          {activeDomain.slaTarget}
                        </span>

                        <h3 className="font-manrope text-xl font-bold leading-snug text-[#0F172A]">
                          {activeDomain.label}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#475569]">
                          {activeDomain.summary}
                        </p>
                      </div>

                      {/* Clean, Full-Bleed Domain Photograph / Visual (Zero Text Clutter) */}
                      <div className="md:col-span-6">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#0B1018] shadow-[0_14px_32px_-16px_rgba(11,16,24,0.35)]">
                          <Image
                            src={activeDomain.imageSrc}
                            alt={activeDomain.imageAlt}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, 380px"
                            className="object-cover object-center"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Telemetry Sources & Active Playbooks */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-3">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                          Monitored Telemetry
                        </p>
                        <ul className="space-y-2.5">
                          {activeDomain.telemetrySources.map((source) => (
                            <li
                              key={source}
                              className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7700]"
                              />
                              <span>{source}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                          Threat Detection Focus
                        </p>
                        <ul className="space-y-2.5">
                          {activeDomain.playbooks.map((playbook) => (
                            <li
                              key={playbook}
                              className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7700]"
                                aria-hidden="true"
                              />
                              <span>{playbook}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Containment Protocol Footer */}
                    <div className="flex flex-col gap-2.5 rounded-xl border border-[#E3E7EC] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
                          Response &amp; Containment
                        </span>
                        <p className="mt-0.5 text-xs font-medium text-[#0F172A] sm:text-sm">
                          {activeDomain.containmentAction}
                        </p>
                      </div>
                      <span className="shrink-0 self-start sm:self-center rounded-md bg-[#0F172A] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-200">
                        MITRE: {activeDomain.mitreFocus}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ── Part B: SEO-Structured Enterprise Managed SOC FAQ ── */}
        <div className="rounded-2xl border border-[#E3E7EC] bg-[#F8FAFC]/80 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF7700]">
                MANAGED SOC FAQ
              </p>
              <h2 className="font-manrope text-2xl font-bold tracking-[-0.015em] text-[#0F172A] sm:text-3xl leading-tight">
                Enterprise SOC Implementation &amp; Operations Questions
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Key operational details on SIEM integration timelines, analyst
                escalation, compliance reporting, and response SLAs.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={[
                      "overflow-hidden rounded-xl border bg-white transition-colors duration-200",
                      isOpen
                        ? "border-[#FFB97A] shadow-[0_8px_24px_-12px_rgba(255,119,0,0.2)]"
                        : "border-[#E3E7EC] hover:border-[#CBD5E1]",
                    ].join(" ")}
                  >
                    <h3 className="font-manrope">
                      <button
                        type="button"
                        id={`faq-btn-${faq.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0F172A] sm:text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF7700]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={[
                            "h-4 w-4 shrink-0 text-[#FF7700] transition-transform duration-200",
                            isOpen ? "rotate-180" : "",
                          ].join(" ")}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-answer-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${faq.id}`}
                        className="border-t border-[#F1F5F9] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#475569]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
