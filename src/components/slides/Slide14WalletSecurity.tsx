"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  Wallet,
  Network,
  Droplets,
  Send,
  EyeOff,
  Share2,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const SETUP_STEPS = [
  {
    num: "01",
    title: "Install MetaMask / Rabby",
    detail: "Pasang ekstensi resmi dari Chrome Web Store.",
    icon: Wallet,
  },
  {
    num: "02",
    title: "Buat Wallet Latihan",
    detail: "Catat 12 kata Seed Phrase di catatan pribadi. Jangan isi uang asli.",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "Pilih Jaringan Testnet",
    detail: "Aktifkan 'Show test networks', lalu pilih Sepolia atau Base Sepolia.",
    icon: Network,
  },
  {
    num: "04",
    title: "Isi Saldo Uji & Kirim 0.001 ETH",
    detail: "Klaim saldo gratis lewat Faucet (atau dikirim mentor), lalu kirim ke teman sebangku.",
    icon: Send,
  },
] as const;

export function Slide14WalletSecurity() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Hands-On Wallet"
        title="Keamanan Wallet & Aturan Emas"
        subtitle="Pahami batas tegas antara alamat publik dan kunci rahasia sebelum menginstal dompet Web3."
      />

      {/* High-Clarity Safe vs Danger Visual Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        {/* SAFE: Public Address */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-emerald rounded-[26px] p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white bg-[#059669] px-3 py-1 rounded-full">
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                Aman Dibagikan
              </span>
              <span className="font-mono text-xs font-semibold text-[#059669]">
                = Nomor Rekening
              </span>
            </div>

            <h3 className="text-xl sm:text-[23px] font-extrabold text-[#0F172A] mb-2">
              Public Address (<span className="font-mono">0x...</span>)
            </h3>

            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Identitas dompet publik untuk menerima transaksi. Aman dikirim ke
              teman sebangku atau ditaruh di grup kelas untuk menerima ETH
              testnet.
            </p>
          </div>

          <div className="mt-4 rounded-[14px] bg-white/80 border border-[#A7F3D0] px-3.5 py-2.5 font-mono text-xs sm:text-[13px] font-bold text-[#059669] truncate">
            0x71C7656EC7ab88b098defB751B7401B5f6d8976F
          </div>
        </motion.div>

        {/* DANGER: Seed Phrase */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-coral rounded-[26px] p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white bg-[#E11D48] px-3 py-1 rounded-full">
                <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
                Jangan Pernah Dibagikan
              </span>
              <span className="font-mono text-xs font-semibold text-[#E11D48]">
                = PIN ATM + KTP
              </span>
            </div>

            <h3 className="text-xl sm:text-[23px] font-extrabold text-[#0F172A] mb-2">
              Seed Phrase (12 Kata Rahasia)
            </h3>

            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Kunci penuh atas seluruh aset di dalam dompet.{" "}
              <strong>Haram di-screenshot</strong>, haram disimpan di chat atau
              cloud publik, dan haram diberikan ke siapa pun termasuk ke mentor.
            </p>
          </div>

          {/* Redacted 12-word visual reminder */}
          <div className="mt-4 rounded-[14px] bg-white/80 border border-[#FDA4AF] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#E11D48] font-bold">
              <EyeOff className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>1. •••••  2. •••••  3. •••••  ...  12. •••••</span>
            </div>
            <span className="font-mono text-[10px] uppercase font-bold text-[#9F1239] shrink-0">
              Rahasia Mutlak
            </span>
          </div>
        </motion.div>
      </div>

      {/* Step-by-Step Hands-On Checklist */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[24px] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 px-1">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
            Checklist Praktek Testnet (Sepolia / Base Sepolia)
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#475569]">
            <Droplets className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
            Uang mainan gratis, tapi cara kerjanya 100% sama dengan jaringan asli
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SETUP_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative flex items-stretch">
                <div className="flex-1 liquid-glass-subtle rounded-[18px] p-3.5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#0284C7]">
                      STEP {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-[14.5px] font-bold text-[#0F172A] leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[13px] text-[#475569] leading-snug">
                    {step.detail}
                  </p>
                </div>

                {idx < SETUP_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#0284C7]/60"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
