"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Link2,
  Unlink,
  CheckCircle2,
  AlertOctagon,
  MonitorPlay,
  Pickaxe,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/GlassSurface";
import { AGAR_SPRING, FADE_UP_ITEM } from "@/lib/motion";
import { blockHash } from "@/lib/sha256";

const DIFFICULTY = "000";

const INITIAL_BLOCKS = [
  { id: 1, nonce: 3284, data: "Genesis: Kas Awal 0" },
  { id: 2, nonce: 14003, data: "Kas: Budi 50rb" },
  { id: 3, nonce: 12768, data: "Kas: Sari 50rb" },
] as const;

interface EditableBlock {
  id: number;
  nonce: number;
  data: string;
}

export function Slide14HowBlockchain() {
  const [rawBlocks, setRawBlocks] = useState<EditableBlock[]>([
    { ...INITIAL_BLOCKS[0] },
    { ...INITIAL_BLOCKS[1] },
    { ...INITIAL_BLOCKS[2] },
  ]);
  const [miningId, setMiningId] = useState<number | null>(null);
  const [mineLog, setMineLog] = useState<string | null>(null);
  const cancelMiningRef = useRef(false);

  useEffect(() => {
    return () => {
      cancelMiningRef.current = true;
    };
  }, []);

  // Compute live chained SHA-256 hashes from Block #1 -> #2 -> #3
  const computedBlocks = useMemo(() => {
    const out: Array<
      EditableBlock & { prev: string; hash: string; valid: boolean }
    > = [];
    let prevHash = "000000000000";

    for (const blk of rawBlocks) {
      const fullHash = blockHash(blk.id, blk.nonce, blk.data, prevHash);
      const valid = fullHash.startsWith(DIFFICULTY);
      out.push({
        ...blk,
        prev: prevHash,
        hash: fullHash.slice(0, 12),
        valid,
      });
      prevHash = fullHash.slice(0, 12);
    }
    return out;
  }, [rawBlocks]);

  const isAllClean = computedBlocks.every((b) => b.valid);
  const isDefaultState =
    rawBlocks[1].data === INITIAL_BLOCKS[1].data &&
    rawBlocks[1].nonce === INITIAL_BLOCKS[1].nonce &&
    rawBlocks[2].nonce === INITIAL_BLOCKS[2].nonce;

  const handleTamperPreset = () => {
    cancelMiningRef.current = true;
    setMiningId(null);
    setMineLog(null);
    setRawBlocks((prev) =>
      prev.map((b) => (b.id === 2 ? { ...b, data: "Kas: Budi 50jt (!)" } : b)),
    );
  };

  const handleEditBlock2 = (value: string) => {
    cancelMiningRef.current = true;
    setMiningId(null);
    setMineLog(null);
    setRawBlocks((prev) =>
      prev.map((b) => (b.id === 2 ? { ...b, data: value } : b)),
    );
  };

  const handleReset = () => {
    cancelMiningRef.current = true;
    setMiningId(null);
    setMineLog(null);
    setRawBlocks([
      { ...INITIAL_BLOCKS[0] },
      { ...INITIAL_BLOCKS[1] },
      { ...INITIAL_BLOCKS[2] },
    ]);
  };

  const handleMineBlock = (targetId: number) => {
    if (miningId !== null) return;
    const targetBlock = computedBlocks.find((b) => b.id === targetId);
    if (!targetBlock) return;

    cancelMiningRef.current = false;
    setMiningId(targetId);
    setMineLog(`Mencari Nonce SHA-256 asli untuk Block #${targetId}...`);

    const startTime = performance.now();
    const { data, prev } = targetBlock;
    let candidate = 0;
    const CHUNK = 180;

    const step = () => {
      if (cancelMiningRef.current) return;

      for (let i = 0; i < CHUNK; i++) {
        const h = blockHash(targetId, candidate, data, prev);
        if (h.startsWith(DIFFICULTY)) {
          const elapsed = Math.max(1, Math.round(performance.now() - startTime));
          const foundNonce = candidate;
          setRawBlocks((curr) =>
            curr.map((b) =>
              b.id === targetId ? { ...b, nonce: foundNonce } : b,
            ),
          );
          setMiningId(null);
          setMineLog(
            `Block #${targetId} sah di Nonce ${foundNonce.toLocaleString("id-ID")} (${elapsed} ms).`,
          );
          return;
        }
        candidate++;
      }

      // Live tick UI while mining so students feel the real compute effort
      const liveNonce = candidate;
      setRawBlocks((curr) =>
        curr.map((b) => (b.id === targetId ? { ...b, nonce: liveNonce } : b)),
      );
      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const statusNote = (() => {
    if (miningId !== null) {
      return `Laptop/HP kamu sedang menebak ribuan kombinasi SHA-256 asli untuk Block #${miningId}...`;
    }
    if (isAllClean && isDefaultState) {
      return "Setiap blok mengunci Hash blok sebelumnya (Prev). Coba ubah data Block #2 dan lihat efek dominonya.";
    }
    if (!computedBlocks[1].valid) {
      return "Block #2 diubah -> Hash SHA-256 langsung rusak -> Block #3 di depannya otomatis ikut merah!";
    }
    if (computedBlocks[1].valid && !computedBlocks[2].valid) {
      return "Walau Block #2 sudah di-Mine sampai hijau, Block #3 TETAP MERAH karena Prev-nya ikut berubah!";
    }
    return "Semua blok di depan harus ikut di-Mine ulang satu per satu. Semakin panjang rantai, semakin mustahil dicurangi.";
  })();

  return (
    <div className="w-full flex flex-col justify-center">
      <SlideHeader
        eyebrow="03 HOW / Cara Kerja 03"
        title="Rantai Blok & Efek Domino"
        subtitle="Simulasi SHA-256 asli di browser. Ubah data Block #2 lalu coba tekan Mine untuk merasakan kerja keras Proof of Work."
        rightSlot={
          <motion.a
            href="https://andersbrownworth.com/blockchain/blockchain"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AGAR_SPRING}
            className="glass-interactive inline-flex items-center gap-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-4 py-2 text-xs sm:text-sm font-semibold shadow-[0_12px_26px_-8px_rgba(2,132,199,0.5)]"
          >
            <MonitorPlay className="w-4 h-4" strokeWidth={1.6} />
            <span>Versi 5 Blok (Anders)</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
          </motion.a>
        }
      />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={FADE_UP_ITEM}
        className="liquid-glass rounded-[30px] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              onClick={handleTamperPreset}
              disabled={miningId !== null}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className="rounded-full px-3.5 py-2 font-mono text-xs font-bold cursor-pointer transition-colors liquid-pill text-[#E11D48] border-[#FDA4AF] hover:bg-[#FFF1F2] disabled:opacity-50"
            >
              1. Curangi Block #2 (50jt)
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleMineBlock(2)}
              disabled={miningId !== null || computedBlocks[1].valid}
              whileTap={{ scale: 0.97 }}
              transition={AGAR_SPRING}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs font-bold cursor-pointer transition-colors bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {miningId === 2 ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
              ) : (
                <Pickaxe className="w-3.5 h-3.5" strokeWidth={1.75} />
              )}
              <span>2. Mine Block #2</span>
            </motion.button>

            {computedBlocks[1].valid && !computedBlocks[2].valid && (
              <motion.button
                type="button"
                onClick={() => handleMineBlock(3)}
                disabled={miningId !== null}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs font-bold cursor-pointer transition-colors bg-[#0F172A] hover:bg-[#1E293B] text-white shadow-sm disabled:opacity-40"
              >
                {miningId === 3 ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
                ) : (
                  <Pickaxe className="w-3.5 h-3.5" strokeWidth={1.75} />
                )}
                <span>3. Mine Block #3</span>
              </motion.button>
            )}

            {!isDefaultState && (
              <motion.button
                type="button"
                onClick={handleReset}
                whileTap={{ scale: 0.97 }}
                transition={AGAR_SPRING}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 font-mono text-xs font-semibold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Reset</span>
              </motion.button>
            )}
          </div>

          <span className="font-mono text-xs font-semibold text-[#475569]">
            Syarat sah: Hash diawali{" "}
            <strong className="text-[#059669]">{DIFFICULTY}</strong>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-2">
          {computedBlocks.map((block, idx) => {
            const linkBroken = idx === 1 && !computedBlocks[2].valid;
            return (
              <React.Fragment key={block.id}>
                <motion.div
                  layout
                  transition={AGAR_SPRING}
                  className={`flex-1 rounded-[22px] p-4 sm:p-5 transition-colors ${
                    block.valid ? "liquid-glass-emerald" : "liquid-glass-coral"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-sm font-extrabold text-[#0F172A]">
                      Block #{block.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase ${
                        block.valid ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      {block.valid ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Valid
                        </>
                      ) : (
                        <>
                          <AlertOctagon className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Rusak
                        </>
                      )}
                    </span>
                  </div>

                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="text-[#64748B]">
                      Nonce:{" "}
                      <strong className="text-[#0F172A]">
                        {block.nonce.toLocaleString("id-ID")}
                      </strong>
                    </div>

                    {block.id === 2 ? (
                      <div>
                        <label
                          htmlFor="block2-data-input"
                          className="sr-only"
                        >
                          Data Block 2
                        </label>
                        <input
                          id="block2-data-input"
                          type="text"
                          value={block.data}
                          disabled={miningId !== null}
                          onChange={(e) => handleEditBlock2(e.target.value)}
                          className="w-full rounded-lg bg-white/90 border border-[#7DD3FC] px-2.5 py-1 text-xs font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                        />
                      </div>
                    ) : (
                      <div className="text-[#0F172A] font-bold truncate py-1">
                        Data: {block.data}
                      </div>
                    )}

                    <div className="text-[#475569] truncate">
                      Prev: {block.prev}...
                    </div>
                    <div
                      className={`font-extrabold truncate ${
                        block.valid ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      Hash: {block.hash}...
                    </div>
                  </div>
                </motion.div>

                {idx < computedBlocks.length - 1 && (
                  <div className="flex sm:flex-col items-center justify-center shrink-0 px-0.5 py-0.5">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center border ${
                        linkBroken
                          ? "bg-[#FFF1F2] border-[#FDA4AF] text-[#E11D48]"
                          : "bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]"
                      }`}
                    >
                      {linkBroken ? (
                        <Unlink className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Link2 className="w-4 h-4" strokeWidth={1.75} />
                      )}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
          <p
            className={`text-[14.5px] font-bold ${
              isAllClean ? "text-[#059669]" : "text-[#E11D48]"
            }`}
          >
            {statusNote}
          </p>
          {mineLog && (
            <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-white/85 border border-white px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
              {mineLog}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
