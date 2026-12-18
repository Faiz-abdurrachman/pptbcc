"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P08AplikasiWeb3() {
  const [view, setView] = useState<"diagram" | "real">("diagram");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="12 / Definisi Aplikasi Web3 (dApp)"
        title="Apa itu Aplikasi Web3 (dApp)?"
        subtitle="Aplikasi yang tampilannya tetap website biasa, tapi mesin belakangnya berjalan di Blockchain dan Smart Contract."
        action={
          <div className="inline-flex items-center rounded-full bg-white/85 border border-[#0F172A]/10 p-1">
            <button
              type="button"
              onClick={() => setView("diagram")}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                view === "diagram"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Arsitektur
            </button>
            <button
              type="button"
              onClick={() => setView("real")}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                view === "real"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Contoh Web Asli (Uniswap)
            </button>
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8"
      >
        {view === "diagram" ? (
          <svg
            viewBox="0 0 820 265"
            className="w-full h-auto max-h-[285px]"
            role="img"
            aria-label="Perbandingan Website Web2 memakai Login Google ke server 1 perusahaan versus Aplikasi Web3 memakai Hubungkan Dompet ke Blockchain"
          >
            {/* LEFT: Web2 Website */}
            <g>
              <text x="24" y="24" fill="#64748B" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Website biasa (Web2)
              </text>

              <rect x="24" y="36" width="356" height="92" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="44" cy="54" r="4" fill="#CBD5E1" />
              <circle cx="58" cy="54" r="4" fill="#CBD5E1" />
              <circle cx="72" cy="54" r="4" fill="#CBD5E1" />
              <rect x="90" y="47" width="150" height="14" rx="7" fill="#F1F5F9" />
              <rect x="268" y="45" width="96" height="22" rx="11" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
              <text x="316" y="59.5" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Login Google
              </text>
              <text x="44" y="96" fill="#0F172A" fontSize="14" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Tampilan Website Biasa
              </text>
              <text x="44" y="114" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
                Daftar pakai email &amp; password
              </text>

              <line x1="202" y1="128" x2="202" y2="162" stroke="#94A3B8" strokeWidth="2" />
              <polygon points="202,166 196,158 208,158" fill="#94A3B8" />

              <rect x="24" y="170" width="356" height="80" rx="16" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="44" y="192" width="36" height="36" rx="10" fill="#E2E8F0" />
              <rect x="55" y="207" width="14" height="11" rx="2.5" fill="#64748B" />
              <path d="M58 207 V203 C58 200 66 200 66 203 V207" fill="none" stroke="#64748B" strokeWidth="1.8" />
              <text x="94" y="206" fill="#334155" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Server 1 Perusahaan
              </text>
              <text x="94" y="226" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
                Data &amp; aturan dikelola tertutup di kantor pusat
              </text>
            </g>

            <line x1="410" y1="24" x2="410" y2="248" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* RIGHT: Web3 dApp */}
            <g>
              <text x="440" y="24" fill="#0284C7" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi Web3 (dApp)
              </text>

              <rect x="440" y="36" width="356" height="92" rx="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.8" />
              <circle cx="460" cy="54" r="4" fill="#7DD3FC" />
              <circle cx="474" cy="54" r="4" fill="#7DD3FC" />
              <circle cx="488" cy="54" r="4" fill="#7DD3FC" />
              <rect x="506" y="47" width="128" height="14" rx="7" fill="#F0F9FF" />
              <rect x="652" y="44" width="128" height="24" rx="12" fill="#0284C7" />
              <text x="716" y="59.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Hubungkan Dompet
              </text>
              <text x="460" y="96" fill="#0F172A" fontSize="14" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Tampilan Website Sama Akrabnya
              </text>
              <text x="460" y="114" fill="#475569" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
                Langsung masuk tanpa daftar email baru
              </text>

              <line x1="618" y1="128" x2="618" y2="162" stroke="#0284C7" strokeWidth="2.2" />
              <polygon points="618,166 612,158 624,158" fill="#0284C7" />

              <rect x="440" y="170" width="356" height="80" rx="16" fill="#0F172A" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="460" y="192" width="36" height="36" rx="10" fill="rgba(56,189,248,0.16)" />
              <circle cx="478" cy="210" r="7" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
              <circle cx="478" cy="210" r="2.5" fill="#34D399" />
              <text x="510" y="206" fill="#38BDF8" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Blockchain &amp; Smart Contract
              </text>
              <text x="510" y="226" fill="#CBD5E1" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
                Data &amp; aturan terbuka, jalan otomatis 24 jam
              </text>
            </g>
          </svg>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="app.uniswap.org/swap"
                href="https://app.uniswap.org/swap"
                imageSrc="/screenshots/web3-uniswap.png"
                imageAlt="Capture asli Uniswap sebagai aplikasi Web3 nyata untuk tukar token tanpa daftar akun email"
                badge="Capture dApp asli (Uniswap)"
                caption="Uniswap: tampilannya bersih seperti aplikasi finansial biasa, tapi berjalan di Smart Contract 24 jam."
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#0284C7]">
                Kenapa ini contoh nyata dApp?
              </p>
              <div className="rounded-2xl bg-white/85 border border-white px-4 py-3.5">
                <p className="text-[14.5px] font-semibold text-[#0F172A]">
                  Tidak ada tombol daftar email
                </p>
                <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                  Klik &ldquo;Get started&rdquo;, langsung sambungkan dompet Web3 tanpa verifikasi KTP atau formulir panjang.
                </p>
              </div>
              <div className="rounded-2xl bg-white/85 border border-white px-4 py-3.5">
                <p className="text-[14.5px] font-semibold text-[#0F172A]">
                  Berjalan otomatis sejak 2018
                </p>
                <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                  Semua transaksi tukar token dieksekusi langsung oleh kode Smart Contract di jaringan Ethereum.
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
