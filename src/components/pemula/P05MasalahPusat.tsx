"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P05MasalahPusat() {
  const [down, setDown] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="04 / Kenapa butuh teknologi baru?"
        analogy="Bendahara pegang 1 buku sendirian"
        title="Risiko saat bergantung ke 1 pusat"
        subtitle="Di sistem lama, kita wajib percaya ke satu admin tengah. Kalau titik itu bermasalah, semua ikut berhenti."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDown((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                down
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {down ? "Admin pusat bermasalah" : "Kalau pusat bermasalah?"}
            </button>
            {down && (
              <button
                type="button"
                onClick={() => setDown(false)}
                aria-label="Pulihkan"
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
        {/* Precision SVG: Single Point of Failure Hub vs Distributed Idea */}
        <svg
          viewBox="0 0 820 255"
          className="w-full h-auto max-h-[270px]"
          role="img"
          aria-label="Perbandingan sistem satu pusat yang langsung lumpuh saat admin bermasalah versus sistem jaringan bersama tanpa satu bos"
        >
          {/* LEFT: Single Central Hub */}
          <g>
            <rect
              x="18"
              y="14"
              width="374"
              height="228"
              rx="22"
              fill={down ? "#FFF1F2" : "#FFFFFF"}
              stroke={down ? "#FDA4AF" : "#CBD5E1"}
              strokeWidth="1.6"
            />
            <text x="40" y="42" fill={down ? "#E11D48" : "#64748B"} fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Sistem lama: bergantung pada 1 pusat
            </text>

            {/* Spokes from 4 users to center hub */}
            {[
              { x: 76, y: 84 },
              { x: 334, y: 84 },
              { x: 76, y: 190 },
              { x: 334, y: 190 },
            ].map((pt, idx) => (
              <g key={idx}>
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2="205"
                  y2="137"
                  stroke={down ? "#FDA4AF" : "#94A3B8"}
                  strokeWidth="2"
                  strokeDasharray={down ? "5 5" : "none"}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="19"
                  fill={down ? "#FFE4E6" : "#F1F5F9"}
                  stroke={down ? "#FB7185" : "#CBD5E1"}
                  strokeWidth="1.5"
                />
                <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill={down ? "#9F1239" : "#334155"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  U{idx + 1}
                </text>
              </g>
            ))}

            {/* Center Single Admin Node */}
            <circle
              cx="205"
              cy="137"
              r="38"
              fill={down ? "#E11D48" : "#0F172A"}
            />
            <text x="205" y="133" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {down ? "Tutup /" : "1 Admin"}
            </text>
            <text x="205" y="149" textAnchor="middle" fill={down ? "#FFE4E6" : "#38BDF8"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {down ? "Curang" : "Pusat"}
            </text>

            <text x="205" y="226" textAnchor="middle" fill={down ? "#E11D48" : "#64748B"} fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {down ? "Satu pusat mati, semua pengguna lumpuh" : "Bank, notaris, atau server 1 perusahaan"}
            </text>
          </g>

          {/* Center Arrow */}
          <line x1="398" y1="128" x2="424" y2="128" stroke="#0284C7" strokeWidth="2.2" />
          <polygon points="428,128 420,123 420,133" fill="#0284C7" />

          {/* RIGHT: Distributed Peer Network (No single boss) */}
          <g>
            <rect
              x="432"
              y="14"
              width="370"
              height="228"
              rx="22"
              fill="#F0F9FF"
              stroke="#7DD3FC"
              strokeWidth="1.8"
            />
            <text x="454" y="42" fill="#0284C7" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Solusi baru: dipegang jaringan bersama
            </text>

            {/* Full Mesh Lines between 5 peer nodes */}
            {[
              [617, 74, 520, 118],
              [617, 74, 714, 118],
              [520, 118, 714, 118],
              [520, 118, 554, 190],
              [714, 118, 680, 190],
              [554, 190, 680, 190],
              [617, 74, 554, 190],
              [617, 74, 680, 190],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={down && (x1 === 714 || x2 === 714) ? "#CBD5E1" : "#38BDF8"}
                strokeWidth="1.8"
                strokeDasharray={down && (x1 === 714 || x2 === 714) ? "4 4" : "none"}
              />
            ))}

            {[
              { x: 617, y: 74, label: "P1", failed: false },
              { x: 520, y: 118, label: "P2", failed: false },
              { x: 714, y: 118, label: "P3", failed: down },
              { x: 554, y: 190, label: "P4", failed: false },
              { x: 680, y: 190, label: "P5", failed: false },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="19"
                  fill={node.failed ? "#FFE4E6" : "#FFFFFF"}
                  stroke={node.failed ? "#E11D48" : "#0284C7"}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={node.failed ? "#E11D48" : "#0284C7"}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {node.failed ? "X" : node.label}
                </text>
              </g>
            ))}

            <text x="617" y="226" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              {down ? "1 komputer mati, jaringan tetap jalan normal" : "Tanpa 1 bos tunggal, saling mengawasi 24 jam"}
            </text>
          </g>
        </svg>

        <p
          className={`text-[15px] font-medium text-center ${
            down ? "text-[#059669]" : "text-[#475569]"
          }`}
        >
          {down
            ? "Di jaringan bersama, kalau 1 komputer rusak atau curang, sisanya tetap berjalan normal."
            : "Supaya Web3 tidak punya satu bos tunggal, kita butuh buku catatan bersama bernama Blockchain."}
        </p>
      </motion.div>
    </div>
  );
}
