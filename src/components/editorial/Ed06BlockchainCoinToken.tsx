"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

const TIERS = [
  {
    id: "token",
    num: "Lapisan 3",
    name: "Token",
    short: "Aset buatan di atas aplikasi",
    role: "Dibuat memakai Smart Contract di atas blockchain yang sudah ada.",
    examples: ["USDC / USDT (Dolar digital)", "Tiket & sertifikat digital", "Poin voting komunitas"],
  },
  {
    id: "coin",
    num: "Lapisan 2",
    name: "Native Coin",
    short: "Koin bawaan jaringan",
    role: "Dipakai membayar biaya komputasi (Gas) dan insentif komputer validator.",
    examples: ["BTC di jaringan Bitcoin", "ETH di jaringan Ethereum", "SOL di jaringan Solana"],
  },
  {
    id: "chain",
    num: "Lapisan 1",
    name: "Blockchain",
    short: "Infrastruktur buku besar 24/7",
    role: "Jaringan komputer terdistribusi tempat semua transaksi dan program berjalan.",
    examples: ["Jaringan Ethereum", "Jaringan Bitcoin", "Jaringan Base"],
  },
] as const;

export function Ed06BlockchainCoinToken() {
  const [activeId, setActiveId] = useState<string>("coin");
  const current = TIERS.find((t) => t.id === activeId) ?? TIERS[1];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Blockchain, Coin, dan Token"
        lead="Tiga lapisan berbeda yang sering disamakan. Klik tiap lapisan untuk melihat perannya."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 6 Cols: Interactive Precision Isometric 3-Tier Stack */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 liquid-glass rounded-[22px] p-5 sm:p-6"
        >
          <svg
            viewBox="0 0 460 286"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram 3 lapisan bertumpuk: Blockchain, Native Coin, dan Token"
          >
            {/* Layer 1: Blockchain Base */}
            <motion.g
              onClick={() => setActiveId("chain")}
              animate={{ y: activeId === "chain" ? -4 : 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="cursor-pointer"
            >
              <polygon points="50,204 200,256 350,204 350,218 200,270 50,218" fill="#090F1E" />
              <polygon
                points="200,152 350,204 200,256 50,204"
                fill="#0F172A"
                stroke={activeId === "chain" ? "#38BDF8" : "#334155"}
                strokeWidth={activeId === "chain" ? "2" : "1.2"}
              />
              <text x="200" y="208" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                L1 / BLOCKCHAIN
              </text>
              <line x1="342" y1="204" x2="380" y2="204" stroke={activeId === "chain" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
              <text x="386" y="208" fill={activeId === "chain" ? "#0284C7" : "#64748B"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Jaringan
              </text>
            </motion.g>

            {/* Layer 2: Native Coin */}
            <motion.g
              onClick={() => setActiveId("coin")}
              animate={{ y: activeId === "coin" ? -6 : 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="cursor-pointer"
            >
              <polygon points="70,136 200,182 330,136 330,148 200,194 70,148" fill="#0369A1" />
              <polygon
                points="200,90 330,136 200,182 70,136"
                fill="#0284C7"
                stroke={activeId === "coin" ? "#FFFFFF" : "#38BDF8"}
                strokeWidth={activeId === "coin" ? "2" : "1.2"}
              />
              <text x="200" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                L2 / NATIVE COIN (ETH, BTC)
              </text>
              <line x1="322" y1="136" x2="380" y2="136" stroke={activeId === "coin" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
              <text x="386" y="140" fill={activeId === "coin" ? "#0284C7" : "#64748B"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Bahan bakar
              </text>
            </motion.g>

            {/* Layer 3: Tokens */}
            <motion.g
              onClick={() => setActiveId("token")}
              animate={{ y: activeId === "token" ? -6 : 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="cursor-pointer"
            >
              <polygon points="90,70 200,110 310,70 310,80 200,120 90,80" fill="#93C5FD" />
              <polygon
                points="200,30 310,70 200,110 90,70"
                fill="#E0F2FE"
                stroke={activeId === "token" ? "#0284C7" : "#7DD3FC"}
                strokeWidth={activeId === "token" ? "2" : "1.2"}
              />
              <text x="200" y="74" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">
                L3 / TOKEN (USDC, TIKET)
              </text>
              <line x1="302" y1="70" x2="380" y2="70" stroke={activeId === "token" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
              <text x="386" y="74" fill={activeId === "token" ? "#0284C7" : "#64748B"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aset aplikasi
              </text>
            </motion.g>
          </svg>
        </motion.div>

        {/* Right 6 Cols: Clean Focused Readout */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex flex-wrap gap-2">
            {TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveId(tier.id)}
                className={`rounded-xl px-3.5 py-2 font-mono text-[12px] font-medium border transition-colors cursor-pointer ${
                  activeId === tier.id
                    ? "bg-[#0284C7] border-[#0284C7] text-white"
                    : "bg-white/75 border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {tier.num}: {tier.name}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[12px] text-[#0284C7]">{current.num} / {current.short}</p>
            <h3 className="text-[28px] font-semibold tracking-[-0.02em] text-[#0F172A]">
              {current.name}
            </h3>
            <p className="text-[16px] text-[#334155] leading-[1.55]">
              {current.role}
            </p>
          </div>

          <div className="pt-4 border-t border-[#0F172A]/10 space-y-2">
            <p className="font-mono text-[11.5px] text-[#64748B]">Contoh nyata</p>
            <div className="flex flex-wrap gap-2">
              {current.examples.map((ex) => (
                <span
                  key={ex}
                  className="rounded-lg bg-white/80 border border-[#0F172A]/10 px-3 py-1.5 text-[13.5px] font-medium text-[#0F172A]"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
