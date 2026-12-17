"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P08AplikasiWeb3() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="09 / Wujud aslinya di layar"
        analogy="Dapur tertutup vs open kitchen"
        title="Apa itu Aplikasi Web3 (dApp)?"
        subtitle="Tampilan luarnya tetap website biasa, hanya mesin belakangnya yang terbuka."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8"
      >
        {/* Precision Side-by-Side Architecture SVG: Web2 Closed Kitchen vs Web3 Open Kitchen */}
        <svg
          viewBox="0 0 820 265"
          className="w-full h-auto max-h-[285px]"
          role="img"
          aria-label="Perbandingan Website Web2 memakai Login Google ke server tertutup versus Aplikasi Web3 memakai Hubungkan Dompet ke Blockchain terbuka"
        >
          {/* LEFT: Web2 Website */}
          <g>
            <text x="24" y="24" fill="#64748B" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Website biasa (Web2)
            </text>

            {/* Browser Window Frame */}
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

            {/* Arrow Down */}
            <line x1="202" y1="128" x2="202" y2="162" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="202,166 196,158 208,158" fill="#94A3B8" />

            {/* Closed Server Box */}
            <rect x="24" y="170" width="356" height="80" rx="16" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="44" y="192" width="36" height="36" rx="10" fill="#E2E8F0" />
            <rect x="55" y="207" width="14" height="11" rx="2.5" fill="#64748B" />
            <path d="M58 207 V203 C58 200 66 200 66 203 V207" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <text x="94" y="206" fill="#334155" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Server 1 Perusahaan (Tertutup)
            </text>
            <text x="94" y="226" fill="#64748B" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              Seperti dapur tertutup di belakang restoran
            </text>
          </g>

          {/* Center Divider */}
          <line x1="410" y1="24" x2="410" y2="248" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* RIGHT: Web3 dApp */}
          <g>
            <text x="440" y="24" fill="#0284C7" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Aplikasi Web3 (dApp)
            </text>

            {/* Browser Window Frame */}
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

            {/* Arrow Down */}
            <line x1="618" y1="128" x2="618" y2="162" stroke="#0284C7" strokeWidth="2.2" />
            <polygon points="618,166 612,158 624,158" fill="#0284C7" />

            {/* Open Blockchain & Smart Contract Engine */}
            <rect x="440" y="170" width="356" height="80" rx="16" fill="#0F172A" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="460" y="192" width="36" height="36" rx="10" fill="rgba(56,189,248,0.16)" />
            <circle cx="478" cy="210" r="7" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
            <circle cx="478" cy="210" r="2.5" fill="#34D399" />
            <text x="510" y="206" fill="#38BDF8" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Blockchain &amp; Smart Contract
            </text>
            <text x="510" y="226" fill="#CBD5E1" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Open kitchen: transparan &amp; jalan 24 jam
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
