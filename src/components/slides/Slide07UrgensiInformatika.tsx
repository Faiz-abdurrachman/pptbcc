"use client";

import React from "react";
import { motion } from "framer-motion";
import { LockKeyhole, ShieldCheck, Fingerprint, Globe2 } from "lucide-react";
import { FADE_UP_ITEM } from "@/lib/motion";

const PILLARS = [
  {
    num: "01",
    title: "Kriptografi Terapan & Sistem Terdistribusi",
    badge: "Git, HTTPS, SSH",
    desc: "Hashing, kunci publik-privat, dan konsensus bukan milik blockchain saja. Mesin yang sama menjalankan keamanan internet harian anak IT.",
    icon: LockKeyhole,
  },
  {
    num: "02",
    title: "Mentalitas Security-First Sejak Semester 1",
    badge: "Immutable Code",
    desc: "Kode Smart Contract yang sudah di-deploy bersifat permanen dan menyentuh aset bernilai. Kebiasaan menulis kode rapi dan aman kebentuk lebih awal.",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "Paradigma Digital Ownership",
    badge: "Self-Custody",
    desc: "Bisa merancang aplikasi yang memberi pengguna kendali penuh atas identitas dan aset digitalnya sendiri tanpa perantara tunggal.",
    icon: Fingerprint,
  },
  {
    num: "04",
    title: "Akses Ekosistem Global & Portofolio Awal",
    badge: "Open-Source & Hackathon",
    desc: "Ekosistem Web3 terbuka lebar bagi mahasiswa pemula lewat proyek open-source, grant riset, bug bounty, sampai hackathon internasional.",
    icon: Globe2,
  },
] as const;

export function Slide07UrgensiInformatika() {
  return (
    <div className="w-full flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Editorial Sticky Thesis */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div>
            <span className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0284C7] mb-2">
              Pilar 2
            </span>

            <h2 className="text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0F172A]">
              Urgensi bagi Mahasiswa{" "}
              <span className="text-[#0284C7]">Informatika</span>
            </h2>

            <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
              Tidak mendalami blockchain bukan berarti gagal jadi programmer.
              Tapi ada empat bekal penting yang sayang kalau dilewatkan.
            </p>
          </div>

          <div className="mt-6 liquid-glass-azure rounded-[22px] p-4 hidden lg:block">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1">
              Transfer Ilmu
            </span>
            <p className="text-[14px] text-[#0F172A] font-medium leading-relaxed">
              Pola pikir kriptografi dan keamanan dari Web3 langsung kepakai di
              backend, DevOps, dan pengembangan software biasa.
            </p>
          </div>
        </motion.div>

        {/* Right Editorial Numbered List (01–04) */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-8 liquid-glass rounded-[28px] px-5 sm:px-7 py-2 divide-y divide-[#0F172A]/[0.08]"
        >
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.num}
                custom={idx + 1}
                initial="hidden"
                animate="visible"
                variants={FADE_UP_ITEM}
                className="py-4 sm:py-5 flex items-start gap-4 sm:gap-5 group"
              >
                <div className="flex items-center gap-3 shrink-0 pt-0.5">
                  <span className="font-mono text-xl sm:text-2xl font-extrabold text-[#0284C7]/75 group-hover:text-[#0284C7] transition-colors tabular-nums">
                    {item.num}
                  </span>
                  <div className="h-9 w-9 rounded-xl bg-white/85 border border-white flex items-center justify-center shadow-sm">
                    <Icon
                      className="w-[18px] h-[18px] text-[#0284C7]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-[16.5px] sm:text-[18px] font-bold text-[#0F172A] leading-snug">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-[#E0F2FE]/85 border border-[#BAE6FD] px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-[14.5px] sm:text-[15px] text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
