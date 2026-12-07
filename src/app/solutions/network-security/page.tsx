import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Laptop,
  Router,
} from "lucide-react";
import {
  ManagedSocWorkflowCards,
  type SocStageData,
} from "@/components/solutions/ManagedSocWorkflowCards";

export const metadata: Metadata = {
  title: "Network Security | Zero-Trust Network Protection",
  description:
    "Protect hybrid networks with continuous traffic visibility, identity-aware segmentation, secure connectivity, and coordinated incident response from Netcradus.",
  keywords: [
    "network security",
    "zero-trust network security",
    "network segmentation",
    "network detection and response",
    "secure remote access",
    "Netcradus",
  ],
  alternates: {
    canonical: "/solutions/network-security",
  },
  openGraph: {
    title: "Network Security | Zero-Trust Network Protection",
    description:
      "Improve network visibility, limit lateral movement, and protect users, branches, data centers, and cloud environments.",
    url: "/solutions/network-security",
    type: "website",
  },
};

const NETWORK_STAGES: readonly SocStageData[] = [
  {
    id: "ingestion",
    step: "01",
    tag: "Network Visibility",
    title: "Map Traffic & Assets",
    description:
      "Bring flow, DNS, firewall, VPN, and cloud network signals together to build a clear view of connected assets and communication paths.",
    capability: "Core · Branch · Cloud · Remote",
  },
  {
    id: "hunting",
    step: "02",
    tag: "Threat Detection",
    title: "Inspect & Investigate",
    description:
      "Identify unusual connections, risky exposure, suspicious scanning, and potential command-and-control activity across network boundaries.",
    capability: "North–South & East–West Traffic",
  },
  {
    id: "correlation",
    step: "03",
    tag: "Zero-Trust Controls",
    title: "Segment with Context",
    description:
      "Apply least-privilege access policies informed by user, device, and workload context to help prevent threats from moving laterally.",
    capability: "Identity-Aware Policy Design",
  },
  {
    id: "containment",
    step: "04",
    tag: "Response & Recovery",
    title: "Contain & Strengthen",
    description:
      "Coordinate firewall, access, and segmentation changes to isolate affected paths, reduce exposure, and support a controlled recovery.",
    capability: "Practical, Response-Ready Controls",
  },
];

const NETWORK_ASSURANCE = [
  {
    value: "Always-on",
    label: "Network visibility and threat monitoring",
  },
  {
    value: "Zero Trust",
    label: "Least-privilege access and segmentation",
  },
  {
    value: "Hybrid-ready",
    label: "Consistent protection across environments",
  },
  {
    value: "Defense in depth",
    label: "Layered prevention, detection, and response",
  },
] as const;

const NETWORK_SURFACES = [
  {
    icon: Building2,
    title: "Data Centers & Core Networks",
    description:
      "Understand critical traffic paths, protect sensitive network zones, and reduce unnecessary access between systems.",
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Environments",
    description:
      "Improve visibility across cloud networks and on-premises infrastructure while applying consistent security policies.",
  },
  {
    icon: Router,
    title: "Branches & Remote Sites",
    description:
      "Secure site-to-site connectivity and help maintain reliable access for distributed teams and business locations.",
  },
  {
    icon: Laptop,
    title: "Users & Endpoints",
    description:
      "Strengthen remote access with identity-aware controls and limit the reach of compromised devices.",
  },
] as const;

const NETWORK_FAQS = [
  {
    question: "What does a network security review cover?",
    answer:
      "A review can assess network visibility, firewall and remote-access policies, segmentation boundaries, exposed services, and how network controls fit your cloud and on-premises environments. Scope is tailored to your architecture and priorities.",
  },
  {
    question: "How does zero-trust segmentation help protect a network?",
    answer:
      "Segmentation limits which users, devices, and workloads can communicate. Applying least-privilege rules can reduce unnecessary access and make it harder for an intruder to move from one part of a network to another.",
  },
  {
    question: "Can network security work across cloud and on-premises systems?",
    answer:
      "Yes. Network controls can be planned across data centers, cloud environments, branch offices, and remote users. The specific design depends on your existing platforms, connectivity, and operational requirements.",
  },
  {
    question: "Will segmentation interrupt business operations?",
    answer:
      "Segmentation should be introduced in a planned way: understand application dependencies, define policy boundaries, validate rules, and phase enforcement. This helps reduce disruption while tightening access over time.",
  },
] as const;

const NETWORK_SECURITY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Netcradus Network Security",
      serviceType: "Network Security and Zero-Trust Segmentation",
      provider: {
        "@type": "Organization",
        name: "Netcradus",
      },
      areaServed: "Global",
      description:
        "Network visibility, threat detection, identity-aware segmentation, and response planning for hybrid enterprise environments.",
    },
    {
      "@type": "FAQPage",
      mainEntity: NETWORK_FAQS.map((faq) => ({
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

export default function NetworkSecuritySolutionPage() {
  return (
    <div className="flex flex-col bg-white text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(NETWORK_SECURITY_JSON_LD),
        }}
      />

      <section
        aria-label="Network Security Overview"
        className="relative flex min-h-[520px] w-full items-center overflow-hidden bg-[#080D14] py-10 text-white sm:py-12 lg:min-h-[570px] lg:py-14"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/solutions/network-security-hero.jpg"
            alt="Blue network cables connected to enterprise network switching equipment"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#080D14]/55 via-[#080D14]/30 to-[#080D14]/70 md:bg-gradient-to-r md:from-[#080D14]/78 md:via-[#080D14]/40 md:to-[#080D14]/15"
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
                "radial-gradient(ellipse 46% 52% at 75% 48%, rgba(56, 189, 248, 0.12) 0%, transparent 72%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[550px]">
            <div className="relative overflow-hidden rounded-[22px] border border-white/18 bg-[#0B1018]/66 bg-gradient-to-br from-white/[0.11] via-white/[0.04] to-transparent p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_28px_72px_-16px_rgba(0,0,0,0.72)] backdrop-blur-xl backdrop-saturate-150 sm:p-7 lg:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />

              <div className="relative z-10 space-y-4 sm:space-y-5">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-[#67E8F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Solutions</span>
                </Link>

                <div className="space-y-3.5">
                  <p className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-manrope text-[9px] font-semibold uppercase tracking-[0.1em] text-[#F8FAFC] sm:text-[10.5px] sm:tracking-[0.15em]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                    />
                    <span>NETWORK DEFENSE · ZERO-TRUST SECURITY</span>
                  </p>

                  <h1 className="font-manrope text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-4xl lg:text-[50px]">
                    Network <span className="text-[#67E8F9]">Security</span>
                  </h1>

                  <p className="text-[15px] leading-relaxed text-slate-200 sm:text-base sm:leading-[1.65]">
                    See what is happening across your network, limit unnecessary
                    access, and respond to threats with confidence. Netcradus
                    helps protect users, branches, data centers, and cloud
                    environments with practical, zero-trust security.
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0E7490] px-6 py-3 font-manrope text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(8,145,178,0.5)] transition-colors duration-200 hover:bg-[#155E75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                  >
                    <span>Schedule a Network Review</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/products/vpn"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:border-[#22D3EE]/65 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
                  >
                    <span>Explore Secure VPN</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Network Security Capabilities"
        className="relative w-full overflow-hidden border-t border-white/15 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        style={{
          background:
            "linear-gradient(115deg, #10243A 0%, #155E75 40%, #0F766E 72%, #14B8A6 100%)",
        }}
      >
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
          <header className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#22D3EE]"
                />
                <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  NETWORK DEFENSE WORKFLOW
                </p>
              </div>
              <h2 className="font-manrope text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(10,20,45,0.22)] sm:text-4xl lg:text-[42px]">
                Build Visibility. Reduce Exposure.{" "}
                <span className="text-[#67E8F9]">Protect Every Connection.</span>
              </h2>
            </div>

            <p className="text-base leading-relaxed text-white/90 lg:col-span-5">
              Bring network context, detection, least-privilege policies, and
              response planning together to protect how your people and systems
              connect.
            </p>
          </header>

          <ManagedSocWorkflowCards stages={NETWORK_STAGES} theme="network" />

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
            {NETWORK_ASSURANCE.map((item) => (
              <div
                key={item.value}
                className="flex flex-col justify-center border-b border-slate-900/12 px-6 py-5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span className="font-manrope text-xl font-bold tracking-tight text-[#0B1220]">
                  {item.value}
                </span>
                <span className="mt-1 text-xs leading-snug text-[#1E293B]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="network-coverage"
        aria-label="Network Security Coverage"
        className="relative w-full border-t border-[#E3E7EC] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl space-y-10">
          <header className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E7490]">
                PROTECTION ACROSS YOUR NETWORK
              </p>
              <h2 className="font-manrope text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                Secure the Paths That{" "}
                <span className="text-[#0E7490]">Keep Business Moving</span>
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#475569] lg:col-span-5">
              Extend security beyond the perimeter. Apply clear visibility and
              access controls across the infrastructure your teams rely on.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NETWORK_SURFACES.map((surface) => {
              const Icon = surface.icon;
              return (
                <article
                  key={surface.title}
                  className="rounded-2xl border border-[#E3E7EC] bg-[#F8FAFC] p-6 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.22)] transition-colors hover:border-[#67E8F9]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A5F3FC] bg-gradient-to-br from-[#ECFEFF] to-[#CFFAFE] text-[#0E7490] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_14px_-4px_rgba(8,145,178,0.18)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-manrope text-lg font-bold leading-snug text-[#0F172A]">
                    {surface.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {surface.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E3E7EC] bg-[#F8FAFC]/80 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            <div className="space-y-3 lg:col-span-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E7490]">
                NETWORK SECURITY FAQ
              </p>
              <h2 className="font-manrope text-2xl font-bold leading-tight tracking-[-0.015em] text-[#0F172A] sm:text-3xl">
                Planning a More Secure Network
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Learn how visibility, segmentation, and secure connectivity can
                work together across your environment.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {NETWORK_FAQS.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="group overflow-hidden rounded-xl border border-[#E3E7EC] bg-white transition-colors open:border-[#67E8F9] open:shadow-[0_8px_24px_-12px_rgba(8,145,178,0.2)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-manrope text-left text-sm font-bold text-[#0F172A] marker:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E7490] sm:text-[15px] [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#0E7490] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="border-t border-[#F1F5F9] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#475569]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Network Security Consultation"
        className="w-full border-t border-[#E3E7EC] bg-[#F7F9FC] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl border border-[#E3E7EC] bg-white p-8 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.12)] sm:p-12 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7490]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
              <span>NETWORK SECURITY REVIEW</span>
            </div>
            <h2 className="font-manrope text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Make every connection part of a stronger defense.
            </h2>
            <p className="text-sm leading-relaxed text-[#586579] sm:text-base">
              Work with Netcradus to assess your network architecture and
              prioritize practical steps toward better visibility and
              zero-trust protection.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#0E7490] px-7 py-3.5 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#155E75]"
          >
            <span>Talk to an Expert</span>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
