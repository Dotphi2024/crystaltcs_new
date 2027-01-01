"use client";

import React, { useRef, useState } from "react";

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function SpotlightSurface({
  children,
  className = "",
  dark = false,
}: SpotlightSurfaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: -999, y: -999, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Interactive Mouse-Follow Light Color Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: dark
            ? `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(255, 94, 20, 0.16), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`
            : `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(255, 94, 20, 0.11), rgba(59, 130, 246, 0.07) 42%, transparent 72%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
