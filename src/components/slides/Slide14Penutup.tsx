"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  Code2,
  RotateCcw,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Slide14PenutupProps {
  onRestart?: () => void;
}

const TAKEAWAYS = [
  "Blockchain adalah buku kas bersama untuk masalah kepercayaan, bukan tempat trading saja.",
  "Keamanannya dijaga gabungan Hash, rantai blok, jaringan Node, dan konsensus PoW/PoS.",
  "Kamu resmi kirim transaksi on-chain pertama dan membuktikannya sendiri di Block Explorer.",
] as const;

export function Slide14Penutup({ onRestart }: Slide14PenutupProps) {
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
                <RotateCcw
                  className="w-3.5 h-3.5 text-[#0284C7]"
                  strokeWidth={1.6}
                />
                <span>Ulang</span>
              </motion.button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 5 Cols: Proof of Build Checkpoint + Concise Takeaways */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass-emerald rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#059669] px-3 py-1 rounded-full">
                  <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Proof of Build
                </span>
                <span className="font-mono text-[11px] font-bold text-[#059669]">
                  Checkpoint Wajib
                </span>
              </div>

              <h3 className="text-[20px] font-extrabold text-[#0F172A] mb-1.5">
                Setor Link Tx Hash Testnetmu
              </h3>
              <p className="text-[14px] text-[#0F172A] leading-relaxed">
                Salin URL transaksi Sepolia Etherscan milikmu dan kirim ke grup
                WA komunitas UBIC sebagai bukti praktek selesai.
              </p>
            </div>

            <a
              href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white px-4 py-2.5 text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Kirim ke Grup WA UBIC</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          </motion.div>

          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex-1 liquid-glass rounded-[26px] p-5 space-y-3"
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block">
              Yang Sudah Kamu Kuasai
            </span>
            {TAKEAWAYS.map((line) => (
              <div key={line} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                  strokeWidth={1.8}
                />
                <p className="text-[13.5px] text-[#0F172A] leading-snug font-medium">
                  {line}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right 7 Cols: Next Stage (Tahap Solidity: KasKelas.sol in Remix IDE) */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                <Code2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                Tahap Berikutnya: Solidity
              </span>
              <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-white/90 px-3 py-1 rounded-full border border-white">
                100% di Browser
              </span>
            </div>

            <h3 className="text-[26px] sm:text-[30px] font-extrabold text-[#0F172A] tracking-tight leading-tight mb-2.5">
              Ngoding Smart Contract KasKelas.sol
            </h3>

            <p className="text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
              Pertemuan berikutnya kita langsung ubah algoritma dasar (
              <code className="font-mono text-[13px] bg-white/85 px-1.5 py-0.5 rounded text-[#0284C7]">
                variabel
              </code>
              ,{" "}
              <code className="font-mono text-[13px] bg-white/85 px-1.5 py-0.5 rounded text-[#0284C7]">
                if-else
              </code>
              ,{" "}
              <code className="font-mono text-[13px] bg-white/85 px-1.5 py-0.5 rounded text-[#0284C7]">
                fungsi
              </code>
              ) menjadi Smart Contract asli lewat{" "}
              <strong>Remix IDE</strong> tanpa install berat.
            </p>
          </div>

          {/* Crisp Dark Editor Code Preview tying back to the Kas Kelas thread */}
          <div className="rounded-[20px] bg-[#0F172A] p-4 sm:p-5 font-mono text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#E2E8F0] shadow-lg">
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
            <div className="pl-8">
              totalKas += nominal;
            </div>
            <div className="pl-4">{"}"}</div>
            <div>{"}"}</div>
          </div>

          <div className="pt-3 border-t border-[#0284C7]/20 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold text-[#0284C7]">
              Siap ubah logika dasar jadi kode on-chain
            </span>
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
