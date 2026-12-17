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
            Pondasi{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] bg-clip-text text-transparent">
              Web3
            </span>
            <br />
            <span className="text-[28px] sm:text-[36px] lg:text-[42px] text-[#334155]">
              &amp; Blockchain
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-5 text-[16px] sm:text-[18px] text-[#475569] leading-[1.55] max-w-md font-medium"
          >
            Pahami apa itu Web3 dan blockchain, kenapa penting buat anak IT,
            sampai praktek kirim transaksi on-chain pertamamu.
          </motion.p>

          {/* Quiet What-Why-How Roadmap Pills */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold"
          >
            <span className="rounded-full bg-white/80 border border-white px-3 py-1 text-[#0284C7]">
              01 WHAT (Web3 &amp; dApp)
            </span>
            <span className="rounded-full bg-white/80 border border-white px-3 py-1 text-[#475569]">
              02 WHY (Masalah &amp; Fakta)
            </span>
            <span className="rounded-full bg-white/80 border border-white px-3 py-1 text-[#059669]">
              03 HOW (Mesin &amp; 3 Praktek)
            </span>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-7 flex flex-wrap items-center gap-3.5"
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

        {/* Right Bespoke Layered Web3 App + Smart Contract + Verified Block Visual */}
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
              aria-label="Ilustrasi aplikasi Web3: tampilan web dengan tombol Connect Wallet, kode Smart Contract KasKelas, dan bukti blok terverifikasi"
            >
              <defs>
                <linearGradient id="w3Win" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F0F9FF" />
                </linearGradient>
                <linearGradient id="w3Blue" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* Main Web3 Browser Window */}
              <rect
                x="14"
                y="16"
                width="368"
                height="240"
                rx="18"
                fill="url(#w3Win)"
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
              <rect x="86" y="25" width="164" height="18" rx="9" fill="#FFFFFF" />
              <text
                x="100"
                y="37"
                fill="#475569"
                fontSize="8.8"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                kas-kelas.ubic.app
              </text>
              {/* Connect Wallet Pill in Navbar */}
              <rect x="262" y="24" width="106" height="20" rx="10" fill="url(#w3Blue)" />
              <text
                x="315"
                y="37"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0x71C7...976F
              </text>

              {/* Web3 App UI Preview Top Half */}
              <rect
                x="28"
                y="66"
                width="160"
                height="86"
                rx="12"
                fill="#FFFFFF"
                stroke="#BAE6FD"
                strokeWidth="1.5"
              />
              <text
                x="42"
                y="86"
                fill="#0284C7"
                fontSize="8"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                FRONTEND WEB3 (dApp)
              </text>
              <text
                x="42"
                y="107"
                fill="#0F172A"
                fontSize="12"
                fontWeight="800"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Kas Kelas UNU
              </text>
              <text
                x="42"
                y="124"
                fill="#475569"
                fontSize="9"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Saldo: 0.45 ETH
              </text>
              <rect x="42" y="133" width="76" height="12" rx="6" fill="#ECFDF5" />
              <text
                x="80"
                y="141.5"
                textAnchor="middle"
                fill="#059669"
                fontSize="7"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                TERBUKA 24/7
              </text>

              {/* Smart Contract Snippet Right Half */}
              <rect
                x="200"
                y="66"
                width="168"
                height="86"
                rx="12"
                fill="#0F172A"
              />
              <text
                x="212"
                y="84"
                fill="#38BDF8"
                fontSize="7.8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                KasKelas.sol
              </text>
              <text
                x="212"
                y="102"
                fill="#F472B6"
                fontSize="8.2"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                contract <tspan fill="#FFFFFF" fontWeight="700">Kas</tspan> {"{"}
              </text>
              <text
                x="220"
                y="118"
                fill="#94A3B8"
                fontSize="8"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                <tspan fill="#38BDF8">uint</tspan> saldo = <tspan fill="#34D399">50000</tspan>;
              </text>
              <text
                x="220"
                y="134"
                fill="#94A3B8"
                fontSize="8"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                <tspan fill="#F472B6">function</tspan> setor() ...
              </text>
              <text
                x="212"
                y="146"
                fill="#F472B6"
                fontSize="8.2"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {"}"}
              </text>

              {/* Blockchain Ledger Strip Inside Bottom of Window */}
              <rect
                x="28"
                y="166"
                width="340"
                height="74"
                rx="12"
                fill="#E0F2FE"
                stroke="#7DD3FC"
                strokeWidth="1.4"
              />
              <text
                x="42"
                y="186"
                fill="#0284C7"
                fontSize="8.2"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                TERKUNCI DI JARINGAN BLOCKCHAIN
              </text>
              <text
                x="42"
                y="206"
                fill="#0F172A"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Tx: 0x9f4a8c2e 71b0d53e...
              </text>
              <text
                x="42"
                y="224"
                fill="#059669"
                fontSize="8"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                SHA-256 + MAYORITAS NODE VERIFIED
              </text>

              {/* Floating Wallet Card Bottom Right */}
              <rect
                x="278"
                y="196"
                width="188"
                height="128"
                rx="18"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="1.8"
              />
              <rect x="294" y="212" width="96" height="20" rx="10" fill="#E0F2FE" />
              <text
                x="342"
                y="225"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="8"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                WEB3 WALLET
              </text>
              <text
                x="294"
                y="252"
                fill="#64748B"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                SEPOLIA TESTNET
              </text>
              <text
                x="294"
                y="269"
                fill="#0F172A"
                fontSize="11"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0.050 ETH (Gratis)
              </text>
              <rect
                x="294"
                y="283"
                width="156"
                height="26"
                rx="13"
                fill="url(#w3Blue)"
              />
              <text
                x="372"
                y="300"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Sign &amp; Kirim Transaksi
              </text>

              {/* Verified Badge Bottom Left */}
              <rect
                x="26"
                y="276"
                width="228"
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
