"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const USE_CASES = [
  {
    name: "Escrow otomatis",
    detail: "Dana pembeli terkunci di kode dan baru cair ke penjual setelah konfirmasi terima barang.",
  },
  {
    name: "Voting transparan",
    detail: "Aturan 1 dompet = 1 suara dijalankan langsung oleh kode tanpa panitia pengubah hasil.",
  },
  {
    name: "DeFi (Uniswap, Aave)",
    detail: "Tukar aset dan pinjam-meminjam berjalan otomatis 24/7 tanpa jam operasional bank.",
  },
] as const;

export function Ed07SmartContractCode() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 3 / Lapisan Program"
        title="Apa Itu Smart Contract?"
        lead="Program yang disimpan dan dijalankan langsung di atas blockchain. Setelah terpasang, aturannya berjalan otomatis sesuai kode tanpa bisa diubah sepihak."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 6 Cols: Web2 Equivalent + 3 Real Uses */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 space-y-5"
        >
          <div className="pb-4 border-b border-[#0F172A]/10">
            <p className="font-mono text-[12px] text-[#0284C7] mb-1">
              Padanan di Web2
            </p>
            <p className="text-[15.5px] text-[#0F172A] leading-[1.55]">
              Seperti <strong>Backend API</strong> yang seluruh baris kodenya
              terbuka diverifikasi publik, dan bahkan pembuatnya sendiri tidak
              bisa mengubah aturan diam-diam setelah dijalankan.
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[12px] text-[#64748B]">
              Penerapan nyata di ekosistem Web3
            </p>
            {USE_CASES.map((item) => (
              <div key={item.name} className="pl-3.5 border-l-2 border-[#0284C7]/45">
                <h3 className="text-[15.5px] font-semibold text-[#0F172A]">
                  {item.name}
                </h3>
                <p className="text-[14px] text-[#475569] leading-[1.5] mt-0.5">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 6 Cols: Real Annotated Solidity Snippet */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-6 rounded-[20px] bg-[#0F172A] p-5 sm:p-6 text-[#E2E8F0] shadow-[0_20px_44px_-20px_rgba(15,23,42,0.35)]"
        >
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 font-mono text-[12px]">
            <span className="text-white font-medium">KasKelas.sol</span>
            <span className="text-[#94A3B8]">Solidity (Ethereum)</span>
          </div>

          <pre className="font-mono text-[12.5px] sm:text-[13.5px] leading-[1.7] overflow-x-auto">
            <code>
              <span className="text-[#94A3B8]">{"// SPDX-License-Identifier: MIT"}</span>
              {"\n"}
              <span className="text-[#F472B6]">pragma</span> solidity ^0.8.20;
              {"\n\n"}
              <span className="text-[#F472B6]">contract</span>{" "}
              <span className="text-[#38BDF8] font-semibold">KasKelas</span> {"{"}
              {"\n"}
              {"  "}
              <span className="text-[#38BDF8]">uint256</span>{" "}
              <span className="text-[#F472B6]">public</span> totalKas;{" "}
              <span className="text-[#94A3B8]">{"// terbaca publik"}</span>
              {"\n\n"}
              {"  "}
              <span className="text-[#F472B6]">function</span>{" "}
              <span className="text-[#FDE047]">setor</span>(){" "}
              <span className="text-[#F472B6]">external payable</span> {"{"}
              {"\n"}
              {"    "}
              <span className="text-[#34D399]">require</span>(msg.value &gt; 0,{" "}
              <span className="text-[#A5F3FC]">&quot;Nominal kosong&quot;</span>);
              {"\n"}
              {"    "}totalKas += msg.value;{" "}
              <span className="text-[#94A3B8]">{"// otomatis tercatat"}</span>
              {"\n"}
              {"  }"}
              {"\n"}
              {"}"}
            </code>
          </pre>

          <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px] text-[#94A3B8]">
            <span>Logikanya tetap variabel, require (if), dan function biasa.</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
