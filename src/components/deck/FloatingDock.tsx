"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { SLIDES, type SlideMeta } from "@/data/slides";
import { AGAR_SPRING, SNAPPY_SPRING } from "@/lib/motion";

interface FloatingDockProps {
  slides?: SlideMeta[];
  currentIndex: number;
  totalSlides: number;
  isGridOpen: boolean;
  isFullscreen: boolean;
  isDesktopFrame?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
  onToggleGrid: () => void;
  onToggleFullscreen: () => void;
  onEnterDesktopLandscape?: () => void;
}

export function FloatingDock({
  slides = SLIDES,
  currentIndex,
  totalSlides,
  isGridOpen,
  isFullscreen,
  isDesktopFrame = false,
  onPrev,
  onNext,
  onJump,
  onToggleGrid,
  onToggleFullscreen,
  onEnterDesktopLandscape,
}: FloatingDockProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const getIndexFromClientX = (clientX: number): number => {
    const el = trackRef.current;
    if (!el) return currentIndex;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return Math.min(totalSlides - 1, Math.floor(ratio * totalSlides));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    const idx = getIndexFromClientX(e.clientX);
    setHoverIndex(idx);
    onJump(idx);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const idx = getIndexFromClientX(e.clientX);
    setHoverIndex(idx);
    if (isScrubbing) {
      e.stopPropagation();
      onJump(idx);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrubbing) {
      e.stopPropagation();
      setIsScrubbing(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const activePreviewIndex = hoverIndex ?? currentIndex;
  const previewSlide = slides[activePreviewIndex];
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <nav
      aria-label="Navigasi slide presentasi"
      className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-20px)] sm:w-auto max-w-[680px] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="liquid-glass-elevated rounded-full px-2 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between sm:justify-center gap-1.5 sm:gap-2.5">
        {/* Prev button */}
        <motion.button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          whileTap={{ scale: 0.94 }}
          transition={SNAPPY_SPRING}
          aria-label="Slide sebelumnya"
          className="h-10 w-10 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-[#0F172A] hover:bg-white/75 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
        </motion.button>

        {/* Slide Index Mono Badge */}
        <div
          className="font-mono text-xs sm:text-[13px] font-semibold tabular-nums text-[#0F172A] px-2 py-1 rounded-full bg-white/60 border border-white/80 shrink-0 select-none"
          aria-live="polite"
        >
          <span>{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="text-[#475569]/70 mx-1">/</span>
          <span className="text-[#475569]">
            {String(totalSlides).padStart(2, "0")}
          </span>
        </div>

        {/* Interactive Scrubbable Progress Bar */}
        <div
          ref={trackRef}
          role="slider"
          aria-label="Progres slide"
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          aria-valuenow={currentIndex + 1}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            if (!isScrubbing) setHoverIndex(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") onNext();
            if (e.key === "ArrowLeft") onPrev();
          }}
          className="relative flex-1 sm:flex-none sm:w-44 md:w-56 h-9 flex items-center cursor-pointer touch-none group px-1"
        >
          {/* Floating scrub preview tooltip */}
          {hoverIndex !== null && previewSlide && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={SNAPPY_SPRING}
              style={{
                left: `${((activePreviewIndex + 0.5) / totalSlides) * 100}%`,
              }}
              className="hidden sm:flex pointer-events-none absolute -top-12 -translate-x-1/2 liquid-glass-elevated rounded-full px-3 py-1.5 items-center gap-2 whitespace-nowrap z-40"
            >
              <span className="font-mono text-[11px] font-bold text-[#0284C7]">
                {String(previewSlide.id).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold text-[#0F172A] max-w-[190px] truncate">
                {previewSlide.title}
              </span>
            </motion.div>
          )}

          {/* Track Rail */}
          <div className="w-full h-2 rounded-full bg-[#0F172A]/[0.08] overflow-hidden relative shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={AGAR_SPRING}
            />
          </div>

          {/* Subtle segment tick marks on desktop */}
          <div
            aria-hidden="true"
            className="hidden sm:flex pointer-events-none absolute inset-x-1 justify-between px-0.5"
          >
            {slides.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1 w-1 rounded-full transition-opacity ${
                  idx === currentIndex
                    ? "bg-white opacity-95 scale-125"
                    : "bg-white/40 opacity-0 group-hover:opacity-75"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Next button */}
        <motion.button
          type="button"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          whileTap={{ scale: 0.94 }}
          transition={SNAPPY_SPRING}
          aria-label="Slide berikutnya"
          className="h-10 w-10 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-[#0F172A] hover:bg-white/75 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
        </motion.button>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="h-5 w-px bg-[#0F172A]/10 mx-0.5 shrink-0"
        />

        {/* Overview Grid Toggle */}
        <motion.button
          type="button"
          onClick={onToggleGrid}
          whileTap={{ scale: 0.94 }}
          transition={SNAPPY_SPRING}
          aria-label="Buka ikhtisar slide (G)"
          aria-pressed={isGridOpen}
          title="Ikhtisar Slide (G)"
          className={`h-10 w-10 sm:h-9 sm:w-9 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isGridOpen
              ? "bg-[#0284C7] text-white shadow-sm"
              : "text-[#0F172A] hover:bg-white/75"
          }`}
        >
          <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={1.5} />
        </motion.button>

        {/* Mobile Perlebar (Landscape Desktop Mode) */}
        {!isDesktopFrame && onEnterDesktopLandscape && (
          <motion.button
            type="button"
            onClick={onEnterDesktopLandscape}
            whileTap={{ scale: 0.94 }}
            transition={SNAPPY_SPRING}
            aria-label="Perlebar ke mode landscape desktop"
            title="Perlebar (Mode Landscape Desktop)"
            className="flex lg:hidden h-10 px-3 rounded-full items-center justify-center gap-1.5 bg-[#0284C7] text-white text-[12px] font-semibold shadow-sm cursor-pointer shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Perlebar</span>
          </motion.button>
        )}

        {/* Fullscreen Toggle (Desktop / supported browsers) */}
        {!isDesktopFrame && (
          <motion.button
            type="button"
            onClick={onToggleFullscreen}
            whileTap={{ scale: 0.94 }}
            transition={SNAPPY_SPRING}
            aria-label={isFullscreen ? "Keluar layar penuh (F)" : "Layar penuh (F)"}
            title="Layar Penuh (F)"
            className="hidden lg:flex h-9 w-9 rounded-full items-center justify-center text-[#0F172A] hover:bg-white/75 transition-colors cursor-pointer shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="w-[17px] h-[17px]" strokeWidth={1.5} />
            ) : (
              <Maximize2 className="w-[17px] h-[17px]" strokeWidth={1.5} />
            )}
          </motion.button>
        )}
      </div>
    </nav>
  );
}
