"use client";

import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CountryFlag } from "@/components/common/CountryFlag";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerCards";
import { NETCRADUS_OFFICES } from "@/components/sections/threat-intelligence/cartography";

const GLOBAL_OFFICES = [
  {
    office: NETCRADUS_OFFICES.uk,
    eyebrow: "UK HEADQUARTERS",
    mapsUrl:
      "https://maps.google.com/?q=112+London+Road+Leicester+LE2+0QS+United+Kingdom",
  },
  {
    office: NETCRADUS_OFFICES.usa,
    eyebrow: "US OFFICE",
    mapsUrl:
      "https://maps.google.com/?q=8+The+Green+Suite+B+Dover+DE+19901+United+States",
  },
  {
    office: NETCRADUS_OFFICES.india,
    eyebrow: "INDIA NODE",
    mapsUrl:
      "https://maps.google.com/?q=G-260+Sector+63+Noida+Uttar+Pradesh+India",
  },
] as const;

/**
 * Three-column global office showcase below the Contact Us hero.
 */
export function ContactOfficesSection() {
  return (
    <section
      id="global-offices"
      aria-labelledby="global-offices-heading"
      className="w-full border-t border-[#E3E7EC] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FF7700]"
              aria-hidden="true"
            />
            <span className="font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-[#626A75]">
              Global Offices
            </span>
          </div>

          <h2
            id="global-offices-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-[#17191D]"
          >
            Connect With Netcradus{" "}
            <em className="italic font-normal text-[#FF7700]">Worldwide</em>
          </h2>

          <p className="font-manrope text-sm sm:text-base text-[#626A75] leading-relaxed">
            Reach our regional teams across the United Kingdom, United States,
            and India for enterprise security architecture and support.
          </p>
        </div>

        {/* Three-Column Office Grid */}
        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {GLOBAL_OFFICES.map(({ office, eyebrow, mapsUrl }) => (
            <StaggerItem
              key={office.id}
              interactive={false}
              className="flex flex-col justify-between rounded-xl border border-[#E3E7EC] bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-[#C9D1DC]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF7700]">
                    {eyebrow}
                  </span>
                  <CountryFlag
                    country={office.id}
                    className="h-6 w-9 rounded-[3px] border border-[#E3E7EC] shadow-2xs shrink-0"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="font-manrope text-lg font-semibold text-[#17191D]">
                    {office.country}
                  </h3>
                  <p className="font-manrope text-xs font-medium text-[#626A75]">
                    {office.companyName}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-sm text-[#626A75] leading-relaxed">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#FF7700]"
                    aria-hidden="true"
                  />
                  <address className="not-italic font-manrope">
                    {office.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="mt-6 border-t border-[#EEF1F4] pt-4">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-manrope text-xs font-semibold text-[#17191D] hover:text-[#FF7700] transition-colors focus:outline-none focus-visible:underline"
                >
                  <span>View Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export default ContactOfficesSection;
