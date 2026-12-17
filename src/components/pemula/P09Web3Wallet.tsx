"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P09Web3Wallet() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="08 / Alat masuk ke Web3"
        analogy="Gantungan kunci loker bank"
        title="Apa itu Web3 Wallet?"
        subtitle="Bukan dompet tempat uang disimpan di HP, tapi gantungan kunci pembuka lokermu di Blockchain."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-5"
      >
        {/* Precision Keychain-to-Blockchain-Vault SVG */}
        <svg
          viewBox="0 0 820 225"
          className="w-full h-auto max-h-[245px]"
          role="img"
          aria-label="Diagram Web3 Wallet di HP hanya memegang kunci akses, sedangkan saldo dan aset hidup di loker jaringan Blockchain"
        >
          {/* Left: Phone / Browser Holding Key Only */}
          <g>
            <rect x="24" y="18" width="290" height="188" rx="22" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.8" />
            <rect x="44" y="34" width="166" height="24" rx="12" fill="#E0F2FE" />
            <text x="127" y="50" textAnchor="middle" fill="#0284C7" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              HP / Browser (MetaMask)
            </text>

            {/* Precision Key Illustration */}
            <g>
              <circle cx="84" cy="110" r="24" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
              <circle cx="84" cy="110" r="8" fill="none" stroke="#0284C7" strokeWidth="2.2" />
              <line x1="108" y1="110" x2="152" y2="110" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="136" y1="110" x2="136" y2="120" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <line x1="148" y1="110" x2="148" y2="122" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            </g>

            <text x="44" y="164" fill="#0F172A" fontSize="16" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Hanya pegang kunci akses
            </text>
            <text x="44" y="185" fill="#64748B" fontSize="12.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Membuka pintu &amp; menyetujui kirim aset
            </text>
          </g>

          {/* Center Signal Bridge */}
          <g>
            <line x1="322" y1="112" x2="490" y2="112" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="6 6" />
            <polygon points="494,112 484,106 484,118" fill="#0284C7" />
            <rect x="348" y="84" width="118" height="24" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.2" />
            <text x="407" y="100" textAnchor="middle" fill="#0284C7" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Buka &amp; setujui
            </text>
          </g>

          {/* Right: Blockchain Vault Holding Actual Assets */}
          <g>
            <rect x="504" y="18" width="292" height="188" rx="22" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
            <rect x="524" y="34" width="142" height="24" rx="12" fill="rgba(56,189,248,0.16)" />
            <text x="595" y="50" textAnchor="middle" fill="#38BDF8" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Loker di Blockchain
            </text>

            {/* Vault Safe Door Icon + Asset Chips */}
            <rect x="524" y="74" width="66" height="66" rx="16" fill="rgba(255,255,255,0.06)" stroke="#38BDF8" strokeWidth="1.6" />
            <circle cx="557" cy="107" r="15" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="557" cy="107" r="4" fill="#34D399" />

            <rect x="606" y="76" width="170" height="26" rx="8" fill="rgba(255,255,255,0.08)" />
            <text x="618" y="93" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Saldo &amp; Token Digital
            </text>
            <rect x="606" y="110" width="170" height="26" rx="8" fill="rgba(255,255,255,0.08)" />
            <text x="618" y="127" fill="#BAE6FD" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Sertifikat &amp; Item Web3
            </text>

            <text x="524" y="168" fill="#FFFFFF" fontSize="15.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Asetmu tersimpan di sini
            </text>
            <text x="524" y="188" fill="#94A3B8" fontSize="12" fontFamily="var(--font-plus-jakarta), sans-serif">
              Hidup aman di jaringan, bukan di memori HP
            </text>
          </g>
        </svg>

        <p className="text-[15px] text-[#0F172A] text-center font-medium">
          HP rusak atau ganti laptop, aset tetap aman selama kuncinya kamu simpan.
        </p>
      </motion.div>
    </div>
  );
}
