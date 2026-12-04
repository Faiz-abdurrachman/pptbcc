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
    icon: GraduationCap,
    detail:
      "Hash dokumen ijazah dicatat di blockchain; perusahaan cukup verifikasi keaslian dalam hitungan detik tanpa khawatir pemalsuan.",
  },
  {
    id: "voting",
    label: "Voting BEM Anti-Curang",
    icon: Vote,
    detail:
      "Setiap suara terkunci transparan tanpa admin tunggal yang bisa mengubah hasil rekapitulasi secara sepihak.",
  },
  {
    id: "donasi",
    label: "Pelacakan Donasi Publik",
    icon: HeartHandshake,
    detail:
      "Aliran dana sosial tercatat terbuka dari donatur hingga penerima sehingga publik dapat mengaudit transparansinya.",
  },
] as const;

export function Slide03BlockchainVsCrypto() {
  const [activeCase, setActiveCase] = useState<string>(USE_CASES[0].id);
  const current = USE_CASES.find((u) => u.id === activeCase) ?? USE_CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1A · Analogi Jalan Tol"
        title="Blockchain vs. Cryptocurrency"
        subtitle="Crypto membutuhkan blockchain, tetapi blockchain tidak terbatas pada jual-beli koin."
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
              viewBox="0 0 640 210"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Analogi Jalan Tol: Blockchain sebagai jalan tol infrastruktur dan Crypto sebagai kendaraan serta tarif tol"
            >
              <defs>
                <linearGradient id="roadDeck" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="50%" stopColor="#BAE6FD" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id="vehicleGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* Highway Structural Pillars */}
              {[95, 245, 395, 545].map((x) => (
                <g key={x}>
                  <rect
                    x={x - 9}
                    y="138"
                    width="18"
                    height="50"
                    rx="6"
                    fill="rgba(255,255,255,0.75)"
                    stroke="#7DD3FC"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={x}
                    y1="145"
                    x2={x}
                    y2="181"
                    stroke="#BAE6FD"
                    strokeWidth="2"
                  />
                </g>
              ))}

              {/* Main Highway Deck (Blockchain Infrastructure) */}
              <rect
                x="18"
                y="90"
                width="604"
                height="50"
                rx="16"
                fill="url(#roadDeck)"
                stroke="#0284C7"
                strokeWidth="1.8"
              />
              {/* Lane Dashed Line */}
              <line
                x1="44"
                y1="115"
                x2="596"
                y2="115"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="14 12"
                strokeLinecap="round"
              />

              {/* Toll Gate Arch (Gas Fee / Network Validator Incentive) */}
              <g>
                <rect
                  x="356"
                  y="34"
                  width="12"
                  height="58"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <rect
                  x="472"
                  y="34"
                  width="12"
                  height="58"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <rect
                  x="344"
                  y="20"
                  width="152"
                  height="26"
                  rx="13"
                  fill="#0F172A"
                />
                <text
                  x="420"
                  y="37"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  GERBANG GAS FEE
                </text>
              </g>

              {/* Animated Vehicle 1 (Crypto Asset) */}
              <motion.g
                animate={{ x: [0, 26, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="92"
                  y="72"
                  width="96"
                  height="34"
                  rx="12"
                  fill="url(#vehicleGrad)"
                />
                <rect
                  x="108"
                  y="60"
                  width="54"
                  height="16"
                  rx="7"
                  fill="#38BDF8"
                />
                <circle cx="114" cy="106" r="8" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="166" cy="106" r="8" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x="140"
                  y="92"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  BTC / ETH
                </text>
              </motion.g>

              {/* Vehicle 2 (Smart Contract / App Payload) */}
              <motion.g
                animate={{ x: [0, 18, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                <rect
                  x="228"
                  y="76"
                  width="88"
                  height="30"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                />
                <circle cx="248" cy="106" r="7" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="296" cy="106" r="7" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x="272"
                  y="95"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  DAPP DATA
                </text>
              </motion.g>

              {/* Infrastructure Label Bottom */}
              <rect
                x="148"
                y="156"
                width="344"
                height="28"
                rx="14"
                fill="rgba(255,255,255,0.9)"
                stroke="#BAE6FD"
                strokeWidth="1.2"
              />
              <text
                x="320"
                y="174"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BLOCKCHAIN · INFRASTRUKTUR JALAN TOL (24/7)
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
                Infrastruktur buku besar terdesentralisasi yang terus menyala tanpa satu pemilik pusat.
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
              transition={{ duration: 0.18 }}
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
