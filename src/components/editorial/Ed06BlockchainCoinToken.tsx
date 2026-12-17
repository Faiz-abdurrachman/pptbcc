"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const LAYERS = [
  {
    level: "Lapisan 3",
    title: "Token (Aset di atas aplikasi)",
    def: "Aset digital yang dibuat lewat Smart Contract di atas blockchain yang sudah ada.",
    example: "USDC & USDT (dolar digital), tiket konser, sertifikat keanggotaan, poin voting.",
    accent: "bg-white/90 border-[#0F172A]/12",
  },
  {
    level: "Lapisan 2",
    title: "Native Coin (Aset bawaan jaringan)",
    def: "Koin asli milik satu jaringan blockchain. Dipakai membayar biaya komputasi (Gas) dan upah validator.",
    example: "BTC di jaringan Bitcoin, ETH di jaringan Ethereum, SOL di Solana.",
    accent: "bg-[#E0F2FE]/85 border-[#0284C7]/35",
  },
  {
    level: "Lapisan 1",
    title: "Blockchain (Infrastruktur dasar)",
    def: "Jaringan buku besar terdistribusi yang menyala 24/7 tempat transaksi dan kode dijalankan.",
    example: "Jaringan Ethereum, jaringan Bitcoin, jaringan Base.",
    accent: "bg-[#0F172A] border-[#0F172A] text-white",
  },
] as const;

export function Ed06BlockchainCoinToken() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Blockchain, Coin, dan Token"
        lead="Tiga istilah yang paling sering tertukar padahal berada di lapisan berbeda. Crypto hanyalah salah satu lapisan di atas infrastruktur blockchain."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 5 Cols: Architectural 3-Tier Visual Stack */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-5 space-y-3"
        >
          {LAYERS.map((layer, idx) => {
            const isBase = idx === 2;
            return (
              <div
                key={layer.level}
                className={`rounded-[18px] border px-5 py-4 ${layer.accent}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[11.5px] font-medium ${
                      isBase ? "text-[#38BDF8]" : "text-[#0284C7]"
                    }`}
                  >
                    {layer.level}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isBase ? "text-[#94A3B8]" : "text-[#64748B]"
                    }`}
                  >
                    {idx === 0
                      ? "Dibuat via kode"
                      : idx === 1
                        ? "Bahan bakar jaringan"
                        : "Pondasi 24/7"}
                  </span>
                </div>
                <p
                  className={`text-[17px] font-semibold ${
                    isBase ? "text-white" : "text-[#0F172A]"
                  }`}
                >
                  {layer.title}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* Right 7 Cols: Crisp Editorial Breakdown */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-7 divide-y divide-[#0F172A]/10"
        >
          {LAYERS.map((layer) => (
            <div key={layer.level} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-mono text-[12px] font-medium text-[#0284C7] shrink-0">
                  {layer.level}
                </span>
                <h3 className="text-[16.5px] font-semibold text-[#0F172A]">
                  {layer.title}
                </h3>
              </div>
              <p className="text-[14.5px] text-[#475569] leading-[1.55] mb-1.5">
                {layer.def}
              </p>
              <p className="text-[13.5px] text-[#0F172A]">
                <span className="text-[#64748B]">Contoh: </span>
                {layer.example}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
