"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { HERO_SLIDES } from "@/data/siteData";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative bg-[#020d26] overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020d26]/75 via-[#020d26]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020d26]/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div key={current.id} className="max-w-3xl space-y-6 animate-hero-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#020d26]/65 border border-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-[#ff8147]">
            <ShieldCheck className="w-4 h-4 text-[#ff5e14]" />
            <span>{current.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-[0_2px_10px_rgba(2,13,38,0.65)]">
            {current.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl drop-shadow-[0_1px_6px_rgba(2,13,38,0.7)]">
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={current.href}
              className="inline-flex items-center gap-2 bg-[#ff5e14] hover:bg-[#e04700] text-white font-semibold px-6 py-3.5 rounded-lg shadow-lg shadow-[#ff5e14]/25 transition-all"
            >
              Read More
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-lg backdrop-blur-sm transition-all"
            >
              Request Technical Quote
            </Link>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-8 bg-[#ff5e14]"
                    : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
            <span className="ml-3 font-mono-tech text-xs text-slate-400">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="p-2 rounded-lg bg-white/10 hover:bg-[#ff5e14] text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="p-2 rounded-lg bg-white/10 hover:bg-[#ff5e14] text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
