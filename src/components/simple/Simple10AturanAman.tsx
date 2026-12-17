"use client";

import React from "react";
import { motion } from "framer-motion";
import { Send, ShieldAlert, TestTube2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

const RULES = [
  {
    num: "01",
    badge: "Boleh Dibagi, Tapi Publik",
    title: "Public Address (0x...)",
    desc: "Ibarat nomor rekening untuk menerima aset. Aman dibagi, tapi ingat: riwayat saldonya bisa dilihat siapa saja (Pseudonim, bukan anonim).",
    tone: "liquid-glass",
    pillClass: "bg-[#E0F2FE] text-[#0284C7]",
    icon: Send,
    iconColor: "text-[#0284C7]",
  },
  {
    num: "02",
    badge: "Rahasia Mutlak!",
    title: "Seed Phrase (12 Kata)",
    desc: "Tidak ada tombol Lupa Password dan tidak ada CS bank. Haram di-screenshot, haram simpan di chat, haram dikirim ke siapa pun termasuk mentor.",
    tone: "liquid-glass-coral",
    pillClass: "bg-[#E11D48] text-white",
    icon: ShieldAlert,
    iconColor: "text-[#E11D48]",
  },
  {
    num: "03",
    badge: "Wajib Buat Pemula",
    title: "Mulai di Testnet Gratis",
    desc: "Pakai dompet khusus latihan tanpa uang asli. Jangan sembarangan klik link hadiah atau Confirm di situs asing (phishing).",
    tone: "liquid-glass-emerald",
    pillClass: "bg-[#059669] text-white",
    icon: TestTube2,
    iconColor: "text-[#059669]",
  },
] as const;

export function Simple10AturanAman() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 Mulai Terjun / Aturan Selamat"
        title="3 Aturan Wajib Pemula Biar Aman"
        subtitle="Pegang tiga prinsip ini sebelum kamu memasang dompet Web3 di browser."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {RULES.map((rule, idx) => {
          const Icon = rule.icon;
          return (
            <motion.div
              key={rule.num}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className={`rounded-[28px] p-6 flex flex-col justify-between gap-5 ${rule.tone}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-mono text-[11px] font-extrabold px-3 py-1 rounded-full ${rule.pillClass}`}
                  >
                    {rule.num} / {rule.badge}
                  </span>
                  <Icon className={`w-5 h-5 ${rule.iconColor}`} strokeWidth={1.75} />
                </div>

                <h3 className="text-[21px] font-extrabold text-[#0F172A] mb-2.5">
                  {rule.title}
                </h3>
                <p className="text-[14.5px] text-[#334155] leading-relaxed">
                  {rule.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
