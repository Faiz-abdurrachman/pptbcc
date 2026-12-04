"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Smartphone } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide05DuaTokoh() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1B · Sejarah Kunci"
        title="Dua Tokoh Kunci: Dari Uang ke Kode"
        subtitle="Bagaimana blockchain berevolusi dari buku kas digital menjadi komputer dunia yang bisa diprogram."
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-11 gap-4 lg:gap-3 items-stretch">
        {/* Left Dossier — Satoshi Nakamoto */}
        <motion.article
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#475569] bg-white/80 border border-white px-3 py-1 rounded-full">
                2008 · BITCOIN
              </span>
              <div className="h-10 w-10 rounded-2xl bg-white/80 border border-white flex items-center justify-center">
                <Calculator className="w-5 h-5 text-[#0F172A]" strokeWidth={1.5} />
              </div>
            </div>

            <h3 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Satoshi Nakamoto
            </h3>
            <p className="font-mono text-xs text-[#475569] mt-1">
              Sosok Anonim · Pencipta Blockchain Pertama
            </p>

            <div className="mt-5 space-y-3 text-[15px] text-[#0F172A] leading-relaxed">
              <p>
                Menciptakan sistem uang digital{" "}
                <span className="font-semibold">peer-to-peer</span> tanpa
                perantara bank atau admin pusat.
              </p>
              <p className="text-[#475569]">
                Sangat aman, kokoh, dan terfokus pada satu fungsi utama:
                mencatat perpindahan nilai.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#0F172A]/[0.08] flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] block">
                Analogi Perangkat
              </span>
              <span className="text-lg font-extrabold text-[#0F172A]">
                Kalkulator
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#475569] bg-white/70 px-3 py-1 rounded-full border border-white">
              Kirim-Terima Nilai
            </span>
          </div>
        </motion.article>

        {/* Center Timeline Bridge */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-1"
        >
          <div className="h-px flex-1 lg:h-auto lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#0284C7]/40 to-transparent" />
          <div className="liquid-glass-azure h-11 w-11 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight
              className="w-5 h-5 text-[#0284C7] rotate-90 lg:rotate-0"
              strokeWidth={1.5}
            />
          </div>
          <div className="h-px flex-1 lg:h-auto lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#0284C7]/40 to-transparent" />
        </motion.div>

        {/* Right Dossier — Vitalik Buterin */}
        <motion.article
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
        >
          {/* Minimalist Smart Contract Blueprint Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 120"
            className="hidden sm:block pointer-events-none absolute -right-4 -top-4 w-40 h-28 opacity-25"
            fill="none"
          >
            <rect x="20" y="16" width="52" height="36" rx="8" stroke="#0284C7" strokeWidth="1.4" />
            <rect x="92" y="16" width="52" height="36" rx="8" stroke="#0284C7" strokeWidth="1.4" />
            <rect x="56" y="68" width="52" height="36" rx="8" stroke="#0284C7" strokeWidth="1.4" />
            <path d="M46 52 V68 H56 M118 52 V68 H108" stroke="#0284C7" strokeWidth="1.2" />
          </svg>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                2015 · ETHEREUM
              </span>
              <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-[#0284C7]" strokeWidth={1.5} />
              </div>
            </div>

            <h3 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Vitalik Buterin
            </h3>
            <p className="font-mono text-xs text-[#0284C7] font-semibold mt-1">
              Pencipta Ethereum &amp; Smart Contract
            </p>

            <div className="mt-5 space-y-3 text-[15px] text-[#0F172A] leading-relaxed font-medium">
              <p>
                Memperluas blockchain agar tidak sekadar mencatat saldo,
                melainkan dapat mengeksekusi kode program otomatis (
                <span className="font-bold text-[#0284C7]">Smart Contract</span>
                ).
              </p>
              <p className="text-[#475569] font-normal">
                Membuka pintu bagi developer Informatika membangun aplikasi
                voting, sertifikasi, hingga protokol keuangan terdesentralisasi.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-[#0284C7]/20 flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0284C7] block">
                Analogi Perangkat
              </span>
              <span className="text-lg font-extrabold text-[#0F172A]">
                Smartphone
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-white/85 px-3 py-1 rounded-full border border-white">
              Fokus Ngoding Day 2
            </span>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
