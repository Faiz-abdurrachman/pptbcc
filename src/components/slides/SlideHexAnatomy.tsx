"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Binary, Code2, ShieldCheck, Globe, Wallet, ArrowRight } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const SAMPLE_HEX_BODY = "71C7656EC7ab88b098defB751B7401B5f6d8976F";

const ANATOMY_ITEMS = [
  {
    tag: "0x",
    title: "Penanda Hexadecimal",
    desc: "Standar bahasa koding (C, Python, JS, Solidity) bahwa teks di belakangnya format Hex, bukan angka biasa.",
    icon: Code2,
  },
  {
    tag: "0-9 & a-f",
    title: "Ringkasan dari Biner",
    desc: "Komputer cuma paham 0 dan 1. Tiap 4 bit biner disingkat jadi 1 karakter Hex agar jauh lebih pendek di layar.",
    icon: Binary,
  },
  {
    tag: "40 - 64 char",
    title: "Unik Sedunia Tanpa Admin",
    desc: "Karena tidak ada server pendaftaran pusat, kode acak super panjang mencegah alamat kembar atau ditebak hacker.",
    icon: ShieldCheck,
  },
] as const;

export function SlideHexAnatomy() {
  const [showBinary, setShowBinary] = useState(false);

  const binaryString = useMemo(() => {
    return SAMPLE_HEX_BODY.split("")
      .map((ch) => parseInt(ch, 16).toString(2).padStart(4, "0"))
      .join(" ");
  }, []);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Jangan Kaget Lihat Kodenya"
        title="Kenapa Kodenya Acak & Panjang Banget?"
        subtitle="Bukan bahasa hacker yang harus dihafal. Ini ringkasan biner komputer supaya unik tanpa admin pusat."
      />

      {/* Main Dissector Card */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 mb-4 space-y-5"
      >
        {/* Top Interactive Format Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
            {showBinary
              ? "Aslinya di mesin komputer (160 digit 0 & 1):"
              : "Diringkas ke format Hexadecimal (40 karakter):"}
          </span>

          <div className="inline-flex items-center gap-1 rounded-full bg-white/80 border border-white p-1">
            <button
              type="button"
              onClick={() => setShowBinary(false)}
              className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-bold cursor-pointer transition-colors ${
                !showBinary ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {!showBinary && (
                <motion.span
                  layoutId="hex-format-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0284C7]"
                />
              )}
              <span className="relative z-10">Format Hex (0x)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBinary(true)}
              className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-bold cursor-pointer transition-colors ${
                showBinary ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {showBinary && (
                <motion.span
                  layoutId="hex-format-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0F172A]"
                />
              )}
              <span className="relative z-10">Lihat Biner Asli (0 &amp; 1)</span>
            </button>
          </div>
        </div>

        {/* Highlighted Code String Display */}
        <div className="rounded-[20px] bg-[#0F172A] px-5 py-4 shadow-inner min-h-[76px] flex items-center justify-center">
          {showBinary ? (
            <p className="font-mono text-[11px] sm:text-[12px] leading-relaxed text-[#38BDF8] break-all text-center">
              {binaryString}
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[15px] sm:text-[21px] font-extrabold tracking-wide break-all text-center">
              <span className="rounded-lg bg-[#0284C7] text-white px-2.5 py-0.5">
                0x
              </span>
              <span className="text-[#E2E8F0]">{SAMPLE_HEX_BODY}</span>
            </div>
          )}
        </div>

        {/* 3 Clean Dissection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {ANATOMY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="rounded-[20px] bg-white/75 border border-white p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0284C7]">
                    {item.tag}
                  </span>
                  <Icon className="w-4 h-4 text-[#0284C7]" strokeWidth={1.7} />
                </div>
                <h3 className="text-[15.5px] font-extrabold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom Reassurance Strip: IP vs Domain == 0x vs ENS */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-azure rounded-[22px] p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5"
      >
        <div className="shrink-0">
          <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#0284C7]">
            Tenang, Tidak Perlu Dihafal
          </span>
          <p className="text-[14.5px] font-bold text-[#0F172A]">
            Cukup Copy-Paste, scan QR, atau pakai nama panggilan:
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-white px-3.5 py-2">
            <Globe className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.7} />
            <span className="text-[#64748B]">142.250.190.78</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={2} />
            <strong className="text-[#0F172A]">google.com</strong>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#7DD3FC] px-3.5 py-2">
            <Wallet className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.7} />
            <span className="text-[#64748B]">0x71C7...976F</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={2} />
            <strong className="text-[#0284C7]">budi.eth</strong>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
