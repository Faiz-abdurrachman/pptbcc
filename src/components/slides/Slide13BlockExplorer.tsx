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
    theoryTitle: "Nomor Resi Unik Transaksi",
    explanation:
      "Sidik jari kriptografi dari transaksimu. Beda satu angka nominal atau alamat tujuan, kode hash ini langsung berubah total.",
    analogyLink: "Sama persis dengan SHA-256 yang tadi kita uji live.",
    icon: Fingerprint,
  },
  {
    id: "status",
    label: "Status",
    value: "Success",
    isStatusPill: true,
    theoryTag: "Jaringan Node",
    theoryTitle: "Disetujui Mayoritas Node",
    explanation:
      "Tanda tangan dompet dan saldomu sudah dicek, lalu dicatat serentak oleh jaringan komputer Node independen.",
    analogyLink: "Seperti 50 buku kas kelas yang sepakat mencatat setoranmu.",
    icon: Network,
  },
  {
    id: "block",
    label: "Block",
    value: "#7,412,908 (Finalized)",
    theoryTag: "Immutability",
    theoryTitle: "Terkunci di Blok Hijau Permanen",
    explanation:
      "Nomor blok tempat transaksimu terkunci dalam rantai. Status Finalized artinya permanen dan tidak bisa dihapus lagi.",
    analogyLink: "Blok hijau terkunci seperti di simulasi Anders Brownworth.",
    icon: Lock,
  },
  {
    id: "fromto",
    label: "From / To",
    value: "0x71C7...976F ke 0x3bE2...41C0",
    isFromTo: true,
    theoryTag: "Public Address",
    theoryTitle: "Kirim Langsung Tanpa Server Bank",
    explanation:
      "Perpindahan 0.001 ETH langsung dari dompetmu ke dompet teman. Yang tampil ke publik hanya nomor rekening 0x, bukan Seed Phrase.",
    analogyLink: "Public Address terbuka untuk audit seperti cek resi paket.",
    icon: ArrowRightLeft,
  },
  {
    id: "fee",
    label: "Transaction Fee",
    value: "0.000042 ETH (21,000 Gas)",
    theoryTag: "Gas Fee & PoS",
    theoryTitle: "Upah Validator Proof of Stake",
    explanation:
      "Ongkos komputasi yang dibayarkan ke validator jaringan Sepolia/Ethereum untuk memproses blok dan mencegah spam.",
    analogyLink: "Tarif ojol komputasi, dibayar pakai ETH testnet gratis.",
    icon: Fuel,
  },
] as const;

export function Slide13BlockExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeField = RECEIPT_FIELDS[selectedIndex];
  const ActiveIcon = activeField.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Bukti Nyata"
        title="Bedah Struk di Block Explorer"
        subtitle="Klik tiap baris struk transaksi Sepolia untuk melihat semua teori mesin tadi bekerja nyata."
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
          <div className="px-5 py-3.5 border-b border-[#0F172A]/[0.08] bg-white/55 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SearchCheck
                className="w-4 h-4 text-[#0284C7]"
                strokeWidth={1.75}
              />
              <span className="font-mono text-xs font-bold text-[#0F172A]">
                sepolia.etherscan.io
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-2.5 py-0.5 rounded-full">
              Transaction Details
            </span>
          </div>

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

        {/* Right: Theory Connection Inspector */}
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
                  Baris {selectedIndex + 1} dari {RECEIPT_FIELDS.length}:{" "}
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
                    Nyambung ke Teori Tadi
                  </span>
                  <p className="text-[14px] text-[#475569] font-medium leading-snug">
                    {activeField.analogyLink}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev + 1) % RECEIPT_FIELDS.length
                    )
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
