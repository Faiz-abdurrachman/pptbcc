"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed08DappArchitecture() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 3 / Lapisan Program"
        title="Aplikasi Web3 (dApp) vs Aplikasi Web2"
        lead="Antarmuka depannya tetap dibangun memakai HTML, CSS, dan React biasa. Perbedaannya terletak pada jalur komunikasi dan tempat menyimpan data."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {/* Left Column: Web2 Stack */}
          <div>
            <div className="flex items-baseline justify-between pb-3 mb-5 border-b border-[#0F172A]/10">
              <h3 className="text-[17px] font-semibold text-[#475569]">
                Arsitektur Web2
              </h3>
              <span className="font-mono text-[12px] text-[#64748B]">
                Aplikasi konvensional
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl bg-white/80 border border-[#0F172A]/10 px-4 py-3.5">
                <p className="font-mono text-[11.5px] text-[#64748B]">Frontend</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Browser (HTML, React, Next.js)
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#94A3B8]" strokeWidth={1.6} />
              </div>
              <div className="rounded-xl bg-white/80 border border-[#0F172A]/10 px-4 py-3.5">
                <p className="font-mono text-[11.5px] text-[#64748B]">Backend &amp; Autentikasi</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  REST API + Login Email / OAuth
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#94A3B8]" strokeWidth={1.6} />
              </div>
              <div className="rounded-xl bg-white/80 border border-[#0F172A]/10 px-4 py-3.5">
                <p className="font-mono text-[11.5px] text-[#64748B]">Penyimpanan</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Database terpusat (MySQL / PostgreSQL)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Web3 dApp Stack */}
          <div>
            <div className="flex items-baseline justify-between pb-3 mb-5 border-b border-[#0284C7]/25">
              <h3 className="text-[17px] font-semibold text-[#0284C7]">
                Arsitektur Web3 (dApp)
              </h3>
              <span className="font-mono text-[12px] text-[#0284C7]">
                Decentralized App
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl bg-white/85 border border-[#0F172A]/10 px-4 py-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11.5px] text-[#64748B]">Frontend</p>
                  <p className="text-[15px] font-semibold text-[#0F172A]">
                    Browser (HTML, React, Next.js)
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#059669] font-medium">
                  Tetap sama
                </span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <div className="rounded-xl bg-[#E0F2FE]/80 border border-[#0284C7]/30 px-4 py-3.5">
                <p className="font-mono text-[11.5px] text-[#0284C7]">Jembatan &amp; Tanda Tangan</p>
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  Web3 Wallet + Library (Viem / Ethers) &amp; RPC
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <div className="rounded-xl bg-[#0F172A] px-4 py-3.5 text-white">
                <p className="font-mono text-[11.5px] text-[#38BDF8]">Logika &amp; State Publik</p>
                <p className="text-[15px] font-semibold">
                  Smart Contract di atas Blockchain
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2 text-[14px]">
          <span className="font-medium text-[#0F172A]">Contoh dApp aktif di dunia nyata</span>
          <span className="font-mono text-[12.5px] text-[#475569]">
            Uniswap (Tukar aset) / Snapshot (Voting) / ENS (Domain .eth) / Aave (Pinjaman)
          </span>
        </div>
      </motion.div>
    </div>
  );
}
