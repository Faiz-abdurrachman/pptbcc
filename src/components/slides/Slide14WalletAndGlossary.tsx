"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  KeyRound,
  LogIn,
  Wallet,
  FileSignature,
  BookMarked,
  ArrowRight,
  TestTube2,
  Droplets,
  Fuel,
  SearchCheck,
  Fingerprint,
  Cpu,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const GLOSSARY_TERMS = [
  {
    id: "testnet",
    term: "Testnet",
    tagline: "Jaringan Latihan Gratis",
    meaning:
      "Jaringan blockchain khusus buat belajar dan uji coba kode. Saldonya uang mainan gratis, tapi cara kerjanya 100% sama dengan jaringan asli.",
    analogy: "Seperti mode latihan (training ground) di game sebelum main ranked.",
    example: "Contoh yang kita pakai hari ini: Sepolia dan Base Sepolia.",
    icon: TestTube2,
  },
  {
    id: "faucet",
    term: "Faucet",
    tagline: "Keran Saldo Gratis",
    meaning:
      "Situs atau layanan yang membagikan ETH latihan gratis ke alamat dompetmu supaya kamu bisa praktek kirim transaksi di Testnet.",
    analogy: "Seperti keran air minum isi ulang gratis di kampus.",
    example: "Tinggal tempel Public Address 0x..., saldo uji langsung masuk.",
    icon: Droplets,
  },
  {
    id: "gasfee",
    term: "Gas Fee",
    tagline: "Ongkos Proses Transaksi",
    meaning:
      "Biaya kecil yang dibayar ke komputer validator untuk memproses transaksi atau menjalankan kode, sekaligus mencegah spam.",
    analogy: "Seperti ongkir ojol: lebih mahal saat jam macet atau barang berat.",
    example: "Di Testnet, gas fee dibayar pakai ETH mainan gratis dari Faucet.",
    icon: Fuel,
  },
  {
    id: "explorer",
    term: "Block Explorer",
    tagline: "Situs Cek Resi Publik",
    meaning:
      "Website terbuka untuk melihat riwayat transaksi, status berhasil/gagal, nomor blok, dan biaya gas dari siapa saja di jaringan.",
    analogy: "Seperti halaman cek resi paket JNE atau lacak pesanan Shopee.",
    example: "Contoh: Sepolia Etherscan dan Base Sepolia Basescan.",
    icon: SearchCheck,
  },
  {
    id: "txhash",
    term: "Tx Hash",
    tagline: "Nomor Resi Unik Transaksi",
    meaning:
      "Kode acak 64 karakter hasil hashing yang jadi bukti unik bahwa transaksimu benar-benar sudah tercatat di blockchain.",
    analogy: "Seperti nomor resi pengiriman atau kode struk transfer bank.",
    example: "Link Tx Hash inilah yang nanti dikumpulkan sebagai bukti Day 1.",
    icon: Fingerprint,
  },
  {
    id: "smartcontract",
    term: "Smart Contract",
    tagline: "Program Otomatis di Blockchain",
    meaning:
      "Kode program yang tersimpan di blockchain dan berjalan otomatis begitu syaratnya terpenuhi, tanpa bisa diutak-atik admin.",
    analogy: "Seperti mesin jual minuman otomatis (vending machine): masukkan uang pas, minuman langsung keluar.",
    example: "Minggu depan di Day 2 kita langsung ngoding ini pakai Solidity.",
    icon: Cpu,
  },
] as const;

const WALLET_USES = [
  {
    title: "Login ke Aplikasi Web3",
    desc: "Cukup klik Connect Wallet, tidak perlu daftar ulang email dan password.",
    icon: LogIn,
  },
  {
    title: "Kelola Aset & Bukti Digital",
    desc: "Kirim-terima saldo, simpan sertifikat, ijazah digital, atau tiket acara.",
    icon: Wallet,
  },
  {
    title: "Tanda Tangan Persetujuan",
    desc: "Tiap transaksi wajib disetujui lewat popup dompetmu dulu sebelum jalan.",
    icon: FileSignature,
  },
] as const;

export function Slide14WalletAndGlossary() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeTerm = GLOSSARY_TERMS[selectedIndex];
  const TermIcon = activeTerm.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Kenalan Sebelum Praktek"
        title="Apa Itu Web3 Wallet & Kamus Istilah"
        subtitle="Pahami cara kerja dompet Web3 dan 6 istilah kunci sebelum install MetaMask."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 6 Cols: What is a Web3 Wallet + Mini SVG + 3 Uses */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-6 liquid-glass-azure rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                <KeyRound className="w-3.5 h-3.5" strokeWidth={1.75} />
                Konsep Web3 Wallet
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                MetaMask / Rabby
              </span>
            </div>

            <div>
              <h3 className="text-[20px] sm:text-[21px] font-extrabold text-[#0F172A] leading-snug">
                Bukan Tempat Simpan Koin, tapi Gantungan Kunci
              </h3>
              <p className="mt-1.5 text-[14px] text-[#0F172A] leading-relaxed">
                Asetmu tetap tercatat di jaringan blockchain. Wallet cuma
                menyimpan <strong>kunci akses</strong> untuk membuka brankas dan
                menyetujui transaksi.
              </p>
            </div>

            {/* Clean Visual Myth-Buster SVG */}
            <div className="rounded-[18px] bg-white/80 border border-white px-3 py-2.5">
              <svg
                viewBox="0 0 380 74"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram Web3 Wallet sebagai kunci akses yang menandatangani transaksi ke brankas aset di blockchain"
              >
                <rect
                  x="6"
                  y="11"
                  width="124"
                  height="52"
                  rx="13"
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                <text
                  x="68"
                  y="33"
                  textAnchor="middle"
                  fill="#0284C7"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  WEB3 WALLET
                </text>
                <text
                  x="68"
                  y="49"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  Kunci + Tanda Tangan
                </text>

                {/* Arrow */}
                <path
                  d="M138 37 H232 M226 32 L232 37 L226 42"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="185"
                  y="27"
                  textAnchor="middle"
                  fill="#0284C7"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  BUKA &amp; SETUJUI
                </text>

                <rect
                  x="240"
                  y="11"
                  width="134"
                  height="52"
                  rx="13"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                <text
                  x="307"
                  y="33"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  BLOCKCHAIN
                </text>
                <text
                  x="307"
                  y="49"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  Tempat Aset Tersimpan
                </text>
              </svg>
            </div>
          </div>

          {/* 3 Concrete Uses */}
          <div className="space-y-2 pt-1">
            {WALLET_USES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[15px] bg-white/70 border border-white px-3.5 py-2.5 flex items-start gap-3"
                >
                  <div className="h-7 w-7 rounded-lg bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
                  </div>
                  <div className="text-[13.5px] leading-snug">
                    <span className="font-bold text-[#0F172A]">{item.title}: </span>
                    <span className="text-[#475569]">{item.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right 6 Cols: Interactive Practice Glossary */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-6 liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569] bg-white/85 border border-white px-3 py-1 rounded-full">
                <BookMarked className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
                Kamus Istilah Praktek
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev + 1) % GLOSSARY_TERMS.length)
                }
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                <span>
                  {selectedIndex + 1}/{GLOSSARY_TERMS.length} Next
                </span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Balanced 3x2 Clickable Term Grid */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
              role="tablist"
              aria-label="Kamus istilah Web3 sebelum praktek"
            >
              {GLOSSARY_TERMS.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    whileTap={{ scale: 0.97 }}
                    transition={AGAR_SPRING}
                    className={`relative rounded-xl px-3 py-2 text-[13px] font-semibold cursor-pointer transition-colors text-center ${
                      isSelected
                        ? "text-white"
                        : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="glossary-pill-bg"
                        transition={AGAR_SPRING}
                        className="absolute inset-0 rounded-xl bg-[#0284C7] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.term}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Active Term Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTerm.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: AGAR_SPRING }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
              className="flex-1 rounded-[22px] bg-white/80 border border-white p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7] block">
                      {activeTerm.tagline}
                    </span>
                    <h3 className="text-[24px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
                      {activeTerm.term}
                    </h3>
                  </div>
                  <div className="h-11 w-11 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                    <TermIcon
                      className="w-5 h-5 text-[#0284C7]"
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
                  {activeTerm.meaning}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-[15px] bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-0.5">
                    Analogi Sehari-Hari
                  </span>
                  <p className="text-[13.5px] text-[#0F172A] font-semibold leading-snug">
                    {activeTerm.analogy}
                  </p>
                </div>

                <div className="rounded-[15px] bg-[#F0F9FF] border border-[#BAE6FD]/80 px-3.5 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0369A1] block mb-0.5">
                    Contoh di Praktek
                  </span>
                  <p className="font-mono text-[12px] text-[#0F172A] leading-snug">
                    {activeTerm.example}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
