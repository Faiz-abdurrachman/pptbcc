"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Zap, Leaf, Ban, Scale } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type FocusMode = "both" | "pow" | "pos";

const ROWS = [
  {
    aspect: "Aktor & Cara Kerja",
    pow: "Miner mengadu kecepatan komputasi menebak Nonce hingga hash valid.",
    pos: "Validator mengunci aset kripto (Staking) untuk dipilih memvalidasi blok.",
    icon: Cpu,
  },
  {
    aspect: "Mekanisme Hukuman",
    pow: "Biaya listrik dan perangkat keras terbuang sia-sia jika blok tidak valid.",
    pos: "Slashing — aset jaminan validator otomatis dipotong bila terbukti curang.",
    icon: Ban,
  },
  {
    aspect: "Konsumsi Energi",
    pow: "Sangat tinggi; membutuhkan perangkat keras khusus dan daya listrik besar.",
    pos: "Sangat hemat (~99% lebih efisien); cukup berjalan di komputer standar.",
    icon: Leaf,
  },
  {
    aspect: "Contoh Jaringan",
    pow: "Bitcoin — teruji sejak 2009 sebagai sistem uang digital peer-to-peer.",
    pos: "Ethereum (sejak The Merge 2022) — jaringan Smart Contract yang dipakai Day 2.",
    icon: Scale,
  },
] as const;

export function Slide12PowVsPos() {
  const [focus, setFocus] = useState<FocusMode>("both");

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 2A · Mekanisme Konsensus"
        title="Proof of Work vs. Proof of Stake"
        subtitle="Dua pendekatan arsitektural untuk menjaga kejujuran ribuan Node tanpa admin pusat."
        rightSlot={
          <div className="liquid-glass-subtle rounded-full p-1 inline-flex gap-1">
            {(
              [
                { id: "both", label: "Semua" },
                { id: "pow", label: "Fokus PoW" },
                { id: "pos", label: "Fokus PoS" },
              ] as const
            ).map((opt) => (
              <motion.button
                key={opt.id}
                type="button"
                onClick={() => setFocus(opt.id)}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className={`relative rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  focus === opt.id ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {focus === opt.id && (
                  <motion.span
                    layoutId="consensus-focus-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#0284C7]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </motion.button>
            ))}
          </div>
        }
      />

      {/* Architectural Comparison Table */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] overflow-hidden"
      >
        {/* Column Headers (Desktop) */}
        <div className="hidden lg:grid grid-cols-12 border-b border-[#0F172A]/[0.08] bg-white/45">
          <div className="col-span-3 px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#475569]">
            Dimensi Arsitektur
          </div>
          <div
            className={`col-span-4 px-6 py-4 border-l border-[#0F172A]/[0.07] transition-opacity ${
              focus === "pos" ? "opacity-40" : "opacity-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#0F172A]" strokeWidth={1.5} />
              <span className="font-extrabold text-[16px] text-[#0F172A]">
                Proof of Work (PoW)
              </span>
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#475569] border border-[#CBD5E1]">
                BITCOIN
              </span>
            </div>
          </div>
          <div
            className={`col-span-5 px-6 py-4 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/45 transition-opacity ${
              focus === "pow" ? "opacity-40" : "opacity-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
              <span className="font-extrabold text-[16px] text-[#0F172A]">
                Proof of Stake (PoS)
              </span>
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0284C7] text-white">
                ETHEREUM
              </span>
            </div>
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="divide-y divide-[#0F172A]/[0.07]">
          {ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.aspect}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-3 px-5 sm:px-6 pt-4 pb-2 lg:py-4 flex items-center gap-2.5 bg-white/25 lg:bg-transparent">
                  <Icon
                    className="w-4 h-4 text-[#0284C7] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="font-bold text-[14.5px] text-[#0F172A]">
                    {row.aspect}
                  </span>
                </div>

                <div
                  className={`lg:col-span-4 px-5 sm:px-6 py-2.5 lg:py-4 lg:border-l border-[#0F172A]/[0.07] transition-opacity ${
                    focus === "pos" ? "opacity-35" : "opacity-100"
                  }`}
                >
                  <span className="lg:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-[#475569] block mb-0.5">
                    Proof of Work (Bitcoin)
                  </span>
                  <p className="text-[14.5px] text-[#475569] leading-relaxed">
                    {row.pow}
                  </p>
                </div>

                <div
                  className={`lg:col-span-5 px-5 sm:px-6 pb-4 pt-2 lg:py-4 lg:border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/25 transition-opacity ${
                    focus === "pow" ? "opacity-35" : "opacity-100"
                  }`}
                >
                  <span className="lg:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7] block mb-0.5">
                    Proof of Stake (Ethereum)
                  </span>
                  <p className="text-[14.5px] text-[#0F172A] font-medium leading-relaxed">
                    {row.pos}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Core Takeaway Footnote */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="mt-4 liquid-glass-subtle rounded-[18px] px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14.5px]"
      >
        <span className="font-semibold text-[#0F172A]">
          <span className="text-[#475569]">PoW</span> mengamankan jaringan lewat{" "}
          <strong>tenaga listrik</strong> ·{" "}
          <span className="text-[#0284C7]">PoS</span> mengamankan jaringan lewat{" "}
          <strong>risiko kehilangan uang jaminan</strong>.
        </span>
        <span className="font-mono text-xs text-[#0284C7] font-semibold shrink-0">
          Hash &amp; Node tetap sama
        </span>
      </motion.div>
    </div>
  );
}
