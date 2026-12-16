"use client";

import React from "react";
import { motion } from "framer-motion";
import { LockKeyhole, ShieldCheck, Globe2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const REASONS = [
  {
    num: "01",
    title: "Paham Mesin Internet",
    tag: "Git, HTTPS, SSH",
    line: "Kriptografi Hash dan kunci privat yang kita pelajari juga menjalankan keamanan internet sehari-hari.",
    icon: LockKeyhole,
  },
  {
    num: "02",
    title: "Disiplin Ngoding Aman",
    tag: "Security-First",
    line: "Kode Smart Contract bersifat permanen, melatih kebiasaan menulis kode bersih dan sadar celah keamanan.",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "Peluang Global Sejak Kuliah",
    tag: "Hackathon & Open-Source",
    line: "Akses terbuka untuk portofolio GitHub, proyek open-source, hingga kompetisi hackathon internasional.",
    icon: Globe2,
  },
] as const;

export function Slide11WhyForInformatics() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Buat Mahasiswa Informatika"
        title="Apa Untungnya Belajar Ini?"
        subtitle="Walau nanti kerja di web atau mobile biasa, tiga bekal ini tetap kepakai."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {REASONS.map((item, idx) => {
          const Icon = item.icon;
          const isHighlight = idx === 2;
          return (
            <motion.div
              key={item.num}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className={`rounded-[30px] p-7 flex flex-col justify-between gap-6 ${
                isHighlight ? "liquid-glass-azure" : "liquid-glass"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-3xl font-extrabold text-[#0284C7]">
                    {item.num}
                  </span>
                  <div className="h-11 w-11 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
                  </div>
                </div>

                <h3 className="text-[22px] font-extrabold text-[#0F172A] leading-snug mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[15.5px] text-[#475569] leading-relaxed">
                  {item.line}
                </p>
              </div>

              <span className="font-mono text-xs font-bold text-[#0284C7] bg-white/85 border border-white px-3 py-1 rounded-full self-start">
                {item.tag}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
