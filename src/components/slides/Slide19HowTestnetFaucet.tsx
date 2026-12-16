"use client";

import React from "react";
import { motion } from "framer-motion";
import { TestTube2, Droplets } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide19HowTestnetFaucet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Ruang Latihan Gratis"
        title="Testnet & Faucet: 100% Gratis"
        subtitle="Praktek hari ini tidak keluar uang sepeser pun, tapi mekanismenya 100% sama dengan jaringan asli."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="h-11 w-11 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center">
                <TestTube2 className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-xs font-bold text-[#0284C7] bg-white/90 px-3 py-1 rounded-full">
                Sepolia / Base Sepolia
              </span>
            </div>

            <h3 className="text-[28px] font-extrabold text-[#0F172A] mb-3">
              Testnet
            </h3>
            <p className="text-[16.5px] text-[#0F172A] leading-relaxed font-medium">
              Ibarat <strong>training ground</strong> di game sebelum main
              ranked. Tempat aman buat latihan kirim transaksi dan uji coba kode
              Smart Contract.
            </p>
          </div>

          <span className="font-mono text-xs font-bold text-[#0284C7] pt-4 border-t border-[#0284C7]/20">
            Uang mainan, cara kerja 100% asli
          </span>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="h-11 w-11 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center">
                <Droplets className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-xs font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full">
                ETH Gratis
              </span>
            </div>

            <h3 className="text-[28px] font-extrabold text-[#0F172A] mb-3">
              Faucet
            </h3>
            <p className="text-[16.5px] text-[#334155] leading-relaxed">
              Ibarat <strong>keran air minum isi ulang gratis</strong> di
              kampus. Cukup tempel Public Address{" "}
              <code className="font-mono text-sm bg-white px-1.5 py-0.5 rounded text-[#0284C7]">
                0x...
              </code>
              , saldo uji langsung masuk (atau dikirim mentor lewat grup WA).
            </p>
          </div>

          <span className="font-mono text-xs font-bold text-[#475569] pt-4 border-t border-[#0F172A]/[0.08]">
            Nol rupiah, siap langsung praktek
          </span>
        </motion.div>
      </div>
    </div>
  );
}
