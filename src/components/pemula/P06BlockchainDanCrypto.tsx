"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const EXAMPLES = [
  {
    id: "uang",
    label: "Kirim uang",
    cargo: "Kirim Uang",
    desc: "Kirim uang digital langsung ke luar negeri tanpa lewat bank.",
  },
  {
    id: "voting",
    label: "Voting BEM",
    cargo: "Voting BEM",
    desc: "Hitung suara pemilihan ketua supaya hasilnya tidak bisa diubah.",
  },
  {
    id: "ijazah",
    label: "Cek ijazah",
    cargo: "Ijazah Asli",
    desc: "Cek keaslian ijazah atau sertifikat tanpa takut dipalsukan.",
  },
] as const;

export function P06BlockchainDanCrypto() {
  const [activeId, setActiveId] = useState<string>(EXAMPLES[0].id);
  const current = EXAMPLES.find((e) => e.id === activeId) ?? EXAMPLES[0];

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="05 / Biar tidak tertukar lagi"
        title="Bedanya Blockchain dan Crypto"
        subtitle="Banyak orang mengira Blockchain sama dengan koin Crypto. Bayangkan saja seperti jalan tol dan kartu e-Toll."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-6"
      >
        {/* Clean Minimal Highway Visual */}
        <svg
          viewBox="0 0 780 180"
          className="w-full h-auto max-h-[195px]"
          role="img"
          aria-label="Ilustrasi jalan tol: Blockchain adalah jalannya, kendaraan adalah kegunaannya, dan Crypto adalah kartu e-Toll untuk bayar lewat"
        >
          {/* Highway Road */}
          <rect x="20" y="110" width="740" height="22" rx="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <line x1="42" y1="121" x2="738" y2="121" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="12 10" strokeLinecap="round" />

          {/* Road Label */}
          <text x="390" y="158" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Blockchain = Jalan tolnya (menyala 24 jam)
          </text>

          {/* Single Clean Truck */}
          <g>
            <rect x="86" y="42" width="166" height="62" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
            <text x="169" y="70" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {current.cargo}
            </text>
            <text x="169" y="88" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Yang lewat di atasnya
            </text>
            <path d="M252 60 L282 60 C290 60 295 65 299 74 L306 86 L306 104 L252 104 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <circle cx="132" cy="108" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="278" cy="108" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>

          {/* Direction Arrow */}
          <line x1="342" y1="74" x2="438" y2="74" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M432 68 L442 74 L432 80" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* E-Toll Card = Crypto */}
          <rect x="466" y="38" width="144" height="66" rx="12" fill="#0284C7" />
          <text x="538" y="64" textAnchor="middle" fill="#BAE6FD" fontSize="10.5" fontWeight="500" fontFamily="var(--font-plus-jakarta), sans-serif">
            Kartu e-Toll (Crypto)
          </text>
          <text x="538" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Bitcoin / ETH
          </text>

          {/* Toll Gate */}
          <rect x="646" y="48" width="16" height="62" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="654" cy="58" r="3.5" fill="#059669" />
          <line x1="662" y1="88" x2="718" y2="54" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <text x="706" y="100" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Gerbang buka
          </text>
        </svg>

        {/* Quiet Use-Case Switcher */}
        <div className="pt-5 border-t border-[#0F172A]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13.5px] text-[#64748B] mr-1">Ganti isi truk:</span>
            {EXAMPLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  activeId === item.id
                    ? "bg-[#0284C7] text-white"
                    : "bg-white/80 border border-[#0F172A]/10 text-[#334155] hover:border-[#0284C7]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="text-[14.5px] text-[#0F172A] max-w-md md:text-right">
            {current.desc}
          </p>
        </div>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 px-2">
        <div>
          <p className="text-[15px] font-semibold text-[#0F172A]">Blockchain = Jalannya</p>
          <p className="text-[14.5px] text-[#475569] mt-0.5">
            Teknologi pencatatannya. Bisa dipakai untuk banyak hal, bukan cuma uang.
          </p>
        </div>
        <div>
          <p className="text-[15px] font-semibold text-[#0F172A]">Crypto = Saldo e-Toll</p>
          <p className="text-[14.5px] text-[#475569] mt-0.5">
            Uang digital (seperti Bitcoin atau ETH) untuk membayar biaya lewat di jalan tersebut.
          </p>
        </div>
      </div>
    </div>
  );
}
