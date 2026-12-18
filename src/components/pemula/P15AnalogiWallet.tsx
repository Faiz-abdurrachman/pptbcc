"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P15AnalogiWallet() {
  const [lost, setLost] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="15 / Analogi Web3 Wallet di dunia nyata"
        analogy="Dompet kulit vs loker bank"
        title="Dompet kulit vs loker bank"
        subtitle="Di dunia nyata, coba bandingkan apa yang terjadi saat barang di kantongmu hilang atau HP kamu rusak."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLost((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                lost
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {lost ? "Simulasi: Dompet / HP hilang" : "Kalau HP rusak atau hilang?"}
            </button>
            {lost && (
              <button
                type="button"
                onClick={() => setLost(false)}
                aria-label="Reset simulasi"
                className="rounded-full p-2.5 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-5"
      >
        {/* Precision SVG: Leather Wallet Lost = Money Gone vs Bank Locker Key Lost = Locker Assets Still Safe */}
        <svg
          viewBox="0 0 820 225"
          className="w-full h-auto max-h-[245px]"
          role="img"
          aria-label="Analogi Web3 Wallet: dompet kulit hilang berarti uang di dalamnya ikut hilang, sedangkan di loker bank meski HP rusak aset tetap aman selama kunci cadangan disimpan"
        >
          {/* LEFT: Leather Wallet */}
          <g>
            <rect
              x="20"
              y="14"
              width="370"
              height="196"
              rx="22"
              fill={lost ? "#FFF1F2" : "#FFFFFF"}
              stroke={lost ? "#FDA4AF" : "#CBD5E1"}
              strokeWidth="1.6"
            />
            <text x="42" y="42" fill={lost ? "#E11D48" : "#64748B"} fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Dompet kulit di kantong
            </text>

            {/* Wallet + Cash inside */}
            <rect
              x="42"
              y="60"
              width="326"
              height="96"
              rx="16"
              fill={lost ? "#FFFFFF" : "#F8FAFC"}
              stroke={lost ? "#FECDD3" : "#E2E8F0"}
              strokeWidth="1.4"
              strokeDasharray={lost ? "6 4" : "none"}
            />
            <text x="205" y="102" textAnchor="middle" fill={lost ? "#E11D48" : "#0F172A"} fontSize="17" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "Dompet & uang ikut hilang" : "Uang ada di dalam dompet"}
            </text>
            <text x="205" y="126" textAnchor="middle" fill={lost ? "#9F1239" : "#64748B"} fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "Tidak bisa dibuka lagi dari tempat lain" : "Wadah dan isinya menyatu di satu benda"}
            </text>

            <text x="205" y="186" textAnchor="middle" fill={lost ? "#E11D48" : "#64748B"} fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "Status: Uang lenyap" : "Bukan begini cara kerja Web3 Wallet"}
            </text>
          </g>

          {/* RIGHT: Web3 Wallet = Bank Locker Key */}
          <g>
            <rect
              x="430"
              y="14"
              width="370"
              height="196"
              rx="22"
              fill="#F0F9FF"
              stroke="#7DD3FC"
              strokeWidth="1.8"
            />
            <text x="452" y="42" fill="#0284C7" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Web3 Wallet = Kunci loker bank
            </text>

            {/* Phone (can break) -> Locker (always safe) */}
            <rect
              x="452"
              y="62"
              width="126"
              height="92"
              rx="14"
              fill={lost ? "#FFF1F2" : "#FFFFFF"}
              stroke={lost ? "#FB7185" : "#BAE6FD"}
              strokeWidth="1.5"
            />
            <text x="515" y="96" textAnchor="middle" fill={lost ? "#E11D48" : "#0F172A"} fontSize="13.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "HP Rusak" : "Aplikasi HP"}
            </text>
            <text x="515" y="116" textAnchor="middle" fill={lost ? "#9F1239" : "#64748B"} fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "Beli HP baru," : "Hanya pegang"}
            </text>
            <text x="515" y="132" textAnchor="middle" fill={lost ? "#9F1239" : "#64748B"} fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "masukkan kunci" : "kunci akses"}
            </text>

            {/* Arrow */}
            <line x1="586" y1="108" x2="622" y2="108" stroke="#059669" strokeWidth="2.2" />
            <polygon points="626,108 617,103 617,113" fill="#059669" />

            {/* Safe Locker */}
            <rect x="632" y="62" width="146" height="92" rx="14" fill="#0F172A" stroke={lost ? "#34D399" : "#0284C7"} strokeWidth="1.8" />
            <text x="705" y="94" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Loker Blockchain
            </text>
            <text x="705" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Aset 100% Utuh
            </text>
            <text x="705" y="135" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Tetap aman
            </text>

            <text x="615" y="186" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {lost ? "Buka lagi di HP baru memakai 12 kata rahasia" : "Aset tersimpan di jaringan, bukan di memori HP"}
            </text>
          </g>
        </svg>

        <p
          className={`text-[15px] font-medium text-center ${
            lost ? "text-[#059669]" : "text-[#475569]"
          }`}
        >
          {lost
            ? "Itulah kenapa menjaga 12 kata rahasia jauh lebih penting daripada menjaga perangkat HP-nya."
            : "Bayangkan aplikasi MetaMask seperti gantungan kunci, sedangkan Blockchain adalah gedung lokernya."}
        </p>
      </motion.div>
    </div>
  );
}
