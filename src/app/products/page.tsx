import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import { PRODUCT_FAMILIES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Crystal TCS Ejectors, Jet Mixers / Tank Mixing Nozzles, Venturi Loop Reactors, Spray Nozzles, and Venturi-Meters.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <SpotlightSurface dark className="bg-texture-dark-grid text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 animate-hero-in">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Product Catalog
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Ejector Systems, Mixers, Reactors &amp; Spray Nozzles
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Every Crystal TCS system is engineered from first principles with in-house precision machining of critical internals for reliable industrial performance.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5 animate-hero-in">
            {PRODUCT_FAMILIES.map((family) => (
              <a
                key={family.id}
                href={`#${family.id}`}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-[#ff5e14] border border-white/15 text-xs sm:text-sm font-semibold text-white transition-all"
              >
                {family.name}
              </a>
            ))}
          </div>
        </div>
      </SpotlightSurface>

      <SpotlightSurface className="py-16 sm:py-24 bg-texture-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {PRODUCT_FAMILIES.map((family) => (
            <Reveal key={family.id} variant="fade-up">
              <div
                id={family.id}
                className="scroll-mt-28 rounded-3xl border border-[#e5eaf0] bg-white/90 backdrop-blur-sm p-6 sm:p-10 card-classic"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
                  <div className="lg:col-span-5">
                    <Card3D intensity={4}>
                      <div className="rounded-3xl overflow-hidden bg-white border border-[#e5eaf0] image-3d-frame group">
                        <img
                          src={family.image}
                          alt={family.name}
                          className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </Card3D>
                  </div>
                  <div className="lg:col-span-7 space-y-4">
                    <span className="inline-block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#ff5e14] bg-[#fff3ec] px-3 py-1 rounded-full border border-[#ff5e14]/20">
                      {family.items.length}{" "}
                      {family.items.length === 1 ? "Product Line" : "Specialized Models"}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] text-3d-depth">
                      {family.name}
                    </h2>
                    <p className="text-[#4a5568] leading-relaxed">{family.shortDesc}</p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-[#ff5e14] hover:bg-[#e04700] text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md shadow-[#ff5e14]/25 transition-all"
                    >
                      Request Datasheet &amp; Quote
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {family.items.map((item, idx) => (
                    <Reveal key={item.slug} variant="fade-up" delay={(idx % 6) * 40}>
                      <Card3D intensity={5}>
                        <div className="bg-[#f8fafd] hover:bg-white rounded-2xl border border-[#e5eaf0] hover:border-[#ff5e14]/45 p-5 card-classic transition-all h-full">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#ff5e14] shrink-0 mt-1" />
                            <div>
                              <h3 className="text-sm font-bold text-[#0a1628]">
                                {item.name}
                              </h3>
                              <p className="text-xs text-[#687187] mt-1 leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Card3D>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SpotlightSurface>
    </div>
  );
}
