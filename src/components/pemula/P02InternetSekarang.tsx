"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P02InternetSekarang() {
  const [banned, setBanned] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="02 / Babak kedua internet (Web2)"
        analogy="Seperti kamar kos"
        title="Internet yang kita pakai sekarang"
        subtitle="Kita sudah bisa upload foto dan bikin konten, tapi semuanya dititipkan di server milik satu perusahaan."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBanned((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                banned
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {banned ? "Akun kena banned" : "Kalau akun di-banned?"}
            </button>
            {banned && (
              <button
                type="button"
                onClick={() => setBanned(false)}
                aria-label="Ulangi"
                className="rounded-full p-2.5 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-5"
      >
        {/* Precision SVG Architecture: User Belongings -> Gate -> Central Company Server Rack */}
        <svg
          viewBox="0 0 820 260"
          className="w-full h-auto max-h-[275px]"
          role="img"
          aria-label="Diagram Web2: akun, foto, dan item game disimpan di dalam server satu perusahaan yang bisa mengunci akses kapan saja"
        >
          <defs>
            <linearGradient id="p02-server-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={banned ? "#FFF1F2" : "#0F172A"} />
              <stop offset="100%" stopColor={banned ? "#FFE4E6" : "#1E293B"} />
            </linearGradient>
          </defs>

          {/* Left Section Label */}
          <text x="30" y="28" fill="#64748B" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            Milikmu sehari-hari
          </text>

          {/* Item 1: Followers */}
          <g>
            <rect
              x="28"
              y="44"
              width="224"
              height="52"
              rx="14"
              fill={banned ? "#FFF1F2" : "#FFFFFF"}
              stroke={banned ? "#FDA4AF" : "#CBD5E1"}
              strokeWidth="1.4"
            />
            <circle cx="56" cy="70" r="14" fill={banned ? "#FFE4E6" : "#E0F2FE"} />
            <circle cx="56" cy="66" r="4.5" fill={banned ? "#E11D48" : "#0284C7"} />
            <path d="M48 77 C48 72.5 64 72.5 64 77" fill={banned ? "#E11D48" : "#0284C7"} />
            <text x="80" y="66" fill={banned ? "#9F1239" : "#0F172A"} fontSize="13.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              50.000 Followers
            </text>
            <text x="80" y="83" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Akun Instagram / TikTok
            </text>
          </g>

          {/* Item 2: Photos */}
          <g>
            <rect
              x="28"
              y="112"
              width="224"
              height="52"
              rx="14"
              fill={banned ? "#FFF1F2" : "#FFFFFF"}
              stroke={banned ? "#FDA4AF" : "#CBD5E1"}
              strokeWidth="1.4"
            />
            <rect x="42" y="124" width="28" height="28" rx="8" fill={banned ? "#FFE4E6" : "#E0F2FE"} />
            <rect x="49" y="131" width="14" height="14" rx="2.5" fill="none" stroke={banned ? "#E11D48" : "#0284C7"} strokeWidth="1.6" />
            <circle cx="53.5" cy="135.5" r="1.5" fill={banned ? "#E11D48" : "#0284C7"} />
            <path d="M49 143 L54 138 L58 141 L61 139 L63 143" fill="none" stroke={banned ? "#E11D48" : "#0284C7"} strokeWidth="1.4" />
            <text x="80" y="134" fill={banned ? "#9F1239" : "#0F172A"} fontSize="13.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Foto &amp; Video
            </text>
            <text x="80" y="151" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kenangan bertahun-tahun
            </text>
          </g>

          {/* Item 3: Game Skin */}
          <g>
            <rect
              x="28"
              y="180"
              width="224"
              height="52"
              rx="14"
              fill={banned ? "#FFF1F2" : "#FFFFFF"}
              stroke={banned ? "#FDA4AF" : "#CBD5E1"}
              strokeWidth="1.4"
            />
            <rect x="42" y="192" width="28" height="28" rx="8" fill={banned ? "#FFE4E6" : "#E0F2FE"} />
            <polygon points="56,198 63,206 56,214 49,206" fill="none" stroke={banned ? "#E11D48" : "#0284C7"} strokeWidth="1.6" />
            <text x="80" y="202" fill={banned ? "#9F1239" : "#0F172A"} fontSize="13.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Skin &amp; Item Game
            </text>
            <text x="80" y="219" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Dibeli pakai uang asli
            </text>
          </g>

          {/* Connecting Data Routes -> Central Gate */}
          <path d="M252 70 C310 70, 310 138, 365 138" fill="none" stroke={banned ? "#FDA4AF" : "#7DD3FC"} strokeWidth="2" strokeDasharray={banned ? "5 5" : "none"} />
          <path d="M252 138 L365 138" fill="none" stroke={banned ? "#FDA4AF" : "#0284C7"} strokeWidth="2" strokeDasharray={banned ? "5 5" : "none"} />
          <path d="M252 206 C310 206, 310 138, 365 138" fill="none" stroke={banned ? "#FDA4AF" : "#7DD3FC"} strokeWidth="2" strokeDasharray={banned ? "5 5" : "none"} />

          {/* Center Access Gate Badge */}
          <g>
            <circle
              cx="396"
              cy="138"
              r="30"
              fill={banned ? "#E11D48" : "#FFFFFF"}
              stroke={banned ? "#E11D48" : "#0284C7"}
              strokeWidth="2"
            />
            {banned ? (
              <g>
                <rect x="387" y="135" width="18" height="14" rx="3" fill="#FFFFFF" />
                <path d="M391 135 V130 C391 127 401 127 401 130 V135" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
              </g>
            ) : (
              <g>
                <rect x="387" y="135" width="18" height="14" rx="3" fill="#0284C7" />
                <path d="M391 135 V130 C391 126.5 401 126.5 401 130" fill="none" stroke="#0284C7" strokeWidth="2.2" />
              </g>
            )}
            <text x="396" y="186" textAnchor="middle" fill={banned ? "#E11D48" : "#0284C7"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {banned ? "Pintu dikunci" : "Kunci di admin"}
            </text>
          </g>

          {/* Gate to Server Line */}
          <line x1="426" y1="138" x2="482" y2="138" stroke={banned ? "#E11D48" : "#0284C7"} strokeWidth="2" strokeDasharray={banned ? "5 5" : "none"} />
          <polygon points="484,138 476,133 476,143" fill={banned ? "#E11D48" : "#0284C7"} />

          {/* Right: Detailed Central Company Server Rack */}
          <g>
            <rect
              x="490"
              y="26"
              width="302"
              height="214"
              rx="22"
              fill="url(#p02-server-bg)"
              stroke={banned ? "#FB7185" : "#334155"}
              strokeWidth="1.6"
            />
            <text x="514" y="56" fill={banned ? "#E11D48" : "#38BDF8"} fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Server 1 Perusahaan (Ibu Kos)
            </text>

            {/* 3 Precision Server Blades inside Rack */}
            {[0, 1, 2].map((row) => {
              const y = 72 + row * 42;
              return (
                <g key={row}>
                  <rect
                    x="514"
                    y={y}
                    width="254"
                    height="32"
                    rx="8"
                    fill={banned ? "#FFFFFF" : "rgba(255,255,255,0.07)"}
                    stroke={banned ? "#FDA4AF" : "rgba(255,255,255,0.14)"}
                    strokeWidth="1"
                  />
                  <circle cx="530" cy={y + 16} r="4" fill={banned ? "#E11D48" : "#34D399"} />
                  <rect x="544" y={y + 12} width="84" height="8" rx="4" fill={banned ? "#FECDD3" : "rgba(255,255,255,0.22)"} />
                  <rect x="638" y={y + 12} width="42" height="8" rx="4" fill={banned ? "#FFE4E6" : "rgba(56,189,248,0.3)"} />
                  <text x="756" y={y + 20} textAnchor="end" fill={banned ? "#E11D48" : "#94A3B8"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                    {banned ? "Terkunci" : `Rak 0${row + 1}`}
                  </text>
                </g>
              );
            })}

            {/* Bottom status bar inside server */}
            <text x="514" y="218" fill={banned ? "#9F1239" : "#CBD5E1"} fontSize="12.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {banned
                ? "Akun ditutup sepihak, data tidak bisa dibawa."
                : "Kendali penuh di satu pemilik server."}
            </text>
          </g>
        </svg>

        {/* Bottom Evolution Progress Strip */}
        <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className={banned ? "text-[#E11D48] font-medium" : "text-[#475569] font-medium"}>
            {banned ? "Akses dicabut, data tertahan" : "Menumpang di server pusat"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
