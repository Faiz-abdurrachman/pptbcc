"use client";

import React from "react";
import { motion } from "framer-motion";
import { Fuel, ShieldCheck } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide16HowGasFee() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Cara Kerja 05"
        title="Gas Fee: Tarif Ojol & Rem Anti-Spam"
        subtitle="Bukan pajak ke pemilik blockchain. Murni upah komputer validator dan pencegah spam."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-6 sm:p-8 mb-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Cheap / Light */}
          <div className="rounded-[24px] bg-[#ECFDF5]/90 border border-[#A7F3D0] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold text-[#059669] bg-white px-3 py-1 rounded-full border border-[#A7F3D0]">
                SEPI &amp; RINGAN
              </span>
              <span className="font-mono text-sm font-extrabold text-[#059669]">
                Gas Murah
              </span>
            </div>
            <h3 className="text-[22px] font-extrabold text-[#0F172A]">
              Kirim Sebungkus Nasi Jam Sepi
            </h3>
            <p className="text-[15px] text-[#334155] leading-relaxed">
              Transaksi kirim saldo sederhana saat jaringan lengang hanya butuh
              sedikit tenaga komputasi, ongkosnya sangat kecil.
            </p>
          </div>

          {/* Busy / Heavy */}
          <div className="rounded-[24px] bg-[#FFF1F2]/90 border border-[#FDA4AF] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold text-[#E11D48] bg-white px-3 py-1 rounded-full border border-[#FDA4AF]">
                RAMAI &amp; BERAT
              </span>
              <span className="font-mono text-sm font-extrabold text-[#E11D48]">
                Gas Naik
              </span>
            </div>
            <h3 className="text-[22px] font-extrabold text-[#0F172A]">
              Angkut Lemari Jam Pulang Hujan
            </h3>
            <p className="text-[15px] text-[#334155] leading-relaxed">
              Saat ribuan orang transaksi bersamaan atau menjalankan kode Smart
              Contract rumit, ongkos komputasinya ikut naik.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[22px] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-l-[#0284C7]"
      >
        <div className="flex items-center gap-3">
          <Fuel className="w-5 h-5 text-[#0284C7] shrink-0" strokeWidth={1.7} />
          <p className="text-[15.5px] text-[#0F172A] font-semibold">
            Kenapa wajib ada? Supaya orang iseng tidak bisa bikin{" "}
            <strong className="text-[#0284C7]">infinite loop</strong> untuk
            memacetkan seluruh jaringan.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0284C7] bg-white/90 px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
          Anti-Spam
        </span>
      </motion.div>
    </div>
  );
}
