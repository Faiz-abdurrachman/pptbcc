"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

interface Ed15RoadmapNextProps {
  onRestart?: () => void;
}

const ROADMAP = [
  {
    stage: "Tahap 01 / Hari ini",
    title: "Coba transaksi pertama di Testnet",
    desc: "Pasang MetaMask atau Rabby, aktifkan jaringan Sepolia Testnet (gratis), kirim 0.001 ETH uji ke teman, lalu cek Tx Hash di sepolia.etherscan.io.",
    active: true,
  },
  {
    stage: "Tahap 02 / Pertemuan berikutnya",
    title: "Tulis Smart Contract dengan Solidity",
    desc: "Pelajari variabel, mapping, require, dan fungsi di Remix IDE langsung lewat browser tanpa perlu install lingkungan lokal yang berat.",
    active: false,
  },
  {
    stage: "Tahap 03 / Lanjutan",
    title: "Hubungkan Frontend Web2 ke Blockchain",
    desc: "Bangun halaman React / Next.js dan sambungkan tombol Connect Wallet ke Smart Contract milikmu menggunakan Viem atau Wagmi.",
    active: false,
  },
] as const;

export function Ed15RoadmapNext({ onRestart }: Ed15RoadmapNextProps) {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 5 / Langkah Lanjut"
        title="Roadmap belajar dari nol"
        lead="Tiga langkah berurutan dari pengguna pertama hingga mampu membangun aplikasi Web3 pertamamu."
        rightSlot={
          onRestart && (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Kembali ke awal</span>
            </button>
          )
        }
      />

      {/* 3-Stage Horizontal Roadmap Rail */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-8 mb-5"
      >
        <div className="relative hidden md:block mb-6">
          <div className="h-[1px] w-full bg-[#0F172A]/12" />
          <div className="grid grid-cols-3 absolute -top-[5px] inset-x-0">
            {ROADMAP.map((item) => (
              <div key={item.stage} className="flex items-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    item.active
                      ? "bg-[#0284C7] ring-4 ring-[#0284C7]/20"
                      : "bg-[#94A3B8]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 divide-[#0F172A]/10">
          {ROADMAP.map((item) => (
            <div key={item.stage} className="pt-5 first:pt-0 md:pt-0">
              <p
                className={`font-mono text-[12px] font-medium mb-2 ${
                  item.active ? "text-[#0284C7]" : "text-[#64748B]"
                }`}
              >
                {item.stage}
              </p>
              <h3 className="text-[17px] font-semibold text-[#0F172A] leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#475569] leading-[1.6]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quiet Footer Action Bar: WA Group + Deep Dive /lengkap + Remix + Kickoff */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2.5 text-[14px] font-medium transition-colors"
          >
            <span>Grup WA Komunitas UBIC</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
          </a>

          <Link
            href="/lengkap#slide-1"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 hover:bg-white border border-[#0F172A]/12 text-[#0F172A] px-4 py-2.5 text-[14px] font-medium transition-colors"
          >
            <span>Materi Pendalaman (26 Slide)</span>
            <ArrowUpRight className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[12px] text-[#475569]">
          <a
            href="https://remix.ethereum.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#0284C7] transition-colors"
          >
            <span>remix.ethereum.org</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
          <Link
            href="/kickoff#slide-1"
            className="hover:text-[#0284C7] transition-colors"
          >
            Deck Kickoff
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
