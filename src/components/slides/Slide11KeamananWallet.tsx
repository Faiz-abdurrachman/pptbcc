"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Share2,
  ShieldAlert,
  EyeOff,
  AlertTriangle,
  KeyRound,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide11KeamananWallet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Wajib Paham Dulu"
        title='Tidak Ada Tombol "Lupa Password"'
        subtitle="Di blockchain tidak ada customer service. Bedakan mana yang boleh dibagi dan mana yang rahasia mutlak."
      />

      {/* Dramatic High-Clarity Safe vs Danger Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* SAFE: Public Address */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-emerald rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#059669] px-3 py-1 rounded-full">
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                Aman Dibagikan
              </span>
              <span className="font-mono text-xs font-bold text-[#059669]">
                = Nomor Rekening
              </span>
            </div>

            <h3 className="text-[24px] sm:text-[26px] font-extrabold text-[#0F172A] mb-2.5">
              Public Address (<span className="font-mono">0x...</span>)
            </h3>

            <p className="text-[15.5px] text-[#0F172A] leading-relaxed">
              Identitas dompet publik untuk menerima transaksi. Aman dikirim ke
              teman sebangku atau ditaruh di grup kelas untuk menerima ETH
              testnet.
            </p>
          </div>

          <div className="rounded-[16px] bg-white/85 border border-[#A7F3D0] px-4 py-3 font-mono text-xs sm:text-[13px] font-bold text-[#059669] truncate">
            0x71C7656EC7ab88b098defB751B7401B5f6d8976F
          </div>
        </motion.div>

        {/* DANGER: Seed Phrase */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-coral rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#E11D48] px-3 py-1 rounded-full">
                <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
                Jangan Pernah Dibagikan
              </span>
              <span className="font-mono text-xs font-bold text-[#E11D48]">
                = PIN ATM + KTP
              </span>
            </div>

            <h3 className="text-[24px] sm:text-[26px] font-extrabold text-[#0F172A] mb-2.5">
              Seed Phrase (12 Kata Rahasia)
            </h3>

            <p className="text-[15.5px] text-[#0F172A] leading-relaxed">
              Kunci penuh seluruh isi dompet.{" "}
              <strong>Haram di-screenshot</strong>, haram ditaruh di chat atau
              cloud publik, dan haram dikirim ke siapa pun termasuk ke mentor.
            </p>
          </div>

          <div className="rounded-[16px] bg-white/85 border border-[#FDA4AF] px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px] text-[#E11D48] font-bold">
              <EyeOff className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>1. *****  2. *****  ...  12. *****</span>
            </div>
            <span className="font-mono text-[10.5px] uppercase font-bold text-[#9F1239] shrink-0">
              Rahasia Mutlak
            </span>
          </div>
        </motion.div>
      </div>

      {/* Permanent Risk Reminder Strip */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 md:grid-cols-2 gap-3"
      >
        <div className="liquid-glass-subtle rounded-[18px] px-4 py-3.5 flex items-center gap-3">
          <KeyRound
            className="w-4 h-4 text-[#E11D48] shrink-0"
            strokeWidth={1.75}
          />
          <p className="text-[14px] text-[#0F172A] leading-snug">
            <strong>Seed Phrase hilang = akses hilang permanen.</strong> Tidak
            ada tombol reset lewat email kampus.
          </p>
        </div>
        <div className="liquid-glass-subtle rounded-[18px] px-4 py-3.5 flex items-center gap-3">
          <AlertTriangle
            className="w-4 h-4 text-[#E11D48] shrink-0"
            strokeWidth={1.75}
          />
          <p className="text-[14px] text-[#0F172A] leading-snug">
            <strong>Salah alamat = tidak bisa dibatalkan.</strong> Gunakan
            dompet khusus latihan, jangan isi uang asli.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
