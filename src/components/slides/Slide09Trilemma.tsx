"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, KeyRound, ShieldOff, Info } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type TradeoffId = "l1" | "centralized" | "experimental";

interface TradeoffConfig {
  id: TradeoffId;
  label: string;
  chosen: [string, string];
  sacrificed: string;
  example: string;
  edge: "left" | "bottom" | "right";
  explanation: string;
}

const TRADEOFFS: TradeoffConfig[] = [
  {
    id: "l1",
    label: "Desentralisasi + Keamanan",
    chosen: ["Desentralisasi", "Keamanan"],
    sacrificed: "Skalabilitas (Kecepatan)",
    example: "Bitcoin & Ethereum L1",
    edge: "left",
    explanation:
      "Sangat aman dan terdesentralisasi, namun transaksi lebih lambat dan biaya naik saat jaringan padat.",
  },
  {
    id: "centralized",
    label: "Keamanan + Skalabilitas",
    chosen: ["Keamanan", "Skalabilitas"],
    sacrificed: "Desentralisasi",
    example: "Database Bank / Cloud Terpusat",
    edge: "bottom",
    explanation:
      "Ribuan transaksi per detik dan terproteksi firewall, tetapi sepenuhnya bergantung pada satu pengelola pusat.",
  },
  {
    id: "experimental",
    label: "Desentralisasi + Skalabilitas",
    chosen: ["Desentralisasi", "Skalabilitas"],
    sacrificed: "Keamanan",
    example: "Jaringan Tanpa Insentif Kuat",
    edge: "right",
    explanation:
      "Cepat dan terbuka, tetapi rentan diserang atau dimanipulasi karena biaya menyerang jaringan terlalu murah.",
  },
];

export function Slide09Trilemma() {
  const [selected, setSelected] = useState<TradeoffId>("l1");
  const current = TRADEOFFS.find((t) => t.id === selected) ?? TRADEOFFS[0];

  const isTopActive = current.chosen.includes("Desentralisasi");
  const isLeftActive = current.chosen.includes("Keamanan");
  const isRightActive = current.chosen.includes("Skalabilitas");

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1C · Pilar 4 Pondasi Kritis"
        title="Kelemahan Nyata & Blockchain Trilemma"
        subtitle="Engineer yang objektif wajib mengenali batas dan risiko teknologi yang ia pelajari."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive SVG Blockchain Trilemma */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0284C7]">
              Blockchain Trilemma
            </span>
            <span className="font-mono text-[11px] text-[#475569]">
              Pilih sisi trade-off di bawah
            </span>
          </div>

          {/* Equilateral Triangle SVG */}
          <div className="flex items-center justify-center my-1">
            <svg
              viewBox="0 0 420 245"
              className="w-full max-w-[400px] h-auto"
              role="img"
              aria-label="Diagram Segitiga Blockchain Trilemma: Desentralisasi, Keamanan, dan Skalabilitas"
            >
              {/* Soft interior triangle fill */}
              <polygon
                points="210,36 74,204 346,204"
                fill="rgba(224, 242, 254, 0.48)"
                stroke="rgba(2, 132, 199, 0.22)"
                strokeWidth="1.5"
              />

              {/* Left Edge: Desentralisasi <-> Keamanan */}
              <line
                x1="210"
                y1="36"
                x2="74"
                y2="204"
                stroke={current.edge === "left" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "left" ? "4.5" : "2"}
                strokeLinecap="round"
              />

              {/* Bottom Edge: Keamanan <-> Skalabilitas */}
              <line
                x1="74"
                y1="204"
                x2="346"
                y2="204"
                stroke={current.edge === "bottom" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "bottom" ? "4.5" : "2"}
                strokeLinecap="round"
              />

              {/* Right Edge: Desentralisasi <-> Skalabilitas */}
              <line
                x1="210"
                y1="36"
                x2="346"
                y2="204"
                stroke={current.edge === "right" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "right" ? "4.5" : "2"}
                strokeLinecap="round"
              />

              {/* Center label */}
              <text
                x="210"
                y="142"
                textAnchor="middle"
                fill="#475569"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                PILIH 2 DARI 3
              </text>
              <text
                x="210"
                y="160"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {current.example}
              </text>

              {/* Top Vertex: Desentralisasi */}
              <g>
                <circle
                  cx="210"
                  cy="36"
                  r="11"
                  fill={isTopActive ? "#0284C7" : "#FFFFFF"}
                  stroke={isTopActive ? "#0284C7" : "#E11D48"}
                  strokeWidth="2.5"
                />
                <rect
                  x="144"
                  y="3"
                  width="132"
                  height="22"
                  rx="11"
                  fill={isTopActive ? "#0284C7" : "#FFF1F2"}
                  stroke={isTopActive ? "#0284C7" : "#FDA4AF"}
                />
                <text
                  x="210"
                  y="18"
                  textAnchor="middle"
                  fill={isTopActive ? "#FFFFFF" : "#E11D48"}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  Desentralisasi
                </text>
              </g>

              {/* Bottom-Left Vertex: Keamanan */}
              <g>
                <circle
                  cx="74"
                  cy="204"
                  r="11"
                  fill={isLeftActive ? "#0284C7" : "#FFFFFF"}
                  stroke={isLeftActive ? "#0284C7" : "#E11D48"}
                  strokeWidth="2.5"
                />
                <rect
                  x="20"
                  y="218"
                  width="108"
                  height="22"
                  rx="11"
                  fill={isLeftActive ? "#0284C7" : "#FFF1F2"}
                  stroke={isLeftActive ? "#0284C7" : "#FDA4AF"}
                />
                <text
                  x="74"
                  y="233"
                  textAnchor="middle"
                  fill={isLeftActive ? "#FFFFFF" : "#E11D48"}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  Keamanan
                </text>
              </g>

              {/* Bottom-Right Vertex: Skalabilitas */}
              <g>
                <circle
                  cx="346"
                  cy="204"
                  r="11"
                  fill={isRightActive ? "#0284C7" : "#FFFFFF"}
                  stroke={isRightActive ? "#0284C7" : "#E11D48"}
                  strokeWidth="2.5"
                />
                <rect
                  x="288"
                  y="218"
                  width="116"
                  height="22"
                  rx="11"
                  fill={isRightActive ? "#0284C7" : "#FFF1F2"}
                  stroke={isRightActive ? "#0284C7" : "#FDA4AF"}
                />
                <text
                  x="346"
                  y="233"
                  textAnchor="middle"
                  fill={isRightActive ? "#FFFFFF" : "#E11D48"}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  Skalabilitas
                </text>
              </g>
            </svg>
          </div>

          {/* Selector Pills + Tradeoff Readout */}
          <div className="space-y-3 mt-2">
            <div className="flex flex-wrap gap-2">
              {TRADEOFFS.map((item) => {
                const active = item.id === selected;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item.id)}
                    whileTap={{ scale: 0.975 }}
                    transition={AGAR_SPRING}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      active
                        ? "bg-[#0284C7] text-white shadow-sm"
                        : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </div>

            <div className="liquid-glass-subtle rounded-[16px] px-4 py-3 flex items-start gap-2.5 text-[14px] text-[#0F172A]">
              <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <span className="font-semibold text-[#E11D48]">
                  Terkorbankan: {current.sacrificed}.
                </span>{" "}
                <span className="text-[#475569]">{current.explanation}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Critical Warning — No Forgot Password */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-coral rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white bg-[#E11D48] px-3 py-1 rounded-full">
                <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.75} />
                Risiko Permanen
              </span>
              <ShieldOff className="w-5 h-5 text-[#E11D48]" strokeWidth={1.5} />
            </div>

            <h3 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Tidak Ada Tombol &ldquo;Lupa Password&rdquo;
            </h3>

            <p className="mt-3.5 text-[15px] text-[#0F172A] leading-relaxed">
              Karena tidak ada admin pusat atau <em>customer service</em>,
              seluruh tanggung jawab keamanan akun berada 100% di tangan
              pengguna.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-[18px] bg-white/75 border border-[#FDA4AF]/70 p-3.5 flex items-start gap-3">
                <KeyRound
                  className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div className="text-[14px] text-[#0F172A] leading-snug">
                  <strong>Seed Phrase Hilang = Aset Hilang Selamanya.</strong>{" "}
                  Tidak ada formulir reset lewat email kampus.
                </div>
              </div>

              <div className="rounded-[18px] bg-white/75 border border-[#FDA4AF]/70 p-3.5 flex items-start gap-3">
                <AlertTriangle
                  className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div className="text-[14px] text-[#0F172A] leading-snug">
                  <strong>Salah Alamat = Tidak Bisa Dibatalkan.</strong>{" "}
                  Transaksi yang sudah dikonfirmasi bersifat final dan
                  irreversible.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E11D48]/15 font-mono text-xs text-[#9F1239] font-semibold">
            Kebebasan penuh selalu datang bersama tanggung jawab penuh.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
