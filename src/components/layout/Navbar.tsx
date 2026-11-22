"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const navigationItems = [
  { name: "Products", href: "/products" },
  { name: "Solutions", href: "/solutions" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full border-b border-[#E3E7EC] bg-white/95 backdrop-blur-md transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Brand Logo with Transparent Background (No black box) */}
          <div className="flex-shrink-0 flex items-center">
            <BrandLogo variant="dark" size="navbar" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[15px] font-medium text-[#4B5563] hover:text-[#0F172A] transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-[#FF7700] after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Action CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Get in Touch
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#626A75] hover:text-[#17191D] hover:bg-[#F7F8FA] focus:outline-none focus:ring-2 focus:ring-[#FF7700] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden border-b border-[#E3E7EC] bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg"
          >
            <div className="pb-3 border-b border-[#E3E7EC] flex items-center justify-between">
              <BrandLogo variant="dark" size="md" />
              <span className="text-xs font-mono text-[#89919B]">CYBERSECURITY</span>
            </div>
            <div className="space-y-1">
              {navigationItems.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-medium text-[#17191D] py-2 px-2 rounded-md hover:bg-[#F7F8FA] transition-colors"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full"
              >
                <Button variant="primary" size="md" className="w-full justify-center">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
