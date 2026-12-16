"use client";

import React from "react";
import { motion } from "framer-motion";
import { LogIn, Wallet, FileSignature } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const USES = [
  { label: "Login Web3 (Connect Wallet)", icon: LogIn },
  { label: "Kelola Saldo & Bukti Digital", icon: Wallet },
  { label: "Tanda Tangan Transaksi (Sign)", icon: FileSignature },
] as const;

export function Slide17HowWallet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Persiapan Praktek"
        title="Web3 Wallet: Gantungan Kunci, Bukan GoPay"
        subtitle="Asetmu tetap tersimpan di blockchain. Wallet hanya menyimpan kunci akses untuk membukanya."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[30px] p-6 sm:p-8 mb-5"
      >
        <svg
          viewBox="0 0 760 156"
          className="w-full h-auto"
          role="img"
          aria-label="Diagram Web3 Wallet sebagai gantungan kunci akses yang membuka brankas saldo di jaringan blockchain"
        >
          <rect x="14" y="16" width="250" height="124" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <rect x="44" y="34" width="190" height="26" rx="13" fill="#0284C7" />
          <text x="139" y="50.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">METAMASK / RABBY</text>
          <text x="139" y="88" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Gantungan Kunci</text>
          <text x="139" y="112" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">Pegangan kunci + tanda tangan</text>

          <path d="M274 78 H478 M468 68 L478 78 L468 88" stroke="#0284C7" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="314" y="42" width="124" height="24" rx="12" fill="#E0F2FE" stroke="#7DD3FC" />
          <text x="376" y="57.5" textAnchor="middle" fill="#0284C7" fontSize="10" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">BUKA &amp; SIGN</text>
          <text x="376" y="106" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">Laptop rusak, aset tidak hilang</text>

          <rect x="488" y="16" width="258" height="124" rx="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <rect x="524" y="34" width="186" height="26" rx="13" fill="#1E293B" />
          <text x="617" y="50.5" textAnchor="middle" fill="#38BDF8" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">JARINGAN BLOCKCHAIN</text>
          <text x="617" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Brankas Saldo &amp; Aset</text>
          <text x="617" y="112" textAnchor="middle" fill="#94A3B8" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">Bisa dibuka lagi dari perangkat lain</text>
        </svg>
      </motion.div>

      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
      >
        {USES.map((u) => {
          const Icon = u.icon;
          return (
            <div
              key={u.label}
              className="liquid-glass rounded-[20px] px-5 py-4 flex items-center gap-3"
            >
              <div className="h-9 w-9 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
              </div>
              <span className="text-[14.5px] font-bold text-[#0F172A]">
                {u.label}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
