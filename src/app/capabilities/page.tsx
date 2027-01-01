import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { Card3D } from "@/components/Card3D";
import { CAPABILITIES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Technology, Manufacturing & Quality",
  description:
    "Explore Crystal TCS first-principles technology, in-house precision manufacturing, and ISO 9001 quality management system.",
};

export default function CapabilitiesPage() {
  return (
    <div className="bg-white">
      <SpotlightSurface dark className="bg-texture-dark-grid text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 animate-hero-in">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ff8147] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              Engineering &amp; Quality
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Technology, Manufacturing &amp; ISO 9001 Quality
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Ejector and Spray Nozzle performance depends on exact internal geometry. We combine first-principles design, in-house machining of internals, and annual ISO 9001 audits.
            </p>
          </div>
        </div>
      </SpotlightSurface>

      <SpotlightSurface className="py-16 sm:py-24 bg-texture-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id} variant="fade-up" delay={idx * 80}>
              <Card3D intensity={3}>
                <div
                  id={cap.id}
                  className="scroll-mt-28 rounded-3xl border border-[#e5eaf0] bg-white/95 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center card-classic"
                >
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative rounded-3xl overflow-hidden bg-white border border-[#e5eaf0] image-3d-frame group">
                      <img
                        src={cap.image}
                        alt={cap.title}
                        className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {cap.id === "quality" && (
                        <div className="absolute bottom-4 right-4 flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-xl border border-[#e5eaf0]">
                          <div className="w-9 h-9 rounded-xl bg-[#ff5e14] text-white flex items-center justify-center shadow-sm">
                            <Award className="w-5 h-5" />
                          </div>
                          <div className="leading-tight">
                            <div className="font-mono-tech text-xs font-extrabold text-[#0a1628]">
                              ISO 9001
                            </div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#ff5e14]">
                              Certified QMS
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <span className="inline-block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#ff5e14] bg-[#fff3ec] px-3 py-1 rounded-full border border-[#ff5e14]/20">
                      Pillar 0{idx + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] text-3d-depth">
                      {cap.title}
                    </h2>
                    <p className="text-[#4a5568] leading-relaxed">{cap.description}</p>
                    <ul className="space-y-2.5 pt-2">
                      {cap.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-[#0a1628]">
                          <CheckCircle2 className="w-4 h-4 text-[#ff5e14] shrink-0 mt-1" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff5e14] hover:text-[#e04700] group"
                      >
                        Request Quality &amp; Technical Documentation
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Card3D>
            </Reveal>
          ))}
        </div>
      </SpotlightSurface>
    </div>
  );
}
