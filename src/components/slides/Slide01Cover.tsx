"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Layers, Compass, Terminal } from "lucide-react";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

interface Slide01CoverProps {
  onStart?: () => void;
}

export function Slide01Cover({ onStart }: Slide01CoverProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Cohort & Duration Pill Bar */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="flex flex-wrap items-center gap-2.5 mb-6"
          >
            <span className="liquid-glass-azure rounded-full px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0284C7] uppercase">
              ANGKATAN 2026 · INFORMATIKA
            </span>
            <span className="liquid-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-[#475569] uppercase">
              <Clock className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.5} />
              120 MENIT
            </span>
          </motion.div>

          {/* Monumental Title */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#0F172A]"
          >
            Study Jam
            <br />
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] bg-clip-text text-transparent">
              Blockchain
            </span>{" "}
            <span className="font-mono font-semibold text-[26px] sm:text-[34px] lg:text-[42px] text-[#475569] align-middle">
              — Day 1
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-5 text-[16px] sm:text-[18px] lg:text-[20px] text-[#475569] leading-[1.55] max-w-xl font-medium"
          >
            Bongkar Mitos Crypto, Pondasi Web3, dan Mesin di Balik Blockchain
            untuk Mahasiswa Semester 1.
          </motion.p>

          {/* Session Architecture Strip */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-7 w-full max-w-xl liquid-glass rounded-[22px] p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                  Babak 1 · 45m
                </p>
                <p className="text-[13px] font-bold text-[#0F172A]">
                  Mitos & 4 Pilar
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:border-l sm:border-[#0F172A]/[0.07] sm:pl-3">
              <div className="h-8 w-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                  Babak 2 · 40m
                </p>
                <p className="text-[13px] font-bold text-[#0F172A]">
                  Mesin & Live Demo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:border-l sm:border-[#0F172A]/[0.07] sm:pl-3">
              <div className="h-8 w-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Terminal className="w-4 h-4 text-[#0284C7]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                  Babak 3 · 35m
                </p>
                <p className="text-[13px] font-bold text-[#0F172A]">
                  Wallet & Explorer
                </p>
              </div>
            </div>
          </motion.div>

          {/* Action Row */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={FADE_UP_ITEM}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            {onStart && (
              <motion.button
                type="button"
                onClick={onStart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
                transition={AGAR_SPRING}
                className="glass-interactive inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-6 py-3 text-[15px] font-semibold shadow-[0_14px_30px_-8px_rgba(2,132,199,0.45)] cursor-pointer"
              >
                <span>Mulai Sesi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </motion.button>
            )}
            <span className="font-mono text-xs text-[#475569]">
              0% Pengalaman Web3 · 100% Praktek Langsung
            </span>
          </motion.div>
        </div>

        {/* Right Visual Column — Kinetic Refractive Glass Rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...AGAR_SPRING, delay: 0.12 }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px] flex items-center justify-center">
            {/* Outer rotating refractive ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full liquid-glass-subtle border border-white/80"
              style={{
                boxShadow:
                  "inset 0 2px 6px rgba(255,255,255,0.95), 0 24px 60px -16px rgba(2,132,199,0.16)",
              }}
            >
              {/* Orbiting ledger node markers */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-white border-2 border-[#0EA5E9] shadow-[0_0_12px_rgba(14,165,233,0.45)]" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-[#BAE6FD] border-2 border-white shadow-sm" />
              <div className="absolute top-1/2 -right-2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-[#E0F2FE] border-2 border-[#0284C7]" />
            </motion.div>

            {/* Middle counter-rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[14%] rounded-full liquid-glass-azure"
            >
              <div className="absolute top-[12%] left-[12%] h-3 w-3 rounded-full bg-[#0284C7] ring-4 ring-white/70" />
              <div className="absolute bottom-[12%] right-[12%] h-3 w-3 rounded-full bg-white ring-2 ring-[#0EA5E9]" />
            </motion.div>

            {/* Inner crystal lens core */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-[56%] h-[56%] rounded-full liquid-glass-elevated flex flex-col items-center justify-center p-5 text-center"
            >
              {/* Geometric Chained Blocks SVG */}
              <svg
                viewBox="0 0 120 72"
                className="w-24 sm:w-28 h-auto mb-2.5"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="glassBlockGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                {/* Connecting chain links */}
                <line
                  x1="34"
                  y1="36"
                  x2="50"
                  y2="36"
                  stroke="#0284C7"
                  strokeWidth="2.2"
                  strokeDasharray="3 3"
                />
                <line
                  x1="70"
                  y1="36"
                  x2="86"
                  y2="36"
                  stroke="#0284C7"
                  strokeWidth="2.2"
                  strokeDasharray="3 3"
                />
                {/* Block 1 */}
                <rect
                  x="8"
                  y="20"
                  width="26"
                  height="32"
                  rx="8"
                  fill="rgba(224,242,254,0.9)"
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                <rect x="14" y="29" width="14" height="3" rx="1.5" fill="#0284C7" opacity="0.55" />
                <rect x="14" y="36" width="10" height="3" rx="1.5" fill="#0284C7" opacity="0.35" />
                {/* Block 2 (Active center) */}
                <rect
                  x="47"
                  y="14"
                  width="26"
                  height="44"
                  rx="9"
                  fill="url(#glassBlockGrad)"
                />
                <rect x="53" y="26" width="14" height="3.5" rx="1.75" fill="#FFFFFF" />
                <rect x="53" y="34" width="10" height="3" rx="1.5" fill="#E0F2FE" opacity="0.85" />
                <rect x="53" y="42" width="12" height="3" rx="1.5" fill="#E0F2FE" opacity="0.6" />
                {/* Block 3 */}
                <rect
                  x="86"
                  y="20"
                  width="26"
                  height="32"
                  rx="8"
                  fill="rgba(224,242,254,0.9)"
                  stroke="#0284C7"
                  strokeWidth="1.6"
                />
                <rect x="92" y="29" width="14" height="3" rx="1.5" fill="#0284C7" opacity="0.55" />
                <rect x="92" y="36" width="10" height="3" rx="1.5" fill="#0284C7" opacity="0.35" />
              </svg>

              <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-[#0284C7] uppercase">
                GENESIS · 2026
              </span>
              <span className="font-mono text-[10px] text-[#475569] mt-0.5">
                0x0000...DAY1
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
