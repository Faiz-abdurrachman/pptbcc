"use client";

import React from "react";

export const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PemulaHeaderProps {
  step: string;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

export function PemulaHeader({
  step,
  title,
  subtitle,
  action,
}: PemulaHeaderProps) {
  return (
    <div className="mb-7 sm:mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="text-[13px] font-medium text-[#0284C7] mb-2">{step}</p>
        <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.03em] leading-[1.1] text-[#0F172A]">
          {title}
        </h2>
        <p className="mt-3 text-[16px] sm:text-[18px] text-[#475569] leading-[1.55] font-normal">
          {subtitle}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
