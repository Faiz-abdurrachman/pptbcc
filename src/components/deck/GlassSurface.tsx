"use client";

import React from "react";

type GlassTone = "default" | "elevated" | "subtle" | "azure" | "emerald" | "coral";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GlassTone;
  rounded?: "2xl" | "3xl" | "pill";
  interactive?: boolean;
}

const TONE_CLASS: Record<GlassTone, string> = {
  default: "liquid-glass",
  elevated: "liquid-glass-elevated",
  subtle: "liquid-glass-subtle",
  azure: "liquid-glass-azure",
  emerald: "liquid-glass-emerald",
  coral: "liquid-glass-coral",
};

const RADIUS_CLASS: Record<"2xl" | "3xl" | "pill", string> = {
  "2xl": "rounded-[22px]",
  "3xl": "rounded-[28px]",
  pill: "rounded-full",
};

export function GlassPanel({
  tone = "default",
  rounded = "3xl",
  interactive = false,
  className = "",
  children,
  ...rest
}: GlassPanelProps) {
  return (
    <div
      className={`${TONE_CLASS[tone]} ${RADIUS_CLASS[rounded]} ${
        interactive ? "glass-interactive" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

interface SlideHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function SlideHeader({
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: SlideHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5 lg:mb-7">
      <div className="min-w-0">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
          <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-[26px] sm:text-[32px] lg:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-[15px] sm:text-[16px] lg:text-[17px] text-[#475569] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0 mt-2 sm:mt-0">{rightSlot}</div>}
    </div>
  );
}
