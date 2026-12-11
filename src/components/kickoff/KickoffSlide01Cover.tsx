"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Video, ExternalLink } from "lucide-react";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface KickoffSlide01CoverProps {
  onStart?: () => void;
}

export function KickoffSlide01Cover({ onStart }: KickoffSlide01CoverProps) {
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
              <Video className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
              Online
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="text-[40px] sm:text-[52px] lg:text-[62px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#0F172A]"
          >
            Study Jam
            <br />
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] bg-clip-text text-transparent">
              Web3
            </span>{" "}
            <span className="font-mono font-semibold text-[22px] sm:text-[30px] lg:text-[36px] text-[#475569] align-middle">
              Kickoff
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-5 text-[16px] sm:text-[18px] text-[#475569] leading-[1.55] max-w-md font-medium"
          >
            Kenalan bareng mentor UBIC, lihat jalur belajarnya, terus siapin alat
            sebelum praktek.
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
                <span>Mulai</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </motion.button>
            )}
            <Link
              href="/#slide-1"
              className="liquid-pill rounded-full px-4 py-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F172A] hover:border-[#7DD3FC] transition-colors"
            >
              <span>Deck Materi Utama</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
            </Link>
          </motion.div>
        </div>

        {/* Right Bespoke Layered Desk & Code Studio Illustration (Unique to Kickoff) */}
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
              aria-label="Ilustrasi ruang kerja Study Jam Web3: jendela browser Remix Solidity, dompet koneksi Web3, dan catatan terminal transaksi"
            >
              <defs>
                <linearGradient id="coverWinGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F0F9FF" />
                </linearGradient>
                <linearGradient id="coverBlueGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* Main Browser Studio Window */}
              <rect
                x="14"
                y="16"
                width="368"
                height="244"
                rx="18"
                fill="url(#coverWinGrad)"
                stroke="#BAE6FD"
                strokeWidth="1.8"
              />
              {/* Top Browser Chrome */}
              <path
                d="M14 34 C14 24 22 16 32 16 H364 C374 16 382 24 382 34 V52 H14 Z"
                fill="#E0F2FE"
              />
              <circle cx="34" cy="34" r="4.5" fill="#F43F5E" />
              <circle cx="49" cy="34" r="4.5" fill="#F59E0B" />
              <circle cx="64" cy="34" r="4.5" fill="#10B981" />
              <rect x="86" y="25" width="210" height="18" rx="9" fill="#FFFFFF" />
              <text
                x="100"
                y="37"
                fill="#475569"
                fontSize="9"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                remix.ethereum.org
              </text>

              {/* Left Sidebar inside Browser */}
              <rect x="24" y="64" width="76" height="182" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
              <text x="34" y="84" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                CONTRACTS
              </text>
              <rect x="31" y="94" width="62" height="22" rx="6" fill="#E0F2FE" />
              <text x="38" y="108" fill="#0284C7" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                Kas.sol
              </text>
              <text x="38" y="132" fill="#64748B" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
                Vote.sol
              </text>
              <text x="38" y="150" fill="#64748B" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
                Ijazah.sol
              </text>

              {/* Code Editor Canvas */}
              <rect x="110" y="64" width="258" height="182" rx="10" fill="#0F172A" />
              <text x="124" y="88" fill="#38BDF8" fontSize="9.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                {"// Smart Contract Pertama"}
              </text>
              <text x="124" y="108" fill="#F472B6" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                contract <tspan fill="#FFFFFF" fontWeight="700">KasUBIC</tspan> &#123;
              </text>
              <text x="136" y="128" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                <tspan fill="#38BDF8">uint</tspan> public saldo = <tspan fill="#34D399">50000</tspan>;
              </text>
              <text x="136" y="148" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                <tspan fill="#F472B6">function</tspan> setor() public &#123;
              </text>
              <text x="148" y="168" fill="#E2E8F0" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                saldo += <tspan fill="#34D399">10000</tspan>;
              </text>
              <text x="136" y="186" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                &#125;
              </text>
              <text x="124" y="204" fill="#F472B6" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                &#125;
              </text>

              {/* Floating Web3 Wallet Popup (Overlapping Bottom Right) */}
              <rect
                x="252"
                y="174"
                width="214"
                height="150"
                rx="20"
                fill="#FFFFFF"
                stroke="#7DD3FC"
                strokeWidth="2"
              />
              {/* Wallet Header */}
              <rect x="266" y="188" width="186" height="32" rx="10" fill="#F0F9FF" />
              <circle cx="282" cy="204" r="6" fill="#059669" />
              <text x="295" y="207" fill="#0F172A" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                Sepolia Testnet
              </text>

              {/* Wallet Address + Balance */}
              <text x="268" y="242" fill="#475569" fontSize="8.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                0x71C7...8976F
              </text>
              <text x="268" y="264" fill="#0F172A" fontSize="17" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                0.050 ETH
              </text>

              {/* Confirm Transaction Pill */}
              <rect x="266" y="278" width="186" height="32" rx="16" fill="url(#coverBlueGrad)" />
              <text x="359" y="298" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">
                Deploy ke Blockchain
              </text>

              {/* Floating Transaction Pill (Bottom Left) */}
              <rect
                x="28"
                y="276"
                width="206"
                height="44"
                rx="14"
                fill="#ECFDF5"
                stroke="#6EE7B7"
                strokeWidth="1.6"
              />
              <circle cx="48" cy="298" r="8" fill="#059669" />
              <path
                d="M44.5 298 L47 300.5 L52 295.5"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="64" y="295" fill="#0F172A" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                Tx Terkonfirmasi
              </text>
              <text x="64" y="308" fill="#059669" fontSize="8.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                Block #7,412,908
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
