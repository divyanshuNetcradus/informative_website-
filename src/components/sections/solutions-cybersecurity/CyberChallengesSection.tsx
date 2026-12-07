"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function SiloedToolsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Back stacked window frame */}
      <path
        d="M15.5 9.5H40.5L45.5 14.5M10.5 14.5L15.5 9.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Middle stacked window frame */}
      <path
        d="M11 16H45L47.5 21.5M8.5 21.5L11 16"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front application window */}
      <path
        d="M8.5 23H47.5V43.5L43.5 47.5H12.5L8.5 43.5V23Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Toolbar line & vertical pane split */}
      <path
        d="M8.5 31H47.5"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M18.5 31V47.5"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* Window controls */}
      <circle cx="13.5" cy="27" r="1.25" fill="currentColor" />
      <circle cx="17.5" cy="27" r="1.25" fill="currentColor" />
      <circle cx="21.5" cy="27" r="1.25" fill="currentColor" />
      <path
        d="M35.5 27H42.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SkillShortageIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Center specialist silhouette */}
      <circle
        cx="28"
        cy="15"
        r="5.25"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M21.5 44.5V30.5C21.5 26.8 24.4 24 28 24C31.6 24 34.5 26.8 34.5 30.5V44.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left team silhouette */}
      <circle
        cx="13"
        cy="20.5"
        r="3.75"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M8 32.5V29.5C8 27 10 25 12.6 25C15 25 16.8 26.7 17.2 29V40"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right team silhouette */}
      <circle
        cx="43"
        cy="20.5"
        r="3.75"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M48 32.5V29.5C48 27 46 25 43.4 25C41 25 39.2 26.7 38.8 29V40"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DigitalTransformationIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Center core node */}
      <circle
        cx="28"
        cy="28"
        r="4.5"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* 4 diagonal expansion branches */}
      <path
        d="M24.8 24.8L11.5 11.5M14 19.5V14H19.5M18 23.5V18H23.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.2 24.8L44.5 11.5M42 19.5V14H36.5M38 23.5V18H32.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.8 31.2L11.5 44.5M14 36.5V42H19.5M18 32.5V38H23.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.2 31.2L44.5 44.5M42 36.5V42H36.5M38 32.5V38H32.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer perimeter nodes */}
      <circle cx="22.5" cy="11.5" r="1.6" fill="currentColor" />
      <circle cx="33.5" cy="11.5" r="1.6" fill="currentColor" />
      <circle cx="22.5" cy="44.5" r="1.6" fill="currentColor" />
      <circle cx="33.5" cy="44.5" r="1.6" fill="currentColor" />
      <circle cx="11.5" cy="22.5" r="1.6" fill="currentColor" />
      <circle cx="11.5" cy="33.5" r="1.6" fill="currentColor" />
      <circle cx="44.5" cy="22.5" r="1.6" fill="currentColor" />
      <circle cx="44.5" cy="33.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

const CHALLENGES = [
  {
    title: "Too Many\nSiloed Tools",
    desc: "Security teams must manually investigate and respond to alerts across dozens of disconnected point solutions.",
    Icon: SiloedToolsIcon,
  },
  {
    title: "Extreme\nSkill Shortage",
    desc: "Lean operations teams face alert fatigue and resource bottlenecks, making organizations more likely to experience security incidents.",
    Icon: SkillShortageIcon,
  },
  {
    title: "Digital\nTransformation",
    desc: "Rapid cloud, remote, and API expansion creates visibility gaps and dramatically increases the modern attack surface.",
    Icon: DigitalTransformationIcon,
  },
] as const;

export function CyberChallengesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="challenges-heading"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#F4F6FF] via-[#EAEFFC] to-[#DCE2FA] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#D5DCF7]"
    >
      {/* Subtle Ambient Periwinkle Glow Matching Reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[560px] rounded-full bg-[#C7D2FE]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-[460px] h-[460px] rounded-full bg-[#A5B4FC]/25 blur-3xl"
      />

      {/* Subtle Architectural Dot Clusters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 w-40 h-24 opacity-50"
        style={{
          backgroundImage: "radial-gradient(#94A3D8 1.25px, transparent 1.25px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-6 w-48 h-24 opacity-45"
        style={{
          backgroundImage: "radial-gradient(#94A3D8 1.25px, transparent 1.25px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-6 w-44 h-28 opacity-55"
        style={{
          backgroundImage: "radial-gradient(#818CF8 1.25px, transparent 1.25px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2
          id="challenges-heading"
          className="font-manrope text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.02em] text-[#0A0F1E] mb-10 sm:mb-12"
        >
          Challenges Facing Every Company
        </h2>

        {/* 3 Equal Elevated White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CHALLENGES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-[24px] bg-white border border-white/90 hover:border-[#6D1CE8]/25 p-8 sm:p-10 shadow-[0_24px_56px_-14px_rgba(99,102,241,0.22)] hover:shadow-[0_28px_64px_-12px_rgba(109,28,232,0.24)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Crisp Violet Emblem Matching Card Text */}
                <div className="mb-7">
                  <item.Icon className="w-14 h-14 text-[#6D1CE8] transition-transform duration-200 group-hover:scale-[1.03]" />
                </div>

                {/* Stacked Two-Line Title */}
                <h3 className="font-manrope text-2xl sm:text-[1.65rem] font-semibold leading-[1.2] text-[#0A0F1E] whitespace-pre-line">
                  {item.title}
                </h3>

                {/* Subtle Divider Hairline */}
                <div className="w-12 h-[2px] bg-[#94A3B8]/65 group-hover:bg-[#6D1CE8]/60 my-5 transition-colors" />

                <p className="font-manrope text-[15px] text-[#334155] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
