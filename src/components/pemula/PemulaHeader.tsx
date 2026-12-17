"use client";

import React from "react";

export const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PemulaHeaderProps {
  step: string;
  analogy?: string;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

export function PemulaHeader({
  step,
  analogy,
  title,
  subtitle,
  action,
}: PemulaHeaderProps) {
  return (
    <div className="mb-6 sm:mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <p className="text-[13px] font-medium text-[#0284C7]">{step}</p>
          {analogy && (
            <span className="inline-flex items-center rounded-full bg-white/80 border border-[#7DD3FC]/70 px-3 py-0.5 text-[12px] font-medium text-[#0369A1]">
              Analogi: {analogy}
            </span>
          )}
        </div>
        <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0F172A]">
          {title}
        </h2>
        <p className="mt-2.5 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.5] font-normal">
          {subtitle}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
