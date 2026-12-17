"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed10KeysHierarchy() {
  const [inspectPublic, setInspectPublic] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Seed Phrase, Private Key, dan Public Address"
        lead="Diturunkan secara matematis satu arah. Tidak ada tombol Lupa Password, dan alamat 0x terbuka publik."
        rightSlot={
          <button
            type="button"
            onClick={() => setInspectPublic((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[12px] font-medium border transition-colors cursor-pointer ${
              inspectPublic
                ? "bg-[#0284C7] border-[#0284C7] text-white"
                : "bg-white/80 border-[#0F172A]/12 text-[#0F172A] hover:border-[#0284C7]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{inspectPublic ? "Tutup Inspeksi 0x" : "Cek Privasi Alamat 0x"}</span>
          </button>
        }
      />

      {/* Precision Horizontal Key-Derivation Schematic */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6 mb-5"
      >
        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          {/* Stage 1 */}
          <div className="flex-1 rounded-[16px] bg-[#FFF1F2]/75 border border-[#E11D48]/30 p-4 space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#E11D48] font-semibold">01 / Seed Phrase</span>
              <span className="text-[#E11D48]">Rahasia mutlak</span>
            </div>
            <p className="font-mono text-[11.5px] text-[#0F172A] leading-relaxed bg-white/80 rounded-lg px-2.5 py-2 border border-[#E11D48]/15">
              witch collapse practice feed shame open despair creek road again ice least
            </p>
            <p className="text-[12.5px] text-[#475569]">
              Cadangan 12 kata (BIP-39). Simpan offline, jangan di-screenshot.
            </p>
          </div>

          <div className="flex lg:flex-col items-center justify-center gap-1 shrink-0 py-1">
            <ArrowRight className="w-4 h-4 text-[#64748B] rotate-90 lg:rotate-0" strokeWidth={1.7} />
            <span className="font-mono text-[10px] text-[#64748B]">SHA-512</span>
          </div>

          {/* Stage 2 */}
          <div className="flex-1 rounded-[16px] bg-white/85 border border-[#0F172A]/12 p-4 space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#0F172A] font-semibold">02 / Private Key</span>
              <span className="text-[#E11D48]">Rahasia</span>
            </div>
            <p className="font-mono text-[11.5px] text-[#334155] break-all bg-[#F8FAFC] rounded-lg px-2.5 py-2 border border-[#0F172A]/8">
              0x4c0883a69102937d6231471b5dbb6204fe512961...362318
            </p>
            <p className="text-[12.5px] text-[#475569]">
              Kunci 256-bit untuk menandatangani setiap transaksi.
            </p>
          </div>

          <div className="flex lg:flex-col items-center justify-center gap-1 shrink-0 py-1">
            <ArrowRight className="w-4 h-4 text-[#0284C7] rotate-90 lg:rotate-0" strokeWidth={1.7} />
            <span className="font-mono text-[10px] text-[#0284C7]">secp256k1</span>
          </div>

          {/* Stage 3 */}
          <div className="flex-1 rounded-[16px] bg-[#E0F2FE]/70 border border-[#0284C7]/35 p-4 space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#0284C7] font-semibold">03 / Public Address</span>
              <span className="text-[#0284C7]">Boleh dibagi</span>
            </div>
            <p className="font-mono text-[11.5px] font-medium text-[#0F172A] break-all bg-white/85 rounded-lg px-2.5 py-2 border border-[#0284C7]/20">
              0x71C7656EC7ab88b098defB751B7401B5f6d8976F
            </p>
            <p className="text-[12.5px] text-[#334155]">
              Alamat penerima aset (padanan Web2: nomor rekening).
            </p>
          </div>
        </div>
      </motion.div>

      {/* Interactive Pseudonymity Strip */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className={`rounded-[18px] px-5 py-3.5 border transition-colors ${
          inspectPublic
            ? "bg-[#0F172A] border-[#0F172A] text-white"
            : "bg-white/60 border-[#0F172A]/10 text-[#0F172A]"
        }`}
      >
        {inspectPublic ? (
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px]">
            <span className="text-[#38BDF8]">Lookup 0x71C7...976F</span>
            <span className="text-[#94A3B8]">Nama KTP: Tidak tertulis</span>
            <span className="text-[#34D399]">Saldo &amp; 14 Tx: Terbuka publik</span>
            <span className="text-[#FDA4AF]">Cair ke Rupiah: Terlacak via KYC Exchange</span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
            <span className="font-medium">
              Sifat alamat 0x: Pseudonim (nama samaran), bukan Anonim.
            </span>
            <span className="text-[#64748B]">
              Pisahkan dompet latihan dari dompet pribadi.
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
