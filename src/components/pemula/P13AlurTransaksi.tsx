"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const FLOW_STEPS = [
  {
    num: "01",
    title: "Tulis tujuan",
    sub: "Tempel Alamat 0x teman",
    analogy: "Tulis alamat penerima",
  },
  {
    num: "02",
    title: "Setujui di Dompet",
    sub: "Tanda tangan + Gas Fee",
    analogy: "Bayar ongkir kurir",
  },
  {
    num: "03",
    title: "Dicatat Jaringan",
    sub: "Masuk Blok Blockchain",
    analogy: "Diproses & disegel",
  },
  {
    num: "04",
    title: "Keluar Bukti Struk",
    sub: "Bisa cek di Block Explorer",
    analogy: "Nomor resi terbit",
  },
] as const;

export function P13AlurTransaksi() {
  const [step, setStep] = useState<number>(0);

  const handleAdvance = () => {
    setStep((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="12 / Cara kerjanya dari awal sampai akhir"
        analogy="Kirim paket ber-resi"
        title='Apa yang terjadi saat klik "Kirim"?'
        subtitle="Semua bagian yang barusan kita pelajari bekerja berurutan dalam empat langkah ini."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAdvance}
              className="rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer"
            >
              {step === 0
                ? "Simulasi kirim 0.001 ETH"
                : step < 4
                  ? `Lanjut ke langkah ${step + 1}`
                  : "Ulangi simulasi"}
            </button>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(0)}
                aria-label="Reset simulasi"
                className="rounded-full p-2.5 bg-white/85 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-8 space-y-6"
      >
        {/* Precision 4-Step Transaction Pipeline SVG */}
        <svg
          viewBox="0 0 820 205"
          className="w-full h-auto max-h-[225px]"
          role="img"
          aria-label="Alur 4 langkah transaksi Web3: tulis alamat tujuan, setujui di dompet dengan Gas Fee, dicatat jaringan Blockchain, lalu bukti resi terbit di Block Explorer"
        >
          {/* Connecting Progress Rail */}
          {[0, 1, 2].map((i) => {
            const x1 = 188 + i * 204;
            const x2 = 218 + i * 204;
            const active = step > i + 1;
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1="100"
                  x2={x2}
                  y2="100"
                  stroke={active ? "#0284C7" : "#CBD5E1"}
                  strokeWidth="2.6"
                />
                <polygon
                  points={`${x2 + 4},100 ${x2 - 4},95 ${x2 - 4},105`}
                  fill={active ? "#0284C7" : "#CBD5E1"}
                />
              </g>
            );
          })}

          {FLOW_STEPS.map((item, idx) => {
            const x = 14 + idx * 204;
            const isReached = step >= idx + 1;
            const isCurrent = step === idx + 1;
            const isDone = step === 4 && idx === 3;
            return (
              <g key={item.num}>
                <rect
                  x={x}
                  y="20"
                  width="174"
                  height="164"
                  rx="20"
                  fill={
                    isDone
                      ? "#ECFDF5"
                      : isCurrent
                        ? "#F0F9FF"
                        : "#FFFFFF"
                  }
                  stroke={
                    isDone
                      ? "#34D399"
                      : isReached
                        ? "#0284C7"
                        : "#CBD5E1"
                  }
                  strokeWidth={isCurrent || isDone ? "2.2" : "1.5"}
                />

                {/* Step Badge */}
                <rect
                  x={x + 14}
                  y="36"
                  width="40"
                  height="24"
                  rx="12"
                  fill={isDone ? "#059669" : isReached ? "#0284C7" : "#F1F5F9"}
                />
                <text
                  x={x + 34}
                  y="52"
                  textAnchor="middle"
                  fill={isReached ? "#FFFFFF" : "#64748B"}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {item.num}
                </text>

                {/* Status dot */}
                {isReached && (
                  <circle
                    cx={x + 152}
                    cy="48"
                    r="5"
                    fill={isDone ? "#059669" : "#0EA5E9"}
                  />
                )}

                <text
                  x={x + 14}
                  y="90"
                  fill="#0F172A"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {item.title}
                </text>
                <text
                  x={x + 14}
                  y="112"
                  fill="#475569"
                  fontSize="11.5"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {item.sub}
                </text>

                {/* Everyday Analogy Footer Pill Inside Step */}
                <rect
                  x={x + 14}
                  y="138"
                  width="146"
                  height="28"
                  rx="9"
                  fill={isDone ? "#D1FAE5" : isReached ? "#E0F2FE" : "#F8FAFC"}
                />
                <text
                  x={x + 87}
                  y="156"
                  textAnchor="middle"
                  fill={isDone ? "#065F46" : isReached ? "#0369A1" : "#64748B"}
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-plus-jakarta), sans-serif"
                >
                  {item.analogy}
                </text>
              </g>
            );
          })}
        </svg>

        <p
          className={`text-[15px] font-medium text-center ${
            step === 4 ? "text-[#059669]" : "text-[#475569]"
          }`}
        >
          {step === 0 && "Klik tombol di atas untuk melihat perjalanan transaksi langkah demi langkah."}
          {step === 1 && "Langkah 1: Kamu mengisi alamat dompet teman dan nominal 0.001 ETH."}
          {step === 2 && "Langkah 2: Dompet meminta persetujuan kuncimu plus sedikit Gas Fee."}
          {step === 3 && "Langkah 3: Ribuan komputer jaringan memverifikasi dan mengunci ke Blok baru."}
          {step === 4 && "Selesai: Transaksi masuk permanen dan bukti resinya bisa dicek terbuka."}
        </p>
      </motion.div>
    </div>
  );
}
