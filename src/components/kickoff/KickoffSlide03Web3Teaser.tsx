"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Zap, PowerOff } from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

export function KickoffSlide03Web3Teaser() {
  const [isDisrupted, setIsDisrupted] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Gambaran Besar"
        title="Siapa yang Megang Data?"
        subtitle="Klik simulasi di kanan untuk lihat efeknya kalau satu server tiba-tiba mati."
        rightSlot={
          <div className="liquid-glass-subtle rounded-full p-1 inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsDisrupted(false)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                !isDisrupted
                  ? "bg-[#0284C7] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Zap className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Saat Normal</span>
            </button>
            <button
              type="button"
              onClick={() => setIsDisrupted(true)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isDisrupted
                  ? "bg-[#E11D48] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <PowerOff className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>1 Server Mati</span>
            </button>
          </div>
        }
      />

      {/* Full-Width Architectural Illustrated Comparison (Zero card-inside-card boxes) */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-4 sm:p-6 mb-4"
      >
        <svg
          viewBox="0 0 820 278"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustrasi rinci arsitektur Web2 satu server data center pusat melawan Web3 jaringan laptop terhubung"
        >
          <defs>
            <linearGradient id="rackBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="laptopScreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>

          {/* Center Vertical Architectural Divider */}
          <line
            x1="410"
            y1="14"
            x2="410"
            y2="262"
            stroke="#BAE6FD"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {/* ==================== LEFT HALF: WEB2 SINGLE SERVER ==================== */}
          <text
            x="200"
            y="24"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            WEB2 (1 SERVER PUSAT)
          </text>

          {/* Power / Data Cables from Server down to 3 User Laptops */}
          {[76, 200, 324].map((lx) => (
            <path
              key={lx}
              d={`M200 132 V162 H${lx} V186`}
              fill="none"
              stroke={isDisrupted ? "#FDA4AF" : "#94A3B8"}
              strokeWidth="2"
              strokeDasharray={isDisrupted ? "4 4" : undefined}
            />
          ))}

          {/* Detailed Server Tower Building */}
          <rect
            x="130"
            y="38"
            width="140"
            height="96"
            rx="12"
            fill={isDisrupted ? "#4C0519" : "url(#rackBody)"}
            stroke={isDisrupted ? "#E11D48" : "#475569"}
            strokeWidth="2"
          />
          {/* Rack Blade 1 */}
          <rect x="142" y="48" width="116" height="22" rx="4" fill="#1E293B" />
          <rect x="148" y="56" width="54" height="5" rx="2.5" fill="#64748B" />
          <circle cx="242" cy="59" r="3.5" fill={isDisrupted ? "#F43F5E" : "#34D399"} />
          <circle cx="230" cy="59" r="3.5" fill={isDisrupted ? "#F43F5E" : "#38BDF8"} />

          {/* Rack Blade 2 */}
          <rect x="142" y="75" width="116" height="22" rx="4" fill="#1E293B" />
          <rect x="148" y="83" width="44" height="5" rx="2.5" fill="#64748B" />
          <circle cx="242" cy="86" r="3.5" fill={isDisrupted ? "#F43F5E" : "#34D399"} />
          <circle cx="230" cy="86" r="3.5" fill={isDisrupted ? "#F43F5E" : "#38BDF8"} />

          {/* Rack Blade 3 + Admin Lock Badge */}
          <rect x="142" y="102" width="116" height="22" rx="4" fill="#1E293B" />
          <text
            x="200"
            y="116"
            textAnchor="middle"
            fill={isDisrupted ? "#FDA4AF" : "#FDE047"}
            fontSize="8.5"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            {isDisrupted ? "SERVER DOWN / MATI" : "ADMIN MASTER ACCESS"}
          </text>

          {/* 3 Client Laptops Dependent on Center Server */}
          {[
            { cx: 76, label: "User 1" },
            { cx: 200, label: "User 2" },
            { cx: 324, label: "User 3" },
          ].map((u) => (
            <g key={u.label}>
              {/* Screen */}
              <rect
                x={u.cx - 34}
                y="186"
                width="68"
                height="42"
                rx="6"
                fill={isDisrupted ? "#FFF1F2" : "#FFFFFF"}
                stroke={isDisrupted ? "#E11D48" : "#64748B"}
                strokeWidth="1.8"
              />
              {/* Keyboard Base */}
              <path
                d={`M${u.cx - 42} 228 H${u.cx + 42} L${u.cx + 36} 236 H${u.cx - 36} Z`}
                fill="#CBD5E1"
              />
              <text
                x={u.cx}
                y="209"
                textAnchor="middle"
                fill={isDisrupted ? "#E11D48" : "#0F172A"}
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {isDisrupted ? "404 ERROR" : u.label}
              </text>
            </g>
          ))}

          <text
            x="200"
            y="264"
            textAnchor="middle"
            fill={isDisrupted ? "#E11D48" : "#0F172A"}
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-plus-jakarta), sans-serif"
          >
            {isDisrupted
              ? "Pusat bermasalah, semua user langsung putus."
              : "Cepat, tapi nasib data di tangan satu pengelola."}
          </text>

          {/* ==================== RIGHT HALF: WEB3 MESH NETWORK ==================== */}
          <text
            x="615"
            y="24"
            textAnchor="middle"
            fill="#0284C7"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            WEB3 (BUKU KAS BERSAMA)
          </text>

          {/* Peer-to-Peer Mesh Connections between 4 Computers */}
          {/* Healthy links between TopRight(700,82), BottomLeft(530,198), BottomRight(700,198) */}
          <line x1="700" y1="90" x2="700" y2="188" stroke="#0284C7" strokeWidth="2.2" />
          <line x1="530" y1="205" x2="700" y2="205" stroke="#0284C7" strokeWidth="2.2" />
          <line x1="530" y1="200" x2="700" y2="88" stroke="#0EA5E9" strokeWidth="1.8" strokeDasharray="4 4" />

          {/* Links connected to TopLeft(530,82) - dim red if disrupted */}
          <line
            x1="530"
            y1="86"
            x2="700"
            y2="86"
            stroke={isDisrupted ? "#FDA4AF" : "#0284C7"}
            strokeWidth="2"
            strokeDasharray={isDisrupted ? "4 4" : undefined}
          />
          <line
            x1="530"
            y1="90"
            x2="530"
            y2="188"
            stroke={isDisrupted ? "#FDA4AF" : "#0284C7"}
            strokeWidth="2"
            strokeDasharray={isDisrupted ? "4 4" : undefined}
          />
          <line
            x1="530"
            y1="88"
            x2="700"
            y2="200"
            stroke={isDisrupted ? "#FDA4AF" : "#0EA5E9"}
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />

          {/* 4 Detailed Peer Laptops Holding Synced Ledger */}
          {[
            { cx: 530, cy: 56, name: "Komp A", dead: isDisrupted },
            { cx: 700, cy: 56, name: "Komp B", dead: false },
            { cx: 530, cy: 174, name: "Komp C", dead: false },
            { cx: 700, cy: 174, name: "Komp D", dead: false },
          ].map((node) => (
            <g key={node.name}>
              {/* Laptop Screen */}
              <rect
                x={node.cx - 46}
                y={node.cy}
                width="92"
                height="50"
                rx="8"
                fill={node.dead ? "#FFF1F2" : "url(#laptopScreen)"}
                stroke={node.dead ? "#E11D48" : "#0284C7"}
                strokeWidth="2"
              />
              {/* Mini Ledger Lines inside Screen */}
              <rect
                x={node.cx - 34}
                y={node.cy + 10}
                width="36"
                height="5"
                rx="2.5"
                fill={node.dead ? "#FDA4AF" : "#0284C7"}
              />
              <rect
                x={node.cx - 34}
                y={node.cy + 19}
                width="52"
                height="4"
                rx="2"
                fill={node.dead ? "#FECDD3" : "#7DD3FC"}
              />
              {/* Status Badge inside Screen */}
              <circle
                cx={node.cx + 30}
                cy={node.cy + 13}
                r="5.5"
                fill={node.dead ? "#E11D48" : "#059669"}
              />
              <text
                x={node.cx}
                y={node.cy + 40}
                textAnchor="middle"
                fill={node.dead ? "#E11D48" : "#0F172A"}
                fontSize="8.5"
                fontWeight="800"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {node.dead ? "OFFLINE" : `${node.name} SYNC`}
              </text>
              {/* Laptop Base */}
              <path
                d={`M${node.cx - 56} ${node.cy + 50} H${node.cx + 56} L${node.cx + 48} ${node.cy + 58} H${node.cx - 48} Z`}
                fill={node.dead ? "#FECDD3" : "#BAE6FD"}
              />
            </g>
          ))}

          <text
            x="615"
            y="264"
            textAnchor="middle"
            fill={isDisrupted ? "#059669" : "#0F172A"}
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-plus-jakarta), sans-serif"
          >
            {isDisrupted
              ? "Komp A mati, jaringan tetap jalan aman pakai salinan lain."
              : "Salinan buku kas sama persis di semua komputer jaringan."}
          </text>
        </svg>
      </motion.div>

      {/* Clean Single-Sentence Warning Strip */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        transition={AGAR_SPRING}
        variants={FADE_UP_ITEM}
        className="liquid-glass-coral rounded-[20px] px-5 py-3.5 flex items-center gap-3.5"
      >
        <ShieldAlert className="w-5 h-5 text-[#E11D48] shrink-0" strokeWidth={1.75} />
        <p className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0F172A]">
          Catatan: Kita gak bahas grafik harga koin. Kelas ini fokus bikin sistem
          dan ngoding aplikasinya.
        </p>
      </motion.div>
    </div>
  );
}
