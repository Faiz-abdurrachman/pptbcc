"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const PROPERTIES = [
  {
    title: "Berjalan otomatis",
    desc: "Syarat cocok, hasil langsung dieksekusi oleh jaringan tanpa tunggu admin.",
  },
  {
    title: "Tidak bisa diubah sepihak",
    desc: "Setelah ditanam ke Blockchain, aturannya terkunci dan adil untuk semua.",
  },
  {
    title: "Aktif 24 jam nonstop",
    desc: "Tidak pernah libur, tidak butuh jam kerja kantor atau perantara.",
  },
] as const;

export function P10DefinisiSmartContract() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="09 / Definisi Smart Contract"
        title="Apa itu Smart Contract?"
        subtitle="Program aturan berbentuk Jika-Maka yang disimpan permanen di Blockchain dan berjalan otomatis tanpa perantara."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-6"
      >
        {/* Precision Technical Logic Blueprint SVG: Input Condition -> Smart Contract Engine -> Guaranteed Output */}
        <svg
          viewBox="0 0 820 190"
          className="w-full h-auto max-h-[205px]"
          role="img"
          aria-label="Diagram definisi Smart Contract: syarat masuk dicek otomatis oleh program di Blockchain lalu langsung mengeksekusi hasil secara pasti"
        >
          {/* Step 1: Syarat Masuk */}
          <g>
            <rect x="20" y="26" width="210" height="138" rx="20" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
            <rect x="36" y="42" width="110" height="24" rx="12" fill="#E0F2FE" />
            <text x="91" y="58" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              1. Syarat (Jika)
            </text>
            <text x="36" y="96" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kondisi terpenuhi
            </text>
            <text x="36" y="118" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              Misal: pembayaran masuk
            </text>
            <text x="36" y="136" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              atau paket sudah diterima.
            </text>
          </g>

          {/* Arrow 1 -> 2 */}
          <line x1="238" y1="95" x2="278" y2="95" stroke="#0284C7" strokeWidth="2.2" />
          <polygon points="282,95 273,90 273,100" fill="#0284C7" />

          {/* Step 2: Smart Contract Code Locked on Blockchain */}
          <g>
            <rect x="288" y="18" width="244" height="154" rx="22" fill="#0F172A" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="306" y="34" width="160" height="24" rx="12" fill="rgba(56,189,248,0.16)" />
            <text x="386" y="50" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              2. Program di Blockchain
            </text>

            <rect x="306" y="72" width="208" height="62" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <text x="320" y="96" fill="#7DD3FC" fontSize="12.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              JIKA (syarat == benar)
            </text>
            <text x="320" y="118" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              MAKA jalankan_hasil()
            </text>

            <text x="410" y="156" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kode terbuka &amp; terkunci permanen
            </text>
          </g>

          {/* Arrow 2 -> 3 */}
          <line x1="540" y1="95" x2="580" y2="95" stroke="#059669" strokeWidth="2.2" />
          <polygon points="584,95 575,90 575,100" fill="#059669" />

          {/* Step 3: Eksekusi Otomatis */}
          <g>
            <rect x="590" y="26" width="210" height="138" rx="20" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
            <rect x="606" y="42" width="114" height="24" rx="12" fill="#059669" />
            <text x="663" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              3. Hasil (Maka)
            </text>
            <text x="606" y="96" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Langsung tereksekusi
            </text>
            <text x="606" y="118" fill="#065F46" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              Dana atau hak akses
            </text>
            <text x="606" y="136" fill="#065F46" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              terkirim otomatis 24 jam.
            </text>
          </g>
        </svg>

        {/* 3 Defining Characteristics */}
        <div className="pt-4 border-t border-[#0F172A]/10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROPERTIES.map((prop, idx) => (
            <div key={prop.title} className="rounded-2xl bg-white/80 border border-white px-4 py-3.5">
              <p className="text-[12px] font-semibold text-[#0284C7]">Sifat 0{idx + 1}</p>
              <p className="text-[14.5px] font-semibold text-[#0F172A] mt-0.5">{prop.title}</p>
              <p className="text-[13px] text-[#475569] mt-1 leading-snug">{prop.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
