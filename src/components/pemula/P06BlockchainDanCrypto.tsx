"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const EXAMPLES = [
  {
    id: "uang",
    label: "Kirim uang",
    cargo: "Kirim Uang",
    desc: "Kirim uang digital ke luar negeri langsung tanpa bank.",
  },
  {
    id: "voting",
    label: "Voting BEM",
    cargo: "Voting BEM",
    desc: "Hitung suara pemilihan supaya hasilnya tidak bisa diubah.",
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
        step="08 / Biar tidak tertukar lagi"
        analogy="Jalan tol dan kartu e-Toll"
        title="Bedanya Blockchain dan Crypto"
        subtitle="Blockchain adalah jalannya, Crypto adalah saldo e-Toll untuk bayar lewat."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-6"
      >
        {/* Precision Detailed Highway + Toll Gate + e-Toll SVG */}
        <svg
          viewBox="0 0 800 205"
          className="w-full h-auto max-h-[220px]"
          role="img"
          aria-label="Ilustrasi jalan tol: Blockchain adalah jalannya, kendaraan adalah kegunaannya, dan Crypto adalah kartu e-Toll"
        >
          {/* Bridge Pillars underneath highway */}
          <rect x="96" y="142" width="16" height="24" rx="4" fill="#BAE6FD" />
          <rect x="392" y="142" width="16" height="24" rx="4" fill="#BAE6FD" />
          <rect x="688" y="142" width="16" height="24" rx="4" fill="#BAE6FD" />

          {/* Highway Deck */}
          <rect x="20" y="118" width="760" height="26" rx="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <line x1="44" y1="131" x2="756" y2="131" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="14 10" strokeLinecap="round" />

          {/* Road Label */}
          <text x="400" y="186" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Blockchain = Jalan tolnya (menyala 24 jam)
          </text>

          {/* Detailed Cargo Truck */}
          <g>
            {/* Cargo Container */}
            <rect x="74" y="42" width="176" height="68" rx="13" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="86" y="52" width="152" height="10" rx="5" fill="#F0F9FF" />
            <text x="162" y="80" textAnchor="middle" fill="#0F172A" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {current.cargo}
            </text>
            <text x="162" y="98" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kegunaan di atas jalan
            </text>
            {/* Truck Cab + Windshield */}
            <path d="M250 62 L284 62 C292 62 298 68 302 78 L310 92 L310 110 L250 110 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
            <path d="M262 70 L283 70 C288 70 292 74 295 82 L262 82 Z" fill="#BAE6FD" />
            {/* Wheels */}
            <circle cx="122" cy="114" r="11" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="122" cy="114" r="4" fill="#94A3B8" />
            <circle cx="280" cy="114" r="11" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="280" cy="114" r="4" fill="#94A3B8" />
          </g>

          {/* Motion Route Arrow */}
          <line x1="342" y1="80" x2="432" y2="80" stroke="#7DD3FC" strokeWidth="2.2" strokeDasharray="5 5" />
          <path d="M426 74 L436 80 L426 86" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Detailed e-Toll Smart Card = Crypto */}
          <g>
            <rect x="456" y="40" width="154" height="72" rx="14" fill="#0284C7" />
            {/* Chip Detail */}
            <rect x="468" y="51" width="15" height="11" rx="2.5" fill="#BAE6FD" opacity="0.9" />
            <text x="490" y="60.5" fill="#BAE6FD" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kartu e-Toll (Crypto)
            </text>
            <text x="533" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Bitcoin / ETH
            </text>
          </g>

          {/* NFC Tap Signal Waves */}
          <path d="M622 68 C628 73, 628 85, 622 90" fill="none" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M629 63 C638 71, 638 87, 629 95" fill="none" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />

          {/* Detailed Toll Booth + Canopy + Open Barrier */}
          <g>
            <rect x="646" y="34" width="106" height="12" rx="6" fill="#0F172A" />
            <rect x="652" y="46" width="22" height="72" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
            <circle cx="663" cy="60" r="4" fill="#059669" />
            <line x1="674" y1="92" x2="736" y2="58" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
            <text x="724" y="106" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Gerbang buka
            </text>
          </g>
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
                    : "bg-white/85 border border-[#0F172A]/10 text-[#334155] hover:border-[#0284C7]"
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

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 px-2">
        <p className="text-[14.5px] text-[#475569]">
          <strong className="text-[#0F172A]">Blockchain = Jalannya.</strong> Teknologi pencatatannya, dipakai untuk banyak hal.
        </p>
        <p className="text-[14.5px] text-[#475569]">
          <strong className="text-[#0F172A]">Crypto = Saldo e-Toll.</strong> Uang digital untuk membayar biaya lewat jaringan.
        </p>
      </div>
    </div>
  );
}
