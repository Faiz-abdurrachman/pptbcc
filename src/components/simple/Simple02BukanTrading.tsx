"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Code2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Simple02BukanTrading() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 Kenalan / Luruskan Mitos"
        title="Bukan Kelas Trading Koin"
        subtitle="Di sini kita belajar teknologinya, bukan menebak grafik harga naik atau turun."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-subtle rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B] bg-white/80 border border-white px-3 py-1 rounded-full">
                Sisi Pasar (Trader)
              </span>
              <TrendingUp className="w-5 h-5 text-[#64748B]" strokeWidth={1.6} />
            </div>

            <h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#334155] leading-tight mb-3">
              Main Saham GoTo
            </h3>
            <p className="text-[16px] text-[#475569] leading-relaxed">
              Fokus memantau grafik harga, berita pasar, dan beli-jual aset koin.
            </p>
          </div>

          <span className="font-mono text-xs font-semibold text-[#64748B]">
            Bukan fokus Study Jam hari ini.
          </span>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-6 border border-[#7DD3FC]"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                Posisi Kita (Builder)
              </span>
              <Code2 className="w-5 h-5 text-[#0284C7]" strokeWidth={1.7} />
            </div>

            <h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#0F172A] leading-tight mb-3">
              Bikin Aplikasi Gojek
            </h3>
            <p className="text-[16px] text-[#0F172A] leading-relaxed font-medium">
              Fokus paham cara kerja sistemnya supaya suatu saat bisa membangun aplikasi Web3 sendiri.
            </p>
          </div>

          <span className="font-mono text-xs font-bold text-[#0284C7]">
            Ini yang kita pelajari di komunitas UBIC.
          </span>
        </motion.div>
      </div>
    </div>
  );
}
