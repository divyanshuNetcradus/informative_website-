"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Radio } from "lucide-react";

// --- Coordinates on the 1024x575 image canvas ---
const LOCATIONS = {
  // Netcradus Offices (Cyan & Orange beacon)
  usa: { x: 146, y: 270, name: "Netcradus US Office", type: "office" },
  uk: { x: 464, y: 254, name: "Netcradus UK Office", type: "office" },
  india: { x: 658, y: 280, name: "Netcradus India Office", type: "office" },

  // Global Threat & Telemetry Nodes
  germany: { x: 499, y: 271, name: "Germany", type: "threat" },
  france: { x: 469, y: 290, name: "France", type: "node" },
  japan: { x: 819, y: 292, name: "Japan", type: "threat" },
  singapore: { x: 742, y: 371, name: "Singapore", type: "threat" },
  australia: { x: 836, y: 439, name: "Australia", type: "node" },
  southAfrica: { x: 509, y: 472, name: "South Africa", type: "node" },
  brazil: { x: 300, y: 411, name: "Brazil", type: "threat" },
};

// Network connection routes matching visual arcs on map
const NETWORK_ROUTES = [
  // Office-to-Office Backbone (High-Priority Encryption Mesh)
  { id: "usa-uk", d: "M 146 270 Q 295 185 464 254", priority: "office" },
  { id: "uk-india", d: "M 464 254 Q 560 215 658 280", priority: "office" },

  // Allied Defense Telemetry Routes
  { id: "uk-germany", d: "M 464 254 Q 482 258 499 271", priority: "allied" },
  { id: "germany-india", d: "M 499 271 Q 570 240 658 280", priority: "allied" },
  { id: "india-singapore", d: "M 658 280 Q 710 320 742 371", priority: "allied" },
  { id: "singapore-japan", d: "M 742 371 Q 795 340 819 292", priority: "allied" },
  { id: "usa-brazil", d: "M 146 270 Q 200 350 300 411", priority: "allied" },
  { id: "brazil-southafrica", d: "M 300 411 Q 400 475 509 472", priority: "allied" },
  { id: "southafrica-india", d: "M 509 472 Q 595 410 658 280", priority: "allied" },
  { id: "singapore-australia", d: "M 742 371 Q 785 405 836 439", priority: "allied" },
  { id: "france-uk", d: "M 469 290 Q 466 270 464 254", priority: "allied" },
];

// Live Threat Alert Simulation Events
const THREAT_EVENTS = [
  {
    id: 1,
    location: "Germany",
    x: 499,
    y: 271,
    type: "Suspicious Traffic",
    detail: "1.4 Gbps SSH Anomaly",
    status: "Mitigated",
    color: "#EF4444",
  },
  {
    id: 2,
    location: "Japan",
    x: 819,
    y: 292,
    type: "DDoS Attack",
    detail: "L7 SYN Flood Neutralized",
    status: "Scrubbed",
    color: "#F59E0B",
  },
  {
    id: 3,
    location: "Brazil",
    x: 300,
    y: 411,
    type: "Phishing Attempt",
    detail: "Credential Harvest Domain Blacklisted",
    status: "Contained",
    color: "#EF4444",
  },
  {
    id: 4,
    location: "Singapore",
    x: 742,
    y: 371,
    type: "C2 Communication",
    detail: "Encrypted Beacon Severed",
    status: "Terminated",
    color: "#8B5CF6",
  },
  {
    id: 5,
    location: "India Region",
    x: 658,
    y: 280,
    type: "Malware Detection",
    detail: "Polymorphic Payload Quarantined",
    status: "Isolated",
    color: "#10B981",
  },
];

export function GlobalThreatIntelligence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const [activeEventIndex, setActiveEventIndex] = useState(0);

  // Pause animations when outside viewport
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Threat event rotation every 4.5s
  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const eventInterval = setInterval(() => {
      setActiveEventIndex((prev) => (prev + 1) % THREAT_EVENTS.length);
    }, 4500);

    return () => clearInterval(eventInterval);
  }, [isInView, prefersReducedMotion]);

  const currentEvent = THREAT_EVENTS[activeEventIndex];

  return (
    <section
      ref={containerRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      aria-label="Global Threat Intelligence Telemetry"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF7700]/10 border border-[#FF7700]/25 text-[#FF7700] text-xs font-mono font-medium tracking-wider uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
            Live Simulated Monitoring
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#17191D]">
            Global Threat Intelligence
          </h2>
          <p className="text-sm sm:text-base text-[#626A75] max-w-2xl mt-1.5">
            Planetary sensor mesh telemetry across Netcradus Security Operations Centers, autonomous
            defense platforms, and global threat vectors.
          </p>
        </div>

        {/* Live Status Pill */}
        <div className="flex items-center gap-3 self-start md:self-end">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111318] border border-[#232833] text-white text-xs font-mono shadow-sm">
            <Radio className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" />
            <span className="text-[#00E5FF] font-semibold">LIVE MESH</span>
            <span className="text-[#4B5563]">|</span>
            <span className="text-[#89919B]">Simulated Telemetry</span>
          </div>
        </div>
      </div>

      {/* 
        Image Frame: 
        Maintains native 1024px width on standard screens, preserving 1:1 pixel mapping.
        ring-1 prevents interior box-model pixel shrinking, ensuring no subpixel resampling blur.
      */}
      <div className="max-w-[1024px] mx-auto w-full">
        <div className="relative w-full rounded-2xl overflow-hidden ring-1 ring-[#D1D7E0] shadow-xl bg-[#F0F7FF] aspect-[1024/575]">
          {/* 
            Original High-Definition Image Asset:
            Rendered directly from public/images/threat-intelligence/global-threat-map.jpg.
            Unoptimized to bypass server-side compression and preserve 100% of the native source quality.
          */}
          <Image
            src="/images/threat-intelligence/global-threat-map.jpg"
            alt="Netcradus Global Threat Intelligence Map and Telemetry Dashboard"
            width={1024}
            height={575}
            priority
            unoptimized
            className="w-full h-auto object-contain block select-none pointer-events-none"
          />

          {/* 
            Layer 2: Completely independent, 100% transparent SVG animation overlay.
            ViewBox 1024x575 maps 1:1 to image coordinates with zero blur on the base image.
          */}
          <svg
            viewBox="0 0 1024 575"
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            style={{ background: "transparent" }}
            aria-hidden="true"
          >
            <defs>
              {/* Isolated SVG Glow Filters applied strictly to SVG circles */}
              <filter id="hd-glow-cyan" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="hd-glow-orange" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="hd-glow-red" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Linear Beam Gradients */}
              <linearGradient id="hd-office-backbone" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#FF7700" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.3" />
              </linearGradient>

              <linearGradient id="hd-allied-stream" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Network Routes & Animated Pulse Streams */}
            <g className="network-streams">
              {NETWORK_ROUTES.map((route) => (
                <g key={route.id}>
                  <path
                    d={route.d}
                    fill="none"
                    stroke={route.priority === "office" ? "url(#hd-office-backbone)" : "url(#hd-allied-stream)"}
                    strokeWidth={route.priority === "office" ? 1.8 : 1.2}
                    strokeDasharray={route.priority === "office" ? "6 18" : "4 24"}
                    className={isInView && !prefersReducedMotion ? "animate-stream-flow opacity-75" : "opacity-40"}
                  />
                </g>
              ))}
            </g>

            {/* Moving Photons / Data Packets along routes */}
            {isInView && !prefersReducedMotion && (
              <g className="data-packets">
                {/* USA <-> UK Backbone */}
                <circle r="3.2" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M 146 270 Q 295 185 464 254" />
                </circle>
                <circle r="2.8" fill="#FF7700" filter="url(#hd-glow-orange)">
                  <animateMotion dur="3.4s" begin="1.2s" repeatCount="indefinite" path="M 464 254 Q 295 185 146 270" />
                </circle>

                {/* UK <-> India Backbone */}
                <circle r="3.5" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="3.2s" repeatCount="indefinite" path="M 464 254 Q 560 215 658 280" />
                </circle>
                <circle r="3" fill="#FF7700" filter="url(#hd-glow-orange)">
                  <animateMotion dur="3.6s" begin="1.6s" repeatCount="indefinite" path="M 658 280 Q 560 215 464 254" />
                </circle>

                {/* UK <-> Germany */}
                <circle r="2.6" fill="#38BDF8" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M 464 254 Q 482 258 499 271" />
                </circle>

                {/* Germany <-> India */}
                <circle r="2.8" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="2.9s" repeatCount="indefinite" path="M 499 271 Q 570 240 658 280" />
                </circle>

                {/* India <-> Singapore */}
                <circle r="3" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 658 280 Q 710 320 742 371" />
                </circle>
                <circle r="2.5" fill="#38BDF8">
                  <animateMotion dur="2.6s" begin="0.8s" repeatCount="indefinite" path="M 742 371 Q 710 320 658 280" />
                </circle>

                {/* Singapore <-> Japan */}
                <circle r="2.8" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 742 371 Q 795 340 819 292" />
                </circle>

                {/* USA <-> Brazil */}
                <circle r="2.7" fill="#38BDF8" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="3.4s" repeatCount="indefinite" path="M 146 270 Q 200 350 300 411" />
                </circle>

                {/* Brazil <-> South Africa */}
                <circle r="2.7" fill="#38BDF8" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="3.7s" repeatCount="indefinite" path="M 300 411 Q 400 475 509 472" />
                </circle>

                {/* South Africa <-> India */}
                <circle r="2.9" fill="#00E5FF" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="3.3s" repeatCount="indefinite" path="M 509 472 Q 595 410 658 280" />
                </circle>

                {/* Singapore <-> Australia */}
                <circle r="2.8" fill="#38BDF8" filter="url(#hd-glow-cyan)">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M 742 371 Q 785 405 836 439" />
                </circle>
              </g>
            )}

            {/* Office Locations Pulsing Radar Rings (USA, UK, India) */}
            <g className="office-nodes">
              {[LOCATIONS.usa, LOCATIONS.uk, LOCATIONS.india].map((office, idx) => (
                <g key={office.name}>
                  {/* Outer expanding cyan wave */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r="12"
                    fill="none"
                    stroke="#00E5FF"
                    strokeWidth="1.5"
                    className={isInView && !prefersReducedMotion ? "animate-radar-pulse" : ""}
                    style={{ animationDelay: `${idx * 0.7}s` }}
                  />
                  {/* Inner brand orange security pulse */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r="6"
                    fill="none"
                    stroke="#FF7700"
                    strokeWidth="1.8"
                    className={isInView && !prefersReducedMotion ? "animate-radar-pulse-inner" : ""}
                    style={{ animationDelay: `${idx * 0.7 + 0.3}s` }}
                  />
                  {/* Solid core beacon */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r="3.5"
                    fill="#00E5FF"
                    filter="url(#hd-glow-cyan)"
                    className="opacity-90"
                  />
                </g>
              ))}
            </g>

            {/* Threat Locations Pulsing Rings (Germany, Japan, Brazil, Singapore) */}
            <g className="threat-nodes">
              {[LOCATIONS.germany, LOCATIONS.japan, LOCATIONS.brazil, LOCATIONS.singapore].map(
                (threat, idx) => (
                  <g key={threat.name}>
                    {/* Subtle red pulsing alert ring */}
                    <circle
                      cx={threat.x}
                      cy={threat.y}
                      r="8"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="1.4"
                      className={isInView && !prefersReducedMotion ? "animate-threat-pulse" : ""}
                      style={{ animationDelay: `${idx * 0.9}s` }}
                    />
                    {/* Central glowing threat beacon */}
                    <circle
                      cx={threat.x}
                      cy={threat.y}
                      r="2.8"
                      fill="#EF4444"
                      filter="url(#hd-glow-red)"
                      className="opacity-80"
                    />
                  </g>
                )
              )}
            </g>
          </svg>

          {/* 
            Layer 3: Floating Threat Detection Alert Badge.
            Positions over open map water, never covering dashboard cards or office labels.
          */}
          {isInView && !prefersReducedMotion && currentEvent && (
            <div
              className="absolute hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#111318]/95 text-white border border-[#232833] shadow-md transition-all duration-700 ease-out z-20 pointer-events-none select-none text-[11px]"
              style={{
                left: `${(currentEvent.x / 1024) * 100}%`,
                top: `${(currentEvent.y / 575) * 100}%`,
                transform: "translate(-50%, -140%)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: currentEvent.color }} />
              <div className="font-mono leading-none">
                <span className="font-semibold" style={{ color: currentEvent.color }}>
                  {currentEvent.type}
                </span>{" "}
                <span className="text-zinc-400">({currentEvent.location})</span>{" "}
                <span className="text-emerald-400 font-bold">&bull; {currentEvent.status}</span>
              </div>
            </div>
          )}
        </div>

        {/* Live Defense Scanner Bar at Bottom of Frame (outside image) */}
        <div className="mt-3 flex items-center justify-between text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-[#F7F8FA] border border-[#E3E7EC] rounded-lg px-4 py-2 select-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-800">
              ACIS Mesh Telemetry:
            </span>
            <span className="text-slate-600">3 Global Headquarters &bull; 7 Allied Planetary Defense Nodes Active</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[11px]">
            <span className="text-slate-500">
              Latency: <strong className="text-slate-700">18ms</strong>
            </span>
            <span className="text-[#FF7700] font-semibold">Simulated Real-Time Observability</span>
          </div>
        </div>
      </div>

      {/* CSS Keyframes for SVG Streams & Radar Pulses */}
      <style jsx global>{`
        @keyframes streamFlow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -120;
          }
        }
        .animate-stream-flow {
          animation: streamFlow 4s linear infinite;
        }

        @keyframes radarPulse {
          0% {
            r: 4px;
            opacity: 0.9;
          }
          65% {
            r: 22px;
            opacity: 0.3;
          }
          100% {
            r: 28px;
            opacity: 0;
          }
        }
        .animate-radar-pulse {
          animation: radarPulse 2.8s cubic-bezier(0.1, 0.4, 0.2, 1) infinite;
        }

        @keyframes radarPulseInner {
          0% {
            r: 3px;
            opacity: 0.95;
          }
          70% {
            r: 14px;
            opacity: 0.25;
          }
          100% {
            r: 18px;
            opacity: 0;
          }
        }
        .animate-radar-pulse-inner {
          animation: radarPulseInner 2.8s cubic-bezier(0.1, 0.4, 0.2, 1) infinite;
        }

        @keyframes threatPulse {
          0% {
            r: 4px;
            opacity: 0.85;
          }
          60% {
            r: 18px;
            opacity: 0.3;
          }
          100% {
            r: 24px;
            opacity: 0;
          }
        }
        .animate-threat-pulse {
          animation: threatPulse 3.2s cubic-bezier(0.1, 0.4, 0.2, 1) infinite;
        }
      `}</style>
    </section>
  );
}
