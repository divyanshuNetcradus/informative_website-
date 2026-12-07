import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Fingerprint, KeyRound, ShieldCheck, UserCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Identity & Access Management Solution",
  description:
    "Safeguard every user, service, and session with adaptive authentication, least-privilege policies, and unified identity governance.",
};

const IAM_STAGES = [
  {
    icon: Fingerprint,
    step: "01",
    title: "Adaptive Authentication",
    description:
      "Context-aware MFA, hardware security keys, and continuous risk evaluation verifying every identity before granting access.",
  },
  {
    icon: KeyRound,
    step: "02",
    title: "Just-in-Time Privilege",
    description:
      "Zero standing administrative privileges with time-bound elevation, ephemeral credentials, and automated session revocation.",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Unified Directory Governance",
    description:
      "Centralized SSO orchestration, lifecycle provisioning, and continuous entitlement recertification across cloud and on-prem apps.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Session Risk Enforcement",
    description:
      "Real-time detection of token hijacking, impossible travel, and anomalous credential usage correlated with ACIS™ telemetry.",
  },
] as const;

export default function IdentityAccessManagementSolutionPage() {
  return (
    <div className="flex flex-col bg-white text-[#111827]">
      {/* ── 1. Dark Editorial Hero Showcase with IAM Image ── */}
      <section
        aria-label="Identity and Access Management Overview"
        className="relative w-full overflow-hidden bg-[#0B1018] pt-28 pb-16 sm:pt-32 sm:pb-24 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 78% 42%, rgba(56, 189, 248, 0.12) 0%, transparent 70%), radial-gradient(ellipse 48% 50% at 15% 75%, rgba(255, 119, 0, 0.1) 0%, transparent 68%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 font-manrope text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-[#FF7700]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Solutions</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFB066]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700] animate-pulse" />
                <span>Core Security Services · Zero-Trust Identity</span>
              </div>

              <h1 className="font-manrope text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.08]">
                Identity &amp; <span className="text-[#FF7700]">Access Management</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Safeguard every user, service, and session with adaptive
                authentication, least-privilege policies, and unified governance
                built for modern enterprise scale.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF7700] px-7 py-3.5 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E96800]"
                >
                  <span>Schedule IAM Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/products/acis"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-manrope text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FF7700]/60 hover:bg-white/10"
                >
                  <span>Explore ACIS™</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A] shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
                <Image
                  src="/images/solutions/identity-access-management-hero.jpg"
                  alt="Netcradus smart access badge authenticating against a biometric access control terminal with Access Granted confirmation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1018]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 z-10 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1018]/80 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-slate-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
                    <span>Zero-Trust Verification</span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#0B1018]/75 px-3 py-1 text-[11px] font-mono text-slate-300 backdrop-blur-md">
                    Least-Privilege Policy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. IAM Control Workflow ── */}
      <section
        aria-label="Identity and Access Management Capabilities"
        className="w-full border-t border-[#E3E7EC] bg-[#F7F9FC] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl space-y-10">
          <header className="max-w-2xl space-y-3">
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7700]">
              IDENTITY GOVERNANCE
            </p>
            <h2 className="font-manrope text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Zero-Trust Access Control at Every Boundary
            </h2>
            <p className="text-base leading-relaxed text-[#586579]">
              Continuously verify human and non-human identities, eliminate standing
              privilege, and enforce policy consistently across every environment.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IAM_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#E3E7EC] bg-white p-6 shadow-[0_8px_24px_rgba(17,24,39,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FF7700]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-widest text-[#89919B]">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-manrope text-lg font-bold text-[#111827]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#586579]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. Enterprise Deployment CTA Band ── */}
      <section
        aria-label="IAM Enterprise Deployment"
        className="w-full border-t border-[#E3E7EC] bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl border border-[#E3E7EC] bg-[#F7F9FC] p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
              <span>ENTERPRISE DEPLOYMENT</span>
            </div>
            <h2 className="font-manrope text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Enforce continuous identity assurance across your organization.
            </h2>
            <p className="text-sm leading-relaxed text-[#586579] sm:text-base">
              Work with Netcradus identity architects to unify SSO, adaptive MFA,
              and privileged access workflows without user friction.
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
