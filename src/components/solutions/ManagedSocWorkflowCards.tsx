"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface SocStageData {
  readonly id: "ingestion" | "hunting" | "correlation" | "containment";
  readonly step: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly capability: string;
}

interface ManagedSocWorkflowCardsProps {
  readonly stages: readonly SocStageData[];
  readonly theme?: "soc" | "network";
}

const subscribeFinePointer = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getFinePointerSnapshot = () =>
  typeof window !== "undefined"
    ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
    : false;

const getFinePointerServer = () => false;

function StageAnimatedIcon({
  id,
  hovered,
  reducedMotion,
  theme,
}: {
  id: SocStageData["id"];
  hovered: boolean;
  reducedMotion: boolean;
  theme: "soc" | "network";
}) {
  const animate = !reducedMotion;
  const isCorrelation = id === "correlation";
  const accent = theme === "network" ? "#0E7490" : "#FF7700";

  return (
    <div
      className={[
        "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-105",
        theme === "network" ? "text-[#0E7490]" : "text-[#FF7700]",
        theme === "network"
          ? isCorrelation
            ? "border-[#67E8F9] from-[#CFFAFE] via-[#A5F3FC] to-[#67E8F9] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_16px_-4px_rgba(8,145,178,0.24)]"
            : "border-[#A5F3FC] from-[#ECFEFF] via-[#CFFAFE] to-[#A5F3FC] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_14px_-4px_rgba(8,145,178,0.18)]"
          : isCorrelation
            ? "border-[#FFC994] from-[#FFF3E6] via-[#FFE6CC] to-[#FFD8B0] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_16px_-4px_rgba(255,119,0,0.24)]"
            : "border-[#FFDAB8] from-[#FFF5EB] via-[#FFEBD6] to-[#FFE1C2] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_14px_-4px_rgba(255,119,0,0.18)]",
      ].join(" ")}
    >
      {id === "ingestion" && (
        <>
          {animate && hovered && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.75, opacity: 0.55 }}
              animate={{ scale: 1.55, opacity: 0 }}
              transition={{ duration: 1.15, repeat: Infinity, ease: "easeOut" }}
              className={`pointer-events-none absolute inset-1.5 rounded-lg border ${theme === "network" ? "border-[#0E7490]/50" : "border-[#FF7700]/50"}`}
            />
          )}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10 h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
              opacity={0.32}
            />
            <motion.path
              d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
              initial={false}
              animate={
                animate && hovered
                  ? { pathLength: [0.35, 1, 0.35], pathOffset: [0, 0, 0.65] }
                  : { pathLength: 1, pathOffset: 0 }
              }
              transition={{
                duration: 1.45,
                repeat: hovered ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
          </svg>
        </>
      )}

      {id === "hunting" && (
        <>
          {animate && hovered && (
            <motion.span
              aria-hidden="true"
              initial={{ y: -14, opacity: 0 }}
              animate={{ y: [-14, 14, -14], opacity: [0.15, 0.85, 0.15] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className={`pointer-events-none absolute inset-x-2 h-[1.5px] bg-gradient-to-r from-transparent ${theme === "network" ? "via-[#0E7490]" : "via-[#FF7700]"} to-transparent`}
            />
          )}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10 h-5 w-5"
            aria-hidden="true"
          >
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
            <motion.circle
              cx="12"
              cy="12"
              r="3"
              animate={
                animate && hovered
                  ? { cx: [12, 13.4, 10.6, 12], scale: [1, 1.08, 1.08, 1] }
                  : { cx: 12, scale: 1 }
              }
              transition={{
                duration: 1.6,
                repeat: hovered ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
          </svg>
        </>
      )}

      {id === "correlation" && (
        <>
          <svg
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M11 12 L24 8 L37 13 M11 36 L24 40 L37 35"
              fill="none"
              stroke={accent}
              strokeWidth={0.9}
              strokeDasharray="2 2"
              animate={{ opacity: hovered ? 0.55 : 0.18 }}
              transition={{ duration: 0.25 }}
            />
            <motion.circle
              cx="11"
              cy="12"
              r="1.4"
              fill={accent}
              animate={{ opacity: hovered ? [0.4, 1, 0.4] : 0.28 }}
              transition={{ duration: 1.3, repeat: hovered ? Infinity : 0 }}
            />
            <motion.circle
              cx="37"
              cy="35"
              r="1.4"
              fill={accent}
              animate={{ opacity: hovered ? [1, 0.4, 1] : 0.28 }}
              transition={{ duration: 1.3, repeat: hovered ? Infinity : 0 }}
            />
          </svg>

          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10 h-5 w-5"
            aria-hidden="true"
            animate={
              animate && hovered
                ? { scale: [1, 1.12, 1], rotate: [0, -4, 3, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
          </motion.svg>
        </>
      )}

      {id === "containment" && (
        <>
          {animate && hovered && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.7, opacity: 0.55 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1.25, repeat: Infinity, ease: "easeOut" }}
              className={`pointer-events-none absolute inset-1.5 rounded-full border ${theme === "network" ? "border-[#0E7490]/45" : "border-[#FF7700]/45"}`}
            />
          )}
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10 h-5 w-5"
            aria-hidden="true"
            animate={animate && hovered ? { scale: [1, 1.09, 1] } : { scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <motion.path
              d="m9 12 2 2 4-4"
              initial={false}
              animate={
                animate && hovered ? { pathLength: [0.2, 1] } : { pathLength: 1 }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          </motion.svg>
        </>
      )}
    </div>
  );
}

function WorkflowStageCard({
  stage,
  index,
  inView,
  canHover,
  reducedMotion,
  theme,
}: {
  stage: SocStageData;
  index: number;
  inView: boolean;
  canHover: boolean;
  reducedMotion: boolean;
  theme: "soc" | "network";
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const isFeaturedCorrelation = stage.id === "correlation";
  const networkTheme = theme === "network";

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 5).toFixed(2)),
      ry: Number((x * 5).toFixed(2)),
    });
  };

  const resetPointer = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={
        reducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
      }
      transition={{
        duration: 0.52,
        delay: reducedMotion ? 0 : index * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={canHover && !reducedMotion ? { perspective: 1000 } : undefined}
      className="flex"
    >
      <motion.article
        onPointerEnter={() => {
          if (canHover) setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        animate={
          canHover && !reducedMotion
            ? {
                y: hovered ? -7 : 0,
                rotateX: hovered ? tilt.rx : 0,
                rotateY: hovered ? tilt.ry : 0,
              }
            : { y: 0, rotateX: 0, rotateY: 0 }
        }
        transition={{ type: "spring", stiffness: 280, damping: 24, mass: 0.7 }}
        style={{
          backgroundColor: hovered
            ? isFeaturedCorrelation
              ? networkTheme
                ? "rgba(236, 254, 255, 0.76)"
                : "rgba(255, 251, 245, 0.76)"
              : "rgba(255, 255, 255, 0.72)"
            : isFeaturedCorrelation
              ? networkTheme
                ? "rgba(236, 254, 255, 0.64)"
                : "rgba(255, 250, 243, 0.64)"
              : "rgba(255, 255, 255, 0.58)",
          backgroundImage: isFeaturedCorrelation
            ? networkTheme
              ? "linear-gradient(135deg, rgba(255, 255, 255, 0.62) 0%, rgba(236, 254, 255, 0.24) 55%, rgba(207, 250, 254, 0.14) 100%)"
              : "linear-gradient(135deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 247, 237, 0.24) 55%, rgba(255, 237, 213, 0.14) 100%)"
            : "linear-gradient(135deg, rgba(255, 255, 255, 0.54) 0%, rgba(255, 255, 255, 0.18) 50%, rgba(255, 255, 255, 0.05) 100%)",
          backdropFilter: "blur(24px) saturate(175%)",
          WebkitBackdropFilter: "blur(24px) saturate(175%)",
          borderColor: hovered
            ? networkTheme
              ? "rgba(34, 211, 238, 0.88)"
              : "rgba(255, 119, 0, 0.88)"
            : isFeaturedCorrelation
              ? networkTheme
                ? "rgba(103, 232, 249, 0.85)"
                : "rgba(255, 178, 107, 0.85)"
              : "rgba(255, 255, 255, 0.68)",
          boxShadow: hovered
            ? `inset 0 1px 1.5px rgba(255, 255, 255, 0.96), inset 0 -1px 1px rgba(255, 255, 255, 0.35), 0 28px 56px -16px rgba(10, 22, 48, 0.38), 0 10px 26px -8px ${networkTheme ? "rgba(8, 145, 178, 0.28)" : "rgba(255, 119, 0, 0.28)"}`
            : isFeaturedCorrelation
              ? `inset 0 1px 1.5px rgba(255, 255, 255, 0.92), inset 0 -1px 1px rgba(255, 255, 255, 0.28), 0 22px 46px -16px rgba(10, 22, 48, 0.32), 0 8px 22px -8px ${networkTheme ? "rgba(8, 145, 178, 0.22)" : "rgba(255, 119, 0, 0.22)"}`
              : "inset 0 1px 1.5px rgba(255, 255, 255, 0.9), inset 0 -1px 1px rgba(255, 255, 255, 0.24), 0 18px 42px -16px rgba(10, 22, 48, 0.28)",
        }}
        className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-[border-color,box-shadow,background-color] duration-300"
      >
        {/* Top Specular Glass Rim + Theme Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-white/95 via-white/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className={[
            `pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${networkTheme ? "from-[#0E7490] via-[#22D3EE]" : "from-[#FF7700] via-[#FF9436]"} to-transparent transition-opacity duration-300`,
            isFeaturedCorrelation
              ? "opacity-90 group-hover:opacity-100"
              : "opacity-0 group-hover:opacity-100",
          ].join(" ")}
        />

        {/* Subtle Inner Glass Glow on Hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full ${networkTheme ? "bg-[#22D3EE]/[0.08]" : "bg-[#FF7700]/[0.08]"} blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <StageAnimatedIcon
              id={stage.id}
              hovered={hovered}
              reducedMotion={reducedMotion}
              theme={theme}
            />

            <div className="flex flex-col items-end gap-1.5">
              <span
                className={[
                  "font-mono text-[11px] font-bold tracking-[0.16em] transition-colors duration-250",
                  isFeaturedCorrelation
                    ? networkTheme
                      ? "text-[#0E7490] group-hover:text-[#0891B2]"
                      : "text-[#C85A00] group-hover:text-[#FF7700]"
                    : networkTheme
                      ? "text-[#334155] group-hover:text-[#0E7490]"
                      : "text-[#334155] group-hover:text-[#FF7700]",
                ].join(" ")}
              >
                STAGE {stage.step}
              </span>
              <span className={`rounded-full border border-white/80 bg-white/70 px-2.5 py-0.5 font-manrope text-[10.5px] font-semibold text-[#1E293B] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm transition-colors duration-250 ${networkTheme ? "group-hover:border-[#A5F3FC] group-hover:bg-[#ECFEFF] group-hover:text-[#0E7490]" : "group-hover:border-[#FFD8B4] group-hover:bg-[#FFF7EF] group-hover:text-[#B85200]"}`}>
                {stage.tag}
              </span>
            </div>
          </div>

          <h3 className="mt-6 font-manrope text-lg font-bold leading-snug text-[#0B1220] tracking-[-0.01em] transition-colors duration-200 group-hover:text-[#050910]">
            {stage.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]">
            {stage.description}
          </p>
        </div>

        <div className={`relative z-10 mt-6 flex items-center gap-2 border-t border-slate-900/15 pt-4 text-xs font-semibold text-[#0F172A] transition-colors duration-250 ${networkTheme ? "group-hover:border-[#22D3EE]/30" : "group-hover:border-[#FF7700]/30"} group-hover:text-[#050910]`}>
          <CheckCircle2
            className={`h-3.5 w-3.5 shrink-0 ${networkTheme ? "text-[#0E7490]" : "text-[#FF7700]"} transition-transform duration-250 group-hover:scale-110`}
            aria-hidden="true"
          />
          <span>{stage.capability}</span>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ManagedSocWorkflowCards({
  stages,
  theme = "soc",
}: ManagedSocWorkflowCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const reducedMotion = useReducedMotion();
  const networkTheme = theme === "network";
  const canHover = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServer
  );

  return (
    <div ref={containerRef} className="relative">
      {/* Existing Desktop Horizontal Progression Connector + Animated Signal Pulse */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-12 hidden h-[2px] overflow-hidden rounded-full bg-gradient-to-r from-white/30 via-white/60 ${networkTheme ? "to-[#67E8F9]/65" : "to-[#FFD147]/65"} lg:block`}
      >
        {!reducedMotion && inView && (
          <motion.div
            initial={{ x: "-18%", opacity: 0 }}
            animate={{
              x: ["-18%", "118%"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 2.8,
              delay: 0.25,
              repeat: Infinity,
              repeatDelay: 1.6,
              ease: "easeInOut",
            }}
            className={`h-full w-44 bg-gradient-to-r from-transparent ${networkTheme ? "via-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.65)]" : "via-[#FF7700] shadow-[0_0_12px_rgba(255,119,0,0.65)]"} to-transparent`}
          />
        )}
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, idx) => (
          <WorkflowStageCard
            key={stage.step}
            stage={stage}
            index={idx}
            inView={inView}
            canHover={canHover}
            reducedMotion={reducedMotion}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
}
