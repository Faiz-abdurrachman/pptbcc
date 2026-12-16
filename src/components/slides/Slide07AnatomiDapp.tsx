"use client";

import React from "react";
import { motion } from "framer-motion";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide07AnatomiDapp() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Wujud Aplikasi Web3"
        title="Anatomi Aplikasi Web3 (dApp)"
        subtitle="Tampilannya tetap web biasa yang anak Informatika kenal. Bedanya hanya di tempat data pentingnya jalan."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-6 sm:p-8"
      >
        <svg
          viewBox="0 0 840 210"
          className="w-full h-auto"
          role="img"
          aria-label="Anatomi dApp Web3: Frontend HTML React Next.js terhubung ke Web3 Wallet lalu mengeksekusi Smart Contract di Blockchain"
        >
          {/* Box 1: Frontend */}
          <rect
            x="10"
            y="24"
            width="232"
            height="162"
            rx="22"
            fill="#FFFFFF"
            stroke="#BAE6FD"
            strokeWidth="2"
          />
          <rect x="28" y="42" width="128" height="24" rx="12" fill="#E0F2FE" />
          <text x="92" y="57.5" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            1. FRONTEND WEB
          </text>
          <text x="28" y="96" fill="#0F172A" fontSize="17" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">
            HTML / React / Next.js
          </text>
          <text x="28" y="120" fill="#475569" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            Tampilan tombol dan halaman
          </text>
          <text x="28" y="138" fill="#475569" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            sama persis seperti web biasa.
          </text>
          <text x="28" y="168" fill="#0284C7" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            TAHAP WEB3 APP
          </text>

          {/* Arrow 1 -> 2 */}
          <path d="M248 105 H302 M294 97 L302 105 L294 113" stroke="#0284C7" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="275" y="90" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            CONNECT
          </text>

          {/* Box 2: Wallet */}
          <rect
            x="308"
            y="24"
            width="220"
            height="162"
            rx="22"
            fill="#F0F9FF"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          <rect x="326" y="42" width="124" height="24" rx="12" fill="#0284C7" />
          <text x="388" y="57.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            2. WEB3 WALLET
          </text>
          <text x="326" y="96" fill="#0F172A" fontSize="17" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">
            MetaMask / Rabby
          </text>
          <text x="326" y="120" fill="#475569" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            Login tanpa email dan alat
          </text>
          <text x="326" y="138" fill="#475569" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            tanda tangan persetujuan.
          </text>
          <text x="326" y="168" fill="#059669" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            PRAKTEK HARI INI!
          </text>

          {/* Arrow 2 -> 3 */}
          <path d="M534 105 H588 M580 97 L588 105 L580 113" stroke="#0284C7" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="561" y="90" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            SIGN TX
          </text>

          {/* Box 3: Smart Contract */}
          <rect
            x="594"
            y="24"
            width="236"
            height="162"
            rx="22"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <rect x="612" y="42" width="152" height="24" rx="12" fill="#1E293B" />
          <text x="688" y="57.5" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            3. SMART CONTRACT
          </text>
          <text x="612" y="96" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">
            Solidity di Blockchain
          </text>
          <text x="612" y="120" fill="#94A3B8" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            Logika kode otomatis (Kas.sol)
          </text>
          <text x="612" y="138" fill="#94A3B8" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
            yang terbuka dan anti-edit.
          </text>
          <text x="612" y="168" fill="#34D399" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
            TAHAP SOLIDITY BERIKUTNYA
          </text>
        </svg>
      </motion.div>
    </div>
  );
}
