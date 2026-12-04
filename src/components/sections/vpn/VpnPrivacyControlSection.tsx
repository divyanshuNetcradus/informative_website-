"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Laptop,
  Lock,
  ShieldCheck,
  Wifi,
  Zap,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type FeatureId =
  | "encryption"
  | "servers"
  | "speed"
  | "wifi"
  | "devices";

interface VpnFeatureItem {
  id: FeatureId;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  benefits: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const VPN_PRIVACY_FEATURES: readonly VpnFeatureItem[] = [
  {
    id: "encryption",
    title: "Secure Encryption",
    subtitle: "Keep your data safe",
    badge: "Protected",
    description:
      "Keep your online activity protected with end-to-end cryptographic tunneling and zero-knowledge key exchange.",
    benefits: [
      "Private connection",
      "End-to-end data protection",
      "One-tap activation",
    ],
    ctaLabel: "Learn More",
    ctaHref: "/contact?product=vpn",
    Icon: ShieldCheck,
  },
  {
    id: "servers",
    title: "Global Servers",
    subtitle: "Connect worldwide",
    badge: "105+ Nodes",
    description:
      "Route effortlessly across low-latency edge gateways spanning major metro hubs with automatic optimal routing.",
    benefits: [
      "Multi-region edge coverage",
      "Automatic latency optimization",
      "Instant gateway switching",
    ],
    ctaLabel: "Explore Locations",
    ctaHref: "#servers",
    Icon: Globe2,
  },
  {
    id: "speed",
    title: "High-Speed VPN",
    subtitle: "Browse without lag",
    badge: "WireGuard®",
    description:
      "Modern kernel-level tunneling removes cryptographic bottlenecks for uninterrupted streaming, calls, and builds.",
    benefits: [
      "Multi-gigabit throughput",
      "Sub-millisecond overhead",
      "Zero bandwidth throttling",
    ],
    ctaLabel: "View Performance",
    ctaHref: "/contact?product=vpn",
    Icon: Zap,
  },
  {
    id: "wifi",
    title: "Public Wi-Fi Protection",
    subtitle: "Stay secure anywhere",
    badge: "Auto-Shield",
    description:
      "Automatically engage strict encrypted tunneling and DNS isolation whenever devices join untrusted hotspots.",
    benefits: [
      "Instant hotspot detection",
      "Man-in-the-middle defense",
      "Encrypted DNS leak block",
    ],
    ctaLabel: "See Safeguards",
    ctaHref: "/contact?product=vpn",
    Icon: Wifi,
  },
  {
    id: "devices",
    title: "Multi-Device Support",
    subtitle: "One VPN. All devices",
    badge: "10 Devices",
    description:
      "Unify workstation, laptop, tablet, and mobile protection under one consistent zero-trust policy.",
    benefits: [
      "Cross-platform native clients",
      "Up to 10 active sessions",
      "Synced security preferences",
    ],
    ctaLabel: "Deploy Across Teams",
    ctaHref: "/contact?product=vpn",
    Icon: Laptop,
  },
];

function FeatureIllustration({ id }: { id: FeatureId }) {
  switch (id) {
    case "encryption":
      return (
        <div className="relative w-full h-full min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#EDF6F5] via-[#F2F8FA] to-[#E3F1EE] border border-teal-200/60 flex items-center justify-center p-6">
          {/* Soft ambient teal & cool blue lighting */}
          <div
            aria-hidden="true"
            className="absolute w-52 h-52 rounded-full bg-teal-300/30 blur-3xl -top-6 right-4 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute w-44 h-44 rounded-full bg-sky-300/25 blur-3xl bottom-2 left-4 pointer-events-none"
          />

          {/* Subtle architectural dot backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(13,148,136,0.18) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Layered Glass Pedestal + Frosted Shield & Padlock SVG */}
          <div className="relative flex flex-col items-center">
            {/* Orbital security arcs */}
            <svg
              viewBox="0 0 240 220"
              className="w-56 h-52 drop-shadow-[0_18px_32px_rgba(13,148,136,0.18)]"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="shieldGlass" x1="55" y1="24" x2="185" y2="178" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#99F6E4" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#2DD4BF" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient id="shieldBorder" x1="60" y1="24" x2="180" y2="176" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="plinthGrad" x1="48" y1="168" x2="192" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#CCFBF1" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#99F6E4" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Soft glowing base plinth */}
              <ellipse cx="120" cy="184" rx="72" ry="16" fill="url(#plinthGrad)" stroke="#5EEAD4" strokeOpacity="0.65" />
              <ellipse cx="120" cy="176" rx="54" ry="11" fill="#F0FDFA" fillOpacity="0.9" stroke="#FFFFFF" />

              {/* Subtle orbital glass rings */}
              <ellipse
                cx="120"
                cy="108"
                rx="86"
                ry="32"
                transform="rotate(-14 120 108)"
                stroke="#0EA5E9"
                strokeOpacity="0.28"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <ellipse
                cx="120"
                cy="112"
                rx="76"
                ry="26"
                transform="rotate(11 120 112)"
                stroke="#14B8A6"
                strokeOpacity="0.38"
                strokeWidth="1.25"
              />

              {/* Outer frosted glass shield */}
              <path
                d="M120 26L176 49.5V99.5C176 138.8 151.6 169.4 120 181C88.4 169.4 64 138.8 64 99.5V49.5L120 26Z"
                fill="url(#shieldGlass)"
                stroke="url(#shieldBorder)"
                strokeWidth="2"
              />

              {/* Inner specular glass facet */}
              <path
                d="M120 36L165 55.5V99C165 131.5 145.4 157.4 120 167.8C94.6 157.4 75 131.5 75 99V55.5L120 36Z"
                fill="#FFFFFF"
                fillOpacity="0.2"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth="1"
              />

              {/* Frosted White Lock Emblem */}
              <path
                d="M106 96V86C106 78.27 112.27 72 120 72C127.73 72 134 78.27 134 86V96"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect
                x="97"
                y="94"
                width="46"
                height="36"
                rx="10"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
              <circle cx="120" cy="109" r="4.2" fill="#0F766E" />
              <path d="M120 112V119" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />

              {/* Small telemetry sparkles */}
              <circle cx="44" cy="78" r="3" fill="#38BDF8" fillOpacity="0.7" />
              <circle cx="195" cy="96" r="3.5" fill="#14B8A6" fillOpacity="0.75" />
            </svg>

            <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-teal-200/80 px-3 py-1 shadow-sm">
              <Lock className="w-3 h-3 text-teal-600" aria-hidden="true" />
              <span className="font-manrope text-[11px] font-semibold text-slate-700">
                AES-256-GCM · PFS Verified
              </span>
            </div>
          </div>
        </div>
      );

    case "servers":
      return (
        <div className="relative w-full h-full min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#EEF4FA] via-[#F4F8FC] to-[#E6EFF8] border border-sky-200/70 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700">
              Global Edge Mesh
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 border border-sky-200 font-manrope text-[11px] font-medium text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              62 Countries
            </span>
          </div>

          <svg viewBox="0 0 260 120" className="w-full h-28 my-1" fill="none" aria-hidden="true">
            <path
              d="M28 66 Q88 18 142 54 T232 42"
              stroke="#0EA5E9"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <path
              d="M46 92 Q120 40 198 78"
              stroke="#14B8A6"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            {[
              { x: 42, y: 58, label: "NYC" },
              { x: 138, y: 46, label: "FRA" },
              { x: 214, y: 66, label: "SGP" },
              { x: 96, y: 78, label: "LON" },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="9" fill="#0EA5E9" fillOpacity="0.16" />
                <circle cx={node.x} cy={node.y} r="4" fill="#0284C7" />
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-3 gap-2">
            {[
              { city: "New York", ping: "18 ms" },
              { city: "Frankfurt", ping: "22 ms" },
              { city: "Singapore", ping: "34 ms" },
            ].map((row) => (
              <div
                key={row.city}
                className="rounded-xl bg-white/90 border border-slate-200/80 px-2.5 py-2 shadow-xs"
              >
                <div className="font-manrope text-[11px] font-semibold text-slate-800 truncate">
                  {row.city}
                </div>
                <div className="font-manrope text-[11px] font-medium text-teal-600">
                  {row.ping}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "speed":
      return (
        <div className="relative w-full h-full min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#EFF6F8] via-[#F5FAFC] to-[#E6F3F5] border border-cyan-200/70 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-800">
              Throughput Telemetry
            </span>
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 border border-cyan-200 font-manrope text-[11px] font-semibold text-teal-700">
              940 Mbps Peak
            </span>
          </div>

          <svg viewBox="0 0 260 110" className="w-full h-28" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="speedArea" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M10 88 C45 84, 64 56, 95 60 C128 64, 148 34, 184 36 C214 38, 228 20, 250 18 L250 105 L10 105 Z"
              fill="url(#speedArea)"
            />
            <path
              d="M10 88 C45 84, 64 56, 95 60 C128 64, 148 34, 184 36 C214 38, 228 20, 250 18"
              stroke="#0D9488"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="250" cy="18" r="5" fill="#0D9488" />
          </svg>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/90 border border-slate-200/80 px-3 py-2">
              <div className="font-manrope text-[10px] uppercase tracking-wider text-slate-500">
                Download
              </div>
              <div className="font-manrope text-base font-bold text-slate-900">
                942.4 Mbps
              </div>
            </div>
            <div className="rounded-xl bg-white/90 border border-slate-200/80 px-3 py-2">
              <div className="font-manrope text-[10px] uppercase tracking-wider text-slate-500">
                Jitter
              </div>
              <div className="font-manrope text-base font-bold text-teal-600">
                0.8 ms
              </div>
            </div>
          </div>
        </div>
      );

    case "wifi":
      return (
        <div className="relative w-full h-full min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#EFF5F9] via-[#F4F8FB] to-[#E7F0F7] border border-sky-200/70 flex flex-col items-center justify-center p-6">
          <div className="relative flex flex-col items-center">
            <div className="w-24 h-24 rounded-3xl bg-white/90 border border-sky-200/90 shadow-[0_16px_34px_-12px_rgba(14,165,233,0.22)] flex items-center justify-center">
              <Wifi className="w-11 h-11 text-sky-600" aria-hidden="true" />
            </div>
            <div className="mt-4 rounded-xl bg-white/95 border border-slate-200/80 px-4 py-2.5 shadow-sm text-center">
              <div className="font-manrope text-xs font-semibold text-slate-800">
                Untrusted Network Shield Active
              </div>
              <div className="font-manrope text-[11px] text-teal-600 mt-0.5">
                ARP & DNS Spoofing Blocked
              </div>
            </div>
          </div>
        </div>
      );

    case "devices":
      return (
        <div className="relative w-full h-full min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F0F5F6] via-[#F6F9FA] to-[#E6EFF2] border border-slate-200/90 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              Active Devices
            </span>
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 border border-teal-200 font-manrope text-[11px] font-semibold text-teal-700">
              4 / 10 Connected
            </span>
          </div>

          <div className="space-y-2 my-2">
            {[
              { name: "MacBook Pro · Work", status: "Encrypted" },
              { name: "iPhone 16 · Mobile", status: "Protected" },
              { name: "Linux Workstation", status: "WireGuard" },
            ].map((device) => (
              <div
                key={device.name}
                className="flex items-center justify-between rounded-xl bg-white/95 border border-slate-200/80 px-3.5 py-2.5 shadow-xs"
              >
                <span className="font-manrope text-xs font-semibold text-slate-800">
                  {device.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-manrope text-[11px] font-medium text-teal-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  {device.status}
                </span>
              </div>
            ))}
          </div>

          <div className="font-manrope text-[11px] text-slate-500 text-center">
            macOS · Windows · Linux · iOS · Android
          </div>
        </div>
      );
  }
}

export function VpnPrivacyControlSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<FeatureId>("encryption");

  const activeIndex = VPN_PRIVACY_FEATURES.findIndex((f) => f.id === selectedId);
  const activeFeature = VPN_PRIVACY_FEATURES[activeIndex] ?? VPN_PRIVACY_FEATURES[0];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = VPN_PRIVACY_FEATURES[(idx + 1) % VPN_PRIVACY_FEATURES.length];
      setSelectedId(next.id);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        VPN_PRIVACY_FEATURES[
          (idx - 1 + VPN_PRIVACY_FEATURES.length) % VPN_PRIVACY_FEATURES.length
        ];
      setSelectedId(prev.id);
    }
  };

  return (
    <section
      id="features"
      aria-labelledby="vpn-privacy-heading"
      className="relative bg-[#F3F4F6] text-[#17191D] border-y border-[#E2E6EC] py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-2.5">
          <span className="inline-block font-manrope text-[11px] font-bold tracking-[0.2em] uppercase text-[#F47721]">
            BUILT FOR SAFER BROWSING
          </span>
          <h2
            id="vpn-privacy-heading"
            className="font-manrope text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.025em] text-[#16191F]"
          >
            Your privacy, in control.
          </h2>
          <p className="font-manrope text-base sm:text-[17px] text-[#5B6472] leading-relaxed">
            One simple connection. Multiple layers of protection.
          </p>
        </div>

        {/* Two-Column SaaS Architecture: Mobile stacks Dashboard Preview above Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* LEFT COLUMN ON DESKTOP: Vertical Feature Selector */}
          <div
            role="tablist"
            aria-label="VPN Privacy Controls"
            className="order-2 lg:order-1 lg:col-span-5 space-y-3"
          >
            {VPN_PRIVACY_FEATURES.map((feature, idx) => {
              const isSelected = feature.id === selectedId;
              const ItemIcon = feature.Icon;

              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(feature.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "group w-full text-left rounded-2xl px-4 py-3.5 border transition-all duration-200 flex items-center justify-between gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]/50",
                    isSelected
                      ? "bg-[#FFF9F4] border-[#F47721]/65 shadow-[0_10px_28px_-14px_rgba(244,119,33,0.22)]"
                      : "bg-white border-slate-200/85 hover:border-slate-300 hover:bg-slate-50/80 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.06)]"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                        isSelected
                          ? "bg-[#F47721]/10 border-[#F47721]/30 text-[#F47721]"
                          : "bg-sky-50/90 border-sky-100 text-sky-700"
                      )}
                    >
                      <ItemIcon className="w-5 h-5" aria-hidden={true} />
                    </span>

                    <div className="min-w-0">
                      <div
                        className={cn(
                          "font-manrope text-[15px] font-semibold truncate",
                          isSelected ? "text-[#16191F]" : "text-[#1F242D]"
                        )}
                      >
                        {feature.title}
                      </div>
                      <div className="font-manrope text-xs sm:text-[13px] text-[#646D7A] truncate mt-0.5">
                        {feature.subtitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "w-4 h-4 shrink-0 transition-all",
                      isSelected
                        ? "text-[#F47721] translate-x-0 opacity-100"
                        : "text-slate-400 -translate-x-1 opacity-0 group-hover:opacity-100"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN ON DESKTOP (TOP ON MOBILE): Interactive Dashboard Preview */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-[26px] bg-white border border-slate-200/90 shadow-[0_24px_56px_-28px_rgba(15,23,42,0.14)] p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col-reverse md:grid md:grid-cols-12 gap-6 items-center"
                >
                  {/* Feature Details & Benefits */}
                  <div className="w-full md:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200/80 px-3 py-1">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-teal-600"
                        aria-hidden="true"
                      />
                      <span className="font-manrope text-xs font-semibold text-teal-800">
                        {activeFeature.badge}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-manrope text-2xl sm:text-[1.65rem] font-bold tracking-[-0.02em] text-[#16191F]">
                        {activeFeature.title}
                      </h3>
                      <p className="font-manrope text-sm sm:text-[15px] leading-relaxed text-[#5B6472]">
                        {activeFeature.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {activeFeature.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-2.5 font-manrope text-sm text-[#2D333E]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-teal-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <Link
                        href={activeFeature.ctaHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#181C22] hover:bg-[#272D36] px-5 py-2.5 font-manrope text-xs sm:text-sm font-semibold text-white transition-colors"
                      >
                        <span>{activeFeature.ctaLabel}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#F47721]"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Visual Dashboard Illustration */}
                  <div className="w-full md:col-span-6">
                    <FeatureIllustration id={activeFeature.id} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle Pagination Indicator Dots */}
            <div
              className="mt-5 flex items-center justify-center gap-2"
              aria-label="Feature step indicators"
            >
              {VPN_PRIVACY_FEATURES.map((feature) => {
                const isActive = feature.id === selectedId;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    aria-label={`Show ${feature.title}`}
                    onClick={() => setSelectedId(feature.id)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-200",
                      isActive
                        ? "w-6 bg-[#F47721]"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VpnPrivacyControlSection;
