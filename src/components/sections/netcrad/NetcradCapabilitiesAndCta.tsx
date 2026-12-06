"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Activity,
  ArrowRight,
  FileCheck2,
  Key,
  Layers,
  Network,
  Shield,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CAPABILITIES = [
  {
    title: "Continuous Attack Surface Inventory",
    description:
      "Automatically tracks every exposed IP, domain, API route, cloud bucket, and shadow asset as deployments change.",
    Icon: Network,
  },
  {
    title: "Configuration Drift Detection",
    description:
      "Flags insecure firewall rule changes, TLS downgrades, and IAM privilege escalations within minutes of drift.",
    Icon: Layers,
  },
  {
    title: "Credential & Secret Hygiene",
    description:
      "Audits expired certificates, unrotated service tokens, weak cipher suites, and exposed secret references.",
    Icon: Key,
  },
  {
    title: "Non-Intrusive Deep Scanning",
    description:
      "Assesses production environments safely without destabilizing latency-sensitive services or databases.",
    Icon: Activity,
  },
  {
    title: "Compliance Evidence Automation",
    description:
      "Exports audit-ready control attestation mapped to ISO 27001, SOC 2 Type II, PCI-DSS, and NIST frameworks.",
    Icon: FileCheck2,
  },
  {
    title: "Closed-Loop Remediation Verification",
    description:
      "Re-tests resolved findings automatically so security teams close tickets with cryptographic verification.",
    Icon: Shield,
  },
] as const;

export function NetcradCapabilitiesAndCta() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* ── 7. KEY PRODUCT CAPABILITIES ── */}
      <section
        id="capabilities"
        aria-label="Key Product Capabilities"
        className="border-t border-white/10 bg-black py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
              06 / KEY CAPABILITIES
            </p>
            <h2 className="font-manrope text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Engineered for deep enterprise visibility.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.Icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                  }}
                  className="group rounded-2xl border border-white/10 bg-[#080A0E] p-6 transition-all duration-300 hover:border-[#F47721]/45"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F47721] transition-colors group-hover:bg-[#F47721]/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-manrope text-lg font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 font-manrope text-sm leading-relaxed text-[#9CA3AF]">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. FINAL CALL TO ACTION ── */}
      <section
        aria-label="Schedule a NETCRAD Security Audit Demo"
        className="border-t border-white/10 bg-[#050608] py-20 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(ellipse_75%_85%_at_85%_50%,rgba(244,119,33,0.18),transparent_65%),#080A0F] p-8 sm:p-12 lg:p-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F47721]">
                  NETCRAD | INTELLIGENT SECURITY AUDIT
                </p>
                <h2 className="font-manrope text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Uncover hidden exposure before adversaries find it.
                </h2>
                <p className="font-manrope text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                  Schedule an architecture walkthrough with Netcradus security
                  specialists to see NETCRAD map and audit your digital assets.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?product=netcrad"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 py-3.5 font-manrope text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:scale-[1.02] hover:bg-[#F3F4F6]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-black/50 px-7 py-3.5 font-manrope text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-[#F47721]/60 hover:bg-white/10"
                >
                  <span>Explore Products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
