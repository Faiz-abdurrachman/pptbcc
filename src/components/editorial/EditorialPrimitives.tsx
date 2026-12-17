"use client";

import React from "react";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_ITEM = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: Math.min(i * 0.055, 0.28),
      ease: EDITORIAL_EASE,
    },
  }),
};

interface EditorialHeaderProps {
  section: string;
  title: string;
  lead?: string;
  rightSlot?: React.ReactNode;
}

export function EditorialHeader({
  section,
  title,
  lead,
  rightSlot,
}: EditorialHeaderProps) {
  return (
    <div className="mb-6 sm:mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-3xl">
        <p className="font-mono text-[12px] font-medium text-[#0284C7] mb-2">
          {section}
        </p>
        <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
          {title}
        </h2>
        {lead && (
          <p className="mt-2.5 text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.55] font-normal max-w-2xl">
            {lead}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
