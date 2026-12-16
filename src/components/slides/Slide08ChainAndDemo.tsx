"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Box,
  Link2,
  Unlink,
  Network,
  CheckCircle2,
  AlertOctagon,
  MonitorPlay,
  Pickaxe,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type ChainState = "clean" | "tampered" | "remined2";

const DEMO_STEPS = [
  {
    step: "01",
    tab: "Block",
    title: "Tebak Nonce (0000)",
    detail: "Klik Mine agar komputer menebak angka Nonce sampai hash diawali 0000.",
    icon: Box,
  },
  {
    step: "02",
    tab: "Blockchain",
    title: "Rantai & Efek Domino",
    detail: "Ubah data di Block #2, lihat Block #3 sampai #5 ikut rusak beruntun.",
    icon: Link2,
  },
  {
    step: "03",
    tab: "Distributed",
    title: "Hacker vs Mayoritas Node",
    detail: "Peer B yang di-mine ulang tetap ditolak karena hash-nya beda dari Peer A dan C.",
    icon: Network,
  },
] as const;

export function Slide08ChainAndDemo() {
  const [chainState, setChainState] = useState<ChainState>("clean");

  const blocks = [
    {
      id: "#1",
      nonce: "11316",
      data: "Genesis: Kas Awal 0",
      prev: "00000000",
      hash: "0000a91f",
      valid: true,
    },
    {
      id: "#2",
      nonce: chainState === "remined2" ? "74821" : "35230",
      data: chainState === "clean" ? "Kas: Budi 50rb" : "Kas: Budi 50jt (!)",
      prev: "0000a91f",
      hash:
        chainState === "clean"
          ? "0000c42e"
          : chainState === "tampered"
            ? "9c4e18b2"
            : "0000f8a1",
      valid: chainState !== "tampered",
    },
    {
      id: "#3",
      nonce: "12937",
      data: "Kas: Sari 50rb",
      prev:
        chainState === "clean"
          ? "0000c42e"
          : chainState === "tampered"
            ? "9c4e18b2"
            : "0000f8a1",
      hash:
        chainState === "clean"
          ? "00007b11"
          : chainState === "tampered"
            ? "f10d8a74"
            : "e4b902c3",
      valid: chainState === "clean",
    },
  ];

  const statusNote =
    chainState === "clean"
      ? "Semua blok saling mengunci. Prev Block #3 cocok dengan Hash Block #2 (0000c42e)."
      : chainState === "tampered"
        ? "Block #2 diedit jadi 50jt -> Hash berubah (tidak diawali 0000) -> Block #3 ikut merah!"
        : "Walau Block #2 di-Mine ulang jadi hijau (0000f8a1), Block #3 TETAP MERAH karena Prev-nya berubah!";

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Kunci Mesin 02"
        title="Rantai Blok & Efek Domino"
        subtitle="Tiap blok menyimpan hash blok sebelumnya. Ubah masa lalu, seluruh rantai di depannya langsung putus."
        rightSlot={
          <motion.a
            href="https://andersbrownworth.com/blockchain/block"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AGAR_SPRING}
            className="glass-interactive inline-flex items-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-2.5 text-sm font-semibold shadow-[0_12px_26px_-8px_rgba(2,132,199,0.5)]"
          >
            <MonitorPlay className="w-4 h-4" strokeWidth={1.6} />
            <span>Buka Simulator Live</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
          </motion.a>
        }
      />

      {/* Interactive 3-State Mini-Chain Simulator (Clean -> Edit -> Re-mine #2) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              onClick={() => setChainState("tampered")}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`rounded-full px-4 py-2 font-mono text-xs font-bold cursor-pointer transition-colors ${
                chainState === "tampered"
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "liquid-pill text-[#E11D48] border-[#FDA4AF] hover:bg-[#FFF1F2]"
              }`}
            >
              1. Edit Block #2 (50jt)
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setChainState("remined2")}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-bold cursor-pointer transition-colors ${
                chainState === "remined2"
                  ? "bg-[#0284C7] text-white shadow-sm"
                  : "liquid-pill text-[#0284C7] hover:border-[#7DD3FC]"
              }`}
            >
              <Pickaxe className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>2. Mine Ulang Block #2</span>
            </motion.button>

            {chainState !== "clean" && (
              <motion.button
                type="button"
                onClick={() => setChainState("clean")}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 font-mono text-xs font-semibold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Reset</span>
              </motion.button>
            )}
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#475569]">
            Syarat blok sah: Hash diawali <strong className="text-[#059669]">0000</strong>
          </span>
        </div>

        {/* 3 Chained Blocks */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-2">
          {blocks.map((block, idx) => {
            const linkBroken = chainState !== "clean" && idx === 1;
            return (
              <React.Fragment key={block.id}>
                <motion.div
                  layout
                  transition={AGAR_SPRING}
                  className={`flex-1 rounded-[20px] p-4 transition-colors ${
                    block.valid ? "liquid-glass-emerald" : "liquid-glass-coral"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-extrabold text-[#0F172A]">
                      Block {block.id}{" "}
                      <span className="font-medium text-[#64748B]">
                        (Nonce: {block.nonce})
                      </span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase ${
                        block.valid ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      {block.valid ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Valid
                        </>
                      ) : (
                        <>
                          <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Rusak
                        </>
                      )}
                    </span>
                  </div>

                  <div className="space-y-1 font-mono text-[11.5px]">
                    <div className="text-[#0F172A] font-bold truncate">
                      Data: {block.data}
                    </div>
                    <div className="text-[#475569]">Prev: {block.prev}...</div>
                    <div
                      className={`font-extrabold ${
                        block.valid ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      Hash: {block.hash}...
                    </div>
                  </div>
                </motion.div>

                {idx < blocks.length - 1 && (
                  <div className="flex sm:flex-col items-center justify-center shrink-0 px-0.5 py-0.5">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center border ${
                        linkBroken
                          ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#E11D48]"
                          : "bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]"
                      }`}
                    >
                      {linkBroken ? (
                        <Unlink className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Link2 className="w-4 h-4" strokeWidth={1.75} />
                      )}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dynamic Causal Caption */}
        <p
          className={`text-[14px] font-semibold px-1 ${
            chainState === "clean" ? "text-[#059669]" : "text-[#E11D48]"
          }`}
        >
          {statusNote}
        </p>
      </motion.div>

      {/* 3-Step Anders Brownworth Demo Guide (Skip Hash since Slide 7 already proved it!) */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        {DEMO_STEPS.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={s.step} className="relative flex items-stretch">
              <div className="flex-1 liquid-glass-subtle rounded-[20px] p-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-extrabold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-2.5 py-0.5 rounded-full">
                    {s.step} / {s.tab}
                  </span>
                  <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
                </div>
                <h3 className="text-[15px] font-extrabold text-[#0F172A] mt-0.5">
                  {s.title}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-snug">
                  {s.detail}
                </p>
              </div>
              {idx < DEMO_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#0284C7]/60"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </div>
              )}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
