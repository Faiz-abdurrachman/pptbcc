"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P04ApaItuBlockchain() {
  const [cheated, setCheated] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="05 / Solusi buku catatan bersama"
        analogy="Buku kas difotokopi sekelas"
        title="Apa itu Blockchain?"
        subtitle="Buku catatan bersama yang salinannya dipegang banyak komputer sekaligus."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCheated((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                cheated
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {cheated ? "Komputer 2 dicurangi" : "Coba curangi Komputer 2"}
            </button>
            {cheated && (
              <button
                type="button"
                onClick={() => setCheated(false)}
                aria-label="Reset"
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
        {/* Precision Interconnected Multi-Node Ledger SVG */}
        <svg
          viewBox="0 0 820 265"
          className="w-full h-auto max-h-[280px]"
          role="img"
          aria-label="Diagram 3 komputer saling menyinkronkan buku kas kelas; saat 1 komputer berbohong, 2 komputer lain menolaknya"
        >
          {/* Consensus Mesh Lines between the 3 nodes */}
          <line x1="230" y1="110" x2="310" y2="110" stroke={cheated ? "#FDA4AF" : "#7DD3FC"} strokeWidth="2.2" strokeDasharray={cheated ? "6 5" : "none"} />
          <line x1="510" y1="110" x2="590" y2="110" stroke={cheated ? "#FDA4AF" : "#7DD3FC"} strokeWidth="2.2" strokeDasharray={cheated ? "6 5" : "none"} />
          {/* Direct Consensus Arc between Node 1 & Node 3 */}
          <path
            d="M130 198 C130 242, 690 242, 690 198"
            fill="none"
            stroke="#059669"
            strokeWidth={cheated ? "2.4" : "1.8"}
            strokeDasharray={cheated ? "none" : "6 5"}
          />
          <rect x="315" y="218" width="190" height="28" rx="14" fill={cheated ? "#ECFDF5" : "#FFFFFF"} stroke={cheated ? "#34D399" : "#BAE6FD"} strokeWidth="1.4" />
          <text x="410" y="236" textAnchor="middle" fill={cheated ? "#059669" : "#0284C7"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
            {cheated ? "Mayoritas cocok: 2 vs 1" : "Salinan cocok 100%"}
          </text>

          {/* Node 1 (Honest) */}
          <g>
            <rect x="30" y="26" width="200" height="170" rx="20" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
            <rect x="46" y="42" width="168" height="26" rx="8" fill="#F0F9FF" />
            <circle cx="60" cy="55" r="4" fill="#059669" />
            <text x="72" y="59" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Komputer 1
            </text>
            <text x="204" y="59" textAnchor="end" fill="#059669" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Cocok
            </text>
            {/* Mini Ledger Lines */}
            <text x="48" y="92" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Buku Kas Kelas
            </text>
            <text x="48" y="122" fill="#0F172A" fontSize="22" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Rp 50.000
            </text>
            <line x1="48" y1="142" x2="212" y2="142" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="48" y="156" width="96" height="8" rx="4" fill="#E0F2FE" />
            <rect x="152" y="156" width="60" height="8" rx="4" fill="#ECFDF5" />
          </g>

          {/* Node 2 (Target of tamper) */}
          <g>
            <rect
              x="310"
              y="26"
              width="200"
              height="170"
              rx="20"
              fill={cheated ? "#FFF1F2" : "#FFFFFF"}
              stroke={cheated ? "#FB7185" : "#BAE6FD"}
              strokeWidth="1.8"
            />
            <rect x="326" y="42" width="168" height="26" rx="8" fill={cheated ? "#FFE4E6" : "#F0F9FF"} />
            <circle cx="340" cy="55" r="4" fill={cheated ? "#E11D48" : "#059669"} />
            <text x="352" y="59" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Komputer 2
            </text>
            <text x="484" y="59" textAnchor="end" fill={cheated ? "#E11D48" : "#059669"} fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {cheated ? "Ditolak" : "Cocok"}
            </text>
            <text x="328" y="92" fill={cheated ? "#9F1239" : "#64748B"} fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Buku Kas Kelas
            </text>
            <text x="328" y="122" fill={cheated ? "#E11D48" : "#0F172A"} fontSize="22" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {cheated ? "Rp 50 juta" : "Rp 50.000"}
            </text>
            <line x1="328" y1="142" x2="492" y2="142" stroke={cheated ? "#FECDD3" : "#E2E8F0"} strokeWidth="1" />
            {cheated ? (
              <rect x="328" y="152" width="164" height="24" rx="12" fill="#E11D48" />
            ) : (
              <>
                <rect x="328" y="156" width="96" height="8" rx="4" fill="#E0F2FE" />
                <rect x="432" y="156" width="60" height="8" rx="4" fill="#ECFDF5" />
              </>
            )}
            {cheated && (
              <text x="410" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Data palsu otomatis ditolak
              </text>
            )}
          </g>

          {/* Node 3 (Honest) */}
          <g>
            <rect x="590" y="26" width="200" height="170" rx="20" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
            <rect x="606" y="42" width="168" height="26" rx="8" fill="#F0F9FF" />
            <circle cx="620" cy="55" r="4" fill="#059669" />
            <text x="632" y="59" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Komputer 3
            </text>
            <text x="764" y="59" textAnchor="end" fill="#059669" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Cocok
            </text>
            <text x="608" y="92" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
              Buku Kas Kelas
            </text>
            <text x="608" y="122" fill="#0F172A" fontSize="22" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Rp 50.000
            </text>
            <line x1="608" y1="142" x2="772" y2="142" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="608" y="156" width="96" height="8" rx="4" fill="#E0F2FE" />
            <rect x="712" y="156" width="60" height="8" rx="4" fill="#ECFDF5" />
          </g>
        </svg>

        <p
          className={`text-[15px] font-medium text-center ${
            cheated ? "text-[#E11D48]" : "text-[#059669]"
          }`}
        >
          {cheated
            ? "Satu komputer berbohong langsung kalah suara dan ditolak jaringan."
            : "Di dunia nyata, ribuan komputer di seluruh dunia menyimpan salinan yang sama."}
        </p>
      </motion.div>
    </div>
  );
}
