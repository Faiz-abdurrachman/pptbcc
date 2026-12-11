"use client";

import React from "react";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Award, Blocks } from "lucide-react";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const WEB3_PROJECTS = [
  {
    name: "PetLog",
    chain: "Cardano",
    highlight: "$1,000 Winner",
    desc: "dApp sertifikat digital anti-palsu di ekosistem Cardano.",
    url: "https://pet-log-mobile-adaptive.vercel.app",
    featured: true,
  },
  {
    name: "Monadian",
    chain: "Monad",
    highlight: "On-Chain Game",
    desc: "Game Puzzle Battle Royale 16 pemain 100% di smart contract Solidity.",
    url: "https://monadian.vercel.app",
    featured: false,
  },
  {
    name: "LiquidBridge",
    chain: "Base & Chainlink",
    highlight: "DeFi / RWA",
    desc: "Automated Market Maker token aset riil dengan 6 layanan Chainlink.",
    url: "https://liquid-bridge.vercel.app",
    featured: false,
  },
  {
    name: "Artel & Suivan",
    chain: "Stellar & Sui",
    highlight: "Rust & Move",
    desc: "Protokol arisan on-chain lintas jaringan Soroban dan Sui Move.",
    url: "https://artel-protocol.vercel.app",
    featured: false,
  },
] as const;

const TECH_ECOSYSTEMS = [
  "Solidity",
  "Next.js",
  "Foundry",
  "Rust Soroban",
  "Sui Move",
] as const;

export function KickoffSlide02MentorIceBreaker() {
  return (
    <div className="w-full flex flex-col justify-center">
      {/* Header Row */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="mb-6 lg:mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7] block mb-1.5">
            Kenalan Mentor
          </span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0F172A]">
            Faiz Abdurrachman
          </h2>
        </div>

        <a
          href="https://github.com/Faiz-abdurrachman"
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-pill rounded-full px-4 py-2.5 inline-flex items-center gap-2.5 hover:border-[#7DD3FC] transition-colors shrink-0 self-start sm:self-auto"
        >
          <FolderGit2 className="w-4 h-4 text-[#0284C7]" strokeWidth={1.75} />
          <span className="font-mono text-xs sm:text-[13px] font-bold text-[#0F172A]">
            github.com/Faiz-abdurrachman
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-[#475569]" strokeWidth={1.6} />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 5 Cols: Focused Co-Founder UBIC Card */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP_ITEM}
          className="lg:col-span-5 liquid-glass-azure rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center font-mono text-xl font-extrabold ring-4 ring-white shadow-[0_12px_26px_-8px_rgba(2,132,199,0.5)] shrink-0">
                FA
              </div>
              <div>
                <span className="inline-flex items-center font-mono text-[11px] font-bold uppercase tracking-wider text-white bg-[#0284C7] px-3 py-1 rounded-full">
                  Co-Founder UBIC
                </span>
                <p className="text-[13.5px] font-bold text-[#0F172A] mt-1.5">
                  UNU Blockchain Innovation Club
                </p>
              </div>
            </div>

            <p className="text-[15.5px] text-[#0F172A] leading-relaxed font-medium">
              Belajar bareng dari nol sampai kalian bisa bikin dan deploy
              aplikasi Web3 sendiri.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0284C7] flex items-center gap-1.5">
              <Blocks className="w-3.5 h-3.5" strokeWidth={1.75} />
              Stack yang Sering Dipakai
            </span>
            <div className="flex flex-wrap gap-1.5">
              {TECH_ECOSYSTEMS.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11.5px] font-semibold text-[#0F172A] bg-white/85 border border-white px-2.5 py-1 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right 7 Cols: Web3 Projects Only */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0284C7]">
              Project Web3 yang Pernah Dibangun
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#475569]">
              Hackathon &amp; Eksplorasi
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {WEB3_PROJECTS.map((proj, idx) => (
              <motion.a
                key={proj.name}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { ...AGAR_SPRING, delay: 0.1 + idx * 0.06 },
                }}
                whileHover={{ y: -2 }}
                className={`glass-interactive rounded-[22px] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors ${
                  proj.featured
                    ? "liquid-glass-emerald"
                    : "liquid-glass hover:border-[#7DD3FC]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#0284C7] bg-white/90 border border-white px-2.5 py-0.5 rounded-full">
                      {proj.chain}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${
                        proj.featured
                          ? "bg-[#059669] text-white"
                          : "bg-[#E0F2FE] text-[#0284C7]"
                      }`}
                    >
                      {proj.featured && (
                        <Award className="w-3 h-3" strokeWidth={2} />
                      )}
                      {proj.highlight}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[18px] font-extrabold text-[#0F172A] leading-tight">
                      {proj.name}
                    </h3>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#475569] shrink-0"
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                <p className="text-[13px] text-[#475569] leading-snug">
                  {proj.desc}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
