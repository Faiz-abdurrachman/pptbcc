"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P10DuaHalDiDompetmu() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="09 / Aturan aman paling penting"
        title="Dua hal di dalam dompetmu"
        subtitle="Sebelum bikin dompet Web3, cukup ingat dua benda ini dan jangan sampai tertukar."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Safe to Share: Public Address */}
        <div className="liquid-glass rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E0F2FE] text-[#0284C7] px-3.5 py-1.5 text-[13px] font-medium">
              <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Boleh dibagikan ke teman</span>
            </div>

            <h3 className="text-[24px] font-medium text-[#0F172A]">
              Alamat Dompet
            </h3>

            <div className="rounded-xl bg-white/85 border border-[#0F172A]/10 px-4 py-3 font-mono text-[13.5px] text-[#0284C7] truncate">
              0x71C7656EC7ab88b0...976F
            </div>

            <p className="text-[15.5px] text-[#475569] leading-[1.6]">
              Fungsinya persis seperti <strong>nomor rekening</strong> supaya
              teman bisa mengirim aset ke kamu.
            </p>
          </div>

          <p className="text-[13.5px] text-[#64748B] pt-4 border-t border-[#0F172A]/8">
            Catatan: riwayat pengiriman di alamat ini terbuka dan bisa dilihat siapa saja.
          </p>
        </div>

        {/* Strictly Secret: 12 Words */}
        <div className="rounded-[28px] bg-[#FFF1F2]/90 border border-[#FDA4AF] p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] text-white px-3.5 py-1.5 text-[13px] font-medium">
              <Lock className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Rahasia, jangan dilihat siapa pun</span>
            </div>

            <h3 className="text-[24px] font-medium text-[#0F172A]">
              12 Kata Rahasia (Seed Phrase)
            </h3>

            <div className="rounded-xl bg-white/90 border border-[#FDA4AF]/70 px-4 py-3 font-mono text-[13px] text-[#9F1239] truncate">
              1. apple &nbsp; 2. river &nbsp; 3. cloud &nbsp; ... (12 kata)
            </div>

            <p className="text-[15.5px] text-[#334155] leading-[1.6]">
              Ini kunci utama dompetmu. Karena tidak ada tombol{" "}
              <strong>Lupa Password</strong>, catat di kertas dan jangan pernah
              di-screenshot atau dikirim ke siapa pun.
            </p>
          </div>

          <p className="text-[13.5px] text-[#BE123C] font-medium pt-4 border-t border-[#FDA4AF]/50">
            Bahkan mentor atau CS resmi tidak akan pernah meminta 12 kata ini.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
