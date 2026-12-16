"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Wallet, Vote, GraduationCap, Route, Coins } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CAMPUS_CARGO = [
  { id: "kas", label: "Kas Kelas", cargo: "KAS KELAS", icon: Wallet },
  { id: "voting", label: "Voting BEM", cargo: "VOTING BEM", icon: Vote },
  { id: "ijazah", label: "Ijazah UNU", cargo: "IJAZAH UNU", icon: GraduationCap },
] as const;

export function Slide08SejarahJalanTol() {
  const [activeId, setActiveId] = useState<string>(CAMPUS_CARGO[0].id);
  const current =
    CAMPUS_CARGO.find((c) => c.id === activeId) ?? CAMPUS_CARGO[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Peta Besar 01"
        title="Sejarah Singkat & Analogi Jalan Tol"
        subtitle="Sekarang mesinnya sudah kebayang, ini asal-usulnya di dunia nyata dan bedanya dengan kripto."
      />

      {/* Top Row: Compact Chronological Evolution (2008 Bitcoin -> 2015 Ethereum) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-stretch mb-4"
      >
        <div className="lg:col-span-5 liquid-glass rounded-[24px] p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[11px] font-bold text-[#475569] bg-white/85 border border-white px-2.5 py-0.5 rounded-full">
                2008 / BITCOIN
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                Satoshi Nakamoto
              </span>
            </div>
            <h3 className="text-[19px] font-extrabold text-[#0F172A] leading-tight">
              Buku Kas Pertama (= Kalkulator)
            </h3>
            <p className="text-[13.5px] text-[#475569] leading-snug mt-1">
              Menjawab Krisis 2008: kirim nilai antar orang tanpa bank. Fokus
              satu tugas super aman.
            </p>
          </div>
          <svg viewBox="0 0 64 74" className="w-14 h-auto shrink-0" aria-hidden="true">
            <rect x="3" y="3" width="58" height="68" rx="11" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
            <rect x="10" y="11" width="44" height="16" rx="5" fill="#F1F5F9" stroke="#CBD5E1" />
            <text x="50" y="22.5" textAnchor="end" fill="#0F172A" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">+1 BTC</text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}-${c}`} x={10 + c * 15} y={33 + r * 11} width="11" height="7.5" rx="2.5" fill={r === 2 && c === 2 ? "#475569" : "#E2E8F0"} />
              ))
            )}
          </svg>
        </div>

        <div className="lg:col-span-1 flex lg:flex-col items-center justify-center">
          <div className="liquid-glass-azure h-9 w-9 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight
              className="w-4 h-4 text-[#0284C7] rotate-90 lg:rotate-0"
              strokeWidth={1.8}
            />
          </div>
        </div>

        <div className="lg:col-span-5 liquid-glass-azure rounded-[24px] p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[11px] font-bold text-white bg-[#0284C7] px-2.5 py-0.5 rounded-full">
                2015 / ETHEREUM
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                Vitalik Buterin
              </span>
            </div>
            <h3 className="text-[19px] font-extrabold text-[#0F172A] leading-tight">
              Smart Contract (= Smartphone)
            </h3>
            <p className="text-[13.5px] text-[#0F172A] leading-snug mt-1 font-medium">
              Upgrade buku kas agar bisa menjalankan kode program otomatis:
              Kas Kelas, Voting, Ijazah.
            </p>
          </div>
          <svg viewBox="0 0 64 74" className="w-14 h-auto shrink-0" aria-hidden="true">
            <rect x="7" y="3" width="50" height="68" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="24" y="8" width="16" height="2.8" rx="1.4" fill="#BAE6FD" />
            <rect x="13" y="16" width="16" height="16" rx="4.5" fill="#0284C7" />
            <rect x="35" y="16" width="16" height="16" rx="4.5" fill="#E0F2FE" stroke="#7DD3FC" />
            <rect x="13" y="37" width="16" height="16" rx="4.5" fill="#E0F2FE" stroke="#7DD3FC" />
            <rect x="35" y="37" width="16" height="16" rx="4.5" fill="#0EA5E9" />
            <rect x="21" y="62" width="22" height="2.8" rx="1.4" fill="#0284C7" opacity="0.45" />
          </svg>
        </div>
      </motion.div>

      {/* Bottom Stage: Compact Toll Highway Visual (Blockchain vs Crypto) */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 660 202"
              className="w-full h-auto"
              role="img"
              aria-label="Analogi Jalan Tol: Blockchain sebagai infrastruktur jalan tol 24/7, Crypto sebagai mobil dan ongkos tol, serta truk muatan data kampus"
            >
              <defs>
                <linearGradient id="hwDeck3" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="50%" stopColor="#CBEAFE" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id="carBlue3" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* Roadway */}
              <rect x="16" y="122" width="628" height="22" rx="9" fill="url(#hwDeck3)" stroke="#0284C7" strokeWidth="1.8" />
              <line x1="36" y1="133" x2="624" y2="133" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="12 10" strokeLinecap="round" />

              {/* Pillars */}
              {[72, 168, 492, 588].map((x) => (
                <rect key={x} x={x - 9} y="146" width="18" height="32" rx="4" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
              ))}

              {/* Toll Gate */}
              <rect x="484" y="46" width="10" height="78" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="556" y="64" width="54" height="60" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="564" y="74" width="38" height="20" rx="5" fill="#E0F2FE" stroke="#7DD3FC" />
              <text x="583" y="112" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">GAS FEE</text>
              <line x1="494" y1="106" x2="540" y2="74" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
              <rect x="466" y="20" width="160" height="28" rx="14" fill="#0F172A" />
              <text x="546" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">GERBANG TARIF TOL</text>

              {/* Vehicle 1: Crypto */}
              <motion.g animate={{ x: [0, 8, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}>
                <rect x="56" y="38" width="92" height="18" rx="9" fill="#E0F2FE" stroke="#7DD3FC" />
                <text x="102" y="50.5" textAnchor="middle" fill="#0284C7" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">KOIN KRIPTO</text>
                <path d="M42 116 C42 103, 48 96, 62 94 L76 76 C82 69, 90 66, 102 66 L128 66 C138 66, 146 71, 152 82 L160 94 L172 96 C181 98, 186 104, 186 112 L186 116 C186 121, 182 124, 176 124 L50 124 C45 124, 42 121, 42 116 Z" fill="url(#carBlue3)" />
                <path d="M81 92 L90 75 C93 72, 97 71, 103 71 L114 71 L114 92 Z" fill="rgba(255,255,255,0.88)" />
                <path d="M119 71 L127 71 C134 71, 139 74, 144 82 L150 92 L119 92 Z" fill="rgba(255,255,255,0.88)" />
                <text x="114" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BTC / ETH</text>
                <circle cx="74" cy="124" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.4" />
                <circle cx="154" cy="124" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.4" />
              </motion.g>

              {/* Vehicle 2: Dynamic Campus Cargo */}
              <motion.g animate={{ x: [0, 10, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}>
                <rect x="246" y="38" width="114" height="18" rx="9" fill="#FFFFFF" stroke="#BAE6FD" />
                <text x="303" y="50.5" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">DATA NON-KOIN</text>
                <rect x="222" y="66" width="112" height="58" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="224" y="68" width="108" height="10" rx="5" fill="#E0F2FE" />
                <path d="M334 80 L358 80 C365 80, 370 84, 374 93 L382 103 C384 106, 385 109, 385 114 L385 118 C385 122, 382 124, 378 124 L334 124 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
                <path d="M342 86 L357 86 C362 86, 366 89, 369 96 L373 102 L342 102 Z" fill="#BAE6FD" />
                <text x="278" y="101" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">{current.cargo}</text>
                <text x="278" y="114" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">TERCATAT AMAN</text>
                <circle cx="258" cy="124" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.4" />
                <circle cx="358" cy="124" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.4" />
              </motion.g>

              <rect x="196" y="158" width="268" height="26" rx="13" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
              <text x="330" y="175" textAnchor="middle" fill="#0284C7" fontSize="10.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BLOCKCHAIN: JALAN TOL (24/7)</text>
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#0F172A]">
                <Route className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={1.7} />
                <span>Blockchain = Infrastruktur Jalan Tol</span>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#475569]">
                <Coins className="w-4 h-4 text-[#0F172A] shrink-0" strokeWidth={1.7} />
                <span>Crypto = Mobil &amp; Uang Tol (Gas Fee)</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#0F172A]/[0.08]">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7] block mb-2">
                Ganti Muatan Non-Koin:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CAMPUS_CARGO.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === activeId;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      whileTap={{ scale: 0.97 }}
                      transition={AGAR_SPRING}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        active
                          ? "bg-[#0284C7] text-white shadow-sm"
                          : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
