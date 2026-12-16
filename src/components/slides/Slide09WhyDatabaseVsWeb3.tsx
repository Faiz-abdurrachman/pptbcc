"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Blocks, ShieldAlert } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const ROWS = [
  {
    aspect: "Kecepatan",
    db: "Milidetik dan murah (1 server)",
    bc: "Lebih lambat karena dicek ribuan komputer",
  },
  {
    aspect: "Kuasa Edit",
    db: "Admin bebas tambah, edit, hapus (CRUD)",
    bc: "Hanya bisa ditambah dan permanen",
  },
  {
    aspect: "Cocok Untuk",
    db: "Kasir, sosmed, web tugas satu instansi",
    bc: "Kas publik, voting, ijazah lintas pihak",
  },
] as const;

export function Slide09WhyDatabaseVsWeb3() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Aturan Emas Engineer"
        title="Kapan Pakai, Kapan Jangan"
        subtitle="Blockchain bukan pengganti semua database. Gunakan hanya saat transparansi lintas pihak wajib ada."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] overflow-hidden mb-5"
      >
        <div className="hidden sm:grid grid-cols-12 border-b border-[#0F172A]/[0.08] bg-white/55 text-sm font-extrabold">
          <div className="col-span-3 px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#64748B]">
            Aspek
          </div>
          <div className="col-span-4 px-6 py-4 border-l border-[#0F172A]/[0.07] flex items-center gap-2 text-[#0F172A]">
            <Database className="w-4 h-4 text-[#475569]" strokeWidth={1.7} />
            <span>Database Biasa (MySQL)</span>
          </div>
          <div className="col-span-5 px-6 py-4 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/45 flex items-center gap-2 text-[#0284C7]">
            <Blocks className="w-4 h-4" strokeWidth={1.7} />
            <span>Web3 / Blockchain</span>
          </div>
        </div>

        <div className="divide-y divide-[#0F172A]/[0.07]">
          {ROWS.map((row) => (
            <div
              key={row.aspect}
              className="grid grid-cols-1 sm:grid-cols-12 items-center"
            >
              <div className="sm:col-span-3 px-6 pt-4 pb-1 sm:py-5 font-extrabold text-[15.5px] text-[#0F172A]">
                {row.aspect}
              </div>
              <div className="sm:col-span-4 px-6 py-1.5 sm:py-5 sm:border-l border-[#0F172A]/[0.07] text-[15.5px] text-[#475569]">
                {row.db}
              </div>
              <div className="sm:col-span-5 px-6 pb-4 pt-1 sm:py-5 sm:border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/20 text-[15.5px] text-[#0F172A] font-semibold">
                {row.bc}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[22px] px-6 py-4 flex items-center gap-3.5 border-l-4 border-l-[#0284C7]"
      >
        <ShieldAlert className="w-5 h-5 text-[#0284C7] shrink-0" strokeWidth={1.7} />
        <p className="text-[16px] text-[#0F172A] font-semibold">
          <strong className="text-[#0284C7]">Aturan Emas:</strong> Kalau
          masalahnya selesai pakai MySQL atau Excel,{" "}
          <span className="font-extrabold underline decoration-[#0EA5E9] decoration-2 underline-offset-4">
            jangan pakai blockchain
          </span>
          .
        </p>
      </motion.div>
    </div>
  );
}
