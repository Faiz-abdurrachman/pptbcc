"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, BookCheck, Landmark, Globe2 } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { FADE_UP_ITEM } from "@/lib/motion";

export function Slide07WhyLegalAndEthics() {
  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="02 WHY / Cek Fakta & Peluang"
        title="Netral, Legalitas RI & Peluang Anak IT"
        subtitle="Pisahkan teknologinya dari spekulasi koin sebelum kita masuk ke cara kerja dan praktek."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5 items-stretch">
        {/* Col 1: Technology Neutrality */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass-azure rounded-[28px] p-6 flex flex-col justify-between gap-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center">
                <Cpu className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full">
                NETRAL
              </span>
            </div>

            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1">
              01 Teknologi
            </span>
            <h3 className="text-[20px] font-extrabold text-[#0F172A] mb-2">
              Seperti Internet atau Pisau
            </h3>
            <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
              Struktur Web3 hanyalah buku catatan transparan anti-curang.
              Hukumnya kembali ke cara kita merancang dan memakainya.
            </p>
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#0284C7] pt-3 border-t border-[#0284C7]/20">
            Fokus pada karya bermanfaat
          </span>
        </motion.div>

        {/* Col 2: MUI 2021 */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                <BookCheck className="w-5 h-5 text-[#0F172A]" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-[10.5px] font-semibold text-[#64748B]">
                Ada ikhtilaf ulama
              </span>
            </div>

            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#475569] block mb-1">
              02 Fikih (MUI 2021)
            </span>
            <h3 className="text-[20px] font-extrabold text-[#0F172A] mb-3">
              Syarat Jelas, Tolak Spekulasi
            </h3>

            <div className="space-y-2.5">
              <div className="rounded-[14px] bg-[#FFF1F2] border border-[#FDA4AF]/75 px-3.5 py-2.5">
                <span className="font-mono text-[10px] font-bold uppercase text-[#E11D48] block">
                  Dilarang
                </span>
                <p className="text-[13.5px] text-[#0F172A] leading-snug mt-0.5">
                  Alat bayar mata uang, judi (<em>maisir</em>), utang bunga (
                  <em>riba</em>), aset tak jelas (<em>gharar</em>).
                </p>
              </div>
              <div className="rounded-[14px] bg-[#ECFDF5] border border-[#A7F3D0]/85 px-3.5 py-2.5">
                <span className="font-mono text-[10px] font-bold uppercase text-[#059669] block">
                  Boleh (Syarat Sil&apos;ah)
                </span>
                <p className="text-[13.5px] text-[#0F172A] leading-snug mt-0.5">
                  Komoditas digital dengan utilitas nyata, manfaat jelas, dan
                  kepemilikan sah.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Col 3: Indonesia Regulation */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="liquid-glass rounded-[28px] p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-white/90 border border-white flex items-center justify-center">
                <Landmark className="w-5 h-5 text-[#0284C7]" strokeWidth={1.6} />
              </div>
              <span className="font-mono text-[10.5px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                HUKUM RI
              </span>
            </div>

            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1">
              03 Regulasi Negara
            </span>
            <h3 className="text-[20px] font-extrabold text-[#0F172A] mb-3">
              Legal Aset, Bukan Alat Bayar
            </h3>

            <div className="space-y-2.5">
              <div className="rounded-[14px] bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5 flex items-start gap-2.5">
                <span className="font-mono text-xs font-extrabold text-white bg-[#0284C7] px-2 py-0.5 rounded-md shrink-0 mt-0.5">
                  OJK
                </span>
                <p className="text-[13.5px] text-[#0F172A] leading-snug">
                  <strong>Legal</strong> sebagai aset keuangan digital dan
                  komoditas investasi.
                </p>
              </div>
              <div className="rounded-[14px] bg-[#FFF1F2] border border-[#FDA4AF]/75 px-3.5 py-2.5 flex items-start gap-2.5">
                <span className="font-mono text-xs font-extrabold text-white bg-[#E11D48] px-2 py-0.5 rounded-md shrink-0 mt-0.5">
                  BI
                </span>
                <p className="text-[13.5px] text-[#0F172A] leading-snug">
                  <strong>Dilarang</strong> sebagai alat bayar jual-beli harian
                  (sah hanya Rupiah).
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Builder Opportunity Strip */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[18px] px-5 py-3.5 flex items-center gap-3 text-[14.5px] text-[#0F172A]"
      >
        <Globe2 className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={1.7} />
        <span>
          <strong>Peluang Anak Informatika:</strong> Belajar kriptografi
          terapan (Git/HTTPS/SSH), melatih ngoding aman, dan ikut proyek
          open-source hingga hackathon global.
        </span>
      </motion.div>
    </div>
  );
}
