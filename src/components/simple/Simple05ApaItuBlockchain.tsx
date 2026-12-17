"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, XCircle } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const BOOKS = [
  { name: "Buku Ani", honest: true },
  { name: "Buku Budi", honest: true },
  { name: "Buku Raka", honest: false },
  { name: "Buku Sari", honest: true },
  { name: "Buku Dimas", honest: true },
] as const;

export function Simple05ApaItuBlockchain() {
  const [tampered, setTampered] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 Cara Kerja / Inti Blockchain"
        title="Apa Itu Blockchain?"
        subtitle="Bayangkan buku kas kelas yang disalin ke 50 orang sekaligus. Tidak ada 1 bos yang bisa mengubah seenaknya."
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
            Simulasi buku kas bersama:
          </span>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-white p-1">
            <button
              type="button"
              onClick={() => setTampered(false)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                !tampered ? "text-white" : "text-[#475569]"
              }`}
            >
              {!tampered && (
                <motion.span
                  layoutId="simple-books-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#059669]"
                />
              )}
              <span className="relative z-10">Semua Cocok</span>
            </button>

            <button
              type="button"
              onClick={() => setTampered(true)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                tampered ? "text-white" : "text-[#475569]"
              }`}
            >
              {tampered && (
                <motion.span
                  layoutId="simple-books-pill"
                  transition={AGAR_SPRING}
                  className="absolute inset-0 rounded-full bg-[#E11D48]"
                />
              )}
              <span className="relative z-10">1 Orang Curang</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {BOOKS.map((book) => {
            const isBad = tampered && !book.honest;
            return (
              <div
                key={book.name}
                className={`rounded-[22px] p-4 flex flex-col justify-between gap-3 transition-colors ${
                  isBad ? "liquid-glass-coral" : "liquid-glass-emerald"
                }`}
              >
                <div className="flex items-center justify-between">
                  <BookOpen
                    className={`w-4 h-4 ${isBad ? "text-[#E11D48]" : "text-[#059669]"}`}
                    strokeWidth={1.8}
                  />
                  {isBad ? (
                    <XCircle className="w-4 h-4 text-[#E11D48]" strokeWidth={2} />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" strokeWidth={2} />
                  )}
                </div>

                <div>
                  <p className="text-xs font-bold text-[#475569]">{book.name}</p>
                  <p
                    className={`font-mono text-base font-extrabold mt-0.5 ${
                      isBad ? "text-[#E11D48]" : "text-[#0F172A]"
                    }`}
                  >
                    {isBad ? "Rp 50 jt (!)" : "Rp 50 rb"}
                  </p>
                </div>

                <span
                  className={`font-mono text-[10.5px] font-bold uppercase ${
                    isBad ? "text-[#E11D48]" : "text-[#059669]"
                  }`}
                >
                  {isBad ? "Ditolak 4 vs 1" : "Sah"}
                </span>
              </div>
            );
          })}
        </div>

        <p
          className={`text-[15.5px] font-bold ${
            tampered ? "text-[#E11D48]" : "text-[#059669]"
          }`}
        >
          {tampered
            ? "Raka mengedit bukunya diam-diam jadi 50 juta, tapi 4 buku lain punya catatan sama sehingga langsung ketahuan dan ditolak."
            : "Di dunia nyata, buku catatan ini dipegang ribuan komputer di seluruh dunia (disebut Node) yang saling mengecek 24/7."}
        </p>
      </motion.div>
    </div>
  );
}
