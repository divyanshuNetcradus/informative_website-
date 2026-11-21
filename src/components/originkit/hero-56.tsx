"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { XylophoneHelix } from "./ui/hero-56/xylophone-helix";
import "./hero-56.css";

interface Hero56Props {
  titleLine1?: string;
  serifPrefix?: string;
  serifAccent?: string;
  description?: string;
  tagline?: string;
  badgeText?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  className?: string;
}

export function Hero56({
  titleLine1 = "Cybersecurity",
  serifPrefix = "for the ",
  serifAccent = "AI Era",
  description = "Stay Ahead of Threats — Real-Time, Every Time, with Netcradus.",
  tagline = "Don't Just Defend. Evolve with ACIS.",
  badgeText,
  primaryCtaText = "Explore ACIS",
  primaryCtaHref = "/products/acis",
  secondaryCtaText = "Discover Netcradus",
  secondaryCtaHref = "/about",
  className = "",
}: Hero56Props) {
  return (
    <div className={`hero-56 ${className}`}>
      <section className="hero" aria-label="Hero Section">
        {/* Real-time WebGL 3D Orange Metallic Xylophone Helix Background */}
        <XylophoneHelix
          className="hero__helix"
          background="#ffffff"
          baseColor="#f6e2d2"
          bars={160}
          scale={410}
          camera={{ tilt: 25, sideTilt: 53 }}
          hover={{
            colors: ["#ff6a13", "#ff9a3c", "#ffc56b", "#ff8a5c", "#fff1e2"],
            strength: 142,
            tint: 90,
            glow: 40,
          }}
        />

        {/* Eyebrow Status Badge */}
        {badgeText && (
          <div className="hero__badge-container">
            <div className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              <ShieldCheck className="w-3.5 h-3.5 text-[#ff7700]" />
              <span>{badgeText}</span>
            </div>
          </div>
        )}

        {/* Aside: Description, Tagline & Action CTAs */}
        <div className="hero__aside">
          {tagline && (
            <div className="hero__tagline-pill">
              <span className="hero__tagline-sparkle" aria-hidden="true">✦</span>
              <span className="hero__tagline-text">&ldquo;{tagline.replace(/^["“”]|["“”]$/g, "")}&rdquo;</span>
            </div>
          )}
          <p className="hero__sub">{description}</p>
          <div className="hero__cta-group">
            <Link href={primaryCtaHref} className="hero__cta group" aria-label={primaryCtaText}>
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href={secondaryCtaHref} className="hero__cta--secondary" aria-label={secondaryCtaText}>
              <span>{secondaryCtaText}</span>
            </Link>
          </div>
        </div>

        {/* Signature Main Typography: Cybersecurity for the AI Era */}
        <h1 className="hero__title">
          {titleLine1}
          <span className="hero__serif">
            {serifPrefix}
            <em>{serifAccent}</em>
          </span>
        </h1>

        {/* Telemetry Trust Indicators */}
        <div className="hero__telemetry" aria-hidden="true">
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-val">99.98%</span>
            <span className="hero__telemetry-lbl">Threat Interception</span>
          </div>
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-val">&lt; 1.2ms</span>
            <span className="hero__telemetry-lbl">Autonomous Latency</span>
          </div>
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-val">Zero Trust</span>
            <span className="hero__telemetry-lbl">Architecture</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero56;
