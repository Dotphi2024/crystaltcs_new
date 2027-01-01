import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import { INDUSTRIES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Industries & Applications",
  description:
    "Industrial applications of Crystal TCS Ejector Systems, Jet Mixers, Loop Reactors, and Spray Nozzles across 10+ sectors.",
};

export default function ApplicationsPage() {
  return (
    <div className="bg-white">
      <SpotlightSurface dark className="bg-texture-dark-grid text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 animate-hero-in">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Industrial Applications
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Serving 10+ Core Industrial Sectors Worldwide
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              From offshore oil &amp; gas platforms and chemical refineries to shipbuilding and municipal water treatment, Crystal TCS systems operate across 5 continents.
            </p>
          </div>
        </div>
      </SpotlightSurface>

      <SpotlightSurface className="py-16 sm:py-24 bg-texture-diagonal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.slug} variant="fade-up" delay={(idx % 4) * 60} className="flex">
                <Card3D className="w-full" intensity={4}>
                  <div
                    id={industry.slug}
                    className="scroll-mt-28 w-full h-full rounded-3xl border border-[#e5eaf0] bg-white/95 hover:bg-white p-7 card-classic hover:border-[#ff5e14]/50 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-xs font-bold text-[#ff5e14] bg-[#fff3ec] px-3 py-1 rounded-xl border border-[#ff5e14]/15">
                          SECTOR {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-[#f4f7fb] flex items-center justify-center text-[#687187]">
                          <Layers className="w-4 h-4" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-[#0a1628] text-3d-depth">
                        {industry.name}
                      </h2>
                      <p className="text-sm text-[#4a5568] leading-relaxed">
                        {industry.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#eff3f6]">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] group"
                      >
                        Discuss Your {industry.name} Application
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </Card3D>
              </Reveal>
            ))}
          </div>
        </div>
      </SpotlightSurface>
    </div>
  );
}
