"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface Solution3DIconProps {
  id: string;
  size?: "sm" | "lg";
  className?: string;
}

/**
 * Cohesive SVG 3D icon set in Netcradus Orange, Crisp White, and Dark Navy.
 * Uses unique per-instance gradient/filter IDs via useId() to avoid SVG collisions.
 */
export function Solution3DIcon({
  id,
  size = "sm",
  className,
}: Solution3DIconProps) {
  const uid = useId().replace(/:/g, "");
  const navyId = `${uid}-navy`;
  const navyLightId = `${uid}-navyLight`;
  const orangeId = `${uid}-orange`;
  const whiteId = `${uid}-white`;
  const shadowId = `${uid}-shadow`;

  const dimensionClass = size === "lg" ? "w-36 h-36 sm:w-40 sm:h-40" : "w-9 h-9";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn(dimensionClass, "select-none", className)}
    >
      <defs>
        <linearGradient id={navyId} x1="15" y1="12" x2="105" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26334D" />
          <stop offset="55%" stopColor="#141C2E" />
          <stop offset="100%" stopColor="#090D18" />
        </linearGradient>

        <linearGradient id={navyLightId} x1="20" y1="15" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4D6E" />
          <stop offset="100%" stopColor="#182236" />
        </linearGradient>

        <linearGradient id={orangeId} x1="22" y1="18" x2="98" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB066" />
          <stop offset="48%" stopColor="#FF7700" />
          <stop offset="100%" stopColor="#C84E00" />
        </linearGradient>

        <linearGradient id={whiteId} x1="20" y1="16" x2="96" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#EEF2F7" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>

        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Soft Ambient 3D Contact Shadow */}
      <ellipse cx="60" cy="107" rx="34" ry="6.5" fill="#0F172A" fillOpacity="0.14" />

      {id === "cybersecurity" && (
        <g filter={`url(#${shadowId})`}>
          {/* Extruded Navy Shield Depth Layer */}
          <path
            d="M62 15L99 30V58C99 81.5 82.8 100.8 62 108C41.2 100.8 25 81.5 25 58V30L62 15Z"
            fill="#0A0F1C"
          />
          {/* Primary Front 3D Navy Shield */}
          <path
            d="M58 13L95 28V56C95 79.5 78.8 98.8 58 106C37.2 98.8 21 79.5 21 56V28L58 13Z"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.5"
          />
          {/* Inner Beveled Rim */}
          <path
            d="M58 21L87 33V55.5C87 74.5 74.2 90 58 96.4C41.8 90 29 74.5 29 55.5V33L58 21Z"
            fill={`url(#${navyLightId})`}
          />
          {/* Raised 3D Orange Lock Emblem */}
          <path
            d="M50 53V45.5C50 40.8 53.6 37 58 37C62.4 37 66 40.8 66 45.5V53"
            stroke={`url(#${whiteId})`}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="44" y="51" width="28" height="23" rx="6" fill={`url(#${orangeId})`} />
          <circle cx="58" cy="60.5" r="3.2" fill="#FFFFFF" />
          <path d="M58 63V68" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {id === "managed-soc" && (
        <g filter={`url(#${shadowId})`}>
          {/* 3D Radar Base Disc */}
          <ellipse cx="60" cy="65" rx="42" ry="38" fill="#0B1120" />
          <circle
            cx="60"
            cy="59"
            r="40"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.6"
          />
          <circle cx="60" cy="59" r="30" stroke="#475569" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="60" cy="59" r="19" stroke="#64748B" strokeWidth="1.5" />
          <path d="M60 19V99M20 59H100" stroke="#334155" strokeWidth="1.4" />
          {/* Glowing 3D Orange Sweep Sector */}
          <path
            d="M60 59L90 33A40 40 0 0 1 99 59H60Z"
            fill={`url(#${orangeId})`}
            fillOpacity="0.85"
          />
          {/* Sweep Arm & Center Hub */}
          <path d="M60 59L88 34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="60" cy="59" r="7" fill={`url(#${whiteId})`} />
          <circle cx="60" cy="59" r="3.5" fill="#FF7700" />
          {/* Detected Threat Blip */}
          <circle cx="79" cy="44" r="4.2" fill="#FFFFFF" />
          <circle cx="79" cy="44" r="2.2" fill="#FF7700" />
        </g>
      )}

      {id === "identity-access-management" && (
        <g filter={`url(#${shadowId})`}>
          {/* 3D Rounded Security Card/Badge */}
          <rect
            x="17"
            y="24"
            width="86"
            height="68"
            rx="16"
            fill="#0A0F1C"
            transform="translate(3 4)"
          />
          <rect
            x="17"
            y="24"
            width="86"
            height="68"
            rx="16"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.5"
          />
          {/* Left Identity Avatar Silhouette */}
          <circle cx="40" cy="49" r="9.5" fill={`url(#${whiteId})`} />
          <path
            d="M27 75C27 67.8 32.8 62.5 40 62.5C47.2 62.5 53 67.8 53 75"
            fill={`url(#${whiteId})`}
          />
          {/* Raised 3D Orange Key Overlay */}
          <circle cx="75" cy="49" r="12" fill={`url(#${orangeId})`} />
          <circle cx="75" cy="49" r="5" fill="#141C2E" />
          <path
            d="M75 61V80M75 72H83M75 78H81"
            stroke={`url(#${orangeId})`}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {id === "network-security" && (
        <g filter={`url(#${shadowId})`}>
          {/* 3D Network Connecting Struts */}
          <path
            d="M60 22L92 42V76L60 95L28 76V42L60 22Z"
            stroke="#CBD5E1"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M60 22V59M92 42L60 59M92 76L60 59M60 95V59M28 76L60 59M28 42L60 59"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Outer 3D Nodes (White & Orange) */}
          <circle cx="60" cy="21" r="8.5" fill={`url(#${orangeId})`} />
          <circle cx="92" cy="41" r="8" fill={`url(#${whiteId})`} />
          <circle cx="92" cy="76" r="8" fill={`url(#${orangeId})`} />
          <circle cx="60" cy="96" r="8" fill={`url(#${whiteId})`} />
          <circle cx="28" cy="76" r="8" fill={`url(#${orangeId})`} />
          <circle cx="28" cy="41" r="8" fill={`url(#${whiteId})`} />
          {/* Central 3D Navy Shield Node */}
          <path
            d="M60 40L76 47V59C76 69 69.2 77.2 60 80.5C50.8 77.2 44 69 44 59V47L60 40Z"
            fill={`url(#${navyId})`}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M54.5 59.5L58.5 63.5L66 55.5"
            stroke="#FF7700"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {id === "cloud-security" && (
        <g filter={`url(#${shadowId})`}>
          {/* 3D Extruded Cloud Shadow Base */}
          <path
            d="M36 82H86C96.5 82 105 73.8 105 63.5C105 53.9 97.6 46 88.1 45C84.4 31.2 71.8 21.5 57 21.5C40.1 21.5 26.4 34.8 25.6 51.5C18.5 54 14 60.7 14 68.5C14 76.2 20.5 82 36 82Z"
            fill="#94A3B8"
            transform="translate(3 4)"
          />
          {/* Primary Crisp White 3D Cloud */}
          <path
            d="M36 82H86C96.5 82 105 73.8 105 63.5C105 53.9 97.6 46 88.1 45C84.4 31.2 71.8 21.5 57 21.5C40.1 21.5 26.4 34.8 25.6 51.5C18.5 54 14 60.7 14 68.5C14 76.2 20.5 82 36 82Z"
            fill={`url(#${whiteId})`}
          />
          {/* Front Dark-Navy & Orange 3D Security Shield */}
          <path
            d="M60 44L82 53V69.5C82 82.8 72.5 93.8 60 98.5C47.5 93.8 38 82.8 38 69.5V53L60 44Z"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.5"
          />
          <path
            d="M60 51L75 57V69C75 78.4 68.4 86.2 60 89.6C51.6 86.2 45 78.4 45 69V57L60 51Z"
            fill={`url(#${orangeId})`}
          />
          <path
            d="M53.5 70L58 74.5L67 65"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {id === "ai-security" && (
        <g filter={`url(#${shadowId})`}>
          {/* 3D Navy Neural/Circuit Connectors */}
          <path
            d="M36 42H22M36 60H18M36 78H22M84 42H98M84 60H102M84 78H98M48 28V16M72 28V16M48 92V104M72 92V104"
            stroke="#64748B"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="20" cy="42" r="4.5" fill={`url(#${orangeId})`} />
          <circle cx="16" cy="60" r="4.5" fill={`url(#${whiteId})`} />
          <circle cx="20" cy="78" r="4.5" fill={`url(#${orangeId})`} />
          <circle cx="100" cy="42" r="4.5" fill={`url(#${orangeId})`} />
          <circle cx="104" cy="60" r="4.5" fill={`url(#${whiteId})`} />
          <circle cx="100" cy="78" r="4.5" fill={`url(#${orangeId})`} />

          {/* 3D AI Neural Core Block */}
          <rect
            x="31"
            y="26"
            width="58"
            height="68"
            rx="16"
            fill="#0A0F1C"
            transform="translate(3 4)"
          />
          <rect
            x="31"
            y="26"
            width="58"
            height="68"
            rx="16"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.6"
          />
          {/* Inner Illuminated Orange Shield/Processor Core */}
          <rect x="42" y="38" width="36" height="44" rx="10" fill={`url(#${orangeId})`} />
          <text
            x="60"
            y="66.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            letterSpacing="0.5"
          >
            AI
          </text>
        </g>
      )}

      {id === "enterprise-security" && (
        <g filter={`url(#${shadowId})`}>
          {/* Back Tower Wing */}
          <rect x="64" y="34" width="32" height="62" rx="6" fill={`url(#${navyLightId})`} />
          <rect x="71" y="43" width="6" height="6" rx="1.5" fill="#94A3B8" />
          <rect x="82" y="43" width="6" height="6" rx="1.5" fill="#94A3B8" />
          <rect x="71" y="55" width="6" height="6" rx="1.5" fill="#94A3B8" />
          <rect x="82" y="55" width="6" height="6" rx="1.5" fill="#94A3B8" />

          {/* Primary 3D Enterprise Tower */}
          <rect
            x="24"
            y="18"
            width="48"
            height="78"
            rx="8"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.5"
          />
          {/* Clean Illuminated Windows */}
          <rect x="33" y="29" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />
          <rect x="52" y="29" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />
          <rect x="33" y="44" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />
          <rect x="52" y="44" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />
          <rect x="33" y="59" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />
          <rect x="52" y="59" width="11" height="8" rx="2" fill={`url(#${whiteId})`} />

          {/* Front 3D Orange Enterprise Shield Badge */}
          <path
            d="M78 58L97 65.5V79C97 90 88.8 98.8 78 102.5C67.2 98.8 59 90 59 79V65.5L78 58Z"
            fill={`url(#${orangeId})`}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M72.5 80L76.5 84L84.5 75.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {id === "vapt-services" && (
        <g filter={`url(#${shadowId})`}>
          {/* Base 3D Vulnerability Scanning Shield */}
          <path
            d="M56 14L91 28V54C91 76.5 76 94.8 56 102C36 94.8 21 76.5 21 54V28L56 14Z"
            fill={`url(#${navyId})`}
            stroke="#3B4D6E"
            strokeWidth="1.5"
          />
          {/* Horizontal Laser Scan Line & Grid Marks */}
          <path d="M31 46H81" stroke="#64748B" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M29 58H83" stroke="#FF7700" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M33 70H79" stroke="#64748B" strokeWidth="2" strokeDasharray="3 3" />

          {/* Foreground 3D White & Orange Inspection Lens */}
          <path
            d="M84 82L98 96"
            stroke={`url(#${navyLightId})`}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle
            cx="71"
            cy="68"
            r="19"
            fill={`url(#${orangeId})`}
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <circle cx="71" cy="68" r="10.5" fill="#141C2E" />
          <circle cx="71" cy="68" r="4" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}

export default Solution3DIcon;
