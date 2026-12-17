"use client";

import React from "react";
import { motion } from "framer-motion";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const TIMELINE = [
  {
    era: "Web1",
    period: "1990 - 2004",
    capability: "Read",
    summary: "Halaman statis untuk membaca informasi. Pengguna belum bisa membuat konten atau akun interaktif.",
    example: "Portal berita awal, halaman HTML statis",
    active: false,
  },
  {
    era: "Web2",
    period: "2005 - Sekarang",
    capability: "Read + Write",
    summary: "Platform interaktif yang dikelola perusahaan. Kita bebas membuat konten, namun akun dan data berada di server mereka.",
    example: "Instagram, TikTok, Shopee, YouTube",
    active: false,
  },
  {
    era: "Web3",
    period: "Era Terbuka",
    capability: "Read + Write + Own",
    summary: "Aplikasi yang mencatat identitas, aset, dan kepemilikan di jaringan terbuka sehingga kendali ada pada pengguna.",
    example: "ENS (nama.eth), Lens, Farcaster, Uniswap",
    active: true,
  },
] as const;

export function Ed02Web3Timeline() {
  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 1 / Peta Besar"
        title="Apa Itu Web3?"
        lead="Web3 adalah generasi internet di mana identitas, data, dan aset digital dicatat di jaringan terbuka yang dikendalikan pengguna, bukan eksklusif di server satu perusahaan."
      />

      {/* Horizontal Typographic Timeline (No Boxy Card Grid) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-6 sm:p-8"
      >
        {/* Top Continuous Horizontal Axis */}
        <div className="relative hidden md:block mb-7">
          <div className="h-[1px] w-full bg-[#0F172A]/12" />
          <div className="grid grid-cols-3 absolute -top-[5px] inset-x-0">
            {TIMELINE.map((item) => (
              <div key={item.era} className="flex items-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    item.active
                      ? "bg-[#0284C7] ring-4 ring-[#0284C7]/20"
                      : "bg-[#94A3B8]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 divide-y md:divide-y-0 divide-[#0F172A]/10">
          {TIMELINE.map((item) => (
            <div
              key={item.era}
              className="pt-5 first:pt-0 md:pt-0 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3
                    className={`text-[22px] font-semibold tracking-[-0.02em] ${
                      item.active ? "text-[#0284C7]" : "text-[#0F172A]"
                    }`}
                  >
                    {item.era}
                  </h3>
                  <span className="font-mono text-[12px] text-[#64748B] tabular-nums">
                    {item.period}
                  </span>
                </div>

                <p className="font-mono text-[13px] font-medium text-[#0F172A] mb-3">
                  {item.capability}
                </p>

                <p className="text-[14.5px] text-[#475569] leading-[1.6]">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#0F172A]/8">
                <p className="font-mono text-[11.5px] text-[#64748B] mb-0.5">
                  Contoh nyata
                </p>
                <p
                  className={`text-[13.5px] font-medium ${
                    item.active ? "text-[#0F172A]" : "text-[#334155]"
                  }`}
                >
                  {item.example}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Concrete Illustration Footer */}
        <div className="mt-7 pt-5 border-t border-[#0F172A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
          <span className="font-medium text-[#0F172A]">
            Dampak nyatanya saat pindah aplikasi
          </span>
          <span className="text-[#475569]">
            Di Web2, pindah dari TikTok ke platform lain membuat followers mulai dari 0. Di protokol Web3 seperti Lens atau Farcaster, profil dan followers bisa ikut dibawa.
          </span>
        </div>
      </motion.div>
    </div>
  );
}
