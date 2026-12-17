"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

interface Ed01CoverProps {
  onStart?: () => void;
}

const LAYERS = [
  {
    id: "app",
    tag: "Lapisan 03",
    name: "Antarmuka dApp",
    spec: "React / Next.js + Web3 Wallet",
  },
  {
    id: "contract",
    tag: "Lapisan 02",
    name: "Smart Contract",
    spec: "Kode aturan terbuka (Solidity / EVM)",
  },
  {
    id: "chain",
    tag: "Lapisan 01",
    name: "Jaringan Blockchain",
    spec: "Blok berantai + Konsensus Node 24/7",
  },
] as const;

export function Ed01Cover({ onStart }: Ed01CoverProps) {
  const [focusId, setFocusId] = useState<string>("contract");

  return (
    <div className="w-full flex flex-col justify-center py-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Calm Airy Typography */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="font-mono text-[12.5px] font-medium text-[#0284C7] mb-4"
          >
            UBIC × HIMA Informatika / Pengantar Dasar
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="text-[42px] sm:text-[56px] lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0F172A]"
          >
            Web3 &amp; Blockchain
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="mt-4 text-[17px] sm:text-[19px] text-[#475569] leading-[1.55] max-w-md"
          >
            Dari konsep internet umum sampai cara kerja dompet dan transaksi.
            Ringkas, visual, dan langsung bisa dicoba.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={EDITORIAL_ITEM}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {onStart && (
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] text-white px-5 py-3 text-[15px] font-medium transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <span>Mulai presentasi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}

            <Link
              href="/lengkap#slide-1"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#334155] hover:text-[#0284C7] transition-colors px-1 py-2"
            >
              <span>Materi lengkap (26 slide)</span>
              <ArrowUpRight className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
            </Link>

            <Link
              href="/kickoff#slide-1"
              className="text-[14px] font-medium text-[#64748B] hover:text-[#0F172A] transition-colors px-1 py-2"
            >
              Deck Kickoff
            </Link>
          </motion.div>
        </div>

        {/* Right: Precision Isometric 3-Layer Web3 Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EDITORIAL_EASE }}
          className="lg:col-span-6"
        >
          <div className="liquid-glass rounded-[24px] p-5 sm:p-6">
            <svg
              viewBox="0 0 520 300"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram arsitektur isometrik 3 lapis Web3: Antarmuka dApp, Smart Contract, dan Jaringan Blockchain"
            >
              <defs>
                <linearGradient id="isoTopBlue" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#BAE6FD" />
                </linearGradient>
                <linearGradient id="isoMidSlate" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
                <linearGradient id="isoBaseDark" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>

              {/* Subtle architectural reference grid */}
              <g stroke="#0F172A" strokeOpacity="0.05" strokeWidth="1">
                <line x1="28" y1="268" x2="492" y2="268" />
                <line x1="210" y1="22" x2="210" y2="278" strokeDasharray="3 4" />
              </g>

              {/* LAYER 1 (Bottom): Blockchain Network */}
              <g
                onClick={() => setFocusId("chain")}
                className="cursor-pointer"
                opacity={focusId === "chain" ? 1 : 0.72}
              >
                {/* Slab side depth */}
                <polygon points="48,214 210,270 372,214 372,226 210,282 48,226" fill="#090F1E" />
                {/* Slab top */}
                <polygon
                  points="210,158 372,214 210,270 48,214"
                  fill="url(#isoBaseDark)"
                  stroke={focusId === "chain" ? "#38BDF8" : "#334155"}
                  strokeWidth={focusId === "chain" ? "1.8" : "1.2"}
                />
                {/* Chained blocks drawn in perspective on base */}
                <line x1="138" y1="214" x2="282" y2="214" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.5" />
                {[142, 210, 278].map((cx) => (
                  <g key={cx}>
                    <polygon
                      points={`${cx},200 ${cx + 22},214 ${cx},228 ${cx - 22},214`}
                      fill="#0F172A"
                      stroke="#38BDF8"
                      strokeWidth="1.3"
                    />
                    <circle cx={cx} cy="214" r="3" fill="#34D399" />
                  </g>
                ))}
                {/* Callout line right */}
                <line x1="358" y1="214" x2="404" y2="214" stroke={focusId === "chain" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
                <circle cx="358" cy="214" r="2.8" fill={focusId === "chain" ? "#0284C7" : "#94A3B8"} />
                <text x="412" y="210" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Blockchain
                </text>
                <text x="412" y="224" fill="#64748B" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                  Ledger &amp; Nodes
                </text>
              </g>

              {/* Vertical data bus connectors between L1 -> L2 -> L3 */}
              <g stroke="#0284C7" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3">
                <line x1="210" y1="158" x2="210" y2="196" />
                <line x1="210" y1="98" x2="210" y2="132" />
              </g>

              {/* LAYER 2 (Middle): Smart Contract EVM */}
              <g
                onClick={() => setFocusId("contract")}
                className="cursor-pointer"
                opacity={focusId === "contract" ? 1 : 0.78}
              >
                <polygon points="62,146 210,198 358,146 358,156 210,208 62,156" fill="#075985" />
                <polygon
                  points="210,94 358,146 210,198 62,146"
                  fill="url(#isoMidSlate)"
                  stroke={focusId === "contract" ? "#FFFFFF" : "#38BDF8"}
                  strokeWidth="1.5"
                />
                {/* Crisp code lines in perspective */}
                <line x1="168" y1="138" x2="252" y2="138" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
                <line x1="180" y1="149" x2="240" y2="149" stroke="#BAE6FD" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
                <line x1="192" y1="160" x2="228" y2="160" stroke="#7DD3FC" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
                {/* Callout line right */}
                <line x1="344" y1="146" x2="404" y2="146" stroke={focusId === "contract" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
                <circle cx="344" cy="146" r="2.8" fill={focusId === "contract" ? "#0284C7" : "#94A3B8"} />
                <text x="412" y="142" fill={focusId === "contract" ? "#0284C7" : "#0F172A"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Smart Contract
                </text>
                <text x="412" y="156" fill="#64748B" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                  Solidity / EVM
                </text>
              </g>

              {/* LAYER 3 (Top): dApp + Wallet Frontend */}
              <g
                onClick={() => setFocusId("app")}
                className="cursor-pointer"
                opacity={focusId === "app" ? 1 : 0.78}
              >
                <polygon points="78,76 210,122 342,76 342,84 210,130 78,84" fill="#93C5FD" />
                <polygon
                  points="210,30 342,76 210,122 78,76"
                  fill="url(#isoTopBlue)"
                  stroke={focusId === "app" ? "#0284C7" : "#7DD3FC"}
                  strokeWidth="1.6"
                />
                {/* Minimal UI window wireframe */}
                <polygon points="210,48 286,75 210,102 134,75" fill="#FFFFFF" fillOpacity="0.85" stroke="#0284C7" strokeOpacity="0.4" strokeWidth="1" />
                <circle cx="210" cy="75" r="5" fill="#0284C7" />
                {/* Callout line right */}
                <line x1="328" y1="76" x2="404" y2="76" stroke={focusId === "app" ? "#0284C7" : "#94A3B8"} strokeWidth="1.2" />
                <circle cx="328" cy="76" r="2.8" fill={focusId === "app" ? "#0284C7" : "#94A3B8"} />
                <text x="412" y="72" fill={focusId === "app" ? "#0284C7" : "#0F172A"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Aplikasi Web3
                </text>
                <text x="412" y="86" fill="#64748B" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
                  React + Wallet
                </text>
              </g>
            </svg>

            {/* Interactive Layer Spec Readout */}
            <div className="mt-3 pt-3.5 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {LAYERS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setFocusId(l.id)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer ${
                      focusId === l.id
                        ? "bg-[#0284C7] text-white"
                        : "text-[#64748B] hover:text-[#0F172A] bg-white/60"
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11.5px] text-[#475569]">
                {LAYERS.find((l) => l.id === focusId)?.spec}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
