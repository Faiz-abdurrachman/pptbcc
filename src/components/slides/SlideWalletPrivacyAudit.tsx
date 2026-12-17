"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  ScanSearch,
  UserX,
  UserCheck,
  Building2,
  ArrowDown,
  ShieldAlert,
  Fingerprint,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type TraceMode = "surface" | "forensic";

export function SlideWalletPrivacyAudit() {
  const [mode, setMode] = useState<TraceMode>("surface");
  const isForensic = mode === "forensic";

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Privasi & Celah Wallet"
        title="Pakai Wallet Itu Anonim? Tidak!"
        subtitle="Blockchain publik itu Pseudonim (nama samaran): tanpa KTP di depan, tapi semua jejak transaksi terbuka selamanya."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Interactive On-Chain Traceability Demo */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
              Bandingkan sudut pandang:
            </span>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/75 border border-white p-1">
              <button
                type="button"
                onClick={() => setMode("surface")}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  !isForensic ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {!isForensic && (
                  <motion.span
                    layoutId="privacy-mode-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#0284C7]"
                  />
                )}
                <Eye className="w-3.5 h-3.5 relative z-10" strokeWidth={1.75} />
                <span className="relative z-10">Di Layar Publik</span>
              </button>

              <button
                type="button"
                onClick={() => setMode("forensic")}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isForensic ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {isForensic && (
                  <motion.span
                    layoutId="privacy-mode-pill"
                    transition={AGAR_SPRING}
                    className="absolute inset-0 rounded-full bg-[#E11D48]"
                  />
                )}
                <ScanSearch className="w-3.5 h-3.5 relative z-10" strokeWidth={1.75} />
                <span className="relative z-10">Saat Dilacak (KYC)</span>
              </button>
            </div>
          </div>

          {/* 3-Step Trace Flow */}
          <div className="space-y-2">
            {/* Node 1: Origin Wallet */}
            <div
              className={`rounded-[18px] p-3.5 border flex items-center justify-between gap-3 transition-colors ${
                isForensic
                  ? "bg-[#FFF1F2]/90 border-[#FDA4AF]"
                  : "bg-white/80 border-white"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isForensic
                      ? "bg-[#E11D48] text-white"
                      : "bg-[#E0F2FE] text-[#0284C7]"
                  }`}
                >
                  {isForensic ? (
                    <UserCheck className="w-4 h-4" strokeWidth={1.8} />
                  ) : (
                    <UserX className="w-4 h-4" strokeWidth={1.8} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-extrabold text-[#0F172A] truncate">
                    Wallet Pelaku: 0x71C7...976F
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      isForensic ? "text-[#BE123C]" : "text-[#64748B]"
                    }`}
                  >
                    {isForensic
                      ? "Tersambung ke identitas asli lewat riwayat transaksi & akun sosial"
                      : "Sekilas tidak ada nama atau KTP, cuma kode samaran"}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                  isForensic
                    ? "bg-[#E11D48] text-white"
                    : "bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                {isForensic ? "TERIDENTIFIKASI" : "NAMA SAMARAN"}
              </span>
            </div>

            {/* Connector 1 */}
            <div className="flex items-center justify-center gap-2 py-0.5">
              <ArrowDown className="w-4 h-4 text-[#0284C7]" strokeWidth={2} />
              <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                Kirim 2.5 ETH | 14:02 WIB | Tercatat Permanen di Etherscan
              </span>
            </div>

            {/* Node 2: Hop Wallet */}
            <div className="rounded-[18px] p-3.5 border bg-white/80 border-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-xs font-extrabold text-[#0F172A] truncate">
                  Pindah ke Wallet Baru: 0x3A9f...11B0
                </p>
                <p className="text-xs text-[#64748B] font-medium">
                  {isForensic
                    ? "Alat forensik otomatis melacak aliran dana walau dipecah ke 100 wallet"
                    : "Oknum sering mencoba menyamarkan dana dengan bikin banyak wallet baru"}
                </p>
              </div>
              <span className="font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full shrink-0 bg-[#E0F2FE] text-[#0284C7]">
                JEJAK PUBLIK
              </span>
            </div>

            {/* Connector 2 */}
            <div className="flex items-center justify-center gap-2 py-0.5">
              <ArrowDown
                className={`w-4 h-4 ${isForensic ? "text-[#E11D48]" : "text-[#0284C7]"}`}
                strokeWidth={2}
              />
              <span className="font-mono text-[11px] font-semibold text-[#475569]">
                Dicairkan ke Rupiah
              </span>
            </div>

            {/* Node 3: Exchange KYC */}
            <div
              className={`rounded-[18px] p-3.5 border flex items-center justify-between gap-3 transition-colors ${
                isForensic
                  ? "bg-[#FFF1F2]/90 border-[#FDA4AF]"
                  : "bg-[#F8FAFC]/90 border-[#E2E8F0]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isForensic
                      ? "bg-[#0F172A] text-white"
                      : "bg-white border border-[#CBD5E1] text-[#475569]"
                  }`}
                >
                  <Building2 className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-extrabold text-[#0F172A]">
                    Exchange Legal (Indodax / Tokocrypto / Pintu)
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      isForensic ? "text-[#BE123C]" : "text-[#64748B]"
                    }`}
                  >
                    {isForensic
                      ? "Wajib KYC (KTP + Selfie + Rekening Bank) -> Nama asli pelaku langsung terbuka"
                      : "Titik keluar ke Rupiah wajib verifikasi KTP resmi yang diawasi OJK"}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                  isForensic
                    ? "bg-[#0F172A] text-white"
                    : "bg-[#E2E8F0] text-[#334155]"
                }`}
              >
                KYC KTP
              </span>
            </div>
          </div>

          <p
            className={`text-[13.5px] font-bold leading-snug ${
              isForensic ? "text-[#E11D48]" : "text-[#0284C7]"
            }`}
          >
            {isForensic
              ? "Begitu menyentuh exchange KYC atau dipetakan forensik, seluruh riwayat transaksi masa lalu ikut terbongkar."
              : "Transaksinya 100% terbuka publik. Yang disembunyikan cuma label nama di layar, bukan jejak alirannya."}
          </p>
        </motion.div>

        {/* Right 5 Cols: Two Balanced Truth Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex-1 liquid-glass-coral rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-white bg-[#E11D48] px-3 py-1 rounded-full">
                  Celahnya
                </span>
                <ShieldAlert className="w-5 h-5 text-[#E11D48]" strokeWidth={1.7} />
              </div>
              <h3 className="text-[19px] font-extrabold text-[#0F172A] mb-2">
                Rawan Disalahgunakan &amp; Privasi Bocor
              </h3>
              <ul className="space-y-2 text-[14px] text-[#334155] leading-relaxed">
                <li>
                  <strong>Tanpa KTP di awal:</strong> oknum tetap bisa mencoba menampung dana ilegal atau menipu lewat link palsu (phishing).
                </li>
                <li>
                  <strong>Terlalu transparan:</strong> sekali orang tahu alamat <code className="font-mono text-xs bg-white/80 px-1 rounded text-[#E11D48]">0x...</code> utamamu, seluruh saldo dan riwayatmu bisa diintip.
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex-1 liquid-glass-azure rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                  Realitanya
                </span>
                <Fingerprint className="w-5 h-5 text-[#0284C7]" strokeWidth={1.7} />
              </div>
              <h3 className="text-[19px] font-extrabold text-[#0F172A] mb-2">
                Bukan Tempat Aman Cuci Uang
              </h3>
              <ul className="space-y-2 text-[14px] text-[#334155] leading-relaxed">
                <li>
                  <strong>Lebih mudah dilacak daripada uang tunai:</strong> riwayat transaksi permanen jadi barang bukti forensik.
                </li>
                <li>
                  <strong>Kebiasaan aman:</strong> pisahkan wallet latihan, wallet harian, dan simpan aset penting di wallet berbeda.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
