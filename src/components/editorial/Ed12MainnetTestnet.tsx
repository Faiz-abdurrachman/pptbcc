"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const ENVIRONMENTS = [
  {
    env: "Mainnet",
    web2: "Production Server",
    dot: "bg-[#059669]",
    status: "Aset bernilai uang asli",
    network: "Ethereum Mainnet, Base Mainnet, Bitcoin",
    cost: "Gas dibayar dengan koin asli yang punya nilai pasar",
    usage: "Aplikasi produksi yang sudah diaudit dan digunakan publik secara nyata.",
  },
  {
    env: "Testnet",
    web2: "Staging / Dev Server",
    dot: "bg-[#0284C7]",
    status: "100% gratis untuk belajar",
    network: "Sepolia, Base Sepolia",
    cost: "Gas dibayar dengan koin uji tidak bernilai uang (diambil dari Faucet)",
    usage: "Latihan kirim transaksi, menguji Smart Contract, dan demo Study Jam tanpa risiko rugi.",
  },
] as const;

export function Ed12MainnetTestnet() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Mainnet, Testnet, dan Faucet"
        lead="Sama seperti pengembangan web biasa yang memisahkan Production dan Staging, developer Web3 tidak pernah belajar langsung menggunakan uang asli."
      />

      {/* Developer Environment Dashboard */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] overflow-hidden mb-5"
      >
        <div className="divide-y divide-[#0F172A]/10">
          {ENVIRONMENTS.map((item) => (
            <div
              key={item.env}
              className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                  <h3 className="text-[22px] font-semibold text-[#0F172A]">
                    {item.env}
                  </h3>
                </div>
                <p className="font-mono text-[12px] text-[#0284C7]">
                  Padanan Web2: {item.web2}
                </p>
                <p className="font-mono text-[12px] text-[#64748B]">
                  {item.status}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                <div>
                  <p className="font-mono text-[11.5px] text-[#64748B] mb-1">
                    Contoh jaringan
                  </p>
                  <p className="text-[#0F172A] font-medium leading-[1.5]">
                    {item.network}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11.5px] text-[#64748B] mb-1">
                    Biaya transaksi
                  </p>
                  <p className="text-[#475569] leading-[1.5]">{item.cost}</p>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-[#0F172A]/6">
                  <p className="text-[#334155] leading-[1.55]">{item.usage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Clean Faucet Definition Footer */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 px-1"
      >
        <p className="text-[15px] text-[#0F172A]">
          <strong>Apa itu Faucet?</strong> Layanan web pembagi saldo koin uji gratis khusus untuk jaringan Testnet (padanan Web2:{" "}
          <span className="font-mono text-[13px] text-[#475569]">seed data / dummy balance</span>).
        </p>
        <span className="font-mono text-[12px] text-[#0284C7] shrink-0">
          Contoh: Google Cloud Web3 Faucet / Alchemy
        </span>
      </motion.div>
    </div>
  );
}
