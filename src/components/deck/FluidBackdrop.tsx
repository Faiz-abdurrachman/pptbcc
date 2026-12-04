"use client";

import React from "react";

export function FluidBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#F2F7FC]"
    >
      {/* Subtle architectural sky gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 12% 8%, rgba(224, 242, 254, 0.92) 0%, rgba(242, 247, 252, 0.4) 55%, rgba(219, 234, 254, 0.65) 100%)",
        }}
      />

      {/* Organic drifting caustic light mesh 1 — Sky Blue */}
      <div
        className="animate-caustic-a absolute -top-[18%] -left-[10%] w-[64vw] h-[64vw] max-w-[820px] max-h-[820px] rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle at 42% 42%, rgba(186, 230, 253, 0.92) 0%, rgba(125, 211, 252, 0.36) 44%, rgba(186, 230, 253, 0) 74%)",
          filter: "blur(56px)",
        }}
      />

      {/* Organic drifting caustic light mesh 2 — Glacial Cyan & Periwinkle */}
      <div
        className="animate-caustic-b absolute -bottom-[22%] -right-[10%] w-[70vw] h-[70vw] max-w-[920px] max-h-[920px] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle at 55% 50%, rgba(219, 234, 254, 0.95) 0%, rgba(186, 230, 253, 0.5) 42%, rgba(224, 242, 254, 0) 72%)",
          filter: "blur(64px)",
        }}
      />

      {/* Organic drifting caustic light mesh 3 — Specular Azure Ribbon */}
      <div
        className="animate-caustic-c absolute top-[26%] left-[38%] w-[46vw] h-[38vw] max-w-[640px] max-h-[520px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(14, 165, 233, 0.22) 0%, rgba(224, 242, 254, 0.55) 48%, rgba(255, 255, 255, 0) 78%)",
          filter: "blur(52px)",
        }}
      />

      {/* Subtle architectural dot/grid refraction anchor (gives glass something crisp to bend) */}
      <div
        className="absolute inset-0 opacity-[0.34]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(2, 132, 199, 0.14) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Subtle inline SVG film-grain texture (2.5% opacity) for optical glass depth */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.028] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="glacial-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#glacial-film-grain)" />
      </svg>
    </div>
  );
}
