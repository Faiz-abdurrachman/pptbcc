"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const PROPERTIES = [
  {
    num: "01",
    name: "Terdistribusi",
    desc: "Salinan data disimpan serentak oleh banyak komputer independen (Node), tidak bertumpu pada satu server.",
  },
  {
    num: "02",
    name: "Append-Only (Permanen)",
    desc: "Catatan baru hanya bisa ditambahkan di belakang. Data lama yang sudah sah tidak bisa dihapus diam-diam.",
  },
  {
    num: "03",
    name: "Terbuka diverifikasi",
    desc: "Siapa saja dapat memeriksa riwayat transaksi tanpa perlu meminta izin dari admin pusat.",
  },
] as const;

export function Ed04BlockchainNetwork() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Apa Itu Blockchain?"
        lead="Basis data (ledger) terdistribusi yang menyimpan catatan transaksi dalam blok berurutan dan disalin oleh banyak komputer independen."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 6 Cols: 3 Numbered Architectural Properties (No Card Borders) */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 space-y-0 divide-y divide-[#0F172A]/10"
        >
          {PROPERTIES.map((prop) => (
            <div key={prop.num} className="py-4 first:pt-0 flex items-baseline gap-4">
              <span className="font-mono text-[12px] font-medium text-[#0284C7] tabular-nums shrink-0 w-5">
                {prop.num}
              </span>
              <div>
                <h3 className="text-[17px] font-semibold text-[#0F172A] mb-1">
                  {prop.name}
                </h3>
                <p className="text-[14.5px] text-[#475569] leading-[1.55]">
                  {prop.desc}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-4">
            <p className="font-mono text-[12px] text-[#64748B] mb-1">
              Contoh jaringan nyata
            </p>
            <p className="text-[14.5px] text-[#0F172A] font-medium">
              Bitcoin (fokus transfer nilai), Ethereum &amp; Base (transaksi dan eksekusi program), Solana.
            </p>
          </div>
        </motion.div>

        {/* Right 6 Cols: Clean Topology Comparison SVG (Centralized vs Distributed Nodes) */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 liquid-glass rounded-[22px] p-5 sm:p-6"
        >
          <svg
            viewBox="0 0 480 270"
            className="w-full h-auto"
            role="img"
            aria-label="Perbandingan topologi server terpusat Web2 melawan jaringan node terdistribusi Blockchain"
          >
            {/* Divider line between left and right halves */}
            <line x1="240" y1="16" x2="240" y2="254" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1" />

            {/* LEFT HALF: Centralized (Web2) */}
            <text x="120" y="30" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
              Terpusat (Database Web2)
            </text>

            {/* Spokes */}
            {[
              [55, 76],
              [185, 76],
              [48, 152],
              [192, 152],
              [78, 212],
              [162, 212],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="120" y1="138" x2={x} y2={y} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx={x} cy={y} r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
              </g>
            ))}

            {/* Central single server */}
            <rect x="92" y="114" width="56" height="48" rx="10" fill="#0F172A" />
            <text x="120" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
              1 Server
            </text>
            <text x="120" y="149" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
              Admin
            </text>

            <text x="120" y="250" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Semua bergantung pada satu titik
            </text>

            {/* RIGHT HALF: Distributed (Blockchain) */}
            <text x="360" y="30" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
              Terdistribusi (Blockchain)
            </text>

            {/* Peer-to-peer mesh edges */}
            {[
              [310, 82, 410, 82],
              [310, 82, 282, 150],
              [310, 82, 360, 142],
              [410, 82, 438, 150],
              [410, 82, 360, 142],
              [282, 150, 360, 142],
              [438, 150, 360, 142],
              [282, 150, 322, 208],
              [360, 142, 322, 208],
              [360, 142, 398, 208],
              [438, 150, 398, 208],
              [322, 208, 398, 208],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0284C7" strokeOpacity="0.35" strokeWidth="1.4" />
            ))}

            {/* Distributed Nodes */}
            {[
              [310, 82],
              [410, 82],
              [282, 150],
              [360, 142],
              [438, 150],
              [322, 208],
              [398, 208],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="13" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                <circle cx={x} cy={y} r="4" fill="#0284C7" />
              </g>
            ))}

            <text x="360" y="250" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Setiap Node memegang salinan sama
            </text>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
