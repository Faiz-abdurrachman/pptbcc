"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Fingerprint,
  Link2,
  Users,
  ExternalLink,
  CheckCircle2,
  Circle,
  ShieldAlert,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const MISSIONS = [
  {
    id: "hash",
    num: "01",
    tab: "Tab Hash",
    url: "https://andersbrownworth.com/blockchain/hash",
    title: "Tes Efek Sidik Jari",
    desc: "Ketik nama lengkapmu, lalu tambah 1 spasi di belakang. Lihat seluruh kode hash berubah total.",
    icon: Fingerprint,
  },
  {
    id: "blockchain",
    num: "02",
    tab: "Tab Blockchain",
    url: "https://andersbrownworth.com/blockchain/blockchain",
    title: "Patahkan Rantai Blok",
    desc: "Edit data di Block #2 sampai Block #3 sampai #5 ikut merah. Lalu klik Mine di Block #2 saja.",
    icon: Link2,
  },
  {
    id: "distributed",
    num: "03",
    tab: "Tab Distributed",
    url: "https://andersbrownworth.com/blockchain/distributed",
    title: "Kalah Lawan Mayoritas",
    desc: "Curangi Peer B di Block #4 lalu Mine sampai hijau. Bandingkan Hash Block #5 dengan Peer A & C.",
    icon: Users,
  },
] as const;

export function SlideLab02HackerSehari() {
  const [completed, setCompleted] = useState<string[]>([]);

  const toggleMission = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Praktek 02 / 10 Menit"
        title="Misi: Coba Jadi Hacker Sehari"
        subtitle="Buka simulator Anders Brownworth di browser kalian, ubah data lama, lalu lihat kenapa hacker gagal."
        rightSlot={
          <motion.a
            href="https://andersbrownworth.com/blockchain/distributed"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AGAR_SPRING}
            className="glass-interactive inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2 text-xs font-bold shadow-sm"
          >
            <span>andersbrownworth.com</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
          </motion.a>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {MISSIONS.map((mission, idx) => {
          const Icon = mission.icon;
          const done = completed.includes(mission.id);
          return (
            <motion.div
              key={mission.id}
              custom={idx}
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ITEM}
              className={`rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors ${
                done ? "liquid-glass-emerald" : "liquid-glass"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-full ${
                      done
                        ? "bg-[#059669] text-white"
                        : "bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD]"
                    }`}
                  >
                    MISI {mission.num}
                  </span>
                  <div className="h-9 w-9 rounded-xl bg-white/85 border border-white flex items-center justify-center">
                    <Icon
                      className={`w-4 h-4 ${
                        done ? "text-[#059669]" : "text-[#0284C7]"
                      }`}
                      strokeWidth={1.65}
                    />
                  </div>
                </div>

                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284C7] mb-1">
                  {mission.tab}
                </p>
                <h3 className="text-[19px] font-extrabold text-[#0F172A] leading-snug mb-2">
                  {mission.title}
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">
                  {mission.desc}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/75">
                <a
                  href={mission.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0284C7] hover:text-[#0369A1]"
                >
                  <span>Buka Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>

                <motion.button
                  type="button"
                  onClick={() => toggleMission(mission.id)}
                  whileTap={{ scale: 0.96 }}
                  transition={AGAR_SPRING}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold cursor-pointer border transition-colors ${
                    done
                      ? "bg-[#059669] text-white border-[#059669]"
                      : "bg-white/85 text-[#475569] border-white hover:border-[#7DD3FC]"
                  }`}
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                      <span>Selesai</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Tandai</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass-subtle rounded-[20px] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-start sm:items-center gap-3">
          <ShieldAlert
            className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5 sm:mt-0"
            strokeWidth={1.7}
          />
          <p className="text-[14.5px] text-[#0F172A] leading-snug">
            <strong>Kesimpulan Misi:</strong> Walau Peer B berhasil di-Mine sampai hijau, Hash ujungnya beda sendiri sehingga langsung ditolak mayoritas Node.
          </p>
        </div>
        <span className="font-mono text-xs font-bold text-[#0284C7] bg-white/85 border border-white px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
          {completed.length} / {MISSIONS.length} Misi
        </span>
      </motion.div>
    </div>
  );
}
