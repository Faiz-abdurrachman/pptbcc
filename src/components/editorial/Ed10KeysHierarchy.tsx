"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

export function Ed10KeysHierarchy() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 4 / Istilah Harian Pemula"
        title="Seed Phrase, Private Key, dan Public Address"
        lead="Ketiganya diturunkan secara matematis satu arah. Dari satu cadangan 12 kata lahir kunci rahasia dan alamat publikmu."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 7 Cols: 1-Way Key Derivation Hierarchy */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[22px] p-5 sm:p-6 space-y-2.5"
        >
          {/* Tier 1: Seed Phrase */}
          <div className="rounded-[16px] bg-[#FFF1F2]/75 border border-[#E11D48]/25 px-4 py-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[15px] font-semibold text-[#0F172A]">
                1. Seed Phrase (12 atau 24 kata)
              </span>
              <span className="font-mono text-[11.5px] font-medium text-[#E11D48]">
                Rahasia mutlak
              </span>
            </div>
            <p className="font-mono text-[12px] text-[#334155] mb-1">
              witch collapse practice feed shame open despair creek road again ice least
            </p>
            <p className="text-[13px] text-[#475569]">
              Kunci pemulihan utama seluruh dompet. Siapa pun yang memegang 12 kata ini memegang seluruh isi dompet.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 py-0.5">
            <ArrowDown className="w-4 h-4 text-[#64748B]" strokeWidth={1.6} />
            <span className="font-mono text-[11px] text-[#64748B]">
              menghasilkan (satu arah)
            </span>
          </div>

          {/* Tier 2: Private Key */}
          <div className="rounded-[16px] bg-white/80 border border-[#0F172A]/12 px-4 py-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[15px] font-semibold text-[#0F172A]">
                2. Private Key
              </span>
              <span className="font-mono text-[11.5px] font-medium text-[#E11D48]">
                Rahasia
              </span>
            </div>
            <p className="font-mono text-[12px] text-[#475569] truncate mb-1">
              0x4c0883a69102937d6231471b5dbb6204fe5129617082792ae468d01a3f362318
            </p>
            <p className="text-[13px] text-[#475569]">
              Dipakai otomatis oleh wallet untuk menandatangani transaksi secara kriptografis.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 py-0.5">
            <ArrowDown className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
            <span className="font-mono text-[11px] text-[#0284C7]">
              menghasilkan alamat publik
            </span>
          </div>

          {/* Tier 3: Public Address */}
          <div className="rounded-[16px] bg-[#E0F2FE]/70 border border-[#0284C7]/30 px-4 py-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[15px] font-semibold text-[#0F172A]">
                3. Public Address (0x...)
              </span>
              <span className="font-mono text-[11.5px] font-medium text-[#0284C7]">
                Aman dibagikan
              </span>
            </div>
            <p className="font-mono text-[12px] font-medium text-[#0F172A] truncate mb-1">
              0x71C7656EC7ab88b098defB751B7401B5f6d8976F
            </p>
            <p className="text-[13px] text-[#334155]">
              Alamat penerima aset (padanan Web2: nomor rekening atau alamat email publik).
            </p>
          </div>
        </motion.div>

        {/* Right 5 Cols: Two Calm Non-Negotiable Realities */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={EDITORIAL_ITEM}
          className="lg:col-span-5 space-y-0 divide-y divide-[#0F172A]/10"
        >
          <div className="pb-5">
            <p className="font-mono text-[12px] text-[#E11D48] font-medium mb-1.5">
              Tidak ada tombol Lupa Password
            </p>
            <h3 className="text-[18px] font-semibold text-[#0F172A] mb-2">
              Kehilangan Seed Phrase berarti akses hilang permanen
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.6]">
              Karena tidak ada admin pusat atau layanan pelanggan bank, 12 kata
              harus dicatat secara offline. Jangan pernah di-screenshot, disimpan
              di chat, atau dikirim ke siapa pun termasuk mentor.
            </p>
          </div>

          <div className="pt-5">
            <p className="font-mono text-[12px] text-[#0284C7] font-medium mb-1.5">
              Pseudonim, bukan Anonim
            </p>
            <h3 className="text-[18px] font-semibold text-[#0F172A] mb-2">
              Riwayat alamat 0x terbuka publik selamanya
            </h3>
            <p className="text-[14.5px] text-[#475569] leading-[1.6]">
              Di layar memang tidak tertulis KTP, tetapi seluruh saldo dan aliran
              dana dapat dilihat siapa saja dan tetap terlacak saat menyentuh
              exchange ber-KYC. Pisahkan dompet latihan dari dompet pribadi.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
