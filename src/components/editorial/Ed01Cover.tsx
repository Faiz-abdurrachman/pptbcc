"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

interface Ed01CoverProps {
  onStart?: () => void;
}

export function Ed01Cover({ onStart }: Ed01CoverProps) {
  return (
    <div className="w-full flex flex-col justify-center py-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Calm Typographic Focus */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="font-mono text-[12.5px] font-medium text-[#0284C7] mb-4"
          >
            UBIC × HIMA Informatika / Pengantar Dasar
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="text-[40px] sm:text-[54px] lg:text-[62px] font-semibold tracking-[-0.035em] leading-[1.05] text-[#0F172A]"
          >
            Web3 &amp; Blockchain
            <span className="block text-[#475569] font-normal mt-1.5 text-[26px] sm:text-[34px] lg:text-[38px] tracking-[-0.02em]">
              dari konsep umum hingga istilah harian
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="mt-6 text-[16px] sm:text-[17.5px] text-[#475569] leading-[1.6] max-w-lg"
          >
            Panduan terstruktur untuk pemula yang baru pertama kali masuk ke
            ekosistem Web3. Dimulai dari perbandingan dengan Web2, lapisan
            blockchain, hingga cara kerja wallet dan transaksi.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {onStart && (
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] text-white px-5 py-3 text-[15px] font-medium transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <span>Mulai membaca</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}

            <Link
              href="/lengkap#slide-1"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#334155] hover:text-[#0284C7] transition-colors px-2 py-2"
            >
              <span>Materi pendalaman (26 slide)</span>
              <ArrowUpRight className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
            </Link>

            <Link
              href="/kickoff#slide-1"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#64748B] hover:text-[#0F172A] transition-colors px-2 py-2"
            >
              <span>Deck Kickoff</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Single Architectural 3-Layer Funnel Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EDITORIAL_EASE }}
          className="lg:col-span-5"
        >
          <div className="liquid-glass rounded-[22px] p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#0F172A]/10">
              <span className="font-mono text-[12px] font-medium text-[#475569]">
                Alur bahasan (Umum ke Spesifik)
              </span>
              <span className="font-mono text-[12px] text-[#0284C7] tabular-nums">
                15 slide
              </span>
            </div>

            <div className="space-y-0 divide-y divide-[#0F172A]/8">
              {[
                {
                  step: "01",
                  title: "Peta Besar Internet",
                  desc: "Definisi Web3 dan perbandingan langsung dengan Web2",
                },
                {
                  step: "02",
                  title: "Lapisan Infrastruktur",
                  desc: "Blockchain, cara kerja blok, Coin, dan Token",
                },
                {
                  step: "03",
                  title: "Lapisan Program",
                  desc: "Smart Contract dan arsitektur aplikasi Web3 (dApp)",
                },
                {
                  step: "04",
                  title: "Istilah Harian Pemula",
                  desc: "Wallet, Keys, Gas Fee, Testnet, dan Block Explorer",
                },
                {
                  step: "05",
                  title: "Penilaian & Roadmap",
                  desc: "Kapan tidak pakai blockchain dan langkah pertama",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
                >
                  <span className="font-mono text-[12px] font-medium text-[#0284C7] tabular-nums shrink-0 w-5">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-[#0F172A] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[13.5px] text-[#64748B] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
