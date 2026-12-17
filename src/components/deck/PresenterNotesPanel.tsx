"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Clock,
  Play,
  Pause,
  RotateCcw,
  MousePointerClick,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import type { SlideMeta } from "@/data/slides";
import type { SlideScript } from "@/data/pemulaScripts";

interface PresenterNotesPanelProps {
  slides: SlideMeta[];
  currentIndex: number;
  scripts: Record<number, SlideScript>;
  onClose: () => void;
}

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function PresenterNotesPanel({
  slides,
  currentIndex,
  scripts,
  onClose,
}: PresenterNotesPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [fontScale, setFontScale] = useState<number>(1);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const currentSlide = slides[currentIndex];
  const nextSlide = slides[currentIndex + 1];
  const script = currentSlide ? scripts[currentSlide.id] : undefined;

  // Auto-scroll notes back to top on slide navigation
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentIndex]);

  // Elapsed presentation timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const bodySizeClass =
    fontScale === 0
      ? "text-[13.5px] leading-[1.68]"
      : fontScale === 2
        ? "text-[17px] leading-[1.72]"
        : "text-[15px] leading-[1.7]";

  return (
    <aside
      aria-label="Skrip Presenter"
      className="relative z-40 w-full lg:w-[390px] xl:w-[430px] h-[40vh] lg:h-full shrink-0 border-t lg:border-t-0 lg:border-l border-[#0F172A]/12 bg-white/95 backdrop-blur-xl flex flex-col shadow-[-8px_0_32px_rgba(15,23,42,0.06)]"
    >
      {/* Panel Top Bar */}
      <div className="shrink-0 px-5 py-3.5 border-b border-[#0F172A]/10 flex items-center justify-between gap-2 bg-[#F8FBFF]">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#0284C7] text-white px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
              {String(currentIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <span className="text-[12px] font-semibold text-[#0F172A]">
              Skrip Mentor
            </span>
            {script && (
              <span className="text-[11.5px] text-[#64748B]">
                ({script.duration})
              </span>
            )}
          </div>
          {currentSlide && (
            <p className="text-[12.5px] text-[#475569] truncate mt-0.5">
              {currentSlide.title}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Font size toggle */}
          <button
            type="button"
            onClick={() => setFontScale((s) => Math.max(0, s - 1))}
            disabled={fontScale === 0}
            aria-label="Perkecil teks skrip"
            className="h-7 px-2 rounded-lg text-[11.5px] font-semibold text-[#475569] hover:bg-[#0F172A]/6 disabled:opacity-35 cursor-pointer"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => setFontScale((s) => Math.min(2, s + 1))}
            disabled={fontScale === 2}
            aria-label="Perbesar teks skrip"
            className="h-7 px-2 rounded-lg text-[11.5px] font-semibold text-[#475569] hover:bg-[#0F172A]/6 disabled:opacity-35 cursor-pointer"
          >
            A+
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup skrip presenter (N)"
            className="ml-1 h-7 w-7 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-[#0F172A]/6 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Compact Timer Strip */}
      <div className="shrink-0 px-5 py-2 border-b border-[#0F172A]/8 flex items-center justify-between gap-2 text-[12px] bg-white">
        <div className="flex items-center gap-2 text-[#475569]">
          <Clock className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.7} />
          <span className="font-semibold text-[#0F172A] tabular-nums">
            {formatSeconds(elapsedSec)}
          </span>
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] px-2.5 py-0.5 text-[11px] font-medium text-[#334155] cursor-pointer"
          >
            {timerRunning ? (
              <>
                <Pause className="w-3 h-3" strokeWidth={2} />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" strokeWidth={2} />
                <span>Mulai</span>
              </>
            )}
          </button>
          {elapsedSec > 0 && (
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setElapsedSec(0);
              }}
              aria-label="Reset timer"
              className="p-1 rounded-full hover:bg-[#F1F5F9] text-[#64748B] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.8} />
            </button>
          )}
        </div>

        <span className="text-[11px] text-[#94A3B8]">
          Tekan N untuk sembunyikan
        </span>
      </div>

      {/* Scrollable Script Body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto glass-scroll px-5 py-4 space-y-4"
      >
        {script ? (
          <>
            {/* Everyday Analogy Anchor */}
            <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5">
              <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0284C7] mb-0.5">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Analogi pegangan</span>
              </div>
              <p className="text-[13.5px] font-medium text-[#0F172A] leading-snug">
                {script.analogy}
              </p>
            </div>

            {/* Opening Spoken Line */}
            <div className="space-y-3">
              <p className={`${bodySizeClass} font-medium text-[#0F172A]`}>
                {script.opening}
              </p>

              {script.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`${bodySizeClass} text-[#334155]`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Interactive Demo Cue */}
            {script.interactionCue && (
              <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-3">
                <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#059669] mb-1">
                  <MousePointerClick className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Momen klik demo</span>
                </div>
                <p className="text-[13px] text-[#065F46] leading-relaxed">
                  {script.interactionCue}
                </p>
              </div>
            )}

            {/* Smooth Bridge to Next Slide */}
            {script.bridgeToNext && (
              <div className="pt-3 border-t border-[#0F172A]/10">
                <p className="text-[11.5px] font-semibold text-[#64748B] mb-1">
                  Kalimat jembatan ke slide berikut
                </p>
                <p className="text-[13.5px] font-medium text-[#0284C7] leading-relaxed">
                  &ldquo;{script.bridgeToNext}&rdquo;
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="text-[14px] text-[#64748B]">
            Belum ada skrip khusus untuk slide ini.
          </p>
        )}
      </div>

      {/* Footer: Next Slide Preview */}
      {nextSlide && (
        <div className="shrink-0 px-5 py-3 border-t border-[#0F172A]/10 bg-[#F8FBFF] flex items-center justify-between gap-2 text-[12px]">
          <span className="text-[#64748B] shrink-0">Berikutnya:</span>
          <span className="font-medium text-[#0F172A] truncate flex items-center gap-1">
            <span>
              {String(nextSlide.id).padStart(2, "0")}. {nextSlide.title}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0284C7] shrink-0" strokeWidth={1.8} />
          </span>
        </div>
      )}
    </aside>
  );
}
