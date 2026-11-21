import Link from "next/link";
import { BrandLogo } from "@/components/common/BrandLogo";
import { MapPin } from "lucide-react";

// --- Country Flag Components (Crisp, High-Fidelity SVGs) ---

function UkFlag({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="United Kingdom Flag"
      role="img"
    >
      <clipPath id="uk-flag-clip">
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath="url(#uk-flag-clip)">
        {/* Navy blue background */}
        <rect width="60" height="40" fill="#012169" />
        {/* St Andrew white diagonals */}
        <line x1="0" y1="0" x2="60" y2="40" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="60" y1="0" x2="0" y2="40" stroke="#FFFFFF" strokeWidth="8" />
        {/* St Patrick red diagonals */}
        <line x1="0" y1="0" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="60" y1="40" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="60" y1="0" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="0" y1="40" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        {/* St George white cross */}
        <rect x="24" width="12" height="40" fill="#FFFFFF" />
        <rect y="14" width="60" height="12" fill="#FFFFFF" />
        {/* St George red cross */}
        <rect x="26" width="8" height="40" fill="#C8102E" />
        <rect y="16" width="60" height="8" fill="#C8102E" />
      </g>
    </svg>
  );
}

function UsaFlag({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="United States Flag"
      role="img"
    >
      <clipPath id="usa-flag-clip">
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath="url(#usa-flag-clip)">
        {/* Red base */}
        <rect width="60" height="40" fill="#B22234" />
        {/* 6 white alternating stripes */}
        <rect y="3.08" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="9.23" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="15.38" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="21.54" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="27.69" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="33.85" width="60" height="3.08" fill="#FFFFFF" />
        {/* Navy canton */}
        <rect width="25" height="21.54" fill="#3C3B6E" />
        {/* Star grid representation */}
        <g fill="#FFFFFF">
          <circle cx="4" cy="3.5" r="1.1" />
          <circle cx="9" cy="3.5" r="1.1" />
          <circle cx="14" cy="3.5" r="1.1" />
          <circle cx="19" cy="3.5" r="1.1" />
          <circle cx="6.5" cy="7" r="1.1" />
          <circle cx="11.5" cy="7" r="1.1" />
          <circle cx="16.5" cy="7" r="1.1" />
          <circle cx="21.5" cy="7" r="1.1" />
          <circle cx="4" cy="10.5" r="1.1" />
          <circle cx="9" cy="10.5" r="1.1" />
          <circle cx="14" cy="10.5" r="1.1" />
          <circle cx="19" cy="10.5" r="1.1" />
          <circle cx="6.5" cy="14" r="1.1" />
          <circle cx="11.5" cy="14" r="1.1" />
          <circle cx="16.5" cy="14" r="1.1" />
          <circle cx="21.5" cy="14" r="1.1" />
          <circle cx="4" cy="17.5" r="1.1" />
          <circle cx="9" cy="17.5" r="1.1" />
          <circle cx="14" cy="17.5" r="1.1" />
          <circle cx="19" cy="17.5" r="1.1" />
        </g>
      </g>
    </svg>
  );
}

function IndiaFlag({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="India Flag"
      role="img"
    >
      <clipPath id="india-flag-clip">
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath="url(#india-flag-clip)">
        {/* Saffron band */}
        <rect width="60" height="13.33" fill="#FF9933" />
        {/* White band */}
        <rect y="13.33" width="60" height="13.34" fill="#FFFFFF" />
        {/* Green band */}
        <rect y="26.67" width="60" height="13.33" fill="#138808" />
        {/* Ashoka Chakra */}
        <circle cx="30" cy="20" r="4.8" fill="none" stroke="#000080" strokeWidth="0.8" />
        <circle cx="30" cy="20" r="1.1" fill="#000080" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line
            key={deg}
            x1="30"
            y1="15.5"
            x2="30"
            y2="24.5"
            stroke="#000080"
            strokeWidth="0.5"
            transform={`rotate(${deg} 30 20)`}
          />
        ))}
      </g>
    </svg>
  );
}

// --- Navigation Link Data ---

const productEcosystemLinks = [
  { name: "ACIS Platform", href: "/products/acis-platform" },
  { name: "Net XDR", href: "/products/net-xdr" },
  { name: "Net CRM", href: "/products/net-crm" },
  { name: "Net VPN", href: "/products/net-vpn" },
  { name: "Netcradus Central", href: "/products/netcradus-central" },
  { name: "Netcrad Audit Tool", href: "/products/netcrad-audit-tool" },
];

const solutionsLinks = [
  { name: "Cybersecurity", href: "/solutions/cybersecurity" },
  { name: "Managed SOC", href: "/solutions/managed-soc" },
  { name: "Cloud Security", href: "/solutions/cloud-security" },
  { name: "Network Security", href: "/solutions/network-security" },
  { name: "AI Security", href: "/solutions/ai-security" },
  { name: "Enterprise Security", href: "/solutions/enterprise-security" },
  { name: "VAPT Services", href: "/solutions/vapt" },
];

const resourcesLinks = [
  { name: "Blogs", href: "/blog" },
  { name: "White Papers", href: "/white-papers" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Threat Report", href: "/threat-report" },
  { name: "Compliance Guides", href: "/compliance-guides" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Industries", href: "/industries" },
  { name: "Careers", href: "/careers" },
  { name: "Partners", href: "/partners" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/netcradus",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/netcradus",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-1.87 0-2.585.743-2.585 2.502v1.478h3.94l-.543 3.667h-3.397v7.98C19.74 22.564 24 17.781 24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.781 4.26 10.564 9.101 11.691z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/netcradus",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@netcradus",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/netcradus",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative w-full bg-[#08090C] text-white border-t border-[#1F242E] pt-16 sm:pt-20 pb-12 overflow-hidden">
      {/* Subtle technical background grid */}
      <div className="absolute inset-0 tech-grid-dark opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* ========================================================= */}
        {/* 1. Main Navigation Grid (Five Columns on Desktop)         */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.65fr_1.1fr_1.1fr_1fr_0.85fr] gap-8 md:gap-9 lg:gap-10 xl:gap-11">
          {/* Column 1 — Netcradus Brand */}
          <div className="sm:col-span-2 md:col-span-4 lg:col-span-1">
            <div>
              <BrandLogo variant="bare" size="lg" className="h-7 w-auto" />
            </div>

            {/* Company Description */}
            <p className="text-sm text-[#89919B] leading-relaxed max-w-[360px] mt-3.5">
              Netcradus engineers the future of cyber defense. Through our ACIS platform, we
              combine AI-driven threat detection, automated response, and enterprise-grade resilience
              to protect what matters most &mdash; before threats even strike.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-lg bg-[#111318] border border-[#232833] flex items-center justify-center text-[#89919B] hover:text-[#FF7700] hover:border-[#FF7700]/60 hover:bg-[#1B2027] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Product Ecosystem */}
          <div className="sm:col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-wide">
              Product Ecosystem
            </h3>
            <div className="w-7 h-[2px] bg-[#FF7700] rounded-full mt-2 mb-4" />
            <ul className="space-y-2.5 text-sm text-[#89919B]">
              {productEcosystemLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7700] transition-colors duration-150 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Solutions */}
          <div className="sm:col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-wide">
              Solutions
            </h3>
            <div className="w-7 h-[2px] bg-[#FF7700] rounded-full mt-2 mb-4" />
            <ul className="space-y-2.5 text-sm text-[#89919B]">
              {solutionsLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7700] transition-colors duration-150 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Resources */}
          <div className="sm:col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-wide">
              Resources
            </h3>
            <div className="w-7 h-[2px] bg-[#FF7700] rounded-full mt-2 mb-4" />
            <ul className="space-y-2.5 text-sm text-[#89919B]">
              {resourcesLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7700] transition-colors duration-150 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 — Company */}
          <div className="sm:col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-wide">
              Company
            </h3>
            <div className="w-7 h-[2px] bg-[#FF7700] rounded-full mt-2 mb-4" />
            <ul className="space-y-2.5 text-sm text-[#89919B]">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7700] transition-colors duration-150 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. International Headquarters Section                     */}
        {/* ========================================================= */}
        <div className="pt-10 border-t border-[#1F242E]">
          <div className="grid grid-cols-1 md:grid-cols-[repeat(3,minmax(0,1fr))] gap-8 md:gap-0">
            {/* Office 1 — United Kingdom */}
            <div className="md:pr-8 lg:pr-10 md:border-r md:border-[#1F242E] space-y-3">
              <div className="flex items-center gap-2.5">
                <UkFlag className="w-6 h-4 rounded-[2px] shadow-sm shrink-0 border border-white/10" />
                <h4 className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase font-mono sm:font-sans">
                  UK HEADQUARTERS
                </h4>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#89919B] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FF7700] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic">
                  104 A London Road, Leicester,<br />
                  LE2 0QS, United Kingdom
                </address>
              </div>
            </div>

            {/* Office 2 — United States */}
            <div className="md:px-8 lg:px-10 md:border-r md:border-[#1F242E] space-y-3">
              <div className="flex items-center gap-2.5">
                <UsaFlag className="w-6 h-4 rounded-[2px] shadow-sm shrink-0 border border-white/10" />
                <h4 className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase font-mono sm:font-sans">
                  UNITED STATES
                </h4>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#89919B] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FF7700] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic">
                  8 The Green, Suite B,<br />
                  Dover, DE 19901, USA
                </address>
              </div>
            </div>

            {/* Office 3 — India */}
            <div className="md:pl-8 lg:pl-10 space-y-3">
              <div className="flex items-center gap-2.5">
                <IndiaFlag className="w-6 h-4 rounded-[2px] shadow-sm shrink-0 border border-white/10" />
                <h4 className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase font-mono sm:font-sans">
                  INDIA
                </h4>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#89919B] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FF7700] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic">
                  G-260 Sector 63, Noida,<br />
                  UP, India
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. Bottom Legal Section                                   */}
        {/* ========================================================= */}
        <div className="pt-8 border-t border-[#1F242E] flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm text-[#89919B] gap-4">
          <p className="order-2 md:order-1 text-center md:text-left">
            &copy; 2026 Netcradus Limited. All rights reserved.
          </p>

          <nav
            aria-label="Legal navigation"
            className="order-1 md:order-2 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs sm:text-sm"
          >
            <Link
              href="/privacy-policy"
              className="hover:text-[#FF7700] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-[#2D333F] select-none" aria-hidden="true">
              |
            </span>
            <Link
              href="/terms"
              className="hover:text-[#FF7700] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-[#2D333F] select-none" aria-hidden="true">
              |
            </span>
            <Link
              href="/cookies"
              className="hover:text-[#FF7700] transition-colors"
            >
              Cookies
            </Link>
            <span className="text-[#2D333F] select-none" aria-hidden="true">
              |
            </span>
            <Link
              href="/sitemap"
              className="hover:text-[#FF7700] transition-colors"
            >
              Sitemap
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
