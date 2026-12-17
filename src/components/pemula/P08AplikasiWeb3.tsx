"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P08AplikasiWeb3() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="07 / Wujud aslinya di layar HP dan laptop"
        title="Apa itu Aplikasi Web3 (dApp)?"
        subtitle="Tampilan luarnya tetap website biasa yang akrab kamu lihat. Yang berubah cuma mesin di belakang layarnya."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left: Regular App */}
          <div className="space-y-3.5">
            <p className="text-[14px] font-medium text-[#64748B]">Website biasa (Web2)</p>

            <div className="rounded-2xl bg-white/90 border border-[#0F172A]/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[15px] font-medium text-[#0F172A]">Tampilan Website</span>
                <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[12px] text-[#475569]">
                  Login Google
                </span>
              </div>
              <p className="text-[14px] text-[#64748B]">
                Kamu klik tombol dan mengisi formulir seperti biasa.
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-[#94A3B8]" strokeWidth={1.7} />
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10 p-5">
              <p className="text-[15px] font-medium text-[#334155]">Server 1 Perusahaan</p>
              <p className="text-[14px] text-[#64748B] mt-1">
                Data disimpan tertutup di kantor pemilik aplikasi.
              </p>
            </div>
          </div>

          {/* Right: Web3 App (dApp) */}
          <div className="space-y-3.5">
            <p className="text-[14px] font-medium text-[#0284C7]">Aplikasi Web3 (dApp)</p>

            <div className="rounded-2xl bg-white/95 border border-[#7DD3FC] p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[15px] font-medium text-[#0F172A]">Tampilan Website</span>
                <span className="rounded-full bg-[#0284C7] px-3 py-1 text-[12px] font-medium text-white">
                  Hubungkan Dompet
                </span>
              </div>
              <p className="text-[14px] text-[#475569]">
                Tampilannya tetap website biasa, tidak perlu daftar email baru.
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
            </div>

            <div className="rounded-2xl bg-[#0F172A] p-5 text-white">
              <p className="text-[15px] font-medium text-[#38BDF8]">Blockchain &amp; Smart Contract</p>
              <p className="text-[14px] text-[#CBD5E1] mt-1">
                Aturan dan catatan datanya terbuka dan jalan otomatis 24 jam.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
