"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronRight,
  Globe,
  Grid2x2,
  Lock,
  Power,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const SERVER_NODES = [
  { code: "US", city: "New York", latency: "24 ms" },
  { code: "UK", city: "Leicester", latency: "31 ms" },
  { code: "IN", city: "Noida", latency: "38 ms" },
  { code: "DE", city: "Frankfurt", latency: "29 ms" },
] as const;

function CountryFlag({ code }: { code: (typeof SERVER_NODES)[number]["code"] }) {
  switch (code) {
    case "US":
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px]" aria-hidden="true">
          <rect width="24" height="16" fill="#B91C1C" />
          <rect y="2.5" width="24" height="2" fill="#FFFFFF" />
          <rect y="6.8" width="24" height="2" fill="#FFFFFF" />
          <rect y="11.2" width="24" height="2" fill="#FFFFFF" />
          <rect width="11" height="9" fill="#1E3A8A" />
          <circle cx="3" cy="2.6" r="0.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="2.6" r="0.8" fill="#FFFFFF" />
          <circle cx="4.6" cy="5.2" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="5.2" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case "UK":
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px]" aria-hidden="true">
          <rect width="24" height="16" fill="#1E3A8A" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#DC2626" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M12 0V16M0 8H24" stroke="#DC2626" strokeWidth="2.4" />
        </svg>
      );
    case "IN":
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px]" aria-hidden="true">
          <rect width="24" height="5.3" fill="#EA580C" />
          <rect y="5.3" width="24" height="5.4" fill="#FFFFFF" />
          <rect y="10.7" width="24" height="5.3" fill="#16A34A" />
          <circle cx="12" cy="8" r="2" fill="none" stroke="#1E3A8A" strokeWidth="1" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px]" aria-hidden="true">
          <rect width="24" height="5.3" fill="#171717" />
          <rect y="5.3" width="24" height="5.4" fill="#DC2626" />
          <rect y="10.7" width="24" height="5.3" fill="#FACC15" />
        </svg>
      );
  }
}

export function VpnPhoneMockup() {
  const prefersReducedMotion = useReducedMotion();
  const [connected, setConnected] = useState(true);
  const [serverIndex, setServerIndex] = useState(0);

  const activeServer = SERVER_NODES[serverIndex];
  const ringDots = 34;

  return (
    <div
      className="relative mx-auto w-[278px] sm:w-[306px] lg:w-[322px] select-none"
      style={{ perspective: "1600px" }}
    >
      {/* Titanium / Metallic Silver Outer Edge + Side Frame */}
      <div
        className="relative rounded-[44px] sm:rounded-[48px] p-[9px] sm:p-[11px] bg-[#0B0E0C] border-[2px] border-[#8EA395]/45 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.85),-14px_18px_40px_-16px_rgba(148,245,134,0.18)]"
        style={{
          transform: "rotateY(-16deg) rotateZ(-3deg) rotateX(4deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Left Metallic Silver Bevel Frame Accent (3D Depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6px] top-[14%] bottom-[14%] w-[5px] rounded-l-full bg-gradient-to-b from-[#6B7870] via-[#D4E0D8] to-[#525E56] opacity-90"
        />
        {/* Side Hardware Buttons */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8px] top-[23%] w-[3px] h-7 rounded-l-sm bg-[#9CB0A3]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[8px] top-[33%] w-[3px] h-11 rounded-l-sm bg-[#9CB0A3]"
        />

        {/* Inner Dark Obsidian Display Glass */}
        <div
          className="relative rounded-[35px] sm:rounded-[38px] overflow-hidden border border-white/10 text-white"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(56, 128, 72, 0.34) 0%, #141C17 52%, #0C100E 100%)",
          }}
        >
          {/* Subtle Diagonal Glass Glare Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 32%, transparent 72%, rgba(166,245,143,0.1) 100%)",
            }}
          />

          {/* Top Status Bar & Dynamic Island */}
          <div className="relative z-10 px-6 pt-3 pb-2 flex items-center justify-between text-[10px] font-semibold text-white/90">
            <span>9:41</span>
            <div className="w-20 h-[20px] rounded-full bg-black border border-white/10 flex items-center justify-end pr-2">
              <span className="w-2 h-2 rounded-full bg-[#13291A] border border-[#2C5E3C]" />
            </div>
            <div className="flex items-center gap-1.5 text-white/85">
              <Wifi className="w-3 h-3" aria-hidden="true" />
              <span className="w-4 h-2 rounded-[3px] border border-white/60 p-[1px] flex items-center">
                <span className="w-2.5 h-full bg-[#A6F58F] rounded-[1px]" />
              </span>
            </div>
          </div>

          {/* App Top Bar */}
          <div className="relative z-10 px-5 pt-2 pb-1 flex items-center justify-between">
            <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/75">
              <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-manrope text-xs font-semibold tracking-[0.06em] text-white/95">
              Aegis Tunnel
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#A6F58F]/15 border border-[#A6F58F]/30 flex items-center justify-center text-[#A6F58F]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>

          {/* ── Central Interactive Glowing Connection Dial ── */}
          <div className="relative z-10 my-5 flex flex-col items-center justify-center">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-2 rounded-full blur-xl transition-opacity duration-500",
                  connected
                    ? "bg-[#7CE876]/25 opacity-100"
                    : "bg-white/5 opacity-40"
                )}
              />

              {/* Concentric Dotted Circle Halo (Rounded Coordinates for Zero SSR Hydration Drift) */}
              <motion.svg
                viewBox="0 0 180 180"
                animate={
                  prefersReducedMotion || !connected
                    ? { rotate: 0 }
                    : { rotate: 360 }
                }
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {Array.from({ length: ringDots }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / ringDots - Math.PI / 2;
                  const x = Number((90 + 74 * Math.cos(angle)).toFixed(2));
                  const y = Number((90 + 74 * Math.sin(angle)).toFixed(2));
                  const isHighlighted = i < 24;
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r={isHighlighted ? 2.4 : 1.7}
                      fill={
                        connected
                          ? isHighlighted
                            ? "#A6F58F"
                            : "rgba(166,245,143,0.22)"
                          : "rgba(255,255,255,0.18)"
                      }
                    />
                  );
                })}
              </motion.svg>

              <div className="absolute w-32 h-32 rounded-full bg-[#64D873]/10 border border-[#A6F58F]/15" />
              <div className="absolute w-24 h-24 rounded-full bg-[#7DF089]/18 border border-[#A6F58F]/25" />

              {connected && !prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-16 h-16 rounded-full border border-[#A6F58F]/70"
                />
              )}

              <button
                type="button"
                onClick={() => setConnected((prev) => !prev)}
                aria-pressed={connected}
                aria-label={
                  connected ? "Disconnect VPN tunnel" : "Connect VPN tunnel"
                }
                className={cn(
                  "relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  connected
                    ? "bg-gradient-to-b from-[#B9FAA6] to-[#7BE875] text-[#0A160D] shadow-[0_0_28px_rgba(148,245,134,0.65)] hover:scale-105"
                    : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/15"
                )}
              >
                <Power className="w-6 h-6 stroke-[2.4]" aria-hidden="true" />
              </button>
            </div>

            <div className="font-manrope text-[11px] font-medium tracking-[0.08em] uppercase text-[#A6F58F] mt-0.5">
              {connected ? "Encrypted · Connected" : "Paused · Tap Power"}
            </div>
          </div>

          {/* ── Bottom App Cards (Servers + Safe Browser) ── */}
          <div className="relative z-10 px-4 pb-5 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                setServerIndex((prev) => (prev + 1) % SERVER_NODES.length)
              }
              className="w-full rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 p-3 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-[#1C2C22] border border-[#A6F58F]/25 flex items-center justify-center text-[#A6F58F] shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-manrope text-xs font-semibold text-white">
                      Servers
                    </span>
                    <ChevronRight className="w-3 h-3 text-white/50" />
                  </div>
                  <div className="font-manrope text-[10px] text-white/55 truncate">
                    Tap to switch · {activeServer.city} ({activeServer.latency})
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-black/40 border border-white/10 px-2.5 py-1.5 flex flex-col items-center shrink-0">
                <CountryFlag code={activeServer.code} />
                <span className="font-manrope text-[9.5px] font-bold text-white/90 mt-1">
                  {activeServer.code}
                </span>
              </div>
            </button>

            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#1A2920] flex items-center justify-center text-[#A6F58F]">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-manrope text-xs font-semibold text-white">
                    Safe Browser
                  </span>
                  <span className="rounded-full bg-[#22C55E]/20 border border-[#4ADE80]/35 px-2 py-0.5 font-manrope text-[9px] font-semibold text-[#86EFAC]">
                    {connected ? "Protected" : "Standby"}
                  </span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-white/45" />
              </div>

              <p className="font-manrope text-[10px] text-white/60 leading-relaxed pl-8">
                Multi-layer encrypted routing with zero-log DNS isolation.
              </p>
            </div>

            <div className="pt-1 flex justify-center">
              <span className="w-24 h-1 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
