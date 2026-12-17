"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, RotateCcw } from "lucide-react";
import { EditorialHeader, EDITORIAL_ITEM } from "./EditorialPrimitives";
import { blockHash } from "@/lib/sha256";

const DIFFICULTY = "000";

const INITIAL = [
  { id: 1, nonce: 3284, data: "Genesis: Kas Awal 0" },
  { id: 2, nonce: 14003, data: "Kas: Budi 50rb" },
  { id: 3, nonce: 12768, data: "Kas: Sari 50rb" },
] as const;

interface MutableBlock {
  id: number;
  nonce: number;
  data: string;
}

export function Ed05HowItWorksPipeline() {
  const [blocks, setBlocks] = useState<MutableBlock[]>(() =>
    INITIAL.map((b) => ({ id: b.id, nonce: b.nonce, data: b.data })),
  );
  const [miningId, setMiningId] = useState<number | null>(null);
  const [mineNote, setMineNote] = useState<string>("");
  const cancelRef = useRef(false);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const chain = useMemo(() => {
    const out: Array<{
      id: number;
      nonce: number;
      data: string;
      prev: string;
      hash: string;
      valid: boolean;
    }> = [];
    let prev = "000000000000";
    for (const blk of blocks) {
      const full = blockHash(blk.id, blk.nonce, blk.data, prev);
      const short = full.slice(0, 12);
      out.push({
        ...blk,
        prev,
        hash: short,
        valid: full.startsWith(DIFFICULTY),
      });
      prev = short;
    }
    return out;
  }, [blocks]);

  const isPristine =
    blocks[1].data === INITIAL[1].data &&
    blocks[1].nonce === INITIAL[1].nonce &&
    blocks[2].nonce === INITIAL[2].nonce;

  const tamperBlock2 = () => {
    cancelRef.current = true;
    setMiningId(null);
    setMineNote("");
    setBlocks((prev) =>
      prev.map((b) => (b.id === 2 ? { ...b, data: "Kas: Budi 50jt" } : b)),
    );
  };

  const resetAll = () => {
    cancelRef.current = true;
    setMiningId(null);
    setMineNote("");
    setBlocks(INITIAL.map((b) => ({ ...b })));
  };

  const mineBlock = (targetId: number) => {
    if (miningId !== null) return;
    const target = chain.find((b) => b.id === targetId);
    if (!target) return;

    cancelRef.current = false;
    setMiningId(targetId);
    const t0 = performance.now();
    let candidate = 0;

    const step = () => {
      if (cancelRef.current) return;
      for (let i = 0; i < 180; i++) {
        const h = blockHash(targetId, candidate, target.data, target.prev);
        if (h.startsWith(DIFFICULTY)) {
          const ms = Math.max(1, Math.round(performance.now() - t0));
          const found = candidate;
          setBlocks((curr) =>
            curr.map((b) => (b.id === targetId ? { ...b, nonce: found } : b)),
          );
          setMiningId(null);
          setMineNote(`Block #${targetId} sah di Nonce ${found.toLocaleString("id-ID")} (${ms} ms)`);
          return;
        }
        candidate++;
      }
      const live = candidate;
      setBlocks((curr) =>
        curr.map((b) => (b.id === targetId ? { ...b, nonce: live } : b)),
      );
      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  return (
    <div className="w-full flex flex-col justify-center">
      <EditorialHeader
        section="Bagian 2 / Infrastruktur Inti"
        title="Bagaimana blok saling mengunci?"
        lead="Simulasi SHA-256 asli. Ubah data di Block #2 dan lihat efeknya merambat ke Block #3."
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={tamperBlock2}
              disabled={miningId !== null}
              className="rounded-xl px-3.5 py-2 font-mono text-[12px] font-medium bg-white/80 border border-[#E11D48]/35 text-[#E11D48] hover:bg-[#FFF1F2] transition-colors cursor-pointer disabled:opacity-45"
            >
              1. Ubah Block #2
            </button>
            <button
              type="button"
              onClick={() => mineBlock(2)}
              disabled={miningId !== null || chain[1].valid}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[12px] font-medium bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {miningId === 2 && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>2. Mine Block #2</span>
            </button>
            {chain[1].valid && !chain[2].valid && (
              <button
                type="button"
                onClick={() => mineBlock(3)}
                disabled={miningId !== null}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[12px] font-medium bg-[#0F172A] text-white cursor-pointer disabled:opacity-40"
              >
                {miningId === 3 && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>3. Mine Block #3</span>
              </button>
            )}
            {!isPristine && (
              <button
                type="button"
                onClick={resetAll}
                aria-label="Reset rantai blok"
                className="rounded-xl p-2 bg-white/80 border border-[#0F172A]/12 text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        }
      />

      {/* Precision Chained 3-Block Hardware Stage */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={EDITORIAL_ITEM}
        className="liquid-glass rounded-[22px] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {chain.map((blk, idx) => (
            <React.Fragment key={blk.id}>
              <div
                className={`flex-1 rounded-[16px] border p-4 font-mono text-[12px] space-y-2 transition-colors ${
                  blk.valid
                    ? "bg-white/85 border-[#059669]/35"
                    : "bg-[#FFF1F2]/85 border-[#E11D48]/45"
                }`}
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#0F172A]/8">
                  <span className="font-semibold text-[#0F172A]">Block #{blk.id}</span>
                  <span
                    className={`text-[11px] font-medium ${
                      blk.valid ? "text-[#059669]" : "text-[#E11D48]"
                    }`}
                  >
                    {blk.valid ? "Valid (000...)" : "Hash rusak"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#64748B]">
                  <span>Nonce</span>
                  <span className="text-[#0F172A] tabular-nums">
                    {blk.nonce.toLocaleString("id-ID")}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-[#64748B] block mb-1">Data</span>
                  {blk.id === 2 ? (
                    <input
                      type="text"
                      aria-label="Data Block 2"
                      value={blk.data}
                      disabled={miningId !== null}
                      onChange={(e) => {
                        cancelRef.current = true;
                        setMiningId(null);
                        setMineNote("");
                        const val = e.target.value;
                        setBlocks((prev) =>
                          prev.map((b) => (b.id === 2 ? { ...b, data: val } : b)),
                        );
                      }}
                      className="w-full rounded-lg bg-white border border-[#0284C7]/45 px-2.5 py-1.5 text-[12px] font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  ) : (
                    <div className="rounded-lg bg-[#F8FAFC] border border-[#0F172A]/8 px-2.5 py-1.5 text-[#0F172A] truncate">
                      {blk.data}
                    </div>
                  )}
                </div>

                <div className="pt-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[#64748B]">
                    <span>Prev</span>
                    <span className="truncate text-[#334155]">{blk.prev}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#64748B]">Hash</span>
                    <span
                      className={`truncate font-semibold ${
                        blk.valid ? "text-[#059669]" : "text-[#E11D48]"
                      }`}
                    >
                      {blk.hash}
                    </span>
                  </div>
                </div>
              </div>

              {idx < chain.length - 1 && (
                <div className="flex md:flex-col items-center justify-center shrink-0">
                  <ArrowRight
                    className={`w-4 h-4 rotate-90 md:rotate-0 ${
                      !chain[idx + 1].valid ? "text-[#E11D48]" : "text-[#059669]"
                    }`}
                    strokeWidth={1.8}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="pt-3 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
          <span className={chain.every((b) => b.valid) ? "text-[#059669] font-medium" : "text-[#E11D48] font-medium"}>
            {chain.every((b) => b.valid)
              ? "Semua Hash saling cocok. Ubah satu huruf di Block #2 untuk memutus rantai."
              : !chain[1].valid
                ? "Data Block #2 diubah, Hash SHA-256 berubah, dan Block #3 di depannya otomatis rusak."
                : "Walau Block #2 sudah di-Mine ulang, Block #3 tetap rusak karena Prev-nya sudah berubah."}
          </span>
          {mineNote && (
            <span className="font-mono text-[11.5px] text-[#0284C7] tabular-nums">
              {mineNote}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
