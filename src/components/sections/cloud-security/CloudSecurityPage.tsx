"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Cloud,
  CloudCog,
  Database,
  Eye,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Network,
  Radar,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/animations/SmoothScroll";
import { isMobileViewport, isReducedMotion } from "@/lib/animations";
import { CloudSecurityRobot } from "./CloudSecurityRobot";

const flowSteps = [
  { icon: Cloud, title: "Cloud Accounts", copy: "Unified cloud inventory" },
  { icon: ShieldCheck, title: "Security Posture", copy: "Prioritize misconfigurations" },
  { icon: Server, title: "Workload Protection", copy: "Secure active workloads" },
  { icon: Eye, title: "Continuous Monitoring", copy: "Detect changes in real time" },
] as const;

const capabilities = [
  {
    title: "Cloud Security Posture",
    icon: CloudCog,
    description: "Find misconfigurations, measure compliance, and close the exposures that matter.",
  },
  {
    title: "Workload Protection",
    icon: Server,
    description: "Protect compute, containers, and serverless workloads from build time through runtime.",
  },
  {
    title: "Identity & Access Security",
    icon: KeyRound,
    description: "Understand entitlements and enforce least privilege across human and machine identities.",
  },
  {
    title: "Threat Detection",
    icon: Radar,
    description: "Correlate suspicious cloud activity and accelerate investigation and response.",
  },
] as const;

const dashboardPanels = [
  {
    score: "92",
    scoreLabel: "Posture score",
    finding: "18",
    findingLabel: "Open findings",
    risk: "Low",
    accounts: ["Production AWS", "Azure Core", "GCP Analytics"],
  },
  {
    score: "87",
    scoreLabel: "Protected workloads",
    finding: "11",
    findingLabel: "Runtime alerts",
    risk: "Medium",
    accounts: ["Kubernetes Prod", "Serverless US", "App Containers"],
  },
  {
    score: "95",
    scoreLabel: "Identity health",
    finding: "7",
    findingLabel: "High-risk grants",
    risk: "Low",
    accounts: ["Human Admin", "Service Accounts", "Federated Roles"],
  },
  {
    score: "89",
    scoreLabel: "Detection coverage",
    finding: "24",
    findingLabel: "Signals correlated",
    risk: "Medium",
    accounts: ["CloudTrail", "Azure Activity", "GCP Audit"],
  },
] as const;

export function CloudSecurityPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const robotSectionRef = useRef<HTMLElement>(null);
  const [activeCapability, setActiveCapability] = useState(0);
  const { scrollTo } = useLenis();
  const panel = dashboardPanels[activeCapability];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || isReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const mobile = isMobileViewport();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-hero-reveal]"), {
        y: mobile ? 10 : 18,
        opacity: 0,
        duration: mobile ? 0.42 : 0.62,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (!mobile) {
        gsap.to(root.querySelector("[data-cloud-float]"), {
          y: 8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      gsap.from(root.querySelectorAll("[data-flow-step]"), {
        scrollTrigger: { trigger: "[data-flow]", start: "top 78%" },
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(root.querySelector("[data-flow-line]"), {
        scrollTrigger: { trigger: "[data-flow]", start: "top 78%" },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(root.querySelectorAll("[data-coverage-card]"), {
        scrollTrigger: { trigger: "[data-coverage]", start: "top 78%" },
        y: 18,
        opacity: 0,
        duration: 0.48,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(root.querySelector("[data-closing-cta]"), {
        scrollTrigger: { trigger: "[data-closing-cta]", start: "top 86%" },
        y: 14,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = robotSectionRef.current;
    if (!section || isReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const character = section.querySelector<HTMLElement>("[data-robot-character]");
      const scene = section.querySelector<HTMLElement>("[data-robot-scene]");
      const body = character?.querySelector<SVGGElement>("[data-robot-body]");
      const frames = character
        ? Array.from(character.querySelectorAll<SVGGElement>("[data-walk-frame]"))
        : [];
      if (!character || !scene || !body || frames.length !== 2) return;

      const sideMargin = () => scene.clientWidth * 0.07;
      const travelDistance = () =>
        Math.max(0, scene.clientWidth - character.clientWidth - sideMargin() * 2);

      const walk = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top 82%",
          end: "bottom 25%",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (trigger) => {
            const progress = trigger.progress;
            const activeFrame = Math.floor(progress * 14) % frames.length;
            frames.forEach((frame, index) => {
              frame.style.opacity = index === activeFrame ? "1" : "0";
            });
            body.setAttribute(
              "transform",
              `translate(0 ${(-Math.sin(progress * Math.PI * 7) * 2).toFixed(2)})`
            );
          },
        },
      });

      walk.fromTo(character, { x: 0 }, { x: () => travelDistance(), ease: "none" });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const panelEl = rootRef.current?.querySelector("[data-dashboard-panel]");
    if (!panelEl || isReducedMotion()) return;
    gsap.fromTo(
      panelEl,
      { opacity: 0, x: 14 },
      { opacity: 1, x: 0, duration: 0.32, ease: "power2.out", clearProps: "transform,opacity" }
    );
  }, [activeCapability]);

  const scrollToCapabilities = () => scrollTo("#cloud-capabilities", { offset: -80, duration: 1 });

  return (
    <div ref={rootRef} className="overflow-hidden bg-white text-[#0B172A]">
      <section className="relative overflow-hidden border-b border-[#E8EDF3] bg-[#F6F8FB] pt-20 pb-14 sm:pt-24 sm:pb-20 lg:min-h-[680px] lg:py-24">
        <div aria-hidden="true" className="tech-grid-pattern absolute inset-0 opacity-45" />
        <div aria-hidden="true" className="absolute left-[58%] top-[-20%] h-[520px] w-[520px] rounded-full bg-[#72C7FF]/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-xl">
            <p data-hero-reveal className="font-manrope text-xs font-bold uppercase tracking-[0.22em] text-[#D65A00]">
              Netcradus Cloud Security
            </p>
            <h1 data-hero-reveal className="mt-5 font-manrope text-[44px] font-bold leading-[1.02] tracking-[-0.04em] text-[#0B172A] sm:text-[58px] lg:text-[68px]">
              Secure every cloud.
              <span className="block text-[#4B5B70]">Stay in control.</span>
            </h1>
            <p data-hero-reveal className="mt-6 max-w-lg text-base leading-7 text-[#5D6A7C] sm:text-lg">
              Protect cloud workloads, identities, and data with unified visibility and policy-driven security across your cloud environments.
            </p>
            <div data-hero-reveal className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToCapabilities}
                className="group inline-flex items-center gap-2 rounded-md bg-[#FF7700] px-5 py-3.5 font-manrope text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,119,0,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700]"
              >
                Explore Cloud Security
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md border border-[#CBD4DF] bg-white px-5 py-3.5 font-manrope text-sm font-bold text-[#1A2940] transition-all hover:-translate-y-0.5 hover:border-[#FF7700]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700]"
              >
                Watch Demo
              </Link>
            </div>
          </div>

          <div data-hero-reveal className="relative flex min-h-[300px] items-center justify-center sm:min-h-[420px] lg:min-h-[510px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-[#74D5F2]/20 blur-3xl" />
            <div data-cloud-float className="relative aspect-[5/4] w-full max-w-[680px]">
              <Image
                src="/images/solutions/cloud-security-hero-visual.svg"
                alt="Glass-like security cloud protecting a cluster of server racks"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-contain"
              />
            </div>
            <div className="absolute bottom-[5%] right-0 z-10 rounded-lg border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_12px_32px_rgba(37,76,118,0.14)] backdrop-blur-md sm:right-[2%]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#26374D]">
                <span className="h-2 w-2 rounded-full bg-[#17A673] shadow-[0_0_0_4px_rgba(23,166,115,0.10)]" />
                Security Status
              </div>
              <p className="mt-1 font-manrope text-sm font-bold text-[#0B172A]">Cloud Protected</p>
            </div>
          </div>
        </div>
      </section>

      <section data-flow className="relative border-b border-[#E8EDF3] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.18em] text-[#708096]">Cloud security flow</p>
            <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B]">
              <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#17A673]" />Secure</span>
              <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#D97706]" />At Risk</span>
              <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#DC2626]" />Critical</span>
            </div>
          </div>
          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div data-flow-line aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[#CFD8E4] lg:block" />
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div data-flow-step key={step.title} className="relative z-10 flex items-center gap-4 rounded-xl border border-[#E5EAF0] bg-white p-4 lg:block lg:bg-transparent lg:text-center">
                  <div className="mx-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#DDE5EE] bg-white text-[#47627F] shadow-sm lg:mx-auto">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="lg:mt-4">
                    <p className="font-manrope text-sm font-bold text-[#17243A]">{step.title}</p>
                    <p className="mt-1 text-xs leading-5 text-[#758398]">{step.copy}</p>
                  </div>
                  {index < flowSteps.length - 1 && <ArrowRight className="ml-auto h-4 w-4 text-[#A2AEBB] lg:hidden" aria-hidden="true" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="cloud-capabilities" className="bg-[#F7F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#D65A00]">Unified cloud protection</p>
            <h2 className="mt-4 font-manrope text-3xl font-bold tracking-tight text-[#0B172A] sm:text-4xl lg:text-5xl">
              Know what’s exposed. Protect what matters.
            </h2>
          </header>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[0.38fr_0.62fr]">
            <div role="tablist" aria-label="Cloud security capabilities" className="flex flex-col gap-2">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                const active = index === activeCapability;
                return (
                  <button
                    key={capability.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCapability(index)}
                    className={`group relative flex min-h-[92px] items-start gap-4 rounded-xl border px-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700] ${
                      active ? "border-[#E1A26D] bg-white shadow-[0_10px_30px_rgba(20,43,72,0.07)]" : "border-transparent bg-transparent hover:border-[#DDE5EE] hover:bg-white/60"
                    }`}
                  >
                    {active && <span aria-hidden="true" className="absolute bottom-5 left-0 top-5 w-[3px] rounded-r-full bg-[#FF7700]" />}
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${active ? "bg-[#FFF1E5] text-[#D65A00]" : "bg-[#EDF2F7] text-[#61738A]"}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-manrope text-base font-bold text-[#17243A]">{capability.title}</span>
                      <span className="mt-1 block text-sm leading-5 text-[#6D7B8D]">{capability.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div data-dashboard-panel role="tabpanel" className="min-h-[500px] overflow-hidden rounded-2xl border border-[#CFD8E4] bg-[#101A28] p-3 shadow-[0_24px_60px_rgba(18,40,68,0.14)] sm:p-4">
              <div className="flex h-full min-h-[472px] flex-col rounded-xl bg-[#F7F9FC]">
                <div className="flex items-center justify-between border-b border-[#DDE5EE] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF7700]" />
                    <span className="font-manrope text-xs font-bold text-[#34465D]">Netcradus Cloud Console</span>
                  </div>
                  <span className="rounded-full border border-[#DDE5EE] bg-white px-2.5 py-1 text-[10px] font-bold text-[#5E6D7F]">LIVE</span>
                </div>
                <div className="grid flex-1 gap-3 p-3 sm:grid-cols-[1.45fr_0.55fr] sm:p-4">
                  <div className="grid content-start gap-3">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-lg border border-[#DEE5EC] bg-white p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A8999]">{panel.scoreLabel}</p>
                        <p className="mt-2 font-manrope text-2xl font-bold text-[#17243A]">{panel.score}<span className="text-sm text-[#8A98A7]">%</span></p>
                      </div>
                      <div className="rounded-lg border border-[#DEE5EC] bg-white p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A8999]">{panel.findingLabel}</p>
                        <p className="mt-2 font-manrope text-2xl font-bold text-[#17243A]">{panel.finding}</p>
                      </div>
                      <div className="rounded-lg border border-[#DEE5EC] bg-white p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A8999]">Overall risk</p>
                        <p className={`mt-2 font-manrope text-lg font-bold ${panel.risk === "Low" ? "text-[#18825A]" : "text-[#C56A00]"}`}>{panel.risk}</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#DEE5EC] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <p className="font-manrope text-xs font-bold text-[#33465C]">Environment coverage</p>
                        <span className="text-[10px] text-[#8492A3]">Last 24 hours</span>
                      </div>
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        {[72, 86, 64].map((height, index) => (
                          <div key={index} className="flex h-24 items-end rounded-md bg-[#F4F7FA] px-3 pb-3">
                            <div className="w-full rounded-sm bg-gradient-to-t from-[#56789D] to-[#78B8D9]" style={{ height: `${height}%` }} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#DEE5EC] bg-white">
                      <div className="border-b border-[#EDF1F5] px-4 py-3 font-manrope text-xs font-bold text-[#33465C]">Recent activity</div>
                      {["Policy drift remediated", "Identity grant reviewed", "Cloud workload scanned"].map((event, index) => (
                        <div key={event} className="flex items-center gap-3 border-b border-[#EDF1F5] px-4 py-3 last:border-0">
                          <span className={`h-2 w-2 rounded-full ${index === 1 ? "bg-[#D97706]" : "bg-[#17A673]"}`} />
                          <span className="text-xs text-[#4D5D70]">{event}</span>
                          <span className="ml-auto text-[10px] text-[#98A4B2]">{index + 2}m ago</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <aside className="grid content-start gap-3">
                    <div className="rounded-lg border border-[#DEE5EC] bg-white p-4">
                      <p className="font-manrope text-xs font-bold text-[#33465C]">Cloud accounts</p>
                      <div className="mt-3 space-y-2">
                        {panel.accounts.map((account) => (
                          <div key={account} className="flex items-center gap-2 rounded-md bg-[#F5F7FA] px-3 py-2 text-[11px] font-semibold text-[#53647A]">
                            <Cloud className="h-3.5 w-3.5 text-[#6688A5]" />
                            {account}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg border border-[#DEE5EC] bg-white p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#33465C]"><Fingerprint className="h-4 w-4 text-[#6688A5]" />Policy status</div>
                      <div className="mt-4 space-y-3">
                        {["Baseline", "Least privilege", "Encryption"].map((policy) => (
                          <div key={policy}>
                            <div className="mb-1 flex justify-between text-[10px] text-[#78869A]"><span>{policy}</span><span>OK</span></div>
                            <div className="h-1.5 rounded-full bg-[#E8EDF3]"><div className="h-full w-[92%] rounded-full bg-[#63A58A]" /></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={robotSectionRef} className="relative overflow-hidden bg-[#111C2D] py-12 sm:py-16">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#78CFEA]">Cloud security in action</p>
            <h2 className="mt-3 font-manrope text-3xl font-bold tracking-tight text-white sm:text-4xl">Every step across your cloud. Protected.</h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#AEBAC9]">From cloud workloads to access activity, keep visibility and protection moving together.</p>
          </div>
          <div data-robot-scene className="relative mt-8 h-[380px] overflow-hidden rounded-xl border border-white/10 shadow-[0_28px_70px_rgba(0,0,0,0.24)] sm:h-[480px] lg:h-[540px]">
            <Image
              src="/images/solutions/cloud-security-keyboard-scene.svg"
              alt=""
              fill
              sizes="100vw"
              className="select-none object-cover"
            />
            <div
              data-robot-character
              className="absolute bottom-[12%] left-[7%] z-10 aspect-[2/3] w-[clamp(8rem,18vw,14rem)] will-change-transform sm:w-[clamp(10rem,16vw,14rem)]"
            >
              <CloudSecurityRobot />
            </div>
          </div>
        </div>
      </section>

      <section data-coverage className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#D65A00]">Environment coverage</p>
            <h2 className="mt-4 font-manrope text-3xl font-bold tracking-tight text-[#0B172A] sm:text-4xl">Protection across every cloud environment</h2>
          </header>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: "Public Cloud", copy: "Extend consistent posture, identity, and workload controls across cloud accounts.", icon: Cloud },
              { title: "Private Cloud", copy: "Gain governed visibility across private infrastructure and virtualized workloads.", icon: Server },
              { title: "Hybrid Environments", copy: "Unify policy and monitoring across distributed public and private footprints.", icon: Network },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article data-coverage-card key={card.title} className="group rounded-2xl border border-[#E1E7EE] bg-[#FAFBFD] p-6 transition-all hover:-translate-y-1 hover:border-[#CAD5E1] hover:shadow-[0_16px_40px_rgba(31,52,78,0.08)]">
                  <div className="flex h-40 items-center justify-center rounded-xl border border-[#E7ECF2] bg-[radial-gradient(circle_at_50%_45%,rgba(116,189,222,0.20),transparent_55%),linear-gradient(145deg,#F7FAFC,#EDF3F7)]">
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C9D8E5] bg-white/70 text-[#557894] shadow-[0_10px_30px_rgba(80,132,164,0.12)]">
                      <Icon className="h-9 w-9" aria-hidden="true" />
                      <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#F4F7FA] bg-[#17A673] text-white"><LockKeyhole className="h-3 w-3" /></span>
                    </div>
                  </div>
                  <h3 className="mt-5 font-manrope text-xl font-bold text-[#17243A]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68778A]">{card.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E5EAF0] bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#D65A00]">Security outcomes</p>
            <h2 className="mt-4 font-manrope text-3xl font-bold tracking-tight text-[#0B172A] sm:text-4xl">Stronger cloud security. Greater peace of mind.</h2>
          </header>
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Reduce security risks", copy: "Act on the exposures with the greatest impact." },
              { icon: Eye, title: "Improve cloud visibility", copy: "Understand every account, asset, and identity." },
              { icon: Database, title: "Apply consistent policies", copy: "Enforce controls across every environment." },
              { icon: Zap, title: "Respond faster to threats", copy: "Move from signal to containment with context." },
            ].map((outcome) => {
              const Icon = outcome.icon;
              return (
                <div key={outcome.title} className="border-t border-[#CBD5E1] pt-5">
                  <Icon className="h-6 w-6 text-[#D65A00]" aria-hidden="true" />
                  <h3 className="mt-4 font-manrope text-base font-bold text-[#17243A]">{outcome.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68778A]">{outcome.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div data-closing-cta className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#101A28] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, rgba(89,190,220,0.35), transparent 55%)" }} />
          <div className="relative max-w-2xl">
            <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#78CFEA]">Netcradus Cloud Security</p>
            <h2 className="mt-4 font-manrope text-3xl font-bold tracking-tight text-white sm:text-4xl">Bring your cloud security into focus.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#BAC6D4]">Get clearer visibility, stronger protection, and more control across your cloud environments.</p>
            <Link href="/contact" className="group mt-7 inline-flex items-center gap-2 rounded-md bg-[#FF7700] px-5 py-3.5 font-manrope text-sm font-bold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700]">
              Talk to Netcradus
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
