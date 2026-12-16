"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Database,
  Blocks,
  ShieldAlert,
  Info,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

type TradeoffId = "l1" | "centralized" | "fast";

const ROWS = [
  {
    aspect: "Kecepatan",
    db: "Milidetik & murah (1 server)",
    bc: "Lebih lambat + ada Gas Fee",
  },
  {
    aspect: "Edit Data",
    db: "Admin bebas edit & hapus (CRUD)",
    bc: "Hanya bisa ditambah (Permanen)",
  },
  {
    aspect: "Cocok Untuk",
    db: "Kasir, sosmed, web tugas kuliah",
    bc: "Kas publik, voting, ijazah lintas pihak",
  },
] as const;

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
    summary: "Aman tanpa bos, tapi lebih lambat karena dicek ribuan Node.",
  },
  {
    id: "centralized",
    shortLabel: "Bank / MySQL",
    chosen: ["Keamanan", "Skalabilitas"],
    sacrificed: "Desentralisasi",
    example: "Database Bank / Cloud",
    edge: "bottom",
    summary: "Ngebut ribuan transaksi/detik, tapi kendali 100% di 1 admin.",
  },
  {
    id: "fast",
    shortLabel: "Cepat Tapi Rawan",
    chosen: ["Desentralisasi", "Skalabilitas"],
    sacrificed: "Keamanan",
    example: "Jaringan Tanpa Jaminan",
    edge: "right",
    summary: "Terbuka dan cepat, tapi biaya menyerang jaringannya murah.",
  },
];

export function Slide09KapanPakaiTrilemma() {
  const [selected, setSelected] = useState<TradeoffId>("l1");
  const current =
    TRADEOFFS.find((t) => t.id === selected) ?? TRADEOFFS[0];

  const isTopActive = current.chosen.includes("Desentralisasi");
  const isLeftActive = current.chosen.includes("Keamanan");
  const isRightActive = current.chosen.includes("Skalabilitas");

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Peta Besar 02"
        title="Kapan Pakai, Kapan Jangan"
        subtitle="Blockchain selalu kalah cepat dari database biasa karena kompromi teknis di sebelah kanan."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Database vs Blockchain + Golden Rule */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 flex flex-col justify-between gap-4"
        >
          <div className="liquid-glass rounded-[28px] overflow-hidden flex-1 flex flex-col">
            <div className="grid grid-cols-12 border-b border-[#0F172A]/[0.08] bg-white/50 text-xs font-extrabold">
              <div className="col-span-3 px-4 py-3.5 font-mono uppercase tracking-wider text-[#64748B]">
                Aspek
              </div>
              <div className="col-span-4 px-4 py-3.5 border-l border-[#0F172A]/[0.07] flex items-center gap-1.5 text-[#0F172A]">
                <Database className="w-3.5 h-3.5 text-[#475569] shrink-0" strokeWidth={1.7} />
                <span>Database Biasa</span>
              </div>
              <div className="col-span-5 px-4 py-3.5 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/45 flex items-center gap-1.5 text-[#0284C7]">
                <Blocks className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                <span>Blockchain</span>
              </div>
            </div>

            <div className="divide-y divide-[#0F172A]/[0.07] flex-1 flex flex-col justify-around">
              {ROWS.map((r) => (
                <div key={r.aspect} className="grid grid-cols-12 items-center">
                  <div className="col-span-3 px-4 py-4 font-bold text-[13.5px] text-[#0F172A]">
                    {r.aspect}
                  </div>
                  <div className="col-span-4 px-4 py-4 border-l border-[#0F172A]/[0.07] text-[13.5px] text-[#475569] leading-snug">
                    {r.db}
                  </div>
                  <div className="col-span-5 px-4 py-4 border-l border-[#0F172A]/[0.07] bg-[#E0F2FE]/20 text-[13.5px] text-[#0F172A] font-semibold leading-snug">
                    {r.bc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="liquid-glass-elevated rounded-[20px] px-5 py-3.5 flex items-start sm:items-center gap-3 border-l-4 border-l-[#0284C7]">
            <ShieldAlert
              className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
              strokeWidth={1.7}
            />
            <p className="text-[14.5px] text-[#0F172A] font-medium leading-snug">
              <strong className="text-[#0284C7]">Aturan Emas Engineer:</strong>{" "}
              Kalau cukup selesai pakai MySQL atau Excel,{" "}
              <span className="font-extrabold underline decoration-[#0EA5E9] decoration-2 underline-offset-4">
                jangan pakai blockchain
              </span>
              .
            </p>
          </div>
        </motion.div>

        {/* Right 5 Cols: Technical Reason Why (Blockchain Trilemma) */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[28px] p-5 flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
              Blockchain Trilemma
            </span>
            <span className="font-mono text-[10.5px] text-[#64748B]">
              Pilih 2 dari 3
            </span>
          </div>

          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 380 226"
              className="w-full max-w-[330px] h-auto"
              role="img"
              aria-label="Diagram Blockchain Trilemma: Desentralisasi, Keamanan, dan Skalabilitas"
            >
              <polygon
                points="190,40 66,186 314,186"
                fill="rgba(224, 242, 254, 0.48)"
                stroke="rgba(2, 132, 199, 0.22)"
                strokeWidth="1.5"
              />
              <line x1="190" y1="40" x2="66" y2="186" stroke={current.edge === "left" ? "#0284C7" : "#CBD5E1"} strokeWidth={current.edge === "left" ? "4.5" : "2"} strokeLinecap="round" />
              <line x1="66" y1="186" x2="314" y2="186" stroke={current.edge === "bottom" ? "#0284C7" : "#CBD5E1"} strokeWidth={current.edge === "bottom" ? "4.5" : "2"} strokeLinecap="round" />
              <line x1="190" y1="40" x2="314" y2="186" stroke={current.edge === "right" ? "#0284C7" : "#CBD5E1"} strokeWidth={current.edge === "right" ? "4.5" : "2"} strokeLinecap="round" />

              <text x="190" y="138" textAnchor="middle" fill="#0284C7" fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                {current.example}
              </text>

              <circle cx="190" cy="40" r="9.5" fill={isTopActive ? "#0284C7" : "#FFFFFF"} stroke={isTopActive ? "#0284C7" : "#E11D48"} strokeWidth="2.5" />
              <rect x="126" y="3" width="128" height="22" rx="11" fill={isTopActive ? "#0284C7" : "#FFF1F2"} stroke={isTopActive ? "#0284C7" : "#FDA4AF"} />
              <text x="190" y="17.5" textAnchor="middle" fill={isTopActive ? "#FFFFFF" : "#E11D48"} fontSize="10.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">Desentralisasi</text>

              <circle cx="66" cy="186" r="9.5" fill={isLeftActive ? "#0284C7" : "#FFFFFF"} stroke={isLeftActive ? "#0284C7" : "#E11D48"} strokeWidth="2.5" />
              <rect x="16" y="200" width="100" height="22" rx="11" fill={isLeftActive ? "#0284C7" : "#FFF1F2"} stroke={isLeftActive ? "#0284C7" : "#FDA4AF"} />
              <text x="66" y="214.5" textAnchor="middle" fill={isLeftActive ? "#FFFFFF" : "#E11D48"} fontSize="10.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">Keamanan</text>

              <circle cx="314" cy="186" r="9.5" fill={isRightActive ? "#0284C7" : "#FFFFFF"} stroke={isRightActive ? "#0284C7" : "#E11D48"} strokeWidth="2.5" />
              <rect x="260" y="200" width="108" height="22" rx="11" fill={isRightActive ? "#0284C7" : "#FFF1F2"} stroke={isRightActive ? "#0284C7" : "#FDA4AF"} />
              <text x="314" y="214.5" textAnchor="middle" fill={isRightActive ? "#FFFFFF" : "#E11D48"} fontSize="10.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">Skalabilitas</text>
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
                    className={`rounded-full px-2 py-1.5 text-[11.5px] font-bold cursor-pointer transition-colors text-center ${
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

            <div className="rounded-[14px] bg-white/80 border border-white px-3.5 py-2.5 flex items-start gap-2 text-[13px] leading-snug">
              <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" strokeWidth={1.6} />
              <p className="text-[#475569]">
                <strong className="text-[#E11D48]">Korban: {current.sacrificed}.</strong>{" "}
                {current.summary}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
