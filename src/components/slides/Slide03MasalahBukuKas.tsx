"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, AlertOctagon, HelpCircle, Landmark } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

export function Slide03MasalahBukuKas() {
  const [cheated, setCheated] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Fase 1 / Kenapa Lahir?"
        title="Teka-Teki Buku Kas Tongkrongan"
        subtitle="Sebelum kenal istilah ribet, lihat masalah dasar saat 1 orang jadi admin."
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
              <span>Bendahara Curang!</span>
            </motion.button>
          </div>
        }
      />

      {/* Interactive Concrete Toy Problem Stage */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Bespoke Visual: 1 Central Notebook vs 4 Powerless Classmates */}
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 600 218"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi 1 bendahara memegang satu-satunya buku kas kelas dibandingkan 4 teman sekelas yang tidak punya salinan bukti"
            >
              {/* Connection lines from 4 classmates to 1 notebook */}
              {[42, 92, 142, 192].map((y) => (
                <path
                  key={y}
                  d={`M156 ${y} H248 L292 112`}
                  fill="none"
                  stroke={cheated ? "#FDA4AF" : "#94A3B8"}
                  strokeWidth="2"
                  strokeDasharray={cheated ? "5 4" : undefined}
                />
              ))}

              {/* Left Column: 4 Classmates */}
              {[
                { y: 42, name: "Budi", status: cheated ? "Gak punya bukti!" : "Bayar 50rb" },
                { y: 92, name: "Sari", status: cheated ? "Pasrah percaya..." : "Bayar 50rb" },
                { y: 142, name: "Raka", status: cheated ? "Cuma bisa nebak" : "Bayar 50rb" },
                { y: 192, name: "Dina", status: cheated ? "Gak bisa cek!" : "Bayar 50rb" },
              ].map((p) => (
                <g key={p.name}>
                  <rect
                    x="14"
                    y={p.y - 18}
                    width="142"
                    height="36"
                    rx="12"
                    fill={cheated ? "#FFF1F2" : "#FFFFFF"}
                    stroke={cheated ? "#FDA4AF" : "#CBD5E1"}
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="34"
                    cy={p.y}
                    r="9"
                    fill={cheated ? "#FFE4E6" : "#E0F2FE"}
                  />
                  <text
                    x="34"
                    y={p.y + 3.5}
                    textAnchor="middle"
                    fill={cheated ? "#E11D48" : "#0284C7"}
                    fontSize="9"
                    fontWeight="800"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {p.name[0]}
                  </text>
                  <text
                    x="51"
                    y={p.y - 2}
                    fill="#0F172A"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="var(--font-plus-jakarta), sans-serif"
                  >
                    {p.name}
                  </text>
                  <text
                    x="51"
                    y={p.y + 11}
                    fill={cheated ? "#E11D48" : "#64748B"}
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {p.status}
                  </text>
                </g>
              ))}

              {/* Right Big Card: 1 Single Central Ledger Held by 1 Admin */}
              <rect
                x="296"
                y="18"
                width="288"
                height="184"
                rx="20"
                fill={cheated ? "#FFF1F2" : "#FFFFFF"}
                stroke={cheated ? "#E11D48" : "#0284C7"}
                strokeWidth="2.2"
              />
              {/* Notebook Binding Rings */}
              {[48, 86, 124, 162].map((ry) => (
                <rect
                  key={ry}
                  x="288"
                  y={ry}
                  width="16"
                  height="8"
                  rx="4"
                  fill={cheated ? "#E11D48" : "#0284C7"}
                />
              ))}

              {/* Admin Badge */}
              <rect
                x="320"
                y="32"
                width="172"
                height="24"
                rx="12"
                fill={cheated ? "#E11D48" : "#0F172A"}
              />
              <text
                x="406"
                y="47.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {cheated ? "ADMIN EDIT DIAM-DIAM!" : "1 BUKU KAS (1 ADMIN)"}
              </text>

              {/* Ledger Entries */}
              <rect
                x="320"
                y="68"
                width="242"
                height="32"
                rx="9"
                fill={cheated ? "#FFE4E6" : "#F8FAFC"}
                stroke={cheated ? "#FDA4AF" : "#E2E8F0"}
              />
              <text
                x="334"
                y="88"
                fill={cheated ? "#E11D48" : "#0F172A"}
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {cheated ? "Budi : Rp 50rb -> Rp 0 (!)" : "Budi : Rp 50.000  [LUNAS]"}
              </text>

              <rect
                x="320"
                y="108"
                width="242"
                height="32"
                rx="9"
                fill="#F8FAFC"
                stroke="#E2E8F0"
              />
              <text
                x="334"
                y="128"
                fill="#0F172A"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                Sari : Rp 50.000  [LUNAS]
              </text>

              {/* Verdict Footer inside Notebook */}
              <rect
                x="320"
                y="152"
                width="242"
                height="34"
                rx="10"
                fill={cheated ? "#E11D48" : "#E0F2FE"}
              />
              <text
                x="441"
                y="173"
                textAnchor="middle"
                fill={cheated ? "#FFFFFF" : "#0284C7"}
                fontSize="10.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {cheated
                  ? "1 TITIK RUSAK -> SEMUA PASRAH"
                  : "CUMA BENDAHARA YANG PEGANG"}
              </text>
            </svg>
          </div>

          {/* Right Context: Campus + Real World 2008 */}
          <div className="lg:col-span-4 space-y-3">
            <div className="liquid-glass-subtle rounded-[20px] p-4">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#0284C7] block mb-1">
                Masalah di Kampus
              </span>
              <p className="text-[14.5px] text-[#0F172A] font-semibold leading-snug">
                1 admin pegang Excel kas kelas atau server voting BEM. Kalau
                diedit atau hilang, tidak ada pembanding.
              </p>
            </div>

            <div className="liquid-glass-coral rounded-[20px] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E11D48] mb-1">
                <Landmark className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>Skala Dunia (Krisis 2008)</span>
              </div>
              <p className="text-[14px] text-[#0F172A] leading-snug">
                Bank besar bangkrut, dana nasabah beku. Semua orang sadar
                berbahayanya menggantungkan kepercayaan ke 1 perantara.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bold Open Challenge Prompt Driving Slide 4 */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[22px] px-5 py-4 flex items-start sm:items-center gap-3.5 border-l-4 border-l-[#0284C7]"
      >
        <HelpCircle
          className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5 sm:mt-0"
          strokeWidth={1.75}
        />
        <p className="text-[15.5px] sm:text-[16.5px] text-[#0F172A] font-extrabold leading-snug">
          Tantangan: Gimana cara nyatet uang kas bareng-bareng,{" "}
          <span className="text-[#0284C7]">
            tanpa ada satu pun bos atau admin?
          </span>
        </p>
      </motion.div>
    </div>
  );
}
