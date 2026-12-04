"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fingerprint,
  Network,
  Cpu,
  ShieldCheck,
  Fuel,
  Quote,
  Wrench,
  BookOpen,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CONCEPTS = [
  {
    id: "hashing",
    label: "Hashing",
    icon: Fingerprint,
    analogyTitle: "Blender Jus Buah (Satu Arah)",
    analogyText:
      "Masuk sepotong atau sekarung alpukat, keluarnya tetap segelas jus ukuran sama dan tidak bisa dibalikkan menjadi buah utuh. Tambah sebutir garam, rasanya berubah total.",
    techTitle: "Sidik Jari Digital & Avalanche Effect",
    techBadges: ["SHA-256", "Keccak-256", "One-Way"],
    techText:
      "Fungsi matematika satu arah yang mengubah input ukuran berapa pun menjadi kode acak dengan panjang tetap. Ubah 1 huruf atau spasi, seluruh output langsung berubah drastis.",
    quote:
      "Hash bukan enkripsi yang bisa dibuka balik; hash adalah sidik jari digital. Beda satu titik, sidik jarinya berubah total.",
  },
  {
    id: "node",
    label: "Node",
    icon: Network,
    analogyTitle: "50 Mahasiswa Pegang Buku Kas Identik",
    analogyText:
      "Satu kelas berisi 50 mahasiswa masing-masing mencatat kas serentak. Jika satu buku diedit diam-diam atau hilang, 49 buku lainnya langsung menolak dan melindungi data asli.",
    techTitle: "Jaringan Server Independen Terdistribusi",
    techBadges: ["Peer-to-Peer", "Ledger Copy", "Verifikasi"],
    techText:
      "Komputer independen di seluruh dunia yang menyimpan salinan buku besar, memvalidasi transaksi baru, dan menyebarkannya ke jaringan tanpa gedung server pusat tunggal.",
    quote:
      "Blockchain tidak punya satu gedung server pusat kayak Instagram; ribuan komputer milik orang-orang inilah servernya.",
  },
  {
    id: "pow",
    label: "Proof of Work",
    icon: Cpu,
    analogyTitle: "Lomba Cepat Hitung Soal Kombinasi Rumit",
    analogyText:
      "Dosen memberi soal tebak angka super rumit tanpa rumus pintas. Mahasiswa tercepat yang menemukan jawaban pas berhak mencatat papan kas dan mendapat honor; teman lain mengeceknya dalam 2 detik.",
    techTitle: "Konsensus Adu Daya Komputasi (Mining)",
    techBadges: ["Bitcoin", "Nonce", "Energi Tinggi"],
    techText:
      "Miner menggunakan daya komputasi tinggi untuk menebak angka acak (nonce) hingga menghasilkan hash sesuai syarat jaringan. Sangat aman namun memakan listrik besar.",
    quote:
      "Di PoW, hak mencatat blok tidak dipilih lewat voting, tapi dimenangkan lewat bukti kerja keras komputer.",
  },
  {
    id: "pos",
    label: "Proof of Stake",
    icon: ShieldCheck,
    analogyTitle: "Setor KTM + Uang Jaminan Panitia Kas",
    analogyText:
      "Calon panitia kas menitipkan KTM dan uang jaminan di loker transparan. Sistem memilih acak terbobot sesuai jaminan. Jujur dapat honor; curang, uang jaminannya langsung hangus disita.",
    techTitle: "Konsensus Berbasis Aset Jaminan (Staking)",
    techBadges: ["Ethereum", "Validator", "Slashing"],
    techText:
      "Validator mengunci aset kripto (staking) sebagai jaminan kejujuran. Bila memvalidasi data palsu, aset otomatis dipotong (slashing). Jauh lebih hemat energi dibanding PoW.",
    quote:
      "PoW mengamankan jaringan pakai tenaga listrik; PoS mengamankan jaringan pakai risiko kehilangan uang jaminan.",
  },
  {
    id: "gas",
    label: "Gas Fee",
    icon: Fuel,
    analogyTitle: "Tarif Ojol Jam Pulang Kuliah & Hujan Deras",
    analogyText:
      "Saat jalan sepi ongkos murah; saat ramai tarif naik dan yang buru-buru bisa memberi tip ekstra. Kirim sebungkus nasi jelas lebih murah daripada angkut galon dan lemari.",
    techTitle: "Ongkos Komputasi & Rem Anti-Spam",
    techBadges: ["Komputasi", "Validator Tip", "Anti-Spam"],
    techText:
      "Biaya komputasi yang dibayarkan pengguna ke validator untuk mengeksekusi transaksi atau Smart Contract. Mencegah penyerang menjalankan infinite loop untuk melumpuhkan jaringan.",
    quote:
      "Gas fee bukan pajak ke pemilik blockchain—tidak ada pemiliknya. Itu murni ongkos komputasi validator sekaligus rem anti-spam.",
  },
] as const;

export function Slide10UnderTheHoodMap() {
  const [activeId, setActiveId] = useState<string>(CONCEPTS[0].id);
  const current = CONCEPTS.find((c) => c.id === activeId) ?? CONCEPTS[0];
  const ActiveIcon = current.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 2A · Under the Hood"
        title="Peta 5 Konsep Inti Mesin Blockchain"
        subtitle="Klik tiap konsep untuk membandingkan analogi kampus dengan fungsi teknis aslinya."
      />

      {/* Interactive 5-Concept Pill Selector */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex flex-wrap gap-2 mb-5"
        role="tablist"
        aria-label="Lima konsep inti mesin blockchain"
      >
        {CONCEPTS.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = item.id === activeId;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`relative rounded-full px-4 py-2 text-[13.5px] sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                isSelected
                  ? "text-white"
                  : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="concept-pill-bg"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0284C7] shadow-[0_10px_22px_-8px_rgba(2,132,199,0.55)]"
                />
              )}
              <span
                className={`relative z-10 font-mono text-[11px] font-bold ${
                  isSelected ? "text-[#BAE6FD]" : "text-[#0284C7]"
                }`}
              >
                0{idx + 1}
              </span>
              <Icon className="w-4 h-4 relative z-10" strokeWidth={1.5} />
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Active Concept Side-by-Side Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={AGAR_SPRING}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Analogy Side */}
            <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#475569] bg-white/80 border border-white px-3 py-1 rounded-full">
                    <BookOpen className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
                    Analogi Anak Kuliah
                  </span>
                  <div className="h-9 w-9 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center">
                    <ActiveIcon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="text-xl sm:text-[23px] font-extrabold text-[#0F172A] tracking-tight mb-3">
                  {current.analogyTitle}
                </h3>

                <p className="text-[15px] sm:text-[15.5px] text-[#475569] leading-relaxed">
                  {current.analogyText}
                </p>
              </div>
            </div>

            {/* Technical Fact Side */}
            <div className="liquid-glass-azure rounded-[26px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                    <Wrench className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Fakta Teknis
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.techBadges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono text-[11px] font-semibold text-[#0284C7] bg-white/85 border border-white px-2.5 py-0.5 rounded-full"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl sm:text-[23px] font-extrabold text-[#0F172A] tracking-tight mb-3">
                  {current.techTitle}
                </h3>

                <p className="text-[15px] sm:text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
                  {current.techText}
                </p>
              </div>
            </div>
          </div>

          {/* Mentor Pegangan Quote */}
          <div className="liquid-glass-elevated rounded-[20px] px-5 py-3.5 flex items-start sm:items-center gap-3.5">
            <Quote
              className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
              strokeWidth={1.5}
            />
            <p className="text-[15px] italic font-semibold text-[#0F172A] leading-snug">
              &ldquo;{current.quote}&rdquo;
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
