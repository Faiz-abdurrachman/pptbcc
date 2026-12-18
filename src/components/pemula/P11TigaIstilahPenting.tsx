"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P11TigaIstilahPenting() {
  const [view, setView] = useState<"terms" | "explorer">("terms");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="18 / Kamus super singkat"
        analogy="Ongkir, uang Monopoli, cek resi"
        title="Tiga istilah yang sering muncul"
        subtitle="Cukup ingat padanan sehari-harinya supaya tidak bingung saat mencoba."
        action={
          <div className="inline-flex items-center rounded-full bg-white/90 border border-[#0F172A]/12 p-1 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => setView("terms")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "terms"
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              3 Istilah
            </button>
            <button
              type="button"
              onClick={() => setView("explorer")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "explorer"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Foto Explorer Asli
            </button>
          </div>
        }
      />

      {view === "terms" ? (
        <motion.div
          key="terms"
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
                <rect x="24" y="24" width="46" height="40" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                <line x1="24" y1="38" x2="70" y2="38" stroke="#BAE6FD" strokeWidth="1.6" />
                <line x1="47" y1="24" x2="47" y2="38" stroke="#0284C7" strokeWidth="1.6" />
                <line x1="84" y1="44" x2="146" y2="44" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="4 4" />
                <polygon points="150,44 142,39 142,49" fill="#0284C7" />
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
                <rect x="34" y="22" width="114" height="44" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.6" />
                <circle cx="91" cy="44" r="12" fill="#D1FAE5" />
                <text x="91" y="48" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  0 Rp
                </text>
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
                <rect x="28" y="18" width="128" height="52" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
                <rect x="40" y="30" width="64" height="7" rx="3.5" fill="#0284C7" />
                <rect x="40" y="44" width="96" height="6" rx="3" fill="#CBD5E1" />
                <rect x="40" y="55" width="76" height="6" rx="3" fill="#E2E8F0" />
                <circle cx="188" cy="44" r="18" fill="#0F172A" />
                <path d="M181 44 L186 49 L196 38" fill="none" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <div>
                <p className="text-[12px] font-semibold text-[#0284C7]">03 / Cek nomor resi paket</p>
                <h3 className="text-[21px] font-semibold text-[#0F172A] mt-0.5">Block Explorer</h3>
                <p className="text-[14px] text-[#475569] mt-2 leading-[1.55]">
                  Website terbuka (seperti Etherscan &amp; Blockscout) untuk cek bukti transaksi masuk.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="explorer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CALM_EASE }}
          className="liquid-glass rounded-[28px] p-6 sm:p-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="eth.blockscout.com/txs"
                href="https://eth.blockscout.com/txs"
                imageSrc="/screenshots/eth-txs.png"
                imageAlt="Capture asli daftar transaksi live di jaringan Ethereum pada Blockscout lengkap dengan Txn Hash, nomor Blok, dan Gas Fee"
                badge="Block Explorer Asli (Blockscout)"
                caption="Setiap transaksi menampilkan Txn Hash (resi), alamat pengirim/penerima, nomor Blok, dan biaya Gas Fee secara terbuka."
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#0284C7]">
                Buka langsung Block Explorer asli
              </p>
              <a
                href="https://eth.blockscout.com/txs"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white/85 border border-white hover:border-[#7DD3FC] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0F172A]">Blockscout Ethereum Mainnet</p>
                  <ArrowUpRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-[12.5px] text-[#475569] mt-0.5">
                  Lihat jutaan transaksi nyata &amp; Gas Fee rata-rata live di jaringan Ethereum.
                </p>
              </a>
              <a
                href="https://sepolia.etherscan.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white/85 border border-white hover:border-[#7DD3FC] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0F172A]">Sepolia Etherscan (Testnet)</p>
                  <ArrowUpRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-[12.5px] text-[#475569] mt-0.5">
                  Tempat mengecek struk transaksi gratis saat latihan di jaringan Testnet Sepolia.
                </p>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
