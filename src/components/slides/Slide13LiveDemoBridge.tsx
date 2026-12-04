"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Hash,
  Box,
  Link2,
  Network,
  CheckCircle2,
  AlertOctagon,
  MonitorPlay,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const DEMO_STAGES = [
  {
    step: "01",
    tab: "Hash",
    duration: "2-3m",
    takeaway: "Sidik Jari Digital",
    detail: "Ubah 1 spasi pada 'Halo Maba 2026', seluruh kode sidik jari langsung berubah.",
    icon: Hash,
  },
  {
    step: "02",
    tab: "Block",
    duration: "3-4m",
    takeaway: "Tebak Nonce (0000)",
    detail: "Klik Mine biar komputer menebak angka acak (Nonce) sampai hash diawali 0000.",
    icon: Box,
  },
  {
    step: "03",
    tab: "Blockchain",
    duration: "3-4m",
    takeaway: "Rantai Blok & Efek Domino",
    detail: "Tiap blok nyimpan kode blok sebelumnya (Prev). Ubah Block #2, blok setelahnya ikut merah.",
    icon: Link2,
  },
  {
    step: "04",
    tab: "Distributed",
    duration: "2-3m",
    takeaway: "Cek 3 Komputer (51% Attack)",
    detail: "Komputer Peer B yang curang langsung ditolak mayoritas Peer A dan Peer C.",
    icon: Network,
  },
] as const;

export function Slide13LiveDemoBridge() {
  const [tampered, setTampered] = useState(false);

  const previewBlocks = [
    { id: "#1", label: "Genesis (Blok #1)", prev: "00000000", hash: "0000a91f", valid: true },
    {
      id: "#2",
      label: tampered ? "Kas: 50jt (Diedit)" : "Kas: 50rb",
      prev: "0000a91f",
      hash: tampered ? "9c4e18b2" : "0000c42e",
      valid: !tampered,
    },
    {
      id: "#3",
      label: "Data Lanjutan",
      prev: tampered ? "9c4e18b2" : "0000c42e",
      hash: tampered ? "f10d8a74" : "00007b11",
      valid: !tampered,
    },
  ];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Live Demo"
        title="Anders Brownworth Simulator"
        subtitle="Buktikan di layar bagaimana Nonce, Prev Hash, dan mayoritas Node mengunci data."
        rightSlot={
          <motion.a
            href="https://andersbrownworth.com/blockchain/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AGAR_SPRING}
            className="glass-interactive inline-flex items-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-2.5 text-sm font-semibold shadow-[0_12px_26px_-8px_rgba(2,132,199,0.5)]"
          >
            <MonitorPlay className="w-4 h-4" strokeWidth={1.5} />
            <span>Buka Simulator</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
          </motion.a>
        }
      />

      {/* 4-Stage Mission Strip */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-4 sm:p-5 mb-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DEMO_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="liquid-glass-subtle rounded-[20px] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-extrabold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-2.5 py-0.5 rounded-full">
                      {stage.step} / {stage.tab}
                    </span>
                    <span className="font-mono text-[11px] text-[#475569]">
                      {stage.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon
                      className="w-4 h-4 text-[#0284C7] shrink-0"
                      strokeWidth={1.5}
                    />
                    <h3 className="text-[15px] font-extrabold text-[#0F172A] leading-snug">
                      {stage.takeaway}
                    </h3>
                  </div>

                  <p className="text-[13.5px] text-[#475569] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Interactive Mini Domino Preview (Emerald Valid vs Coral Tampered) */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[24px] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#475569] block">
              Pratinjau Efek Domino (Tab Blockchain)
            </span>
            <p className="text-[14px] text-[#0F172A] font-semibold">
              Lihat dampak mengubah 1 data lama di Block #2 terhadap rantai berikutnya:
            </p>
          </div>

          <motion.button
            type="button"
            onClick={() => setTampered((v) => !v)}
            whileTap={{ scale: 0.97 }}
            transition={AGAR_SPRING}
            className={`rounded-full px-4 py-2 font-mono text-xs font-bold cursor-pointer transition-colors ${
              tampered
                ? "bg-[#059669] text-white shadow-sm"
                : "bg-[#E11D48] text-white shadow-sm"
            }`}
          >
            {tampered ? "Pulihkan Data Asli (Hijau)" : "Ubah Block #2 (Efek Domino)"}
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {previewBlocks.map((block) => (
            <motion.div
              key={block.id}
              layout
              transition={AGAR_SPRING}
              className={`rounded-[18px] p-3.5 transition-colors ${
                block.valid ? "liquid-glass-emerald" : "liquid-glass-coral"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-extrabold text-[#0F172A]">
                  Block {block.id}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase ${
                    block.valid ? "text-[#059669]" : "text-[#E11D48]"
                  }`}
                >
                  {block.valid ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Valid
                    </>
                  ) : (
                    <>
                      <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Rusak
                    </>
                  )}
                </span>
              </div>

              <div className="space-y-1 font-mono text-[11px]">
                <div className="text-[#0F172A] font-semibold truncate">
                  Data: {block.label}
                </div>
                <div className="text-[#475569]">Prev: {block.prev}...</div>
                <div
                  className={`font-bold ${
                    block.valid ? "text-[#059669]" : "text-[#E11D48]"
                  }`}
                >
                  Hash: {block.hash}...
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
