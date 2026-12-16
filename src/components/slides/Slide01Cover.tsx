"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Slide01CoverProps {
  onStart?: () => void;
}

export function Slide01Cover({ onStart }: Slide01CoverProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex flex-wrap items-center gap-2.5 mb-6"
          >
            <span className="liquid-glass-azure rounded-full px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-bold tracking-[0.06em] text-[#0284C7] uppercase">
              UBIC × HIMA Informatika
            </span>
            <span className="liquid-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#475569] uppercase">
              <Layers className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
              Tahap Pondasi
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="text-[38px] sm:text-[50px] lg:text-[60px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#0F172A]"
          >
            Pondasi
            <br />
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] bg-clip-text text-transparent">
              Blockchain
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-5 text-[16px] sm:text-[18px] text-[#475569] leading-[1.55] max-w-md font-medium"
          >
            Bongkar cara kerja mesinnya, buat dompet testnet sendiri, lalu
            verifikasi transaksi on-chain pertamamu.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            {onStart && (
              <motion.button
                type="button"
                onClick={onStart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className="glass-interactive inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-6 py-3 text-[15px] font-semibold shadow-[0_14px_30px_-8px_rgba(2,132,199,0.45)] cursor-pointer"
              >
                <span>Mulai Sesi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </motion.button>
            )}
            <Link
              href="/kickoff#slide-1"
              className="liquid-pill rounded-full px-4 py-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F172A] hover:border-[#7DD3FC] transition-colors"
            >
              <span>Deck Kickoff</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-[#0284C7]"
                strokeWidth={1.6}
              />
            </Link>
          </motion.div>
        </div>

        {/* Right Bespoke Layered Visual: Chained Block + Wallet Key + Verified Receipt */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...AGAR_SPRING, delay: 0.1 }}
          className="lg:col-span-6 flex items-center justify-center"
        >
          <div className="w-full max-w-[520px] liquid-glass-elevated rounded-[30px] p-4 sm:p-5">
            <svg
              viewBox="0 0 480 340"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi Tahap Pondasi: rantai blok tervalidasi, dompet Web3 testnet, dan struk transaksi Sepolia Explorer"
            >
              <defs>
                <linearGradient id="fondasiWin" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F0F9FF" />
                </linearGradient>
                <linearGradient id="fondasiBlue" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* Main Explorer / Ledger Window */}
              <rect
                x="14"
                y="16"
                width="368"
                height="242"
                rx="18"
                fill="url(#fondasiWin)"
                stroke="#BAE6FD"
                strokeWidth="1.8"
              />
              <path
                d="M14 34 C14 24 22 16 32 16 H364 C374 16 382 24 382 34 V52 H14 Z"
                fill="#E0F2FE"
              />
              <circle cx="34" cy="34" r="4.5" fill="#F43F5E" />
              <circle cx="49" cy="34" r="4.5" fill="#F59E0B" />
              <circle cx="64" cy="34" r="4.5" fill="#10B981" />
              <rect x="86" y="25" width="214" height="18" rx="9" fill="#FFFFFF" />
              <text
                x="100"
                y="37"
                fill="#475569"
                fontSize="8.8"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                sepolia.etherscan.io/tx/0x9f4a...
              </text>

              {/* Chained Block Row Inside Window */}
              <rect
                x="28"
                y="68"
                width="102"
                height="86"
                rx="12"
                fill="#ECFDF5"
                stroke="#6EE7B7"
                strokeWidth="1.5"
              />
              <text
                x="40"
                y="88"
                fill="#059669"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BLOCK #1
              </text>
              <text
                x="40"
                y="108"
                fill="#0F172A"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Kas: Budi 50rb
              </text>
              <text
                x="40"
                y="126"
                fill="#64748B"
                fontSize="7.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Prev: 000000
              </text>
              <text
                x="40"
                y="141"
                fill="#059669"
                fontSize="7.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Hash: 0000a9
              </text>

              {/* Link connector 1 -> 2 */}
              <line
                x1="130"
                y1="111"
                x2="156"
                y2="111"
                stroke="#0284C7"
                strokeWidth="2.2"
                strokeDasharray="4 3"
              />
              <circle cx="143" cy="111" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />

              {/* Block #2 */}
              <rect
                x="156"
                y="68"
                width="102"
                height="86"
                rx="12"
                fill="#ECFDF5"
                stroke="#059669"
                strokeWidth="1.7"
              />
              <text
                x="168"
                y="88"
                fill="#059669"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BLOCK #2
              </text>
              <text
                x="168"
                y="108"
                fill="#0F172A"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Kas: Sari 50rb
              </text>
              <text
                x="168"
                y="126"
                fill="#0284C7"
                fontSize="7.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Prev: 0000a9
              </text>
              <text
                x="168"
                y="141"
                fill="#059669"
                fontSize="7.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Hash: 0000c4
              </text>

              {/* Link connector 2 -> 3 */}
              <line
                x1="258"
                y1="111"
                x2="284"
                y2="111"
                stroke="#0284C7"
                strokeWidth="2.2"
                strokeDasharray="4 3"
              />
              <circle cx="271" cy="111" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />

              {/* Block #3 */}
              <rect
                x="284"
                y="68"
                width="84"
                height="86"
                rx="12"
                fill="#E0F2FE"
                stroke="#0284C7"
                strokeWidth="1.6"
              />
              <text
                x="295"
                y="88"
                fill="#0284C7"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BLOCK #3
              </text>
              <text
                x="295"
                y="108"
                fill="#0F172A"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Tx Kamu
              </text>
              <text
                x="295"
                y="126"
                fill="#0284C7"
                fontSize="7.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Prev: 0000c4
              </text>
              <text
                x="295"
                y="141"
                fill="#0284C7"
                fontSize="7.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                FINALIZED
              </text>

              {/* SHA-256 Digest Bar inside Window */}
              <rect
                x="28"
                y="170"
                width="340"
                height="70"
                rx="12"
                fill="#0F172A"
              />
              <text
                x="42"
                y="191"
                fill="#38BDF8"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                SHA-256 SIDIK JARI TRANSAKSI
              </text>
              <text
                x="42"
                y="212"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0x9f4a8c2e 71b0d53e 4a91...
              </text>
              <text
                x="42"
                y="229"
                fill="#34D399"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                TERVERIFIKASI MAYORITAS NODE
              </text>

              {/* Overlapping Floating Web3 Wallet Card (Right Bottom) */}
              <rect
                x="274"
                y="196"
                width="192"
                height="128"
                rx="18"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="1.8"
              />
              <rect x="290" y="212" width="96" height="20" rx="10" fill="#E0F2FE" />
              <text
                x="338"
                y="225"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="8"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                SEPOLIA TESTNET
              </text>
              <text
                x="290"
                y="252"
                fill="#64748B"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                PUBLIC ADDRESS
              </text>
              <text
                x="290"
                y="269"
                fill="#0F172A"
                fontSize="11"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0x71C7...976F
              </text>
              <rect
                x="290"
                y="283"
                width="160"
                height="26"
                rx="13"
                fill="url(#fondasiBlue)"
              />
              <text
                x="370"
                y="300"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Kirim 0.001 ETH Gratis
              </text>

              {/* Floating Verified Pill (Bottom Left) */}
              <rect
                x="26"
                y="276"
                width="224"
                height="44"
                rx="22"
                fill="#ECFDF5"
                stroke="#6EE7B7"
                strokeWidth="1.6"
              />
              <circle cx="52" cy="298" r="10" fill="#059669" />
              <path
                d="M47.5 298 L50.8 301.2 L56.8 294.8"
                stroke="#FFFFFF"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="72"
                y="294"
                fill="#0F172A"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Status: Success
              </text>
              <text
                x="72"
                y="308"
                fill="#059669"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Block #7,412,908 Finalized
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
