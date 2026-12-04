"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fingerprint,
  Network,
  Cpu,
  ShieldCheck,
  Fuel,
  Quote,
  Wrench,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const CONCEPTS = [
  {
    id: "hashing",
    label: "Hashing",
    icon: Fingerprint,
    analogyTitle: "Blender Jus Buah (Satu Arah)",
    analogyText:
      "Masuk sepotong atau sekarung alpukat, keluarnya tetap segelas jus ukuran sama dan tidak bisa dibalikkan jadi buah utuh. Tambah sebutir garam, rasanya berubah total.",
    techTitle: "Sidik Jari Digital & Avalanche Effect",
    techBadges: ["SHA-256", "Satu Arah"],
    techText:
      "Fungsi matematika satu arah yang mengubah input ukuran berapa pun menjadi kode acak dengan panjang tetap. Ubah 1 huruf atau spasi, seluruh hasilnya langsung berubah drastis.",
    quote:
      "Hash bukan enkripsi yang bisa dibuka balik. Hash itu sidik jari digital: beda satu titik, sidik jarinya berubah total.",
  },
  {
    id: "node",
    label: "Node",
    icon: Network,
    analogyTitle: "50 Mahasiswa Pegang Buku Kas Identik",
    analogyText:
      "Satu kelas berisi 50 mahasiswa masing-masing mencatat kas serentak. Kalau satu buku diedit diam-diam atau hilang, 49 buku lainnya langsung menolak dan melindungi data asli.",
    techTitle: "Jaringan Komputer Independen",
    techBadges: ["Peer-to-Peer", "Salinan Data", "Verifikasi"],
    techText:
      "Komputer independen di seluruh dunia yang menyimpan salinan catatan transaksi, mengecek transaksi baru, dan menyebarkannya ke jaringan tanpa satu gedung server pusat.",
    quote:
      "Blockchain tidak punya satu gedung server pusat kayak Instagram. Ribuan komputer milik orang-orang inilah servernya.",
  },
  {
    id: "pow",
    label: "Proof of Work",
    icon: Cpu,
    analogyTitle: "Lomba Cepat Hitung Soal Kombinasi Rumit",
    analogyText:
      "Dosen kasih soal tebak angka rumit tanpa rumus pintas. Mahasiswa tercepat yang menemukan jawaban pas berhak mencatat papan kas dan dapat honor. Teman lain tinggal cek benarnya dalam 2 detik.",
    techTitle: "Konsensus Adu Daya Komputasi (Mining)",
    techBadges: ["Bitcoin", "Nonce", "Listrik Tinggi"],
    techText:
      "Miner memakai daya komputasi tinggi untuk menebak angka acak (nonce) sampai menghasilkan hash sesuai syarat jaringan. Sangat aman, tapi memakan listrik besar.",
    quote:
      "Di PoW, hak mencatat blok tidak dipilih lewat voting, tapi dimenangkan lewat bukti kerja keras komputer.",
  },
  {
    id: "pos",
    label: "Proof of Stake",
    icon: ShieldCheck,
    analogyTitle: "Setor KTM + Uang Jaminan Panitia Kas",
    analogyText:
      "Calon panitia kas menitipkan KTM dan uang jaminan di loker transparan. Sistem memilih acak sesuai besar jaminan. Jujur dapat honor, tapi kalau curang uang jaminannya langsung hangus disita.",
    techTitle: "Konsensus Berbasis Aset Jaminan (Staking)",
    techBadges: ["Ethereum", "Validator", "Slashing"],
    techText:
      "Validator mengunci aset kripto (staking) sebagai jaminan kejujuran. Kalau memvalidasi data palsu, aset otomatis dipotong (slashing). Jauh lebih hemat listrik dibanding PoW.",
    quote:
      "PoW mengamankan jaringan pakai tenaga listrik. PoS mengamankan jaringan pakai risiko kehilangan uang jaminan.",
  },
  {
    id: "gas",
    label: "Gas Fee",
    icon: Fuel,
    analogyTitle: "Tarif Ojol Jam Pulang Kuliah & Hujan Deras",
    analogyText:
      "Saat jalan sepi ongkos murah. Saat ramai tarif naik dan yang buru-buru bisa kasih tip ekstra. Kirim sebungkus nasi jelas lebih murah daripada angkut galon dan lemari.",
    techTitle: "Ongkos Komputasi & Rem Anti-Spam",
    techBadges: ["Komputasi", "Upah Validator", "Anti-Spam"],
    techText:
      "Biaya komputasi yang dibayar pengguna ke validator untuk memproses transaksi atau Smart Contract. Mencegah orang iseng bikin program looping tanpa henti (infinite loop) untuk bikin jaringan macet.",
    quote:
      "Gas fee bukan pajak ke pemilik blockchain, karena tidak ada pemiliknya. Itu murni ongkos komputasi validator sekaligus rem anti-spam.",
  },
] as const;

type ConceptId = (typeof CONCEPTS)[number]["id"];

function AnalogyVisual({ id }: { id: ConceptId }) {
  if (id === "hashing") {
    return (
      <svg viewBox="0 0 360 76" className="w-full h-auto" aria-hidden="true">
        <rect x="8" y="14" width="94" height="48" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
        <text x="55" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">INPUT BEBAS</text>
        <text x="55" y="49" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">1 potong / 1 karung</text>
        <path d="M108 38 H134 M128 33 L134 38 L128 43" stroke="#0284C7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="140" y="10" width="76" height="56" rx="14" fill="#0284C7" />
        <text x="178" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">BLENDER</text>
        <text x="178" y="50" textAnchor="middle" fill="#BAE6FD" fontSize="8" fontWeight="600" fontFamily="var(--font-jetbrains-mono), monospace">1 ARAH</text>
        <path d="M222 38 H248 M242 33 L248 38 L242 43" stroke="#0284C7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="254" y="14" width="98" height="48" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        <text x="303" y="34" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">1 GELAS JUS</text>
        <text x="303" y="49" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">Ukuran tetap 64 char</text>
      </svg>
    );
  }

  if (id === "node") {
    return (
      <svg viewBox="0 0 360 76" className="w-full h-auto" aria-hidden="true">
        {[
          { x: 14, label: "Kas #1", ok: true },
          { x: 84, label: "Kas #2", ok: true },
          { x: 154, label: "Diedit!", ok: false },
          { x: 224, label: "Kas #4", ok: true },
          { x: 294, label: "Kas #50", ok: true },
        ].map((b) => (
          <g key={b.label}>
            <rect
              x={b.x}
              y="14"
              width="58"
              height="48"
              rx="11"
              fill={b.ok ? "#ECFDF5" : "#FFF1F2"}
              stroke={b.ok ? "#059669" : "#E11D48"}
              strokeWidth="1.5"
            />
            <text
              x={b.x + 29}
              y="35"
              textAnchor="middle"
              fill={b.ok ? "#059669" : "#E11D48"}
              fontSize="9"
              fontWeight="800"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {b.label}
            </text>
            <text
              x={b.x + 29}
              y="50"
              textAnchor="middle"
              fill="#475569"
              fontSize="8"
              fontWeight="700"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {b.ok ? "SAMA" : "DITOLAK"}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "pow") {
    return (
      <svg viewBox="0 0 360 76" className="w-full h-auto" aria-hidden="true">
        <rect x="8" y="14" width="110" height="48" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
        <text x="63" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700" fontFamily="var(--font-jetbrains-mono), monospace">TEBAK ANGKA</text>
        <text x="63" y="49" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">Adu cepat komputasi</text>
        <path d="M124 38 H148 M142 33 L148 38 L142 43" stroke="#0284C7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="154" y="14" width="90" height="48" rx="12" fill="#0284C7" />
        <text x="199" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">KETEMU!</text>
        <text x="199" y="49" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">Tulis blok baru</text>
        <path d="M250 38 H274 M268 33 L274 38 L268 43" stroke="#059669" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="280" y="14" width="72" height="48" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
        <text x="316" y="34" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">CEK 2 DET</text>
        <text x="316" y="49" textAnchor="middle" fill="#0F172A" fontSize="8" fontFamily="var(--font-plus-jakarta), sans-serif">Semua setuju</text>
      </svg>
    );
  }

  if (id === "pos") {
    return (
      <svg viewBox="0 0 360 76" className="w-full h-auto" aria-hidden="true">
        <rect x="8" y="14" width="114" height="48" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        <text x="65" y="34" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">SETOR JAMINAN</text>
        <text x="65" y="49" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">KTM + Aset Staking</text>
        <path d="M128 38 H152" stroke="#0284C7" strokeWidth="1.6" />
        <path d="M152 24 H168 M152 52 H168 M152 24 V52" stroke="#0284C7" strokeWidth="1.6" fill="none" />
        <rect x="172" y="10" width="180" height="24" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
        <text x="262" y="25.5" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">JUJUR -&gt; DAPAT HONOR</text>
        <rect x="172" y="42" width="180" height="24" rx="9" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.4" />
        <text x="262" y="57.5" textAnchor="middle" fill="#E11D48" fontSize="9" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">CURANG -&gt; SITA (SLASHING)</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 76" className="w-full h-auto" aria-hidden="true">
      <rect x="8" y="14" width="154" height="48" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
      <text x="85" y="33" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">SEPI &amp; RINGAN</text>
      <text x="85" y="49" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">Kirim data kecil = Gas murah</text>
      <text x="180" y="42" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">VS</text>
      <rect x="198" y="14" width="154" height="48" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.4" />
      <text x="275" y="33" textAnchor="middle" fill="#E11D48" fontSize="9.5" fontWeight="800" fontFamily="var(--font-jetbrains-mono), monospace">RAMAI &amp; BERAT</text>
      <text x="275" y="49" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontFamily="var(--font-plus-jakarta), sans-serif">Jam padat / kode berat = Naik</text>
    </svg>
  );
}

export function Slide10UnderTheHoodMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CONCEPTS[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Under the Hood"
        title="Peta 5 Konsep Inti Mesin Blockchain"
        subtitle="Klik berurutan dari 01 sampai 05 untuk melihat analogi kampus dan fakta teknisnya."
        rightSlot={
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % CONCEPTS.length)}
            className="liquid-pill rounded-full px-3.5 py-2 font-mono text-xs font-bold text-[#0284C7] hover:border-[#7DD3FC] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>
              {activeIndex < CONCEPTS.length - 1
                ? `Lanjut 0${activeIndex + 2}`
                : "Ulang 01"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        }
      />

      {/* Interactive 5-Concept Pill Selector */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="flex flex-wrap gap-2 mb-5"
        role="tablist"
        aria-label="Lima konsep inti mesin blockchain"
      >
        {CONCEPTS.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = idx === activeIndex;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className={`relative rounded-full px-4 py-2 text-[13.5px] sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                isSelected
                  ? "text-white"
                  : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="concept-pill-bg"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0284C7] shadow-[0_10px_22px_-8px_rgba(2,132,199,0.55)]"
                />
              )}
              <span
                className={`relative z-10 font-mono text-[11px] font-bold ${
                  isSelected ? "text-[#BAE6FD]" : "text-[#0284C7]"
                }`}
              >
                0{idx + 1}
              </span>
              <Icon className="w-4 h-4 relative z-10" strokeWidth={1.5} />
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Active Concept Side-by-Side Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: AGAR_SPRING }}
          exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Analogy Side with Visual Diagram */}
            <div className="liquid-glass rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569] bg-white/80 border border-white px-3 py-1 rounded-full">
                    <BookOpen className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
                    Analogi Anak Kuliah
                  </span>
                  <div className="h-9 w-9 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center">
                    <ActiveIcon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="text-xl sm:text-[22px] font-extrabold text-[#0F172A] tracking-tight mb-2.5">
                  {current.analogyTitle}
                </h3>

                <p className="text-[14.5px] sm:text-[15px] text-[#475569] leading-relaxed">
                  {current.analogyText}
                </p>
              </div>

              <div className="rounded-[18px] bg-white/65 border border-white p-2.5">
                <AnalogyVisual id={current.id} />
              </div>
            </div>

            {/* Technical Fact Side */}
            <div className="liquid-glass-azure rounded-[26px] p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                    <Wrench className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Fakta Teknis
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.techBadges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono text-[11px] font-semibold text-[#0284C7] bg-white/85 border border-white px-2.5 py-0.5 rounded-full"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl sm:text-[22px] font-extrabold text-[#0F172A] tracking-tight mb-2.5">
                  {current.techTitle}
                </h3>

                <p className="text-[15px] sm:text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
                  {current.techText}
                </p>
              </div>

              {/* Mentor Quote embedded cleanly for tighter vertical visual balance */}
              <div className="mt-5 pt-4 border-t border-[#0284C7]/20 flex items-start gap-2.5">
                <Quote
                  className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <p className="text-[14px] italic font-semibold text-[#0F172A] leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
