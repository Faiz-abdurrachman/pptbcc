"use client";

import React from "react";
import { motion } from "framer-motion";
import { KeyRound } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide04Web3Own() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Babak Baru Internet"
        title="Web3: Baca, Tulis, dan Punya Sendiri"
        subtitle="Di Web3, akun dan aset digitalmu tidak menumpang di satu perusahaan, tapi kamu pegang sendiri."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[30px] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Focal Visual */}
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 460 190"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Web3: Wallet milik pengguna terhubung langsung ke jaringan terbuka tanpa satu admin pusat"
            >
              {/* User Wallet Card */}
              <rect
                x="14"
                y="34"
                width="162"
                height="122"
                rx="20"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="2.2"
              />
              <rect x="34" y="50" width="122" height="24" rx="12" fill="#0284C7" />
              <text
                x="95"
                y="65.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                WALLET KAMU
              </text>
              <text
                x="95"
                y="100"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="14"
                fontWeight="800"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Kunci Milik Sendiri
              </text>
              <text
                x="95"
                y="124"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0x71C7...976F
              </text>

              {/* Connecting Bridge */}
              <line
                x1="176"
                y1="95"
                x2="246"
                y2="95"
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              <rect
                x="184"
                y="68"
                width="56"
                height="18"
                rx="9"
                fill="#E0F2FE"
                stroke="#7DD3FC"
              />
              <text
                x="212"
                y="80"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="8"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                CONNECT
              </text>

              {/* Open Decentralized Network Mesh */}
              <g stroke="#0EA5E9" strokeWidth="2">
                <line x1="264" y1="95" x2="334" y2="38" />
                <line x1="264" y1="95" x2="334" y2="152" />
                <line x1="334" y1="38" x2="414" y2="95" />
                <line x1="334" y1="152" x2="414" y2="95" />
                <line x1="334" y1="38" x2="334" y2="152" strokeDasharray="4 4" />
                <line x1="264" y1="95" x2="414" y2="95" strokeDasharray="4 4" />
              </g>

              {[
                { x: 264, y: 95 },
                { x: 334, y: 38 },
                { x: 334, y: 152 },
                { x: 414, y: 95 },
              ].map((n, i) => (
                <g key={i}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="18"
                    fill="#FFFFFF"
                    stroke="#0284C7"
                    strokeWidth="2.2"
                  />
                  <circle cx={n.x} cy={n.y} r="6" fill="#0EA5E9" />
                </g>
              ))}

              <text
                x="338"
                y="184"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="10"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                JARINGAN TERBUKA (BLOCKCHAIN)
              </text>
            </svg>
          </div>

          {/* Right Single Big Idea */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#0284C7] px-3.5 py-1.5 rounded-full">
              <KeyRound className="w-3.5 h-3.5" strokeWidth={1.7} />
              Read-Write-Own
            </span>

            <h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#0F172A] leading-[1.15]">
              Satu Dompet, Banyak Aplikasi
            </h3>

            <p className="text-[16.5px] text-[#0F172A] leading-relaxed font-medium">
              Login cukup klik <strong>Connect Wallet</strong> tanpa daftar
              email berulang kali. Data dan aset pentingmu tersimpan di jaringan
              terbuka, bukan milik satu admin.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
