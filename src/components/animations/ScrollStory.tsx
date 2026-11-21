"use client";

import React, { useEffect, useRef, useState } from "react";
import { isReducedMotion, isMobileViewport, registerGsapPlugins } from "@/lib/animations";
import { gsap } from "gsap";
import { ShieldCheck, Cpu, Database, Activity, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface StoryStep {
  number: string;
  badge: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  icon: React.ElementType;
  details: string[];
}

const steps: StoryStep[] = [
  {
    number: "01",
    badge: "KERNEL TELEMETRY",
    title: "Sub-Millisecond Event Interception",
    description:
      "Deep OS and kernel-level event stream interception analyzing memory execution and socket transactions with sub-millisecond heuristics.",
    metricLabel: "Telemetry Throughput",
    metricValue: "1.4M / sec",
    icon: Activity,
    details: ["Raw syscall introspection", "EBPF zero-overhead probes", "Zero kernel panic resilience"],
  },
  {
    number: "02",
    badge: "AUTONOMOUS HEURISTICS",
    title: "Proprietary AI Threat Containment",
    description:
      "Adaptive heuristic engines detect polymorphic payload anomalies and zero-day execution vectors before lateral privilege escalation.",
    metricLabel: "Neutralization Confidence",
    metricValue: "99.98%",
    icon: Cpu,
    details: ["Sub-1.2ms heuristic quarantine", "Zero signature dependencies", "Air-gapped offline inference"],
  },
  {
    number: "03",
    badge: "SOVEREIGN CONSENSUS",
    title: "Resilient Distributed Architecture",
    description:
      "High-availability cryptographic consensus ensuring tamper-proof audit trails and immutable defense policies across multi-cloud environments.",
    metricLabel: "Audit Tamper Resistance",
    metricValue: "100.0%",
    icon: Lock,
    details: ["Cryptographic state verification", "Multi-region cluster sync", "Zero trust token rotation"],
  },
];

export function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(isMobileViewport());
    if (isReducedMotion() || isMobileViewport() || !containerRef.current) return;

    registerGsapPlugins();

    const container = containerRef.current;
    const visual = visualRef.current;

    const ctx = gsap.context(() => {
      // Create ScrollTrigger to monitor natural scroll progress through the section
      const st = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 20%",
          end: "bottom 80%",
          scrub: true,
          onUpdate: (self) => {
            const stepIdx = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length)
            );
            setActiveStep(stepIdx);
          },
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full py-12"
      aria-label="Engineered for Enterprise Resilience"
    >
      <div className="text-center mb-16 space-y-3">
        <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wider text-[#FF7700]">
          ARCHITECTURE TIMELINE
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17191D]">
          Engineered for Mission-Critical Defense
        </h2>
        <p className="text-base sm:text-lg text-[#626A75] max-w-2xl mx-auto">
          How Netcradus platform isolates, verifies, and neutralizes enterprise threats in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Narrative Steps */}
        <div className="lg:col-span-5 space-y-8">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx || isMobile;
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden",
                  isActive
                    ? "bg-white border-[#FF7700]/40 shadow-lg shadow-[#FF7700]/5 -translate-y-0.5"
                    : "bg-[#F7F8FA]/60 border-[#E3E7EC] opacity-65 hover:opacity-90"
                )}
              >
                {/* Active Accent Bar */}
                <div
                  className={cn(
                    "absolute top-0 left-0 bottom-0 w-1.5 bg-[#FF7700] transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#FF7700]">
                      {step.number}
                    </span>
                    <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-[#EEF1F4] text-[#626A75]">
                      {step.badge}
                    </span>
                  </div>
                  <Icon
                    className={cn(
                      "w-5 h-5 transition-colors duration-300",
                      isActive ? "text-[#FF7700]" : "text-[#89919B]"
                    )}
                  />
                </div>

                <h3 className="text-xl font-bold text-[#17191D] mb-2">{step.title}</h3>
                <p className="text-sm text-[#626A75] leading-relaxed mb-4">{step.description}</p>

                <div className="pt-3 border-t border-[#E3E7EC]/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#89919B]">{step.metricLabel}</span>
                  <span className="font-bold text-[#17191D]">{step.metricValue}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Coordinated Live Telemetry Visual Display */}
        <div
          ref={visualRef}
          className="lg:col-span-7 lg:sticky lg:top-28"
          aria-live="polite"
        >
          <div className="rounded-2xl border border-[#232833] bg-[#111318] text-white p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF7700]/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Terminal Window Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#232833]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#DC2626]/80" />
                <span className="w-3 h-3 rounded-full bg-[#D97706]/80" />
                <span className="w-3 h-3 rounded-full bg-[#059669]/80" />
                <span className="ml-2 font-mono text-xs text-[#89919B]">netcradus-core // live-telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                <span className="font-mono text-[11px] text-[#059669] font-semibold">ACTIVE</span>
              </div>
            </div>

            {/* Dynamic Step Display */}
            {steps.map((step, idx) => {
              if (idx !== activeStep) return null;
              const Icon = step.icon;

              return (
                <div key={step.number} className="space-y-6 animate-fadeIn">
                  {/* Status Banner */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[#1B2027] border border-[#232833]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FF7700]/15 text-[#FF7700] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#89919B]">CURRENT STAGE</p>
                        <h4 className="text-base font-bold text-white">{step.title}</h4>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-mono font-extrabold text-[#FF7700]">
                        {step.metricValue}
                      </span>
                      <p className="text-[11px] font-mono text-[#89919B]">{step.metricLabel}</p>
                    </div>
                  </div>

                  {/* Feature Breakdown List */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-mono uppercase tracking-wider text-[#89919B]">
                      Sub-System Validations
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {step.details.map((detail, dIdx) => (
                        <div
                          key={dIdx}
                          className="p-3 rounded-lg bg-[#161920] border border-[#232833] text-xs text-[#C8D1DC] flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Simulated Telemetry Stream */}
                  <div className="p-4 rounded-xl bg-[#0D0F14] border border-[#232833] font-mono text-xs text-[#89919B] space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-[#FF7700]">
                      <span>[KERNEL_TRACE_OK]</span>
                      <span>status: TELEMETRY_STREAM_ACTIVE</span>
                    </div>
                    <p className="text-emerald-400">&gt; Policy check verified: zero threat markers identified</p>
                    <p className="text-zinc-400">&gt; Memory page hash: 0x8f2a...c041 [VALIDATED]</p>
                    <p className="text-zinc-500">&gt; Consensus node verification complete (12/12 peers agreed)</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollStory;
