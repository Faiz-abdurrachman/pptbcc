"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Vote,
  Blocks,
  ExternalLink,
  CheckCircle2,
  Circle,
  Compass,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const EXPLORE_SITES = [
  {
    id: "snapshot",
    badge: "MISI 01",
    domain: "snapshot.org",
    url: "https://snapshot.org/",
    title: "Voting Organisasi Web3",
    desc: "Buka salah satu voting komunitas. Cek pojok kanan atas: tidak ada Login Google, adanya cuma Connect Wallet.",
    cta: "Buka snapshot.org",
    icon: Vote,
  },
  {
    id: "etherscan",
    badge: "MISI 02",
    domain: "sepolia.etherscan.io",
    url: "https://sepolia.etherscan.io/",
    title: "Buku Kas Publik 24/7",
    desc: "Lihat daftar Latest Blocks yang terus bertambah tiap 12 detik secara terbuka. Siapa saja bisa mengecek tanpa login.",
    cta: "Buka Sepolia Etherscan",
    icon: Blocks,
  },
] as const;

const DISCOVERIES = [
  { id: "no-email", label: "Tidak ada tombol Daftar Email / Password" },
  { id: "public-data", label: "Data publik terbuka bisa dicek siapa saja" },
  { id: "wallet-entry", label: "Satu tombol pintu masuk: Connect Wallet" },
] as const;

export function SlideLab01ExploreWeb3() {
  const [checked, setChecked] = useState<string[]>([]);

  const toggleCheck = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Praktek 01 / 5 Menit"
        title="Intip Aplikasi Web3 Asli di Browser"
        subtitle="Buka langsung di laptop atau HP sekarang. Tanpa daftar akun atau login email."
        rightSlot={
          <span className="liquid-glass-azure rounded-full px-3.5 py-2 font-mono text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>Coba Bareng</span>
          </span>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        {EXPLORE_SITES.map((site, idx) => {
          const Icon = site.icon;
          return (
            <motion.div
              key={site.id}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className={`rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                idx === 0 ? "liquid-glass-azure" : "liquid-glass"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0284C7] text-white">
                    {site.badge}
                  </span>
                  <div className="h-10 w-10 rounded-2xl bg-white/85 border border-white flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
                  </div>
                </div>

                <p className="font-mono text-xs font-semibold text-[#0284C7] mb-1">
                  {site.domain}
                </p>
                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0F172A] leading-snug mb-2.5">
                  {site.title}
                </h3>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {site.desc}
                </p>
              </div>

              <motion.a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className="glass-interactive inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-3 text-sm font-bold shadow-[0_12px_24px_-8px_rgba(2,132,199,0.45)]"
              >
                <span>{site.cta}</span>
                <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
              </motion.a>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Class Discovery Checklist */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[22px] p-4 sm:px-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
            Klik kalau sudah kalian lihat sendiri di layar:
          </span>
          <span
            className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
              checked.length === DISCOVERIES.length
                ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]"
                : "bg-white/80 text-[#0284C7] border border-white"
            }`}
          >
            {checked.length} / {DISCOVERIES.length}{" "}
            {checked.length === DISCOVERIES.length ? "Terbukti!" : "Dicek"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {DISCOVERIES.map((item) => {
            const done = checked.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                whileTap={{ scale: 0.98 }}
                transition={AGAR_SPRING}
                className={`rounded-[16px] px-3.5 py-2.5 text-left inline-flex items-center gap-2.5 text-[13.5px] font-semibold cursor-pointer transition-colors border ${
                  done
                    ? "bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]"
                    : "bg-white/75 border-white text-[#0F172A] hover:border-[#7DD3FC]"
                }`}
              >
                {done ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[#059669] shrink-0"
                    strokeWidth={2}
                  />
                ) : (
                  <Circle
                    className="w-4 h-4 text-[#94A3B8] shrink-0"
                    strokeWidth={1.75}
                  />
                )}
                <span className="leading-snug">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
