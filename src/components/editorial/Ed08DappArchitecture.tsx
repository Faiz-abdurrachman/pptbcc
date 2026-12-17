"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed08DappArchitecture() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 3 / Lapisan Program"
        title="Aplikasi Web3 (dApp) vs Aplikasi Web2"
        lead="Tampilan depannya tetap HTML, CSS, dan React yang sama. Hanya lapis backend dan penyimpanannya yang berganti."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6"
      >
        {/* High-Precision Dual-Stack Architecture Schematic SVG */}
        <svg
          viewBox="0 0 860 285"
          className="w-full h-auto"
          role="img"
          aria-label="Skema teknis perbandingan tumpukan arsitektur Web2 dan Web3 dApp"
        >
          {/* Shared Frontend Highlight Band */}
          <rect x="20" y="18" width="820" height="72" rx="14" fill="#FFFFFF" fillOpacity="0.72" stroke="#059669" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="430" y="36" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
            LAPISAN FRONTEND TETAP SAMA (HTML / REACT / NEXT.JS)
          </text>

          {/* Web2 Frontend Box */}
          <rect x="44" y="45" width="340" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="214" y="67" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Browser Web2 (React / Next.js)
          </text>

          {/* Web3 Frontend Box */}
          <rect x="476" y="45" width="340" height="36" rx="8" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
          <text x="646" y="67" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Browser dApp (React / Next.js)
          </text>

          {/* Vertical Center Divider */}
          <line x1="430" y1="102" x2="430" y2="270" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1" />

          {/* LEFT: Web2 Protocol Arrows & Boxes */}
          <line x1="214" y1="81" x2="214" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="226" y="106" fill="#64748B" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">HTTPS / REST / JWT</text>

          <rect x="44" y="122" width="340" height="52" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
          <text x="62" y="143" fill="#64748B" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">BACKEND SERVER</text>
          <text x="62" y="161" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Node.js / Express / Cloud API
          </text>

          <line x1="214" y1="174" x2="214" y2="210" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="226" y="196" fill="#64748B" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">SQL Query (CRUD)</text>

          <rect x="44" y="210" width="340" height="54" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.3" />
          <text x="62" y="231" fill="#64748B" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">PENYIMPANAN TERPUSAT</text>
          <text x="62" y="249" fill="#334155" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            MySQL / PostgreSQL (1 Admin)
          </text>

          {/* RIGHT: Web3 Protocol Arrows & Boxes */}
          <line x1="646" y1="81" x2="646" y2="122" stroke="#0284C7" strokeWidth="1.6" />
          <text x="658" y="106" fill="#0284C7" fontSize="10" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">Viem / Wagmi + EIP-1193</text>

          <rect x="476" y="122" width="340" height="52" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="494" y="143" fill="#0284C7" fontSize="9.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">SIGNER &amp; NODE GATEWAY</text>
          <text x="494" y="161" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Web3 Wallet + RPC Provider
          </text>

          <line x1="646" y1="174" x2="646" y2="210" stroke="#0284C7" strokeWidth="1.6" />
          <text x="658" y="196" fill="#0284C7" fontSize="10" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">JSON-RPC + ABI Call</text>

          <rect x="476" y="210" width="340" height="54" rx="12" fill="#0F172A" />
          <text x="494" y="231" fill="#38BDF8" fontSize="9.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">LOGIKA &amp; STATE ON-CHAIN</text>
          <text x="494" y="249" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Smart Contract (Ethereum / Base)
          </text>
        </svg>

        <div className="mt-4 pt-3.5 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
          <span className="font-medium text-[#0F172A]">Contoh dApp nyata</span>
          <span className="font-mono text-[12px] text-[#475569]">
            Uniswap / Snapshot / ENS / Aave
          </span>
        </div>
      </motion.div>
    </div>
  );
}
