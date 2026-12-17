"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Droplets } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

type NetMode = "sepolia" | "mainnet";

export function Ed12MainnetTestnet() {
  const [network, setNetwork] = useState<NetMode>("sepolia");
  const [sepoliaBalance, setSepoliaBalance] = useState<number>(0);

  const isTestnet = network === "sepolia";

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Mainnet, Testnet, dan Faucet"
        lead="Sama seperti Production dan Staging di Web2. Latihan dan uji kode selalu dimulai di Testnet gratis."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
      >
        {/* Left 6 Cols: Interactive Realistic Wallet Network Switcher + Faucet */}
        <div className="lg:col-span-6 liquid-glass rounded-[22px] p-5 sm:p-6 space-y-5">
          {/* Network Switcher Bar */}
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#0F172A]/10">
            <span className="font-mono text-[11.5px] text-[#64748B]">
              Pilih jaringan di Wallet
            </span>
            <div className="inline-flex rounded-xl bg-white/80 border border-[#0F172A]/12 p-1">
              <button
                type="button"
                onClick={() => setNetwork("mainnet")}
                className={`rounded-lg px-3 py-1 font-mono text-[11.5px] font-medium transition-colors cursor-pointer ${
                  !isTestnet
                    ? "bg-[#059669] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Mainnet
              </button>
              <button
                type="button"
                onClick={() => setNetwork("sepolia")}
                className={`rounded-lg px-3 py-1 font-mono text-[11.5px] font-medium transition-colors cursor-pointer ${
                  isTestnet
                    ? "bg-[#0284C7] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Sepolia Testnet
              </button>
            </div>
          </div>

          {/* Live Mock Wallet Balance Panel */}
          <div className="rounded-[18px] bg-[#0F172A] p-5 text-white space-y-4">
            <div className="flex items-center justify-between font-mono text-[11.5px]">
              <span className="inline-flex items-center gap-2 text-[#E2E8F0]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isTestnet ? "bg-[#38BDF8]" : "bg-[#34D399]"
                  }`}
                />
                {isTestnet ? "Ethereum Sepolia (Testnet)" : "Ethereum Mainnet"}
              </span>
              <span className="text-[#94A3B8]">
                {isTestnet ? "Chain ID: 11155111" : "Chain ID: 1"}
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] text-[#94A3B8] mb-1">Saldo dompet</p>
              <p className="font-mono text-[28px] font-semibold tabular-nums tracking-tight">
                {isTestnet ? `${sepoliaBalance.toFixed(2)} SepoliaETH` : "0.00 ETH"}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              {isTestnet ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSepoliaBalance((b) => Number((b + 0.05).toFixed(2)))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0EA5E9] text-white px-3.5 py-2 font-mono text-[12px] font-medium transition-colors cursor-pointer"
                  >
                    <Droplets className="w-3.5 h-3.5" strokeWidth={1.7} />
                    <span>Klaim Faucet (+0.05 ETH)</span>
                  </button>
                  <span className="font-mono text-[11px] text-[#38BDF8]">
                    Gratis / Tanpa uang asli
                  </span>
                </>
              ) : (
                <span className="font-mono text-[12px] text-[#94A3B8]">
                  Jaringan produksi bernilai uang nyata. Jangan dipakai coba-coba.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Crisp 3-Term Web2 Parallel Table */}
        <div className="lg:col-span-6 divide-y divide-[#0F172A]/10">
          {[
            {
              term: "Mainnet",
              web2: "Production Server",
              desc: "Jaringan utama dengan aset bernilai nyata (Ethereum, Base, Bitcoin).",
            },
            {
              term: "Testnet",
              web2: "Staging / Dev Server",
              desc: "Jaringan tiruan 100% gratis dengan aturan identik (Sepolia).",
            },
            {
              term: "Faucet",
              web2: "Seed Data / Dummy Balance",
              desc: "Layanan web pembagi koin uji gratis khusus jaringan Testnet.",
            },
          ].map((row) => (
            <div key={row.term} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <h3 className="text-[17px] font-semibold text-[#0F172A]">{row.term}</h3>
                <span className="font-mono text-[12px] text-[#0284C7]">
                  Web2: {row.web2}
                </span>
              </div>
              <p className="text-[14px] text-[#475569] leading-[1.55]">{row.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
