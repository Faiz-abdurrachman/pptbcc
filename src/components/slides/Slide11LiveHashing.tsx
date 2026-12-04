"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Fingerprint,
  RotateCcw,
  CheckCircle2,
  Zap,
  Copy,
  Check,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";

const BASELINE_INPUT = "Halo Maba 2026";

/**
 * Pure JS SHA-256 fallback ONLY when running on insecure non-localhost HTTP
 * where browser Web Crypto `crypto.subtle` is unavailable.
 */
function sha256Fallback(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  const W = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      W[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((v) => v.toString(16).padStart(8, "0")).join("");
}

async function computeSha256(text: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(text);
    const buffer = await window.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return sha256Fallback(text);
}

const PRESETS = [
  { label: "Teks Awal: Halo Maba 2026", value: "Halo Maba 2026" },
  { label: "+1 Spasi di Akhir", value: "Halo Maba 2026 " },
  { label: "Ubah H jadi h", value: "halo Maba 2026" },
  { label: "Input Kosong", value: "" },
] as const;

export function Slide11LiveHashing() {
  const [input, setInput] = useState<string>(BASELINE_INPUT);
  const [baselineHash, setBaselineHash] = useState<string>(() =>
    sha256Fallback(BASELINE_INPUT)
  );
  const [currentHash, setCurrentHash] = useState<string>(() =>
    sha256Fallback(BASELINE_INPUT)
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    computeSha256(BASELINE_INPUT).then((h) => {
      if (active) setBaselineHash(h);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    computeSha256(input).then((h) => {
      if (active) setCurrentHash(h);
    });
    return () => {
      active = false;
    };
  }, [input]);

  const diffMetrics = useMemo(() => {
    let changedHex = 0;
    let changedBits = 0;
    for (let i = 0; i < 64; i++) {
      const a = parseInt(baselineHash[i] ?? "0", 16);
      const b = parseInt(currentHash[i] ?? "0", 16);
      if (a !== b) {
        changedHex++;
        let xor = a ^ b;
        while (xor > 0) {
          changedBits += xor & 1;
          xor >>= 1;
        }
      }
    }
    return {
      isIdentical: changedHex === 0,
      changedHex,
      hexPct: Math.round((changedHex / 64) * 100),
      bitPct: Math.round((changedBits / 256) * 100),
    };
  }, [baselineHash, currentHash]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="Live Lab"
        title="SHA-256 & Avalanche Effect"
        subtitle="Coba ubah 1 spasi atau 1 huruf, lalu lihat seluruh 64 karakter sidik jari berubah seketika."
        rightSlot={
          <span className="liquid-glass-azure rounded-full px-3.5 py-1.5 font-mono text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" strokeWidth={1.5} />
            Real SHA-256 (Web Crypto)
          </span>
        }
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[28px] p-5 sm:p-6 space-y-5"
      >
        {/* Input Row + Presets */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="sha256-live-input"
              className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#475569]"
            >
              Data Input ({input.length} karakter)
            </label>
            <button
              type="button"
              onClick={() => setInput(BASELINE_INPUT)}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
              Reset ke Teks Awal
            </button>
          </div>

          <input
            id="sha256-live-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
            placeholder="Ketik teks apa saja di sini..."
            className="w-full rounded-[18px] bg-white/85 border border-[#BAE6FD] focus:border-[#0284C7] focus:ring-4 focus:ring-[#0EA5E9]/15 outline-none px-4 py-3.5 font-mono text-[16px] sm:text-[18px] font-semibold text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition-all"
          />

          {/* Quick Experiment Presets */}
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const isCurrent = input === preset.value;
              return (
                <motion.button
                  key={preset.label}
                  type="button"
                  onClick={() => setInput(preset.value)}
                  whileTap={{ scale: 0.97 }}
                  transition={AGAR_SPRING}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold cursor-pointer transition-colors ${
                    isCurrent
                      ? "bg-[#0284C7] text-white shadow-sm"
                      : "liquid-pill text-[#0F172A] hover:border-[#7DD3FC]"
                  }`}
                >
                  {preset.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live 64-Char Visual Diff Digest Output */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <Fingerprint
                className="w-4 h-4 text-[#0284C7]"
                strokeWidth={1.5}
              />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0F172A]">
                Hasil Hash SHA-256 (Selalu 64 Karakter)
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#059669]" strokeWidth={1.75} />
                  <span className="text-[#059669]">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Salin Hash</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-[20px] bg-white/80 border border-white p-4 sm:p-5 shadow-[inset_0_1px_3px_rgba(15,23,42,0.05)]">
            <div className="font-mono text-[15px] sm:text-[18px] lg:text-[20px] font-bold tracking-[0.06em] leading-[1.8] break-all select-all">
              {currentHash.split("").map((char, idx) => {
                const changed = char !== baselineHash[idx];
                const isGroupBreak = idx > 0 && idx % 8 === 0;
                return (
                  <React.Fragment key={idx}>
                    {isGroupBreak && (
                      <span className="inline-block w-2.5 sm:w-3" />
                    )}
                    <span
                      className={`inline-block rounded-[4px] px-[1px] transition-colors duration-200 ${
                        changed
                          ? "bg-[#FFE4E6] text-[#E11D48]"
                          : "text-[#0F172A]"
                      }`}
                    >
                      {char}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status & Avalanche Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div
            className={`sm:col-span-7 rounded-[18px] px-4 py-3 flex items-center gap-3 ${
              diffMetrics.isIdentical
                ? "liquid-glass-emerald"
                : "liquid-glass-coral"
            }`}
          >
            {diffMetrics.isIdentical ? (
              <CheckCircle2
                className="w-5 h-5 text-[#059669] shrink-0"
                strokeWidth={1.75}
              />
            ) : (
              <Zap
                className="w-5 h-5 text-[#E11D48] shrink-0"
                strokeWidth={1.75}
              />
            )}
            <div className="text-[14px] leading-snug">
              {diffMetrics.isIdentical ? (
                <span className="font-bold text-[#059669]">
                  100% identik dengan teks awal (&ldquo;{BASELINE_INPUT}&rdquo;).
                  Input sama selalu menghasilkan hash sama.
                </span>
              ) : (
                <span className="font-bold text-[#E11D48]">
                  Avalanche Effect aktif: {diffMetrics.changedHex} dari 64
                  karakter ({diffMetrics.hexPct}%) langsung berubah!
                </span>
              )}
            </div>
          </div>

          <div className="sm:col-span-5 liquid-glass-subtle rounded-[18px] px-4 py-3 flex items-center justify-between font-mono text-xs">
            <div>
              <span className="text-[#475569] block text-[10px] uppercase tracking-wider">
                Bit Berubah
              </span>
              <span className="text-[15px] font-extrabold text-[#0F172A]">
                ~{diffMetrics.bitPct}%{" "}
                <span className="text-[11px] font-medium text-[#475569]">
                  / 256 bit
                </span>
              </span>
            </div>
            <div className="text-right">
              <span className="text-[#475569] block text-[10px] uppercase tracking-wider">
                Panjang Hasil
              </span>
              <span className="text-[15px] font-extrabold text-[#0284C7]">
                Tetap 64 Karakter
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
