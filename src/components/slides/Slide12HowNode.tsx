"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertOctagon } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

export function Slide12HowNode() {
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
        eyebrow="03 HOW / Cara Kerja 01"
        title="Node: 50 Buku Kas Identik"
        subtitle="Tidak ada 1 server pusat. Ribuan komputer menyimpan salinan buku yang sama persis."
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

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-6 sm:p-7"
      >
        <svg
          viewBox="0 0 740 206"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustrasi 5 Node memegang buku kas identik: saat 1 buku diubah diam-diam, 4 buku lain langsung menolaknya"
        >
          <line x1="82" y1="28" x2="658" y2="28" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="6 5" />
          {books.map((b) => (
            <line
              key={`v-${b.name}`}
              x1={b.x + 64}
              y1="28"
              x2={b.x + 64}
              y2="54"
              stroke={b.tampered ? "#E11D48" : "#0EA5E9"}
              strokeWidth="2"
            />
          ))}

          <rect
            x="245"
            y="10"
            width="250"
            height="26"
            rx="13"
            fill={oneCheats ? "#FFF1F2" : "#E0F2FE"}
            stroke={oneCheats ? "#FDA4AF" : "#7DD3FC"}
          />
          <text
            x="370"
            y="26.5"
            textAnchor="middle"
            fill={oneCheats ? "#E11D48" : "#0284C7"}
            fontSize="10"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            {oneCheats
              ? "COCOKKAN SALINAN: 4 SAMA vs 1 PALSU"
              : "SETIAP TRANSAKSI DICATAT SERENTAK"}
          </text>

          {books.map((b) => (
            <g key={b.name}>
              <rect
                x={b.x}
                y="54"
                width="128"
                height="134"
                rx="18"
                fill={b.tampered ? "#FFF1F2" : "#ECFDF5"}
                stroke={b.tampered ? "#E11D48" : "#059669"}
                strokeWidth="2"
              />
              <rect x={b.x + 14} y="66" width="100" height="22" rx="11" fill={b.tampered ? "#E11D48" : "#059669"} />
              <text x={b.x + 64} y="80.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                NODE {b.name.toUpperCase()}
              </text>
              <rect x={b.x + 12} y="100" width="104" height="34" rx="9" fill="#FFFFFF" stroke={b.tampered ? "#FDA4AF" : "#A7F3D0"} />
              <text x={b.x + 64} y="121" textAnchor="middle" fill={b.tampered ? "#E11D48" : "#0F172A"} fontSize="11" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                {b.entry}
              </text>
              <text x={b.x + 64} y="160" textAnchor="middle" fill={b.tampered ? "#E11D48" : "#059669"} fontSize="10" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                {b.tampered ? "DITOLAK!" : "COCOK (SAH)"}
              </text>
              <text x={b.x + 64} y="176" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                {b.tampered ? "Beda sendiri" : "Salinan asli"}
              </text>
            </g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
