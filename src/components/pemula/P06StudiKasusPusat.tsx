"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowUpRight, Globe } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P06StudiKasusPusat() {
  const [view, setView] = useState<"summary" | "proof">("summary");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="05 / Studi kasus nyata di dunia"
        title="Bukti nyata saat 1 pusat lumpuh"
        subtitle="Risiko bergantung ke satu server pusat bukan teori. Dua kejadian besar ini benar-benar terjadi dan langsung terasa dampaknya."
        action={
          <div className="inline-flex items-center rounded-full bg-white/90 border border-[#0F172A]/12 p-1 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => setView("summary")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "summary"
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Ringkasan Kasus
            </button>
            <button
              type="button"
              onClick={() => setView("proof")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "proof"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Foto &amp; Laporan Asli
            </button>
          </div>
        }
      />

      {view === "summary" ? (
        <motion.div
          key="summary"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CALM_EASE }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Case 1: Indonesia PDNS 2 Surabaya (June 2024) */}
          <div className="liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] border border-[#FDA4AF] text-[#E11D48] px-3 py-1 text-[12px] font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Indonesia, Juni 2024</span>
                </span>
                <span className="text-[12.5px] font-semibold text-[#64748B]">
                  Kasus 01
                </span>
              </div>

              <div>
                <h3 className="text-[22px] font-semibold text-[#0F172A] leading-snug">
                  PDNS 2 Surabaya lumpuh kena ransomware
                </h3>
                <p className="text-[14.5px] text-[#475569] mt-2 leading-[1.6]">
                  Satu pusat data diserang ransomware <strong>Brain Cipher</strong>.
                  Karena ratusan layanan menumpang di titik yang sama, semuanya ikut berhenti bersamaan.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl bg-white/85 border border-[#0F172A]/8 p-3.5">
                  <p className="text-[22px] font-bold text-[#E11D48]">282</p>
                  <p className="text-[12px] text-[#475569] mt-0.5">
                    Instansi pemerintah terdampak
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 border border-[#0F172A]/8 p-3.5">
                  <p className="text-[15px] font-bold text-[#0F172A]">
                    Imigrasi &amp; KIP Kuliah
                  </p>
                  <p className="text-[12px] text-[#475569] mt-0.5">
                    Bandara antre manual, akun KIP harus klaim ulang
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#0F172A]/8 flex items-center justify-between gap-2 text-[12.5px]">
              <span className="text-[#64748B]">Komdigi &amp; BSSN, Juni 2024</span>
              <a
                href="https://www.komdigi.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:text-[#0369A1]"
              >
                <span>komdigi.go.id</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Case 2: Meta Global Outage (October 4, 2021) */}
          <div className="liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] px-3 py-1 text-[12px] font-semibold">
                  <Globe className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Global, 4 Oktober 2021</span>
                </span>
                <span className="text-[12.5px] font-semibold text-[#64748B]">
                  Kasus 02
                </span>
              </div>

              <div>
                <h3 className="text-[22px] font-semibold text-[#0F172A] leading-snug">
                  WhatsApp, Instagram &amp; Facebook mati bareng
                </h3>
                <p className="text-[14.5px] text-[#475569] mt-2 leading-[1.6]">
                  Satu kesalahan pengaturan router di pusat data Meta memutus jalur
                  komunikasi miliaran orang sekaligus, bahkan teknisi mereka sempat terkunci di luar sistem.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl bg-white/85 border border-[#0F172A]/8 p-3.5">
                  <p className="text-[22px] font-bold text-[#0284C7]">3,5 miliar</p>
                  <p className="text-[12px] text-[#475569] mt-0.5">
                    Pengguna dunia tak bisa akses
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 border border-[#0F172A]/8 p-3.5">
                  <p className="text-[22px] font-bold text-[#0F172A]">6-7 jam</p>
                  <p className="text-[12px] text-[#475569] mt-0.5">
                    Layanan lumpuh total di seluruh dunia
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#0F172A]/8 flex items-center justify-between gap-2 text-[12.5px]">
              <span className="text-[#64748B]">Laporan Resmi Meta Engineering</span>
              <a
                href="https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:text-[#0369A1]"
              >
                <span>engineering.fb.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="proof"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CALM_EASE }}
          className="liquid-glass rounded-[28px] p-6 sm:p-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="engineering.fb.com/2021/10/05/networking-traffic/outage-details/"
                href="https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"
                imageSrc="/screenshots/case-meta-outage.png"
                imageAlt="Capture asli laporan resmi Engineering at Meta tentang insiden lumpuhnya data center Meta tanggal 4 Oktober 2021"
                badge="Laporan Resmi Meta (2021)"
                caption="Foto asli ruang data center Meta di laporan resmi insiden 4 Oktober 2021 yang melumpuhkan WA, IG, dan FB serentak."
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#0284C7]">
                Pelajaran dari pusat data tunggal
              </p>
              <div className="rounded-2xl bg-white/85 border border-white px-4 py-3.5">
                <p className="text-[14.5px] font-semibold text-[#0F172A]">
                  Satu kesalahan konfigurasi, efek domino global
                </p>
                <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                  Bahkan raksasa teknologi sekelas Meta atau pusat data nasional bisa lumpuh serentak jika seluruh akses melewati satu pusat kontrol.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[12px] text-[#0369A1] font-medium">
                    Portal Resmi Komdigi (PDNS)
                  </p>
                  <p className="text-[13.5px] font-semibold text-[#0F172A] truncate">
                    komdigi.go.id
                  </p>
                </div>
                <a
                  href="https://www.komdigi.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#7DD3FC] px-3 py-1.5 text-[12px] font-semibold text-[#0284C7] hover:bg-[#E0F2FE] shrink-0"
                >
                  <span>Buka</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
