"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

const ACTIONS = [
  {
    id: "transfer",
    label: "Transfer ETH",
    gasUnits: 21000,
    percent: 16,
    note: "Pindah saldo biasa, komputasi paling ringan.",
  },
  {
    id: "vote",
    label: "Voting / Token",
    gasUnits: 65000,
    percent: 44,
    note: "Memanggil fungsi Smart Contract dan memperbarui state.",
  },
  {
    id: "deploy",
    label: "Deploy Kontrak",
    gasUnits: 350000,
    percent: 94,
    note: "Menulis seluruh bytecode program ke jaringan.",
  },
] as const;

export function Ed11GasFeeMeter() {
  const [selectedId, setSelectedId] = useState<string>(ACTIONS[0].id);
  const [gwei, setGwei] = useState<number>(12);

  const current = ACTIONS.find((a) => a.id === selectedId) ?? ACTIONS[0];
  const feeEth = ((current.gasUnits * gwei) / 1e9).toFixed(6);

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Gas Fee: Biaya Komputasi Jaringan"
        lead="Upah validator sekaligus rem anti-spam. Coba ganti aksi dan geser kepadatan jaringan."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-7 mb-5 space-y-6"
      >
        {/* Row 1: Action Selector + Traffic Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="font-mono text-[11.5px] text-[#64748B]">
              1. Pilih aksi transaksi
            </p>
            <div className="flex flex-wrap gap-2">
              {ACTIONS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-xl px-3.5 py-2 text-[13.5px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0284C7] border-[#0284C7] text-white"
                        : "bg-white/80 border-[#0F172A]/12 text-[#334155] hover:border-[#0284C7]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center justify-between font-mono text-[11.5px]">
              <span className="text-[#64748B]">2. Kepadatan jaringan</span>
              <span className="text-[#0284C7] font-semibold tabular-nums">
                {gwei} Gwei ({gwei <= 10 ? "Sepi" : gwei <= 25 ? "Normal" : "Ramai"})
              </span>
            </div>
            <input
              type="range"
              aria-label="Kepadatan jaringan dalam Gwei"
              min={5}
              max={45}
              step={1}
              value={gwei}
              onChange={(e) => setGwei(Number(e.target.value))}
              className="w-full accent-[#0284C7] cursor-pointer"
            />
          </div>
        </div>

        {/* Row 2: Precision Bar + Real Formula Readout */}
        <div className="rounded-[16px] bg-white/80 border border-[#0F172A]/10 p-4 sm:p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between font-mono text-[12px]">
              <span className="text-[#475569]">{current.note}</span>
              <span className="text-[#0F172A] font-semibold tabular-nums shrink-0">
                {current.gasUnits.toLocaleString("id-ID")} gas
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#0F172A]/8 overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${current.percent}%` }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="h-full rounded-full bg-[#0284C7]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#0F172A]/8 flex flex-wrap items-baseline justify-between gap-3 font-mono">
            <span className="text-[12px] text-[#64748B] tabular-nums">
              {current.gasUnits.toLocaleString("id-ID")} gas × {gwei} Gwei
            </span>
            <span className="text-[22px] font-semibold text-[#0284C7] tabular-nums">
              = {feeEth} ETH
            </span>
          </div>
        </div>
      </motion.div>

      {/* Compact 3-Column Bottom Key Takeaways */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-1">
        {[
          { k: "Upah validator", v: "Menjaga ribuan komputer jaringan aktif 24/7" },
          { k: "Rem anti-spam", v: "Menghentikan serangan infinite loop otomatis" },
          { k: "Padanan Web2", v: "Biaya cloud server, dibayar pengirim per transaksi" },
        ].map((item) => (
          <div key={item.k} className="pt-2.5 border-t border-[#0F172A]/12">
            <p className="font-mono text-[11.5px] text-[#0284C7] mb-0.5">{item.k}</p>
            <p className="text-[13.5px] text-[#475569]">{item.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
