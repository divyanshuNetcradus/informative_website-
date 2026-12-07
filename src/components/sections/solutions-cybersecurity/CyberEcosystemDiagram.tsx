"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Activity,
  Brain,
  Cloud,
  KeyRound,
  Laptop,
  Network,
  Radar,
  RefreshCw,
  Router,
  Server,
  Shield,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ENDPOINT_FEATURES = [
  "Endpoint Protection (EPP)",
  "Device Encryption",
  "Antivirus & Anti-Malware",
  "User Authentication",
] as const;

const CLOUD_FEATURES = [
  "Cloud Access Security (CASB)",
  "Data Loss Prevention (DLP)",
  "Identity & Access Management (IAM)",
  "Secure Cloud Storage",
] as const;

const NETWORK_FEATURES = [
  { label: "Firewall & IPS", Icon: ShieldAlert },
  { label: "Network Traffic Analysis (NTA)", Icon: Radar },
  { label: "Zero Trust Access", Icon: KeyRound },
  { label: "Segmentation & Secure VPN", Icon: Network },
] as const;

function FlowArrowConnector({
  direction,
  className = "",
}: {
  direction: "right" | "left";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 16"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {direction === "right" ? (
        <>
          <circle cx="4" cy="8" r="2.2" fill="#94A3B8" />
          <line x1="6" y1="8" x2="78" y2="8" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="78" y1="8" x2="113" y2="8" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="78" cy="8" r="2.2" fill="#F28A32" />
          <path d="M108 3.5L114 8L108 12.5" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx="116" cy="8" r="2.2" fill="#94A3B8" />
          <line x1="42" y1="8" x2="114" y2="8" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="42" y1="8" x2="7" y2="8" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="42" cy="8" r="2.2" fill="#F28A32" />
          <path d="M12 3.5L6 8L12 12.5" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

function EcosystemBranchCard({
  title,
  features,
  badgeLabel,
  icons,
  prefersReducedMotion,
}: {
  title: string;
  features: readonly string[];
  badgeLabel: string;
  icons: React.ReactNode;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="md:col-span-4 lg:col-span-3 flex flex-col"
    >
      <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] p-5 lg:p-6 shadow-[0_12px_32px_-14px_rgba(23,37,54,0.08)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-center gap-3.5 mb-4">
            {icons}
          </div>

          <h3 className="font-manrope text-center text-[13px] font-bold uppercase tracking-[0.04em] text-[#172536]">
            {title}
          </h3>

          <div className="my-4 border-t border-slate-100" />

          <ul className="space-y-2.5 text-xs font-manrope font-medium text-[#475569]">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F28A32] shrink-0" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-center">
          <div className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1.5 text-[10px] lg:text-[10.5px] font-manrope font-bold uppercase tracking-wide text-[#172536] text-center lg:whitespace-nowrap">
            <RefreshCw className="w-3.5 h-3.5 text-[#F28A32] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{badgeLabel}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CyberEcosystemDiagram() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="ecosystem-diagram-heading"
      className="relative w-full overflow-hidden bg-[#F4F7FA] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
    >
      {/* Subtle Geometric Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Refined Architectural Hexagonal Corner Decorations */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="pointer-events-none absolute -left-4 top-6 w-32 h-32 opacity-[0.14]"
        fill="none"
      >
        <polygon points="70,12 120,41 120,99 70,128 20,99 20,41" stroke="#172536" strokeWidth="1.25" />
        <polygon points="70,28 106,49 106,91 70,112 34,91 34,49" stroke="#F28A32" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="pointer-events-none absolute -right-4 bottom-6 w-36 h-36 opacity-[0.14]"
        fill="none"
      >
        <polygon points="70,12 120,41 120,99 70,128 20,99 20,41" stroke="#172536" strokeWidth="1.25" />
        <polygon points="70,28 106,49 106,91 70,112 34,91 34,49" stroke="#F28A32" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading with Refined Visual Hierarchy */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2
            id="ecosystem-diagram-heading"
            className="font-manrope text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.02em] text-[#172536] leading-[1.18]"
          >
            Integrated Security Ecosystem with
            <br className="hidden sm:inline" /> AI-Powered Threat Detection
          </h2>
          <p className="mt-3.5 font-manrope text-sm sm:text-base text-[#526171] max-w-2xl mx-auto leading-relaxed">
            Continuous telemetry correlation uniting endpoints, cloud workloads, and perimeter controls under autonomous threat orchestration.
          </p>
        </div>

        {/* Connected 3-Column Ecosystem Architecture (Tablet + Desktop) / Vertical Stack (Mobile) */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-3 lg:gap-4 items-stretch">
          {/* LEFT BRANCH: DESKTOP COMPUTERS & ENDPOINTS */}
          <EcosystemBranchCard
            title="Desktop Computers & Endpoints"
            features={ENDPOINT_FEATURES}
            badgeLabel="Monitoring & Response"
            prefersReducedMotion={prefersReducedMotion}
            icons={
              <>
                <Laptop className="w-6 h-6 text-[#172536]" strokeWidth={1.75} aria-hidden="true" />
                <span className="w-10 h-10 rounded-xl bg-[#F28A32]/10 border border-[#F28A32]/25 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#F28A32]" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <Smartphone className="w-6 h-6 text-[#172536]" strokeWidth={1.75} aria-hidden="true" />
              </>
            }
          />

          {/* CENTER HEXAGONAL AI HUB + DIRECTIONAL SIGNAL CONNECTORS */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            {/* Mobile Top Vertical Connector */}
            <div className="flex md:hidden flex-col items-center py-1" aria-hidden="true">
              <div className="w-px h-5 border-l border-dashed border-slate-300" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#F28A32] my-0.5" />
              <svg viewBox="0 0 12 10" className="w-3 h-2.5 text-[#F28A32]" fill="none">
                <path d="M2 3L6 7.5L10 3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Tablet Top Telemetry Pills (shown md..lg) */}
            <div className="hidden md:flex lg:hidden flex-wrap justify-center gap-1.5 mb-3">
              <span className="rounded-md bg-white/95 border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-manrope font-bold uppercase text-[#172536]">
                Machine Learning (ML)
              </span>
              <span className="rounded-md bg-white/95 border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-manrope font-bold uppercase text-[#172536]">
                Anomaly Detection
              </span>
            </div>

            <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-1">
              {/* Desktop Left Telemetry Signals & Full Bridge Connector (lg+) */}
              <div className="flex md:hidden lg:flex flex-col items-center lg:items-stretch justify-center gap-2.5 lg:flex-1 lg:min-w-0">
                <div className="flex flex-col items-center lg:items-end gap-2 text-center lg:text-right font-manrope text-[11px] font-bold uppercase tracking-wide text-[#172536]">
                  <span className="rounded-lg bg-white/95 border border-[#E2E8F0] px-2.5 py-1 shadow-2xs">
                    Machine Learning (ML)
                  </span>
                </div>
                <FlowArrowConnector direction="right" className="hidden lg:block w-full h-4" />
                <div className="flex flex-col items-center lg:items-end gap-2 text-center lg:text-right font-manrope text-[11px] font-bold uppercase tracking-wide text-[#172536]">
                  <span className="rounded-lg bg-white/95 border border-[#E2E8F0] px-2.5 py-1 shadow-2xs">
                    Anomaly Detection
                  </span>
                </div>
              </div>

              {/* Tablet Horizontal Bridge + Center Hexagon Row */}
              <div className="relative flex items-center justify-center w-full lg:w-auto">
                <FlowArrowConnector direction="right" className="hidden md:block lg:hidden flex-1 h-4 min-w-[20px]" />

                {/* Center Hexagonal AI Hub with Soft Orange Aura & Double Border */}
                <div className="relative flex items-center justify-center shrink-0">
                  {/* Soft Minimal Radial Glow Behind Hub */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-5 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242,138,50,0.16) 0%, rgba(242,138,50,0.05) 48%, transparent 72%)",
                    }}
                  />

                  <div className="relative w-56 h-56 md:w-44 md:h-44 lg:w-[248px] lg:h-[248px] flex items-center justify-center">
                    <svg
                      viewBox="0 0 240 240"
                      className="w-full h-full drop-shadow-[0_14px_30px_rgba(23,37,54,0.09)]"
                      fill="none"
                      aria-hidden="true"
                    >
                      {/* Outer Navy Hexagon Border */}
                      <polygon
                        points="120,12 216,66 216,174 120,228 24,174 24,66"
                        fill="#FFFFFF"
                        stroke="#172536"
                        strokeWidth="2.25"
                      />
                      {/* Inner Subtle Orange Hexagon Border */}
                      <polygon
                        points="120,25 203,72 203,168 120,215 37,168 37,72"
                        fill="#FAFBFD"
                        stroke="#F28A32"
                        strokeOpacity="0.65"
                        strokeWidth="1.35"
                      />
                      {/* Subtle Corner Node Accents */}
                      <circle cx="120" cy="12" r="2.75" fill="#F28A32" />
                      <circle cx="120" cy="228" r="2.75" fill="#F28A32" />
                      <circle cx="24" cy="120" r="2.5" fill="#F28A32" />
                      <circle cx="216" cy="120" r="2.5" fill="#F28A32" />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 lg:px-8">
                      <div className="flex items-center justify-center gap-1.5 md:gap-1 lg:gap-2 mb-2.5 md:mb-1.5 lg:mb-3 px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs">
                        <Brain className="w-4 h-4 lg:w-5 lg:h-5 text-[#F28A32]" strokeWidth={1.85} aria-hidden="true" />
                        <Shield className="w-5 h-5 lg:w-7 lg:h-7 text-[#172536]" strokeWidth={1.9} aria-hidden="true" />
                        <Activity className="w-4 h-4 lg:w-5 lg:h-5 text-[#F28A32]" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <div className="font-manrope text-[11px] md:text-[9.5px] lg:text-xs font-extrabold uppercase tracking-[0.04em] text-[#172536] leading-[1.35]">
                        Central AI-Powered Threat Detection &amp; Orchestration
                      </div>
                    </div>
                  </div>
                </div>

                <FlowArrowConnector direction="left" className="hidden md:block lg:hidden flex-1 h-4 min-w-[20px]" />
              </div>

              {/* Desktop Right Telemetry Signals & Full Bridge Connector (lg+) */}
              <div className="flex md:hidden lg:flex flex-col items-center lg:items-stretch justify-center gap-2.5 lg:flex-1 lg:min-w-0">
                <div className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-left font-manrope text-[11px] font-bold uppercase tracking-wide text-[#172536]">
                  <span className="rounded-lg bg-white/95 border border-[#E2E8F0] px-2.5 py-1 shadow-2xs">
                    Threat Intelligence Feed
                  </span>
                </div>
                <FlowArrowConnector direction="left" className="hidden lg:block w-full h-4" />
                <div className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-left font-manrope text-[11px] font-bold uppercase tracking-wide text-[#172536]">
                  <span className="rounded-lg bg-white/95 border border-[#E2E8F0] px-2.5 py-1 shadow-2xs">
                    Behavioral Analysis
                  </span>
                </div>
              </div>
            </div>

            {/* Tablet Bottom Telemetry Pills (shown md..lg) */}
            <div className="hidden md:flex lg:hidden flex-wrap justify-center gap-1.5 mt-3">
              <span className="rounded-md bg-white/95 border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-manrope font-bold uppercase text-[#172536]">
                Threat Intelligence Feed
              </span>
              <span className="rounded-md bg-white/95 border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-manrope font-bold uppercase text-[#172536]">
                Behavioral Analysis
              </span>
            </div>

            {/* Mobile Bottom Vertical Connector */}
            <div className="flex md:hidden flex-col items-center py-1" aria-hidden="true">
              <svg viewBox="0 0 12 10" className="w-3 h-2.5 text-[#F28A32]" fill="none">
                <path d="M2 7L6 2.5L10 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="w-1.5 h-1.5 rounded-full bg-[#F28A32] my-0.5" />
              <div className="w-px h-5 border-l border-dashed border-slate-300" />
            </div>
          </motion.div>

          {/* RIGHT BRANCH: CLOUD SERVICES & APPS */}
          <EcosystemBranchCard
            title="Cloud Services & Apps"
            features={CLOUD_FEATURES}
            badgeLabel="Auditing & Policy Enforcement"
            prefersReducedMotion={prefersReducedMotion}
            icons={
              <>
                <Cloud className="w-7 h-7 text-[#172536]" strokeWidth={1.75} aria-hidden="true" />
                <span className="w-10 h-10 rounded-xl bg-[#F28A32]/10 border border-[#F28A32]/25 flex items-center justify-center">
                  <Server className="w-6 h-6 text-[#F28A32]" strokeWidth={1.85} aria-hidden="true" />
                </span>
              </>
            }
          />
        </div>

        {/* VERTICAL TELEMETRY CONNECTOR FROM HUB TO NETWORK INFRASTRUCTURE */}
        <div className="flex justify-center py-2" aria-hidden="true">
          <svg viewBox="0 0 24 44" className="w-6 h-11" fill="none">
            <path d="M8 9L12 4L16 9" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="5" x2="12" y2="20" stroke="#F28A32" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="12" cy="20" r="2.25" fill="#F28A32" />
            <line x1="12" y1="20" x2="12" y2="44" stroke="#CBD5E1" strokeWidth="1.5" />
          </svg>
        </div>

        {/* BOTTOM BRANCH: NETWORK INFRASTRUCTURE */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-2xl bg-white border border-[#E2E8F0] px-6 py-6 sm:px-8 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_14px_34px_-14px_rgba(23,37,54,0.09)]">
            <div className="flex items-start sm:items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#172536] shrink-0">
                <Router className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-manrope text-[15px] font-bold uppercase tracking-[0.04em] text-[#172536]">
                  Network Infrastructure
                </h3>
                <p className="mt-1 font-manrope text-xs sm:text-[13px] text-[#526171] leading-relaxed max-w-sm">
                  Unified edge &amp; perimeter controls connected to Central AI Orchestration
                </p>
              </div>
            </div>

            <div className="w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 md:pl-7 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-3 text-xs font-manrope font-semibold text-[#172536]">
              {NETWORK_FEATURES.map(({ label, Icon }) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#F28A32] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
