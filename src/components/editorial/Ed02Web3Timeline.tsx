"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Lock, KeyRound, Server, CheckCircle2 } from "lucide-react";
import { EditorialHeader, EDITORIAL_EASE, EDITORIAL_ITEM } from "./EditorialPrimitives";

const ERAS = [
  {
    id: "web1",
    label: "Web1 / 1995",
    mode: "Read",
    url: "http://portal-kampus-1998.html",
    owner: "Pemilik situs statis",
    oneLiner: "Hanya membaca halaman statis. Belum ada akun pengguna.",
  },
  {
    id: "web2",
    label: "Web2 / Sekarang",
    mode: "Read + Write",
    url: "https://sosmed.company.com/@faiz",
    owner: "Server perusahaan (TikTok, IG, Shopee)",
    oneLiner: "Bebas membuat konten, tetapi akun dan followers dikunci server platform.",
  },
  {
    id: "web3",
    label: "Web3 / Terbuka",
    mode: "Read + Write + Own",
    url: "https://app.lens.xyz/u/faiz.eth",
    owner: "Dompet pengguna (0x71C7...976F)",
    oneLiner: "Identitas dan aset dicatat di jaringan terbuka sehingga bisa dibawa pindah aplikasi.",
  },
] as const;

export function Ed02Web3Timeline() {
  const [activeId, setActiveId] = useState<string>("web3");
  const current = ERAS.find((e) => e.id === activeId) ?? ERAS[2];

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 1 / Peta Besar"
        title="Apa Itu Web3?"
        lead="Generasi internet di mana identitas dan aset digital dimiliki pengguna di jaringan terbuka, bukan menumpang di satu server."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
      >
        {/* Left 4 Cols: Minimal Vertical Era Selector */}
        <div className="lg:col-span-4 space-y-2">
          {ERAS.map((era) => {
            const active = era.id === activeId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setActiveId(era.id)}
                className={`w-full text-left rounded-[16px] px-4 py-3.5 border transition-colors duration-150 cursor-pointer ${
                  active
                    ? "liquid-glass border-[#0284C7]/45"
                    : "bg-white/40 border-transparent hover:bg-white/65"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-[15.5px] font-semibold ${
                      active ? "text-[#0284C7]" : "text-[#0F172A]"
                    }`}
                  >
                    {era.label}
                  </span>
                  <span className="font-mono text-[11.5px] text-[#64748B]">
                    {era.mode}
                  </span>
                </div>
                <p className="text-[13px] text-[#475569] mt-1 leading-snug">
                  {era.oneLiner}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right 8 Cols: Detailed Miniature Browser Frame Morphing Live */}
        <div className="lg:col-span-8 liquid-glass rounded-[22px] overflow-hidden">
          {/* Realistic Browser Chrome */}
          <div className="px-4 py-3 border-b border-[#0F172A]/10 bg-white/60 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            </div>
            <div className="flex-1 rounded-lg bg-white/90 border border-[#0F172A]/10 px-3 py-1 font-mono text-[12px] text-[#475569] truncate flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" strokeWidth={1.6} />
              <span className="truncate">{current.url}</span>
            </div>
            <span
              className={`font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg shrink-0 ${
                activeId === "web3"
                  ? "bg-[#0284C7] text-white"
                  : "bg-[#0F172A]/6 text-[#475569]"
              }`}
            >
              {activeId === "web1"
                ? "Tanpa Login"
                : activeId === "web2"
                  ? "Login Email"
                  : "0x71C7...976F"}
            </span>
          </div>

          {/* Browser Canvas Content */}
          <div className="p-6 sm:p-7 min-h-[250px] flex flex-col justify-between bg-white/35">
            <AnimatePresence mode="wait">
              {activeId === "web1" && (
                <motion.div
                  key="web1"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="space-y-4"
                >
                  <div className="border-b border-[#0F172A]/12 pb-3">
                    <p className="font-mono text-[11px] text-[#64748B]">INDEX.HTML</p>
                    <h3 className="text-[20px] font-semibold text-[#0F172A]">
                      Berita Teknologi Kampus 1998
                    </h3>
                  </div>
                  <div className="space-y-2 max-w-md">
                    <div className="h-2.5 w-full rounded bg-[#0F172A]/12" />
                    <div className="h-2.5 w-5/6 rounded bg-[#0F172A]/10" />
                    <div className="h-2.5 w-4/6 rounded bg-[#0F172A]/8" />
                  </div>
                  <div className="pt-3 font-mono text-[12px] text-[#64748B]">
                    Status: Pengunjung hanya dapat membaca teks statis.
                  </div>
                </motion.div>
              )}

              {activeId === "web2" && (
                <motion.div
                  key="web2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-7 rounded-2xl bg-white/85 border border-[#0F172A]/10 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-full bg-[#E2E8F0]" />
                        <div>
                          <p className="text-[14px] font-semibold text-[#0F172A]">@faiz_dev</p>
                          <p className="font-mono text-[11px] text-[#64748B]">100.000 followers</p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-[#64748B]">Aktif</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-14 rounded-lg bg-[#F1F5F9]" />
                      <div className="h-14 rounded-lg bg-[#F1F5F9]" />
                      <div className="h-14 rounded-lg bg-[#F1F5F9]" />
                    </div>
                  </div>

                  <div className="sm:col-span-5 rounded-2xl bg-[#FFF1F2]/75 border border-[#E11D48]/25 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#E11D48] font-mono text-[11.5px] font-medium">
                      <Server className="w-4 h-4" strokeWidth={1.6} />
                      <span>Terkunci di 1 Server</span>
                    </div>
                    <p className="text-[13.5px] text-[#334155] leading-snug">
                      Pindah ke aplikasi lain berarti daftar ulang dan mulai dari 0 followers.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeId === "web3" && (
                <motion.div
                  key="web3"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-7 rounded-2xl bg-white/90 border border-[#0284C7]/30 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-full bg-[#0284C7]/15 text-[#0284C7] flex items-center justify-center">
                          <KeyRound className="w-4 h-4" strokeWidth={1.7} />
                        </div>
                        <div>
                          <p className="text-[14px] font-semibold text-[#0F172A]">faiz.eth</p>
                          <p className="font-mono text-[11px] text-[#0284C7]">100.000 followers (On-Chain)</p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" strokeWidth={1.8} />
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      <span className="rounded-md bg-[#E0F2FE] text-[#0284C7] px-2 py-1">App A (Lens)</span>
                      <span className="rounded-md bg-[#E0F2FE] text-[#0284C7] px-2 py-1">App B (Tape)</span>
                      <span className="rounded-md bg-[#E0F2FE] text-[#0284C7] px-2 py-1">App C (Orb)</span>
                    </div>
                  </div>

                  <div className="sm:col-span-5 rounded-2xl bg-[#E0F2FE]/65 border border-[#0284C7]/30 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#0284C7] font-mono text-[11.5px] font-medium">
                      <Lock className="w-4 h-4" strokeWidth={1.6} />
                      <span>Portabel Milik Pengguna</span>
                    </div>
                    <p className="text-[13.5px] text-[#0F172A] leading-snug">
                      Buka aplikasi berbeda dengan Wallet sama, profil dan followers ikut terbawa.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Spec Line */}
            <div className="mt-5 pt-3.5 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
              <span className="text-[#64748B]">Pemegang data:</span>
              <span className="text-[#0F172A] font-medium">{current.owner}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
