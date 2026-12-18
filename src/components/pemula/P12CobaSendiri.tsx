"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

interface P12CobaSendiriProps {
  onRestart?: () => void;
}

const STEPS = [
  {
    num: "01",
    title: "Pasang dompet di browser",
    desc: "Install MetaMask atau Rabby, buat dompet latihan tanpa uang asli, dan catat 12 kata rahasianya.",
    linkLabel: "metamask.io",
    href: "https://metamask.io/download/",
  },
  {
    num: "02",
    title: "Coba kirim di Testnet Sepolia",
    desc: "Aktifkan jaringan latihan Sepolia (gratis), minta saldo mainan di grup WA UBIC, lalu kirim 0.001 ETH ke teman.",
    linkLabel: "Grup WA UBIC",
    href: "https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7",
  },
  {
    num: "03",
    title: "Cek bukti struknya sendiri",
    desc: "Buka link transaksi di Block Explorer untuk melihat pengiriman pertamamu sudah tercatat terbuka.",
    linkLabel: "sepolia.etherscan.io",
    href: "https://sepolia.etherscan.io/",
  },
] as const;

export function P12CobaSendiri({ onRestart }: P12CobaSendiriProps) {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="19 / Saatnya mencoba langsung"
        analogy="Praktik gratis pakai uang mainan"
        title="Coba sendiri dalam 5 menit"
        subtitle="Tidak perlu keluar uang sepeser pun. Ikuti tiga langkah ini supaya semua yang barusan dibaca langsung terasa nyata."
        action={
          onRestart && (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 text-[14px] text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              <span>Baca dari awal</span>
            </button>
          )
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-9 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 divide-y md:divide-y-0 divide-[#0F172A]/10">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="pt-5 first:pt-0 md:pt-0 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="font-mono text-[13px] text-[#0284C7] mb-2">
                  Langkah {step.num}
                </p>
                <h3 className="text-[19px] font-medium text-[#0F172A] leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-[#475569] leading-[1.6]">
                  {step.desc}
                </p>
              </div>

              <a
                href={step.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#0284C7] hover:text-[#0369A1] self-start"
              >
                <span>{step.linkLabel}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Calm Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/kas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white px-5 py-3 text-[14.5px] font-medium transition-colors"
          >
            <span>Buka Lab Aplikasi Kas (Web2 vs Web3)</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
          </Link>
          <a
            href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-3 text-[14.5px] font-medium transition-colors"
          >
            <span>Gabung Grup WA UBIC</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
          </a>
        </div>

        <p className="text-[13.5px] text-[#64748B]">
          Ada pertanyaan? Langsung tanya di grup atau sesi diskusi bareng mentor.
        </p>
      </div>
    </div>
  );
}
