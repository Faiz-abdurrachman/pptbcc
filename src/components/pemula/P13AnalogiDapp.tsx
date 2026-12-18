"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P13AnalogiDapp() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="13 / Analogi Aplikasi Web3 di dunia nyata"
        analogy="Dapur tertutup vs open kitchen"
        title="Bayangkan dua jenis restoran"
        subtitle="Meja makan di depan sama-sama nyaman. Yang membedakan adalah apakah dapurnya tertutup atau bisa dilihat langsung."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-5"
      >
        {/* Precision Architectural Floorplan SVG: Closed Kitchen Restaurant vs Open Kitchen Restaurant */}
        <svg
          viewBox="0 0 820 245"
          className="w-full h-auto max-h-[260px]"
          role="img"
          aria-label="Analogi dApp: restoran Web2 dapurnya tertutup tembok sehingga pengunjung tidak bisa melihat prosesnya, sedangkan restoran Web3 memakai dapur kaca terbuka"
        >
          {/* LEFT: Web2 Closed Kitchen Restaurant */}
          <g>
            <rect x="20" y="14" width="372" height="218" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
            <text x="42" y="42" fill="#64748B" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Aplikasi Web2 = Dapur tertutup
            </text>

            {/* Dining Area (Frontend) */}
            <rect x="42" y="56" width="328" height="60" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
            <circle cx="72" cy="86" r="14" fill="#E2E8F0" />
            <circle cx="72" cy="82" r="4.2" fill="#64748B" />
            <path d="M64.5 93 C64.5 88.5 79.5 88.5 79.5 93" fill="#64748B" />
            <text x="98" y="82" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Ruang Makan (Tampilan Website)
            </text>
            <text x="98" y="100" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Rapi, nyaman, tinggal klik menu
            </text>

            {/* Solid Opaque Wall */}
            <rect x="42" y="124" width="328" height="17" rx="5" fill="#475569" />
            <text x="206" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Tembok tertutup (pengunjung tidak bisa lihat)
            </text>

            {/* Closed Kitchen (Private Server) */}
            <rect x="42" y="149" width="328" height="67" rx="14" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="206" y="179" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Dapur Tertutup = Server 1 Perusahaan
            </text>
            <text x="206" y="198" textAnchor="middle" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kita hanya bisa percaya aturan di dalamnya jujur
            </text>
          </g>

          {/* RIGHT: Web3 Open Kitchen Restaurant */}
          <g>
            <rect x="428" y="14" width="372" height="218" rx="22" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
            <text x="450" y="42" fill="#0284C7" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Aplikasi Web3 (dApp) = Open Kitchen
            </text>

            {/* Dining Area (Identical Friendly Frontend) */}
            <rect x="450" y="56" width="328" height="60" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.4" />
            <circle cx="480" cy="86" r="14" fill="#E0F2FE" />
            <circle cx="480" cy="82" r="4.2" fill="#0284C7" />
            <path d="M472.5 93 C472.5 88.5 487.5 88.5 487.5 93" fill="#0284C7" />
            <text x="506" y="82" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Ruang Makan (Tampilan Website)
            </text>
            <text x="506" y="100" fill="#475569" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Sama nyamannya, bukan layar kode hitam
            </text>

            {/* Transparent Glass Partition */}
            <rect x="450" y="124" width="328" height="17" rx="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="6 4" />
            <text x="614" y="136" textAnchor="middle" fill="#0284C7" fontSize="10" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Dinding kaca transparan (terbuka untuk semua)
            </text>

            {/* Open Kitchen (Blockchain & Smart Contract) */}
            <rect x="450" y="149" width="328" height="67" rx="14" fill="#0F172A" stroke="#0284C7" strokeWidth="1.4" />
            <text x="614" y="179" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Open Kitchen = Blockchain &amp; Smart Contract
            </text>
            <text x="614" y="198" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Siapa pun bisa melihat aturan dan alur datanya
            </text>
          </g>
        </svg>

        <p className="text-[15px] text-[#0F172A] text-center font-medium">
          Jadi sebagai pengguna, cara pakainya tetap santai seperti website biasa, tapi proses di belakangnya transparan.
        </p>
      </motion.div>
    </div>
  );
}
