"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, PRODUCT_FAMILIES, INDUSTRIES } from "@/data/siteData";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#e5eaf0] shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-[#020d26] text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-1.5 hover:text-[#ff5e14] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#ff5e14]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#ff5e14] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#ff5e14]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#ff5e14]" />
              <span>{COMPANY_INFO.officeHours}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] uppercase tracking-wider text-slate-400 font-medium">
              ISO 9001 Certified
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href={COMPANY_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#ff5e14] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href={COMPANY_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#ff5e14] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/assets/images/logo/logo-2.png"
            alt="Crystal TCS Pvt. Ltd."
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${isActive("/")
                ? "text-[#ff5e14] bg-[#fff3ec]"
                : "text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50"
              }`}
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/products"
              className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${isActive("/products")
                  ? "text-[#ff5e14] bg-[#fff3ec]"
                  : "text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50"
                }`}
            >
              Products
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openDropdown === "products" && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white rounded-xl shadow-xl border border-[#e5eaf0] p-2">
                  {PRODUCT_FAMILIES.map((family) => (
                    <Link
                      key={family.id}
                      href={family.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-3.5 py-2.5 rounded-lg hover:bg-[#fff3ec] group transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#0a1628] group-hover:text-[#ff5e14]">
                        {family.name}
                      </div>
                      <div className="text-xs text-[#687187] line-clamp-1">
                        {family.items.length}{" "}
                        {family.items.length === 1 ? "system" : "variants"}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Applications Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("applications")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/applications"
              className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${isActive("/applications")
                  ? "text-[#ff5e14] bg-[#fff3ec]"
                  : "text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50"
                }`}
            >
              Applications
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openDropdown === "applications" && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-white rounded-xl shadow-xl border border-[#e5eaf0] p-2 grid grid-cols-1 gap-0.5">
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/applications#${ind.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14] transition-colors"
                    >
                      {ind.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("company")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/about"
              className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${isActive("/about") || isActive("/capabilities")
                  ? "text-[#ff5e14] bg-[#fff3ec]"
                  : "text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50"
                }`}
            >
              Company
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openDropdown === "company" && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="bg-white rounded-xl shadow-xl border border-[#e5eaf0] p-2">
                  <Link
                    href="/about"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/capabilities#technology"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
                  >
                    Technology
                  </Link>
                  <Link
                    href="/capabilities#manufacturing"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
                  >
                    Manufacturing
                  </Link>
                  <Link
                    href="/capabilities#quality"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
                  >
                    Quality &amp; Certifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          <a
            href="https://www.crystaltcs.com/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50 transition-colors"
          >
            Blogs
          </a>

          <Link
            href="/contact"
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${isActive("/contact")
                ? "text-[#ff5e14] bg-[#fff3ec]"
                : "text-[#0a1628] hover:text-[#ff5e14] hover:bg-slate-50"
              }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 bg-[#ff5e14] hover:bg-[#e04700] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm shadow-[#ff5e14]/25 transition-all"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-[#e5eaf0] text-[#0a1628] hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e5eaf0] bg-white px-4 py-4 space-y-2 shadow-lg">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            Home
          </Link>
          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            Products
          </Link>
          <Link
            href="/applications"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            Applications
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            About Us
          </Link>
          <Link
            href="/capabilities"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            Technology, Manufacturing &amp; Quality
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0a1628] hover:bg-[#fff3ec] hover:text-[#ff5e14]"
          >
            Contact Us
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 w-full bg-[#ff5e14] text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
