"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, LayoutGrid } from "lucide-react";
import { SLIDES, type SlideMeta } from "@/data/slides";
import { AGAR_SPRING, SNAPPY_SPRING } from "@/lib/motion";

interface OverviewGridProps {
  slides?: SlideMeta[];
  title?: string;
  durationLabel?: string;
  extraLinks?: React.ReactNode;
  isOpen: boolean;
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function OverviewGrid({
  slides = SLIDES,
  title = "Ikhtisar Study Jam Blockchain Day 1",
  durationLabel = "120 Menit",
  extraLinks,
  isOpen,
  currentIndex,
  onSelect,
  onClose,
}: OverviewGridProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overview-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Ikhtisar ${slides.length} Slide Presentasi`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#E0F2FE]/65 backdrop-blur-xl flex flex-col p-4 sm:p-6 lg:p-8"
        >
          {/* Header */}
          <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0284C7] mb-1">
                <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{slides.length} Slide, {durationLabel}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                {title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {extraLinks}
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup ikhtisar slide"
                className="liquid-glass-elevated h-10 w-10 rounded-full flex items-center justify-center text-[#0F172A] hover:scale-105 transition-transform cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="max-w-7xl w-full mx-auto flex-1 overflow-y-auto glass-scroll pr-1 pb-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {slides.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...AGAR_SPRING, delay: idx * 0.014 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className={`text-left rounded-[20px] p-3.5 flex flex-col justify-between min-h-[126px] transition-all cursor-pointer glass-interactive ${
                      isActive
                        ? "liquid-glass-azure ring-2 ring-[#0284C7]"
                        : "liquid-glass hover:border-[#7DD3FC]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-[#0284C7] text-white"
                              : "bg-white/75 text-[#0284C7] border border-white"
                          }`}
                        >
                          {String(slide.id).padStart(2, "0")}
                        </span>
                        {slide.interactiveBadge && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0284C7] bg-[#E0F2FE]/90 border border-[#BAE6FD] px-2 py-0.5 rounded-full">
                            <Sparkles className="w-2.5 h-2.5" strokeWidth={1.5} />
                            {slide.interactiveBadge}
                          </span>
                        )}
                      </div>

                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569] mb-1 truncate">
                        {slide.chapterShort}
                      </p>
                      <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug line-clamp-2">
                        {slide.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs text-[#475569] line-clamp-2 leading-relaxed">
                      {slide.summary}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Shortcut legend */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SNAPPY_SPRING}
            className="max-w-7xl w-full mx-auto pt-3 border-t border-[#0F172A]/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]"
          >
            <span>Klik slide mana saja untuk langsung pindah.</span>
            <span className="font-mono text-[11px]">
              Pintasan: 1-9, Panah, Spasi, F (Fullscreen), ESC
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
