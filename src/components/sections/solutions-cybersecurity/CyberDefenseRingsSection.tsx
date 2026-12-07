"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  DatabaseBackup,
  Flame,
  GraduationCap,
  Network,
  Users,
  Building2,
  Cpu,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type DefenseLayerKey = "awareness" | "first" | "second" | "third" | "soc";

const DEFENSE_CARDS: {
  id: DefenseLayerKey;
  title: string;
  lines: string[];
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}[] = [
  {
    id: "awareness",
    title: "Education & Training",
    lines: ["Continuous user awareness and phishing simulation drills"],
    Icon: GraduationCap,
  },
  {
    id: "first",
    title: "First - Line of Defence",
    lines: [
      "Firewall (Network security)",
      "Email Protection",
      "Client/Server Protection (Endpoint)",
      "Multi-Factor Authentication",
    ],
    Icon: Flame,
  },
  {
    id: "second",
    title: "Second - Line of Defence",
    lines: ["Network & workload segmentation"],
    Icon: Network,
  },
  {
    id: "third",
    title: "Third - Line of Defence",
    lines: ["Smart immutable backup & recovery"],
    Icon: DatabaseBackup,
  },
  {
    id: "soc",
    title: "Security Operations Center (SOC)",
    lines: ["24/7 monitoring with coordinated response action(s)"],
    Icon: Activity,
  },
];

export function CyberDefenseRingsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<DefenseLayerKey>("first");

  return (
    <section
      id="layered-defense"
      aria-labelledby="layered-defense-heading"
      className="relative w-full overflow-hidden bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="inline-block font-manrope text-[11px] font-bold tracking-[0.18em] uppercase text-[#F47721]">
            DEFENCE-IN-DEPTH ARCHITECTURE
          </span>
          <h2
            id="layered-defense-heading"
            className="font-manrope text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0B172A]"
          >
            Layered Organizational Protection Model
          </h2>
        </div>

        {/* 2-Column Exact Structural Reference Image 3: Concentric Rings Left -> Dark Navy Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Concentric Protection Ring Diagram */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[490px] aspect-square flex items-center justify-center select-none">
              <svg
                viewBox="0 0 492 460"
                className="w-full h-full overflow-visible"
                fill="none"
                aria-label="Layered Cybersecurity Ring Architecture"
              >
                {/* Outer Ring — Third Line of Defence (#F47721) + Top/Bottom Soft Sage Quadrants */}
                <circle cx="215" cy="230" r="192" fill="#EBF3F0" />

                {/* Left & Right Orange Band Arcs (Outer = 3rd Line) */}
                <path
                  d="M 80 94 A 192 192 0 0 0 80 366 L 122 324 A 132 132 0 0 1 122 136 Z"
                  fill="#F47721"
                />
                <path
                  d="M 350 94 A 192 192 0 0 1 350 366 L 308 324 A 132 132 0 0 0 308 136 Z"
                  fill="#F47721"
                />

                {/* Middle Ring Band (Second Line) */}
                <path
                  d="M 103 117 A 160 160 0 0 0 103 343 L 128 318 A 124 124 0 0 1 128 142 Z"
                  fill="#FBA663"
                />
                <path
                  d="M 327 117 A 160 160 0 0 1 327 343 L 302 318 A 124 124 0 0 0 302 142 Z"
                  fill="#FBA663"
                />

                {/* Inner Ring Band (First Line) */}
                <path
                  d="M 124 139 A 128 128 0 0 0 124 321 L 146 299 A 98 98 0 0 1 146 161 Z"
                  fill="#FDE5D2"
                />
                <path
                  d="M 306 139 A 128 128 0 0 1 306 321 L 284 299 A 98 98 0 0 0 284 161 Z"
                  fill="#FDE5D2"
                />

                {/* Protruding Horizontal Tab Ribbons on Right Edge (Matching Reference 3) */}
                <g className="cursor-pointer" onClick={() => setActiveLayer("first")}>
                  <rect
                    x="306"
                    y="158"
                    width="138"
                    height="32"
                    rx="7"
                    fill="#FDE5D2"
                    stroke={activeLayer === "first" ? "#0B1E36" : "transparent"}
                    strokeWidth="1.5"
                  />
                  <text
                    x="375"
                    y="178"
                    textAnchor="middle"
                    className="fill-[#0B1E36] text-[10.5px] font-bold font-manrope"
                  >
                    First · Line of defence
                  </text>
                </g>

                <g className="cursor-pointer" onClick={() => setActiveLayer("second")}>
                  <rect
                    x="336"
                    y="214"
                    width="136"
                    height="32"
                    rx="7"
                    fill="#FBA663"
                    stroke={activeLayer === "second" ? "#0B1E36" : "transparent"}
                    strokeWidth="1.5"
                  />
                  <text
                    x="404"
                    y="234"
                    textAnchor="middle"
                    className="fill-[#0B1E36] text-[10.5px] font-bold font-manrope"
                  >
                    Second · Line of defence
                  </text>
                </g>

                <g className="cursor-pointer" onClick={() => setActiveLayer("third")}>
                  <rect
                    x="356"
                    y="270"
                    width="128"
                    height="32"
                    rx="7"
                    fill="#F47721"
                    stroke={activeLayer === "third" ? "#0B1E36" : "transparent"}
                    strokeWidth="1.5"
                  />
                  <text
                    x="420"
                    y="290"
                    textAnchor="middle"
                    className="fill-white text-[10.5px] font-bold font-manrope"
                  >
                    Third · Line of defence
                  </text>
                </g>

                {/* Top & Bottom Dashed Connector Traces Toward Right Column */}
                <path
                  d="M 215 62 L 486 62"
                  stroke={activeLayer === "awareness" ? "#F47721" : "#64748B"}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <circle cx="215" cy="62" r="4" fill="#0B1E36" />

                <path
                  d="M 215 398 L 486 398"
                  stroke={activeLayer === "soc" ? "#F47721" : "#64748B"}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <circle cx="215" cy="398" r="4" fill="#0B1E36" />

                {/* Top & Bottom Arc Labels */}
                <text
                  x="215"
                  y="90"
                  textAnchor="middle"
                  className="fill-[#0B1E36] text-[12px] font-bold font-manrope cursor-pointer"
                  onClick={() => setActiveLayer("awareness")}
                >
                  User awareness
                </text>
                <text
                  x="215"
                  y="378"
                  textAnchor="middle"
                  className="fill-[#0B1E36] text-[12px] font-bold font-manrope cursor-pointer"
                  onClick={() => setActiveLayer("soc")}
                >
                  Detection and Response
                </text>

                {/* Central White Core Circle */}
                <circle
                  cx="215"
                  cy="230"
                  r="96"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Center Core Icons Overlay ("Organization", "Assets", "Individuals") */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="-translate-x-[6.5%] w-40 text-center space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col items-center">
                      <Building2 className="w-6 h-6 text-[#0B1E36]" strokeWidth={1.6} />
                      <span className="font-manrope text-[10px] font-bold text-[#0B1E36] mt-0.5">
                        Organization
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Cpu className="w-6 h-6 text-[#0B1E36]" strokeWidth={1.6} />
                      <span className="font-manrope text-[10px] font-bold text-[#0B1E36] mt-0.5">
                        Assets
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center pt-1">
                    <Users className="w-6 h-6 text-[#0B1E36]" strokeWidth={1.6} />
                    <span className="font-manrope text-[10px] font-bold text-[#0B1E36] mt-0.5">
                      Individuals
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 5 Deep Navy Stacked Horizontal Layer Cards */}
          <div className="lg:col-span-6 space-y-3.5">
            {DEFENSE_CARDS.map((card) => {
              const isSelected = activeLayer === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveLayer(card.id)}
                  className={cn(
                    "w-full text-left rounded-xl bg-[#0B1E36] text-white px-5 py-4 flex items-start gap-4 border transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
                    isSelected
                      ? "border-[#F47721] ring-2 ring-[#F47721]/25 translate-x-1"
                      : "border-[#1B3354] hover:border-[#F47721]/60"
                  )}
                >
                  <span className="mt-0.5 w-11 h-11 rounded-lg border border-[#F47721]/40 bg-[#102948] flex items-center justify-center shrink-0">
                    <card.Icon className="w-5 h-5 text-[#F47721]" aria-hidden={true} />
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-manrope text-sm sm:text-[15px] font-bold text-white">
                      {card.title}
                    </h3>
                    <div className="mt-1 space-y-0.5 font-manrope text-xs text-slate-300 leading-relaxed">
                      {card.lines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
