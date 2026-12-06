"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Cpu,
  Laptop,
  Monitor,
  Server,
  ShieldCheck,
  Wifi,
  WifiOff,
} from "lucide-react";
import { gsap } from "gsap";
import { motion } from "motion/react";
import { registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MonitorTab = "overview" | "inventory" | "activity";

interface SampleDevice {
  id: string;
  hostname: string;
  type: "Desktop" | "Laptop";
  os: string;
  health: "Optimal" | "Attention" | "Offline";
  status: "Online" | "Offline";
  department: string;
  lastCheckIn: string;
}

const SAMPLE_DEVICES: SampleDevice[] = [
  {
    id: "DEV-104",
    hostname: "CORP-FIN-WS04",
    type: "Desktop",
    os: "Windows 11 Pro",
    health: "Optimal",
    status: "Online",
    department: "Finance",
    lastCheckIn: "Just now",
  },
  {
    id: "DEV-219",
    hostname: "ENG-MBP-19",
    type: "Laptop",
    os: "macOS Sequoia",
    health: "Optimal",
    status: "Online",
    department: "Engineering",
    lastCheckIn: "1m ago",
  },
  {
    id: "DEV-308",
    hostname: "OPS-UBU-08",
    type: "Desktop",
    os: "Ubuntu 24.04 LTS",
    health: "Optimal",
    status: "Online",
    department: "Operations",
    lastCheckIn: "3m ago",
  },
  {
    id: "DEV-412",
    hostname: "EXEC-XPS-12",
    type: "Laptop",
    os: "Windows 11 Pro",
    health: "Attention",
    status: "Online",
    department: "Executive",
    lastCheckIn: "6m ago",
  },
  {
    id: "DEV-527",
    hostname: "HR-AIR-27",
    type: "Laptop",
    os: "macOS Sonoma",
    health: "Offline",
    status: "Offline",
    department: "People Ops",
    lastCheckIn: "2h ago",
  },
];

const SAMPLE_ACTIVITY = [
  {
    id: "act-1",
    device: "ENG-MBP-19",
    event: "Device inventory telemetry synced",
    role: "Assigned to Engineering Group",
    time: "1 min ago",
    tone: "online",
  },
  {
    id: "act-2",
    device: "CORP-FIN-WS04",
    event: "Admin role verified endpoint health status",
    role: "Managed by Regional Admin",
    time: "4 min ago",
    tone: "online",
  },
  {
    id: "act-3",
    device: "OPS-UBU-08",
    event: "OS build baseline checked against policy",
    role: "Verified by Super Admin",
    time: "11 min ago",
    tone: "accent",
  },
  {
    id: "act-4",
    device: "HR-AIR-27",
    event: "Device transitioned to standby offline state",
    role: "Last active on HQ network",
    time: "2 hrs ago",
    tone: "muted",
  },
] as const;

const OS_BREAKDOWN = [
  { name: "Windows Workstations & Laptops", count: 842, pct: 59, color: "bg-[#343B43]" },
  { name: "macOS Enterprise Fleet", count: 418, pct: 29, color: "bg-[#68747B]" },
  { name: "Linux Desktops", count: 168, pct: 12, color: "bg-[#9AA4AC]" },
] as const;

function CountUpMetric({
  target,
  duration = 1000,
}: {
  target: number;
  duration?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState<number>(target);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || doneRef.current) return;
        doneRef.current = true;
        const start = performance.now();
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(Math.round(target * eased));
          if (t < 1) rafId = requestAnimationFrame(frame);
        };
        rafId = requestAnimationFrame(frame);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [duration, prefersReducedMotion, target]);

  return <span ref={ref}>{(prefersReducedMotion ? target : val).toLocaleString()}</span>;
}

export function NetcentralHeroAndMonitor() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const heroDashboardRef = useRef<HTMLDivElement>(null);
  const monitorRef = useRef<HTMLElement>(null);

  const [monitorTab, setMonitorTab] = useState<MonitorTab>("overview");
  const [deviceFilter, setDeviceFilter] = useState<"All" | "Desktop" | "Laptop">("All");

  // GSAP Hero Entrance & Subtle Dashboard Parallax + Monitoring ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const items = heroRef.current.querySelectorAll(".hero-reveal");
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
          }
        );

        if (heroDashboardRef.current) {
          gsap.fromTo(
            heroDashboardRef.current,
            { opacity: 0, scale: 0.97, y: 18 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.85,
              delay: 0.18,
              ease: "power3.out",
            }
          );

          gsap.to(heroDashboardRef.current, {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      }

      if (monitorRef.current) {
        const cards = monitorRef.current.querySelectorAll(".monitor-stagger");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: monitorRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const filteredDevices = SAMPLE_DEVICES.filter((d) =>
    deviceFilter === "All" ? true : d.type === deviceFilter
  );

  return (
    <>
      {/* ── 1. HERO SECTION (Warm Cream 60% + Charcoal Dashboard Focal Element) ── */}
      <section
        ref={heroRef}
        id="netcentral-hero"
        aria-label="NETCENTRAL Centralized Device Intelligence Hero"
        className="relative overflow-hidden border-b border-[#E5E1D9] bg-[#F4F1EA] text-[#343B43]"
      >
        {/* Subtle Warm Editorial Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(52,59,67,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,59,67,0.045) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E5E1D9] bg-[#FAF8F3] px-4 py-1.5 shadow-[0_2px_10px_rgba(52,59,67,0.04)]">
                <span className="h-2 w-2 rounded-full bg-[#E97832]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#343B43]">
                  CENTRALIZED DEVICE INTELLIGENCE
                </span>
              </div>

              <h1 className="hero-reveal text-[clamp(2.4rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#343B43]">
                Every Device.
                <span className="mt-1 block text-[#68747B]">
                  One Command Center.
                </span>
              </h1>

              <p className="hero-reveal mt-4 text-lg font-medium tracking-[-0.015em] text-[#343B43] sm:text-xl">
                Complete Visibility. Centralized Control.
              </p>

              <p className="hero-reveal mt-4 max-w-lg text-[15.5px] font-normal leading-[1.68] text-[#68747B] sm:text-base">
                Monitor your organization&apos;s desktops and laptops from one
                centralized platform. Gain device-level visibility, manage
                role-based access and maintain control across your IT
                environment.
              </p>

              <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#device-monitoring"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#343B43] px-7 py-3.5 text-sm font-medium text-[#F4F1EA] shadow-[0_12px_28px_-10px_rgba(52,59,67,0.4)] transition-all duration-200 hover:bg-[#272D34] hover:-translate-y-0.5"
                >
                  Explore NETCENTRAL
                </a>
                <a
                  href="#capabilities-overview"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D4CFC4] bg-[#FAF8F3] px-7 py-3.5 text-sm font-medium text-[#343B43] transition-all duration-200 hover:border-[#343B43]/40 hover:bg-white"
                >
                  Discover Capabilities
                </a>
              </div>
            </div>

            {/* Right Realistic Enterprise Device Monitoring Dashboard */}
            <div className="lg:col-span-7">
              <div
                ref={heroDashboardRef}
                className="relative overflow-hidden rounded-3xl border border-[#454D57] bg-[#343B43] p-5 text-[#F4F1EA] shadow-[0_32px_80px_-24px_rgba(52,59,67,0.42)] sm:p-7"
              >
                {/* Top Window Chrome */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#D8E2DC]/15 text-[#D8E2DC]">
                      <Server className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold tracking-wide text-[#F4F1EA]">
                        NETCENTRAL Command Console
                      </div>
                      <div className="text-[10.5px] text-[#B8C0C7]">
                        Unified Endpoint Telemetry · Illustrative Interface
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8E2DC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#23292F]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E] animate-pulse" />
                    Fleet Synced
                  </span>
                </div>

                {/* Top Summary KPI Strip */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-[#2C333B] p-3.5 sm:p-4">
                    <div className="text-[11px] font-medium text-[#B8C0C7]">
                      Registered Fleet
                    </div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      <CountUpMetric target={1428} />
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[10.5px] text-[#D8E2DC]">
                      <span>892 Laptops · 536 Desktops</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#2C333B] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#B8C0C7]">
                        Online Devices
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#D8E2DC]" />
                    </div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight text-[#D8E2DC] sm:text-3xl">
                      <CountUpMetric target={1384} />
                    </div>
                    <div className="mt-1 text-[10.5px] text-[#B8C0C7]">
                      96.9% Active Connectivity
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#2C333B] p-3.5 sm:p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#B8C0C7]">
                        Offline / Standby
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#E97832]" />
                    </div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      <CountUpMetric target={44} />
                    </div>
                    <div className="mt-1 text-[10.5px] text-[#B8C0C7]">
                      3.1% Dormant Endpoints
                    </div>
                  </div>
                </div>

                {/* Middle Row: Connected Fleet Network Mini-Graph & Health Chart */}
                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                  {/* Left: Device Network Connectivity Card */}
                  <div className="rounded-2xl border border-white/10 bg-[#2A3139] p-4 sm:col-span-7">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#E5E1D9]">
                        Connected Endpoints &amp; Central Hub
                      </span>
                      <span className="text-[10.5px] text-[#B8C0C7]">
                        Desktop + Laptop Nodes
                      </span>
                    </div>

                    <div className="relative flex items-center justify-between gap-2 py-2">
                      {/* Animated SVG Connection Lines */}
                      <svg
                        viewBox="0 0 260 64"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <line
                          x1="48"
                          y1="16"
                          x2="130"
                          y2="32"
                          stroke="#68747B"
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                        />
                        <line
                          x1="48"
                          y1="48"
                          x2="130"
                          y2="32"
                          stroke="#D8E2DC"
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                        />
                        <line
                          x1="212"
                          y1="16"
                          x2="130"
                          y2="32"
                          stroke="#D8E2DC"
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                        />
                        <line
                          x1="212"
                          y1="48"
                          x2="130"
                          y2="32"
                          stroke="#E97832"
                          strokeWidth="1.2"
                          strokeOpacity="0.8"
                          strokeDasharray="4 3"
                        />
                      </svg>

                      <div className="relative z-10 flex flex-col gap-2">
                        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#343B43] px-2.5 py-1.5 text-[11px]">
                          <Monitor className="h-3.5 w-3.5 text-[#D8E2DC]" aria-hidden="true" />
                          <span>Desktop-04</span>
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#343B43] px-2.5 py-1.5 text-[11px]">
                          <Laptop className="h-3.5 w-3.5 text-[#D8E2DC]" aria-hidden="true" />
                          <span>Laptop-19</span>
                        </div>
                      </div>

                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D8E2DC]/40 bg-[#3C454E] shadow-lg">
                        <ShieldCheck className="h-5 w-5 text-[#D8E2DC]" aria-hidden="true" />
                      </div>

                      <div className="relative z-10 flex flex-col gap-2">
                        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#343B43] px-2.5 py-1.5 text-[11px]">
                          <Laptop className="h-3.5 w-3.5 text-[#D8E2DC]" aria-hidden="true" />
                          <span>Laptop-12</span>
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg border border-[#E97832]/40 bg-[#343B43] px-2.5 py-1.5 text-[11px]">
                          <Monitor className="h-3.5 w-3.5 text-[#E97832]" aria-hidden="true" />
                          <span>Desktop-27</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Health Bars & Mini Monitoring Chart */}
                  <div className="rounded-2xl border border-white/10 bg-[#2A3139] p-4 sm:col-span-5">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#E5E1D9]">
                        Device Health Summary
                      </span>
                      <span className="text-[11px] font-semibold text-[#D8E2DC]">
                        94% Healthy
                      </span>
                    </div>

                    {/* Small Bar Chart */}
                    <div className="flex h-16 items-end gap-1.5 pt-2" aria-hidden="true">
                      {[62, 74, 68, 86, 82, 91, 94, 96].map((h, i) => (
                        <div
                          key={i}
                          className={cn(
                            "flex-1 rounded-t-sm transition-all",
                            i === 7 ? "bg-[#E97832]" : "bg-[#D8E2DC]/75"
                          )}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] text-[#B8C0C7]">
                      <span>8h Check-in Trend</span>
                      <span>Nominal</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Compact Recent Activity Strip */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#2C333B] px-4 py-2.5 text-[11px]">
                  <div className="flex items-center gap-2 text-[#E5E1D9]">
                    <Activity className="h-3.5 w-3.5 text-[#D8E2DC]" aria-hidden="true" />
                    <span>
                      Latest: <strong>ENG-MBP-19</strong> device inventory synced
                    </span>
                  </div>
                  <span className="text-[#B8C0C7]">Sample Illustrative View</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. DEVICE MONITORING — CENTRAL PRODUCT CAPABILITY ── */}
      <section
        ref={monitorRef}
        id="device-monitoring"
        aria-label="Centralized Device Monitoring"
        className="border-b border-[#E5E1D9] bg-[#FAF8F3] py-20 text-[#343B43] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8E2DC]/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#343B43]">
                DEVICE MONITORING
              </div>
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-[#343B43] sm:text-4xl lg:text-[42px]">
                Your Entire Device Environment. In One View.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#68747B]">
                Bring your organization&apos;s desktops and laptops into a
                centralized monitoring environment.
              </p>
            </div>

            {/* Interactive Dashboard Tabs */}
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-[#E5E1D9] bg-[#F4F1EA] p-1">
              {(
                [
                  { id: "overview", label: "Monitoring Overview" },
                  { id: "inventory", label: "Device Inventory" },
                  { id: "activity", label: "Device Activity" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMonitorTab(tab.id)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all",
                    monitorTab === tab.id
                      ? "bg-[#343B43] text-[#F4F1EA] shadow-sm"
                      : "text-[#68747B] hover:text-[#343B43]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Dashboard Shell */}
          <div className="overflow-hidden rounded-3xl border border-[#E5E1D9] bg-[#F4F1EA] p-5 shadow-[0_24px_60px_-24px_rgba(52,59,67,0.12)] sm:p-8">
            {/* Illustrative Data Banner */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D9] pb-4 text-xs text-[#68747B]">
              <span className="font-medium text-[#343B43]">
                Centralized Fleet Telemetry Dashboard
              </span>
              <span className="rounded-full border border-[#E5E1D9] bg-[#FAF8F3] px-3 py-0.5 text-[11px]">
                Illustrative Sample UI Data
              </span>
            </div>

            {monitorTab === "overview" && (
              <div className="space-y-6">
                {/* 1, 2, 3, 4 Categories: Metric Cards Row */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#68747B]">
                        Total Registered Devices
                      </span>
                      <Server className="h-4 w-4 text-[#68747B]" aria-hidden="true" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-tight text-[#343B43]">
                      <CountUpMetric target={1428} />
                    </div>
                    <p className="mt-1.5 text-xs text-[#68747B]">
                      Desktops &amp; laptops enrolled
                    </p>
                  </div>

                  <div className="monitor-stagger rounded-2xl border border-[#D8E2DC] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#68747B]">
                        Online Devices
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D8E2DC]">
                        <Wifi className="h-3.5 w-3.5 text-[#2E5E45]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-tight text-[#343B43]">
                      <CountUpMetric target={1384} />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#3B6B52]">
                      Active within last 5 mins
                    </p>
                  </div>

                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#68747B]">
                        Offline Devices
                      </span>
                      <WifiOff className="h-4 w-4 text-[#68747B]" aria-hidden="true" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-tight text-[#343B43]">
                      <CountUpMetric target={44} />
                    </div>
                    <p className="mt-1.5 text-xs text-[#68747B]">
                      Powered off or away from network
                    </p>
                  </div>

                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-[#343B43] p-5 text-[#F4F1EA] transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#D8E2DC]">
                        Device Inventory Split
                      </span>
                      <Cpu className="h-4 w-4 text-[#D8E2DC]" aria-hidden="true" />
                    </div>
                    <div className="mt-3 text-2xl font-semibold tracking-tight text-white">
                      536 DT · 892 LT
                    </div>
                    <p className="mt-1.5 text-xs text-[#B8C0C7]">
                      37.5% Desktops · 62.5% Laptops
                    </p>
                  </div>
                </div>

                {/* 5, 6, 7 Categories: Device Health, OS Overview, Recent Device Activity */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {/* 5. Device Health */}
                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-white p-6 lg:col-span-4">
                    <h3 className="text-sm font-semibold text-[#343B43]">
                      Device Health
                    </h3>
                    <p className="mt-1 text-xs text-[#68747B]">
                      Sample configuration &amp; availability state
                    </p>

                    <div className="mt-5 space-y-4">
                      {[
                        { label: "Healthy & Synced", pct: 94, bar: "bg-[#343B43]" },
                        { label: "Pending Baseline Update", pct: 4, bar: "bg-[#E97832]" },
                        { label: "Standby / Offline", pct: 2, bar: "bg-[#B8C0C7]" },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="text-[#343B43]">{row.label}</span>
                            <span className="font-semibold text-[#343B43]">
                              {row.pct}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDE9E0]">
                            <motion.div
                              initial={{ width: prefersReducedMotion ? `${row.pct}%` : "0%" }}
                              whileInView={{ width: `${row.pct}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 0.7 }}
                              className={cn("h-full rounded-full", row.bar)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 6. Operating System Overview */}
                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-white p-6 lg:col-span-4">
                    <h3 className="text-sm font-semibold text-[#343B43]">
                      Operating System Overview
                    </h3>
                    <p className="mt-1 text-xs text-[#68747B]">
                      Distribution across managed endpoints
                    </p>

                    <div className="mt-5 space-y-4">
                      {OS_BREAKDOWN.map((os) => (
                        <div key={os.name}>
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="text-[#343B43]">{os.name}</span>
                            <span className="font-medium text-[#68747B]">
                              {os.count} ({os.pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDE9E0]">
                            <motion.div
                              initial={{ width: prefersReducedMotion ? `${os.pct}%` : "0%" }}
                              whileInView={{ width: `${os.pct}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 0.75 }}
                              className={cn("h-full rounded-full", os.color)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 7. Device Activity */}
                  <div className="monitor-stagger rounded-2xl border border-[#E5E1D9] bg-white p-6 lg:col-span-4">
                    <h3 className="text-sm font-semibold text-[#343B43]">
                      Device Activity
                    </h3>
                    <p className="mt-1 text-xs text-[#68747B]">
                      Recent sample registration &amp; check-in events
                    </p>

                    <ul className="mt-4 space-y-3">
                      {SAMPLE_ACTIVITY.slice(0, 3).map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start justify-between gap-2 rounded-xl border border-[#EDE9E0] bg-[#FAF8F3] px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <div className="font-medium text-[#343B43]">
                              {item.device}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#68747B]">
                              {item.event}
                            </div>
                          </div>
                          <span className="shrink-0 text-[10.5px] text-[#68747B]">
                            {item.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {monitorTab === "inventory" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    {(["All", "Desktop", "Laptop"] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setDeviceFilter(filter)}
                        className={cn(
                          "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                          deviceFilter === filter
                            ? "border-[#343B43] bg-[#343B43] text-white"
                            : "border-[#E5E1D9] bg-white text-[#68747B] hover:text-[#343B43]"
                        )}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-[#68747B]">
                    Showing {filteredDevices.length} sample endpoints
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#E5E1D9] bg-white">
                  <table className="w-full min-w-[600px] text-left text-xs">
                    <thead className="border-b border-[#E5E1D9] bg-[#FAF8F3] text-[#68747B]">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Hostname</th>
                        <th className="px-5 py-3.5 font-semibold">Type</th>
                        <th className="px-5 py-3.5 font-semibold">Operating System</th>
                        <th className="px-5 py-3.5 font-semibold">Department</th>
                        <th className="px-5 py-3.5 font-semibold">Status</th>
                        <th className="px-5 py-3.5 font-semibold">Last Check-in</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDE9E0]">
                      {filteredDevices.map((dev) => (
                        <tr key={dev.id} className="hover:bg-[#FAF8F3]">
                          <td className="px-5 py-3.5 font-semibold text-[#343B43]">
                            {dev.hostname}
                          </td>
                          <td className="px-5 py-3.5 text-[#68747B]">
                            <span className="inline-flex items-center gap-1.5">
                              {dev.type === "Desktop" ? (
                                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              {dev.type}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-[#343B43]">{dev.os}</td>
                          <td className="px-5 py-3.5 text-[#68747B]">{dev.department}</td>
                          <td className="px-5 py-3.5">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                                dev.status === "Online"
                                  ? "bg-[#D8E2DC] text-[#284B37]"
                                  : "bg-[#E5E1D9] text-[#68747B]"
                              )}
                            >
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 rounded-full",
                                  dev.status === "Online"
                                    ? "bg-[#2E6F4E]"
                                    : "bg-[#68747B]"
                                )}
                              />
                              {dev.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-[#68747B]">{dev.lastCheckIn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {monitorTab === "activity" && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SAMPLE_ACTIVITY.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5E1D9] bg-white p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                          act.tone === "accent"
                            ? "bg-[#E97832]/15 text-[#C55A18]"
                            : act.tone === "online"
                            ? "bg-[#D8E2DC] text-[#284B37]"
                            : "bg-[#E5E1D9] text-[#68747B]"
                        )}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#343B43]">
                          {act.device}
                        </div>
                        <p className="mt-0.5 text-xs text-[#343B43]">{act.event}</p>
                        <p className="mt-1 text-[11px] text-[#68747B]">{act.role}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] text-[#68747B]">
                      {act.time}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
