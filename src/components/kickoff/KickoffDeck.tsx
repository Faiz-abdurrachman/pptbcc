"use client";

import React from "react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";
import { KICKOFF_SLIDES } from "@/data/kickoffSlides";
import { KickoffSlideRenderer } from "./KickoffSlideRenderer";

export function KickoffDeck() {
  return (
    <PresentationDeck
      slides={KICKOFF_SLIDES}
      brandName="UBIC Study Jam Web3"
      overviewTitle="Ikhtisar Kickoff Study Jam Web3"
      durationLabel="60 Menit Online"
      renderSlide={(index, { onNext, onRestart }) => (
        <KickoffSlideRenderer
          index={index}
          onNext={onNext}
          onRestart={onRestart}
        />
      )}
    />
  );
}
