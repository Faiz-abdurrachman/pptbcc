"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Blocks, Sparkles } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Simple08KapanPakai() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 Cara Kerja / Bersikap Kritis"
        title="Kapan Pakai, Kapan Jangan"
        subtitle="Blockchain bukan obat semua masalah. Engineer yang pintar tahu kapan TIDAK memakainya."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#475569] bg-white/85 border border-white px-3 py-1 rounded-full">
                Database Biasa (MySQL / Excel)
              </span>
              <Database className="w-5 h-5 text-[#64748B]" strokeWidth={1.7} />
            </div>

            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-3">
              Cepat, Murah &amp; Bisa Diedit Admin
            </h3>
            <ul className="space-y-2 text-[15px] text-[#475569]">
              <li>Kasir toko atau catatan tugas pribadi</li>
              <li>Aplikasi internal milik 1 kantor atau 1 kampus</li>
              <li>Media sosial biasa yang butuh kecepatan tinggi</li>
            </ul>
          </div>

          <span className="font-mono text-xs font-bold text-[#64748B]">
            90% aplikasi sehari-hari cukup pakai ini.
          </span>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-6 sm:p-7 border border-[#7DD3FC] flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                Blockchain / Web3
              </span>
              <Blocks className="w-5 h-5 text-[#0284C7]" strokeWidth={1.7} />
            </div>

            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-3">
              Transparan &amp; Anti-Manipulasi
            </h3>
            <ul className="space-y-2 text-[15px] text-[#0F172A]">
              <li>Voting organisasi atau pemilu anti-curang</li>
              <li>Pelacakan dana donasi publik secara terbuka</li>
              <li>Sertifikat, ijazah digital, dan aset lintas negara</li>
            </ul>
          </div>

          <span className="font-mono text-xs font-bold text-[#0284C7]">
            Pakai hanya jika banyak pihak wajib percaya pada data yang sama.
          </span>
        </motion.div>
      </div>

      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 flex items-center gap-3"
      >
        <Sparkles className="w-5 h-5 text-[#0284C7] shrink-0" strokeWidth={1.7} />
        <p className="text-[15px] font-bold text-[#0F172A]">
          Aturan Emas: Kalau masalahnya beres pakai Google Sheets atau MySQL, jangan paksakan pakai blockchain.
        </p>
      </motion.div>
    </div>
  );
}
