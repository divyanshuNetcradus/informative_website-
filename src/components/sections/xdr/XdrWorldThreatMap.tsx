"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ThreatPin {
  id: string;
  region: string;
  x: number;
  y: number;
  tone: "critical" | "warning";
}

const THREAT_PINS: readonly ThreatPin[] = [
  { id: "us-east", region: "North America", x: 76, y: 50, tone: "critical" },
  { id: "eu-central", region: "Central Europe", x: 156, y: 42, tone: "warning" },
  { id: "in-west", region: "South Asia", x: 204, y: 66, tone: "critical" },
  { id: "sg-ap", region: "APAC Edge", x: 234, y: 82, tone: "warning" },
  { id: "br-sa", region: "South America", x: 102, y: 92, tone: "warning" },
];

export function XdrWorldThreatMap({ compact = false }: { compact?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-lg bg-[#0D1016]/90 border border-white/[0.06] p-2">
      <svg
        viewBox="0 0 300 138"
        className={compact ? "w-full h-28 sm:h-32" : "w-full h-24 sm:h-28"}
        fill="none"
        aria-label="Global Threat Intelligence Distribution Map"
      >
        <defs>
          <pattern
            id="mapDots"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.85" fill="#475569" fillOpacity="0.65" />
          </pattern>
        </defs>

        {/* Subtle Longitude / Latitude Hairlines */}
        <path
          d="M0 46H300M0 92H300M75 0V138M150 0V138M225 0V138"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.7"
        />

        {/* Stylized Continent Regions */}
        {/* North America */}
        <path
          d="M34 26 L88 22 L100 40 L84 62 L64 64 L48 52 L32 38 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        {/* South America */}
        <path
          d="M84 74 L108 76 L118 94 L104 122 L90 118 L82 96 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        {/* Europe & Africa */}
        <path
          d="M138 24 L174 22 L182 46 L166 56 L142 52 L134 38 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        <path
          d="M136 60 L170 60 L182 82 L166 114 L148 110 L134 84 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        {/* Asia */}
        <path
          d="M178 24 L258 26 L266 52 L242 74 L212 78 L184 60 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        {/* Australia */}
        <path
          d="M236 90 L268 88 L272 110 L246 114 L234 102 Z"
          fill="url(#mapDots)"
          stroke="#64748B"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />

        {/* Subtle Corridor Connections */}
        <path
          d="M76 50 Q116 26 156 42 T234 82"
          stroke="#F47721"
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeDasharray="3 3"
        />

        {/* Threat Pins */}
        {THREAT_PINS.map((pin) => {
          const isHovered = hoveredId === pin.id;
          const color = pin.tone === "critical" ? "#EF4444" : "#F47721";
          return (
            <g
              key={pin.id}
              onMouseEnter={() => setHoveredId(pin.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="cursor-pointer"
            >
              {!prefersReducedMotion && (
                <motion.circle
                  cx={pin.x}
                  cy={pin.y}
                  r="7"
                  fill={color}
                  fillOpacity="0.22"
                  style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
                  animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.45, 0.1, 0.45] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
              <circle
                cx={pin.x}
                cy={pin.y}
                r={isHovered ? 4 : 3}
                fill={color}
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="0.8"
              />
            </g>
          );
        })}
      </svg>

      {hoveredId && (
        <div className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-[#181C24]/95 border border-[#F47721]/40 px-2 py-0.5 font-mono text-[9px] text-white shadow">
          {THREAT_PINS.find((p) => p.id === hoveredId)?.region}
        </div>
      )}
    </div>
  );
}

export default XdrWorldThreatMap;
