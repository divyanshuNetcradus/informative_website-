"use client";

import React from "react";
import {
  CircularTestimonials,
  type Testimonial,
} from "@/components/ui/circular-testimonials";

const testimonials: Testimonial[] = [
  {
    quote:
      "Netcradus gave our security operations team unified visibility across cloud and on-prem infrastructure. Real-time correlation cut our mean time to contain incidents dramatically.",
    name: "Frédéric G.",
    designation: "Enterprise Architecture Advisor",
    src: "/images/testimonials/frederic.webp",
  },
  {
    quote:
      "Deploying ACIS across our distributed environments was seamless. Automated playbooks surface high-priority threats without overwhelming our analysts with false positives.",
    name: "Hugo A.",
    designation: "Director of Platform Engineering",
    src: "/images/testimonials/hugo.webp",
  },
  {
    quote:
      "Their product-first approach combines deep threat intelligence with practical operational clarity. Our leadership finally has a real-time view of enterprise cyber resilience.",
    name: "David M.",
    designation: "Tech Consultant & Project Director",
    src: "/images/testimonials/david.webp",
  },
  {
    quote:
      "Working with Netcradus transformed how we protect critical client data. Proactive detection and continuous monitoring let our teams move fast with confidence.",
    name: "Alexandra M.",
    designation: "Operations & Risk Lead",
    src: "/images/testimonials/alexandra.webp",
  },
];

export const CircularTestimonialsDemo = () => (
  <section className="space-y-12 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    {/* Light testimonials section */}
    <div className="relative flex min-h-[300px] flex-wrap items-center justify-center gap-6 overflow-x-clip rounded-2xl bg-[#f7f7fa] p-6 sm:p-14 lg:p-20">
      <div
        className="relative flex w-full items-center justify-center"
        style={{ maxWidth: "1456px" }}
      >
        <CircularTestimonials
          testimonials={testimonials}
          autoplay={true}
          colors={{
            name: "#0a0a0a",
            designation: "#454545",
            testimony: "#171717",
            arrowBackground: "#141414",
            arrowForeground: "#f1f1f7",
            arrowHoverBackground: "#FF7700",
          }}
          fontSizes={{
            name: "28px",
            designation: "20px",
            quote: "20px",
          }}
        />
      </div>
    </div>

    {/* Dark testimonials section */}
    <div className="relative flex min-h-[300px] flex-wrap items-center justify-center gap-6 overflow-x-clip rounded-2xl bg-[#111318] p-6 sm:p-14 lg:p-16">
      <div
        className="relative flex w-full items-center justify-center"
        style={{ maxWidth: "1024px" }}
      >
        <CircularTestimonials
          testimonials={testimonials}
          autoplay={true}
          colors={{
            name: "#f7f7ff",
            designation: "#e1e1e1",
            testimony: "#f1f1f7",
            arrowBackground: "#FF7700",
            arrowForeground: "#ffffff",
            arrowHoverBackground: "#E96800",
          }}
          fontSizes={{
            name: "28px",
            designation: "20px",
            quote: "20px",
          }}
        />
      </div>
    </div>
  </section>
);

export default CircularTestimonialsDemo;
