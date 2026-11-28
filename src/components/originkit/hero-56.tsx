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
  description = "Stay Ahead of Threats ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Real-Time, Every Time, with Netcradus.",
  tagline = "Don't Just Defend. Evolve with ACIS.",
  badgeText = "PRODUCT-FIRST CYBER DEFENSE",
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

        {/* Subtle center radial gradient mask to ensure pristine readability over the 3D helix */}
        <div className="hero__backdrop-wash" aria-hidden="true" />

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

        {/* Center-Aligned Cohesive Hero Content Composition */}
        <div className="hero__container">
          {/* 1. Main Signature Headline */}
          <h1 className="hero__title">
            <span className="hero__title-primary">{titleLine1}</span>
            <span className="hero__serif">
              {serifPrefix}
              <em>{serifAccent}</em>
            </span>
          </h1>

          {/* 2. Supporting Text Directly Below Headline */}
          {description && (
            <p className="hero__sub">
              {description}
            </p>
          )}

          {/* 3. Action CTA Buttons Group */}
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
      </section>
    </div>
  );
}

export default Hero56;
