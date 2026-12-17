"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare,
  BookOpen,
  Code2,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Simple13PenutupProps {
  onRestart?: () => void;
}

export function Simple13Penutup({ onRestart }: Simple13PenutupProps) {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Selesai / Pintu Lanjut"
        title="Kamu Sudah Resmi Masuk Web3!"
        subtitle="Pilih langkah lanjutmu sekarang: gabung komunitas, bedah materi teknis lengkap, atau mulai ngoding."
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* Door 1: Community & Checkpoint */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-emerald rounded-[28px] p-6 flex flex-col justify-between gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-white bg-[#059669] px-3 py-1 rounded-full mb-4">
              <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.8} />
              01 Komunitas
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] leading-snug mb-2">
              Setor Tx Hash di Grup WA UBIC
            </h3>
            <p className="text-[14.5px] text-[#334155] leading-relaxed">
              Kirim link bukti transaksi Sepolia pertamamu ke grup komunitas sebagai bukti praktek selesai.
            </p>
          </div>

          <a
            href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white px-4 py-2.5 text-sm font-bold transition-colors"
          >
            <span>Buka Grup WA UBIC</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
          </a>
        </motion.div>

        {/* Door 2: Dedicated Button to the Full 26-Slide Deep-Dive Deck */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-6 border border-[#7DD3FC] flex flex-col justify-between gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-white bg-[#0284C7] px-3 py-1 rounded-full mb-4">
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
              02 Pendalaman (26 Slide)
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] leading-snug mb-2">
              Buka Materi Lengkap
            </h3>
            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Ingin bedah Live SHA-256 Mining, kode 0x &amp; Biner, PoW vs PoS, Forensik KYC, serta Hukum MUI/OJK? Masuk ke deck lengkapnya di sini.
            </p>
          </div>

          <Link
            href="/lengkap#slide-1"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2.5 text-sm font-bold shadow-[0_12px_24px_-8px_rgba(2,132,199,0.45)] transition-colors"
          >
            <span>Buka Materi Lengkap</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
          </Link>
        </motion.div>

        {/* Door 3: Next Step Coding Solidity */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 flex flex-col justify-between gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-[#0F172A] bg-white/90 border border-white px-3 py-1 rounded-full mb-4">
              <Code2 className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.8} />
              03 Lanjut Ngoding
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] leading-snug mb-2">
              Smart Contract di Remix IDE
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-relaxed">
              Pertemuan berikutnya kita mulai menulis Smart Contract pertamamu (KasKelas.sol) langsung di browser tanpa install berat.
            </p>
          </div>

          <a
            href="https://remix.ethereum.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-pill inline-flex items-center justify-center gap-2 rounded-full text-[#0F172A] hover:border-[#7DD3FC] px-4 py-2.5 text-sm font-bold transition-colors"
          >
            <span>Intip Remix IDE</span>
            <ArrowUpRight className="w-4 h-4 text-[#0284C7]" strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
