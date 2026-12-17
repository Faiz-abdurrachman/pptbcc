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
import { SLIDES, type SlideMeta } from "@/data/slides";
import { SLIDE_VARIANTS } from "@/lib/motion";
import { FluidBackdrop } from "./FluidBackdrop";
import { FloatingDock } from "./FloatingDock";
import { OverviewGrid } from "./OverviewGrid";
import { PresenterNotesPanel } from "./PresenterNotesPanel";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import type { SlideScript } from "@/data/pemulaScripts";

interface PresentationDeckProps {
  slides?: SlideMeta[];
  brandName?: string;
  overviewTitle?: string;
  durationLabel?: string;
  headerAction?: React.ReactNode;
  overviewExtra?: React.ReactNode;
  presenterScripts?: Record<number, SlideScript>;
  renderSlide?: (
    index: number,
    helpers: { onNext: () => void; onRestart: () => void }
  ) => React.ReactNode;
}

function parseSlideHash(hash: string, totalSlides: number): number | null {
  const match = /^#slide-(\d+)$/.exec(hash.trim());
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  if (Number.isNaN(parsed) || parsed < 1 || parsed > totalSlides) return null;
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

export function PresentationDeck({
  slides = SLIDES,
  brandName = "UBIC Study Jam Web3",
  overviewTitle = "Ikhtisar Tahap Pondasi Blockchain",
  durationLabel = "Tahap Pondasi",
  headerAction,
  overviewExtra,
  presenterScripts,
  renderSlide,
}: PresentationDeckProps) {
  const totalSlides = slides.length;
  const [slideState, setSlideState] = useState<{ index: number; direction: number }>({
    index: 0,
    direction: 1,
  });
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isTouchDevice = useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot
  );

  const stageScrollRef = useRef<HTMLDivElement>(null);
  const hasInitializedHashRef = useRef(false);

  const currentIndex = slideState.index;
  const currentSlide = slides[currentIndex];

  const goToSlide = useCallback(
    (targetIndex: number) => {
      setSlideState((prev) => {
        const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
        if (clamped === prev.index) return prev;
        return {
          index: clamped,
          direction: clamped > prev.index ? 1 : -1,
        };
      });
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    setSlideState((prev) => {
      if (prev.index >= totalSlides - 1) return prev;
      return { index: prev.index + 1, direction: 1 };
    });
  }, [totalSlides]);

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
      const fromHash = parseSlideHash(window.location.hash, totalSlides);
      hasInitializedHashRef.current = true;
      if (fromHash !== null) {
        goToSlide(fromHash);
      } else if (!window.location.hash) {
        window.history.replaceState(null, "", "#slide-1");
      }
    });
    const handleHashChange = () => {
      const next = parseSlideHash(window.location.hash, totalSlides);
      if (next !== null) goToSlide(next);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [goToSlide, totalSlides]);

  // Keep URL hash in sync & scroll inner container to top when slide changes
  useEffect(() => {
    if (hasInitializedHashRef.current) {
      const desiredHash = `#slide-${currentIndex + 1}`;
      if (window.location.hash !== desiredHash) {
        window.history.replaceState(null, "", desiredHash);
      }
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
        if (isGridOpen) {
          setIsGridOpen(false);
        } else if (isNotesOpen) {
          setIsNotesOpen(false);
        }
        return;
      }

      if ((e.key === "n" || e.key === "N") && presenterScripts) {
        e.preventDefault();
        setIsNotesOpen((prev) => !prev);
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setIsGridOpen((prev) => !prev);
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
        goToSlide(totalSlides - 1);
        return;
      }

      // Quick jump 1-9 (0 -> slide 10)
      if (/^[1-9]$/.test(e.key)) {
        const target = Number.parseInt(e.key, 10) - 1;
        if (target < totalSlides) {
          e.preventDefault();
          goToSlide(target);
        }
        return;
      }
      if (e.key === "0" && totalSlides >= 10) {
        e.preventDefault();
        goToSlide(9);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    goNext,
    goPrev,
    goToSlide,
    isGridOpen,
    isNotesOpen,
    presenterScripts,
    toggleFullscreen,
    totalSlides,
  ]);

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
    <div className="relative h-[100dvh] w-full overflow-hidden flex flex-col lg:flex-row">
      <FluidBackdrop />

      {/* Main Slide Workspace (never covered when presenter script opens) */}
      <div className="relative flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
        {/* Top Minimal Header Bar */}
        <header className="relative z-20 shrink-0 px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-1">
          <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
            {/* Left: Single clean brand button */}
            <button
              type="button"
              onClick={() => goToSlide(0)}
              aria-label="Kembali ke slide cover"
              className="inline-flex items-center gap-2 text-[#0F172A] hover:text-[#0284C7] transition-colors cursor-pointer py-1"
            >
              <Layers className="w-4 h-4 text-[#0284C7]" strokeWidth={1.6} />
              <span className="font-bold text-xs sm:text-[13px] tracking-tight">
                {brandName}
              </span>
            </button>

            {/* Right: Optional deck switcher + quiet desktop shortcut cues */}
            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              <div className="hidden lg:flex items-center gap-4 text-[11.5px] text-[#475569]">
                <span>
                  <strong className="text-[#0F172A]">G</strong> Grid
                </span>
                <span>
                  <strong className="text-[#0F172A]">F</strong> Fullscreen
                </span>
                <span>
                  <strong className="text-[#0F172A]">
                    {totalSlides >= 9 ? "1-9" : `1-${totalSlides}`}
                  </strong>{" "}
                  Lompat
                </span>
              </div>
              {headerAction}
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
                aria-label={`Slide ${currentSlide.id} dari ${totalSlides}: ${currentSlide.title}`}
                className="w-full"
              >
                {renderSlide ? (
                  renderSlide(currentIndex, {
                    onNext: goNext,
                    onRestart: () => goToSlide(0),
                  })
                ) : (
                  <SlideRenderer
                    index={currentIndex}
                    onNext={goNext}
                    onRestart={() => goToSlide(0)}
                  />
                )}
              </motion.section>
            </AnimatePresence>
          </div>
        </main>

        {/* Floating Liquid Glass Bottom Dock (centered inside slide workspace) */}
        <FloatingDock
          slides={slides}
          currentIndex={currentIndex}
          totalSlides={totalSlides}
          isGridOpen={isGridOpen}
          isFullscreen={isFullscreen}
          onPrev={goPrev}
          onNext={goNext}
          onJump={goToSlide}
          onToggleGrid={() => setIsGridOpen((prev) => !prev)}
          onToggleFullscreen={() => void toggleFullscreen()}
        />
      </div>

      {/* Stealth Presenter Script Panel (toggled exclusively via N key) */}
      {isNotesOpen && presenterScripts && (
        <PresenterNotesPanel
          slides={slides}
          currentIndex={currentIndex}
          scripts={presenterScripts}
          onClose={() => setIsNotesOpen(false)}
        />
      )}

      {/* Visual Slide Overview Grid Overlay */}
      <OverviewGrid
        slides={slides}
        title={overviewTitle}
        durationLabel={durationLabel}
        extraLinks={overviewExtra}
        isOpen={isGridOpen}
        currentIndex={currentIndex}
        onSelect={goToSlide}
        onClose={() => setIsGridOpen(false)}
      />
    </div>
  );
}
