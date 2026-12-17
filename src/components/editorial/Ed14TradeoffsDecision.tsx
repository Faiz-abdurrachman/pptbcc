"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const LIMITS = [
  {
    num: "01",
    title: "Lebih lambat dan berbiaya",
    desc: "Setiap penulisan data harus diverifikasi jaringan dan membayar Gas Fee. Database biasa jauh lebih cepat dan murah.",
  },
  {
    num: "02",
    title: "Permanen tanpa tombol undo",
    desc: "Salah kirim alamat tujuan, kehilangan Seed Phrase, atau bug pada Smart Contract tidak bisa dibatalkan oleh admin.",
  },
  {
    num: "03",
    title: "Terbuka publik secara default",
    desc: "Tidak cocok menyimpan data rahasia pribadi (seperti KTP atau rekam medis) secara mentah di atas blockchain.",
  },
] as const;

export function Ed14TradeoffsDecision() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 5 / Penilaian Teknis"
        title="Batasan nyata & kapan tidak pakai blockchain"
        lead="Memahami keterbatasan teknologi sama pentingnya dengan memahami kelebihannya. Engineer memilih alat sesuai masalahnya."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left 6 Cols: 3 Honest Technical Limitations */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 divide-y divide-[#0F172A]/10"
        >
          {LIMITS.map((item) => (
            <div key={item.num} className="py-4 first:pt-0 flex items-baseline gap-4">
              <span className="font-mono text-[12px] text-[#64748B] tabular-nums shrink-0 w-5">
                {item.num}
              </span>
              <div>
                <h3 className="text-[16.5px] font-semibold text-[#0F172A] mb-1">
                  {item.title}
                </h3>
                <p className="text-[14.5px] text-[#475569] leading-[1.55]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right 6 Cols: Clean 2-Row Engineering Decision Matrix */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 liquid-glass rounded-[22px] divide-y divide-[#0F172A]/10 overflow-hidden"
        >
          <div className="p-5 sm:p-6">
            <p className="font-mono text-[12px] text-[#64748B] mb-1.5">
              Tetap pakai Database Web2 (MySQL / Supabase)
            </p>
            <p className="text-[15px] text-[#0F172A] font-medium mb-2">
              Saat sistem hanya dikelola satu pihak atau butuh kecepatan tinggi
            </p>
            <p className="text-[13.5px] text-[#475569] leading-[1.55]">
              Contoh: kasir toko, sistem akademik internal, aplikasi catatan,
              dan media sosial yang memerlukan edit/hapus data secara cepat.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E0F2FE]/45">
            <p className="font-mono text-[12px] text-[#0284C7] font-medium mb-1.5">
              Baru pertimbangkan Blockchain / Web3
            </p>
            <p className="text-[15px] text-[#0F172A] font-semibold mb-2">
              Saat banyak pihak tidak saling percaya butuh satu sumber kebenaran
            </p>
            <p className="text-[13.5px] text-[#334155] leading-[1.55]">
              Contoh: pemungutan suara transparan, pelacakan donasi publik,
              verifikasi ijazah/sertifikat, dan pertukaran aset lintas negara.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
