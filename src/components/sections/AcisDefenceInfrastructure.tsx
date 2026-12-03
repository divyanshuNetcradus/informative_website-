"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, X, ShieldCheck, AlertTriangle, Activity } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import {
  ACIS_SUBSYSTEMS,
  SIMULATION_STEPS,
  clamp01,
  getStepForProgress,
  type AcisSubsystemId,
  type SimulationStep,
} from "./acis/acisSimulationData";

const AcisInfrastructureScene = dynamic(
  () => import("./acis/AcisInfrastructureScene").then((m) => m.AcisInfrastructureScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#080D18]">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#F47721]/30 border-t-[#F47721]" />
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Initializing 3D Infrastructure Topology...
          </p>
        </div>
      </div>
    ),
  }
);

const LOOP_DURATION_MS = 24000;

function getToneClasses(tone: SimulationStep["tone"]) {
  switch (tone) {
    case "threat":
      return {
        dot: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]",
        badge: "border-red-500/40 bg-red-500/12 text-red-300",
        bar: "bg-red-500",
        ring: "border-red-500/50 bg-red-500/15 text-white",
      };
    case "detect":
      return {
        dot: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]",
        badge: "border-cyan-400/40 bg-cyan-400/12 text-cyan-200",
        bar: "bg-cyan-400",
        ring: "border-cyan-400/50 bg-cyan-400/15 text-white",
      };
    case "orange":
      return {
        dot: "bg-[#F47721] shadow-[0_0_8px_rgba(244,119,33,0.8)]",
        badge: "border-[#F47721]/45 bg-[#F47721]/15 text-[#FFB37E]",
        bar: "bg-[#F47721]",
        ring: "border-[#F47721]/60 bg-[#F47721]/20 text-white",
      };
    case "protected":
      return {
        dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
        badge: "border-emerald-400/45 bg-emerald-400/12 text-emerald-200",
        bar: "bg-emerald-400",
        ring: "border-emerald-400/55 bg-emerald-400/15 text-white",
      };
  }
}

export function AcisDefenceInfrastructure() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const simProgressRef = useRef<number>(0);
  const isInViewRef = useRef<boolean>(false);
  const progressBarFillRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeStepNumber, setActiveStepNumber] = useState<number>(1);
  const [selectedSubsystem, setSelectedSubsystem] = useState<AcisSubsystemId | null>(null);
  const [resetViewNonce, setResetViewNonce] = useState<number>(0);

  // Sync reduced motion preference cleanly
  const effectivelyPlaying = isPlaying && !prefersReducedMotion;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (progressBarFillRef.current) {
      progressBarFillRef.current.style.transform = `scaleX(${simProgressRef.current})`;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;

      if (effectivelyPlaying && isInViewRef.current) {
        const nextProgress = (simProgressRef.current + dt / LOOP_DURATION_MS) % 1;
        simProgressRef.current = nextProgress;

        if (progressBarFillRef.current) {
          progressBarFillRef.current.style.transform = `scaleX(${nextProgress})`;
        }

        const stepObj = getStepForProgress(nextProgress);
        setActiveStepNumber((prev) => (prev === stepObj.step ? prev : stepObj.step));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [effectivelyPlaying]);

  const activeStep =
    SIMULATION_STEPS.find((s) => s.step === activeStepNumber) ?? SIMULATION_STEPS[0];
  const toneClasses = getToneClasses(activeStep.tone);
  const selectedSubsystemInfo = selectedSubsystem ? ACIS_SUBSYSTEMS[selectedSubsystem] : null;

  const handleJumpToStep = (step: SimulationStep) => {
    const midpoint = clamp01((step.tStart + step.tEnd) * 0.5);
    simProgressRef.current = midpoint;
    if (progressBarFillRef.current) {
      progressBarFillRef.current.style.transform = `scaleX(${midpoint})`;
    }
    setActiveStepNumber(step.step);

    if (
      step.subsystem === "siem" ||
      step.subsystem === "threat-intel" ||
      step.subsystem === "swarm" ||
      step.subsystem === "soar" ||
      step.subsystem === "red-teaming"
    ) {
      setSelectedSubsystem(step.subsystem);
    }
  };

  const handleResetView = () => {
    setResetViewNonce((n) => n + 1);
  };

  return (
    <section
      ref={containerRef}
      aria-label="ACIS Autonomous Cyber Defence Infrastructure 3D Simulation"
      className="relative flex w-full flex-col overflow-hidden border-y border-white/10 bg-[#080D18] text-white min-h-[760px] lg:h-[calc(100dvh-5rem)] lg:min-h-[700px] lg:max-h-[920px]"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(244,119,33,0.12), transparent 55%), linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      />

      {/* ── Top Bar: Title, Non-Live Simulation Disclosure, Controls ── */}
      <div className="relative z-20 flex flex-col gap-3 border-b border-white/10 bg-[#080D18]/90 px-4 py-3 backdrop-blur-md sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F47721]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
              Autonomous Architecture
            </span>
            <span
              className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-slate-300"
              title="This interactive 3D model visualizes ACIS workflow telemetry using illustrative simulation data, not a live security deployment."
            >
              Illustrative Simulation · Non-Live Demonstration
            </span>
          </div>
          <h2 className="font-editorial text-lg font-normal tracking-tight text-white sm:text-2xl">
            ACIS™ Autonomous Cyber Defence Infrastructure
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Active Step Status Pill */}
          <div
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium",
              toneClasses.badge
            )}
          >
            <span className={cn("h-2 w-2 rounded-full", toneClasses.dot)} />
            <span>
              Step {String(activeStep.step).padStart(2, "0")}/10 · {activeStep.shortLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            disabled={prefersReducedMotion}
            aria-label={effectivelyPlaying ? "Pause simulation" : "Play simulation"}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {effectivelyPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#F47721]" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-400" />
                <span>{prefersReducedMotion ? "Manual Mode" : "Play"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset 3D camera view"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-300" />
            <span className="hidden sm:inline">Reset View</span>
          </button>
        </div>
      </div>

      {/* ── Center 3D Viewport ── */}
      <div className="relative min-h-[360px] flex-1">
        <AcisInfrastructureScene
          simProgressRef={simProgressRef}
          isInViewRef={isInViewRef}
          selectedSubsystem={selectedSubsystem}
          onSelectSubsystem={setSelectedSubsystem}
          activeStepNumber={activeStepNumber}
          resetViewNonce={resetViewNonce}
          reducedMotion={prefersReducedMotion}
        />

        {/* Legend & Orbit Hint (Top Left Overlay inside canvas) */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 hidden flex-col gap-1.5 rounded-xl border border-white/10 bg-[#080D18]/75 px-3 py-2.5 backdrop-blur-md sm:flex">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-500" /> Threat
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" /> Telemetry
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F47721]" /> Autonomous Response
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Verified State
            </span>
          </div>
          <p className="font-mono text-[10px] text-slate-400">
            Drag to orbit · Click any subsystem label or timeline step to inspect
          </p>
        </div>

        {/* Selected Subsystem Floating Inspector Card */}
        {selectedSubsystemInfo && (
          <aside
            aria-label={`${selectedSubsystemInfo.label} details`}
            className="absolute bottom-3 right-3 z-20 w-[calc(100%-1.5rem)] max-w-sm rounded-xl border border-[#F47721]/40 bg-[#0B1120]/95 p-4 shadow-2xl backdrop-blur-lg sm:bottom-4 sm:right-4"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded bg-[#F47721]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F47721]">
                  {selectedSubsystemInfo.tag}
                </span>
                <h3 className="mt-1 font-manrope text-base font-semibold text-white">
                  {selectedSubsystemInfo.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubsystem(null)}
                aria-label="Close subsystem details"
                className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="font-manrope text-xs leading-relaxed text-slate-300">
              {selectedSubsystemInfo.role}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>
                Active in Steps:{" "}
                {selectedSubsystemInfo.activeSteps
                  .map((s) => String(s).padStart(2, "0"))
                  .join(", ")}
              </span>
              {selectedSubsystemInfo.activeSteps.includes(activeStepNumber) ? (
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Activity className="h-3 w-3" /> Active Now
                </span>
              ) : (
                <span className="text-slate-500">Standby</span>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* ── Bottom Bar: Current Phase Detail + 10-Step Interactive Timeline ── */}
      <div className="relative z-20 border-t border-white/10 bg-[#090F1D]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        {/* Continuous loop progress hairline */}
        <div
          aria-hidden="true"
          className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            ref={progressBarFillRef}
            className={cn("h-full w-full origin-left transition-colors duration-300", toneClasses.bar)}
          />
        </div>

        {/* Active Step Narrative */}
        <div className="mb-3 flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center">
            {activeStep.tone === "threat" ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400 sm:mt-0" />
            ) : activeStep.tone === "protected" ? (
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400 sm:mt-0" />
            ) : (
              <Activity
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0 sm:mt-0",
                  activeStep.tone === "detect" ? "text-cyan-400" : "text-[#F47721]"
                )}
              />
            )}
            <p className="font-manrope text-xs leading-snug text-slate-200 sm:text-sm">
              <span className="font-semibold text-white">
                {String(activeStep.step).padStart(2, "0")}. {activeStep.title}:
              </span>{" "}
              <span className="text-slate-300">{activeStep.detail}</span>
            </p>
          </div>
        </div>

        {/* 10-Step Interactive Selector Grid */}
        <div
          role="tablist"
          aria-label="ACIS defence simulation sequence"
          className="grid grid-cols-5 gap-1.5 sm:grid-cols-10"
        >
          {SIMULATION_STEPS.map((step) => {
            const isCurrent = step.step === activeStepNumber;
            const stepTone = getToneClasses(step.tone);
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => handleJumpToStep(step)}
                className={cn(
                  "group flex flex-col items-start rounded-lg border px-2 py-1.5 text-left transition",
                  isCurrent
                    ? stepTone.ring
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:bg-white/[0.07] hover:text-slate-200"
                )}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-opacity",
                      stepTone.dot,
                      isCurrent ? "opacity-100" : "opacity-45 group-hover:opacity-80"
                    )}
                  />
                </div>
                <span className="mt-0.5 line-clamp-1 font-manrope text-[10.5px] font-medium leading-tight">
                  {step.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
