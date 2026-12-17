"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed09Web3Wallet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Apa Itu Web3 Wallet?"
        lead="Alat pengelola kunci kriptografi untuk membuktikan identitas dan menandatangani transaksi. Saldo tidak disimpan di dalam HP, tapi tetap hidup di blockchain."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-7 space-y-6"
      >
        {/* Top Conceptual Mental Model Strip */}
        <div className="rounded-[16px] bg-white/75 border border-[#0F172A]/10 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-[14px]">
            <span className="font-semibold text-[#0F172A]">Web3 Wallet (di Browser/HP)</span>
            <span className="text-[#64748B]">menyimpan kunci akses</span>
            <ArrowRight className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
            <span className="font-semibold text-[#0284C7]">Blockchain</span>
            <span className="text-[#64748B]">menyimpan catatan saldo &amp; aset</span>
          </div>
          <span className="font-mono text-[12px] text-[#475569] shrink-0">
            Padanan Web2: Password Manager + Tanda Tangan Digital
          </span>
        </div>

        {/* Clean 2-Column Vertical Divider Comparing Real Modern Wallet Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 md:divide-x divide-[#0F172A]/10">
          <div className="md:pr-7 space-y-2.5">
            <p className="font-mono text-[12px] font-medium text-[#0284C7]">
              Model 01 / Self-Custody (Kendali penuh)
            </p>
            <h3 className="text-[19px] font-semibold text-[#0F172A]">
              MetaMask, Rabby, Phantom
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.6]">
              Dipasang sebagai ekstensi browser atau aplikasi HP. Kamu langsung
              memegang 12 kata kunci sejak detik pertama dan bebas terhubung ke
              semua dApp dengan tombol <strong>Connect Wallet</strong>.
            </p>
            <p className="font-mono text-[12px] text-[#64748B] pt-1">
              Cocok untuk developer, praktek testnet, dan penyimpanan aset utama.
            </p>
          </div>

          <div className="pt-5 border-t border-[#0F172A]/10 md:pt-0 md:border-t-0 md:pl-7 space-y-2.5">
            <p className="font-mono text-[12px] font-medium text-[#475569]">
              Model 02 / Embedded Wallet (Ramah pemula)
            </p>
            <h3 className="text-[19px] font-semibold text-[#0F172A]">
              Login Email / Google (Farcaster, Polymarket)
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.6]">
              Di permukaan cukup login memakai Email atau Google agar tidak
              rumit. Di belakang layar, sistem otomatis membuatkan wallet
              kriptografi yang kuncinya tetap dapat kamu ekspor kapan saja.
            </p>
            <p className="font-mono text-[12px] text-[#64748B] pt-1">
              Catatan: tetap ada ketergantungan akses ke email sampai kuncinya kamu ekspor.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
