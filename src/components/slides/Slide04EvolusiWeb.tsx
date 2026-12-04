"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Server,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  ArrowLeftRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const ERAS = [
  {
    id: "web1",
    version: "Web1",
    years: "1990-an",
    verb: "Read-Only",
    headline: "Koran Digital Statis",
    summary:
      "Halaman web statis satu arah. Pengunjung hanya membaca informasi tanpa akun atau interaksi sosial.",
    ownership: "Pemilik Situs Statis",
    ownershipTone: "subtle" as const,
    icon: FileText,
    points: [
      "Isinya cuma dibuat pemilik web, pengunjung tinggal baca kayak koran.",
      "Belum ada kolom komentar, akun pribadi, atau transaksi online.",
      "Fokus utama: membuka akses informasi lewat internet pertama kali.",
    ],
  },
  {
    id: "web2",
    version: "Web2",
    years: "2005 - Kini",
    verb: "Read-Write",
    headline: "Era Platform Terpusat",
    summary:
      "Era Instagram, TikTok, dan Shopee. Pengguna bebas bikin konten, tapi semua data dan akun disimpan di server perusahaan.",
    ownership: "Server Perusahaan (Admin Pusat)",
    ownershipTone: "coral" as const,
    icon: Server,
    points: [
      "Harus bikin akun email dan password terpisah di tiap aplikasi.",
      "Kalau akun kena banned sepihak atau server tutup, aset digital ikut hilang.",
      "Perusahaan jadi perantara tunggal atas akun, data, dan pendapatan.",
    ],
  },
  {
    id: "web3",
    version: "Web3",
    years: "Era Baru",
    verb: "Read-Write-Own",
    headline: "Kepemilikan Langsung Pengguna",
    summary:
      "Aplikasi web yang penyimpanan data pentingnya terhubung ke blockchain. Akun dan aset digital dipegang langsung lewat dompet digital.",
    ownership: "Langsung di Tangan Pengguna (Wallet)",
    ownershipTone: "azure" as const,
    icon: KeyRound,
    points: [
      "Login ke banyak aplikasi pakai satu dompet digital (Connect Wallet).",
      "Bukti kepemilikan akun dan aset tercatat terbuka di jaringan.",
      "Tampilan webnya tetap HTML/web biasa, tapi data pentingnya tercatat di blockchain.",
    ],
  },
];

export function Slide04EvolusiWeb() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeEra = ERAS[selectedIndex];
  const ActiveIcon = activeEra.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Evolusi Web"
        title="Web1, Web2, dan Web3"
        subtitle="Pilih tiap generasi untuk melihat siapa yang memegang kendali data."
      />

      {/* Interactive Step Rail */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="relative mb-5"
      >
        {/* Connecting desktop rail line */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-1/2 left-10 right-10 h-[2px] -translate-y-1/2 bg-[#0284C7]/15"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
          {ERAS.map((era, index) => {
            const isActive = index === selectedIndex;
            const Icon = era.icon;
            return (
              <motion.button
                key={era.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className={`relative text-left rounded-[22px] p-4 transition-all cursor-pointer glass-interactive ${
                  isActive
                    ? "liquid-glass-azure ring-1 ring-[#0284C7]/60"
                    : "liquid-glass-subtle hover:border-[#7DD3FC]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-7 w-7 rounded-full flex items-center justify-center ${
                        isActive
                          ? "bg-[#0284C7] text-white"
                          : "bg-white/80 text-[#475569] border border-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                    <span className="font-extrabold text-lg text-[#0F172A]">
                      {era.version}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#475569]">
                    {era.years}
                  </span>
                </div>

                <div className="font-mono text-xs font-bold tracking-wide text-[#0284C7] uppercase">
                  {era.verb}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Active Era Spotlight Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEra.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={AGAR_SPRING}
          className="liquid-glass rounded-[28px] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-[#0284C7] text-white">
                {activeEra.version}: {activeEra.verb}
              </span>
              <span className="font-mono text-xs text-[#475569]">
                {activeEra.years}
              </span>
            </div>

            <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight">
              {activeEra.headline}
            </h3>

            <p className="text-[15.5px] text-[#475569] leading-relaxed">
              {activeEra.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {activeEra.points.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[15px] text-[#0F172A] leading-snug"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0284C7] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Architectural Ownership Visual */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="liquid-glass-subtle rounded-[22px] p-5 flex flex-col items-center justify-center min-h-[168px]">
              <div className="h-12 w-12 rounded-2xl bg-white/90 border border-[#BAE6FD] flex items-center justify-center mb-3 shadow-sm">
                <ActiveIcon className="w-6 h-6 text-[#0284C7]" strokeWidth={1.5} />
              </div>

              {/* Mini Topology Representation */}
              {activeEra.id === "web1" && (
                <div className="flex items-center gap-3 font-mono text-xs text-[#475569]">
                  <span className="px-3 py-1.5 rounded-xl bg-white/80 border border-white font-semibold text-[#0F172A]">
                    HTML Server
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#0284C7] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span className="px-3 py-1.5 rounded-xl bg-white/60 border border-white">
                    Browser (Baca)
                  </span>
                </div>
              )}

              {activeEra.id === "web2" && (
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="px-3 py-1.5 rounded-xl bg-white/70 border border-white text-[#475569]">
                    Akun User
                  </span>
                  <ArrowLeftRight
                    className="w-4 h-4 text-[#E11D48] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span className="px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#FDA4AF] font-bold text-[#E11D48]">
                    Server Perusahaan
                  </span>
                </div>
              )}

              {activeEra.id === "web3" && (
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="px-3 py-1.5 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] font-bold text-[#0284C7]">
                    Wallet User
                  </span>
                  <ArrowLeftRight
                    className="w-4 h-4 text-[#0284C7] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span className="px-3 py-1.5 rounded-xl bg-white/90 border border-[#BAE6FD] font-semibold text-[#0F172A]">
                    Jaringan Terbuka
                  </span>
                </div>
              )}
            </div>

            <div
              className={`rounded-[18px] px-4 py-3 ${
                activeEra.ownershipTone === "azure"
                  ? "liquid-glass-azure"
                  : activeEra.ownershipTone === "coral"
                    ? "liquid-glass-coral"
                    : "liquid-glass-subtle"
              }`}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] block">
                Pemegang Kendali Data
              </span>
              <span className="text-[15px] font-extrabold text-[#0F172A]">
                {activeEra.ownership}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
