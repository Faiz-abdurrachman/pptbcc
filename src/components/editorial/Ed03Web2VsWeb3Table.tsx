"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

type Mode = "web2" | "web3";

const COMPARE_SPEC = [
  { key: "Server", web2: "Terpusat (AWS / MySQL)", web3: "Terdistribusi (Node Blockchain)" },
  { key: "Identitas", web2: "Email & Password platform", web3: "Kunci kriptografi (Wallet)" },
  { key: "Hak ubah", web2: "Admin bebas edit/hapus (CRUD)", web3: "Hanya tambah (Append-Only)" },
  { key: "Transaksi", web2: "Via perantara bank / e-wallet", web3: "Langsung peer-to-peer" },
] as const;

export function Ed03Web2VsWeb3Table() {
  const [mode, setMode] = useState<Mode>("web3");
  const isWeb3 = mode === "web3";

  const nodes = isWeb3
    ? [
        { step: "01", title: "Browser", sub: "Klik kirim aset" },
        { step: "02", title: "Sign Wallet", sub: "Tanda tangan kunci" },
        { step: "03", title: "Smart Contract", sub: "Eksekusi otomatis" },
        { step: "04", title: "Jaringan Node", sub: "Tercatat permanen" },
      ]
    : [
        { step: "01", title: "Browser", sub: "Klik kirim dana" },
        { step: "02", title: "Server Aplikasi", sub: "Cek sesi login" },
        { step: "03", title: "Database Admin", sub: "Update saldo internal" },
        { step: "04", title: "Perantara Bank", sub: "Proses kliring" },
      ];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 1 / Peta Besar"
        title="Web2 vs Web3: beda jalur kerjanya"
        lead="Bandingkan jalur eksekusi sebuah transaksi di internet biasa dengan jaringan terbuka."
        rightSlot={
          <div className="inline-flex rounded-xl bg-white/75 border border-[#0F172A]/12 p-1">
            {(["web2", "web3"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                  mode === m
                    ? "bg-[#0284C7] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {m === "web2" ? "Jalur Web2" : "Jalur Web3"}
              </button>
            ))}
          </div>
        }
      />

      {/* Interactive Request-Path Schematic */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6 mb-5"
      >
        <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-[#0F172A]/10 font-mono text-[12px]">
          <span className={isWeb3 ? "text-[#0284C7] font-medium" : "text-[#475569]"}>
            {isWeb3
              ? "Arsitektur Web3 / Tanpa perantara pusat"
              : "Arsitektur Web2 / Bergantung pada server perusahaan"}
          </span>
          <span className="text-[#64748B]">Alur 4 tahap</span>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-4 gap-3.5">
          {nodes.map((node, idx) => (
            <motion.div
              key={`${mode}-${node.step}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.05, ease: EDITORIAL_EASE }}
              className={`rounded-2xl px-4 py-4 border ${
                isWeb3 && idx >= 2
                  ? "bg-[#0F172A] border-[#0F172A] text-white"
                  : "bg-white/85 border-[#0F172A]/10 text-[#0F172A]"
              }`}
            >
              <span
                className={`font-mono text-[11px] block mb-2 ${
                  isWeb3 && idx >= 2 ? "text-[#38BDF8]" : "text-[#0284C7]"
                }`}
              >
                {node.step}
              </span>
              <p className="text-[15.5px] font-semibold leading-snug">{node.title}</p>
              <p
                className={`text-[12.5px] mt-1 ${
                  isWeb3 && idx >= 2 ? "text-[#94A3B8]" : "text-[#64748B]"
                }`}
              >
                {node.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Ultra-Compact 4-Column Comparison Strip */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-1"
      >
        {COMPARE_SPEC.map((item) => (
          <div key={item.key} className="pt-3 border-t border-[#0F172A]/12">
            <p className="font-mono text-[11.5px] text-[#64748B] mb-1">{item.key}</p>
            <p
              className={`text-[13.5px] font-medium leading-snug ${
                isWeb3 ? "text-[#0284C7]" : "text-[#0F172A]"
              }`}
            >
              {isWeb3 ? item.web3 : item.web2}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
