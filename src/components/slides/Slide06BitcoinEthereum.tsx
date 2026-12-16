"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide06BitcoinEthereum() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Evolusi Blockchain"
        title="Dari Kalkulator ke Smartphone"
        subtitle="Awalnya blockchain cuma buat kirim nilai, lalu berkembang jadi komputer yang bisa diisi kode."
      />

      <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
        {/* Bitcoin */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[30px] p-7 flex flex-col justify-between gap-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-block font-mono text-xs font-bold text-[#475569] bg-white/85 px-3 py-1 rounded-full mb-3">
                2008 / BITCOIN
              </span>
              <h3 className="text-[28px] font-extrabold text-[#0F172A] leading-tight">
                Satoshi Nakamoto
              </h3>
              <p className="mt-3 text-[16px] text-[#475569] leading-relaxed">
                Kirim nilai antar orang tanpa bank. Fokus pada satu tugas super
                aman.
              </p>
            </div>

            <svg viewBox="0 0 80 92" className="w-[72px] h-auto shrink-0" aria-hidden="true">
              <rect x="4" y="4" width="72" height="84" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
              <rect x="13" y="14" width="54" height="20" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="61" y="28" textAnchor="end" fill="#0F172A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">+1 BTC</text>
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect key={`${r}-${c}`} x={13 + c * 19} y={42 + r * 14} width="14" height="9" rx="3" fill={r === 2 && c === 2 ? "#475569" : "#E2E8F0"} />
                ))
              )}
            </svg>
          </div>

          <div className="pt-4 border-t border-[#0F172A]/[0.08]">
            <span className="font-mono text-[10.5px] font-bold uppercase text-[#64748B] block">
              Analogi
            </span>
            <span className="text-2xl font-extrabold text-[#0F172A]">
              Kalkulator
            </span>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-1 flex lg:flex-col items-center justify-center"
        >
          <div className="liquid-glass-azure h-11 w-11 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight
              className="w-5 h-5 text-[#0284C7] rotate-90 lg:rotate-0"
              strokeWidth={1.8}
            />
          </div>
        </motion.div>

        {/* Ethereum */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-azure rounded-[30px] p-7 flex flex-col justify-between gap-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-block font-mono text-xs font-bold text-white bg-[#0284C7] px-3 py-1 rounded-full mb-3">
                2015 / ETHEREUM
              </span>
              <h3 className="text-[28px] font-extrabold text-[#0F172A] leading-tight">
                Vitalik Buterin
              </h3>
              <p className="mt-3 text-[16px] text-[#0F172A] leading-relaxed font-medium">
                Bisa diisi kode program otomatis bernama{" "}
                <strong className="text-[#0284C7]">Smart Contract</strong> untuk
                membuat aplikasi apa saja.
              </p>
            </div>

            <svg viewBox="0 0 80 92" className="w-[72px] h-auto shrink-0" aria-hidden="true">
              <rect x="9" y="4" width="62" height="84" rx="15" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <rect x="30" y="10" width="20" height="3.5" rx="1.75" fill="#BAE6FD" />
              <rect x="17" y="21" width="20" height="19" rx="6" fill="#0284C7" />
              <rect x="43" y="21" width="20" height="19" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
              <rect x="17" y="46" width="20" height="19" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
              <rect x="43" y="46" width="20" height="19" rx="6" fill="#0EA5E9" />
              <rect x="27" y="78" width="26" height="3.5" rx="1.75" fill="#0284C7" opacity="0.45" />
            </svg>
          </div>

          <div className="pt-4 border-t border-[#0284C7]/20">
            <span className="font-mono text-[10.5px] font-bold uppercase text-[#0284C7] block">
              Analogi
            </span>
            <span className="text-2xl font-extrabold text-[#0F172A]">
              Smartphone
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
