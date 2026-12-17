"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P02InternetSekarang() {
  const [banned, setBanned] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="01 / Mulai dari yang kamu pakai tiap hari"
        title="Internet yang kita pakai sekarang"
        subtitle="Saat main Instagram, TikTok, atau game online, akun dan semua datamu disimpan di komputer milik satu perusahaan."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBanned((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                banned
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/85 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {banned ? "Akun kena banned" : "Kalau akun di-banned?"}
            </button>
            {banned && (
              <button
                type="button"
                onClick={() => setBanned(false)}
                aria-label="Ulangi"
                className="rounded-full p-2.5 bg-white/80 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Your everyday items */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-[13px] font-medium text-[#64748B] mb-2">
              Barang digital milikmu
            </p>
            {["Akun & 50.000 followers", "Foto & video kenangan", "Skin & item game online"].map(
              (label) => (
                <div
                  key={label}
                  className={`rounded-2xl px-4 py-3.5 text-[15.5px] font-medium border transition-colors ${
                    banned
                      ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#9F1239] line-through"
                      : "bg-white/85 border-white text-[#0F172A]"
                  }`}
                >
                  {label}
                </div>
              ),
            )}
          </div>

          {/* Center indicator */}
          <div className="md:col-span-2 flex flex-col items-center justify-center gap-2">
            <div
              className={`h-11 w-11 rounded-full flex items-center justify-center border transition-colors ${
                banned
                  ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#E11D48]"
                  : "bg-[#E0F2FE] border-[#7DD3FC] text-[#0284C7]"
              }`}
            >
              {banned ? (
                <Lock className="w-5 h-5" strokeWidth={1.7} />
              ) : (
                <Unlock className="w-5 h-5" strokeWidth={1.7} />
              )}
            </div>
            <span className="text-[12.5px] font-medium text-[#64748B] text-center">
              {banned ? "Pintu dikunci" : "Dititipkan ke"}
            </span>
          </div>

          {/* Right: Company Server Box */}
          <div
            className={`md:col-span-5 rounded-[22px] p-6 sm:p-7 border transition-colors ${
              banned
                ? "bg-[#FFF1F2]/90 border-[#FDA4AF]"
                : "bg-white/80 border-white"
            }`}
          >
            <p
              className={`text-[13px] font-medium mb-2 ${
                banned ? "text-[#E11D48]" : "text-[#0284C7]"
              }`}
            >
              Komputer satu perusahaan (Web2)
            </p>
            <h3 className="text-[22px] font-medium text-[#0F172A] leading-snug mb-2">
              {banned
                ? "Semua bisa hilang dalam 1 detik"
                : "Kendali penuh ada di perusahaan"}
            </h3>
            <p className="text-[15px] text-[#475569] leading-[1.6]">
              {banned
                ? "Jika akun ditutup sepihak atau aplikasinya tutup, kamu tidak bisa membawa datamu pindah ke tempat lain."
                : "Selama aturan mereka cocok, semuanya lancar. Tapi sejatinya akun kita hanya menumpang di sana."}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
