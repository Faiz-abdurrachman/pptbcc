"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2, ShieldAlert, EyeOff } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide18HowSecurity() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Aturan Keamanan"
        title='Tidak Ada Tombol "Lupa Password"'
        subtitle="Bedakan mana yang aman dibagi dan mana yang rahasia mutlak sebelum install dompet."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Safe */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-emerald rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#059669] px-3.5 py-1 rounded-full">
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                Aman Dibagikan
              </span>
              <span className="font-mono text-xs font-bold text-[#059669]">
                = Nomor Rekening
              </span>
            </div>

            <h3 className="text-[28px] font-extrabold text-[#0F172A] mb-3">
              Public Address (<span className="font-mono">0x...</span>)
            </h3>
            <p className="text-[16px] text-[#0F172A] leading-relaxed">
              Identitas publik untuk menerima transaksi. Aman dikirim ke teman
              sebangku atau grup kelas.
            </p>
          </div>

          <div className="rounded-[16px] bg-white/90 border border-[#A7F3D0] px-4 py-3.5 font-mono text-xs sm:text-sm font-bold text-[#059669] truncate">
            0x71C7656EC7ab88b098defB751B7401B5f6d8976F
          </div>
        </motion.div>

        {/* Danger */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-coral rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#E11D48] px-3.5 py-1 rounded-full">
                <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.8} />
                Rahasia Mutlak
              </span>
              <span className="font-mono text-xs font-bold text-[#E11D48]">
                = PIN ATM + KTP
              </span>
            </div>

            <h3 className="text-[28px] font-extrabold text-[#0F172A] mb-3">
              Seed Phrase (12 Kata)
            </h3>
            <p className="text-[16px] text-[#0F172A] leading-relaxed">
              <strong>Haram di-screenshot</strong>, haram disimpan di chat, dan
              haram dikirim ke siapa pun termasuk mentor. Hilang = aset hilang
              permanen.
            </p>
          </div>

          <div className="rounded-[16px] bg-white/90 border border-[#FDA4AF] px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#E11D48] font-bold">
              <EyeOff className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>1. *****  2. *****  ...  12. *****</span>
            </div>
            <span className="font-mono text-[10.5px] uppercase font-bold text-[#9F1239] shrink-0">
              Wallet Latihan
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
