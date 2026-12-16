"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Server, KeyRound } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide03WhatIsWeb3() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Evolusi Internet"
        title="Apa Itu Web3?"
        subtitle="Perpindahan kendali dari sekadar membaca halaman, menumpang di server perusahaan, sampai pegang akun sendiri."
      />

      {/* Clean 3-Column Visual Side-by-Side Comparison (Zero Hidden Tabs!) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* Web1 */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-subtle rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-white/90 border border-white flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#64748B]" strokeWidth={1.6} />
                </div>
                <span className="text-xl font-extrabold text-[#0F172A]">
                  Web1
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#64748B] bg-white/80 px-2.5 py-0.5 rounded-full">
                1990-an
              </span>
            </div>

            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#64748B] block mb-1.5">
              Read-Only (Cuma Baca)
            </span>
            <p className="text-[14.5px] text-[#475569] leading-relaxed">
              Seperti <strong>koran digital statis</strong>. Pengunjung hanya
              membaca informasi satu arah, belum ada akun atau interaksi.
            </p>
          </div>

          {/* Mini SVG: One-way Static Broadcast */}
          <div className="rounded-[18px] bg-white/75 border border-white p-3">
            <svg viewBox="0 0 240 84" className="w-full h-auto" aria-hidden="true">
              <rect x="8" y="16" width="70" height="52" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="18" y="28" width="50" height="6" rx="3" fill="#CBD5E1" />
              <rect x="18" y="39" width="38" height="5" rx="2.5" fill="#E2E8F0" />
              <text x="43" y="60" textAnchor="middle" fill="#475569" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">STATIS</text>

              <path d="M84 42 H144 M138 36 L144 42 L138 48" stroke="#94A3B8" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="114" y="33" textAnchor="middle" fill="#64748B" fontSize="7.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">1 ARAH</text>

              {[18, 42, 66].map((y, idx) => (
                <g key={y}>
                  <rect x="152" y={y - 9} width="80" height="18" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
                  <text x="192" y={y + 3} textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">Pembaca #{idx + 1}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="pt-3 border-t border-[#0F172A]/[0.07]">
            <span className="font-mono text-[10px] font-bold uppercase text-[#64748B] block">
              Pemegang Kendali
            </span>
            <span className="text-[14px] font-bold text-[#475569]">
              Pemilik Website Statis
            </span>
          </div>
        </motion.div>

        {/* Web2 */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-[#FFF1F2] border border-[#FDA4AF] flex items-center justify-center">
                  <Server className="w-4 h-4 text-[#E11D48]" strokeWidth={1.6} />
                </div>
                <span className="text-xl font-extrabold text-[#0F172A]">
                  Web2
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#E11D48] bg-[#FFF1F2] border border-[#FDA4AF]/70 px-2.5 py-0.5 rounded-full">
                Sekarang
              </span>
            </div>

            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#E11D48] block mb-1.5">
              Read-Write (Baca + Tulis)
            </span>
            <p className="text-[14.5px] text-[#475569] leading-relaxed">
              Era <strong>Instagram, TikTok, Shopee</strong>. Bebas bikin
              konten, tapi seluruh akun dan data menumpang di server perusahaan.
            </p>
          </div>

          {/* Mini SVG: Centralized Corporate Server */}
          <div className="rounded-[18px] bg-[#FFF1F2]/70 border border-[#FDA4AF]/70 p-3">
            <svg viewBox="0 0 240 84" className="w-full h-auto" aria-hidden="true">
              {[18, 42, 66].map((y, idx) => (
                <g key={y}>
                  <rect x="8" y={y - 9} width="64" height="18" rx="7" fill="#FFFFFF" stroke="#FDA4AF" />
                  <text x="40" y={y + 3} textAnchor="middle" fill="#475569" fontSize="8" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">User #{idx + 1}</text>
                  <line x1="74" y1={y} x2="122" y2="42" stroke="#FB7185" strokeWidth="1.5" strokeDasharray="3 3" />
                </g>
              ))}

              <rect x="124" y="10" width="108" height="64" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.7" />
              <rect x="138" y="18" width="80" height="16" rx="8" fill="#E11D48" />
              <text x="178" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">1 ADMIN PUSAT</text>
              <text x="178" y="50" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Server Platform</text>
              <text x="178" y="64" textAnchor="middle" fill="#E11D48" fontSize="7.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BISA BANNED SEPIHAK</text>
            </svg>
          </div>

          <div className="pt-3 border-t border-[#E11D48]/15">
            <span className="font-mono text-[10px] font-bold uppercase text-[#E11D48] block">
              Pemegang Kendali
            </span>
            <span className="text-[14px] font-extrabold text-[#0F172A]">
              Perusahaan Pemilik Server
            </span>
          </div>
        </motion.div>

        {/* Web3 */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-4 ring-1 ring-[#0284C7]/40"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
                  <KeyRound className="w-4 h-4" strokeWidth={1.6} />
                </div>
                <span className="text-xl font-extrabold text-[#0F172A]">
                  Web3
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold text-white bg-[#0284C7] px-2.5 py-0.5 rounded-full">
                Fokus Kita
              </span>
            </div>

            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5">
              Read-Write-Own (Punya Sendiri)
            </span>
            <p className="text-[14.5px] text-[#0F172A] leading-relaxed font-medium">
              Web yang data pentingnya terhubung ke <strong>Blockchain</strong>.
              Login pakai <strong>Wallet</strong>, akun dan aset digital
              dipegang langsung oleh pengguna.
            </p>
          </div>

          {/* Mini SVG: User Wallet + Open Mesh */}
          <div className="rounded-[18px] bg-white/85 border border-white p-3">
            <svg viewBox="0 0 240 84" className="w-full h-auto" aria-hidden="true">
              <rect x="8" y="14" width="84" height="56" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="18" y="22" width="64" height="15" rx="7.5" fill="#0284C7" />
              <text x="50" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">WALLET KAMU</text>
              <text x="50" y="50" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Milik Sendiri</text>
              <text x="50" y="62" textAnchor="middle" fill="#0284C7" fontSize="7.2" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">0x71C...976F</text>

              <g stroke="#0EA5E9" strokeWidth="1.5">
                <line x1="92" y1="42" x2="132" y2="42" />
                <line x1="132" y1="42" x2="174" y2="18" />
                <line x1="132" y1="42" x2="174" y2="66" />
                <line x1="174" y1="18" x2="216" y2="42" />
                <line x1="174" y1="66" x2="216" y2="42" />
                <line x1="174" y1="18" x2="174" y2="66" strokeDasharray="3 3" />
              </g>
              {[
                { x: 132, y: 42 },
                { x: 174, y: 18 },
                { x: 174, y: 66 },
                { x: 216, y: 42 },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                  <circle cx={n.x} cy={n.y} r="3" fill="#0EA5E9" />
                </g>
              ))}
            </svg>
          </div>

          <div className="pt-3 border-t border-[#0284C7]/20">
            <span className="font-mono text-[10px] font-bold uppercase text-[#0284C7] block">
              Pemegang Kendali
            </span>
            <span className="text-[14px] font-extrabold text-[#0F172A]">
              Pengguna Langsung (Connect Wallet)
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
