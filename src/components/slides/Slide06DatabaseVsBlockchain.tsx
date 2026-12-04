"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Blocks,
  Gauge,
  SlidersHorizontal,
  Compass,
  ShieldAlert,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CRITERIA = [
  {
    id: "speed",
    label: "Kecepatan & Biaya",
    icon: Gauge,
    dbTag: "Milidetik · Murah",
    dbTitle: "Sangat Cepat & Hemat Sumber Daya",
    dbPoints: [
      "Proses tulis-baca berlangsung dalam hitungan milidetik di satu klaster server.",
      "Biaya operasional tetap (server/cloud) tanpa biaya per transaksi pengguna.",
    ],
    bcTag: "Detik–Menit · Gas Fee",
    bcTitle: "Lebih Lambat & Butuh Gas Fee",
    bcPoints: [
      "Setiap transaksi harus divalidasi dan disinkronkan oleh ribuan Node independen.",
      "Membutuhkan gas fee sebagai kompensasi komputasi dan pencegah spam jaringan.",
    ],
  },
  {
    id: "control",
    label: "Kontrol Data (CRUD)",
    icon: SlidersHorizontal,
    dbTag: "CRUD Penuh · Admin Pusat",
    dbTitle: "Admin Berkuasa Edit & Hapus",
    dbPoints: [
      "Mendukung Create, Read, Update, dan Delete secara bebas oleh pemilik server.",
      "Memiliki single point of failure: bila admin diretas atau curang, data bisa diubah diam-diam.",
    ],
    bcTag: "Append-Only · Permanen",
    bcTitle: "Hanya Bisa Ditambah & Anti-Manipulasi",
    bcPoints: [
      "Data yang sudah masuk blok terkunci kriptografis dan tidak dapat diedit atau dihapus sepihak.",
      "Menyelesaikan trust problem antar pihak yang tidak saling percaya tanpa admin tunggal.",
    ],
  },
  {
    id: "when",
    label: "Kapan Dipakai?",
    icon: Compass,
    dbTag: "Aplikasi Internal 1 Instansi",
    dbTitle: "Pilihan Default Software Engineer",
    dbPoints: [
      "Sistem kasir, media sosial internal, catatan tugas kuliah, atau toko online satu perusahaan.",
      "Semua kasus di mana pengguna sudah memercayai satu pengelola server.",
    ],
    bcTag: "Sistem Lintas Pihak Publik",
    bcTitle: "Ketika Transparansi adalah Syarat Mutlak",
    dbExtra: false,
    bcPoints: [
      "Ijazah digital anti-palsu, pemilu/voting transparan, pelacakan donasi, dan rantai pasok.",
      "Kasus lintas organisasi di mana bukti kepemilikan dan jejak audit tidak boleh dimanipulasi.",
    ],
  },
] as const;

export function Slide06DatabaseVsBlockchain() {
  const [selectedId, setSelectedId] = useState<string>(CRITERIA[0].id);
  const current = CRITERIA.find((c) => c.id === selectedId) ?? CRITERIA[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1C · Pilar 1 Pondasi Kritis"
        title="Database Biasa vs. Blockchain"
        subtitle="Pilih kriteria perbandingan untuk memahami kapan blockchain tepat digunakan."
      />

      {/* Interactive Segmented Liquid-Glass Switch */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex justify-start mb-5"
      >
        <div
          role="tablist"
          aria-label="Kriteria perbandingan Database dan Blockchain"
          className="liquid-glass-subtle rounded-full p-1.5 inline-flex flex-wrap gap-1"
        >
          {CRITERIA.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === selectedId;
            return (
              <motion.button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedId(item.id)}
                whileTap={{ scale: 0.98 }}
                transition={AGAR_SPRING}
                className={`relative rounded-full px-4 py-2 text-[13.5px] sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="pilar1-segment-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#0284C7] shadow-[0_8px_20px_-6px_rgba(2,132,199,0.5)]"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" strokeWidth={1.5} />
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Dynamic Side-by-Side Comparison Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={AGAR_SPRING}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5"
        >
          {/* Traditional Database */}
          <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-white/85 border border-white flex items-center justify-center">
                    <Database className="w-4 h-4 text-[#475569]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#475569] block">
                      Database Biasa
                    </span>
                    <span className="text-sm font-bold text-[#0F172A]">
                      MySQL / PostgreSQL / Supabase
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#475569] bg-white/75 px-2.5 py-1 rounded-full border border-white">
                  {current.dbTag}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0F172A] mb-3">
                {current.dbTitle}
              </h3>

              <ul className="space-y-2.5 text-[15px] text-[#475569] leading-relaxed">
                {current.dbPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#64748B] mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Blockchain */}
          <div className="liquid-glass-azure rounded-[26px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
                    <Blocks className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0284C7] font-semibold block">
                      Distributed Ledger
                    </span>
                    <span className="text-sm font-bold text-[#0F172A]">
                      Blockchain Network
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-white/85 px-2.5 py-1 rounded-full border border-white">
                  {current.bcTag}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0F172A] mb-3">
                {current.bcTitle}
              </h3>

              <ul className="space-y-2.5 text-[15px] text-[#0F172A] leading-relaxed font-medium">
                {current.bcPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Golden Rule Callout */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-elevated rounded-[20px] px-5 py-3.5 flex items-start sm:items-center gap-3.5 border-l-4 border-l-[#0284C7]"
      >
        <ShieldAlert
          className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
          strokeWidth={1.5}
        />
        <p className="text-[14.5px] sm:text-[15.5px] text-[#0F172A] leading-snug">
          <span className="font-extrabold text-[#0284C7]">Aturan Emas Engineer:</span>{" "}
          Jika masalahnya cukup selesai dengan database biasa atau spreadsheet,{" "}
          <span className="font-bold underline decoration-[#0EA5E9] decoration-2 underline-offset-4">
            jangan pakai blockchain
          </span>
          .
        </p>
      </motion.div>
    </div>
  );
}
