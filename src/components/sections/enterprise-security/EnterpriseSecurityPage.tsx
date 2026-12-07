"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Database,
  Eye,
  FileCheck2,
  Fingerprint,
  Layers3,
  LockKeyhole,
  Network,
  Radar,
  ShieldCheck,
  Users,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/animations/SmoothScroll";
import { isMobileViewport, isReducedMotion } from "@/lib/animations";

const capabilities = [
  {
    title: "Enterprise Governance",
    icon: Building2,
    description:
      "Bring business units, security owners, and control frameworks into one operating view.",
    score: "87",
    findings: "12",
    risk: "Review",
    scope: ["North America", "Europe & UK", "Asia Pacific"],
    controls: ["Ownership mapped", "Policies aligned", "Evidence in progress"],
    activity: [
      "Quarterly access review opened",
      "Business unit baseline updated",
      "New control owner assigned",
    ],
  },
  {
    title: "Risk & Compliance",
    icon: FileCheck2,
    description:
      "Connect control requirements to evidence and prioritize gaps across regulatory obligations.",
    score: "91",
    findings: "8",
    risk: "Managed",
    scope: ["ISO 27001", "SOC 2", "NIST CSF"],
    controls: ["Risk register current", "Evidence linked", "Exceptions reviewed"],
    activity: [
      "Control evidence requested",
      "Risk treatment updated",
      "Audit action reviewed",
    ],
  },
  {
    title: "Identity & Workforce",
    icon: Users,
    description:
      "Coordinate workforce access, privileged accounts, and identity safeguards across teams.",
    score: "84",
    findings: "6",
    risk: "Review",
    scope: ["Workforce access", "Privileged users", "Service identities"],
    controls: ["MFA coverage", "Access recertification", "Admin safeguards"],
    activity: [
      "Privileged access review due",
      "Dormant account flagged",
      "Identity policy updated",
    ],
  },
  {
    title: "Data & Resilience",
    icon: Database,
    description:
      "Strengthen oversight of sensitive data, critical services, and enterprise response readiness.",
    score: "89",
    findings: "4",
    risk: "Managed",
    scope: ["Critical services", "Sensitive data", "Response plans"],
    controls: ["Data owners mapped", "Recovery plans reviewed", "Response roles set"],
    activity: [
      "Recovery exercise scheduled",
      "Data owner confirmed",
      "Response contact verified",
    ],
  },
] as const;

const governanceDomains = [
  {
    icon: Network,
    title: "Global business units",
    detail:
      "Coordinate ownership, baselines, and risk reporting across subsidiaries and regions.",
  },
  {
    icon: Layers3,
    title: "Core infrastructure",
    detail:
      "Bring cloud, data center, network, and endpoint controls into a cohesive view.",
  },
  {
    icon: Fingerprint,
    title: "People & privileged access",
    detail:
      "Strengthen workforce identity, administrator oversight, and access review practices.",
  },
  {
    icon: Database,
    title: "Data & critical services",
    detail:
      "Connect sensitive data, business-critical systems, and resilience planning to clear owners.",
  },
] as const;

const outcomes = [
  {
    title: "See risk in business context",
    copy: "Connect findings to owners, critical services, and enterprise priorities.",
  },
  {
    title: "Align control ownership",
    copy: "Make responsibilities and remediation progress easier to follow.",
  },
  {
    title: "Strengthen audit readiness",
    copy: "Keep evidence, exceptions, and control status organized across teams.",
  },
  {
    title: "Guide action sooner",
    copy: "Help leaders focus attention where it can make the greatest difference.",
  },
] as const;

export function EnterpriseSecurityPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCapability, setActiveCapability] = useState(0);
  const { scrollTo } = useLenis();
  const panel = capabilities[activeCapability];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || isReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const mobile = isMobileViewport();
    const context = gsap.context(() => {
      gsap.from(root.querySelector("[data-hero-image]"), {
        scale: 1.045,
        duration: 1.15,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(root.querySelectorAll("[data-hero-reveal]"), {
        y: mobile ? 10 : 18,
        opacity: 0,
        duration: mobile ? 0.42 : 0.62,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelectorAll("[data-enterprise-node]"), {
        scrollTrigger: { trigger: "[data-enterprise-map]", start: "top 76%" },
        scale: 0.88,
        y: 12,
        opacity: 0,
        duration: 0.56,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelectorAll("[data-governance-domain]"), {
        scrollTrigger: { trigger: "[data-governance-ledger]", start: "top 78%" },
        x: mobile ? 0 : 16,
        y: mobile ? 14 : 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelectorAll("[data-outcome]"), {
        scrollTrigger: { trigger: "[data-enterprise-outcomes]", start: "top 78%" },
        x: mobile ? 0 : 16,
        y: mobile ? 12 : 0,
        opacity: 0,
        duration: 0.48,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const orbit = root.querySelector("[data-enterprise-orbit]");
      if (!mobile && orbit) {
        gsap.to(orbit, {
          rotation: 360,
          duration: 48,
          repeat: -1,
          ease: "none",
          transformOrigin: "center center",
        });
      }

      const pulse = root.querySelector("[data-enterprise-pulse]");
      if (pulse) {
        gsap.fromTo(
          pulse,
          { scale: 0.82, opacity: 0.65 },
          {
            scale: 1.5,
            opacity: 0,
            duration: 2.2,
            repeat: -1,
            ease: "power1.out",
          }
        );
      }

      gsap.from(root.querySelector("[data-closing-cta]"), {
        scrollTrigger: { trigger: "[data-closing-cta]", start: "top 86%" },
        y: 14,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const panelElement = rootRef.current?.querySelector("[data-enterprise-panel]");
    if (!panelElement || isReducedMotion()) return;

    gsap.fromTo(
      panelElement,
      { opacity: 0, x: 14 },
      {
        opacity: 1,
        x: 0,
        duration: 0.32,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeCapability]);

  const scrollToControlRoom = () =>
    scrollTo("#enterprise-control-room", { offset: -80, duration: 1 });

  return (
    <div ref={rootRef} className="overflow-hidden bg-[#FFFCF5] text-[#172427]">
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#111A20] pt-24 text-white sm:min-h-[740px] sm:pt-28">
        <Image
          data-hero-image
          src="/images/solutions/enterprise-security-hero.jpg"
          alt="Enterprise security governance visualization connecting business systems to a central protection platform"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 z-0 object-cover object-[center_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(17,26,32,0.16)_0%,rgba(17,26,32,0.02)_48%,rgba(17,26,32,0.1)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(17,26,32,0.54)_0%,transparent_38%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-14 z-10 h-[520px] w-[520px] rounded-full border border-[#F2C078]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-28 z-10 h-[380px] w-[380px] rounded-full border border-[#F2C078]/20"
        />

        <div className="relative z-20 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center px-4 pb-8 sm:min-h-[640px] sm:px-6 lg:px-8">
          <div className="max-w-md rounded-[18px] border border-white/30 bg-[#0C1722]/45 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_48px_rgba(5,12,18,0.3)] backdrop-blur-2xl">
            <p
              data-hero-reveal
              className="inline-flex items-center gap-3 font-manrope text-xs font-bold uppercase tracking-[0.24em] text-[#FFC080]"
            >
              <span className="h-px w-9 bg-[#F2A65A]" />
              NETCRADUS · ENTERPRISE SECURITY
            </p>
            <h1
              data-hero-reveal
              className="mt-4 max-w-full font-manrope text-4xl font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-4xl lg:text-[44px]"
            >
              Govern risk.
              <span className="mt-2 block text-[#F2A65A]">
                Protect the whole.
              </span>
            </h1>
            <p
              data-hero-reveal
              className="mt-4 max-w-xl text-base leading-7 text-white/90"
            >
              Connect security ownership, workforce access, compliance, and
              critical services across business units—so leaders can see where
              risk sits and teams know what to do next.
            </p>
            <div data-hero-reveal className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToControlRoom}
                className="group inline-flex items-center gap-2 rounded-md bg-[#A84F13] px-4 py-3 font-manrope text-sm font-bold text-white shadow-[0_10px_28px_rgba(168,79,19,0.22)] transition-colors hover:bg-[#873D0C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A84F13]"
              >
                Explore the control room
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md border border-white/40 bg-white/75 px-4 py-3 font-manrope text-sm font-bold text-[#283235] transition-colors hover:border-white/70 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2A65A]"
              >
                Talk to our team
              </Link>
            </div>
          </div>

          <div
            data-hero-reveal
            className="mt-auto grid max-w-2xl grid-cols-1 gap-4 border-t border-white/35 pt-6 sm:grid-cols-3 sm:gap-8"
          >
            {[
              ["01", "Shared ownership"],
              ["02", "Context-led risk"],
              ["03", "Coordinated action"],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#F2C078]">
                  {number}
                </span>
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden rounded-full border border-white/30 bg-[#111A20]/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFF1D8] backdrop-blur-md xl:block">
          Governance / Risk / Resilience
        </div>
      </section>

      <section
        id="enterprise-map"
        data-enterprise-map
        className="bg-[#F6F1E8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="grid gap-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A84F13]">
                THE ENTERPRISE OPERATING MODEL
              </p>
              <h2 className="mt-4 max-w-3xl font-manrope text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1B292D] sm:text-4xl lg:text-5xl">
                One security framework.
                <span className="text-[#9A5A2A]"> Accountable everywhere.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-[#625D55] lg:justify-self-end">
              Connect business units and critical services to shared security
              priorities while keeping local owners responsible for the
              controls that protect their environments.
            </p>
          </header>

          <div className="relative mt-10 min-h-[440px] overflow-hidden rounded-[28px] border border-[#24353A] bg-[#1B292D] shadow-[0_28px_70px_rgba(73,49,26,0.10)] sm:min-h-[480px]">
            <div
              aria-hidden="true"
              className="tech-grid-dark pointer-events-none absolute inset-0 opacity-25"
            />
            <div className="absolute left-5 top-5 z-20 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2C078] sm:left-7 sm:top-7">
              Security relationship map
            </div>
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6A45C]/35"
            />
            <div
              data-enterprise-orbit
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F2C078]/20"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F2C078]/15"
            />
            <div
              data-enterprise-pulse
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F2C078]/70"
            />

            <div
              data-enterprise-node
              className="absolute left-[4%] top-[15%] z-10 w-[43%] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md sm:left-[8%] sm:top-[17%] sm:w-[31%] sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#F2C078]" aria-hidden="true" />
                <span className="text-xs font-bold text-white">Business units</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#CBC2B2]">
                Owners, regions, shared baselines
              </p>
            </div>
            <div
              data-enterprise-node
              className="absolute right-[4%] top-[15%] z-10 w-[43%] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md sm:right-[8%] sm:top-[17%] sm:w-[31%] sm:p-4"
            >
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#F2C078]" aria-hidden="true" />
                <span className="text-xs font-bold text-white">Risk & compliance</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#CBC2B2]">
                Evidence, exceptions, remediation
              </p>
            </div>
            <div
              data-enterprise-node
              className="absolute bottom-[13%] left-[4%] z-10 w-[43%] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md sm:bottom-[15%] sm:left-[8%] sm:w-[31%] sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Fingerprint className="h-4 w-4 text-[#F2C078]" aria-hidden="true" />
                <span className="text-xs font-bold text-white">Identity controls</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#CBC2B2]">
                Workforce, admins, service accounts
              </p>
            </div>
            <div
              data-enterprise-node
              className="absolute bottom-[13%] right-[4%] z-10 w-[43%] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md sm:bottom-[15%] sm:right-[8%] sm:w-[31%] sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-[#F2C078]" aria-hidden="true" />
                <span className="text-xs font-bold text-white">Critical services</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#CBC2B2]">
                Infrastructure, data, response
              </p>
            </div>

            <div
              data-enterprise-node
              className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-[#F2C078]/50 bg-[#24353A]/95 text-center shadow-[0_0_40px_rgba(201,101,32,0.22)] sm:h-32 sm:w-32"
            >
              <ShieldCheck className="h-8 w-8 text-[#FFF0D5]" aria-hidden="true" />
              <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                Unified
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F2C078]">
                Governance
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="enterprise-control-room"
        className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="flex flex-col justify-between gap-5 border-b border-[#E8DFD2] pb-7 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A84F13]">
                EXECUTIVE CONTROL ROOM
              </p>
              <h2 className="mt-4 font-manrope text-3xl font-bold tracking-[-0.03em] text-[#1B292D] sm:text-4xl">
                Move from posture to priority.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-[#625D55]">
              Explore an illustrative view of the ownership, evidence, and
              response signals that help teams coordinate enterprise security.
            </p>
          </header>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5DCCF] bg-[#FFFDF8] shadow-[0_20px_55px_rgba(73,49,26,0.08)]">
            <div
              role="tablist"
              aria-label="Enterprise security focus areas"
              className="flex overflow-x-auto border-b border-[#E5DCCF] bg-[#EFE6D9] p-2"
            >
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                const active = index === activeCapability;
                return (
                  <button
                    key={capability.title}
                    id={`enterprise-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="enterprise-panel"
                    onClick={() => setActiveCapability(index)}
                    className={`flex min-w-[190px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-left font-manrope text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A84F13] sm:text-sm ${
                      active
                        ? "bg-white text-[#743A18] shadow-sm"
                        : "text-[#625D55] hover:bg-white/60 hover:text-[#372B20]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#BC5A16]" : "text-[#857A6D]"
                      }`}
                      aria-hidden="true"
                    />
                    {capability.title}
                  </button>
                );
              })}
            </div>

            <div
              id="enterprise-panel"
              data-enterprise-panel
              role="tabpanel"
              aria-labelledby={`enterprise-tab-${activeCapability}`}
              className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.4fr_0.6fr] lg:p-8"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-xl">
                    <h3 className="font-manrope text-xl font-bold text-[#1B292D] sm:text-2xl">
                      {panel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#625D55]">
                      {panel.description}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#DDC8A8] bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#A84F13]">
                    Example data
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#E7DED2] bg-white p-3 sm:p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#786F64]">
                      Control coverage
                    </p>
                    <p className="mt-2 font-manrope text-2xl font-bold text-[#202A2D]">
                      {panel.score}
                      <span className="text-sm text-[#8A8175]">%</span>
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E7DED2] bg-white p-3 sm:p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#786F64]">
                      Priority items
                    </p>
                    <p className="mt-2 font-manrope text-2xl font-bold text-[#202A2D]">
                      {panel.findings}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E7DED2] bg-white p-3 sm:p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#786F64]">
                      Attention
                    </p>
                    <p
                      className={`mt-2 font-manrope text-lg font-bold ${
                        panel.risk === "Managed"
                          ? "text-[#187A58]"
                          : "text-[#A84F13]"
                      }`}
                    >
                      {panel.risk}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#E7DED2] bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-[#A84F13]" aria-hidden="true" />
                      <p className="font-manrope text-xs font-bold text-[#3D3A34]">
                        Control alignment
                      </p>
                    </div>
                    <span className="text-[10px] text-[#81786D]">Illustrative</span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {[72, 86, 64].map((height, index) => (
                      <div
                        key={index}
                        className="flex h-24 items-end rounded-md bg-[#F3E9DA] px-3 pb-3"
                      >
                        <div
                          className="w-full rounded-sm bg-gradient-to-t from-[#A84F13] to-[#E6A45C]"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#E7DED2] bg-white">
                  <div className="flex items-center justify-between border-b border-[#E8E0D4] px-4 py-3">
                    <p className="font-manrope text-xs font-bold text-[#3D3A34]">
                      Recent governance activity
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#81786D]">
                      Latest
                    </span>
                  </div>
                  {panel.activity.map((event, index) => (
                    <div
                      key={event}
                      className="flex items-center gap-3 border-b border-[#E8E0D4] px-4 py-3 last:border-0"
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          index === 1 ? "bg-[#E6A45C]" : "bg-[#BC5A16]"
                        }`}
                      />
                      <span className="text-xs text-[#514D46]">{event}</span>
                      <span className="ml-auto shrink-0 text-[10px] text-[#958A7E]">
                        {index + 2}d ago
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="grid content-start gap-4">
                <div className="rounded-xl border border-[#E7DED2] bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-manrope text-xs font-bold text-[#3D3A34]">
                      Scope & ownership
                    </p>
                    <Building2
                      className="h-4 w-4 text-[#A84F13]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4 space-y-2">
                    {panel.scope.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-md bg-[#F3E8D8] px-3 py-2 text-[11px] font-semibold text-[#514D46]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D06B1F]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E7DED2] bg-white p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#3D3A34]">
                    <LockKeyhole
                      className="h-4 w-4 text-[#A84F13]"
                      aria-hidden="true"
                    />
                    Control checkpoints
                  </div>
                  <div className="mt-4 space-y-4">
                    {panel.controls.map((control, index) => (
                      <div key={control}>
                        <div className="mb-1.5 flex justify-between gap-2 text-[10px] text-[#786F64]">
                          <span>{control}</span>
                          <span>{index === 1 ? "Review" : "Tracked"}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#E6DED3]">
                          <div
                            className={`h-full rounded-full ${
                              index === 1
                                ? "w-[68%] bg-[#E6A45C]"
                                : "w-[92%] bg-[#BC5A16]"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section
        id="governance-ledger"
        data-governance-ledger
        className="border-y border-[#E8DFD2] bg-[#F6F1E8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <header className="max-w-lg">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A84F13]">
              GOVERNANCE LEDGER
            </p>
            <h2 className="mt-4 font-manrope text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1B292D] sm:text-4xl">
              Bring every layer of the enterprise into view.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#625D55]">
              A shared operating picture helps teams understand where controls
              apply, who owns them, and how they support business resilience.
            </p>
          </header>

          <div className="border-t border-[#D8CCB9]">
            {governanceDomains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <article
                  data-governance-domain
                  key={domain.title}
                  className="grid gap-3 border-b border-[#D8CCB9] py-5 sm:grid-cols-[48px_1fr_auto] sm:items-center sm:gap-5 sm:py-6"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.12em] text-[#9C754A]">
                    0{index + 1}
                  </span>
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFE2CF] text-[#A84F13]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-manrope text-base font-bold text-[#283235] sm:text-lg">
                        {domain.title}
                      </h3>
                      <p className="mt-1 text-sm leading-5 text-[#625D55]">
                        {domain.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="hidden h-4 w-4 text-[#9C754A] sm:block"
                    aria-hidden="true"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        data-enterprise-outcomes
        className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A84F13]">
              FROM VISIBILITY TO ACTION
            </p>
            <h2 className="mt-4 font-manrope text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1B292D] sm:text-4xl">
              Make security decisions with the whole picture.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#625D55]">
              Enterprise security works best when context, accountability, and
              follow-through stay connected.
            </p>
          </div>

          <div className="divide-y divide-[#E8DFD2] border-y border-[#E8DFD2]">
            {outcomes.map((outcome, index) => (
              <article
                data-outcome
                key={outcome.title}
                className="grid gap-2 py-5 sm:grid-cols-[44px_1fr] sm:gap-4 sm:py-6"
              >
                <span className="font-mono text-xs font-bold tracking-[0.12em] text-[#9C754A]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-manrope text-base font-bold text-[#283235] sm:text-lg">
                    {outcome.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[#625D55]">
                    {outcome.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        data-closing-cta
        className="border-t border-[#E6D8C4] bg-[#EFE2CF] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A84F13]">
              NETCRADUS ENTERPRISE SECURITY
            </p>
            <h2 className="mt-3 font-manrope text-2xl font-bold tracking-tight text-[#1B292D] sm:text-3xl">
              Bring enterprise risk into focus.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#514D46]">
              Start a conversation about governance, risk visibility, and
              security controls across your organization.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#A84F13] px-5 py-3.5 font-manrope text-sm font-bold text-white transition-colors hover:bg-[#873D0C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A84F13]"
          >
            Talk to Netcradus
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
