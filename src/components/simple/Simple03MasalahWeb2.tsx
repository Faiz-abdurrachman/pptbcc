"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Server, ServerCrash, User, Lock, CheckCircle2, Ban } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const ITEMS = [
  { label: "Akun IG / TikTok", sub: "Followers & postingan" },
  { label: "Item Game Online", sub: "Skin yang sudah dibeli" },
  { label: "Data & Catatan", sub: "Tersimpan di cloud perusahaan" },
] as const;

export function Simple03MasalahWeb2() {
  const [serverDown, setServerDown] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="01 Kenalan / Masalah Web2"
        title="Masalah Internet Hari Ini"
        subtitle="Di aplikasi biasa, semua akun dan data kita sebenarnya cuma menumpang di server milik 1 perusahaan."
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#475569]">
            Coba tekan untuk lihat risikonya:
          </span>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-white p-1">
            <button
              type="button"
              onClick={() => setServerDown(false)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                !serverDown ? "text-white" : "text-[#475569]"
              }`}
            >
              {!serverDown && (
                <motion.span
                  layoutId="web2-state-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0284C7]"
                />
              )}
              <span className="relative z-10">Saat Normal</span>
            </button>

            <button
              type="button"
              onClick={() => setServerDown(true)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                serverDown ? "text-white" : "text-[#475569]"
              }`}
            >
              {serverDown && (
                <motion.span
                  layoutId="web2-state-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#E11D48]"
                />
              )}
              <span className="relative z-10">Kena Banned / Server Mati</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: User's Digital Assets */}
          <div className="lg:col-span-5 space-y-3">
            {ITEMS.map((item) => (
              <div
                key={item.label}
                className={`rounded-[20px] px-4 py-3.5 border flex items-center justify-between gap-3 transition-colors ${
                  serverDown
                    ? "bg-[#FFF1F2]/85 border-[#FDA4AF]"
                    : "bg-white/85 border-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                      serverDown
                        ? "bg-[#FFE4E6] text-[#E11D48]"
                        : "bg-[#E0F2FE] text-[#0284C7]"
                    }`}
                  >
                    <User className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[15px] font-extrabold text-[#0F172A]">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#64748B]">{item.sub}</p>
                  </div>
                </div>

                {serverDown ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#E11D48]">
                    <Ban className="w-3.5 h-3.5" strokeWidth={2} />
                    Hilang
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#059669]">
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                    Aktif
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Center Arrow */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center text-center gap-1.5">
            <div
              className={`h-10 w-10 rounded-full flex items-center justify-center border ${
                serverDown
                  ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#E11D48]"
                  : "bg-[#E0F2FE] border-[#7DD3FC] text-[#0284C7]"
              }`}
            >
              <Lock className="w-4 h-4" strokeWidth={1.8} />
            </div>
            <span className="font-mono text-[11px] font-bold text-[#475569]">
              {serverDown ? "Akses Diputus" : "Dipegang Admin"}
            </span>
          </div>

          {/* Right: Single Central Server */}
          <div
            className={`lg:col-span-5 rounded-[24px] p-6 border transition-colors ${
              serverDown ? "liquid-glass-coral" : "liquid-glass-azure"
            }`}
          >
            <div className="h-12 w-12 rounded-2xl bg-white/90 border border-white flex items-center justify-center mb-4">
              {serverDown ? (
                <ServerCrash className="w-6 h-6 text-[#E11D48]" strokeWidth={1.7} />
              ) : (
                <Server className="w-6 h-6 text-[#0284C7]" strokeWidth={1.7} />
              )}
            </div>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-2">
              {serverDown ? "1 Admin Tarik Colokan" : "1 Server Perusahaan"}
            </h3>
            <p className="text-[15px] text-[#334155] leading-relaxed">
              {serverDown
                ? "Akun di-banned sepihak atau layanan tutup: seluruh konten, item, dan riwayatmu langsung lenyap tanpa bisa dibawa pindah."
                : "Semua data pengguna berkumpul di satu tempat. Cepat dan nyaman, tapi kendali penuh ada di tangan pemilik server."}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
