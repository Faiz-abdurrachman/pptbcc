"use client";

import React from "react";
import { motion } from "framer-motion";
import { Newspaper, Smartphone, KeyRound, ArrowRight, PlaySquare } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const ERAS = [
  {
    era: "WEB1",
    years: "1990 - 2004",
    action: "Baca",
    eng: "Read-Only",
    example: "Koran digital & web statis",
    desc: "Cuma bisa membuka halaman dan membaca tulisan. Belum bisa komentar atau bikin akun.",
    icon: Newspaper,
    highlight: false,
  },
  {
    era: "WEB2",
    years: "2005 - Sekarang",
    action: "Baca & Tulis",
    eng: "Read-Write",
    example: "Instagram, TikTok, Shopee",
    desc: "Bisa bikin konten dan transaksi, tapi akun dan followers tetap dikunci di server perusahaan.",
    icon: Smartphone,
    highlight: false,
  },
  {
    era: "WEB3",
    years: "Era Baru",
    action: "Baca, Tulis & Punya",
    eng: "Read-Write-Own",
    example: "Farcaster & Lens (Sosmed Web3)",
    desc: "Satu dompet untuk banyak aplikasi. Akun, data, dan bukti kepemilikan ada di tanganmu sendiri.",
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch mb-4">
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
                className={`flex-1 rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                  item.highlight
                    ? "liquid-glass-azure border border-[#7DD3FC]"
                    : "liquid-glass"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-extrabold px-3 py-1 rounded-full ${
                        item.highlight
                          ? "bg-[#0284C7] text-white"
                          : "bg-white/85 text-[#475569] border border-white"
                      }`}
                    >
                      {item.era}
                    </span>
                    <div className="h-9 w-9 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                      <Icon
                        className={`w-4.5 h-4.5 ${
                          item.highlight ? "text-[#0284C7]" : "text-[#64748B]"
                        }`}
                        strokeWidth={1.65}
                      />
                    </div>
                  </div>

                  <p className="font-mono text-[11px] font-semibold text-[#64748B] mb-0.5">
                    {item.years}
                  </p>
                  <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0F172A] leading-tight mb-1">
                    {item.action}
                  </h3>
                  <p
                    className={`font-mono text-xs font-bold mb-2.5 ${
                      item.highlight ? "text-[#0284C7]" : "text-[#64748B]"
                    }`}
                  >
                    {item.eng}
                  </p>
                  <p className="text-[14px] text-[#334155] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="rounded-full bg-white/80 border border-white px-3 py-1.5 text-xs font-semibold text-[#475569] self-start">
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

      {/* Concrete Analogy Strip: What if TikTok was built on Web3? */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[22px] p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="h-9 w-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
            <PlaySquare className="w-4.5 h-4.5" strokeWidth={1.75} />
          </div>
          <div>
            <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#0284C7]">
              Analogi Nyata (Sudah Ada!)
            </span>
            <p className="text-[14.5px] font-extrabold text-[#0F172A]">
              Kalau TikTok Dibikin Web3?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1 lg:max-w-[740px]">
          <div className="rounded-[16px] bg-white/75 border border-white px-3.5 py-2.5">
            <span className="font-mono text-[10.5px] font-bold text-[#64748B] uppercase">
              TikTok Biasa (Web2)
            </span>
            <p className="text-[13px] text-[#334155] leading-snug mt-0.5">
              Pindah ke Reels = <strong>100rb followers mulai dari 0 lagi</strong> (dikunci server).
            </p>
          </div>

          <div className="rounded-[16px] bg-[#E0F2FE]/80 border border-[#7DD3FC] px-3.5 py-2.5">
            <span className="font-mono text-[10.5px] font-bold text-[#0284C7] uppercase">
              Versi Web3 (Lens / Farcaster)
            </span>
            <p className="text-[13px] text-[#0F172A] leading-snug mt-0.5">
              Pindah aplikasi pakai Wallet sama = <strong>followers ikut terbawa otomatis!</strong>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
