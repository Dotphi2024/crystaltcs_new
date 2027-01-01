import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  MapPin,
  Users,
  Gauge,
  CheckCircle2,
  Award,
  Cog,
  Cpu,
  Factory,
  PhoneCall,
  ExternalLink,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { InquiryForm } from "@/components/InquiryForm";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import {
  COMPANY_INFO,
  IMPACT_STATS,
  PRODUCT_FAMILIES,
  CAPABILITIES,
  INDUSTRIES,
  CLIENT_LOGOS,
  BLOG_ARTICLES,
  JOURNEY_TIMELINE,
} from "@/data/siteData";

const STAT_ICONS = [Globe2, MapPin, Users, Gauge];
const CAP_ICONS = [Cpu, Cog, Award];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Showcase */}
      <HeroSection />

      {/* 2. Global Impact Stats Bar */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <Reveal variant="fade-up" delay={50}>
          <Card3D intensity={2.5}>
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-[0_24px_55px_-15px_rgba(2,13,38,0.16)] border border-[#e5eaf0] p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="lg:max-w-xs">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#ff5e14]">
                    Global Footprint
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#0a1628] mt-1 text-3d-depth">
                    Currently operating satisfactorily across
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8 flex-1">
                  {IMPACT_STATS.map((stat, idx) => {
                    const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                    return (
                      <Reveal
                        key={stat.label}
                        variant="fade-up"
                        delay={100 + idx * 80}
                        className="flex items-start gap-3.5 border-l-2 border-[#ff5e14]/25 pl-4"
                      >
                        <div className="w-10 h-10 rounded-2xl bg-[#fff3ec] text-[#ff5e14] flex items-center justify-center shrink-0 shadow-sm border border-[#ff5e14]/15">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#0a1628] leading-none text-3d-depth">
                            {stat.value}
                          </div>
                          <div className="text-sm font-semibold text-[#0a1628] mt-1">
                            {stat.label}
                          </div>
                          <div className="text-xs text-[#687187]">{stat.sub}</div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card3D>
        </Reveal>
      </section>

      {/* 3. About Crystal TCS */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal variant="fade-left" className="lg:col-span-6 relative">
              <Card3D intensity={4}>
                <div className="relative rounded-3xl overflow-hidden image-3d-frame border border-[#e5eaf0] bg-white group">
                  <img
                    src="/assets/images/Ballast-Eductor-h-b.jpg"
                    alt="Crystal TCS Ejector Engineering"
                    className="w-full h-[400px] sm:h-[460px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020d26]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/70">
                    <div>
                      <div className="font-mono-tech text-2xl font-bold text-[#ff5e14]">
                        10+ Years
                      </div>
                      <div className="text-xs font-semibold text-[#0a1628]">
                        Of Engineering Excellence Since 2012
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#020d26] text-white text-xs font-semibold shadow-md">
                      <Award className="w-4 h-4 text-[#ff5e14]" />
                      ISO 9001
                    </div>
                  </div>
                </div>
              </Card3D>
            </Reveal>

            <Reveal variant="fade-right" delay={120} className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20 shadow-xs">
                  About Crystal TCS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1628] mt-3 leading-tight text-3d-depth">
                  {COMPANY_INFO.tagline}
                </h2>
              </div>

              <p className="text-base text-[#4a5568] leading-relaxed">
                {COMPANY_INFO.description}
              </p>

              <p className="text-base text-[#4a5568] leading-relaxed">
                {COMPANY_INFO.extendedDescription}
              </p>

              {/* Mini Timeline Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                {JOURNEY_TIMELINE.map((step, idx) => (
                  <Reveal key={step.year} variant="zoom-in" delay={150 + idx * 60}>
                    <Card3D intensity={6}>
                      <div className="rounded-2xl bg-white border border-[#e5eaf0] p-3 text-center card-classic hover:border-[#ff5e14]/50 transition-all h-full">
                        <div className="font-mono-tech text-sm font-bold text-[#ff5e14]">
                          {step.year}
                        </div>
                        <div className="text-[11px] font-medium text-[#0a1628] mt-1 line-clamp-2">
                          {step.title}
                        </div>
                      </div>
                    </Card3D>
                  </Reveal>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#020d26] hover:bg-[#0b1a38] text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-lg shadow-[#020d26]/20 transition-all"
                >
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] transition-colors"
                >
                  Speak with an Engineer
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </SpotlightSurface>

      {/* 4. Our Products */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-grid border-y border-[#e5eaf0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20 shadow-xs">
                Engineered Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1628] mt-3 text-3d-depth">
                Our Products
              </h2>
              <p className="text-[#4a5568] mt-2 text-base">
                Precision-engineered fluid handling equipment designed from first principles for reliability, zero moving parts, and optimal industrial performance.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] shrink-0"
            >
              View Complete Product Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCT_FAMILIES.map((product, idx) => (
              <Reveal key={product.id} variant="fade-up" delay={idx * 80} className="flex">
                <Card3D className="w-full" intensity={5}>
                  <Link
                    href={product.href}
                    className="group w-full h-full bg-white rounded-3xl border border-[#e5eaf0] overflow-hidden card-classic hover:border-[#ff5e14]/45 transition-all duration-300 flex flex-col p-3"
                  >
                    <div className="relative h-56 overflow-hidden rounded-2xl bg-slate-100 image-3d-frame">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 right-3 bg-[#020d26]/90 backdrop-blur-sm text-white font-mono-tech text-[11px] font-semibold px-3 py-1 rounded-xl shadow-md">
                        {product.items.length}{" "}
                        {product.items.length === 1 ? "System" : "Variants"}
                      </div>
                    </div>
                    <div className="p-4 pt-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#0a1628] group-hover:text-[#ff5e14] transition-colors text-3d-depth">
                          {product.name}
                        </h3>
                        <p className="text-sm text-[#4a5568] mt-2 leading-relaxed">
                          {product.shortDesc}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#eff3f6] flex items-center justify-between text-sm font-semibold text-[#ff5e14]">
                        <span>Explore Specifications</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </Card3D>
              </Reveal>
            ))}

            {/* Custom Engineering Card */}
            <Reveal variant="fade-up" delay={PRODUCT_FAMILIES.length * 80} className="flex">
              <Card3D className="w-full" intensity={5}>
                <div className="w-full h-full bg-gradient-to-br from-[#020d26] to-[#0b1a38] rounded-3xl p-7 text-white flex flex-col justify-between shadow-[0_24px_55px_-15px_rgba(2,13,38,0.4)] border border-white/10">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#ff5e14]/20 border border-[#ff5e14]/40 flex items-center justify-center text-[#ff5e14] shadow-inner">
                      <Factory className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold">Need a Custom Ejector System?</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Share your motive fluid, suction load, pressure, and temperature parameters. Our engineers size and manufacture bespoke systems to your exact process curve.
                    </p>
                  </div>
                  <div className="pt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#ff5e14] hover:bg-[#e04700] text-white font-semibold py-3 px-5 rounded-xl shadow-lg shadow-[#ff5e14]/30 transition-all"
                    >
                      Request Custom Sizing
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Card3D>
            </Reveal>
          </div>
        </div>
      </SpotlightSurface>

      {/* 5. Our Capabilities */}
      <SpotlightSurface dark className="py-20 sm:py-24 bg-texture-dark-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Engineering Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">
              Our Capabilities
            </h2>
            <p className="text-slate-300 mt-3 text-base">
              Built on first-principles fluid dynamics, precision in-house manufacturing of critical internals, and annually audited ISO 9001 quality assurance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = CAP_ICONS[idx % CAP_ICONS.length];
              return (
                <Reveal key={cap.id} variant="fade-up" delay={idx * 100} className="flex">
                  <Card3D className="w-full" intensity={4}>
                    <div className="w-full h-full bg-[#0b1a38]/90 backdrop-blur-md rounded-3xl border border-white/15 overflow-hidden flex flex-col hover:border-[#ff5e14]/55 shadow-[0_24px_50px_-15px_rgba(0,0,0,0.5)] transition-all duration-300 p-3">
                      <div className="relative h-52 overflow-hidden rounded-2xl bg-white/5 group">
                        <img
                          src={cap.image}
                          alt={cap.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a38]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 w-11 h-11 rounded-2xl bg-[#ff5e14] text-white flex items-center justify-center shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                        {cap.id === "quality" && (
                          <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg border border-white/60">
                            <Award className="w-4 h-4 text-[#ff5e14]" />
                            <div className="leading-tight">
                              <div className="font-mono-tech text-[11px] font-extrabold text-[#0a1628]">
                                ISO 9001
                              </div>
                              <div className="text-[9px] font-semibold uppercase tracking-wider text-[#ff5e14]">
                                Certified
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-4 pt-5 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-3">
                          <h3 className="text-xl font-bold text-white">{cap.title}</h3>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {cap.description}
                          </p>
                          <ul className="space-y-2 pt-2">
                            {cap.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-slate-300"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#ff5e14] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          href={cap.href}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff8147] hover:text-[#ff5e14] transition-colors pt-2"
                        >
                          Read More
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </Card3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </SpotlightSurface>

      {/* 6. Industries / Applications */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-diagonal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20 shadow-xs">
                Sector Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1628] mt-3 text-3d-depth">
                Industries &amp; Applications
              </h2>
              <p className="text-[#4a5568] mt-2 text-base">
                Our products cater to multiple critical applications across 10+ major industrial sectors worldwide.
              </p>
            </div>
            <Link
              href="/applications"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] shrink-0"
            >
              Explore All Applications
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INDUSTRIES.map((industry, index) => (
              <Reveal key={industry.slug} variant="fade-up" delay={index * 45} className="flex">
                <Card3D className="w-full" intensity={6}>
                  <Link
                    href={`/applications#${industry.slug}`}
                    className="group w-full h-full rounded-3xl bg-white/95 hover:bg-white border border-[#e5eaf0] hover:border-[#ff5e14]/50 card-classic p-5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono-tech text-xs font-bold text-[#ff5e14] bg-[#fff3ec] px-2.5 py-1 rounded-lg border border-[#ff5e14]/15">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-bold text-[#0a1628] group-hover:text-[#ff5e14] mt-3 transition-colors text-3d-depth">
                        {industry.name}
                      </h3>
                      <p className="text-xs text-[#687187] mt-2 leading-relaxed line-clamp-3">
                        {industry.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#0a1628] group-hover:text-[#ff5e14]">
                      Learn more
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Card3D>
              </Reveal>
            ))}
          </div>
        </div>
      </SpotlightSurface>

      {/* 7. Our Clients */}
      <SpotlightSurface className="py-16 sm:py-20 bg-texture-dots border-y border-[#e5eaf0]">
        <Reveal variant="fade-up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20 shadow-xs">
            Trusted Worldwide
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] mt-3 text-3d-depth">
            Our Clients
          </h2>
          <p className="text-sm text-[#687187] mt-1">
            Partnering with global leaders in energy, chemicals, shipbuilding, power, and water infrastructure.
          </p>
        </Reveal>

        <div className="relative overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 py-2">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, i) => (
              <div
                key={`${client.name}-${i}`}
                className="w-44 h-24 bg-white rounded-2xl border border-[#e5eaf0] flex items-center justify-center p-4 shrink-0 card-classic hover:-translate-y-1 hover:border-[#ff5e14]/45 transition-all"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  title={client.name}
                  className="max-h-14 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </SpotlightSurface>

      {/* 8. Technical Blogs */}
      <SpotlightSurface className="py-20 sm:py-24 bg-texture-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff5e14] bg-[#fff3ec] px-3.5 py-1.5 rounded-full border border-[#ff5e14]/20 shadow-xs">
                Knowledge Center
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a1628] mt-3 text-3d-depth">
                Recent Technical Blogs
              </h2>
              <p className="text-[#4a5568] mt-2 text-base">
                Engineering insights on ejector selection, process vacuum, flare gas recovery, and tank agitation.
              </p>
            </div>
            <a
              href="https://www.crystaltcs.com/blog/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] shrink-0"
            >
              View All Posts
              <ExternalLink className="w-4 h-4" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOG_ARTICLES.map((post, idx) => (
              <Reveal key={post.title} variant="fade-up" delay={idx * 75} className="flex">
                <Card3D className="w-full" intensity={5}>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full h-full bg-white rounded-3xl border border-[#e5eaf0] overflow-hidden card-classic hover:border-[#ff5e14]/45 transition-all duration-300 flex flex-col p-3"
                  >
                    <div className="relative h-48 overflow-hidden rounded-2xl bg-slate-100 image-3d-frame">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 bg-[#020d26]/90 text-white text-[11px] font-semibold px-3 py-1 rounded-xl shadow-md">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-4 pt-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="text-base font-bold text-[#0a1628] group-hover:text-[#ff5e14] transition-colors leading-snug text-3d-depth">
                          {post.title}
                        </h3>
                        <p className="text-xs text-[#687187] mt-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#ff5e14]">
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </a>
                </Card3D>
              </Reveal>
            ))}
          </div>
        </div>
      </SpotlightSurface>

      {/* 9. Call Back / Contact Section */}
      <SpotlightSurface className="py-20 bg-texture-diagonal border-t border-[#e5eaf0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="zoom-in">
            <Card3D intensity={2}>
              <div className="bg-white rounded-3xl shadow-[0_28px_65px_-15px_rgba(2,13,38,0.18)] border border-[#e5eaf0] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[320px] bg-[#020d26] text-white p-8 sm:p-10 flex flex-col justify-between">
                  <img
                    src="/assets/images/CONTACT-US-P-1.jpg"
                    alt="Contact Crystal TCS"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                  />
                  <div className="relative space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff5e14] text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                      <PhoneCall className="w-3.5 h-3.5" />
                      Call We Back
                    </div>
                    <h2 className="text-3xl font-extrabold leading-tight">
                      Contact Us for Any Engineering Query
                    </h2>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      With 500+ ejectors operating globally across 20+ countries, our team is ready to support your plant requirements.
                    </p>
                  </div>
                  <div className="relative pt-8 space-y-2 text-sm">
                    <div className="font-mono-tech text-lg font-bold text-[#ff8147]">
                      {COMPANY_INFO.phone}
                    </div>
                    <div className="text-slate-200">{COMPANY_INFO.email}</div>
                    <div className="text-xs text-slate-300">{COMPANY_INFO.officeHours}</div>
                  </div>
                </div>

                <div className="lg:col-span-7 p-8 sm:p-10">
                  <h3 className="text-xl font-bold text-[#0a1628] mb-2 text-3d-depth">
                    Send Us a Message
                  </h3>
                  <p className="text-sm text-[#687187] mb-6">
                    You can contact us if you have any query. Fill out the form below and we will respond promptly.
                  </p>
                  <InquiryForm />
                </div>
              </div>
            </Card3D>
          </Reveal>
        </div>
      </SpotlightSurface>
    </div>
  );
}
