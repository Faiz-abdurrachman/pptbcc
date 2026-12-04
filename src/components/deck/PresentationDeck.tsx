"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Layers } from "lucide-react";
import { SLIDES } from "@/data/slides";
import { SLIDE_VARIANTS } from "@/lib/motion";
import { FluidBackdrop } from "./FluidBackdrop";
import { FloatingDock } from "./FloatingDock";
import { SpeakerNotesDrawer } from "./SpeakerNotesDrawer";
import { OverviewGrid } from "./OverviewGrid";
import { SlideRenderer } from "@/components/slides/SlideRenderer";

const TOTAL_SLIDES = SLIDES.length;

function parseSlideHash(hash: string): number | null {
  const match = /^#slide-(\d+)$/.exec(hash.trim());
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  if (Number.isNaN(parsed) || parsed < 1 || parsed > TOTAL_SLIDES) return null;
  return parsed - 1;
}

function subscribeCoarsePointer(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getCoarsePointerSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

function getCoarsePointerServerSnapshot(): boolean {
  return false;
}

export function PresentationDeck() {
  const [slideState, setSlideState] = useState<{ index: number; direction: number }>({
    index: 0,
    direction: 1,
  });
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isTouchDevice = useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot
  );

  const stageScrollRef = useRef<HTMLDivElement>(null);

  const currentIndex = slideState.index;
  const currentSlide = SLIDES[currentIndex];

  const goToSlide = useCallback((targetIndex: number) => {
    setSlideState((prev) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
      if (clamped === prev.index) return prev;
      return {
        index: clamped,
        direction: clamped > prev.index ? 1 : -1,
      };
    });
  }, []);

  const goNext = useCallback(() => {
    setSlideState((prev) => {
      if (prev.index >= TOTAL_SLIDES - 1) return prev;
      return { index: prev.index + 1, direction: 1 };
    });
  }, []);

  const goPrev = useCallback(() => {
    setSlideState((prev) => {
      if (prev.index <= 0) return prev;
      return { index: prev.index - 1, direction: -1 };
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === "undefined") return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable or blocked by browser policy
    }
  }, []);

  // Sync URL hash after mount and on external hash changes without SSR mismatch
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const fromHash = parseSlideHash(window.location.hash);
      if (fromHash !== null) {
        goToSlide(fromHash);
      }
    });
    const handleHashChange = () => {
      const next = parseSlideHash(window.location.hash);
      if (next !== null) goToSlide(next);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [goToSlide]);

  // Keep URL hash in sync & scroll inner container to top when slide changes
  useEffect(() => {
    const desiredHash = `#slide-${currentIndex + 1}`;
    if (window.location.hash !== desiredHash) {
      window.history.replaceState(null, "", desiredHash);
    }
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [currentIndex]);

  // Listen to browser fullscreen state changes
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // Global keyboard shortcuts (automatically ignored inside interactive inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Escape") {
        if (isGridOpen) setIsGridOpen(false);
        else if (isNotesOpen) setIsNotesOpen(false);
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setIsGridOpen((prev) => !prev);
        return;
      }

      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setIsNotesOpen((prev) => !prev);
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }

      // Pause slide navigation while visual grid overlay is open
      if (isGridOpen) return;

      if (
        e.key === "ArrowRight" ||
        e.key === "PageDown" ||
        (e.key === " " && tag !== "button" && tag !== "a")
      ) {
        e.preventDefault();
        goNext();
        return;
      }

      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
        return;
      }

      if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
        return;
      }

      if (e.key === "End") {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
        return;
      }

      // Quick jump 1-9 (0 -> slide 10)
      if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        goToSlide(Number.parseInt(e.key, 10) - 1);
        return;
      }
      if (e.key === "0") {
        e.preventDefault();
        goToSlide(9);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, goToSlide, isGridOpen, isNotesOpen, toggleFullscreen]);

  // Framer Motion drag end handler for native mobile/tablet swipe
  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 58;
    const velocityThreshold = 380;

    if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      goNext();
    } else if (
      info.offset.x > swipeThreshold ||
      info.velocity.x > velocityThreshold
    ) {
      goPrev();
    }
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden flex flex-col">
      <FluidBackdrop />

      {/* Top Responsive Glass Header Bar */}
      <header className="relative z-20 shrink-0 px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2">
        <div className="max-w-[1260px] mx-auto flex items-center justify-between gap-3">
          {/* Left: Brand & Chapter Pill */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => goToSlide(0)}
              aria-label="Kembali ke slide cover"
              className="liquid-pill h-9 px-3 rounded-full inline-flex items-center gap-2 shrink-0 cursor-pointer hover:border-[#7DD3FC] transition-colors"
            >
              <Layers className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
              <span className="font-bold text-xs sm:text-[13px] text-[#0F172A] tracking-tight">
                Study Jam · Day 1
              </span>
            </button>

            <div className="liquid-glass-subtle rounded-full px-3 py-1.5 min-w-0 truncate">
              <span className="font-mono text-[11px] font-semibold text-[#0284C7] sm:hidden">
                {currentSlide.chapterShort}
              </span>
              <span className="hidden sm:inline font-mono text-[11px] font-semibold text-[#475569]">
                {currentSlide.chapter}
              </span>
            </div>
          </div>

          {/* Right: Desktop shortcut cue (mobile uses thumb-friendly bottom dock) */}
          <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#475569] liquid-glass-subtle rounded-full px-3.5 py-1.5 shrink-0">
            <span>
              <strong className="text-[#0F172A]">G</strong> Grid
            </span>
            <span className="text-[#94A3B8]">·</span>
            <span>
              <strong className="text-[#0F172A]">N</strong> Notes
            </span>
            <span className="text-[#94A3B8]">·</span>
            <span>
              <strong className="text-[#0F172A]">F</strong> Fullscreen
            </span>
            <span className="text-[#94A3B8]">·</span>
            <span>
              <strong className="text-[#0F172A]">1–9</strong> Lompat
            </span>
          </div>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main
        ref={stageScrollRef}
        className="relative z-10 flex-1 w-full overflow-y-auto overflow-x-hidden glass-scroll px-4 sm:px-6 lg:px-10 pt-2 pb-24 sm:pb-28 flex flex-col"
      >
        <div className="max-w-[1200px] w-full mx-auto my-auto py-2 sm:py-4">
          <AnimatePresence mode="wait" custom={slideState.direction} initial={false}>
            <motion.section
              key={currentSlide.id}
              custom={slideState.direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              drag={isTouchDevice ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              dragDirectionLock
              onDragEnd={isTouchDevice ? handleDragEnd : undefined}
              aria-roledescription="slide"
              aria-label={`Slide ${currentSlide.id} dari ${TOTAL_SLIDES}: ${currentSlide.title}`}
              className="w-full"
            >
              <SlideRenderer
                index={currentIndex}
                onNext={goNext}
                onRestart={() => goToSlide(0)}
              />
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Liquid Glass Bottom Dock */}
      <FloatingDock
        currentIndex={currentIndex}
        totalSlides={TOTAL_SLIDES}
        isNotesOpen={isNotesOpen}
        isGridOpen={isGridOpen}
        isFullscreen={isFullscreen}
        onPrev={goPrev}
        onNext={goNext}
        onJump={goToSlide}
        onToggleGrid={() => setIsGridOpen((prev) => !prev)}
        onToggleNotes={() => setIsNotesOpen((prev) => !prev)}
        onToggleFullscreen={() => void toggleFullscreen()}
      />

      {/* Mentor Speaker Notes Side-Sheet */}
      <SpeakerNotesDrawer
        isOpen={isNotesOpen}
        slide={currentSlide}
        onClose={() => setIsNotesOpen(false)}
      />

      {/* Visual Slide Overview Grid Overlay */}
      <OverviewGrid
        isOpen={isGridOpen}
        currentIndex={currentIndex}
        onSelect={goToSlide}
        onClose={() => setIsGridOpen(false)}
      />
    </div>
  );
}
