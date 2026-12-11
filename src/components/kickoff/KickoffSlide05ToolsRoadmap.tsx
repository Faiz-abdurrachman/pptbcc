"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  FolderGit2,
  Users,
  Wallet,
  Code2,
  SearchCheck,
  Terminal,
  Laptop,
  CheckCircle2,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function KickoffSlide05ToolsRoadmap() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Alat & Instalasi"
        title="Yang Perlu Disiapin"
        subtitle="Laptop RAM 4GB aman, alat berat baru dipasang di tahap Web App."
      />

      <div className="space-y-4">
        {/* Top Realistic Browser Window Frame: Early Stages Zero Install */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[26px] overflow-hidden"
        >
          {/* Realistic Browser Chrome Top Bar */}
          <div className="px-4 sm:px-5 py-3 bg-[#E0F2FE]/80 border-b border-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#F43F5E]" />
              <span className="h-3 w-3 rounded-full bg-[#F59E0B]" />
              <span className="h-3 w-3 rounded-full bg-[#10B981]" />
              <span className="ml-2 font-mono text-xs font-bold text-[#0F172A]">
                Google Chrome / Brave
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full">
              Pondasi &amp; Solidity: Cukup Buka di Browser
            </span>
          </div>

          {/* Open Browser Tabs Strip */}
          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3.5 bg-white/60">
            <div className="rounded-[18px] bg-white border border-[#BAE6FD] p-4 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold text-[#0284C7] uppercase">
                  Ekstensi Browser, Pondasi
                </p>
                <p className="text-[15px] font-extrabold text-[#0F172A]">
                  MetaMask / Rabby
                </p>
                <p className="text-[12.5px] text-[#475569]">
                  Dompet latihan (dipandu di kelas)
                </p>
              </div>
            </div>

            <div className="rounded-[18px] bg-white border border-[#BAE6FD] p-4 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold text-[#0284C7] uppercase">
                  Web Editor, Solidity
                </p>
                <p className="text-[15px] font-extrabold text-[#0F172A]">
                  Remix IDE
                </p>
                <p className="text-[12.5px] text-[#475569]">
                  Ngoding Solidity tanpa install IDE
                </p>
              </div>
            </div>

            <div className="rounded-[18px] bg-white border border-[#BAE6FD] p-4 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <SearchCheck className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold text-[#0284C7] uppercase">
                  Website Publik
                </p>
                <p className="text-[15px] font-extrabold text-[#0F172A]">
                  Block Explorer
                </p>
                <p className="text-[12.5px] text-[#475569]">
                  Cek struk transaksi Sepolia
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Asymmetric Split: Now vs Web App Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left 5 Cols: Siapin Sebelum Mulai */}
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="lg:col-span-5 liquid-glass-azure rounded-[24px] p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                Siapin Sebelum Mulai
              </span>
              <CheckCircle2 className="w-4 h-4 text-[#0284C7]" strokeWidth={1.75} />
            </div>

            <div className="space-y-2">
              {[
                { name: "Chrome / Brave", note: "Sudah terpasang di laptop", icon: Globe },
                { name: "Akun GitHub", note: "Buat simpan kode & materi", icon: FolderGit2 },
                { name: "Grup UBIC", note: "Info jadwal & tanya jawab", icon: Users },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="rounded-xl bg-white/85 px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
                      <span className="text-[14px] font-extrabold text-[#0F172A]">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[12px] text-[#475569]">{item.note}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right 7 Cols: Dark Terminal Window for Web App Build */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="lg:col-span-7 rounded-[24px] bg-[#0F172A] text-white p-5 flex flex-col justify-between gap-3 border border-[#334155] shadow-[0_18px_40px_-14px_rgba(15,23,42,0.3)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#38BDF8]">
                <Terminal className="w-4 h-4" strokeWidth={1.75} />
                <span>Install Nanti Pas Tahap Web App</span>
              </div>
              <span className="font-mono text-[10.5px] text-[#94A3B8] bg-white/10 px-2.5 py-1 rounded-full">
                Belum perlu hari ini
              </span>
            </div>

            <div className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 font-mono text-xs sm:text-[13px] space-y-1">
              <p className="text-[#94A3B8]"># Alat coding lokal untuk bikin web app</p>
              <p className="text-[#E2E8F0]">
                <span className="text-[#34D399]">$</span> install{" "}
                <span className="text-[#38BDF8] font-bold">VS Code</span> +{" "}
                <span className="text-[#38BDF8] font-bold">Node.js (LTS)</span> +{" "}
                <span className="text-[#38BDF8] font-bold">Git</span>
              </p>
              <p className="text-[#E2E8F0]">
                <span className="text-[#34D399]">$</span> npm install viem wagmi
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
              <Laptop className="w-4 h-4 text-[#38BDF8] shrink-0" strokeWidth={1.6} />
              <span>
                Dipasang bareng pas mulai nyambungin Smart Contract ke tampilan web.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
