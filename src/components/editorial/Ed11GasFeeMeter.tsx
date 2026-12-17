"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

const ACTIONS = [
  {
    id: "transfer",
    label: "Transfer ETH biasa",
    gas: "21.000 gas",
    percent: 18,
    tier: "Ringan",
    reason: "Hanya memindahkan angka saldo dari satu alamat ke alamat lain tanpa logika program rumit.",
    web2Note: "Setara 1 baris query UPDATE saldo di database.",
  },
  {
    id: "vote",
    label: "Kirim Token / Voting",
    gas: "~65.000 gas",
    percent: 45,
    tier: "Menengah",
    reason: "Memanggil fungsi Smart Contract, memeriksa syarat require(), lalu mengubah variabel state.",
    web2Note: "Setara panggilan REST API dengan validasi bisnis dan pencatatan log.",
  },
  {
    id: "deploy",
    label: "Deploy Smart Contract",
    gas: "~350.000+ gas",
    percent: 92,
    tier: "Tinggi",
    reason: "Menyimpan seluruh bytecode program permanen ke dalam storage ribuan Node di jaringan.",
    web2Note: "Setara deploy microservice baru beserta inisialisasi tabel database.",
  },
] as const;

export function Ed11GasFeeMeter() {
  const [selectedId, setSelectedId] = useState<string>(ACTIONS[0].id);
  const current = ACTIONS.find((a) => a.id === selectedId) ?? ACTIONS[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Gas Fee: Biaya Komputasi Jaringan"
        lead="Ongkos komputasi dalam koin asli jaringan (misal ETH) untuk membayar validator yang memproses transaksi sekaligus mencegah spam."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left 7 Cols: Interactive Compute Meter */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[22px] p-6 sm:p-7 space-y-6"
        >
          <div>
            <p className="font-mono text-[12px] text-[#64748B] mb-3">
              Pilih jenis aksi untuk melihat beban komputasinya
            </p>
            <div className="flex flex-wrap gap-2">
              {ACTIONS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-xl px-3.5 py-2 text-[13.5px] font-medium border transition-colors duration-150 cursor-pointer ${
                      active
                        ? "bg-[#0284C7] border-[#0284C7] text-white"
                        : "bg-white/75 border-[#0F172A]/12 text-[#334155] hover:border-[#0284C7]/50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Compute Bar */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[15px] font-semibold text-[#0F172A]">
                Beban eksekusi: {current.tier}
              </span>
              <span className="font-mono text-[20px] font-semibold text-[#0284C7] tabular-nums">
                {current.gas}
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-[#0F172A]/8 overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${current.percent}%` }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="h-full rounded-full bg-[#0284C7]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#0F172A]/10 space-y-2">
            <p className="text-[14.5px] text-[#0F172A] leading-[1.55]">
              {current.reason}
            </p>
            <p className="font-mono text-[12px] text-[#64748B]">
              Padanan Web2: {current.web2Note}
            </p>
          </div>
        </motion.div>

        {/* Right 5 Cols: Why Gas Fee Exists + Web2 Parallel */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-5 divide-y divide-[#0F172A]/10"
        >
          <div className="pb-4">
            <p className="font-mono text-[12px] text-[#0284C7] font-medium mb-1">
              01 / Insentif jaringan
            </p>
            <p className="text-[14.5px] text-[#475569] leading-[1.55]">
              Bukan pajak untuk pemilik blockchain karena tidak ada pemiliknya.
              Biaya ini menjadi upah komputer validator agar jaringan menyala 24/7.
            </p>
          </div>

          <div className="py-4">
            <p className="font-mono text-[12px] text-[#0284C7] font-medium mb-1">
              02 / Rem pencegah spam
            </p>
            <p className="text-[14.5px] text-[#475569] leading-[1.55]">
              Jika gratis total, pelaku iseng bisa menjalankan{" "}
              <span className="font-mono text-[13px] text-[#0F172A]">infinite loop</span>{" "}
              untuk melumpuhkan seluruh jaringan. Dengan Gas, eksekusi berhenti saat biaya habis.
            </p>
          </div>

          <div className="pt-4">
            <p className="font-mono text-[12px] text-[#64748B] font-medium mb-1">
              Beda pembayar dengan Web2
            </p>
            <p className="text-[14.5px] text-[#0F172A] leading-[1.55]">
              Di Web2 biaya server cloud (AWS/Vercel) dibayar perusahaan. Di Web3,
              biaya komputasi dibayar langsung per transaksi oleh pengirimnya.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
