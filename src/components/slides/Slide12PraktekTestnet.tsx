"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  ShieldCheck,
  Network,
  Send,
  Droplets,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const STEPS = [
  {
    num: "01",
    title: "Install MetaMask / Rabby",
    detail: "Pasang ekstensi resmi dari Chrome Web Store di Chrome atau Brave.",
    badge: "Browser Extension",
    icon: Wallet,
  },
  {
    num: "02",
    title: "Buat Dompet Latihan",
    detail: "Buat password lokal dan catat 12 kata Seed Phrase di kertas atau catatan offline.",
    badge: "Tanpa Uang Asli",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "Pindah Sepolia & Isi Saldo",
    detail: "Aktifkan Show test networks, pilih Sepolia / Base Sepolia, lalu klaim Faucet atau kirim 0x ke grup.",
    badge: "ETH Gratis",
    icon: Network,
  },
  {
    num: "04",
    title: "Kirim 0.001 ETH ke Teman",
    detail: "Tukar Public Address dengan teman sebangku, kirim 0.001 ETH, lalu klik Confirm.",
    badge: "On-Chain!",
    icon: Send,
  },
] as const;

export function Slide12PraktekTestnet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Hands-On"
        title="Misi: Kirim 0.001 ETH di Testnet"
        subtitle="Empat langkah mengirim transaksi on-chain pertamamu pakai saldo uji gratis."
        rightSlot={
          <motion.a
            href="https://metamask.io/download/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AGAR_SPRING}
            className="liquid-pill rounded-full px-4 py-2 text-xs font-bold text-[#0284C7] hover:border-[#7DD3FC] inline-flex items-center gap-1.5"
          >
            <span>metamask.io</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} />
          </motion.a>
        }
      />

      {/* 4 Clean Dedicated Step Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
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
                className={`flex-1 rounded-[26px] p-5 flex flex-col justify-between gap-5 ${
                  isFinal ? "liquid-glass-azure" : "liquid-glass"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-full ${
                        isFinal
                          ? "bg-[#0284C7] text-white"
                          : "bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD]"
                      }`}
                    >
                      STEP {step.num}
                    </span>
                    <div className="h-9 w-9 rounded-xl bg-white/85 border border-white flex items-center justify-center">
                      <Icon
                        className="w-4 h-4 text-[#0284C7]"
                        strokeWidth={1.6}
                      />
                    </div>
                  </div>

                  <h3 className="text-[17px] font-extrabold text-[#0F172A] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    {step.detail}
                  </p>
                </div>

                <span className="font-mono text-[11px] font-bold text-[#0284C7] self-start bg-white/80 border border-white px-2.5 py-1 rounded-full">
                  {step.badge}
                </span>
              </div>

              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#0284C7]/60"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Plan B + Next Step Strip */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-start sm:items-center gap-3">
          <Droplets
            className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
            strokeWidth={1.6}
          />
          <p className="text-[14px] text-[#0F172A] leading-snug">
            <strong>Faucet antre atau error?</strong> Tempel Public Address{" "}
            <code className="font-mono text-xs bg-white/85 px-1.5 py-0.5 rounded text-[#0284C7]">
              0x...
            </code>{" "}
            di grup WA UBIC supaya mentor kirim langsung 0.005 ETH testnet.
          </p>
        </div>
        <span className="font-mono text-[11px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
          Simpan Link Tx Hash
        </span>
      </motion.div>
    </div>
  );
}
