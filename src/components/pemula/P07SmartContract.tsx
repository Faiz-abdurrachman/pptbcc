"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const REAL_USES = [
  {
    label: "Uniswap (sejak 2018)",
    desc: "Tukar aset digital otomatis 24 jam tanpa kasir atau kantor cabang.",
    sourceLabel: "Kode SC di Etherscan",
    sourceHref: "https://etherscan.io/address/0x7a250d5630b4cf539739df2c5dacb4c659f2488d#code",
  },
  {
    label: "Asuransi pesawat otomatis (Etherisc)",
    desc: "Radar mencatat pesawat telat -> dana ganti rugi langsung cair tanpa formulir.",
    sourceLabel: "Kode SC di GitHub",
    sourceHref: "https://github.com/etherisc",
  },
  {
    label: "Voting & kas organisasi terbuka",
    desc: "Aturan suara dan transparansi organisasi dikunci terbuka untuk semua anggota.",
    sourceLabel: "snapshot.box",
    sourceHref: "https://snapshot.box/",
  },
] as const;

export function P07SmartContract() {
  const [bought, setBought] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="11 / Analogi & studi kasus Smart Contract"
        analogy="Mesin minuman otomatis"
        title="Bayangkan mesin minuman otomatis"
        subtitle="Masukkan uang pas Rp 10.000, minuman langsung keluar otomatis tanpa kasir dan tanpa bisa diakali."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          {/* Left 7 Cols: Precision Interactive Vending Machine Visual */}
          <div className="md:col-span-7 rounded-[24px] bg-[#0F172A] p-5 sm:p-6 text-white space-y-4">
            <svg
              viewBox="0 0 460 190"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi mesin minuman otomatis: masukkan Rp 10.000, minuman langsung keluar tanpa kasir"
            >
              {/* Left Glass Showcase with 2 Shelves of Drinks */}
              <rect x="8" y="8" width="234" height="174" rx="16" fill="#1E293B" stroke="rgba(255,255,255,0.14)" strokeWidth="1.4" />
              {/* Shelf 1 */}
              <line x1="22" y1="68" x2="228" y2="68" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
              {[42, 86, 130, 174].map((x, idx) => (
                <g key={x}>
                  <rect x={x} y="30" width="24" height="36" rx="6" fill={idx === 1 ? "#0EA5E9" : "#334155"} stroke={idx === 1 ? "#7DD3FC" : "#475569"} strokeWidth="1.2" />
                  <rect x={x + 6} y="24" width="12" height="6" rx="2" fill={idx === 1 ? "#BAE6FD" : "#64748B"} />
                </g>
              ))}
              {/* Shelf 2 */}
              <line x1="22" y1="126" x2="228" y2="126" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
              {[42, 86, 130, 174].map((x) => (
                <g key={x}>
                  <rect x={x} y="88" width="24" height="36" rx="6" fill="#334155" stroke="#475569" strokeWidth="1.2" />
                  <rect x={x + 6} y="82" width="12" height="6" rx="2" fill="#64748B" />
                </g>
              ))}

              {/* Pickup Dispenser Chute */}
              <rect
                x="22"
                y="138"
                width="206"
                height="34"
                rx="10"
                fill={bought ? "rgba(5,150,105,0.22)" : "#0B1120"}
                stroke={bought ? "#34D399" : "rgba(255,255,255,0.12)"}
                strokeWidth="1.4"
              />
              {bought ? (
                <g>
                  <rect x="40" y="146" width="38" height="18" rx="6" fill="#38BDF8" />
                  <rect x="78" y="150" width="6" height="10" rx="2" fill="#BAE6FD" />
                  <text x="150" y="159" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                    Minuman keluar
                  </text>
                </g>
              ) : (
                <text x="125" y="159" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Kotak ambil minuman
                </text>
              )}

              {/* Right Control Panel of Machine */}
              <rect x="256" y="8" width="196" height="174" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" />
              <text x="272" y="32" fill="#38BDF8" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aturan terkunci
              </text>

              {/* Digital Rule LCD */}
              <rect x="270" y="44" width="168" height="58" rx="10" fill="#0B1120" stroke="#0284C7" strokeWidth="1.2" />
              <text x="282" y="66" fill="#BAE6FD" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Jika uang = Rp 10.000
              </text>
              <text x="282" y="86" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                -&gt; Keluarkan minuman
              </text>

              {/* Coin / Bill Slot */}
              <rect x="270" y="116" width="168" height="52" rx="10" fill="rgba(255,255,255,0.05)" />
              <rect x="282" y="132" width="24" height="8" rx="4" fill={bought ? "#34D399" : "#475569"} />
              <text x="314" y="140" fill={bought ? "#6EE7B7" : "#94A3B8"} fontSize="11" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                {bought ? "Rp 10.000 masuk" : "Slot Rp 10.000"}
              </text>
              <text x="282" y="157" fill="#64748B" fontSize="10.5" fontFamily="var(--font-plus-jakarta), sans-serif">
                Jalan 24 jam tanpa kasir
              </text>
            </svg>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setBought(true)}
                disabled={bought}
                className={`flex-1 rounded-full py-2.5 text-[14px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  bought
                    ? "bg-[#059669]/25 text-[#6EE7B7] cursor-default"
                    : "bg-[#0284C7] hover:bg-[#0EA5E9] text-white"
                }`}
              >
                {bought ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.2} />
                    <span>Minuman keluar otomatis</span>
                  </>
                ) : (
                  <span>Masukkan Rp 10.000</span>
                )}
              </button>
              {bought && (
                <button
                  type="button"
                  onClick={() => setBought(false)}
                  aria-label="Ulangi simulasi mesin"
                  className="rounded-full p-2.5 bg-white/10 hover:bg-white/15 text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.7} />
                </button>
              )}
            </div>
          </div>

          {/* Right 5 Cols: 3 Minimal Real-World Chips */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-[13px] font-semibold text-[#0284C7]">
              Contoh di kehidupan sehari-hari
            </p>
            {REAL_USES.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/85 border border-white px-4 py-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#0F172A]">
                    0{idx + 1}. {item.label}
                  </p>
                  <a
                    href={item.sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0284C7] hover:text-[#0369A1] shrink-0"
                  >
                    <span>{item.sourceLabel}</span>
                    <ArrowUpRight className="w-3 h-3" strokeWidth={2} />
                  </a>
                </div>
                <p className="text-[12.5px] text-[#475569] leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
