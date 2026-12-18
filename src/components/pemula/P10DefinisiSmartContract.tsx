"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

const PROPERTIES = [
  {
    title: "Berjalan otomatis",
    desc: "Syarat cocok, hasil langsung dieksekusi oleh jaringan tanpa tunggu admin.",
  },
  {
    title: "Tidak bisa diubah sepihak",
    desc: "Setelah ditanam ke Blockchain, aturannya terkunci dan adil untuk semua.",
  },
  {
    title: "Aktif 24 jam nonstop",
    desc: "Tidak pernah libur, tidak butuh jam kerja kantor atau perantara.",
  },
] as const;

export function P10DefinisiSmartContract() {
  const [view, setView] = useState<"diagram" | "real">("diagram");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="10 / Definisi Smart Contract"
        title="Apa itu Smart Contract?"
        subtitle="Program aturan berbentuk Jika-Maka yang disimpan permanen di Blockchain dan berjalan otomatis tanpa perantara."
        action={
          <div className="inline-flex items-center rounded-full bg-white/90 border border-[#0F172A]/12 p-1 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => setView("diagram")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "diagram"
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Cara Kerja
            </button>
            <button
              type="button"
              onClick={() => setView("real")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "real"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Kode SC Asli di Blockchain
            </button>
          </div>
        }
      />

      <motion.div
        key={view}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        {view === "diagram" ? (
          <>
            {/* Precision Technical Logic Blueprint SVG */}
            <svg
              viewBox="0 0 820 190"
              className="w-full h-auto max-h-[205px]"
              role="img"
              aria-label="Diagram definisi Smart Contract: syarat masuk dicek otomatis oleh program di Blockchain lalu langsung mengeksekusi hasil secara pasti"
            >
              <g>
                <rect x="20" y="26" width="210" height="138" rx="20" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
                <rect x="36" y="42" width="110" height="24" rx="12" fill="#E0F2FE" />
                <text x="91" y="58" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  1. Syarat (Jika)
                </text>
                <text x="36" y="96" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Kondisi terpenuhi
                </text>
                <text x="36" y="118" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Misal: pembayaran masuk
                </text>
                <text x="36" y="136" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
                  atau paket sudah diterima.
                </text>
              </g>

              <line x1="238" y1="95" x2="278" y2="95" stroke="#0284C7" strokeWidth="2.2" />
              <polygon points="282,95 273,90 273,100" fill="#0284C7" />

              <g>
                <rect x="288" y="18" width="244" height="154" rx="22" fill="#0F172A" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="306" y="34" width="160" height="24" rx="12" fill="rgba(56,189,248,0.16)" />
                <text x="386" y="50" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  2. Program di Blockchain
                </text>

                <rect x="306" y="72" width="208" height="62" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <text x="320" y="96" fill="#7DD3FC" fontSize="12.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  JIKA (syarat == benar)
                </text>
                <text x="320" y="118" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  MAKA jalankan_hasil()
                </text>

                <text x="410" y="156" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Kode terbuka &amp; terkunci permanen
                </text>
              </g>

              <line x1="540" y1="95" x2="580" y2="95" stroke="#059669" strokeWidth="2.2" />
              <polygon points="584,95 575,90 575,100" fill="#059669" />

              <g>
                <rect x="590" y="26" width="210" height="138" rx="20" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
                <rect x="606" y="42" width="114" height="24" rx="12" fill="#059669" />
                <text x="663" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  3. Hasil (Maka)
                </text>
                <text x="606" y="96" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Langsung tereksekusi
                </text>
                <text x="606" y="118" fill="#065F46" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Dana atau hak akses
                </text>
                <text x="606" y="136" fill="#065F46" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
                  terkirim otomatis 24 jam.
                </text>
              </g>
            </svg>

            {/* 3 Defining Characteristics */}
            <div className="pt-4 border-t border-[#0F172A]/10 grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROPERTIES.map((prop, idx) => (
                <div key={prop.title} className="rounded-2xl bg-white/80 border border-white px-4 py-3.5">
                  <p className="text-[12px] font-semibold text-[#0284C7]">Sifat 0{idx + 1}</p>
                  <p className="text-[14.5px] font-semibold text-[#0F172A] mt-0.5">{prop.title}</p>
                  <p className="text-[13px] text-[#475569] mt-1 leading-snug">{prop.desc}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="eth.blockscout.com/address/0xC02a...6Cc2?tab=contract"
                href="https://eth.blockscout.com/address/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2?tab=contract"
                imageSrc="/screenshots/sc-weth9.png"
                imageAlt="Capture asli kode Smart Contract WETH9.sol yang sudah terverifikasi dan berjalan permanen di jaringan utama Ethereum sejak 2017"
                badge="Smart Contract Asli (WETH9.sol)"
                caption="Wujud nyata Smart Contract di Blockchain Ethereum: kode bahasa Solidity yang terbuka dibaca siapa saja dan terkunci permanen."
              />
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#0284C7]">
                Contoh Smart Contract live di Ethereum
              </p>
              <a
                href="https://etherscan.io/address/0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2#code"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white/85 border border-white hover:border-[#7DD3FC] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0F172A]">
                    WETH9 (Wrapped Ether)
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-[12.5px] text-[#475569] mt-0.5 leading-snug">
                  Kontrak ~60 baris kode yang mengelola miliaran dolar ETH otomatis sejak 2017. Cek kode aslinya di Etherscan.
                </p>
              </a>

              <a
                href="https://etherscan.io/address/0x7a250d5630b4cf539739df2c5dacb4c659f2488d#code"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white/85 border border-white hover:border-[#7DD3FC] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0F172A]">
                    Uniswap V2 Router 02
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-[12.5px] text-[#475569] mt-0.5 leading-snug">
                  Mesin Smart Contract tukar token otomatis yang dipakai jutaan transaksi di Ethereum tanpa kasir.
                </p>
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
