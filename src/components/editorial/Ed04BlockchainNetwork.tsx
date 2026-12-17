"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";

const NODES = [
  { id: "Node A", x: 110, y: 74, city: "Jakarta", honest: true },
  { id: "Node B", x: 370, y: 74, city: "Singapura", honest: true },
  { id: "Node C", x: 240, y: 152, city: "Tokyo", honest: false },
  { id: "Node D", x: 110, y: 230, city: "Frankfurt", honest: true },
  { id: "Node E", x: 370, y: 230, city: "Virginia", honest: true },
] as const;

const EDGES = [
  [0, 1], [0, 2], [0, 3], [1, 2], [1, 4], [2, 3], [2, 4], [3, 4],
] as const;

export function Ed04BlockchainNetwork() {
  const [tampered, setTampered] = useState(false);

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Apa Itu Blockchain?"
        lead="Buku besar digital yang disalin serentak ke ribuan komputer independen (Node). Tidak ada satu admin pusat."
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTampered((v) => !v)}
              className={`rounded-xl px-4 py-2 font-mono text-[12px] font-medium border transition-colors cursor-pointer ${
                tampered
                  ? "bg-[#E11D48] border-[#E11D48] text-white"
                  : "bg-white/80 border-[#0F172A]/15 text-[#0F172A] hover:border-[#E11D48]"
              }`}
            >
              {tampered ? "Node C sedang dicurangi" : "Simulasi: Edit Node C"}
            </button>
            {tampered && (
              <button
                type="button"
                onClick={() => setTampered(false)}
                aria-label="Reset simulasi node"
                className="rounded-xl p-2 bg-white/80 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      {/* Precision Interactive 5-Node Ledger Mesh */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6 mb-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 480 295"
              className="w-full h-auto max-h-[300px]"
              role="img"
              aria-label="Diagram jaringan 5 Node blockchain dengan konsensus mayoritas 4 melawan 1"
            >
              {/* Mesh connections */}
              {EDGES.map(([a, b], idx) => {
                const n1 = NODES[a];
                const n2 = NODES[b];
                const touchesBad = tampered && (!n1.honest || !n2.honest);
                return (
                  <line
                    key={idx}
                    x1={n1.x}
                    y1={n1.y}
                    x2={n2.x}
                    y2={n2.y}
                    stroke={touchesBad ? "#E11D48" : "#0284C7"}
                    strokeOpacity={touchesBad ? 0.55 : 0.3}
                    strokeWidth={touchesBad ? "1.6" : "1.4"}
                    strokeDasharray={touchesBad ? "5 4" : undefined}
                  />
                );
              })}

              {/* Detailed Node Server Cards */}
              {NODES.map((n) => {
                const bad = tampered && !n.honest;
                return (
                  <g key={n.id}>
                    <rect
                      x={n.x - 62}
                      y={n.y - 28}
                      width="124"
                      height="56"
                      rx="12"
                      fill={bad ? "#FFF1F2" : "#FFFFFF"}
                      stroke={bad ? "#E11D48" : "#0284C7"}
                      strokeWidth={bad ? "1.8" : "1.3"}
                    />
                    <circle
                      cx={n.x - 46}
                      cy={n.y - 10}
                      r="3.5"
                      fill={bad ? "#E11D48" : "#059669"}
                    />
                    <text
                      x={n.x - 36}
                      y={n.y - 6.5}
                      fill="#0F172A"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="var(--font-plus-jakarta), sans-serif"
                    >
                      {n.id}
                    </text>
                    <text
                      x={n.x + 50}
                      y={n.y - 6.5}
                      textAnchor="end"
                      fill="#64748B"
                      fontSize="8.5"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {n.city}
                    </text>
                    <rect
                      x={n.x - 52}
                      y={n.y + 3}
                      width="104"
                      height="18"
                      rx="5"
                      fill={bad ? "#FFE4E6" : "#F0F9FF"}
                    />
                    <text
                      x={n.x}
                      y={n.y + 15}
                      textAnchor="middle"
                      fill={bad ? "#BE123C" : "#0369A1"}
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {bad ? "#908 / 0xff12 (beda)" : "#908 / 0x9c2a"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Live Telemetry Readout */}
          <div className="lg:col-span-4 space-y-4 lg:border-l border-[#0F172A]/10 lg:pl-6">
            <div>
              <p className="font-mono text-[11.5px] text-[#64748B] mb-1">
                Status konsensus jaringan
              </p>
              <p
                className={`text-[22px] font-semibold tabular-nums ${
                  tampered ? "text-[#E11D48]" : "text-[#059669]"
                }`}
              >
                {tampered ? "4 Valid / 1 Ditolak" : "5 / 5 Sinkron"}
              </p>
            </div>

            <p className="text-[14px] text-[#475569] leading-[1.55]">
              {tampered
                ? "Node C mengubah data lokal menjadi 0xff12. Empat Node lain memegang Hash 0x9c2a sehingga perubahan palsu otomatis ditolak."
                : "Setiap Node menyimpan salinan buku besar identik. Contoh jaringan: Bitcoin, Ethereum, dan Base."}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quiet 3-Property Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-1">
        {[
          { num: "01", label: "Terdistribusi", sub: "Banyak komputer, tanpa 1 admin" },
          { num: "02", label: "Append-Only", sub: "Data lama tidak bisa dihapus" },
          { num: "03", label: "Transparan", sub: "Terbuka diverifikasi siapa saja" },
        ].map((p) => (
          <div key={p.num} className="pt-2.5 border-t border-[#0F172A]/12 flex items-baseline gap-2.5">
            <span className="font-mono text-[11.5px] text-[#0284C7]">{p.num}</span>
            <span className="text-[14px] font-semibold text-[#0F172A]">{p.label}</span>
            <span className="text-[13px] text-[#64748B]">{p.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
