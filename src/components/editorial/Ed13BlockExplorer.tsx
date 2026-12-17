"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const TX_FIELDS = [
  {
    id: "hash",
    label: "Transaction Hash",
    value: "0x9f4a8c2e71b0d53e18a49c01f74b...a81c",
    title: "Nomor resi unik transaksi (Tx Hash)",
    meaning: "Kode 64 karakter hasil hashing kriptografi. Satu huruf berubah, seluruh kode berubah.",
    web2: "Padanan Web2: ID transaksi unik atau nomor resi pengiriman.",
  },
  {
    id: "status",
    label: "Status",
    value: "Success",
    statusTone: true,
    title: "Status verifikasi jaringan",
    meaning: "Menandakan transaksi sudah lolos validasi mayoritas Node dan tercatat permanen.",
    web2: "Padanan Web2: HTTP 200 OK + commit database berhasil.",
  },
  {
    id: "block",
    label: "Block",
    value: "7412908",
    title: "Nomor blok tempat transaksi dikunci",
    meaning: "Menunjukkan posisi halaman buku besar tempat transaksi digabungkan ke rantai blok.",
    web2: "Padanan Web2: Nomor batch / versi snapshot log database.",
  },
  {
    id: "fromto",
    label: "From -> To",
    value: "0x71C7...976F  ->  0x3A9f...11B0",
    title: "Alamat pengirim dan penerima",
    meaning: "Terbuka publik (pseudonim). Siapa pun dapat mengklik alamat ini untuk melihat riwayatnya.",
    web2: "Padanan Web2: Nomor rekening pengirim dan penerima pada mutasi.",
  },
  {
    id: "fee",
    label: "Transaction Fee",
    value: "0.000042 SepoliaETH",
    title: "Bukti nyata Gas Fee",
    meaning: "Ongkos komputasi yang dibayarkan pengirim kepada validator untuk memproses transaksi ini.",
    web2: "Padanan Web2: Biaya pemrosesan server / admin transfer.",
  },
] as const;

export function Ed13BlockExplorer() {
  const [activeId, setActiveId] = useState<string>(TX_FIELDS[0].id);
  const current = TX_FIELDS.find((f) => f.id === activeId) ?? TX_FIELDS[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Tx Hash dan Block Explorer"
        lead="Block Explorer (seperti Etherscan) adalah mesin pencari publik untuk memeriksa transaksi, saldo alamat, dan kode Smart Contract secara langsung."
        rightSlot={
          <a
            href="https://sepolia.etherscan.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#0284C7] hover:text-[#0369A1] transition-colors"
          >
            <span>sepolia.etherscan.io</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Realistic Etherscan Data Table */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[22px] overflow-hidden"
        >
          <div className="px-5 py-3 border-b border-[#0F172A]/10 bg-white/45 flex items-center justify-between font-mono text-[11.5px]">
            <span className="text-[#0F172A] font-medium">
              Transaction Details / Sepolia Testnet
            </span>
            <span className="text-[#64748B]">Klik baris untuk membaca arti</span>
          </div>

          <div className="divide-y divide-[#0F172A]/8">
            {TX_FIELDS.map((field) => {
              const active = field.id === activeId;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => setActiveId(field.id)}
                  className={`w-full text-left px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-baseline cursor-pointer transition-colors duration-150 ${
                    active
                      ? "bg-[#E0F2FE]/70"
                      : "hover:bg-white/45"
                  }`}
                >
                  <span
                    className={`sm:col-span-4 font-mono text-[12px] ${
                      active ? "text-[#0284C7] font-semibold" : "text-[#64748B]"
                    }`}
                  >
                    {field.label}
                  </span>
                  <span
                    className={`sm:col-span-8 font-mono text-[12.5px] truncate tabular-nums ${
                      "statusTone" in field && field.statusTone
                        ? "text-[#059669] font-semibold"
                        : "text-[#0F172A] font-medium"
                    }`}
                  >
                    {field.value}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Right 5 Cols: Focused Explanation Panel */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[22px] p-6 flex flex-col justify-between gap-5"
        >
          <div>
            <p className="font-mono text-[12px] text-[#0284C7] font-medium mb-2">
              {current.label}
            </p>
            <h3 className="text-[20px] font-semibold text-[#0F172A] leading-snug mb-3">
              {current.title}
            </h3>
            <p className="text-[15px] text-[#334155] leading-[1.6]">
              {current.meaning}
            </p>
          </div>

          <div className="pt-4 border-t border-[#0F172A]/10">
            <p className="font-mono text-[12px] text-[#475569] leading-[1.5]">
              {current.web2}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
