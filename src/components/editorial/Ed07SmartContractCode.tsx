"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed07SmartContractCode() {
  const [totalEth, setTotalEth] = useState<number>(0);
  const [txCount, setTxCount] = useState<number>(0);
  const [lastFlash, setLastFlash] = useState<boolean>(false);

  const handleSetor = () => {
    setTotalEth((prev) => Number((prev + 0.01).toFixed(2)));
    setTxCount((c) => c + 1);
    setLastFlash(true);
    setTimeout(() => setLastFlash(false), 650);
  };

  const handleReset = () => {
    setTotalEth(0);
    setTxCount(0);
    setLastFlash(false);
  };

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 3 / Lapisan Program"
        title="Apa Itu Smart Contract?"
        lead="Program di atas blockchain yang berjalan otomatis sesuai kode tanpa bisa diubah sepihak. Coba jalankan fungsinya di kanan."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 5 Cols: Ultra-Concise Framing */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-5 space-y-6"
        >
          <div className="pb-5 border-b border-[#0F172A]/10">
            <p className="font-mono text-[12px] text-[#0284C7] mb-1.5">
              Padanan di Web2
            </p>
            <p className="text-[16px] text-[#0F172A] leading-[1.55]">
              Seperti <strong>Backend API</strong> yang kodenya terbuka dibaca
              publik dan tidak ada admin yang bisa mengedit aturannya diam-diam.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[12px] text-[#64748B]">Dipakai di dunia nyata untuk</p>
            {[
              { name: "Escrow otomatis", note: "Dana cair saat syarat terpenuhi" },
              { name: "Voting transparan", note: "1 dompet = 1 suara, dihitung kode" },
              { name: "DeFi (Uniswap, Aave)", note: "Tukar aset 24/7 tanpa petugas" },
            ].map((item) => (
              <div key={item.name} className="flex items-baseline justify-between gap-3 py-1.5 border-b border-[#0F172A]/6 last:border-b-0">
                <span className="text-[14.5px] font-semibold text-[#0F172A]">{item.name}</span>
                <span className="text-[13px] text-[#64748B] text-right">{item.note}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 7 Cols: Interactive Mini-Remix Solidity Sandbox */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-7 rounded-[20px] bg-[#0F172A] p-5 sm:p-6 text-[#E2E8F0] shadow-[0_20px_44px_-20px_rgba(15,23,42,0.35)]"
        >
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 font-mono text-[12px]">
            <span className="text-white font-medium">KasKelas.sol</span>
            <span className="text-[#38BDF8]">Live State: totalKas = {totalEth.toFixed(2)} ETH</span>
          </div>

          <pre className="font-mono text-[12.5px] sm:text-[13.5px] leading-[1.7] overflow-x-auto">
            <code>
              <span className="text-[#F472B6]">contract</span>{" "}
              <span className="text-[#38BDF8] font-semibold">KasKelas</span> {"{"}
              {"\n"}
              {"  "}
              <span className="text-[#38BDF8]">uint256</span>{" "}
              <span className="text-[#F472B6]">public</span> totalKas ={" "}
              <span className="text-[#34D399] font-semibold">{totalEth.toFixed(2)} ether</span>;
              {"\n\n"}
              {"  "}
              <span className="text-[#F472B6]">function</span>{" "}
              <span className="text-[#FDE047]">setor</span>(){" "}
              <span className="text-[#F472B6]">external payable</span> {"{"}
              {"\n"}
              {"    "}
              <span
                className={`px-1 rounded transition-colors duration-200 ${
                  lastFlash ? "bg-[#059669]/35 text-[#6EE7B7]" : "text-[#34D399]"
                }`}
              >
                require(msg.value &gt; 0);
              </span>
              {"\n"}
              {"    "}
              <span
                className={`px-1 rounded transition-colors duration-200 ${
                  lastFlash ? "bg-[#0284C7]/45 text-white" : "text-[#E2E8F0]"
                }`}
              >
                totalKas += msg.value;
              </span>
              {"\n"}
              {"  }"}
              {"\n"}
              {"}"}
            </code>
          </pre>

          {/* Interactive Contract Execution Strip */}
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSetor}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0EA5E9] active:scale-[0.98] text-white px-3.5 py-2 font-mono text-[12px] font-medium transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Panggil setor(0.01 ETH)</span>
              </button>
              {txCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset state kontrak"
                  className="rounded-lg p-2 bg-white/10 hover:bg-white/15 text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} />
                </button>
              )}
            </div>

            <span className="font-mono text-[11.5px] text-[#34D399] tabular-nums">
              {txCount > 0
                ? `Log #${txCount}: require lolos -> totalKas = ${totalEth.toFixed(2)} ETH`
                : "Klik tombol untuk menguji eksekusi otomatis"}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
