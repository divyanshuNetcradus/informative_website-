"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Database,
  KeyRound,
  Pause,
  Play,
  Router,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type SimStage = "scanning" | "detected" | "analyzing" | "resolved";

interface InfraNode {
  id: string;
  label: string;
  sublabel: string;
  x: number; // percent 0..100
  y: number; // percent 0..100
  kind: "cloud" | "network" | "server" | "storage" | "identity";
  finding: string;
  remediation: string;
  atRisk: boolean;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const INFRA_NODES: InfraNode[] = [
  {
    id: "cloud-edge",
    label: "Cloud Ingress & CDN",
    sublabel: "EDGE-01",
    x: 18,
    y: 26,
    kind: "cloud",
    finding: "TLS 1.1 cipher fallback enabled on edge listener.",
    remediation: "Enforced TLS 1.3 strict ALPN profile.",
    atRisk: false,
    Icon: Cloud,
  },
  {
    id: "api-gateway",
    label: "Network API Gateway",
    sublabel: "GW-API-04",
    x: 50,
    y: 22,
    kind: "network",
    finding: "Unthrottled token validation route exposed externally.",
    remediation: "Applied adaptive rate policy & JWT audience pin.",
    atRisk: true,
    Icon: Router,
  },
  {
    id: "iam-vault",
    label: "Identity & Key Vault",
    sublabel: "IAM-SYS-02",
    x: 82,
    y: 28,
    kind: "identity",
    finding: "Dormant CI deployment role with wildcard read scope.",
    remediation: "Scoped role policy & rotated OIDC trust keys.",
    atRisk: true,
    Icon: KeyRound,
  },
  {
    id: "app-cluster",
    label: "Core Server Cluster",
    sublabel: "SRV-APP-09",
    x: 32,
    y: 72,
    kind: "server",
    finding: "Kernel packet filter rule drift detected on node 09.",
    remediation: "Restored baseline sysctl & eBPF ingress rules.",
    atRisk: false,
    Icon: Server,
  },
  {
    id: "data-tier",
    label: "Encrypted Data Cluster",
    sublabel: "DB-VOL-03",
    x: 68,
    y: 72,
    kind: "storage",
    finding: "Customer replica storage verified under CMK encryption.",
    remediation: "Audit baseline confirmed · Zero unauthorized ACLs.",
    atRisk: false,
    Icon: Database,
  },
];

const CONNECTIONS: Array<[string, string]> = [
  ["cloud-edge", "api-gateway"],
  ["api-gateway", "iam-vault"],
  ["api-gateway", "app-cluster"],
  ["api-gateway", "data-tier"],
  ["app-cluster", "data-tier"],
  ["iam-vault", "data-tier"],
];

const STAGE_INFO: Record<
  SimStage,
  { badge: string; title: string; detail: string; tone: "orange" | "red" | "amber" | "green" }
> = {
  scanning: {
    badge: "01 · SCANNING TOPOLOGY",
    title: "Auditing Cloud, Network & Server Nodes",
    detail:
      "NETCRAD sweeps interconnected assets non-intrusively to map configuration state and cipher policies.",
    tone: "orange",
  },
  detected: {
    badge: "02 · VULNERABILITIES FLAGGED",
    title: "2 Security Gaps Identified on Gateway & IAM Nodes",
    detail:
      "Exposed API burst route (GW-API-04) and over-privileged CI role (IAM-SYS-02) flagged with contextual severity.",
    tone: "red",
  },
  analyzing: {
    badge: "03 · ATTACK PATH CORRELATED",
    title: "Calculating Blast Radius & Remediation Spec",
    detail:
      "NETCRAD isolates exploit reachability and compiles verified configuration patches without service downtime.",
    tone: "amber",
  },
  resolved: {
    badge: "04 · POSTURE VERIFIED",
    title: "Findings Mitigated & Re-Audit Confirmed",
    detail:
      "All flagged assets pass automated re-verification checks and report green compliance posture.",
    tone: "green",
  },
};

const STAGE_ORDER: SimStage[] = ["scanning", "detected", "analyzing", "resolved"];

export function NetcradThreatDiagram() {
  const prefersReducedMotion = useReducedMotion();
  const [stageIndex, setStageIndex] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("api-gateway");

  const activeStage = STAGE_ORDER[stageIndex];
  const stageMeta = STAGE_INFO[activeStage];
  const selectedNode =
    INFRA_NODES.find((n) => n.id === selectedNodeId) ?? INFRA_NODES[1];

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGE_ORDER.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  return (
    <section
      id="live-threat-visualization"
      aria-label="Live Threat Visualization Demo"
      className="relative border-b border-white/10 bg-[#0F141D] py-20 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header & Clear Simulation Disclosure */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F47721]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                INTERACTIVE SECURITY WORKFLOW
              </span>
              <span className="rounded border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                Simulated Demo Workflow · Illustrative Data
              </span>
            </div>
            <h2 className="font-editorial text-3xl tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Watch a sample audit flow from detection to resolution.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              disabled={prefersReducedMotion}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-manrope text-xs font-semibold text-white transition hover:border-[#F47721]/60 hover:bg-white/10 disabled:opacity-50"
            >
              {isPlaying && !prefersReducedMotion ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#F47721]" aria-hidden="true" />
                  <span>Pause Demo</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>{prefersReducedMotion ? "Manual Mode" : "Play Demo"}</span>
                </>
              )}
            </button>

            {STAGE_ORDER.map((st, idx) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageIndex(idx)}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase transition",
                  stageIndex === idx
                    ? "border-[#F47721] bg-[#F47721] font-semibold text-white"
                    : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30"
                )}
              >
                {idx + 1}. {st}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Diagram + Node Inspector Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Interactive Topology Map */}
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-white/15 bg-[#090D15] p-6 sm:min-h-[430px] lg:col-span-8">
            {/* Background subtle grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            {/* Animated Sweeping Scanner Beam when in scanning/analyzing stages */}
            {!prefersReducedMotion &&
              (activeStage === "scanning" || activeStage === "analyzing") && (
                <motion.div
                  aria-hidden="true"
                  initial={{ left: "-10%" }}
                  animate={{ left: "105%" }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-gradient-to-r from-transparent via-[#F47721]/20 to-transparent border-r border-[#F47721]/50"
                />
              )}

            {/* Connecting SVG Network Lines */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {CONNECTIONS.map(([fromId, toId]) => {
                const from = INFRA_NODES.find((n) => n.id === fromId)!;
                const to = INFRA_NODES.find((n) => n.id === toId)!;
                const isRiskEdge =
                  (activeStage === "detected" || activeStage === "analyzing") &&
                  (from.atRisk || to.atRisk);
                const strokeColor =
                  activeStage === "resolved"
                    ? "#10B981"
                    : isRiskEdge
                    ? "#EF4444"
                    : "#F47721";
                return (
                  <g key={`${fromId}-${toId}`}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="rgba(148,163,184,0.22)"
                      strokeWidth="0.45"
                    />
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={strokeColor}
                      strokeWidth="0.55"
                      strokeOpacity={isRiskEdge || activeStage === "resolved" ? 0.75 : 0.45}
                      strokeDasharray="1.8 1.8"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Interactive Nodes */}
            {INFRA_NODES.map((node) => {
              const Icon = node.Icon;
              const isSelected = node.id === selectedNode.id;
              const isFlagged =
                node.atRisk &&
                (activeStage === "detected" || activeStage === "analyzing");
              const isResolved = activeStage === "resolved";

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  <div
                    className={cn(
                      "relative flex flex-col items-center rounded-2xl border px-3 py-2.5 backdrop-blur-md transition-all duration-300 sm:px-4",
                      isSelected
                        ? "scale-105 border-[#F47721] bg-[#161D2B] shadow-[0_0_24px_rgba(244,119,33,0.35)]"
                        : isFlagged
                        ? "border-red-500/70 bg-red-950/50 shadow-[0_0_20px_rgba(239,68,68,0.25)]"
                        : isResolved
                        ? "border-emerald-500/50 bg-emerald-950/35"
                        : "border-white/20 bg-[#111722]/90 hover:border-white/40"
                    )}
                  >
                    {/* Status Beacon Dot */}
                    <span
                      className={cn(
                        "absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#090D15]",
                        isFlagged
                          ? "bg-red-500 animate-pulse"
                          : isResolved
                          ? "bg-emerald-400"
                          : "bg-[#F47721]"
                      )}
                    />
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        isFlagged
                          ? "text-red-400"
                          : isResolved
                          ? "text-emerald-400"
                          : "text-[#F47721]"
                      )}
                      aria-hidden={true}
                    />
                    <span className="mt-1.5 whitespace-nowrap font-manrope text-[11px] font-semibold text-white">
                      {node.label}
                    </span>
                    <span className="font-mono text-[9.5px] text-slate-400">
                      {node.sublabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Stage Narrative + Selected Node Inspector */}
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-white/15 bg-[#121824] p-6 sm:p-7 lg:col-span-4">
            <div>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold uppercase",
                  stageMeta.tone === "red"
                    ? "border-red-500/45 bg-red-500/15 text-red-300"
                    : stageMeta.tone === "green"
                    ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-300"
                    : stageMeta.tone === "amber"
                    ? "border-amber-400/45 bg-amber-400/15 text-amber-200"
                    : "border-[#F47721]/45 bg-[#F47721]/15 text-[#FFB37E]"
                )}
              >
                {stageMeta.tone === "red" ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {stageMeta.badge}
              </span>

              <h3 className="mt-4 font-manrope text-xl font-bold text-white">
                {stageMeta.title}
              </h3>
              <p className="mt-2 font-manrope text-sm leading-relaxed text-slate-300">
                {stageMeta.detail}
              </p>
            </div>

            {/* Selected Node Card */}
            <div className="rounded-2xl border border-white/10 bg-[#090D15] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F47721]">
                  INSPECTING: {selectedNode.sublabel}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 font-mono text-[10px] uppercase",
                    selectedNode.atRisk && activeStage !== "resolved"
                      ? "text-red-400"
                      : "text-emerald-400"
                  )}
                >
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  {selectedNode.atRisk && activeStage !== "resolved"
                    ? "Action Needed"
                    : "Verified"}
                </span>
              </div>

              <div className="mt-2 font-manrope text-base font-semibold text-white">
                {selectedNode.label}
              </div>

              <p className="mt-2 font-manrope text-xs leading-relaxed text-slate-300">
                {activeStage === "resolved"
                  ? selectedNode.remediation
                  : selectedNode.finding}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
