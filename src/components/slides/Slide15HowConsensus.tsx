"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, ShieldCheck } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide15HowConsensus() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Cara Kerja 04"
        title="Konsensus: PoW vs. PoS"
        subtitle="Dua cara adil untuk memilih komputer mana yang berhak mencatat blok baru tanpa 1 bos."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* PoW */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-2xl bg-white border border-white flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#0F172A]" strokeWidth={1.6} />
                </div>
                <h3 className="text-[24px] font-extrabold text-[#0F172A]">
                  Proof of Work
                </h3>
              </div>
              <span className="font-mono text-xs font-bold text-[#475569] bg-white/90 border border-[#CBD5E1] px-3 py-1 rounded-full">
                BITCOIN
              </span>
            </div>

            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
              Analogi: Lomba Cepat Tebak Angka
            </p>
            <p className="text-[16.5px] text-[#334155] leading-relaxed">
              Miner adu cepat daya komputasi menebak angka Nonce sampai hash
              cocok. Sangat aman, tapi memakan listrik besar.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#0F172A]/[0.08] font-mono text-xs">
            <div>
              <span className="text-[10.5px] uppercase text-[#64748B] block">
                Jaminan
              </span>
              <span className="text-sm font-bold text-[#0F172A]">
                Listrik &amp; Hardware
              </span>
            </div>
            <div>
              <span className="text-[10.5px] uppercase text-[#64748B] block">
                Energi
              </span>
              <span className="text-sm font-bold text-[#E11D48]">
                Sangat Boros
              </span>
            </div>
          </div>
        </motion.div>

        {/* PoS */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="text-[24px] font-extrabold text-[#0F172A]">
                  Proof of Stake
                </h3>
              </div>
              <span className="font-mono text-xs font-bold text-white bg-[#0284C7] px-3 py-1 rounded-full">
                ETHEREUM
              </span>
            </div>

            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
              Analogi: Setor KTM + Uang Jaminan
            </p>
            <p className="text-[16.5px] text-[#0F172A] leading-relaxed font-medium">
              Validator menitipkan aset (<strong>Staking</strong>). Jujur dapat
              honor; ketahuan curang, jaminannya langsung disita (
              <strong>Slashing</strong>).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#0284C7]/20 font-mono text-xs">
            <div>
              <span className="text-[10.5px] uppercase text-[#0284C7] block">
                Jaminan
              </span>
              <span className="text-sm font-bold text-[#0F172A]">
                Staking &amp; Slashing
              </span>
            </div>
            <div>
              <span className="text-[10.5px] uppercase text-[#0284C7] block">
                Energi
              </span>
              <span className="text-sm font-bold text-[#059669]">
                ~99% Lebih Hemat
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
