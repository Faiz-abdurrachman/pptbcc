"use client";

import React from "react";
import { motion } from "framer-motion";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const MILESTONES = [
  {
    badge: "TAHAP 01",
    title: "Kickoff",
    desc: "Kenalan & cek alat",
    x: 92,
    y: 248,
    labelAbove: true,
    active: true,
  },
  {
    badge: "TAHAP 02",
    title: "Pondasi",
    desc: "Mesin & wallet testnet",
    x: 248,
    y: 218,
    labelAbove: false,
    active: false,
  },
  {
    badge: "TAHAP 03",
    title: "Solidity",
    desc: "Ngoding Smart Contract",
    x: 410,
    y: 186,
    labelAbove: true,
    active: false,
  },
  {
    badge: "TAHAP 04",
    title: "Web3 App",
    desc: "Connect Wallet ke web",
    x: 572,
    y: 156,
    labelAbove: false,
    active: false,
  },
  {
    badge: "TAHAP 05",
    title: "Showcase",
    desc: "Pamer karya & GitHub",
    x: 728,
    y: 126,
    labelAbove: true,
    active: false,
    final: true,
  },
] as const;

export function KickoffSlide04CurriculumMap() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Kurikulum"
        title="Jalur Belajar dari Nol"
        subtitle="Naik tangga pelan-pelan dari pengenalan sampai bisa bikin mini project sendiri."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-4 sm:p-6"
      >
        <svg
          viewBox="0 0 820 352"
          className="w-full h-auto"
          role="img"
          aria-label="Peta jalur belajar menanjak dari Kickoff, Pondasi, Solidity, Web3 App, sampai Showcase karya"
        >
          <defs>
            <linearGradient id="roadGlow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="areaWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F2F7FC" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft Mountain Wash */}
          <path
            d="M 48 258 L 772 118 L 772 325 L 48 325 Z"
            fill="url(#areaWash)"
          />

          {/* Halo Path */}
          <path
            d="M 48 258 Q 220 226, 410 186 T 772 118"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Main Ascending Path */}
          <path
            d="M 48 258 Q 220 226, 410 186 T 772 118"
            fill="none"
            stroke="url(#roadGlow)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Staggered Milestones */}
          {MILESTONES.map((m) => {
            const cardY = m.labelAbove ? m.y - 118 : m.y + 32;
            const stemEndY = m.labelAbove ? cardY + 88 : cardY;
            const isFinal = "final" in m && m.final;
            return (
              <g key={m.badge}>
                <line
                  x1={m.x}
                  y1={m.y}
                  x2={m.x}
                  y2={stemEndY}
                  stroke={m.active ? "#0284C7" : "#7DD3FC"}
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                <circle
                  cx={m.x}
                  cy={m.y}
                  r={m.active ? "12" : "9.5"}
                  fill={m.active ? "#0284C7" : "#FFFFFF"}
                  stroke={isFinal ? "#059669" : "#0284C7"}
                  strokeWidth="3"
                />
                {m.active && <circle cx={m.x} cy={m.y} r="4.5" fill="#FFFFFF" />}

                <rect
                  x={m.x - 76}
                  y={cardY}
                  width="152"
                  height="88"
                  rx="16"
                  fill={m.active ? "#0284C7" : "#FFFFFF"}
                  stroke={
                    m.active ? "#0284C7" : isFinal ? "#6EE7B7" : "#BAE6FD"
                  }
                  strokeWidth="1.8"
                />

                <rect
                  x={m.x - 62}
                  y={cardY + 12}
                  width="68"
                  height="19"
                  rx="9.5"
                  fill={
                    m.active ? "#FFFFFF" : isFinal ? "#ECFDF5" : "#E0F2FE"
                  }
                />
                <text
                  x={m.x - 28}
                  y={cardY + 24.5}
                  textAnchor="middle"
                  fill={
                    m.active ? "#0284C7" : isFinal ? "#059669" : "#0284C7"
                  }
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {m.badge}
                </text>

                <text
                  x={m.x - 62}
                  y={cardY + 51}
                  fill={m.active ? "#FFFFFF" : "#0F172A"}
                  fontSize="15.5"
                  fontWeight="800"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {m.title}
                </text>

                <text
                  x={m.x - 62}
                  y={cardY + 71}
                  fill={m.active ? "#E0F2FE" : "#475569"}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {m.desc}
                </text>
              </g>
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
}
