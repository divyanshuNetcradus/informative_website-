"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useSyncExternalStore } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { ECOSYSTEM_PRODUCTS } from "./productsMenuData";
import {
  CORE_SECURITY_SERVICES,
  SPECIALIZED_SOLUTIONS,
} from "./solutionsMenuData";
import { Solution3DIcon } from "./Solution3DIcon";

const ProductsMegaMenu = dynamic(
  () => import("./ProductsMegaMenu").then((m) => m.ProductsMegaMenu),
  { ssr: false }
);
const SolutionsMegaMenu = dynamic(
  () => import("./SolutionsMegaMenu").then((m) => m.SolutionsMegaMenu),
  { ssr: false }
);

const navigationItems = [
  { name: "Products", href: "/products", megaMenu: "products" as const },
  { name: "Solutions", href: "/solutions", megaMenu: "solutions" as const },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const subscribeToScroll = (callback: () => void) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};

const getScrolledPastTop = () => window.scrollY > 36;
const getServerScrolledPastTop = () => false;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<{
    path: string;
    menu: "products" | "solutions" | null;
  }>({ path: pathname, menu: null });
  const [productsMenuLoaded, setProductsMenuLoaded] = useState(false);
  const [solutionsMenuLoaded, setSolutionsMenuLoaded] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState("acis");
  const [selectedSolutionId, setSelectedSolutionId] = useState("cybersecurity");
  const shouldReduceMotion = useReducedMotion();
  const isTransparentDarkHero =
    pathname === "/products/acis" || pathname === "/products/vpn";
  const scrolledPastTop = useSyncExternalStore(
    subscribeToScroll,
    getScrolledPastTop,
    getServerScrolledPastTop
  );

  const mobileMenuOpen = mobileOpenPath === pathname;
  const productsOpen =
    openMegaMenu.path === pathname && openMegaMenu.menu === "products";
  const solutionsOpen =
    openMegaMenu.path === pathname && openMegaMenu.menu === "solutions";
  const anyMegaMenuOpen = productsOpen || solutionsOpen;

  const setMobileMenuOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  const preloadMegaMenu = (menu: "products" | "solutions") => {
    if (menu === "products") {
      if (!productsMenuLoaded) {
        void import("./ProductsMegaMenu");
        setProductsMenuLoaded(true);
      }
    } else if (!solutionsMenuLoaded) {
      void import("./SolutionsMegaMenu");
      setSolutionsMenuLoaded(true);
    }
  };

  const toggleMegaMenu = (menu: "products" | "solutions") => {
    preloadMegaMenu(menu);
    setOpenMegaMenu((prev) => ({
      path: pathname,
      menu: prev.path === pathname && prev.menu === menu ? null : menu,
    }));
  };

  const closeMegaMenus = () => {
    setOpenMegaMenu({ path: pathname, menu: null });
  };

  // Close mega menu on Escape key
  useEffect(() => {
    if (!anyMegaMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMegaMenu({ path: pathname, menu: null });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [anyMegaMenuOpen, pathname]);

  // Dedicated full-bleed page that uses its own header/surface
  if (pathname === "/login") {
    return null;
  }

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "top-0 z-50 w-full transition-colors duration-300",
          isTransparentDarkHero ? "fixed inset-x-0" : "sticky",
          isTransparentDarkHero && !anyMegaMenuOpen
            ? scrolledPastTop
              ? "border-b border-white/10 bg-[#040811]/90 backdrop-blur-md"
              : "border-b border-transparent bg-gradient-to-b from-[#040811]/75 via-[#040811]/30 to-transparent"
            : "border-b border-[#E3E7EC] bg-white/95 backdrop-blur-md"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Official Brand Logo with Transparent Background (No black box) */}
            <div className="flex-shrink-0 flex items-center">
              <BrandLogo
                variant={isTransparentDarkHero && !anyMegaMenuOpen ? "bare" : "dark"}
                size="navbar"
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
              {navigationItems.map((item) => {
                const useDarkHeaderLinks = isTransparentDarkHero && !anyMegaMenuOpen;
                if (item.megaMenu === "products" || item.megaMenu === "solutions") {
                  const menuType = item.megaMenu;
                  const isMenuOpen =
                    menuType === "products" ? productsOpen : solutionsOpen;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => preloadMegaMenu(menuType)}
                      onFocus={() => preloadMegaMenu(menuType)}
                      onClick={() => toggleMegaMenu(menuType)}
                      aria-expanded={isMenuOpen}
                      aria-haspopup="dialog"
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[15px] transition-colors relative py-1 cursor-pointer focus:outline-none",
                        "after:h-[2px] after:bg-[#F47721] after:absolute after:-bottom-1 after:left-0 after:transition-all after:duration-200",
                        isMenuOpen
                          ? "font-semibold text-[#0F172A] after:w-full"
                          : useDarkHeaderLinks
                            ? "font-medium text-white/85 hover:text-white after:w-0 hover:after:w-full"
                            : "font-medium text-[#4B5563] hover:text-[#0F172A] after:w-0 hover:after:w-full"
                      )}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isMenuOpen
                            ? "rotate-180 text-[#0F172A]"
                            : useDarkHeaderLinks
                              ? "text-white/75"
                              : "text-[#4B5563]"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMegaMenus}
                    className={cn(
                      "text-[15px] font-medium transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-[#F47721] after:absolute after:-bottom-1 after:left-0 after:transition-all after:duration-200",
                      useDarkHeaderLinks
                        ? "text-white/85 hover:text-white"
                        : "text-[#4B5563] hover:text-[#0F172A]"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/contact" onClick={closeMegaMenus}>
                <Button
                  variant="primary"
                  size="sm"
                  className="rounded-full bg-[#F47721] hover:bg-[#E06512] px-5 py-2.5 text-[13px] font-semibold"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Get in Touch
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={cn(
                  "p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7700] transition-colors",
                  isTransparentDarkHero && !anyMegaMenuOpen
                    ? "text-white/85 hover:text-white hover:bg-white/10"
                    : "text-[#626A75] hover:text-[#17191D] hover:bg-[#F7F8FA]"
                )}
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
                    {item.megaMenu === "products" ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          aria-expanded={mobileProductsOpen}
                          className="w-full flex items-center justify-between text-base font-medium text-[#17191D] py-2 px-2 rounded-md hover:bg-[#F7F8FA] transition-colors"
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-[#626A75] transition-transform duration-200",
                              mobileProductsOpen && "rotate-180 text-[#F47721]"
                            )}
                          />
                        </button>
                        {mobileProductsOpen && (
                          <div className="mt-1 mb-2 pl-3 space-y-1 border-l-2 border-[#F47721]/40">
                            {ECOSYSTEM_PRODUCTS.map((prod) => (
                              <Link
                                key={prod.id}
                                href={prod.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1.5 px-2 rounded-md hover:bg-[#FFF5EC]"
                              >
                                <div className="text-sm font-semibold text-[#17191D]">
                                  {prod.name}
                                </div>
                                <div className="text-xs text-[#626A75]">
                                  {prod.subtitle}
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : item.megaMenu === "solutions" ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                          aria-expanded={mobileSolutionsOpen}
                          className="w-full flex items-center justify-between text-base font-medium text-[#17191D] py-2 px-2 rounded-md hover:bg-[#F7F8FA] transition-colors"
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-[#626A75] transition-transform duration-200",
                              mobileSolutionsOpen && "rotate-180 text-[#FF7700]"
                            )}
                          />
                        </button>
                        {mobileSolutionsOpen && (
                          <div className="mt-1.5 mb-2 pl-3 space-y-3 border-l-2 border-[#FF7700]/40">
                            <div>
                              <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                                CORE SECURITY SERVICES
                              </div>
                              <div className="space-y-1">
                                {CORE_SECURITY_SERVICES.map((sol) => (
                                  <Link
                                    key={sol.id}
                                    href={sol.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2.5 py-1.5 px-2 rounded-md hover:bg-[#FFF5EC]"
                                  >
                                    <Solution3DIcon id={sol.id} size="sm" className="w-7 h-7 shrink-0" />
                                    <div className="min-w-0">
                                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                                        {sol.name}
                                      </div>
                                      <div className="text-xs text-[#64748B] truncate">
                                        {sol.shortSubtitle}
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div>
                              <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                                SPECIALIZED SOLUTIONS
                              </div>
                              <div className="space-y-1">
                                {SPECIALIZED_SOLUTIONS.map((sol) => (
                                  <Link
                                    key={sol.id}
                                    href={sol.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2.5 py-1.5 px-2 rounded-md hover:bg-[#FFF5EC]"
                                  >
                                    <Solution3DIcon id={sol.id} size="sm" className="w-7 h-7 shrink-0" />
                                    <div className="min-w-0">
                                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                                        {sol.name}
                                      </div>
                                      <div className="text-xs text-[#64748B] truncate">
                                        {sol.shortSubtitle}
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-base font-medium text-[#17191D] py-2 px-2 rounded-md hover:bg-[#F7F8FA] transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full"
                >
                  <Button variant="primary" size="md" className="w-full justify-center rounded-full bg-[#F47721] hover:bg-[#E06512]">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Desktop Products Mega Menu */}
      {(productsMenuLoaded || productsOpen) && (
        <ProductsMegaMenu
          isOpen={productsOpen}
          selectedId={selectedProductId}
          onSelect={setSelectedProductId}
          onClose={closeMegaMenus}
          reducedMotion={Boolean(shouldReduceMotion)}
        />
      )}

      {/* Desktop Solutions Mega Menu */}
      {(solutionsMenuLoaded || solutionsOpen) && (
        <SolutionsMegaMenu
          isOpen={solutionsOpen}
          selectedId={selectedSolutionId}
          onSelect={setSelectedSolutionId}
          onClose={closeMegaMenus}
          reducedMotion={Boolean(shouldReduceMotion)}
        />
      )}
    </>
  );
}
