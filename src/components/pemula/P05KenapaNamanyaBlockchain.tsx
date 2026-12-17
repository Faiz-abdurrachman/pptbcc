"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link2, Unlink, RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

export function P05KenapaNamanyaBlockchain() {
  const [changed, setChanged] = useState(false);

  const blocks = [
    {
      num: "Blok 1",
      prev: "Awal",
      isi: "Ani bayar Rp 50.000",
      kode: "#A12",
      ok: true,
    },
    {
      num: "Blok 2",
      prev: "#A12",
      isi: changed ? "Budi bayar Rp 50 juta" : "Budi bayar Rp 50.000",
      kode: changed ? "#X99" : "#B47",
      ok: !changed,
    },
    {
      num: "Blok 3",
      prev: "#B47",
      isi: "Sari bayar Rp 50.000",
      kode: "#C83",
      ok: !changed,
    },
  ] as const;

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="04 / Kenapa data lama sulit diubah?"
        title='Kenapa namanya "Block-Chain"?'
        subtitle="Setiap halaman catatan (Blok) punya kode kunci unik yang disambung ke Blok sebelumnya seperti rantai."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChanged((v) => !v)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer ${
                changed
                  ? "bg-[#E11D48] text-white"
                  : "bg-white/85 border border-[#0F172A]/12 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {changed ? "Isi Blok 2 sudah diubah" : "Coba ubah isi Blok 2"}
            </button>
            {changed && (
              <button
                type="button"
                onClick={() => setChanged(false)}
                aria-label="Kembalikan semula"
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
        className="liquid-glass rounded-[28px] p-7 sm:p-9 space-y-7"
      >
        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {blocks.map((blk, idx) => {
            const brokenLink = changed && idx === 1;
            return (
              <React.Fragment key={blk.num}>
                <div
                  className={`flex-1 rounded-[22px] p-5 sm:p-6 border space-y-4 transition-colors ${
                    blk.ok
                      ? "bg-white/85 border-white"
                      : "bg-[#FFF1F2] border-[#FDA4AF]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-semibold text-[#0F172A]">
                      {blk.num}
                    </span>
                    <span
                      className={`text-[12.5px] font-medium ${
                        blk.ok ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      {blk.ok ? "Tersambung" : idx === 1 ? "Kode berubah" : "Tidak cocok"}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] border border-[#0F172A]/8 px-3.5 py-2.5">
                    <p className="text-[12px] text-[#64748B]">Catatan</p>
                    <p
                      className={`text-[15px] font-medium mt-0.5 ${
                        !blk.ok && idx === 1 ? "text-[#E11D48]" : "text-[#0F172A]"
                      }`}
                    >
                      {blk.isi}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-[13.5px] font-mono">
                    <div className="flex items-center justify-between text-[#64748B]">
                      <span>Kunci lalu</span>
                      <span
                        className={
                          !blk.ok && idx === 2
                            ? "text-[#E11D48] font-semibold"
                            : "text-[#334155]"
                        }
                      >
                        {blk.prev}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#64748B]">
                      <span>Kode blok</span>
                      <span
                        className={`font-semibold ${
                          blk.ok ? "text-[#0284C7]" : "text-[#E11D48]"
                        }`}
                      >
                        {blk.kode}
                      </span>
                    </div>
                  </div>
                </div>

                {idx < blocks.length - 1 && (
                  <div className="flex md:flex-col items-center justify-center shrink-0 py-1">
                    <div
                      className={`h-9 w-9 rounded-full flex items-center justify-center border transition-colors ${
                        brokenLink
                          ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#E11D48]"
                          : "bg-[#E0F2FE] border-[#7DD3FC] text-[#0284C7]"
                      }`}
                    >
                      {brokenLink ? (
                        <Unlink className="w-4 h-4" strokeWidth={1.8} />
                      ) : (
                        <Link2 className="w-4 h-4" strokeWidth={1.8} />
                      )}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <p
          className={`text-[15.5px] font-medium text-center ${
            changed ? "text-[#E11D48]" : "text-[#475569]"
          }`}
        >
          {changed
            ? "Begitu isi Blok 2 diubah, kodenya berubah jadi #X99. Blok 3 masih menyimpan #B47 sehingga rantainya langsung putus."
            : "Perhatikan: Blok 3 menyimpan kode milik Blok 2 (#B47). Kalau masa lalu diubah, satu rantai langsung ketahuan rusak."}
        </p>
      </motion.div>
    </div>
  );
}
