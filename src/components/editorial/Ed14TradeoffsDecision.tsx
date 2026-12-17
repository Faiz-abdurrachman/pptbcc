"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

const CASES = [
  {
    id: "kasir",
    label: "Kasir Kantin / Toko",
    verdict: "Pakai Database Web2",
    isWeb3: false,
    reason: "Dikelola satu pemilik, butuh transaksi milidetik dan biaya nol rupiah.",
    bars: [
      { name: "Butuh kecepatan tinggi", score: 95 },
      { name: "Perlu edit / koreksi admin", score: 85 },
      { name: "Banyak pihak tidak saling percaya", score: 15 },
    ],
  },
  {
    id: "voting",
    label: "Voting BEM / Organisasi",
    verdict: "Cocok Blockchain / Web3",
    isWeb3: true,
    reason: "Banyak pihak berkepentingan; hasil suara harus transparan dan anti-manipulasi.",
    bars: [
      { name: "Butuh kecepatan tinggi", score: 35 },
      { name: "Perlu edit / koreksi admin", score: 5 },
      { name: "Banyak pihak tidak saling percaya", score: 95 },
    ],
  },
  {
    id: "catatan",
    label: "Rekam Medis / Data KTP",
    verdict: "Pakai Database Web2",
    isWeb3: false,
    reason: "Data pribadi rahasia tidak boleh ditaruh mentah di buku besar publik permanen.",
    bars: [
      { name: "Butuh kecepatan tinggi", score: 75 },
      { name: "Perlu privasi tertutup", score: 98 },
      { name: "Banyak pihak tidak saling percaya", score: 25 },
    ],
  },
  {
    id: "ijazah",
    label: "Verifikasi Ijazah & Donasi",
    verdict: "Cocok Blockchain / Web3",
    isWeb3: true,
    reason: "Bukti keaslian atau arus dana harus dapat diaudit publik kapan saja tanpa perantara.",
    bars: [
      { name: "Butuh kecepatan tinggi", score: 30 },
      { name: "Perlu edit / koreksi admin", score: 10 },
      { name: "Banyak pihak tidak saling percaya", score: 92 },
    ],
  },
] as const;

export function Ed14TradeoffsDecision() {
  const [activeId, setActiveId] = useState<string>(CASES[0].id);
  const current = CASES.find((c) => c.id === activeId) ?? CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 5 / Penilaian Teknis"
        title="Kapan pakai Web2, kapan pakai Blockchain?"
        lead="Uji empat kasus nyata di bawah. Engineer memilih alat sesuai masalahnya, bukan karena tren."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-7 space-y-6 mb-5"
      >
        {/* Case Selector */}
        <div className="flex flex-wrap gap-2">
          {CASES.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-xl px-3.5 py-2 text-[13.5px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0F172A] border-[#0F172A] text-white"
                    : "bg-white/80 border-[#0F172A]/12 text-[#334155] hover:border-[#0284C7]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Visual Verdict & 3-Factor Meter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2 border-t border-[#0F172A]/10">
          <div className="lg:col-span-5 space-y-2">
            <p className="font-mono text-[11.5px] text-[#64748B]">Rekomendasi arsitektur</p>
            <h3
              className={`text-[24px] font-semibold tracking-[-0.02em] ${
                current.isWeb3 ? "text-[#0284C7]" : "text-[#0F172A]"
              }`}
            >
              {current.verdict}
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.55]">
              {current.reason}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {current.bars.map((bar) => (
              <div key={bar.name} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11.5px]">
                  <span className="text-[#334155]">{bar.name}</span>
                  <span className="text-[#64748B] tabular-nums">{bar.score}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#0F172A]/8 overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${bar.score}%` }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className={`h-full rounded-full ${
                      current.isWeb3 ? "bg-[#0284C7]" : "bg-[#475569]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quiet 3-Limit Reminder Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-1">
        {[
          { k: "Kecepatan & biaya", v: "Database biasa selalu lebih cepat dan gratis" },
          { k: "Tanpa undo", v: "Salah alamat atau hilang kunci bersifat permanen" },
          { k: "Data publik", v: "Jangan simpan data pribadi mentah di blockchain" },
        ].map((item) => (
          <div key={item.k} className="pt-2.5 border-t border-[#0F172A]/12">
            <p className="font-mono text-[11.5px] text-[#64748B] mb-0.5">{item.k}</p>
            <p className="text-[13.5px] text-[#334155]">{item.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
