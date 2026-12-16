"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Fuel, AlertCircle } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide07TambalanKonsensus() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Rakit 04 / Aturan Main & Anti-Spam"
        title="Siapa Boleh Nulis Halaman Baru?"
        subtitle="Kalau 50 orang rebutan nulis barengan atau ada yang iseng spam sejuta transaksi, ini solusinya."
      />

      <div className="space-y-4">
        {/* Celah Banner */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-center gap-3"
        >
          <AlertCircle
            className="w-4 h-4 text-[#0284C7] shrink-0"
            strokeWidth={1.8}
          />
          <p className="text-[14px] text-[#0F172A] font-semibold">
            Tanpa 1 bos, jaringan pakai{" "}
            <strong className="text-[#0284C7]">Konsensus</strong> untuk memilih
            siapa yang berhak menulis blok baru secara adil:
          </p>
        </motion.div>

        {/* Clean PoW vs PoS Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Proof of Work */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass rounded-[28px] p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#0F172A]" strokeWidth={1.75} />
                  <h3 className="text-[20px] font-extrabold text-[#0F172A]">
                    Proof of Work (PoW)
                  </h3>
                </div>
                <span className="font-mono text-[10.5px] font-bold text-[#475569] bg-white/85 border border-[#CBD5E1] px-2.5 py-0.5 rounded-full">
                  BITCOIN
                </span>
              </div>

              <p className="font-mono text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">
                Analogi: Lomba Cepat Tebak Angka
              </p>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Komputer (Miner) adu cepat menebak angka acak (Nonce) sampai
                hash cocok. Yang tercepat boleh mencatat blok baru dan dapat
                upah.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#0F172A]/[0.08] font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase text-[#64748B] block">
                  Jaminan Kejujuran
                </span>
                <span className="font-bold text-[#0F172A]">
                  Listrik &amp; Hardware
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#64748B] block">
                  Efisiensi Energi
                </span>
                <span className="font-bold text-[#E11D48]">Sangat Boros</span>
              </div>
            </div>
          </motion.div>

          {/* Proof of Stake */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass-azure rounded-[28px] p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-[#0284C7]"
                    strokeWidth={1.75}
                  />
                  <h3 className="text-[20px] font-extrabold text-[#0F172A]">
                    Proof of Stake (PoS)
                  </h3>
                </div>
                <span className="font-mono text-[10.5px] font-bold text-white bg-[#0284C7] px-2.5 py-0.5 rounded-full">
                  ETHEREUM
                </span>
              </div>

              <p className="font-mono text-xs font-bold text-[#0284C7] uppercase tracking-wider mb-1">
                Analogi: Setor KTM + Uang Jaminan
              </p>
              <p className="text-[15px] text-[#0F172A] leading-relaxed font-medium">
                Validator menitipkan aset jaminan (<strong>Staking</strong>).
                Jujur dapat upah; ketahuan curang, jaminannya langsung disita (
                <strong>Slashing</strong>).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#0284C7]/20 font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase text-[#0284C7] block">
                  Jaminan Kejujuran
                </span>
                <span className="font-bold text-[#0F172A]">
                  Staking &amp; Slashing
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#0284C7] block">
                  Efisiensi Energi
                </span>
                <span className="font-bold text-[#059669]">
                  ~99% Lebih Hemat
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gas Fee Anti-Spam Bar */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-elevated rounded-[22px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-l-[#0284C7]"
        >
          <div className="flex items-start sm:items-center gap-3">
            <Fuel
              className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
              strokeWidth={1.6}
            />
            <p className="text-[14.5px] text-[#0F172A] leading-snug">
              <strong className="text-[#0284C7]">Rem Anti-Spam (Gas Fee):</strong>{" "}
              Seperti tarif ojol saat jam sibuk. Murni upah bagi pencatat blok
              agar orang iseng tidak bisa bikin spam atau <em>infinite loop</em>.
            </p>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
            Mesin Lengkap!
          </span>
        </motion.div>
      </div>
    </div>
  );
}
