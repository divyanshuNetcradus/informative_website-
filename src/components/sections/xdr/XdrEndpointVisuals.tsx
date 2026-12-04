"use client";

import React from "react";
import { motion } from "motion/react";

export function EndpointDeviceGraphic({
  kind,
}: {
  kind: "laptop" | "server" | "mobile" | "network" | "identity";
}) {
  switch (kind) {
    case "laptop":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="5" y="7" width="26" height="17" rx="2.5" fill="#181C24" stroke="#F47721" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="7.5" y="9.5" width="21" height="12" rx="1" fill="#252B37" />
          <path d="M12 15.5L15 18L23 12.5" stroke="#F47721" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 26.5H33L30.5 29H5.5L3 26.5Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.9" />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="24" height="7" rx="2" fill="#181C24" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="6" y="14.5" width="24" height="7" rx="2" fill="#181C24" stroke="#F47721" strokeOpacity="0.65" strokeWidth="1.1" />
          <rect x="6" y="23" width="24" height="7" rx="2" fill="#181C24" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.1" />
          <circle cx="10" cy="9.5" r="1.2" fill="#22C55E" />
          <circle cx="10" cy="18" r="1.2" fill="#F47721" />
          <circle cx="10" cy="26.5" r="1.2" fill="#22C55E" />
          <path d="M19 9.5H26M19 18H26M19 26.5H26" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="11" y="4.5" width="14" height="27" rx="3" fill="#181C24" stroke="#F47721" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="13" y="7.5" width="10" height="20" rx="1.2" fill="#252B37" />
          <path d="M18 13L21 14.3V17.2C21 19.3 19.7 21 18 21.7C16.3 21 15 19.3 15 17.2V14.3L18 13Z" stroke="#F47721" strokeWidth="1.2" />
          <rect x="16" y="5.7" width="4" height="1" rx="0.5" fill="#475569" />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M11 25.5H26C28.76 25.5 31 23.26 31 20.5C31 18 29.15 15.92 26.74 15.56C25.88 11.79 22.52 9 18.5 9C13.81 9 10 12.81 10 17.5C7.79 17.78 6 19.68 6 22C6 23.93 7.57 25.5 9.5 25.5H11Z"
            fill="#181C24"
            stroke="#F47721"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <circle cx="15" cy="18.5" r="1.5" fill="#F47721" />
          <circle cx="22" cy="18.5" r="1.5" fill="#38BDF8" />
          <path d="M16.5 18.5H20.5" stroke="#94A3B8" strokeWidth="1.2" />
        </svg>
      );
    case "identity":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
          <rect x="5.5" y="7" width="25" height="22" rx="3" fill="#181C24" stroke="#F47721" strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="13.5" cy="15.5" r="3" stroke="#F47721" strokeWidth="1.3" />
          <path d="M9.5 23C9.5 20.8 11.3 19.5 13.5 19.5C15.7 19.5 17.5 20.8 17.5 23" stroke="#F47721" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M20 14.5H27M20 18.5H25.5M20 22.5H27" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function IntelligenceCoreHubSvg({
  animate,
}: {
  animate: boolean;
}) {
  return (
    <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center shrink-0 select-none">
      {/* Subtle Concentric Orbital Rings */}
      <svg
        viewBox="0 0 180 180"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F47721" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#F47721" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F47721" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shieldCoreBody" x1="58" y1="38" x2="122" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9642" />
            <stop offset="48%" stopColor="#F47721" />
            <stop offset="100%" stopColor="#B84B08" />
          </linearGradient>
        </defs>

        <circle cx="90" cy="90" r="84" fill="url(#coreHubGlow)" />

        {/* Outer Technical Dashed Orbit */}
        <motion.circle
          cx="90"
          cy="90"
          r="76"
          stroke="#F47721"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          animate={animate ? { rotate: 360 } : undefined}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 90px" }}
        />

        {/* Inner Precision Ring */}
        <motion.circle
          cx="90"
          cy="90"
          r="60"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1.25"
          strokeDasharray="18 10"
          animate={animate ? { rotate: -360 } : undefined}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 90px" }}
        />

        {/* 4 Cardinal Sensor Ticks */}
        <path
          d="M90 8V18M90 162V172M8 90H18M162 90H172"
          stroke="#F47721"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Dark Plinth Ellipse */}
        <ellipse cx="90" cy="136" rx="46" ry="11" fill="#0B0E14" stroke="#F47721" strokeOpacity="0.45" strokeWidth="1.2" />

        {/* Central Netcradus Shield Identity */}
        <path
          d="M90 42L126 57.5V91.5C126 116.8 110.4 136.8 90 144C69.6 136.8 54 116.8 54 91.5V57.5L90 42Z"
          fill="url(#shieldCoreBody)"
          stroke="#FFD2AF"
          strokeOpacity="0.85"
          strokeWidth="1.8"
        />
        <path
          d="M90 49L118 61.5V91C118 111.5 105.6 128 90 134.5C74.4 128 62 111.5 62 91V61.5L90 49Z"
          fill="#11141C"
          fillOpacity="0.42"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Crisp Netcradus "N" Monogram */}
        <path
          d="M77 108V73L103 108V73"
          stroke="#FFFFFF"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
