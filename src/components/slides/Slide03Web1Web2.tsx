"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Server, ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide03Web1Web2() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 WHAT / Evolusi Web"
        title="Web1 & Web2: Internet Hari Ini"
        subtitle="Dari halaman statis cuma baca, sampai era aplikasi yang semua datanya dipegang perusahaan."
      />

      <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
        {/* Web1 */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-subtle rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-white border border-white flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#64748B]" strokeWidth={1.6} />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F172A]">Web1</h3>
              </div>
              <span className="font-mono text-xs font-bold text-[#64748B] bg-white/80 px-3 py-1 rounded-full">
                1990-an / Read-Only
              </span>
            </div>

            <p className="text-[17px] text-[#334155] font-semibold leading-snug">
              Seperti koran digital. Pengunjung cuma membaca satu arah.
            </p>
          </div>

          <div className="rounded-[20px] bg-white/80 border border-white p-4">
            <svg viewBox="0 0 280 96" className="w-full h-auto" aria-hidden="true">
              <rect x="10" y="18" width="84" height="60" rx="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
              <rect x="22" y="32" width="60" height="7" rx="3.5" fill="#CBD5E1" />
              <rect x="22" y="45" width="42" height="6" rx="3" fill="#E2E8F0" />
              <text x="52" y="68" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">WEB STATIS</text>

              <path d="M102 48 H168 M161 41 L168 48 L161 55" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="135" y="37" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">CUMA BACA</text>

              {[20, 48, 76].map((y, i) => (
                <g key={y}>
                  <rect x="178" y={y - 10} width="92" height="20" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                  <text x="224" y={y + 3.5} textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">Pembaca #{i + 1}</text>
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Center Arrow */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-1 flex lg:flex-col items-center justify-center"
        >
          <div className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight
              className="w-4 h-4 text-[#64748B] rotate-90 lg:rotate-0"
              strokeWidth={1.8}
            />
          </div>
        </motion.div>

        {/* Web2 */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-coral rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-[#E11D48] text-white flex items-center justify-center">
                  <Server className="w-4 h-4" strokeWidth={1.6} />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F172A]">Web2</h3>
              </div>
              <span className="font-mono text-xs font-bold text-[#E11D48] bg-white/90 px-3 py-1 rounded-full">
                Sekarang / Read-Write
              </span>
            </div>

            <p className="text-[17px] text-[#0F172A] font-semibold leading-snug">
              Era IG, TikTok, dan Shopee. Bebas bikin konten, tapi akun dan data
              menumpang di server perusahaan.
            </p>
          </div>

          <div className="rounded-[20px] bg-white/85 border border-[#FDA4AF]/70 p-4">
            <svg viewBox="0 0 280 96" className="w-full h-auto" aria-hidden="true">
              {[20, 48, 76].map((y, i) => (
                <g key={y}>
                  <rect x="10" y={y - 10} width="74" height="20" rx="8" fill="#FFFFFF" stroke="#FDA4AF" />
                  <text x="47" y={y + 3.5} textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">User #{i + 1}</text>
                  <line x1="86" y1={y} x2="144" y2="48" stroke="#FB7185" strokeWidth="1.6" strokeDasharray="3 3" />
                </g>
              ))}

              <rect x="148" y="12" width="122" height="72" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.8" />
              <rect x="164" y="21" width="90" height="17" rx="8.5" fill="#E11D48" />
              <text x="209" y="32.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">1 ADMIN PUSAT</text>
              <text x="209" y="55" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">Server Platform</text>
              <text x="209" y="71" textAnchor="middle" fill="#E11D48" fontSize="8" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BISA BANNED SEPIHAK</text>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
