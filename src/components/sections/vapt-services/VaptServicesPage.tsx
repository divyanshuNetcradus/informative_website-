"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Cloud,
  Code2,
  FileCheck2,
  FileText,
  Globe2,
  KeyRound,
  LockKeyhole,
  Network,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Target,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isMobileViewport, isReducedMotion } from "@/lib/animations";

const coverageAreas = [
  {
    icon: Globe2,
    number: "01",
    title: "External perimeter",
    image: "/images/solutions/network-security-hero.jpg",
    description:
      "Review internet-facing assets, remote access, and security configurations across the agreed footprint.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Web apps & APIs",
    image: "/images/technology/cap-04-vulnerability-management.jpg",
    description:
      "Assess application security controls, authentication flows, and data handling in authorized environments.",
  },
  {
    icon: Cloud,
    number: "03",
    title: "Cloud environments",
    image: "/images/solutions/cloud-security-hero.jpg",
    description:
      "Identify configuration and access risks across selected cloud accounts, workloads, and services.",
  },
  {
    icon: Network,
    number: "04",
    title: "Internal networks",
    image: "/images/solutions/infrastructure.webp",
    description:
      "Evaluate network boundaries, security baselines, and exposure across approved internal systems.",
  },
  {
    icon: KeyRound,
    number: "05",
    title: "Identity & access",
    image: "/images/solutions/identity-access-management-hero.jpg",
    description:
      "Review access controls and identity safeguards that protect users, administrators, and services.",
  },
  {
    icon: Smartphone,
    number: "06",
    title: "Mobile applications",
    image: "/images/solutions/vapt/mobile-applications.jpg",
    description:
      "Check mobile app security and supporting services against your agreed testing requirements.",
  },
] as const;

const assessmentSteps = [
  {
    icon: FileCheck2,
    number: "01",
    title: "Agree the scope",
    description:
      "Confirm written authorization, in-scope assets, testing windows, and escalation contacts.",
  },
  {
    icon: Target,
    number: "02",
    title: "Assess & validate",
    description:
      "Combine automated checks with expert review to verify findings and remove unnecessary noise.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Prioritize action",
    description:
      "Connect evidence to severity and business context, with practical remediation guidance.",
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Retest & close",
    description:
      "Recheck agreed findings after remediation and document the outcome for your team.",
  },
] as const;

const reportContents = [
  "Executive summary for decision-makers",
  "Validated findings with supporting evidence",
  "Prioritized remediation recommendations",
  "Retest results and closure status",
] as const;

const engagementSafeguards = [
  {
    icon: BadgeCheck,
    title: "Written authorization",
    description:
      "Testing starts only after the engagement and its boundaries are approved.",
  },
  {
    icon: LockKeyhole,
    title: "Defined scope",
    description:
      "Systems, schedules, and escalation paths are agreed with your team in advance.",
  },
  {
    icon: ShieldCheck,
    title: "Controlled validation",
    description:
      "Testing is coordinated to reduce operational disruption and protect your data.",
  },
] as const;

export function VaptServicesPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || isReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const mobile = isMobileViewport();
    const context = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-vapt-hero]"), {
        y: mobile ? 10 : 18,
        opacity: 0,
        duration: mobile ? 0.4 : 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const photo = root.querySelector("[data-vapt-photo]");
      if (photo) {
        gsap.from(photo, {
          scale: 1.04,
          duration: 1.1,
          ease: "power2.out",
          clearProps: "transform",
        });
      }

      gsap.from(root.querySelectorAll("[data-vapt-coverage-card]"), {
        scrollTrigger: { trigger: "[data-vapt-coverage]", start: "top 78%" },
        y: 18,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelectorAll("[data-vapt-step]"), {
        scrollTrigger: { trigger: "[data-vapt-process]", start: "top 78%" },
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelectorAll("[data-vapt-report-item]"), {
        scrollTrigger: { trigger: "[data-vapt-report]", start: "top 78%" },
        x: mobile ? 0 : 14,
        y: mobile ? 12 : 0,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const reticle = root.querySelector("[data-vapt-reticle]");
      if (!mobile && reticle) {
        gsap.to(reticle, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: "none",
          transformOrigin: "center center",
        });
      }

      gsap.from(root.querySelector("[data-vapt-cta]"), {
        scrollTrigger: { trigger: "[data-vapt-cta]", start: "top 86%" },
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="overflow-hidden bg-[#F4F5EF] text-[#172429]">
      <section
        aria-labelledby="vapt-title"
        className="relative isolate min-h-[700px] overflow-hidden bg-[#101820] pt-24 text-white sm:pt-28"
      >
        <div className="absolute inset-0">
          <Image
            data-vapt-photo
            src="/images/solutions/vapt-services-hero.jpg"
            alt="Security professional reviewing assessment dashboards beside a digital vulnerability analysis display"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 68vw"
            className="object-cover object-[center_44%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,24,32,0.58)_0%,rgba(16,24,32,0.48)_42%,rgba(16,24,32,0.25)_72%,rgba(16,24,32,0.2)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(16,24,32,0.8)_0%,transparent_32%)]"
        />
        <div
          data-vapt-reticle
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-[18%] hidden h-[390px] w-[390px] rounded-full border border-dashed border-[#D6F36A]/25 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] top-[24%] hidden h-[270px] w-[270px] rounded-full border border-[#D6F36A]/20 lg:block"
        />

        <div className="relative z-10 mx-auto flex min-h-[610px] max-w-7xl flex-col justify-center px-4 pb-14 sm:px-6 lg:min-h-[640px] lg:px-8">
          <div className="w-full max-w-[520px] rounded-[28px] border border-white/25 bg-[#101820]/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_32px_96px_rgba(0,0,0,0.48)] ring-1 ring-white/10 backdrop-blur-2xl sm:p-5 lg:p-5">
            <div className="max-w-2xl">
              <p
                data-vapt-hero
                className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D6F36A]"
              >
                <span className="h-px w-8 bg-[#D6F36A]" />
                SECURITY ASSESSMENT · VAPT
              </p>
              <h1
                id="vapt-title"
                data-vapt-hero
                className="mt-4 max-w-2xl font-manrope text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[44px]"
              >
                Know what&apos;s exposed.
                <span className="mt-2 block text-[#D6F36A]">
                  Fix what matters.
                </span>
              </h1>
              <p
                data-vapt-hero
                className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8"
              >
                Authorized vulnerability assessments and penetration tests that
                help you identify, validate, and prioritize security gaps across
                your digital environment.
              </p>
              <div data-vapt-hero className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#D6F36A] px-5 py-3.5 font-manrope text-sm font-bold text-[#172429] transition-colors hover:bg-[#E4FF8A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6F36A]"
                >
                  Plan an assessment
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#vapt-process"
                  className="inline-flex items-center rounded-md border border-white/30 bg-white/[0.06] px-5 py-3.5 font-manrope text-sm font-bold text-white transition-colors hover:border-[#D6F36A]/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6F36A]"
                >
                  See our approach
                </Link>
              </div>
              <p
                data-vapt-hero
                className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-300"
              >
                <ShieldCheck className="h-4 w-4 text-[#D6F36A]" aria-hidden="true" />
                Testing is limited to agreed, authorized scope.
              </p>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-xs font-semibold text-slate-200 sm:text-sm">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6F36A]" />
              Scope-first engagements
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6F36A]" />
              Evidence-led findings
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6F36A]" />
              Retesting included
            </span>
          </div>

          <div className="absolute bottom-8 right-8 hidden rounded-full border border-white/25 bg-[#101820]/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#E8F4C5] backdrop-blur-md xl:block">
            Authorized testing · agreed scope
          </div>
        </div>
      </section>

      <section
        id="vapt-coverage"
        data-vapt-coverage
        aria-labelledby="vapt-coverage-title"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="grid gap-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#657A2E]">
                ASSESS THE ATTACK SURFACE
              </p>
              <h2
                id="vapt-coverage-title"
                className="mt-4 max-w-3xl font-manrope text-3xl font-bold leading-tight tracking-[-0.035em] text-[#172429] sm:text-4xl lg:text-5xl"
              >
                One engagement. A clearer view of risk.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-[#5D686A] lg:justify-self-end sm:text-base">
              Select the systems that matter most. We tailor each assessment to
              your environment, objectives, and approved scope.
            </p>
          </header>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coverageAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.number}
                  data-vapt-coverage-card
                  className="group relative min-h-[340px] overflow-hidden rounded-2xl border border-[#DCE1D6] bg-[#FBFCF8] transition duration-300 hover:-translate-y-1 hover:border-[#A9BE67] hover:shadow-[0_18px_48px_rgba(27,42,30,0.1)]"
                >
                  <div className="relative h-40 overflow-hidden sm:h-44">
                    <Image
                      src={area.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101820]/55 via-transparent to-[#101820]/10"
                    />
                    <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D6F36A] text-[#506622] shadow-lg">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="absolute right-5 top-5 rounded-full border border-white/35 bg-[#101820]/55 px-3 py-1.5 font-mono text-xs font-bold tracking-[0.14em] text-white backdrop-blur-md">
                      {area.number}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-manrope text-lg font-bold text-[#172429]">
                      {area.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#5D686A]">
                      {area.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="vapt-process"
        data-vapt-process
        aria-labelledby="vapt-process-title"
        className="relative overflow-hidden bg-[#111B21] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(214,243,106,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(214,243,106,0.12)_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div className="relative mx-auto max-w-7xl">
          <header className="flex flex-col justify-between gap-5 border-b border-white/15 pb-7 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6F36A]">
                A CONTROLLED FOUR-STEP ENGAGEMENT
              </p>
              <h2
                id="vapt-process-title"
                className="mt-4 font-manrope text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              >
                Clear process. Useful outcomes.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
              Your team stays informed from scoping through final retest, with
              agreed contacts and checkpoints at every stage.
            </p>
          </header>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute left-[8%] right-[8%] top-6 hidden h-px bg-[#D6F36A]/35 lg:block"
            />
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {assessmentSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} data-vapt-step className="relative">
                    <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6F36A]/50 bg-[#17252A] text-[#D6F36A] shadow-[0_0_0_7px_#111B21]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#D6F36A]">
                        STEP {step.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-manrope text-lg font-bold">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-300">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="vapt-report"
        data-vapt-report
        aria-labelledby="vapt-report-title"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#657A2E]">
              FROM FINDINGS TO FIXES
            </p>
            <h2
              id="vapt-report-title"
              className="mt-4 font-manrope text-3xl font-bold leading-tight tracking-[-0.035em] text-[#172429] sm:text-4xl"
            >
              A report your team can put to work.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#5D686A] sm:text-base">
              Get a prioritized view of validated issues, the business context
              behind them, and practical next steps for remediation.
            </p>

            <ul className="mt-7 space-y-4">
              {reportContents.map((item) => (
                <li
                  key={item}
                  data-vapt-report-item
                  className="flex items-start gap-3 border-b border-[#DCE1D6] pb-4 text-sm font-semibold text-[#29383A] last:border-0"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDEAAE] text-[#43571D]">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-[#27383D] bg-[#17252A] p-5 text-white shadow-[0_28px_70px_rgba(16,24,32,0.2)] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D6F36A]/20"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6F36A] text-[#172429]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-manrope text-sm font-bold">
                      Assessment report
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Illustrative preview
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#D6F36A]/35 bg-[#D6F36A]/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#D6F36A]">
                  Evidence-led
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold text-slate-200">
                    Engagement summary
                  </p>
                  <span className="font-mono text-[10px] text-slate-400">
                    REPORT VIEW
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Scope", "Agreed assets"],
                    ["Validation", "Findings reviewed"],
                    ["Priority", "Business context"],
                    ["Follow-up", "Retest documented"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/10 bg-[#101B20]/70 p-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                        {label}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-lg bg-[#D6F36A]/10 px-3 py-3 text-xs font-medium text-[#E4F6B1]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Recommendations linked to verified evidence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="vapt-safeguards-title"
        className="border-y border-[#DCE1D6] bg-[#EAEEDC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#657A2E]">
              RESPONSIBLE BY DESIGN
            </p>
            <h2
              id="vapt-safeguards-title"
              className="mt-3 font-manrope text-2xl font-bold tracking-[-0.03em] text-[#172429] sm:text-3xl"
            >
              Testing that respects your environment.
            </h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {engagementSafeguards.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#526827] shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-manrope text-base font-bold text-[#172429]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#566265]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        data-vapt-cta
        aria-labelledby="vapt-cta-title"
        className="bg-[#D6F36A] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#465B1E]">
              START WITH A CONVERSATION
            </p>
            <h2
              id="vapt-cta-title"
              className="mt-3 font-manrope text-2xl font-bold tracking-tight text-[#172429] sm:text-3xl"
            >
              Build a VAPT plan around your priorities.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#39463B] sm:text-base">
              Tell us what you need to assess. We&apos;ll help define an
              authorized scope and a practical next step.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#172429] px-5 py-3.5 font-manrope text-sm font-bold text-white transition-colors hover:bg-[#2B3C3F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172429]"
          >
            Talk to an assessor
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
