"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, BookCheck, Landmark, Info } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type TradeoffId = "l1" | "centralized" | "fast";

const TRADEOFFS: {
  id: TradeoffId;
  shortLabel: string;
  chosen: [string, string];
  sacrificed: string;
  example: string;
  edge: "left" | "bottom" | "right";
  summary: string;
}[] = [
  {
    id: "l1",
    shortLabel: "Bitcoin / ETH",
    chosen: ["Desentralisasi", "Keamanan"],
    sacrificed: "Kecepatan",
    example: "Bitcoin & Ethereum",
    edge: "left",
    summary: "Aman tanpa satu bos, tapi lebih lambat saat jaringan padat.",
  },
  {
    id: "centralized",
    shortLabel: "Bank / Cloud",
    chosen: ["Keamanan", "Skalabilitas"],
    sacrificed: "Desentralisasi",
    example: "Database Bank / Cloud",
    edge: "bottom",
    summary: "Cepat dan ketat, tapi kendali 100% di satu perusahaan.",
  },
  {
    id: "fast",
    shortLabel: "Cepat Tapi Rawan",
    chosen: ["Desentralisasi", "Skalabilitas"],
    sacrificed: "Keamanan",
    example: "Jaringan Tanpa Jaminan",
    edge: "right",
    summary: "Terbuka dan ngebut, tapi ongkos menyerang jaringannya murah.",
  },
];

export function Slide06CekFakta() {
  const [selected, setSelected] = useState<TradeoffId>("l1");
  const current =
    TRADEOFFS.find((t) => t.id === selected) ?? TRADEOFFS[0];

  const isTopActive = current.chosen.includes("Desentralisasi");
  const isLeftActive = current.chosen.includes("Keamanan");
  const isRightActive = current.chosen.includes("Skalabilitas");

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Objektivitas"
        title="Cek Fakta: Hukum & Batas Nyata"
        subtitle="Sebelum bedah mesinnya, lihat dulu hukum dan batas nyatanya."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Crisp Scannable Legal & Ethics Stack */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass rounded-[28px] overflow-hidden divide-y divide-[#0F172A]/[0.08] flex flex-col justify-between"
        >
          {/* Row 1: Technology Neutrality */}
          <div className="p-5 sm:px-6 flex items-start gap-4">
            <div className="h-10 w-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0 mt-0.5">
              <Cpu className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-[16.5px] font-extrabold text-[#0F172A]">
                  Teknologinya Netral
                </h3>
                <span className="font-mono text-[10.5px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full">
                  NETRAL
                </span>
              </div>
              <p className="text-[14.5px] text-[#475569] leading-snug">
                Seperti internet atau pisau. Strukturnya murni buku catatan
                transparan, hukumnya balik ke cara penggunaannya.
              </p>
            </div>
          </div>

          {/* Row 2: MUI 2021 Concise Split */}
          <div className="p-5 sm:px-6 flex items-start gap-4">
            <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center shrink-0 mt-0.5">
              <BookCheck className="w-5 h-5 text-[#0F172A]" strokeWidth={1.6} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-[16.5px] font-extrabold text-[#0F172A]">
                  Perspektif Ijtima Ulama MUI 2021
                </h3>
                <span className="font-mono text-[10.5px] font-semibold text-[#64748B]">
                  Ada ikhtilaf ulama
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-[14px] bg-[#FFF1F2]/90 border border-[#FDA4AF]/70 px-3.5 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#E11D48] block">
                    Dilarang
                  </span>
                  <p className="text-[13.5px] text-[#0F172A] leading-snug mt-0.5">
                    Alat bayar mata uang, judi (<em>maisir</em>), utang bunga (
                    <em>riba</em>), aset tak jelas (<em>gharar</em>).
                  </p>
                </div>
                <div className="rounded-[14px] bg-[#ECFDF5]/90 border border-[#A7F3D0]/80 px-3.5 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#059669] block">
                    Boleh (Syarat Sil&apos;ah)
                  </span>
                  <p className="text-[13.5px] text-[#0F172A] leading-snug mt-0.5">
                    Komoditas digital yang punya utilitas nyata, manfaat jelas,
                    dan kepemilikan sah.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Indonesia Regulation */}
          <div className="p-5 sm:px-6 flex items-start gap-4">
            <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center shrink-0 mt-0.5">
              <Landmark className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[16.5px] font-extrabold text-[#0F172A] mb-2">
                Regulasi di Indonesia
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-[14px] bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-extrabold text-white bg-[#0284C7] px-2 py-0.5 rounded-md shrink-0">
                    OJK
                  </span>
                  <span className="text-[13.5px] text-[#0F172A] leading-snug">
                    <strong>Legal</strong> sebagai aset keuangan digital.
                  </span>
                </div>
                <div className="rounded-[14px] bg-[#FFF1F2]/90 border border-[#FDA4AF]/70 px-3.5 py-2.5 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-extrabold text-white bg-[#E11D48] px-2 py-0.5 rounded-md shrink-0">
                    BI
                  </span>
                  <span className="text-[13.5px] text-[#0F172A] leading-snug">
                    <strong>Bukan alat bayar</strong> harian (hanya Rupiah).
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 5 Cols: Interactive Compact Trilemma */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
              Batas Teknis: Trilemma
            </span>
            <span className="font-mono text-[10.5px] text-[#64748B]">
              Pilih 2 dari 3
            </span>
          </div>

          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 380 228"
              className="w-full max-w-[340px] h-auto"
              role="img"
              aria-label="Diagram Blockchain Trilemma: Desentralisasi, Keamanan, dan Skalabilitas"
            >
              <polygon
                points="190,40 66,188 314,188"
                fill="rgba(224, 242, 254, 0.48)"
                stroke="rgba(2, 132, 199, 0.22)"
                strokeWidth="1.5"
              />

              <line
                x1="190"
                y1="40"
                x2="66"
                y2="188"
                stroke={current.edge === "left" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "left" ? "4.5" : "2"}
                strokeLinecap="round"
              />
              <line
                x1="66"
                y1="188"
                x2="314"
                y2="188"
                stroke={current.edge === "bottom" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "bottom" ? "4.5" : "2"}
                strokeLinecap="round"
              />
              <line
                x1="190"
                y1="40"
                x2="314"
                y2="188"
                stroke={current.edge === "right" ? "#0284C7" : "#CBD5E1"}
                strokeWidth={current.edge === "right" ? "4.5" : "2"}
                strokeLinecap="round"
              />

              <text
                x="190"
                y="138"
                textAnchor="middle"
                fill="#0284C7"
                fontSize="10.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {current.example}
              </text>

              {/* Top: Desentralisasi */}
              <circle
                cx="190"
                cy="40"
                r="9.5"
                fill={isTopActive ? "#0284C7" : "#FFFFFF"}
                stroke={isTopActive ? "#0284C7" : "#E11D48"}
                strokeWidth="2.5"
              />
              <rect
                x="126"
                y="3"
                width="128"
                height="22"
                rx="11"
                fill={isTopActive ? "#0284C7" : "#FFF1F2"}
                stroke={isTopActive ? "#0284C7" : "#FDA4AF"}
              />
              <text
                x="190"
                y="17.5"
                textAnchor="middle"
                fill={isTopActive ? "#FFFFFF" : "#E11D48"}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Desentralisasi
              </text>

              {/* Bottom-Left: Keamanan */}
              <circle
                cx="66"
                cy="188"
                r="9.5"
                fill={isLeftActive ? "#0284C7" : "#FFFFFF"}
                stroke={isLeftActive ? "#0284C7" : "#E11D48"}
                strokeWidth="2.5"
              />
              <rect
                x="16"
                y="202"
                width="100"
                height="22"
                rx="11"
                fill={isLeftActive ? "#0284C7" : "#FFF1F2"}
                stroke={isLeftActive ? "#0284C7" : "#FDA4AF"}
              />
              <text
                x="66"
                y="216.5"
                textAnchor="middle"
                fill={isLeftActive ? "#FFFFFF" : "#E11D48"}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Keamanan
              </text>

              {/* Bottom-Right: Skalabilitas */}
              <circle
                cx="314"
                cy="188"
                r="9.5"
                fill={isRightActive ? "#0284C7" : "#FFFFFF"}
                stroke={isRightActive ? "#0284C7" : "#E11D48"}
                strokeWidth="2.5"
              />
              <rect
                x="260"
                y="202"
                width="108"
                height="22"
                rx="11"
                fill={isRightActive ? "#0284C7" : "#FFF1F2"}
                stroke={isRightActive ? "#0284C7" : "#FDA4AF"}
              />
              <text
                x="314"
                y="216.5"
                textAnchor="middle"
                fill={isRightActive ? "#FFFFFF" : "#E11D48"}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                Skalabilitas
              </text>
            </svg>
          </div>

          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-1.5">
              {TRADEOFFS.map((item) => {
                const active = item.id === selected;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item.id)}
                    whileTap={{ scale: 0.97 }}
                    transition={AGAR_SPRING}
                    className={`rounded-full px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer transition-colors text-center ${
                      active
                        ? "bg-[#0284C7] text-white shadow-sm"
                        : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                    }`}
                  >
                    {item.shortLabel}
                  </motion.button>
                );
              })}
            </div>

            <div className="rounded-[14px] bg-white/80 border border-white px-3.5 py-2.5 flex items-start gap-2 text-[13.5px] leading-snug">
              <Info
                className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                strokeWidth={1.6}
              />
              <p className="text-[#475569]">
                <strong className="text-[#E11D48]">
                  Korban: {current.sacrificed}.
                </strong>{" "}
                {current.summary}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
