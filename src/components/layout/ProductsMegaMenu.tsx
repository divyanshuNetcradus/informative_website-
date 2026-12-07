"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ECOSYSTEM_PRODUCTS, type EcosystemProduct } from "./productsMenuData";

/**
 * Custom crisp vector icons matching the Netcradus ecosystem blueprint.
 */
function ProductIcon({
  id,
  isActive,
}: {
  id: string;
  isActive: boolean;
}) {
  switch (id) {
    case "acis":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M18 3.5L6.5 8.2V17.4C6.5 24.8 11.4 30.8 18 33C24.6 30.8 29.5 24.8 29.5 17.4V8.2L18 3.5Z"
            fill={isActive ? "#F47721" : "none"}
            stroke="#F47721"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text
            x="18"
            y="22.5"
            textAnchor="middle"
            fill={isActive ? "#FFFFFF" : "#F47721"}
            fontSize="14"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            A
          </text>
        </svg>
      );

    case "xdr":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="4.5" stroke="#F47721" strokeWidth="2" />
          <circle cx="18" cy="6" r="2.2" fill="#F47721" />
          <circle cx="18" cy="30" r="2.2" fill="#F47721" />
          <circle cx="7.5" cy="11.5" r="2.2" fill="#F47721" />
          <circle cx="28.5" cy="11.5" r="2.2" fill="#F47721" />
          <circle cx="7.5" cy="24.5" r="2.2" fill="#F47721" />
          <circle cx="28.5" cy="24.5" r="2.2" fill="#F47721" />
          <path
            d="M18 13.5V8.2M18 22.5V27.8M14.1 15.7L9.4 12.7M21.9 15.7L26.6 12.7M14.1 20.3L9.4 23.3M21.9 20.3L26.6 23.3"
            stroke="#F47721"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "vpn":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <rect
            x="8"
            y="16"
            width="20"
            height="14.5"
            rx="3"
            stroke="#F47721"
            strokeWidth="2"
          />
          <path
            d="M12.5 16V11.5C12.5 8.46 14.96 6 18 6C21.04 6 23.5 8.46 23.5 11.5V16"
            stroke="#F47721"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="22" r="2" fill="#F47721" />
          <path
            d="M18 24V26.5"
            stroke="#F47721"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "crm":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="18" cy="12" r="4" stroke="#F47721" strokeWidth="2" />
          <path
            d="M11 27C11 23.13 14.13 20 18 20C21.87 20 25 23.13 25 27"
            stroke="#F47721"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="14.5" r="2.7" stroke="#F47721" strokeWidth="1.7" />
          <path
            d="M5 26C5 23.2 6.9 21 9.5 20.6"
            stroke="#F47721"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="26.5" cy="14.5" r="2.7" stroke="#F47721" strokeWidth="1.7" />
          <path
            d="M31 26C31 23.2 29.1 21 26.5 20.6"
            stroke="#F47721"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "netcradus-central":
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M11.5 27.5H25.2C28.4 27.5 31 24.9 31 21.7C31 18.7 28.7 16.3 25.8 16C24.7 11.4 20.6 8.5 16 8.5C10.8 8.5 6.6 12.6 6.5 17.8C4.4 18.8 3.5 21.1 4.1 23.4C4.7 25.8 7 27.5 11.5 27.5Z"
            stroke="#F47721"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "netcrad":
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M18 5L29 11.3V24.7L18 31L7 24.7V11.3L18 5Z"
            stroke="#F47721"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7 11.3L18 17.6L29 11.3M18 17.6V31"
            stroke="#F47721"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 14.5V21M18 11.3L12.5 14.5"
            stroke="#F47721"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

interface ProductsMegaMenuProps {
  isOpen: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

export function ProductsMegaMenu({
  isOpen,
  selectedId,
  onSelect,
  onClose,
  reducedMotion,
}: ProductsMegaMenuProps) {
  const activeProduct: EcosystemProduct =
    ECOSYSTEM_PRODUCTS.find((p) => p.id === selectedId) || ECOSYSTEM_PRODUCTS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="products-megamenu-root"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-20 bottom-0 z-40 hidden md:flex items-start justify-center px-4 sm:px-6 lg:px-8 pt-6 pb-8 overflow-y-auto"
          role="dialog"
          aria-label="The Netcradus Ecosystem"
        >
          {/* Blurred Architectural Backdrop Behind Dropdown */}
          <div
            onClick={onClose}
            className="fixed inset-x-0 top-20 bottom-0 overflow-hidden cursor-pointer"
            aria-hidden="true"
          >
            <Image
              src="/images/products/menu-backdrop.jpg"
              alt=""
              fill
              priority
              className="object-cover scale-105 blur-[7px]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#14120F]/30 backdrop-blur-[2px]" />
          </div>

          {/* Floating Cream-White Mega Menu Container */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: -10, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.99 }
            }
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[1160px] rounded-[22px] bg-[#FAF8F4] border border-white/80 shadow-[0_30px_90px_-15px_rgba(15,23,42,0.38)] p-6 lg:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {/* ── LEFT COLUMN: Heading + 2x3 Product Selector Grid ── */}
              <div className="lg:col-span-7 flex flex-col">
                {/* Header with Orange Vertical Accent */}
                <div className="mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-[3px] h-4 rounded-full bg-[#F47721]" />
                    <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#17191D]">
                      THE NETCRADUS ECOSYSTEM
                    </h2>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#5B6068] font-normal">
                    Intelligent products. Connected protection. One ecosystem.
                  </p>
                </div>

                {/* Subtle horizontal separator matching blueprint */}
                <div className="h-px w-full bg-[#ECE7DD] mb-5" />

                {/* 2 Columns x 3 Rows Product Cards (Aligned cleanly to panel height) */}
                <div className="flex-1 grid grid-cols-2 grid-rows-3 gap-3.5">
                  {ECOSYSTEM_PRODUCTS.map((product) => {
                    const isActive = product.id === activeProduct.id;

                    return (
                      <Link
                        key={product.id}
                        href={product.href}
                        onMouseEnter={() => onSelect(product.id)}
                        onFocus={() => onSelect(product.id)}
                        onClick={onClose}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "group relative w-full h-full text-left rounded-xl px-4 py-4.5 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
                          isActive
                            ? "bg-gradient-to-r from-[#FFEAD6] via-[#FFF4E9] to-[#FFFDFB] border border-[#F47721]/65 shadow-[0_8px_24px_rgba(244,119,33,0.14)]"
                            : "bg-white border border-[#ECE7DD] hover:border-[#F47721]/45 hover:bg-[#FFF9F4] shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                        )}
                      >
                        {/* Prominent Left Orange Accent Border on Selected Card */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1.5 bottom-1.5 w-[4px] rounded-full bg-[#F47721]"
                          />
                        )}

                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="shrink-0 flex items-center justify-center w-9 h-9">
                            <ProductIcon id={product.id} isActive={isActive} />
                          </div>

                          <div className="min-w-0">
                            <div className="text-[15px] font-bold text-[#17191D] leading-tight truncate">
                              {product.name}
                            </div>
                            <div className="text-[11.5px] text-[#5B6068] leading-snug mt-0.5 line-clamp-2">
                              {product.subtitle}
                            </div>
                          </div>
                        </div>

                        <ArrowRight
                          className={cn(
                            "w-4 h-4 shrink-0 text-[#F47721] transition-transform duration-200",
                            isActive
                              ? "translate-x-0.5"
                              : "opacity-80 group-hover:translate-x-0.5 group-hover:opacity-100"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* ── RIGHT COLUMN: Dynamic Product Visual Showcase ── */}
              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[410px] lg:min-h-[435px] w-full rounded-2xl overflow-hidden bg-[#0D0E10] flex flex-col justify-end shadow-[0_14px_36px_rgba(15,23,42,0.18)] border border-[#24272C]/30">
                  {/* Pre-rendered Upper Visual Layer for Instant Zero-Flash Smooth Crossfade */}
                  <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden">
                    {ECOSYSTEM_PRODUCTS.map((product) => {
                      const isCurrent = product.id === activeProduct.id;
                      return (
                        <div
                          key={product.id}
                          aria-hidden={!isCurrent}
                          className={cn(
                            "absolute inset-0 transition-all duration-300 ease-out",
                            isCurrent
                              ? "opacity-100 scale-100 z-[1]"
                              : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                          )}
                        >
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            priority
                            loading="eager"
                            className="object-cover object-center"
                            sizes="(max-width: 1024px) 100vw, 480px"
                          />
                        </div>
                      );
                    })}

                    {/* Smooth Lower Edge Fade into Solid Dark Showcase Bottom */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0E10] via-[#0D0E10]/80 to-transparent z-[2] pointer-events-none"
                    />
                  </div>

                  {/* Bottom Dynamic Title, Description & Explore CTA */}
                  <div className="relative z-10 p-6 lg:p-7 pt-4 bg-gradient-to-t from-[#0D0E10] via-[#0D0E10] to-transparent">
                    <div key={activeProduct.id} className="space-y-2 transition-opacity duration-200">
                      <div className="flex items-center gap-2.5">
                        <span className="w-[3px] h-5 rounded-full bg-[#F47721]" />
                        <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight">
                          {activeProduct.name}
                        </h3>
                      </div>

                      <p className="text-[13.5px] font-medium text-white/95 leading-snug">
                        {activeProduct.subtitle}
                      </p>

                      <p className="text-[12px] text-[#B8BDC4] leading-relaxed max-w-sm pt-0.5">
                        {activeProduct.description}
                      </p>

                      <div className="pt-2.5">
                        <Link
                          href={activeProduct.href}
                          onClick={onClose}
                          className="group/cta inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-white hover:text-[#FFD6B3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721] rounded-full"
                        >
                          <span>Explore {activeProduct.name}</span>
                          <span className="w-6 h-6 rounded-full bg-[#F47721] text-white inline-flex items-center justify-center shadow-sm group-hover/cta:bg-[#E06512] group-hover/cta:translate-x-0.5 transition-all">
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
