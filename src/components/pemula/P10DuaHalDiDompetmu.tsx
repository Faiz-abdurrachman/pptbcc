"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P10DuaHalDiDompetmu() {
  const [view, setView] = useState<"keys" | "case">("keys");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="16 / Aturan aman & studi kasus nyata"
        analogy="Nomor rekening vs kunci brankas"
        title="Dua hal di dalam dompetmu"
        subtitle="Cukup kenali dua benda ini dan jangan pernah sampai tertukar."
        action={
          <div className="inline-flex items-center rounded-full bg-white/90 border border-[#0F172A]/12 p-1 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => setView("keys")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "keys"
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              2 Kunci Utama
            </button>
            <button
              type="button"
              onClick={() => setView("case")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                view === "case"
                  ? "bg-[#E11D48] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Foto Kasus 8.000 BTC
            </button>
          </div>
        }
      />

      {view === "keys" ? (
        <motion.div
          key="keys"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CALM_EASE }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left: Public Address = Bank Account Number */}
            <div className="liquid-glass rounded-[26px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] text-[#0284C7] px-3.5 py-1 text-[12.5px] font-semibold">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span>Boleh dibagi ke teman</span>
                  </div>
                  <span className="text-[12.5px] font-medium text-[#64748B]">
                    Seperti nomor rekening
                  </span>
                </div>

                <svg viewBox="0 0 380 96" className="w-full h-auto" role="img" aria-label="Kartu Alamat Dompet seperti nomor rekening publik">
                  <rect x="2" y="4" width="376" height="88" rx="16" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
                  <rect x="20" y="20" width="28" height="20" rx="4" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.2" />
                  <text x="60" y="34" fill="#0F172A" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                    Alamat Dompet
                  </text>
                  <rect x="20" y="52" width="340" height="26" rx="8" fill="#F0F9FF" />
                  <text x="32" y="69" fill="#0284C7" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                    0x71C7656EC7ab88b0...976F
                  </text>
                </svg>

                <p className="text-[14px] text-[#475569] leading-[1.5]">
                  Dipakai supaya teman bisa mengirim aset ke kamu. Riwayatnya terbuka di jaringan.
                </p>
              </div>
            </div>

            {/* Right: 12 Secret Words = Master Vault Key */}
            <div className="rounded-[26px] bg-[#FFF1F2]/90 border border-[#FDA4AF] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] text-white px-3.5 py-1 text-[12.5px] font-semibold">
                    <Lock className="w-3.5 h-3.5" strokeWidth={2} />
                    <span>Rahasia mutlak</span>
                  </div>
                  <span className="text-[12.5px] font-medium text-[#BE123C]">
                    Seperti kunci brankas
                  </span>
                </div>

                <svg viewBox="0 0 380 96" className="w-full h-auto" role="img" aria-label="Catatan kertas 12 Kata Rahasia yang tidak boleh difoto">
                  <rect x="2" y="4" width="376" height="88" rx="16" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" />
                  <rect x="20" y="18" width="24" height="24" rx="7" fill="#FFE4E6" />
                  <rect x="27" y="29" width="10" height="8" rx="2" fill="#E11D48" />
                  <path d="M29 29 V26 C29 24 35 24 35 26 V29" fill="none" stroke="#E11D48" strokeWidth="1.6" />
                  <text x="54" y="34" fill="#0F172A" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                    12 Kata Rahasia (Seed Phrase)
                  </text>
                  <rect x="20" y="52" width="340" height="26" rx="8" fill="#FFF1F2" />
                  <text x="32" y="69" fill="#9F1239" fontSize="13" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                    1. apple   2. river   3. cloud   ... (12 kata)
                  </text>
                </svg>

                <p className="text-[14px] text-[#9F1239] leading-[1.5]">
                  Tidak ada tombol <strong>Lupa Password</strong>. Catat di kertas, jangan difoto atau dikirim ke siapa pun.
                </p>
              </div>
            </div>
          </div>

          {/* Real-World Cautionary Case Study: James Howells (UK, 2013-2025) */}
          <div className="rounded-[20px] bg-white/85 border border-[#FDA4AF]/70 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px]">
            <p className="text-[#334155]">
              <strong className="text-[#E11D48]">Studi kasus nyata (James Howells, Inggris 2013-2025):</strong>{" "}
              Hard disk berisi kunci <strong>8.000 Bitcoin</strong> tak sengaja terbuang ke TPA Newport. Asetnya masih utuh di Blockchain, tapi permanen tak bisa dibuka tanpa kunci cadangan.
            </p>
            <a
              href="https://en.wikipedia.org/wiki/Bitcoin_buried_in_Newport_landfill"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] border border-[#FDA4AF] px-3 py-1 text-[11.5px] font-semibold text-[#E11D48] hover:bg-[#FFE4E6] shrink-0 self-start sm:self-center"
            >
              <span>Sumber</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="case"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: CALM_EASE }}
          className="liquid-glass rounded-[28px] p-6 sm:p-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="en.wikipedia.org/wiki/Bitcoin_buried_in_Newport_landfill"
                href="https://en.wikipedia.org/wiki/Bitcoin_buried_in_Newport_landfill"
                imageSrc="/screenshots/case-howells.png"
                imageAlt="Capture asli dokumentasi kasus James Howells dan foto lokasi TPA Docksway Newport Wales tempat hard drive 8.000 Bitcoin terbuang"
                badge="Kasus Nyata (Inggris, 2013-2025)"
                caption="Foto TPA Docksway Newport & ringkasan putusan pengadilan Inggris Januari 2025 terkait hilangnya private key 8.000 Bitcoin."
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#E11D48]">
                Kenapa ini jadi pengingat wajib?
              </p>
              <div className="rounded-2xl bg-white/85 border border-white px-4 py-3.5">
                <p className="text-[14px] font-semibold text-[#0F172A]">
                  Tidak ada CS atau tombol reset
                </p>
                <p className="text-[12.5px] text-[#475569] mt-0.5 leading-snug">
                  8.000 Bitcoin senilai ratusan juta dolar tetap terlihat di Blockchain sampai hari ini, tapi tidak bisa disentuh siapa pun tanpa 12 kata / private key aslinya.
                </p>
              </div>
              <a
                href="https://en.wikipedia.org/wiki/Bitcoin_buried_in_Newport_landfill"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white px-4 py-2 text-[12.5px] font-semibold transition-colors"
              >
                <span>Baca Kronologi Lengkap</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
