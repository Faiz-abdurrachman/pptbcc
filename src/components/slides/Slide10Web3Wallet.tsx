"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  KeyRound,
  LogIn,
  Wallet,
  FileSignature,
  TestTube2,
  Droplets,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const WALLET_ROLES = [
  {
    title: "Login Tanpa Daftar Ulang",
    desc: "Masuk ke aplikasi Web3 cukup klik Connect Wallet.",
    icon: LogIn,
  },
  {
    title: "Kelola Aset & Bukti Digital",
    desc: "Kirim saldo, simpan sertifikat, atau bukti voting.",
    icon: Wallet,
  },
  {
    title: "Tanda Tangan Persetujuan",
    desc: "Tiap transaksi wajib kamu setujui dulu di popup dompet.",
    icon: FileSignature,
  },
] as const;

export function Slide10Web3Wallet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Persiapan Praktek"
        title="Web3 Wallet: Gantungan Kunci, Bukan GoPay"
        subtitle="Asetmu tetap tersimpan di jaringan blockchain. Wallet hanya menyimpan kunci akses dan alat tanda tangan."
      />

      {/* Top Focal Diagram Card */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[28px] p-5 sm:p-6 mb-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 480 120"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Web3 Wallet sebagai gantungan kunci akses yang membuka dan menandatangani transaksi ke brankas data di jaringan blockchain"
            >
              {/* Left: Wallet Keyring */}
              <rect
                x="8"
                y="14"
                width="162"
                height="92"
                rx="18"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="2"
              />
              <rect x="24" y="28" width="130" height="22" rx="11" fill="#0284C7" />
              <text
                x="89"
                y="42.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                METAMASK / RABBY
              </text>
              <text
                x="89"
                y="70"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="12"
                fontWeight="800"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Gantungan Kunci
              </text>
              <text
                x="89"
                y="88"
                textAnchor="middle"
                fill="#475569"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Simpan kunci + tanda tangan
              </text>

              {/* Center Action Arrow */}
              <path
                d="M178 60 H294 M286 52 L294 60 L286 68"
                stroke="#0284C7"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="194"
                y="32"
                width="84"
                height="20"
                rx="10"
                fill="#E0F2FE"
                stroke="#7DD3FC"
              />
              <text
                x="236"
                y="45"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BUKA &amp; SIGN
              </text>
              <text
                x="236"
                y="82"
                textAnchor="middle"
                fill="#475569"
                fontSize="8.5"
                fontWeight="600"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Tanpa kunci, tak bisa kirim
              </text>

              {/* Right: Blockchain Vault */}
              <rect
                x="304"
                y="14"
                width="168"
                height="92"
                rx="18"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="1.8"
              />
              <rect x="328" y="28" width="120" height="22" rx="11" fill="#1E293B" />
              <text
                x="388"
                y="42.5"
                textAnchor="middle"
                fill="#38BDF8"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                JARINGAN BLOCKCHAIN
              </text>
              <text
                x="388"
                y="70"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="800"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Brankas Saldo &amp; Data
              </text>
              <text
                x="388"
                y="88"
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Tetap ada walau laptop rusak
              </text>
            </svg>
          </div>

          {/* Right Key Takeaway */}
          <div className="lg:col-span-5 rounded-[20px] bg-white/80 border border-white p-4 sm:p-5 space-y-2">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
              <KeyRound className="w-3.5 h-3.5" strokeWidth={1.7} />
              <span>Bongkar Mitos</span>
            </div>
            <p className="text-[15px] text-[#0F172A] font-bold leading-snug">
              Hapus MetaMask atau ganti laptop? Aset tidak ikut hilang.
            </p>
            <p className="text-[14px] text-[#475569] leading-relaxed">
              Selama kamu masih pegang 12 kata kuncinya, brankas di blockchain
              bisa dibuka lagi dari perangkat mana pun.
            </p>
          </div>
        </div>
      </motion.div>

      {/* 3 Crisp Roles */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4"
      >
        {WALLET_ROLES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="liquid-glass rounded-[20px] p-4 flex items-start gap-3"
            >
              <div className="h-9 w-9 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-[14.5px] font-extrabold text-[#0F172A] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-snug mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Just-in-Time Practice Terms (ONLY the 2 terms needed right before hands-on!) */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-center gap-3">
          <TestTube2
            className="w-4 h-4 text-[#0284C7] shrink-0"
            strokeWidth={1.6}
          />
          <p className="text-[13.5px] text-[#0F172A] leading-snug">
            <strong className="font-mono text-[#0284C7]">Testnet:</strong>{" "}
            Jaringan latihan gratis (Sepolia). Cara kerjanya 100% sama dengan
            jaringan asli.
          </p>
        </div>
        <div className="liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-center gap-3">
          <Droplets
            className="w-4 h-4 text-[#0284C7] shrink-0"
            strokeWidth={1.6}
          />
          <p className="text-[13.5px] text-[#0F172A] leading-snug">
            <strong className="font-mono text-[#0284C7]">Faucet:</strong> Keran
            saldo ETH mainan gratis supaya kamu bisa praktek transaksi tanpa
            keluar uang.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
