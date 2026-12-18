"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface RealSiteFrameProps {
  urlLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
  caption?: string;
  overlay?: React.ReactNode;
}

export function RealSiteFrame({
  urlLabel,
  href,
  imageSrc,
  imageAlt,
  badge,
  caption,
  overlay,
}: RealSiteFrameProps) {
  return (
    <div className="rounded-[20px] bg-white border border-[#0F172A]/12 overflow-hidden shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] flex flex-col">
      {/* Real Browser Chrome Bar */}
      <div className="px-3.5 py-2 bg-[#F8FAFC] border-b border-[#0F172A]/8 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          </div>
          <span className="text-[11.5px] font-medium text-[#475569] bg-white border border-[#0F172A]/8 rounded-full px-2.5 py-0.5 truncate">
            {urlLabel}
          </span>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0284C7] hover:text-[#0369A1] shrink-0 transition-colors"
        >
          <span>Buka asli</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.9} />
        </a>
      </div>

      {/* Real Captured Screenshot */}
      <div className="relative w-full aspect-[16/9] bg-[#F1F5F9] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover object-top"
        />
        {overlay}
      </div>

      {(badge || caption) && (
        <div className="px-3.5 py-2 bg-white border-t border-[#0F172A]/6 text-[11.5px] text-[#475569] leading-snug">
          {badge && (
            <span className="inline-block rounded-full bg-[#0F172A] text-white px-2 py-0.5 text-[10px] font-semibold mr-2 align-middle">
              {badge}
            </span>
          )}
          {caption && <span className="align-middle">{caption}</span>}
        </div>
      )}
    </div>
  );
}
