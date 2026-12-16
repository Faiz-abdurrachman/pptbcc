"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, BookCheck, Landmark } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide10WhyHukumEtika() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Cek Fakta Indonesia"
        title="Netral, Etika MUI & Hukum RI"
        subtitle="Pisahkan teknologinya dari cara orang menggunakannya."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="h-10 w-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center">
                <Cpu className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-xs font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-0.5 rounded-full">
                NETRAL
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7] block mb-1">
              01 Teknologi
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-2">
              Seperti Internet atau Pisau
            </h3>
            <p className="text-[15px] text-[#0F172A] leading-relaxed">
              Strukturnya murni buku catatan transparan. Hukumnya kembali ke
              cara kita merancang dan memakainya.
            </p>
          </div>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="h-10 w-10 rounded-2xl bg-white border border-white flex items-center justify-center">
                <BookCheck className="w-5 h-5 text-[#0F172A]" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                Ada ikhtilaf ulama
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569] block mb-1">
              02 Fikih (MUI 2021)
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-3">
              Tolak Spekulasi &amp; Judi
            </h3>
            <div className="space-y-2.5 text-[14px]">
              <div className="rounded-[14px] bg-[#FFF1F2] border border-[#FDA4AF]/75 px-3.5 py-2.5 text-[#0F172A]">
                <strong className="text-[#E11D48]">Dilarang:</strong> alat
                bayar, judi (<em>maisir</em>), bunga (<em>riba</em>), tak jelas
                (<em>gharar</em>).
              </div>
              <div className="rounded-[14px] bg-[#ECFDF5] border border-[#A7F3D0]/85 px-3.5 py-2.5 text-[#0F172A]">
                <strong className="text-[#059669]">Boleh (Sil&apos;ah):</strong>{" "}
                komoditas dengan utilitas nyata dan kepemilikan sah.
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="h-10 w-10 rounded-2xl bg-white border border-white flex items-center justify-center">
                <Landmark className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                HUKUM RI
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7] block mb-1">
              03 Regulasi Negara
            </span>
            <h3 className="text-[22px] font-extrabold text-[#0F172A] mb-3">
              Aset Legal, Bayar Rupiah
            </h3>
            <div className="space-y-2.5 text-[14px]">
              <div className="rounded-[14px] bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5 flex items-center gap-2.5 text-[#0F172A]">
                <span className="font-mono text-xs font-extrabold text-white bg-[#0284C7] px-2 py-0.5 rounded-md shrink-0">
                  OJK
                </span>
                <span>
                  <strong>Legal</strong> sebagai aset keuangan digital.
                </span>
              </div>
              <div className="rounded-[14px] bg-[#FFF1F2] border border-[#FDA4AF]/75 px-3.5 py-2.5 flex items-center gap-2.5 text-[#0F172A]">
                <span className="font-mono text-xs font-extrabold text-white bg-[#E11D48] px-2 py-0.5 rounded-md shrink-0">
                  BI
                </span>
                <span>
                  <strong>Dilarang</strong> jadi alat bayar harian (hanya Rupiah).
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
