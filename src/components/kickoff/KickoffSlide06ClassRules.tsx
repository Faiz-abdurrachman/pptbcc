"use client";

import React from "react";
import { motion } from "framer-motion";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const RULES_LIST = [
  {
    num: "01",
    title: "Mulai dari nol",
    detail: "Gak harus ngerti kripto atau jago ngoding dulu buat ikut.",
  },
  {
    num: "02",
    title: "Bukan kelas trading",
    detail: "Kita ngoding sistemnya, bukan tebak grafik harga koin.",
  },
  {
    num: "03",
    title: "Tanya aja kalau bingung",
    detail: "Error merah atau lupa klik di awal itu hal wajar.",
  },
  {
    num: "04",
    title: "Wajib bawa laptop",
    detail: "Setiap sesi langsung praktek bareng, bukan cuma dengar.",
  },
] as const;

export function KickoffSlide06ClassRules() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Aturan Main"
        title="Aturan Mainnya Simpel"
        subtitle="Empat hal yang bikin kelas tetap santai tapi jalan."
      />

      {/* Open Editorial Statement Rows (Zero Bento Box Grid!) */}
      <div className="liquid-glass rounded-[30px] px-6 sm:px-8 py-2 divide-y divide-[#0F172A]/[0.08]">
        {RULES_LIST.map((rule, idx) => (
          <motion.div
            key={rule.num}
            custom={idx}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8"
          >
            <div className="flex items-baseline gap-4 sm:gap-6">
              <span className="font-mono text-sm sm:text-base font-extrabold text-[#0284C7] shrink-0">
                {rule.num}
              </span>
              <h3 className="text-[20px] sm:text-[24px] font-extrabold tracking-tight text-[#0F172A]">
                {rule.title}
              </h3>
            </div>

            <p className="text-[14.5px] sm:text-[16px] text-[#475569] font-medium sm:text-right max-w-md pl-8 sm:pl-0">
              {rule.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
