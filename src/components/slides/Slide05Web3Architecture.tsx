"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide05Web3Architecture() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Wujud Nyata Aplikasi Web3"
        title="Dari Uang Digital ke Aplikasi Web3 (dApp)"
        subtitle="Tampilannya tetap web biasa yang anak IT kenal. Bedanya, logika pentingnya jalan di Smart Contract."
      />

      {/* Top Row: Compact Evolution (Bitcoin -> Ethereum) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-stretch mb-4"
      >
        <div className="lg:col-span-5 liquid-glass rounded-[22px] p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10.5px] font-bold text-[#475569] bg-white/85 border border-white px-2.5 py-0.5 rounded-full">
              2008 / BITCOIN (SATOSHI)
            </span>
            <h3 className="text-[18px] font-extrabold text-[#0F172A] mt-2">
              Ibarat Kalkulator
            </h3>
            <p className="text-[13.5px] text-[#475569] leading-snug mt-1">
              Sangat aman, fokus 1 tugas: kirim-terima saldo peer-to-peer tanpa
              bank.
            </p>
          </div>
          <svg viewBox="0 0 60 70" className="w-12 h-auto shrink-0" aria-hidden="true">
            <rect x="3" y="3" width="54" height="64" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
            <rect x="9" y="10" width="42" height="15" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
            <text x="47" y="21" textAnchor="end" fill="#0F172A" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">+1 BTC</text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}-${c}`} x={9 + c * 14.5} y={31 + r * 10.5} width="10.5" height="7" rx="2" fill={r === 2 && c === 2 ? "#475569" : "#E2E8F0"} />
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

        <div className="lg:col-span-5 liquid-glass-azure rounded-[22px] p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10.5px] font-bold text-white bg-[#0284C7] px-2.5 py-0.5 rounded-full">
              2015 / ETHEREUM (VITALIK)
            </span>
            <h3 className="text-[18px] font-extrabold text-[#0F172A] mt-2">
              Ibarat Smartphone (Smart Contract)
            </h3>
            <p className="text-[13.5px] text-[#0F172A] leading-snug mt-1 font-medium">
              Bisa dipasangi kode program otomatis: Kas Kelas, Voting BEM,
              Ijazah, hingga DeFi.
            </p>
          </div>
          <svg viewBox="0 0 60 70" className="w-12 h-auto shrink-0" aria-hidden="true">
            <rect x="7" y="3" width="46" height="64" rx="11" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="13" y="14" width="14" height="14" rx="4" fill="#0284C7" />
            <rect x="33" y="14" width="14" height="14" rx="4" fill="#E0F2FE" stroke="#7DD3FC" />
            <rect x="13" y="34" width="14" height="14" rx="4" fill="#E0F2FE" stroke="#7DD3FC" />
            <rect x="33" y="34" width="14" height="14" rx="4" fill="#0EA5E9" />
            <rect x="20" y="57" width="20" height="2.8" rx="1.4" fill="#0284C7" opacity="0.45" />
          </svg>
        </div>
      </motion.div>

      {/* Bottom Stage: Bespoke Full-Width Web3 dApp Architecture Diagram */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
            <Code2 className="w-4 h-4" strokeWidth={1.7} />
            <span>Anatomi Aplikasi Web3 (dApp) yang Kita Bangun</span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#475569]">
            Frontend Biasa + Wallet + Smart Contract
          </span>
        </div>

        <svg
          viewBox="0 0 820 156"
          className="w-full h-auto"
          role="img"
          aria-label="Arsitektur dApp Web3: Frontend React atau Next.js terhubung ke Web3 Wallet lalu mengeksekusi Smart Contract di jaringan Blockchain"
        >
          {/* Step 1: Frontend Web */}
          <rect x="10" y="16" width="224" height="124" rx="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.8" />
          <rect x="26" y="30" width="118" height="20" rx="10" fill="#E0F2FE" />
          <text x="85" y="43" textAnchor="middle" fill="#0284C7" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">1. FRONTEND WEB</text>
          <text x="26" y="72" fill="#0F172A" fontSize="14" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">HTML / React / Next.js</text>
          <text x="26" y="92" fill="#475569" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">Tampilan tombol &amp; halaman</text>
          <text x="26" y="108" fill="#475569" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">sama persis seperti web biasa.</text>
          <text x="26" y="128" fill="#0284C7" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">Tahap Web3 App</text>

          {/* Arrow 1 -> 2 */}
          <path d="M240 78 H292 M285 71 L292 78 L285 85" stroke="#0284C7" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="266" y="65" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">CONNECT</text>

          {/* Step 2: Web3 Wallet */}
          <rect x="298" y="16" width="214" height="124" rx="18" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="314" y="30" width="112" height="20" rx="10" fill="#0284C7" />
          <text x="370" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">2. WEB3 WALLET</text>
          <text x="314" y="72" fill="#0F172A" fontSize="14" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">MetaMask / Rabby</text>
          <text x="314" y="92" fill="#475569" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">Identitas login &amp; tanda tangan</text>
          <text x="314" y="108" fill="#475569" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">persetujuan setiap transaksi.</text>
          <text x="314" y="128" fill="#059669" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">Praktek Hari Ini!</text>

          {/* Arrow 2 -> 3 */}
          <path d="M518 78 H570 M563 71 L570 78 L563 85" stroke="#0284C7" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="544" y="65" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">SIGN TX</text>

          {/* Step 3: Smart Contract + Blockchain */}
          <rect x="576" y="16" width="234" height="124" rx="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="592" y="30" width="146" height="20" rx="10" fill="#1E293B" />
          <text x="665" y="43" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">3. SMART CONTRACT</text>
          <text x="592" y="72" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Solidity di Blockchain</text>
          <text x="592" y="92" fill="#94A3B8" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">Backend kode otomatis (Kas.sol)</text>
          <text x="592" y="108" fill="#94A3B8" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">yang terbuka &amp; anti-manipulasi.</text>
          <text x="592" y="128" fill="#34D399" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">Tahap Solidity Berikutnya</text>
        </svg>
      </motion.div>
    </div>
  );
}
