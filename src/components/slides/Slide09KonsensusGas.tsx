"use client";

import React from "react";
import { motion } from "framer-motion";
import { Network, Zap, ShieldCheck, Fuel } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide09KonsensusGas() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Kunci Mesin 03"
        title="Siapa yang Boleh Mencatat Blok?"
        subtitle="Ribuan komputer sepakat tanpa bos lewat konsensus dan ongkos anti-spam."
      />

      <div className="space-y-4">
        {/* Top Row: Node = 50 Buku Kas Identik */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[24px] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
        >
          <div className="lg:col-span-5 flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
              <Network className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
            </div>
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block">
                Jaringan Node
              </span>
              <h3 className="text-[17px] font-extrabold text-[#0F172A]">
                50 Mahasiswa Pegang Buku Kas Identik
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-snug mt-0.5">
                Satu buku dicurangi diam-diam, 49 buku lainnya langsung menolak.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 420 62"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi 5 buku kas Node: 4 salinan identik berwarna hijau, 1 salinan yang diedit berwarna merah dan ditolak"
            >
              {[
                { x: 6, label: "Node #1", ok: true },
                { x: 90, label: "Node #2", ok: true },
                { x: 174, label: "Diedit!", ok: false },
                { x: 258, label: "Node #4", ok: true },
                { x: 342, label: "Node #50", ok: true },
              ].map((n) => (
                <g key={n.label}>
                  <rect
                    x={n.x}
                    y="6"
                    width="72"
                    height="50"
                    rx="12"
                    fill={n.ok ? "#ECFDF5" : "#FFF1F2"}
                    stroke={n.ok ? "#059669" : "#E11D48"}
                    strokeWidth="1.6"
                  />
                  <text
                    x={n.x + 36}
                    y="27"
                    textAnchor="middle"
                    fill={n.ok ? "#059669" : "#E11D48"}
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x + 36}
                    y="44"
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {n.ok ? "SAMA" : "DITOLAK"}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Middle Row: PoW vs PoS Clean Contrast (Taught ONCE, Zero Duplication) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Proof of Work */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#0F172A]" strokeWidth={1.7} />
                  <h3 className="text-[19px] font-extrabold text-[#0F172A]">
                    Proof of Work (PoW)
                  </h3>
                </div>
                <span className="font-mono text-[10.5px] font-bold text-[#475569] bg-white/85 border border-[#CBD5E1] px-2.5 py-0.5 rounded-full">
                  BITCOIN
                </span>
              </div>

              <p className="text-[14.5px] text-[#475569] leading-relaxed">
                Seperti <strong className="text-[#0F172A]">lomba cepat tebak angka</strong>.
                Miner adu daya komputasi mencari Nonce agar berhak mencatat blok
                baru.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#0F172A]/[0.08] font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase text-[#64748B] block">
                  Jaminan Kejujuran
                </span>
                <span className="font-bold text-[#0F172A]">
                  Listrik &amp; Hardware
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#64748B] block">
                  Efisiensi Energi
                </span>
                <span className="font-bold text-[#E11D48]">Sangat Boros</span>
              </div>
            </div>
          </motion.div>

          {/* Proof of Stake */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="liquid-glass-azure rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-[#0284C7]"
                    strokeWidth={1.7}
                  />
                  <h3 className="text-[19px] font-extrabold text-[#0F172A]">
                    Proof of Stake (PoS)
                  </h3>
                </div>
                <span className="font-mono text-[10.5px] font-bold text-white bg-[#0284C7] px-2.5 py-0.5 rounded-full">
                  ETHEREUM
                </span>
              </div>

              <p className="text-[14.5px] text-[#0F172A] leading-relaxed font-medium">
                Seperti <strong>setor KTM + uang jaminan</strong> (Staking).
                Validator jujur dapat honor; kalau curang, jaminannya langsung
                disita (<strong>Slashing</strong>).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#0284C7]/20 font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase text-[#0284C7] block">
                  Jaminan Kejujuran
                </span>
                <span className="font-bold text-[#0F172A]">
                  Aset Staking &amp; Slashing
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#0284C7] block">
                  Efisiensi Energi
                </span>
                <span className="font-bold text-[#059669]">
                  ~99% Lebih Hemat
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Gas Fee (Explained ONCE Clearly) */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-elevated rounded-[20px] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-l-[#0284C7]"
        >
          <div className="flex items-start sm:items-center gap-3">
            <Fuel
              className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
              strokeWidth={1.6}
            />
            <p className="text-[14.5px] text-[#0F172A] leading-snug">
              <strong className="text-[#0284C7]">Gas Fee:</strong> Seperti tarif
              ojol saat jam sibuk. Murni upah validator sekaligus rem anti-spam
              supaya jaringan tidak macet oleh <em>infinite loop</em>.
            </p>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
            Anti-Spam
          </span>
        </motion.div>
      </div>
    </div>
  );
}
