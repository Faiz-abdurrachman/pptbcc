"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  Code2,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Slide16ClosingProps {
  onRestart?: () => void;
}

const RECAP_POINTS = [
  {
    num: "01",
    text: "Blockchain adalah infrastruktur buku kas bersama untuk masalah kepercayaan, bukan tempat trading koin saja.",
  },
  {
    num: "02",
    text: "Keamanannya dijaga gabungan Hashing, rantai Prev Hash, jaringan Node independen, dan mekanisme konsensus (PoW / PoS).",
  },
  {
    num: "03",
    text: "Hari ini kalian resmi mengirim transaksi on-chain pertama di Testnet dan memverifikasi sendiri buktinya di Block Explorer.",
  },
] as const;

export function Slide16Closing({ onRestart }: Slide16ClosingProps) {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Penutup"
        title="Recap, Checkpoint & Teaser Day 2"
        rightSlot={
          onRestart && (
            <motion.button
              type="button"
              onClick={onRestart}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className="liquid-pill rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5 hover:border-[#7DD3FC] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
              <span>Kembali ke Cover</span>
            </motion.button>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 6 Cols: 3-Sentence Closing Recap */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-6 liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-4">
              Recap 3 Kalimat
            </span>

            <div className="space-y-4">
              {RECAP_POINTS.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-[#0F172A]/[0.07]"
                >
                  <span className="font-mono text-sm font-extrabold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] rounded-full h-7 w-7 flex items-center justify-center shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <p className="text-[15px] sm:text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#0F172A]/[0.08] flex items-center gap-2 text-xs font-mono text-[#059669] font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Target Day 1 tercapai, siap lanjut ngoding</span>
          </div>
        </motion.div>

        {/* Right 6 Cols: Checkpoint Proof of Build + Teaser Day 2 */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Checkpoint Proof of Build */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass-emerald rounded-[26px] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#059669] px-3 py-1 rounded-full">
                <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                Proof of Build
              </span>
              <span className="font-mono text-xs font-semibold text-[#059669]">
                Wajib Dikumpulkan
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-[#0F172A] mb-1.5">
              Kumpulkan Link Transaction Hash Kalian
            </h3>
            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Salin URL transaksi Testnet (Sepolia Etherscan / Base Sepolia
              Basescan) pengiriman ke teman sebangku, lalu kirimkan ke grup
              Discord/WA atau form absensi Study Jam.
            </p>
          </motion.div>

          {/* Teaser Day 2: Solidity 101 via Remix IDE */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex-1 liquid-glass-azure rounded-[26px] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                  <Code2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Teaser Day 2
                </span>
                <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-white/85 px-2.5 py-0.5 rounded-full border border-white">
                  Tanpa Install Berat
                </span>
              </div>

              <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0F172A] tracking-tight mb-2">
                Solidity 101 via Remix IDE
              </h3>

              <p className="text-[14.5px] text-[#0F172A] leading-relaxed font-medium">
                Minggu depan kita ubah algoritma dasar (
                <code className="font-mono text-[12.5px] bg-white/80 px-1.5 py-0.5 rounded text-[#0284C7]">
                  variabel
                </code>
                ,{" "}
                <code className="font-mono text-[12.5px] bg-white/80 px-1.5 py-0.5 rounded text-[#0284C7]">
                  if-else
                </code>
                ,{" "}
                <code className="font-mono text-[12.5px] bg-white/80 px-1.5 py-0.5 rounded text-[#0284C7]">
                  fungsi
                </code>
                ) jadi Smart Contract langsung di browser pakai{" "}
                <strong className="whitespace-nowrap">Remix IDE</strong>.
              </p>

              {/* Relatable Semester-1 Solidity Preview */}
              <div className="mt-3.5 rounded-[14px] bg-white/75 border border-white px-3.5 py-2.5 font-mono text-[11.5px] text-[#0F172A] leading-relaxed">
                <div>
                  <span className="text-[#0284C7] font-bold">uint</span>{" "}
                  saldoKas = <span className="text-[#059669] font-bold">50000</span>;
                </div>
                <div>
                  <span className="text-[#0284C7] font-bold">function</span>{" "}
                  catatBayar(<span className="text-[#0284C7]">uint</span> nominal){" "}
                  {"{ "}saldoKas += nominal;{" }"}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#0284C7]/20 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#0284C7]">
                Sampai bertemu di sesi ngoding Day 2
              </span>
              <a
                href="https://remix.ethereum.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0284C7] hover:text-[#0369A1]"
              >
                <span>remix.ethereum.org</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
