"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircleQuestion, TrendingUp, Code2, Target } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide02TraderVsBuilder() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Sudut Pandang"
        title={
          <>
            Efek Timothy Ronald:{" "}
            <span className="text-[#475569]">Trader</span> vs.{" "}
            <span className="text-[#0284C7]">Builder</span>
          </>
        }
      />

      {/* Single Crisp Hook Strip */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 mb-5 flex items-center gap-3.5"
      >
        <div className="h-9 w-9 rounded-full bg-white/85 border border-white flex items-center justify-center shrink-0">
          <MessageCircleQuestion
            className="w-[18px] h-[18px] text-[#0284C7]"
            strokeWidth={1.6}
          />
        </div>
        <p className="text-[15.5px] sm:text-[17px] text-[#0F172A] font-semibold leading-snug">
          &ldquo;Dengar kata Blockchain, langsung kebayang McLaren dan grafik
          lilin merah-hijau?&rdquo;
        </p>
      </motion.div>

      {/* Bold High-Contrast Asymmetric Split (Zero Bullet Walls) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 5 Cols: Market Side */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-subtle rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569] px-3 py-1 rounded-full bg-white/75 border border-white">
                Sisi Pasar
              </span>
              <TrendingUp className="w-5 h-5 text-[#64748B]" strokeWidth={1.5} />
            </div>

            <p className="font-mono text-xs uppercase tracking-wider text-[#64748B] mb-1.5">
              Trader &amp; Influencer
            </p>
            <h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#334155] tracking-tight leading-[1.12]">
              Main Saham GoTo
            </h3>

            <p className="mt-3.5 text-[15.5px] text-[#475569] leading-relaxed">
              Fokus memantau grafik harga, sentimen pasar, dan jual-beli aset.
              Sah sebagai pilihan ekonomi, tapi bukan arah kelas ini.
            </p>
          </div>

          {/* Clean Mini Candlestick Visual */}
          <div className="rounded-[18px] bg-white/70 border border-white p-3.5">
            <svg
              viewBox="0 0 260 66"
              className="w-full h-auto"
              aria-hidden="true"
            >
              <line x1="12" y1="54" x2="248" y2="54" stroke="#E2E8F0" strokeWidth="1.2" />
              <line x1="12" y1="28" x2="248" y2="28" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
              {[
                { x: 34, top: 28, h: 18, up: true },
                { x: 68, top: 18, h: 20, up: true },
                { x: 102, top: 24, h: 22, up: false },
                { x: 136, top: 32, h: 16, up: false },
                { x: 170, top: 16, h: 24, up: true },
                { x: 204, top: 10, h: 22, up: true },
              ].map((c) => (
                <g key={c.x}>
                  <line
                    x1={c.x}
                    y1={c.top - 6}
                    x2={c.x}
                    y2={c.top + c.h + 6}
                    stroke={c.up ? "#94A3B8" : "#CBD5E1"}
                    strokeWidth="1.6"
                  />
                  <rect
                    x={c.x - 7}
                    y={c.top}
                    width="14"
                    height={c.h}
                    rx="3"
                    fill={c.up ? "#94A3B8" : "#CBD5E1"}
                  />
                </g>
              ))}
              <text
                x="246"
                y="18"
                textAnchor="end"
                fill="#64748B"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                HARGA ASET
              </text>
            </svg>
          </div>
        </motion.div>

        {/* Right 7 Cols: Engineering Side */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-7 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[#0284C7] px-3 py-1 rounded-full">
                Posisi Informatika
              </span>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0284C7] bg-white/85 px-3 py-1 rounded-full border border-white">
                <Target className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>Fokus Study Jam</span>
              </div>
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-1.5">
              Builder &amp; Software Engineer
            </p>
            <h3 className="text-[30px] sm:text-[36px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
              Ngoding Aplikasi Gojek-nya
            </h3>

            <p className="mt-3.5 text-[16px] text-[#0F172A] leading-relaxed font-medium max-w-xl">
              Paham cara kerja mesinnya, tahu kapan sistemnya tepat dipakai, dan
              bisa membangun aplikasinya sendiri dari nol.
            </p>
          </div>

          {/* Clean Architecture & Code Visual */}
          <div className="rounded-[18px] bg-white/85 border border-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                  Target Kita Hari Ini
                </p>
                <p className="text-[15px] font-extrabold text-[#0F172A]">
                  Bedah Mesin + Praktek Transaksi + Baca Bukti
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] px-3 py-1.5 rounded-full self-start sm:self-center shrink-0">
              100% Engineering
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
