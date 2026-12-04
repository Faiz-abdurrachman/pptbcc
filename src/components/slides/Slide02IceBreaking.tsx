"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Code2,
  ArrowLeftRight,
  MessageCircleQuestion,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide02IceBreaking() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1A · Ice Breaking"
        title={
          <>
            Efek Timothy Ronald:{" "}
            <span className="text-[#0284C7]">Trader</span> vs.{" "}
            <span className="text-[#0F172A]">Builder</span>
          </>
        }
      />

      {/* Ice-breaker Prompt Ribbon */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 mb-5 flex items-start sm:items-center gap-3.5"
      >
        <div className="h-9 w-9 rounded-full bg-white/80 border border-white flex items-center justify-center shrink-0">
          <MessageCircleQuestion
            className="w-[18px] h-[18px] text-[#0284C7]"
            strokeWidth={1.5}
          />
        </div>
        <p className="text-[15px] sm:text-[16px] text-[#0F172A] font-medium leading-snug">
          &ldquo;Saat dengar kata <span className="font-bold">Blockchain</span>,
          langsung kebayang McLaren dan grafik lilin merah-hijau?&rdquo;
        </p>
      </motion.div>

      {/* Asymmetric Split Statement (5 : 7 ratio) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
        {/* Left: Market Side (Muted Frost) */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-subtle rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569] px-3 py-1 rounded-full bg-white/60 border border-white">
                Sisi Pasar · Ekonomi
              </span>
              <TrendingUp className="w-5 h-5 text-[#475569]" strokeWidth={1.5} />
            </div>

            <h3 className="text-2xl sm:text-[26px] font-bold text-[#475569] tracking-tight mb-3">
              Influencer &amp; Trader
            </h3>

            <ul className="space-y-2.5 text-[15px] text-[#475569] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8] mt-2 shrink-0" />
                <span>Fokus pada pergerakan harga, sentimen pasar, dan beli-jual aset.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8] mt-2 shrink-0" />
                <span>Sudut pandang sah secara ekonomi, namun bukan fokus kelas ini.</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#0F172A]/[0.07]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] block">
              Analogi
            </span>
            <p className="text-[15px] font-bold text-[#475569] mt-0.5">
              Investor yang bermain saham GoTo
            </p>
          </div>
        </motion.div>

        {/* Right: Engineering Side (Luminous Highlighted Glass) */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
        >
          {/* Decorative geometric blueprint watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 140"
            className="hidden sm:block pointer-events-none absolute -right-6 -bottom-6 w-52 h-36 opacity-[0.22]"
            fill="none"
          >
            <circle cx="150" cy="80" r="56" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="150" cy="80" r="34" stroke="#0284C7" strokeWidth="1.2" />
            <path d="M94 80 H206 M150 24 V136" stroke="#0284C7" strokeWidth="1" />
          </svg>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                Posisi Informatika · Sisi Rekayasa
              </span>
              <Code2 className="w-5 h-5 text-[#0284C7]" strokeWidth={1.5} />
            </div>

            <h3 className="text-2xl sm:text-[30px] font-extrabold text-[#0F172A] tracking-tight mb-3">
              Builder &amp; Software Engineer
            </h3>

            <ul className="space-y-3 text-[15px] sm:text-[16px] text-[#0F172A] leading-relaxed font-medium">
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#0284C7] mt-2 shrink-0" />
                <span>
                  Membedah arsitektur protokol, kriptografi terapan, dan sistem terdistribusi.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#0284C7] mt-2 shrink-0" />
                <span>
                  Merancang aplikasi terdesentralisasi dan Smart Contract yang aman dan teruji.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#0284C7] mt-2 shrink-0" />
                <span>
                  Menilai secara kritis kapan teknologi ini tepat digunakan—dan kapan tidak.
                </span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-[#0284C7]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7] block">
                Analogi
              </span>
              <p className="text-[16px] font-extrabold text-[#0F172A] mt-0.5">
                Software Engineer yang membangun aplikasi Gojek-nya
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0284C7] bg-white/75 px-3 py-1.5 rounded-full border border-white self-start sm:self-auto">
              <ArrowLeftRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Fokus Study Jam</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
