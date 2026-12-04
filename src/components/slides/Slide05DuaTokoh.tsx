"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide05DuaTokoh() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Sejarah Kunci"
        title="Dua Tokoh Kunci: Dari Uang ke Kode"
        subtitle="Evolusi blockchain dari buku kas digital jadi komputer dunia yang bisa diprogram."
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-11 gap-4 lg:gap-3 items-stretch">
        {/* Left Dossier: Satoshi Nakamoto */}
        <motion.article
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="inline-block font-mono text-xs font-bold tracking-[0.12em] text-[#475569] bg-white/80 border border-white px-3 py-1 rounded-full mb-3">
                  2008 / BITCOIN
                </span>
                <h3 className="text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
                  Satoshi Nakamoto
                </h3>
                <p className="font-mono text-xs text-[#475569] mt-1">
                  Sosok Anonim, Pencipta Blockchain Pertama
                </p>
              </div>

              {/* Clean Calculator Analogy Mini SVG */}
              <svg
                viewBox="0 0 84 96"
                className="w-[68px] sm:w-[76px] h-auto shrink-0"
                aria-hidden="true"
              >
                <rect
                  x="4"
                  y="4"
                  width="76"
                  height="88"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                />
                <rect x="13" y="14" width="58" height="22" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
                <text
                  x="64"
                  y="29"
                  textAnchor="end"
                  fill="#0F172A"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  +1 BTC
                </text>
                {[0, 1, 2].map((row) =>
                  [0, 1, 2].map((col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={14 + col * 20}
                      y={44 + row * 14}
                      width="15"
                      height="9.5"
                      rx="3"
                      fill={row === 2 && col === 2 ? "#475569" : "#E2E8F0"}
                    />
                  ))
                )}
              </svg>
            </div>

            <div className="mt-4 space-y-3 text-[15px] text-[#0F172A] leading-relaxed">
              <p>
                Menciptakan sistem uang digital{" "}
                <span className="font-semibold">peer-to-peer</span> tanpa
                perantara bank atau admin pusat.
              </p>
              <p className="text-[#475569]">
                Sangat aman, kokoh, dan fokus pada satu tugas utama: mencatat
                kirim-terima nilai.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#0F172A]/[0.08] flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#475569] block">
                Analogi Perangkat
              </span>
              <span className="text-lg font-extrabold text-[#0F172A]">
                Kalkulator
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#475569] bg-white/75 px-3 py-1 rounded-full border border-white">
              1 Fungsi: Kirim Nilai
            </span>
          </div>
        </motion.article>

        {/* Center Timeline Bridge */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-1"
        >
          <div className="h-px flex-1 lg:h-auto lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#0284C7]/40 to-transparent" />
          <div className="liquid-glass-azure h-11 w-11 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight
              className="w-5 h-5 text-[#0284C7] rotate-90 lg:rotate-0"
              strokeWidth={1.5}
            />
          </div>
          <div className="h-px flex-1 lg:h-auto lg:w-px bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#0284C7]/40 to-transparent" />
        </motion.div>

        {/* Right Dossier: Vitalik Buterin */}
        <motion.article
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="inline-block font-mono text-xs font-bold tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full mb-3">
                  2015 / ETHEREUM
                </span>
                <h3 className="text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
                  Vitalik Buterin
                </h3>
                <p className="font-mono text-xs text-[#0284C7] font-semibold mt-1">
                  Pencipta Ethereum &amp; Smart Contract
                </p>
              </div>

              {/* Clean Smartphone App-Grid Analogy Mini SVG */}
              <svg
                viewBox="0 0 84 96"
                className="w-[68px] sm:w-[76px] h-auto shrink-0"
                aria-hidden="true"
              >
                <rect
                  x="10"
                  y="4"
                  width="64"
                  height="88"
                  rx="15"
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                />
                {/* Top speaker notch */}
                <rect x="32" y="10" width="20" height="3.5" rx="1.75" fill="#BAE6FD" />
                {/* Installed Smart Contract App Tiles */}
                <rect x="18" y="21" width="21" height="20" rx="6" fill="#0284C7" />
                <text x="28.5" y="33.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                  VOTE
                </text>
                <rect x="45" y="21" width="21" height="20" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
                <text x="55.5" y="33.5" textAnchor="middle" fill="#0284C7" fontSize="6" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                  IJAZAH
                </text>
                <rect x="18" y="47" width="21" height="20" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
                <text x="28.5" y="59.5" textAnchor="middle" fill="#0284C7" fontSize="6" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                  DONASI
                </text>
                <rect x="45" y="47" width="21" height="20" rx="6" fill="#0EA5E9" />
                <text x="55.5" y="59.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                  CODE
                </text>
                {/* Bottom home bar */}
                <rect x="28" y="82" width="28" height="3.5" rx="1.75" fill="#0284C7" opacity="0.45" />
              </svg>
            </div>

            <div className="mt-4 space-y-3 text-[15px] text-[#0F172A] leading-relaxed font-medium">
              <p>
                Membuat blockchain mampu menjalankan kode program otomatis bernama{" "}
                <span className="font-bold text-[#0284C7]">Smart Contract</span>.
              </p>
              <p className="text-[#475569] font-normal">
                Developer Informatika kini bisa memasang berbagai aplikasi
                (voting, sertifikasi, donasi, hingga keuangan) langsung di atasnya.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#0284C7]/20 flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block">
                Analogi Perangkat
              </span>
              <span className="text-lg font-extrabold text-[#0F172A]">
                Smartphone
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-white/85 px-3 py-1 rounded-full border border-white">
              Fokus Ngoding Day 2
            </span>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
