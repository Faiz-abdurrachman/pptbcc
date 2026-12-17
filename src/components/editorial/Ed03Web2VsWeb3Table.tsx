"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const ROWS = [
  {
    aspect: "Tempat data",
    web2: "Server & database milik perusahaan (AWS, MySQL)",
    web3: "Jaringan komputer terdistribusi (Blockchain)",
  },
  {
    aspect: "Identitas & login",
    web2: "Email, password, atau OAuth milik platform",
    web3: "Kunci kriptografi lewat Web3 Wallet",
  },
  {
    aspect: "Hak ubah data",
    web2: "Admin bebas mengedit, menghapus, atau memblokir (CRUD)",
    web3: "Hanya bisa ditambah, riwayat lama terkunci (Append-Only)",
  },
  {
    aspect: "Aliran transaksi",
    web2: "Harus lewat perantara bank atau payment gateway",
    web3: "Langsung antar pengguna tanpa perantara (Peer-to-Peer)",
  },
  {
    aspect: "Contoh sehari-hari",
    web2: "Instagram, Tokopedia, Mobile Banking",
    web3: "Farcaster, Uniswap, Snapshot, ENS",
  },
] as const;

export function Ed03Web2VsWeb3Table() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 1 / Peta Besar"
        title="Web2 dan Web3 secara berdampingan"
        lead="Cara tercepat memahami Web3 adalah membandingkannya langsung dengan internet yang sudah kita gunakan setiap hari."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#0F172A]/12 bg-white/40">
                <th className="py-3.5 px-5 sm:px-6 font-mono text-[12px] font-medium text-[#64748B] w-[22%]">
                  Aspek
                </th>
                <th className="py-3.5 px-5 sm:px-6 font-mono text-[12px] font-medium text-[#475569] w-[39%]">
                  Web2 (Internet saat ini)
                </th>
                <th className="py-3.5 px-5 sm:px-6 font-mono text-[12px] font-semibold text-[#0284C7] w-[39%]">
                  Web3 (Jaringan terbuka)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F172A]/8">
              {ROWS.map((row) => (
                <tr
                  key={row.aspect}
                  className="hover:bg-white/45 transition-colors duration-150"
                >
                  <td className="py-4 px-5 sm:px-6 text-[14px] font-semibold text-[#0F172A] align-top">
                    {row.aspect}
                  </td>
                  <td className="py-4 px-5 sm:px-6 text-[14.5px] text-[#475569] leading-[1.5] align-top">
                    {row.web2}
                  </td>
                  <td className="py-4 px-5 sm:px-6 text-[14.5px] text-[#0F172A] font-medium leading-[1.5] align-top">
                    {row.web3}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
