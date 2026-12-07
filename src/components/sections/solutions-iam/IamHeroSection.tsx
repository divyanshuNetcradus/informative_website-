"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import { useLenis } from "@/components/animations/SmoothScroll";
import { isMobileViewport, isReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { IamLaptopDashboard } from "./IamLaptopDashboard";

export function IamHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const [verifiedPulse, setVerifiedPulse] = useState(false);
  const [hideGrantedCard, setHideGrantedCard] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || isReducedMotion()) return;

    const mobile = isMobileViewport();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(root.querySelectorAll("[data-hero-stagger]"), {
        y: mobile ? 10 : 16,
        opacity: 0,
        duration: mobile ? 0.38 : 0.52,
        stagger: 0.075,
        clearProps: "transform,opacity",
      }).from(
        root.querySelector("[data-hero-laptop]"),
        {
          y: mobile ? 12 : 18,
          opacity: 0,
          duration: mobile ? 0.42 : 0.6,
          clearProps: "transform,opacity",
        },
        "-=0.35"
      );

      if (!mobile) {
        tl.from(
          root.querySelectorAll("[data-activity-row]"),
          {
            y: 8,
            opacity: 0,
            duration: 0.32,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          "-=0.36"
        ).from(
          root.querySelector("[data-hero-granted]"),
          {
            y: 12,
            x: 8,
            opacity: 0,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          "-=0.24"
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToConsole = () => {
    scrollTo("#access-console", { offset: -80, duration: 1.0 });
  };

  const handleWatchDemo = () => {
    setVerifiedPulse(true);
    window.setTimeout(() => setVerifiedPulse(false), 950);
    scrollToConsole();
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="iam-hero-heading"
      className="relative w-full overflow-hidden bg-[#F5F7FA] pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-28 lg:pb-11"
    >
      {/* Rich Soft Off-White to Pale-Grey Gradient + Faint Architectural Grid & Curved Security Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(132deg, #FFFFFF 0%, #F6F8FB 48%, #EBF0F7 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(203,213,225,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(203,213,225,0.45) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 60% 45%, black 35%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[12%] w-[440px] h-[440px] rounded-full bg-slate-200/45 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        fill="none"
      >
        <polygon points="0,0 500,0 200,620 0,620" fill="#FFFFFF" fillOpacity="0.58" />
        <polygon points="960,0 1440,0 1440,620 740,620" fill="#E3E9F3" fillOpacity="0.45" />
        <path
          d="M-40 480 Q 420 380, 760 440 T 1480 340"
          stroke="#CBD5E1"
          strokeOpacity="0.55"
          strokeWidth="1.15"
        />
        <path
          d="M520 0 Q 740 240, 1080 180 T 1480 260"
          stroke="#CBD5E1"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="5 6"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT HEADLINE & CTA COLUMN */}
          <div className="lg:col-span-5 space-y-4">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2.5 font-manrope text-xs font-bold uppercase tracking-[0.16em] text-[#171B26]"
            >
              <span className="h-3.5 w-[3px] rounded-full bg-[#F28A32]" aria-hidden="true" />
              <span>Identity &amp; Access Management</span>
            </div>

            <h1
              id="iam-hero-heading"
              data-hero-stagger
              className="font-manrope text-4xl sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.025em] text-[#171B26] leading-[1.07]"
            >
              Every identity.
              <br />
              The right access.{" "}
              <span className="text-[#F28A32]">Always.</span>
            </h1>

            <p
              data-hero-stagger
              className="font-inter text-[15px] sm:text-base text-[#4B5563] leading-[1.62] max-w-[460px]"
            >
              Manage workforce and privileged access with role-based policies,
              adaptive authentication, and centralized visibility—without
              slowing your teams down.
            </p>

            <div
              data-hero-stagger
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={scrollToConsole}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F28A32] hover:bg-[#DF771E] hover:-translate-y-0.5 px-6 py-3 font-manrope text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(242,138,50,0.45)] hover:shadow-[0_12px_24px_-6px_rgba(242,138,50,0.52)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32] focus-visible:ring-offset-2"
              >
                <span>Explore IAM</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={handleWatchDemo}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 hover:-translate-y-0.5 border border-slate-200 hover:border-slate-300 px-5 py-3 font-manrope text-sm font-semibold text-[#171B26] shadow-2xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171B26]"
              >
                <PlayCircle className="w-4 h-4 text-[#171B26]" aria-hidden="true" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>

          {/* RIGHT INTERACTIVE LAPTOP DASHBOARD + SMALLER ACCESS GRANTED CARD */}
          <div data-hero-laptop className="lg:col-span-7 relative">
            <div className="relative sm:pr-28 lg:pr-32">
              <IamLaptopDashboard
                onViewAllConsole={scrollToConsole}
                onOverlayHiddenChange={setHideGrantedCard}
              />

              {/* Realistic Aluminum Laptop Lip & Soft Depth Shadow */}
              <div className="relative mx-auto w-[103%] -ml-[1.5%] h-3 rounded-b-xl bg-gradient-to-b from-[#D8DDE6] to-[#AEB6C4] shadow-[0_14px_28px_-8px_rgba(17,24,39,0.28)] flex items-start justify-center">
                <span className="w-16 h-1 rounded-b-md bg-[#8992A1]" />
              </div>

              {/* Smaller Floating Access Granted Card (Does Not Hide Content) */}
              <div
                data-hero-granted
                aria-hidden={hideGrantedCard}
                className={cn(
                  "mt-4 sm:mt-0 sm:absolute sm:right-0 sm:bottom-3 sm:w-[174px] rounded-2xl bg-white border p-3.5 text-center shadow-[0_20px_42px_-12px_rgba(17,24,39,0.22)] transition-all duration-300",
                  hideGrantedCard
                    ? "sm:opacity-0 sm:scale-95 sm:pointer-events-none"
                    : "sm:opacity-100 sm:scale-100",
                  verifiedPulse
                    ? "border-[#16A34A] ring-4 ring-[#16A34A]/15"
                    : "border-slate-200/95"
                )}
              >
                <div className="mx-auto w-9 h-9 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                  <ShieldCheck
                    className="w-4.5 h-4.5 text-[#16A34A]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2 font-manrope text-sm font-bold text-[#171B26]">
                  Access Granted
                </div>
                <p className="mt-0.5 font-inter text-[11px] text-slate-500 leading-snug">
                  You now have access to requested resources.
                </p>
                <button
                  type="button"
                  onClick={scrollToConsole}
                  className="group mt-3 w-full inline-flex items-center justify-center gap-1 rounded-full bg-[#1C222D] hover:bg-[#11151C] px-3 py-1.5 font-manrope text-[11px] font-semibold text-white transition-all cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight
                    className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
