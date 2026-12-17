"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeftRight, Wallet, Vote, GraduationCap, Route, CreditCard } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CASES = [
  {
    id: "uang",
    label: "Kirim Uang",
    cargo: "KIRIM UANG",
    cargoSub: "TRANSFER TANPA BANK",
    icon: ArrowLeftRight,
    note: "Pengiriman aset langsung antar pengguna lintas negara dalam hitungan detik.",
  },
  {
    id: "kas",
    label: "Kas Kelas",
    cargo: "KAS KELAS",
    cargoSub: "IURAN TERBUKA",
    icon: Wallet,
    note: "Catatan iuran terbuka untuk semua, tidak bisa diubah diam-diam oleh satu orang.",
  },
  {
    id: "voting",
    label: "Voting BEM",
    cargo: "VOTING BEM",
    cargoSub: "SUARA TERKUNCI",
    icon: Vote,
    note: "Setiap suara tercatat permanen dan bisa dicek bersama tanpa celah manipulasi.",
  },
  {
    id: "ijazah",
    label: "Ijazah UNU",
    cargo: "IJAZAH UNU",
    cargoSub: "BUKTI KEASLIAN",
    icon: GraduationCap,
    note: "Keaslian ijazah bisa diverifikasi perusahaan langsung tanpa tunggu surat fisik.",
  },
] as const;

interface Slide05BlockchainJalanTolProps {
  eyebrow?: string;
}

export function Slide05BlockchainJalanTol({
  eyebrow = "01 WHAT / Jangan Sampai Ketuker",
}: Slide05BlockchainJalanTolProps) {
  const [activeId, setActiveId] = useState<string>(CASES[0].id);
  const current = CASES.find((c) => c.id === activeId) ?? CASES[0];

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow={eyebrow}
        title="Bedanya Blockchain dan Crypto"
        subtitle="Bayangkan jalan tol: Blockchain adalah jalannya, Crypto adalah saldo e-Toll-nya."
      />

      {/* Interactive Highway Stage */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-4 sm:p-5 mb-3.5"
      >
        <svg
          viewBox="0 0 840 194"
          className="w-full h-auto max-h-[210px]"
          role="img"
          aria-label="Analogi Jalan Tol: Blockchain adalah jalan tol 24/7, kendaraan membawa data transaksi atau aplikasi, dan Crypto adalah saldo e-Toll untuk membuka gerbang"
        >
          <defs>
            <linearGradient id="tolDeckV2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#CBEAFE" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="etollCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>

          {/* Ground baseline & Bridge Pillars */}
          <line x1="24" y1="176" x2="816" y2="176" stroke="#BAE6FD" strokeWidth="1.5" />
          {[80, 212, 628, 760].map((x) => (
            <rect
              key={x}
              x={x - 9}
              y="140"
              width="18"
              height="36"
              rx="4"
              fill="#FFFFFF"
              stroke="#7DD3FC"
              strokeWidth="1.5"
            />
          ))}

          {/* Highway Deck (Blockchain) */}
          <rect
            x="24"
            y="116"
            width="792"
            height="24"
            rx="10"
            fill="url(#tolDeckV2)"
            stroke="#0284C7"
            strokeWidth="1.8"
          />
          <line
            x1="46"
            y1="128"
            x2="794"
            y2="128"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeDasharray="14 10"
            strokeLinecap="round"
          />

          {/* Road Label Pill */}
          <rect
            x="248"
            y="150"
            width="344"
            height="30"
            rx="15"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
          <text
            x="420"
            y="169"
            textAnchor="middle"
            fill="#0284C7"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            BLOCKCHAIN = JALAN TOL (24/7)
          </text>

          {/* Vehicle: What travels on the Blockchain */}
          <motion.g
            animate={{ x: [0, 12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect
              x="124"
              y="10"
              width="196"
              height="22"
              rx="11"
              fill="#FFFFFF"
              stroke="#BAE6FD"
              strokeWidth="1.3"
            />
            <text
              x="222"
              y="24.5"
              textAnchor="middle"
              fill="#475569"
              fontSize="9"
              fontWeight="800"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              YANG LEWAT DI JALAN TOL
            </text>
            <line
              x1="222"
              y1="32"
              x2="222"
              y2="46"
              stroke="#7DD3FC"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Motion lines behind truck */}
            <line x1="68" y1="72" x2="96" y2="72" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
            <line x1="56" y1="85" x2="96" y2="85" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
            <line x1="74" y1="98" x2="96" y2="98" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />

            {/* Cargo Box */}
            <rect
              x="108"
              y="48"
              width="172"
              height="68"
              rx="12"
              fill="#FFFFFF"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <rect x="110" y="50" width="168" height="12" rx="6" fill="#E0F2FE" />
            <text
              x="194"
              y="84"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {current.cargo}
            </text>
            <text
              x="194"
              y="101"
              textAnchor="middle"
              fill="#0284C7"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {current.cargoSub}
            </text>

            {/* Cabin */}
            <path
              d="M280 65 L312 65 C320 65, 326 70, 331 81 L339 93 C341 96, 342 100, 342 105 L342 110 C342 114, 339 116, 335 116 L280 116 Z"
              fill="#F0F9FF"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <path
              d="M289 72 L309 72 C314 72, 319 75, 322 83 L327 90 L289 90 Z"
              fill="#BAE6FD"
            />

            {/* Wheels */}
            <circle cx="154" cy="116" r="11" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="154" cy="116" r="3.5" fill="#E0F2FE" />
            <circle cx="310" cy="116" r="11" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="310" cy="116" r="3.5" fill="#E0F2FE" />
          </motion.g>

          {/* Direction indicator arrow to Toll Gate */}
          <g>
            <line
              x1="384"
              y1="84"
              x2="466"
              y2="84"
              stroke="#7DD3FC"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <path
              d="M460 77 L470 84 L460 91"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="426"
              y="72"
              textAnchor="middle"
              fill="#64748B"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              BAYAR LEWAT
            </text>
          </g>

          {/* Right Side: Crypto = E-Toll Card + Gate */}
          <rect x="498" y="8" width="292" height="26" rx="13" fill="#0F172A" />
          <text
            x="644"
            y="24.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            CRYPTO = SALDO E-TOLL (BTC / ETH)
          </text>

          {/* Animated E-Toll Card tapping the gate reader */}
          <motion.g
            animate={{ x: [0, 7, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect
              x="500"
              y="50"
              width="112"
              height="58"
              rx="10"
              fill="url(#etollCard)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <rect x="512" y="61" width="16" height="11" rx="2.5" fill="#E0F2FE" />
            <text
              x="512"
              y="87"
              fill="#BAE6FD"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              KARTU E-TOLL
            </text>
            <text
              x="512"
              y="100"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="800"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              BTC / ETH
            </text>
            {/* Contactless mini arcs on card */}
            <path d="M594 64 Q600 70 594 76" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M599 61 Q607 70 599 79" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Contactless Tap Signal */}
          <path d="M627 72 Q634 79 627 86" fill="none" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M634 67 Q643 79 634 91" fill="none" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />

          {/* Reader Post & Open Barrier */}
          <rect x="652" y="54" width="22" height="62" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="663" cy="64" r="3.5" fill="#059669" />
          <rect x="657" y="74" width="12" height="18" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
          <line x1="674" y1="98" x2="718" y2="62" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />

          {/* Toll Booth */}
          <rect x="726" y="52" width="66" height="64" rx="10" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.6" />
          <rect x="735" y="61" width="48" height="24" rx="5" fill="#E0F2FE" stroke="#BAE6FD" />
          <text
            x="759"
            y="100"
            textAnchor="middle"
            fill="#475569"
            fontSize="8"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            GERBANG
          </text>
          <text
            x="759"
            y="110"
            textAnchor="middle"
            fill="#059669"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            TERBUKA
          </text>
        </svg>

        {/* Integrated Vehicle Cargo Switcher */}
        <div className="mt-3 pt-3 border-t border-white/80 flex flex-col lg:flex-row lg:items-center gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] font-semibold mr-1">
              Contoh yang lewat:
            </span>
            {CASES.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  whileTap={{ scale: 0.97 }}
                  transition={AGAR_SPRING}
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    active
                      ? "text-white"
                      : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="jalan-tol-pill-v2"
                      transition={AGAR_SPRING}
                      className="absolute inset-0 rounded-full bg-[#0284C7] shadow-sm"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" strokeWidth={1.5} />
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex-1 min-h-[24px] flex items-center lg:pl-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14 }}
                className="text-[13.5px] text-[#334155] font-medium leading-snug"
              >
                {current.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Two Unmistakable Takeaway Cards: Blockchain vs Crypto */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[22px] p-4 sm:px-5 border border-[#7DD3FC]/80 flex items-start gap-3.5"
        >
          <div className="w-9 h-9 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Route className="w-4.5 h-4.5" strokeWidth={1.6} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[16px] font-bold text-[#0F172A]">Blockchain</h3>
              <span className="font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#E0F2FE] text-[#0284C7]">
                Jalan Tolnya
              </span>
            </div>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              Infrastruktur pencatatan terbuka yang menyala 24/7. Bisa dipakai kirim uang maupun data aplikasi lain.
            </p>
          </div>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-subtle rounded-[22px] p-4 sm:px-5 flex items-start gap-3.5"
        >
          <div className="w-9 h-9 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center shrink-0 mt-0.5">
            <CreditCard className="w-4.5 h-4.5" strokeWidth={1.6} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[16px] font-bold text-[#0F172A]">Crypto</h3>
              <span className="font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#334155]">
                Saldo e-Toll-nya
              </span>
            </div>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              Aset digital (seperti BTC atau ETH) untuk membayar biaya akses agar jalan tol terus dijaga jaringan.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
