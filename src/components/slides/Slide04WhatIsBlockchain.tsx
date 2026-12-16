"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, Vote, GraduationCap, Route, Coins } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CAMPUS_CASES = [
  {
    id: "kas",
    label: "Kas Kelas",
    cargoLabel: "KAS KELAS",
    icon: Wallet,
    detail:
      "Tiap setoran iuran tercatat terbuka. Bendahara tidak bisa mengubah angka saldo diam-diam.",
  },
  {
    id: "voting",
    label: "Voting BEM",
    cargoLabel: "VOTING BEM",
    icon: Vote,
    detail:
      "Setiap suara terkunci di buku kas bersama. Tidak ada satu admin panitia yang bisa mengubah hasil.",
  },
  {
    id: "ijazah",
    label: "Ijazah UNU",
    cargoLabel: "IJAZAH UNU",
    icon: GraduationCap,
    detail:
      "Sidik jari ijazah tersimpan permanen. Perusahaan tinggal cek keasliannya dalam hitungan detik.",
  },
] as const;

export function Slide04WhatIsBlockchain() {
  const [activeCase, setActiveCase] = useState<string>(CAMPUS_CASES[0].id);
  const current =
    CAMPUS_CASES.find((u) => u.id === activeCase) ?? CAMPUS_CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Fondasi Web3"
        title="Apa Itu Blockchain vs. Crypto?"
        subtitle="Blockchain adalah buku kas bersama tanpa 1 bos. Crypto hanya kendaraan dan ongkos tolnya."
      />

      {/* Architectural Toll Highway SVG Visual */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 660 222"
              className="w-full h-auto"
              role="img"
              aria-label="Analogi Jalan Tol: Blockchain sebagai infrastruktur jalan tol 24/7, Crypto sebagai mobil dan ongkos tol, serta truk muatan data kampus"
            >
              <defs>
                <linearGradient id="hwDeck4" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="50%" stopColor="#CBEAFE" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id="sedan4" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              <line x1="20" y1="198" x2="640" y2="198" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />

              {[72, 168, 492, 588].map((x) => (
                <rect key={x} x={x - 10} y="160" width="20" height="38" rx="5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
              ))}

              <rect x="16" y="130" width="628" height="24" rx="10" fill="url(#hwDeck4)" stroke="#0284C7" strokeWidth="1.8" />
              <rect x="24" y="154" width="612" height="8" rx="4" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.3" />
              <line x1="36" y1="142" x2="624" y2="142" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="12 10" strokeLinecap="round" />

              {/* Toll Gate */}
              <rect x="484" y="50" width="10" height="82" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="556" y="70" width="54" height="62" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="564" y="80" width="38" height="22" rx="5" fill="#E0F2FE" stroke="#7DD3FC" />
              <text x="583" y="120" textAnchor="middle" fill="#0284C7" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">GAS FEE</text>
              <line x1="494" y1="112" x2="540" y2="78" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
              <rect x="466" y="24" width="160" height="30" rx="15" fill="#0F172A" />
              <text x="546" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">GERBANG TARIF TOL</text>

              {/* Vehicle 1: Crypto */}
              <motion.g animate={{ x: [0, 10, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}>
                <rect x="56" y="42" width="94" height="20" rx="10" fill="#E0F2FE" stroke="#7DD3FC" />
                <text x="103" y="55.5" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">KOIN KRIPTO</text>
                <path d="M42 124 C42 110, 48 102, 62 100 L76 82 C82 75, 90 72, 102 72 L128 72 C138 72, 146 77, 152 88 L160 100 L172 102 C181 104, 186 110, 186 119 L186 124 C186 129, 182 132, 176 132 L50 132 C45 132, 42 129, 42 124 Z" fill="url(#sedan4)" />
                <path d="M81 98 L90 81 C93 78, 97 77, 103 77 L114 77 L114 98 Z" fill="rgba(255,255,255,0.88)" />
                <path d="M119 77 L127 77 C134 77, 139 80, 144 88 L150 98 L119 98 Z" fill="rgba(255,255,255,0.88)" />
                <text x="114" y="119" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BTC / ETH</text>
                <circle cx="74" cy="132" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="154" cy="132" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
              </motion.g>

              {/* Vehicle 2: Campus Cargo */}
              <motion.g animate={{ x: [0, 12, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
                <rect x="246" y="42" width="116" height="20" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
                <text x="304" y="55.5" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">APLIKASI WEB3</text>
                <rect x="222" y="72" width="112" height="60" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="224" y="74" width="108" height="11" rx="6" fill="#E0F2FE" />
                <path d="M334 86 L358 86 C365 86, 370 90, 374 99 L382 110 C384 113, 385 116, 385 121 L385 126 C385 130, 382 132, 378 132 L334 132 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
                <path d="M342 92 L357 92 C362 92, 366 95, 369 102 L373 109 L342 109 Z" fill="#BAE6FD" />
                <text x="278" y="108" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">{current.cargoLabel}</text>
                <text x="278" y="121" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">TERCATAT AMAN</text>
                <circle cx="258" cy="132" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="358" cy="132" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
              </motion.g>

              <rect x="196" y="172" width="268" height="28" rx="14" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
              <text x="330" y="190" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BLOCKCHAIN: JALAN TOL (24/7)</text>
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="liquid-glass-azure rounded-[20px] p-4">
              <div className="flex items-center gap-2 mb-1">
                <Route className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Blockchain = Jalan Tol
                </span>
              </div>
              <p className="text-[14.5px] text-[#0F172A] font-medium leading-snug">
                Infrastruktur database bersama yang menyala 24/7 tanpa 1 pemilik.
              </p>
            </div>

            <div className="liquid-glass-subtle rounded-[20px] p-4">
              <div className="flex items-center gap-2 mb-1">
                <Coins className="w-4 h-4 text-[#0F172A]" strokeWidth={1.6} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Crypto = Mobil &amp; Tarif Tol
                </span>
              </div>
              <p className="text-[14.5px] text-[#475569] leading-snug">
                Upah bagi komputer penjaga agar jalan tol tetap aman dan jalan.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Campus Cases */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex flex-col sm:flex-row sm:items-center gap-3.5"
      >
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {CAMPUS_CASES.map((item) => {
            const Icon = item.icon;
            const selected = item.id === activeCase;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveCase(item.id)}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className={`relative rounded-full px-4 py-2 text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  selected
                    ? "text-white"
                    : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="what-campus-case-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#0284C7] shadow-[0_8px_20px_-6px_rgba(2,132,199,0.5)]"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" strokeWidth={1.5} />
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex-1 liquid-glass-subtle rounded-[18px] px-4 py-3 min-h-[52px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="text-[14.5px] text-[#0F172A] font-medium leading-snug"
            >
              {current.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
