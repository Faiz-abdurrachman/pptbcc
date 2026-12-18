"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";
import { RealSiteFrame } from "./RealSiteFrame";

export function P02Web1BacaSaja() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="01 / Babak pertama internet (Web1)"
        analogy="Seperti koran atau papan pengumuman"
        title="Dulu, internet cuma bisa dibaca"
        subtitle="Di era awal internet (1990-2004), halaman web dibuat searah: hanya membaca teks dan klik tautan, belum bisa ikut menulis."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 7 cols: Real 1996 Space Jam Classic Web1 Capture */}
          <div className="lg:col-span-7">
            <RealSiteFrame
              urlLabel="www.spacejam.com/1996/"
              href="https://www.spacejam.com/1996/"
              imageSrc="/screenshots/web1-spacejam.png"
              imageAlt="Capture asli website resmi Space Jam tahun 1996 dengan tampilan grafis retro namun murni satu arah tanpa login atau komentar"
              badge="Capture web asli (1996)"
              caption="Website resmi Space Jam (1996): tampilannya sudah bergrafis utuh, tapi tetap murni satu arah tanpa login atau komentar."
            />
          </div>

          {/* Right 5 cols: Minimal crisp Web1 traits + historical CERN link */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[13px] font-semibold text-[#0284C7]">
              Ciri khas tampilan Web1 asli
            </p>
            {[
              {
                title: "Cuma bisa baca & klik link",
                desc: "Isi halaman hanya ditentukan pemilik website seperti brosur atau papan pengumuman.",
              },
              {
                title: "Tanpa login, komen, atau upload",
                desc: "Pengunjung tidak punya akun profil dan tidak bisa ikut mengisi konten.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/85 border border-white px-4 py-3.5"
              >
                <p className="text-[14.5px] font-semibold text-[#0F172A]">
                  {item.title}
                </p>
                <p className="text-[13px] text-[#475569] mt-0.5 leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}

            <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[12px] text-[#0369A1] font-medium">
                  Website pertama di dunia (1991, sebelum CSS ada)
                </p>
                <p className="text-[13.5px] font-semibold text-[#0F172A] truncate">
                  CERN World Wide Web
                </p>
              </div>
              <a
                href="http://info.cern.ch/hypertext/WWW/TheProject.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white border border-[#7DD3FC] px-3 py-1.5 text-[12px] font-semibold text-[#0284C7] hover:bg-[#E0F2FE] shrink-0 transition-colors"
              >
                <span>Buka</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.9} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Evolution Progress Strip */}
        <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#0284C7] text-white px-3 py-1 text-[12px] font-semibold">
              Web1: Baca
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web2: Baca + Tulis
            </span>
            <span className="text-[#94A3B8]">-&gt;</span>
            <span className="rounded-full bg-white/70 border border-[#0F172A]/10 text-[#94A3B8] px-3 py-1 text-[12px] font-medium">
              Web3: Baca + Tulis + Miliki
            </span>
          </div>
          <span className="text-[#64748B]">Klik &ldquo;Buka asli&rdquo; untuk coba langsung di tab baru</span>
        </div>
      </motion.div>
    </div>
  );
}
