"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Wallet,
  BookMarked,
  Rocket,
  Layers,
} from "lucide-react";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Simple01CoverProps {
  onStart?: () => void;
}

const ROADMAP_STEPS = [
  {
    num: "01",
    label: "Paham Dasar",
    detail: "Beda Web2, Web3, Blockchain & Crypto",
    icon: Compass,
  },
  {
    num: "02",
    label: "Kenal Wallet & Aman",
    detail: "Cara kerja dompet & 3 aturan selamat",
    icon: Wallet,
  },
  {
    num: "03",
    label: "Kamus Istilah Web3",
    detail: "6 kata wajib yang sering kamu temui",
    icon: BookMarked,
  },
  {
    num: "04",
    label: "Coba Langsung Gratis",
    detail: "Kirim transaksi pertama di Testnet",
    icon: Rocket,
  },
] as const;

export function Simple01Cover({ onStart }: Simple01CoverProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Calm Editorial Headline */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex flex-wrap items-center gap-2.5 mb-6"
          >
            <span className="liquid-glass-azure rounded-full px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-bold tracking-[0.06em] text-[#0284C7] uppercase">
              UBIC × HIMA Informatika
            </span>
            <span className="liquid-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#475569] uppercase">
              <Layers className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
              Panduan Pemula / 13 Slide
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="text-[40px] sm:text-[52px] lg:text-[62px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#0F172A]"
          >
            Mulai dari Nol:
            <br />
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] bg-clip-text text-transparent">
              Web3 &amp; Blockchain
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-5 text-[16px] sm:text-[18.5px] text-[#475569] leading-[1.55] max-w-lg font-medium"
          >
            Poin-poin inti untuk kamu yang baru pertama kali masuk ke dunia
            Web3. Ringan, urut, dan langsung kebayang.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {onStart && (
              <motion.button
                type="button"
                onClick={onStart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className="glass-interactive inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-6 py-3 text-[15px] font-semibold shadow-[0_14px_30px_-8px_rgba(2,132,199,0.45)] cursor-pointer"
              >
                <span>Mulai Presentasi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </motion.button>
            )}

            <Link
              href="/lengkap#slide-1"
              className="liquid-pill rounded-full px-5 py-3 inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F172A] hover:border-[#7DD3FC] transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
              <span>Materi Lengkap (26 Slide)</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Clean 4-Step Visual Journey Card */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...AGAR_SPRING, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="liquid-glass-elevated rounded-[30px] p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                Alur Belajar Hari Ini
              </span>
              <Link
                href="/kickoff#slide-1"
                className="font-mono text-[11px] font-semibold text-[#64748B] hover:text-[#0284C7] transition-colors"
              >
                Deck Kickoff
              </Link>
            </div>

            {ROADMAP_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-[20px] bg-white/80 border border-white px-4 py-3.5 flex items-center gap-3.5"
                >
                  <div className="h-10 w-10 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-extrabold text-[#0284C7]">
                        {step.num}
                      </span>
                      <h3 className="text-[15px] font-extrabold text-[#0F172A]">
                        {step.label}
                      </h3>
                    </div>
                    <p className="text-[13px] text-[#475569] leading-snug">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
