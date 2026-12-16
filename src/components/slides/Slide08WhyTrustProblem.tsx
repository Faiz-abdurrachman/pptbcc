"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, AlertOctagon } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

export function Slide08WhyTrustProblem() {
  const [cheated, setCheated] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Masalah Kepercayaan"
        title="Saat 1 Admin Pegang Semua Data"
        subtitle="Klik simulasi di kanan untuk lihat risikonya kalau satu pengelola curang atau mati."
        rightSlot={
          <div className="liquid-glass-subtle rounded-full p-1 inline-flex items-center gap-1">
            <motion.button
              type="button"
              onClick={() => setCheated(false)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                !cheated
                  ? "bg-[#0284C7] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Saat Normal</span>
            </motion.button>
            <motion.button
              type="button"
              onClick={() => setCheated(true)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                cheated
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Admin Curang!</span>
            </motion.button>
          </div>
        }
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className={`rounded-[30px] p-6 sm:p-8 transition-colors ${
          cheated ? "liquid-glass-coral" : "liquid-glass"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 600 212"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi 1 admin memegang satu-satunya buku catatan sedangkan 4 pengguna lain tidak memiliki bukti pembanding"
            >
              {[40, 88, 136, 184].map((y) => (
                <path
                  key={y}
                  d={`M156 ${y} H248 L292 108`}
                  fill="none"
                  stroke={cheated ? "#FDA4AF" : "#94A3B8"}
                  strokeWidth="2"
                  strokeDasharray={cheated ? "5 4" : undefined}
                />
              ))}

              {[
                { y: 40, name: "Budi", status: cheated ? "Gak punya bukti!" : "Bayar 50rb" },
                { y: 88, name: "Sari", status: cheated ? "Pasrah percaya..." : "Bayar 50rb" },
                { y: 136, name: "Raka", status: cheated ? "Cuma bisa nebak" : "Bayar 50rb" },
                { y: 184, name: "Dina", status: cheated ? "Gak bisa cek!" : "Bayar 50rb" },
              ].map((p) => (
                <g key={p.name}>
                  <rect
                    x="14"
                    y={p.y - 17}
                    width="142"
                    height="34"
                    rx="11"
                    fill={cheated ? "#FFF1F2" : "#FFFFFF"}
                    stroke={cheated ? "#FDA4AF" : "#CBD5E1"}
                    strokeWidth="1.6"
                  />
                  <circle cx="34" cy={p.y} r="9" fill={cheated ? "#FFE4E6" : "#E0F2FE"} />
                  <text x="34" y={p.y + 3.5} textAnchor="middle" fill={cheated ? "#E11D48" : "#0284C7"} fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                    {p.name[0]}
                  </text>
                  <text x="51" y={p.y - 2} fill="#0F172A" fontSize="10" fontWeight="800" fontFamily="var(--font-plus-jakarta), sans-serif">
                    {p.name}
                  </text>
                  <text x="51" y={p.y + 10.5} fill={cheated ? "#E11D48" : "#64748B"} fontSize="8.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                    {p.status}
                  </text>
                </g>
              ))}

              <rect
                x="296"
                y="16"
                width="288"
                height="180"
                rx="20"
                fill="#FFFFFF"
                stroke={cheated ? "#E11D48" : "#0284C7"}
                strokeWidth="2.2"
              />
              {[46, 84, 122, 160].map((ry) => (
                <rect key={ry} x="288" y={ry} width="16" height="8" rx="4" fill={cheated ? "#E11D48" : "#0284C7"} />
              ))}

              <rect x="320" y="30" width="172" height="24" rx="12" fill={cheated ? "#E11D48" : "#0F172A"} />
              <text x="406" y="45.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                {cheated ? "ADMIN EDIT DIAM-DIAM!" : "1 BUKU KAS (1 ADMIN)"}
              </text>

              <rect x="320" y="66" width="242" height="32" rx="9" fill={cheated ? "#FFE4E6" : "#F8FAFC"} stroke={cheated ? "#FDA4AF" : "#E2E8F0"} />
              <text x="334" y="86" fill={cheated ? "#E11D48" : "#0F172A"} fontSize="11" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                {cheated ? "Budi : Rp 50rb -> Rp 0 (!)" : "Budi : Rp 50.000  [LUNAS]"}
              </text>

              <rect x="320" y="106" width="242" height="32" rx="9" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="334" y="126" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">
                Sari : Rp 50.000  [LUNAS]
              </text>

              <rect x="320" y="148" width="242" height="34" rx="10" fill={cheated ? "#E11D48" : "#E0F2FE"} />
              <text x="441" y="169" textAnchor="middle" fill={cheated ? "#FFFFFF" : "#0284C7"} fontSize="10.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">
                {cheated ? "1 TITIK RUSAK -> SEMUA PASRAH" : "CUMA 1 PENGELOLA YANG PEGANG"}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[26px] font-extrabold text-[#0F172A] leading-tight">
              {cheated
                ? "Tidak Ada Bukti Pembanding"
                : "Satu Titik Kegagalan"}
            </h3>
            <p className="text-[16px] text-[#334155] leading-relaxed font-medium">
              {cheated
                ? "Dari kas kelas yang diedit, akun IG kena banned sepihak, sampai Krisis Bank 2008. Masalahnya sama: semua bergantung pada 1 pihak."
                : "Web3 lahir untuk memecahkan masalah ini: banyak pihak bisa berbagi data penting tanpa harus pasrah ke 1 bos."}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
