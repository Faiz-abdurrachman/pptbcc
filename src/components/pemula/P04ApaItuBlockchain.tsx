"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Check, X, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const COMPUTERS = [
  { name: "Komputer 1", honest: true },
  { name: "Komputer 2", honest: false },
  { name: "Komputer 3", honest: true },
] as const;

export function P04ApaItuBlockchain() {
  const [cheated, setCheated] = useState(false);

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="03 / Di mana datanya disimpan?"
        title="Apa itu Blockchain?"
        subtitle="Blockchain adalah buku catatan bersama yang disalin ke banyak komputer sekaligus supaya tidak ada satu pun yang bisa berbohong."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCheated((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                cheated
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/85 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {cheated ? "Komputer 2 dicurangi" : "Coba curangi Komputer 2"}
            </button>
            {cheated && (
              <button
                type="button"
                onClick={() => setCheated(false)}
                aria-label="Reset"
                className="rounded-full p-2.5 bg-white/80 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-7 sm:p-10 space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMPUTERS.map((pc) => {
            const isFake = cheated && !pc.honest;
            return (
              <div
                key={pc.name}
                className={`rounded-[22px] p-6 border transition-colors ${
                  isFake
                    ? "bg-[#FFF1F2] border-[#FDA4AF]"
                    : "bg-white/85 border-white"
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <Monitor
                      className={`w-5 h-5 ${
                        isFake ? "text-[#E11D48]" : "text-[#0284C7]"
                      }`}
                      strokeWidth={1.6}
                    />
                    <span className="text-[15px] font-medium text-[#0F172A]">
                      {pc.name}
                    </span>
                  </div>
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center ${
                      isFake
                        ? "bg-[#FFE4E6] text-[#E11D48]"
                        : "bg-[#ECFDF5] text-[#059669]"
                    }`}
                  >
                    {isFake ? (
                      <X className="w-3.5 h-3.5" strokeWidth={2.2} />
                    ) : (
                      <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                    )}
                  </span>
                </div>

                <p className="text-[13px] text-[#64748B] mb-1">Catatan kas kelas</p>
                <p
                  className={`text-[24px] font-semibold tracking-tight ${
                    isFake ? "text-[#E11D48]" : "text-[#0F172A]"
                  }`}
                >
                  {isFake ? "Rp 50 juta" : "Rp 50.000"}
                </p>
              </div>
            );
          })}
        </div>

        <p
          className={`text-[16px] font-medium text-center ${
            cheated ? "text-[#E11D48]" : "text-[#059669]"
          }`}
        >
          {cheated
            ? "Komputer 2 mengubah catatannya sendiri, tapi langsung kalah 2 lawan 1 dan ditolak oleh Komputer 1 dan 3."
            : "Di dunia nyata, buku catatan ini dipegang bersama oleh ribuan komputer di seluruh dunia."}
        </p>
      </motion.div>
    </div>
  );
}
