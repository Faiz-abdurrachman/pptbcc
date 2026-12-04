"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Fingerprint,
  Network,
  Lock,
  ArrowRight,
  ArrowRightLeft,
  Fuel,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const RECEIPT_FIELDS = [
  {
    id: "txhash",
    label: "Transaction Hash",
    value: "0x9f4a8c2e71b0d53e4a912c8f...d31e2b",
    theoryTag: "Hashing",
    theoryTitle: "Sidik Jari Unik Transaksi",
    explanation:
      "Hasil fungsi hashing dari seluruh detail transaksi kalian. Kalau satu angka nominal atau alamat tujuan beda, kode hash ini langsung berubah total.",
    analogyLink: "Sama seperti SHA-256 yang baru kita uji di live playground.",
    icon: Fingerprint,
  },
  {
    id: "status",
    label: "Status",
    value: "Success",
    isStatusPill: true,
    theoryTag: "Jaringan Node",
    theoryTitle: "Tervalidasi Mayoritas Node",
    explanation:
      "Transaksi sudah dicek tanda tangan digital dan saldonya, lalu disetujui jaringan komputer Node independen di seluruh dunia.",
    analogyLink: "50 buku kas di kelas sepakat mencatat transaksi ini.",
    icon: Network,
  },
  {
    id: "block",
    label: "Block",
    value: "#7,412,908 (Finalized)",
    theoryTag: "Immutability",
    theoryTitle: "Terkunci di Blok Hijau Permanen",
    explanation:
      "Nomor urut blok tempat transaksi kalian terkunci. Status Finalized artinya sudah final dan tidak bisa dihapus atau diubah lagi.",
    analogyLink: "Blok hijau permanen seperti di demo Anders Brownworth.",
    icon: Lock,
  },
  {
    id: "fromto",
    label: "From / To",
    value: "0x71C7...976F ke 0x3bE2...41C0",
    isFromTo: true,
    theoryTag: "Public Address",
    theoryTitle: "Transaksi Peer-to-Peer Transparan",
    explanation:
      "Perpindahan 0.001 ETH testnet langsung dari dompet kalian ke dompet teman sebangku tanpa lewat server bank, hanya menampilkan alamat publik.",
    analogyLink: "Public Address aman dilihat publik layaknya nomor rekening.",
    icon: ArrowRightLeft,
  },
  {
    id: "fee",
    label: "Transaction Fee",
    value: "0.000042 ETH (21,000 Gas)",
    theoryTag: "Gas Fee & PoS",
    theoryTitle: "Ongkos Komputasi Validator PoS",
    explanation:
      "Bukti biaya komputasi (Gas Fee) yang dibayar ke validator Proof of Stake untuk menjaga jaringan Sepolia/Ethereum dan mencegah spam.",
    analogyLink: "Tarif ojol komputasi, bukan pajak untuk satu pemilik pusat.",
    icon: Fuel,
  },
] as const;

export function Slide15BlockExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeField = RECEIPT_FIELDS[selectedIndex];
  const ActiveIcon = activeField.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Block Explorer"
        title="Bedah Anatomi Block Explorer"
        subtitle="Klik tiap kolom struk transaksi di kiri untuk melihat kaitannya dengan teori Day 1."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive Mock Block Explorer Receipt */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[28px] overflow-hidden flex flex-col"
        >
          {/* Explorer Top Chrome */}
          <div className="px-5 py-3.5 border-b border-[#0F172A]/[0.08] bg-white/55 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SearchCheck
                className="w-4 h-4 text-[#0284C7]"
                strokeWidth={1.75}
              />
              <span className="font-mono text-xs font-bold text-[#0F172A]">
                Sepolia / Base Sepolia Explorer
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-2.5 py-0.5 rounded-full">
              Transaction Details
            </span>
          </div>

          {/* Clickable Receipt Rows */}
          <div className="p-3 sm:p-4 space-y-2 flex-1">
            {RECEIPT_FIELDS.map((field, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <motion.button
                  key={field.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  whileTap={{ scale: 0.99 }}
                  transition={AGAR_SPRING}
                  className={`w-full text-left rounded-[18px] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 transition-all cursor-pointer ${
                    isSelected
                      ? "liquid-glass-azure ring-1 ring-[#0284C7]"
                      : "hover:bg-white/60 border border-transparent"
                  }`}
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#475569] shrink-0">
                    {field.label}
                  </span>

                  {"isStatusPill" in field && field.isStatusPill ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded-full self-start sm:self-auto">
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {field.value}
                    </span>
                  ) : "isFromTo" in field && field.isFromTo ? (
                    <span className="inline-flex items-center gap-2 font-mono text-[13px] sm:text-[13.5px] font-semibold text-[#0F172A]">
                      <span>0x71C7...976F</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#0284C7] shrink-0"
                        strokeWidth={1.75}
                      />
                      <span>0x3bE2...41C0</span>
                    </span>
                  ) : (
                    <span className="font-mono text-[13px] sm:text-[13.5px] font-semibold text-[#0F172A] truncate">
                      {field.value}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Liquid Glass Theory Connection Popover */}
        <div className="lg:col-span-5 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeField.id}
              initial={{ opacity: 0, y: 8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: AGAR_SPRING }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
              className="flex-1 liquid-glass-elevated rounded-[28px] p-6 flex flex-col justify-between border-[#7DD3FC]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                    {activeField.theoryTag}
                  </span>
                  <div className="h-10 w-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                    <ActiveIcon
                      className="w-5 h-5 text-[#0284C7]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                <span className="font-mono text-xs text-[#475569] block mb-1">
                  Kolom {selectedIndex + 1} dari {RECEIPT_FIELDS.length}:{" "}
                  {activeField.label}
                </span>

                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-3">
                  {activeField.theoryTitle}
                </h3>

                <p className="text-[15px] text-[#0F172A] leading-relaxed">
                  {activeField.explanation}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0F172A]/[0.08] flex items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1">
                    Kaitannya dengan Analogi Tadi
                  </span>
                  <p className="text-[14px] text-[#475569] font-medium leading-relaxed">
                    {activeField.analogyLink}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % RECEIPT_FIELDS.length)
                  }
                  className="shrink-0 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0284C7] hover:text-[#0369A1] bg-[#E0F2FE]/80 px-3 py-1.5 rounded-full cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
