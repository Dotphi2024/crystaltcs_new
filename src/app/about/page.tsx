import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote, Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import { COMPANY_INFO, IMPACT_STATS, JOURNEY_TIMELINE, CLIENT_LOGOS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Crystal TCS Pvt. Ltd., our journey since 2012, and our evolution into a global supplier of Ejector Systems, Ejector Technology & Spray Nozzles.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <SpotlightSurface dark className="bg-texture-dark-grid text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 animate-hero-in">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Company Profile
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              {COMPANY_INFO.tagline}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {COMPANY_INFO.description}
            </p>
          </div>
        </div>
      </SpotlightSurface>

      {/* Stats Strip */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <Reveal variant="fade-up">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPACT_STATS.map((stat, idx) => (
              <Reveal key={stat.label} variant="fade-up" delay={idx * 70}>
                <Card3D intensity={5}>
                  <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-[#e5eaf0] card-classic h-full">
                    <div className="font-mono-tech text-3xl sm:text-4xl font-bold text-[#ff5e14] text-3d-depth">
                      {stat.value}
                    </div>
                    <div className="text-sm font-bold text-[#0a1628] mt-1.5">
                      {stat.label}
                    </div>
                    <div className="text-xs text-[#687187] mt-0.5">{stat.sub}</div>
                  </div>
                </Card3D>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Story & Image */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="fade-left" className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20">
              Our Evolution
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0a1628] text-3d-depth leading-tight">
              10+ Years of Engineering &amp; Capital Equipment Excellence
            </h2>
            <p className="text-[#4a5568] leading-relaxed">
              {COMPANY_INFO.extendedDescription}
            </p>
            <p className="text-[#4a5568] leading-relaxed">
              Our evolution in the decade from being an engineering consultancy to a Capital Equipment supplier across the globe has been a transforming experience and changed us to our core. But a few things still remain unchanged — our intention to strive to be the best at what we do, our commitment towards our clients and our effort to make ourselves a brand trusted by our clients, our suppliers &amp; our people.
            </p>
            <Card3D intensity={3}>
              <blockquote className="bg-white border border-[#e5eaf0] border-l-4 border-l-[#ff5e14] p-6 rounded-2xl card-classic">
                <Quote className="w-6 h-6 text-[#ff5e14] mb-2" />
                <p className="text-sm font-semibold text-[#0a1628] italic leading-relaxed">
                  &ldquo;{COMPANY_INFO.quote}&rdquo;
                </p>
              </blockquote>
            </Card3D>
          </Reveal>

          <Reveal variant="fade-right" delay={120} className="lg:col-span-6">
            <Card3D intensity={4}>
              <div className="rounded-3xl overflow-hidden image-3d-frame border border-[#e5eaf0] bg-white group">
                <img
                  src="/assets/images/Ballast-Eductor-h-b.jpg"
                  alt="Crystal TCS Industrial Ejector Systems"
                  className="w-full h-[400px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </Card3D>
          </Reveal>
        </div>
      </SpotlightSurface>

      {/* Journey Timeline */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-grid border-y border-[#e5eaf0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1628] mt-3 text-3d-depth">
              Milestones Since 2012
            </h2>
          </Reveal>

          <div className="space-y-5">
            {JOURNEY_TIMELINE.map((item, idx) => (
              <Reveal key={item.year} variant="fade-up" delay={idx * 70}>
                <Card3D intensity={3}>
                  <div className="bg-white rounded-3xl border border-[#e5eaf0] p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start card-classic">
                    <div className="font-mono-tech text-2xl font-bold text-white bg-[#ff5e14] px-5 py-2.5 rounded-2xl shrink-0 shadow-md shadow-[#ff5e14]/25">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0a1628] text-3d-depth">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4a5568] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card3D>
              </Reveal>
            ))}
          </div>
        </div>
      </SpotlightSurface>

      {/* Clients Grid */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-diagonal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] text-3d-depth">
                Trusted by Leading Organizations
              </h2>
              <p className="text-sm text-[#687187] mt-1">
                60+ regular industrial clients across 20+ countries.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#020d26] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md">
              <Award className="w-4 h-4 text-[#ff5e14]" />
              ISO 9001 Quality Certified
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {CLIENT_LOGOS.map((client, idx) => (
              <Reveal key={client.name} variant="zoom-in" delay={(idx % 6) * 40}>
                <div className="h-22 bg-white rounded-2xl border border-[#e5eaf0] flex items-center justify-center p-3 card-classic hover:-translate-y-1 hover:border-[#ff5e14]/45 transition-all">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="max-h-12 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="fade-up" className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#ff5e14] hover:bg-[#e04700] text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-[#ff5e14]/25 transition-all"
            >
              Partner With Crystal TCS
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </SpotlightSurface>
    </div>
  );
}
