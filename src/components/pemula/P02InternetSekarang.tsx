"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P02InternetSekarang() {
  const [banned, setBanned] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="02 / Babak kedua internet (Web2)"
        analogy="Seperti kamar kos"
        title="Internet yang kita pakai sekarang"
        subtitle="Kita sudah bisa upload video dan bangun jutaan followers, tapi semuanya dititipkan di server milik satu perusahaan."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBanned((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                banned
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {banned ? "Akun kena banned" : "Kalau akun di-banned?"}
            </button>
            {banned && (
              <button
                type="button"
                onClick={() => setBanned(false)}
                aria-label="Ulangi"
                className="rounded-full p-2.5 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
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
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 7 cols: Real YouTube Web2 Capture with interactive Banned Overlay */}
          <div className="lg:col-span-7">
            <RealSiteFrame
              urlLabel="youtube.com/@3blue1brown"
              href="https://www.youtube.com/@3blue1brown"
              imageSrc="/screenshots/web2-yt-channel.png"
              imageAlt="Capture asli YouTube sebagai contoh nyata Web2 dengan tombol Sign In, 8.84M subscribers, dan unggahan video kreator"
              badge="Capture web asli (Web2)"
              caption="Contoh nyata Web2: ada tombol Sign In, Subscribe, upload video, dan komentar pengguna."
              overlay={
                banned ? (
                  <div className="absolute inset-0 bg-[#0F172A]/82 backdrop-blur-[2px] flex flex-col items-center justify-center p-5 text-center">
                    <div className="h-11 w-11 rounded-full bg-[#E11D48] text-white flex items-center justify-center mb-2.5">
                      <Lock className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <p className="text-[16px] font-bold text-white">
                      Akun ditangguhkan oleh pemilik server
                    </p>
                    <p className="text-[13px] text-[#FECDD3] mt-1 max-w-sm">
                      8,84 juta subscribers dan ratusan video tertahan di server perusahaan, tidak bisa dibawa pindah.
                    </p>
                  </div>
                ) : null
              }
            />
          </div>

          {/* Right 5 cols: Concise Web2 Reality Points */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[13px] font-semibold text-[#0284C7]">
              Di balik kenyamanan Web2
            </p>

            <div
              className={`rounded-2xl px-4 py-3.5 border transition-colors ${
                banned
                  ? "bg-[#FFF1F2] border-[#FDA4AF]"
                  : "bg-white/85 border-white"
              }`}
            >
              <p className="text-[14.5px] font-semibold text-[#0F172A]">
                Kendali penuh di 1 perusahaan
              </p>
              <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                YouTube, Instagram, TikTok, dan game online menyimpan semua data akun di server kantor mereka sendiri.
              </p>
            </div>

            <div
              className={`rounded-2xl px-4 py-3.5 border transition-colors ${
                banned
                  ? "bg-[#FFF1F2] border-[#FDA4AF]"
                  : "bg-white/85 border-white"
              }`}
            >
              <p className="text-[14.5px] font-semibold text-[#0F172A]">
                Persis seperti kamar kos
              </p>
              <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                Kita yang capek mengisi kamar dengan konten dan followers, tapi kunci utamanya tetap dipegang pemilik kos.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/8 px-4 py-3 text-[12.5px] text-[#475569]">
              <strong className="text-[#0F172A]">Bukti nyata:</strong> Saat aplikasi <strong>Vine</strong> resmi ditutup tahun 2017, jutaan kreator kehilangan akun dan komunitasnya sekaligus.
            </div>
          </div>
        </div>

        {/* Bottom Evolution Progress Strip */}
        <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className={banned ? "text-[#E11D48] font-medium" : "text-[#475569] font-medium"}>
            {banned ? "Akses dicabut, data tertahan di server" : "Menumpang di server pusat"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
