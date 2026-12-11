"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Clock,
  Target,
  MessageSquareQuote,
  Lightbulb,
  BookOpenText,
} from "lucide-react";
import type { SlideMeta } from "@/data/slides";
import { AGAR_SPRING } from "@/lib/motion";

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  slide: SlideMeta;
  sourceLabel?: string;
  onClose: () => void;
}

export function SpeakerNotesDrawer({
  isOpen,
  slide,
  sourceLabel = "Sumber: Blueprint Day 1 (120 Menit)",
  onClose,
}: SpeakerNotesDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle scrim */}
          <motion.div
            key="notes-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#0F172A]/20 backdrop-blur-[3px]"
          />

          {/* Slide-over drawer (right sheet on lg+, bottom sheet on mobile) */}
          <motion.aside
            key="notes-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Catatan Mentor Slide ${slide.id}`}
            initial={{ x: "100%", opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.7 }}
            transition={AGAR_SPRING}
            className="fixed top-3 right-3 bottom-3 z-50 w-[calc(100%-24px)] sm:w-[440px] max-w-[460px] liquid-glass-elevated rounded-[28px] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 pt-5 pb-4 border-b border-[#0F172A]/[0.07] flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0284C7] mb-1">
                  <BookOpenText className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Catatan Mentor, Slide {String(slide.id).padStart(2, "0")}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                  {slide.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup catatan mentor"
                className="h-9 w-9 rounded-full flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-white/75 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto glass-scroll px-6 py-5 space-y-5">
              {/* Time & Goal */}
              <div className="grid grid-cols-1 gap-3">
                <div className="liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-center gap-3">
                  <Clock
                    className="w-4 h-4 text-[#0284C7] shrink-0"
                    strokeWidth={1.5}
                  />
                  <div className="text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#475569] block">
                      Alokasi Waktu
                    </span>
                    <span className="font-semibold text-[#0F172A] text-sm">
                      {slide.notes.duration}
                    </span>
                  </div>
                </div>

                <div className="liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-start gap-3">
                  <Target
                    className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div className="text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#475569] block mb-0.5">
                      Target Pemahaman
                    </span>
                    <p className="text-[14px] text-[#0F172A] leading-relaxed font-medium">
                      {slide.notes.goal}
                    </p>
                  </div>
                </div>
              </div>

              {/* Script Quote */}
              {slide.notes.scriptQuote && (
                <div className="liquid-glass-azure rounded-[20px] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7] mb-2">
                    <MessageSquareQuote className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Kalimat Pegangan Mentor</span>
                  </div>
                  <p className="text-[15px] italic text-[#0F172A] leading-relaxed font-medium">
                    &ldquo;{slide.notes.scriptQuote}&rdquo;
                  </p>
                </div>
              )}

              {/* Talking Points */}
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569] mb-3">
                  Poin Penjelasan Detail
                </h4>
                <ul className="space-y-3">
                  {slide.notes.talkingPoints.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-[14.5px] text-[#0F172A] leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] border border-[#BAE6FD] rounded-full h-5 w-5 flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stage Tip */}
              {slide.notes.stageTip && (
                <div className="liquid-glass-emerald rounded-[18px] p-4 flex items-start gap-3">
                  <Lightbulb
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669] block mb-0.5">
                      Tips Panggung
                    </span>
                    <p className="text-[13.5px] text-[#0F172A] leading-relaxed">
                      {slide.notes.stageTip}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer shortcut hint */}
            <div className="px-6 py-3 border-t border-[#0F172A]/[0.07] bg-white/40 flex items-center justify-between text-xs text-[#475569]">
              <span>{sourceLabel}</span>
              <span className="font-mono text-[11px]">Tekan N atau ESC</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
