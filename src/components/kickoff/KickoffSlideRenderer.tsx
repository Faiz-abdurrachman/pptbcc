"use client";

import React from "react";
import { KickoffSlide01Cover } from "./KickoffSlide01Cover";
import { KickoffSlide02Community } from "./KickoffSlide02Community";
import { KickoffSlide02MentorIceBreaker } from "./KickoffSlide02MentorIceBreaker";
import { KickoffSlide03Web3Teaser } from "./KickoffSlide03Web3Teaser";
import { KickoffSlide04CurriculumMap } from "./KickoffSlide04CurriculumMap";
import { KickoffSlide05ToolsRoadmap } from "./KickoffSlide05ToolsRoadmap";
import { KickoffSlide06ClassRules } from "./KickoffSlide06ClassRules";
import { KickoffSlide07Outcomes } from "./KickoffSlide07Outcomes";
import { KickoffSlide08ChecklistQA } from "./KickoffSlide08ChecklistQA";

interface KickoffSlideRendererProps {
  index: number;
  onNext: () => void;
  onRestart: () => void;
}

export function KickoffSlideRenderer({
  index,
  onNext,
  onRestart,
}: KickoffSlideRendererProps) {
  switch (index) {
    case 0:
      return <KickoffSlide01Cover onStart={onNext} />;
    case 1:
      return <KickoffSlide02Community />;
    case 2:
      return <KickoffSlide02MentorIceBreaker />;
    case 3:
      return <KickoffSlide03Web3Teaser />;
    case 4:
      return <KickoffSlide04CurriculumMap />;
    case 5:
      return <KickoffSlide05ToolsRoadmap />;
    case 6:
      return <KickoffSlide06ClassRules />;
    case 7:
      return <KickoffSlide07Outcomes />;
    case 8:
      return <KickoffSlide08ChecklistQA onRestart={onRestart} />;
    default:
      return <KickoffSlide01Cover onStart={onNext} />;
  }
}
