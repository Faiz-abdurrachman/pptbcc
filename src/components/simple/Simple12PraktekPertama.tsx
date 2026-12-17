"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  Send,
  SearchCheck,
  Droplets,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const STEPS = [
  {
    num: "01",
    title: "Pasang Wallet & Pilih Sepolia",
    desc: "Install ekstensi MetaMask atau Rabby, buat dompet latihan, lalu aktifkan jaringan Sepolia Testnet.",
    badge: "Gratis di Browser",
    icon: Wallet,
  },
  {
    num: "02",
    title: "Isi Saldo & Kirim 0.001 ETH",
    desc: "Ambil saldo gratis lewat Faucet (atau drop alamat 0x di grup WA UBIC), lalu kirim 0.001 ETH ke teman.",
    badge: "Uang Mainan",
    icon: Send,
  },
  {
    num: "03",
    title: "Lacak Resi di Block Explorer",
    desc: "Klik View on Block Explorer dan lihat sendiri Tx Hash, Status Success, dan Gas Fee tercatat publik.",
    badge: "Resmi On-Chain!",
    icon: SearchCheck,
  },
] as const;

export function Simple12PraktekPertama() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="04 Praktek / 10 Menit Gratis"
        title="Coba Langsung di Testnet"
        subtitle="Tiga langkah ringan supaya semua istilah tadi langsung terasa nyata di layar browsermu."
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <motion.a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={AGAR_SPRING}
              className="liquid-pill rounded-full px-3.5 py-2 text-xs font-bold text-[#0284C7] hover:border-[#7DD3FC] inline-flex items-center gap-1.5"
            >
              <span>metamask.io</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} />
            </motion.a>
            <motion.a
              href="https://sepolia.etherscan.io/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={AGAR_SPRING}
              className="liquid-pill rounded-full px-3.5 py-2 text-xs font-bold text-[#0F172A] hover:border-[#7DD3FC] inline-flex items-center gap-1.5"
            >
              <span>sepolia.etherscan.io</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.7} />
            </motion.a>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isFinal = idx === STEPS.length - 1;
          return (
            <motion.div
              key={step.num}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className="relative flex items-stretch"
            >
              <div
                className={`flex-1 rounded-[26px] p-6 flex flex-col justify-between gap-5 ${
                  isFinal ? "liquid-glass-azure border border-[#7DD3FC]" : "liquid-glass"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-extrabold px-3 py-1 rounded-full ${
                        isFinal
                          ? "bg-[#0284C7] text-white"
                          : "bg-[#E0F2FE] text-[#0284C7]"
                      }`}
                    >
                      LANGKAH {step.num}
                    </span>
                    <div className="h-9 w-9 rounded-xl bg-white/90 border border-white flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-[#0284C7]" strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="text-[19px] font-extrabold text-[#0F172A] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] text-[#475569] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-white/85 border border-white px-3 py-1 rounded-full self-start">
                  {step.badge}
                </span>
              </div>

              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#0284C7]/60"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-start sm:items-center gap-3">
          <Droplets className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.7} />
          <p className="text-[14.5px] text-[#0F172A] leading-snug">
            <strong>Faucet susah diakses?</strong> Kirim alamat{" "}
            <code className="font-mono text-xs bg-white/85 px-1.5 py-0.5 rounded text-[#0284C7]">
              0x...
            </code>{" "}
            kamu ke grup WA UBIC supaya mentor langsung transfer saldo mainan gratis.
          </p>
        </div>
        <span className="font-mono text-[11px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
          Simpan Link Tx Hash
        </span>
      </motion.div>
    </div>
  );
}
