import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import { COMPANY_INFO } from "@/data/siteData";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Crystal TCS Pvt. Ltd. in Nashik, Maharashtra, India for Ejector Systems, Spray Nozzles, and custom industrial quotes.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <SpotlightSurface dark className="bg-texture-dark-grid text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 animate-hero-in">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Contact Crystal TCS
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Reach out to our engineering team for custom ejector sizing, spray nozzle selection, or technical quotations.
            </p>
          </div>
        </div>
      </SpotlightSurface>

      <SpotlightSurface className="py-16 sm:py-24 bg-texture-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Full-Height Side Image + Quote Form */}
          <Reveal variant="fade-up">
            <div className="rounded-3xl border border-[#e5eaf0] bg-white card-classic overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[560px] overflow-hidden group">
                <img
                  src="/assets/images/CONTACT-US-P-1.jpg"
                  alt="Crystal TCS Office & Engineering"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020d26]/45 via-transparent to-transparent" />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <span className="inline-block self-start text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3 py-1 rounded-full border border-[#ff5e14]/20 mb-3">
                  Engineering Inquiry
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] mb-2 text-3d-depth">
                  Request a Quote
                </h2>
                <p className="text-sm text-[#687187] mb-6">
                  You can contact us if you have any query. Share your process requirements below.
                </p>
                <InquiryForm />
              </div>
            </div>
          </Reveal>

          {/* Office & Engineering HQ Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Reveal variant="fade-up" delay={0}>
              <Card3D intensity={5}>
                <div className="rounded-3xl bg-white border border-[#e5eaf0] p-6 card-classic h-full space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#fff3ec] text-[#ff5e14] flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1628]">Headquarters</h3>
                  <p className="text-xs text-[#4a5568] leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </Card3D>
            </Reveal>

            <Reveal variant="fade-up" delay={70}>
              <Card3D intensity={5}>
                <div className="rounded-3xl bg-white border border-[#e5eaf0] p-6 card-classic h-full space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#fff3ec] text-[#ff5e14] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1628]">Phone</h3>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="block font-mono-tech text-sm font-semibold text-[#0a1628] hover:text-[#ff5e14]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </Card3D>
            </Reveal>

            <Reveal variant="fade-up" delay={140}>
              <Card3D intensity={5}>
                <div className="rounded-3xl bg-white border border-[#e5eaf0] p-6 card-classic h-full space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#fff3ec] text-[#ff5e14] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1628]">Email</h3>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="block text-sm font-semibold text-[#0a1628] hover:text-[#ff5e14]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </Card3D>
            </Reveal>

            <Reveal variant="fade-up" delay={210}>
              <Card3D intensity={5}>
                <div className="rounded-3xl bg-white border border-[#e5eaf0] p-6 card-classic h-full space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#fff3ec] text-[#ff5e14] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1628]">Office Hours</h3>
                  <p className="text-xs text-[#4a5568] leading-relaxed">
                    {COMPANY_INFO.officeHours}
                  </p>
                </div>
              </Card3D>
            </Reveal>
          </div>
        </div>
      </SpotlightSurface>
    </div>
  );
}
