"use client";

import React, { useRef, useState } from "react";

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function Card3D({
  children,
  className = "",
  intensity = 5,
}: Card3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
    hovering: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * intensity * 2;
    const rotateX = (0.5 - py) * intensity * 2;
    setStyle({
      rotateX,
      rotateY,
      glowX: px * 100,
      glowY: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      rotateX: 0,
      rotateY: 0,
      glowX: 50,
      glowY: 50,
      hovering: false,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1100px",
      }}
      className={`h-full ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${style.rotateX}deg) rotateY(${style.rotateY}deg) translateZ(${
            style.hovering ? "8px" : "0px"
          })`,
          transformStyle: "preserve-3d",
          transition: style.hovering
            ? "transform 120ms ease-out, box-shadow 250ms ease"
            : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 450ms ease",
        }}
        className="relative h-full rounded-3xl"
      >
        {/* Subtle 3D Pointer Specular Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl z-20 transition-opacity duration-300"
          style={{
            opacity: style.hovering ? 1 : 0,
            background: `radial-gradient(340px circle at ${style.glowX}% ${style.glowY}%, rgba(255, 255, 255, 0.22), rgba(255, 94, 20, 0.06) 45%, transparent 75%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
