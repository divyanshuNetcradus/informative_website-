"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";
import {
  Activity,
  ShieldCheck,
  Crosshair,
  Cpu,
  Terminal,
  Radio,
  ArrowRight,
  Shield,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface Pillar {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    title: "SIEM & Security Intelligence",
    description:
      "Centralised security visibility, log analysis and intelligent event correlation.",
    icon: Activity,
    tag: "Visibility & Logs",
  },
  {
    number: "02",
    title: "Managed Security Operations",
    description:
      "Continuous security monitoring, threat investigation and incident management.",
    icon: ShieldCheck,
    tag: "24/7 Monitoring",
  },
  {
    number: "03",
    title: "XDR & Threat Detection",
    description:
      "Extended visibility across endpoints, networks and digital environments.",
    icon: Crosshair,
    tag: "Cross-Layer Telemetry",
  },
  {
    number: "04",
    title: "SOAR & Automated Response",
    description:
      "Intelligent security workflows that streamline incident handling and response coordination.",
    icon: Cpu,
    tag: "Autonomous Orchestration",
  },
  {
    number: "05",
    title: "VAPT & Red Teaming",
    description:
      "Proactive security assessments to discover vulnerabilities and strengthen defences.",
    icon: Terminal,
    tag: "Proactive Testing",
  },
  {
    number: "06",
    title: "Threat Intelligence",
    description:
      "Actionable threat insights to understand emerging risks and make informed security decisions.",
    icon: Radio,
    tag: "Global Feeds",
  },
];

export function OurSecurityEcosystem() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  const [activePillarIndex, setActivePillarIndex] = useState<number | null>(null);

  return (
    <section
      ref={containerRef}
      id="security-ecosystem"
      aria-label="Our Security Ecosystem"
      className="relative w-full bg-[#080B12] text-white py-16 sm:py-24 lg:py-32 overflow-hidden border-t border-b border-[#232833]"
    >
      {/* ── Background Atmospheric Gradients & Subtle Cybersecurity Grid ── */}
      <div
        className="pointer-events-none absolute inset-0 tech-grid-dark opacity-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[450px] w-[800px] rounded-full bg-[#00E5FF]/5 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-0 h-[500px] w-[500px] rounded-full bg-[#FF7700]/5 blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-0 h-[450px] w-[450px] rounded-full bg-[#00E5FF]/4 blur-[140px]"
        aria-hidden="true"
      />

      {/* ── 1. Hero Content (Horizontally Centered) ── */}
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 text-center">
        {/* Small Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FF7700]/10 border border-[#FF7700]/25 text-[#FF7700] text-xs font-semibold uppercase tracking-[0.22em] mb-5 shadow-[0_0_20px_rgba(255,119,0,0.12)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7700] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7700]" />
          </span>
          <span>OUR SECURITY ECOSYSTEM</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.14]"
        >
          One Ecosystem.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F7F8FA] to-[#89919B]">
            Every Layer of Defence.
          </span>
        </motion.h2>

        {/* Divider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 mx-auto h-[2px] w-20 bg-gradient-to-r from-transparent via-[#FF7700] to-transparent"
        />

        {/* Supporting Description */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-6 space-y-3 text-base sm:text-lg text-[#F7F8FA]/90 leading-relaxed font-normal max-w-3xl mx-auto"
        >
          <p className="font-medium text-white text-lg sm:text-xl">
            Cyber threats don&apos;t operate in isolation. Your security shouldn&apos;t either.
          </p>
          <p className="text-[#89919B] text-sm sm:text-base leading-relaxed">
            Netcradus brings together intelligent security operations, advanced threat
            detection, proactive security testing and continuous monitoring into one connected
            security ecosystem.
          </p>
          <p className="text-[#89919B] text-sm sm:text-base leading-relaxed">
            From identifying vulnerabilities to detecting threats and responding to incidents, we
            help organisations strengthen their security posture at every layer.
          </p>
        </motion.div>
      </div>

      {/* ── 2. Full Available Viewport Width Complete Ecosystem Poster ── */}
      <div className="w-full mx-auto my-10 sm:my-14 lg:my-18">
        {/* Top Architecture Header Bar */}
        <div className="w-full bg-[#111318] border-y border-[#232833] px-4 sm:px-8 lg:px-12 py-3 flex items-center justify-between text-[11px] sm:text-xs font-mono text-[#89919B] select-none">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#FF7700] shadow-[0_0_8px_#FF7700]" />
            <span className="tracking-wider uppercase text-white font-semibold">
              NETCRADUS ARCHITECTURE &bull; FULL-SPECTRUM DEFENCE MESH
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-1 rounded border border-[#00E5FF]/25 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              LIVE TELEMETRY
            </span>
            <span className="hidden sm:inline-block text-[#FF7700] font-bold tracking-wider">
              24/7/365 ZERO-GAP
            </span>
          </div>
        </div>

        {/* Centred Full-Width Poster Container - Shows the COMPLETE Image Without Cropping */}
        <div className="w-full bg-[#01081A] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/technology/ecosystem-poster-complete.webp"
            alt="Netcradus Security Ecosystem Architecture - Complete Unified Defence Mesh"
            width={2048}
            height={1220}
            priority
            className="w-full h-auto object-contain block mx-auto select-none"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>

        {/* Bottom Information Bar */}
        <div className="w-full bg-[#111318] border-y border-[#232833] px-4 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-mono text-[#89919B] select-none">
          <div className="flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-[#FF7700]" />
            <span className="text-white font-medium">Continuous Multi-Vector Protection</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[10px] sm:text-[11px] text-[#89919B]">
            <span>ENDPOINT</span>
            <span className="text-[#232833]">&bull;</span>
            <span>NETWORK</span>
            <span className="text-[#232833]">&bull;</span>
            <span>CLOUD</span>
            <span className="text-[#232833]">&bull;</span>
            <span>IDENTITY</span>
            <span className="text-[#232833]">&bull;</span>
            <span className="text-[#00E5FF] font-semibold">SYNCHRONIZED MESH</span>
          </div>
        </div>
      </div>

      {/* ── 3. Six Security Ecosystem Pillars (Balanced Grid) ── */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24 lg:mb-28">
        {/* Section Subtitle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#232833]">
          <div>
            <span className="text-xs font-mono font-semibold text-[#FF7700] uppercase tracking-wider">
              PILLARS OF RESILIENCE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Unified Defence Across Every Dimension
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#89919B] max-w-md">
            Each capability operates as a synchronized layer, sharing telemetry and intelligence in real time.
          </p>
        </div>

        {/* 6 Interactive Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activePillarIndex === idx;

            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 22 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.08 * idx,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActivePillarIndex(idx)}
                onMouseLeave={() => setActivePillarIndex(null)}
                className={cn(
                  "group relative rounded-2xl border transition-all duration-300 flex flex-col justify-between p-6 sm:p-7 overflow-hidden cursor-default",
                  "bg-[#111318]/90 backdrop-blur-sm",
                  isActive
                    ? "border-[#FF7700]/70 bg-[#1B2027] shadow-[0_12px_36px_rgba(255,119,0,0.15)] -translate-y-1"
                    : "border-[#232833] hover:border-[#333A47] hover:bg-[#161B23]"
                )}
              >
                {/* Top Accent Line */}
                <div
                  className={cn(
                    "absolute top-0 left-0 right-0 h-[2px] transition-all duration-300",
                    isActive
                      ? "bg-gradient-to-r from-[#FF7700] via-[#FFA24D] to-[#00E5FF]"
                      : "bg-transparent group-hover:bg-[#232833]"
                  )}
                />

                {/* Top Row: Icon + Number Index */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 border",
                        isActive
                          ? "bg-[#FF7700] border-[#FF7700] text-white shadow-[0_0_20px_rgba(255,119,0,0.4)]"
                          : "bg-[#1B2027] border-[#232833] text-[#FF7700] group-hover:border-[#FF7700]/50 group-hover:text-white group-hover:bg-[#FF7700]/20"
                      )}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span
                      className={cn(
                        "font-mono text-sm font-semibold tracking-wider transition-colors duration-200",
                        isActive ? "text-[#FF7700]" : "text-[#89919B] group-hover:text-white"
                      )}
                    >
                      {pillar.number}
                    </span>
                  </div>

                  {/* Category Tag */}
                  <span className="inline-block text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-[#1B2027] text-[#89919B] border border-[#232833] mb-3">
                    {pillar.tag}
                  </span>

                  {/* Card Heading */}
                  <h4 className="text-lg font-semibold text-white tracking-tight mb-2.5 transition-colors duration-200 group-hover:text-white">
                    {pillar.title}
                  </h4>

                  {/* Card Description */}
                  <p className="text-sm text-[#89919B] leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom Interactive Link Hint */}
                <div className="mt-6 pt-4 border-t border-[#232833] flex items-center justify-between text-xs font-medium">
                  <span
                    className={cn(
                      "transition-colors duration-200",
                      isActive ? "text-[#FF7700]" : "text-[#89919B] group-hover:text-white"
                    )}
                  >
                    Connected to Ecosystem
                  </span>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-all duration-300",
                      isActive
                        ? "translate-x-1 text-[#FF7700]"
                        : "text-[#626A75] group-hover:text-white"
                    )}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── 4. Final CTA ── */}
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl sm:rounded-3xl border border-[#232833] bg-[#111318] p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        >
          {/* Ambient Lighting */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-[#FF7700]/10 blur-[90px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-[#00E5FF]/10 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Small icon badge */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#FF7700]/15 border border-[#FF7700]/30 text-[#FF7700] mb-6">
              <Sparkles className="w-5 h-5" />
            </div>

            {/* CTA Heading */}
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
              Security Is Stronger When Everything Connects.
            </h3>

            {/* CTA Description */}
            <p className="text-sm sm:text-base text-[#F7F8FA]/90 max-w-2xl leading-relaxed mb-8">
              Discover a unified approach to cybersecurity, built to help your organisation
              anticipate, detect and respond to evolving threats.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href="/solutions"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#FF7700] text-white font-semibold text-sm sm:text-base shadow-[0_4px_20px_rgba(255,119,0,0.35)] hover:bg-[#E96800] hover:shadow-[0_6px_28px_rgba(255,119,0,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 select-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111318]"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1B2027] text-white font-medium text-sm sm:text-base border border-[#232833] hover:bg-[#222832] hover:border-[#333A47] hover:text-white transition-all duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                <span>Speak with an Architect</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default OurSecurityEcosystem;
