"use client";

import Image from "next/image";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <ContainerScroll
      titleComponent={
        <h1 className="text-4xl font-semibold text-[#17191D]">
          See the threat landscape clearly
          <span className="mt-1 block text-4xl font-bold leading-none text-brand-orange md:text-[5rem]">
            Intelligence in motion
          </span>
        </h1>
      }
    >
      <div className="relative h-full w-full">
        <Image
          src="/images/global-threat-map.jpg"
          alt="Global cyber threat intelligence map"
          fill
          sizes="(max-width: 768px) 90vw, 960px"
          className="object-cover object-left-top"
          draggable={false}
          priority
        />
      </div>
    </ContainerScroll>
  );
}
