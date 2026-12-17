"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Code2,
  RotateCcw,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Slide22ClosingProps {
  onRestart?: () => void;
}

export function Slide22Closing({ onRestart }: Slide22ClosingProps) {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Tahap Pondasi Selesai"
        title="Transaksi Pertamamu Resmi On-Chain"
        rightSlot={
          <div className="flex items-center gap-2">
            <Link
              href="/kickoff#slide-1"
              className="liquid-pill rounded-full px-3.5 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:border-[#7DD3FC] transition-colors"
            >
              Deck Kickoff
            </Link>
            {onRestart && (
              <motion.button
                type="button"
                onClick={onRestart}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className="liquid-pill rounded-full px-3.5 py-2 text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5 hover:border-[#7DD3FC] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.6} />
                <span>Ulang</span>
              </motion.button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 5 Cols: Proof of Build */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-emerald rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#059669] px-3 py-1 rounded-full">
                <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                Proof of Build
              </span>
              <span className="font-mono text-xs font-bold text-[#059669]">
                Checkpoint
              </span>
            </div>

            <h3 className="text-[26px] font-extrabold text-[#0F172A] leading-tight mb-3">
              Setor Link Tx Hash Testnetmu
            </h3>
            <p className="text-[15.5px] text-[#0F172A] leading-relaxed">
              Salin URL transaksi Sepolia Etherscan milikmu lalu kirim ke grup
              WA komunitas UBIC sebagai bukti praktek selesai.
            </p>
          </div>

          <a
            href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white px-5 py-3 text-sm font-bold transition-colors"
          >
            <MessageSquare className="w-4 h-4" strokeWidth={1.8} />
            <span>Kirim ke Grup WA UBIC</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
          </a>
        </motion.div>

        {/* Right 7 Cols: Next Stage Solidity */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                <Code2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                Tahap Berikutnya: Solidity
              </span>
              <span className="font-mono text-xs font-bold text-[#0284C7] bg-white/90 px-3 py-1 rounded-full border border-white">
                100% di Browser
              </span>
            </div>

            <h3 className="text-[26px] sm:text-[28px] font-extrabold text-[#0F172A] leading-tight mb-2">
              Ngoding Smart Contract KasKelas.sol
            </h3>

            <p className="text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
              Pertemuan berikutnya kita ubah algoritma dasar (variabel, if-else,
              fungsi) jadi Smart Contract asli di <strong>Remix IDE</strong>.
            </p>
          </div>

          <div className="rounded-[20px] bg-[#0F172A] p-5 font-mono text-[13px] sm:text-[14px] leading-relaxed text-[#E2E8F0] shadow-lg">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px] text-[#94A3B8]">
              <span>KasKelas.sol</span>
              <span className="text-[#38BDF8]">remix.ethereum.org</span>
            </div>
            <div>
              <span className="text-[#F472B6]">contract</span>{" "}
              <span className="text-white font-bold">KasKelas</span> {"{"}
            </div>
            <div className="pl-4">
              <span className="text-[#38BDF8]">uint</span>{" "}
              <span className="text-[#F472B6]">public</span> totalKas ={" "}
              <span className="text-[#34D399]">50000</span>;
            </div>
            <div className="pl-4 mt-1">
              <span className="text-[#F472B6]">function</span>{" "}
              <span className="text-[#FDE047]">setorKas</span>(
              <span className="text-[#38BDF8]">uint</span> nominal){" "}
              <span className="text-[#F472B6]">public</span> {"{"}
            </div>
            <div className="pl-8">totalKas += nominal;</div>
            <div className="pl-4">{"}"}</div>
            <div>{"}"}</div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <a
              href="https://sepolia.etherscan.io/address/0x694AA1769357215DE4FAC081bf1f309aDC325306#readContract"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-pill inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0F172A] hover:border-[#7DD3FC] px-4 py-2 rounded-full transition-colors"
            >
              <span>Intip Kontrak Asli (Sepolia)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.75} />
            </a>
            <a
              href="https://remix.ethereum.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2 rounded-full transition-colors"
            >
              <span>Intip Remix IDE</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
