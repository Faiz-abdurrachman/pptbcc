"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const TERMS = [
  {
    term: "Gas Fee",
    meaning: "Ongkos kecil yang dibayarkan ke jaringan supaya transaksimu diproses komputer di sana.",
    everyday: "Seperti ongkos kirim paket",
  },
  {
    term: "Testnet",
    meaning: "Ruang latihan Web3 memakai uang mainan yang 100% gratis, jadi kamu bisa mencoba tanpa takut rugi.",
    everyday: "Seperti mode latihan di game",
  },
  {
    term: "Block Explorer",
    meaning: "Website terbuka (seperti Etherscan) untuk melihat bukti apakah pengirimanmu sudah berhasil masuk.",
    everyday: "Seperti cek nomor resi paket",
  },
] as const;

export function P11TigaIstilahPenting() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="10 / Kamus super singkat"
        title="Tiga istilah yang sering muncul"
        subtitle="Saat mulai mencoba di slide berikutnya, tiga kata ini pasti muncul di layar. Artinya sesederhana ini."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] px-7 sm:px-10 py-3 divide-y divide-[#0F172A]/10"
      >
        {TERMS.map((item, idx) => (
          <div
            key={item.term}
            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
          >
            <div className="md:col-span-3 flex items-baseline gap-3">
              <span className="font-mono text-[13px] text-[#0284C7]">
                0{idx + 1}
              </span>
              <h3 className="text-[20px] font-medium text-[#0F172A]">
                {item.term}
              </h3>
            </div>

            <p className="md:col-span-6 text-[15.5px] text-[#334155] leading-[1.6]">
              {item.meaning}
            </p>

            <p className="md:col-span-3 text-[14px] font-medium text-[#0284C7] md:text-right">
              {item.everyday}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
