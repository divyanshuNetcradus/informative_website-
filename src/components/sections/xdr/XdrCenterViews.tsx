"use client";

import React, { useState } from "react";
import { CheckCircle2, Download, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { XdrWorldThreatMap } from "./XdrWorldThreatMap";
import {
  CONSOLE_DETECTIONS_ROWS,
  CONSOLE_INCIDENT_CASES,
  CONSOLE_POLICY_TOGGLES,
  CONSOLE_REPORTS_LIST,
  ENDPOINT_SUMMARY_CARDS,
  ENDPOINT_TABLE_ROWS,
  THREAT_INTEL_METRICS,
  TOP_THREATS_LIST,
} from "./xdrDashboardData";

export function EndpointsConsoleView() {
  const [osFilter, setOsFilter] = useState<string>("All");
  const filteredRows =
    osFilter === "All"
      ? ENDPOINT_TABLE_ROWS
      : ENDPOINT_TABLE_ROWS.filter((r) => r.os === osFilter);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {ENDPOINT_SUMMARY_CARDS.map((c) => (
          <div
            key={c.label}
            className="rounded-xl bg-[#181C26]/90 border border-white/[0.08] p-2.5"
          >
            <div className="font-manrope text-[10px] text-white/55 truncate">
              {c.label}
            </div>
            <div
              className={cn(
                "font-manrope text-lg font-bold mt-0.5",
                c.tone === "green"
                  ? "text-emerald-400"
                  : c.tone === "orange"
                  ? "text-[#F47721]"
                  : "text-white"
              )}
            >
              {c.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-manrope text-[11px] font-semibold text-white/80">
          Managed Host Directory
        </span>
        <div className="flex items-center gap-1">
          {["All", "Windows", "macOS", "Linux"].map((os) => (
            <button
              key={os}
              type="button"
              onClick={() => setOsFilter(os)}
              className={cn(
                "rounded-md px-2 py-0.5 font-mono text-[9.5px] border transition-colors",
                osFilter === os
                  ? "bg-[#F47721] border-[#F47721] text-white font-semibold"
                  : "bg-[#171B24] border-white/10 text-white/65 hover:text-white"
              )}
            >
              {os}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0D1016] border border-white/[0.08] overflow-hidden">
        <div className="grid grid-cols-12 px-3 py-2 border-b border-white/[0.08] font-mono text-[9.5px] uppercase tracking-wider text-white/45">
          <span className="col-span-4">Device</span>
          <span className="col-span-3">Platform</span>
          <span className="col-span-3">Posture</span>
          <span className="col-span-2 text-right">Sync</span>
        </div>
        <div className="divide-y divide-white/[0.05]">
          {filteredRows.map((row) => (
            <div
              key={row.device}
              className="grid grid-cols-12 items-center px-3 py-2.5 text-[11px] hover:bg-white/[0.03]"
            >
              <span className="col-span-4 font-mono text-white font-medium truncate">
                {row.device}
              </span>
              <span className="col-span-3 text-white/65">{row.os}</span>
              <span className="col-span-3 inline-flex items-center gap-1.5">
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    row.status === "Healthy"
                      ? "bg-emerald-400"
                      : row.status === "At Risk"
                      ? "bg-[#F47721]"
                      : "bg-slate-500"
                  )}
                />
                <span className="text-white/85">{row.status}</span>
              </span>
              <span className="col-span-2 text-right font-mono text-[10px] text-white/50">
                {row.lastSeen.replace(" ago", "")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DetectionsConsoleView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-[#181C26] border border-[#F47721]/35 p-2.5">
          <div className="font-manrope text-[10px] text-white/60">Active Detections</div>
          <div className="font-manrope text-lg font-bold text-[#F47721]">23</div>
        </div>
        <div className="rounded-xl bg-[#181C26] border border-white/[0.08] p-2.5">
          <div className="font-manrope text-[10px] text-white/60">Blocked Automatically</div>
          <div className="font-manrope text-lg font-bold text-emerald-400">19</div>
        </div>
        <div className="rounded-xl bg-[#181C26] border border-white/[0.08] p-2.5">
          <div className="font-manrope text-[10px] text-white/60">Under Triage</div>
          <div className="font-manrope text-lg font-bold text-white">4</div>
        </div>
      </div>

      <div className="rounded-xl bg-[#0D1016] border border-white/[0.08] divide-y divide-white/[0.06]">
        {CONSOLE_DETECTIONS_ROWS.map((det) => (
          <div
            key={det.id}
            className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 hover:bg-white/[0.025]"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <ShieldAlert
                className={cn(
                  "w-4 h-4 mt-0.5 shrink-0",
                  det.severity === "Critical"
                    ? "text-rose-400"
                    : det.severity === "High"
                    ? "text-[#F47721]"
                    : "text-amber-300"
                )}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-manrope text-xs font-semibold text-white truncate">
                  {det.rule}
                </div>
                <div className="font-mono text-[10px] text-white/50">
                  {det.id} · {det.host}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold",
                  det.severity === "Critical"
                    ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                    : det.severity === "High"
                    ? "bg-[#F47721]/15 text-[#FDBA74] border border-[#F47721]/30"
                    : "bg-amber-500/15 text-amber-200 border border-amber-500/30"
                )}
              >
                {det.severity}
              </span>
              <span className="rounded bg-white/[0.06] px-2 py-0.5 font-manrope text-[10px] text-white/80">
                {det.action}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThreatIntelConsoleView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {THREAT_INTEL_METRICS.map((m) => (
          <div
            key={m.label}
            className="rounded-xl bg-[#181C26] border border-white/[0.08] p-2.5"
          >
            <div className="font-manrope text-[10px] text-white/55">{m.label}</div>
            <div className="font-manrope text-lg font-bold text-white mt-0.5">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
        <div className="sm:col-span-6 rounded-xl bg-[#161A23] border border-white/[0.07] p-2.5 flex flex-col justify-between">
          <div className="font-manrope text-[11px] font-semibold text-white mb-1.5">
            Correlated Threat Origin Map
          </div>
          <XdrWorldThreatMap compact />
        </div>

        <div className="sm:col-span-6 rounded-xl bg-[#161A23] border border-white/[0.07] p-3 flex flex-col justify-between">
          <div className="font-manrope text-[11px] font-semibold text-white mb-2">
            Observed Threat Indicators
          </div>
          <div className="space-y-2.5">
            {TOP_THREATS_LIST.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="text-white/80">{item.name}</span>
                  <span className="font-mono text-[#F47721] font-semibold">
                    {item.displayShare}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    style={{ width: `${Math.min(item.share * 2.2, 92)}%` }}
                    className="h-full rounded-full bg-[#F47721]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function IncidentsConsoleView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-[#181C26] border border-white/[0.08] p-2.5">
          <div className="font-manrope text-[10px] text-white/55">Resolved Incidents</div>
          <div className="font-manrope text-lg font-bold text-emerald-400">156</div>
        </div>
        <div className="rounded-xl bg-[#181C26] border border-[#F47721]/35 p-2.5">
          <div className="font-manrope text-[10px] text-white/55">Automated Playbooks</div>
          <div className="font-manrope text-lg font-bold text-[#F47721]">Active</div>
        </div>
        <div className="rounded-xl bg-[#181C26] border border-white/[0.08] p-2.5">
          <div className="font-manrope text-[10px] text-white/55">Host Containment</div>
          <div className="font-manrope text-lg font-bold text-white">Verified</div>
        </div>
      </div>

      <div className="space-y-2">
        {CONSOLE_INCIDENT_CASES.map((item) => (
          <div
            key={item.caseId}
            className="rounded-xl bg-[#0D1016] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-manrope text-xs font-semibold text-white truncate">
                  {item.title}
                </div>
                <div className="font-mono text-[10px] text-white/50">
                  {item.caseId} · {item.asset}
                </div>
              </div>
            </div>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-300 shrink-0">
              {item.outcome}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReportsConsoleView() {
  return (
    <div className="space-y-2.5">
      {CONSOLE_REPORTS_LIST.map((rep) => (
        <div
          key={rep.title}
          className="rounded-xl bg-[#161A23] border border-white/[0.08] hover:border-[#F47721]/45 px-3.5 py-3 flex items-center justify-between gap-3 transition-colors"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-manrope text-xs font-bold text-white truncate">
                {rep.title}
              </span>
              <span className="rounded bg-[#F47721]/15 border border-[#F47721]/30 px-1.5 py-0.5 font-mono text-[9px] text-[#FDBA74]">
                {rep.framework}
              </span>
            </div>
            <p className="font-manrope text-[11px] text-white/60 mt-0.5 truncate">
              {rep.scope}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 font-mono text-[10px] text-white/70">
            <span>{rep.cadence}</span>
            <Download className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SettingsConsoleView() {
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      CONSOLE_POLICY_TOGGLES.map((item) => [item.id, item.defaultEnabled])
    )
  );

  const toggleSetting = (id: string) => {
    setEnabledMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-2.5">
      {CONSOLE_POLICY_TOGGLES.map((policy) => {
        const isEnabled = Boolean(enabledMap[policy.id]);
        return (
          <div
            key={policy.id}
            className="rounded-xl bg-[#161A23] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <CheckCircle2
                  className={cn(
                    "w-3.5 h-3.5 shrink-0",
                    isEnabled ? "text-[#F47721]" : "text-white/30"
                  )}
                  aria-hidden="true"
                />
                <span className="font-manrope text-xs font-semibold text-white truncate">
                  {policy.title}
                </span>
              </div>
              <p className="font-manrope text-[10.5px] text-white/55 mt-0.5">
                {policy.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isEnabled}
              aria-label={`Toggle ${policy.title}`}
              onClick={() => toggleSetting(policy.id)}
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors duration-200",
                isEnabled
                  ? "bg-[#F47721] border-[#F47721]"
                  : "bg-white/10 border-white/20"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 mt-[1px]",
                  isEnabled ? "translate-x-4" : "translate-x-0.5"
                )}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
