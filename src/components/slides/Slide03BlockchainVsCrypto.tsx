"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Vote, HeartHandshake, Route, Coins } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const USE_CASES = [
  {
    id: "ijazah",
    label: "Ijazah Anti-Palsu",
    cargoLabel: "DATA IJAZAH",
    icon: GraduationCap,
    detail:
      "Sidik jari digital ijazah dicatat di blockchain. Perusahaan tinggal cek keasliannya dalam hitungan detik tanpa takut pemalsuan.",
  },
  {
    id: "voting",
    label: "Voting BEM Anti-Curang",
    cargoLabel: "VOTING BEM",
    icon: Vote,
    detail:
      "Tiap suara terkunci terbuka di jaringan. Tidak ada satu admin yang bisa mengubah hasil hitungan diam-diam.",
  },
  {
    id: "donasi",
    label: "Pelacakan Donasi Publik",
    cargoLabel: "DATA DONASI",
    icon: HeartHandshake,
    detail:
      "Aliran dana sosial tercatat dari donatur sampai penerima. Publik bisa langsung mengaudit transparansinya.",
  },
] as const;

export function Slide03BlockchainVsCrypto() {
  const [activeCase, setActiveCase] = useState<string>(USE_CASES[0].id);
  const current = USE_CASES.find((u) => u.id === activeCase) ?? USE_CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Analogi Jalan Tol"
        title="Blockchain vs. Cryptocurrency"
        subtitle="Crypto butuh blockchain untuk jalan, tapi blockchain bisa dipakai jauh di luar jual-beli koin."
      />

      {/* Custom Architectural Toll Highway SVG Visual */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Diagram Canvas */}
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 660 228"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Analogi Jalan Tol: Blockchain sebagai jalan tol, Crypto dan data aplikasi sebagai kendaraan yang melintas, serta Gas Fee sebagai gerbang tarif tol"
            >
              <defs>
                <linearGradient id="highwayDeck" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="50%" stopColor="#CBEAFE" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id="sedanBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
                <linearGradient id="pillarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
              </defs>

              {/* Soft sky horizon guide */}
              <line
                x1="20"
                y1="202"
                x2="640"
                y2="202"
                stroke="#BAE6FD"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Viaduct Support Pillars (clear wide center bay for label) */}
              {[72, 168, 492, 588].map((x) => (
                <g key={x}>
                  <rect
                    x={x - 10}
                    y="164"
                    width="20"
                    height="38"
                    rx="5"
                    fill="url(#pillarGrad)"
                    stroke="#7DD3FC"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={x}
                    y1="170"
                    x2={x}
                    y2="196"
                    stroke="#BAE6FD"
                    strokeWidth="1.8"
                  />
                </g>
              ))}

              {/* Highway Elevated Roadway (Blockchain Infrastructure) */}
              <rect
                x="16"
                y="134"
                width="628"
                height="24"
                rx="10"
                fill="url(#highwayDeck)"
                stroke="#0284C7"
                strokeWidth="1.8"
              />
              {/* Structural bridge girder underside */}
              <rect
                x="24"
                y="158"
                width="612"
                height="8"
                rx="4"
                fill="#FFFFFF"
                stroke="#7DD3FC"
                strokeWidth="1.3"
              />
              {/* Road lane dashed markings */}
              <line
                x1="36"
                y1="146"
                x2="624"
                y2="146"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeDasharray="12 10"
                strokeLinecap="round"
              />

              {/* Subtle forward direction chevrons before toll gate */}
              <g opacity="0.55" stroke="#0284C7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M408 118 L415 124 L408 130" />
                <path d="M420 118 L427 124 L420 130" />
                <path d="M432 118 L439 124 L432 130" />
              </g>

              {/* Toll Gate Structure (Right Side: Gerbang Gas Fee) */}
              <g>
                {/* Left canopy support post */}
                <rect
                  x="484"
                  y="54"
                  width="10"
                  height="82"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                {/* Toll booth kiosk on right */}
                <rect
                  x="556"
                  y="74"
                  width="54"
                  height="62"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                {/* Booth window */}
                <rect
                  x="564"
                  y="84"
                  width="38"
                  height="22"
                  rx="5"
                  fill="#E0F2FE"
                  stroke="#7DD3FC"
                  strokeWidth="1.2"
                />
                {/* Booth counter label */}
                <text
                  x="583"
                  y="124"
                  textAnchor="middle"
                  fill="#0284C7"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  TARIF TOL
                </text>

                {/* Barrier Gate Box & Raised Striped Arm */}
                <rect
                  x="476"
                  y="112"
                  width="24"
                  height="24"
                  rx="6"
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                {/* Raised barrier arm */}
                <line
                  x1="494"
                  y1="116"
                  x2="540"
                  y2="82"
                  stroke="#0284C7"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <line
                  x1="494"
                  y1="116"
                  x2="540"
                  y2="82"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <circle cx="488" cy="120" r="3.5" fill="#0284C7" />

                {/* Canopy roof sign */}
                <rect
                  x="466"
                  y="28"
                  width="160"
                  height="30"
                  rx="15"
                  fill="#0F172A"
                />
                <text
                  x="546"
                  y="47"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  GERBANG GAS FEE
                </text>
              </g>

              {/* Vehicle 1: Sleek Blue Sedan (Transaksi Crypto BTC / ETH) */}
              <motion.g
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Floating role tag */}
                <rect
                  x="56"
                  y="46"
                  width="94"
                  height="20"
                  rx="10"
                  fill="rgba(224,242,254,0.92)"
                  stroke="#7DD3FC"
                  strokeWidth="1"
                />
                <text
                  x="103"
                  y="59.5"
                  textAnchor="middle"
                  fill="#0284C7"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  KOIN KRIPTO
                </text>

                {/* Car body silhouette facing right */}
                <path
                  d="M42 128 C42 114, 48 106, 62 104 L76 86 C82 79, 90 76, 102 76 L128 76 C138 76, 146 81, 152 92 L160 104 L172 106 C181 108, 186 114, 186 123 L186 128 C186 133, 182 136, 176 136 L50 136 C45 136, 42 133, 42 128 Z"
                  fill="url(#sedanBody)"
                />
                {/* Rear + front windows */}
                <path
                  d="M81 102 L90 85 C93 82, 97 81, 103 81 L114 81 L114 102 Z"
                  fill="rgba(255,255,255,0.88)"
                />
                <path
                  d="M119 81 L127 81 C134 81, 139 84, 144 92 L150 102 L119 102 Z"
                  fill="rgba(255,255,255,0.88)"
                />
                {/* Headlight */}
                <rect x="179" y="114" width="6" height="6" rx="2.5" fill="#E0F2FE" />
                {/* Door label */}
                <text
                  x="114"
                  y="123"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  BTC / ETH
                </text>
                {/* Wheels resting cleanly on road surface (y=136..145) */}
                <circle cx="74" cy="136" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="74" cy="136" r="3.5" fill="#BAE6FD" />
                <circle cx="154" cy="136" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="154" cy="136" r="3.5" fill="#BAE6FD" />
              </motion.g>

              {/* Vehicle 2: Crisp White Cargo Van (Non-Coin Data synced with active pill) */}
              <motion.g
                animate={{ x: [0, 12, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              >
                {/* Floating role tag */}
                <rect
                  x="246"
                  y="46"
                  width="116"
                  height="20"
                  rx="10"
                  fill="rgba(255,255,255,0.94)"
                  stroke="#BAE6FD"
                  strokeWidth="1"
                />
                <text
                  x="304"
                  y="59.5"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  DATA NON-KOIN
                </text>

                {/* Cargo Box */}
                <rect
                  x="222"
                  y="76"
                  width="112"
                  height="60"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                />
                {/* Subtle cargo accent stripe */}
                <rect
                  x="224"
                  y="78"
                  width="108"
                  height="11"
                  rx="6"
                  fill="#E0F2FE"
                />
                {/* Front Truck Cabin */}
                <path
                  d="M334 90 L358 90 C365 90, 370 94, 374 103 L382 114 C384 117, 385 120, 385 125 L385 130 C385 134, 382 136, 378 136 L334 136 Z"
                  fill="#F0F9FF"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Cabin Windshield */}
                <path
                  d="M342 96 L357 96 C362 96, 366 99, 369 106 L373 113 L342 113 Z"
                  fill="#BAE6FD"
                />
                {/* Headlight */}
                <rect x="378" y="121" width="6" height="5" rx="2" fill="#0EA5E9" />

                {/* Dynamic Cargo Text synced to active button below */}
                <text
                  x="278"
                  y="112"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10.5"
                  fontWeight="800"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {current.cargoLabel}
                </text>
                <text
                  x="278"
                  y="125"
                  textAnchor="middle"
                  fill="#0284C7"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  TERCATAT AMAN
                </text>

                {/* Van Wheels resting cleanly on road surface */}
                <circle cx="258" cy="136" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="258" cy="136" r="3.5" fill="#7DD3FC" />
                <circle cx="358" cy="136" r="10.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="358" cy="136" r="3.5" fill="#7DD3FC" />
              </motion.g>

              {/* Infrastructure Label Centered Cleanly Between Bridge Piers */}
              <rect
                x="196"
                y="176"
                width="268"
                height="28"
                rx="14"
                fill="rgba(255,255,255,0.96)"
                stroke="#7DD3FC"
                strokeWidth="1.4"
              />
              <text
                x="330"
                y="194"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BLOCKCHAIN: JALAN TOL (24/7)
              </text>
            </svg>
          </div>

          {/* Right Legend Stack */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="liquid-glass-azure rounded-[20px] p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Route className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Blockchain = Jalan Tol
                </span>
              </div>
              <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
                Buku catatan bersama yang terus menyala tanpa satu pemilik pusat.
              </p>
            </div>

            <div className="liquid-glass-subtle rounded-[20px] p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Coins className="w-4 h-4 text-[#0F172A]" strokeWidth={1.5} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Crypto = Mobil &amp; Tarif Tol
                </span>
              </div>
              <p className="text-[14.5px] text-[#475569] leading-relaxed">
                Insentif (gas fee) bagi komputer penjaga jaringan agar jalan tol tetap aman dan beroperasi.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Beyond-Coin Use Cases */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex flex-col sm:flex-row sm:items-center gap-3.5"
      >
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {USE_CASES.map((item) => {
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
                    layoutId="usecase-active-pill"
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

        <div className="flex-1 liquid-glass-subtle rounded-[18px] px-4 py-3 min-h-[54px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="text-[14.5px] text-[#0F172A] leading-snug"
            >
              {current.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
