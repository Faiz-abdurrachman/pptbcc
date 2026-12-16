"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertOctagon, Network, ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

export function Slide04TambalanNode() {
  const [oneCheats, setOneCheats] = useState(false);

  const books = [
    { x: 18, name: "Budi", entry: "Budi: 50rb", tampered: false },
    { x: 162, name: "Sari", entry: "Budi: 50rb", tampered: false },
    {
      x: 306,
      name: "Raka",
      entry: oneCheats ? "Budi: 0 (!)" : "Budi: 50rb",
      tampered: oneCheats,
    },
    { x: 450, name: "Dina", entry: "Budi: 50rb", tampered: false },
    { x: 594, name: "Kamu", entry: "Budi: 50rb", tampered: false },
  ];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Rakit 01 / Solusi Pertama"
        title="Semua Orang Pegang Buku yang Sama"
        subtitle="Daripada titip ke 1 bendahara, seluruh kelas mencatat salinan kas yang sama."
        rightSlot={
          <div className="liquid-glass-subtle rounded-full p-1 inline-flex items-center gap-1">
            <motion.button
              type="button"
              onClick={() => setOneCheats(false)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                !oneCheats
                  ? "bg-[#059669] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Semua Jujur</span>
            </motion.button>
            <motion.button
              type="button"
              onClick={() => setOneCheats(true)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                oneCheats
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>1 Orang Edit Diam-Diam</span>
            </motion.button>
          </div>
        }
      />

      {/* Interactive 5-Copy Ledger Visual */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4"
      >
        <svg
          viewBox="0 0 740 198"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustrasi 5 mahasiswa memegang salinan buku kas identik: saat 1 buku diubah diam-diam, 4 buku lain langsung menolaknya"
        >
          {/* Peer-to-peer sync line connecting all 5 books */}
          <line
            x1="82"
            y1="28"
            x2="658"
            y2="28"
            stroke="#7DD3FC"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          {books.map((b) => (
            <line
              key={`v-${b.name}`}
              x1={b.x + 64}
              y1="28"
              x2={b.x + 64}
              y2="52"
              stroke={b.tampered ? "#E11D48" : "#0EA5E9"}
              strokeWidth="2"
            />
          ))}

          <rect
            x="255"
            y="10"
            width="230"
            height="24"
            rx="12"
            fill={oneCheats ? "#FFF1F2" : "#E0F2FE"}
            stroke={oneCheats ? "#FDA4AF" : "#7DD3FC"}
          />
          <text
            x="370"
            y="25.5"
            textAnchor="middle"
            fill={oneCheats ? "#E11D48" : "#0284C7"}
            fontSize="9.5"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            {oneCheats
              ? "COCOKKAN SALINAN: 4 SAMA vs 1 PALSU"
              : "TERIAK BARENG -> SEMUA CATAT SAMA"}
          </text>

          {/* 5 Identical Notebooks */}
          {books.map((b) => (
            <g key={b.name}>
              <rect
                x={b.x}
                y="52"
                width="128"
                height="128"
                rx="16"
                fill={b.tampered ? "#FFF1F2" : "#ECFDF5"}
                stroke={b.tampered ? "#E11D48" : "#059669"}
                strokeWidth="2"
              />
              {/* Owner Pill */}
              <rect
                x={b.x + 14}
                y="64"
                width="100"
                height="22"
                rx="11"
                fill={b.tampered ? "#E11D48" : "#059669"}
              />
              <text
                x={b.x + 64}
                y="78.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                BUKU {b.name.toUpperCase()}
              </text>

              {/* Entry line */}
              <rect
                x={b.x + 12}
                y="98"
                width="104"
                height="32"
                rx="8"
                fill="#FFFFFF"
                stroke={b.tampered ? "#FDA4AF" : "#A7F3D0"}
              />
              <text
                x={b.x + 64}
                y="118"
                textAnchor="middle"
                fill={b.tampered ? "#E11D48" : "#0F172A"}
                fontSize="10.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {b.entry}
              </text>

              {/* Status verdict */}
              <text
                x={b.x + 64}
                y="156"
                textAnchor="middle"
                fill={b.tampered ? "#E11D48" : "#059669"}
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {b.tampered ? "DITOLAK!" : "COCOK (SAH)"}
              </text>
              <text
                x={b.x + 64}
                y="170"
                textAnchor="middle"
                fill="#64748B"
                fontSize="8"
                fontWeight="600"
                fontFamily="var(--font-plus-jakarta), sans-serif"
              >
                {b.tampered ? "Beda sendiri" : "Salinan asli"}
              </text>
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Earn the Abstraction Banner + Next Flaw Teaser */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch"
      >
        <div className="lg:col-span-8 liquid-glass-azure rounded-[22px] px-5 py-4 flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
            <Network className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <div>
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block">
              Istilah Aslinya di Blockchain
            </span>
            <p className="text-[15px] sm:text-[16px] font-extrabold text-[#0F172A] leading-snug">
              Selamat! Kalian barusan menemukan{" "}
              <span className="text-[#0284C7]">Node</span> (komputer pemegang
              salinan) &amp;{" "}
              <span className="text-[#0284C7]">Desentralisasi</span>.
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 liquid-glass-coral rounded-[22px] px-5 py-4 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E11D48] block">
              Muncul Celah Baru
            </span>
            <p className="text-[13.5px] font-bold text-[#0F172A] leading-snug mt-0.5">
              Kalau isinya 10.000 baris, capek cek satu-satu!
            </p>
          </div>
          <ArrowRight
            className="w-4 h-4 text-[#E11D48] shrink-0"
            strokeWidth={2}
          />
        </div>
      </motion.div>
    </div>
  );
}
