"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Link2,
  AppWindow,
  Fuel,
  GitBranch,
  Droplets,
  ReceiptText,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const TERMS = [
  {
    term: "On-Chain vs Off-Chain",
    simple: "Di dalam vs di luar blockchain",
    desc: "On-Chain artinya sudah tercatat permanen di blockchain; Off-Chain berarti masih di server web biasa.",
    icon: Link2,
  },
  {
    term: "dApp",
    simple: "Aplikasi Web3",
    desc: "Website biasa (HTML/React) yang tombol dan datanya terhubung ke Wallet dan Smart Contract.",
    icon: AppWindow,
  },
  {
    term: "Gas Fee",
    simple: "Ongkos kirim jaringan",
    desc: "Biaya komputasi kecil ke jaringan agar transaksimu diproses sekaligus mencegah spam.",
    icon: Fuel,
  },
  {
    term: "Mainnet vs Testnet",
    simple: "Uang asli vs ruang latihan",
    desc: "Mainnet memakai aset nyata bernilai uang; Testnet (seperti Sepolia) 100% gratis buat belajar.",
    icon: GitBranch,
  },
  {
    term: "Faucet",
    simple: "Keran saldo mainan gratis",
    desc: "Situs pembagi ETH mainan secara cuma-cuma khusus untuk praktek di jaringan Testnet.",
    icon: Droplets,
  },
  {
    term: "Tx Hash & Explorer",
    simple: "Nomor resi & pelacaknya",
    desc: "Tx Hash adalah kode bukti unik transaksi; Block Explorer (Etherscan) adalah situs untuk melacaknya.",
    icon: ReceiptText,
  },
] as const;

export function Simple11KamusWeb3() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 Mulai Terjun / Kamus Mini"
        title="6 Istilah Web3 yang Bakal Sering Kamu Temui"
        subtitle="Biar tidak bingung saat melihat MetaMask, grup komunitas, atau Etherscan."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {TERMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.term}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className="liquid-glass rounded-[24px] p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-extrabold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-1 rounded-full">
                    {item.term}
                  </span>
                  <div className="h-8 w-8 rounded-xl bg-white/85 border border-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#0F172A] mb-1.5">
                  {item.simple}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
