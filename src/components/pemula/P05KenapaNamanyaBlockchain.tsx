"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P05KenapaNamanyaBlockchain() {
  const [changed, setChanged] = useState(false);
  const [view, setView] = useState<"sim" | "real">("sim");

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="08 / Kenapa data lama sulit diubah?"
        analogy="Segel kuitansi berantai"
        title='Kenapa namanya "Block-Chain"?'
        subtitle="Setiap Blok menyimpan segel kode Blok sebelumnya hingga saling mengunci."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-white/90 border border-[#0F172A]/12 p-1 text-[12px] font-medium">
              <button
                type="button"
                onClick={() => setView("sim")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  view === "sim"
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Simulasi
              </button>
              <button
                type="button"
                onClick={() => setView("real")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  view === "real"
                    ? "bg-[#0284C7] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Blok Asli Ethereum
              </button>
            </div>
            {view === "sim" && (
              <>
                <button
                  type="button"
                  onClick={() => setChanged((v) => !v)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    changed
                      ? "bg-[#E11D48] text-white"
                      : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
                  }`}
                >
                  {changed ? "Blok 2 diubah" : "Coba ubah Blok 2"}
                </button>
                {changed && (
                  <button
                    type="button"
                    onClick={() => setChanged(false)}
                    aria-label="Kembalikan semula"
                    className="rounded-full p-2 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                )}
              </>
            )}
          </div>
        }
      />

      <motion.div
        key={view}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        {view === "real" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <RealSiteFrame
                urlLabel="eth.blockscout.com/blocks"
                href="https://eth.blockscout.com/blocks"
                imageSrc="/screenshots/eth-blocks.png"
                imageAlt="Capture asli daftar Blok yang baru saja dicetak di jaringan utama Ethereum lengkap dengan nomor blok, jumlah transaksi, dan validator"
                badge="Blok Asli Ethereum"
                caption="Setiap ~12 detik, jaringan Ethereum mencetak 1 Blok baru yang menampung ratusan transaksi dan terhubung permanen ke Blok sebelumnya."
              />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[13px] font-semibold text-[#0284C7]">
                Apa yang terlihat di tiap Blok asli?
              </p>
              <div className="rounded-2xl bg-white/85 border border-white px-4 py-3.5">
                <p className="text-[14px] font-semibold text-[#0F172A]">
                  Nomor Blok berurutan + 200+ transaksi
                </p>
                <p className="text-[12.5px] text-[#475569] mt-0.5 leading-snug">
                  Di dalam tiap nomor blok (misal #26655850) tersimpan ratusan transaksi sekaligus beserta segel Hash dan Parent Hash.
                </p>
              </div>
              <a
                href="https://eth.blockscout.com/blocks"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2 text-[12.5px] font-semibold transition-colors"
              >
                <span>Lihat Blok Live di Blockscout</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <>
        {/* Precision Interlocking Block-Chain SVG */}
        <svg
          viewBox="0 0 820 245"
          className="w-full h-auto max-h-[260px]"
          role="img"
          aria-label="Diagram 3 blok terhubung oleh kode segel; mengubah Blok 2 mengubah segelnya menjadi #X99 sehingga rantai ke Blok 3 putus"
        >
          {/* BLOCK 1 */}
          <g>
            <rect x="18" y="24" width="222" height="196" rx="20" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.6" />
            <rect x="34" y="40" width="190" height="28" rx="8" fill="#F0F9FF" />
            <text x="46" y="58" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Blok 1
            </text>
            <text x="212" y="58" textAnchor="end" fill="#059669" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Terkunci
            </text>

            <rect x="34" y="82" width="190" height="52" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <text x="46" y="100" fill="#64748B" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Isi catatan
            </text>
            <text x="46" y="121" fill="#0F172A" fontSize="14" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Ani bayar Rp 50.000
            </text>

            <text x="36" y="162" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel lalu
            </text>
            <text x="220" y="162" textAnchor="end" fill="#475569" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Awal
            </text>

            <rect x="34" y="176" width="190" height="28" rx="8" fill="#E0F2FE" />
            <text x="46" y="194" fill="#0369A1" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel Blok 1
            </text>
            <text x="212" y="194" textAnchor="end" fill="#0284C7" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              #A12
            </text>
          </g>

          {/* CHAIN LINK 1 -> 2 (Always Intact) */}
          <g>
            <path d="M240 190 C272 190, 266 158, 298 158" fill="none" stroke="#0284C7" strokeWidth="2.4" />
            <circle cx="270" cy="174" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="263" y="170" width="8" height="8" rx="4" fill="none" stroke="#0284C7" strokeWidth="1.8" />
            <rect x="269" y="170" width="8" height="8" rx="4" fill="none" stroke="#0284C7" strokeWidth="1.8" />
          </g>

          {/* BLOCK 2 */}
          <g>
            <rect
              x="298"
              y="24"
              width="222"
              height="196"
              rx="20"
              fill={changed ? "#FFF1F2" : "#FFFFFF"}
              stroke={changed ? "#FB7185" : "#BAE6FD"}
              strokeWidth="1.8"
            />
            <rect x="314" y="40" width="190" height="28" rx="8" fill={changed ? "#FFE4E6" : "#F0F9FF"} />
            <text x="326" y="58" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Blok 2
            </text>
            <text x="492" y="58" textAnchor="end" fill={changed ? "#E11D48" : "#059669"} fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {changed ? "Segel berubah" : "Terkunci"}
            </text>

            <rect
              x="314"
              y="82"
              width="190"
              height="52"
              rx="12"
              fill={changed ? "#FFFFFF" : "#F8FAFC"}
              stroke={changed ? "#FDA4AF" : "#E2E8F0"}
              strokeWidth="1.2"
            />
            <text x="326" y="100" fill="#64748B" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Isi catatan
            </text>
            <text x="326" y="121" fill={changed ? "#E11D48" : "#0F172A"} fontSize="14" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {changed ? "Budi bayar Rp 50 juta" : "Budi bayar Rp 50.000"}
            </text>

            <text x="316" y="162" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel lalu
            </text>
            <text x="500" y="162" textAnchor="end" fill="#0284C7" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              #A12
            </text>

            <rect x="314" y="176" width="190" height="28" rx="8" fill={changed ? "#E11D48" : "#E0F2FE"} />
            <text x="326" y="194" fill={changed ? "#FFE4E6" : "#0369A1"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel Blok 2
            </text>
            <text x="492" y="194" textAnchor="end" fill={changed ? "#FFFFFF" : "#0284C7"} fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {changed ? "#X99" : "#B47"}
            </text>
          </g>

          {/* CHAIN LINK 2 -> 3 (Snaps on change) */}
          <g>
            <path
              d="M520 190 C552 190, 546 158, 578 158"
              fill="none"
              stroke={changed ? "#E11D48" : "#0284C7"}
              strokeWidth="2.4"
              strokeDasharray={changed ? "5 5" : "none"}
            />
            <circle
              cx="550"
              cy="174"
              r="14"
              fill={changed ? "#FFF1F2" : "#E0F2FE"}
              stroke={changed ? "#E11D48" : "#0284C7"}
              strokeWidth="1.6"
            />
            {changed ? (
              <path d="M545 169 L555 179 M555 169 L545 179" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <>
                <rect x="543" y="170" width="8" height="8" rx="4" fill="none" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="549" y="170" width="8" height="8" rx="4" fill="none" stroke="#0284C7" strokeWidth="1.8" />
              </>
            )}
          </g>

          {/* BLOCK 3 */}
          <g>
            <rect
              x="578"
              y="24"
              width="222"
              height="196"
              rx="20"
              fill={changed ? "#FFF1F2" : "#FFFFFF"}
              stroke={changed ? "#FB7185" : "#BAE6FD"}
              strokeWidth="1.6"
            />
            <rect x="594" y="40" width="190" height="28" rx="8" fill={changed ? "#FFE4E6" : "#F0F9FF"} />
            <text x="606" y="58" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Blok 3
            </text>
            <text x="772" y="58" textAnchor="end" fill={changed ? "#E11D48" : "#059669"} fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              {changed ? "Rantai putus" : "Terkunci"}
            </text>

            <rect x="594" y="82" width="190" height="52" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <text x="606" y="100" fill="#64748B" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Isi catatan
            </text>
            <text x="606" y="121" fill="#0F172A" fontSize="14" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Sari bayar Rp 50.000
            </text>

            <text x="596" y="162" fill="#64748B" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel lalu
            </text>
            <text x="780" y="162" textAnchor="end" fill={changed ? "#E11D48" : "#0284C7"} fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              #B47 {changed ? "(beda)" : ""}
            </text>

            <rect x="594" y="176" width="190" height="28" rx="8" fill={changed ? "#FFE4E6" : "#E0F2FE"} />
            <text x="606" y="194" fill={changed ? "#9F1239" : "#0369A1"} fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              Segel Blok 3
            </text>
            <text x="772" y="194" textAnchor="end" fill={changed ? "#E11D48" : "#0284C7"} fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              #C83
            </text>
          </g>
        </svg>

        <p
          className={`text-[15px] font-medium text-center ${
            changed ? "text-[#E11D48]" : "text-[#475569]"
          }`}
        >
          {changed
            ? "Segel Blok 2 berubah jadi #X99, sementara Blok 3 masih mencatat #B47 sehingga rantai langsung putus."
            : "Segel Blok 2 (#B47) langsung dikunci ke dalam Blok 3."}
        </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
