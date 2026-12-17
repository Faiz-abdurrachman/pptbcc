"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P03ApaItuWeb3() {
  const [moved, setMoved] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="03 / Babak ketiga internet (Web3)"
        analogy="Pindah rumah bawa koper sendiri"
        title="Lalu, apa itu Web3?"
        subtitle="Di babak ketiga ini, kita bisa baca, tulis, sekaligus memiliki akun dan barang digital sendiri."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMoved((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                moved
                  ? "bg-[#0284C7] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#0284C7]"
              }`}
            >
              {moved ? "Sudah pindah ke Aplikasi B" : "Simulasi pindah aplikasi"}
            </button>
            {moved && (
              <button
                type="button"
                onClick={() => setMoved(false)}
                aria-label="Reset simulasi"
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
        className="liquid-glass rounded-[28px] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left: Web2 Locked App Diagram */}
          <div className="rounded-[22px] bg-white/75 border border-[#0F172A]/8 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-[#64748B]">Internet Web2</span>
              <span className="text-[12px] font-medium text-[#E11D48]">Data dikunci di aplikasi</span>
            </div>

            <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Di Web2 pindah aplikasi berarti mulai dari 0 followers">
              {/* App A */}
              <rect x="10" y="24" width="132" height="122" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="76" y="48" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                TikTok (Lama)
              </text>
              <rect x="24" y="64" width="104" height="64" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
              <text x="76" y="92" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                100.000
              </text>
              <text x="76" y="110" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Tertahan di sini" : "Followers kamu"}
              </text>

              {/* Blocked Transfer Arrow */}
              <line x1="150" y1="86" x2="206" y2="86" stroke={moved ? "#FDA4AF" : "#CBD5E1"} strokeWidth="2" strokeDasharray="5 5" />
              {moved && (
                <g>
                  <circle cx="178" cy="86" r="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.6" />
                  <path d="M174 82 L182 90 M182 82 L174 90" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
                </g>
              )}

              {/* App B */}
              <rect
                x="216"
                y="24"
                width="132"
                height="122"
                rx="16"
                fill={moved ? "#FFF1F2" : "#F8FAFC"}
                stroke={moved ? "#FDA4AF" : "#CBD5E1"}
                strokeWidth="1.5"
              />
              <text x="282" y="48" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi Baru
              </text>
              <rect x="230" y="64" width="104" height="64" rx="10" fill="#FFFFFF" stroke={moved ? "#FECDD3" : "#E2E8F0"} strokeWidth="1.2" />
              <text x="282" y="94" textAnchor="middle" fill={moved ? "#E11D48" : "#94A3B8"} fontSize="16" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "0" : "?"}
              </text>
              <text x="282" y="112" textAnchor="middle" fill={moved ? "#E11D48" : "#94A3B8"} fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Mulai dari nol" : "Belum pindah"}
              </text>
            </svg>
          </div>

          {/* Right: Web3 Portable Key Diagram */}
          <div className="rounded-[22px] bg-[#F0F9FF]/85 border border-[#7DD3FC] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-[#0284C7]">Internet Web3</span>
              <span className="text-[12px] font-medium text-[#059669]">Menempel di kuncimu</span>
            </div>

            <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Di Web3 pindah aplikasi membawa 100.000 followers utuh lewat kuncimu sendiri">
              {/* App A */}
              <rect
                x="10"
                y="24"
                width="132"
                height="92"
                rx="16"
                fill={moved ? "#FFFFFF" : "#E0F2FE"}
                stroke={moved ? "#BAE6FD" : "#0284C7"}
                strokeWidth="1.5"
              />
              <text x="76" y="48" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi A
              </text>
              <text x="76" y="78" textAnchor="middle" fill={moved ? "#64748B" : "#0284C7"} fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                100.000
              </text>
              <text x="76" y="96" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                Followers
              </text>

              {/* Active Portable Arrow */}
              <line x1="150" y1="70" x2="206" y2="70" stroke="#0284C7" strokeWidth="2.2" />
              <polygon points="210,70 201,64 201,76" fill="#0284C7" />

              {/* App B */}
              <rect
                x="216"
                y="24"
                width="132"
                height="92"
                rx="16"
                fill={moved ? "#ECFDF5" : "#FFFFFF"}
                stroke={moved ? "#34D399" : "#BAE6FD"}
                strokeWidth="1.6"
              />
              <text x="282" y="48" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi B
              </text>
              <text x="282" y="78" textAnchor="middle" fill={moved ? "#059669" : "#94A3B8"} fontSize="15" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "100.000" : "Siap dipakai"}
              </text>
              <text x="282" y="96" textAnchor="middle" fill={moved ? "#059669" : "#94A3B8"} fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Langsung kebawa utuh" : "Tanpa mulai ulang"}
              </text>

              {/* Portable Key Rail Underneath (Your Suitcase) */}
              <rect x="20" y="132" width="320" height="34" rx="17" fill="#0F172A" />
              <circle cx="42" cy="149" r="6" fill="#38BDF8" />
              <text x="190" y="153.5" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Kunci Pribadimu (Koper Profil &amp; Followers)
              </text>
              {/* Stem linking key to active app */}
              <line
                x1={moved ? 282 : 76}
                y1="116"
                x2={moved ? 282 : 76}
                y2="132"
                stroke="#0284C7"
                strokeWidth="2.2"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Evolution Progress Strip */}
        <div className="mt-5 pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className="text-[#059669] font-medium">
            Data &amp; akun ikut ke mana pun kamu pindah
          </span>
        </div>
      </motion.div>
    </div>
  );
}
