"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  KeyRound,
  Share2,
  ShieldAlert,
  EyeOff,
  TestTube2,
  Droplets,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide10HowWalletAndSafety() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Cara Masuk Web3"
        title='Web3 Wallet & Aturan Tanpa "Lupa Password"'
        subtitle="Wallet itu gantungan kunci (bukan GoPay). Pahami batas hijau dan merah sebelum install MetaMask."
      />

      {/* Top Strip: Myth-Buster + Testnet & Faucet Just-in-Time */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[24px] p-4 sm:p-5 mb-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
      >
        <div className="lg:col-span-6 flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <div>
            <h3 className="text-[16.5px] font-extrabold text-[#0F172A] leading-snug">
              Gantungan Kunci untuk Login &amp; Tanda Tangan
            </h3>
            <p className="text-[13.5px] text-[#0F172A] leading-snug mt-0.5">
              Aset tetap tersimpan di blockchain. Laptop rusak pun, akses bisa
              dibuka lagi selama kamu pegang 12 kata kuncinya.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-[15px] bg-white/85 border border-white px-3.5 py-2.5 flex items-start gap-2.5">
            <TestTube2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" strokeWidth={1.7} />
            <div className="text-[12.5px] text-[#0F172A] leading-snug">
              <strong className="font-mono text-[#0284C7] block">Testnet (Sepolia)</strong>
              Jaringan latihan gratis, cara kerja 100% sama.
            </div>
          </div>
          <div className="rounded-[15px] bg-white/85 border border-white px-3.5 py-2.5 flex items-start gap-2.5">
            <Droplets className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" strokeWidth={1.7} />
            <div className="text-[12.5px] text-[#0F172A] leading-snug">
              <strong className="font-mono text-[#0284C7] block">Faucet</strong>
              Keran ETH mainan gratis untuk praktek.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Dramatic Split: Safe vs Danger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-emerald rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#059669] px-3 py-1 rounded-full">
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                Aman Dibagikan
              </span>
              <span className="font-mono text-xs font-bold text-[#059669]">
                = Nomor Rekening
              </span>
            </div>

            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-1.5">
              Public Address (<span className="font-mono">0x...</span>)
            </h3>

            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Identitas dompet publik. Aman dikirim ke teman sebangku atau
              ditaruh di grup WA untuk menerima ETH testnet.
            </p>
          </div>

          <div className="rounded-[14px] bg-white/85 border border-[#A7F3D0] px-3.5 py-2.5 font-mono text-xs font-bold text-[#059669] truncate">
            0x71C7656EC7ab88b098defB751B7401B5f6d8976F
          </div>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-coral rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#E11D48] px-3 py-1 rounded-full">
                <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
                Jangan Pernah Dibagikan
              </span>
              <span className="font-mono text-xs font-bold text-[#E11D48]">
                = PIN ATM + KTP
              </span>
            </div>

            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-1.5">
              Seed Phrase (12 Kata Rahasia)
            </h3>

            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              <strong>Haram di-screenshot</strong>, haram disimpan di chat, dan
              haram dikirim ke siapa pun termasuk mentor. Hilang = aset hilang
              permanen.
            </p>
          </div>

          <div className="rounded-[14px] bg-white/85 border border-[#FDA4AF] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#E11D48] font-bold">
              <EyeOff className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>1. *****  2. *****  ...  12. *****</span>
            </div>
            <span className="font-mono text-[10px] uppercase font-bold text-[#9F1239] shrink-0">
              Wallet Latihan Saja
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
