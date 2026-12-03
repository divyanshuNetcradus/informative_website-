"use client";

import React, { useId } from "react";
import { motion } from "motion/react";
import type { AcisLayerDefinition, AcisLayerId } from "./acisLayersData";

interface Layer3DObjectProps {
  layerId: AcisLayerId;
  reducedMotion: boolean;
  compact?: boolean;
}

/**
 * Distinctive 3D sculptural object for each ACIS layer with tactile shading,
 * etched horizon reflection lines, and soft contact shadows inspired by
 * architectural 3D glass product cards.
 */
export function AcisLayer3DObject({
  layerId,
  reducedMotion,
  compact = false,
}: Layer3DObjectProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 220 156"
      className={compact ? "w-full h-full select-none" : "w-full h-full select-none"}
      aria-hidden="true"
    >
      <defs>
        {/* Charcoal Matte 3D Sphere Shading */}
        <radialGradient id={`${uid}-charcoal-sphere`} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#6A6762" />
          <stop offset="35%" stopColor="#2E2D2B" />
          <stop offset="78%" stopColor="#171717" />
          <stop offset="100%" stopColor="#0E0E0E" />
        </radialGradient>

        {/* Warm Porcelain Ceramic 3D Shading */}
        <radialGradient id={`${uid}-ivory-sphere`} cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EAE4D7" />
          <stop offset="100%" stopColor="#C9C1B2" />
        </radialGradient>

        {/* Tactile Orange Core Gradient */}
        <radialGradient id={`${uid}-orange-core`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFA25B" />
          <stop offset="55%" stopColor="#F47721" />
          <stop offset="100%" stopColor="#B84B07" />
        </radialGradient>

        {/* Torus / Prism Bevel Gradient */}
        <linearGradient id={`${uid}-bevel-grad`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#5C5852" />
          <stop offset="48%" stopColor="#262523" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>

        {/* Etched Soft Floor Contact Shadow */}
        <radialGradient id={`${uid}-ground-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(23,23,23,0.22)" />
          <stop offset="65%" stopColor="rgba(23,23,23,0.06)" />
          <stop offset="100%" stopColor="rgba(23,23,23,0)" />
        </radialGradient>
      </defs>

      {/* Subtle Etched Horizontal Divider Lines (Expanded Only) */}
      {!compact && (
        <g opacity="0.55">
          <line x1="12" y1="126" x2="208" y2="126" stroke="#D8D0C2" strokeWidth="1" />
          <line x1="24" y1="133" x2="196" y2="133" stroke="#E4DDD0" strokeWidth="0.9" />
          <line x1="38" y1="140" x2="182" y2="140" stroke="#ECE6DA" strokeWidth="0.8" />
        </g>
      )}

      {/* Ground Contact Shadow */}
      <ellipse
        cx="110"
        cy={compact ? 132 : 126}
        rx={compact ? 48 : 54}
        ry={compact ? 9 : 11}
        fill={`url(#${uid}-ground-shadow)`}
      />

      {/* ── LAYER 01: AI SIEM (3D Sculpted Monitoring Sphere + Telemetry Gimbal) ── */}
      {layerId === "ai-siem" && (
        <g transform="translate(110, 72)">
          {/* Outer tilted telemetry ring */}
          <ellipse
            cx="0"
            cy="2"
            rx="64"
            ry="22"
            fill="none"
            stroke="#C9C1B2"
            strokeWidth="1.4"
            transform="rotate(-16)"
          />
          {!reducedMotion && (
            <motion.circle
              r="4.2"
              fill="#F47721"
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M -61 -15.5 A 64 22 -16 1 1 61 19.5 A 64 22 -16 1 1 -61 -15.5"
              />
            </motion.circle>
          )}
          {/* Secondary inner orbital ring */}
          <ellipse
            cx="0"
            cy="0"
            rx="46"
            ry="46"
            fill="none"
            stroke="#D8D1C4"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          {/* Matte 3D Sphere */}
          <circle cx="0" cy="0" r="34" fill={`url(#${uid}-charcoal-sphere)`} />
          {/* Specular ceramic rim */}
          <path
            d="M -23 -18 A 29 29 0 0 1 12 -27"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Orange correlation focal dot */}
          <circle cx="11" cy="-9" r="5" fill={`url(#${uid}-orange-core)`} />
          {/* Foreground crossing gimbal arc */}
          <path
            d="M -61 19.5 A 64 22 -16 0 0 61 -15.5"
            fill="none"
            stroke="#F47721"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ── LAYER 02: AI SOAR (3D Sculpted Orchestration Torus & Ascending Response Vector) ── */}
      {layerId === "ai-soar" && (
        <g transform="translate(110, 72)">
          {/* Ascending curved workflow arrow behind/through torus */}
          <path
            d="M -46 28 C -20 32, 16 14, 42 -28"
            fill="none"
            stroke="#F47721"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <polygon points="48,-36 33,-28 45,-19" fill="#F47721" />

          {/* 3D Sculpted Elliptical Torus Ring */}
          <g transform="rotate(-18)">
            <ellipse
              cx="0"
              cy="4"
              rx="42"
              ry="26"
              fill="none"
              stroke="#171717"
              strokeWidth="17"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="42"
              ry="26"
              fill="none"
              stroke={`url(#${uid}-bevel-grad)`}
              strokeWidth="14"
            />
            <ellipse
              cx="0"
              cy="-2"
              rx="42"
              ry="26"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2.5"
              strokeDasharray="55 180"
            />
          </g>

          {/* Animated workflow signal bead */}
          {!reducedMotion && (
            <motion.circle r="4.5" fill="#F47721">
              <animateMotion
                dur="2.8s"
                repeatCount="indefinite"
                path="M -46 28 C -20 32, 16 14, 42 -28"
              />
            </motion.circle>
          )}
        </g>
      )}

      {/* ── LAYER 03: AI RED TEAMING (3D Faceted Validation Prism & Probe Arcs) ── */}
      {layerId === "ai-red-teaming" && (
        <g transform="translate(110, 72)">
          {/* Defensive Validation Shockwave Rings */}
          {!reducedMotion && (
            <motion.circle
              cx="6"
              cy="0"
              r="34"
              fill="none"
              stroke="#F47721"
              strokeWidth="1.4"
              animate={{ r: [32, 52], opacity: [0.55, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          {/* Left Incoming Adversarial Probe Paths */}
          <path d="M -68 -24 Q -36 -18, -18 -8" fill="none" stroke="#C8C0B2" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M -72 8 L -22 8" fill="none" stroke="#C8C0B2" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M -64 30 Q -36 22, -16 14" fill="none" stroke="#F47721" strokeOpacity="0.65" strokeWidth="1.6" />

          {/* Contact Validation Nodes */}
          <circle cx="-18" cy="-8" r="3.5" fill="#F47721" />
          <circle cx="-22" cy="8" r="3.5" fill="#F47721" />
          <circle cx="-16" cy="14" r="3.5" fill="#F47721" />

          {/* 3D Sculpted Faceted Validation Shield Prism */}
          <g transform="translate(8, 0)">
            <path
              d="M 0 -42 L 34 -24 L 28 16 C 24 32, 10 42, 0 46 C -10 42, -24 32, -28 16 L -34 -24 Z"
              fill={`url(#${uid}-bevel-grad)`}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            {/* Highlighted Left Bevel Facet */}
            <path
              d="M 0 -42 L -34 -24 L -28 16 C -24 32, -10 42, 0 46 Z"
              fill="rgba(255,255,255,0.08)"
            />
            <circle cx="0" cy="-2" r="10" fill={`url(#${uid}-ivory-sphere)`} />
            <circle cx="0" cy="-2" r="4" fill="#F47721" />
          </g>
        </g>
      )}

      {/* ── LAYER 04: THREAT INTELLIGENCE (3D Intelligence Core & Correlated Satellites) ── */}
      {layerId === "threat-intelligence" && (
        <g transform="translate(110, 72)">
          {/* Interconnecting Correlation Edges */}
          <line x1="-54" y1="-22" x2="0" y2="0" stroke="#CCC4B6" strokeWidth="1.5" />
          <line x1="54" y1="-26" x2="0" y2="0" stroke="#CCC4B6" strokeWidth="1.5" />
          <line x1="-48" y1="28" x2="0" y2="0" stroke="#F47721" strokeOpacity="0.55" strokeWidth="1.6" />
          <line x1="52" y1="24" x2="0" y2="0" stroke="#CCC4B6" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="58" ry="30" fill="none" stroke="#DCD5C8" strokeWidth="1" strokeDasharray="4 4" transform="rotate(-12)" />

          {/* 3D Ivory & Charcoal Satellite Spheres */}
          <circle cx="-54" cy="-22" r="11" fill={`url(#${uid}-ivory-sphere)`} stroke="#D5CDC0" strokeWidth="1" />
          <circle cx="54" cy="-26" r="10" fill={`url(#${uid}-charcoal-sphere)`} />
          <circle cx="-48" cy="28" r="12" fill={`url(#${uid}-ivory-sphere)`} stroke="#F47721" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="52" cy="24" r="9.5" fill={`url(#${uid}-charcoal-sphere)`} />

          {/* Central Intelligence Prism Core */}
          <polygon
            points="0,-32 28,-8 18,26 -18,26 -28,-8"
            fill={`url(#${uid}-charcoal-sphere)`}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <polygon points="0,-32 28,-8 0,4 -28,-8" fill="rgba(255,255,255,0.12)" />
          <circle cx="0" cy="2" r="7" fill={`url(#${uid}-orange-core)`} />
        </g>
      )}

      {/* ── LAYER 05: SWARM INTELLIGENCE (3D Synchronized Consensus Sphere Constellation) ── */}
      {layerId === "swarm-intelligence" && (
        <g transform="translate(110, 72)">
          {/* Outer Coordination Ring */}
          <circle cx="0" cy="0" r="46" fill="none" stroke="#D5CDC0" strokeWidth="1.3" />
          {!reducedMotion && (
            <motion.circle
              cx="0"
              cy="0"
              r="46"
              fill="none"
              stroke="#F47721"
              strokeOpacity="0.6"
              strokeWidth="1.6"
              strokeDasharray="36 250"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          )}

          {/* 5 Radial Swarm Spheres */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / 5;
            const px = 46 * Math.cos(angle);
            const py = 46 * Math.sin(angle);
            return (
              <g key={idx}>
                <line x1="0" y1="0" x2={px} y2={py} stroke="#CFC7B8" strokeWidth="1.3" />
                <circle
                  cx={px}
                  cy={py}
                  r="11.5"
                  fill={idx % 2 === 0 ? `url(#${uid}-ivory-sphere)` : `url(#${uid}-charcoal-sphere)`}
                  stroke={idx === 0 ? "#F47721" : "#D2C9BA"}
                  strokeWidth={idx === 0 ? 1.5 : 0.8}
                />
              </g>
            );
          })}

          {/* Central Coordinated Hub Sphere */}
          <circle cx="0" cy="0" r="20" fill={`url(#${uid}-charcoal-sphere)`} />
          <circle cx="0" cy="0" r="7.5" fill={`url(#${uid}-orange-core)`} />
        </g>
      )}
    </svg>
  );
}

interface AcisCentralIntelligenceVisualProps {
  activeLayer: AcisLayerDefinition;
  reducedMotion: boolean;
}

/**
 * Left-side 3D frosted glass plinth displaying the ACIS™ Central Intelligence Sphere
 * connected visually to the active security layer.
 */
export function AcisCentralIntelligenceVisual({
  activeLayer,
  reducedMotion,
}: AcisCentralIntelligenceVisualProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      className="relative rounded-3xl border border-white/85 bg-white/75 backdrop-blur-xl p-6 sm:p-7 overflow-hidden"
      style={{
        boxShadow:
          "0 28px 70px -22px rgba(23,23,23,0.13), inset 0 1px 0 rgba(255,255,255,0.95)",
      }}
    >
      {/* Top Frosted Glass Header Strip */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DED6C8] bg-[#FAF8F4] px-3 py-1">
          <span className="w-2 h-2 rounded-full bg-[#F47721]" />
          <span className="font-manrope text-[10px] font-bold tracking-[0.18em] uppercase text-[#171717]">
            ACIS™ INTELLIGENCE CORE
          </span>
        </div>
        <span className="font-manrope text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#77736D]">
          LAYER {activeLayer.code} / 05
        </span>
      </div>

      {/* Central 3D Intelligence Core Orb */}
      <div className="relative z-10 my-5 sm:my-6 h-[210px] sm:h-[235px] flex items-center justify-center">
        <svg viewBox="0 0 260 220" className="w-full h-full select-none" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-hub-core`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#63605A" />
              <stop offset="40%" stopColor="#262523" />
              <stop offset="85%" stopColor="#141414" />
              <stop offset="100%" stopColor="#090909" />
            </radialGradient>
            <radialGradient id={`${uid}-hub-shell`} cx="32%" cy="24%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#EFEBE2" />
              <stop offset="100%" stopColor="#DDD5C6" />
            </radialGradient>
            <radialGradient id={`${uid}-hub-floor`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(23,23,23,0.18)" />
              <stop offset="100%" stopColor="rgba(23,23,23,0)" />
            </radialGradient>
          </defs>

          {/* Soft Ground Reflection */}
          <ellipse cx="130" cy="194" rx="68" ry="12" fill={`url(#${uid}-hub-floor)`} />

          <g transform="translate(130, 102)">
            {/* Sculpted Ceramic Outer Gimbal Halo */}
            <circle cx="0" cy="0" r="82" fill="none" stroke="#E2DBD0" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="70" fill="none" stroke="#D5CDC0" strokeWidth="1" strokeDasharray="3 6" />

            {/* Rotating Calibrated Intelligence Arc */}
            {!reducedMotion && (
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="82"
                  fill="none"
                  stroke="#F47721"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="44 470"
                  strokeLinecap="round"
                />
                <circle cx="82" cy="0" r="4" fill="#F47721" />
              </motion.g>
            )}

            {/* Inclined Glass Orbit Plane */}
            <ellipse
              cx="0"
              cy="4"
              rx="94"
              ry="30"
              fill="none"
              stroke="#C9C1B2"
              strokeWidth="1.2"
              transform="rotate(-14)"
            />

            {/* Outer Frosted Ivory Cradle Shell */}
            <circle
              cx="0"
              cy="0"
              r="56"
              fill={`url(#${uid}-hub-shell)`}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {/* Inner Matte Charcoal Intelligence Sphere */}
            <circle cx="0" cy="0" r="43" fill={`url(#${uid}-hub-core)`} />

            {/* Crisp Top-Left Specular Arc */}
            <path
              d="M -29 -22 A 36 36 0 0 1 16 -33"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Center Label */}
            <text
              y="-3"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="600"
              letterSpacing="2.2"
              fill="#FFFFFF"
              className="font-manrope"
            >
              ACIS™
            </text>
            <text
              y="14"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="1.6"
              fill="#F47721"
              className="font-manrope"
            >
              CENTRAL ENGINE
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Raised Tactile Control Plinth (Inspired by Reference Image 1 Tile + Active Bottom Glow) */}
      <div className="relative z-10 rounded-2xl border border-[#DFD8CA] bg-[#FAF8F4] p-1.5 shadow-[inset_0_1px_2px_rgba(23,23,23,0.06)]">
        <div className="relative rounded-xl bg-white border border-[#E5DFD3] overflow-hidden shadow-[0_10px_24px_-12px_rgba(23,23,23,0.16)]">
          {/* Dark Charcoal Header Band (Echoing Reference Image 1 Top Strip) */}
          <div className="bg-[#171717] px-4 py-2 flex items-center justify-between gap-2">
            <span className="font-manrope text-[10px] font-semibold tracking-[0.18em] uppercase text-white/85">
              ACTIVE LAYER NODE
            </span>
            <span className="font-manrope text-[10px] font-bold tracking-[0.14em] text-[#F47721]">
              {activeLayer.label}
            </span>
          </div>

          {/* Crisp Porcelain Body */}
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-manrope text-xs font-semibold text-[#171717] truncate">
                {activeLayer.eyebrow}
              </div>
              <div className="font-manrope text-[11px] text-[#77736D] truncate mt-0.5">
                Synchronized across all five ACIS™ layers
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-[#F47721] shrink-0" />
          </div>

          {/* Subtle Tactile Orange Underglow Strip */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#F47721] to-transparent opacity-85"
          />
        </div>
      </div>
    </div>
  );
}
