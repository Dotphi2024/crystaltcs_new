"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in" | "fade";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const VARIANT_HIDDEN: Record<RevealVariant, string> = {
  "fade-up": "opacity-0 translate-y-7",
  "fade-left": "opacity-0 -translate-x-7",
  "fade-right": "opacity-0 translate-x-7",
  "zoom-in": "opacity-0 scale-95",
  fade: "opacity-0",
};

const VARIANT_VISIBLE: Record<RevealVariant, string> = {
  "fade-up": "opacity-100 translate-y-0",
  "fade-left": "opacity-100 translate-x-0",
  "fade-right": "opacity-100 translate-x-0",
  "zoom-in": "opacity-100 scale-100",
  fade: "opacity-100",
};

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? VARIANT_VISIBLE[variant] : VARIANT_HIDDEN[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
