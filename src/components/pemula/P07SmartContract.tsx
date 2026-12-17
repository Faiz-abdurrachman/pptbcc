"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P07SmartContract() {
  const [bought, setBought] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="06 / Aturan otomatis tanpa perantara"
        title="Apa itu Smart Contract?"
        subtitle="Aturan yang ditulis jadi program di Blockchain. Kalau syaratnya cocok, hasilnya langsung keluar otomatis seperti mesin minuman."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left 6 Cols: Interactive Vending Machine */}
          <div className="md:col-span-6 rounded-[24px] bg-[#0F172A] p-6 text-white space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#38BDF8] font-medium">
                Mesin Minuman Otomatis
              </span>
              <span className="font-mono text-[12px] text-[#94A3B8]">
                Harga: Rp 10.000
              </span>
            </div>

            {/* Machine Screen */}
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 space-y-2">
              <p className="text-[12.5px] text-[#94A3B8]">Aturan di dalam mesin:</p>
              <p className="font-mono text-[14px] text-white">
                Jika uang == Rp 10.000, keluarkan minuman
              </p>
            </div>

            {/* Machine Dispenser Output */}
            <div
              className={`rounded-2xl p-4 border transition-colors flex items-center justify-between ${
                bought
                  ? "bg-[#059669]/20 border-[#34D399]/50"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              <span className="text-[14.5px] font-medium">
                {bought ? "Minuman keluar otomatis" : "Menunggu uang masuk"}
              </span>
              {bought && (
                <span className="h-6 w-6 rounded-full bg-[#34D399] text-[#0F172A] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setBought(true)}
                disabled={bought}
                className={`flex-1 rounded-full py-3 text-[14.5px] font-medium transition-colors cursor-pointer ${
                  bought
                    ? "bg-white/10 text-[#94A3B8] cursor-default"
                    : "bg-[#0284C7] hover:bg-[#0EA5E9] text-white"
                }`}
              >
                {bought ? "Berhasil tanpa kasir" : "Masukkan Rp 10.000"}
              </button>
              {bought && (
                <button
                  type="button"
                  onClick={() => setBought(false)}
                  aria-label="Ulangi simulasi mesin"
                  className="rounded-full p-3 bg-white/10 hover:bg-white/15 text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.7} />
                </button>
              )}
            </div>
          </div>

          {/* Right 6 Cols: 3 Simple Real-World Uses */}
          <div className="md:col-span-6 space-y-6">
            <div>
              <h3 className="text-[22px] font-medium text-[#0F172A] mb-2">
                Aturan tidak bisa diakali
              </h3>
              <p className="text-[15.5px] text-[#475569] leading-[1.6]">
                Di dunia nyata, Smart Contract bekerja persis seperti mesin itu:
                aturan sudah disepakati di awal dan dijalankan komputer 24 jam tanpa calo.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#0F172A]/10">
              <p className="text-[13px] font-medium text-[#0284C7]">Contoh di kehidupan nyata</p>
              <div className="space-y-2.5 text-[15px] text-[#0F172A]">
                <p>1. Belanja online: uang baru cair ke penjual setelah paket diterima.</p>
                <p>2. Voting organisasi: setiap orang cuma boleh memilih satu kali.</p>
                <p>3. Patungan kas kelas: semua anggota bisa lihat total saldonya.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
