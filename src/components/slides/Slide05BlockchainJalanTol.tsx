"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Vote, GraduationCap } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CASES = [
  {
    id: "kas",
    label: "Kas Kelas",
    cargo: "KAS KELAS",
    icon: Wallet,
    note: "Catatan iuran terbuka, bendahara tidak bisa mengubah saldo diam-diam.",
  },
  {
    id: "voting",
    label: "Voting BEM",
    cargo: "VOTING BEM",
    icon: Vote,
    note: "Suara terkunci permanen, tidak ada satu admin yang bisa memanipulasi hasil.",
  },
  {
    id: "ijazah",
    label: "Ijazah UNU",
    cargo: "IJAZAH UNU",
    icon: GraduationCap,
    note: "Keaslian ijazah bisa dicek perusahaan dalam hitungan detik.",
  },
] as const;

export function Slide05BlockchainJalanTol() {
  const [activeId, setActiveId] = useState<string>(CASES[0].id);
  const current = CASES.find((c) => c.id === activeId) ?? CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Fondasi Web3"
        title="Blockchain vs. Crypto: Analogi Jalan Tol"
        subtitle="Blockchain adalah jalan tolnya (menyala 24/7). Crypto cuma mobil dan uang tolnya."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-5 sm:p-6 mb-4"
      >
        <svg
          viewBox="0 0 760 218"
          className="w-full h-auto"
          role="img"
          aria-label="Diagram Jalan Tol: Blockchain sebagai jalan tol 24/7, Crypto sebagai mobil dan tarif tol, serta truk aplikasi kampus"
        >
          <defs>
            <linearGradient id="tolDeck" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#CBEAFE" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="tolCar" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>

          <line x1="20" y1="196" x2="740" y2="196" stroke="#BAE6FD" strokeWidth="1.5" />
          {[84, 210, 550, 676].map((x) => (
            <rect key={x} x={x - 10} y="156" width="20" height="40" rx="5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
          ))}

          <rect x="20" y="128" width="720" height="24" rx="10" fill="url(#tolDeck)" stroke="#0284C7" strokeWidth="1.8" />
          <line x1="40" y1="140" x2="720" y2="140" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="14 10" strokeLinecap="round" />

          {/* Toll Gate */}
          <rect x="554" y="48" width="10" height="82" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="630" y="68" width="58" height="62" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
          <rect x="640" y="78" width="38" height="22" rx="5" fill="#E0F2FE" stroke="#7DD3FC" />
          <text x="659" y="118" textAnchor="middle" fill="#0284C7" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">GAS FEE</text>
          <line x1="564" y1="110" x2="612" y2="76" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <rect x="536" y="22" width="168" height="30" rx="15" fill="#0F172A" />
          <text x="620" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">TARIF TOL JARINGAN</text>

          {/* Vehicle 1: Crypto */}
          <motion.g animate={{ x: [0, 10, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}>
            <rect x="80" y="40" width="96" height="20" rx="10" fill="#E0F2FE" stroke="#7DD3FC" />
            <text x="128" y="53.5" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">KOIN KRIPTO</text>
            <path d="M62 122 C62 108, 68 100, 82 98 L96 80 C102 73, 110 70, 122 70 L152 70 C162 70, 170 75, 176 86 L184 98 L196 100 C205 102, 210 108, 210 117 L210 122 C210 127, 206 130, 200 130 L70 130 C65 130, 62 127, 62 122 Z" fill="url(#tolCar)" />
            <path d="M101 96 L110 79 C113 76, 117 75, 123 75 L136 75 L136 96 Z" fill="rgba(255,255,255,0.88)" />
            <path d="M141 75 L151 75 C158 75, 163 78, 168 86 L174 96 L141 96 Z" fill="rgba(255,255,255,0.88)" />
            <text x="136" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">BTC / ETH</text>
            <circle cx="96" cy="130" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="178" cy="130" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
          </motion.g>

          {/* Vehicle 2: Campus Cargo Van */}
          <motion.g animate={{ x: [0, 12, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
            <rect x="298" y="40" width="120" height="20" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
            <text x="358" y="53.5" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">APLIKASI WEB3</text>
            <rect x="274" y="70" width="120" height="60" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="276" y="72" width="116" height="11" rx="5" fill="#E0F2FE" />
            <path d="M394 84 L418 84 C425 84, 430 88, 434 97 L442 108 C444 111, 445 114, 445 119 L445 124 C445 128, 442 130, 438 130 L394 130 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
            <path d="M402 90 L417 90 C422 90, 426 93, 429 100 L433 107 L402 107 Z" fill="#BAE6FD" />
            <text x="334" y="106" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">{current.cargo}</text>
            <text x="334" y="119" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">TERCATAT AMAN</text>
            <circle cx="312" cy="130" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="418" cy="130" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
          </motion.g>

          <rect x="240" y="168" width="280" height="28" rx="14" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
          <text x="380" y="186" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">BLOCKCHAIN: JALAN TOL (24/7)</text>
        </svg>
      </motion.div>

      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex flex-col sm:flex-row sm:items-center gap-3"
      >
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {CASES.map((item) => {
            const Icon = item.icon;
            const active = item.id === activeId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className={`relative rounded-full px-4 py-2 text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  active
                    ? "text-white"
                    : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="jalan-tol-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#0284C7] shadow-sm"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" strokeWidth={1.5} />
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex-1 liquid-glass-subtle rounded-[18px] px-4 py-3 min-h-[50px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.14 }}
              className="text-[14.5px] text-[#0F172A] font-medium"
            >
              {current.note}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
