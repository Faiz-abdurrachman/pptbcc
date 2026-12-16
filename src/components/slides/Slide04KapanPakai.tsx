"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Database,
  Blocks,
  Gauge,
  SlidersHorizontal,
  Compass,
  ShieldAlert,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const ROWS = [
  {
    aspect: "Kecepatan & Biaya",
    db: "Milidetik dan murah di satu server",
    bc: "Lebih lambat, perlu ongkos proses jaringan",
    icon: Gauge,
  },
  {
    aspect: "Kuasa Ubah Data",
    db: "Admin bebas tambah, edit, hapus (CRUD)",
    bc: "Hanya bisa ditambah dan permanen (Append-Only)",
    icon: SlidersHorizontal,
  },
  {
    aspect: "Kapan Dipakai?",
    db: "Kasir, sosmed, web tugas satu instansi",
    bc: "Kas publik, voting, ijazah lintas pihak",
    icon: Compass,
  },
] as const;

export function Slide04KapanPakai() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Pola Pikir Engineer"
        title="Kapan Pakai, Kapan Jangan"
        subtitle="Blockchain bukan pengganti semua database. Pilih sesuai masalah kepercayaannya."
      />

      {/* Full-View Clean Comparison Table (Zero Hidden Tabs!) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] overflow-hidden mb-5"
      >
        {/* Column Headers (Desktop) */}
        <div className="hidden lg:grid grid-cols-12 border-b border-[#0F172A]/[0.08] bg-white/50">
          <div className="col-span-3 px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#475569]">
            Aspek
          </div>
          <div className="col-span-4 px-6 py-4 border-l border-[#0F172A]/[0.07] flex items-center gap-2.5">
            <Database className="w-4 h-4 text-[#475569]" strokeWidth={1.6} />
            <span className="font-extrabold text-[15.5px] text-[#0F172A]">
              Database Biasa
            </span>
            <span className="font-mono text-[10px] font-bold text-[#475569] bg-white px-2 py-0.5 rounded-full border border-[#CBD5E1]">
              MySQL / Supabase
            </span>
          </div>
          <div className="col-span-5 px-6 py-4 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/45 flex items-center gap-2.5">
            <Blocks className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
            <span className="font-extrabold text-[15.5px] text-[#0F172A]">
              Blockchain
            </span>
            <span className="font-mono text-[10px] font-bold text-white bg-[#0284C7] px-2 py-0.5 rounded-full">
              Buku Kas Bersama
            </span>
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="divide-y divide-[#0F172A]/[0.07]">
          {ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.aspect}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-3 px-5 sm:px-6 pt-4 pb-1.5 lg:py-5 flex items-center gap-2.5 bg-white/25 lg:bg-transparent">
                  <Icon
                    className="w-4 h-4 text-[#0284C7] shrink-0"
                    strokeWidth={1.6}
                  />
                  <span className="font-bold text-[15px] text-[#0F172A]">
                    {row.aspect}
                  </span>
                </div>

                <div className="lg:col-span-4 px-5 sm:px-6 py-2 lg:py-5 lg:border-l border-[#0F172A]/[0.07]">
                  <span className="lg:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] block mb-0.5">
                    Database Biasa
                  </span>
                  <p className="text-[15px] text-[#475569] leading-snug">
                    {row.db}
                  </p>
                </div>

                <div className="lg:col-span-5 px-5 sm:px-6 pb-4 pt-1.5 lg:py-5 lg:border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/25">
                  <span className="lg:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7] block mb-0.5">
                    Blockchain
                  </span>
                  <p className="text-[15px] text-[#0F172A] font-semibold leading-snug">
                    {row.bc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Bold Golden Rule Callout */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-elevated rounded-[20px] px-5 py-4 flex items-start sm:items-center gap-3.5 border-l-4 border-l-[#0284C7]"
      >
        <ShieldAlert
          className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
          strokeWidth={1.6}
        />
        <p className="text-[15px] sm:text-[16px] text-[#0F172A] leading-snug font-medium">
          <span className="font-extrabold text-[#0284C7]">
            Aturan Emas Engineer:
          </span>{" "}
          Kalau masalahnya cukup selesai pakai MySQL atau spreadsheet,{" "}
          <span className="font-extrabold underline decoration-[#0EA5E9] decoration-2 underline-offset-4">
            jangan pakai blockchain
          </span>
          .
        </p>
      </motion.div>
    </div>
  );
}
