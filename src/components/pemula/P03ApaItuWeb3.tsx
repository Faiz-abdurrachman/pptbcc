"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P03ApaItuWeb3() {
  const [moved, setMoved] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="03 / Babak ketiga internet (Web3)"
        analogy="Pindah rumah bawa koper sendiri"
        title="Lalu, apa itu Web3?"
        subtitle="Di babak ketiga ini, kita bisa baca, tulis, sekaligus memiliki identitas dan barang digital sendiri lintas aplikasi."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMoved((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                moved
                  ? "bg-[#0284C7] text-white"
                  : "bg-white/90 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#0284C7]"
              }`}
            >
              {moved ? "Sudah pindah ke Aplikasi B" : "Simulasi pindah aplikasi"}
            </button>
            {moved && (
              <button
                type="button"
                onClick={() => setMoved(false)}
                aria-label="Reset simulasi"
                className="rounded-full p-2.5 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 6 cols: Real Hey.xyz Web3 Social Media Project Capture */}
          <div className="lg:col-span-6">
            <RealSiteFrame
              urlLabel="hey.xyz"
              href="https://hey.xyz/"
              imageSrc="/screenshots/web3-hey.png"
              imageAlt="Capture asli Hey.xyz, proyek sosial media Web3 di jaringan Lens di mana akun, postingan, dan aset tersimpan di dompet pengguna sendiri"
              badge="Proyek Web3 asli (Hey.xyz)"
              caption="Hey.xyz (sosmed Web3 mirip X): profil, postingan, dan followers tersimpan di dompetmu sendiri, bisa dibawa ke aplikasi lain."
            />
          </div>

          {/* Right 6 cols: Interactive Portability Comparison SVG */}
          <div className="lg:col-span-6 rounded-[22px] bg-[#F0F9FF]/85 border border-[#7DD3FC] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-[#0284C7]">Simulasi bawa data pindah app</span>
              <span className={moved ? "font-semibold text-[#059669]" : "text-[#64748B]"}>
                {moved ? "Web3 tetap 100.000" : "Klik tombol di kanan atas"}
              </span>
            </div>

            <svg viewBox="0 0 380 185" className="w-full h-auto" role="img" aria-label="Perbandingan pindah aplikasi di Web2 kembali 0 sedangkan di Web3 followers ikut pindah lewat kuncimu">
              {/* Row 1: Web2 */}
              <text x="8" y="18" fill="#64748B" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Web2: data ketinggalan di server lama
              </text>
              <rect x="8" y="26" width="146" height="44" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <text x="81" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                TikTok (100rb)
              </text>
              <text x="81" y="61" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Tertahan di sini" : "Akun lama"}
              </text>
              <line x1="160" y1="48" x2="218" y2="48" stroke={moved ? "#FDA4AF" : "#CBD5E1"} strokeWidth="1.8" strokeDasharray="4 4" />
              <rect x="224" y="26" width="148" height="44" rx="11" fill={moved ? "#FFF1F2" : "#FFFFFF"} stroke={moved ? "#FDA4AF" : "#CBD5E1"} strokeWidth="1.2" />
              <text x="298" y="45" textAnchor="middle" fill={moved ? "#E11D48" : "#64748B"} fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi Baru
              </text>
              <text x="298" y="61" textAnchor="middle" fill={moved ? "#E11D48" : "#94A3B8"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Mulai dari 0 lagi" : "Belum pindah"}
              </text>

              {/* Row 2: Web3 */}
              <text x="8" y="96" fill="#0284C7" fontSize="11" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Web3: menempel pada kuncimu sendiri
              </text>
              <rect x="8" y="104" width="146" height="44" rx="11" fill={moved ? "#FFFFFF" : "#E0F2FE"} stroke="#0284C7" strokeWidth="1.4" />
              <text x="81" y="123" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi A (100rb)
              </text>
              <text x="81" y="139" textAnchor="middle" fill="#0284C7" fontSize="10" fontFamily="var(--font-plus-jakarta), sans-serif">
                Profil &amp; followers
              </text>
              <line x1="160" y1="126" x2="214" y2="126" stroke="#0284C7" strokeWidth="2.2" />
              <polygon points="219,126 211,121 211,131" fill="#0284C7" />
              <rect x="224" y="104" width="148" height="44" rx="11" fill={moved ? "#ECFDF5" : "#FFFFFF"} stroke={moved ? "#34D399" : "#7DD3FC"} strokeWidth="1.5" />
              <text x="298" y="123" textAnchor="middle" fill={moved ? "#059669" : "#0F172A"} fontSize="12" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                Aplikasi B
              </text>
              <text x="298" y="139" textAnchor="middle" fill={moved ? "#059669" : "#64748B"} fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                {moved ? "Tetap 100.000 utuh" : "Siap bawa identitas"}
              </text>

              {/* Bottom Portable Key Pill */}
              <rect x="24" y="156" width="332" height="26" rx="13" fill="#0F172A" />
              <circle cx="42" cy="169" r="5" fill="#38BDF8" />
              <text x="196" y="173" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                Kunci Pribadimu (Koper Profil &amp; Followers)
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom Evolution Progress Strip */}
        <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#64748B] px-3 py-1 text-[12px] font-medium">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className="text-[#059669] font-medium">
            Data &amp; identitas ikut ke mana pun kamu pindah
          </span>
        </div>
      </motion.div>
    </div>
  );
}
