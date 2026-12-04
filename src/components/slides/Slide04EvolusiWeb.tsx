"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Server,
  KeyRound,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const ERAS = [
  {
    id: "web1",
    version: "Web1",
    years: "1990-an",
    verb: "Read-Only",
    headline: "Koran Digital Statis",
    summary:
      "Halaman web statis satu arah. Pengunjung hanya membaca informasi tanpa akun atau interaksi sosial.",
    ownership: "Pemilik Situs Statis",
    ownershipTone: "subtle" as const,
    icon: FileText,
    nextLabel: "Lanjut ke Web2",
    points: [
      "Isinya cuma dibuat pemilik web, pengunjung tinggal baca kayak koran.",
      "Belum ada kolom komentar, akun pribadi, atau transaksi online.",
      "Fokus utama: membuka akses informasi lewat internet pertama kali.",
    ],
  },
  {
    id: "web2",
    version: "Web2",
    years: "2005 - Kini",
    verb: "Read-Write",
    headline: "Era Platform Terpusat",
    summary:
      "Era Instagram, TikTok, dan Shopee. Pengguna bebas bikin konten, tapi semua data dan akun disimpan di server perusahaan.",
    ownership: "Server Perusahaan (Admin Pusat)",
    ownershipTone: "coral" as const,
    icon: Server,
    nextLabel: "Lanjut ke Web3",
    points: [
      "Harus bikin akun email dan password terpisah di tiap aplikasi.",
      "Kalau akun kena banned sepihak atau server tutup, aset digital ikut hilang.",
      "Perusahaan jadi perantara tunggal atas akun, data, dan pendapatan.",
    ],
  },
  {
    id: "web3",
    version: "Web3",
    years: "Era Baru",
    verb: "Read-Write-Own",
    headline: "Kepemilikan Langsung Pengguna",
    summary:
      "Aplikasi web yang penyimpanan data pentingnya terhubung ke blockchain. Akun dan aset digital dipegang langsung lewat dompet digital.",
    ownership: "Langsung di Tangan Pengguna (Wallet)",
    ownershipTone: "azure" as const,
    icon: KeyRound,
    nextLabel: "Ulang dari Web1",
    points: [
      "Login ke banyak aplikasi pakai satu dompet digital (Connect Wallet).",
      "Bukti kepemilikan akun dan aset tercatat terbuka di jaringan.",
      "Tampilan webnya tetap HTML/web biasa, tapi data pentingnya tercatat di blockchain.",
    ],
  },
] as const;

function EraDiagram({ eraId }: { eraId: "web1" | "web2" | "web3" }) {
  if (eraId === "web1") {
    return (
      <svg
        viewBox="0 0 340 165"
        className="w-full max-w-[320px] h-auto"
        role="img"
        aria-label="Diagram Web1: 1 server mengirim halaman statis satu arah ke pembaca"
      >
        {/* Static Server on Left */}
        <rect
          x="22"
          y="46"
          width="96"
          height="74"
          rx="14"
          fill="#FFFFFF"
          stroke="#64748B"
          strokeWidth="1.6"
        />
        <rect x="34" y="60" width="72" height="10" rx="5" fill="#E2E8F0" />
        <rect x="34" y="76" width="52" height="7" rx="3.5" fill="#CBD5E1" />
        <rect x="34" y="88" width="64" height="7" rx="3.5" fill="#CBD5E1" />
        <text
          x="70"
          y="112"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          WEB STATIS
        </text>

        {/* One-way broadcast arrows */}
        <g stroke="#0284C7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M128 83 L204 42" />
          <path d="M196 41 L204 42 L201 49" />
          <path d="M128 83 L204 83" />
          <path d="M198 78 L204 83 L198 88" />
          <path d="M128 83 L204 124" />
          <path d="M201 117 L204 124 L196 125" />
        </g>

        <text
          x="166"
          y="26"
          textAnchor="middle"
          fill="#0284C7"
          fontSize="9"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          SATU ARAH (BACA)
        </text>

        {/* Three passive reader browsers */}
        {[42, 83, 124].map((cy, idx) => (
          <g key={cy}>
            <rect
              x="216"
              y={cy - 14}
              width="102"
              height="28"
              rx="10"
              fill="rgba(255,255,255,0.85)"
              stroke="#CBD5E1"
              strokeWidth="1.4"
            />
            <circle cx="232" cy={cy} r="5" fill="#94A3B8" />
            <text
              x="275"
              y={cy + 3.5}
              textAnchor="middle"
              fill="#475569"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              Pembaca #{idx + 1}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (eraId === "web2") {
    return (
      <svg
        viewBox="0 0 340 165"
        className="w-full max-w-[320px] h-auto"
        role="img"
        aria-label="Diagram Web2: Semua pengguna terhubung ke satu server perusahaan pusat"
      >
        {/* Users on Left */}
        {[38, 83, 128].map((cy, idx) => (
          <g key={cy}>
            <rect
              x="18"
              y={cy - 14}
              width="86"
              height="28"
              rx="10"
              fill="rgba(255,255,255,0.9)"
              stroke="#CBD5E1"
              strokeWidth="1.4"
            />
            <text
              x="61"
              y={cy + 3.5}
              textAnchor="middle"
              fill="#475569"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              User #{idx + 1}
            </text>
            {/* Bidirectional line into central corporate box */}
            <line
              x1="108"
              y1={cy}
              x2="178"
              y2="83"
              stroke="#FB7185"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
          </g>
        ))}

        {/* Big Central Corporate Server (Admin Control) */}
        <rect
          x="182"
          y="28"
          width="140"
          height="110"
          rx="18"
          fill="#FFF1F2"
          stroke="#E11D48"
          strokeWidth="1.8"
        />
        <rect x="200" y="42" width="104" height="22" rx="11" fill="#E11D48" />
        <text
          x="252"
          y="56.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          ADMIN PUSAT
        </text>
        <text
          x="252"
          y="85"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="11"
          fontWeight="800"
          fontFamily="var(--font-plus-jakarta), sans-serif"
        >
          Server Perusahaan
        </text>
        <text
          x="252"
          y="102"
          textAnchor="middle"
          fill="#9F1239"
          fontSize="9"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          IG / TikTok / Shopee
        </text>
        <text
          x="252"
          y="122"
          textAnchor="middle"
          fill="#E11D48"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          BISA BANNED SEPIHAK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 165"
      className="w-full max-w-[320px] h-auto"
      role="img"
      aria-label="Diagram Web3: Pengguna memegang dompet digital sendiri yang terhubung langsung ke jaringan terbuka"
    >
      {/* User + Self-Owned Wallet on Left */}
      <rect
        x="16"
        y="40"
        width="116"
        height="86"
        rx="16"
        fill="#E0F2FE"
        stroke="#0284C7"
        strokeWidth="1.8"
      />
      <rect x="30" y="54" width="88" height="20" rx="10" fill="#0284C7" />
      <text
        x="74"
        y="67"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9"
        fontWeight="700"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        WALLET KAMU
      </text>
      <text
        x="74"
        y="94"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="var(--font-plus-jakarta), sans-serif"
      >
        Kunci Milik Sendiri
      </text>
      <text
        x="74"
        y="111"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        0x71C...976F
      </text>

      {/* Open Mesh of Blockchain Nodes on Right */}
      <g stroke="#0EA5E9" strokeWidth="1.6">
        <line x1="132" y1="83" x2="188" y2="83" />
        <line x1="188" y1="83" x2="246" y2="40" />
        <line x1="188" y1="83" x2="246" y2="126" />
        <line x1="246" y1="40" x2="302" y2="83" />
        <line x1="246" y1="126" x2="302" y2="83" />
        <line x1="246" y1="40" x2="246" y2="126" strokeDasharray="3 3" />
      </g>

      {[
        { cx: 188, cy: 83 },
        { cx: 246, cy: 40 },
        { cx: 246, cy: 126 },
        { cx: 302, cy: 83 },
      ].map((n, idx) => (
        <g key={idx}>
          <circle
            cx={n.cx}
            cy={n.cy}
            r="14"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="1.8"
          />
          <circle cx={n.cx} cy={n.cy} r="4.5" fill="#0EA5E9" />
        </g>
      ))}

      <text
        x="246"
        y="155"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="9"
        fontWeight="700"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        JARINGAN TERBUKA (TANPA 1 ADMIN)
      </text>
    </svg>
  );
}

export function Slide04EvolusiWeb() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeEra = ERAS[selectedIndex];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Evolusi Web"
        title="Web1, Web2, dan Web3"
        subtitle="Klik berurutan dari Web1 sampai Web3 untuk melihat perpindahan kendali data."
      />

      {/* Interactive Step Rail */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="relative mb-5"
      >
        {/* Connecting desktop rail line */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-1/2 left-10 right-10 h-[2px] -translate-y-1/2 bg-[#0284C7]/15"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
          {ERAS.map((era, index) => {
            const isActive = index === selectedIndex;
            const Icon = era.icon;
            return (
              <motion.button
                key={era.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className={`relative text-left rounded-[22px] p-4 transition-all cursor-pointer glass-interactive ${
                  isActive
                    ? "liquid-glass-azure ring-1 ring-[#0284C7]/60"
                    : "liquid-glass-subtle hover:border-[#7DD3FC]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-7 w-7 rounded-full flex items-center justify-center ${
                        isActive
                          ? "bg-[#0284C7] text-white"
                          : "bg-white/80 text-[#475569] border border-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                    <span className="font-extrabold text-lg text-[#0F172A]">
                      {era.version}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#475569]">
                    {era.years}
                  </span>
                </div>

                <div className="font-mono text-xs font-bold tracking-wide text-[#0284C7] uppercase">
                  {era.verb}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Active Era Spotlight Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEra.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: AGAR_SPRING }}
          exit={{ opacity: 0, y: -6, transition: { duration: 0.13 } }}
          className="liquid-glass rounded-[28px] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-[#0284C7] text-white">
                  {activeEra.version}: {activeEra.verb}
                </span>
                <span className="font-mono text-xs text-[#475569]">
                  {activeEra.years}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => (prev + 1) % ERAS.length)}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                <span>{activeEra.nextLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>

            <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight">
              {activeEra.headline}
            </h3>

            <p className="text-[15.5px] text-[#475569] leading-relaxed">
              {activeEra.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {activeEra.points.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[15px] text-[#0F172A] leading-snug"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0284C7] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Custom Architectural Ownership SVG */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="liquid-glass-subtle rounded-[22px] p-4 flex items-center justify-center min-h-[188px]">
              <EraDiagram eraId={activeEra.id} />
            </div>

            <div
              className={`rounded-[18px] px-4 py-3 ${
                activeEra.ownershipTone === "azure"
                  ? "liquid-glass-azure"
                  : activeEra.ownershipTone === "coral"
                    ? "liquid-glass-coral"
                    : "liquid-glass-subtle"
              }`}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#475569] block">
                Pemegang Kendali Data
              </span>
              <span className="text-[15px] font-extrabold text-[#0F172A]">
                {activeEra.ownership}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
