"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const STAGES = [
  {
    step: "01",
    name: "Transaksi dibuat",
    desc: "Pengguna mengirim instruksi (misal transfer ETH atau vote) dan menandatanganinya dengan kunci privat.",
  },
  {
    step: "02",
    name: "Diberi Hash",
    desc: "Data diubah oleh fungsi kriptografi (SHA-256 / Keccak) menjadi sidik jari unik sepanjang 64 karakter.",
  },
  {
    step: "03",
    name: "Dirangkai ke Blok",
    desc: "Tiap blok menyimpan Hash blok sebelumnya (Prev). Ubah satu huruf di masa lalu, seluruh rantai di depannya patah.",
  },
  {
    step: "04",
    name: "Konsensus Node",
    desc: "Mayoritas komputer jaringan (misal lewat Proof of Stake di Ethereum) menyepakati blok sah secara permanen.",
  },
] as const;

const CHAIN_PREVIEW = [
  { num: "#7412906", prev: "0x0000...a10f", data: "Transfer 0.5 ETH", hash: "0x8a1f...92c0" },
  { num: "#7412907", prev: "0x8a1f...92c0", data: "Vote BEM: +1", hash: "0x4e7b...31d4" },
  { num: "#7412908", prev: "0x4e7b...31d4", data: "Setor Kas 50rb", hash: "0x9c2a...7f18" },
] as const;

export function Ed05HowItWorksPipeline() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Bagaimana Data Masuk ke Blockchain?"
        lead="Empat tahapan ringkas yang membuat catatan di blockchain sulit dimanipulasi tanpa perlu satu admin pusat."
      />

      {/* Top: Connected Horizontal 4-Stage Pipeline */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-7 mb-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {STAGES.map((stage, idx) => (
            <div key={stage.step} className="relative">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-[12px] font-semibold text-[#0284C7] tabular-nums">
                  {stage.step}
                </span>
                <div className="h-[1px] flex-1 bg-[#0F172A]/12" />
                {idx < STAGES.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-3.5 h-3.5 text-[#0284C7]/60 shrink-0"
                    strokeWidth={1.75}
                  />
                )}
              </div>

              <h3 className="text-[16px] font-semibold text-[#0F172A] mb-1.5">
                {stage.name}
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-[1.55]">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom: Concrete Chained Block Anatomy Strip */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="rounded-[18px] bg-[#0F172A] px-5 py-4 text-[#E2E8F0]"
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
          <span className="font-mono text-[11.5px] text-[#94A3B8]">
            Contoh keterkaitan Hash antar blok (Prev = Hash blok sebelumnya)
          </span>
          <span className="font-mono text-[11.5px] text-[#38BDF8]">
            Rantai terkunci
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-[12px]">
          {CHAIN_PREVIEW.map((blk, i) => (
            <div
              key={blk.num}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3 space-y-1"
            >
              <div className="flex items-center justify-between text-white font-semibold">
                <span>Block {blk.num}</span>
                <span className="text-[11px] text-[#34D399]">Valid</span>
              </div>
              <div className="text-[#94A3B8] truncate">
                Prev:{" "}
                <span className={i > 0 ? "text-[#38BDF8]" : "text-[#94A3B8]"}>
                  {blk.prev}
                </span>
              </div>
              <div className="text-[#E2E8F0] truncate">Data: {blk.data}</div>
              <div className="text-[#38BDF8] truncate">Hash: {blk.hash}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
