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
    stage: "01 / Hari ini",
    title: "Transaksi pertama di Testnet",
    desc: "Pasang MetaMask atau Rabby, pilih Sepolia, kirim 0.001 ETH uji, lalu cek di Etherscan.",
    linkLabel: "metamask.io",
    linkHref: "https://metamask.io/download/",
    active: true,
  },
  {
    stage: "02 / Berikutnya",
    title: "Tulis Smart Contract di Remix",
    desc: "Ubah logika dasar (variabel, require, fungsi) menjadi kontrak Solidity langsung di browser.",
    linkLabel: "remix.ethereum.org",
    linkHref: "https://remix.ethereum.org/",
    active: false,
  },
  {
    stage: "03 / Lanjutan",
    title: "Sambungkan Frontend ke Chain",
    desc: "Hubungkan React / Next.js ke Smart Contract milikmu menggunakan Viem atau Wagmi.",
    linkLabel: "sepolia.etherscan.io",
    linkHref: "https://sepolia.etherscan.io/",
    active: false,
  },
] as const;

export function Ed15RoadmapNext({ onRestart }: Ed15RoadmapNextProps) {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 5 / Langkah Lanjut"
        title="Roadmap belajar dari nol"
        lead="Tiga tahap konkret dari transaksi pertama hingga membangun dApp milikmu sendiri."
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
        className="liquid-glass rounded-[22px] p-6 sm:p-7 mb-5"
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
            <div key={item.stage} className="pt-5 first:pt-0 md:pt-0 flex flex-col justify-between gap-4">
              <div>
                <p
                  className={`font-mono text-[12px] font-medium mb-1.5 ${
                    item.active ? "text-[#0284C7]" : "text-[#64748B]"
                  }`}
                >
                  {item.stage}
                </p>
                <h3 className="text-[17px] font-semibold text-[#0F172A] leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#475569] leading-[1.55]">
                  {item.desc}
                </p>
              </div>

              <a
                href={item.linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#0284C7] hover:text-[#0369A1] self-start"
              >
                <span>{item.linkLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quiet Footer Action Bar */}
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

        <Link
          href="/kickoff#slide-1"
          className="font-mono text-[12px] text-[#475569] hover:text-[#0284C7] transition-colors"
        >
          Deck Kickoff
        </Link>
      </motion.div>
    </div>
  );
}
