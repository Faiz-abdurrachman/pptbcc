"use client";

import React from "react";
import { motion } from "framer-motion";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P02Web1BacaSaja() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="01 / Babak pertama internet (Web1)"
        analogy="Seperti koran atau papan pengumuman"
        title="Dulu, internet cuma bisa dibaca"
        subtitle="Di era awal internet (1990-2004), halaman web dibuat searah: hanya membaca, belum bisa ikut menulis."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-5"
      >
        {/* Precision SVG: Static Newspaper / Noticeboard Broadcast (1 Publisher -> Many Read-Only Readers) */}
        <svg
          viewBox="0 0 820 245"
          className="w-full h-auto max-h-[260px]"
          role="img"
          aria-label="Diagram Web1: satu penerbit menampilkan halaman statis seperti koran, pengunjung hanya bisa membaca satu arah tanpa komentar atau akun"
        >
          {/* Left: Static Publisher / Web Page */}
          <g>
            <rect x="26" y="24" width="290" height="196" rx="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
            {/* Retro Clean Browser Bar */}
            <rect x="26" y="24" width="290" height="36" rx="20" fill="#F1F5F9" />
            <rect x="26" y="44" width="290" height="16" fill="#F1F5F9" />
            <circle cx="48" cy="42" r="4" fill="#94A3B8" />
            <circle cx="62" cy="42" r="4" fill="#94A3B8" />
            <rect x="80" y="35" width="160" height="14" rx="7" fill="#FFFFFF" />
            <text x="160" y="45" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              www.berita-kampus.com
            </text>

            {/* Static Newspaper Layout Inside */}
            <text x="46" y="84" fill="#0F172A" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Halaman Web Statis
            </text>
            <rect x="46" y="96" width="250" height="10" rx="5" fill="#E2E8F0" />
            <rect x="46" y="114" width="214" height="10" rx="5" fill="#E2E8F0" />
            <rect x="46" y="132" width="180" height="10" rx="5" fill="#F1F5F9" />

            {/* Disabled interaction pills */}
            <rect x="46" y="162" width="112" height="34" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="102" y="183" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Tanpa komentar
            </text>
            <rect x="170" y="162" width="126" height="34" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="233" y="183" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Tanpa upload foto
            </text>
          </g>

          {/* Center: One-Way Broadcast Arrows */}
          <g>
            <path d="M326 122 C394 122, 412 66, 492 66" fill="none" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="496,66 487,61 487,71" fill="#94A3B8" />
            <path d="M326 122 L492 122" fill="none" stroke="#0284C7" strokeWidth="2.2" />
            <polygon points="496,122 487,117 487,127" fill="#0284C7" />
            <path d="M326 122 C394 122, 412 178, 492 178" fill="none" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="496,178 487,173 487,183" fill="#94A3B8" />

            <rect x="356" y="106" width="112" height="32" rx="16" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.4" />
            <text x="412" y="126" textAnchor="middle" fill="#0284C7" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Satu arah
            </text>
          </g>

          {/* Right: 3 Passive Readers */}
          {[
            { y: 38, title: "Pengunjung 1", note: "Cuma bisa baca" },
            { y: 94, title: "Pengunjung 2", note: "Cuma bisa baca" },
            { y: 150, title: "Pengunjung 3", note: "Cuma bisa baca" },
          ].map((reader) => (
            <g key={reader.title}>
              <rect x="506" y={reader.y} width="286" height="52" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
              <circle cx="536" cy={reader.y + 26} r="14" fill="#F1F5F9" />
              <circle cx="536" cy={reader.y + 22} r="4.5" fill="#64748B" />
              <path d={`M528 ${reader.y + 33} C528 ${reader.y + 28.5} 544 ${reader.y + 28.5} 544 ${reader.y + 33}`} fill="#64748B" />
              <text x="562" y={reader.y + 23} fill="#0F172A" fontSize="13.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                {reader.title}
              </text>
              <text x="562" y={reader.y + 40} fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
                {reader.note}
              </text>
              <rect x="708" y={reader.y + 15} width="70" height="22" rx="11" fill="#F1F5F9" />
              <text x="743" y={reader.y + 30} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Baca saja
              </text>
            </g>
          ))}
        </svg>

        {/* Bottom Evolution Progress Strip */}
        <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className="text-[#64748B]">Contoh: situs berita awal, ensiklopedia statis</span>
        </div>
      </motion.div>
    </div>
  );
}
