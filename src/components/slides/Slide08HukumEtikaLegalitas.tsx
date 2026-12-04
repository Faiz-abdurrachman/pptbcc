"use client";

import React from "react";
import { motion } from "framer-motion";
import { Scale, Cpu, BookCheck, Landmark, Check, X } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide08HukumEtikaLegalitas() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Babak 1C · Pilar 3 Pondasi Kritis"
        title="Hukum, Etika & Legalitas Indonesia"
        subtitle="Objektif dan berimbang: memisahkan kenetralan teknologi dari cara penggunaannya."
      />

      {/* Structured 3-Tier Matrix */}
      <div className="liquid-glass rounded-[28px] overflow-hidden divide-y divide-[#0F172A]/[0.08]">
        {/* Row 1: Technology Neutrality */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="p-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-center"
        >
          <div className="lg:col-span-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5 text-[#0284C7]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0284C7] block">
                Lapisan 01 · Teknologi
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#0F172A]">
                Blockchain Bersifat Netral
              </h3>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[15px] text-[#0F172A] leading-relaxed">
              Seperti internet, database, atau pisau—mekanisme pencatatan
              transparan pencegah kecurangan tidak mengandung unsur haram pada
              teknologinya.
            </p>
            <span className="font-mono text-xs font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
              NETRAL
            </span>
          </div>
        </motion.div>

        {/* Row 2: MUI 2021 Perspective */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="p-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
        >
          <div className="lg:col-span-4 flex items-start gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center shrink-0">
              <BookCheck className="w-5 h-5 text-[#0F172A]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] block">
                Lapisan 02 · Etika &amp; Fikih
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#0F172A]">
                Ijtima Ulama MUI 2021
              </h3>
              <p className="text-xs text-[#475569] mt-1">
                Terdapat perbedaan pendapat (<span className="italic">ikhtilaf</span>) di kalangan ulama; peserta bebas menjaga kehati-hatian.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="liquid-glass-coral rounded-[18px] p-3.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#E11D48] mb-1.5">
                <X className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Dilarang</span>
              </div>
              <p className="text-[14px] text-[#0F172A] leading-relaxed">
                Sebagai <strong>mata uang</strong> alat bayar, spekulasi/judi (
                <em>maisir</em>), futures berbunga (<em>riba</em>), atau aset
                tanpa utilitas jelas (<em>gharar</em>).
              </p>
            </div>

            <div className="liquid-glass-emerald rounded-[18px] p-3.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] mb-1.5">
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Dibolehkan (Syarat Sil&apos;ah)</span>
              </div>
              <p className="text-[14px] text-[#0F172A] leading-relaxed">
                Komoditas digital yang memenuhi syarat <em>sil&apos;ah</em>:
                utilitas nyata, manfaat jelas, kepemilikan sah, dan dapat
                diserahterimakan.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Row 3: Indonesian Regulation */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="p-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center"
        >
          <div className="lg:col-span-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 text-[#0284C7]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0284C7] block">
                Lapisan 03 · Regulasi Negara
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#0F172A]">
                Legalitas di Indonesia
              </h3>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="liquid-glass-azure rounded-[18px] p-3.5 flex items-start gap-3">
              <span className="font-mono text-xs font-extrabold text-white bg-[#0284C7] px-2.5 py-1 rounded-lg shrink-0">
                OJK
              </span>
              <p className="text-[14px] text-[#0F172A] leading-snug">
                <strong>Legal</strong> sebagai aset keuangan digital &amp;
                komoditas (melanjutkan pengawasan Bappebti).
              </p>
            </div>

            <div className="liquid-glass-subtle rounded-[18px] p-3.5 flex items-start gap-3 border border-[#FDA4AF]/60">
              <span className="font-mono text-xs font-extrabold text-white bg-[#E11D48] px-2.5 py-1 rounded-lg shrink-0">
                BI
              </span>
              <p className="text-[14px] text-[#0F172A] leading-snug">
                <strong>Dilarang</strong> sebagai alat pembayaran jual-beli
                harian. Alat bayar sah di RI hanya <strong>Rupiah</strong>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Engineering Stance */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="mt-4 flex items-center gap-2.5 text-[14px] text-[#475569] px-1"
      >
        <Scale className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={1.5} />
        <span>
          <strong className="text-[#0F172A]">Posisi Study Jam:</strong> Murni
          fokus pada rekayasa perangkat lunak (<em>software engineering</em>),
          bukan kelas sinyal trading atau spekulasi koin.
        </span>
      </motion.div>
    </div>
  );
}
