"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight, FolderGit2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function KickoffSlide07Outcomes() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Hasil Nyata"
        title="Pulangnya Bawa Bukti Ini"
        subtitle="Bukan cuma teori, tiga hasil praktek ini beneran bisa dicek."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* Artifact 1: Realistic Block Explorer Receipt */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-5 flex flex-col justify-between gap-4"
        >
          <div className="rounded-[20px] bg-white border border-[#E2E8F0] p-4 space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
              <span className="font-mono text-[10.5px] font-bold text-[#475569]">
                sepolia.etherscan.io
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
                Success
              </span>
            </div>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Tx Hash</span>
                <span className="font-bold text-[#0284C7]">0x9f4a...d31e</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Block</span>
                <span className="font-bold text-[#0F172A]">#7,412,908</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">From</span>
                <span className="text-[#0F172A]">0x71C7...976F</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Gas Fee</span>
                <span className="text-[#059669] font-semibold">0.00004 ETH</span>
              </div>
            </div>
          </div>

          <div>
            <span className="font-mono text-[11px] font-bold text-[#0284C7] uppercase">
              Pondasi
            </span>
            <h3 className="text-[19px] font-extrabold text-[#0F172A] mt-0.5">
              Transaksi On-Chain Pertama
            </h3>
            <p className="text-[13.5px] text-[#475569] mt-1">
              Link struk transaksi asli milikmu sendiri.
            </p>
          </div>
        </motion.div>

        {/* Artifact 2: Realistic Dark Solidity Remix Editor */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-5 flex flex-col justify-between gap-4"
        >
          <div className="rounded-[20px] bg-[#0F172A] text-white p-4 space-y-2.5 border border-[#334155]">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <span className="font-mono text-[10.5px] font-bold text-[#38BDF8]">
                KasKelas.sol
              </span>
              <span className="font-mono text-[10px] font-bold text-[#34D399] bg-[#059669]/20 border border-[#34D399]/40 px-2 py-0.5 rounded-full">
                Deployed
              </span>
            </div>

            <div className="font-mono text-[11px] leading-relaxed">
              <p className="text-[#F472B6]">
                contract <span className="text-white font-bold">KasKelas</span>{" "}
                &#123;
              </p>
              <p className="pl-3 text-[#CBD5E1]">
                <span className="text-[#38BDF8]">uint</span> public saldo;
              </p>
              <p className="pl-3 text-[#CBD5E1]">
                <span className="text-[#F472B6]">function</span> setor() ...
              </p>
              <p className="text-[#F472B6]">&#125;</p>
            </div>
          </div>

          <div>
            <span className="font-mono text-[11px] font-bold text-[#0284C7] uppercase">
              Solidity
            </span>
            <h3 className="text-[19px] font-extrabold text-[#0F172A] mt-0.5">
              Smart Contract di Testnet
            </h3>
            <p className="text-[13.5px] text-[#0F172A] mt-1">
              Kode Solidity pertamamu jalan di jaringan publik.
            </p>
          </div>
        </motion.div>

        {/* Artifact 3: Realistic Mini Web3 App & GitHub Repo */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-5 flex flex-col justify-between gap-4"
        >
          <div className="rounded-[20px] bg-white border border-[#E2E8F0] p-4 space-y-3 shadow-sm">
            {/* Mini App Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-xs text-[#0F172A]">KasUBIC App</span>
              <span className="font-mono text-[10px] font-bold text-white bg-[#0284C7] px-2.5 py-1 rounded-full">
                0x71C7...97F
              </span>
            </div>

            {/* Interactive UI Mock */}
            <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] p-2.5 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-[#0F172A]">
                Saldo Kas: 0.05 ETH
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold text-[#0284C7]">
                Kirim <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>

            {/* Repo Footer */}
            <div className="flex items-center gap-2 pt-1 font-mono text-[10.5px] text-[#475569]">
              <FolderGit2 className="w-3.5 h-3.5 text-[#0F172A]" strokeWidth={1.75} />
              <span className="font-semibold text-[#0F172A]">ubic-web3-app</span>
              <span className="text-[#059669] ml-auto font-bold">Public</span>
            </div>
          </div>

          <div>
            <span className="font-mono text-[11px] font-bold text-[#059669] uppercase">
              Web App &amp; Showcase
            </span>
            <h3 className="text-[19px] font-extrabold text-[#0F172A] mt-0.5">
              Web3 App + Repo GitHub
            </h3>
            <p className="text-[13.5px] text-[#475569] mt-1">
              Aplikasi web Connect Wallet siap masuk CV.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
