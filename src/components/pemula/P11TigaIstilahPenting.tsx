"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P11TigaIstilahPenting() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="13 / Kamus super singkat"
        analogy="Ongkir, uang Monopoli, cek resi"
        title="Tiga istilah yang sering muncul"
        subtitle="Cukup ingat padanan sehari-harinya supaya tidak bingung saat mencoba."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {/* 01: Gas Fee = Shipping Fee */}
        <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <svg viewBox="0 0 240 88" className="w-full h-auto" role="img" aria-label="Ilustrasi Gas Fee seperti ongkos kirim paket">
              <rect x="2" y="4" width="236" height="80" rx="14" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1.2" />
              {/* Parcel Box */}
              <rect x="24" y="24" width="46" height="40" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
              <line x1="24" y1="38" x2="70" y2="38" stroke="#BAE6FD" strokeWidth="1.6" />
              <line x1="47" y1="24" x2="47" y2="38" stroke="#0284C7" strokeWidth="1.6" />
              {/* Motion Arrow */}
              <line x1="84" y1="44" x2="146" y2="44" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="4 4" />
              <polygon points="150,44 142,39 142,49" fill="#0284C7" />
              {/* Small Coin Fee */}
              <circle cx="186" cy="44" r="20" fill="#0284C7" />
              <text x="186" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Rp
              </text>
            </svg>

            <div>
              <p className="text-[12px] font-semibold text-[#0284C7]">01 / Ongkos kirim paket</p>
              <h3 className="text-[21px] font-semibold text-[#0F172A] mt-0.5">Gas Fee</h3>
              <p className="text-[14px] text-[#475569] mt-2 leading-[1.55]">
                Biaya kecil ke jaringan supaya pengirimanmu diproses komputer di sana.
              </p>
            </div>
          </div>
        </div>

        {/* 02: Testnet = Monopoly Money / Practice Mode */}
        <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <svg viewBox="0 0 240 88" className="w-full h-auto" role="img" aria-label="Ilustrasi Testnet seperti uang mainan Monopoli gratis">
              <rect x="2" y="4" width="236" height="80" rx="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
              {/* Practice Play Bill */}
              <rect x="34" y="22" width="114" height="44" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.6" />
              <circle cx="91" cy="44" r="12" fill="#D1FAE5" />
              <text x="91" y="48" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                0 Rp
              </text>
              {/* Free Tag */}
              <rect x="160" y="30" width="58" height="28" rx="14" fill="#059669" />
              <text x="189" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Gratis
              </text>
            </svg>

            <div>
              <p className="text-[12px] font-semibold text-[#059669]">02 / Uang mainan Monopoli</p>
              <h3 className="text-[21px] font-semibold text-[#0F172A] mt-0.5">Testnet</h3>
              <p className="text-[14px] text-[#475569] mt-2 leading-[1.55]">
                Jaringan latihan pakai saldo mainan 100% gratis tanpa takut rugi.
              </p>
            </div>
          </div>
        </div>

        {/* 03: Block Explorer = Tracking Receipt */}
        <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <svg viewBox="0 0 240 88" className="w-full h-auto" role="img" aria-label="Ilustrasi Block Explorer seperti halaman cek resi paket">
              <rect x="2" y="4" width="236" height="80" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
              {/* Receipt Card */}
              <rect x="28" y="18" width="128" height="52" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="40" y="30" width="64" height="7" rx="3.5" fill="#0284C7" />
              <rect x="40" y="44" width="96" height="6" rx="3" fill="#CBD5E1" />
              <rect x="40" y="55" width="76" height="6" rx="3" fill="#E2E8F0" />
              {/* Verified Check Circle */}
              <circle cx="188" cy="44" r="18" fill="#0F172A" />
              <path d="M181 44 L186 49 L196 38" fill="none" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div>
              <p className="text-[12px] font-semibold text-[#0284C7]">03 / Cek nomor resi paket</p>
              <h3 className="text-[21px] font-semibold text-[#0F172A] mt-0.5">Block Explorer</h3>
              <p className="text-[14px] text-[#475569] mt-2 leading-[1.55]">
                Website terbuka (seperti Etherscan) untuk cek bukti transaksi masuk.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
