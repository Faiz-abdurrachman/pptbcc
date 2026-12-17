"use client";

import React from "react";
import { motion } from "framer-motion";
import { KeyRound, ShieldCheck, ArrowRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P09Web3Wallet() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="08 / Alat pertama buat masuk ke Web3"
        title="Apa itu Web3 Wallet?"
        subtitle="Namanya memang dompet, tapi bukan tempat menyimpan uang di HP seperti GoPay. Dompet Web3 itu seperti gantungan kunci."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10 space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-11 gap-6 items-center">
          {/* Left: Wallet = Keychain */}
          <div className="md:col-span-5 rounded-[22px] bg-white/90 border border-white p-6 space-y-3">
            <div className="h-11 w-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
              <KeyRound className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <p className="text-[13px] font-medium text-[#0284C7]">
              Di HP atau browser kamu (MetaMask / Rabby)
            </p>
            <h3 className="text-[21px] font-medium text-[#0F172A]">
              Hanya menyimpan kunci akses
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.6]">
              Dipakai untuk membuka pintu aplikasi Web3 dan menyetujui pengiriman aset.
            </p>
          </div>

          {/* Center Connector */}
          <div className="md:col-span-1 flex flex-col items-center justify-center gap-1 text-[#0284C7]">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" strokeWidth={1.7} />
          </div>

          {/* Right: Blockchain = Vault */}
          <div className="md:col-span-5 rounded-[22px] bg-[#0F172A] p-6 text-white space-y-3">
            <div className="h-11 w-11 rounded-2xl bg-white/10 text-[#38BDF8] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <p className="text-[13px] font-medium text-[#38BDF8]">
              Di jaringan Blockchain
            </p>
            <h3 className="text-[21px] font-medium text-white">
              Saldo &amp; asetmu disimpan di sini
            </h3>
            <p className="text-[14.5px] text-[#CBD5E1] leading-[1.6]">
              Semua catatan asetmu hidup aman di jaringan, bukan di memori HP.
            </p>
          </div>
        </div>

        <p className="text-[15.5px] text-[#0F172A] text-center font-medium">
          Jadi kalau HP atau laptopmu rusak, asetmu tidak ikut hilang selama kamu masih menyimpan kuncinya.
        </p>
      </motion.div>
    </div>
  );
}
