"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Database,
  Blocks,
  ShieldAlert,
  AlertOctagon,
  ShieldCheck,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const ROWS = [
  {
    aspect: "Kecepatan",
    db: "Milidetik & murah (1 server)",
    bc: "Lebih lambat (dicek banyak Node)",
  },
  {
    aspect: "Kuasa Edit",
    db: "Admin bebas edit & hapus (CRUD)",
    bc: "Hanya bisa ditambah (Permanen)",
  },
  {
    aspect: "Cocok Untuk",
    db: "Kasir, sosmed, web tugas kuliah",
    bc: "Kas publik, voting, ijazah lintas pihak",
  },
] as const;

export function Slide06WhyWeb3AndWhen() {
  const [adminFails, setAdminFails] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Masalah & Aturan Emas"
        title="Kenapa Web3 Lahir & Kapan JANGAN Dipakai"
        subtitle="Web3 lahir buat menyelesaikan masalah 1 admin tunggal, tapi bukan pengganti semua database."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 5 Cols: WHY (Single Admin / Trust Problem Interactive Card) */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className={`lg:col-span-5 rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
            adminFails ? "liquid-glass-coral" : "liquid-glass"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0284C7]">
                Alasan Web3 Lahir
              </span>
              <div className="liquid-glass-subtle rounded-full p-0.5 inline-flex gap-0.5">
                <motion.button
                  type="button"
                  onClick={() => setAdminFails(false)}
                  whileTap={{ scale: 0.96 }}
                  transition={AGAR_SPRING}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors inline-flex items-center gap-1 ${
                    !adminFails
                      ? "bg-[#0284C7] text-white"
                      : "text-[#475569]"
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" strokeWidth={1.8} />
                  <span>Normal</span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setAdminFails(true)}
                  whileTap={{ scale: 0.96 }}
                  transition={AGAR_SPRING}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors inline-flex items-center gap-1 ${
                    adminFails
                      ? "bg-[#E11D48] text-white"
                      : "text-[#475569]"
                  }`}
                >
                  <AlertOctagon className="w-3 h-3" strokeWidth={1.8} />
                  <span>1 Admin Curang</span>
                </motion.button>
              </div>
            </div>

            <h3 className="text-[21px] font-extrabold text-[#0F172A] leading-snug mb-2">
              {adminFails
                ? "1 Titik Rusak -> Semua Pasrah"
                : "Masalah Kepercayaan (1 Admin)"}
            </h3>
            <p className="text-[14px] text-[#475569] leading-relaxed">
              {adminFails
                ? "Akun di-banned sepihak, Excel kas diubah diam-diam, server down, atau bank kolaps seperti Krisis 2008."
                : "Di sistem biasa, 1 admin atau bank pegang satu-satunya buku catatan. Semua user terpaksa percaya penuh."}
            </p>
          </div>

          {/* Mini SVG Visual */}
          <div className="rounded-[18px] bg-white/80 border border-white p-3">
            <svg viewBox="0 0 320 108" className="w-full h-auto" aria-hidden="true">
              <rect
                x="96"
                y="10"
                width="128"
                height="44"
                rx="11"
                fill={adminFails ? "#E11D48" : "#0F172A"}
              />
              <text
                x="160"
                y="29"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {adminFails ? "ADMIN EDIT / MATI!" : "1 ADMIN / 1 SERVER"}
              </text>
              <text
                x="160"
                y="43"
                textAnchor="middle"
                fill={adminFails ? "#FFE4E6" : "#94A3B8"}
                fontSize="8"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {adminFails ? "Budi 50rb -> Rp 0" : "Budi: Rp 50.000"}
              </text>

              {[54, 160, 266].map((cx, i) => (
                <g key={cx}>
                  <line
                    x1="160"
                    y1="54"
                    x2={cx}
                    y2="76"
                    stroke={adminFails ? "#FDA4AF" : "#94A3B8"}
                    strokeWidth="1.6"
                    strokeDasharray={adminFails ? "4 3" : undefined}
                  />
                  <rect
                    x={cx - 42}
                    y="76"
                    width="84"
                    height="24"
                    rx="8"
                    fill={adminFails ? "#FFF1F2" : "#F8FAFC"}
                    stroke={adminFails ? "#E11D48" : "#CBD5E1"}
                  />
                  <text
                    x={cx}
                    y="91.5"
                    textAnchor="middle"
                    fill={adminFails ? "#E11D48" : "#475569"}
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {adminFails ? "Gak Punya Bukti" : `User #${i + 1}`}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Right 7 Cols: When to Use vs NOT Use + Golden Rule */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 flex flex-col justify-between gap-4"
        >
          <div className="liquid-glass rounded-[28px] overflow-hidden flex-1 flex flex-col">
            <div className="grid grid-cols-12 border-b border-[#0F172A]/[0.08] bg-white/50 text-xs font-extrabold">
              <div className="col-span-3 px-4 py-3.5 font-mono uppercase tracking-wider text-[#64748B]">
                Aspek
              </div>
              <div className="col-span-4 px-4 py-3.5 border-l border-[#0F172A]/[0.07] flex items-center gap-1.5 text-[#0F172A]">
                <Database className="w-3.5 h-3.5 text-[#475569] shrink-0" strokeWidth={1.7} />
                <span>Database Biasa</span>
              </div>
              <div className="col-span-5 px-4 py-3.5 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/45 flex items-center gap-1.5 text-[#0284C7]">
                <Blocks className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                <span>Web3 / Blockchain</span>
              </div>
            </div>

            <div className="divide-y divide-[#0F172A]/[0.07] flex-1 flex flex-col justify-around">
              {ROWS.map((r) => (
                <div key={r.aspect} className="grid grid-cols-12 items-center">
                  <div className="col-span-3 px-4 py-4 font-bold text-[13.5px] text-[#0F172A]">
                    {r.aspect}
                  </div>
                  <div className="col-span-4 px-4 py-4 border-l border-[#0F172A]/[0.07] text-[13.5px] text-[#475569] leading-snug">
                    {r.db}
                  </div>
                  <div className="col-span-5 px-4 py-4 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/20 text-[13.5px] text-[#0F172A] font-semibold leading-snug">
                    {r.bc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="liquid-glass-elevated rounded-[20px] px-5 py-3.5 flex items-start sm:items-center gap-3 border-l-4 border-l-[#0284C7]">
            <ShieldAlert
              className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
              strokeWidth={1.7}
            />
            <p className="text-[14.5px] text-[#0F172A] font-medium leading-snug">
              <strong className="text-[#0284C7]">Aturan Emas Engineer:</strong>{" "}
              Kalau masalahnya selesai pakai MySQL atau Excel tanpa drama
              kepercayaan,{" "}
              <span className="font-extrabold underline decoration-[#0EA5E9] decoration-2 underline-offset-4">
                jangan pakai blockchain
              </span>
              .
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
