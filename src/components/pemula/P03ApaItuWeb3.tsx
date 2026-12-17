"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P03ApaItuWeb3() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="02 / Kenalan dengan Web3"
        title="Lalu, apa itu Web3?"
        subtitle="Web3 adalah internet baru di mana akun, followers, dan barang digitalmu benar-benar jadi milikmu sendiri."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 md:divide-x divide-[#0F172A]/10">
          {/* Web2 Example */}
          <div className="space-y-5">
            <p className="text-[13.5px] font-medium text-[#64748B]">
              Di internet sekarang (Web2)
            </p>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/85 border border-[#0F172A]/10 px-4 py-3 flex-1">
                <p className="text-[14px] font-medium text-[#0F172A]">TikTok</p>
                <p className="text-[13px] text-[#64748B]">100.000 followers</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" strokeWidth={1.7} />
              <div className="rounded-2xl bg-[#FFF1F2]/80 border border-[#FDA4AF] px-4 py-3 flex-1">
                <p className="text-[14px] font-medium text-[#0F172A]">Aplikasi baru</p>
                <p className="text-[13px] text-[#E11D48] font-medium">Mulai dari 0</p>
              </div>
            </div>
            <p className="text-[15.5px] text-[#475569] leading-[1.6]">
              Followers dan akunmu ketinggalan di dalam komputer perusahaan lama.
            </p>
          </div>

          {/* Web3 Example */}
          <div className="pt-6 border-t border-[#0F172A]/10 md:pt-0 md:border-t-0 md:pl-12 space-y-5">
            <p className="text-[13.5px] font-medium text-[#0284C7]">
              Di internet Web3
            </p>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#E0F2FE]/80 border border-[#7DD3FC] px-4 py-3 flex-1">
                <p className="text-[14px] font-medium text-[#0F172A]">Aplikasi A</p>
                <p className="text-[13px] text-[#0284C7]">100.000 followers</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={1.7} />
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] px-4 py-3 flex-1">
                <p className="text-[14px] font-medium text-[#0F172A]">Aplikasi B</p>
                <p className="text-[13px] text-[#059669] font-medium">Tetap 100.000</p>
              </div>
            </div>
            <p className="text-[15.5px] text-[#0F172A] leading-[1.6]">
              Akun dan followers menempel di kuncimu sendiri, jadi bisa langsung dibawa pindah aplikasi.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
