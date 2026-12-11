"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AtSign,
  MessageCircle,
  ExternalLink,
  Handshake,
  BookOpen,
  Code2,
  Compass,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const UBIC_PILLARS = [
  {
    title: "Study Jam",
    desc: "Belajar bareng dari nol.",
    icon: BookOpen,
  },
  {
    title: "Build Bareng",
    desc: "Bikin project nyata.",
    icon: Code2,
  },
  {
    title: "Jejaring Jogja",
    desc: "Terhubung ke ekosistem Web3.",
    icon: Compass,
  },
] as const;

export function KickoffSlide02Community() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Komunitas"
        title="UBIC × HIMA Informatika"
        subtitle="Wadah mahasiswa UNU Yogyakarta buat belajar, ngoding, dan kolaborasi Web3."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 7 Cols: Identity, DevWeb3 Jogja Partner & 3 Core Activities */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 flex flex-col justify-between gap-4"
        >
          {/* DevWeb3 Jogja Partner Spotlight */}
          <div className="liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                <Handshake className="w-3.5 h-3.5" strokeWidth={1.75} />
                University Community Partner
              </span>
              <span className="font-mono text-xs font-extrabold text-[#0284C7]">
                UNU Yogyakarta
              </span>
            </div>

            <div>
              <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#0F172A] leading-tight">
                Partner Resmi DevWeb3 Jogja
              </h3>
              <p className="mt-2 text-[15px] sm:text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
                UBIC (UNU Blockchain Innovation Club) terhubung langsung dengan
                komunitas developer Web3 di Yogyakarta untuk akses event, mentor,
                dan hackathon.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-xs font-bold text-[#0F172A] bg-white/85 border border-white px-3 py-1.5 rounded-xl">
                UBIC
              </span>
              <span className="font-mono text-xs font-bold text-[#0284C7]">+</span>
              <span className="font-mono text-xs font-bold text-[#0F172A] bg-white/85 border border-white px-3 py-1.5 rounded-xl">
                HIMA Informatika
              </span>
              <span className="font-mono text-xs font-bold text-[#0284C7]">+</span>
              <span className="font-mono text-xs font-bold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-3 py-1.5 rounded-xl">
                DevWeb3 Jogja
              </span>
            </div>
          </div>

          {/* 3 Clean Activity Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {UBIC_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="liquid-glass rounded-[20px] p-4 flex items-center sm:items-start sm:flex-col gap-3 sm:gap-2"
                >
                  <div className="h-9 w-9 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5 text-[#0284C7]" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-[14.5px] font-extrabold text-[#0F172A] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-[#475569] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right 5 Cols: Official Channels (Instagram & WhatsApp Group) */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1.5">
              Gabung &amp; Follow
            </span>
            <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0F172A] leading-tight">
              Tetap Terhubung Bareng UBIC
            </h3>
            <p className="mt-1.5 text-[14px] text-[#475569]">
              Semua jadwal Study Jam, materi, dan info event dibagikan lewat
              dua kanal ini.
            </p>
          </div>

          <div className="space-y-3">
            <motion.a
              href="https://www.instagram.com/ubic.unujogja"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={AGAR_SPRING}
              className="glass-interactive rounded-[20px] bg-white/90 border border-white p-4 flex items-center justify-between gap-3 hover:border-[#7DD3FC] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#F43F5E] via-[#EC4899] to-[#8B5CF6] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <AtSign className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7] block">
                    Instagram Resmi
                  </span>
                  <span className="font-mono text-[14.5px] font-extrabold text-[#0F172A] truncate block">
                    @ubic.unujogja
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={1.75} />
            </motion.a>

            <motion.a
              href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={AGAR_SPRING}
              className="glass-interactive rounded-[20px] bg-[#ECFDF5]/90 border border-[#A7F3D0] p-4 flex items-center justify-between gap-3 hover:border-[#059669] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-11 w-11 rounded-2xl bg-[#059669] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#059669] block">
                    Grup WhatsApp
                  </span>
                  <span className="text-[14.5px] font-extrabold text-[#0F172A] truncate block">
                    Gabung Komunitas UBIC
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#059669] shrink-0" strokeWidth={1.75} />
            </motion.a>
          </div>

          <p className="font-mono text-[11px] text-[#475569] text-center bg-white/70 border border-white rounded-xl py-2 px-3">
            Klik kartu di atas buat follow IG atau join grup WA.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
