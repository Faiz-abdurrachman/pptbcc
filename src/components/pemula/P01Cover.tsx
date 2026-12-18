"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CALM_EASE } from "./PemulaHeader";

interface P01CoverProps {
  onStart?: () => void;
}

export function P01Cover({ onStart }: P01CoverProps) {
  return (
    <div className="w-full max-w-[920px] mx-auto flex flex-col items-start justify-center py-4 sm:py-8">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="text-[14px] font-medium text-[#0284C7] mb-5"
      >
        UBIC × HIMA Informatika
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05, ease: CALM_EASE }}
        className="text-[44px] sm:text-[62px] lg:text-[72px] font-semibold tracking-[-0.035em] leading-[1.05] text-[#0F172A]"
      >
        Kenalan dengan
        <br />
        <span className="text-[#0284C7]">Web3 &amp; Blockchain</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: CALM_EASE }}
        className="mt-6 text-[18px] sm:text-[21px] text-[#475569] leading-[1.55] max-w-xl font-normal"
      >
        Panduan paling santai buat kamu yang baru pertama kali dengar Web3.
        Tanpa istilah ribet, baca sendiri langsung paham.
      </motion.p>

      {onStart && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: CALM_EASE }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-7 py-3.5 text-[16px] font-medium transition-colors duration-150 cursor-pointer"
          >
            <span>Mulai belajar</span>
            <ArrowRight className="w-4.5 h-4.5" strokeWidth={1.7} />
          </button>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.22, ease: CALM_EASE }}
        className="mt-14 pt-6 border-t border-[#0F172A]/10 w-full flex flex-wrap items-center justify-between gap-4 text-[13.5px] text-[#64748B]"
      >
        <span>20 slide ringan</span>
        <span>Capture web asli &amp; studi kasus nyata</span>
        <span>Tekan panah kanan atau geser layar</span>
      </motion.div>
    </div>
  );
}
