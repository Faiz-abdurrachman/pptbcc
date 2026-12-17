"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { KeyRound, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed09Web3Wallet() {
  const [signed, setSigned] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Apa Itu Web3 Wallet?"
        lead="Pengelola kunci untuk menandatangani transaksi. Saldo tidak disimpan di dalam HP, tapi tercatat di blockchain."
      />

      {/* Interactive Realistic Wallet Signing Popup -> Blockchain State */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6 mb-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Realistic Wallet Signing Popup */}
          <div className="lg:col-span-5 rounded-[18px] bg-white border border-[#0F172A]/12 p-4 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.14)] space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#0F172A]/8">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
                <span className="font-mono text-[11.5px] font-semibold text-[#0F172A]">
                  Wallet Signer
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#64748B]">Sepolia</span>
            </div>

            <div className="space-y-1.5 font-mono text-[12px]">
              <div className="flex justify-between text-[#64748B]">
                <span>Situs</span>
                <span className="text-[#0F172A]">kas-kelas.app</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>Aksi</span>
                <span className="text-[#0284C7] font-medium">setor(0.01 ETH)</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>Pengirim</span>
                <span className="text-[#0F172A]">0x71C7...976F</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSigned(true)}
                disabled={signed}
                className={`flex-1 rounded-xl py-2 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                  signed
                    ? "bg-[#ECFDF5] text-[#059669] border border-[#059669]/30"
                    : "bg-[#0284C7] hover:bg-[#0369A1] text-white"
                }`}
              >
                {signed ? "Sudah Ditandatangani" : "Confirm Sign"}
              </button>
              {signed && (
                <button
                  type="button"
                  onClick={() => setSigned(false)}
                  aria-label="Ulang simulasi tanda tangan"
                  className="rounded-xl p-2 bg-[#F8FAFC] border border-[#0F172A]/12 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} />
                </button>
              )}
            </div>
          </div>

          {/* Center: Signature Beam */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center gap-1.5 text-center">
            <div
              className={`h-9 w-9 rounded-full flex items-center justify-center border transition-colors ${
                signed
                  ? "bg-[#ECFDF5] border-[#059669]/40 text-[#059669]"
                  : "bg-white/80 border-[#0F172A]/12 text-[#0284C7]"
              }`}
            >
              {signed ? (
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} />
              ) : (
                <ArrowRight className="w-4 h-4 rotate-90 lg:rotate-0" strokeWidth={1.7} />
              )}
            </div>
            <span className="font-mono text-[10.5px] text-[#64748B]">
              {signed ? "Sig: 0x8e2f..." : "Kirim izin"}
            </span>
          </div>

          {/* Right: On-Chain State Vault */}
          <div className="lg:col-span-5 rounded-[18px] bg-[#0F172A] p-4 sm:p-5 text-white space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <span className="font-mono text-[11.5px] text-[#38BDF8]">
                Catatan On-Chain (Blockchain)
              </span>
              <KeyRound className="w-4 h-4 text-[#94A3B8]" strokeWidth={1.6} />
            </div>

            <div className="font-mono text-[12.5px] space-y-1.5">
              <div className="flex justify-between text-[#94A3B8]">
                <span>Alamat</span>
                <span className="text-white">0x71C7...976F</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Saldo di Blockchain</span>
                <span className="text-[#34D399] font-semibold tabular-nums">
                  {signed ? "0.49 ETH" : "0.50 ETH"}
                </span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Status</span>
                <span className={signed ? "text-[#34D399]" : "text-[#94A3B8]"}>
                  {signed ? "Tercatat (+0.01 ke KasKelas)" : "Menunggu tanda tangan"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Compact 2-Model Distinction Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-1">
        <div className="pt-3 border-t border-[#0F172A]/12">
          <p className="font-mono text-[11.5px] text-[#0284C7] mb-0.5">
            Self-Custody (MetaMask, Rabby, Phantom)
          </p>
          <p className="text-[13.5px] text-[#475569]">
            Pegang penuh 12 kata kunci langsung lewat ekstensi browser.
          </p>
        </div>
        <div className="pt-3 border-t border-[#0F172A]/12">
          <p className="font-mono text-[11.5px] text-[#475569] mb-0.5">
            Embedded Wallet (Farcaster, Polymarket)
          </p>
          <p className="text-[13.5px] text-[#475569]">
            Masuk lewat Email atau Google, kunci wallet dibuat otomatis di belakang layar.
          </p>
        </div>
      </div>
    </div>
  );
}
