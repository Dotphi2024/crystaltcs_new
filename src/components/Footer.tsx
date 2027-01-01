import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { COMPANY_INFO, PRODUCT_FAMILIES, INDUSTRIES } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-[#020d26] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block bg-white rounded-lg px-3.5 py-2">
              <img
                src="/assets/images/logo/logo-2.png"
                alt="Crystal TCS"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Crystal TCS LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#ff5e14] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Crystal TCS Facebook"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#ff5e14] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Important Links + Products */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#ff5e14] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#technology"
                  className="hover:text-[#ff5e14] transition-colors"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#manufacturing"
                  className="hover:text-[#ff5e14] transition-colors"
                >
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#quality"
                  className="hover:text-[#ff5e14] transition-colors"
                >
                  Quality &amp; Certifications
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ff5e14] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_FAMILIES.map((family) => (
                <li key={family.id}>
                  <Link
                    href={family.href}
                    className="hover:text-[#ff5e14] transition-colors"
                  >
                    {family.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white pt-4">
              Key Sectors
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-slate-400">
              {INDUSTRIES.slice(0, 6).map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/applications#${ind.slug}`}
                    className="hover:text-[#ff5e14] transition-colors"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Headquarters
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#ff5e14] shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#ff5e14] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#ff5e14] shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#ff5e14] shrink-0" />
                <span>{COMPANY_INFO.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#01081a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; 2027 Crystal TCS Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-white transition-colors">
              ISO 9001 Certified
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Request Engineering Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
