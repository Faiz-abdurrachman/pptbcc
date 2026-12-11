"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckSquare,
  Square,
  ExternalLink,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const PRE_DAY1_ITEMS = [
  { id: "browser", title: "Chrome atau Brave sudah terpasang" },
  { id: "github", title: "Akun GitHub sudah dibuat" },
  { id: "group", title: "Sudah gabung grup WA komunitas UBIC" },
] as const;

interface KickoffSlide08ChecklistQAProps {
  onRestart?: () => void;
}

export function KickoffSlide08ChecklistQA({
  onRestart,
}: KickoffSlide08ChecklistQAProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(["browser"]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent = (checkedIds.length / PRE_DAY1_ITEMS.length) * 100;

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Penutup"
        title="Siap Mulai Kelas?"
        subtitle="Pastikan tiga hal ini beres sebelum kita masuk sesi praktek."
        rightSlot={
          onRestart && (
            <motion.button
              type="button"
              onClick={onRestart}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className="liquid-pill rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5 hover:border-[#7DD3FC] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
              <span>Kembali ke Awal</span>
            </motion.button>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left 6 Cols: Open Borderless Interactive Checklist */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-6 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
              Checklist Awal
            </span>
            <span className="font-mono text-xs font-bold text-[#0284C7]">
              {checkedIds.length}/{PRE_DAY1_ITEMS.length} Beres
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-white/80 overflow-hidden border border-white">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#059669]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={AGAR_SPRING}
            />
          </div>

          <div className="space-y-2.5 pt-1">
            {PRE_DAY1_ITEMS.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  whileTap={{ scale: 0.99 }}
                  transition={AGAR_SPRING}
                  className={`w-full text-left rounded-[20px] px-5 py-4 flex items-center gap-3.5 cursor-pointer transition-all ${
                    isChecked
                      ? "liquid-glass-emerald"
                      : "liquid-glass hover:border-[#7DD3FC]"
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare
                      className="w-5 h-5 text-[#059669] shrink-0"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <Square
                      className="w-5 h-5 text-[#0284C7] shrink-0"
                      strokeWidth={1.6}
                    />
                  )}
                  <span
                    className={`text-[15.5px] font-bold ${
                      isChecked ? "text-[#059669]" : "text-[#0F172A]"
                    }`}
                  >
                    {item.title}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Right 6 Cols: Open Typographic Q&A + Community Links */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-6 liquid-glass-azure rounded-[30px] p-7 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-2">
              Tanya Jawab
            </span>
            <h3 className="text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#0F172A] leading-[1.08]">
              Ada yang mau ditanyain?
            </h3>
            <p className="mt-3 text-[16px] text-[#0F172A] font-medium">
              Langsung open mic atau ketik di kolom chat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://chat.whatsapp.com/DiWia9ImiSpJdgiLsra3x7"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#059669] hover:bg-[#047857] text-white px-4 py-2.5 inline-flex items-center gap-2 text-xs font-bold transition-colors"
            >
              <span>Grup WA UBIC</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>

            <a
              href="https://www.instagram.com/ubic.unujogja"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/90 border border-white px-4 py-2.5 inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0F172A] hover:border-[#7DD3FC] transition-colors"
            >
              <span>@ubic.unujogja</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#475569]" strokeWidth={1.6} />
            </a>

            <Link
              href="/#slide-1"
              className="glass-interactive rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2.5 inline-flex items-center gap-2 text-xs font-bold transition-colors shadow-[0_12px_24px_-8px_rgba(2,132,199,0.45)]"
            >
              <span>Deck Materi Utama</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
