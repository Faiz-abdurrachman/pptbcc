"use client";

import React from "react";
import { motion } from "framer-motion";
import { Newspaper, Smartphone, KeyRound, ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const ERAS = [
  {
    era: "WEB1",
    years: "1990 - 2004",
    action: "Baca",
    eng: "Read-Only",
    example: "Koran digital & web statis",
    desc: "Kita cuma bisa membuka halaman dan membaca tulisan. Belum bisa komentar atau bikin akun.",
    icon: Newspaper,
    highlight: false,
  },
  {
    era: "WEB2",
    years: "2005 - Sekarang",
    action: "Baca & Tulis",
    eng: "Read-Write",
    example: "Instagram, TikTok, Shopee",
    desc: "Kita bisa bikin konten dan transaksi, tapi akun dan datanya tetap milik server perusahaan.",
    icon: Smartphone,
    highlight: false,
  },
  {
    era: "WEB3",
    years: "Era Baru",
    action: "Baca, Tulis & Punya",
    eng: "Read-Write-Own",
    example: "Login pakai Web3 Wallet",
    desc: "Satu dompet untuk banyak aplikasi. Aset dan bukti kepemilikan ada di tanganmu sendiri.",
    icon: KeyRound,
    highlight: true,
  },
] as const;

export function Simple04EvolusiWeb3() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 Kenalan / Apa Itu Web3"
        title="Kenalan dengan Web3"
        subtitle="Evolusi internet cukup diingat lewat tiga kata: Baca, Tulis, dan Punya Sendiri."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {ERAS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.era}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className="relative flex items-stretch"
            >
              <div
                className={`flex-1 rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 ${
                  item.highlight
                    ? "liquid-glass-azure border border-[#7DD3FC]"
                    : "liquid-glass"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`font-mono text-xs font-extrabold px-3 py-1 rounded-full ${
                        item.highlight
                          ? "bg-[#0284C7] text-white"
                          : "bg-white/85 text-[#475569] border border-white"
                      }`}
                    >
                      {item.era}
                    </span>
                    <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                      <Icon
                        className={`w-5 h-5 ${
                          item.highlight ? "text-[#0284C7]" : "text-[#64748B]"
                        }`}
                        strokeWidth={1.65}
                      />
                    </div>
                  </div>

                  <p className="font-mono text-[11px] font-semibold text-[#64748B] mb-1">
                    {item.years}
                  </p>
                  <h3 className="text-[24px] sm:text-[26px] font-extrabold text-[#0F172A] leading-tight mb-1">
                    {item.action}
                  </h3>
                  <p
                    className={`font-mono text-xs font-bold mb-3 ${
                      item.highlight ? "text-[#0284C7]" : "text-[#64748B]"
                    }`}
                  >
                    {item.eng}
                  </p>
                  <p className="text-[14.5px] text-[#334155] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="rounded-full bg-white/80 border border-white px-3.5 py-1.5 text-xs font-semibold text-[#475569] self-start">
                  Contoh: {item.example}
                </div>
              </div>

              {idx < ERAS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#0284C7]/60"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
