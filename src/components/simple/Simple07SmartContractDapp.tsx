"use client";

import React from "react";
import { motion } from "framer-motion";
import { Monitor, Wallet, FileCode2, Plus, Equal } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Simple07SmartContractDapp() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 Cara Kerja / Kode di Blockchain"
        title="Smart Contract & Aplikasi Web3"
        subtitle="Smart Contract itu seperti mesin minuman otomatis: begitu syarat terpenuhi, langsung jalan tanpa penjaga."
      />

      {/* Top: Vending Machine Visual Analogy */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 flex justify-center">
            <svg
              viewBox="0 0 340 165"
              className="w-full max-w-[330px] h-auto"
              role="img"
              aria-label="Analogi Vending Machine: input uang dan kode pilihan, Smart Contract memeriksa syarat otomatis, hasil langsung keluar tanpa perantara"
            >
              {/* Input Coin Step */}
              <rect x="8" y="48" width="84" height="68" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
              <text x="50" y="74" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">SYARAT</text>
              <text x="50" y="92" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Bayar Pas</text>
              <text x="50" y="106" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">+ Pilih Tombol</text>

              {/* Arrow 1 */}
              <line x1="94" y1="82" x2="118" y2="82" stroke="#0284C7" strokeWidth="2" />
              <path d="M113 76 L120 82 L113 88" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Vending Machine / Smart Contract Box */}
              <rect x="118" y="16" width="112" height="132" rx="16" fill="#0F172A" />
              <rect x="126" y="28" width="96" height="44" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
              <text x="174" y="45" textAnchor="middle" fill="#38BDF8" fontSize="7.6" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">SMART CONTRACT</text>
              <text x="174" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="7.6" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">if (uang == pas)</text>
              <rect x="128" y="84" width="92" height="22" rx="6" fill="#0284C7" />
              <text x="174" y="98.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">JALAN OTOMATIS</text>
              <rect x="144" y="116" width="60" height="20" rx="5" fill="#1E293B" />
              <text x="174" y="129.5" textAnchor="middle" fill="#34D399" fontSize="7.8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">TANPA CALO</text>

              {/* Arrow 2 */}
              <line x1="232" y1="82" x2="250" y2="82" stroke="#059669" strokeWidth="2" />
              <path d="M245 76 L252 82 L245 88" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Output Step */}
              <rect x="254" y="48" width="80" height="68" rx="14" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
              <text x="294" y="74" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">HASIL</text>
              <text x="294" y="92" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Tercatat</text>
              <text x="294" y="106" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">Otomatis 24/7</text>
            </svg>
          </div>

          <div className="md:col-span-7 space-y-3">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-full inline-block">
              Kenapa Anak IT Suka Ini?
            </span>
            <h3 className="text-[22px] sm:text-[25px] font-extrabold text-[#0F172A] leading-snug">
              Aturan Ditulis Jadi Kode, Tidak Bisa Diakali
            </h3>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              Sekali kode aturan (seperti voting BEM atau kas kelas) dipasang di
              blockchain, tidak ada admin yang bisa mengubah hasilnya diam-diam.
              Semua berjalan persis sesuai kodingan.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom: Simple 3-Part dApp Equation */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[24px] p-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/90 border border-white px-4 py-2.5">
            <Monitor className="w-4 h-4 text-[#0284C7]" strokeWidth={1.75} />
            <span className="text-sm font-bold text-[#0F172A]">Tampilan Web Biasa</span>
          </div>
          <Plus className="w-4 h-4 text-[#0284C7]" strokeWidth={2.2} />
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/90 border border-white px-4 py-2.5">
            <Wallet className="w-4 h-4 text-[#0284C7]" strokeWidth={1.75} />
            <span className="text-sm font-bold text-[#0F172A]">Web3 Wallet</span>
          </div>
          <Plus className="w-4 h-4 text-[#0284C7]" strokeWidth={2.2} />
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/90 border border-white px-4 py-2.5">
            <FileCode2 className="w-4 h-4 text-[#0284C7]" strokeWidth={1.75} />
            <span className="text-sm font-bold text-[#0F172A]">Smart Contract</span>
          </div>
        </div>

        <div className="inline-flex items-center gap-2.5 shrink-0">
          <Equal className="w-4 h-4 text-[#0284C7]" strokeWidth={2.2} />
          <span className="rounded-full bg-[#0284C7] text-white font-mono text-xs sm:text-sm font-extrabold px-4 py-2">
            Aplikasi Web3 (dApp)
          </span>
        </div>
      </motion.div>
    </div>
  );
}
