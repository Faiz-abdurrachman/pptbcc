"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, KeyRound, X, Check } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Simple09Web3Wallet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 Mulai Terjun / Pintu Masuk"
        title="Alat Pertama: Web3 Wallet"
        subtitle="Nama aslinya dompet, tapi cara kerjanya bukan menyimpan uang di HP seperti GoPay."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-subtle rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase text-[#E11D48] bg-[#FFF1F2] border border-[#FDA4AF] px-3 py-1 rounded-full">
                <X className="w-3.5 h-3.5" strokeWidth={2.2} />
                Bukan Seperti Ini
              </span>
              <Smartphone className="w-5 h-5 text-[#64748B]" strokeWidth={1.65} />
            </div>

            <h3 className="text-[26px] font-extrabold text-[#334155] mb-3">
              Bukan Aplikasi GoPay / OVO
            </h3>
            <p className="text-[15.5px] text-[#475569] leading-relaxed">
              Koin atau asetmu <strong>tidak pernah disimpan</strong> di dalam
              ekstensi Chrome atau di memori HP. Saldo tetap hidup di jaringan
              blockchain.
            </p>
          </div>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-7 sm:p-8 border border-[#7DD3FC] flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase text-white bg-[#0284C7] px-3 py-1 rounded-full">
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                Yang Sebenarnya
              </span>
              <KeyRound className="w-5 h-5 text-[#0284C7]" strokeWidth={1.75} />
            </div>

            <h3 className="text-[26px] font-extrabold text-[#0F172A] mb-3">
              Gantungan Kunci Digital
            </h3>
            <p className="text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
              MetaMask atau Rabby hanya menyimpan <strong>kunci akses</strong>{" "}
              untuk masuk ke aplikasi Web3 dan menandatangani transaksi. Laptop
              rusak pun aset aman selama kamu pegang 12 kata kuncinya.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold text-[#0284C7]">
            <span className="rounded-full bg-white/90 border border-white px-3 py-1">
              MetaMask
            </span>
            <span className="rounded-full bg-white/90 border border-white px-3 py-1">
              Rabby Wallet
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
