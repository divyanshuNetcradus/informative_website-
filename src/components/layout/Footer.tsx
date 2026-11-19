import Link from "next/link";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Badge } from "@/components/common/Badge";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#111318] text-white border-t border-[#232833] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Brand & Positioning Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[#232833]">
          <div className="space-y-3 max-w-xl">
            <BrandLogo variant="bare" size="lg" />
            <p className="text-sm text-[#89919B] leading-relaxed pt-1">
              Netcradus is a product-first cybersecurity and technology company engineering advanced digital defense platforms and enterprise technology solutions.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="dark">
              Enterprise Security &amp; Technology
            </Badge>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#89919B] mb-4">
              Products &amp; Engine
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8D1DC]">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Cyber Defense Services
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white transition-colors">
                  Enterprise Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Protected Industries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#89919B] mb-4">
              Organization
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8D1DC]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Netcradus
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Engineering Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Technical Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#89919B] mb-4">
              Research &amp; Intel
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8D1DC]">
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Threat Research &amp; Intelligence
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-white transition-colors">
                  Technical Articles
                </Link>
              </li>
              <li>
                <Link href="/resources/whitepapers" className="hover:text-white transition-colors">
                  Architecture Whitepapers
                </Link>
              </li>
              <li>
                <Link href="/resources/case-studies" className="hover:text-white transition-colors">
                  Deployments &amp; Audits
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#89919B] mb-4">
              Governance &amp; Trust
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8D1DC]">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 border-t border-[#232833] flex flex-col sm:flex-row items-center justify-between text-xs text-[#89919B] gap-4">
          <p>&copy; {currentYear} Netcradus Technologies. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#89919B]">
            PRODUCT-FIRST CYBERSECURITY &amp; TECHNOLOGY
          </p>
        </div>
      </div>
    </footer>
  );
}
